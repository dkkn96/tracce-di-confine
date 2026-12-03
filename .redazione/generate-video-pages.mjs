import { readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Usage: node .redazione/generate-video-pages.mjs [site-root] [output-root] [catalog.json]
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const [siteArg, outputArg, catalogArg] = process.argv.slice(2);
const site = path.resolve(siteArg || path.join(scriptDir, ".."));
const output = path.resolve(outputArg || site);
const catalogPath = path.resolve(catalogArg || path.join(site, "video", "catalogo.json"));
const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const homeHtml = await readFile(path.join(site, "index.html"), "utf8");
const homeMatch = homeHtml.match(/<link\s+rel="home"\s+href="([^"]+)"\s*>/i);
if (!homeMatch) throw new Error("Could not find the site's rel=home URL in index.html");
const siteUrl = new URL(homeMatch[1]);

function requiredText(value, label) {
  if (typeof value !== "string" || !value.trim()) throw new Error(`${label} must be a non-empty string`);
  return value.trim();
}

function webUrl(value, label) {
  const parsed = new URL(requiredText(value, label));
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") throw new Error(`${label} must use http or https`);
  return parsed.href;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function cleanSlug(value, label) {
  const slug = requiredText(value, label);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`${label} has an invalid slug: ${slug}`);
  return slug;
}

function validDate(value, label) {
  const date = requiredText(value, label);
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00Z`) : null;
  if (!parsed || !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    throw new Error(`${label} must be a valid YYYY-MM-DD date`);
  }
  return date;
}

function dateLabel(date) {
  return new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${date}T00:00:00Z`));
}

function categoryId(value) {
  const base = value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "tema";
  return base;
}

