"use strict";

const harbourCard = {
  front:"https://commons.wikimedia.org/wiki/File:Trieste,_Panorama_della_Riva_e_Porto,_Fronte.jpg",
  back:"https://commons.wikimedia.org/wiki/File:Trieste,_Panorama_della_Riva_e_Porto,_Retro.jpg"
};
sources["porto-cartolina"] = {
  title:"Trieste – Panorama della Riva e Porto", by:"Archiv Riemann · Wikimedia Commons", date:"Prima del 1926",
  origin:"Le schede dell’Archiv Riemann su Wikimedia Commons associano alla stessa cartolina una veduta del Molo dei Bersaglieri e un verso a stampa. Il fotografo è ignoto.",
  url:harbourCard.front, link:"Apri la scheda della cartolina"
};
plates.portoFronte = {
  title:"Il porto di Trieste sul fronte", src:"assets/trieste-molo-fronte.webp", width:1620, height:1075,
  alt:"Navi ormeggiate al molo, persone sulla banchina e magazzini davanti alla città.",
  caption:"Sul margine inferiore si leggono il numero 3015 e il titolo della veduta.",
  sourceId:"porto-cartolina", url:harbourCard.front, credit:"Archiv Riemann · Wikimedia Commons",
  license:{url:"https://creativecommons.org/publicdomain/mark/1.0/",label:"Pubblico dominio"}
};
plates.portoRetro = {
  title:"Il verso della cartolina", src:"assets/trieste-molo-retro.webp", width:1624, height:1090,
  alt:"Il verso con righe per l’indirizzo, spazio per il francobollo e un’indicazione di stampa bilingue.",
  caption:"La dicitura verticale indica il paese di stampa in francese e in inglese. I campi per l’indirizzo e il francobollo sono vuoti.",
  sourceId:"porto-cartolina", url:harbourCard.back, credit:"Archiv Riemann · Wikimedia Commons",
  license:{url:"https://creativecommons.org/publicdomain/mark/1.0/",label:"Pubblico dominio"}
};

