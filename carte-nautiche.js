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
    links:[["vite/simone-assemani","Un’offerta di lavoro nel porto di Trieste, 1783"],["atlante/porti","Le istituzioni delle città portuali"]]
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
    <img src="${plate.src}" srcset="assets/coronelli-${id}-mobile.webp ${view.smallWidth}w, ${plate.src} ${plate.width}w" sizes="(max-width:760px) 100vw, 66vw" width="${plate.width}" height="${plate.height}" alt="${escapeText(plate.alt)}"><span>${icon("focus")} Ingrandisci</span></button>
    <figcaption>${plateCredit(plate)}</figcaption></figure>
    <section class="nautical-note"><h2>${escapeText(view.title)}</h2><p>${escapeText(view.caption)}</p>
    <h3>Segui questi luoghi</h3>${entryLinks(view.links)}</section></div>
    <details class="reading-detail person-bibliography"><summary><span>Provenienza e datazione della carta</span>${icon("plus")}</summary><div>${recordCard("coronelli1688")}</div></details>
    </article>`;
  return requested && Object.hasOwn(coronelliViews,requested) ? "coronelli-view-"+id : null;
}
