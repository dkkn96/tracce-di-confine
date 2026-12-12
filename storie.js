"use strict";

// The home map and atlas use the same centers and EPSG:3857 projection.
const storyPlaceScales = {
  monfalcone:"golfo", capodistria:"golfo", isola:"golfo", gonars:"golfo", grado:"golfo", tomaj:"golfo", pirano:"golfo", bukovica:"golfo", merna:"golfo",
  "santa-croce-trieste":"golfo", "aurisina-nabrezina":"golfo", basovizza:"golfo", padriciano:"golfo",
  istria:"istria-quarnaro", pedena:"istria-quarnaro", lipa:"istria-quarnaro",
  orsera:"istria-quarnaro", parenzo:"istria-quarnaro", beram:"istria-quarnaro", rovigno:"istria-quarnaro",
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
const storyOverviewLabels = {
  "adriatico":new Set(["trieste","pola","fiume","split"]),
  "golfo":new Set(["gorizia","monfalcone","trieste","capodistria","grado","pirano"]),
  "istria-quarnaro":new Set(["parenzo","fiume","pola","arbe"])
};
const storyRegionalLabelPositions = {
  parenzo:{lx:6,ly:39,align:"start"},
  fiume:{lx:72,ly:27.5,align:"start"},
  pola:{lx:23,ly:87,align:"start"},
  arbe:{lx:96,ly:80,align:"end"}
};
let storyMarkerConfig = null;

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
  const labels = [];
  const regional = scale === "istria-quarnaro";
  const global = scale === "adriatico";
  const narrow = window.matchMedia("(max-width:850px)").matches;
  let spots;
  let bounds;
  if (scale === "golfo") {
    spots=storyGulfMap.spots.map(spot=>({...spot,...storyGulfPosition(spot)}));
    bounds=storyGulfMap.bounds;
  } else if (regional) {
    spots=storyRegionalMap.spots.map(spot=>({...spot,...storyPosition(spot,storyRegionalMap.bounds)}));
    bounds=storyRegionalMap.bounds;
  } else {
    spots=Object.entries(storyPlaces).map(([id,place])=>{
      const mapSpot = satelliteMap.spots.find(spot=>spot.id===id);
      return {...place,...mapSpot,id,...storyPosition(place,satelliteMap.bounds)};
    });
    bounds=satelliteMap.bounds;
  }
  for (const spot of spots) {
    const id = spot.id;
    const active = selected === id;
    let labelPosition=spot;
    if (global) labelPosition=satelliteOverviewLabelPositions[id]||spot;
    else if (regional) labelPosition=storyRegionalLabelPositions[id]||spot;
    else if (narrow) labelPosition=spot.mobile||spot;
    const href = storyPlaceHref(scale,id);
    const showLabel = storyOverviewLabels[scale]?.has(id) || false;
    if (showLabel) {
      lines.push(`<line data-story-leader="${id}" x1="${spot.x*10}" y1="${spot.y*10}" x2="${labelPosition.lx*10}" y2="${labelPosition.ly*10}" vector-effect="non-scaling-stroke"/>`);
    }
    points.push(`<span aria-hidden="true" data-story-dot="${id}" class="map-dot${active?" active-dot":""}" style="left:${spot.x}%;top:${spot.y}%"></span>`);
    if (showLabel) {
      labels.push(`<a id="story-point-${id}" class="map-place-name align-${labelPosition.align}${active?" is-selected":""}" href="${href}" style="left:${labelPosition.lx}%;top:${labelPosition.ly}%" ${active?'aria-current="location" ':""}aria-label="${escapeText(spot.label)}, esplora le storie">${mapSpotLabel(spot)}</a>`);
    }
  }
  storyMarkerConfig={spots,bounds,scale};
  const activeSpot=spots.find(spot=>spot.id===selected);
  const selectedPoint=activeSpot?'<span class="map-selected-point" aria-hidden="true" style="left:'+activeSpot.x+'%;top:'+activeSpot.y+'%"></span>':'';
  return '<svg class="map-leaders" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">'+lines.join("")+
    '</svg>'+points.join("")+'<div class="map-point-targets" data-story-marker-layer></div>'+selectedPoint+labels.join("");
}

