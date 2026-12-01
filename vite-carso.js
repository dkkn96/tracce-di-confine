"use strict";

const carsoSources = {
  "perincic_2013": {
    "title": "Lipa pamti ili o kolektivnoj memoriji jednog ratnog zločina iz II. svjetskog rata",
    "by": "Tea Perinčić",
    "date": "2013 (inserito su Hrčak il 19 giugno 2014)",
    "origin": "Časopis za povijest Zapadne Hrvatske, vol. 8, pp. 153–165. A p. 159 il passo di Pavica con la nota 13. La nota 2 indica l’intervista del 2013 in cui Danica spiegò il suo conteggio delle vittime.",
    "url": "https://hrcak.srce.hr/file/212290#page=4",
    "link": "Leggi le parole di Pavica a pagina 159 (PDF)",
    "alternate": {
      "url": "https://hrcak.srce.hr/143909",
      "label": "Scheda della rivista su Hrčak"
    }
  },
  "drascic_2013": {
    "title": "Lipa – malo mjesto s velikom pričom. Intervju s Danicom Maljavac",
    "by": "Martina Draščić",
    "date": "2013 (intervista svolta il 23 giugno 2012)",
    "origin": "Časopis za povijest Zapadne Hrvatske, vol. 8, pp. 167–177. L’introduzione data il colloquio al 23 giugno 2012. Le risposte di Maljavac riguardano il paese, la sua formazione a Fiume e il lavoro di conservazione della raccolta.",
    "url": "https://hrcak.srce.hr/file/212292#page=3",
    "link": "Leggi la conversazione con Danica Maljavac (PDF)",
    "alternate": {
      "url": "https://hrcak.srce.hr/143911",
      "label": "Scheda dell’intervista su Hrčak"
    }
  },
  "matulji_museum": {
    "title": "Memorijalni centar Lipa pamti",
    "by": "Općina Matulji",
    "date": "s.d. (pagina istituzionale)",
    "origin": "Pagina istituzionale che documenta l’apertura del nuovo Memorial Centre nell’aprile 2015, sul luogo del precedente Spomen muzej, e riporta il dato di 269 abitanti uccisi il 30 aprile 1944.",
    "url": "https://matulji.hr/portal/lipa-pamti/",
    "link": "Scheda del Memorial Centre sul sito del Comune"
  },
  "istrapedia_lipa": {
    "title": "Lipa",
    "by": "Maurizio Levak",
    "date": "8 dicembre 2022",
    "origin": "Voce enciclopedica di Istrapedia: Lipa/Lippa di Elsane, collocazione geografica e amministrativa, eccidio del 30 aprile 1944 e storia dello Spomen-muzej e del Memorial Centre.",
    "url": "https://www.istrapedia.hr/hr/natuknice/4330/lipa",
    "link": "Leggi la voce su Lipa nell’enciclopedia regionale"
  },
  "commons_eksterijer": {
    "title": "File:Eksterijer.jpg",
    "by": "Vanagovic",
    "date": "13 maggio 2015",
    "origin": "Fotografia originale dell’esterno del Memorial Centre Lipa pamti; la pagina Commons la dichiara opera propria dell’autore e la pubblica con licenza CC BY-SA 4.0. Il WebP locale è una conversione ridimensionata dell’originale JPEG.",
    "url": "https://commons.wikimedia.org/wiki/File:Eksterijer.jpg",
    "link": "Verifica provenienza e licenza della fotografia"
  },
  "elenco_1959": {
    "title": "Le deportazioni nella Venezia Giulia: primo elenco degli scomparsi",
    "by": "Comitato italiano per lo studio del problema dei rifugiati",
    "date": "1959",
    "origin": "Volume a stampa, p. 20 (p. 13 del PDF), voce «Bressan dott. Guido». La voce riporta professione, arresto, trasferimento e avvistamento nel 1947. Non indica il testimone, l’ospedale o la fonte di queste notizie.",
    "url": "https://www.federesuli.org/wp-content/uploads/2018/08/Deportazioni_in_Venezia_Giulia_1959.pdf#page=13",
    "link": "Apri la voce su Bressan a p. 20 (p. 13 del PDF)"
  },
  "albo_medici": {
    "title": "Centenario Ordini Medici d’Italia 100. Dalla Camera dei Medici della Principesca Contea di Gorizia e Gradisca ai giorni nostri: la lunga storia di un piccolo Ordine",
    "by": "A cura di Erica Cettul; Ordine dei Medici Chirurghi e degli Odontoiatri della provincia di Gorizia",
    "date": "2010",
    "origin": "Pubblicazione dell’Ordine per il centenario; p.26 dell’Albo d’onore riporta Guido Bressan come deportato in Jugoslavia nel maggio 1945.",
    "url": "https://ordinemedici-go.it/wp-content/uploads/2019/01/OP_CENTENARIO-OMCEO-GORIZIA.pdf#page=26",
    "link": "Consulta l’Albo d’onore (p. 26 a stampa)"
  },
  "brulc_2006": {
    "title": "Izjava župana Mirka Brulca glede predaje seznama deportirancev Občini Gorica (IT)",
    "by": "Mirko Brulc, sindaco di Nova Gorica",
    "date": "9 marzo 2006",
    "origin": "Dichiarazione municipale sulla lista diversa preparata dalla storica Nataša Nemec e consegnata al sindaco di Gorizia nel dicembre 2005. Brulc avverte che poteva comprendere persone ancora vive o rientrate e che in molti casi non era stato possibile stabilire il luogo di morte; non fornisce un riscontro individuale su Bressan.",
    "url": "https://www.nova-gorica.si/sl/novice/izjava-zupana-mirka-brulca-glede-predaje-seznama-deportirancev-obcini-gorica-it/",
    "link": "Leggi la dichiarazione sul sito del Comune di Nova Gorica"
  }
};

