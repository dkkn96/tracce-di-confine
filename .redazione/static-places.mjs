import {readFile} from "node:fs/promises";
import path from "node:path";

function safeId(id) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error("Unexpected place route " + id);
  return id;
}

function unique(items) {
  return [...new Set(items || [])];
}

// Reuse existing, rights-documented catalogue images. Each mapping points to
// the guide record that already carries its source, licence and renditions.
const ARCHIVAL_PLACE_IMAGES = Object.freeze({
  breginj: {guide:"terremoto-breginj.json"},
  divaca: {guide:"ita-rina.json"},
  isola: {guide:"isola-marija-stibilj.json"},
  pola: {guide:"bambini-esuli-di-pola.json"},
  grado: {guide:"grado-profughi.json"},
  gorizia: {guide:"abitare.json", width:1250, height:938},
  zara: {plate:"zaraTerraferma", source:"zara-porta-terraferma"},
});

function archivalImageFor(id, guideImages, plates, sources, interfaceTranslations) {
  const definition = ARCHIVAL_PLACE_IMAGES[id];
  if (!definition) return null;
  let image;
  if (definition.guide) image = guideImages[definition.guide];
  else if (definition.plate) {
    const plate = plates[definition.plate];
    const source = sources[definition.source];
    if (!plate || !source) throw new Error(`Missing archival plate or source for ${id}`);
    image = {
      src:plate.src, previewSrc:plate.previewSrc, width:plate.width, height:plate.height,
      alt:plate.alt, title:plate.title, caption:plate.caption, credit:source.by,
      url:source.url, license:plate.license?.label, licenseUrl:plate.license?.url,
    };
  }
  if (definition.width && definition.height) image = {...image,width:image?.width || definition.width,height:image?.height || definition.height};
  if (!image?.src?.startsWith("assets/") || !image.url || !image.licenseUrl) {
    throw new Error(`Incomplete rights or local image for ${id}`);
  }
  for (const field of ["alt","credit","title","caption"]) {
    if (!image[field]) continue;
    const value = image[field];
    const translated = typeof value === "object"
      ? Boolean(value.it && value.en && value.sl)
      : Boolean(interfaceTranslations.get(value)?.en && interfaceTranslations.get(value)?.sl);
    if (!translated) {
      throw new Error(`Missing ${field} translations for place image ${id}`);
    }
  }
  const smallSrc = image.thumb || image.preview?.src || image.previewSrc || image.src;
  if (!smallSrc.startsWith("assets/")) throw new Error(`Non-local image rendition for ${id}`);
  const guessedWidth = Number(/-(\d+)(?:\.[^.]+)?$/.exec(smallSrc)?.[1] || 0);
  const smallWidth = Number(image.preview?.width || image.previewWidth || guessedWidth || image.width || 0);
  const originalWidth = Number(image.width || smallWidth || 0);
  const originalHeight = Number(image.height || 0);
  if (!originalWidth || !originalHeight) throw new Error(`Missing image dimensions for ${id}`);
  return {
    ...image,
    smallSrc,
    smallWidth,
    originalWidth,
    originalHeight,
    shareSrc:image.shareSrc || image.src,
    shareAlt:image.shareAlt || image.alt,
  };
}

function archiveImageMarkup(image, escapeHtml) {
  if (!image) return "";
  const widths = image.smallSrc !== image.src && image.smallWidth < image.originalWidth
    ? ` srcset="${escapeHtml(image.smallSrc)} ${image.smallWidth}w, ${escapeHtml(image.src)} ${image.originalWidth}w" sizes="(max-width: 720px) calc(100vw - 2rem), 48rem"`
    : "";
  const title = typeof image.title === "object" ? image.title.it : image.title;
  const caption = typeof image.caption === "object" ? image.caption.it : image.caption;
  const alt = typeof image.alt === "object" ? image.alt.it : image.alt;
  const credit = typeof image.credit === "object" ? image.credit.it : image.credit;
  const rights = typeof image.license === "object" ? image.license.it : image.license;
  const license = rights === "Public Domain" ? "Pubblico dominio" : rights || "Diritti dichiarati nella scheda";
  const titleMarkup = title ? `<strong>${escapeHtml(title)}</strong> · ` : "";
  const captionMarkup = caption ? `<span>${escapeHtml(caption)}</span> ` : "";
  return `<figure class="document-plate place-archive-image"><a class="plate-image" href="${escapeHtml(image.src)}"><img src="${escapeHtml(image.smallSrc)}"${widths} width="${image.originalWidth}" height="${image.originalHeight}" loading="lazy" decoding="async" alt="${escapeHtml(alt)}"></a><figcaption>${titleMarkup}${captionMarkup}<span>${escapeHtml(credit)}</span><small> · <a href="${escapeHtml(image.url)}">Scheda d’archivio e diritti</a> · <a href="${escapeHtml(image.licenseUrl)}">${escapeHtml(license)}</a></small></figcaption></figure>`;
}