function storyPlaceHref(scale,id) {
  if (scale==="golfo") return "#vite/golfo/"+id;
  if (scale==="istria-quarnaro") return "#vite/istria-quarnaro/"+id;
  return "#vite/luogo/"+id;
}

function refreshStoryMapTargets() {
  const map=main.querySelector("#story-map");
  const layer=map?.querySelector("[data-story-marker-layer]");
  if (!map||!layer||!storyMarkerConfig) return;
  const scale=storyMarkerConfig.scale;
  if (layer.dataset.ready==="true") return;
  layer.innerHTML=mapMarkerControls(storyMarkerConfig.spots,{
    positionFor:spot=>({x:spot.x,y:spot.y}),
    hrefFor:spot=>storyPlaceHref(scale,spot.id)
  });
  layer.dataset.ready="true";
}

function storySearchButton() {
  const nav = main.querySelector("#story-scale-control");
  if (!nav) return null;
  let button = nav.querySelector("#story-place-search-open");
  if (button) return button;
  button = document.createElement("button");
  button.id = "story-place-search-open";
  button.type = "button";
  button.className = "story-map-search";
  button.setAttribute("aria-controls","story-place-find");
  button.textContent = window.atlasEdition?.t("Cerca un luogo sulla carta")||"Cerca un luogo sulla carta";
  button.addEventListener("click",() => main.querySelector(".story-place-index")?.openPlaceSearch?.());
  nav.append(button);
  return button;
}

