"use strict";

const hospitalSources = {
  "micheletti_gu_1947": {
    "title": "La medaglia d’argento al valor civile",
    "by": "Capo provvisorio dello Stato e Ministero dell’interno",
    "date": "Decreto del 2 ottobre 1947, pubblicato il 19 dicembre",
    "origin": "Gazzetta Ufficiale, n. 291. La rubrica delle ricompense inizia a p. 3714. A p. 3717 compare il nome del chirurgo con la motivazione e la data del soccorso a Pola.",
    "url": "https://www.gazzettaufficiale.it/eli/gu/1947/12/19/291/sg/pdf#page=5",
    "link": "Apri la voce a pagina 3717 (PDF)",
    "alternate": {
      "url": "https://www.gazzettaufficiale.it/eli/gu/1947/12/19/291/sg/pdf#page=2",
      "label": "Vedi l’intestazione della rubrica"
    }
  },
  "micheletti_gu_1948": {
    "title": "La commissione per i posti di ostetrica condotta in provincia di Terni",
    "by": "Alto Commissariato per l’igiene e la sanità pubblica",
    "date": "Decreto dell’11 febbraio 1948, pubblicato il 22 marzo",
    "origin": "Gazzetta Ufficiale, n. 68, p. 984. Fra i componenti si legge il nome di Micheletti con la qualifica di primario ostetrico del brefotrofio di Narni.",
    "url": "https://www.gazzettaufficiale.it/eli/gu/1948/03/22/68/sg/pdf#page=12",
    "link": "Leggi il decreto a pagina 984 (PDF)"
  },
  "micheletti_ospedale_1973": {
    "title": "Deliberazione del Consiglio di amministrazione dell’Ospedale degli Infermi di Narni",
    "by": "Consiglio di amministrazione dell’Ospedale degli Infermi di Narni",
    "date": "17 ottobre 1973",
    "origin": "Duccio Vanni trascrive la delibera a p. 41 della sua monografia su Micheletti (Apice Libri, 2022). La nota 84 indica l’Archivio USL2 di Terni, sezione di Amelia. L’atto ricorda il servizio del primario fra il 16 giugno 1947 e l’8 dicembre 1961.",
    "url": "https://www.apicelibri.it/HandlerObjectFile.ashx?id=04dcf8af-8329-4dfe-b54b-50806b2c2821#page=9",
    "link": "Leggi la trascrizione e la nota di archivio (PDF)"
  },
  "micheletti_arena_1956": {
    "title": "Carlo e Renzo Micheletti",
    "by": "Lettera di Geppino Micheletti con presentazione della redazione de L’Arena di Pola",
    "date": "8 agosto 1956",
    "origin": "Prima pagina del n. 434. L’intestazione e la fotografia identificano i due figli. Segue la lettera firmata dal padre. L’esemplare è digitalizzato nella raccolta Istarske novine online dell’Università di Pola.",
    "url": "https://ino.unipu.hr/data/arena/1956/0808.pdf#page=1",
    "link": "Sfoglia la prima pagina del giornale (PDF)"
  },
  "micheletti_radivo": {
    "title": "La strage di Vergarolla, 18 agosto 1946",
    "by": "Paolo Radivo",
    "date": "Testo digitale",
    "origin": "L’autore trascrive la pergamena del Comune di Pola e indica i numeri de L’Arena di Pola in cui furono pubblicati gli atti e le cronache. La deliberazione comunale risale al 29 agosto 1946.",
    "url": "https://www.arcipelagoadriatico.it/wp-content/uploads/2023/08/radivo-paolo-la-strage-di-vergarolla-18-agosto-1946.pdf#page=166",
    "link": "Leggi il passo sulla benemerenza comunale (PDF)"
  },
  "micheletti_quirinale_2025": {
    "title": "Medaglia d’oro al merito della sanità pubblica",
    "by": "Presidenza della Repubblica Italiana",
    "date": "28 marzo 2025",
    "origin": "Nel registro del Quirinale la voce di Geppino Micheletti precisa il tipo di onorificenza, la data e il conferimento alla memoria.",
    "url": "https://www.quirinale.it/onorificenze/insigniti/1594973",
    "link": "Consulta il registro delle onorificenze"
  },
  "quai-unita": {
    "title": "L’infermiere che lavorò con Basaglia",
    "by": "Michele Sartori intervista Enzo Quai per l’Unità",
    "date": "8 dicembre 1996",
    "origin": "Reportage dalla serie Manicomi addio, p. 14 del giornale, p. 24 del PDF. Durante una visita al parco dell’ospedale di Gorizia, Quai ricordò l’assunzione, le feste e le uscite con i ricoverati.",
    "url": "https://archivio.unita.news/assets/derived/1996/12/08/issue_full.pdf#page=24",
    "link": "Apri l’intervista a pagina 14 (PDF)"
  },
  "quai-setaro": {
    "title": "The Gorizia experiment. The genesis of therapeutic practices in Basaglia’s psychiatric community (1962–68)",
    "by": "Marica Setaro",
    "date": "2024",
    "origin": "Capitolo del volume Doing Psychiatry in Postwar Europe, Manchester University Press, pp. 56–83. Setaro esamina le pratiche quotidiane, i resoconti del giornale interno e le difficoltà nell’attribuire una data d’inizio alle assemblee.",
    "url": "https://edoc.hu-berlin.de/server/api/core/bitstreams/da925037-6949-4a7f-9f6f-1285f2d70e34/content#page=71",
    "link": "Leggi il capitolo in accesso aperto (PDF)"
  },
  "quai-picchio": {
    "title": "Il Picchio, giornale dell’Ospedale Psichiatrico Provinciale di Gorizia",
    "by": "Ricoverati e personale infermieristico. Collezione digitale a cura di Veronica Ronchi",
    "date": "Numero 40, luglio 1966",
    "origin": "L’Istituto per gli Incontri Culturali Mitteleuropei consente di sfogliare i fascicoli nel progetto SconfinaMenti. Il numero 40 comprende resoconti delle assemblee di primavera.",
    "url": "https://www.kadmos.info/progetti/sconfinamenti/il-picchio/",
    "link": "Sfoglia i fascicoli del Picchio"
  },
  "quai-foot": {
    "title": "Television documentary, history and memory. An analysis of Sergio Zavoli’s The Gardens of Abel",
    "by": "John Foot",
    "date": "2014",
    "origin": "Journal of Modern Italian Studies, 19, n. 5, pp. 603–624. Nel ricostruire le prime riprese dell’ospedale di Gorizia, Foot data al 1967 una proiezione della Porta aperta e attribuisce il testo del commento a Franca Ongaro.",
    "url": "https://research-information.bris.ac.uk/ws/portalfiles/portal/36001892/FootZavoli.pdf",
    "link": "Leggi lo studio sull’uso delle immagini documentarie (PDF)"
  },
  "quai-film": {
    "title": "La porta aperta",
    "by": "Michele Gandin, regia. Produzione Nexus Film. Archivio Audiovisivo del Movimento Operaio e Democratico",
    "date": "1968, data del catalogo AAMOD",
    "origin": "Il film documenta l’ospedale di Gorizia. La scheda AAMOD rinvia alla copia diffusa sul canale ufficiale dell’archivio.",
    "url": "https://aamod.it/news-dal-patrimonio-16-novembre-1961-basaglia-entra-nel-manicomio-di-gorizia/",
    "link": "Apri la scheda del film all’AAMOD",
    "alternate": {
      "url": "https://www.youtube.com/watch?v=TKCkyO7Ukk0",
      "label": "Guarda il film sul canale AAMOD"
    },
    "player": {
      "title": "La porta aperta",
      "credit": "Michele Gandin · copia diffusa dall’AAMOD · catalogo 1968",
      "url": "https://www.youtube-nocookie.com/embed/TKCkyO7Ukk0?playsinline=1&rel=0"
    }
  }
};