Object.assign(storySources, carsoSources);
Object.assign(sources, carsoSources);

const carsoPlates = {
  "lipa_memoriale_2015": {
    "title": "Esterno del Memorial Centre Lipa pamti",
    "src": "assets/lipa-memoriale-2015.webp",
    "width": 1700,
    "height": 850,
    "sourceId": "commons_eksterijer",
    "alt": "Edificio bianco del Memorial Centre Lipa pamti, con panchine nel giardino e il paesaggio del Carso sullo sfondo.",
    "caption": "Il centro memoriale di Lipa il 13 maggio 2015, poche settimane dopo l’apertura. La fotografia mostra l’esterno dell’edificio lungo la strada del paese.",
    "credit": "Vanagovic / Wikimedia Commons · fotografia integrale ridimensionata e convertita in WebP · CC BY-SA 4.0.",
    "url": "https://commons.wikimedia.org/wiki/File:Eksterijer.jpg",
    "license": {
      "label": "CC BY-SA 4.0",
      "url": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  }
};

Object.assign(personImages, carsoPlates);
Object.assign(plates, carsoPlates);

Object.assign(places, {
  "lipa": {
    "name": "Lipa / Lippa di Elsane",
    "region": "Carso liburnico · Comune di Matulji",
    "years": "Il paese ricostruito e la vecchia scuola",
    "intro": "Il 30 aprile 1944 l’uccisione di 269 abitanti e l’incendio delle case cambiarono la vita del paese. I sopravvissuti vollero ricostruirlo. Di fronte ai ruderi di tre case sorse, nell’edificio della scuola, il museo della memoria.",
    "text": "Lipa si trova sul Carso liburnico, nel Comune di Matulji, vicino al confine sloveno. Istrapedia riporta anche il nome italiano Lippa di Elsane. L’insegnante Danica Maljavac accolse i visitatori nella raccolta aperta nel 1968. Il nuovo centro Lipa pamti aprì nell’aprile 2015, nell’edificio del precedente museo. Sulla carta il punto indica il centro memoriale, lungo la strada principale del paese.",
    "refs": [
      "istrapedia_lipa",
      "perincic_2013",
      "matulji_museum"
    ],
    "links": [
      [
        "vite/pavica-simcic-perceva",
        "Pavica e il ritorno al paese"
      ],
      [
        "vite/danica-maljavac",
        "Il lavoro di Danica al museo"
      ],
      [
        "atlante/occupazioni",
        "Guerra e occupazioni nell’Adriatico"
      ]
    ]
  }
});

const carsoDocumentEntries = [
  {
    "id": "lipa-centro-2015",
    "title": "L’edificio del centro memoriale di Lipa",
    "date": "13 maggio 2015 · fotografia",
    "plates": [
      "lipa_memoriale_2015"
    ],
    "sourceId": "commons_eksterijer",
    "topic": "Ritratti e luoghi",
    "note": "La fotografia mostra l’esterno del Memorial Centre Lipa pamti. La data e l’autore sono riportati nella scheda del file originale; lo scatto risale a poche settimane dopo l’apertura del nuovo centro.",
    "related": [
      {
        "href": "#vite/danica-maljavac",
        "label": "La maestra e la raccolta memoriale"
      },
      {
        "href": "#luoghi/lipa",
        "label": "Lipa, il paese e la vecchia scuola"
      }
    ],
    "rightsNote": "Vanagovic / Wikimedia Commons · fotografia integrale ridimensionata e convertita in WebP · CC BY-SA 4.0."
  }
];

Object.assign(people, {
  "pavica-simcic-perceva": {
    "name": "Pavica Simčić Perčeva",
    "place": "Lipa, nel Carso liburnico",
    "placeId": "lipa",
    "eraId": "occupazioni",
    "years": "1944",
    "headline": "Il giorno in cui a Pavica toccò portare i viveri a Lisac",
    "teaser": "Domenica 30 aprile 1944 il comitato di Lipa mandò Pavica, Tonka e Marica a portare viveri ai partigiani. Durante la loro assenza soldati tedeschi e fascisti italiani uccisero gli abitanti rimasti in paese. Al ritorno le tre donne dovettero capire chi mancava e dove cercarlo.",
    "sections": [
      {
        "title": "La strada per Lisac",
        "text": "A Lipa si facevano i turni per portare da mangiare ai partigiani. Un membro del comitato avvertiva le famiglie a cui toccava. Quel giorno Pavica Simčić Perčeva, Tonka Jakšetić e Marica Simčić presero il cibo già preparato e lo portarono a Lisac, a circa un’ora di cammino. Pavica ricordava di avere fatto molte volte quella strada.",
        "refs": [
          "perincic_2013"
        ]
      },
      {
        "title": "Le soglie delle case",
        "text": "In un luogo chiamato Kal le tre donne incontrarono Marija Jakšetić, che era uscita al pascolo con le vacche. Rientrarono di nascosto a Lipa. Videro persone uccise sulle soglie delle case e sperarono che gli abitanti che mancavano fossero stati portati via, forse in un campo. Tea Perinčić ricostruisce anche quel momento di incertezza, prima che nei villaggi vicini arrivassero altre notizie.",
        "refs": [
          "perincic_2013"
        ]
      },
      {
        "title": "Come si ricostruì il numero delle vittime",
        "text": "Molti anni dopo Danica Maljavac confrontò gli elenchi delle vittime con i registri del paese. Il centro della memoria di Lipa ricorda 269 persone uccise. Del 30 aprile il racconto di Pavica conserva un’altra traccia, il giro dei viveri che quella domenica portò tre donne fuori da Lipa e ciò che videro al ritorno.",
        "refs": [
          "perincic_2013",
          "matulji_museum"
        ]
      }
    ],
    "record": {
      "title": "Le parole sulla consegna",
      "body": "La storica Tea Perinčić riporta le parole di Pavica a p. 159 del suo studio. La nota 13 rinvia a p. 35 del capitolo sul museo pubblicato nel 2011 da Danica Maljavac e Marica Gaberšnik. Il brano in prima persona riguarda la consegna dei viveri. Il rientro attraverso Kal è ricostruito nelle righe successive.",
      "quote": "Primile smo već pripremljenu hranu",
      "quoteLang": "hr",
      "translation": "Ricevemmo il cibo già pronto.",
      "quoteCredit": "Pavica Simčić Perčeva, citata da Tea Perinčić, p. 159, nota 13.",
      "refs": [
        "perincic_2013"
      ]
    },
    "pair": "danica-maljavac"
  },
  "danica-maljavac": {
    "name": "Danica Maljavac",
    "place": "Lipa e Fiume / Rijeka",
    "placeId": "lipa",
    "eraId": "frontiera",
    "years": "1968–2015",
    "headline": "La maestra che ricostruì i nomi delle vittime di Lipa",
    "teaser": "Quando il direttore della scuola di Matulji le propose un lavoro nel museo di Lipa, Danica stava ancora terminando gli studi. Era cresciuta in paese. Le scolaresche che avrebbe accolto entravano nell’edificio restaurato della vecchia scuola, di fronte ai resti di tre case incendiate nel 1944.",
    "sections": [
      {
        "title": "Le settimane a Fiume",
        "text": "Per frequentare il ginnasio Danica si trasferì a Fiume, dove abitava sua nonna. Fra la città e Lipa mancava un autobus quotidiano. Nell’intervista a Martina Draščić ricordò il teatro e le passeggiate a Fiume, e la voglia di tornare a casa nel fine settimana. Alla Facoltà pedagogica studiò storia e geografia.",
        "refs": [
          "drascic_2013"
        ]
      },
      {
        "title": "Il primo marzo del 1969",
        "text": "La raccolta memoriale fu inaugurata il 15 dicembre 1968. Danica ricordava separatamente il giorno in cui cominciò a lavorarci, il 1° marzo 1969. Accompagnava i visitatori, lavorava con i bambini e ascoltava le persone del paese. Nella sua famiglia la nonna si era salvata perché era uscita al pascolo con il bestiame.",
        "refs": [
          "drascic_2013"
        ]
      },
      {
        "title": "I nomi nei registri del paese",
        "text": "Danica raccontò di avere cominciato annotando in un quaderno le case del paese. Un elenco di scomparsi pubblicato nel 1961 l’aiutò nel confronto dei nomi. Una madre le segnalò l’assenza del figlio, nato a Klana e ucciso mentre si trovava dalla nonna a Lipa. Perinčić descrive anche il confronto con i registri del paese. Il centro memoriale ricorda 269 persone uccise.",
        "refs": [
          "drascic_2013",
          "perincic_2013",
          "matulji_museum"
        ]
      },
      {
        "title": "Che cosa conservare",
        "text": "Nel 1989 il museo chiuse ufficialmente per mancanza di fondi. Danica continuò a occuparsi della raccolta e ad accogliere visitatori anche dopo la fine del suo incarico. Nel 2012 raccontò dei danni provocati dall’umidità e della raccolta etnografica trasferita a Pisino per conservarla. All’epoca dell’intervista il restauro doveva ancora iniziare. Nell’aprile 2015 aprì il nuovo centro memoriale. La fotografia fu scattata il mese dopo.",
        "refs": [
          "perincic_2013",
          "drascic_2013",
          "matulji_museum",
          "commons_eksterijer"
        ]
      }
    ],
    "record": {
      "title": "Due interviste, due date",
      "body": "Martina Draščić intervistò Danica il 23 giugno 2012 e pubblicò la conversazione nel 2013. In un altro incontro, il 28 ottobre 2013, tre ricercatori raccolsero la sua spiegazione su come aveva contato le vittime. Perinčić ne indica la segnatura nella mediateca del Museo marittimo e storico del Litorale croato di Fiume.",
      "refs": [
        "drascic_2013",
        "perincic_2013"
      ]
    },
    "pair": "pavica-simcic-perceva",
    "plateId": "lipa_memoriale_2015",
    "otherPlaceIds": [
      "fiume"
    ]
  },
  "guido-bressan": {
    "name": "Guido Bressan",
    "place": "Gorizia, con una notizia riferita da Lubiana",
    "placeId": "gorizia",
    "eraId": "violenze",
    "years": "1945–1947",
    "headline": "Un medico di Gorizia nell’elenco degli scomparsi",
    "teaser": "Del medico Guido Bressan resta una notizia singolare. Un elenco pubblicato nel 1959 riferiva che, due anni dopo il suo arresto a Gorizia, qualcuno lo aveva visto esercitare la professione in un ospedale di Lubiana. La scheda non dice chi lo riconobbe.",
    "sections": [
      {
        "title": "La notte fra il 2 e il 3 maggio",
        "text": "Il volume Le deportazioni nella Venezia Giulia colloca l’arresto di Bressan a Gorizia nella notte fra il 2 e il 3 maggio 1945 e il trasferimento a Lubiana al 7 maggio. La notizia fu stampata quattordici anni dopo. Per distinguere il medico dagli altri nomi sulla stessa pagina, la scheda riporta i genitori e la data di nascita a Gorizia, il 15 agosto 1901.",
        "refs": [
          "elenco_1959"
        ]
      },
      {
        "title": "Un ospedale senza nome",
        "text": "La stessa voce riporta l’avvistamento nell’aprile 1947 e il dettaglio del lavoro in ospedale. Restano sconosciuti tanto l’ospedale quanto la persona che avrebbe incontrato il medico. Gli autori chiudono la voce dicendo di non avere saputo più nulla. A quel punto si ferma la ricostruzione documentata della sua sorte.",
        "refs": [
          "elenco_1959"
        ]
      },
      {
        "title": "Il ricordo dei colleghi",
        "text": "Nel 2010 l’Ordine dei medici di Gorizia dedicò una pagina del volume del centenario ai colleghi scomparsi. Accanto a Guido Bressan indicò la deportazione in Jugoslavia nel maggio 1945. Le poche parole dell’Albo d’onore conservano la memoria della professione. Non precisano che cosa accadde dopo il trasferimento.",
        "refs": [
          "albo_medici"
        ]
      }
    ],
    "record": {
      "title": "Che cosa significa trovare un nome in un elenco",
      "body": "La voce del 1959 si chiude subito dopo la notizia dell’ospedale, senza dare il nome del testimone o indicare la provenienza delle informazioni. Una lista diversa, preparata dalla storica Nataša Nemec e consegnata al Comune di Gorizia nel 2005, nacque da altre ricerche. Il sindaco di Nova Gorica, Mirko Brulc, spiegò nel 2006 che in quella seconda raccolta potevano comparire anche persone rientrate. La precisazione aiuta a leggere gli elenchi. Per Bressan la notizia individuale resta quella riportata nel volume del 1959.",
      "quote": "Poi nulla si è più saputo di lui.",
      "quoteCredit": "Le deportazioni nella Venezia Giulia, 1959, p. 20, voce «Bressan dott. Guido».",
      "refs": [
        "elenco_1959",
        "albo_medici",
        "brulc_2006"
      ]
    }
  }
});