document.addEventListener("click",event=>{
  const marker=event.target.closest("[data-map-place-id]");
  const layer=marker?.closest("[data-story-marker-layer]");
  if (!layer) return;
  const choices=mapMarkerCandidates(layer,event);
  if (choices.length<2) return;
  event.preventDefault();
  event.stopPropagation();
  const ids=choices.map(link=>link.dataset.mapPlaceId);
  main.querySelector(".story-place-index")?.showPlaceGroup?.(ids);
},true);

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
    return {id, words:placeSearchWords(aliases.join(" ")), html:`<li data-place-id="${id}"><a id="story-place-link-${id}" href="${route}${id}">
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
  let groupIds = null;
  function filter() {
    const active = Boolean(input.value.trim());
    const words = placeSearchWords(input.value);
    let matches = 0;
    rows.forEach((row,i) => {
      const visible = groupIds ? groupIds.has(row.id) :
        active ? words.length > 0 && words.every(word => row.words.some(name => name.startsWith(word))) : localIds.has(row.id);
      list.children[i].hidden = !visible;
      if (visible) matches++;
    });
    clear.hidden = !input.value;
    toggle.hidden = active && !groupIds;
    list.hidden = !matches;
    status.textContent = groupIds && !active ? (window.atlasEdition?.t("Luoghi da esplorare")||"Luoghi da esplorare")+" · "+matches :
      !active ? "" : matches ? `Luoghi trovati · ${matches}` : (window.atlasEdition?.t("Nessun luogo trovato. Prova un altro nome.")||"Nessun luogo trovato. Prova un altro nome.");
  }
  input.value = previousQuery;
  input.addEventListener("input",()=>{groupIds=null;filter();});
  input.addEventListener("keydown",event => {
    if (event.key !== "Enter" || event.isComposing || !input.value.trim()) return;
    const hits = list.querySelectorAll("li:not([hidden]) a");
    if (!hits.length) return;
    event.preventDefault();
    if (hits.length === 1) hits[0].click();
    else hits[0].focus();
  });
  clear.addEventListener("click",() => {groupIds=null;input.value = "";filter();input.focus();});
  toggle.addEventListener("click",() => toggle.setAttribute("aria-expanded",String(toggle.getAttribute("aria-expanded") !== "true")));
  nav.openPlaceSearch=()=>{
    groupIds=null;
    input.value="";
    filter();
    toggle.setAttribute("aria-expanded","true");
    input.focus({preventScroll:true});
    input.scrollIntoView({block:"center"});
  };
  nav.showPlaceGroup=ids=>{
    groupIds=new Set(ids);
    input.value="";
    toggle.setAttribute("aria-expanded","true");
    filter();
    input.focus({preventScroll:true});
    input.scrollIntoView({block:"center"});
  };
  filter();
}

function placeSearchWords(value) {
  return foldStoryText(value).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

const storyRelief = {
  adriatico: {
    frame:satelliteMap, file:"adriatico", scaleKm:50,
    alt:"Carta fisica dell’Adriatico orientale. L’Istria si protende tra il golfo di Trieste e il Quarnaro. Le isole dalmate seguono la costa verso Spalato.",
    caption:"Carta fisica dell’Adriatico orientale"
  },
  golfo: {
    frame:storyGulfMap, file:"golfo", scaleKm:10,
    alt:"Carta fisica del golfo di Trieste. La pianura friulana si apre a ovest, il Carso segue la costa a est. Gorizia è a nord di Trieste.",
    caption:"Carta fisica del golfo di Trieste"
  },
  "istria-quarnaro": {
    frame:storyRegionalMap, file:"istria-quarnaro", scaleKm:20,
    alt:"Carta fisica dell’Istria e del Quarnaro. Pola si trova nel sud della penisola. A est si distinguono Cherso, Veglia e Arbe.",
    caption:"Carta fisica dell’Istria e del Quarnaro"
  }
};

function setStoryScale(scale) {
  const map = main.querySelector("#story-map");
  const image = map.querySelector("img");
  const {frame,file,alt,scaleKm} = storyRelief[scale] || storyRelief.adriatico;
  const assetPath = "assets/carta-rilievo-" + file;
  const base = window.atlasEdition?.asset(assetPath) || assetPath;
  map.classList.toggle("map-gulf",scale === "golfo");
  map.classList.toggle("map-regional",scale === "istria-quarnaro");
  image.srcset = `${base}-600.webp 600w, ${base}.webp ${frame.width}w`;
  image.src = base + ".webp";
  image.width = frame.width;
  image.height = frame.height;
  image.alt = window.atlasEdition?.t(alt) || alt;
  // Calibrate the bar at the middle parallel of this Web Mercator frame.
  const {west,east,south,north} = frame.bounds;
  const mercatorY = latitude => Math.asinh(Math.tan(latitude * Math.PI / 180));
  const middleY = (mercatorY(south) + mercatorY(north)) / 2;
  const widthKm = 6378.137 * (east-west) * Math.PI / 180 / Math.cosh(middleY);
  const bar = map.querySelector(".map-distance");
  bar.style.width = (100 * scaleKm / widthKm) + "%";
  bar.firstElementChild.textContent = scaleKm + " km";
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
  refreshStoryMapTargets();
  settleStoryMapLeaders();
  paintStoryPlaceIndex(scale);
  storySearchButton();
  const t = value => window.atlasEdition?.t(value) || value;
  const {caption} = storyRelief[scale] || storyRelief.adriatico;
  const satelliteRoute = id && satelliteMap.spots.some(spot=>spot.id===id) ? "#carta/luoghi/"+id : "#carta/luoghi";
  const mapCaption = main.querySelector(".people-map-figure figcaption");
  const creditsOpen = mapCaption.querySelector("details")?.open;
  mapCaption.innerHTML = `<span>${escapeText(t(caption))}</span> · <a href="${satelliteRoute}">${escapeText(t("Veduta satellitare del 2025"))}</a>
    <details class="relief-sources"${creditsOpen ? " open" : ""}><summary>${escapeText(t("Fonti della carta"))}</summary>
    <p>${escapeText(t("Il rilievo e i fondali provengono da"))} <a href="https://doi.org/10.25921/fd45-gt74" translate="no">NOAA NCEI, ETOPO 2022</a>.
    ${escapeText(t("La distinzione tra terra e acqua segue"))} <a href="https://doi.org/10.5281/zenodo.7254221" translate="no">ESA WorldCover 2021 v200</a>.
    ${escapeText(t("Dove manca la copertura satellitare si usano i dati di"))} <a href="https://www.naturalearthdata.com/downloads/10m-physical-vectors/" translate="no">Natural Earth</a>.
    ${escapeText(t("La linea di costa al livello medio del mare proviene da"))} <a href="https://doi.org/10.12770/36821cff-56db-4e96-8426-ddfe68240c4b" translate="no">Deltares, EMODnet Bathymetry Consortium, World Coastline 2022</a>
    (© EU, <a href="https://creativecommons.org/licenses/by/4.0/" translate="no">CC BY 4.0</a>). ${escapeText(t("La carta è destinata all’orientamento storico. Non usarla per la navigazione."))}</p>
    <p lang="en" translate="no">© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p></details>`;
  if (!id) {
    const title = scale === "golfo" ? "Golfo di Trieste" : scale === "istria-quarnaro" ? "Istria e Quarnaro" : "Adriatico orientale";
    const description = scale === "golfo" ? "Questa inquadratura ingrandisce Gorizia, Monfalcone, Trieste, Capodistria e Isola. Scegli un nome nell’elenco per leggere le storie documentate in ciascun luogo." :
      scale === "istria-quarnaro" ? "Dalle parrocchie di Labinci e Pedena alle isole di Arbe e Veglia. Scegli un nome sulla carta o nell’elenco per leggere le storie del luogo." :
      "Dalla pianura friulana a Spalato, scegli un luogo sulla carta o nell’elenco per aprire le storie documentate.";
    selection.innerHTML = `<p class="micro overline">Carta delle storie</p>
      <h2 tabindex="-1" id="selection-title">${title}</h2>
      <p class="selection-intro">${description}</p>
      <a class="text-action" href="#inizio">${icon("left")} Torna alla veduta dell’Adriatico</a>`;
    return;
  }
  const entries = peopleWith("placeId",id);
  if (id === "pola") {
    const featured = ["silvio-zulle","egea-haffner","giulio-marongiu","sergio-endrigo","claudio-bronzin","lidia-bastianich"];
    const rank = new Map(featured.map((key, index) => [key, index]));
    entries.sort(([a],[b]) => (rank.get(a) ?? featured.length) - (rank.get(b) ?? featured.length));
  }
  const place = places[id] || {name:storyPlaces[id]?.label || id,region:"Luogo sulla carta",intro:""};
  const isPola = id === "pola";
  const guides = placeStudyGuides[id] || [];
  const guideLinks = guides.length ? `<details class="map-place-guides"${entries.length ? "" : " open"}>
    <summary>Percorsi e fonti</summary><ul>${guides.map(item => `<li><a href="${escapeText(item.href)}">${escapeText(item.title)}</a></li>`).join("")}</ul></details>` : "";
  const previewSize = isPola ? 6 : 3;
  const visible = entries.slice(0,previewSize).map(([key,p]) => `<li><a href="#vite/${key}"><span class="story-card-label">${escapeText(window.atlasEdition?.t?.(p.years) || p.years)}</span>
    <strong>${escapeText(p.name)}</strong><span>${escapeText(p.headline)}</span>${icon("right")}</a></li>`).join("");
  const additional = entries.length > previewSize ? `<details class="more-place-stories"><summary>Altre storie (${entries.length-previewSize})</summary><ul class="selected-stories">${entries.slice(previewSize).map(([key,p])=>`<li><a href="#vite/${key}"><span class="story-card-label">${escapeText(window.atlasEdition?.t?.(p.years) || p.years)}</span>
    <strong>${escapeText(p.name)}</strong><span>${escapeText(p.headline)}</span>${icon("right")}</a></li>`).join("")}</ul></details>` : "";
  selection.innerHTML = `<p class="micro overline">${escapeText(place.region)}</p>
    <h2 tabindex="-1" id="selection-title">${isPola ? "Le storie di Pola" : escapeText(storyPlaces[id].label)}</h2>
    <p class="selection-intro">${isPola ? "Silvio Zulle portò con sé i libri di scuola. Egea Haffner ricorda la fotografia con la valigia e Giulio Marongiu il porto visto dal mare. Un disegno di Sergio Endrigo è rimasto nell’album del suo compagno di banco Claudio Bronzin. Lidia Bastianich racconta il viaggio a Trieste. Altre voci ricordano Vergarolla e la vita di chi rimase a Pola." : escapeText(place.intro || place.name + ". Scegli una storia per approfondire questo luogo.")}</p>
    ${isPola ? '<a class="text-action" href="studi/bambini-esuli-di-pola/index.html">Bambini di Pola, figli dell’esodo ' + icon("right") + '</a>' : ""}
    ${isPola ? '<a class="text-action" href="dossier/vergarolla/index.html">Il dossier su Vergarolla ' + icon("right") + '</a>' : ""}
    ${visible ? '<ul class="selected-stories">' + visible + '</ul>' : ""}${additional}${guideLinks}
    <a class="text-action" href="luoghi/${encodeURIComponent(id)}/index.html">Scheda del luogo ${icon("right")}</a>
    <button type="button" class="back-to-mark" data-story-point="${id}">${icon("location")} Scegli un altro luogo</button>
    ${scale === "golfo" ? '<a class="text-action selection-gulf-link" href="#vite/golfo">Tutti i luoghi del golfo ' + icon("right") + '</a>' : scale === "istria-quarnaro" ? '<a class="text-action selection-regional-link" href="#vite/istria-quarnaro">Tutti i luoghi dell’Istria e del Quarnaro ' + icon("right") + '</a>' : ""}`;
}

window.addEventListener("resize",()=>requestAnimationFrame(refreshStoryMapTargets));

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
    list.innerHTML = visible.map(([key,p]) => `<li><a href="#vite/${key}"><span class="directory-date">${escapeText(window.atlasEdition?.t?.(p.years) || p.years)}</span><span class="directory-body">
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
  const title = people[personId].name + " · " + document.querySelector('meta[property="og:site_name"]').content;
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
      ? `<p class="poster-credit"><span>${escape(film.coverAttribution.caption.it)}</span> · <a href="${escape(editionUrl)}">${escape(film.coverAttribution.sourceLabel.it)}</a></p>`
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
  const brand = {it:"Storie del confine orientale",en:"Stories from the Eastern Borderlands",sl:"Zgodbe z vzhodne meje"}[lang];
  const openLabel = {it:"Apri la pagina",en:"Open the page",sl:"Odpri stran"}[lang];
  return `<details class="reading-detail reading-citation" data-reading-citation data-citation-kind="${kind}">
    <summary><span>${escape(translate(label))}</span></summary>
    <div><p><cite data-citation-title>${escape(title)}</cite>. ${escape(brand)}.</p>
    <p class="citation-permalink"><span>${escape(translate("Collegamento permanente"))}: </span><a data-citation-permalink translate="no" href="${url}">${escape(openLabel)}</a></p>
    <button class="cite-action" type="button" data-reading-cite hidden>${escape(translate("Copia la citazione"))}</button><span class="citation-feedback" role="status" aria-live="polite"></span></div>
  </details>`;
}

