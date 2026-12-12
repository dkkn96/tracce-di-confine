"use strict";

// Build compact, edition-specific search indexes from the published content data.
// No private source material or third-party packages are used.
import { readFile, readdir, mkdir, writeFile, access, rm } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.resolve(SCRIPT_DIR, "..");
const OUT = path.join(SITE, "ricerca");
const LANGS = ["it", "en", "sl"];
const KINDS = new Set(["person", "place", "study", "dossier", "document", "video", "event", "period", "route", "source"]);

const readText = file => readFile(file, "utf8");
const readJSON = async file => JSON.parse(await readText(file));
const norm = value => String(value ?? "").replace(/\s+/gu, " ").trim();
const fold = value => norm(value).normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const unique = values => [...new Set(values.flat(Infinity).map(norm).filter(Boolean))];

function excerpt(value, limit = 210) {
  const text = norm(value);
  if (text.length <= limit) return text;
  const candidate = text.slice(0, limit + 1);
  const sentenceEnds = [...candidate.matchAll(/[.!?](?=\s|$)/gu)].map(match => match.index + 1).filter(end => end >= Math.floor(limit * 0.55));
  if (sentenceEnds.length) return text.slice(0, sentenceEnds.at(-1)).trim();
  const wordEnd = candidate.lastIndexOf(" ", limit - 1);
  return `${text.slice(0, wordEnd > 0 ? wordEnd : limit).replace(/[,:;–—-]+$/u, "").trim()}…`;
}

function htmlDecode(value) {
  return String(value ?? "")
    .replace(/&#x([\da-f]+);?/giu, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);?/gu, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&([a-z][a-z\d]+);/giu, (whole, name) => ({
      amp: "&", apos: "'", quot: '"', lt: "<", gt: ">", nbsp: "\u00a0",
      ndash: "–", mdash: "—", hellip: "…", rsquo: "’", lsquo: "‘",
      rdquo: "”", ldquo: "“", middot: "·", copy: "©", bull: "•",
    })[name.toLowerCase()] ?? whole);
}

function htmlText(fragment) {
  return norm(htmlDecode(String(fragment ?? "").replace(/<[^>]*>/gu, " ")));
}

function attrs(tag) {
  const found = {};
  for (const match of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gu)) {
    found[match[1].toLowerCase()] = htmlDecode(match[2] ?? match[3] ?? match[4] ?? "");
  }
  return found;
}

// Read the published wording, including the place names chosen for this edition.
function readingPassages(html) {
  const passages = [];
  for (const match of html.matchAll(/<p\b([^>]*)>([\s\S]*?)<\/p>/giu)) {
    const id = attrs(match[1]).id;
    if (!id?.startsWith("passo-")) continue;
    const text = htmlText(match[2].split('<span class="paragraph-citations">', 1)[0]);
    if (text) passages.push({id, text});
  }
  return passages;
}

async function pageInfo(file) {
  const html = await readText(file);
  const meta = {};
  for (const match of html.matchAll(/<meta\b[^>]*>/giu)) {
    const tag = attrs(match[0]);
    const key = tag.name?.toLowerCase() || tag.property?.toLowerCase();
    if (key && tag.content) meta[key] = tag.content;
  }
  const headings = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/giu)].map(m => htmlText(m[1]));
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/giu)].map(m => htmlDecode(m[1])));
  const title = meta["og:title"] || headings.find(Boolean) || "";
  const suffix = " · " + (meta["og:site_name"] || "Tracce di confine");
  return {
    title: norm(title.endsWith(suffix) ? title.slice(0, -suffix.length).replace(/\s+·\s+Videoteca$/u, "") : title),
    detail: norm(meta.description || meta["og:description"] || ""),
    ids,
  };
}

function balancedExpression(source, start) {
  while (/\s/u.test(source[start] || "")) start++;
  const opening = source[start];
  if (opening !== "{" && opening !== "[") throw new Error(`Expected a literal at offset ${start}`);
  const closing = opening === "{" ? "}" : "]";
  let depth = 0, quote = "", escaped = false, lineComment = false, blockComment = false;
  for (let i = start; i < source.length; i++) {
    const c = source[i], next = source[i + 1];
    if (lineComment) { if (c === "\n") lineComment = false; continue; }
    if (blockComment) { if (c === "*" && next === "/") { blockComment = false; i++; } continue; }
    if (quote) {
      if (escaped) escaped = false;
      else if (c === "\\") escaped = true;
      else if (c === quote) quote = "";
      continue;
    }
    if (c === "/" && next === "/") { lineComment = true; i++; continue; }
    if (c === "/" && next === "*") { blockComment = true; i++; continue; }
    if (c === "'" || c === '"' || c === "`") { quote = c; continue; }
    if (c === opening) depth++;
    else if (c === closing && --depth === 0) return source.slice(start, i + 1);
  }
  throw new Error(`Unclosed ${opening} literal`);
}

function evaluateLiteral(expression, sandbox = {}) {
  const result = vm.runInNewContext(`(${expression})`, sandbox, { timeout: 1000 });
  return JSON.parse(JSON.stringify(result));
}

