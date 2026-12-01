"use strict";

const coronelliSource = {
  title:"Golfo di Venezia, tavola dell’Atlante Veneto",
  by:"Vincenzo Maria Coronelli, cosmografo della Repubblica di Venezia",
  date:"1688, data incisa sul cartiglio della tavola",
  origin:"David Rumsey Map Collection, scheda 12186.123, immagine 12186123.jp2. Il titolo del volume reca MDCXCI (1691). Il campo del catalogo relativo alla pubblicazione del volume indica 1693. Il foglio porta la propria data.",
  url:"https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~303176~90060744:Golfo-di-Venezia-",
  link:"Foglio originale nella David Rumsey Map Collection",
  alternate:{url:"https://www.davidrumsey.com/about/copyright-and-permissions",label:"Condizioni per le riproduzioni della collezione"}
};
sources.coronelli1688 = coronelliSource;

const coronelliViews = {
  istria:{
    label:"Istria e Quarnaro",plate:"coronelliIstria",size:[2100,1283],smallWidth:850,
    title:"L’Istria e le isole del Quarnaro",
    alt:"Particolare della carta incisa. L’Istria scende verso Pola. A est si leggono Cherso, Veglia e le altre isole.",
    caption:"Dal Friuli e dalla laguna veneta si segue la costa fino a Pola. Al largo compaiono le isole. Fra mare e terra Coronelli lascia nomi grandi per le regioni e una scrittura più minuta per scali, punte e centri abitati.",
    links:[["vite/joseph-ressel","Joseph Ressel"],["atlante/porti","Le istituzioni delle città portuali"]]
  },
  golfo:{
    label:"Trieste e Pirano",plate:"coronelliGolfo",size:[1050,603],smallWidth:850,
    title:"Leggere i nomi del golfo",
    alt:"Nel dettaglio ingrandito si leggono Golfo di Trieste, Trieste, Pirano e Capo d’Istria.",
    caption:"La scritta Golfo di Trieste occupa lo spazio d’acqua. Trieste è indicata sulla sponda orientale. Più a sud si distinguono Pirano e Capo d’Istria. Nel 1688 mancavano ancora trentun anni alla patente con cui Carlo VI avrebbe istituito i porti franchi.",
    links:[["vite/golfo","Gli stessi luoghi sulla veduta satellitare del 2025"],["luoghi/capodistria","Capodistria / Koper nelle storie del Novecento"]]
  },
  isole:{
    label:"Fiume e le isole",plate:"coronelliIsole",size:[1405,745],smallWidth:850,
    title:"Dalla costa orientale dell’Istria a Veglia",
    alt:"Si distinguono i nomi Albona e Fiume sulla terraferma e i nomi Cherso e Veglia sulle isole.",
    caption:"Albona compare sull’Istria orientale. Fiume si trova alla testata del golfo segnato a nord di Veglia. Il tratteggio sulla costa separa l’acqua dalle terre emerse. Accanto alle isole grandi l’incisore nomina anche scogli e approdi più piccoli.",
    links:[["luoghi/albona","La scuola di Albona / Labin"],["luoghi/fiume","Il porto di Fiume / Rijeka"]]
  },
  cartiglio:{
    label:"Titolo e data",plate:"coronelliCartiglio",size:[1180,1745],smallWidth:744,
    title:"Il nome del cosmografo e la data della tavola",
    alt:"Nel cartiglio decorato si leggono Golfo di Venezia, il nome di Coronelli, la dedica e l’anno 1688.",
    caption:"Nel cartiglio Coronelli si presenta come cosmografo della Serenissima. Dichiara che il lavoro è destinato all’Accademia cosmografica degli Argonauti e lo dedica a Giulio Giustinian. In basso si leggono Venezia e 1688.",
    links:[["atlante/porti","Le autorità sulle due sponde dell’Adriatico"]]
  },
  insieme:{
    label:"Foglio intero",plate:"coronelliIntero",size:[2480,1551],smallWidth:850,
    title:"L’Adriatico nella tavola completa di Coronelli",
    alt:"La tavola mostra entrambe le sponde dell’Adriatico, con il cartiglio in basso a sinistra e le scale in alto a destra.",
    caption:"Il foglio inquadra l’Adriatico ben oltre l’Istria. Gli elementi ai margini facevano parte della lettura della carta. Il cartiglio identifica autore e destinatario. Nell’angolo superiore destro più scale mettono a confronto unità di misura diverse.",
    links:[["carta","Il foglio della regione di Trieste del 1959"],["carta/luoghi","Il territorio nel mosaico satellitare contemporaneo"]]
  }
};