function sourceMarkup(records, escapeHtml) {
  const distinct = new Map(records.map(source => [JSON.stringify([source.url, source.title]), source]));
  const rows = [...distinct.values()].map(source => {
    if (!source?.url || !source?.title) throw new Error("A place bibliography entry needs a title and direct URL");
    const title = `<a${source.localizedTitle ? "" : ' translate="no"'} href="${escapeHtml(source.url)}">${escapeHtml(source.title)}</a>`;
    const author = source.by?.it || source.by;
    const by = author ? ` · <span ${source.localizedBy || source.by?.it ? "data-original-names" : 'translate="no"'}>${escapeHtml(author)}</span>` : "";
    const date = source.date ? ` · <span>${escapeHtml(source.date.it || source.date)}</span>` : "";
    const note = typeof source.detail === "object" ? source.detail?.it : "";
    return `<li>${title}${by}${date}${note ? `<p class="reference-origin">${escapeHtml(note)}</p>` : ""}</li>`;
  }).join("\n");
  return rows ? `<section class="place-bibliography"><h2>Fonti e bibliografia</h2><ul class="static-references">${rows}</ul></section>` : "";
}

function personList(ids, people, escapeHtml) {
  return ids.map(id => {
    const person = people[id];
    if (!person) throw new Error("Missing place story " + id);
    return `<li><a href="persone/${escapeHtml(id)}/index.html"><span translate="no">${escapeHtml(person.name)}</span> <span>${escapeHtml(person.headline)}</span></a></li>`;
  }).join("\n");
}

function studyList(items, escapeHtml) {
  return (items || []).map(item => {
    if (!item?.href || !item?.title) throw new Error("A place study link needs a title and URL");
    return `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.title)}</a></li>`;
  }).join("\n");
}

function linkedEntry([route, label], people, placeIds, escapeHtml) {
  let href;
  if (route.startsWith("persone/")) {
    const id = route.slice("persone/".length);
    href = people[id] ? `persone/${id}/index.html` : `index.html#${route}`;
  } else if (route.startsWith("vite/")) {
    const id = route.slice("vite/".length);
    href = people[id] ? `persone/${id}/index.html` : `index.html#${route}`;
  } else if (route.startsWith("luoghi/")) {
    const id = route.slice("luoghi/".length);
    href = placeIds.has(id) ? `luoghi/${id}/index.html` : `index.html#${route}`;
  } else if (route.includes(".html")) {
    href = route;
  } else {
    href = `index.html#${route}`;
  }
  return `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`;
}

function mapContext(record, context, escapeHtml) {
  const id = record.id;
  const point = context.pointLinks.get(id);
  if (point) {
    return `<p><a class="text-action" href="${escapeHtml(point)}">Apri il punto esatto sulla carta</a></p>`;
  }
  if (record.mapHref) {
    return `<p><a class="text-action" href="${escapeHtml(record.mapHref)}">Trova il luogo sulla carta dell’itinerario</a></p>`;
  }
  if (id === "servola") {
    return `<p>Il punto di Trieste indica la città, non localizza il rione di Servola né il fondo Ograda.</p>
      <p><a class="text-action" href="index.html#carta/luoghi/trieste">Trieste sulla carta, come contesto urbano</a></p>`;
  }
  if (id === "gracischie" || id === "pinguente") {
    return `<p>Le carte dell’atlante non hanno un segnaposto dedicato per questa località.</p>
      <p><a class="text-action" href="index.html#vite/istria-quarnaro">Vista d’Istria e Quarnaro per il contesto regionale</a></p>`;
  }
  if (id === "vienna" || id === "el-shatt") {
    return `<p>Questo luogo è fuori dalle tre viste cartografiche dell’atlante.</p>
      <p><a class="text-action" href="index.html#carta">Apri le carte dell’Adriatico orientale</a></p>`;
  }
  return `<p>Le carte dell’atlante non hanno un segnaposto dedicato per questa località.</p>
      <p><a class="text-action" href="index.html#carta">Apri le carte dell’Adriatico orientale come contesto</a></p>`;
}

