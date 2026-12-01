"use strict";

const medievalSources = {
  "risano-petranovic-1984": {
    title: "Il Placito del Risano",
    by: "Anamari Petranović e Anneliese Margetić",
    date: "1983–1984",
    origin: "Atti del Centro di ricerche storiche, vol. 14, pp. 55–75. Edizione del testo latino tramandato dal Codex Trevisaneus e traduzione italiana. La frase citata compare alle pp. 66–67.",
    url: "https://crsrv.org/PDF/Atti/Atti-14/Anamari-Petranovic-Annelise-Margetic-Il-Placito-del-Risano.pdf",
    link: "Edizione del testo e traduzione italiana (PDF)"
  },
  "risano-cinello-2025": {
    title: "Il placito di Risano. Beni fiscali in giudizio nell’Istria altomedievale",
    by: "Erika Cinello",
    date: "2025",
    origin: "Storicamente, 21, art. 10, pp. 1–68. Studio peer-reviewed su accesso alle risorse, pratiche di governo e tradizione del testo. Record nel CRIS dell’Università di Bologna, handle 11585/1071871.",
    url: "https://cris.unibo.it/handle/11585/1071871",
    link: "Scheda CRIS dell’Università di Bologna",
    alternate: {
      url: "https://doi.org/10.52056/9791257010393/10",
      label: "Articolo e PDF in Storicamente"
    }
  },
  "risano-asve-da-mosto": {
    title: "Il Codex Trevisaneus nel catalogo dell’Archivio di Stato di Venezia",
    by: "Andrea Da Mosto · Archivio di Stato di Venezia",
    date: "Edizione storica, p. 251 (PDF p. 252)",
    origin: "A p. 251 (PDF p. 252) il catalogo descrive il Codex Trevisaneus come manoscritto cartaceo della fine del XV o dell’inizio del XVI secolo, già appartenuto a Bernardo Trevisan, con 250 diplomi datati dal 630 al 1395.",
    url: "https://www.archiviodistatovenezia.it/images/file-pdf/DaMosto_2.pdf#page=252",
    link: "Descrizione archivistica del Codex Trevisaneus, p. 252 (PDF)"
  },
  "risano-codex-image": {
    title: "Codex Trevisaneus, folio 21r, apertura del testo del placito",
    by: "Autore della riproduzione non indicato. File caricato su Wikimedia Commons da Artelind",
    date: "Copia tardo-medievale. Riproduzione caricata il 2 novembre 2011",
    origin: "Archivio di Stato di Venezia, Codex Trevisaneus, segnatura riportata IT ASVe 4920 012, f. 21r. La data 804 nel nome e nella scheda si riferisce all’assemblea, non alla carta fotografata. Wikimedia Commons dichiara Public Domain Mark 1.0.",
    url: "https://commons.wikimedia.org/wiki/File:Rizana_assembly_manuscript_804_p1.jpg",
    link: "Scheda del file, provenienza e Public Domain Mark 1.0"
  },
  "baska-hazu": {
    title: "Bašćanska ploča",
    by: "Hrvatska akademija znanosti i umjetnosti (HAZU)",
    date: "Scheda istituzionale, senza data editoriale indicata",
    origin: "Descrizione dell’oggetto, collocazione originaria a Jurandvor, custodia a Zagabria dal 1934, traslitterazione del testo e lettura di Branko Fučić.",
    url: "https://www.info.hazu.hr/povijest/bascanska-ploca/",
    link: "Scheda della HAZU"
  },
  "baska-ihjj": {
    title: "Bašćanska ploča",
    by: "Institut za hrvatski jezik (IHJJ)",
    date: "Scheda istituzionale, senza data editoriale indicata",
    origin: "Traslitterazione di Branko Fučić e traduzione croata moderna. La scheda discute il contenuto, il rapporto fra le registrazioni dei due abati, la datazione intorno al 1100 e l’analisi linguistica.",
    url: "https://ihjj.hr/iz-povijesti/bascanska-ploca/2/",
    link: "Scheda scientifica dell’Istituto per la lingua croata"
  },
  "baska-photo": {
    title: "Bašćanska ploča nell’atrio della HAZU a Zagabria",
    by: "SpeedyGonsales",
    date: "17 giugno 2008",
    origin: "Fotografia originale pubblicata su Wikimedia Commons, 700 × 463 pixel. Ritrae la tavola originale a Zagabria, non la replica a Jurandvor. La scheda indica la licenza Creative Commons Attribution-ShareAlike 3.0 Unported.",
    url: "https://commons.wikimedia.org/wiki/File:Ba%C5%A1%C4%87anska_plo%C4%8Da_HAZU_17_lipanj_2008.jpg",
    link: "Scheda Commons con autore, metadati e licenza CC BY-SA 3.0"
  },
  "trieste-letter-treviso-1382": {
    title: "Lettera del podestà e del Consiglio di Treviso a Leopoldo III",
    by: "Andrea de Polcenigo, podestà, e Consiglio di Treviso",
    date: "11 agosto 1382",
    origin: "Treviso, Biblioteca Comunale, ms. 617, Registrum litterarum scripturarum sub regimine illustris principis domini Leopoldi ducis Austriae et domini civitatis Tervisane, 1381–1383, f. 41r. Edizione in Giambattista Verci, Storia della Marca Trivigiana e Veronese, vol. XVI, Venezia, 1790, Documenti, pp. 43–44. La lettera riferisce un messaggio triestino del 9 agosto. Non è il messaggio originale.",
    url: "https://books.google.com/books?id=A4Q5AAAAcAAJ",
    link: "Volume XVI di Verci su Google Books"
  },
  "trieste-acceptance-1382": {
    title: "Diploma di Leopoldo III sull’accettazione del dominio e principato di Trieste",
    by: "Leopoldo III, duca d’Austria",
    date: "30 settembre 1382",
    origin: "Graz. L’originale latino è perduto. Copie posteriori si conservano nell’Archivio diplomatico della Biblioteca civica di Trieste, fra cui una copia vicedominile del 1502. Traduzione italiana di Pietro Kandler in Storia del consiglio dei patrizi di Trieste, Trieste, 1858, pp. 37–40. Regesto CDI, vol. III, n. 844.",
    url: "https://dallacasatadilevazono.altervista.org/wp-content/uploads/2019/12/KANDLER-1858-Storia-del-Consiglio-dei-Patrizi-di-Trieste.pdf#page=48",
    link: "Traduzione di Kandler del diploma, pp. 37–40 (PDF)",
    alternate: {
      url: "https://scriniumadriae.it/rdi/cdi/cdi_reg_3.php",
      label: "Regesto nel Codice Diplomatico Istriano, vol. III"
    }
  },
  "trieste-thaller-2009": {
    title: "Graz 1382 – Ein Wendepunkt der Triestiner Geschichte?",
    by: "Anja Thaller",
    date: "2009",
    origin: "Historisches Jahrbuch der Stadt Graz, voll. 38/39, pp. 191–221. Analisi documentaria. Le note 98–109 rinviano alla lettera conservata a Treviso, al diploma e agli atti successivi.",
    url: "https://www.academia.edu/145373444/Graz_1382_Ein_Wendepunkt_der_Triestiner_Geschichte",
    link: "Studio di Anja Thaller",
    alternate: {
      url: "https://www.phil.uni-mannheim.de/spaetmittelalter-und-fruehe-neuzeit/team/anja-thaller/",
      label: "Scheda accademica dell’autrice"
    }
  },
  "trieste-cammarosano-2014": {
    title: "Dedizione di Trieste all’Austria",
    by: "Paolo Cammarosano",
    date: "Lezione del 3 novembre 2013, pubblicata nel 2014",
    origin: "I giorni di Trieste. Otto grandi lezioni di storia, Laterza, Roma-Bari, 2014, pp. 23–33. Testo ripreso da Regione Storia FVG.",
    url: "https://www.regionestoriafvg.eu/tematiche/tema/404/Dedizione-di-Trieste-allAustria",
    link: "Ricostruzione di Regione Storia FVG",
    alternate: {
      url: "https://www.regionestoriafvg.eu/upload/allegati/DEDIZIONE_DI_TRIESTE.pdf",
      label: "Testo della lezione (PDF)"
    }
  }
};