for (const [id,view] of Object.entries(coronelliViews)) {
  plates[view.plate] = {
    title:view.title, src:"assets/coronelli-"+id+".webp", width:view.size[0], height:view.size[1],
    alt:view.alt, caption:view.caption, credit:"Vincenzo Maria Coronelli · David Rumsey Map Collection, David Rumsey Map Center, Stanford University Libraries · 12186.123 · " +
      (id === "insieme" ? "foglio integrale ridimensionato" : "ritaglio della scansione"),
    url:coronelliSource.url, license:{label:"CC BY-NC-SA 3.0",url:"https://creativecommons.org/licenses/by-nc-sa/3.0/"}
  };
}

function coronelliPage(requested) {
  const id = Object.hasOwn(coronelliViews,requested) ? requested : "istria";
  const view = coronelliViews[id];
  const plate = plates[view.plate];
  const controls = Object.entries(coronelliViews).map(([key,v]) =>
    `<a class="button outline" id="coronelli-view-${key}" href="#carta/1688/${key}" ${key === id ? 'aria-current="page"' : ""}>${escapeText(v.label)}</a>`).join("");
  main.innerHTML = `<article class="wrap inner-page map-page nautical-reader">${readerCrumbs("carta","Cartografia","1688")}
    <header class="map-heading"><p class="micro overline">Venezia · 1688</p><h1 tabindex="-1">Il Golfo di Venezia di Coronelli</h1></header>
    ${mapNavigation("coronelli")}
    <p class="lead">Segui la costa da Trieste fino a Pola e a Fiume. Ingrandendo il foglio si leggono i nomi di scogli, isole e approdi che Coronelli incise nel 1688.</p>
    <nav class="nautical-views" aria-label="Inquadrature della tavola">${controls}</nav>
    <div class="nautical-layout"><figure class="historical-window"><button type="button" class="map-detail-photo" data-open-plate="${view.plate}" aria-haspopup="dialog" aria-label="Ingrandisci · ${escapeText(view.title)}">
    <img src="${plate.src}" srcset="${window.atlasEdition?.asset('assets/coronelli-'+id+'-mobile.webp') || 'assets/coronelli-'+id+'-mobile.webp'} ${view.smallWidth}w, ${plate.src} ${plate.width}w" sizes="(max-width:760px) 100vw, 66vw" width="${plate.width}" height="${plate.height}" alt="${escapeText(plate.alt)}"><span>${icon("focus")} Ingrandisci</span></button>
    <figcaption>${plateCredit(plate)}</figcaption></figure>
    <section class="nautical-note"><h2>${escapeText(view.title)}</h2><p>${escapeText(view.caption)}</p>
    <h3>Segui questi luoghi</h3>${entryLinks(view.links)}</section></div>
    <details class="reading-detail person-bibliography"><summary><span>Provenienza e datazione della carta</span>${icon("plus")}</summary><div>${recordCard("coronelli1688")}</div></details>
    </article>`;
  return requested && Object.hasOwn(coronelliViews,requested) ? "coronelli-view-"+id : null;
}


const furlanettoSource = {
  title:"Nuova Carta Marittima del Golfo di Venezia",
  by:"Lodovico Furlanetto (editore); Andrea Fornari (incisore)",
  date:"1784, anno impresso nel cartiglio",
  origin:"Bibliothèque nationale de France, département Cartes et plans, GE SH 18 PF 88 P 9. Foglio recto digitalizzato in Gallica; copia di consultazione ottenuta tramite Wikimedia Commons. Scala catalogata: circa 1:822.000.",
  url:"https://gallica.bnf.fr/ark:/12148/btv1b53295019q",
  link:"Scheda e carta digitalizzata in Gallica",
  alternate:{url:"https://gallica.bnf.fr/accueil/fr/html/conditions-dutilisation-de-gallica",label:"Condizioni di riuso dei contenuti Gallica"}
};
sources.furlanetto1784 = furlanettoSource;

