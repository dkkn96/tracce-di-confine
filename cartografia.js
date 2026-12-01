"use strict";

const historicalMap = {
  title: "Trieste e l’Istria settentrionale",
  date: "1959",
  by: "U.S. Department of State, Map Division · base cartografica dell’Army Map Service",
  catalog: "https://catalog.princeton.edu/catalog/99131562859406421",
  full: "https://iiif-cloud.princeton.edu/iiif/2/bd%2F4f%2F91%2Fbd4f919ac10d4551b6b49523c34bd72e%2Fintermediate_file/full/1850,/0/default.jpg",
  original: "https://iiif-cloud.princeton.edu/iiif/2/bd%2F4f%2F91%2Fbd4f919ac10d4551b6b49523c34bd72e%2Fintermediate_file/full/full/0/default.jpg",
  rights: "https://maps.princeton.edu/catalog/princeton-dcwp988z99v",
  width: 1850,
  height: 3399,
  alt: "Foglio topografico americano con i toponimi in nero e le aree di amministrazione italiana e jugoslava indicate in rosso.",
  introduction: "Su questo foglio statunitense del 1959 le scritte in rosso indicano le due aree di amministrazione dell’ex Territorio Libero di Trieste. Sotto il rosso si leggono le strade, i rilievi e i nomi di luogo di una carta militare del 1946.",
  sourceNote: "Scansione della Princeton University Library, scala originale 1:100.000.",
  views: [
    {id:"golfo", label:"Trieste e Muggia", file:"assets/trieste-1959-golfo.webp", small:"assets/trieste-1959-golfo-768.webp", width:1800, height:1157,
      alt:"Trieste sul golfo, Muggia sulla sponda meridionale e le indicazioni americane in rosso sopra la topografia in nero.",
      caption:"Trieste e Muggia figurano nell’area amministrata dall’Italia. A sud di Punta Sottile la linea rossa raggiunge il mare. Chi proseguiva lungo la costa verso Capodistria passava dall’amministrazione civile italiana a quella jugoslava."},
    {id:"quieto", label:"Il fiume Quieto", file:"assets/trieste-1959-quieto.webp", small:"assets/trieste-1959-quieto-768.webp", width:1800, height:1165,
      alt:"Il tratto rosso presso Porto del Quieto, alla foce del fiume nell’Istria occidentale.",
      caption:"Alla foce del Quieto (Mirna), il tratteggio rosso corre vicino al fiume. Segna il margine meridionale dell’ex Territorio Libero. Sia a nord sia a sud di questo tratto, nel 1959 amministrava la Jugoslavia."},
    {id:"cartiglio", label:"Il cartiglio", file:"assets/trieste-1959-cartiglio.webp", small:"assets/trieste-1959-cartiglio-768.webp", width:1500, height:1473,
      alt:"Titolo e nota in inglese che spiegano l’uso della carta per le quote di immigrazione negli Stati Uniti.",
      caption:"La nota in inglese serviva agli uffici statunitensi dell’immigrazione. Se una persona straniera chiedeva di immigrare negli Stati Uniti ed era nata nell’ex Territorio Libero, il luogo di nascita determinava la quota. Per una località allora amministrata dall’Italia si applicava la quota italiana, per una amministrata dalla Jugoslavia quella jugoslava."}
  ]
};