Object.assign(storySources, medievalSources);
Object.assign(sources, medievalSources);

Object.assign(places, {
  jurandvor: {
    name: "Jurandvor, presso Baška, isola di Krk / Veglia",
    region: "Baška · isola di Krk / Veglia",
    years: "Santa Lucia e la Bašćanska ploča · circa 1100",
    intro: "La chiesa di Santa Lucia a Jurandvor, nella valle di Baška sull’isola di Krk, è il luogo originario della tavola. L’originale è oggi custodito nella sede della HAZU a Zagabria.",
    text: "La Bašćanska ploča era il pluteo sinistro della transenna di Santa Lucia. Nel 1934 l’originale fu trasferito a Zagabria. A Jurandvor si trova una replica nel contesto della chiesa. La fotografia allegata al dossier mostra l’originale esposto nell’atrio della HAZU, non la copia locale.",
    refs: ["baska-hazu", "baska-ihjj", "baska-photo"],
    links: [["atlante/medioevo", "Istria e comunità nell’Adriatico medievale"], ["vite/drziha-dobrovit-bascanska", "Držiha e Dobrovit sulla tavola"]]
  }
});

const medievalEra = {
    dates: "Circa 804–1382",
    plate: "risanoCodexF21r",
    title: "Terre, comunità e città nell’Adriatico medievale",
    dek: "Chi poteva usare i pascoli in Istria? A chi apparteneva un terreno sull’isola di Veglia? Chi doveva scegliere gli ufficiali di Trieste? Una copia manoscritta, una lastra di pietra e un diploma ducale ci fanno conoscere le persone coinvolte in queste decisioni.",
    sections: [
      {
        title: "Un’assemblea istriana e la sua voce scritta",
        text: "Intorno all’804, in un luogo detto Riziano nel territorio di Capodistria, 172 uomini giurati riferirono agli inviati di Carlo Magno e Pipino le richieste e le prestazioni che contestavano. L’atto attribuisce la redazione della cartula al notaio Pietro, diacono aquileiese. Conosciamo il testo grazie a una copia redatta alla fine del Quattrocento o all’inizio del Cinquecento.",
        refs: ["risano-petranovic-1984", "risano-cinello-2025", "risano-asve-da-mosto"]
      },
      {
        title: "Due abati, due registrazioni",
        text: "Sulla Bašćanska ploča, a Jurandvor, l’abate Držiha ricorda la terra donata da Zvonimir a Santa Lucia e i testimoni. Dobrovit registra la costruzione della chiesa con nove fratelli. La tavola è datata circa 1100, ma i due passi rimandano a tempi distinti. L’Istituto per la lingua croata propone che un modello cartulare abbia preceduto l’iscrizione lapidea.",
        refs: ["baska-hazu", "baska-ihjj"]
      },
      {
        title: "La dedizione di Trieste in due date",
        text: "L’11 agosto 1382 il podestà e il Consiglio di Treviso riferirono un messaggio triestino del 9 agosto e un giuramento già compiuto davanti a Ugo di Duino. Il diploma di Leopoldo III, emanato a Graz il 30 settembre, riconosce i procuratori e fissa gli obblighi. Il Comune conserva scelte statutarie e accetta la signoria ducale. Offerta e accettazione sono atti distinti.",
        refs: ["trieste-letter-treviso-1382", "trieste-acceptance-1382", "trieste-thaller-2009", "trieste-cammarosano-2014"]
      }
    ],
    links: [
      ["vite/pietro-placito-risano", "Pietro e l’assemblea del Risano"],
      ["vite/drziha-dobrovit-bascanska", "Držiha e Dobrovit a Jurandvor"],
      ["vite/procuratori-trieste-1382", "I procuratori di Trieste"],
      ["luoghi/capodistria", "Capodistria, riferimento territoriale del placito"],
      ["luoghi/jurandvor", "Jurandvor e la Bašćanska ploča"],
      ["luoghi/trieste", "Trieste"]
    ]
};