function socialShell(template, {baseHref, canonical, title, description, main, escapeHtml, type = "article", image}) {
  const imageMetadata = image ? [
    `<meta property="og:image" content="${escapeHtml(image.url)}">`,
    `<meta property="og:image:alt" content="${escapeHtml(image.alt)}">`,
    `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(description)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:image" content="${escapeHtml(image.url)}">`,
    `<meta name="twitter:image:alt" content="${escapeHtml(image.alt)}">`,
  ] : [];
  const metadata = [
    `<meta property="og:type" content="${escapeHtml(type)}">`,
    `<meta property="og:site_name" content="Tracce di confine">`,
    `<meta property="og:locale" content="it_IT">`,
    `<meta property="og:url" content="${escapeHtml(canonical)}">`,
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    ...imageMetadata,
    `<meta name="description" content="${escapeHtml(description)}">`,
  ].join("\n  ");
  return template
    .replace(/<link rel="canonical" href="[^"]*">/g, "")
    .replace(/<base href="[^"]*">/g, "")
    .replace(/<meta (?:property="og:[^"]+"|name="twitter:[^"]+")[^>]*>\s*/g, "")
    .replace(/<meta name="description" content="[^"]*">/g, "")
    .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n  <base href="${escapeHtml(baseHref)}">\n  <link rel="canonical" href="${escapeHtml(canonical)}">`)
    .replace('  <meta name="viewport"', `  ${metadata}\n  <meta name="viewport"`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace('<a class="brand" href="#inizio"', '<a class="brand" href="index.html"')
    .replace('<a href="#inizio" class="foot-brand"', '<a href="index.html" class="foot-brand"')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
    .replace(/<dialog\b[\s\S]*?<\/dialog>/g, "")
    .replace(/<template id="home-template">[\s\S]*?<\/template>/g, "")
    .replace(/\s*<noscript>[\s\S]*?<\/noscript>/g, "")
    .replace('<main id="contenuto" tabindex="-1"></main>', main)
    .replace(/[ \t]+$/gm, "");
}

function pageFor(template, rootAddress, record, context, escapeHtml) {
  const id = safeId(record.id);
  const canonical = new URL(`luoghi/${id}/`, rootAddress).href;
  const title = `${record.name} · Tracce di confine`;
  const description = String(record.description || record.intro || record.text || record.sections[0]?.paragraphs?.[0] || record.name).replace(/\s+/g," ").trim();
  const primary = context.primaryPeople;
  const secondary = context.secondaryPeople;
  const stories = [
    primary.length ? `<details class="place-related-stories"><summary><h2><span>Biografie collegate</span> <small>(${primary.length})</small></h2></summary><ul class="entry-links">${personList(primary,context.people,escapeHtml)}</ul></details>` : "",
    secondary.length ? `<details class="place-mentioned-stories"><summary><h2><span>Luogo citato in altre biografie</span> <small>(${secondary.length})</small></h2></summary><ul class="entry-links">${personList(secondary,context.people,escapeHtml)}</ul></details>` : "",
  ].filter(Boolean).join("\n");
  const listedPeople = new Set([...primary, ...secondary]);
  const relatedLinks = (record.links || []).filter(([route]) => {
    const biography = /^(?:vite|persone)\/([a-z0-9-]+)(?:\/index\.html|\/)?$/.exec(route);
    return !biography || !listedPeople.has(biography[1]);
  }).map(link => linkedEntry(link,context.people,context.placeIds,escapeHtml));
  const entries = relatedLinks.length ? `<section class="place-related-links"><h2>Nella storia del luogo</h2><ul class="entry-links">${relatedLinks.join("\n")}</ul></section>` : "";
  const studies = studyList(context.studies,escapeHtml);
  const guideSection = studies ? `<section class="place-related-links"><h2>Studi e fonti sul luogo</h2><ul class="entry-links">${studies}</ul></section>` : "";
  const map = mapContext(record,context,escapeHtml);
  const dynamic = context.interactive ? `<section class="place-related-links"><h2>Nell’atlante interattivo</h2><p><a href="index.html#luoghi/${escapeHtml(id)}">Apri la scheda interattiva</a></p></section>` : "";
  const related = `<aside class="article-related">
    ${stories ? `<div class="place-related-links">${stories}</div>` : ""}
    ${guideSection}${entries}
    <section class="place-map-context"><h2>Il luogo sulla carta</h2>${map}</section>${dynamic}
    <p><a class="text-action" href="luoghi/index.html">Torna all’indice dei luoghi</a></p>
  </aside>`;
  const references = sourceMarkup(context.sources,escapeHtml);
  const archivalImage = archiveImageMarkup(context.image,escapeHtml);
  const article = `<article class="wrap inner-page static-place-page" data-place-id="${escapeHtml(id)}">
    <nav class="crumbs" aria-label="Posizione"><a href="index.html">Atlante</a><span aria-hidden="true">/</span><a href="luoghi/index.html">Luoghi</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(record.name)}</span></nav>
    <div class="atlas-reader"><div><header class="essay-head"><p class="micro overline">${escapeHtml(record.region || record.contextLabel || "Luogo citato nell’atlante")}</p><h1 tabindex="-1">${escapeHtml(record.name)}</h1>${record.description ? `<p class="lead">${escapeHtml(record.description)}</p>` : ""}</header>
      ${archivalImage}
      ${record.sections.map(section => `<section class="essay-section">${section.title ? `<h2>${escapeHtml(section.title)}</h2>` : ""}${(section.paragraphs || [section.text]).filter(Boolean).map(text => `<p>${escapeHtml(text)}</p>`).join("\n")}</section>`).join("\n")}
      ${references}</div>${related}</div>
  </article>`;
  const socialImage = context.image ? {
    url:new URL(context.image.shareSrc,rootAddress).href,
    alt:(typeof context.image.shareAlt === "object" ? context.image.shareAlt.it : context.image.shareAlt) || (typeof context.image.alt === "object" ? context.image.alt.it : context.image.alt),
  } : null;
  return {path:`luoghi/${id}/index.html`, html:socialShell(template,{baseHref:"../../index.html",canonical,title,description,main:`<main id="contenuto" tabindex="-1">${article}</main>`,escapeHtml,image:socialImage})};
}

function indexFor(template, rootAddress, records, escapeHtml) {
  const canonical = new URL("luoghi/",rootAddress).href;
  const title = "Luoghi da esplorare · Tracce di confine";
  const description = "Questa guida raccoglie i luoghi che compaiono nelle storie, nei documenti e nei percorsi di ricerca dell’atlante.";
  const cards = records.slice().sort((a,b) => a.name.localeCompare(b.name,"it")).map(record => {
    const context = record.region || record.contextLabel || "Luogo citato nell’atlante";
    return `<a href="luoghi/${escapeHtml(record.id)}/index.html"><strong>${escapeHtml(record.name)}</strong><span>${escapeHtml(context)}</span></a>`;
  }).join("\n");
  const main = `<main id="contenuto" class="wrap inner-page" tabindex="-1"><article class="static-place-index">
    <nav class="crumbs" aria-label="Posizione"><a href="index.html">Atlante</a><span aria-hidden="true">/</span><span aria-current="page">Luoghi</span></nav>
    <header class="essay-head"><p class="micro overline">Dal 1800 a oggi</p><h1 tabindex="-1">Luoghi da esplorare</h1><p class="lead">${escapeHtml(description)}</p></header>
    <div class="place-list">${cards}</div>
    <p class="place-map-context"><a class="text-action" href="index.html#carta">Apri le carte dell’Adriatico orientale</a></p>
  </article></main>`;
  return {path:"luoghi/index.html",html:socialShell(template,{baseHref:"../index.html",canonical,title,description,main,escapeHtml,type:"website"})};
}

export async function staticPlacePages({template,rootAddress,site,places,people,sources,plates,satelliteMap,storyGulfMap,storyRegionalMap,placeStudyGuides,researchPlaceNames,escapeHtml}) {
  const ids = new Set(Object.keys(places));
  for (const person of Object.values(people)) {
    if (person.placeId) ids.add(person.placeId);
    for (const id of person.otherPlaceIds || []) ids.add(id);
  }
  for (const id of Object.keys(placeStudyGuides || {})) ids.add(id);
  const uniqueIds = [...ids].sort();
  if (!uniqueIds.length) throw new Error("No places available to publish");

  const research = JSON.parse(await readFile(path.join(site,"edizioni/ricerche/servola.json"),"utf8"));
  const interfaceTranslations = new Map(JSON.parse(await readFile(path.join(site,"edizioni/interfaccia.json"),"utf8")).map(item => [item.it,item]));
  const guideImages = {};
  for (const definition of Object.values(ARCHIVAL_PLACE_IMAGES)) {
    if (!definition.guide || guideImages[definition.guide]) continue;
    const document = JSON.parse(await readFile(path.join(site,"edizioni/ricerche",definition.guide),"utf8"));
    if (!document.image) throw new Error(`Missing archival image in ${definition.guide}`);
    guideImages[definition.guide] = document.image;
  }
  const peopleByPlace = new Map(uniqueIds.map(id => [id,{primary:[],secondary:[]} ]));
  for (const [personId,person] of Object.entries(people)) {
    if (peopleByPlace.has(person.placeId)) peopleByPlace.get(person.placeId).primary.push(personId);
    for (const id of person.otherPlaceIds || []) if (peopleByPlace.has(id)) peopleByPlace.get(id).secondary.push(personId);
  }
  const pointLinks = new Map();
  for (const [map, route] of [[storyRegionalMap,"#vite/istria-quarnaro/"],[storyGulfMap,"#vite/golfo/"],[satelliteMap,"#carta/luoghi/"]]) {
    for (const spot of map.spots) pointLinks.set(spot.id, "index.html" + route + spot.id);
  }
  const knownIds = new Set(uniqueIds);
  const guides = placeStudyGuides || {};
  const records = [];
  const pages = [];

  for (const id of uniqueIds) {
    const place = places[id];
    let record;
    let refs = [];
    if (place) {
      record = {id,name:place.name,region:place.region,years:place.years,description:place.intro || "",text:place.text || "",links:place.links || [],mapHref:place.mapHref,sections:[{title:place.years,text:place.text || ""}]};
      refs = (place.refs || []).map(ref => {
        const source = sources[ref];
        if (!source) throw new Error(`Missing place reference ${ref} (${id})`);
        return source;
      });
    } else if (id === "servola") {
      const chapters = new Map((research.chapters || []).map(chapter => [chapter.id,chapter]));
      const mapChapter = chapters.get("ograda-na-karti");
      const propertyChapter = chapters.get("ograda-muro");
      if (!mapChapter || !propertyChapter) throw new Error("The Servola guide no longer has the Ograda chapters");
      record = {
        id,name:"Servola",contextLabel:"Luogo descritto in uno studio d’archivio",description:research.intro.it,
        sections:[mapChapter,propertyChapter].map(chapter => ({title:chapter.title.it,paragraphs:[...(chapter.paragraphs || []).slice(0,2).map(paragraph => paragraph.it)]})),
      };
      refs = [mapChapter.sources,propertyChapter.sources].flat().filter(Boolean);
    } else {
      const details = {
        gracischie:{person:"marija-franca",section:0,name:"Gracischie"},
        pinguente:{person:"marija-franca",section:1,name:"Pinguente"},
        vienna:{person:"max-fabiani",section:0,name:"Vienna"},
      }[id];
      if (details) {
        const person = people[details.person];
        const section = person?.sections?.[details.section];
        if (!person || !section || !(person.otherPlaceIds || []).includes(id)) throw new Error(`The biographical reference for ${id} changed`);
        record = {id,name:details.name,contextLabel:"Luogo citato in una biografia",description:"",sections:[{title:section.title,paragraphs:[section.text]}]};
        refs = (section.refs || []).map(ref => {
          const source = sources[ref];
          if (!source) throw new Error(`Missing place reference ${ref} (${id})`);
          return source;
        });
      } else {
        const linkedPeople = Object.values(people).filter(person => person.placeId === id || (person.otherPlaceIds || []).includes(id));
        if (!linkedPeople.length && !(guides[id] || []).length) throw new Error("No verified source record or linked story for place " + id);
        const aliases = researchPlaceNames?.[id];
        const name = Array.isArray(aliases) ? aliases[0] : typeof aliases === "string" ? aliases : id.split("-").map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
        record = {id,name,contextLabel:"Luogo citato nell’atlante",description:"",sections:[]};
      }
    }
    const relation = peopleByPlace.get(id);
    record.links ||= [];
    records.push(record);
    const context = {
      people,
      primaryPeople:unique(relation.primary).sort((a,b)=>people[a].name.localeCompare(people[b].name,"it")),
      secondaryPeople:unique(relation.secondary).filter(personId=>!relation.primary.includes(personId)).sort((a,b)=>people[a].name.localeCompare(people[b].name,"it")),
      studies:guides[id] || [],
      sources:refs,
      image:archivalImageFor(id,guideImages,plates,sources,interfaceTranslations),
      placeIds:knownIds,
      pointLinks,
      interactive:Boolean(place),
    };
    pages.push(pageFor(template,rootAddress,record,context,escapeHtml));
  }
  return [indexFor(template,rootAddress,records,escapeHtml), ...pages];
}