// Both the permanent page and the atlas keep direct links available without playback.
function testimonyPanel(media,escape) {
  if (!media) return "";
  const links = media.links.map(link => `<li><a href="${escape(link.url)}">${escape(link.label)}</a></li>`).join("");
  return `<figure class="film-player story-testimony"><figcaption><strong>${escape(media.title)}</strong><span>${escape(media.credit)}</span></figcaption>
    <button class="button outline player-toggle" type="button" hidden data-remote-reader="film" data-title="${escape(media.title)}" data-url="${escape(media.embed)}" aria-expanded="false" aria-controls="testimony-film">${escape(media.button)}</button>
    <div id="testimony-film" hidden></div><ul class="entry-links">${links}</ul></figure>`;
}

function sourceExcerpt(id) {
  const block = document.getElementById("source-excerpts");
  return block ? JSON.parse(block.textContent)[id] || "" : "";
}

function personPage(id) {
  const p = people[id];
  const record = p.record;
  const imageRefs = [p.plateId,p.secondPlate,...(p.folio?.pages || [])].filter(Boolean).map(key=>plates[key].sourceId || key).filter(key=>Object.hasOwn(sources,key));
  const ids = [...new Set([...p.sections.flatMap(section=>section.refs),...record.refs,...(p.testimony?.refs || []),...imageRefs])];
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
  const essay = p.sections.map((s,i)=>`<section class="person-section"><h2>${escapeText(s.title)}</h2><p>${escapeText(s.text)}</p>${original(s.text)}${i===1 && id==="ciril-zlobec" ? sourceExcerpt(id) : ""}${p.editorialImage?.section === i ? storyIllustration(p.editorialImage,escapeText) : ""}${storyReferences(s.refs,ids)}</section>${i===0 ? interview + (record.atEnd ? "" : evidence) : ""}`).join("") + (record.atEnd ? evidence : "");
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
    <article><header class="person-head"><p class="micro overline"><span>${escapeText(window.atlasEdition?.t?.(p.years) || p.years)}</span> · <span>${escapeText(p.place)}</span></p>
    <h1 tabindex="-1">${escapeText(p.name)}</h1><p class="person-headline">${escapeText(p.headline)}</p><p class="lead">${escapeText(p.teaser)}</p>${testimonyPanel(p.testimony,escapeText)}
    <div class="story-sharing"><button class="button outline" type="button" data-share-story="${id}">${icon("share")} Condividi la storia</button>
    <span role="status" aria-live="polite"></span><label hidden>Link da copiare <input type="url" readonly></label>${compare}</div></header>
    <div class="person-layout">${p.plateId ? `<div class="person-media">${plateFigure(p.plateId)}</div>` : ""}<div class="person-essay" id="story-essay">${essay}${dossier}
    ${folio}<details class="reading-detail person-bibliography"><summary><span><span>Fonti della storia</span> (${ids.length})</span>${icon("plus")}</summary><div>${ids.map(recordCard).join("")}</div></details>${citation}</div>
    <aside class="person-aside">${p.secondPlate ? plateFigure(p.secondPlate) : ""}${linkedFilms("persone/"+id+"/index.html")}${relatedReadings}${studyLinkFor(id)}
    <h2>Luogo e periodo</h2>${entryLinks(more)}
    ${["claudio-bronzin","giuseppe-berdini","geppino-micheletti","magda-rover","giovanni-marotti","lino-sergio-vivoda"].includes(id) ? '<h2>Dossier documentario</h2><a class="text-action" href="dossier/vergarolla/index.html">Vergarolla, 18 agosto 1946</a>' : ""}
    ${itineraryLink}${related ? `<h2>Un’altra storia</h2>${entryLinks([["vite/"+related,escapeText(people[related].name) + " · " + escapeText(people[related].headline)]])}` : ""}</aside></div>
    </article><a class="text-action" href="#vite">${icon("left")} Tutte le storie personali</a></div>`;
  if (id === "anita-glavicich") {
    main.querySelector(".person-media figcaption")?.insertAdjacentHTML("beforeend", sourceExcerpt(id));
  }
  if (p.testimony) prepareRemoteReaders(main);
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
