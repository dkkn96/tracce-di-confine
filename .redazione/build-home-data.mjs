import {readFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import path from "node:path";
import vm from "node:vm";
import {expandAppScripts} from "./atlas-shell.mjs";
import {validateStoryPeriod} from "./story-period.mjs";

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = expandAppScripts(await readFile(path.join(site, "index.html"), "utf8"));
const runtimeOnly = new Set([
  "storie.js",
  "laboratorio.js",
  "documenti.js",
  "viaggi.js",
  "video/collegamenti.js",
  "strumenti-lettura.js",
]);
const files = [...html.matchAll(/<script\b([^>]*)\bsrc="([^"?#]+)(?:\?[^"]*)?"[^>]*>/giu)]
  .filter(([, attributes, src]) =>
    /\bdefer\b/iu.test(attributes) &&
    !/\bdata-(?:editions|tools|avvio)/iu.test(attributes) &&
    !src.startsWith("edizioni/") &&
    !runtimeOnly.has(src))
  .map(([, , src]) => src);

if (!files.includes("vite.js") || !files.includes("vite-ricerche.js")) {
  throw new Error("The home data extraction needs the story and research source scripts.");
}

const context = {console, URL, URLSearchParams, Intl, Object, Map, Set, String, Number,
  Math, Date, RegExp, Array, JSON, document: {addEventListener() {}}, addEventListener() {},
  window: {}, globalThis: null};
context.globalThis = context;
context.window = context;
vm.createContext(context);

for (const file of files) {
  const source = await readFile(path.join(site, file), "utf8");
  vm.runInContext(source, context, {filename: file});
}

for (const mapName of ["satelliteMap", "storyGulfMap", "storyRegionalMap"]) {
  const spots = vm.runInContext(mapName, context).spots;
  for (const layout of ["desktop", "mobile"]) {
    const occupied = new Map();
    for (const spot of spots) {
      const label = layout === "mobile" ? (spot.mobile || spot) : spot;
      const position = [label.lx, label.ly, label.align].join(",");
      if (occupied.has(position)) {
        throw new Error(`${mapName} (${layout}): ${spot.id} shares a map label position with ${occupied.get(position)}.`);
      }
      occupied.set(position, spot.id);
    }
  }
}

// Places outside the regional sheets can have a separate itinerary or no map link.
const gazetteer = JSON.parse(await readFile(path.join(site,"edizioni/ricerche/nomi.json"),"utf8"));
const satellitePlaces = new Set(vm.runInContext("satelliteMap.spots.map(spot => spot.id)",context));
for (const place of gazetteer.places) {
  if (!place.mapEntry?.mapHref && !place.mapEntry?.outsideRegionalMap && !satellitePlaces.has(place.id)) {
    throw new Error("Missing satellite position or itinerary for " + place.id);
  }
}

const full = vm.runInContext("({people, places, eras, parallelReadings, researchPlaceNames, placeStudyGuides})", context);
const personFields = ["name", "place", "placeId", "eraId", "years", "headline", "teaser",
  "otherPlaceIds", "publishedOn", "storyPeriod"];
const optionalPersonFields = new Set(["otherPlaceIds", "publishedOn", "storyPeriod"]);
const people = Object.fromEntries(Object.entries(full.people).map(([id, person]) => {
  const storyPeriod = validateStoryPeriod(id, person.years, person.storyPeriod);
  const missing = personFields.filter(field => !optionalPersonFields.has(field) &&
    typeof person[field] !== "string");
  if (missing.length) throw new Error(`${id} is missing home fields: ${missing.join(", ")}`);
  if (!Object.hasOwn(full.places, person.placeId)) {
    throw new Error(`${id} links to an unknown primary place: ${person.placeId}`);
  }
  const entry = {};
  for (const field of personFields) {
    const value = field === "storyPeriod" ? storyPeriod : person[field];
    if (value !== undefined) entry[field] = value;
  }
  if (!entry.otherPlaceIds) entry.otherPlaceIds = [];
  return [id, entry];
}));

for (const [id, item] of Object.entries(full.parallelReadings)) {
  if (!Array.isArray(item.people) || item.people.some(person => !people[person])) {
    throw new Error(`The home reading ${id} references a missing person.`);
  }
}

const places = Object.fromEntries(Object.entries(full.places).map(([id, place]) => {
  if (typeof place.name !== "string" || typeof place.region !== "string") {
    throw new Error(`${id} is missing home place labels.`);
  }
  return [id, {name: place.name, region: place.region, ...(place.intro ? {intro: place.intro} : {})}];
}));
const eras = Object.fromEntries(Object.entries(full.eras).map(([id, era]) =>
  [id, {title: era.title, dates: era.dates}]));
const parallelReadings = Object.fromEntries(Object.entries(full.parallelReadings).map(([id, item]) =>
  [id, {title: item.title, places: item.places, people: item.people}]));

process.stdout.write(JSON.stringify({people, places, eras, parallelReadings,
  researchPlaceNames: full.researchPlaceNames, placeStudyGuides: full.placeStudyGuides}));