async function expressionFrom(file, marker) {
  const source = await readText(file);
  const at = source.indexOf(marker);
  if (at < 0) throw new Error(`Missing ${marker} in ${path.relative(SITE, file)}`);
  return balancedExpression(source, at + marker.length);
}

async function variableFrom(file, name) {
  const source = await readText(file);
  const marker = new RegExp(`\\b(?:const|let|var)\\s+${name.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&")}\\s*=`, "u");
  const found = marker.exec(source);
  if (!found) throw new Error(`Missing ${name} in ${path.relative(SITE, file)}`);
  return balancedExpression(source, found.index + found[0].length);
}

function localize(value, lang, dictionaries) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return norm(value[lang] ?? value.it ?? value.en ?? value.sl ?? "");
  }
  const raw = norm(value);
  if (!raw || lang === "it") return raw;
  if (dictionaries[lang][raw]) return norm(dictionaries[lang][raw]);
  if (raw.includes(" · ")) {
    const translated = raw.split(" · ").map(part => dictionaries[lang][part] || part).join(" · ");
    return norm(translated);
  }
  return raw;
}

function allLocalized(value, dictionaries) {
  return LANGS.map(lang => localize(value, lang, dictionaries));
}

function collectStrings(value, output = []) {
  if (typeof value === "string") output.push(value);
  else if (Array.isArray(value)) for (const part of value) collectStrings(part, output);
  else if (value && typeof value === "object") for (const part of Object.values(value)) collectStrings(part, output);
  return output;
}

function addHit(indexes, kind, titles, details, href, terms = [], aliases = [], source = null) {
  if (!KINDS.has(kind)) throw new Error(`Unknown result kind: ${kind}`);
  if (!source && !indexes.pageTitles.has(href)) indexes.pageTitles.set(href, titles);
  for (const lang of LANGS) {
    const title = norm(titles[lang]);
    const detail = excerpt(details[lang] || title);
    const vocabulary = unique([...aliases, ...terms.flat(Infinity).map(v => localize(v, lang, indexes.dictionaries))])
      .filter(term => fold(term) !== fold(title) && fold(term) !== fold(detail) && term.length <= 160)
      .slice(0, 40);
    if (!title || !detail) continue;
    const hit = { kind, title, detail, href, terms: vocabulary };
    if (source) {
      hit.ref = source.ref;
      hit.context = source.context[lang];
      const citation = JSON.stringify([lang, source.ref, href]);
      const prior = indexes.sourceHits.get(citation);
      if (prior) {
        prior.terms = unique([...prior.terms, ...vocabulary]).slice(0, 40);
        continue;
      }
      indexes.sourceHits.set(citation, hit);
    }
    indexes[lang].push(hit);
  }
}

function internalHref(href) {
  return typeof href === "string" && href.length > 0 && !href.startsWith("/") && !href.startsWith("\\") && !/^[a-z][a-z\d+.-]*:/iu.test(href) && !href.includes("\\");
}

const anchorPages = new Map();