Object.assign(storySources, hospitalSources);
Object.assign(sources, hospitalSources);

const hospitalPlates = {
  "michelettiEncomio": {
    "title": "L’encomio di Geppino Micheletti",
    "src": "assets/micheletti-gu-1947-p3717.webp",
    "width": 1400,
    "height": 470,
    "sourceId": "micheletti_gu_1947",
    "alt": "Ritaglio della Gazzetta Ufficiale. A pagina 3717 si legge il nome di Geppino Micheletti, seguito dal mestiere di chirurgo e dalla motivazione.",
    "caption": "Pola, 18 agosto 1946. La motivazione della medaglia d’argento al valor civile apparve sulla Gazzetta del 19 dicembre 1947, n. 291, p. 3717.",
    "credit": "Gazzetta Ufficiale della Repubblica Italiana, tramite l’Istituto Poligrafico e Zecca dello Stato. Ritaglio dal PDF ufficiale. Riproduzione non autentica e gratuita.",
    "url": "https://www.gazzettaufficiale.it/eli/gu/1947/12/19/291/sg/pdf#page=5",
    "license": {
      "label": "Condizioni della Gazzetta Ufficiale",
      "url": "https://www.gazzettaufficiale.it/"
    },
    "nativeZoom": true
  },
  "michelettiNarni": {
    "title": "Il nome di Micheletti in una commissione a Terni",
    "src": "assets/micheletti-gu-1948-p984.webp",
    "width": 730,
    "height": 1200,
    "sourceId": "micheletti_gu_1948",
    "alt": "Colonna a stampa del decreto dell’11 febbraio 1948. Fra i componenti della commissione si legge il nome di Geppino Micheletti con il suo incarico a Narni.",
    "caption": "Il decreto dell’11 febbraio 1948 nomina la commissione per i posti di ostetrica condotta nella provincia di Terni. Gazzetta Ufficiale del 22 marzo 1948, n. 68, p. 984.",
    "credit": "Gazzetta Ufficiale della Repubblica Italiana, tramite l’Istituto Poligrafico e Zecca dello Stato. Ritaglio dal PDF ufficiale. Riproduzione non autentica e gratuita.",
    "url": "https://www.gazzettaufficiale.it/eli/gu/1948/03/22/68/sg/pdf#page=12",
    "license": {
      "label": "Condizioni della Gazzetta Ufficiale",
      "url": "https://www.gazzettaufficiale.it/"
    },
    "nativeZoom": true
  }
};

