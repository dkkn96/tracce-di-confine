"use strict";

const itineraryMaps = {
  "stiria": {
    "label": "Gorizia, la valle del Vipacco e la Stiria",
    "src": "assets/itinerari/stiria.jpg",
    "small": "assets/itinerari/stiria-750.webp",
    "width": 1400,
    "height": 1000,
    "alt": "Gorizia e Volčja Draga sono vicine l’una all’altra, a sud-ovest. Wagna si trova a nord-est, oltre i rilievi della Slovenia.",
    "places": {
      "gorizia": {
        "label": "Gorizia",
        "x": 11.538,
        "y": 81.858,
        "lx": 10,
        "ly": 60,
        "align": "start",
        "gazetteer": "Fondazione Centro di Documentazione Ebraica Contemporanea",
        "geoUrl": "https://dati.cdec.it/lod/shoah/place/Gorizia/html"
      },
      "volcja-draga-station": {
        "label": "Volčja Draga",
        "x": 13.683,
        "y": 84.661,
        "lx": 33,
        "ly": 84,
        "align": "start",
        "gazetteer": "Eisenbahnatlas Mitteleuropa",
        "geoUrl": "https://www.eisenbahnatlas.net/slo/slovenija/?id=baza&poz=29249"
      },
      "wagna": {
        "label": "Wagna",
        "x": 88.462,
        "y": 15.339,
        "lx": 83,
        "ly": 18,
        "align": "end",
        "gazetteer": "Deutsches Archäologisches Institut",
        "geoUrl": "https://gazetteer.dainst.org/doc/2062998"
      }
    }
  },
  "bosnia": {
    "label": "Dall’Isontino a Zenica",
    "src": "assets/itinerari/bosnia.jpg",
    "small": "assets/itinerari/bosnia-750.webp",
    "width": 1450,
    "height": 850,
    "alt": "L’Isontino e il golfo di Trieste sono in alto a sinistra. Fiume è sulla costa del Quarnaro. Zenica si trova nell’interno della Bosnia.",
    "places": {
      "turriaco": {
        "label": "Turriaco",
        "x": 11.538,
        "y": 16.302,
        "lx": 6,
        "ly": 16,
        "align": "start",
        "gazetteer": "OpenStreetMap",
        "geoUrl": "https://mapcarta.com/18675858"
      },
      "monfalcone": {
        "label": "Monfalcone",
        "x": 13.049,
        "y": 16.842,
        "lx": 38,
        "ly": 21,
        "align": "start",
        "gazetteer": "Getty Research Institute",
        "geoUrl": "https://www.getty.edu/vow/TGNFullDisplay?english=Y&find=&nation=&place=&subjectid=7005529"
      },
      "rijeka": {
        "label": "Fiume",
        "x": 28.722,
        "y": 37.047,
        "lx": 30,
        "ly": 50,
        "align": "start",
        "gazetteer": "GeoNames",
        "geoUrl": "https://www.geonames.org/3191648/rijeka.html"
      },
      "zenica": {
        "label": "Zenica",
        "x": 88.462,
        "y": 83.698,
        "lx": 84,
        "ly": 80,
        "align": "end",
        "gazetteer": "GeoNames",
        "geoUrl": "https://www.geonames.org/3186573/zenica.html"
      }
    }
  },
  "toscana": {
    "label": "Dall’Istria alla Toscana",
    "src": "assets/itinerari/toscana.jpg",
    "small": "assets/itinerari/toscana-750.webp",
    "width": 1200,
    "height": 1450,
    "alt": "Sulla costa orientale si vedono la penisola istriana e il golfo di Trieste. Udine è a nord, Laterina e Firenze a sud-ovest, oltre gli Appennini.",
    "places": {
      "pula": {
        "label": "Pola",
        "x": 83.419,
        "y": 47.948,
        "lx": 78,
        "ly": 48,
        "align": "end",
        "gazetteer": "Deutsches Archäologisches Institut",
        "geoUrl": "https://gazetteer.dainst.org/doc/2093136.html"
      },
      "trieste": {
        "label": "Trieste",
        "x": 81.671,
        "y": 24.381,
        "lx": 77,
        "ly": 26,
        "align": "end",
        "gazetteer": "Getty Research Institute",
        "geoUrl": "https://www.getty.edu/vow/TGNFullDisplay?english=Y&find=&nation=&place=&subjectid=7005539"
      },
      "udine": {
        "label": "Udine",
        "x": 67.725,
        "y": 11.538,
        "lx": 60,
        "ly": 11,
        "align": "end",
        "gazetteer": "GeoNames",
        "geoUrl": "https://www.geonames.org/3165072/udine.html"
      },
      "laterina": {
        "label": "Laterina",
        "x": 28.683,
        "y": 88.462,
        "lx": 49,
        "ly": 90,
        "align": "start",
        "gazetteer": "OCLC",
        "geoUrl": "https://entities.oclc.org/worldcat/entity/E39PBJwCXfcQb6bGhJFwjGKKh3.html"
      },
      "firenze": {
        "label": "Firenze",
        "x": 16.581,
        "y": 80.315,
        "lx": 12,
        "ly": 72,
        "align": "start",
        "gazetteer": "Deutsches Archäologisches Institut",
        "geoUrl": "https://gazetteer.dainst.org/doc/2359590.html"
      }
    }
  }
};
const itineraryStories = {
  "claudio-bronzin": {
    "title": "Da Pola al mercato di San Lorenzo",
    "years": "1946–1948",
    "map": "toscana",
    "summary": "Claudio ricordava il nome della nave. Per spiegare come arrivò a Firenze raccontava invece di un ferroviere, di suo padre e di una casella da riempire su un modulo.",
    "related": "silvana-vellenich",
    "stops": [
      {
        "id": "vergarolla",
        "point": "pula",
        "place": "Pola / Pula",
        "date": "18 agosto 1946",
        "title": "A pescare con Marisa",
        "text": "A undici anni Claudio uscì con la cugina Marisa sul pontile di Vergarolla. Alla spiaggia c’erano i parenti e si disputavano gare di nuoto. Dopo l’esplosione i due bambini corsero a cercare i genitori. Il punto sulla carta indica Pola. La testimonianza distingue la spiaggia dall’ospedale dove il padre ritrovò la sorella Francesca.",
        "refs": [
          "bronzin-pontile",
          "vergarolla-dukovski"
        ]
      },
      {
        "id": "imbarco",
        "point": "pula",
        "place": "Pola / Pula",
        "date": "12 febbraio 1947",
        "title": "La motonave Pola",
        "text": "Nelle interviste Claudio chiamò la nave con il nome della sua città. Sulla Pola viaggiavano i genitori Anna e Bruno, Claudio e il piccolo Fulvio. Erano trascorsi due giorni dalla firma del trattato di pace. Il viaggio dei Bronzin ha una data e una nave documentate dalla loro testimonianza.",
        "refs": [
          "bronzin-pontile",
          "bronzin-varutti",
          "bronzin-firenze"
        ]
      },
      {
        "id": "trieste",
        "point": "trieste",
        "place": "Trieste",
        "date": "Febbraio 1947",
        "title": "Dalla nave al treno",
        "text": "Dopo lo sbarco a Trieste la famiglia proseguì in treno. Un ferroviere chiese in quale città spedire i mobili. Claudio raccontò che suo padre voleva allontanarsi dal confine e che il ferroviere scrisse «Firenze» sul modulo. La destinazione scelta per gli oggetti divenne anche quella della famiglia.",
        "refs": [
          "bronzin-destinazione",
          "bronzin-pontile"
        ]
      },
      {
        "id": "firenze",
        "point": "firenze",
        "place": "Firenze",
        "date": "1948",
        "title": "Di nuovo dietro il banco",
        "text": "A Pola Anna e Bruno vendevano alimentari. Nella fotografia di famiglia del 1948 sono al banco del mercato di San Lorenzo, insieme a tre clienti che Claudio identificò come esuli di Pola. Elio Varutti ha pubblicato la fotografia con la sua didascalia.",
        "refs": [
          "bronzin-varutti",
          "bronzin-destinazione"
        ]
      }
    ]
  },
  "silvana-vellenich": {
    "title": "La strada per una scuola in baracca",
    "years": "1944–1956",
    "map": "toscana",
    "summary": "Silvana Vellenich conservava il ricordo di una saponetta comprata a Udine e della stufa nella baracca di Laterina. Per il trasferimento a Firenze esiste anche una riga di registro con giorno, mese e anno.",
    "related": "claudio-bronzin",
    "stops": [
      {
        "id": "pola",
        "point": "pula",
        "place": "Pola / Pula",
        "date": "Nata nel 1944",
        "title": "Il passaggio della frontiera",
        "text": "Silvana era nata a Pola. Da bambina capì di avere attraversato la frontiera quando vide un’uniforme diversa e ricevette il saluto di un finanziere italiano. Nell’intervista a Elio Varutti ricorda il gesto. Il nome del valico e il giorno della partenza restano sconosciuti.",
        "refs": [
          "vellenich-interview"
        ]
      },
      {
        "id": "udine",
        "point": "udine",
        "place": "Udine",
        "date": "Soggiorno senza data precisa",
        "title": "Una saponetta e un pacco di giochi",
        "text": "Del centro di smistamento di Udine Silvana ricordava le stanze grandi, la mensa e un pacco di giocattoli della Croce Rossa arrivato dalla Svezia. Ricordava anche la merceria di fronte al campo, dove sua madre andò a comprare una saponetta. Da un racconto infantile riemergono così due modi diversi di procurarsi quello che occorreva.",
        "refs": [
          "vellenich-interview"
        ]
      },
      {
        "id": "laterina",
        "point": "laterina",
        "place": "Laterina",
        "date": "Prima del marzo 1956",
        "title": "Abitare e andare a scuola nelle baracche",
        "text": "A Laterina la sua famiglia viveva nella baracca numero 1. Le coperte facevano da divisori, una stufa di mattoni riscaldava l’ambiente. Anche la scuola era in una baracca. L’Archivio di Stato di Arezzo conserva fra le carte del centro i fascicoli degli assistiti e la documentazione delle scuole. Sulla carta è indicato il paese.",
        "refs": [
          "vellenich-interview",
          "laterina-inventory",
          "laterina-sias"
        ]
      },
      {
        "id": "firenze",
        "point": "firenze",
        "place": "Firenze",
        "date": "29 marzo 1956",
        "title": "Il fascicolo 684",
        "text": "Nella trascrizione del registro di Laterina, accanto a «Vellenich Silvana», si trovano il numero di fascicolo 684, Firenze e la data del trasferimento. Durante l’intervista Silvana ricordò il primo indirizzo, il centro di via Guelfa, e poi l’assegnazione di una casa popolare. Il registro e la sua voce conservano due momenti diversi dell’arrivo.",
        "refs": [
          "laterina-register",
          "vellenich-interview"
        ]
      }
    ]
  },
  "maria-hofer": {
    "title": "Da Gorizia alla baracca 83 di Wagna",
    "years": "1915",
    "map": "stiria",
    "summary": "Maria Hofer ricordava un viaggio iniziato a piedi, con due fratelli piccoli. Il padre sperava di raggiungere Trieste. Il treno portò la famiglia in Stiria, nell’interno dell’Impero asburgico.",
    "related": "mario-tonzar",
    "stops": [
      {
        "id": "gorizia",
        "point": "gorizia",
        "place": "Gorizia / Gorica",
        "date": "1915",
        "title": "Lasciare la casa",
        "text": "Nel 1915 il fronte raggiunse il territorio di Gorizia. La famiglia Hofer raccolse poche cose. Maria ricorda la strada affollata di soldati, uno dei fratelli in carrozzella e un altro portato in spalla. La memoria pubblicata molti anni dopo permette di seguire il cammino attraverso i gesti che le erano rimasti impressi.",
        "refs": [
          "hofer-ricordi",
          "isonzoFront"
        ]
      },
      {
        "id": "stazione",
        "point": "volcja-draga-station",
        "place": "Valvociana / Volčja Draga",
        "date": "1915",
        "title": "La destinazione che il padre sperava di raggiungere",
        "text": "A piedi arrivarono alla stazione che Maria chiama Valvociana. Il padre voleva andare a Trieste. Quando giunsero alla ferrovia, racconta Maria, per Trieste non si poteva più partire. La carta individua la stazione con il nome attuale Volčja Draga.",
        "refs": [
          "hofer-ricordi"
        ]
      },
      {
        "id": "wagna",
        "point": "wagna",
        "place": "Wagna, Stiria",
        "date": "Dal 1915",
        "title": "Otto persone nella baracca",
        "text": "A Wagna i familiari furono assegnati alla baracca 83. Erano in otto. Maria ricordava i pochi metri di pavimento a disposizione della famiglia e i pagliericci per dormire. Nella stessa testimonianza descrive una sala con tavoli e panche. Una fotografia dell’ingresso del campo, pubblicata nel 1915, aiuta a vedere che aspetto aveva il luogo di arrivo. Il punto geografico indica Wagna.",
        "refs": [
          "hofer-ricordi",
          "wagna-ingresso"
        ],
        "document": "wagna-ingresso-1915"
      }
    ]
  },
  "mario-tonzar": {
    "title": "Un falegname fra Monfalcone, Fiume e Zenica",
    "years": "1920–1953",
    "map": "bosnia",
    "summary": "Nel 1947 Mario Tonzar partì per la Jugoslavia con altri tre giovani. Intervistato anni dopo, spiegò che a decidere la partenza erano state le sue convinzioni politiche. Il mestiere che portò con sé lo aveva imparato in un cantiere di Monfalcone.",
    "related": "maria-hofer",
    "stops": [
      {
        "id": "turriaco",
        "point": "turriaco",
        "place": "Turriaco",
        "date": "1920",
        "title": "Una famiglia contadina",
        "text": "Mario nacque a Turriaco in una famiglia contadina. La biografia pubblicata dalla sezione locale dell’ANPI ricostruisce gli anni che trascorse qui e il suo ingresso nel mondo del lavoro. A Turriaco sarebbe tornato dopo la prigionia in Jugoslavia.",
        "refs": [
          "anpiBio"
        ]
      },
      {
        "id": "monfalcone",
        "point": "monfalcone",
        "place": "Monfalcone",
        "date": "1935",
        "title": "Apprendista al cantiere",
        "text": "Tonzar iniziò come apprendista falegname nei cantieri navali di Monfalcone. La sua formazione politica avvenne anche in quel luogo di lavoro. Quando decise di partire per la Jugoslavia portò con sé il mestiere imparato in cantiere.",
        "refs": [
          "anpiBio",
          "tonzarInterview"
        ]
      },
      {
        "id": "fiume",
        "point": "rijeka",
        "place": "Fiume / Rijeka",
        "date": "Marzo 1947",
        "title": "In treno con altri tre giovani",
        "text": "Tonzar data al 3 marzo la partenza in treno con altri tre giovani e indica Fiume come destinazione. Nell’intervista spiegò che il gruppo aveva lasciato l’Italia per ragioni politiche. Fu l’ufficio del lavoro di Fiume a indicargli la sua destinazione, Zenica, in Bosnia.",
        "refs": [
          "tonzarInterview"
        ]
      },
      {
        "id": "zenica",
        "point": "zenica",
        "place": "Zenica, Bosnia",
        "date": "1947–1948",
        "title": "Lavorare nell’interno",
        "text": "A Zenica lavorò come falegname. Nell’intervista ricordò la paga e l’aiuto che ricevette quando si ammalò. Era arrivato in treno a Fiume, sul Quarnaro. L’assegnazione a Zenica lo portò nell’interno della Bosnia.",
        "refs": [
          "tonzarInterview"
        ]
      },
      {
        "id": "ritorno-fiume",
        "point": "rijeka",
        "place": "Fiume / Rijeka",
        "date": "Aprile 1948",
        "title": "Tornare al cantiere",
        "text": "Nell’aprile del 1948 tornò a Fiume per curarsi e poi riprese a lavorare in un cantiere navale. A giugno il Cominform, l’organismo che riuniva alcuni partiti comunisti europei, condannò la direzione del partito jugoslavo. Tonzar aderì alla risoluzione. La rottura politica cambiò le condizioni della sua permanenza.",
        "refs": [
          "tonzarInterview",
          "anpiBio"
        ]
      },
      {
        "id": "ritorno-turriaco",
        "point": "turriaco",
        "place": "Turriaco",
        "date": "Giugno 1953",
        "title": "Dal rilascio al ritorno a Turriaco",
        "text": "La sezione ANPI di Turriaco ricorda l’arresto da parte della polizia politica jugoslava, la condanna ai lavori forzati e la liberazione nel dicembre 1952. Il ritorno a Turriaco avvenne nel giugno 1953. Fra le due date passarono circa sei mesi.",
        "refs": [
          "anpiBio",
          "bonelliInventory"
        ]
      }
    ]
  }
};