async function assertTarget(href, lang) {
  if (!internalHref(href)) throw new Error(`Search result href must be edition-relative: ${href}`);
  const editionRoot = lang === "it" ? SITE : path.join(SITE, lang);
  const filePart = href.split(/[?#]/u, 1)[0] || "index.html";
  const file = path.resolve(editionRoot, decodeURIComponent(filePart));
  if (!file.startsWith(`${editionRoot}${path.sep}`) && file !== path.join(editionRoot, "index.html")) throw new Error(`Href escapes edition root: ${href}`);
  try { await access(file); }
  catch { throw new Error(`Missing ${lang} destination for ${href}`); }
  const hashAt = href.indexOf("#");
  if (hashAt < 0) return;
  const hash = decodeURIComponent(href.slice(hashAt + 1));
  if (filePart.startsWith("studi/") || filePart.startsWith("video/") || filePart.startsWith("persone/")) {
    if (!anchorPages.has(file)) anchorPages.set(file, (await pageInfo(file)).ids);
    if (!anchorPages.get(file).has(hash)) throw new Error(`Missing page anchor ${href} (${lang})`);
  }
}

async function pagesBySlug(relativeDir) {
  const dir = path.join(SITE, relativeDir);
  const names = await readdir(dir, { withFileTypes: true });
  return names.filter(item => item.isDirectory()).map(item => item.name).sort();
}

async function readEditionDictionaries() {
  const dictionaries = { it: {} };
  for (const lang of ["en", "sl"]) {
    const source = await readText(path.join(SITE, "edizioni", `testi-${lang}.js`));
    const start = source.indexOf("=");
    dictionaries[lang] = JSON.parse(source.slice(start + 1).trim().replace(/;\s*$/u, ""));
  }
  return dictionaries;
}

async function appScripts() {
  return (await readdir(SITE)).filter(name => name.endsWith(".js") && !name.startsWith("avvio-")).map(name => path.join(SITE, name));
}

async function sourceCatalog(scripts) {
  const sources = evaluateLiteral(await variableFrom(path.join(SITE, "archivio.js"), "sources"));
  for (const file of scripts) {
    const text = await readText(file);
    const call = /\bObject\.assign\s*\(\s*sources\s*,\s*/gu;
    for (const match of text.matchAll(call)) {
      let start = match.index + match[0].length;
      while (/\s/u.test(text[start] || "")) start++;
      try {
        if (text[start] === "{") Object.assign(sources, evaluateLiteral(balancedExpression(text, start)));
        else {
          const variable = /^[\w$]+/u.exec(text.slice(start))?.[0];
          if (variable) {
            const declaration = new RegExp(`\\b(?:const|let|var)\\s+${variable}\\s*=`, "u").exec(text);
            if (declaration) Object.assign(sources, evaluateLiteral(balancedExpression(text, declaration.index + declaration[0].length)));
          }
        }
      } catch (error) {
        throw new Error(`Could not read source records in ${path.relative(SITE, file)}: ${error.message}`);
      }
    }
  }
  return sources;
}

async function peopleRecords(scripts) {
  const people = new Map();
  for (const file of scripts) {
    const source = await readText(file);
    const assignment = /\bpeople\s*\[\s*(["'])([^"']+)\1\s*\]\s*=\s*/gu;
    for (const match of source.matchAll(assignment)) {
      const start = match.index + match[0].length;
      if (source[start] !== "{") continue;
      try { people.set(match[2], evaluateLiteral(balancedExpression(source, start))); }
      catch { /* Some app modules assign computed runtime records; page metadata remains authoritative. */ }
    }
  }
  return people;
}

async function parallelReadingRecords(scripts) {
  const initial = evaluateLiteral(await variableFrom(path.join(SITE, "letture.js"), "parallelReadings"));
  const readings = new Map(Object.entries(initial));
  for (const file of scripts) {
    const source = await readText(file);
    for (const match of source.matchAll(/\bObject\.assign\s*\(\s*parallelReadings\s*,\s*/gu)) {
      const additions = evaluateLiteral(balancedExpression(source, match.index + match[0].length));
      for (const [id, reading] of Object.entries(additions)) readings.set(id, reading);
    }
    const assignment = /\bparallelReadings\s*\[\s*(["'])([^"']+)\1\s*\]\s*=\s*/gu;
    for (const match of source.matchAll(assignment)) {
      const start = match.index + match[0].length;
      if (source[start] !== "{") continue;
      try { readings.set(match[2], evaluateLiteral(balancedExpression(source, start))); }
      catch (error) { throw new Error(`Could not read route ${match[2]}: ${error.message}`); }
    }
  }
  return readings;
}

function addSourceUsage(usages, id, href, context) {
  if (!id || !href) return;
  if (!usages.has(id)) usages.set(id, new Map());
  const pages = usages.get(id);
  pages.set(href, unique([pages.get(href) || [], context]));
}

function sourceRefs(value, callback) {
  if (Array.isArray(value)) {
    for (const item of value) sourceRefs(item, callback);
  } else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      if (key === "refs" && Array.isArray(item)) {
        for (const ref of item) if (typeof ref === "string") callback(ref);
      } else {
        sourceRefs(item, callback);
      }
    }
  }
}

function sourceDetail(item, lang, dictionaries, contextTitle) {
  const supplied = localize(item.detail, lang, dictionaries) || localize(item.origin, lang, dictionaries);
  if (supplied) return supplied;
  const by = localize(item.by, lang, dictionaries);
  const date = localize(item.date, lang, dictionaries);
  return [by, date, contextTitle].filter(Boolean).join(" · ");
}

function addSourceHit(indexes, item, href, contexts, dictionaries, key, contextTitles) {
  const titleValue = item.label || item.title || item.name || key;
  const titles = Object.fromEntries(LANGS.map(lang => [lang, localize(titleValue, lang, dictionaries)]));
  const context = contextTitles || indexes.pageTitles.get(href) || indexes.pageTitles.get(href.split("#")[0]);
  if (!context || LANGS.some(lang => !context[lang])) throw new Error(`Missing citation context for ${href}`);
  // Distinct works may share an archive landing page. Page fragments identify individual scans.
  const workKey = JSON.stringify([key, norm(titles.it).normalize("NFC").toLowerCase()]);
  if (!indexes.references.has(workKey)) indexes.references.set(workKey, indexes.references.size);
  const details = Object.fromEntries(LANGS.map(lang => [lang, sourceDetail(item, lang, dictionaries, context[lang])]));
  const keyTerm = String(key).includes("://") ? "" : key;
  const terms = [keyTerm, item.title, item.label, item.by, item.date, ...contexts, ...collectStrings(item.detail)];
  addHit(indexes, "source", titles, details, href, terms, [], { ref: indexes.references.get(workKey), context });
}

async function main() {
  const indexes = { it: [], en: [], sl: [], dictionaries: await readEditionDictionaries(),
    sourceHits: new Map(), references: new Map(), pageTitles: new Map() };
  const dictionaries = indexes.dictionaries;
  const names = await readJSON(path.join(SITE, "edizioni", "toponimi.json"));
  const staticPlaceSlugs = new Set(await pagesBySlug("luoghi"));
  const aliasesByStaticPlace = new Map([...staticPlaceSlugs].map(slug => [slug, []]));
  const atlasPlaces = evaluateLiteral(await variableFrom(path.join(SITE, "atlante.js"), "places"));
  const researchPlaceNames = evaluateLiteral(await variableFrom(path.join(SITE, "vite-ricerche.js"), "researchPlaceNames"));
  const studies = await Promise.all((await readdir(path.join(SITE, "edizioni", "ricerche")))
    .filter(name => name.endsWith(".json"))
    .sort()
    .map(async name => ({ data: await readJSON(path.join(SITE, "edizioni", "ricerche", name)), file: name })));
  const researchPeople = new Map(studies.flatMap(({data}) =>
    (data.people || []).map(person => [person.id, person])));
  const scripts = await appScripts();
  const [globalSources, personData, readings] = await Promise.all([
    sourceCatalog(scripts), peopleRecords(scripts), parallelReadingRecords(scripts),
  ]);
  const sourceUsages = new Map();
  const eventIds = new Set();
  function addEvent(id, date, title, description, terms) {
    if (!/^[a-z0-9-]+$/u.test(id || "") || eventIds.has(id)) throw new Error(`Invalid or duplicated chronology event: ${id}`);
    eventIds.add(id);
    const titles = {}, details = {};
    for (const lang of LANGS) {
      titles[lang] = localize(title, lang, dictionaries);
      details[lang] = [localize(date, lang, dictionaries), localize(description, lang, dictionaries)].join(" · ");
    }
    addHit(indexes, "event", titles, details, `index.html#cronologia/${id}`, [date, id, ...terms, ...collectStrings(title)]);
  }
  const chronology = evaluateLiteral(await variableFrom(path.join(SITE, "atlante.js"), "chronology"));
  for (const [date, title, description, era, source, related, id, sortYear] of chronology) {
    if (!sortYear && !/\d{4}/u.test(date)) throw new Error(`Missing chronology year for ${id}`);
    addEvent(id, date, title, description, [era, source, related?.title, sortYear]);
  }

  // People use the generated page metadata so the title and description match each edition.
  const people = await pagesBySlug("persone");
  const peopleBySlug = new Map();
  for (const slug of people) {
    const editions = {};
    let found = true;
    for (const lang of LANGS) {
      const file = path.join(SITE, lang === "it" ? "" : lang, "persone", slug, "index.html");
      try { editions[lang] = await pageInfo(file); } catch { found = false; break; }
    }
    if (!found) continue;
    peopleBySlug.set(slug, editions);
    const titles = Object.fromEntries(LANGS.map(lang => [lang, editions[lang].title]));
    const details = Object.fromEntries(LANGS.map(lang => [lang, editions[lang].detail]));
    const person = personData.get(slug) || researchPeople.get(slug) || {};
    const aliases = [
      ...Object.values(editions).map(page => page.title), slug, person.name, person.place,
      person.placeId, person.otherPlaceIds, person.years, person.whenLabel || person.when, person.eraId,
      person.headline, person.teaser, person.record?.title,
      ...(person.sections || []).map(section => section.title),
      ...(person.paragraphs || []).map(paragraph => paragraph.title),
    ];
    addHit(indexes, "person", titles, details, `persone/${slug}/index.html`, aliases);
    const data = personData.get(slug);
    if (data) sourceRefs(data, id => addSourceUsage(sourceUsages, id, `persone/${slug}/index.html`, Object.values(titles)));
  }

  // Thematic dossiers have their own result group instead of being mislabeled as studies or sources.
  const dossiers = await pagesBySlug("dossier");
  for (const slug of dossiers) {
    const editions = {};
    let found = true;
    for (const lang of LANGS) {
      const file = path.join(SITE, lang === "it" ? "" : lang, "dossier", slug, "index.html");
      try { editions[lang] = await pageInfo(file); } catch { found = false; break; }
    }
    if (!found) continue;
    const titles = Object.fromEntries(LANGS.map(lang => [lang, editions[lang].title]));
    const details = Object.fromEntries(LANGS.map(lang => [lang, editions[lang].detail]));
    const terms = [slug, ...Object.values(editions).flatMap(page => [page.title, page.detail])];
    addHit(indexes, "dossier", titles, details, `dossier/${slug}/index.html`, terms);
  }

  // The atlas gazetteer groups historical names that sometimes refer to separate places.
  // Split only its explicitly distinct city/camp groups so an alias cannot point at a neighbour.
  const gazetteerByForm = new Map();
  for (const place of names.places) {
    for (const form of [...place.forms, place.it, place.en, place.sl]) {
      if (!form) continue;
      const key = fold(form);
      const existing = gazetteerByForm.get(key);
      if (!existing || existing === place) gazetteerByForm.set(key, place);
    }
  }
  const nameGuide = studies.find(row => row.data.id === "nomi")?.data;
  for (const place of nameGuide?.places || []) {
    const groups = place.formGroups?.length ? place.formGroups : [{ forms: place.forms }];
    for (let i = 0; i < groups.length; i++) {
      const group = groups[i];
      const groupNames = (group.forms || []).map(form => form.name).filter(Boolean);
      const matchingGazetteer = groupNames.map(form => gazetteerByForm.get(fold(form))).find(Boolean);
      const titleByLang = {};
      for (const lang of LANGS) {
        const preferred = matchingGazetteer?.[lang] || groupNames.find(name => (group.forms || []).some(form => form.lang === lang && form.name === name)) || groupNames[0] || place.id;
        titleByLang[lang] = norm(preferred);
      }
      const groupedId = place.id === "gorizia" && i === 1 ? "nova-gorizia" : place.id === "arbe" && i === 1 ? "kampor" : place.id;
      const details = {};
      for (const lang of LANGS) {
        let detail = localize(place.note, lang, dictionaries);
        if (place.id === "gorizia" && i === 0) {
          detail = {
            it: "Gorizia, città sul lato italiano della frontiera.",
            en: "Gorizia, the city on the Italian side of the border.",
            sl: "Gorica, mesto na italijanski strani meje.",
          }[lang];
        } else if (place.id === "gorizia" && i === 1) {
          detail = {
            it: "Nova Gorica sorse sul lato jugoslavo del confine fissato nel 1947. Oggi è la città slovena che confina con Gorizia.",
            en: "Nova Gorica was built on the Yugoslav side of the border drawn in 1947. Today the Slovenian city borders Gorizia in Italy.",
            sl: "Nova Gorica je zrasla na jugoslovanski strani meje, določene leta 1947. Danes slovensko mesto meji na Gorico v Italiji.",
          }[lang];
        } else if (place.id === "arbe" && i === 0) {
          detail = {
            it: "Arbe è il nome italiano dell’isola di Rab e del suo capoluogo.",
            en: "Arbe is the Italian name for the island of Rab and its principal town.",
            sl: "Arbe je italijansko ime za otok Rab in njegovo glavno mesto.",
          }[lang];
        } else if (place.id === "arbe" && i === 1) {
          detail = {
            it: "Kampor, detta anche Campora, è la località della baia dove fu allestito il campo italiano nel 1942.",
            en: "Kampor, also called Campora, is the bay-side locality where the Italian camp was established in 1942.",
            sl: "Kampor je kraj ob zalivu, kjer so leta 1942 postavili italijansko taborišče.",
          }[lang];
        }
        details[lang] = detail;
      }
      const aliases = [groupNames, matchingGazetteer?.forms || [], matchingGazetteer?.it, matchingGazetteer?.en, matchingGazetteer?.sl, groupedId, place.id];
      if (staticPlaceSlugs.has(groupedId)) {
        aliasesByStaticPlace.get(groupedId).push(...aliases.flat(Infinity));
        const reading = place.mapEntry?.reading;
        if (reading) {
          aliasesByStaticPlace.get(groupedId).push(...collectStrings(reading.title),
            reading.article.author, reading.article.title, reading.article.journal);
        }
      } else {
        addHit(indexes, "place", titleByLang, details, `studi/nomi/index.html#${place.id}`, aliases);
      }
      for (const source of place.sources || []) {
        addSourceHit(indexes, source, `studi/nomi/index.html#${place.id}`, Object.values(titleByLang), dictionaries, source.url, titleByLang);
      }
    }
  }

  // Give every stable place page its own result while preserving names from the historical gazetteer.
  for (const slug of [...staticPlaceSlugs].sort()) {
    const editions = {};
    for (const lang of LANGS) {
      const file = path.join(SITE, lang === "it" ? "" : lang, "luoghi", slug, "index.html");
      editions[lang] = await pageInfo(file);
    }
    const titles = Object.fromEntries(LANGS.map(lang => [lang, editions[lang].title]));
    const details = Object.fromEntries(LANGS.map(lang => [lang, editions[lang].detail]));
    const place = atlasPlaces[slug] || {};
    const aliases = [slug, place.name, place.region, place.years, researchPlaceNames[slug] || [],
      ...Object.values(editions).flatMap(page => [page.title, page.detail]), aliasesByStaticPlace.get(slug) || []];
    addHit(indexes, "place", titles, details, `luoghi/${slug}/index.html`, aliases);
  }

  const facsimiles = new Map();
  // Each guide and chapter is separately searchable; chapter hrefs are checked against real IDs.
  for (const { data } of studies) {
    const slug = data.id;
    const page = `studi/${slug}/index.html`;
    const pageExists = await Promise.all(LANGS.map(lang => access(path.join(SITE, lang === "it" ? "" : lang, page)).then(() => true, () => false)));
    if (!pageExists.every(Boolean)) continue;
    const html = await readText(path.join(SITE, page));
    const detailLinks = [...html.matchAll(/href="(\?area-[^"]+)"/gu)].map(match => htmlDecode(match[1]));
    const titleByLang = Object.fromEntries(LANGS.map(lang => [lang, localize(data.title, lang, dictionaries)]));
    const detailByLang = Object.fromEntries(LANGS.map(lang => [lang, localize(data.intro, lang, dictionaries)]));
    addHit(indexes, "study", titleByLang, detailByLang, page, [slug, ...collectStrings(data.title)]);
    for (const chapter of data.chapters || []) {
      const href = `${page}#${chapter.id}`;
      const titles = Object.fromEntries(LANGS.map(lang => [lang, localize(chapter.title, lang, dictionaries)]));
      const details = Object.fromEntries(LANGS.map(lang => {
        const paragraphs = (chapter.paragraphs || []).map(value => localize(value, lang, dictionaries));
        const evidence = (chapter.evidence || []).flatMap(item => [localize(item.label, lang, dictionaries), localize(item.value, lang, dictionaries)]);
        const body = [localize(chapter.years, lang, dictionaries), ...paragraphs, ...evidence].filter(Boolean).join(" ");
        return [lang, norm(body)];
      }));
      const terms = [slug, chapter.id, chapter.years, ...collectStrings(chapter.title), chapter.people || [], chapter.placeId,
        ...(chapter.sources || []).map(source => source.title)];
      if (chapter.timeline) {
        const event = chapter.timeline;
        addEvent(slug + "-" + chapter.id, event.when, event.title, event.description, [event.sortDate, chapter.people, chapter.placeId]);
      }
      addHit(indexes, "study", titles, details, href, terms, chapter.searchTerms || []);
      if (chapter.captionIndex) {
        const indexTitles = Object.fromEntries(LANGS.map(lang => [lang, localize(chapter.captionIndex.title, lang, dictionaries)]));
        const indexDetails = Object.fromEntries(LANGS.map(lang => [lang, localize(chapter.captionIndex.note, lang, dictionaries)]));
        addHit(indexes, "study", indexTitles, indexDetails, `${page}#nomi-${chapter.id}`, Object.values(titles));
      }
      if (chapter.facsimile) {
        for (const image of [chapter.facsimile, ...(chapter.additionalFacsimiles || [])]) {
          const anchor = image === chapter.facsimile ? chapter.id : image.id;
          // Keep each printed row searchable, including names beyond the alias limit.
          for (const [i, row] of (image.captionRows || []).entries()) {
            const rowTitles = Object.fromEntries(LANGS.map(lang => [lang,
              [image.pageLabel, row.label].map(label => localize(label, lang, dictionaries)).join(" · ")
            ]));
            const names = Object.fromEntries(LANGS.map(lang => [lang, row.names.join(", ")]));
            addHit(indexes, "document", rowTitles, names, page + "#fila-" + anchor + "-" + (i + 1),
              [...Object.values(titles), chapter.placeId, ...row.names]);
          }
          const views = detailLinks.filter(link => link.endsWith(`#documento-${anchor}`));
          if (views.length !== (image.details || []).length) throw new Error(`Stale document details in ${page}#${anchor}`);
          for (const [i, view] of views.entries()) {
            const label = image.details[i].label;
            const context = Object.fromEntries(LANGS.map(lang => [lang,
              [titles[lang], localize(image.caption, lang, dictionaries)].join(" · ")
            ]));
            addHit(indexes, "document", label, context, page + view, [...collectStrings(label), ...Object.values(titles), chapter.years]);
          }
          const catalogue = image.catalogue;
          if (!catalogue?.id) continue;
          facsimiles.set(catalogue.id, {
            href: `${page}#documento-${anchor}`,
            terms: [catalogue.originalTitle, catalogue.by, catalogue.date, image.creator, image.pageLabel,
              ...Object.values(titleByLang), ...Object.values(titles), ...collectStrings(image.title), chapter.people, chapter.placeId],
          });
        }
      }
      for (const [i, source] of (chapter.sources || []).entries()) {
        const destination = chapter.paragraphSources ? `${page}#fonte-${slug}-${chapter.id}-${i + 1}` : href;
        addSourceHit(indexes, source, destination, [...Object.values(titleByLang), ...Object.values(titles)], dictionaries, source.url, titles);
      }
      sourceRefs(chapter, id => addSourceUsage(sourceUsages, id, href, [...Object.values(titles), ...Object.values(titleByLang)]));
    }
    for (const person of data.people || []) {
      const href = `persone/${person.id}/index.html`;
      for (const source of person.sources || []) addSourceHit(indexes, source, href, [titleByLang.it, titleByLang.en, titleByLang.sl], dictionaries, source.url);
    }
    for (const place of data.places || []) {
      const href = `${page}#${place.id}`;
      for (const source of place.sources || []) addSourceHit(indexes, source, href, [titleByLang.it, titleByLang.en, titleByLang.sl], dictionaries, source.url);
    }
  }

  // Actual document cards are assembled from the small JS data modules used by the atlas.
  const documentModules = [
    ["vite-ricerche.js", "researchDocuments"],
    ["studi-adriatici.js", "adriaticStudyDocuments"],
    ["studi-stampa.js", "stampaDocumentEntries"],
    ["vite-carso.js", "carsoDocumentEntries"],
  ];
  const documentParts = {};
  for (const [file, name] of documentModules) {
    try { documentParts[name] = evaluateLiteral(await variableFrom(path.join(SITE, file), name)); }
    catch { documentParts[name] = []; }
  }
  const docExpression = await expressionFrom(path.join(SITE, "documenti.js"), "const visualDocuments =");
  const documents = evaluateLiteral(docExpression, {
    researchDocuments: documentParts.researchDocuments || [],
    adriaticStudyDocuments: documentParts.adriaticStudyDocuments || [],
    stampaDocumentEntries: documentParts.stampaDocumentEntries || [],
    carsoDocumentEntries: documentParts.carsoDocumentEntries || [],
  });
  for (const item of documents) {
    const facsimile = facsimiles.get(item.id);
    const href = facsimile?.href || `index.html#documenti/${item.id}`;
    const titleByLang = item.id === "campagnuzza-parrocchia" ? {
      it: "Campagnuzza: il decreto della parrocchia nella Gazzetta Ufficiale (1956)",
      en: "Campagnuzza parish decree in the Official Gazette (1956)",
      sl: "Odlok o župniji Campagnuzza v uradnem listu (1956)",
    } : Object.fromEntries(LANGS.map(lang => [lang, localize(item.title, lang, dictionaries)]));
    const details = Object.fromEntries(LANGS.map(lang => [lang, localize(item.note, lang, dictionaries)]));
    const terms = [item.id, item.identifier || "", item.date, ...(facsimile?.terms || []), item.topic, item.sourceId, ...collectStrings(item.title), ...(item.related || []).map(x => x.label)];
    addHit(indexes, "document", titleByLang, details, href, terms);
    if (item.sourceId) {
      addSourceUsage(sourceUsages, item.sourceId, href, Object.values(titleByLang));
    }
  }

  // Period records come from the atlas's own era data, including its language dictionary.
  const eras = evaluateLiteral(await expressionFrom(path.join(SITE, "atlante.js"), "const eras ="));
  for (const [id, era] of Object.entries(eras)) {
    const titleByLang = Object.fromEntries(LANGS.map(lang => [lang, localize(era.title, lang, dictionaries)]));
    const detailByLang = Object.fromEntries(LANGS.map(lang => [lang, [localize(era.dates, lang, dictionaries), localize(era.dek, lang, dictionaries)].filter(Boolean).join(" · ")]));
    const href = `index.html#atlante/${id}`;
    addHit(indexes, "period", titleByLang, detailByLang, href, [id, era.dates, ...collectStrings(era.title), ...collectStrings(era.sections || []).map(section => section.title)]);
    sourceRefs(era, sourceId => addSourceUsage(sourceUsages, sourceId, href, [...Object.values(titleByLang), era.dates]));
  }

  // Film pages and excerpt segments share the localized headings generated for the editions.
  const catalog = await readJSON(path.join(SITE, "video", "catalogo.json"));
  const filmById = new Map();
  for (const film of catalog.films || []) {
    filmById.set(film.id, film);
    const titles = {}, details = {};
    for (const lang of LANGS) {
      const file = path.join(SITE, lang === "it" ? "" : lang, "video", film.slug, "index.html");
      const page = await pageInfo(file);
      titles[lang] = page.title || localize(film.title, lang, dictionaries);
      details[lang] = page.detail || localize(film.summary, lang, dictionaries);
    }
    addHit(indexes, "video", titles, details, `video/${film.slug}/index.html`, [film.slug, film.id, film.date, film.place, film.category, film.credit, ...collectStrings(titles)]);
    for (const source of film.references || []) {
      const detail = { title: source.label, url: source.url, by: film.credit, date: film.date, detail: source.label };
      addSourceHit(indexes, detail, `video/${film.slug}/index.html#references-heading`, Object.values(titles), dictionaries, source.url, titles);
    }
  }
  const excerpts = await readJSON(path.join(SITE, "video", "passaggi.json"));
  for (const [filmId, segments] of Object.entries(excerpts)) {
    const film = filmById.get(filmId);
    if (!film) continue;
    for (const segment of segments) {
      const titles = Object.fromEntries(LANGS.map(lang => [lang, localize(segment.title, lang, dictionaries)]));
      const seconds = Number(segment.seconds);
      const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
      const details = Object.fromEntries(LANGS.map(lang => [lang, `${localize(film.title, lang, dictionaries)} · ${time}`]));
      addHit(indexes, "video", titles, details, `video/${film.slug}/index.html#passaggio-${seconds}`, [film.slug, film.id, film.title, segment.seconds, time, ...collectStrings(segment.title)]);
    }
  }

  // Biographical itineraries open on the interactive map.
  const itineraryMaps = evaluateLiteral(await expressionFrom(path.join(SITE, "viaggi.js"), "const itineraryMaps ="));
  const itineraries = evaluateLiteral(await expressionFrom(path.join(SITE, "viaggi.js"), "const itineraryStories ="));
  for (const [id, story] of Object.entries(itineraries)) {
    const personNames = Object.fromEntries(LANGS.map(lang => [lang, peopleBySlug.get(id)?.[lang]?.title || personData.get(id)?.name || id]));
    const map = itineraryMaps[story.map] || {};
    const href = `index.html#itinerari/${id}`;
    const titles = personNames;
    const details = Object.fromEntries(LANGS.map(lang => [lang, [localize(story.title, lang, dictionaries), localize(story.summary, lang, dictionaries)].filter(Boolean).join(" · ")]));
    addHit(indexes, "route", titles, details, href, [id, story.years, map.label, story.title, ...Object.values(personNames), ...(story.stops || []).map(stop => stop.place)]);
    for (const stop of story.stops || []) {
      const stopHref = `index.html#itinerari/${id}/${stop.id}`;
      const stopTitles = Object.fromEntries(LANGS.map(lang => [lang, localize(stop.title, lang, dictionaries)]));
      const stopDetails = Object.fromEntries(LANGS.map(lang => [lang, [localize(stop.date, lang, dictionaries), localize(stop.place, lang, dictionaries), localize(stop.text, lang, dictionaries)].filter(Boolean).join(" · ")]));
      addHit(indexes, "route", stopTitles, stopDetails, stopHref, [id, story.title, story.years, ...Object.values(personNames), stop.id, stop.place, stop.date]);
      for (const ref of stop.refs || []) addSourceUsage(sourceUsages, ref, stopHref, [story.title, stop.title, stop.place]);
    }
  }
  for (const [id, reading] of readings) {
    const href = `letture/${id}/index.html`;
    const titleByLang = Object.fromEntries(LANGS.map(lang => [lang, localize(reading.title, lang, dictionaries)]));
    const detailByLang = Object.fromEntries(LANGS.map(lang => [lang, localize(reading.teaser, lang, dictionaries)]));
    const peopleNames = [...reading.people, ...(reading.further?.people || [])].map(personId => peopleBySlug.get(personId)?.it?.title || personId);
    const documentTitles = (reading.documents || []).map(document => document.title);
    addHit(indexes, "route", titleByLang, detailByLang, href, [id, reading.period, reading.places, peopleNames, documentTitles, ...collectStrings(reading.title)]);
    sourceRefs(reading, sourceId => addSourceUsage(sourceUsages, sourceId, href, [...Object.values(titleByLang), ...collectStrings(reading.places)]));
  }

  for (const [id, pages] of sourceUsages) {
    const record = globalSources[id];
    if (!record) continue;
    const source = id === "campagnuzza-atto" ? {
      ...record,
      title: {
        it: "Campagnuzza: decreto della parrocchia nella Gazzetta Ufficiale (1956)",
        en: "Campagnuzza parish decree in the Official Gazette (1956)",
        sl: "Odlok o župniji Campagnuzza v uradnem listu (1956)",
      },
    } : record;
    for (const [href, contexts] of pages) {
      addSourceHit(indexes, source, href, [id, ...contexts], dictionaries, source.url || id);
    }
  }

  // Validate the contract and every generated destination before writing any index.
  const passages = {};
  for (const lang of LANGS) {
    const editionRoot = lang === "it" ? SITE : path.join(SITE, lang);
    const destinations = new Set(indexes[lang].map(hit => hit.href));
    const pages = new Set(indexes[lang].filter(hit => hit.kind === "person" || hit.kind === "study")
      .map(hit => hit.href.split("#")[0]));
    passages[lang] = {};
    for (const page of pages) {
      const rows = readingPassages(await readText(path.join(editionRoot, page)));
      if (page.startsWith("persone/") && !rows.length) throw new Error(`Missing biography text: ${lang}/${page}`);
      for (const row of rows) {
        const chapter = row.id.slice("passo-".length).replace(/-\d+$/u, "");
        const href = page.startsWith("persone/") ? page : page + "#" + chapter;
        if (!destinations.has(href)) throw new Error(`Missing passage parent: ${lang}/${href}`);
        await assertTarget(page + "#" + row.id, lang);
        (passages[lang][href] ??= []).push(row);
      }
    }
    for (const hit of indexes[lang]) {
      if (hit.kind === "source" && (!Number.isInteger(hit.ref) || !hit.context)) throw new Error(`Missing reference in ${lang}: ${hit.title}`);
      const expected = hit.kind === "source" ? "context,detail,href,kind,ref,terms,title" : "detail,href,kind,terms,title";
      if (Object.keys(hit).sort().join(",") !== expected) throw new Error(`Invalid hit keys in ${lang}: ${hit.title}`);
      if (typeof hit.title !== "string" || typeof hit.detail !== "string" || !Array.isArray(hit.terms) || hit.terms.some(term => typeof term !== "string")) throw new Error(`Invalid hit values in ${lang}: ${hit.title}`);
      if (hit.detail.length > 220 || hit.terms.length > 40 || hit.terms.some(term => term.length > 160)) throw new Error(`Oversized search result text in ${lang}: ${hit.title}`);
      await assertTarget(hit.href, lang);
    }
  }
  await mkdir(OUT, { recursive: true });
  for (const lang of LANGS) {
    const target = path.join(OUT, `indice-${lang}.js`);
    const brand = {it:"Storie del confine orientale",en:"Stories from the Eastern Borderlands",sl:"Zgodbe z vzhodne meje"}[lang];
    const payload = JSON.stringify({ lang, hits: indexes[lang], passages: passages[lang] }).replaceAll("Tracce di confine",brand);
    await writeFile(target, `window.TRACCE_SEARCH_INDEX = ${payload};\n`, "utf8");
    await rm(path.join(OUT, `indice-${lang}.json`), { force: true });
    const byKind = Object.fromEntries([...KINDS].map(kind => [kind, indexes[lang].filter(hit => hit.kind === kind).length]));
    process.stdout.write(`${path.relative(SITE, target)}: ${indexes[lang].length} hits ${JSON.stringify(byKind)}\n`);
  }
}

main().catch(error => { console.error(error.stack || error); process.exitCode = 1; });
