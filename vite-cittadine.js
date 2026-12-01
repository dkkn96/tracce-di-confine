"use strict";

const citySources = {
  "morpurgo-1838": {
    "title": "Lettera autografa a Samuel David Luzzatto",
    "by": "Rachel Luzzatto Morpurgo",
    "date": "Trieste, 12 dicembre 1838",
    "origin": "Roma, Centro Bibliografico Tullia Zevi dell’Unione delle Comunità Ebraiche Italiane, fondo Samuel David Luzzatto, doc. 2496. Il catalogo del Museo Nazionale dell’Ebraismo Italiano e della Shoah descrive la lettera e il sonetto.",
    "url": "https://www.museoferrara.it/resources/pdf/books/3/files/assets/basic-html/page16.html",
    "link": "Guarda l’autografo e la didascalia nel catalogo MEIS"
  },
  "morpurgo-lettera-iv": {
    "title": "Lettera IV a Shadal, in Ugav Rachel",
    "by": "Rachel Morpurgo. Edizione postuma a cura di Vittorio Chayim Castiglioni",
    "date": "Trieste, 10 sivan 5610 (1850). Pubblicazione nel 1890",
    "origin": "La raccolta Ugav Rachel riunisce poesie e lettere. L’edizione digitale del progetto Ben-Yehuda conserva le intestazioni delle singole lettere e il testo in ebraico. Il destinatario della quarta è a Padova.",
    "url": "https://benyehuda.org/read/58906#heading-4",
    "link": "Leggi la lettera IV in ebraico",
    "alternate": {
      "url": "https://www.nli.org.il/he/books/NNL_ALEPH990019932500205171/NLI",
      "label": "Il volume nel catalogo della Biblioteca nazionale d’Israele"
    }
  },
  "morpurgo-cohen": {
    "title": "La poesia di Rachel Morpurgo",
    "by": "Tova Cohen",
    "date": "2016",
    "origin": "Dipartimento di Letteratura ebraica, Università Bar-Ilan. La monografia esamina la formazione di Morpurgo, le sue poesie e i carteggi nella Trieste dell’Ottocento.",
    "url": "https://hebrew-literature.biu.ac.il/node/1400",
    "link": "Scheda della monografia all’Università Bar-Ilan"
  },
  "morpurgo-stampa": {
    "title": "נשים בעיתונות העברית – ההתחלות (Le donne nella stampa ebraica. Gli inizi)",
    "by": "Nurit Govrin",
    "date": "2008",
    "origin": "Capitolo del terzo volume di Kriat HaDorot, Gerusalemme, Carmel. Ricostruisce la pubblicazione della prima poesia di Morpurgo nel periodico viennese nel 1847.",
    "url": "https://benyehuda.org/read/53482",
    "link": "Leggi la ricerca di Nurit Govrin"
  },
  "morpurgo-ritratto": {
    "title": "Ritratto di Rachel Morpurgo pubblicato in Ugav Rachel",
    "by": "Ritratto riprodotto nella raccolta curata da Vittorio Chayim Castiglioni",
    "date": "1890, data del volume",
    "origin": "Il repertorio di Wikimedia Commons identifica come fonte la raccolta uscita dopo la morte della poetessa. La data si riferisce alla pubblicazione del libro.",
    "url": "https://commons.wikimedia.org/wiki/File:Morpurgophoto.jpg",
    "link": "Provenienza e pubblico dominio del ritratto"
  },
  "mandic-biografia": {
    "title": "Mandić, Matko",
    "by": "Hrvatski biografski leksikon, Leksikografski zavod Miroslav Krleža",
    "date": "Edizione digitale",
    "origin": "La voce ricostruisce gli studi di Mandić a Pisino, Segna e Fiume, il periodo a Praga, l’insegnamento a Zagabria e il lavoro di redazione a Trieste.",
    "url": "https://hbl.lzmk.hr/clanak/mandic-matko",
    "link": "Leggi la biografia di Mandić nel lessico croato"
  },
  "mandic-giornale": {
    "title": "Naša sloga, n. 34, anno XXX, prima pagina",
    "by": "Redazione di Naša sloga",
    "date": "Pola, 28 settembre 1899",
    "origin": "Istarske novine online, Biblioteca universitaria di Pola. Sotto la testata compaiono i responsabili del giornale. Nella terza colonna il resoconto delle ammissioni riporta i conteggi e le provenienze degli iscritti.",
    "url": "https://ino.unipu.hr/data/nasa_sloga/1899/34.pdf#page=1",
    "link": "Apri la prima pagina nel facsimile di Pola (PDF)",
    "alternate": {
      "url": "https://www.ino.com.hr/projekt-ino",
      "label": "Condizioni di consultazione della biblioteca"
    }
  },
  "mandic-ginnasio": {
    "title": "Il ginnasio croato di Pisino nelle pagine di Naša sloga",
    "by": "Josip Šiklić",
    "date": "Intervento del 2020, pubblicato in Pazinski memorijal, vol. 34–35",
    "origin": "Pazinski memorijal, pp. 99–108. Il saggio segue la campagna per la scuola, l’apertura nell’ex caserma e i primi esami. Per il resoconto delle ammissioni si veda direttamente il n. 34 del giornale.",
    "url": "https://www.kcspi-pazin.hr/wp-content/uploads/2023/10/pazinski_memorijal-34-35.pdf#page=104",
    "link": "Leggi il saggio sul ginnasio (PDF)"
  },
  "mandic-ritratto": {
    "title": "Mate Mandić, ritratto pubblicato in Dom i Sviet",
    "by": "Theodor Mayerhofer",
    "date": "15 giugno 1889",
    "origin": "Dom i Sviet, n. 12, p. 191. La tavola uscì dieci anni prima dell’apertura del ginnasio croato. Per le date di vita di Mandić (1849–1915) si veda il lessico biografico croato, che corregge la data di nascita riportata nella descrizione del file.",
    "url": "https://commons.wikimedia.org/wiki/File:Mate_Mandi%C4%87_1889_Mayerhofer.png",
    "link": "Ritratto di Mayerhofer con fonte e condizioni d’uso"
  },
  "pisino-citta": {
    "title": "Pazin / Pisino / Mitterburg",
    "by": "Istrapedia, enciclopedia regionale dell’Istria",
    "date": "Voce geografica e storica, edizione online",
    "origin": "La voce descrive la posizione della città nell’Istria centrale, la sua storia e gli istituti scolastici. Il punto sulla carta indica il centro abitato.",
    "url": "https://www.istrapedia.hr/hr/natuknice/529/pazin",
    "link": "Pisino nell’enciclopedia regionale"
  }
};

