import { readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import {expandAppScripts} from "./atlas-shell.mjs";
import {chronologyDocument} from "./static-chronology.mjs";
import {staticReadingPages} from "./static-readings.mjs";
import {staticPlacePages} from "./static-places.mjs";
import {validateStoryPeriod} from "./story-period.mjs";

const site = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), ".."));
const output = path.resolve(process.argv[3] || site);
const html = expandAppScripts(await readFile(path.join(site, "index.html"), "utf8"));
const rootAddress = new URL(html.match(/<link rel="home" href="([^"]+)">/)[1]);
// The data modules also register a few browser event handlers when loaded.
const inertMediaQuery = {matches:false, addEventListener() {}};
const dataContext = vm.createContext({
  URL, document:{addEventListener() {}}, window:{addEventListener() {}, matchMedia() {return inertMediaQuery;}}
});

for (const match of html.matchAll(/<script defer src="([^"?]+)(?:\?[^"]*)?"><\/script>/g)) {
  const name = match[1];
  if (name === "laboratorio.js") continue;
  const code = await readFile(path.join(site, name), "utf8");
  vm.runInContext(code, dataContext, {filename: name});
}
const {people, plates, sources, places, eras, chronology, itineraryStories, atlasVideosByRoute, parallelReadings, placeStudyGuides, researchPlaceNames, satelliteMap, storyGulfMap, storyRegionalMap, studyLinkFor, storyIllustration, relatedFilmList, evidenceQuotation, readingCitationMarkup, readingSourceShelf} = vm.runInContext("({people, plates, sources, places, eras, chronology, itineraryStories, atlasVideosByRoute, parallelReadings, placeStudyGuides, researchPlaceNames, satelliteMap, storyGulfMap, storyRegionalMap, studyLinkFor, storyIllustration, relatedFilmList, evidenceQuotation, readingCitationMarkup, readingSourceShelf: typeof readingSourceShelf === 'function' ? readingSourceShelf : null})", dataContext);
const testimonyPanel = vm.runInContext("testimonyPanel", dataContext);
const quoteEditions = JSON.parse(await readFile(path.join(site, "edizioni/citazioni.json"), "utf8"));
const readingsByPerson = new Map(quoteEditions.map(entry => [entry.id, entry]));
if (readingsByPerson.size !== quoteEditions.length) throw new Error("Duplicate quotation entry");
for (const [id, person] of Object.entries(people)) {
  validateStoryPeriod(id, person.years, person.storyPeriod);
  const reading = readingsByPerson.get(id);
  const {quote, quoteLang = "it", translation} = person.record;
  if (!quote && !reading) continue;
  if (!quote || !reading || !["it", "en", "sl"].every(lang => typeof reading[lang] === "string" && reading[lang].trim())
      || reading.it !== (translation || quote)
      || (Object.hasOwn(reading, quoteLang) && reading[quoteLang] !== quote)) {
    throw new Error("Check the original and the three quotation readings for " + id);
  }
  readingsByPerson.delete(id);
}
if (readingsByPerson.size) throw new Error("Unknown person for quotation: " + [...readingsByPerson.keys()].join(", "));

for (const [label, period] of [
  ...Object.values(eras).map(e => [e.title, e.dates]),
  ...chronology.map(([when, title]) => [title, when])
]) {
  const years = [...String(period).matchAll(/(?<!\d)\d{3,4}(?!\d)/g)].map(match => Number(match[0]));
  if (years.some(year => year < 1800)) throw new Error(`Story outside the atlas period: ${label} (${period})`);
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}

function meta(property, value) {
  return `<meta property="${property}" content="${escapeHtml(value)}">`;
}

function sourceList(ids) {
  return ids.map(id => {
    const source = sources[id];
    if (!source) throw new Error("Missing story reference " + id);
    return `<li><a${source.localizedTitle ? "" : ' translate="no"'} href="${escapeHtml(source.url)}">${escapeHtml(source.title)}</a> · <span ${source.localizedBy ? "data-original-names" : 'translate="no"'}>${escapeHtml(source.by)}</span> · <span>${escapeHtml(source.date)}</span></li>`;
  }).join("\n");
}

function paragraphReferences(ids) {
  const unique = [...new Set(ids || [])];
  if (!unique.length) return "";
  return `<details class="static-paragraph-refs"><summary><span>Fonti del paragrafo</span> (${unique.length})</summary><ul class="static-references">${sourceList(unique)}</ul></details>`;
}