function itinerariesIndexPage() {
  const cards = Object.entries(itineraryStories).map(([id,story]) => {
    const person = people[id];
    const map = itineraryMaps[story.map];
    return `<li><a class="itinerary-card" href="#itinerari/${id}">
      <img src="${escapeText(map.small)}" width="${map.width}" height="${map.height}" loading="lazy" alt="">
      <span class="itinerary-card-copy"><span class="micro overline">${escapeText(story.years)} · ${story.stops.length} tappe</span>
      <strong>${escapeText(person.name)}</strong><span>${escapeText(story.title)}</span><small>${escapeText(story.summary)}</small></span>
      <span class="itinerary-card-arrow" aria-hidden="true">↗</span>
    </a></li>`;
  }).join("");
  main.innerHTML = `<div class="wrap inner-page itinerary-index">
    <nav class="crumbs" aria-label="Percorso"><a href="#inizio">Inizio</a><span aria-hidden="true">›</span><span>Itinerari</span></nav>
    <header class="scene-head"><h1 id="itineraries-title" tabindex="-1">Seguire una vita sulla carta</h1>
      <p class="lead">Da una stazione dell’Isontino al campo di Wagna, da Pola al mercato di Firenze. Seleziona un luogo per leggere che cosa vi accadde e quale fonte ne conserva la traccia.</p></header>
    <ol class="itinerary-cards">${cards}</ol>
  </div>`;
}