Object.assign(personImages, hospitalPlates);
Object.assign(plates, hospitalPlates);

Object.assign(people, {
  "geppino-micheletti": {
    "name": "Geppino Micheletti",
    "years": "1946–1961",
    "place": "Pola / Pula e Narni",
    "placeId": "pola",
    "eraId": "esodo",
    "headline": "Un chirurgo fra l’ospedale di Pola e quello di Narni",
    "teaser": "Carlo e Renzo sono i nomi dei due figli che Geppino Micheletti perse a Vergarolla. Nel 1956, dieci anni dopo la strage, scrisse di loro ai lettori de L’Arena di Pola. A quella data lavorava già da anni come chirurgo in Umbria.",
    "sections": [
      {
        "title": "All’ospedale di Pola",
        "text": "Il 18 agosto 1946 i feriti di Vergarolla cominciarono ad arrivare all’ospedale di Pola. Micheletti prestò loro le prime cure. La motivazione della sua medaglia d’argento racconta che fra le persone portate in ospedale scorse il corpo di uno dei figli. Continuò a prestare soccorso. Durante il lavoro gli arrivò anche la notizia della morte dell’altro figlio, del fratello e della cognata.",
        "refs": [
          "micheletti_gu_1947",
          "micheletti_arena_1956"
        ]
      },
      {
        "title": "Una professione che ricompare in due atti",
        "text": "Dal 16 giugno 1947 Micheletti lavorò come primario chirurgo all’Ospedale degli Infermi di Narni. La data è riportata nella deliberazione con cui, nel 1973, l’ospedale ricordò il suo servizio. In un atto del 1948 compare con un altro incarico locale, primario ostetrico del brefotrofio. Il suo nome è fra quelli di chi doveva esaminare le candidate ai posti di ostetrica nei comuni della provincia di Terni.",
        "refs": [
          "micheletti_ospedale_1973",
          "micheletti_gu_1948"
        ]
      },
      {
        "title": "Carlo e Renzo in prima pagina",
        "text": "Per il decimo anniversario L’Arena di Pola pubblicò una lettera firmata dal padre. La prima pagina dell’8 agosto 1956 porta i nomi di Carlo e Renzo e una fotografia dei bambini. Scrivendo ai concittadini ormai dispersi, Micheletti consegnava al giornale un ricordo familiare. La pagina si può sfogliare nella raccolta digitalizzata dell’Università di Pola.",
        "refs": [
          "micheletti_arena_1956"
        ]
      },
      {
        "title": "Le date dei riconoscimenti",
        "text": "Il consiglio comunale di Pola deliberò una medaglia di benemerenza il 29 agosto 1946. Il decreto statale per la medaglia d’argento al valor civile porta la data del 2 ottobre 1947. Nel 1973 fu l’ospedale di Narni a deliberare una propria medaglia d’oro. Nel 2025 il Quirinale ha registrato un’onorificenza di altro tipo, la medaglia d’oro al merito della sanità pubblica, conferita alla memoria. Ogni atto dice chi formulò il riconoscimento e quanto tempo era passato dal lavoro svolto a Pola.",
        "refs": [
          "micheletti_radivo",
          "micheletti_gu_1947",
          "micheletti_ospedale_1973",
          "micheletti_quirinale_2025"
        ]
      }
    ],
    "record": {
      "title": "Due modi di ricordare il 18 agosto",
      "body": "La pagina della Gazzetta indica il luogo, il giorno e il mestiere del decorato. Nella motivazione i figli compaiono attraverso il rapporto di parentela. La prima pagina del giornale del 1956 restituisce i loro nomi. Leggere accanto l’encomio e la lettera permette di riconoscere il lavoro del medico e il lutto del padre.",
      "quote": "Io non so scrivere se non col cuore",
      "quoteCredit": "Geppino Micheletti, L’Arena di Pola, 8 agosto 1956, p. 1.",
      "refs": [
        "micheletti_arena_1956",
        "micheletti_gu_1947"
      ]
    },
    "plateId": "michelettiEncomio",
    "secondPlate": "michelettiNarni",
    "pair": "claudio-bronzin"
  },
  "enzo-quai": {
    "name": "Enzo Quai",
    "years": "1962–1996",
    "place": "Gorizia, ospedale psichiatrico provinciale",
    "placeId": "gorizia",
    "eraId": "frontiera",
    "headline": "Il falegname che costruì una pista da ballo nell’ospedale",
    "teaser": "Nel 1962 Enzo Quai cercava un posto sicuro. Al colloquio per diventare infermiere Franco Basaglia gli chiese che cosa sapesse fare. Quai rispose che era falegname. Quel mestiere gli sarebbe servito in un’occasione che difficilmente si sarebbe aspettato.",
    "sections": [
      {
        "title": "Una festa aperta alla città",
        "text": "Quai raccontò a Michele Sartori che, quando cominciarono a organizzare feste nell’ospedale, preparava lui il tavolato su cui si ballava. I ricoverati cucinavano e servivano a tavola. Arrivavano anche persone da fuori. Nell’intervista del 1996 il lavoro per quelle feste occupa un posto accanto alla rimozione delle reti che dividevano i reparti.",
        "refs": [
          "quai-unita"
        ]
      },
      {
        "title": "Chi prendeva la parola in assemblea",
        "text": "Alle riunioni della comunità si incontravano ricoverati, infermieri e medici. Dal resoconto dell’assemblea del 5 aprile 1966, studiato da Marica Setaro, emerge perché alcuni ricoverati restavano in silenzio. C’era chi pensava che i medici fossero lì per sorvegliarlo e chi temeva il giudizio delle altre persone presenti. Alcuni incontri furono raccontati sulle pagine del Picchio, il giornale che i ricoverati e il personale infermieristico redigevano dentro l’ospedale. Il fascicolo 40 uscì nel luglio 1966.",
        "refs": [
          "quai-setaro",
          "quai-picchio"
        ]
      },
      {
        "title": "Le spese per uscire",
        "text": "Una volta Quai sollevò in assemblea un problema pratico. Quando accompagnava i ricoverati fuori, pagava di tasca propria. Nel ricordare lo scambio con il direttore, molti anni dopo, l’infermiere parlava anche della differenza di reddito che pesava su quelle uscite. Nel documentario La porta aperta si vede l’ospedale negli stessi anni. John Foot attribuisce a Franca Ongaro il testo del commento.",
        "refs": [
          "quai-unita",
          "quai-foot",
          "quai-film"
        ]
      },
      {
        "title": "Oltre il muro del parco",
        "text": "Nella Gorizia degli anni Sessanta la frontiera statale correva accanto all’ospedale. Quai ricordava le torrette e le pattuglie jugoslave dall’altra parte del muro. Quando nel 1996 il giornalista percorse il parco con lui, dall’altra parte c’era la Slovenia. Le reti interne dividevano i reparti dell’ospedale. Oltre il perimetro del parco si passava da uno Stato a un altro.",
        "refs": [
          "quai-unita",
          "quai-setaro"
        ]
      }
    ],
    "record": {
      "title": "Da dove viene la voce di Quai",
      "body": "Nel 1996 Quai era ancora in servizio. Sartori lo accompagnò nei luoghi in cui aveva lavorato e trascrisse il suo racconto. Il giornale dell’ospedale, Il Picchio, permette di tornare alle parole pubblicate durante l’esperienza di Gorizia. La collezione ricostruita dall’Istituto per gli Incontri Culturali Mitteleuropei comprende anche il numero 40.",
      "quote": "Lavoravo da falegname, ma cercavo il posto sicuro.",
      "quoteCredit": "Enzo Quai a Michele Sartori, l’Unità, 8 dicembre 1996, p. 14.",
      "refs": [
        "quai-unita",
        "quai-picchio"
      ]
    },
    "playerSource": "quai-film",
    "pair": "leonarda-sircelj"
  }
});

