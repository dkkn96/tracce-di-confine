"use strict";

// Coordinates and label positions in the EPSG:3857 extent of the 2025 mosaic.
const storyPlaces = {
  gorizia: {label:"Gorizia", x:33.919, y:10.694, lx:29.5, ly:10, align:"end"},
  trieste: {label:"Trieste", x:37.751, y:23.864, lx:45.2, ly:18.5, align:"start"},
  istria:  {label:"Labinci", x:35.443, y:39.284, lx:29, ly:34, align:"end"},
  fiume:   {label:"Fiume", x:55.946, y:37.865, lx:65, ly:32.5, align:"start"},
  albona:  {label:"Albona", x:47.019, y:48.111, lx:49.5, ly:50, align:"start"},
  pola:    {label:"Pola", x:39.678, y:57.937, lx:32, ly:62.2, align:"end"},
  arbe:    {label:"Kampor", x:62.981, y:61.25, lx:72, ly:69, align:"start"},
  zara:    {label:"Zara", x:76.896, y:90.359, lx:70, ly:90.2, align:"end"}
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
  return Object.entries(people).filter(([,person]) => person[field] === value);
}

function storyMapLinks(selected) {
  const lines = [];
  const points = [];
  for (const [id, spot] of Object.entries(storyPlaces)) {
    const active = selected === id;
    lines.push(`<line x1="${spot.x*10}" y1="${spot.y*10}" x2="${spot.lx*10}" y2="${spot.ly*10}" vector-effect="non-scaling-stroke"/>`);
    points.push(`<span aria-hidden="true" class="map-dot${active ? " active-dot" : ""}" style="left:${spot.x}%;top:${spot.y}%"></span>
      <a id="story-point-${id}" class="map-place-name align-${spot.align}${active ? " is-selected" : ""}" href="#vite/luogo/${id}"
      style="left:${spot.lx}%;top:${spot.ly}%" ${active ? 'aria-current="location"' : ""} aria-label="${escapeText(spot.label)}, esplora le storie">${escapeText(spot.label)}</a>`);
  }
  return `<svg class="map-leaders" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${lines.join("")}</svg>${points.join("")}`;
}

function paintStoryPlace(id) {
  const entries = peopleWith("placeId",id);
  const place = places[id];
  const pairs = id === "pola";
  main.querySelector(".people-points").innerHTML = storyMapLinks(id);
  const cards = entries.map(([key,p]) => `<li><a href="#vite/${key}"><span class="story-card-label">${escapeText(p.years)}</span>
    <strong>${escapeText(p.name)}</strong><span>${escapeText(p.headline)}</span>${icon("right")}</a></li>`).join("");
  main.querySelector(".story-selection").innerHTML = `<p class="micro overline">${escapeText(place.region)}</p>
    <h2 tabindex="-1" id="selection-title">${pairs ? "Due infanzie a Pola" : escapeText(storyPlaces[id].label)}</h2>
    <p class="selection-intro">${pairs ? "Silvio Zulle portò con sé la cartella di scuola. Nelida Milani rimase in città e ne raccontò le voci in italiano. Le loro strade si dividono nella stessa Pola del dopoguerra." : escapeText(place.name) + ". " + escapeText(place.intro)}</p>
    <ul class="selected-stories">${cards}</ul>
    <button type="button" class="back-to-mark" data-story-point="${id}">${icon("location")} Scegli un altro luogo</button>`;
}

function foldStoryText(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("it");
}

