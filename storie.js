"use strict";

// Coordinates and label positions in the EPSG:3857 extent of the 2025 mosaic.
const storyPlaces = {
  gorizia: {label:"Gorizia", x:33.919, y:10.694, lx:29.5, ly:10, align:"end"},
  borovnica:{label:"Borovnica",x:53.60,y:12.135,lx:64,ly:7,align:"start"},
  trieste: {label:"Trieste", x:37.751, y:23.864, lx:45.2, ly:18.5, align:"start"},
  monfalcone: {label:"Monfalcone",scale:"golfo"},
  capodistria: {label:"Capodistria",scale:"golfo"},
  isola: {label:"Isola / Izola",scale:"golfo"},
  istria:  {label:"Labinci", x:35.443, y:39.284, lx:29, ly:34, align:"end"},
  pisino:  {label:"Pisino", x:41.982, y:42.084, lx:29, ly:51.8, align:"end"},
  pedena:  {label:"Pedena / Pićan",scale:"istria-quarnaro"},
  fiume:   {label:"Fiume", x:55.946, y:37.865, lx:65, ly:32.5, align:"start"},
  albona:  {label:"Albona", x:47.019, y:48.111, lx:49.5, ly:50, align:"start"},
  pola:    {label:"Pola", x:39.678, y:57.937, lx:32, ly:70.2, align:"end"},
  arbe:    {label:"Kampor", x:62.981, y:61.25, lx:72, ly:69, align:"start"},
  zara:    {label:"Zara", x:76.896, y:90.359, lx:70, ly:90.2, align:"end"},
  lipa:   {label:"Lipa · museo", scale:"istria-quarnaro", manifestId:"lipa-memorial"},
  jurandvor:{label:"Jurandvor · Sv. Lucija", scale:"istria-quarnaro"}
};

const storyPairings = {
  "giuseppina-martinuzzi":"nelida-milani",
  "alice-schalek":"elvira-kohn",
  "boris-pahor":"giuseppina-martinuzzi",
  "anna-zbogar-amalia-cerne":"ottavio-missoni",
  "norma-cossetto":"silvio-zulle",
  "elvira-kohn":"alice-schalek",
  "andra-tatiana-bucci":"elvira-kohn",
  "ottavio-missoni":"silvio-zulle",
  "silvio-zulle":"nelida-milani",
  "nelida-milani":"silvio-zulle"
};
let peopleQuery = "";

function peopleWith(field, value) {
  return Object.entries(people).filter(([,person]) => person[field] === value ||
    field === "placeId" && Array.isArray(person.otherPlaceIds) && person.otherPlaceIds.includes(value));
}

function storyMapLinks(selected, scale) {
  const lines = [];
  const points = [];
  const regional = scale === "istria-quarnaro";
  const narrow = regional && window.matchMedia("(max-width:850px)").matches;
  const spots = scale === "golfo" ? storyGulfMap.spots.map(spot => ({...spot,...storyGulfPosition(spot)})) :
    regional ? storyRegionalMap.spots.map(spot => ({...spot,...storyPosition(spot,storyRegionalMap.bounds)})) :
    Object.entries(storyPlaces).filter(([,spot])=>spot.scale !== "golfo" && spot.scale !== "istria-quarnaro").map(([id,spot])=>({id,...spot}));
  for (const spot of spots) {
    const id = spot.id;
    const active = selected === id;
    const labelPosition = narrow ? spot.mobile : spot;
    const pointY = narrow ? 14.84375 + spot.y*.703125 : spot.y;
    const href = scale === "golfo" ? `#vite/golfo/${id}` : regional ? `#vite/istria-quarnaro/${id}` : `#vite/luogo/${id}`;
    lines.push(`<line data-story-leader="${id}" x1="${spot.x*10}" y1="${pointY*10}" x2="${labelPosition.lx*10}" y2="${labelPosition.ly*10}" vector-effect="non-scaling-stroke"/>`);
    points.push(`<span aria-hidden="true" data-story-dot="${id}" class="map-dot${active ? " active-dot" : ""}" style="left:${spot.x}%;top:${pointY}%"></span>
      <a id="story-point-${id}" class="map-place-name align-${labelPosition.align}${active ? " is-selected" : ""}" href="${href}"
      style="left:${labelPosition.lx}%;top:${labelPosition.ly}%" ${active ? 'aria-current="location"' : ""} aria-label="${escapeText(spot.label)}, esplora le storie">${escapeText(spot.label)}</a>`);
  }
  return `<svg class="map-leaders" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${lines.join("")}</svg>${points.join("")}`;
}