function stillImage(id) {
  const object = plates[id];
  if (!object?.src?.startsWith("assets/")) return "";
  const license = object.license ? ` · <a href="${escapeHtml(object.license.url)}">${escapeHtml(object.license.label)}</a>` : "";
  const imageSrc = [object.previewSrc, object.preview?.src, object.thumb].find(src => src?.startsWith("assets/")) || object.src;
  const alt = object.alt || object.title || "Fotografia d’archivio";
  return `<figure class="document-plate"><a class="plate-image" href="${escapeHtml(object.src)}" data-local-photo data-title="${escapeHtml(alt)}" aria-label="Apri immagine a dimensione naturale"><img src="${escapeHtml(imageSrc)}" width="${Number(object.width)}" height="${Number(object.height)}" loading="lazy" decoding="async" alt="${escapeHtml(alt)}"><span class="plate-action">Apri immagine a dimensione naturale</span></a><figcaption>${escapeHtml(object.caption)} <a href="${escapeHtml(object.url)}">${escapeHtml(object.credit)}</a>${license}</figcaption></figure>`;
}

function staticPlayer(source) {
  if (!source?.player) return "";
  const {player} = source;
  const panel = "person-recording";
  const moments = (player.chapters || []).map(({seconds,label}) => {
    const watch = new URL(source.url);
    watch.searchParams.set("t", String(seconds) + "s");
    const stamp = Math.floor(seconds/60) + ":" + String(seconds%60).padStart(2,"0");
    return `<li id="passaggio-${panel}-${seconds}"><a href="${escapeHtml(watch.href)}" data-film-moment="${seconds}" aria-controls="${panel}"><time datetime="PT${seconds}S">${stamp}</time><span>${escapeHtml(label)}</span></a><button type="button" class="cite-action" hidden data-cite-seconds="${seconds}">Cita il passaggio</button></li>`;
  }).join("");
  return `<figure class="film-player verg-external"><figcaption><strong>${escapeHtml(player.title)}</strong><span>${escapeHtml(player.credit)}</span></figcaption>
    ${moments ? `<h3>Passaggi da ascoltare</h3><ol class="film-moments">${moments}</ol>` : ""}
    <button class="button outline player-toggle" type="button" hidden data-remote-reader="film" data-title="${escapeHtml(player.title)}" data-url="${escapeHtml(player.url)}" aria-expanded="false" aria-controls="${panel}">${player.audioOnly ? "Ascolta la registrazione" : "Carica il filmato qui"}</button>
    <a class="text-action" href="${escapeHtml(source.url)}">${player.audioOnly ? "Apri la registrazione su YouTube" : "Apri il filmato su YouTube"}</a><div id="${panel}" hidden></div></figure>`;
}

function staticArticle(id, person, canonical) {
  const used = new Set(person.sections.flatMap(section => section.refs));
  for (const id of person.record.refs) used.add(id);
  for (const ref of person.testimony?.refs || []) used.add(ref);
  if (person.playerSource) used.add(person.playerSource);
  const objectIds = [person.plateId,person.secondPlate,...(person.folio?.pages || [])].filter(Boolean);
  for (const id of objectIds) {
    const sourceId = plates[id]?.sourceId || id;
    if (sources[sourceId]) used.add(sourceId);
  }
  const folio = (person.folio?.pages || []).map(stillImage).join("");
  const player = staticPlayer(sources[person.playerSource]);
  const sections = person.sections.map((section,i) => `<section class="person-section"><h2>${escapeHtml(section.title)}</h2><p id="passo-${i+1}">${escapeHtml(section.text)}</p>${person.editorialImage?.section === i ? storyIllustration(person.editorialImage,escapeHtml) : ""}${paragraphReferences(section.refs)}</section>${i === 0 ? player : ""}`).join("\n");
  const record = person.record;
  const films = atlasVideosByRoute[`persone/${id}/index.html`] || [];
  const videoLinks = relatedFilmList(films,escapeHtml);
  const itinerary = itineraryStories[id];
  const routeLink = itinerary ? `<section class="person-section"><h2>Un itinerario documentato</h2><a href="index.html#itinerari/${id}/${escapeHtml(itinerary.stops[0].id)}">Segui le tappe sulla carta</a></section>` : "";
  const quote = evidenceQuotation(record,escapeHtml);
  const citation = readingCitationMarkup("story",person.name + " · " + person.headline,canonical,escapeHtml,"it");
  return `<article class="wrap inner-page person-reader"><header class="person-head"><p class="micro overline"><span>${escapeHtml(person.years)}</span> · <span>${escapeHtml(person.place)}</span></p><h1>${escapeHtml(person.name)}</h1><p class="person-headline">${escapeHtml(person.headline)}</p><p class="lead">${escapeHtml(person.teaser)}</p>${testimonyPanel(person.testimony,escapeHtml)}</header>
  <div class="person-essay">${stillImage(person.plateId)}${sections}<section class="story-evidence"><h2>${escapeHtml(record.title)}</h2>${quote}<p>${escapeHtml(record.body)}</p>${paragraphReferences(record.refs)}</section>${stillImage(person.secondPlate)}${folio}
  ${routeLink}${videoLinks}${studyLinkFor(id)}<section class="person-section"><h2>Fonti della storia</h2><ul class="static-references">${sourceList([...used])}</ul></section>${citation}</div></article>`;
}