function fillPeopleHome(selected = "pola") {
  paintStoryPlace(selected);
  main.querySelector(".people-map-figure figcaption").innerHTML = "Mosaico satellitare contemporaneo, nord in alto. " + satelliteCredit();
  const input = main.querySelector("#people-find");
  input.value = peopleQuery;
  const list = main.querySelector("#people-list");
  const count = main.querySelector("#people-count");
  const entries = Object.entries(people).sort(([,a],[,b])=>parseInt(a.years,10)-parseInt(b.years,10));
  function filter() {
    peopleQuery = input.value;
    const words = foldStoryText(peopleQuery.trim()).split(/\s+/).filter(Boolean);
    const matches = entries.filter(([,p]) => {
      const text = foldStoryText([p.name,p.place,p.years,p.headline,p.teaser,eras[p.eraId].title].join(" "));
      return words.every(word => text.includes(word));
    });
    count.textContent = matches.length === 0 ? "Nessuna storia trovata. Prova con un altro nome o luogo." :
      matches.length === 1 ? "1 storia" : matches.length + " storie";
    list.innerHTML = matches.map(([key,p]) => `<li><a href="#vite/${key}"><span class="directory-date">${escapeText(p.years)}</span><span class="directory-body">
      <strong>${escapeText(p.name)}</strong><span>${escapeText(p.headline)}</span><small>${escapeText(p.place)}</small></span>${icon("right")}</a></li>`).join("");
  }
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

function personPage(id) {
  const p = people[id];
  const record = p.record;
  const imageRefs = [p.plateId,p.secondPlate].filter(Boolean).map(key=>plates[key].sourceId || key).filter(key=>Object.hasOwn(sources,key));
  const ids = [...new Set([...p.sections.flatMap(section=>section.refs),...record.refs,...imageRefs])];
  const related = storyPairings[id];
  const recordQuote = record.quote ? `<figure class="evidence-quote"><blockquote${record.quoteLang ? ' lang="' + escapeText(record.quoteLang) + '"' : ""}>«${escapeText(record.quote)}»</blockquote>
    ${record.translation ? '<p>«' + escapeText(record.translation) + '» <small>Traduzione italiana</small></p>' : ""}<figcaption>${escapeText(record.quoteCredit)}</figcaption></figure>` : "";
  const evidence = `<aside class="story-evidence" aria-labelledby="evidence-title"><p class="micro overline">Leggere la fonte</p>
    <h2 id="evidence-title">${escapeText(record.title)}</h2>${recordQuote}<p>${escapeText(record.body)}</p>${storyReferences(record.refs,ids)}</aside>`;
  const essay = p.sections.map((s,i)=>`<section class="person-section"><h2>${escapeText(s.title)}</h2><p>${escapeText(s.text)}</p>${storyReferences(s.refs,ids)}</section>${i===0 ? evidence : ""}`).join("");
  const more = [["vite/luogo/" + p.placeId,"Sulla carta · " + storyPlaces[p.placeId].label],["luoghi/" + p.placeId,places[p.placeId].name],
    ["atlante/" + p.eraId,eras[p.eraId].title]];
  const dossier = p.dossier ? `<section class="story-dossier"><h2>Il dossier documentario</h2>${entryLinks(paths[p.dossier].docs.map(d=>[p.dossier + "/" + d.id,escapeText(d.title)]))}</section>` : "";
  main.innerHTML = `<div class="wrap inner-page person-reader">${readerCrumbs("vite","Storie",escapeText(p.name))}
    <article><header class="person-head"><p class="micro overline">${escapeText(p.years)} · ${escapeText(p.place)}</p>
    <h1 tabindex="-1">${escapeText(p.name)}</h1><p class="person-headline">${escapeText(p.headline)}</p><p class="lead">${escapeText(p.teaser)}</p></header>
    <div class="person-layout">${p.plateId ? `<div class="person-media">${plateFigure(p.plateId)}</div>` : ""}<div class="person-essay">${essay}${dossier}
    <details class="reading-detail person-bibliography"><summary><span>Fonti della storia (${ids.length})</span>${icon("plus")}</summary><div>${ids.map(recordCard).join("")}</div></details></div>
    <aside class="person-aside">${p.secondPlate ? plateFigure(p.secondPlate) : ""}
    <h2>Luogo e periodo</h2>${entryLinks(more)}
    ${related ? `<h2>Un’altra storia</h2>${entryLinks([["vite/"+related,escapeText(people[related].name) + " · " + escapeText(people[related].headline)]])}` : ""}</aside></div>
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