function routeFromRoot(fromDir, href) {
  const raw = requiredText(href, "related.href");
  if (raw.startsWith("/") || raw.startsWith("\\") || /^[a-z][a-z0-9+.-]*:/i.test(raw)) {
    throw new Error(`related.href must be relative to the site root: ${raw}`);
  }
  const pathPart = raw.split(/[?#]/, 1)[0];
  let decodedPath;
  try { decodedPath = decodeURIComponent(pathPart); }
  catch { throw new Error(`related.href has an invalid encoded path: ${raw}`); }
  if (!pathPart || decodedPath.includes("\\") || decodedPath.split("/").some(segment => segment === ".." || segment === ".")) {
    throw new Error(`related.href cannot leave the site root: ${raw}`);
  }
  const target = new URL(raw, "https://site.invalid/");
  if (target.origin !== "https://site.invalid" || !target.pathname.startsWith("/")) {
    throw new Error(`related.href must stay inside the site: ${raw}`);
  }
  const from = fromDir ? fromDir.split("/") : [];
  const to = decodeURIComponent(target.pathname.slice(1)).split("/");
  let common = 0;
  while (common < from.length && common < to.length && from[common] === to[common]) common++;
  const relative = [...Array(from.length - common).fill(".."), ...to.slice(common)].join("/") || "index.html";
  return relative + target.search + target.hash;
}

function localizedText(value, label) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(`${label} must contain it, en, and sl strings`);
  return Object.fromEntries(["it", "en", "sl"].map(lang => [lang, requiredText(value[lang], `${label}.${lang}`)]));
}

function internalRootRoute(fromDir, href, label) {
  const raw = requiredText(href, label);
  if (raw.startsWith("\\") || raw.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(raw)) {
    throw new Error(`${label} must be a site-root path: ${raw}`);
  }
  const pathPart = raw.split(/[?#]/, 1)[0].replace(/^\/+/, "");
  let decodedPath;
  try { decodedPath = decodeURIComponent(pathPart); }
  catch { throw new Error(`${label} has an invalid encoded path: ${raw}`); }
  if (!pathPart || decodedPath.includes("\\") || decodedPath.split("/").some(segment => segment === ".." || segment === ".")) {
    throw new Error(`${label} cannot leave the site root: ${raw}`);
  }
  const target = new URL(raw, "https://site.invalid/");
  if (target.origin !== "https://site.invalid" || !target.pathname.startsWith("/")) {
    throw new Error(`${label} must stay inside the site: ${raw}`);
  }
  const from = fromDir ? fromDir.split("/") : [];
  const to = decodeURIComponent(target.pathname.slice(1)).split("/");
  let common = 0;
  while (common < from.length && common < to.length && from[common] === to[common]) common++;
  const relative = [...Array(from.length - common).fill(".."), ...to.slice(common)].join("/") || "index.html";
  return relative + target.search + target.hash;
}

function normalizedFilms(data) {
  if (!data || typeof data !== "object") throw new Error("Catalog must be an object");
  if (!data.channel || typeof data.channel !== "object") throw new Error("Catalog must contain channel");
  const channel = {
    name: requiredText(data.channel.name, "channel.name"),
    url: webUrl(data.channel.url, "channel.url")
  };
  if (!Array.isArray(data.films)) throw new Error("Catalog films must be an array");
  const slugs = new Set();
  const ids = new Set();
  const films = data.films.map((raw, index) => {
    const label = `films[${index}]`;
    const film = {
      slug: cleanSlug(raw?.slug, `${label}.slug`),
      id: requiredText(raw?.id, `${label}.id`),
      title: requiredText(raw?.title, `${label}.title`),
      date: validDate(raw?.date, `${label}.date`),
      seconds: raw?.seconds,
      category: requiredText(raw?.category, `${label}.category`),
      place: requiredText(raw?.place, `${label}.place`),
      credit: requiredText(raw?.credit, `${label}.credit`),
      channel: raw?.channel ? {
        name: requiredText(raw.channel.name, `${label}.channel.name`),
        url: webUrl(raw.channel.url, `${label}.channel.url`)
      } : channel,
      summary: requiredText(raw?.summary, `${label}.summary`),
      context: requiredText(raw?.context, `${label}.context`),
      cover: raw?.cover ?? false,
      coverLanguages: raw?.coverLanguages ?? [],
      coverAlt: raw?.coverAlt ? localizedText(raw.coverAlt, label + ".coverAlt") : null,
      coverAttribution: raw?.coverAttribution ? {
        caption: localizedText(raw.coverAttribution.caption, `${label}.coverAttribution.caption`),
        sourceUrl: webUrl(raw.coverAttribution.sourceUrl, `${label}.coverAttribution.sourceUrl`),
        sourceLabel: localizedText(raw.coverAttribution.sourceLabel, `${label}.coverAttribution.sourceLabel`),
        alt: localizedText(raw.coverAttribution.alt, `${label}.coverAttribution.alt`)
      } : null,
      related: raw?.related ?? [],
      references: raw?.references ?? []
    };
    if (typeof film.cover !== "boolean") throw new Error(`${label}.cover must be a boolean when present`);
    if (!Array.isArray(film.coverLanguages) || film.coverLanguages.some(lang => !["en","sl"].includes(lang))
        || (film.coverLanguages.length && !film.cover)) throw new Error(`${label}.coverLanguages requires a cover and supported editions`);
    if (film.coverAttribution && !film.cover) throw new Error(`${label}.coverAttribution requires a cover image`);
    if (!/^[A-Za-z0-9_-]{11}$/.test(film.id)) throw new Error(`${label}.id must be an 11-character YouTube video ID`);
    if (!Number.isSafeInteger(film.seconds) || film.seconds < 0) throw new Error(`${label}.seconds must be a non-negative integer`);
    if (slugs.has(film.slug)) throw new Error(`Duplicate film slug: ${film.slug}`);
    if (ids.has(film.id)) throw new Error(`Duplicate YouTube video ID: ${film.id}`);
    slugs.add(film.slug);
    ids.add(film.id);
    if (!Array.isArray(film.related) || !Array.isArray(film.references)) throw new Error(`${label}.related and ${label}.references must be arrays`);
    const relatedSeen = new Set();
    film.related = film.related.map((item, relIndex) => {
      const relLabel = `${label}.related[${relIndex}]`;
      const relation = {
        label: requiredText(item?.label, `${relLabel}.label`),
        href: requiredText(item?.href, `${relLabel}.href`)
      };
      // Validate now, before rendering any output. Keep the first meaningful label for a route.
      routeFromRoot("video", relation.href);
      return relation;
    }).filter(relation => {
      if (relatedSeen.has(relation.href)) return false;
      relatedSeen.add(relation.href);
      return true;
    });
    const referenceSeen = new Set();
    film.references = film.references.map((item, refIndex) => {
      const refLabel = `${label}.references[${refIndex}]`;
      return {
        label: requiredText(item?.label, `${refLabel}.label`),
        url: webUrl(item?.url, `${refLabel}.url`)
      };
    }).filter(reference => {
      if (referenceSeen.has(reference.url)) return false;
      referenceSeen.add(reference.url);
      return true;
    });
    return film;
  });
  return films;
}

const films = normalizedFilms(catalog);
const chapterPath = path.join(path.dirname(catalogPath), "passaggi.json");
let chapterSource = {};
try {
  chapterSource = JSON.parse(await readFile(chapterPath, "utf8"));
} catch (error) {
  if (error.code !== "ENOENT" || !catalogArg) throw error;
}
const indexedFilms = new Map(films.map(film=>[film.id,film]));
for (const [id, chapters] of Object.entries(chapterSource)) {
  const film = indexedFilms.get(id);
  if (!film || !Array.isArray(chapters) || !chapters.length) throw new Error("Unmatched video chapters: " + id);
  let previous = -1;
  for (const chapter of chapters) {
    if (!Number.isInteger(chapter.seconds) || chapter.seconds <= previous || chapter.seconds >= film.seconds)
      throw new Error("Invalid chapter time for " + film.slug);
    for (const lang of ["it", "en", "sl"]) requiredText(chapter.title?.[lang], film.slug + " · " + lang);
    previous = chapter.seconds;
  }
  film.chapters = chapters;
}

async function optionalJson(file, fallback) {
  try { return JSON.parse(await readFile(file, "utf8")); }
  catch (error) {
    if (error.code === "ENOENT") return fallback;
    throw error;
  }
}

const filmsBySlug = new Map(films.map(film => [film.slug, film]));
const pathwaySource = await optionalJson(path.join(path.dirname(catalogPath), "percorsi.json"), []);
if (!Array.isArray(pathwaySource)) throw new Error("video/percorsi.json must contain an array");
const pathwayIds = new Set();
const pathways = pathwaySource.map((raw, index) => {
  const label = `percorsi[${index}]`;
  const id = cleanSlug(raw?.id, `${label}.id`);
  if (pathwayIds.has(id)) throw new Error(`Duplicate viewing path id: ${id}`);
  pathwayIds.add(id);
  if (!Array.isArray(raw?.stops) || !raw.stops.length) throw new Error(`${label}.stops must be a non-empty array`);
  const stops = raw.stops.map((stop, stopIndex) => {
    const stopLabel = `${label}.stops[${stopIndex}]`;
    const film = cleanSlug(stop?.film, `${stopLabel}.film`);
    const linkedFilm = filmsBySlug.get(film);
    if (!linkedFilm) throw new Error(`${stopLabel}.film does not match a catalog film: ${film}`);
    if (!Number.isSafeInteger(stop?.seconds) || stop.seconds < 0 || stop.seconds >= linkedFilm.seconds) {
      throw new Error(`${stopLabel}.seconds must be a time within ${film}`);
    }
    return { film, seconds: stop.seconds, note: localizedText(stop.note, `${stopLabel}.note`) };
  });
  const source = raw?.source;
  return {
    id,
    title: localizedText(raw?.title, `${label}.title`),
    introduction: localizedText(raw?.introduction, `${label}.introduction`),
    stops,
    source: {
      label: localizedText(source?.label, `${label}.source.label`),
      url: webUrl(source?.url, `${label}.source.url`)
    }
  };
});

const pathwaysByFilm = new Map();
for (const pathway of pathways) {
  for (const stop of pathway.stops) {
    const entries = pathwaysByFilm.get(stop.film) || [];
    entries.push({ pathway, stop });
    pathwaysByFilm.set(stop.film, entries);
  }
}

const officinaSource = await optionalJson(path.join(path.dirname(catalogPath), "officina.json"), null);
let officina = null;
if (officinaSource !== null) {
  if (!officinaSource || typeof officinaSource !== "object" || Array.isArray(officinaSource)) {
    throw new Error("video/officina.json must contain an object");
  }
  const film = cleanSlug(officinaSource.film, "officina.film");
  if (!filmsBySlug.has(film)) throw new Error(`officina.film does not match a catalog film: ${film}`);
  if (!Array.isArray(officinaSource.paragraphs) || !officinaSource.paragraphs.length) {
    throw new Error("officina.paragraphs must be a non-empty array");
  }
  if (!Array.isArray(officinaSource.refs)) throw new Error("officina.refs must be an array");
  officina = {
    id: cleanSlug(officinaSource.id || `officina-${film}`, "officina.id"),
    film,
    title: localizedText(officinaSource.title, "officina.title"),
    paragraphs: officinaSource.paragraphs.map((paragraph, index) => localizedText(paragraph, `officina.paragraphs[${index}]`)),
    refs: officinaSource.refs.map((reference, index) => ({
      title: requiredText(reference?.title, `officina.refs[${index}].title`),
      label: localizedText(reference.label, `officina.refs[${index}].label`),
      url: webUrl(reference?.url, `officina.refs[${index}].url`)
    })),
    related: officinaSource.related ? {
      label: localizedText(officinaSource.related.label, "officina.related.label"),
      href: internalRootRoute(`video/${film}`, officinaSource.related.href, "officina.related.href")
    } : null,
    image: officinaSource.image ? {
      src: internalRootRoute(`video/${film}`, officinaSource.image.src, "officina.image.src"),
      credit: requiredText(officinaSource.image.credit, "officina.image.credit"),
      license: requiredText(officinaSource.image.license, "officina.image.license"),
      url: webUrl(officinaSource.image.url, "officina.image.url"),
      licenseUrl: webUrl(officinaSource.image.licenseUrl, "officina.image.licenseUrl"),
      alt: localizedText(officinaSource.image.alt, "officina.image.alt"),
      caption: localizedText(officinaSource.image.caption, "officina.image.caption")
    } : null
  };
}

function clockTime(seconds) {
  const hours = Math.floor(seconds/3600);
  const minutes = Math.floor(seconds/60) % 60;
  const last = String(seconds % 60).padStart(2, "0");
  return hours ? `${hours}:${String(minutes).padStart(2, "0")}:${last}` : `${minutes}:${last}`;
}

function citeMoment(film, seconds) {
  return `<button type="button" class="cite-action" data-cite-seconds="${seconds}" data-credit="${escapeHtml(film.credit)}">Cita il passaggio</button>`;
}

function chapterList(film, forIndex=false) {
  return `<ol class="film-chapter-list">${film.chapters.map(({seconds,title}) => {
    const time = clockTime(seconds);
    const href = forIndex ? film.slug + "/index.html?t=" + seconds + "#passaggio-" + seconds :
      "https://www.youtube.com/watch?v=" + film.id + "&t=" + seconds + "s";
    const attrs = forIndex ? "" : ` id="passaggio-${seconds}"`;
    const action = forIndex ? "" : ` data-play-from="${seconds}"`;
    return `<li${attrs} data-film-moment><a href="${escapeHtml(href)}"${action}><time datetime="PT${seconds}S">${time}</time><span>${escapeHtml(title.it)}</span></a>${forIndex ? "" : citeMoment(film,seconds)}</li>`;
  }).join("")}</ol>`;
}

function chapterIndex() {
  const indexed = films.filter(film=>film.chapters);
  if (!indexed.length) return `<section class="film-moment-index film-moment-empty" id="passaggi" aria-labelledby="moment-index-heading"><h2 id="moment-index-heading">Indice dei passaggi video</h2><p>Non sono disponibili passaggi indicizzati per questi filmati.</p></section>`;
  const groups = indexed.map(film=>`<section class="film-moment-group" data-moment-group><h3>${escapeHtml(film.title)}</h3>${chapterList(film,true)}</section>`).join("");
  return `<details class="film-moment-index" id="passaggi"><summary>Indice dei passaggi video</summary>
    <div class="film-moment-content"><div data-moment-search hidden><label for="moment-query">Cerca per tema, persona o luogo</label><input id="moment-query" type="search" autocomplete="off"><p role="status" aria-live="polite"></p></div>
    <div class="film-moment-groups">${groups}</div></div></details>`;
}

function articleChapters(film) {
  if (!film.chapters) return "";
  return `<section class="film-chapters" aria-labelledby="chapters-heading"><h2 id="chapters-heading">Passaggi del filmato</h2>
    ${chapterList(film)}<p class="player-note">I minuti indicano l’inizio dei passaggi nella registrazione. I titoli redazionali si basano sui sottotitoli automatici italiani.</p></section>`;
}

function viewingPaths() {
  if (!pathways.length) return `<section class="viewing-paths viewing-paths-empty" id="percorsi-di-visione" aria-labelledby="viewing-paths-heading"><header class="supporting-heading"><h2 id="viewing-paths-heading">Percorsi di visione</h2></header><p>I percorsi di visione sono in preparazione.</p></section>`;
  const cards = pathways.map(pathway => `<details class="viewing-path" id="percorso-di-visione-${pathway.id}">
    <summary>${escapeHtml(pathway.title.it)}</summary>
    <div class="viewing-path-content"><p>${escapeHtml(pathway.introduction.it)}</p>
      <ol>${pathway.stops.map(stop => {
        const film = filmsBySlug.get(stop.film);
        const time = clockTime(stop.seconds);
        return `<li><a class="viewing-path-stop" href="${escapeHtml(`${stop.film}/index.html?t=${stop.seconds}#passaggio-${stop.seconds}`)}"><time datetime="PT${stop.seconds}S">${time}</time><span><strong>${escapeHtml(film.title)}</strong><span>${escapeHtml(stop.note.it)}</span></span></a></li>`;
      }).join("\n")}</ol>
      <p class="viewing-path-source">Fonte: <a href="${escapeHtml(pathway.source.url)}">${escapeHtml(pathway.source.label.it)}<span aria-hidden="true"> ↗</span></a></p>
    </div>
  </details>`).join("\n");
  return `<section class="viewing-paths" id="percorsi-di-visione" aria-labelledby="viewing-paths-heading">
    <header class="supporting-heading"><h2 id="viewing-paths-heading">Percorsi di visione</h2><p>Per ogni tema puoi confrontare due passaggi al minuto indicato e leggere una fonte scritta.</p></header>
    <div class="viewing-path-list">${cards}</div>
  </section>`;
}

function articlePathwayStops(film) {
  const entries = pathwaysByFilm.get(film.slug) || [];
  if (!entries.length) return "";
  const grouped = new Map();
  for (const entry of entries) {
    const stops = grouped.get(entry.stop.seconds) || [];
    stops.push(entry);
    grouped.set(entry.stop.seconds, stops);
  }
  const chapterTimes = new Set((film.chapters || []).map(chapter => chapter.seconds));
  const rows = [...grouped.entries()].sort(([a], [b]) => a - b).map(([seconds, matches]) => {
    const time = clockTime(seconds);
    const notes = matches.map(({ stop, pathway }) => `<p>${escapeHtml(stop.note.it)} <a class="pathway-return" href="../index.html#percorso-di-visione-${pathway.id}"><span>Torna al percorso</span> · <span>${escapeHtml(pathway.title.it)}</span></a></p>`).join("");
    const id = chapterTimes.has(seconds) ? "" : ` id="passaggio-${seconds}"`;
    const youtube = `https://www.youtube.com/watch?v=${film.id}&t=${seconds}s`;
    return `<li${id}><a class="pathway-time" href="${youtube}" data-play-from="${seconds}"><span class="sr-only">Riproduci da </span><time datetime="PT${seconds}S">${time}</time></a><div class="pathway-stop-notes">${notes}${chapterTimes.has(seconds) ? "" : citeMoment(film,seconds)}</div></li>`;
  }).join("\n");
  return `<section class="film-pathway-stops" aria-labelledby="film-pathway-heading"><h2 id="film-pathway-heading">Passaggi nei percorsi di visione</h2><ol class="film-pathway-list">${rows}</ol></section>`;
}


function pageHeader({ article }) {
  const root = article ? "../../index.html" : "../index.html";
  const catalogHref = article ? "../index.html" : "index.html";
  const logo = article ? "../../assets/segno.svg" : "../assets/segno.svg";
  return `<a class="skip" href="#contenuto">Salta al contenuto</a>
  <header class="masthead">
    <div class="wrap header-inner">
      <a class="brand" href="${root}#inizio" aria-label="Tracce di confine, inizio"><img src="${logo}" alt="" width="39" height="39"><span>Tracce di confine</span></a>
      <span class="brand-sub">Atlante storico<br>dell’Adriatico orientale</span>
      <nav aria-label="Navigazione principale">
        <a href="${root}#vite">Storie</a><a href="${root}#atlante">Periodi</a><a href="${root}#luoghi">Luoghi</a><a href="${root}#carta">Carta</a><a href="${catalogHref}" aria-current="page">Video</a><a href="${root}#percorsi">Dossier</a><a href="${root}#fonti">Fonti</a><a href="${article ? "../../" : "../"}studi/index.html">Studi</a>
      </nav>
    </div>
  </header>`;
}

function pageFooter({ article }) {
  const root = article ? "../../index.html" : "../index.html";
  const catalogHref = article ? "../index.html" : "index.html";
  return `<footer class="page-foot"><div class="wrap foot-inner">
    <a href="${root}#inizio" class="foot-brand"><img src="${article ? "../../assets/segno.svg" : "../assets/segno.svg"}" alt="" width="25" height="25">Tracce di confine</a>
    <span>Atlante storico e documentario</span><a class="foot-return" href="${catalogHref}">${article ? "Tutti i film" : "Apri la videoteca"}</a><a class="foot-credits-link" href="${article ? "../../crediti-riproduzioni/index.html" : "../crediti-riproduzioni/index.html"}" data-credit-link="yes">Crediti e riproduzioni</a>
  </div></footer>`;
}

function filmMetadata(film, { showDuration = true } = {}) {
  const duration = showDuration ? `<span><span class="sr-only">Durata: </span><time datetime="PT${film.seconds}S">${clockTime(film.seconds)}</time></span>` : "";
  return `<p class="film-meta"><span>${escapeHtml(film.place)}</span><span>${escapeHtml(film.category)}</span><time datetime="${film.date}">${dateLabel(film.date)}</time>${duration}</p>`;
}

function posterDuration(film) {
  const time = clockTime(film.seconds);
  return `<time class="poster-duration" datetime="PT${film.seconds}S"><span class="sr-only">Durata: </span>${time}</time>`;
}

function coverImage(film, { relativeRoot, loading = "lazy", sizes, viewName } = {}) {
  if (!film.cover) return "";
  const stem = `${relativeRoot}assets/locandine/${film.slug}`;
  return `<img class="film-cover" src="${stem}-896.webp" srcset="${stem}-480.webp 480w, ${stem}-896.webp 896w, ${stem}-1280.webp 1280w" sizes="${sizes}" width="1280" height="720" alt="${escapeHtml(film.coverAttribution?.alt.it || film.coverAlt?.it || "")}" loading="${loading}" decoding="async"${loading === "eager" ? " fetchpriority=\"high\"" : ""}${viewName ? ` style="--cover-transition:${viewName}"` : ""}>`;
}

function posterAttribution(film, className = "poster-credit") {
  if (!film.coverAttribution) return "";
  const { caption, sourceLabel, sourceUrl } = film.coverAttribution;
  return `<p class="${className}"><span>${escapeHtml(caption.it)}</span> · <a href="${escapeHtml(sourceUrl)}">${escapeHtml(sourceLabel.it)}<span aria-hidden="true"> ↗</span></a></p>`;
}

function coverCredit(film, className = "poster-credit") {
  return posterAttribution(film, className) || (film.cover ? `<p class="${className}">Illustrazione editoriale generata con IA.</p>` : "");
}

function thumbnail(film, { page = "catalog", loading = "lazy" } = {}) {
  const relativeRoot = page === "article" ? "../../" : "../";
  const sizes = page === "article"
    ? "(min-width: 1024px) 55vw, calc(100vw - 2.5rem)"
    : "(min-width: 1280px) 30vw, (min-width: 700px) 50vw, calc(100vw - 2.5rem)";
  const poster = film.cover
    ? coverImage(film, { relativeRoot, loading, sizes, viewName: `film-cover-${film.slug}` })
    : `<div class="film-thumb-fallback" role="img" aria-label="Anteprima del film: ${escapeHtml(film.title)}" style="background-image:url('https://i.ytimg.com/vi/${film.id}/hqdefault.jpg'),url('${page === "article" ? "../" : ""}anteprima.svg')"></div>`;
  return `<div class="film-thumb">${poster}${posterDuration(film)}</div>`;
}

function originalLink(film) {
  return `<a class="external-film" href="https://www.youtube.com/watch?v=${film.id}">Video originale su YouTube<span aria-hidden="true"> ↗</span></a>`;
}

function card(film) {
  return `<article class="film-card" data-film-card data-category="${escapeHtml(film.category)}">
    <a class="film-card-main" href="${film.slug}/index.html">${thumbnail(film)}<div class="film-card-copy"><h3>${escapeHtml(film.title)}</h3><p>${escapeHtml(film.summary)}</p>${filmMetadata(film, { showDuration: false })}</div></a>
    ${posterAttribution(film)}
    ${originalLink(film)}
  </article>`;
}

const categoryIds = new Map();
const usedCategoryIds = new Set();
for (const film of films) {
  if (!categoryIds.has(film.category)) {
    const base = categoryId(film.category);
    let current = base;
    let suffix = 2;
    while (usedCategoryIds.has(current)) current = `${base}-${suffix++}`;
    usedCategoryIds.add(current);
    categoryIds.set(film.category, current);
  }
}

function catalogHero(intro, featured) {
  const featureLink = featured ? `<a class="video-hero-feature" href="${featured.slug}/index.html">
    ${coverImage(featured, { relativeRoot: "../", loading: "eager", sizes: "(min-width: 900px) 48vw, 100vw", viewName: `film-cover-${featured.slug}` }) || `<div class="film-thumb-fallback" role="img" aria-label="Anteprima del film: ${escapeHtml(featured.title)}" style="background-image:url('https://i.ytimg.com/vi/${featured.id}/hqdefault.jpg'),url('anteprima.svg')"></div>`}
    <span class="video-hero-feature-caption"><span>In primo piano</span><strong>${escapeHtml(featured.title)}</strong><span>Apri il filmato<span aria-hidden="true"> ↗</span></span></span>
  </a>` : "";
  return `<header class="video-hero${featured ? " video-hero-featured" : ""}">
    <h1 id="video-hero-title"><span>Videoteca del confine orientale</span></h1>
    ${featured ? `<div class="video-hero-art">${featureLink}${coverCredit(featured, "video-art-credit")}</div>` : ""}
    <div class="video-hero-copy"><p class="video-lead">${intro}</p>
      <nav class="video-shortcuts" aria-label="Indice della videoteca"><a href="#catalogo">Catalogo</a><a href="#percorsi-di-visione">Percorsi di visione</a><a href="#passaggi">Indice dei passaggi</a></nav>
    </div>
  </header>`;
}

function catalogDocument() {
  const categories = [...new Set(films.map(film => film.category))];
  const groups = categories.map(category => {
    const groupFilms = films.filter(film => film.category === category);
    return `<section class="film-theme" id="tema-${categoryIds.get(category)}" aria-labelledby="tema-title-${categoryIds.get(category)}" data-film-theme>
      <h2 id="tema-title-${categoryIds.get(category)}">${escapeHtml(category)}</h2><div class="film-grid">${groupFilms.map(card).join("\n")}</div>
    </section>`;
  }).join("\n");
  const topicLinks = films.length > 8 && categories.length > 1 ? `<nav class="topic-index" aria-label="Indice dei tipi di filmato"><span class="topic-label">Tipo di filmato</span><ul>${categories.map(category => `<li><a href="#tema-${categoryIds.get(category)}">${escapeHtml(category)}</a></li>`).join("")}</ul></nav>` : "";
  const filter = films.length > 8 && categories.length > 1 ? `<div class="film-filter" data-category-filter hidden><label for="film-theme-select">Tipo di filmato</label><select id="film-theme-select"><option value="">Tutti i tipi</option>${categories.map(category => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("")}</select><p class="filter-status" role="status" aria-live="polite"></p></div>` : "";
  const content = films.length ? `${topicLinks}${filter}<div class="film-catalog" id="catalogo">${groups}</div>` : `<p class="catalog-empty" id="catalogo">La videoteca è in preparazione.</p>`;
  const publishers = new Map(films.map(film => [film.channel.url, film.channel.name]));
  const publisherLinks = [...publishers].map(([url, name]) =>
    `<a href="${escapeHtml(url)}" translate="no">${escapeHtml(name)}</a>`).join(" · ");
  const intro = `Testimonianze dell’esodo e della prigionia, letture di diari e incontri fra generazioni.${publisherLinks ? ` <span class="video-publishers"><span>Canali delle registrazioni</span> · ${publisherLinks}</span>` : ""}`;
  const featured = films.find(film => film.slug === "erminia-dionis") || films[0] || null;
  const socialImage = featured?.cover ? new URL(`assets/locandine/${featured.slug}-social.jpg`, siteUrl).href : "";
  const convegno = films.length ? `<section class="catalog-related-resource" aria-labelledby="convegno-heading"><p class="resource-origin" translate="no">CDM Arcipelago Adriatico</p><h2 id="convegno-heading">Il convegno su Vergarolla, in tre sessioni</h2><p>Il Centro di Documentazione Multimediale ha pubblicato le tre parti del convegno ANVGD sulla strage di Vergarolla. Il dossier raccoglie le registrazioni delle tre sessioni.</p><a href="../dossier/vergarolla/index.html#convegno-anvgd">Apri le tre sessioni del convegno nel dossier</a></section>` : "";
  return `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#f6f3eb">
  <style media="(scripting: enabled) and (prefers-reduced-motion: no-preference)" data-film-transitions>@view-transition{navigation:auto}</style>
  <link rel="home" href="${escapeHtml(siteUrl.href)}"><link rel="canonical" href="${escapeHtml(new URL("video/", siteUrl).href)}">
  <meta name="description" content="Filmati, testimonianze e documenti audiovisivi dell’Adriatico orientale, raccolti nell’atlante Tracce di confine.">
  <meta property="og:type" content="website"><meta property="og:site_name" content="Tracce di confine"><meta property="og:locale" content="it_IT"><meta property="og:title" content="Videoteca del confine orientale · Tracce di confine"><meta property="og:description" content="Filmati, testimonianze e documenti audiovisivi dell’Adriatico orientale.">
  ${socialImage ? `<meta property="og:image" content="${escapeHtml(socialImage)}">` : ""}
  <link rel="expect" href="#video-hero-title" blocking="render">
  <title>Videoteca del confine orientale · Tracce di confine</title><link rel="icon" href="../assets/segno.svg" type="image/svg+xml"><link rel="stylesheet" href="../stile.css?v=18"><link rel="stylesheet" href="videoteca.css?v=2"><script defer src="lettore.js?v=2"></script>
</head>
<body>${pageHeader({ article: false })}
  <main id="contenuto" class="wrap video-page" tabindex="-1">
    <nav class="video-crumbs" aria-label="Percorso"><a href="../index.html#inizio">Atlante storico</a><span aria-hidden="true">/</span><span aria-current="page">Videoteca</span></nav>
    ${catalogHero(intro, featured)}
    <section class="catalog-content" aria-label="Filmati della videoteca">${content}${viewingPaths()}${chapterIndex()}${convegno}</section>
  </main>
${pageFooter({ article: false })}
</body>
</html>`;
}

function officinaDocument(film) {
  if (!officina || officina.film !== film.slug) return "";
  const image = officina.image ? `<figure class="officina-image"><img src="${escapeHtml(officina.image.src)}" width="1040" height="585" alt="${escapeHtml(officina.image.alt.it)}" loading="lazy" decoding="async"><figcaption><span class="officina-caption">${escapeHtml(officina.image.caption.it)}</span><span class="officina-image-credit">${escapeHtml(officina.image.credit)} · <a href="${escapeHtml(officina.image.url)}">Fotografia originale</a> · <a href="${escapeHtml(officina.image.licenseUrl)}">${escapeHtml(officina.image.license)}</a></span></figcaption></figure>` : "";
  const references = officina.refs.length ? `<h3 class="officina-refs-title">Fonti sulla fabbrica e sullo spettacolo</h3><ul class="officina-references">${officina.refs.map(reference => `<li><a href="${escapeHtml(reference.url)}" title="${escapeHtml(reference.title)}">${escapeHtml(reference.label.it)}</a></li>`).join("\n")}</ul>` : "";
  const related = officina.related ? `<p class="officina-related"><a href="${escapeHtml(officina.related.href)}">${escapeHtml(officina.related.label.it)}<span aria-hidden="true"> ↗</span></a></p>` : "";
  return `<section class="film-officina" id="${officina.id}" aria-labelledby="officina-heading"><h2 id="officina-heading">${escapeHtml(officina.title.it)}</h2>${officina.paragraphs.map(paragraph => `<p>${escapeHtml(paragraph.it)}</p>`).join("\n")}${image}${references}${related}</section>`;
}

function articleDocument(film) {
  const canonical = new URL(`video/${film.slug}/`, siteUrl).href;
  const watchUrl = `https://www.youtube.com/watch?v=${film.id}`;
  const playerTitle = `${film.title} · ${film.credit}`;
  const socialAlt = film.coverAttribution?.alt.it || film.coverAlt?.it;
  const socialImage = film.cover ? new URL(`assets/locandine/${film.slug}-social.jpg`, siteUrl).href : `https://i.ytimg.com/vi/${film.id}/hqdefault.jpg`;
  const related = film.related.length ? `<section class="film-related" aria-labelledby="related-heading"><h2 id="related-heading">Rileggi le storie collegate</h2><ul>${film.related.map(item => `<li><a href="${escapeHtml(routeFromRoot(`video/${film.slug}`, item.href))}">${escapeHtml(item.label)}</a></li>`).join("\n")}</ul></section>` : "";
  const references = film.references.length ? `<section class="film-references" aria-labelledby="references-heading"><h2 id="references-heading">Riferimenti</h2><ul>${film.references.map(item => `<li><a href="${escapeHtml(item.url)}">${escapeHtml(item.label)}</a></li>`).join("\n")}</ul></section>` : "";
  return `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#f6f3eb">
  <style media="(scripting: enabled) and (prefers-reduced-motion: no-preference)" data-film-transitions>@view-transition{navigation:auto}</style>
  <link rel="home" href="${escapeHtml(siteUrl.href)}"><link rel="canonical" href="${escapeHtml(canonical)}">
  <meta name="description" content="${escapeHtml(film.summary)}">
  <meta property="og:type" content="video.other"><meta property="og:site_name" content="Tracce di confine"><meta property="og:locale" content="it_IT"><meta property="og:url" content="${escapeHtml(canonical)}"><meta property="og:title" content="${escapeHtml(film.title)} · Tracce di confine"><meta property="og:description" content="${escapeHtml(film.summary)}"><meta property="og:image" content="${escapeHtml(socialImage)}">
  ${socialAlt ? `<meta property="og:image:alt" content="${escapeHtml(socialAlt)}">` : ""}
  <link rel="expect" href="#film-viewing-heading" blocking="render">
  <title>${escapeHtml(film.title)} · Videoteca · Tracce di confine</title><link rel="icon" href="../../assets/segno.svg" type="image/svg+xml"><link rel="stylesheet" href="../../stile.css?v=18"><link rel="stylesheet" href="../videoteca.css?v=2"><script data-tools defer src="../../strumenti-lettura.js"></script><script defer src="../lettore.js?v=2"></script>
</head>
<body>${pageHeader({ article: true })}
  <main id="contenuto" class="wrap video-page film-page" tabindex="-1">
    <nav class="video-crumbs" aria-label="Percorso"><a href="../../index.html#inizio">Atlante storico</a><span aria-hidden="true">/</span><a href="../index.html">Videoteca</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(film.title)}</span></nav>
    <article>
      <header class="film-opening"><h1>${escapeHtml(film.title)}</h1><p class="film-lead">${escapeHtml(film.summary)}</p>${filmMetadata(film)}<p class="film-credit">Crediti: ${escapeHtml(film.credit)}</p></header>
      <div class="film-playback">
        <section class="film-viewing" aria-labelledby="film-viewing-heading"><h2 id="film-viewing-heading">Guarda il filmato</h2><div class="film-player-frame" data-player-frame>${thumbnail(film, { page: "article", loading: "eager" })}<button class="player-start" type="button" data-youtube-player data-video-id="${film.id}" data-video-duration="${film.seconds}" data-title="${escapeHtml(playerTitle)}" hidden>Riproduci qui il filmato</button></div><p class="player-note">Il player si carica solo quando scegli di riprodurre il filmato. <a data-watch-original href="${watchUrl}">Guarda il video originale su YouTube</a>.</p>${film.coverAttribution ? posterAttribution(film) : film.cover ? `<p class="player-note">Illustrazione editoriale generata con IA.</p>` : ""}</section>
        ${articleChapters(film)}
      </div>
      ${articlePathwayStops(film)}
      <section class="film-context" aria-labelledby="film-context-heading"><h2 id="film-context-heading">Per leggere il filmato</h2><p>${escapeHtml(film.context)}</p><p class="channel-line">Pubblicato sul canale <a href="${escapeHtml(film.channel.url)}" translate="no">${escapeHtml(film.channel.name)}</a>.</p></section>
      ${officinaDocument(film)}${related}${references}
    </article>
    <nav class="film-return" aria-label="Altri percorsi"><a class="return-catalog" href="../index.html">← Tutti i film</a><a href="../../index.html#vite">Torna alle storie dell’atlante</a><a href="../../index.html#percorsi">Apri i dossier</a></nav>
  </main>
${pageFooter({ article: true })}
</body>
</html>`;
}

const videoOutput = path.join(output, "video");
await mkdir(videoOutput, { recursive: true });
await writeFile(path.join(videoOutput, "index.html"), catalogDocument().replace(/[ \t]+$/gm, ""));
for (const film of films) {
  const folder = path.join(videoOutput, film.slug);
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, "index.html"), articleDocument(film).replace(/[ \t]+$/gm, ""));
}
const routeIndex = new Map();
for (const film of films) {
  for (const relation of film.related) {
    const entries = routeIndex.get(relation.href) || [];
    if (!entries.some(entry => entry.slug === film.slug)) entries.push({
      slug: film.slug, title: film.title, cover: film.cover, coverAttribution: film.coverAttribution,
      ...(film.coverLanguages.length ? {coverLanguages:film.coverLanguages} : {})
    });
    routeIndex.set(relation.href, entries);
  }
}
const manifest = `const atlasVideosByRoute = ${JSON.stringify(Object.fromEntries(routeIndex), null, 2)};\n`;
await writeFile(path.join(videoOutput, "collegamenti.js"), manifest);
console.log(`Prepared one catalog and ${films.length} film pages in ${videoOutput}.`);