function documentFor(id, person) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error("Unexpected route " + id);
  const canonical = new URL("persone/"+id+"/",rootAddress).href;
  const title = person.name + " · Tracce di confine";
  const isBronzin = id === "claudio-bronzin";
  const plate = person.plateId && plates[person.plateId];
  if (person.plateId && !plate) throw new Error("Missing document for " + id + ": " + person.plateId);
  // build-editions typesets this card after localizing the heading and places.
  const genericCover = {src:`assets/biografie/${id}-it.jpg`, alt:person.name};
  const bronzinCover = {src:"assets/vergarolla-condivisione.jpg", alt:"Claudio Bronzin, da Pola a Firenze. Fotografia del cippo di Vergarolla a Pola nel 2016."};
  const share = person.shareImage || (isBronzin && bronzinCover) || (plate?.src?.startsWith("assets/") && plate.alt && plate) || genericCover;
  const image = new URL(share.src, rootAddress).href;
  const imageAlt = share.alt;
  const metadata = [
    meta("og:type","article"), meta("og:site_name","Tracce di confine"), meta("og:locale","it_IT"), meta("og:url",canonical),
    meta("og:title",title), meta("og:description",person.teaser), meta("og:image",image),
     meta("og:image:alt",imageAlt)
  ].map(item=>"  "+item).join("\n");
  let page = html.replace('<html lang="it">','<html lang="it" data-story="'+escapeHtml(id)+'">')
    .replace('<meta charset="utf-8">','<meta charset="utf-8">\n  <base href="../../index.html">\n  <link rel="canonical" href="'+canonical+'">')
    .replace(/^\s*<meta property="og:[^>]*>[ \t]*\n?/gm,"")
    .replace('  <meta name="viewport"',metadata+'\n  <meta name="viewport"')
    .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="'+escapeHtml(person.teaser)+'">')
    .replace(/<title>[^<]*<\/title>/, '<title>'+escapeHtml(title)+'</title>')
    .replace('<main id="contenuto" tabindex="-1"></main>', '<main id="contenuto" tabindex="-1">'+staticArticle(id,person,canonical)+'</main>')
    .replace(/  <noscript>[\s\S]*?<\/noscript>/, "");
  if (page.includes("data-local-photo")) page = page.replace("</body>", '<script defer src="local-photo-viewer.js"></script>\n</body>');
  return page;
}

const chronologyFolder = path.join(output,"cronologia");
await mkdir(chronologyFolder,{recursive:true});
const masthead = html.match(/<header class="masthead">[\s\S]*?<\/header>/)[0];
const {periods, yearKey, filter} = vm.runInContext("({periods:chronologyRanges(chronology), yearKey:chronologyYearKey, filter:chronologyFilterMarkup()})",dataContext);
await writeFile(path.join(chronologyFolder,"index.html"),chronologyDocument({
  events:chronology, periods, yearKey, filter, sources, masthead, siteUrl:rootAddress.href, escapeHtml,
}));

for (const [id, person] of Object.entries(people)) {
  const folder = path.join(output, "persone", id);
  await mkdir(folder, {recursive:true});
  await writeFile(path.join(folder, "index.html"), documentFor(id,person).replace(/[ \t]+$/gm,""));
}
console.log("Prepared " + Object.keys(people).length + " personal pages.");

const readingPages = staticReadingPages({
  template:html, rootAddress, readings:parallelReadings, people, sources, eras, plates,
  atlasVideosByRoute, relatedFilmList, readingSourceShelf, escapeHtml,
});
for (const page of readingPages) {
  const file = path.join(output, page.path);
  await mkdir(path.dirname(file), {recursive:true});
  await writeFile(file, page.html);
}
console.log("Prepared " + Object.keys(parallelReadings).length + " parallel readings and their index.");

const placePages = await staticPlacePages({
  template:html, rootAddress, site, output, places, people, sources, plates, satelliteMap,
  storyGulfMap, storyRegionalMap, placeStudyGuides, researchPlaceNames, escapeHtml,
});
for (const page of placePages) {
  const file = path.join(output, page.path);
  await mkdir(path.dirname(file), {recursive:true});
  await writeFile(file, page.html);
}
console.log(`Prepared ${placePages.length - 1} static place pages and their index.`);