eras.medioevo = medievalEra;

const medievalPlates = {
  risanoCodexF21r: {
    title: "Il Codex Trevisaneus, folio 21r",
    src: "assets/risano-codex-f21r.webp",
    previewSrc: "assets/risano-codex-f21r-thumb.webp", previewWidth: 462,
    width: 2234,
    height: 3286,
    sourceId: "risano-codex-image",
    alt: "Pagina manoscritta in latino del Codex Trevisaneus. Una colonna di scrittura corsiva occupa il foglio chiaro, con margini ampi.",
    caption: "Archivio di Stato di Venezia, Codex Trevisaneus, f. 21r, segnatura IT ASVe 4920 012. È la copia tardo-medievale che apre la narrazione del placito, non un originale dell’804.",
    credit: "Codex Trevisaneus · Archivio di Stato di Venezia · IT ASVe 4920 012 · autore della riproduzione non indicato · PDM 1.0",
    url: "https://commons.wikimedia.org/wiki/File:Rizana_assembly_manuscript_804_p1.jpg",
    license: {
      label: "Public Domain Mark 1.0",
      url: "https://creativecommons.org/publicdomain/mark/1.0/"
    }
  },
  bascanskaPloaca: {
    title: "La Bašćanska ploča nell’atrio della HAZU",
    src: "assets/bascanska-ploaca-hazu.webp",
    previewSrc: "assets/bascanska-ploaca-hazu-thumb.webp", previewWidth: 560,
    width: 700,
    height: 463,
    sourceId: "baska-photo",
    alt: "La lastra rettangolare della Bašćanska ploča è esposta dietro vetro. Tredici righe glagolitiche percorrono il campo centrale sotto un bordo ornamentale.",
    caption: "Zagabria, atrio della HAZU. Fotografia del 17 giugno 2008. È l’originale della tavola. A Jurandvor è presente una replica. Immagine convertita in WebP senza ritaglio.",
    credit: "SpeedyGonsales · fotografia del 17 giugno 2008 · Wikimedia Commons · CC BY-SA 3.0 · conversione WebP senza ritaglio",
    url: "https://commons.wikimedia.org/wiki/File:Ba%C5%A1%C4%87anska_plo%C4%8Da_HAZU_17_lipanj_2008.jpg",
    license: {
      label: "CC BY-SA 3.0",
      url: "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  }
};

Object.assign(personImages, medievalPlates);
Object.assign(plates, medievalPlates);

Object.assign(people, {
  "pietro-placito-risano": {
    name: "Pietro, notaio del placito di Risano",
    place: "Territorio di Capodistria, nel luogo detto Riziano. Sede precisa incerta",
    placeId: "capodistria",
    eraId: "medioevo",
    years: "804 circa",
    headline: "Il notaio che mise per iscritto un’assemblea istriana",
    teaser: "Intorno all’804 i rappresentanti delle città e dei castelli istriani portarono davanti agli inviati imperiali una lite su pascoli, boschi e giornate di lavoro. In fondo all’atto compare il nome dell’uomo che mise quelle richieste per iscritto, Pietro, diacono di Aquileia.",
    sections: [
      {
        title: "Nel luogo detto Riziano",
        text: "La data convenzionale è circa 804. Gli studi discutono un intervallo più ampio, fra 801 e 810. Il testo colloca l’assemblea in territorio Caprense, loco qui dicitur Riziano. Capodistria è un riferimento territoriale e Riziano il nome del luogo. Il punto esatto in cui si riunirono resta incerto.",
        refs: ["risano-petranovic-1984", "risano-cinello-2025"]
      },
      {
        title: "Le deposizioni dei 172 giurati",
        text: "Gli inviati imperiali convocarono autorità ecclesiastiche e civili. Da città e castelli furono scelti 172 homines capitanei e giurati perché riferissero ciò che sapevano. L’atto registra lamentele su pascoli, boschi, prelievi e prestazioni. Le richieste sono attribuite ai giurati nel loro insieme. Dopo le accuse si legge anche la risposta del duca Giovanni.",
        refs: ["risano-petranovic-1984", "risano-cinello-2025"]
      },
      {
        title: "La cartula e il suo notaio",
        text: "Nella chiusa Pietro si qualifica diacono della chiesa metropolitana di Aquileia e notaio. Dichiara di avere redatto la repromissionis cartula per ordine delle autorità nominate nell’atto. I copisti che secoli più tardi trascrissero l’atto nel Codex Trevisaneus conservarono anche il suo nome. L’originale è andato perduto.",
        refs: ["risano-petranovic-1984", "risano-asve-da-mosto", "risano-codex-image"]
      }
    ],
    record: {
      title: "La cartula del placito nel Codex Trevisaneus",
      body: "Il testo si chiude con la dichiarazione del notaio Pietro, diacono della chiesa metropolitana di Aquileia. Il testimone consultabile è il Codex Trevisaneus, ff. 21r–23r, manoscritto della fine del XV o dell’inizio del XVI secolo. La frase attribuita ai giurati oppone le prestazioni contestate alla memoria delle consuetudini dei genitori. Il plurale riunisce in un’unica voce le richieste che Pietro mise per iscritto.",
      refs: ["risano-petranovic-1984", "risano-asve-da-mosto", "risano-codex-image"],
      quote: "Omnes istas angarias et superpostas quae praedictae sunt violenter facimus, quod parentes nostri numquam fecerunt.",
      quoteLang: "la",
      quoteCredit: "Parole attribuite dal placito ai giurati. Testo latino in Anamari Petranović e Anneliese Margetić, Il Placito del Risano, pp. 66–67. Tramandato dal Codex Trevisaneus.",
      translation: "Tutte queste prestazioni imposte e sovraimposte, elencate sopra, le eseguiamo con la forza. I nostri genitori non le facevano."
    },
    plateId: "risanoCodexF21r"
  },
  "drziha-dobrovit-bascanska": {
    name: "Gli abati Držiha e Dobrovit",
    place: "Jurandvor, presso Baška, isola di Krk / Veglia",
    placeId: "jurandvor",
    eraId: "medioevo",
    years: "1100 circa",
    headline: "Due abati sulla pietra di Santa Lucia",
    teaser: "A Jurandvor, su una lastra lunga quasi due metri, si leggono tredici righe in caratteri glagolitici. Držiha vi ricorda chi donò un terreno alla chiesa. Più sotto prende la parola Dobrovit, che racconta di averla costruita con altri nove monaci.",
    sections: [
      {
        title: "Un elemento della transenna",
        text: "La lastra formava la parte sinistra del divisorio di pietra che separava lo spazio del coro dalla navata della chiesa di Santa Lucia a Jurandvor. È in calcare e misura circa 199 per 99,5 centimetri. L’iscrizione corre su tredici righe. L’originale fu trasferito alla HAZU di Zagabria nel 1934. La fotografia mostra l’originale esposto nell’atrio, non la replica locale.",
        refs: ["baska-hazu", "baska-ihjj", "baska-photo"]
      },
      {
        title: "Držiha ricorda la terra donata",
        text: "L’abate Držiha scrive in prima persona che il re Zvonimir diede a Santa Lucia una ledina, un terreno, e nomina i testimoni. La formula v dni svoje, «ai suoi tempi», colloca il dono durante il regno del sovrano. Non data l’incisione. Poiché Zvonimir morì nel 1089, la frase offre un indizio per una redazione successiva, non un anno esatto.",
        refs: ["baska-hazu", "baska-ihjj"]
      },
      {
        title: "Dobrovit registra la costruzione",
        text: "Il secondo abate, Dobrovit, dice di avere edificato la chiesa insieme a nove fratelli, al tempo del principe Kosmat. Aggiunge che allora il monastero di San Nicola a Otočac e Santa Lucia erano uniti. L’Accademia croata e l’Istituto per la lingua croata discutono la possibilità che chi incise la tavola disponesse di testi già scritti. Il nome di chi scolpì le lettere rimane sconosciuto.",
        refs: ["baska-hazu", "baska-ihjj"]
      }
    ],
    record: {
      title: "La Bašćanska ploča, due registrazioni in prima persona",
      body: "La tavola conserva due testi attribuiti a due abati. Držiha ricorda il terreno donato a Santa Lucia. Dobrovit afferma di avere costruito la chiesa con nove fratelli. L’iscrizione composita è datata circa 1100, non a un anno preciso. La fotografia riproduce l’originale a Zagabria. A Jurandvor è presente una replica.",
      refs: ["baska-hazu", "baska-ihjj", "baska-photo"],
      quote: "Az opat Dobrovit zdah crekav siju",
      quoteLang: "hr-Latn",
      quoteCredit: "Traslitterazione in caratteri latini riportata dalla HAZU sulla lettura di Branko Fučić. La traduzione italiana è redazionale.",
      translation: "Io, abate Dobrovit, edificai questa chiesa."
    },
    plateId: "bascanskaPloaca"
  },
  "procuratori-trieste-1382": {
    name: "I procuratori del Comune di Trieste",
    place: "Trieste e Graz",
    placeId: "trieste",
    eraId: "medioevo",
    years: "1382",
    headline: "Tre delegati per formalizzare la dedizione",
    teaser: "Adelmo Petazzi, Antonio de Dominico e Nicolò de Picha compaiono nel diploma di Leopoldo III. La lettera trevigiana dell’11 agosto e l’accettazione ducale del 30 settembre attestano momenti distinti.",
    sections: [
      {
        title: "Il messaggio e il giuramento riferiti ad agosto",
        text: "La lettera del podestà e del Consiglio di Treviso, datata 11 agosto 1382, riferisce che Ugo di Duino aveva ricevuto un messaggio triestino del 9 agosto. La città annunciava sottomissione e giuramento dei cittadini davanti a lui, chiedendogli di recarsi a Trieste. Il messaggio originale e il verbale della deliberazione cittadina non sono conservati.",
        refs: ["trieste-letter-treviso-1382", "trieste-thaller-2009", "trieste-cammarosano-2014"]
      },
      {
        title: "I tre uomini nominati nel diploma",
        text: "Il 30 settembre, a Graz, Leopoldo III emanò il diploma di accettazione. Vi afferma che Comune, Consiglio e cittadini avevano inviato Adelmo Petazzi, Antonio de Dominico e Nicolò de Picha come procuratori, sindaci, nunzi e ambasciatori con pieni poteri e un atto pubblico sigillato. È l’accettazione ducale, distinta dall’offerta e dal giuramento riferiti in agosto.",
        refs: ["trieste-acceptance-1382", "trieste-thaller-2009"]
      },
      {
        title: "Autonomia statutaria e obblighi",
        text: "Il Comune conservava la scelta del Consiglio e degli ufficiali secondo statuti e consuetudini. Il duca si riservava la nomina del capitano. Erano previste 4.000 lire per lui e il seguito, metà delle multe e un tributo annuo di 100 orne di Ribolla per il 2 novembre. Per i triestini il governo quotidiano tenne così insieme consuetudini della città, tributi e autorità di un capitano scelto dal duca.",
        refs: ["trieste-acceptance-1382", "trieste-thaller-2009"]
      }
    ],
    record: {
      title: "Il diploma ducale del 30 settembre 1382",
      body: "L’originale latino è perduto. Anja Thaller descrive copie successive nell’Archivio diplomatico di Trieste. Pietro Kandler pubblicò nel 1858 una traduzione italiana del testo. Le parole sulla scelta del Consiglio si leggono qui nella traduzione di Kandler. Si riferiscono agli accordi ratificati a settembre, dopo i contatti che conosciamo dalla lettera di agosto.",
      refs: ["trieste-acceptance-1382", "trieste-thaller-2009", "trieste-letter-treviso-1382"],
      quote: "scegliere il Consiglio, gli Ufficiali, ed Officianti secondo gli statuti e consuetudini della città di Trieste",
      quoteCredit: "Pietro Kandler, traduzione italiana del diploma latino di Leopoldo III, Storia del consiglio dei patrizi di Trieste, 1858, p. 39. "
    }
  }
});

const medievalChronology = [
  ["circa 804", "L’assemblea nel luogo detto Riziano", "Il testo colloca l’incontro in territorio Caprense, loco qui dicitur Riziano. La localizzazione moderna presso la Rižana non identifica un punto esatto. L’atto conserva l’inchiesta e le voci di 172 uomini giurati.", "medioevo", "risano-petranovic-1984"],
  ["circa 1100", "Držiha e Dobrovit sulla Bašćanska ploča", "Due registrazioni attribuite agli abati ricordano una donazione a Santa Lucia e la costruzione della chiesa a Jurandvor. La datazione è approssimativa. L’iscrizione originale è oggi alla HAZU a Zagabria.", "medioevo", "baska-hazu"],
  ["9 agosto / 30 settembre 1382", "La dedizione di Trieste in due atti", "Una lettera trevigiana dell’11 agosto riferisce il messaggio e il giuramento di agosto. Il 30 settembre Leopoldo III accetta la dedizione con un diploma emanato a Graz.", "medioevo", "trieste-thaller-2009"]
];
chronology.unshift(...medievalChronology);

const medievalDocuments = [
  {
    id: "placito-risano-codex-f21r",
    title: "Il placito nel Codex Trevisaneus, folio 21r",
    date: "Assemblea circa 804 · copia tardo-medievale",
    plates: ["risanoCodexF21r"],
    sourceId: "risano-codex-image",
    topic: "Atti e lettere",
    note: "Il folio apre la narrazione del placito e nomina gli inviati imperiali. L’immagine riproduce una pagina del Codex Trevisaneus, non il documento originale dell’804. Il codice è conservato all’Archivio di Stato di Venezia.",
    related: [{href: "#vite/pietro-placito-risano", label: "Il notaio Pietro e le voci del placito"}],
    rightsNote: "Il file Commons dichiara il Public Domain Mark 1.0. L’autore della riproduzione non è indicato. La segnatura archivistica riportata è IT ASVe 4920 012. Il nome file 804 si riferisce all’assemblea, non alla data del manoscritto."
  },
  {
    id: "bascanska-ploaca-hazu",
    title: "La Bašćanska ploča nell’atrio della HAZU",
    date: "Iscrizione circa 1100 · fotografia 17 giugno 2008",
    plates: ["bascanskaPloaca"],
    sourceId: "baska-photo",
    topic: "Iscrizioni e oggetti",
    note: "La fotografia mostra l’originale della tavola a Zagabria. Il manufatto era il pluteo della chiesa di Santa Lucia a Jurandvor. Oggi nella chiesa si trova una replica.",
    related: [{href: "#vite/drziha-dobrovit-bascanska", label: "Držiha e Dobrovit sulla tavola"}],
    rightsNote: "SpeedyGonsales, CC BY-SA 3.0. La conversione in WebP e la riduzione per la miniatura sono modifiche. I derivati devono restare sotto la stessa licenza o una compatibile."
  }
];