function settleStoryMapLeaders() {
  const map=main.querySelector("#story-map");
  if (!map) return;
  const bounds=map.getBoundingClientRect();
  for (const link of map.querySelectorAll(".map-place-name[id^='story-point-']")) {
    const id=link.id.slice("story-point-".length);
    const dot=[...map.querySelectorAll("[data-story-dot]")].find(item=>item.dataset.storyDot===id);
    const line=[...map.querySelectorAll("[data-story-leader]")].find(item=>item.dataset.storyLeader===id);
    if (!dot || !line || !bounds.width || !bounds.height) continue;
    const dotBounds=dot.getBoundingClientRect();
    const labelBounds=link.getBoundingClientRect();
    const x=Math.min(Math.max(dotBounds.left+dotBounds.width/2,labelBounds.left+3),labelBounds.right-3);
    const y=Math.min(Math.max(dotBounds.top+dotBounds.height/2,labelBounds.top+3),labelBounds.bottom-3);
    line.setAttribute("x1",String((dotBounds.left+dotBounds.width/2-bounds.left)/bounds.width*1000));
    line.setAttribute("y1",String((dotBounds.top+dotBounds.height/2-bounds.top)/bounds.height*1000));
    line.setAttribute("x2",String((x-bounds.left)/bounds.width*1000));
    line.setAttribute("y2",String((y-bounds.top)/bounds.height*1000));
  }
}

function storyPlaceIndex(scale) {
  const ids = scale === "golfo" ? storyGulfMap.spots.map(spot=>spot.id) :
    scale === "istria-quarnaro" ? storyRegionalMap.spots.map(spot=>spot.id) : Object.keys(storyPlaces);
  const list = ids.map(id=>{
    const count = peopleWith("placeId",id).length;
    const place = storyPlaces[id];
    const mapSpot = scale === "golfo" ? storyGulfMap.spots.find(spot=>spot.id===id) : storyRegionalMap.spots.find(spot=>spot.id===id);
    const label = place?.label || mapSpot?.label || id;
    const itemScale = place?.scale || (scale === "golfo" ? "golfo" : scale === "istria-quarnaro" ? "istria-quarnaro" : "adriatico");
    const route = itemScale === "golfo" ? "#vite/golfo/" : itemScale === "istria-quarnaro" ? "#vite/istria-quarnaro/" : "#vite/luogo/";
    const otherScale = scale !== itemScale;
    const moveClass = otherScale ? (itemScale === "golfo" ? "go-to-gulf" : itemScale === "istria-quarnaro" ? "go-to-regional" : "go-to-adriatico") : "";
    return `<li><a id="story-place-link-${id}" href="${route}${id}"${moveClass ? ' class="' + moveClass + '"' : ""}>
      <span${moveClass ? ' class="' + moveClass + '-name"' : ""}>${escapeText(label)}</span><small>${count} ${count === 1 ? "storia" : "storie"}</small></a></li>`;
  }).join("");
  const title = scale === "golfo" ? "Luoghi del golfo" : scale === "istria-quarnaro" ? "Luoghi dell’Istria e del Quarnaro" : "Tutti i luoghi con storie";
  return `<nav class="story-place-index" aria-label="Luoghi con storie"><h3>${title}</h3><ul>${list}</ul></nav>`;
}