const visualDocuments = [
  {
    id:"trieste-cartolina-porto", title:"Una cartolina del porto, sui due lati", date:"Prima del 1926",
    plates:["portoFronte","portoRetro"], viewLabels:["Fronte","Retro"], sourceId:"porto-cartolina", topic:"Fotografie storiche",
    note:"Il fronte mostra le navi e i magazzini al Molo dei Bersaglieri. Sul verso, la scritta di tipografia consente di stabilire il paese di stampa. Per datare una spedizione servirebbe un altro indizio, come un annullo postale.",
    related:[{href:"studi/porti/index.html",label:"Porti e lazzaretti"},{href:"#luoghi/trieste",label:"Trieste"}],
    rightsNote:"Collezione Archiv Riemann. Wikimedia Commons indica entrambe le immagini come opere in pubblico dominio."
  },
  ...researchDocuments,
  ...adriaticStudyDocuments,
  ...stampaDocumentEntries,
  ...carsoDocumentEntries,
  {
    id:"vergarolla-nomi-arena",title:"Francesco, Maria e Sergio nell’elenco di Lino Vivoda",date:"30 agosto 2009",
    plates:["vivodaArena"],sourceId:"vivoda-arena-elenco",topic:"Giornali e libri",
    note:"L’Arena di Pola riprese l’elenco che Lino Vivoda aveva pubblicato nel suo libro del 1989. Nelle ultime righe Francesco Toniolo e Maria Novak in Toniolo precedono Sergio Vivoda. Nel libro Lino spiegava il legame dei due coniugi con suo fratello.",
    related:[{href:"#vite/lino-sergio-vivoda",label:"Il racconto di Lino e l’identificazione dei padrini"},{href:"dossier/vergarolla/index.html#nomi",label:"Come si ricostruiscono i nomi delle vittime"}],
    rightsNote:"L’Arena di Pola, CC BY 4.0. Ritaglio della colonna «Le vittime di Vergarolla», p. 2."
  },
  {
    id:"vivoda-riconoscimento",title:"Lino e Sergio Vivoda nel decreto",date:"30 novembre 2012",
    plates:["vivodaRow","vivodaPage"],viewLabels:["La riga dei Vivoda","La pagina intera"],sourceId:"vivoda-decreto",topic:"Atti e lettere",
    note:"A pagina 4 dell’elenco la riga dei Vivoda attraversa tre colonne. La prima nomina chi riceve il riconoscimento, quella centrale specifica il grado di parentela, l’ultima identifica la vittima. Puoi passare dal particolare alla pagina intera.",
    related:[{href:"#vite/lino-sergio-vivoda",label:"Il ricordo di Lino e la vita di Sergio"},{href:"dossier/vergarolla/index.html#famiglia-vivoda",label:"La famiglia nel dossier su Vergarolla"}],
    rightsNote:"Testo di atto ufficiale dello Stato italiano, art. 5 della legge 633/1941. Particolare e riproduzione integrale della quarta pagina dell’elenco."
  },
  {
    id:"campagnuzza-piazza-fiume",title:"Piazza Fiume nel villaggio di Campagnuzza",date:"26 dicembre 2024",
    plates:["campagnuzzaSquare"],sourceId:"campagnuzza-piazza",topic:"Ritratti e luoghi",
    note:"Erardo Galbi ha fotografato la piazza nel quartiere costruito a partire dal dopoguerra. I prati, gli alberi adulti e le abitazioni appartengono al paesaggio del 2024.",
    related:[{href:"#vite/brunetta-sirotti",label:"La casa e il quartiere di Brunetta Sirotti"},{href:"#letture/campagnuzza-case-e-parrocchia",label:"Le case e la prima cappella"}],
    rightsNote:"Erardo Galbi, opera propria, CC BY-SA 4.0. Fotografia ridimensionata integralmente, con la stessa licenza."
  },
  {
    id:"campagnuzza-parrocchia",title:"Il riconoscimento civile della parrocchia",date:"21 marzo 1956",
    plates:["campagnuzzaDecree"],sourceId:"campagnuzza-atto",topic:"Atti e lettere",
    note:"Il testo distingue il decreto della diocesi dal successivo riconoscimento statale. Nel frattempo don Manzin celebrava già le funzioni in un edificio provvisorio.",
    related:[{href:"#vite/luciano-manzin",label:"Le cronache di Luciano Manzin"},{href:"#letture/campagnuzza-case-e-parrocchia",label:"Le date del quartiere"}],
    rightsNote:"Gazzetta Ufficiale della Repubblica Italiana, riproduzione non autentica e gratuita del decreto n. 339. Sul sito della Gazzetta è disponibile l’intero fascicolo."
  },
  {
    id:"pasquinelli-camera-1960",title:"Il governo italiano risponde sul caso Pasquinelli",date:"2 dicembre 1960",
    plates:["pasquinelliChamber"],sourceId:"pasquinelli-camera",topic:"Atti e lettere",
    note:"Il ritaglio inizia con il nome del sottosegretario Dominedò. Nel resoconto della seduta si può risalire all’interrogazione dei deputati e leggere come Dominedò distingueva fra l’assenza di una domanda e l’opposizione alla grazia.",
    related:[{href:"#vite/maria-pasquinelli",label:"Maria Pasquinelli e Robert de Winton"}],
    rightsNote:"Testo di atto ufficiale della Camera dei deputati, art. 5 della legge 633/1941. Particolare della pagina 18077."
  },
  {
    id:"berdini-riconoscimento", title:"Quattro nomi della famiglia Berdini", date:"25 gennaio 2017 · allegato al decreto",
    plates:["berdiniDecreto"],sourceId:"berdini-decreto",topic:"Atti e lettere",
    note:"A pagina 2 l’elenco indica Giuseppe come «nipote» di Amalia, figlio di Emilio e Ornella e fratello di Luciana. Per Ornella registra il cognome Mihaljevich. L’atto è del 2017, oltre settant’anni dopo la strage.",
    related:[{href:"#vite/giuseppe-berdini",label:"La storia di Giuseppe Berdini"},{href:"#letture/vergarolla-barca-pontile",label:"Vergarolla dalla barca e dal pontile"}],
    rightsNote:"Testo di atto ufficiale dello Stato italiano, art. 5 della legge 633/1941. Riproduzione di un particolare della pagina."
  },
  {
    id:"coronelli-1688", title:"La carta del Golfo di Venezia di Coronelli", date:"1688",
    plates:["coronelliIntero"], sourceId:"coronelli1688", topic:"Carte geografiche",
    note:"Il foglio inquadra l’Adriatico prima delle biografie moderne dell’atlante. Il dettaglio istriano e il cartiglio si possono confrontare nel percorso dedicato alla carta.",
    related:[{href:"#carta/1688",label:"Apri la carta e i suoi particolari"}],
    rightsNote:"Attribuzione a Vincenzo Maria Coronelli e David Rumsey Map Collection, David Rumsey Map Center, Stanford University Libraries. CC BY-NC-SA 3.0."
  },
  {
    id:"furlanetto-1784", title:"La carta marittima di Lodovico Furlanetto", date:"1784 · Venezia",
    plates:["furlanettoWhole"], sourceId:"furlanetto1784", topic:"Carte geografiche",
    note:"Foglio recto della carta marittima di Lodovico Furlanetto, incisa da Andrea Fornari e datata 1784. Il disegno registra coste, porti, isole e sondaggi; il cartiglio nomina Corfù, Ceffalonia, S. Maura e Zante.",
    related:[{href:"#carta/1784",label:"Apri le cinque inquadrature della carta"},{href:"#carta/confronto",label:"Confronta Coronelli e Furlanetto"},{href:"#atlante/porti",label:"Leggi il periodo dei porti"}],
    rightsNote:"Riuso non commerciale secondo le condizioni di Gallica, con la menzione «Source gallica.bnf.fr / Bibliothèque nationale de France». Il riuso commerciale richiede una licenza BnF."
  },
  {
    id:"morpurgo-1890", title:"Rachel Morpurgo nelle pagine di Ugav Rachel", date:"1890 · pubblicazione",
    plates:["morpurgo1890"], sourceId:"morpurgo-ritratto", topic:"Ritratti e luoghi",
    note:"Il ritratto ovale compare nell’edizione postuma di Ugav Rachel, che riunisce le poesie e le lettere dell’autrice triestina.",
    related:[{href:"#vite/rachel-morpurgo",label:"Il sonetto e le lettere di Rachel Morpurgo"}],
    rightsNote:"Ritratto riprodotto in Ugav Rachel. Wikimedia Commons indica il Public Domain Mark 1.0."
  },
  {
    id:"mandic-1889", title:"Il ritratto di Matko Mandić sulla stampa illustrata", date:"15 giugno 1889 · Dom i Sviet",
    plates:["mandic1889"], sourceId:"mandic-ritratto", topic:"Ritratti e luoghi",
    note:"Theodor Mayerhofer disegnò il ritratto pubblicato da Dom i Sviet a pagina 191. In quegli anni Mandić dirigeva a Trieste il giornale croato Naša sloga.",
    related:[{href:"#vite/matko-mandic",label:"Il giornale di Mandić e il ginnasio di Pisino"}],
    rightsNote:"Theodor Mayerhofer, Dom i Sviet, n. 12, 1889. Wikimedia Commons indica il Public Domain Mark 1.0."
  },
  {
    id:"vergarolla-cippo", title:"Il cippo di Vergarolla a Pola", date:"7 agosto 2016 · fotografia",
    plates:["vergarollaCippo"], sourceId:"vergarolla-cippo", topic:"Ritratti e luoghi",
    note:"Il cippo vicino alla cattedrale di Pola porta il nome di Vergarola e la data del 18 agosto 1946. La fotografia fu scattata settant’anni dopo la strage che Claudio Bronzin racconta nella sua testimonianza.",
    related:[{href:"#vite/claudio-bronzin",label:"La testimonianza di Claudio Bronzin"},{href:"#vite/giuseppe-berdini",label:"Il ritorno di Giuseppe Berdini a Pola"}],
    rightsNote:"Diabrotico, Wikimedia Commons, CC BY-SA 4.0."
  },
  {
    id:"slovenka-1897", title:"La prima pagina del primo numero di Slovenka", date:"2 gennaio 1897 · Trieste",
    plates:["slovenkaOpening"], sourceId:"dlib-slovenka", topic:"Giornali e libri",
    note:"La testata dichiara il giornale dedicato alle donne slovene. La nota in fondo alla pagina lo presenta come supplemento di Edinost.",
    related:[{href:"#vite/marica-nadlisek-bartol",label:"La storia di Marica Nadlišek Bartol"}],
    rightsNote:"Public Domain Mark 1.0 indicato per il fascicolo dalla Digitalna knjižnica Slovenije."
  },
  {
    id:"wagna-frontespizio-1915", title:"Il frontespizio del volume su Wagna", date:"Dicembre 1915 · Graz",
    plates:["wagnaTitle"], sourceId:"haimel-wagna-1915", topic:"Giornali e libri",
    note:"Il volume di Franz Haimel racconta il campo profughi di Wagna e presenta anche la vicina città romana di Flavia Solva.",
    related:[{href:"#vite/maria-hofer",label:"La storia di Maria Hofer"}],
    rightsNote:"Public Domain Mark 1.0. La Wienbibliothek rende il volume liberamente scaricabile e chiede la citazione della fonte e dell’istituzione."
  },
  {
    id:"wagna-ingresso-1915", title:"L’ingresso del campo di Wagna", date:"Dicembre 1915 · pubblicazione",
    plates:["wagnaIngress"], sourceId:"wagna-ingresso", topic:"Fotografie storiche",
    note:"La fotografia occupa la prima tavola del volume di Haimel. La data riguarda l’edizione che la pubblicò. Le persone nell’immagine non sono identificate.",
    related:[{href:"#vite/maria-hofer",label:"La storia di Maria Hofer"}],
    rightsNote:"Public Domain Mark 1.0 indicato dalla Wienbibliothek per il volume digitalizzato."
  },
  {
    id:"martinuzzi-lapide", title:"La lapide bilingue sulla casa natale di Martinuzzi", date:"24 luglio 2021 · fotografia",
    plates:["martinuzziPlaque"], sourceId:"martinuzzi-labin-plaque", topic:"Ritratti e luoghi",
    note:"La data è quella in cui Janjko fotografò la lapide. L’iscrizione italiana e croata la ricorda come maestra e rivoluzionaria e nomina Marx ed Engels.",
    related:[{href:"#vite/giuseppina-martinuzzi",label:"La storia di Giuseppina Martinuzzi"}],
    rightsNote:"Janjko, CC BY-SA 4.0."
  },
  {
    id:"schalek-ritratto", title:"Alice Schalek nel ritratto di Franz Löwy", date:"Circa 1930",
    plates:["schalekPortrait"], sourceId:"schalekPortrait", topic:"Ritratti e luoghi",
    note:"Il ritratto proviene dalla Österreichische Nationalbibliothek. È posteriore di circa quattordici anni alle lettere di Schalek dal fronte dell’Isonzo.",
    related:[{href:"#vite/alice-schalek",label:"La storia di Alice Schalek"}],
    rightsNote:"Public Domain Mark 1.0. Fotografia di Franz Löwy; Österreichische Nationalbibliothek, 10E886A1."
  },
  {
    id:"pahor-ritratto-2015", title:"Boris Pahor nel ritratto di Claude Truong-Ngoc", date:"20 giugno 2015",
    plates:["borisPortrait"], sourceId:"borisPortrait", topic:"Ritratti e luoghi",
    note:"Il fotografo data lo scatto al 20 giugno 2015. L’immagine accompagna la storia del Narodni dom e del suo incendio del 1920.",
    related:[{href:"#vite/boris-pahor",label:"La storia di Boris Pahor"}],
    rightsNote:"© Claude Truong-Ngoc / Wikimedia Commons, CC BY-SA 3.0. L’autore chiede di essere informato dell’uso fuori da Wikimedia."
  },
  {
    id:"missoni-ritratto-1990", title:"Ottavio Missoni al tavolo di lavoro", date:"1990 · Sumirago",
    plates:["missoniPortrait"], sourceId:"missoniPortrait", topic:"Ritratti e luoghi",
    note:"Giuseppe Pino fotografò Missoni nel suo studio. Il ritratto documenta il lavoro dello stilista molti anni dopo la sua partenza da Zara.",
    related:[{href:"#vite/ottavio-missoni",label:"La storia di Ottavio Missoni"}],
    rightsNote:"Giuseppe Pino, per concessione di Missoni S.p.A., CC BY-SA 3.0."
  },
  {
    id:"narodni-dom-1920", title:"Il Narodni dom durante l’incendio", date:"1920 · fotografia pubblicata nel 1952",
    plates:["triesteFire"], sourceId:"triesteFire", topic:"Fotografie storiche",
    note:"La fotografia mostra il palazzo in fiamme. Il fotografo è ignoto. La riproduzione consultabile proviene dal periodico Slovenski Jadran del 18 luglio 1952.",
    related:[{href:"#vite/boris-pahor",label:"La storia di Boris Pahor"}],
    rightsNote:"Wikimedia Commons indica la fotografia come pubblico dominio. La scheda rimanda alla copia digitalizzata da dLib.si."
  },
  {
    id:"transalpina-2010", title:"Il piazzale della Transalpina nel 2010", date:"16 ottobre 2010",
    plates:["square2010"], sourceId:"square2010", topic:"Fotografie storiche",
    note:"Ajznponar fotografò la stazione dal lato nord-occidentale del piazzale. Il nome Nova Gorica compare sopra l’ingresso.",
    related:[{href:"#luoghi/gorizia",label:"Gorizia e la Transalpina"}],
    rightsNote:"Ajznponar, CC BY-SA 3.0."
  },
  {
    id:"transalpina-2020", title:"La rete davanti alla stazione", date:"3 maggio 2020",
    plates:["pandemicPhoto"], sourceId:"pandemicPhoto", topic:"Fotografie storiche",
    note:"Durante la pandemia una barriera provvisoria attraversò di nuovo la piazza. La fotografia mostra gli oggetti lasciati sulla rete e la stazione sullo sfondo.",
    related:[{href:"#luoghi/gorizia",label:"Gorizia e la Transalpina"}],
    rightsNote:"Ianpoclen, CC BY-SA 4.0."
  },
  {
  "id": "micheletti-encomio-1947",
  "title": "L’encomio a Geppino Micheletti per i soccorsi a Pola",
  "date": "19 dicembre 1947 · pubblicazione",
  "plates": [
    "michelettiEncomio"
  ],
  "sourceId": "micheletti_gu_1947",
  "topic": "Atti e lettere",
  "note": "La voce del chirurgo nella rubrica delle ricompense al valor civile descrive il suo lavoro dopo l’esplosione di Vergarolla. Nel ritaglio è visibile l’intestazione della pagina 3717.",
  "related": [
    {
      "href": "#vite/geppino-micheletti",
      "label": "Il chirurgo tra Pola e Narni"
    },
    {
      "href": "#letture/vergarolla-due-testimonianze",
      "label": "Vergarolla nel ricordo di Bronzin e di Micheletti"
    }
  ],
  "rightsNote": "Gazzetta Ufficiale della Repubblica Italiana, tramite l’Istituto Poligrafico e Zecca dello Stato. Ritaglio dal PDF ufficiale. Riproduzione non autentica e gratuita."
},
  {
  "id": "micheletti-narni-1948",
  "title": "Il decreto che nomina Micheletti nella commissione di Terni",
  "date": "22 marzo 1948 · pubblicazione",
  "plates": [
    "michelettiNarni"
  ],
  "sourceId": "micheletti_gu_1948",
  "topic": "Atti e lettere",
  "note": "Fra i componenti della commissione per l’assunzione di ostetriche nei comuni della provincia compare il chirurgo che aveva soccorso i feriti di Vergarolla. L’atto permette di ritrovarlo un anno e mezzo dopo, in servizio a Narni.",
  "related": [
    {
      "href": "#vite/geppino-micheletti",
      "label": "Il lavoro di Micheletti a Narni"
    }
  ],
  "rightsNote": "Gazzetta Ufficiale della Repubblica Italiana, tramite l’Istituto Poligrafico e Zecca dello Stato. Ritaglio dal PDF ufficiale. Riproduzione non autentica e gratuita."
},
  {
    id:"trattato-1947", title:"La linea di frontiera nel Trattato di pace", date:"24 dicembre 1947 · Gazzetta Ufficiale",
    plates:["borderTreaty"], sourceId:"borderTreaty", topic:"Atti e lettere",
    note:"L’estratto dell’articolo 3, punto vi, usa il corso dell’Isonzo e la ferrovia come riferimenti per descrivere il confine presso Gorizia.",
    related:[{href:"#atlante/trattati",label:"Il periodo dei trattati"},{href:"#luoghi/gorizia",label:"Gorizia e la Transalpina"}],
    rightsNote:"Testo di un atto ufficiale. La Gazzetta Ufficiale consente la riproduzione dei testi elettronici citando la fonte e precisando che la riproduzione è non autentica e gratuita. L’estratto non sostituisce la pagina ufficiale."
  },
  {
    id:"lettera-robusti", title:"La lettera di Pino a Laura, in due pagine", date:"5 aprile 1945 · trascrizione diplomatica",
    plates:["robustiPage1","robustiPage2"], sourceId:"robusti-letter", topic:"Atti e lettere",
    note:"L’archivio di Trieste conserva una fotocopia cartacea. Il progetto Ultime lettere dell’Istituto Parri pubblica questa trascrizione diplomatica. La sede dell’autografo resta incerta.",
    related:[{href:"#vite/pino-robusti",label:"La storia di Giuseppe «Pino» Robusti"}],
    pdf:"assets/lettera-robusti-trascrizione.pdf", pdfLabel:"Scarica il PDF integrale della trascrizione (34 kB)",
    rightsNote:"Istituto nazionale Ferruccio Parri, CC BY-NC-ND 4.0. Il file riproduce la trascrizione diplomatica."
  }
];