Object.assign(storySources, citySources);
Object.assign(sources, citySources);

const cityImages = {
  "morpurgo1890": {
    "title": "Rachel Luzzatto Morpurgo nel volume del 1890",
    "src": "assets/morpurgo-ritratto-1890.jpg",
    "width": 370,
    "height": 489,
    "sourceId": "morpurgo-ritratto",
    "alt": "Ritratto ovale in bianco e nero di Rachel Morpurgo. Indossa un abito scuro con colletto bianco.",
    "caption": "Il ritratto accompagna la raccolta di poesie e lettere Ugav Rachel, uscita nel 1890. La poetessa era morta nel 1871.",
    "credit": "Ugav Rachel, 1890 · riproduzione da Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Morpurgophoto.jpg",
    "license": {
      "label": "Pubblico dominio (PDM 1.0)",
      "url": "https://creativecommons.org/publicdomain/mark/1.0/"
    }
  },
  "mandic1889": {
    "title": "Il ritratto di Mandić a stampa",
    "src": "assets/mandic-mayerhofer-1889.webp",
    "width": 895,
    "height": 1099,
    "sourceId": "mandic-ritratto",
    "alt": "Ritratto disegnato a mezzo busto di Matko Mandić con i baffi, in giacca e cravatta.",
    "caption": "Nel giugno 1889 Dom i Sviet pubblicò questo ritratto di Matko Mandić opera di Theodor Mayerhofer. In quegli anni Mandić dirigeva Naša sloga a Trieste.",
    "credit": "Theodor Mayerhofer · Dom i Sviet, 15 giugno 1889, n. 12, p. 191 · Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Mate_Mandi%C4%87_1889_Mayerhofer.png",
    "license": {
      "label": "Pubblico dominio (PDM 1.0)",
      "url": "https://creativecommons.org/publicdomain/mark/1.0/"
    }
  }
};