function setStoryScale(scale) {
  const gulf = scale === "golfo";
  const regional = scale === "istria-quarnaro";
  const map = main.querySelector("#story-map");
  const image = map.querySelector("img");
  map.classList.toggle("map-gulf",gulf);
  map.classList.toggle("map-regional",regional);
  image.src = gulf ? storyGulfMap.src : regional ? storyRegionalMap.src : "assets/adriatico-storie.webp";
  image.srcset = gulf ? `${storyGulfMap.small} 780w, ${storyGulfMap.src} ${storyGulfMap.width}w` :
    regional ? `${storyRegionalMap.small} 750w, ${storyRegionalMap.src} ${storyRegionalMap.width}w` :
    "assets/adriatico-storie-mobile.webp 800w, assets/adriatico-storie.webp 1440w";
  image.width = gulf ? storyGulfMap.width : regional ? storyRegionalMap.width : 1440;
  image.height = gulf ? storyGulfMap.height : regional ? storyRegionalMap.height : 1267;
  image.alt = gulf ? storyGulfMap.alt : regional ? storyRegionalMap.alt : "La costa dell’Adriatico orientale da Gorizia a Zara nel mosaico satellitare del 2025.";
  main.querySelectorAll("[data-story-scale]").forEach(link=>{
    if (link.dataset.storyScale === scale) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
}

function paintStoryPlace(id, scale = "adriatico") {
  if (id && storyPlaces[id]?.scale === "golfo") scale = "golfo";
  if (id && storyPlaces[id]?.scale === "istria-quarnaro") scale = "istria-quarnaro";
  setStoryScale(scale);
  const selection = main.querySelector(".story-selection");
  main.querySelector(".people-points").innerHTML = storyMapLinks(id,scale);
  settleStoryMapLeaders();
  main.querySelector(".story-place-index").outerHTML = storyPlaceIndex(scale);
  const credit = scale === "golfo" ? "Veduta satellitare del Golfo di Trieste · Sentinel-2 2025 · nord in alto. " :
    scale === "istria-quarnaro" ? "Veduta satellitare dell’Istria e del Quarnaro · Sentinel-2 2025 · nord in alto. " :
    "Veduta satellitare dell’Adriatico orientale · Sentinel-2 2025 · nord in alto. ";
  main.querySelector(".people-map-figure figcaption").innerHTML = credit + satelliteCredit();
  if (!id) {
    const title = scale === "golfo" ? "Golfo di Trieste" : scale === "istria-quarnaro" ? "Istria e Quarnaro" : "Adriatico orientale";
    const description = scale === "golfo" ? "Questa inquadratura ingrandisce Gorizia, Monfalcone, Trieste, Capodistria e Isola. Scegli un nome nell’elenco per leggere le storie documentate in ciascun luogo." :
      scale === "istria-quarnaro" ? "Dalle parrocchie di Labinci e Pedena alle isole di Arbe e Veglia. Scegli un nome sulla carta o nell’elenco per leggere le storie del luogo." :
      "Scegli un luogo sulla carta o nell’elenco per aprire le storie documentate.";
    selection.innerHTML = `<p class="micro overline">Carta delle storie · Sentinel-2 2025 · nord in alto</p>
      <h2 tabindex="-1" id="selection-title">${title}</h2>
      <p class="selection-intro">${description}</p>
      <a class="text-action" href="#inizio">${icon("left")} Torna alla veduta dell’Adriatico</a>`;
    return;
  }
  const entries = peopleWith("placeId",id);
  if (id === "pola") {
    const featured = ["claudio-bronzin","geppino-micheletti","giuseppe-berdini","lino-sergio-vivoda"];
    entries.sort(([a],[b]) => Number(featured.includes(b)) - Number(featured.includes(a)));
  }
  const place = places[id] || {name:storyPlaces[id]?.label || id,region:"Luogo sulla carta",intro:""};
  const isPola = id === "pola";
  const previewSize = isPola ? 4 : 3;
  const visible = entries.slice(0,previewSize).map(([key,p]) => `<li><a href="#vite/${key}"><span class="story-card-label">${escapeText(p.years)}</span>
    <strong>${escapeText(p.name)}</strong><span>${escapeText(p.headline)}</span>${icon("right")}</a></li>`).join("");
  const additional = entries.length > previewSize ? `<details class="more-place-stories"><summary>Altre storie (${entries.length-previewSize})</summary><ul class="selected-stories">${entries.slice(previewSize).map(([key,p])=>`<li><a href="#vite/${key}"><span class="story-card-label">${escapeText(p.years)}</span>
    <strong>${escapeText(p.name)}</strong><span>${escapeText(p.headline)}</span>${icon("right")}</a></li>`).join("")}</ul></details>` : "";
  selection.innerHTML = `<p class="micro overline">${escapeText(place.region)}</p>
    <h2 tabindex="-1" id="selection-title">${isPola ? "Le storie di Pola" : escapeText(storyPlaces[id].label)}</h2>
    <p class="selection-intro">${isPola ? "A Vergarolla Claudio Bronzin era sul pontile, Giuseppe Berdini in barca. In città Geppino Micheletti soccorreva i feriti. Nel dopoguerra Silvana Vellenich frequentò la scuola del campo di Laterina. Nelida Milani crebbe a Pola." : escapeText(place.intro || place.name + ". Scegli una storia per approfondire questo luogo.")}</p>
    ${isPola ? '<a class="text-action" href="dossier/vergarolla/index.html">Il dossier su Vergarolla ' + icon("right") + '</a>' : ""}
    <ul class="selected-stories">${visible}</ul>${additional}
    <button type="button" class="back-to-mark" data-story-point="${id}">${icon("location")} Scegli un altro luogo</button>
    ${scale === "golfo" ? '<a class="text-action selection-gulf-link" href="#vite/golfo">Tutti i luoghi del golfo ' + icon("right") + '</a>' : scale === "istria-quarnaro" ? '<a class="text-action selection-regional-link" href="#vite/istria-quarnaro">Tutti i luoghi dell’Istria e del Quarnaro ' + icon("right") + '</a>' : ""}`;
}

function foldStoryText(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("it");
}

function fillPeopleHome(selected = "pola", scale = "adriatico", showAll = false) {
  paintStoryPlace(selected,scale);
  const recent = Object.entries(people).reverse().filter(([,person])=>person.publishedOn)
    .sort(([,a],[,b])=>b.publishedOn.localeCompare(a.publishedOn)).slice(0,4);
  main.querySelector("#recent-stories").innerHTML = recent.map(([id,person]) =>
    `<li><a href="#vite/${id}"><small>${escapeText(person.place)}</small><strong>${escapeText(person.name)}</strong><span>${escapeText(person.headline)}</span>${icon("right")}</a></li>`
  ).join("");
  main.querySelector("#reading-home-cards").innerHTML = readingCards(Object.entries(parallelReadings));
  const input = main.querySelector("#people-find");
  input.value = peopleQuery;
  const list = main.querySelector("#people-list");
  const count = main.querySelector("#people-count");
  const expand = main.querySelector("#people-expand");
  const firstYear = person => Number(person.years.match(/\d{3,4}/)?.[0] ?? Infinity);
  const entries = Object.entries(people).sort(([,a],[,b])=>firstYear(a)-firstYear(b));
  let showAllStories = showAll;
  function filter() {
    peopleQuery = input.value;
    const words = foldStoryText(peopleQuery.trim()).split(/\s+/).filter(Boolean);
    const matches = entries.filter(([,p]) => {
      const text = foldStoryText([p.name,p.place,p.years,p.headline,p.teaser,eras[p.eraId].title].join(" "));
      return words.every(word => text.includes(word));
    });
    const visible = showAllStories || words.length ? matches : matches.slice(0,6);
    count.textContent = matches.length === 0 ? "Nessuna storia trovata. Prova con un altro nome o luogo." :
      !words.length && !showAllStories ? `${matches.length} storie · mostrate ${visible.length}` :
      matches.length === 1 ? "1 storia" : matches.length + " storie";
    expand.hidden = showAllStories || words.length > 0 || matches.length <= 6;
    expand.textContent = `Mostra tutte le ${entries.length} storie`;
    list.innerHTML = visible.map(([key,p]) => `<li><a href="#vite/${key}"><span class="directory-date">${escapeText(p.years)}</span><span class="directory-body">
      <strong>${escapeText(p.name)}</strong><span>${escapeText(p.headline)}</span><small>${escapeText(p.place)}</small></span>${icon("right")}</a></li>`).join("");
  }
  expand.addEventListener("click",()=>{
    showAllStories = true;
    filter();
    const next = list.querySelector("li:nth-child(7) a") || list.querySelector("li a");
    next?.focus({preventScroll:true});
    next?.scrollIntoView({block:"center"});
  });
  input.addEventListener("input",filter);
  filter();
}

function storiesAlong(field,value) {
  const entries = peopleWith(field,value);
  if (!entries.length) return "";
  return "<h2>Storie personali</h2>" + entryLinks(entries.map(([id,p])=>["vite/" + id,escapeText(p.name)]));
}

function dossierPersonLink(key) {
  const entry = peopleWith("dossier",key)[0];
  return entry ? `<a class="text-action" href="#vite/${entry[0]}">La storia di ${escapeText(entry[1].name)}</a>` : "";
}

function storyReferences(refs,ids) {
  return `<div class="story-refs"><span>Fonti</span>${refs.map(id => {
    const n = ids.indexOf(id)+1;
    return `<button type="button" data-reference="fonte:${id}" aria-haspopup="dialog" aria-label="Fonte ${n}. ${escapeText(sources[id].title)}">${n}</button>`;
  }).join("")}</div>`;
}

function personFolio(personId,folio) {
  const firstPage = folio.pages[0];
  const pageButtons = folio.pages.map((id,index)=>`<button type="button" data-person-folio="${escapeText(personId)}" data-folio-index="${index}"
    aria-pressed="${index===0}" aria-controls="person-folio-${escapeText(personId)}-page">Pagina ${index+1}</button>`).join("");
  return `<section class="person-folio" aria-labelledby="person-folio-${escapeText(personId)}-title">
    <p class="micro overline">${escapeText(folio.kind || "Trascrizione diplomatica")}</p><h2 id="person-folio-${escapeText(personId)}-title">${escapeText(folio.title)}</h2>
    <div class="view-switch person-folio-switch" role="group" aria-label="Pagine della lettera">${pageButtons}</div>
    <div id="person-folio-${escapeText(personId)}-page" class="person-folio-page">${plateFigure(firstPage)}</div>
    <a class="text-action person-folio-pdf" href="${escapeText(folio.pdf)}" target="_blank" rel="noopener noreferrer">${escapeText(folio.label)} ${icon("external")}<span class="sr-only"> (nuova scheda)</span></a>
  </section>`;
}

function selectPersonFolioPage(button) {
  const person = people[button.dataset.personFolio];
  const index = Number(button.dataset.folioIndex);
  const pageId = person?.folio?.pages[index];
  if (!pageId || !Object.hasOwn(plates,pageId)) return;
  const panel = main.querySelector(`#person-folio-${button.dataset.personFolio}-page`);
  if (!panel) return;
  panel.innerHTML = plateFigure(pageId);
  main.querySelectorAll(`[data-person-folio="${button.dataset.personFolio}"]`).forEach(control=>
    control.setAttribute("aria-pressed",String(control === button)));
  button.focus({preventScroll:true});
}

function publicSite() {
  return document.querySelector('link[rel="home"]').href;
}

async function shareStory(button) {
  const personId = button.dataset.shareStory;
  const title = people[personId].name + " · Tracce di confine";
  const url = new URL("persone/" + personId + "/", publicSite()).href;
  const parent = button.closest(".story-sharing");
  const status = parent.querySelector("[role=status]");
  const manual = parent.querySelector("label");
  status.textContent = "";
  manual.hidden = true;
  if (navigator.share) {
    try { await navigator.share({title,url}); return; }
    catch (error) { if (error.name === "AbortError") return; }
  }
  try {
    await navigator.clipboard.writeText(url);
    status.textContent = "Link copiato.";
  } catch {
    manual.hidden = false;
    const field = manual.querySelector("input");
    field.value = url;
    field.focus();
    field.select();
  }
}

function personPage(id) {
  const p = people[id];
  const record = p.record;
  const imageRefs = [p.plateId,p.secondPlate,...(p.folio?.pages || [])].filter(Boolean).map(key=>plates[key].sourceId || key).filter(key=>Object.hasOwn(sources,key));
  const ids = [...new Set([...p.sections.flatMap(section=>section.refs),...record.refs,...imageRefs])];
  const related = p.pair || storyPairings[id];
  const itineraryLink = Object.hasOwn(itineraryStories,id) ? `<h2>Un itinerario documentato</h2>${entryLinks([["itinerari/"+id,"Segui le tappe sulla carta · "+escapeText(itineraryStories[id].years)]])}` : "";
  const relatedReadings = readingLinksFor(id);
  const recordQuote = record.quote ? `<figure class="evidence-quote"><blockquote dir="auto"${record.quoteLang ? ' lang="' + escapeText(record.quoteLang) + '"' : ""}>«${escapeText(record.quote)}»</blockquote>
    ${record.translation ? '<p>«' + escapeText(record.translation) + '» <small>Traduzione italiana</small></p>' : ""}<figcaption>${escapeText(record.quoteCredit)}</figcaption></figure>` : "";
  const evidence = `<aside class="story-evidence" aria-labelledby="evidence-title"><p class="micro overline">Leggere la fonte</p>
    <h2 id="evidence-title">${escapeText(record.title)}</h2>${recordQuote}<p>${escapeText(record.body)}</p>${storyReferences(record.refs,ids)}</aside>`;
  const interview = p.playerSource ? filmPlayer(p.playerSource) : "";
  const essay = p.sections.map((s,i)=>`<section class="person-section"><h2>${escapeText(s.title)}</h2><p>${escapeText(s.text)}</p>${storyReferences(s.refs,ids)}</section>${i===0 ? interview + evidence : ""}`).join("");
  const folio = p.folio ? personFolio(id,p.folio) : "";
  const placeIds = [...new Set([p.placeId,...(p.otherPlaceIds || [])])];
  const placeLinks = placeIds.flatMap(placeId => [
    ["vite/luogo/" + placeId,"Storie sulla carta · " + (storyPlaces[placeId]?.label || places[placeId].name)],
    ["luoghi/" + placeId,places[placeId].name]
  ]);
  const more = [...placeLinks,["atlante/" + p.eraId,eras[p.eraId].title]];
  const dossier = p.dossier ? `<section class="story-dossier"><h2>Il dossier documentario</h2>${entryLinks(paths[p.dossier].docs.map(d=>[p.dossier + "/" + d.id,escapeText(d.title)]))}</section>` : "";
  main.innerHTML = `<div class="wrap inner-page person-reader">${readerCrumbs("vite","Storie",escapeText(p.name))}
    <article><header class="person-head"><p class="micro overline">${escapeText(p.years)} · ${escapeText(p.place)}</p>
    <h1 tabindex="-1">${escapeText(p.name)}</h1><p class="person-headline">${escapeText(p.headline)}</p><p class="lead">${escapeText(p.teaser)}</p>
    <div class="story-sharing"><button class="button outline" type="button" data-share-story="${id}">${icon("share")} Condividi la storia</button>
    <span role="status" aria-live="polite"></span><label hidden>Link da copiare <input type="url" readonly></label></div></header>
    <div class="person-layout">${p.plateId ? `<div class="person-media">${plateFigure(p.plateId)}</div>` : ""}<div class="person-essay">${essay}${dossier}
    ${folio}<details class="reading-detail person-bibliography"><summary><span>Fonti della storia (${ids.length})</span>${icon("plus")}</summary><div>${ids.map(recordCard).join("")}</div></details></div>
    <aside class="person-aside">${p.secondPlate ? plateFigure(p.secondPlate) : ""}${linkedFilms("persone/"+id+"/index.html")}${relatedReadings}
    <h2>Luogo e periodo</h2>${entryLinks(more)}
    ${["claudio-bronzin","giuseppe-berdini","geppino-micheletti","magda-rover","giovanni-marotti","lino-sergio-vivoda"].includes(id) ? '<h2>Dossier documentario</h2><a class="text-action" href="dossier/vergarolla/index.html">Vergarolla, 18 agosto 1946</a>' : ""}
    ${itineraryLink}${related ? `<h2>Un’altra storia</h2>${entryLinks([["vite/"+related,escapeText(people[related].name) + " · " + escapeText(people[related].headline)]])}` : ""}</aside></div>
    </article><a class="text-action" href="#vite">${icon("left")} Tutte le storie personali</a></div>`;
  positionPersonImage();
}

const narrowStory = window.matchMedia("(max-width:760px)");
function positionPersonImage() {
  const plate = main.querySelector(".person-media");
  if (!plate) return;
  const essay = main.querySelector(".person-essay");
  const previous = document.activeElement;
  if (narrowStory.matches) essay.querySelector(".person-section").after(plate);
  else essay.before(plate);
  if (plate.contains(previous)) previous.focus({preventScroll:true});
}
narrowStory.addEventListener("change",positionPersonImage);