const visualDocumentsById = Object.fromEntries(visualDocuments.map(item => [item.id,item]));
const documentBySource = Object.fromEntries(visualDocuments.map(item => [item.sourceId,item.id]));

function documentCollectionCard(item) {
  const plate = plates[item.plates[0]];
  return `<a class="document-card" href="#documenti/${item.id}" aria-labelledby="document-card-title-${item.id}">
    <img src="${escapeText(plate.previewSrc || plate.src)}" width="${plate.width}" height="${plate.height}" alt="" loading="lazy" decoding="async">
    <span class="document-card-copy"><span class="micro">${escapeText(item.date)}</span><strong id="document-card-title-${item.id}">${escapeText(item.title)}</strong><span>${escapeText(item.topic)}</span></span>
    <span class="document-card-arrow" aria-hidden="true">${icon("right")}</span>
  </a>`;
}

function documentCollectionIndex() {
  const topics = [...new Set(visualDocuments.map(item => item.topic))];
  main.innerHTML = `<div class="wrap inner-page document-collection"><nav class="crumbs" aria-label="Posizione"><a href="#inizio">Atlante</a><span aria-hidden="true">/</span><span aria-current="page">Documenti da vedere</span></nav>
    <header class="essay-head"><p class="micro overline">${visualDocuments.length} oggetti e riproduzioni</p><h1 id="documenti-title" tabindex="-1">Documenti da vedere</h1><p class="lead">Una selezione di pagine, fotografie, carte e atti già presenti nell’atlante. Ogni scheda identifica l’oggetto, indica la data e i diritti della riproduzione, e porta a una storia collegata.</p></header>
    <nav class="document-topic-nav" aria-label="Sezioni della raccolta">${topics.map(topic=>`<button type="button" data-document-topic="${sectionSlug(topic)}" aria-controls="documenti-sezione-${sectionSlug(topic)}">${escapeText(topic)}</button>`).join("")}</nav>
    ${topics.map(topic=>`<section class="document-topic" id="documenti-sezione-${sectionSlug(topic)}" aria-labelledby="documenti-topic-${sectionSlug(topic)}"><h2 id="documenti-topic-${sectionSlug(topic)}" tabindex="-1">${escapeText(topic)}</h2><div class="document-card-grid">${visualDocuments.filter(item=>item.topic===topic).map(documentCollectionCard).join("")}</div></section>`).join("")}
    <p class="document-back-link"><a class="text-action" href="#fonti">Consulta tutte le fonti e la bibliografia ${icon("right")}</a></p></div>`;
}