const satelliteMap = {
  src: "assets/adriatico-atlante.webp",
  small: "assets/adriatico-atlante-mobile.webp",
  width: 1600,
  height: 1840,
  alt: "Veduta satellitare dell’Adriatico orientale, con l’Istria, le isole del Quarnaro e l’arcipelago davanti a Zara.",
  caption: "La costa nel mosaico Sentinel-2 del 2025. Seguila dal golfo di Trieste fino a Zara, passando per l’Istria e le isole del Quarnaro. Ogni nome apre la storia del luogo.",
  credit: "EOxCloudless",
  url: "https://cloudless.eox.at/",
  licenseUrl: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
  licenseText: "CC BY-NC-SA 4.0",
  spots: [
    {id:"gorizia",label:"Gorizia",x:25.401,y:5.973,lx:22,ly:7.5,align:"end"},
    {id:"borovnica",label:"Borovnica",x:54.522,y:7.574,lx:60,ly:6,align:"start"},
    {id:"trieste",label:"Trieste",x:31.071,y:20.609,lx:38,ly:18,align:"start"},
    {id:"capodistria",label:"Capodistria",x:29.185,y:25.552,lx:32,ly:28,align:"end"},
    {id:"istria",label:"Labinci",x:27.656,y:37.744,lx:24,ly:45,align:"end"},
    {id:"pisino",label:"Pisino",x:37.333,y:40.856,lx:30.5,ly:46,align:"start"},
    {id:"pedena",label:"Pedena",x:42,y:42.471,lx:57,ly:41,align:"start"},
    {id:"albona",label:"Albona",x:44.789,y:47.553,lx:48,ly:49,align:"start"},
    {id:"pola",label:"Pola",x:33.923,y:58.472,lx:28,ly:60,align:"end"},
    {id:"fiume",label:"Fiume",x:58,y:36.167,lx:64,ly:34,align:"start"},
    {id:"arbe",label:"Kampor",x:68.411,y:62.154,lx:73,ly:64,align:"start"},
    {id:"zara",label:"Zara",x:89.006,y:94.501,lx:85,ly:92,align:"end"},
    {id:"monfalcone",label:"Monfalcone",x:19.653,y:13.093,lx:15.5,ly:17,align:"end",hideLabelMobile:true},
    {id:"isola",label:"Isola / Izola",x:25.819,y:26.05,lx:32,ly:38,align:"start",hideLabelMobile:true},
    {id:"lipa",label:"Lipa · museo",x:52.173,y:29.533,lx:62,ly:19,align:"start",manifestId:"lipa-memorial"},
    {id:"jurandvor",label:"Jurandvor",ariaLabel:"Jurandvor · chiesa Sv. Lucija",x:69.525,y:53.217,lx:74,ly:48,align:"start"}
  ]
};

const storyGulfMap = {
  src:"assets/golfo-storie.webp", small:"assets/golfo-storie-mobile.webp", width:1200, height:1116,
  alt:"Veduta satellitare del golfo di Trieste, da Gorizia e Monfalcone a Trieste, Capodistria e Isola. Nord in alto.",
  bounds:{west:13.12,south:45.42,east:14.06,north:46.03},
  spots:[
    {id:"gorizia",label:"Gorizia",lon:13.62381075,lat:45.94329995,lx:47,ly:10,align:"end"},
    {id:"monfalcone",label:"Monfalcone",lon:13.53292,lat:45.80463,lx:35,ly:35,align:"end"},
    {id:"trieste",label:"Trieste",lon:13.7685138889,lat:45.6493166667,lx:74,ly:56,align:"start"},
    {id:"capodistria",label:"Capodistria",lon:13.7296,lat:45.54694,lx:68,ly:75,align:"start"},
    {id:"isola",label:"Isola / Izola",lon:13.66014628,lat:45.53661379,lx:51,ly:88,align:"end"}
  ]
};

function storyGulfPosition(spot) {
  return storyPosition(spot,storyGulfMap.bounds);
}

const storyRegionalMap = {
  src:"assets/istria-quarnaro-eox-2025.jpg", small:"assets/istria-quarnaro-eox-2025-750.webp", width:1280, height:1200,
  alt:"Mosaico satellitare dell’Istria e del Quarnaro, con Labinci, Pisino, Pola, Albona, Fiume, Lipa, Kampor e Jurandvor. Nord in alto.",
  bounds:{west:13.5382088,south:44.690395,east:14.8634601,north:45.5669201},
  attribution:"EOxCloudless https://cloudless.eox.at by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2025)",
  licenseUrl:"https://creativecommons.org/licenses/by-nc-sa/4.0/", licenseText:"CC BY-NC-SA 4.0",
  spots:[
    {id:"istria",label:"Labinci",lon:13.6913889,lat:45.2975,lx:4,ly:27,align:"start",mobile:{lx:4,ly:19,align:"start"}},
    {id:"pisino",label:"Pisino",lon:13.93945,lat:45.23917,lx:22,ly:46,align:"end",mobile:{lx:4,ly:31,align:"start"}},
    {id:"pedena",label:"Pedena",lon:14.05,lat:45.2,lx:58,ly:37,align:"start",mobile:{lx:96,ly:55,align:"end"}},
    {id:"albona",label:"Albona",lon:14.11972,lat:45.095,lx:52,ly:58,align:"start",mobile:{lx:4,ly:55,align:"start"}},
    {id:"pola",label:"Pola",lon:13.84806,lat:44.86833,lx:15,ly:87,align:"end",mobile:{lx:4,ly:79,align:"start"}},
    {id:"lipa",label:"Lipa · museo",lon:14.30432,lat:45.46647,lx:63,ly:8,align:"start",manifestId:"lipa-memorial",mobile:{lx:4,ly:7,align:"start"}},
    {id:"fiume",label:"Fiume",lon:14.44241,lat:45.32673,lx:77,ly:23,align:"start",mobile:{lx:96,ly:43,align:"end"}},
    {id:"jurandvor",label:"Jurandvor · Sv. Lucija",lon:14.73812,lat:44.97774,lx:96,ly:69,align:"end",mobile:{lx:96,ly:67,align:"end"}},
    {id:"arbe",label:"Kampor",lon:14.71028,lat:44.79222,lx:95,ly:93,align:"end",mobile:{lx:96,ly:91,align:"end"}}
  ]
};