const furlanettoRights = {label:"Condizioni Gallica · riuso non commerciale",url:furlanettoSource.alternate.url};
const furlanettoCredit = "Lodovico Furlanetto; Andrea Fornari (incisore); Source gallica.bnf.fr / Bibliothèque nationale de France (BnF), département Cartes et plans, GE SH 18 PF 88 P 9. Ritaglio e conversione WebP dal recto.";
const furlanettoViews = {
  "whole-sheet":{
    label:"Foglio intero",plate:"furlanettoWhole",size:[2000,813],phoneSize:[750,305],
    phone:"assets/furlanetto/furlanetto-01-foglio-phone.webp",zoom:"assets/furlanetto/furlanetto-01-foglio-zoom.webp",
    title:"La carta e le rotte dell’Adriatico",
    alt:"Carta marittima del Golfo di Venezia con il bacino adriatico, le coste, le isole, le linee nautiche e una scala lineare.",
    caption:"Il foglio inquadra l’Adriatico e si estende verso le isole ioniche elencate nel cartiglio. Rombi e linee attraversano il mare; una scala lineare occupa il margine inferiore.",
    links:[["carta/1688","La carta di Coronelli del 1688"],["carta/confronto","Confronta i toponimi sulle due carte"],["atlante/porti","Trieste e Fiume nella prima metà dell’Ottocento"]]
  },
  "trieste-capodistria":{
    label:"Trieste e Capo d’Istria",plate:"furlanettoTrieste",size:[1700,1599],phoneSize:[750,706],
    phone:"assets/furlanetto/furlanetto-02-trieste-capodistria-phone.webp",zoom:"assets/furlanetto/furlanetto-02-trieste-capodistria-zoom.webp",
    title:"Trieste, Capo di Istria e costa istriana",
    alt:"Particolare della carta con le scritte TRIESTE, Capo di Istria, Isola e Piran.",
    caption:"Sulla costa si leggono «TRIESTE», «Capo di Istria», «Isola» e «Piran». I numeri accanto ai porti indicano sondaggi di profondità.",
    links:[["carta/confronto/trieste-capodistria","Confronta Trieste e Capo d’Istria nel 1688 e nel 1784"],["vite/golfo","Le storie del Golfo di Trieste"]]
  },
  "pola-brioni":{
    label:"Pola e Brioni",plate:"furlanettoPola",size:[1450,1387],phoneSize:[750,718],
    phone:"assets/furlanetto/furlanetto-03-pola-brioni-phone.webp",zoom:"assets/furlanetto/furlanetto-03-pola-brioni-zoom.webp",
    title:"Pola e le isole Brioni",
    alt:"Particolare della carta con Pola sulla costa e le isole indicate come I. Brioni.",
    caption:"La carta segna il porto di «Pola» e, di fronte alla costa, «I. Brioni». I sondaggi e le linee nautiche fanno parte del disegno marittimo.",
    links:[["luoghi/pola","Le storie di Pola"],["carta/1688","Torna alla carta di Coronelli"]]
  },
  "fiume-vegliacosta":{
    label:"Fiume e Veglia",plate:"furlanettoFiume",size:[1250,1193],phoneSize:[750,716],
    phone:"assets/furlanetto/furlanetto-04-fiume-vegliacosta-phone.webp",zoom:"assets/furlanetto/furlanetto-04-fiume-vegliacosta-zoom.webp",
    title:"Fiume, Porto Ré e Veglia",
    alt:"Particolare con Fiume, Bucari e Porto Ré sulla terraferma e Veglia, Cherso e Faresina sulle isole.",
    caption:"Nel Quarnaro la costa reca i nomi «Fiume», «Bucari» e «Porto Ré»; l’isola è «Veglia». Accanto ai porti si distinguono i sondaggi di profondità.",
    links:[["carta/confronto/fiume-vegliacosta","Confronta Fiume e Veglia nel 1688 e nel 1784"],["luoghi/fiume","Il porto di Fiume / Rijeka"]]
  },
  "title-panel":{
    label:"Cartiglio e data",plate:"furlanettoCartiglio",size:[2400,948],phoneSize:[750,297],
    phone:"assets/furlanetto/furlanetto-05-titolo-phone.webp",zoom:"assets/furlanetto/furlanetto-05-titolo-zoom.webp",
    title:"Il titolo, le isole e la data",
    alt:"Cartiglio della Nuova Carta Marittima del Golfo di Venezia: nomina le isole di Corfù, Ceffalonia, S. Maura e Zante, Lodovico Furlanetto e la data 1784.",
    caption:"Il titolo nomina il Golfo di Venezia e le isole di Corfù, Ceffalonia, S. Maura e Zante. L’impronta riporta «Per Lodovico Furlanetto» e 1784; la firma dell’incisore Andrea Fornari si trova sul foglio.",
    links:[["documenti/furlanetto-1784","Scheda del foglio nei Documenti da vedere"],["carta/confronto","Confronta le carte del 1688 e del 1784"]]
  }
};