function documentCollectionPage(id,pageNumber=1,previousRoute="",lineId="") {
  const item = visualDocumentsById[id];
  const pageIndex = Math.max(0,Math.min(item.plates.length-1,Math.trunc(Number(pageNumber))-1 || 0));
  const plateId = item.plates[pageIndex];
  const plate = plates[plateId];
  const source = sources[item.sourceId];
  const controls = item.plates.length > 1 ? `<nav class="view-switch document-page-switch" role="group" aria-label="Viste del documento">${item.plates.map((key,index)=>`<a id="document-page-${id}-${index+1}" href="#documenti/${id}${index ? "/"+(index+1) : ""}" ${index===pageIndex?'aria-current="page"':''}>${escapeText(item.viewLabels?.[index] || "Pagina "+(index+1))}</a>`).join("")}</nav>` : "";
  const pageChanged = previousRoute.startsWith("documenti/"+id) && previousRoute !== "documenti/"+id+(pageIndex ? "/"+(pageIndex+1) : "");
  const target = pageChanged ? `document-page-${id}-${pageIndex+1}` : "documenti-title";
  const storyLinks = item.related.map(link=>`<a class="document-related-link" href="${escapeText(link.href)}">${escapeText(link.label)} ${icon("right")}</a>`).join("");
  const pageCount = item.plates.length > 1 && !item.viewLabels ? `<span class="document-page-count">Pagina ${pageIndex+1} di ${item.plates.length}</span>` : "";
  const pdf = item.pdf ? `<a class="button outline document-pdf" href="${escapeText(item.pdf)}" download>${escapeText(item.pdfLabel)} ${icon("right")}</a>` : "";
  const href = new URL("index.html#documenti/" + id + (pageIndex ? "/" + (pageIndex+1) : ""), publicSite()).href;
  const line = id === "campagnuzza-parrocchia" && Object.hasOwn(campagnuzzaLines,lineId) ? campagnuzzaLines[lineId] : null;
  const lines = id === "campagnuzza-parrocchia" ? documentLines(id,lineId,line) : "";
  const selectionURL = line ? new URL("index.html#documenti/" + id + "/1/" + lineId, publicSite()).href : href;
  const recognition = ["Fotografie storiche","Ritratti e luoghi"].includes(item.topic) ? recognitionForm(item,plate,href) : "";
  main.innerHTML = `<div class="wrap inner-page document-collection"><nav class="crumbs" aria-label="Posizione"><a href="#inizio">Atlante</a><span aria-hidden="true">/</span><a href="#documenti">Documenti da vedere</a></nav>
    <article class="document-detail" aria-labelledby="documenti-title"><header class="document-detail-head"><p class="micro overline">${escapeText(item.topic)} · ${escapeText(item.date)}</p><h1 id="documenti-title" tabindex="-1">${escapeText(item.title)}</h1>
      <p class="document-detail-note">${escapeText(item.note)}</p><div class="document-detail-related">${storyLinks}</div>${controls}</header>
      <div class="document-detail-view" id="document-detail-view">${plateFigure(plateId)}${pageCount}</div>
      ${lines}<div class="source-actions"><button type="button" class="cite-action" data-document-cite data-address="${escapeText(selectionURL)}">Copia la citazione</button></div>${recognition}
      ${pdf ? `<div class="document-pdf-wrap">${pdf}</div>` : ""}
      <details class="reading-detail document-provenance"><summary><span>Provenienza e riuso</span>${icon("plus")}</summary><div><dl><dt>Autore o ente</dt><dd ${source.localizedBy ? "data-original-names" : 'translate="no"'}>${escapeText(source.by)}</dd><dt>Data</dt><dd>${escapeText(source.date)}</dd><dt>Provenienza</dt><dd>${escapeText(source.origin)}</dd><dt>Diritti</dt><dd>${escapeText(item.rightsNote)}</dd></dl><div class="record-links">${externalLink(source.url,source.link)}${plates[plateId].license ? externalLink(plates[plateId].license.url,plates[plateId].license.label) : ""}</div></div></details>
      <nav class="document-detail-nav" aria-label="Altri documenti"><a class="text-action" href="#documenti">Tutti i documenti ${icon("right")}</a><a class="text-action" href="#fonti">Fonti e bibliografia ${icon("right")}</a></nav>
    </article></div>`;
  if (line) {
    const marker = document.createElement("span");
    marker.className = "document-line-marker";
    marker.style.top = line.top + "%";
    marker.style.height = line.height + "%";
    marker.setAttribute("aria-hidden","true");
    main.querySelector(".document-detail-view .plate-image").append(marker);
  }
  return line ? "source-line-" + lineId : target;
}