function storyPosition(spot,bounds) {
  const radius = 6378137;
  const project = (lon,lat) => [radius*lon*Math.PI/180,
    radius*Math.log(Math.tan(Math.PI/4 + Math.max(-85.05112878,Math.min(85.05112878,lat))*Math.PI/360))];
  const [west,south] = project(bounds.west,bounds.south);
  const [east,north] = project(bounds.east,bounds.north);
  const [x,y] = project(spot.lon,spot.lat);
  return {x:(x-west)/(east-west)*100,y:(north-y)/(north-south)*100};
}

function satelliteCredit() {
  return 'EOxCloudless <a href="' + satelliteMap.url + '">https://cloudless.eox.at</a> by ' +
    '<a href="https://eox.at/">EOX IT Services GmbH</a> (Contains modified Copernicus Sentinel data 2025) · ' +
    externalLink(satelliteMap.licenseUrl,satelliteMap.licenseText);
}

sources.sheetTrieste = {
  title: "Areas of Italian and Yugoslav administration in the former free territory of Trieste",
  by: historicalMap.by, date: historicalMap.date,
  origin: "Princeton University Library, collezione cartografica. Base dell’Army Map Service del 1946, dai fogli 40A, 53A e 65A della serie GSGS 4164.",
  url: historicalMap.catalog, link: "Scheda della carta a Princeton",
  alternate: {url:"https://geodiscovery.uwm.edu/catalog/princeton-dcwp988z99v",label:"Scheda cartografica in AGSL GeoDiscovery"}
};
sources.satelliteAdriatic = {
  title: "L’Adriatico orientale nelle immagini Sentinel-2",
  by: "Copernicus Sentinel-2 · EOX IT Services GmbH", date: "2025",
  origin: "Ritaglio del mosaico Sentinel-2 cloudless. I punti di consultazione sono aggiunti dall’atlante.",
  url: satelliteMap.url, link: "Il mosaico e i suoi dati"
};
sources.londonMap = {
  title: "Allegato I al Memorandum di Londra. Carta delle aree di amministrazione civile",
  by: "Siglata da Italia, Jugoslavia, Regno Unito e Stati Uniti. Base cartografica dell’U.S. Army Map Service.", date: "5 ottobre 1954",
  origin: "Tavola di Londra in scala 1:25.000, pubblicata nella United Nations Treaty Series, vol. 235, fra le pagine 120 e 121. Una nota indica come preliminare il tracciato del confine esterno fra Jugoslavia e Territorio Libero.",
  url: "https://treaties.un.org/doc/Treaties/1956/04/19560425%2009-09%20AM/I-3297-vol-235-map-.color.pdf",
  link: "Carta dell’Allegato I (PDF)",
  alternate: {url:"https://tile.loc.gov/storage-services/service/ll/lltreaties/lltreaties-5-3/lltreaties-5-3.pdf#page=49",label:"Esemplare della Library of Congress (PDF, tavola a p. 49 del file)"}
};

plates.historicSheet = {
  title: "La tavola completa · " + historicalMap.date, src: historicalMap.full,
  width: historicalMap.width, height: historicalMap.height, alt: historicalMap.alt,
  caption: historicalMap.introduction, credit: historicalMap.by + " · Princeton University Library",
  url: historicalMap.catalog, nativeZoom: true, center: [.59, .39]
};
for (const view of historicalMap.views) {
  plates["map-" + view.id] = {
    title: view.label + " · " + historicalMap.date, src: view.file,
    width: view.width, height: view.height, alt: view.alt, caption: view.caption,
    credit: plates.historicSheet.credit, url: historicalMap.catalog, nativeZoom: true
  };
}
plates.atlas = {
  title: "L’Adriatico orientale dal satellite", src: satelliteMap.src,
  width: satelliteMap.width, height: satelliteMap.height, alt: satelliteMap.alt,
  caption: satelliteMap.caption, credit: satelliteMap.credit, url: satelliteMap.url,
  license: {url:satelliteMap.licenseUrl, label:satelliteMap.licenseText}, nativeZoom:true
};

