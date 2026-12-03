"use strict";

// The home map and atlas use the same centers and EPSG:3857 projection.
const storyPlaceScales = {
  monfalcone:"golfo", capodistria:"golfo", isola:"golfo", gonars:"golfo", grado:"golfo", tomaj:"golfo", pirano:"golfo", bukovica:"golfo",
  "santa-croce-trieste":"golfo", "aurisina-nabrezina":"golfo", basovizza:"golfo", padriciano:"golfo",
  istria:"istria-quarnaro", pedena:"istria-quarnaro", lipa:"istria-quarnaro",
  parenzo:"istria-quarnaro", beram:"istria-quarnaro", rovigno:"istria-quarnaro",
  seiane:"istria-quarnaro", susgnevizza:"istria-quarnaro",
  gimino:"istria-quarnaro", bergodaz:"istria-quarnaro",
  giurizzani:"istria-quarnaro", materada:"istria-quarnaro",
  volosca:"istria-quarnaro", buccari:"istria-quarnaro"
};
const storyPlaces = Object.fromEntries(satelliteMap.spots.map(spot => [spot.id, {
  label:spot.label, mapLabels:spot.mapLabels, lon:spot.lon, lat:spot.lat,
  ...(storyPlaceScales[spot.id] ? {scale:storyPlaceScales[spot.id]} : {}),
  ...(spot.manifestId ? {manifestId:spot.manifestId} : {})
}]));
const storyOverviewLabels = new Set(["gorizia","gonars","trieste","parenzo","pola","fiume","arbe","zara","split"]);
let showAllStoryMapLabels = false;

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
let peopleEraFilter = "";

function peopleWith(field, value) {
  return Object.entries(people).filter(([,person]) => person[field] === value ||
    field === "placeId" && Array.isArray(person.otherPlaceIds) && person.otherPlaceIds.includes(value));
}

function storyMapLinks(selected, scale) {
  const lines = [];
  const points = [];
  const regional = scale === "istria-quarnaro";
  const global = scale === "adriatico";
  const narrow = window.matchMedia("(max-width:850px)").matches;
  const spots = scale === "golfo" ? storyGulfMap.spots.map(spot => ({...spot,...storyGulfPosition(spot)})) :
    regional ? storyRegionalMap.spots.map(spot => ({...spot,...storyPosition(spot,storyRegionalMap.bounds)})) :
    Object.entries(storyPlaces).map(([id,place])=>{
      const mapSpot = satelliteMap.spots.find(spot=>spot.id===id);
      return {...place,...mapSpot,id,...storyPosition(place,satelliteMap.bounds)};
    });
  for (const spot of spots) {
    const id = spot.id;
    const active = selected === id;
    const labelPosition = narrow || global ? (spot.mobile || spot) : spot;
    const labelHeight = narrow ? 24 : global ? 38 : null;
    const pointY = narrow && regional ? 14.84375 + spot.y*.703125 : spot.y;
    const href = scale === "golfo" ? `#vite/golfo/${id}` : regional ? `#vite/istria-quarnaro/${id}` : `#vite/luogo/${id}`;
    const showLabel = !global || showAllStoryMapLabels || storyOverviewLabels.has(id) || active;
    if (showLabel) {
      lines.push(`<line data-story-leader="${id}" x1="${spot.x*10}" y1="${pointY*10}" x2="${labelPosition.lx*10}" y2="${labelPosition.ly*10}" vector-effect="non-scaling-stroke"/>`);
    }
    points.push(`<span aria-hidden="true" data-story-dot="${id}" class="map-dot${active ? " active-dot" : ""}" style="left:${spot.x}%;top:${pointY}%"></span>${showLabel ? `
      <a id="story-point-${id}" class="map-place-name align-${labelPosition.align}${active ? " is-selected" : ""}" href="${href}"
      style="left:${labelPosition.lx}%;top:${labelPosition.ly}%;${labelHeight ? `min-height:${labelHeight}px` : ""}" ${active ? 'aria-current="location"' : ""} aria-label="${escapeText(spot.label)}, esplora le storie">${mapSpotLabel(spot)}</a>` : ""}`);
  }
  return `<svg class="map-leaders" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${lines.join("")}</svg>${points.join("")}`;
}