for (const [id,view] of Object.entries(furlanettoViews)) {
  plates[view.plate] = {
    title:view.title, src:view.zoom, previewSrc:view.phone,
    width:view.size[0], height:view.size[1], alt:view.alt, caption:view.caption,
    credit:furlanettoCredit, url:furlanettoSource.url, license:furlanettoRights, nativeZoom:true
  };
}

function furlanettoPage(requested) {
  const id = Object.hasOwn(furlanettoViews,requested) ? requested : "whole-sheet";
  const view = furlanettoViews[id];
  const plate = plates[view.plate];
  const controls = Object.entries(furlanettoViews).map(([key,item]) =>
    `<a class="button outline" id="furlanetto-view-${key}" href="#carta/1784/${key}" ${key===id?'aria-current="page"':''}>${escapeText(item.label)}</a>`).join("");
  const phoneWidth = view.phoneSize[0];
  main.innerHTML = `<article class="wrap inner-page map-page nautical-reader furlanetto-reader">${readerCrumbs("carta","Cartografia","1784")}
    <header class="map-heading"><p class="micro overline">Venezia · 1784</p><h1 tabindex="-1">La carta marittima di Furlanetto</h1></header>
    ${mapNavigation("furlanetto")}
    <p class="lead">Nel 1784 Lodovico Furlanetto pubblicò a Venezia una carta per chi navigava lungo le coste dell’Adriatico. All’ingresso dei porti, accanto ai nomi, si vedono piccoli numeri che indicano la profondità del mare. Nel cartiglio Furlanetto nomina anche Corfù e Zante. Il foglio porta la firma dell’incisore Andrea Fornari.</p>
    <nav class="nautical-views" aria-label="Inquadrature della carta">${controls}</nav>
    <div class="nautical-layout"><figure class="historical-window"><button type="button" class="map-detail-photo" data-open-plate="${view.plate}" aria-haspopup="dialog" aria-label="Ingrandisci · ${escapeText(view.title)}">
      <img src="${view.phone}" srcset="${view.phone} ${phoneWidth}w, ${plate.src} ${plate.width}w" sizes="(max-width:760px) 100vw, (max-width:900px) 65vw, 58vw" width="${view.phoneSize[0]}" height="${view.phoneSize[1]}" alt="${escapeText(plate.alt)}" decoding="async"><span>${icon("focus")} Ingrandisci</span></button>
      <figcaption>${plateCredit(plate)}</figcaption></figure>
      <section class="nautical-note"><h2>${escapeText(view.title)}</h2><p>${escapeText(view.caption)}</p>
        <h3>Altri percorsi</h3>${entryLinks(view.links)}</section></div>
    <details class="reading-detail person-bibliography"><summary><span>Provenienza e riuso</span>${icon("plus")}</summary><div>${recordCard("furlanetto1784")}</div></details>
    </article>`;
  return requested && Object.hasOwn(furlanettoViews,requested) ? "furlanetto-view-"+id : null;
}