function mapNavigation(view) {
  const tabs = [
    ["sheet", "carta", "Trieste 1959"],
    ["coronelli", "carta/1688", "Adriatico 1688"],
    ["furlanetto", "carta/1784", "Furlanetto 1784"],
    ["comparison", "carta/confronto", "Confronto"],
    ["places", "carta/luoghi", "Dal satellite"],
    ["years", "carta/1947", "1945–1954"]
  ];
  return '<nav class="map-navigation" aria-label="Sezioni della cartografia">' +
    tabs.map(([key,route,label]) => '<a href="#' + route + '"' +
      (view === key ? ' aria-current="page"' : '') + '>' + label + '</a>').join("") + '</nav>';
}

function historicalReader() {
  const controls = historicalMap.views.map((view,i) =>
    '<button type="button" data-map-detail="' + view.id + '" aria-pressed="' + (i===0) +
    '" aria-controls="map-detail-content">' + view.label + '</button>').join("");
  return '<section class="historical-reader" aria-labelledby="historical-title">' +
    '<header class="map-intro"><div><p class="map-byline">' + historicalMap.date + ' · ' + historicalMap.by +
    '</p><h2 id="historical-title">' + historicalMap.title +
    '</h2></div><p>' + historicalMap.introduction + '</p></header>' +
    '<div class="detail-choices" role="group" aria-label="Particolari della carta"><h3>Dettagli della tavola</h3>' + controls + '</div>' +
    '<div id="map-detail-content" class="map-detail-content" aria-live="polite"></div>' +
    '<div class="map-source-row"><p>' + historicalMap.sourceNote + ' ' + externalLink(historicalMap.catalog,"Scheda originale") + '</p>' +
    '<button type="button" class="text-action" data-open-plate="historicSheet" aria-haspopup="dialog">' +
    icon("focus") + 'Tavola completa</button>' + externalLink(historicalMap.original,"Scansione originale (20 MB)") + '</div>' +
    '<aside class="map-context"><h3>Il documento del 1954</h3><p>Il dettaglio di Trieste e Muggia si può confrontare con la carta in scala 1:25.000 siglata a Londra cinque anni prima. Il paragrafo 3 del Memorandum affidava a una commissione il compito di precisare la linea fra le due amministrazioni.</p>' +
    externalLink(sources.londonMap.url,sources.londonMap.link) + '</aside></section>';
}

function showMapDetail(id) {
  const detail = historicalMap.views.find(item => item.id === id);
  if (!detail) return;
  main.querySelectorAll("[data-map-detail]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.mapDetail === id));
  });
  const result = main.querySelector("#map-detail-content");
  result.innerHTML = '<figure class="historical-window"><button type="button" class="map-detail-photo" data-open-plate="map-' +
    detail.id + '" aria-haspopup="dialog" aria-label="Ingrandisci il dettaglio ' + escapeText(detail.label) + '">' +
    '<img src="' + detail.file + '" srcset="' + detail.small + ' 768w, ' + detail.file + ' ' + detail.width +
    'w" sizes="(max-width:760px) 100vw, (max-width:1280px) 72vw, 60rem" width="' + detail.width + '" height="' + detail.height + '" alt="' +
    escapeText(detail.alt) + '"><span>' + icon("focus") + ' Ingrandisci</span></button><figcaption>' +
    escapeText(detail.caption) + '</figcaption></figure>';
}

function satelliteLabels(focus) {
  const lines = satelliteMap.spots.map(spot =>
    '<line x1="' + spot.x*10 + '" y1="' + spot.y*10 + '" x2="' + spot.lx*10 + '" y2="' + spot.ly*10 +
    '" vector-effect="non-scaling-stroke"/>').join("");
  const names = satelliteMap.spots.map(spot =>
    '<span class="map-dot" aria-hidden="true" style="left:' + spot.x + '%;top:' + spot.y + '%"></span>' +
    '<a class="map-place-name align-' + spot.align + (focus === spot.id ? ' is-selected' : '') + (spot.hideLabelMobile ? ' mobile-label-hidden' : '') +
    '" style="left:' + spot.lx + '%;top:' + spot.ly + '%" href="#luoghi/' + spot.id +
    '" aria-label="' + escapeText(spot.ariaLabel || places[spot.id]?.name || storyPlaces[spot.id]?.label || spot.label) + '">' + spot.label + '</a>').join("");
  return '<svg class="map-leaders" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">' +
    lines + '</svg>' + names;
}