Object.assign(personImages, cityImages);
Object.assign(plates, cityImages);

Object.assign(places, {
  "pisino": {
    "name": "Pisino / Pazin",
    "region": "Istria centrale",
    "years": "La scuola e la lingua d’insegnamento",
    "intro": "Nel settembre 1899 l’ex caserma sul Buraj accolse il ginnasio statale croato. A Pisino arrivarono studenti dall’entroterra, dalla costa e dalle isole.",
    "text": "Nel giornale Naša sloga si possono leggere i risultati dell’ammissione e i comuni di provenienza degli iscritti. Il numero del giornale permette di ricostruire da dove arrivavano i ragazzi per studiare in croato. A Trieste Matko Mandić, che aveva studiato anche qui, seguiva il giornale come collaboratore. Il nome italiano è Pisino, quello croato Pazin. Nella documentazione di lingua tedesca compare anche Mitterburg.",
    "refs": [
      "mandic-giornale",
      "mandic-ginnasio",
      "pisino-citta"
    ],
    "links": [
      [
        "vite/matko-mandic",
        "Mandić e le ammissioni del 1899"
      ],
      [
        "luoghi/albona",
        "La scuola popolare di Albona"
      ],
      [
        "atlante/impero",
        "Lingue e istituzioni nell’Istria asburgica"
      ]
    ]
  }
});