function storyLabelsToggle() {
  const nav = main.querySelector("#story-scale-control");
  if (!nav) return null;
  let button = nav.querySelector("#story-labels-toggle");
  if (button) return button;
  button = document.createElement("button");
  button.id = "story-labels-toggle";
  button.type = "button";
  button.className = "text-action";
  button.setAttribute("aria-controls","story-map");
  button.setAttribute("aria-pressed","false");
  button.textContent = "Mostra tutti i nomi";
  button.style.background = "transparent";
  button.style.border = "0";
  button.style.padding = "0";
  button.style.cursor = "pointer";
  button.addEventListener("click",() => {
    showAllStoryMapLabels = !showAllStoryMapLabels;
    button.setAttribute("aria-pressed",String(showAllStoryMapLabels));
    const scale = main.querySelector("[data-story-scale][aria-current='page']")?.dataset.storyScale || "adriatico";
    const selected = main.querySelector(".map-place-name.is-selected[id^='story-point-']")?.id.slice("story-point-".length) || null;
    paintStoryPlace(selected,scale);
  });
  nav.append(button);
  return button;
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

function paintStoryPlaceIndex(scale) {
  const nav = main.querySelector(".story-place-index");
  if (nav.dataset.scale === scale) return;
  const previousQuery = nav.querySelector("input")?.value || "";
  nav.dataset.scale = scale;
  const regionalSpots = scale === "golfo" ? storyGulfMap.spots : scale === "istria-quarnaro" ? storyRegionalMap.spots : satelliteMap.spots;
  const localIds = new Set(regionalSpots.map(spot => spot.id));
  const rows = [...new Set([...localIds,...Object.keys(storyPlaces)])].map(id => {
    const place = storyPlaces[id];
    const label = place.label;
    const itemScale = localIds.has(id) && scale !== "adriatico" ? scale : place.scale || "adriatico";
    const route = itemScale === "golfo" ? "#vite/golfo/" : itemScale === "istria-quarnaro" ? "#vite/istria-quarnaro/" : "#vite/luogo/";
    const scaleName = itemScale === "golfo" ? "Golfo di Trieste" : itemScale === "istria-quarnaro" ? "Istria e Quarnaro" : "Adriatico";
    const hint = scale !== itemScale ? ` <span class="place-scale-hint">${scaleName}</span>` : "";
    const count = peopleWith("placeId",id).length;
    const content = count ? `${count} ${count === 1 ? "storia" : "storie"}` :
      (placeStudyGuides[id]?.length ? "Percorsi e fonti" : "Scheda del luogo");
    const names = [label,places[id]?.name,...Object.values(place.mapLabels || {}),...(researchPlaceNames[id] || []),...(personPlaceSearchAliases[id] || [])].filter(Boolean);
    const aliases = names.flatMap(name => name.split(/\s*\/\s*/u)).flatMap(name => window.atlasEdition?.searchForms(name) || [name]);
    return {id, words:placeSearchWords(aliases.join(" ")), html:`<li><a id="story-place-link-${id}" href="${route}${id}">
      <span><span>${escapeText(label)}</span>${hint}</span><small>${content}</small></a></li>`};
  });
  const title = scale === "golfo" ? "Luoghi del golfo" : scale === "istria-quarnaro" ? "Luoghi dell’Istria e del Quarnaro" : "Tutti i luoghi con storie";
  nav.innerHTML = `<h3><label for="story-place-find">Cerca un luogo sulla carta</label></h3>
    <div class="map-place-input"><input id="story-place-find" type="text" enterkeyhint="search" autocomplete="off" placeholder="Nome storico o in un’altra lingua" aria-controls="story-place-list">
    <button id="story-place-clear" type="button" hidden>Cancella</button></div>
    <p id="story-place-status" role="status" aria-live="polite" aria-atomic="true"></p>
    <button id="story-place-toggle" type="button" aria-controls="story-place-list" aria-expanded="false"><span>${title}</span> <small>(${localIds.size})</small></button>
    <ul id="story-place-list">${rows.map(row=>row.html).join("")}</ul>`;
  const input = nav.querySelector("input");
  const clear = nav.querySelector("#story-place-clear");
  const toggle = nav.querySelector("#story-place-toggle");
  const status = nav.querySelector("[role=status]");
  const list = nav.querySelector("ul");
  function filter() {
    const active = Boolean(input.value.trim());
    const words = placeSearchWords(input.value);
    let matches = 0;
    rows.forEach((row,i) => {
      const visible = active ? words.length > 0 && words.every(word => row.words.some(name => name.startsWith(word))) : localIds.has(row.id);
      list.children[i].hidden = !visible;
      if (visible) matches++;
    });
    clear.hidden = !input.value;
    toggle.hidden = active;
    list.hidden = !matches;
    status.textContent = !active ? "" : matches ? `Luoghi trovati · ${matches}` : "Nessun luogo trovato. Prova un altro nome.";
  }
  input.value = previousQuery;
  input.addEventListener("input",filter);
  input.addEventListener("keydown",event => {
    if (event.key !== "Enter" || event.isComposing || !input.value.trim()) return;
    const hits = list.querySelectorAll("li:not([hidden]) a");
    if (!hits.length) return;
    event.preventDefault();
    if (hits.length === 1) hits[0].click();
    else hits[0].focus();
  });
  clear.addEventListener("click",() => {input.value = ""; filter(); input.focus();});
  toggle.addEventListener("click",() => toggle.setAttribute("aria-expanded",String(toggle.getAttribute("aria-expanded") !== "true")));
  filter();
}

function placeSearchWords(value) {
  return foldStoryText(value).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

function setStoryScale(scale) {
  const gulf = scale === "golfo";
  const regional = scale === "istria-quarnaro";
  const map = main.querySelector("#story-map");
  const image = map.querySelector("img");
  map.classList.toggle("map-gulf",gulf);
  map.classList.toggle("map-regional",regional);
  image.src = gulf ? storyGulfMap.src : regional ? storyRegionalMap.src : satelliteMap.src;
  image.srcset = gulf ? `${storyGulfMap.small} 780w, ${storyGulfMap.src} ${storyGulfMap.width}w` :
    regional ? `${storyRegionalMap.small} 750w, ${storyRegionalMap.src} ${storyRegionalMap.width}w` :
    `${satelliteMap.small} 800w, ${satelliteMap.src} ${satelliteMap.width}w`;
  image.width = gulf ? storyGulfMap.width : regional ? storyRegionalMap.width : satelliteMap.width;
  image.height = gulf ? storyGulfMap.height : regional ? storyRegionalMap.height : satelliteMap.height;
  image.alt = gulf ? storyGulfMap.alt : regional ? storyRegionalMap.alt : satelliteMap.alt;
  main.querySelectorAll("[data-story-scale]").forEach(link=>{
    if (link.dataset.storyScale === scale) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
}

function paintStoryPlace(id, scale = "adriatico") {
  if (scale === "adriatico" && storyPlaces[id]?.scale) scale = storyPlaces[id].scale;
  setStoryScale(scale);
  const selection = main.querySelector(".story-selection");
  const placeKey = id || "";
  selection.toggleAttribute("data-place-changed", selection.hasAttribute("data-place") && selection.dataset.place !== placeKey);
  selection.dataset.place = placeKey;
  main.querySelector(".people-points").innerHTML = storyMapLinks(id,scale);
  const labelToggle = storyLabelsToggle();
  if (labelToggle) {
    labelToggle.hidden = scale !== "adriatico";
    labelToggle.setAttribute("aria-pressed",String(showAllStoryMapLabels));
  }
  settleStoryMapLeaders();
  paintStoryPlaceIndex(scale);
  const credit = scale === "golfo" ? "Veduta satellitare del Golfo di Trieste · Sentinel-2 2025 · nord in alto." :
    scale === "istria-quarnaro" ? "Veduta satellitare dell’Istria e del Quarnaro · Sentinel-2 2025 · nord in alto." :
    "Veduta satellitare dalla pianura friulana a Spalato · Sentinel-2 2025 · nord in alto.";
  main.querySelector(".people-map-figure figcaption").innerHTML = `<span>${credit}</span> ${satelliteCredit()}`;
  if (!id) {
    const title = scale === "golfo" ? "Golfo di Trieste" : scale === "istria-quarnaro" ? "Istria e Quarnaro" : "Adriatico orientale";
    const description = scale === "golfo" ? "Questa inquadratura ingrandisce Gorizia, Monfalcone, Trieste, Capodistria e Isola. Scegli un nome nell’elenco per leggere le storie documentate in ciascun luogo." :
      scale === "istria-quarnaro" ? "Dalle parrocchie di Labinci e Pedena alle isole di Arbe e Veglia. Scegli un nome sulla carta o nell’elenco per leggere le storie del luogo." :
      "Dalla pianura friulana a Spalato, scegli un luogo sulla carta o nell’elenco per aprire le storie documentate.";
    selection.innerHTML = `<p class="micro overline">Carta delle storie · Sentinel-2 2025 · nord in alto</p>
      <h2 tabindex="-1" id="selection-title">${title}</h2>
      <p class="selection-intro">${description}</p>
      <a class="text-action" href="#inizio">${icon("left")} Torna alla veduta dell’Adriatico</a>`;
    return;
  }
  const entries = peopleWith("placeId",id);
  if (id === "pola") {
    const featured = ["silvio-zulle","claudio-bronzin","egea-haffner","lidia-bastianich"];
    const rank = new Map(featured.map((key, index) => [key, index]));
    entries.sort(([a],[b]) => (rank.get(a) ?? featured.length) - (rank.get(b) ?? featured.length));
  }
  const place = places[id] || {name:storyPlaces[id]?.label || id,region:"Luogo sulla carta",intro:""};
  const isPola = id === "pola";
  const guides = placeStudyGuides[id] || [];
  const guideLinks = guides.length ? `<details class="map-place-guides"${entries.length ? "" : " open"}>
    <summary>Percorsi e fonti</summary><ul>${guides.map(item => `<li><a href="${escapeText(item.href)}">${escapeText(item.title)}</a></li>`).join("")}</ul></details>` : "";
  const previewSize = isPola ? 4 : 3;
  const visible = entries.slice(0,previewSize).map(([key,p]) => `<li><a href="#vite/${key}"><span class="story-card-label">${escapeText(p.years)}</span>
    <strong>${escapeText(p.name)}</strong><span>${escapeText(p.headline)}</span>${icon("right")}</a></li>`).join("");
  const additional = entries.length > previewSize ? `<details class="more-place-stories"><summary>Altre storie (${entries.length-previewSize})</summary><ul class="selected-stories">${entries.slice(previewSize).map(([key,p])=>`<li><a href="#vite/${key}"><span class="story-card-label">${escapeText(p.years)}</span>
    <strong>${escapeText(p.name)}</strong><span>${escapeText(p.headline)}</span>${icon("right")}</a></li>`).join("")}</ul></details>` : "";
  selection.innerHTML = `<p class="micro overline">${escapeText(place.region)}</p>
    <h2 tabindex="-1" id="selection-title">${isPola ? "Le storie di Pola" : escapeText(storyPlaces[id].label)}</h2>
    <p class="selection-intro">${isPola ? "Silvio Zulle portò con sé i libri di scuola. Claudio Bronzin conservò un album della città. Le loro storie aprono il percorso che segue anche Egea Haffner e Lidia Bastianich. Altre voci raccontano Vergarolla e la vita di chi rimase a Pola." : escapeText(place.intro || place.name + ". Scegli una storia per approfondire questo luogo.")}</p>
    ${isPola ? '<a class="text-action" href="studi/bambini-esuli-di-pola/index.html">Lasciare Pola da bambini ' + icon("right") + '</a>' : ""}
    ${isPola ? '<a class="text-action" href="dossier/vergarolla/index.html">Il dossier su Vergarolla ' + icon("right") + '</a>' : ""}
    ${visible ? '<ul class="selected-stories">' + visible + '</ul>' : ""}${additional}${guideLinks}
    <a class="text-action" href="#luoghi/${id}">Scheda del luogo ${icon("right")}</a>
    <button type="button" class="back-to-mark" data-story-point="${id}">${icon("location")} Scegli un altro luogo</button>
    ${scale === "golfo" ? '<a class="text-action selection-gulf-link" href="#vite/golfo">Tutti i luoghi del golfo ' + icon("right") + '</a>' : scale === "istria-quarnaro" ? '<a class="text-action selection-regional-link" href="#vite/istria-quarnaro">Tutti i luoghi dell’Istria e del Quarnaro ' + icon("right") + '</a>' : ""}`;
}

function foldStoryText(value) {
  return String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("it").replace(/[’‘]/g,"'");
}

const personPlaceSearchAliases = {
  trieste:["Triest","Trst"],gorizia:["Gorica","Görz"],monfalcone:["Tržič"],capodistria:["Koper"],isola:["Izola"],
  fiume:["Rijeka"],parenzo:["Poreč"],pola:["Pula"],pisino:["Pazin"],beram:["Vermo"],arbe:["Rab","Kampor"],
  split:["Spalato"],zara:["Zadar"],pedena:["Pićan"],rovigno:["Rovinj"],pirano:["Piran"],albona:["Labin"],buie:["Buje"]
};

function personPlaceSearchTerms(person) {
  const placeIds = [person.placeId,...(Array.isArray(person.otherPlaceIds) ? person.otherPlaceIds : [])].filter(Boolean);
  return placeIds.flatMap(id => [id,storyPlaces[id]?.label,places[id]?.name,
    ...(personPlaceSearchAliases[id] || []),...(researchPlaceNames[id] || [])]);
}

function fillPeopleHome(selected = "pola", scale = "adriatico", showAll = false) {
  paintStoryPlace(selected,scale);
  const publishedStories = Object.entries(people).reverse().filter(([,person])=>person.publishedOn)
    .sort(([,a],[,b])=>b.publishedOn.localeCompare(a.publishedOn));
  const storyCard = ([id,person]) => `<li><a href="persone/${encodeURIComponent(id)}/index.html"><strong>${escapeText(person.name)}</strong><span>${escapeText(person.headline)}</span></a></li>`;
  main.querySelector("#recent-stories").innerHTML = publishedStories.slice(0,12).map(storyCard).join("");
  main.querySelector("#reading-home-cards").innerHTML = readingCards(Object.entries(parallelReadings));
  const input = main.querySelector("#people-find");
  input.value = peopleQuery;
  const list = main.querySelector("#people-list");
  const count = main.querySelector("#people-count");
  const expand = main.querySelector("#people-expand");
  const era = main.querySelector("#people-era");
  const reset = main.querySelector("#people-reset");
  const firstYear = person => Number(person.years.match(/\d{3,4}/)?.[0] ?? Infinity);
  const entries = Object.entries(people).sort(([,a],[,b])=>firstYear(a)-firstYear(b));
  const searchIndex = new Map(entries.map(([,p])=>{
    const fields = [p.name,p.place,p.years,p.headline,p.teaser,p.eraId,eras[p.eraId]?.title,...personPlaceSearchTerms(p)].filter(Boolean);
    const searchText = fields.flatMap(value=>[value,window.atlasEdition?.t(value)].filter(Boolean));
    return [p,foldStoryText(searchText.join(" ")).split(/[^a-z0-9]+/).filter(Boolean)];
  }));
  const eraCounts = new Map();
  for (const [,person] of entries) if (person.eraId) eraCounts.set(person.eraId,(eraCounts.get(person.eraId) || 0) + 1);
  const eraIds = [...Object.keys(eras),...eraCounts.keys()].filter((id,index,all)=>all.indexOf(id)===index && eraCounts.has(id));
  era.innerHTML = `<option value="">Tutti i periodi (${entries.length})</option>` + eraIds.map(id =>
    `<option value="${escapeText(id)}">${escapeText(eras[id]?.title || id)} (${eraCounts.get(id)})</option>`
  ).join("");
  era.value = peopleEraFilter;
  let showAllStories = showAll;
  function filter() {
    peopleQuery = input.value;
    peopleEraFilter = era.value;
    const forms = window.atlasEdition?.searchForms(peopleQuery) || [peopleQuery];
    const queries = forms.map(form=>foldStoryText(form).split(/[^a-z0-9]+/).filter(Boolean));
    const activeFilters = queries[0].length > 0 || Boolean(peopleEraFilter);
    const matches = entries.filter(([,p]) => {
      const tokens = searchIndex.get(p);
      return (!peopleEraFilter || p.eraId === peopleEraFilter) &&
        queries.some(words=>words.every(word=>tokens.some(token=>token.startsWith(word))));
    });
    const visible = showAllStories || activeFilters ? matches : matches.slice(0,6);
    count.textContent = matches.length === 0 ? "Nessuna storia trovata. Prova con un altro nome, luogo o periodo." :
      !activeFilters && !showAllStories ? `${matches.length} storie · mostrate ${visible.length}` :
      matches.length === 1 ? "1 storia" : matches.length + " storie";
    expand.hidden = showAllStories || activeFilters || matches.length <= 6;
    reset.hidden = !activeFilters;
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
  era.addEventListener("change",filter);
  reset.addEventListener("click",()=>{
    input.value = "";
    era.value = "";
    showAllStories = false;
    filter();
    input.focus();
  });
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
    const source = sources[id];
    const label = source.localizedTitle && window.atlasEdition ? window.atlasEdition.t(source.title) : source.title;
    return `<button type="button" data-reference="fonte:${id}" aria-haspopup="dialog" aria-label="Fonte ${n}. ${escapeText(label)}">${n}</button>`;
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

function storyIllustration(art, escape) {
  return `<figure class="story-illustration"><img src="${escape(art.src)}"
    srcset="${escape(art.small)} 480w, ${escape(art.src)} 1024w"
    sizes="(max-width: 720px) 94vw, (max-width: 1100px) 65vw, 680px"
    width="1024" height="576" loading="lazy" decoding="async" alt="${escape(art.alt)}">
    <figcaption><small>Illustrazione editoriale generata con IA</small><span>${escape(art.caption)}</span>
    <a href="${escape(art.sourceUrl)}">${escape(art.sourceLabel)}</a></figcaption></figure>`;
}

function relatedFilmList(films, escape, asset = value => value, lang = "it") {
  if (!films?.length) return "";
  const links = films.map(film => {
    const coverStem = film.slug + (film.coverLanguages?.includes(lang) ? "-" + lang : "");
    const cover = film.cover ? `<img src="${escape(asset("assets/locandine/"+coverStem+"-480.webp"))}" width="480" height="270" loading="lazy" decoding="async" alt="">` : "";
    const creditUrl = film.coverAttribution?.sourceUrl;
    const editionUrl = creditUrl?.endsWith("/locandine/"+film.slug+"-1280.webp")
      ? creditUrl.replace(film.slug+"-1280.webp",coverStem+"-1280.webp") : creditUrl;
    const attribution = film.coverAttribution
      ? `<p class="poster-credit">${escape(film.coverAttribution.caption.it)} · <a href="${escape(editionUrl)}">${escape(film.coverAttribution.sourceLabel.it)}</a></p>`
      : film.cover ? '<p class="poster-credit">Illustrazione editoriale generata con IA</p>' : "";
    return `<li><a href="video/${escape(film.slug)}/index.html">${cover}<span>${escape(film.title)}</span></a>${attribution}</li>`;
  });
  return `<section class="atlas-films"><h2>Video collegati</h2><ul class="related-film-list">${links.join("")}</ul></section>`;
}

function evidenceQuotation(record, escape, lang = "it") {
  if (!record.quote) return "";
  const sourceLang = record.quoteLang || "it";
  const reading = record.translation || record.quote;
  const hidden = lang === sourceLang ? " hidden" : "";
  return `<figure class="evidence-quote"><blockquote dir="auto" lang="${escape(sourceLang)}">«${escape(record.quote)}»</blockquote>
    <p data-quote-reading="${escape(sourceLang)}"${hidden}><small>L’estratto in italiano</small> <q data-original-names>${escape(reading)}</q></p>
    <figcaption>${escape(record.quoteCredit)}</figcaption></figure>`;
}

function readingCitationMarkup(kind,title,permalink,escape=escapeText,lang="it") {
  if (!new Set(["story","study"]).has(kind)) throw new Error("Unknown reading citation kind");
  const translate = value => lang === "it" ? value : window.atlasEdition?.t(value) || value;
  const label = kind === "story" ? "Cita questa storia" : "Cita questo studio";
  const url = escape(permalink);
  return `<details class="reading-detail reading-citation" data-reading-citation data-citation-kind="${kind}">
    <summary><span>${escape(translate(label))}</span></summary>
    <div><p><cite data-citation-title>${escape(title)}</cite>. Tracce di confine.</p>
    <p class="citation-permalink"><span>${escape(translate("Collegamento permanente"))}: </span><a data-citation-permalink translate="no" href="${url}">${url}</a></p>
    <button class="cite-action" type="button" data-reading-cite hidden>${escape(translate("Copia la citazione"))}</button><span class="citation-feedback" role="status" aria-live="polite"></span></div>
  </details>`;
}

function personPage(id) {
  const p = people[id];
  const record = p.record;
  const imageRefs = [p.plateId,p.secondPlate,...(p.folio?.pages || [])].filter(Boolean).map(key=>plates[key].sourceId || key).filter(key=>Object.hasOwn(sources,key));
  const ids = [...new Set([...p.sections.flatMap(section=>section.refs),...record.refs,...imageRefs])];
  const related = p.pair || storyPairings[id];
  const itinerary = itineraryStories[id];
  const itineraryLink = itinerary ? `<h2>Un itinerario documentato</h2>${entryLinks([[`itinerari/${id}/${itinerary.stops[0].id}`,"Segui le tappe sulla carta · "+escapeText(itinerary.years)]])}` : "";
  const relatedReadings = readingLinksFor(id);
  const recordQuote = evidenceQuotation(record,escapeText,document.documentElement.lang);
  const evidence = `<aside class="story-evidence" aria-labelledby="evidence-title"><p class="micro overline">Leggere la fonte</p>
    <h2 id="evidence-title">${escapeText(record.title)}</h2>${recordQuote}<p>${escapeText(record.body)}</p>${storyReferences(record.refs,ids)}</aside>`;
  const interview = p.playerSource ? filmPlayer(p.playerSource) : "";
  const bilingual = ["en","sl"].includes(document.documentElement.lang);
  const original = text => bilingual ? `<div class="original-paragraph" lang="it" translate="no" hidden><span>Italiano</span><p>${escapeText(window.atlasEdition?.originalItalian(text) || text)}</p></div>` : "";
  const compare = bilingual ? '<button class="button outline" type="button" aria-pressed="false" aria-controls="story-essay" data-compare-italian>Confronta con il testo italiano</button>' : "";
  const essay = p.sections.map((s,i)=>`<section class="person-section"><h2>${escapeText(s.title)}</h2><p>${escapeText(s.text)}</p>${original(s.text)}${p.editorialImage?.section === i ? storyIllustration(p.editorialImage,escapeText) : ""}${storyReferences(s.refs,ids)}</section>${i===0 ? interview + evidence : ""}`).join("");
  const folio = p.folio ? personFolio(id,p.folio) : "";
  const placeIds = [...new Set([p.placeId,...(p.otherPlaceIds || [])])];
  const placeLinks = placeIds.flatMap(placeId => [
    ...(storyPlaces[placeId] ? [["vite/luogo/" + placeId,"Storie sulla carta · " + storyPlaces[placeId].label]] : []),
    ...(places[placeId] ? [["luoghi/" + placeId, places[placeId].name]] : []),
    ...(!places[placeId] && researchStoryPlaceNames[placeId] ? [["studi/nomi/index.html#nome-" + placeId, researchStoryPlaceNames[placeId]]] : [])
  ]);
  const more = [...placeLinks,["atlante/" + p.eraId,eras[p.eraId].title]];
  const dossier = p.dossier ? `<section class="story-dossier"><h2>Il dossier documentario</h2>${entryLinks(paths[p.dossier].docs.map(d=>[p.dossier + "/" + d.id,escapeText(d.title)]))}</section>` : "";
  const citation = readingCitationMarkup("story",p.name + " · " + p.headline,
    new URL("persone/" + id + "/",publicSite()).href,escapeText,document.documentElement.lang);
  main.innerHTML = `<div class="wrap inner-page person-reader">${readerCrumbs("vite","Storie",escapeText(p.name))}
    <article><header class="person-head"><p class="micro overline"><span>${escapeText(p.years)}</span> · <span>${escapeText(p.place)}</span></p>
    <h1 tabindex="-1">${escapeText(p.name)}</h1><p class="person-headline">${escapeText(p.headline)}</p><p class="lead">${escapeText(p.teaser)}</p>
    <div class="story-sharing"><button class="button outline" type="button" data-share-story="${id}">${icon("share")} Condividi la storia</button>
    <span role="status" aria-live="polite"></span><label hidden>Link da copiare <input type="url" readonly></label>${compare}</div></header>
    <div class="person-layout">${p.plateId ? `<div class="person-media">${plateFigure(p.plateId)}</div>` : ""}<div class="person-essay" id="story-essay">${essay}${dossier}
    ${folio}<details class="reading-detail person-bibliography"><summary><span><span>Fonti della storia</span> (${ids.length})</span>${icon("plus")}</summary><div>${ids.map(recordCard).join("")}</div></details>${citation}</div>
    <aside class="person-aside">${p.secondPlate ? plateFigure(p.secondPlate) : ""}${linkedFilms("persone/"+id+"/index.html")}${relatedReadings}${studyLinkFor(id)}
    <h2>Luogo e periodo</h2>${entryLinks(more)}
    ${["claudio-bronzin","giuseppe-berdini","geppino-micheletti","magda-rover","giovanni-marotti","lino-sergio-vivoda"].includes(id) ? '<h2>Dossier documentario</h2><a class="text-action" href="dossier/vergarolla/index.html">Vergarolla, 18 agosto 1946</a>' : ""}
    ${itineraryLink}${related ? `<h2>Un’altra storia</h2>${entryLinks([["vite/"+related,escapeText(people[related].name) + " · " + escapeText(people[related].headline)]])}` : ""}</aside></div>
    </article><a class="text-action" href="#vite">${icon("left")} Tutte le storie personali</a></div>`;
  main.querySelector("[data-compare-italian]")?.addEventListener("click",event=>{
    const button = event.currentTarget;
    const show = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed",String(show));
    for (const paragraph of main.querySelectorAll(".original-paragraph")) paragraph.hidden = !show;
  });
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