function satelliteReader(focus) {
  const place = Object.hasOwn(places, focus) ? places[focus] : null;
  const list = satelliteMap.spots.map(spot => '<li><a href="#luoghi/' + spot.id + '">' +
    escapeText(places[spot.id]?.name || storyPlaces[spot.id]?.label || spot.label) + icon("right") + '</a></li>').join("");
  return '<section aria-labelledby="satellite-title"><header class="map-intro"><div><p class="map-byline">Sentinel-2 · Adriatico orientale</p>' +
    '<h2 id="satellite-title">Dall’Isonzo alle isole dalmate</h2></div><p>' + satelliteMap.caption +
    '</p></header><div class="satellite-reader"><figure><div class="satellite-image"><img src="' + satelliteMap.src +
    '" srcset="' + satelliteMap.small + ' 840w, ' + satelliteMap.src + ' ' + satelliteMap.width +
    'w" sizes="(max-width: 760px) 100vw, 65vw" width="' + satelliteMap.width + '" height="' + satelliteMap.height +
    '" alt="' + satelliteMap.alt + '"><div class="satellite-labels">' + satelliteLabels(focus) +
    '</div></div><figcaption class="satellite-credit">' + satelliteCredit() +
    '</figcaption></figure><aside class="satellite-index">' +
    (place ? '<p class="map-byline">Luogo selezionato</p><h3>' + escapeText(place.name) +
    '</h3><p>' + escapeText(place.intro) + '</p><a class="text-action" href="#luoghi/' + focus + '">Leggi la scheda ' + icon("right") + '</a>' : '') +
    '<h3>Luoghi da esplorare</h3><ul>' + list + '</ul><button type="button" class="text-action" data-open-plate="atlas" aria-haspopup="dialog">' +
    icon("focus") + 'Ingrandisci la veduta</button></aside></div></section>';
}

function readYear(index, updateAddress) {
  const snap = borderSnapshots[index];
  main.querySelectorAll("[data-map-year]").forEach(button =>
    button.setAttribute("aria-pressed", String(Number(button.dataset.mapYear) === index)));
  const reading = main.querySelector("#border-reading");
  reading.innerHTML = '<h3>' + snap.title + '</h3><p>' + snap.text + '</p><dl>' +
    snap.entries.map(([id,text])=>'<div><dt><a href="#luoghi/' + id + '">' +
      places[id].name + '</a></dt><dd>' + text + '</dd></div>').join("") +
    '</dl>' + sourceLinks(snap.year === "1954" ? [...snap.refs,"londonMap"] : snap.refs) + '<a class="text-action" href="#atlante/trattati">Il Territorio Libero e Osimo ' + icon("right") + '</a>';
  if (updateAddress) {
    const route = "carta/" + snap.year;
    try {
      history.replaceState(null,"","#"+route);
      currentRoute = route;
    } catch {}
  }
}

function cityComparison() {
  return '<section class="boundaries map-comparison" aria-labelledby="border-title"><h2 id="border-title" tabindex="-1">Cinque città fra il 1945 e il 1954</h2>' +
    '<p>Scegli un anno per confrontare chi amministrava Trieste, Gorizia, Capodistria, Pola e Fiume.</p>' +
    '<div class="view-switch" role="group" aria-label="Anno del confronto">' +
    borderSnapshots.map((snap,i)=>'<button type="button" data-map-year="' + i + '" aria-controls="border-reading" aria-pressed="false">' +
      snap.year + '</button>').join("") + '</div><div id="border-reading" aria-live="polite"></div></section>';
}

function mapPage(section, focus) {
  const yearIndex = borderSnapshots.findIndex(snap => snap.year === section);
  const view = yearIndex >= 0 ? "years" : section === "luoghi" ? "places" : "sheet";
  const content = view === "years" ? cityComparison() : view === "places" ? satelliteReader(focus) : historicalReader();
  main.innerHTML = '<div class="wrap inner-page map-page"><nav class="crumbs" aria-label="Posizione"><a href="#inizio">Atlante</a>' +
    '<span aria-hidden="true">/</span><span aria-current="page">Cartografia</span></nav>' +
    '<header class="map-heading"><h1 tabindex="-1">Il confine sulla carta</h1></header>' +
    mapNavigation(view) + content + '</div>';
  if (view === "sheet") {
    showMapDetail(historicalMap.views[0].id);
    main.querySelectorAll("[data-map-detail]").forEach(button => {
      button.addEventListener("click", () => showMapDetail(button.dataset.mapDetail));
    });
  } else if (view === "years") {
    readYear(yearIndex, false);
    main.querySelectorAll("[data-map-year]").forEach(button => {
      button.addEventListener("click", () => readYear(Number(button.dataset.mapYear), true));
    });
  }
}