function itineraryMapMarkup(id, story, map, activeId) {
  const mapAspect = map.width / map.height;
  // Six dated stops share four positions on the Bosnia map. Put the labels
  // on separate rows and keep the raster centred at its native aspect ratio.
  const stackedLabels = story.stops.length >= 5 && mapAspect > 1.2;
  const frameAspect = window.matchMedia("(max-width:760px)").matches ? .72 : 1;
  const imageScale = stackedLabels ? frameAspect / mapAspect : 1;
  const imageOffset = (1-imageScale)/2;
  const counts = story.stops.reduce((acc,stop)=>acc.set(stop.point,(acc.get(stop.point)||0)+1),new Map());
  const seen = new Map();
  const lines = [];
  const labels = story.stops.map((stop,index)=>{
    const place = map.places[stop.point];
    const occurrence = seen.get(stop.point)||0;
    seen.set(stop.point,occurrence+1);
    const repeated = counts.get(stop.point)>1;
    // Keep repeated stops legible without pushing the first Pola label into Trieste.
    const offset = repeated && !stackedLabels ? (occurrence-(counts.get(stop.point)-1)/2)*15 : 0;
    const lx = place.lx;
    const ly = stackedLabels ? 8 + index * (84 / (story.stops.length-1)) : place.ly + offset;
    const pointY = (imageOffset + place.y/100*imageScale)*100;
    lines.push(`<line x1="${place.x*10}" y1="${pointY*10}" x2="${lx*10}" y2="${ly*10}" vector-effect="non-scaling-stroke"/>`);
    const active = stop.id===activeId;
    const number = String(index+1).padStart(2,"0");
    const title = `${number}. ${stop.place}, ${stop.date}: ${stop.title}`;
    return `<span class="itinerary-map-point" aria-hidden="true" style="left:${place.x}%;top:${pointY}%"></span>
      <a class="itinerary-map-label align-${place.align}${active ? " is-current" : ""}" href="#itinerari/${id}/${stop.id}"
        style="left:${lx}%;top:${ly}%"${active ? ' aria-current="step"' : ""}
        aria-label="Tappa ${index+1} di ${story.stops.length}: ${escapeText(title)}">
        <span class="itinerary-map-number">${index+1}</span><span class="itinerary-map-copy"><strong>${escapeText(place.label)}</strong><small>${escapeText(stop.date)}</small></span>
      </a>`;
  }).join("");
  return `<div class="itinerary-map${stackedLabels ? " itinerary-map--expanded" : ""}"${stackedLabels ? ' style="aspect-ratio:'+frameAspect+'"' : ""} id="itinerary-map-${id}">
    <img src="${escapeText(map.src)}" srcset="${escapeText(map.small)} 750w, ${escapeText(map.src)} ${map.width}w" sizes="(max-width:760px) 100vw, (max-width:1100px) 52vw, 620px"
      width="${map.width}" height="${map.height}" alt="${escapeText(map.alt)}" decoding="async">
    <svg class="itinerary-leaders" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${lines.join("")}</svg>
    <div class="itinerary-map-labels">${labels}</div>
  </div>`;
}