Object.assign(people, {
  "rachel-morpurgo": {
    "name": "Rachel Luzzatto Morpurgo",
    "years": "1838–1850",
    "place": "Trieste, nell’Impero austriaco",
    "placeId": "trieste",
    "eraId": "porti",
    "headline": "Un sonetto nella lettera al cugino",
    "teaser": "Nel dicembre 1838 una donna di Trieste scrisse al cugino in italiano. Dentro la lettera inserì un sonetto in ebraico. Nove anni dopo una sua poesia raggiunse i lettori di una rivista di Vienna.",
    "sections": [
      {
        "title": "Imparare l’ebraico in casa",
        "text": "Rachel Luzzatto nacque a Trieste nel 1790. In casa studiò l’ebraico e le materie classiche, spesso con il cugino Samuel David Luzzatto, chiamato Shadal. Sposò Giacobbe Morpurgo ed ebbe tre figli. Il catalogo del Museo Nazionale dell’Ebraismo Italiano racconta che trovava il tempo di scrivere di notte. Affidava poesie e sonetti, in italiano e in ebraico, alle lettere che scambiava con Shadal e con altri amici.",
        "refs": [
          "morpurgo-1838",
          "morpurgo-cohen"
        ]
      },
      {
        "title": "Due scritture sullo stesso foglio",
        "text": "Nella lettera del 12 dicembre 1838 l’italiano del messaggio ospita parole ebraiche. Per il suo sonetto Rachel adopera i caratteri rashì, una forma di scrittura ebraica che il catalogo del museo associa alla formazione dei rabbini e dei dotti. Il foglio si conserva a Roma. Vi si possono osservare insieme il gesto quotidiano di scrivere a un parente e le competenze necessarie per comporre una poesia.",
        "refs": [
          "morpurgo-1838"
        ]
      },
      {
        "title": "Da Trieste ai lettori di Vienna",
        "text": "Nel 1847 Shadal fece da intermediario per la pubblicazione della prima poesia della cugina su Kokheve Yitzḥak, un periodico ebraico pubblicato a Vienna. Nel 1850 Rachel tornò per lettera su un problema preciso del proprio testo, la vocalizzazione di alcune parole. Lasciò a Shadal la scelta di mandarlo avanti. Le lettere permettono di seguire sia il suo lavoro di autrice sia il ruolo di chi le dava accesso alla redazione.",
        "refs": [
          "morpurgo-stampa",
          "morpurgo-lettera-iv"
        ]
      }
    ],
    "record": {
      "title": "Che cosa poteva decidere Shadal",
      "body": "Questo passo viene dalla quarta lettera della raccolta Ugav Rachel, datata a Trieste il 10 sivan 5610, nel 1850. Il volume uscì nel 1890, diciannove anni dopo la morte di Rachel. L’autografo conservato a Roma è una lettera precedente, del 1838. I due documenti consentono di seguire lo stesso rapporto di lettura e di corrispondenza a quasi dodici anni di distanza.",
      "refs": [
        "morpurgo-lettera-iv",
        "morpurgo-1838"
      ],
      "quote": "והרשות בידו לשלחו לעכבו, להניחו",
      "quoteLang": "he",
      "translation": "Ha facoltà di mandarlo, di trattenerlo, di lasciarlo da parte.",
      "quoteCredit": "Rachel Morpurgo a Samuel David Luzzatto, lettera IV, Trieste, 1850. Testo in Ugav Rachel, edizione digitale Ben-Yehuda."
    },
    "pair": "marica-nadlisek-bartol",
    "plateId": "morpurgo1890"
  },
  "matko-mandic": {
    "name": "Matko Mandić",
    "years": "1883–1899",
    "place": "Pisino / Pazin e Trieste",
    "placeId": "pisino",
    "otherPlaceIds": [
      "trieste"
    ],
    "eraId": "impero",
    "headline": "Chi riusciva a entrare al ginnasio croato di Pisino",
    "teaser": "Matko Mandić aveva studiato a Pisino, a Segna e a Fiume. Nel settembre 1899 bastava aprire il giornale che aveva diretto a Trieste per sapere quanti ragazzi erano entrati nel nuovo ginnasio croato di Pisino.",
    "sections": [
      {
        "title": "Uno scolaro che cambiò città",
        "text": "Mandić frequentò il ginnasio in tre città e terminò gli studi secondari a Fiume nel 1870. Divenne sacerdote, studiò scienze naturali a Praga e dal 1882 fu supplente in un ginnasio di Zagabria. Nel 1883 tornò sul litorale per dirigere a Trieste Naša sloga, un giornale croato che si occupava anche di scuola. Quando il giornale si trasferì a Pola nel 1899, Mandić continuò a collaborarvi da Trieste.",
        "refs": [
          "mandic-biografia",
          "mandic-giornale"
        ]
      },
      {
        "title": "Centouno iscritti",
        "text": "Il nuovo ginnasio statale croato ebbe sede in una ex caserma nel quartiere Buraj. Il 28 settembre il giornale pubblicò i risultati delle ammissioni. I candidati erano 128. Tre non sostennero l’esame, 24 furono respinti e 101 si iscrissero. La redazione riferiva anche come li classificava per nazionalità, contando ottanta croati, venti sloveni e un ceco. Quelle cifre descrivono gli iscritti di quell’autunno secondo i criteri del giornale.",
        "refs": [
          "mandic-giornale",
          "mandic-ginnasio"
        ]
      },
      {
        "title": "Da quali luoghi arrivavano gli iscritti",
        "text": "Fra i primi iscritti il giornale contava ragazzi del distretto di Pisino e altri provenienti da Volosca, Pinguente, Capodistria e dalle isole. L’elenco permette di vedere quanto fosse esteso il territorio servito da una sola scuola in lingua croata. Per sapere dove alloggiassero i ragazzi venuti dalle isole e chi sostenesse le spese del soggiorno servirebbero altre fonti.",
        "refs": [
          "mandic-ginnasio",
          "mandic-giornale"
        ]
      }
    ],
    "record": {
      "title": "Il nome di Mandić sotto la testata",
      "body": "Il numero del 28 settembre porta in alto il luogo di stampa, Pola, e la data. Sotto la testata il giornale identifica Mandić come collaboratore principale a Trieste. Nella terza colonna il resoconto delle ammissioni è privo di firma. La pagina documenta così il suo ruolo nella redazione e dà i risultati dell’esame. L’autore del singolo articolo resta sconosciuto.",
      "refs": [
        "mandic-giornale",
        "mandic-biografia"
      ]
    },
    "pair": "marica-nadlisek-bartol",
    "plateId": "mandic1889"
  }
});