Object.assign(parallelReadings, {
  "vergarolla-due-testimonianze": {
    "title": "Vergarolla, dal pontile all’ospedale",
    "places": "Pola / Pula",
    "period": "1946–1956, memoria orale fino al 2026",
    "teaser": "Claudio Bronzin aveva undici anni e si trovava sul pontile. Geppino Micheletti prestò soccorso ai feriti nell’ospedale di Pola. Ciò che accadde il 18 agosto 1946 raggiunse ciascuno in un luogo diverso e lasciò tracce in documenti scritti a distanza di anni.",
    "people": [
      "claudio-bronzin",
      "geppino-micheletti"
    ],
    "documents": [
      {
        "person": "claudio-bronzin",
        "date": "2022 e 2026 · interviste",
        "title": "Chi mancava all’appello",
        "text": "Bronzin ricordava di essere corso con Marisa a cercare i genitori. Solo nelle ore successive seppe che suo padre aveva trovato la sorella Francesca all’ospedale. Per due giorni la famiglia cercò il piccolo Mario. Una coppia lo aveva accolto senza riuscire a fargli dire il suo nome. L’intervista conserva così anche il tempo dell’attesa.",
        "refs": [
          "bronzin-voce",
          "bronzin-pontile",
          "bronzin-firenze"
        ]
      },
      {
        "person": "geppino-micheletti",
        "date": "1947 e 1956 · encomio e lettera",
        "title": "Come si chiamavano i figli del chirurgo",
        "text": "La motivazione della medaglia d’argento descrive l’arrivo dei feriti e il momento in cui il chirurgo scorse il corpo di uno dei figli. Nel 1956 fu il padre a scrivere su L’Arena di Pola. Il giornale pubblicò i nomi e la fotografia di Carlo e Renzo. Questi due documenti permettono di passare dal linguaggio di un atto dello Stato al ricordo che Micheletti affidò ai concittadini.",
        "refs": [
          "micheletti_gu_1947",
          "micheletti_arena_1956"
        ]
      }
    ],
    "sequence": [
      [
        "18 agosto 1946",
        "L’esplosione avviene a Vergarolla mentre si svolge una manifestazione sportiva. I feriti arrivano all’ospedale di Pola.",
        [
          "vergarolla-dukovski",
          "micheletti_gu_1947"
        ]
      ],
      [
        "12 febbraio 1947",
        "La famiglia di Bronzin lascia Pola in nave. Proseguirà per Firenze.",
        [
          "bronzin-pontile",
          "bronzin-varutti"
        ]
      ],
      [
        "8 agosto 1956",
        "L’Arena di Pola pubblica la lettera di Micheletti per il decimo anniversario.",
        [
          "micheletti_arena_1956"
        ]
      ]
    ],
    "closingTitle": "Dove finisce il campo visivo di una testimonianza",
    "closing": "Bronzin racconta la fuga dal pontile e le notizie arrivate dai familiari. L’encomio ricostruisce le azioni del chirurgo durante i soccorsi, mentre la lettera del 1956 conserva la sua voce di padre. Per la questione delle responsabilità occorre leggere anche l’inchiesta delle autorità alleate. Concluse che l’esplosione era intenzionale, senza identificare gli autori.",
    "closingRefs": [
      "bronzin-pontile",
      "micheletti_gu_1947",
      "micheletti_arena_1956",
      "vergarolla-dukovski"
    ],
    "era": "esodo"
  }
});
