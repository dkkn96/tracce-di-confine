"use strict";

const glyphs = {
  layers: '<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  timeline: '<path d="M5 3v18m4-15h10M9 12h7M9 18h11"/><circle cx="5" cy="6" r="1"/><circle cx="5" cy="12" r="1"/><circle cx="5" cy="18" r="1"/>',
  book: '<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v14"/>',
  focus: '<path d="M8 3H4v4m12-4h4v4M4 17v4h4m12-4v4h-4"/><circle cx="12" cy="12" r="3.6"/>',
  image: '<rect x="3" y="4.5" width="18" height="15" rx="1.5"/><path d="m4 17 5.5-5.5 3.2 3.2 3-3 5 5"/><circle cx="15.7" cy="8.6" r="1"/>',
  photo: '<path d="M4 6h4l1.5-2h5L16 6h4v13H4z"/><circle cx="12" cy="12.5" r="3.4"/>',
  film: '<rect x="2.5" y="4" width="19" height="16" rx="1"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4m10-6h4m-4 6h4"/>',
  share: '<path d="M12 15V3m-4 4 4-4 4 4M7 10H4v11h16V10h-3"/>',
  box: '<path d="m3 8 9-5 9 5v10l-9 4-9-4zM3 8l9 5 9-5m-9 5v9m-5-16 9 5"/>',
  folder: '<path d="M3 6h7l2 2h9v11H3zM3 10h18"/>',
  letter: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 6 9 7 9-7"/>',
  award: '<circle cx="12" cy="9" r="5"/><path d="m8.8 13-1 8 4.2-2.4 4.2 2.4-1-8"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="m4 20 4.5-1 11-11-3.5-3.5-11 11zM13.5 7l3.5 3.5"/>',
  external: '<path d="M14 4h6v6m-.5-5.5-9 9M10 6H5v13h13v-5"/>',
  location: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/>',
  eye: '<path d="M2 12s3.7-6 10-6 10 6 10 6-3.7 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.8"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  left: '<path d="m14.5 6-6 6 6 6"/>',
  right: '<path d="m9.5 6 6 6-6 6"/>',
  pan: '<path d="M3 12h18M7 8l-4 4 4 4m10-8 4 4-4 4"/>',
  return: '<path d="m8 5-5 5 5 5m-5-5h12a5 5 0 0 1 0 10h-2"/>'
};
function icon(name) {
  return '<svg class="icon" aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + glyphs[name] + '</svg>';
}
function insertIcons(root) {
  root.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = icon(el.dataset.icon); });
}
function escapeText(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function externalLink(url, label, primary = false) {
  return '<a class="' + (primary ? 'button primary' : 'external') + '" href="' + escapeText(url) + '" target="_blank" rel="noopener noreferrer">' + escapeText(label) + icon("external") + '<span class="sr-only"> (nuova scheda)</span></a>';
}
const main = document.querySelector("main");
const reference = document.querySelector("#reference");
const referenceBody = document.querySelector("#reference-body");
const closeReference = reference.querySelector("button.close");
const storageKey = "tracce-di-confine-letture-v2";
function readSession() {
  try { return JSON.parse(sessionStorage.getItem(storageKey) || sessionStorage.getItem("tracce-di-confine-sessione-v1") || "{}") || {}; }
  catch { return {}; }
}
const saved = readSession();
const session = {};
for (const [key,path] of Object.entries(paths)) {
  const valid = new Set(path.docs.map(doc => doc.id));
  const old = saved[key] || {};
  session[key] = {seen:Array.isArray(old.seen) ? old.seen.filter(id=>valid.has(id)) : [],view:old.view === "scene" ? "scene" : "list"};
}
function saveSession() {
  try { sessionStorage.setItem(storageKey, JSON.stringify(session)); } catch {}
}
const pad = n => String(n).padStart(2, "0");

function homePage(selected, scale, showAll = false) {
  main.replaceChildren(document.querySelector("#home-template").content.cloneNode(true));
  main.querySelector("#era-list").innerHTML = eraRows();
  main.querySelector("#place-list").innerHTML = placeRows();
  fillPeopleHome(selected,scale,showAll);
  insertIcons(main);
}
function breadcrumb(key, inChapter = false) {
  const name = paths[key].person;
  return `<nav class="crumbs" aria-label="Posizione"><a href="#percorsi">Dossier</a><span aria-hidden="true">/</span>${inChapter ? `<a href="#${key}">${name} · Dossier</a>` : `<span aria-current="page">${name}</span>`}</nav>`;
}
function sourceRows(key, current, compact = false) {
  return paths[key].docs.map((doc, n) => {
    const read = session[key].seen.includes(doc.id);
    return `<li><a class="source-row ${doc.id === current ? "current" : ""}" ${doc.id === current ? 'aria-current="page"' : ""} id="${compact ? "side" : "list"}-${doc.id}" href="#${key}/${doc.id}">
      <span class="row-num">${pad(n+1)}</span><span class="row-body"><strong>${doc.title}</strong><small>${doc.type} · ${doc.period}</small></span>
      <span class="row-status">${icon(read ? "check" : "right")}${read ? '<span class="sr-only">Già aperta</span>' : ""}</span></a></li>`;
  }).join("");
}
function scenePage(key) {
  const path = paths[key];
  const state = session[key];
  if (path.coverPlate) {
    main.innerHTML = `<div class="wrap inner-page">${breadcrumb(key)}
      <div class="archive-opening"><div class="scene-head"><p class="micro section-key"><span>${path.person}</span><i></i>${path.subject}</p>
        <h1 tabindex="-1">${path.headline}</h1><p class="lead">${path.intro}</p><p class="scene-context">${path.background}</p>
        <a class="button primary" href="#${key}/${path.docs[0].id}">${path.start}</a>
        ${path.studyGuide ? `<p><a class="text-action" href="${escapeText(path.studyGuide.href)}">${escapeText(path.studyGuide.label)} ${icon("right")}</a></p>` : ""}</div>
        <div class="opening-image">${plateFigure(path.coverPlate)}</div></div>
      <section class="archive-stages" aria-labelledby="archive-stages-title"><h2 id="archive-stages-title">Documenti del dossier</h2>
        <ol class="source-list">${sourceRows(key)}</ol>
        <div class="scene-after"><p class="scene-note">${path.scope}</p>${dossierPersonLink(key)}<a class="text-action" href="#${path.atlas}">Contesto storico</a></div></section></div>`;
    return;
  }
  const pins = path.docs.map((doc,i) => `<a class="pin ${doc.x > 82 ? "pin-end" : ""}" id="pin-${doc.id}" style="--x:${doc.x}%;--y:${doc.y}%;--dy:${(doc.y-50)/2}cqw" href="#${key}/${doc.id}" aria-label="Tappa ${i+1}, ${doc.title}">
    <span class="pin-circle">${pad(i+1)}</span><span class="pin-name">${doc.short}</span></a>`).join("");
  main.innerHTML = `<div class="wrap inner-page">${breadcrumb(key)}
    <div class="scene-head"><p class="micro section-key"><span>Percorso ${path.number}</span><i></i>${path.subject}</p>
      <h1 tabindex="-1">${path.headline}</h1><p class="lead">${path.intro}</p><p class="scene-context">${path.background}</p>
      <a class="button primary" href="#${key}/${path.docs[0].id}">${path.start}</a></div>
    <section class="scene-explore" aria-label="Esplorazione libera"><div class="scene-bar"><h2>Documenti del dossier</h2><div class="view-switch" role="group" aria-label="Visualizzazione delle tappe">
      <button type="button" data-view="scene" aria-pressed="${state.view === "scene"}">${icon("image")}Panoramica</button>
      <button type="button" data-view="list" aria-pressed="${state.view === "list"}">${icon("list")}Elenco dei documenti</button></div>
      </div>
    <div id="panorama-panel" ${state.view === "scene" ? "" : "hidden"}>
      <figure class="panorama"><div class="pan-window" tabindex="0" role="region" aria-label="${path.title}. Usa i punti numerati o le frecce orizzontali per spostarti.">
        <div class="pan-world"><img width="1774" height="887" src="${path.image}" alt="${path.alt}" draggable="false">${pins}</div></div>
        <figcaption><span>${icon("image")}${path.sceneNote}</span><span class="pan-controls"><button type="button" data-pan="-1" aria-label="Sposta la panoramica a sinistra">${icon("left")}</button><button type="button" data-pan="1" aria-label="Sposta la panoramica a destra">${icon("right")}</button></span></figcaption>
      </figure><p class="pan-help">${icon("pan")}Scorri la scena o usa le frecce per raggiungere le tre tappe.</p>
    </div>
    <section id="list-panel" aria-label="Tre tappe in elenco" ${state.view === "list" ? "" : "hidden"}><ol class="source-list">${sourceRows(key)}</ol></section>
    <div class="scene-after"><div class="scene-note"><p>${path.scope}</p></div>
       ${dossierPersonLink(key)}<a class="text-action" href="#${path.atlas}">Contesto storico</a></div></section>
    </div>`;
  preparePanorama(key);
}
let stopPanorama = () => {};
function preparePanorama(key) {
  const win = main.querySelector(".pan-window");
  const panel = main.querySelector("#panorama-panel");
  const list = main.querySelector("#list-panel");
  const buttons = Array.from(main.querySelectorAll("[data-pan]"));
  const help = main.querySelector(".pan-help");
  let positioned = false;
  const update = () => {
    if (panel.hidden) return;
    const max = win.scrollWidth - win.clientWidth;
    if (!positioned && max > 1) {
      // Open on the first object, including on very narrow screens.
      win.scrollLeft = Math.max(0, win.scrollWidth * (paths[key].docs[0].x / 100) - win.clientWidth / 2);
      positioned = true;
    }
    buttons[0].disabled = win.scrollLeft < 2;
    buttons[1].disabled = win.scrollLeft > max - 2;
    buttons[0].parentElement.hidden = max < 2;
    help.hidden = max < 2;
  };
  const pan = dir => win.scrollBy({left: dir * Math.max(120, win.clientWidth * 0.68),
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  buttons.forEach(button => button.addEventListener("click", () => pan(Number(button.dataset.pan))));
  win.addEventListener("keydown", event => {
    if (event.target !== win || !["ArrowLeft","ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    pan(event.key === "ArrowRight" ? 1 : -1);
  });
  win.addEventListener("scroll", update, {passive:true});
  main.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => {
    const selected = button.dataset.view;
    session[key].view = selected;
    saveSession();
    main.querySelectorAll("[data-view]").forEach(item => item.setAttribute("aria-pressed", String(item.dataset.view === selected)));
    panel.hidden = selected !== "scene";
    list.hidden = selected !== "list";
    update();
  }));
  const observer = new ResizeObserver(update);
  observer.observe(win);
  update();
  stopPanorama = () => observer.disconnect();
}
function recordCard(id) {
  const s = sources[id];
  return `<article class="record" data-source-id="${escapeText(id)}"><h3${s.localizedTitle ? "" : ' translate="no"'}>${escapeText(s.title)}</h3><dl><dt>Autore o ente</dt><dd ${s.localizedBy ? "data-original-names" : 'translate="no"'}>${escapeText(s.by)}</dd><dt>Data</dt><dd>${escapeText(s.date)}</dd><dt>Provenienza</dt><dd>${escapeText(s.origin)}</dd></dl>
    <div class="record-links">${s.view ? externalLink(s.view.url,s.view.label) : ""}${externalLink(s.url,s.link)}${s.alternate ? externalLink(s.alternate.url,s.alternate.label) : ""}${documentBySource[id] ? `<a class="text-action record-document-link" href="#documenti/${documentBySource[id]}">Guarda il documento ${icon("right")}</a>` : ""}</div></article>`;
}
function quoteBlock(passage, credit) {
  return `<figure class="quote"><blockquote>«${escapeText(passage)}»</blockquote><figcaption>${escapeText(credit)}</figcaption></figure>`;
}
function plateCredit(item) {
  const rights = item.license ? " · " + externalLink(item.license.url,item.license.label) : "";
  return externalLink(item.url,item.credit) + rights;
}
function plateFigure(id) {
  const item = plates[id];
  const credit = `<span>${escapeText(item.caption)}</span><small>${plateCredit(item)}</small>`;
  const imageSrc = item.previewSrc || item.src;
  const image = `<img src="${imageSrc}" width="${item.width}" height="${item.height}" alt="${escapeText(item.alt)}" loading="lazy" decoding="async">`;
  return `<figure class="document-plate">
    <div class="plate-image">
      ${image}
      <button type="button" class="plate-action" data-open-plate="${id}" aria-haspopup="dialog" aria-label="Ingrandisci – ${escapeText(item.title)}">${icon("focus")} Ingrandisci</button>
    </div><figcaption>${credit}</figcaption>
  </figure>`;
}
function chapterPlate(doc) {
  if (!doc.plate) return "";
  if (!doc.pairedPlate) return plateFigure(doc.plate);
  return `<div class="plate-pair"><div class="view-switch" role="group" aria-label="Documenti a confronto">
    <button type="button" aria-pressed="true" data-select-plate="${doc.plate}" aria-controls="paired-view">${doc.plateLabels[0]}</button>
    <button type="button" aria-pressed="false" data-select-plate="${doc.pairedPlate}" aria-controls="paired-view">${doc.plateLabels[1]}</button></div>
    <div id="paired-view" aria-live="polite">${plateFigure(doc.plate)}</div></div>`;
}
function lensTarget(lens) {
  const source = sources[lens.source];
  return lens.variant ? source[lens.variant] : source;
}
function filmPlayer(sourceId) {
  const {player} = sources[sourceId];
  const chapters = player.chapters?.map(({seconds,label},i) => {
    const time = String(Math.floor(seconds / 60)).padStart(2,"0") + ":" + String(seconds % 60).padStart(2,"0");
    return `<li><button type="button" data-film-chapter="${i}" aria-pressed="false" aria-controls="film-screen"><span>${time}</span> ${escapeText(label)}</button></li>`;
  }).join("");
  return `<figure class="film-player">
    <figcaption><strong>${escapeText(player.title)}</strong><span>${escapeText(player.credit)}</span></figcaption>
    <button class="button outline player-toggle" type="button" data-player="${sourceId}" aria-expanded="false" aria-controls="film-screen">${icon("film")}<span>${player.audioOnly ? "Ascolta la registrazione" : "Carica il filmato qui"}</span></button>
    <p class="player-note">Il lettore di YouTube richiede una connessione a Internet.</p>
    ${chapters ? `<div class="film-chapters"><h3>Passaggi da ascoltare</h3><ol>${chapters}</ol></div>` : ""}
    <div id="film-screen" hidden></div></figure>`;
}
function togglePlayer(button, selectedChapter) {
  const screen = document.getElementById(button.getAttribute("aria-controls"));
  const label = button.querySelector("span");
  const source = sources[button.dataset.player];
  const chapter = source.player.chapters?.[selectedChapter];
  const shouldClose = !screen.hidden && !chapter;
  button.closest("figure").querySelectorAll("[data-film-chapter]").forEach(control => {
    control.setAttribute("aria-pressed", String(Number(control.dataset.filmChapter) === selectedChapter));
  });
  screen.replaceChildren();
  if (shouldClose) {
    screen.hidden = true;
    button.setAttribute("aria-expanded","false");
    label.textContent = source.player.audioOnly ? "Ascolta la registrazione" : "Carica il filmato qui";
    return;
  }
  const player = source.player;
  const watch = new URL(source.url);
  if (chapter) watch.searchParams.set("t", String(chapter.seconds) + "s");
  if (location.protocol === "file:" || !navigator.onLine) {
    const publicLink = chapter ? externalLink(watch.href, "Apri questo passaggio su YouTube") : externalLink(publicSite() + "#" + currentRoute, "Apri questa tappa sul sito pubblico");
    screen.innerHTML = '<p role="status">Per vedere il filmato serve il sito online. Puoi proseguire con la descrizione qui sotto.</p>' + (location.protocol === "file:" ? publicLink : "");
  } else {
    const frame = document.createElement("iframe");
    frame.title = player.title;
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    const embed = new URL(player.url);
    embed.searchParams.set("autoplay", "1");
    if (chapter) embed.searchParams.set("start", String(chapter.seconds));
    frame.src = embed.href;
    screen.append(frame);
    const link = document.createElement("p");
    link.innerHTML = externalLink(watch.href, chapter ? "Apri questo passaggio su YouTube" : source.link);
    screen.append(link);
  }
  screen.hidden = false;
  button.setAttribute("aria-expanded","true");
  label.textContent = "Chiudi il lettore";
}
function readingPanel(lens, includeLink) {
  const target = lensTarget(lens);
  const content = `<h3>${escapeText(lens.heading)}</h3>${lens.plate ? plateFigure(lens.plate) : ""}
    ${lens.quote ? quoteBlock(lens.quote,lens.credit) : ""}${lens.original ? `<details class="original-words"><summary>${escapeText(lens.original.label)}</summary><p lang="${lens.original.lang}">«${escapeText(lens.original.text)}»</p></details>` : ""}<p>${escapeText(lens.text)}</p>
    ${includeLink ? externalLink(target.url,target.label || target.link) : ""}`;
  return `<section class="folio-panel"><p class="folio-label">${escapeText(lens.label)}</p>${content}</section>`;
}
function documentPage(key, doc, index) {
  const path = paths[key];
  const state = session[key];
  if (!state.seen.includes(doc.id)) {
    state.seen.push(doc.id);
    saveSession();
  }
  const next = path.docs[index+1];
  const firstSource = lensTarget(doc.lenses[0]);
  main.innerHTML = `<div class="wrap inner-page chapter">${breadcrumb(key,true)}
    <article>
      <header class="chapter-head">
        <p class="micro section-key"><span>${path.person} · Documento ${index+1} di ${path.docs.length}</span><i></i>${doc.type}</p>
        <h1 tabindex="-1">${doc.title}</h1><p class="chapter-date">${icon(doc.icon)}${doc.period}</p>
        <p class="chapter-lead">${doc.lead}</p>
      </header>
      <section class="evidence" aria-labelledby="evidence-title">
        <div class="evidence-intro">${chapterPlate(doc)}${doc.player ? filmPlayer(doc.player) : ""}
        <h2 id="evidence-title">${doc.evidenceTitle}</h2><p>${doc.evidenceIntro}</p></div>
        <div class="folio-spread">${doc.lenses.map((lens,i)=>{
          const url = lensTarget(lens).url;
          const showLink = (i === 0 || url !== firstSource.url) && ![lens.plate,doc.plate].some(id => id && plates[id].url === url);
          return readingPanel(lens,showLink);
        }).join("")}</div>
      </section>
      <div class="chapter-lower"><section class="chapter-story"><h2>${doc.storyTitle}</h2><p>${doc.story[0]}</p>
        ${doc.storyPlate ? plateFigure(doc.storyPlate) : ""}${doc.story.slice(1).map(p=>`<p>${p}</p>`).join("")}${doc.storyPlayer ? filmPlayer(doc.storyPlayer) : ""}${doc.related ? `<a class="text-action related-story" href="#${doc.related.route}">${icon("layers")}${escapeText(doc.related.label)}</a>` : ""}</section>
        ${sourceComment(doc.id)}</div>
      <details class="reading-detail chapter-sources"><summary>${icon("book")}<span>Riferimenti e collocazioni</span>${icon("plus")}</summary><div>${[doc.primary,...doc.extra].map(recordCard).join("")}</div></details>
      <nav class="chapter-next" aria-label="Prosegui nella storia"><p>${doc.bridge}</p>
        <a class="button primary" href="#${next ? key + "/" + next.id : path.atlas}">${next ? doc.nextLabel : "Contesto storico"}</a></nav>
    </article>
    </div>`;
  if (doc.pairedPlate) {
    const pair = main.querySelector(".plate-pair");
    pair.addEventListener("click", event => {
      const button = event.target.closest("[data-select-plate]");
      if (!button || button.getAttribute("aria-pressed") === "true") return;
      pair.querySelectorAll("[data-select-plate]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      pair.querySelector("#paired-view").innerHTML = plateFigure(button.dataset.selectPlate);
    });
  }
}

function sourceComment(id) {
  const note = editorialNotes[id];
  if (!note) return "";
  return `<aside class="source-comment"><p class="micro overline">Nota sulle fonti</p><h2>${note[0]}</h2><p>${note[1]}</p></aside>`;
}

function eraRows() {
  return Object.entries(eras).map(([id,era]) => `<a class="era-row" href="#atlante/${id}"><span class="era-date">${era.dates}</span><strong>${era.title}</strong></a>`).join("");
}
function placeRows() {
  return Object.entries(places).map(([id,place]) => `<a href="luoghi/${id}/index.html"><strong>${place.name}</strong><span>${place.region}</span></a>`).join("");
}
function entryLinks(links) {
  return `<ul class="entry-links">${links.map(([route,label])=>`<li><a href="${route.includes(".html") ? route : "#"+route}">${label}</a></li>`).join("")}</ul>`;
}
function sourceLinks(ids) {
  return `<div class="study-refs"><span>Riferimenti</span>${ids.map(id=>externalLink(sources[id].url,sources[id].title)).join("")}</div>`;
}
function linkedFilms(route) {
  return relatedFilmList(atlasVideosByRoute[route], escapeText, window.atlasEdition?.asset, document.documentElement.lang);
}
function readerCrumbs(route,label,last) {
  return `<nav class="crumbs" aria-label="Posizione"><a href="#inizio">Atlante</a><span aria-hidden="true">/</span><a href="#${route}">${label}</a><span aria-hidden="true">/</span><span aria-current="page">${last}</span></nav>`;
}
function sectionSlug(title) {
  return title.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
}
function eraPage(id) {
  const era = eras[id];
  const ids = Object.keys(eras);
  const next = ids[ids.indexOf(id)+1];
  main.innerHTML = `<div class="wrap inner-page">${readerCrumbs("atlante","Periodi",era.dates)}
    <div class="atlas-reader"><article><header class="essay-head"><p class="micro overline">${era.dates}</p><h1 tabindex="-1">${era.title}</h1><p class="lead">${era.dek}</p></header>
    <details class="section-index"><summary>In questo saggio</summary><ol>${era.sections.map(section=>`<li><a href="#atlante/${id}/${sectionSlug(section.title)}">${section.title}</a></li>`).join("")}</ol></details>
    ${era.sections.map(section=>`<section class="essay-section"><h2 id="s-${sectionSlug(section.title)}" tabindex="-1">${section.title}</h2><p>${section.text}</p>${sourceLinks(section.refs)}</section>`).join("")}
    <nav class="essay-next" aria-label="Navigazione del periodo">${next ? `<a class="button outline" href="#atlante/${next}">${eras[next].dates} · ${eras[next].title}</a>` : '<a class="button outline" href="#cronologia">Torna alla cronologia</a>'}</nav></article>
    <aside class="article-related">${era.plate ? `<div class="essay-plate">${plateFigure(era.plate)}</div>` : ""}${storiesAlong("eraId",id)}${linkedFilms("index.html#atlante/"+id)}<h2>Documenti e luoghi</h2>${entryLinks(era.links)}<h2>Nell’atlante</h2>${entryLinks([["atlante","Indice dei periodi"],["carta","La carta e i confini"],["cronologia","Cronologia degli eventi"],["fonti","Fonti e bibliografia"]])}</aside></div></div>`;
}
function placePage(id) {
  const place = places[id];
  const mapLink = place.mapHref ? `<a class="text-action" href="${escapeText(place.mapHref)}">${icon("location")}Trova il luogo sulla carta</a>` :
    `<a class="text-action" href="#carta/luoghi/${id}">${icon("location")}Trova il luogo sulla veduta satellitare</a>`;
  main.innerHTML = `<div class="wrap inner-page">${readerCrumbs("luoghi","Luoghi",place.region)}
    <div class="atlas-reader"><article><header class="essay-head"><p class="micro overline">${place.region}</p><h1 tabindex="-1">${place.name}</h1><p class="lead">${place.intro}</p></header>
    ${place.plateId ? plateFigure(place.plateId) : ""}
    <section class="essay-section"><h2>${place.years}</h2><p>${place.text}</p>${sourceLinks(place.refs)}</section>${place.readingHtml || ""}</article>
    <aside class="article-related"><p><a class="text-action" href="luoghi/${id}/index.html">Apri la scheda del luogo</a></p>${storiesAlong("placeId",id)}${researchLinksFor("luoghi/"+id)}${linkedFilms("index.html#luoghi/"+id)}<h2>Nella storia del luogo</h2>${entryLinks(place.links)}${mapLink}<a class="text-action map-to-history" href="#carta/1945">I confini nel 1945, 1947 e 1954</a></aside></div>
    <section class="other-places"><h2>Altri luoghi</h2><div class="place-list">${placeRows()}</div></section></div>`;
}
function chronologyPage(selected) {
  const jumps = chronologyRanges(chronology).map(({first,label}) =>
    `<a href="#cronologia/${escapeText(first)}">${label}</a>`).join("");
  const rows = chronology.map(row => {
    const [date,title,description,era,source,related,id] = row;
    const tag = id ? `<a class="time-tag" href="#cronologia/${escapeText(id)}">${escapeText(date)}</a>` : `<span class="time-tag">${escapeText(date)}</span>`;
    const heading = id ? ` id="evento-${escapeText(id)}" tabindex="-1"` : "";
    return `<li data-event-years="${escapeText(chronologyYearKey(row))}"${id && id === selected ? ' class="current-event"' : ""}>${tag}<div><h2${heading}>${escapeText(title)}</h2><p>${escapeText(description)}</p><div class="time-links"><a href="#atlante/${escapeText(era)}">Nel contesto</a>${related ? `<a href="${escapeText(related.href)}">${escapeText(related.title)}</a>` : ""}${externalLink(sources[source].url,sources[source].title)}</div></div></li>`;
  }).join("");
  main.innerHTML = `<div class="wrap inner-page"><nav class="crumbs" aria-label="Posizione"><a href="#inizio">Atlante</a></nav>
    <article class="chronicle"><header class="essay-head"><p class="micro overline">Dal 1800 a oggi</p><h1 tabindex="-1">Cronologia del confine orientale</h1><p class="lead">Eventi politici, passaggi di amministrazione e vicende locali. Per ogni data sono indicati un riferimento e il periodo in cui approfondirla.</p></header>
    <div class="chronology-tools"><a class="text-action" data-chronology-view href="cronologia/index.html${selected && chronology.some(row => row[6] === selected) ? '#evento-'+escapeText(selected) : ''}">Versione da stampare</a></div>
    ${chronologyFilterMarkup()}<nav class="chronicle-jumps" aria-label="Vai a un intervallo di anni">${jumps}</nav><ol class="timeline" id="timeline-events">${rows}</ol></article></div>`;
}
function cataloguePage() {
  const groups = [
    ["Studi e sintesi storiche",["stampa1848","commission","bresciani","vademecum","exodusStudy","pupoviolence","basovizzaShaft","frontierTrial","remembrance","antisemitism","jewishTrieste","kampor","isonzoFront","isonzo","gonars","risiera","rijeka","slovenia"]],
    ["Carte e immagini del territorio",["coronelli1688","furlanetto1784","londonMap","sheetTrieste","satelliteAdriatic"]],
    ["Trattati, amministrazioni e frontiere",["freePort","fiumeArchive","borderTreaty","treaty","ftt","london","sims1954","localPass","osimo","independence","minority","schengen","go2025"]],
    ["Pola e l’esodo",["photo","harbor","silvio","rai","film","objects","museumFilm","margotti","monfalcone","editPress"]],
    ["Norma Cossetto",["file","thesis","letter","senate","award","ceremony","recoveryStudy"]],
    ["Trieste e il Narodni dom",["triesteSquare","triesteLife","musicTeacher","triesteAttack","triesteFire","borisVoice","borisPortrait","protocol","transfer","basovizza"]],
    ["La Transalpina",["railCard","railHistory","squareHistory","squareReport","square2010","mayors","pandemicPhoto"]]
  ];
  const listed = new Set();
  const uniqueGroups = groups.map(([title,ids])=>[title,ids.filter(id=>{
    if (!Object.hasOwn(sources,id) || listed.has(id)) return false;
    listed.add(id);
    return true;
  })]);
  const remainderTopics = [
    ["Parenzo, Spalato e le lingue dell’impero",id=>/^(dobrila-|bajamonti-|stgg-|maritan-|spalato-riva|grzina-)/.test(id)],
    ["Vermo e Gorizia sotto il fascismo",id=>/^(gortan-|bratuz-)/.test(id)],
    ["L’internamento di Vratuša e Janež",id=>/^(vratusa-|janez-)/.test(id)],
    ["Gli scomparsi di Trieste",id=>/^(ponzo-|troha-)/.test(id)],
    ["Fiume fra esodo, lavoro e letteratura",id=>/^(madieri-|ramous-|bellobarbich-|miletto-|rolandi-|gramith-|gombac-|orlovic-|scotti-biografia|orlic-|hrobat-)/.test(id)],
    ["Campagnuzza, il villaggio dell’esule",id=>/^(campagnuzza-|sirotti-|manzin-)/.test(id)],
    ["Maria Pasquinelli e Robert de Winton",id=>/^(pasquinelli-|de-winton-)/.test(id)],
    ["Giuseppina Martinuzzi e Albona",id=>/martinuzzi|vipacco/.test(id)],
    ["Isonzo e campi di internamento",id=>/isonzo|campo-|gonars|kampor|frontierTrial|lazio900/.test(id)],
    ["Fiume, Zara e le partenze",id=>/bucci|zara|rijeka|fiume|vellenich|laterina|karaula|lovrovich|unizd|croatia|dazd|pontani/.test(id)],
    ["Pola e le biografie dell’esodo",id=>/micheletti|bronzin|berdini|vivoda|crasti|vergarolla|pola|milani|silvio|arena|robusti|museum-memorial|villa-study|exodus|harbor/.test(id)],
    ["Gorizia e le scuole del Litorale",id=>/quai-|mandic|pisino|goriz|wagna|hofer|crali|fiser|marica|slovenka|ficur|school|teaching|opassi|borderobs|gect|tonzar|monfalcone|isola|gorisk|kamra|24ur|anpiBio/.test(id)],
    ["Trieste, lavoro e memoria",id=>/morpurgo|trieste|boris|ressel|toncic|risiera|sazu|oznsk|sbl-|museum|protocol|transfer|basovizza|triestePhoto/.test(id)],
    ["Porti, carte e viaggi",id=>/assemani|coronelli|porto|freePort|maritime|ship|museo-mare|priv-746|murko|unesco|patenti/.test(id)],
    ["Archivi, testimonianze e inventari",()=>true]
  ];
  const remainder = Object.keys(sources).filter(id=>!listed.has(id));
  const groupedRemainder = new Map(remainderTopics.map(([title])=>[title,[]]));
  for (const id of remainder) {
    const topic = remainderTopics.find(([,matches])=>matches(id))?.[0] || remainderTopics.at(-1)[0];
    groupedRemainder.get(topic).push(id);
    listed.add(id);
  }
  groups.splice(0,groups.length,...uniqueGroups,...[...groupedRemainder].filter(([,ids])=>ids.length));
  const sourceTotal = Object.keys(sources).length;
  main.innerHTML = `<div class="wrap inner-page"><nav class="crumbs" aria-label="Posizione"><a href="#inizio">Atlante</a></nav><article class="catalogue">
    <header class="essay-head"><p class="micro overline">Catalogo documentario</p><h1 tabindex="-1">Fonti e bibliografia</h1><p class="lead">Atti, testimonianze, immagini, studi storici e inventari con autore, data, provenienza e collegamento all’originale.</p></header>
    <div class="catalog-feature"><div><p class="micro">Pagine, fotografie e atti</p><strong>Documenti da vedere</strong><span>${visualDocuments.length} schede con data, diritti e storie collegate.</span></div><a class="button warm" href="#documenti">Apri la raccolta ${icon("right")}</a></div>
    <p class="catalog-study-link"><a class="text-action" href="studi/index.html">Il confine nelle fonti · guida ragionata in sei percorsi ${icon("right")}</a></p>
    <div role="search" class="catalog-search"><label for="catalog-find">Cerca per autore, luogo, titolo o data</label>
      <input id="catalog-find" type="search" placeholder="Es. Pola, Osimo, 1947"><p id="catalog-count" role="status" aria-live="polite"></p></div>
    <div id="catalog-results"></div></article></div>`;
  const input = main.querySelector("#catalog-find");
  const results = main.querySelector("#catalog-results");
  const fold = value => value.toLocaleLowerCase("it").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const searchText = value => [value,window.atlasEdition?.t(value)].filter(Boolean).join(" ");
  const entries = new Map(Object.entries(sources).map(([id,source])=>[id,fold([source.title,source.by,source.date,source.origin].map(searchText).join(" "))]));
  function filterCatalogue() {
    const queries = (window.atlasEdition?.searchForms(input.value) || [input.value])
      .map(form=>fold(form).trim().split(/\s+/).filter(Boolean));
    let count = 0;
    results.innerHTML = groups.map(([title,ids])=>{
      const matches = ids.filter(id=>queries.some(words=>words.every(word=>(entries.get(id)+" "+fold(searchText(title))).includes(word))));
      count += matches.length;
      return matches.length ? `<details class="reading-detail catalog-group" ${queries[0].length ? "open" : ""}><summary><span>${title} <small>(${matches.length})</small></span>${icon("plus")}</summary><div>${matches.map(recordCard).join("")}</div></details>` : "";
    }).join("");
    main.querySelector("#catalog-count").textContent = count ? `${count} di ${sourceTotal} ${count===1 ? "riferimento" : "riferimenti"}` : "Nessun riferimento corrisponde alla ricerca.";
  }
  input.addEventListener("input",filterCatalogue);
  filterCatalogue();
}
function showReference(id, trigger) {
  const sourceId = id.startsWith("fonte:") ? id.slice(6) : "";
  const source = Object.hasOwn(sources,sourceId);
  const body = source ? recordCard(sourceId) : `<p class="lead">Atlante storico e documentario sull’Adriatico orientale, per la scuola superiore, l’università e la consultazione pubblica.</p>
      <h3>Le due scenografie</h3><p>Il deposito e il tavolo sono illustrazioni contemporanee generate con IA per i dossier su Silvio Zulle e Norma Cossetto. La disposizione degli oggetti serve a scegliere le tappe. Ogni scheda indica la provenienza conosciuta e dove consultare il materiale. Per alcuni documenti sono disponibili riproduzioni o estratti.</p>
      <h3>La Riva di Spalato e la Gazzetta del 1867</h3><p>Il fotocromo di Spalato appartiene alla raccolta Photochrom Prints della Library of Congress. La stampa e la legenda sono riprodotte integralmente. ${plateCredit(plates.spalatoRiva)}</p>
      <p>Le pagine 394 e 396 del Reichs-Gesetz-Blatt mostrano il titolo della legge fondamentale del 1867 e l’articolo 19 sulle lingue. Le scansioni dell’atto ufficiale provengono da Wikimedia Commons. ${plateCredit(plates.stgg1867Article19Page)}</p>
      <h3>Le fotografie</h3><p>Andrea Benedetti fotografò le masserizie sulla banchina di Pola. La riproduzione integrale viene dall’archivio de L’Arena di Pola. ${plateCredit(plates.harbor)}</p>
      <p>La fotografia integrale di Ciampi che consegna la medaglia a Licia proviene dalla galleria della Presidenza della Repubblica. La Presidenza consente il riuso per un’opera di pubblico interesse senza fini di lucro, con attribuzione e rispetto dell’integrità. ${plateCredit(plates.handover)}</p>
      <p>Lo scatto ravvicinato della famiglia Zulle è consultabile su Avvenire. La scheda non indica un permesso di riproduzione. Nella tappa si trovano la descrizione e le parole di Silvio. ${externalLink(sources.silvio.url,sources.silvio.link)}</p>
      <p>La veduta del Narodni dom e la cartolina di Gorizia sono riprodotte integralmente con i crediti indicati nelle rispettive schede Kamra. ${plateCredit(plates.triesteSquare)} · ${plateCredit(plates.railCard)}</p>
      <p>Per la foto del palazzo in fiamme, Wikimedia Commons indica il numero del 18 luglio 1952 di Slovenski Jadran, digitalizzato da dLib.si. ${plateCredit(plates.triesteFire)}</p>
      <p>Il ritratto di Boris Pahor del 2015 è di Claude Truong-Ngoc. ${plateCredit(plates.borisPortrait)}</p>
      ${Object.values(personImages).map(item=>`<p>${escapeText(item.caption)} ${plateCredit(item)}</p>`).join("")}
      <p>La veduta della Transalpina del 2010 è di Ajznponar. ${plateCredit(plates.square2010)}</p>
      <p>La fotografia della rete è riprodotta integralmente. ${plateCredit(plates.pandemicPhoto)}</p>
      <h3>I documenti</h3><p>Le immagini degli atti ufficiali riproducono parti delle pagine originali della Gazzetta Ufficiale del 24 dicembre 1947 e del 31 agosto 2006 e del fascicolo del Senato del 12 giugno 2002. Ogni didascalia rinvia alla pagina completa.</p>
      <p>Per le carte universitarie di Norma e la lettera di Licia, le tappe offrono brevi trascrizioni attribuite. Le scansioni si consultano presso gli editori indicati. ${externalLink("https://www.unipd.it/riprese-foto-video","Riproduzioni dell’Università di Padova")}</p>
      <h3>I filmati</h3><p>Il cinegiornale è pubblicato sul canale di Archivio Luce. Il servizio sul Magazzino 26 è di Telequattro. I lettori dei due editori si caricano attraverso YouTube quando chi legge li apre. ${externalLink(sources.film.alternate.url,"Canale di Archivio Luce")} ${externalLink(sources.museumFilm.url,"Servizio di Telequattro")}</p>
      <h3 id="cartographic-credits" tabindex="-1">Carte e vedute satellitari</h3><p>${historicalMap.introduction} ${historicalMap.sourceNote} ${externalLink(historicalMap.catalog,"Scheda e provenienza della tavola")}</p>
      <p>L’atlante riproduce tre particolari commentati. Il foglio integrale si apre dal servizio immagini di Princeton. La biblioteca indica «Copyright Not Evaluated» per l’esemplare. ${externalLink(historicalMap.rights,"Condizioni indicate da Princeton")}</p>
      <p>${satelliteCredit()}. La panoramica va dalla pianura friulana alla costa dalmata presso Spalato. Il dettaglio del Golfo di Trieste comprende Gonars, Gorizia, Monfalcone, Trieste, Capodistria e Isola. La scala dell’Istria e del Quarnaro segue Parenzo, Labinci, Beram, Pisino e la penisola fino alle isole di Arbe e Veglia. I punti indicano i centri dei luoghi descritti nelle singole vedute.</p>
      <h3>Caratteri tipografici</h3><p>Baskervville e DM Sans sono inclusi con le rispettive licenze SIL Open Font License.</p>`;
  referenceBody.innerHTML = `<h2 id="reference-title" tabindex="-1">${source ? "Scheda della fonte" : "Crediti, pagine e fotografie"}</h2>${body}`;
  reference.showModal();
  reference.scrollTop = 0;
  document.documentElement.classList.add("dialog-open");
  const focusHeading = referenceBody.querySelector(id === "cartography" ? "#cartographic-credits" : "#reference-title");
  focusHeading.focus({preventScroll:true});
  if (id === "cartography") focusHeading.scrollIntoView({block:"start"});
  returnFocus = trigger;
}
let returnFocus;
closeReference.addEventListener("click",() => reference.close());
reference.addEventListener("click", event => {
  if (event.target !== reference) return;
  const box = reference.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) reference.close();
});
reference.addEventListener("close",() => {
  document.documentElement.classList.toggle("dialog-open",viewer.open);
  if (returnFocus?.isConnected && !viewer.open && !reference.open && (document.activeElement === document.body || reference.contains(document.activeElement))) returnFocus.focus({preventScroll:true});
});
const viewer = document.querySelector("#plate-viewer");
const stage = viewer.querySelector(".viewer-stage");
const viewerImage = stage.querySelector("img");
const viewerZoom = viewer.querySelector(".viewer-zoom");
const viewerClose = viewer.querySelector(".viewer-close");
const viewerPhotoMessages = {
  it:{full:"Leggi a piena risoluzione",fit:"Adatta allo schermo",help:"L’immagine è mostrata alle dimensioni originali. Scorri in orizzontale o in verticale per esplorarla.",stage:"Immagine alle dimensioni originali. Scorri in orizzontale o in verticale per esplorarla."},
  en:{full:"View at full resolution",fit:"Fit to screen",help:"The image is shown at its original dimensions. Scroll horizontally or vertically to explore it.",stage:"Image at its original dimensions. Scroll horizontally or vertically to explore it."},
  sl:{full:"Prikaži v polni ločljivosti",fit:"Prilagodi zaslonu",help:"Slika je prikazana v izvirnih merah. Za ogled se pomikajte vodoravno ali navpično.",stage:"Slika v izvirnih merah. Za ogled se pomikajte vodoravno ali navpično."}
};
const viewerPhotoText = viewerPhotoMessages[document.documentElement.lang] || viewerPhotoMessages.it;
const initialViewerStageLabel = stage.getAttribute("aria-label") || viewerPhotoText.stage;
let plateTrigger;
const mapHotspots = stage.querySelector(".map-hotspots");
function positionMapLinks() {
  const item = plates.atlas;
  if (!viewer.open || !viewer.classList.contains("map-viewer") || !satelliteMap.spots.length) {
    mapHotspots.hidden = true;
    return;
  }
  const enlarged = stage.classList.contains("is-detail");
  const width = enlarged ? viewerImage.offsetWidth : Math.min(stage.clientWidth,stage.clientHeight * item.width / item.height);
  const height = width * item.height / item.width;
  mapHotspots.hidden = false;
  Object.assign(mapHotspots.style,{width:width+"px",height:height+"px",left:enlarged ? "0px" : (stage.clientWidth-width)/2+"px",top:enlarged ? "0px" : (stage.clientHeight-height)/2+"px"});
}
new ResizeObserver(positionMapLinks).observe(stage);
function satellitePlaceInRoute() {
  const [route, section, place] = currentRoute.split("/");
  return route === "luoghi" ? section : place;
}
function setPlateZoom(enlarged) {
  const displayed = plateTrigger && plates[plateTrigger.dataset.openPlate];
  const showingMap = displayed === plates.atlas;
  if (enlarged) {
    const item = plates[plateTrigger.dataset.openPlate];
    const naturalWidth = viewerImage.naturalWidth || item.width;
    const naturalHeight = viewerImage.naturalHeight || item.height;
    stage.style.setProperty("--detail-width",naturalWidth + "px");
    stage.style.setProperty("--detail-height",Math.min(naturalHeight,Math.round(window.innerHeight * .58)) + "px");
    if (!showingMap) stage.setAttribute("aria-label",`${viewerPhotoText.stage} ${naturalWidth} × ${naturalHeight} px.`);
  } else if (!showingMap) {
    stage.setAttribute("aria-label",initialViewerStageLabel);
  }
  const help = viewer.querySelector(".viewer-help");
  help.hidden = !enlarged;
  if (!showingMap) help.textContent = viewerPhotoText.help;
  viewerZoom.setAttribute("aria-pressed",String(enlarged));
  stage.classList.toggle("is-detail",enlarged);
  positionMapLinks();
  if (!showingMap) viewerZoom.textContent = enlarged ? viewerPhotoText.fit : viewerPhotoText.full;
  if (enlarged && showingMap) {
    const place = satellitePlaceInRoute();
    const spot = satelliteMap.spots.find(spot => spot.id === place) || satelliteMap.spots.find(spot => spot.id === "trieste");
    const point = storyPosition(spot,satelliteMap.bounds);
    stage.scrollTo(viewerImage.offsetWidth * point.x / 100 - stage.clientWidth / 2,
      viewerImage.offsetHeight * point.y / 100 - stage.clientHeight / 2);
  } else if (enlarged && displayed?.nativeZoom) {
    const center = displayed.center || [.5,.5];
    stage.scrollTo(viewerImage.offsetWidth * center[0] - stage.clientWidth / 2,
      viewerImage.offsetHeight * center[1] - stage.clientHeight / 2);
  } else {
    stage.scrollTo(0,0);
  }
}
function openPlate(button) {
  const item = plates[button.dataset.openPlate];
  plateTrigger = button;
  const isMap = item === plates.atlas;
  viewer.classList.toggle("map-viewer",isMap);
  viewer.querySelector(".viewer-help").textContent = isMap ? "Scorri la veduta. I nomi aprono le schede dei luoghi." : viewerPhotoText.help;
  viewerZoom.textContent = isMap ? "Leggi i toponimi" : viewerPhotoText.full;
  const placesNav = viewer.querySelector(".viewer-places");
  placesNav.hidden = !isMap;
  mapHotspots.innerHTML = isMap ? satelliteLabels(satellitePlaceInRoute()) : "";
  placesNav.innerHTML = isMap ? `<h3>Luoghi sulla carta</h3>${placeRows()}` : "";
  viewer.querySelector("#plate-title").textContent = item.title;
  viewer.querySelector(".viewer-caption").innerHTML = escapeText(item.caption) +
    '<br><small>' + (isMap ? satelliteCredit() : plateCredit(item)) + '</small>';
  const notice = viewer.querySelector(".viewer-status");
  const remoteSheet = item === plates.historicSheet;
  notice.hidden = !remoteSheet;
  if (remoteSheet) notice.textContent = "Caricamento della tavola da Princeton…";
  stage.hidden = false;
  viewerZoom.hidden = false;
  function sheetUnavailable() {
    notice.innerHTML = 'La tavola integrale richiede il collegamento a Princeton. Puoi chiudere questa finestra e leggere i tre particolari già inclusi nell’atlante. ' +
      externalLink(historicalMap.catalog,"Scheda della biblioteca");
    notice.hidden = false;
    stage.hidden = true;
    viewerZoom.hidden = true;
  }
  viewerImage.onerror = remoteSheet ? sheetUnavailable : null;
  viewerImage.onload = remoteSheet ? () => { notice.hidden = true; stage.hidden = false; viewerZoom.hidden = false; } : null;
  viewerImage.src = item.src;
  viewerImage.alt = item.alt;
  viewerImage.width = item.width;
  viewerImage.height = item.height;
  stage.style.setProperty("--plate-ratio",item.width + " / " + item.height);
  viewer.showModal();
  if (remoteSheet && !navigator.onLine) sheetUnavailable();
  setPlateZoom(false);
  viewer.scrollTop = 0;
  document.documentElement.classList.add("dialog-open");
  viewerClose.focus({preventScroll:true});
}
viewerZoom.addEventListener("click",() => {
  if (plateTrigger) setPlateZoom(viewerZoom.getAttribute("aria-pressed") !== "true");
});
viewerClose.addEventListener("click",() => viewer.close());
viewer.addEventListener("close",() => {
  document.documentElement.classList.toggle("dialog-open",reference.open);
  if (plateTrigger?.isConnected && (document.activeElement === document.body || viewer.contains(document.activeElement))) plateTrigger.focus({preventScroll:true});
  plateTrigger = null;
});
let currentRoute = "";
let initialized = false;
const sceneOrigins = {};
// Decode one document key only, after splitting the path. Old links used a shelfmark.
function resolveVisualDocumentId(segment) {
  if (!segment) return null;
  let id;
  try { id = decodeURIComponent(segment); }
  catch { return null; }
  const oldId = "LC-DIG-fsa-8d38046 · LCCN 2017870127";
  const currentId = "el-shatt-banda-1944";
  if (id === oldId || id === currentId) {
    // Either version of the catalogue may still be cached.
    id = Object.hasOwn(visualDocumentsById,currentId) ? currentId : oldId;
  }
  return Object.hasOwn(visualDocumentsById,id) ? id : null;
}

function route() {
  const selectingSatellite = document.activeElement?.id === "satellite-place";
  const initialPerson = document.documentElement.dataset.story;
  const raw = location.hash.slice(1) || (Object.hasOwn(people,initialPerson) ? "vite/" + initialPerson : "inizio");
  if (raw === "contenuto" && initialized) return;
  if (viewer.open) viewer.close();
  if (reference.open) { returnFocus = null; reference.close(); }
  const [key,section,subsection,subsubsection] = raw.split("/");
  const path = Object.hasOwn(paths,key) ? paths[key] : null;
  const previous = currentRoute;
  currentRoute = raw;
  stopPanorama();
  stopPanorama = () => {};
  let title, target;
  const gulfMapPage = key === "vite" && section === "golfo";
  const regionalMapPage = key === "vite" && section === "istria-quarnaro";
  const gulfPlace = gulfMapPage && storyGulfMap.spots.some(point=>point.id === subsection);
  const regionalPlace = regionalMapPage && storyRegionalMap.spots.some(point=>point.id === subsection);
  const selectedPlace = key === "vite" && ((section === "luogo" && Object.hasOwn(storyPlaces,subsection)) || gulfPlace || regionalPlace);
  if (selectedPlace) {
    const scale = gulfPlace ? "golfo" : regionalPlace ? "istria-quarnaro" : (storyPlaces[subsection].scale || "adriatico");
    if (main.querySelector(".people-map")) paintStoryPlace(subsection,scale);
    else homePage(subsection,scale);
    title = "Le storie sulla carta · " + storyPlaces[subsection].label;
    target = "selection-title";
  } else if (gulfMapPage) {
    homePage(null,"golfo");
    title = "Le storie del Golfo di Trieste";
    target = "story-scale-golfo";
  } else if (regionalMapPage) {
    homePage(null,"istria-quarnaro");
    title = "Le storie di Istria e Quarnaro";
    target = "story-scale-istria-quarnaro";
  } else if (key === "vite" && Object.hasOwn(people,section)) {
    personPage(section);
    title = people[section].name;
  } else if (key === "atlante" && Object.hasOwn(eras,section)) {
    eraPage(section);
    title = eras[section].title;
  } else if (key === "luoghi" && Object.hasOwn(places,section)) {
    placePage(section);
    title = places[section].name;
  } else if (key === "carta" && section === "1688") {
    target = coronelliPage(subsection);
    title = "Il Golfo di Venezia di Coronelli";
  } else if (key === "carta" && section === "1784") {
    target = furlanettoPage(subsection);
    title = "La carta marittima di Furlanetto";
  } else if (key === "carta" && section === "confronto") {
    target = comparisonPage(subsection,subsubsection);
    title = "Due carte, una costa";
  } else if (key === "carta") {
    mapPage(section,subsection);
    title = "Il confine sulla carta";
  } else if (key === "letture") {
    if (section && Object.hasOwn(parallelReadings,section)) {
      parallelPage(section);
      title = parallelReadings[section].title;
    } else {
      readingsIndexPage();
      title = "Letture incrociate";
    }
  } else if (key === "documenti") {
    const documentId = resolveVisualDocumentId(section);
    if (documentId) {
      target = documentCollectionPage(documentId,subsection || 1,previous,subsubsection);
      title = visualDocumentsById[documentId].title;
    } else {
      documentCollectionIndex();
      title = "Documenti da vedere";
      target = "documenti-title";
    }
  } else if (key === "itinerari") {
    if (section && Object.hasOwn(itineraryStories,section)) {
      const story = itineraryStories[section];
      const validStop = story.stops.some(stop=>stop.id===subsection);
      itineraryPage(section,validStop ? subsection : null);
      title = people[section].name + " · itinerario";
      target = validStop ? "itinerary-stop-" + subsection + "-title" : "itinerary-title";
    } else {
      itinerariesIndexPage();
      title = "Itinerari biografici";
      target = "itineraries-title";
    }
  } else if (key === "fonti") {
    cataloguePage();
    title = "Fonti e bibliografia";
  } else if (key === "cronologia") {
    const event = section && chronology.find(row => row[6] === section);
    chronologyPage(event?.[6]);
    title = event?.[1] || "Cronologia del confine orientale";
    if (event) target = "evento-" + event[6];
  } else if (!path) {
    homePage(undefined,undefined,raw === "vite");
    title = "Vite sul confine orientale";
    target = "home-title";
  } else if (section === "quaderno") {
    const period = path.atlas.split("/")[1];
    eraPage(period);
    title = eras[period].title;
  } else {
    const index = path.docs.findIndex(doc => doc.id === section);
    if (index >= 0) {
      documentPage(key,path.docs[index],index);
      title = path.docs[index].title;
    } else {
      scenePage(key);
      title = path.title;
    }
  }
  const siteName = document.querySelector('meta[property="og:site_name"]').content;
  document.title = target === "home-title" ? siteName : (window.atlasEdition?.t(title) ?? title) + " · " + siteName;
  window.atlasEdition?.apply(main);
  if (key === "cronologia") window.atlasEdition?.enableChronologySearch();
  else if (previous.split("/")[0] === "cronologia" && location.protocol !== "file:") {
    const route = new URL(location.href);
    if (route.searchParams.has("timeline")) {
      route.searchParams.delete("timeline");
      history.replaceState(history.state,"",route);
      window.atlasEdition?.updateSwitch();
    }
  }
  const heading = target ? document.getElementById(target) : main.querySelector("h1");
  const origin = sceneOrigins[key];
  let sectionTarget = key === "atlante" && subsection ? document.getElementById("s-" + subsection) : null;
  const previousRegionalPlace = !selectedPlace && regionalMapPage && previous.startsWith("vite/istria-quarnaro/") ?
    document.getElementById("story-point-" + previous.split("/")[2]) : null;
  const previousGulfPlace = !selectedPlace && gulfMapPage && previous.startsWith("vite/golfo/") ?
    document.getElementById("story-point-" + previous.split("/")[2]) : null;
  if (key === "carta" && section === "luoghi") {
    const control = document.getElementById("satellite-place");
    if (selectingSatellite) control?.focus({preventScroll:true});
    else if (subsection && control) {
      control.focus({preventScroll:true});
      control.closest(".satellite-controls").scrollIntoView({block:"start"});
    } else {
      window.scrollTo(0,0);
      if (initialized) heading?.focus({preventScroll:true});
    }
  } else if (previousRegionalPlace?.getClientRects().length) {
    previousRegionalPlace.focus({preventScroll:true});
    previousRegionalPlace.scrollIntoView({block:"center"});
  } else if (previousGulfPlace?.getClientRects().length) {
    previousGulfPlace.focus({preventScroll:true});
    previousGulfPlace.scrollIntoView({block:"center"});
  } else if (selectedPlace || gulfMapPage || regionalMapPage) {
    heading.focus({preventScroll:true});
    const scrollTarget = (!selectedPlace && (gulfMapPage || regionalMapPage)) ? heading.closest(".story-scale") : heading;
    scrollTarget.scrollIntoView({block:window.matchMedia("(max-width:760px)").matches || gulfMapPage || regionalMapPage ? "start" : "nearest"});
  } else if (sectionTarget) {
    sectionTarget.focus({preventScroll:true});
    sectionTarget.scrollIntoView({block:"start"});
  } else if (path && !section && previous.startsWith(key + "/") && origin && document.getElementById(origin)?.getClientRects().length) {
    document.getElementById(origin).focus();
  } else if (["vite","percorsi","atlante","luoghi"].includes(raw)) {
    const sectionTitle = document.querySelector("#" + raw + " h2");
    sectionTitle.focus({preventScroll:true});
    sectionTitle.scrollIntoView({block:"start"});
  } else if (key === "documenti" && target?.startsWith("source-line-")) {
    heading?.focus({preventScroll:true});
    document.querySelector(".document-detail-view")?.scrollIntoView({block:"start"});
  } else if (key === "itinerari" || key === "cronologia" && target) {
    if (target) {
      document.getElementById(target)?.focus({preventScroll:true});
      document.getElementById(target)?.scrollIntoView({block:key === "itinerari" && section ? "center" : "start"});
    } else window.scrollTo(0,0);
  } else if (key === "carta" && ["1688","1784","confronto"].includes(section)) {
    if (target) {
      document.getElementById(target)?.focus({preventScroll:true});
      document.getElementById(target)?.scrollIntoView({block:"start"});
    } else {
      window.scrollTo(0,0);
      if (initialized) heading?.focus({preventScroll:true});
    }
  } else {
    window.scrollTo(0,0);
    if (initialized) heading.focus({preventScroll:true});
  }
  initialized = true;
}
document.addEventListener("change", event => {
  if (event.target.id !== "satellite-place") return;
  const id = event.target.value;
  location.hash = id ? "carta/luoghi/" + id : "carta/luoghi";
});

document.addEventListener("click", event => {
  const marker = event.target.closest("[data-story-point]");
  if (marker) {
    const point = document.getElementById("story-point-" + marker.dataset.storyPoint);
    const fallback = document.getElementById("story-place-link-" + marker.dataset.storyPoint);
    const destination = point?.getClientRects().length ? point :
      fallback?.getClientRects().length ? fallback : document.getElementById("story-place-find");
    if (destination) { destination.focus({preventScroll:true}); destination.scrollIntoView({block:"center"}); }
    return;
  }
  const player = event.target.closest("[data-player]");
  if (player) { togglePlayer(player); return; }
  const chapter = event.target.closest("[data-film-chapter]");
  if (chapter) { togglePlayer(chapter.closest("figure").querySelector("[data-player]"), Number(chapter.dataset.filmChapter)); return; }
  const share = event.target.closest("[data-share-story]");
  if (share) { shareStory(share); return; }
  const folioButton = event.target.closest("[data-person-folio]");
  if (folioButton) { selectPersonFolioPage(folioButton); return; }
  const image = event.target.closest("[data-open-plate]");
  if (image) { openPlate(image); return; }
  const button = event.target.closest("[data-reference]");
  if (button) { showReference(button.dataset.reference,button); return; }
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (link.classList.contains("skip")) { event.preventDefault(); main.focus(); return; }
  if (link.id.startsWith("pin-") || link.id.startsWith("list-")) sceneOrigins[currentRoute.split("/")[0]] = link.id;
  if (viewer.contains(link)) {
    plateTrigger = null;
    viewer.close();
  }
  if (reference.contains(link)) {
    returnFocus = null;
    reference.close();
    if (link.hash === location.hash) {
      event.preventDefault();
      main.querySelector("h1")?.focus();
    }
    return;
  }
  if (link.hash === location.hash && (["#vite","#vite/golfo","#vite/istria-quarnaro","#percorsi","#atlante","#luoghi","#inizio","#letture","#documenti","#itinerari","#carta/1688","#carta/1784","#carta/confronto"].includes(link.hash) ||
      link.hash.startsWith("#vite/luogo/") || link.hash.startsWith("#vite/golfo/") || link.hash.startsWith("#vite/istria-quarnaro/") || link.hash.startsWith("#letture/") || link.hash.startsWith("#documenti/") || link.hash.startsWith("#itinerari/") || link.hash.startsWith("#carta/1688/") || link.hash.startsWith("#carta/1784/") || link.hash.startsWith("#carta/confronto/"))) { event.preventDefault(); route(); }
});
window.addEventListener("hashchange",route);
window.matchMedia("(max-width:760px)").addEventListener("change",()=>{
  if (location.hash.startsWith("#itinerari/")) route();
});
window.matchMedia("(max-width:850px)").addEventListener("change", () => {
  const points = main.querySelector("#story-map .people-points");
  if (!points) return;
  const scale = main.querySelector("[data-story-scale][aria-current='page']")?.dataset.storyScale || "adriatico";
  const selected = main.querySelector(".story-selection")?.dataset.place || null;
  const focusedId = points.contains(document.activeElement) ? document.activeElement.id : "";
  points.innerHTML = storyMapLinks(selected, scale);
  window.atlasEdition?.apply(points);
  settleStoryMapLeaders();
  if (focusedId) document.getElementById(focusedId)?.focus({preventScroll:true});
});
window.atlasEdition?.prepareMedia(sources,plates,paths,people,visualDocuments,historicalMap,satelliteMap,storyGulfMap,storyRegionalMap,itineraryMaps,itineraryStories,coronelliViews,furlanettoViews,mapComparisons);
insertIcons(document);
route();