plates.coronelliFiumeComparison = {
  title:"Fiume e Veglia nella carta di Coronelli",
  src:"assets/comparison-coronelli/coronelli-fiume-vegliacosta-zoom.webp",
  previewSrc:"assets/comparison-coronelli/coronelli-fiume-vegliacosta-phone.webp",
  width:1000,height:1000,
  alt:"Particolare della carta di Coronelli con Fiume, Tersato, P.Re, I. DI VEGLIA e Veglia.",
  caption:"Fiume e le isole del Quarnaro nella tavola 12186.123.",
  credit:"Vincenzo Maria Coronelli · David Rumsey Map Collection, David Rumsey Map Center, Stanford University Libraries · 12186.123 · ritaglio, conversione WebP e adattamento",
  url:coronelliSource.url,
  license:{label:"CC BY-NC-SA 3.0",url:"https://creativecommons.org/licenses/by-nc-sa/3.0/"},
  nativeZoom:true
};

const mapComparisons = {
  "trieste-capodistria":{
    label:"Golfo di Trieste",
    title:"Trieste e Capo d’Istria",
    coronelliPlate:"coronelliGolfo",
    coronelliMobile:"assets/coronelli-golfo-mobile.webp",coronelliMobileWidth:850,
    furlanettoView:"trieste-capodistria",
    coronelliCaption:"Nel 1688 Coronelli incide «Golfo di Trieste», «Trieste», «Pirano» e «Capo d’Istria».",
    furlanettoCaption:"Nel 1784 Furlanetto stampa «TRIESTE», «Capo di Istria», «Isola» e «Piran».",
    note:"Nel 1688 Coronelli incide «Golfo di Trieste», «Trieste», «Pirano» e «Capo d’Istria». Nel 1784 Furlanetto stampa «TRIESTE», «Capo di Istria», «Isola» e «Piran». Le grafie cambiano; estensione e scala delle finestre restano diverse."
  },
  "fiume-vegliacosta":{
    label:"Fiume e Quarnaro",
    title:"Fiume, Porto Ré e Veglia",
    coronelliPlate:"coronelliFiumeComparison",
    coronelliMobile:"assets/comparison-coronelli/coronelli-fiume-vegliacosta-phone.webp",coronelliMobileWidth:750,
    furlanettoView:"fiume-vegliacosta",
    coronelliCaption:"Coronelli incide «Fiume», «Tersato», «P.Re», «I. DI VEGLIA» e «Veglia».",
    furlanettoCaption:"Furlanetto stampa «Fiume», «Bucari», «Porto Ré» e «Veglia».",
    note:"Coronelli incide «Fiume», «Tersato», «P.Re», «I. DI VEGLIA» e «Veglia»; Furlanetto stampa «Fiume», «Bucari», «Porto Ré» e «Veglia». «Tersato» è un toponimo distinto accanto a Fiume; «P.Re» è l’abbreviazione che Furlanetto scioglie. Le scale sono diverse: i ritagli servono a leggere i nomi, non a misurare distanze."
  }
};

function comparisonFigure(year,area) {
  const historical = year === "1688";
  const view = furlanettoViews[area.furlanettoView];
  const plateId = historical ? area.coronelliPlate : view.plate;
  const plate = plates[plateId];
  const mobile = historical ? area.coronelliMobile : view.phone;
  const phoneWidth = historical ? area.coronelliMobileWidth : view.phoneSize[0];
  const sourceLine = historical ? "Vincenzo Maria Coronelli · 1688" : "Lodovico Furlanetto · 1784";
  const text = historical ? area.coronelliCaption : area.furlanettoCaption;
  return `<figure class="comparison-figure" data-year="${year}">
    <button type="button" class="comparison-image-button" data-open-plate="${plateId}" aria-haspopup="dialog" aria-label="Ingrandisci la carta del ${year} · ${escapeText(area.title)}">
      <img src="${mobile}" srcset="${mobile} ${phoneWidth}w, ${plate.src} ${plate.width}w" sizes="(max-width:899px) 100vw, (max-width:1150px) 43vw, 36vw" width="${plate.width}" height="${plate.height}" alt="${escapeText(plate.alt)}" decoding="async">
      <span>${icon("focus")} Ingrandisci</span></button>
    <figcaption><p class="micro">${sourceLine}</p><p>${escapeText(text)}</p><small>${plateCredit(plate)}</small></figcaption>
  </figure>`;
}