document.addEventListener("click",event=>{
  const control=event.target.closest("[data-document-topic]");
  if(!control)return;
  const section=document.getElementById("documenti-sezione-"+control.dataset.documentTopic);
  const heading=section?.querySelector("h2");
  if(!heading)return;
  event.preventDefault();
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
});


// Coordinates refer to the displayed crop of Gazzetta Ufficiale no. 112, p. 1602.
const campagnuzzaLines = {
  titolo:{label:"Il riconoscimento civile",top:13.6,height:17.2,quote:"Riconoscimento, agli effetti civili, dell’erezione della parrocchia"},
  decreti:{label:"Le date dei decreti diocesani",top:48.2,height:16.5,quote:"20 giugno 1954, integrato con altro decreto dell’8 novembre 1955"},
  registro:{label:"La registrazione",top:85.7,height:6.2,quote:"Registrato alla Corte dei conti, addì 26 aprile 1956"}
};
function documentLines(id, selected, line) {
  const links = Object.entries(campagnuzzaLines).map(([key,row]) => `<a id="source-line-${key}" href="#documenti/${id}/1/${key}"${key === selected ? ' aria-current="true"' : ""}>${escapeText(row.label)}</a>`).join("");
  return `<section class="source-lines"><h2>Leggi una riga del decreto</h2><nav aria-label="Righe della fonte">${links}</nav>${line ? `<blockquote lang="it" translate="no">${escapeText(line.quote)}</blockquote>` : ""}</section>`;
}
function recognitionForm(item, plate, url) {
  const areas = ["In alto a sinistra","In alto al centro","In alto a destra","Al centro a sinistra","Al centro","Al centro a destra","In basso a sinistra","In basso al centro","In basso a destra"];
  return `<details class="photo-recognition"><summary>Riconosci qualcuno o questo luogo?</summary>
  <form data-recognition data-address="${escapeText(url)}"><p>Prepara una segnalazione privata per il Comitato di Gorizia. Potrai rileggerla nella tua applicazione di posta e concordare come attribuire il contributo.</p>
  <button class="photo-point" type="button" data-pick-point aria-label="Segna un punto sulla fotografia"><img loading="lazy" src="${escapeText(plate.previewSrc || plate.src)}" width="${plate.width}" height="${plate.height}" alt="${escapeText(plate.alt)}"><i hidden></i></button>
  <label><span>Indica la zona oppure tocca la foto</span><select name="area"><option value="">Immagine intera</option>${areas.map((area,i)=>`<option value="${i}">${area}</option>`).join("")}</select></label>
  <label><span>Che cosa riconosci e da che cosa lo deduci?</span><textarea name="note" rows="3" maxlength="700" required></textarea></label>
  <button type="submit" class="button outline">Prepara l’email</button>
  <p class="recognition-contact"><a href="mailto:anvgd.gorizia@libero.it">anvgd.gorizia@libero.it</a></p></form></details>`;
}