function itineraryStopMarkup(personId, story, stop, index, refs) {
  const document = stop.document ? visualDocumentsById[stop.document] : null;
  const documentPlate = document?.plates?.[0] && Object.hasOwn(plates,document.plates[0]) ?
    `<section class="itinerary-document">${plateFigure(document.plates[0])}</section>` : "";
  const previous = story.stops[index-1];
  const next = story.stops[index+1];
  const navigation = `<nav class="itinerary-step-nav" aria-label="Tappe vicine">
    ${previous ? `<a href="#itinerari/${personId}/${previous.id}"><span aria-hidden="true">←</span> ${escapeText(previous.title)}</a>` : `<span class="itinerary-nav-spacer"></span>`}
    ${next ? `<a href="#itinerari/${personId}/${next.id}">${escapeText(next.title)} <span aria-hidden="true">→</span></a>` : `<span class="itinerary-nav-spacer"></span>`}
  </nav>`;
  return `<article class="itinerary-stop" aria-labelledby="itinerary-stop-${stop.id}-title">
    <p class="micro overline">Tappa ${index+1} di ${story.stops.length} · ${escapeText(stop.date)} · ${escapeText(stop.place)}</p>
    <h2 tabindex="-1" id="itinerary-stop-${stop.id}-title">${escapeText(stop.title)}</h2>
    <p>${escapeText(stop.text)}</p>${storyReferences(stop.refs,refs)}${documentPlate}${navigation}
  </article>`;
}