function comparisonPage(requestedArea,requestedYear) {
  const id = Object.hasOwn(mapComparisons,requestedArea) ? requestedArea : "trieste-capodistria";
  const area = mapComparisons[id];
  const year = requestedYear==="1688" ? "1688" : "1784";
  const areaNav = Object.entries(mapComparisons).map(([key,item]) =>
    `<a class="button outline" id="compare-area-${key}" href="#carta/confronto/${key}" ${key===id?'aria-current="page"':''}>${escapeText(item.label)}</a>`).join("");
  const yearNav = ["1688","1784"].map(value =>
    `<a class="button outline" id="compare-year-${id}-${value}" href="#carta/confronto/${id}/${value}" ${value===year?'aria-current="page"':''}>${value} · ${value==="1688"?"Coronelli":"Furlanetto"}</a>`).join("");
  const coronelliLicense = "CC BY-NC-SA 3.0; ritaglio, conversione WebP e adattamento. Attribuzione: Vincenzo Maria Coronelli · David Rumsey Map Collection, David Rumsey Map Center, Stanford University Libraries.";
  main.innerHTML = `<article class="wrap inner-page map-page comparison-reader">${readerCrumbs("carta","Cartografia","Confronto 1688 / 1784")}
    <header class="map-heading"><p class="micro overline">1688 · 1784</p><h1 tabindex="-1">Due carte, una costa</h1></header>
    ${mapNavigation("comparison")}
    <nav class="comparison-area-nav" aria-label="Aree del confronto">${areaNav}</nav>
    <header class="comparison-heading"><p class="micro overline">${escapeText(area.label)}</p><h2>${escapeText(area.title)}</h2>
      <p>Quasi un secolo separa le due carte. A Pirano cambia la grafia del nome. Nel Quarnaro Furlanetto scrive per esteso un porto che Coronelli indicava con poche lettere.</p></header>
    <nav class="comparison-year-nav" aria-label="Scegli l’anno da leggere">${yearNav}</nav>
    <div class="comparison-figures" data-selected-year="${year}">${comparisonFigure("1688",area)}${comparisonFigure("1784",area)}</div>
    <p class="comparison-caveat">Coronelli disegnò la costa alla scala di circa 1:1.720.000 e la carta di Furlanetto la rappresenta a circa 1:822.000. Qui i particolari sono ingranditi per rendere leggibili i nomi.</p>
    <p class="comparison-context">Il cartiglio della carta di Coronelli porta la data 1688. Il volume dell’Atlante Veneto termina con MDCXCI (1691). La scheda Rumsey indica anche il 1693 nel campo «Pub Date».</p>
    <nav class="comparison-next" aria-label="Altri percorsi cartografici">${entryLinks([["carta/1688","Esplora la carta completa di Coronelli"],["carta/1784","Esplora le cinque inquadrature di Furlanetto"],["atlante/porti","Trieste e Fiume nella prima metà dell’Ottocento"]])}</nav>
    <details class="reading-detail person-bibliography"><summary><span>Provenienza, date e diritti</span>${icon("plus")}</summary><div>${recordCard("coronelli1688")}${recordCard("furlanetto1784")}<p>${escapeText(coronelliLicense)}</p></div></details>
    </article>`;
  if (requestedYear && (requestedYear==="1688" || requestedYear==="1784") && window.matchMedia("(max-width:899px)").matches) return `compare-year-${id}-${year}`;
  return requestedArea && Object.hasOwn(mapComparisons,requestedArea) ? `compare-area-${id}` : null;
}