function itineraryPage(personId, requestedStop) {
  const story = itineraryStories[personId];
  const person = people[personId];
  const map = itineraryMaps[story.map];
  const activeIndex = Math.max(0,story.stops.findIndex(stop=>stop.id===requestedStop));
  const active = story.stops[activeIndex];
  const refs = [...new Set(story.stops.flatMap(stop=>stop.refs))];
  const list = story.stops.map((stop,index)=>`<li><a href="#itinerari/${personId}/${stop.id}" class="itinerary-timeline-link${stop.id===active.id ? " is-current" : ""}"${stop.id===active.id ? ' aria-current="step"' : ""}>
    <span class="itinerary-timeline-number">${String(index+1).padStart(2,"0")}</span><span><small>${escapeText(stop.date)} · ${escapeText(stop.place)}</small><strong>${escapeText(stop.title)}</strong></span>
  </a></li>`).join("");
  const related = story.related && itineraryStories[story.related] ? `<p class="itinerary-related">${story.map===itineraryStories[story.related].map ? "Altre tappe fra l’Istria e la Toscana" : "Un altro itinerario"} <a href="#itinerari/${story.related}">${escapeText(people[story.related].name)} · ${escapeText(itineraryStories[story.related].title)}</a></p>` : "";
  main.innerHTML = `<div class="wrap inner-page itinerary-reader">
    <nav class="crumbs" aria-label="Percorso"><a href="#inizio">Inizio</a><span aria-hidden="true">›</span><a href="#itinerari">Itinerari</a><span aria-hidden="true">›</span><span>${escapeText(person.name)}</span></nav>
    <header class="itinerary-head"><p class="micro overline">${escapeText(story.years)} · ${escapeText(map.label)}</p><h1 tabindex="-1" id="itinerary-title">${escapeText(person.name)}</h1>
      <p class="itinerary-headline">${escapeText(story.title)}</p><p class="lead">${escapeText(story.summary)}</p>
      <a class="text-action" href="#vite/${personId}">Leggi la biografia di ${escapeText(person.name)} ${icon("right")}</a></header>
    <div class="itinerary-layout">
      <figure class="itinerary-map-figure" aria-describedby="itinerary-map-credit">
        <p class="micro overline itinerary-map-heading">${escapeText(map.label)} · tappe documentate</p>
        ${itineraryMapMarkup(personId,story,map,active.id)}
        <figcaption id="itinerary-map-credit">${escapeText(map.alt)}<br>${satelliteCredit()}</figcaption>
      </figure>
      <div class="itinerary-reading">
        <nav class="itinerary-timeline" aria-label="Tappe in ordine cronologico"><h2>In ordine cronologico</h2><ol>${list}</ol></nav>
        ${itineraryStopMarkup(personId,story,active,activeIndex,refs)}${related}
      </div>
    </div>
  </div>`;
}
