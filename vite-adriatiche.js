"use strict";

const adriaticSources = {
  "hofer-ricordi": {
    "title": "I ricordi di Maria Hofer. Da Gorizia a Wagna",
    "by": "Maria Hofer. Passo scelto dalla Biblioteca Statale Isontina",
    "date": "Ricordi del 1915–1918, edizione del 1998",
    "origin": "Paolo Malni, Fuggiaschi. Il campo profughi di Wagna 1915–1918, San Canzian d’Isonzo, 1998, pp. 199–202.",
    "url": "https://goriziagrandeguerra.cultura.gov.it/il-diario-di-clemente-furlani-la-famiglia-furlani-abbandona-gorizia-2/",
    "link": "Leggi il ricordo di Maria Hofer"
  },
  "frontiera-adriatica": {
    "title": "Lo sfollamento della popolazione civile di Gorizia nel Campo di internamento di Wagna, in Austria, durante la Prima guerra mondiale in un diario privato",
    "by": "Autore non indicato nella pagina",
    "date": "2° volume, ottobre 2026",
    "origin": "Frontiera Adriatica, rivista di storia e didattica. L’articolo ricostruisce la storia dei fogli manoscritti di Maria Hofer.",
    "url": "https://www.frontiera-adriatica.eu/lo-sfollamento-della-popolazione-civile-di-gorizia-nel-campo-di-internamento-di-wagna-in-austria-durante-la-prima-guerra-mondiale-in-un-diario-privato/",
    "link": "La storia dei fogli di Maria Hofer"
  },
  "malni-2012": {
    "title": "La Grande Guerra e i movimenti di popolazione a Gorizia",
    "by": "Paolo Malni",
    "date": "2012",
    "origin": "In Zgodovinski pogledi na zadnje državno ljudsko štetje v Avstrijskem Primorju 1910, Založba ZRC, Ljubljana. Studio sugli spostamenti di popolazione durante la Grande guerra.",
    "url": "https://zimk.zrc-sazu.si/sites/default/files/9789612543945.pdf",
    "link": "Leggi lo studio di Paolo Malni (PDF)"
  },
  "haimel-wagna-1915": {
    "title": "Flüchtlingslager Wagna bei Leibnitz: mit einer Abhandlung über die Alt-Römerstadt Flavia Solva",
    "by": "Franz Haimel",
    "date": "Dicembre 1915, Graz",
    "origin": "Wienbibliothek im Rathaus, B-61803, urn:nbn:at:AT-WBR-9839. Volume illustrato a stampa e riproduzione digitale in pubblico dominio (PDM 1.0).",
    "url": "https://digital.wienbibliothek.at/wbrobv/content/titleinfo/443539",
    "link": "Sfoglia il volume della Wienbibliothek"
  },
  "crali-letter": {
    "title": "Lettera di Tullio Crali al presidente della Commissione di epurazione di Gorizia, G. Testa",
    "by": "Tullio Crali",
    "date": "13 dicembre 1945",
    "origin": "MART, Archivio del ’900, Fondo Tullio Crali, vol. 3, doc. Cra.3.237. La scheda descrive due carte, copia da carta carbone dattiloscritta, con precisazioni sull’attività svolta nel Partito nazionale fascista.",
    "url": "https://cim.mart.tn.it/cim/pages/documenti_c.jsp?expand=690384&fromp=ris_ricerca.jsp&lang=it&method=st&sid=",
    "link": "Scheda del fondo nel catalogo dell’Archivio del ’900 del MART"
  },
  "crali-study": {
    "title": "Pittura e italianità di Tullio Crali: gli anni Quaranta in quattro opere",
    "by": "Massimo De Sabbata",
    "date": "2025",
    "origin": "Analisi storica / Historical Analysis, 55, pp. 23–34, EUM – Edizioni Università di Macerata. Lo studio ricostruisce la detenzione usando la memoria difensiva di Crali e cita i documenti Cra.3.237 e Cra.3.236 del Fondo Tullio Crali.",
    "url": "https://rivisteopen.unimc.it/index.php/as/article/download/4390/7807/31687",
    "link": "Studio in accesso aperto (PDF)"
  },
  "gorizia-archive": {
    "title": "Il biennio 1945–47 nelle fonti coeve dell’Archivio di Stato di Gorizia",
    "by": "Marco Plesnicar, direttore dell’Archivio di Stato di Gorizia",
    "date": "4 dicembre 2024",
    "origin": "Il direttore cita Tullio Crali fra i goriziani detenuti ad Aidussina e descrive gli elenchi archivistici relativi agli arresti del maggio 1945.",
    "url": "https://archiviodistatogorizia.cultura.gov.it/il-biennio-1945-47-nelle-fonti-coeve-dellarchivio-di-stato-di-gorizia/",
    "link": "Percorso documentario dell’Archivio di Stato di Gorizia"
  },
  "gect-2020-billboard": {
    "title": "Il chirurgo tocca i cuori su entrambi i lati del confine",
    "by": "GECT GO / GO! 2025",
    "date": "18 aprile 2020",
    "origin": "Notizia sul sito istituzionale del GECT GO. Identifica Fišer come chirurgo dell’ospedale Splošna Bolnišnica Franca Derganca e descrive il cartellone con quattordici disegni, appeso a tre valichi. Il giorno dell’affissione e i tre valichi non sono specificati.",
    "url": "https://www.go2025.eu/en/whats-up/news/imported-news/video-il-chirurgo-tocca-i-cuori-su-entrambi-i-lati-del-confine2189",
    "link": "Notizia GECT GO del 18 aprile 2020"
  },
  "borderobs-2020": {
    "title": "Chronicles of the Living Borders: shared urban space of Gorizia (IT) and Nova Gorica (SLO)",
    "by": "Svetlana Buko, DOBA Business School",
    "date": "7 maggio 2020",
    "origin": "Rilevazione della ricercatrice Svetlana Buko per BorderObs, piattaforma dell’UniGR-Center for Border Studies. Documenta recinzioni, cartelli e nuove condizioni di transito nella primavera del 2020.",
    "url": "https://cbs.uni-gr.eu/index.php/en/resources/borderobs#:~:text=Chronicles%20of%20the%20Living%20Borders",
    "link": "Osservazione BorderObs sul confine durante la pandemia"
  },
  "forward-fiser-2023": {
    "title": "Voci di confine, tra passato e presente",
    "by": "Redazione 2, Forward",
    "date": "Marzo 2023",
    "origin": "L’articolo riporta la videochiamata con Fišer della primavera 2020 e identifica il passaggio di Rafut vicino a casa sua.",
    "url": "https://forward.recentiprogressi.it/it/rivista/numero-29-confini/articoli/il-confine-che-separava-italia-e-jugoslavia/",
    "link": "Articolo e citazione di Fišer in Forward"
  },
  "tonzarInterview": {
    "title": "Intervista a Mario Tonzar",
    "by": "Mario Tonzar. Testo ripreso da Chiara Fragiacomo",
    "date": "Dossier pubblicato nell’agosto 2017",
    "origin": "Documento 6 di Fuga dall’utopia, in Novecento.org, n. 8. L’intervista è tratta da L’immaginario imprigionato, Consorzio Culturale del Monfalconese e IRSML-FVG, 2005, pp. 169–175.",
    "url": "https://www.novecento.org/dossier/italia-didattica/fuga-dallutopia-la-tragedia-dei-monfalconesi-1947-1949/#:~:text=Intervista%20a%20Mario%20Tonzar",
    "link": "Leggi la trascrizione nel dossier Novecento.org"
  },
  "bonelliInventory": {
    "title": "Fondo Cominform — elenco di consistenza, voce Mario Tonzar",
    "by": "Fondazione Giangiacomo Feltrinelli, Archivio",
    "date": "Intervista del 1979. Inventario aggiornato al 28 febbraio 1981.",
    "origin": "La sezione A, Monfalconesi, elenca memorie di Tonzar del 1978–1979 e un’intervista del 1979 di 26 pagine. L’inventario non specifica il supporto del documento.",
    "url": "https://fondazionefeltrinelli.it/wp-content/uploads/2023/07/Bonelli.pdf#page=7",
    "link": "Consulta l’inventario del Fondo Bonelli"
  },
  "anpiBio": {
    "title": "Mario Tonzar",
    "by": "Sezione ANPI di Turriaco, Patria indipendente",
    "date": "24 febbraio 2008",
    "origin": "La nota biografica a p. XII segue l’apprendistato, il lavoro in Jugoslavia, la prigionia e le date distinte del rilascio e del rientro a Turriaco.",
    "url": "https://www.anpi.it/patria-indipendente/media/uploads/patria/2008/2/F_INSERTO_XI-XIII.pdf#page=2",
    "link": "Leggi il ricordo biografico su Patria indipendente"
  },
  "dlib-slovenka": {
    "title": "Slovenka. Glasilo slovenskega ženstva, anno I, numero 1",
    "by": "Konzorcij Edinosti. Copia della Narodna in univerzitetna knjižnica",
    "date": "Trieste, 2 gennaio 1897",
    "origin": "Digitalna knjižnica Slovenije, URN:NBN:SI:DOC-BR2UZQX5. La Biblioteca nazionale e universitaria slovena presenta il fascicolo con il contrassegno di pubblico dominio.",
    "url": "https://www.dlib.si/details/URN%3ANBN%3ASI%3Adoc-BR2UZQX5",
    "link": "Sfoglia il primo fascicolo su dLib.si",
    "alternate": {
      "url": "https://www.dlib.si/details/URN%3ANBN%3ASI%3Aspr-LKIBVNSN?year=1897",
      "label": "La raccolta della rivista"
    }
  },
  "zajc-2023": {
    "title": "Becoming a Woman Writer: The Self-representations in the Letters of Women Writers of the Slovene moderna",
    "by": "Ivana Zajc",
    "date": "2023",
    "origin": "Literaturna misel, vol. 66, n. 2, pp. 139–161. Ivana Zajc analizza le lettere delle scrittrici della moderna slovena e le relazioni fra autrici e redazioni.",
    "url": "https://litmis.eu/sites/default/files/articles/2023_issue_2_5451.pdf#page=11",
    "link": "Studio di Ivana Zajc (PDF)"
  },
  "sbl-marica": {
    "title": "Nadlišek Bartol, Marica (1867–1940)",
    "by": "Katja Mihurko Poniž e, per la voce precedente, Ivan Grafenauer",
    "date": "Voce del nuovo repertorio e voce storica del 1925",
    "origin": "Slovenska biografija, Slovenska akademija znanosti in umetnosti e Znanstvenoraziskovalni center SAZU",
    "url": "https://www.slovenska-biografija.si/oseba/sbi135286/",
    "link": "Confronta le due voci biografiche"
  },
  "ficurAudio": {
    "title": "Zvočni zapisi, Fičur, Jolanda — Intervju o šolanju na Učiteljišču Koper",
    "by": "Jolanda Fičur. Archivio regionale di Capodistria",
    "date": "12 agosto 2021",
    "origin": "Nella nota 95 del saggio di Kontestabile Rovis e Lepičnik-Vodopivec si trovano la data dell’intervista e la segnatura SI PAK KP/0783/001. Nel testo le autrici riportano le parole dell’ex allieva.",
    "url": "https://www.dlib.si/stream/URN%3ANBN%3ASI%3ADOC-SHS03CJN/6a49c7f8-c0c1-46e2-b261-533406ee7f91/PDF#page=9",
    "link": "Leggi il passo e la nota archivistica (PDF)"
  },
  "teachingAidsStudy": {
    "title": "O uporabi učil pri poučevanju bodočih učiteljev na Učiteljišču Portorož–Koper (1947–1968)",
    "by": "Mirjana Kontestabile Rovis e Jurka Lepičnik-Vodopivec",
    "date": "2022, Kronika, vol. 70, n. 2, pp. 403–418",
    "origin": "Studio fondato sul fondo SI PAK KP/0783. La tabella 1 riporta i materiali mancanti nel 1955. Le note identificano la testimonianza di Fičur, le lettere e gli inventari scolastici.",
    "url": "https://www.sistory.si/publication/52168",
    "link": "Leggi lo studio e gli inventari trascritti"
  },
  "schoolHistory": {
    "title": "Učiteljišče Portorož–Koper od ustanovitve leta 1947 do ukinitve leta 1968",
    "by": "Mirjana Kontestabile e Majda Cencič",
    "date": "2018, Kronika, vol. 66, n. 1, pp. 113–125",
    "origin": "Le autrici ricostruiscono i primi anni della formazione magistrale slovena sulla costa, l’apertura della scuola a Portorose e il trasferimento a Capodistria.",
    "url": "https://kronika.zzds.si/kronika/sl/article/view/510",
    "link": "Leggi la ricostruzione storica dell’istituto"
  },
  "opassiChapter": {
    "title": "Can a Can Empower? Female Workers at Izola’s (Slovenia) Delamaris Fish Canning Factory, 1960s–1990s",
    "by": "Oskar Opassi",
    "date": "Online dal 3 dicembre 2025, edizione 2026, pp. 135–161",
    "origin": "In Mermaids in History. Engendering Maritime Labour and Business History, 1700–1900, Brill. Le note 21, 33 e 77 identificano i passi delle due interviste. Alle pp. 140–141 l’autore discute l’organico e il ricambio del personale nel 1955.",
    "url": "https://doi.org/10.1163/9789004744141_008",
    "link": "Capitolo, note e bibliografia su Brill",
    "alternate": {
      "url": "https://www.academia.edu/150278400/Can_a_Can_Empower_Female_Workers_at_Izolas_Slovenia_Delamaris_Fish_Canning_Factory_1960s_1990s",
      "label": "Copia del capitolo messa a disposizione dall’autore"
    }
  },
  "oralArchive": {
    "title": "Oral history interviews collected in Izola, 2021–2022",
    "by": "Angela Gombač con Nada Dellore e Marija Hrvatin con Anna Maria Grego",
    "date": "Novembre 2021 e 9 marzo 2022",
    "origin": "Il progetto Racconti sulla pesca raccolse queste interviste a Isola. Nella bibliografia del capitolo di Opassi il luogo di conservazione degli audio è lo ZRS Koper. I brani sono identificati nelle note a pp. 140, 143 e 155.",
    "url": "https://www.academia.edu/150278400/Can_a_Can_Empower_Female_Workers_at_Izolas_Slovenia_Delamaris_Fish_Canning_Factory_1960s_1990s",
    "link": "Leggi i riferimenti alle registrazioni nel capitolo"
  },
  "regionStatus": {
    "title": "Memorandum d’Intesa (1954)",
    "by": "Regione Storia FVG",
    "date": "accordo del 5 ottobre 1954, in vigore dal 26 ottobre 1954",
    "origin": "La scheda regionale spiega che in Zona B l’amministrazione civile jugoslava subentrò a quella militare e precisa che il Memorandum non trasferì formalmente la sovranità.",
    "url": "https://www.regionestoriafvg.eu/tematiche/tema/253/Memorandum-dintesa",
    "link": "Leggi la ricostruzione regionale del Memorandum"
  },
  "wagna-ingresso": {
    "title": "Haupteingang ins Flüchtlingslager. L’ingresso del campo",
    "by": "Fotografo non identificato, nel volume di Franz Haimel",
    "date": "Graz, dicembre 1915",
    "origin": "Wienbibliothek im Rathaus, B-61803. Tavola con veduta numero 1, scansione [56] del volume digitalizzato, urn:nbn:at:AT-WBR-9839.",
    "url": "https://digital.wienbibliothek.at/wbrobv/content/pageview/443601",
    "link": "Apri la tavola originale a Vienna"
  }
};

Object.assign(storySources, adriaticSources);
Object.assign(sources, adriaticSources);

Object.assign(places, {
  "monfalcone": {
    "name": "Monfalcone",
    "region": "Golfo di Trieste",
    "years": "Cantieri navali e migrazioni operaie",
    "intro": "Nel 1935 Mario Tonzar, figlio di contadini di Turriaco, entrò come apprendista nel cantiere di Monfalcone. Nel 1947 partì per la Jugoslavia. Nell’intervista spiegò la sua scelta con le convinzioni politiche di quegli anni.",
    "text": "Fra la fine del 1946 e il 1948 operai e tecnici del Monfalconese passarono a est. A Fiume alcuni trovarono un cantiere, altri ricevettero un incarico altrove. Tonzar cominciò in una falegnameria di Zenica, in Bosnia. Altri operai, come Emilio Cristian, raccontarono la ricerca di un alloggio a Fiume. Le loro testimonianze permettono di seguire dove andarono le competenze apprese nei cantieri e come pesarono sugli emigrati le scelte politiche del 1948.",
    "refs": [
      "monfalcone",
      "tonzarInterview",
      "anpiBio"
    ],
    "links": [
      [
        "atlante/esodo",
        "Il controesodo e la crisi del Cominform"
      ],
      [
        "luoghi/fiume",
        "Il porto di Fiume / Rijeka"
      ]
    ]
  },
  "isola": {
    "name": "Isola / Izola",
    "region": "Costa dell’Istria settentrionale",
    "years": "Una città della pesca e delle conserve",
    "intro": "Fra Capodistria e Pirano, la lavorazione del pesce dava lavoro a centinaia di persone. Nel 1955 le donne erano 503 su 662 dipendenti dell’azienda conserviera.",
    "text": "La prima fabbrica per le conserve di pesce aprì a Isola nel 1879. Il lavoro legava chi pescava a chi lavorava a terra. Dopo la guerra cambiarono insieme la composizione della popolazione e quella dei reparti. I rapporti dell’azienda documentano l’apprendistato delle nuove addette. Le interviste alle lavoratrici fanno sentire un altro aspetto dello stesso lavoro, dalle ore trascorse in piedi ad aspettare la fine di un turno alla scelta di cambiare mestiere dopo la nascita di un figlio.",
    "refs": [
      "opassiChapter",
      "oralArchive",
      "regionStatus"
    ],
    "links": [
      [
        "luoghi/capodistria",
        "Le città della zona B"
      ],
      [
        "atlante/trattati",
        "Il Territorio Libero e il Memorandum di Londra"
      ]
    ]
  }
});

const adriaticImages = {
  "wagnaIngress": {
    "title": "L’ingresso del campo di Wagna",
    "src": "assets/wagna-ingresso-1915.webp",
    "width": 1500,
    "height": 979,
    "sourceId": "wagna-ingresso",
    "alt": "Veduta in bianco e nero di un ingresso recintato, con persone lungo la strada e gli edifici del campo sullo sfondo.",
    "caption": "L’ingresso principale del campo come appariva nella pubblicazione di Franz Haimel del dicembre 1915. È la veduta numero 1 della tavola. Le persone ritratte non sono identificate.",
    "credit": "Fotografo non identificato · Wienbibliothek im Rathaus · B-61803 · urn:nbn:at:AT-WBR-9839",
    "url": "https://digital.wienbibliothek.at/wbrobv/content/pageview/443601",
    "license": {
      "label": "Pubblico dominio (PDM 1.0)",
      "url": "https://creativecommons.org/publicdomain/mark/1.0/"
    }
  },
  "wagnaTitle": {
    "title": "Il frontespizio del volume su Wagna",
    "src": "assets/wagna-frontespizio-1915.webp",
    "width": 750,
    "height": 1150,
    "sourceId": "haimel-wagna-1915",
    "alt": "Pagina color ocra con il titolo tedesco in un riquadro nero e la dicitura Graz im Dezember 1915 in basso.",
    "caption": "Il volume sul campo di Wagna e sull’antica Flavia Solva fu pubblicato a Graz nel dicembre 1915. Sul frontespizio si leggono il titolo e, in basso, il luogo e il mese di pubblicazione. Il catalogo di Vienna attribuisce il volume a Franz Haimel.",
    "credit": "Franz Haimel, Graz, 1915 · Wienbibliothek im Rathaus · B-61803 · urn:nbn:at:AT-WBR-9839",
    "url": "https://digital.wienbibliothek.at/wbrobv/content/titleinfo/443539",
    "license": {
      "label": "Pubblico dominio (PDM 1.0)",
      "url": "https://creativecommons.org/publicdomain/mark/1.0/"
    }
  },
  "slovenkaOpening": {
    "title": "La prima pagina del primo numero di Slovenka",
    "src": "assets/slovenka-1897.webp",
    "width": 1290,
    "height": 1789,
    "sourceId": "dlib-slovenka",
    "alt": "Prima pagina in sloveno. Sotto l’ampia testata Slovenka il testo è disposto su due colonne. In basso la nota indica Edinost.",
    "caption": "Trieste, 2 gennaio 1897. Nella parte bassa della pagina si legge che il fascicolo usciva come supplemento di Edinost. L’annata e il numero si leggono accanto alla data, sotto la testata.",
    "credit": "Narodna in univerzitetna knjižnica · Digitalna knjižnica Slovenije · URN:NBN:SI:DOC-BR2UZQX5",
    "url": "https://www.dlib.si/details/URN%3ANBN%3ASI%3Adoc-BR2UZQX5",
    "license": {
      "label": "Pubblico dominio (PDM 1.0)",
      "url": "https://creativecommons.org/publicdomain/mark/1.0/"
    }
  }
};

Object.assign(personImages, adriaticImages);
Object.assign(plates, adriaticImages);

Object.assign(people, {
  "maria-hofer": {
    "name": "Maria Hofer",
    "place": "Gorizia, Valvociana / Volčja Draga e Wagna",
    "placeId": "gorizia",
    "eraId": "grandeGuerra",
    "years": "1915–1918",
    "headline": "Otto persone nella baracca 83",
    "teaser": "Per prendere il treno Maria, dieci anni, raggiunse a piedi con i familiari la stazione di Valvociana. Suo padre voleva andare a Trieste. I treni che potevano prendere li portarono in Stiria.",
    "sections": [
      {
        "title": "La strada per la stazione",
        "text": "Quando il fronte raggiunse il Goriziano, la famiglia Hofer lasciò la città con poche cose. Maria ricordava la strada affollata di soldati e civili, Guido in carrozzella e Poldo portato in spalla. Alla stazione di Valvociana appresero che il viaggio per Trieste, la meta desiderata dal padre, era ormai precluso. La ricostruzione pubblicata da Frontiera Adriatica calcola quattro giorni e quattro notti in carri bestiame prima dell’arrivo a Wagna, in Stiria.",
        "refs": [
          "hofer-ricordi",
          "frontiera-adriatica"
        ]
      },
      {
        "title": "Una casa misurata sul pavimento",
        "text": "Gli addetti guidarono i nuovi arrivati ai bagni e versarono loro del petrolio sulla testa. Poi la famiglia raggiunse la baracca 83. I sacchi per dormire andavano riempiti di paglia. C’erano una sala con tavoli e panche e una stufa dove riscaldare le vivande. Maria disse che nella baracca abitavano molti istriani e ricordò la cordialità con cui li accolsero.",
        "refs": [
          "hofer-ricordi"
        ]
      },
      {
        "title": "Uscire da Wagna",
        "text": "Nella ricostruzione di Paolo Malni, Wagna fu il maggiore luogo di raccolta dei profughi goriziani fra i campi destinati agli italiani della monarchia. Vi si organizzavano scuole e assistenza sanitaria. La recinzione e i permessi di uscita regolavano gli spostamenti di chi vi abitava. Per Maria le regole avevano anche un orario preciso. Entro le otto del mattino il capo della baracca voleva che ogni cosa fosse in ordine.",
        "refs": [
          "malni-2012",
          "hofer-ricordi",
          "frontiera-adriatica"
        ]
      }
    ],
    "record": {
      "title": "Il racconto di Maria e la pubblicazione sul campo",
      "body": "Maria rielaborò negli anni Ottanta fogli e appunti della sua esperienza. Il passo pubblicato dalla Biblioteca Statale Isontina conserva la memoria dello spazio che la famiglia ebbe a disposizione e dei nomi dei bambini. L’opuscolo illustrato da consultare in questa pagina uscì nel 1915. Mettendo accanto i due documenti si può leggere lo stesso campo alla scala degli edifici e alla scala di un pagliericcio.",
      "refs": [
        "hofer-ricordi",
        "frontiera-adriatica",
        "haimel-wagna-1915",
        "wagna-ingresso"
      ],
      "quote": "Pochi metri di pavimento per otto persone.",
      "quoteCredit": "Maria Hofer, Ricordi di Wagna, in Paolo Malni, Fuggiaschi, 1998, pp. 199–202. Passo pubblicato dalla Biblioteca Statale Isontina."
    },
    "plateId": "wagnaIngress",
    "secondPlate": "wagnaTitle",
    "pair": "alice-schalek"
  },
  "tullio-crali": {
    "name": "Tullio Crali",
    "place": "Gorizia e Aidussina / Ajdovščina",
    "placeId": "gorizia",
    "eraId": "violenze",
    "years": "1944–1946",
    "headline": "Le poesie contestate e la lettera alla Commissione",
    "teaser": "Nel 1945 un pittore di Gorizia dovette rendere conto di ciò che aveva organizzato in una galleria d’arte. Restano una lettera anonima contro di lui e due pagine dattiloscritte con la sua difesa.",
    "sections": [
      {
        "title": "Leggere poesie nella città occupata",
        "text": "Tullio Crali era nato a Igalo da una famiglia zaratina ed era cresciuto a Gorizia. Conosciuto per i suoi dipinti futuristi, aveva prestato servizio nell’esercito italiano. Durante l’occupazione tedesca organizzò alla Bottega d’arte di Gorizia una serie di incontri di poesia. Nel programma figuravano versi di Marinetti, ma anche di poeti come Montale e Ungaretti.",
        "refs": [
          "crali-study"
        ]
      },
      {
        "title": "Che cosa si ascoltava alla Bottega d’arte",
        "text": "Per Crali, tenere insieme poesia e lingua italiana nella Gorizia occupata aveva un preciso valore. Per alcuni ascoltatori, anche la scelta di un autore aveva un significato politico. Il 26 febbraio 1945 una persona gli scrisse senza firmarsi col proprio nome. Gli rimproverava le letture di Marinetti e sollevava esplicitamente l’accusa di propaganda fascista repubblicana. La lettera è rimasta nel fondo del pittore.",
        "refs": [
          "crali-study"
        ]
      },
      {
        "title": "Quaranta giorni e una difesa scritta in dicembre",
        "text": "All’arrivo delle forze jugoslave a Gorizia Crali fu arrestato. L’Archivio di Stato lo annovera fra i goriziani detenuti ad Aidussina. Fu il pittore stesso a collegare l’arresto ai raduni e a indicare quaranta giorni di detenzione e l’11 giugno come data del rilascio. Lo scrisse mesi dopo, per difendersi davanti alla Commissione di epurazione che lo aveva sospeso dall’insegnamento. Nel marzo 1946 tornò a insegnare disegno al liceo scientifico di Gorizia.",
        "refs": [
          "crali-study",
          "crali-letter",
          "gorizia-archive"
        ]
      }
    ],
    "record": {
      "title": "La copia carbone del 13 dicembre 1945",
      "body": "La lettera a G. Testa, presidente della Commissione di epurazione di Gorizia, occupa due carte. Il Mart di Rovereto ne conserva la copia carbone con la segnatura Cra.3.237. Crali aveva un interesse concreto nel ricostruire gli incontri come un’attività artistica. Un secondo atto dello stesso fondo, Cra.3.236, documenta separatamente la sospensione della sanzione nel marzo 1946.",
      "refs": [
        "crali-letter",
        "crali-study"
      ],
      "quote": "esclusivamente artistica",
      "quoteCredit": "Tullio Crali, lettera difensiva del 13 dicembre 1945, come citata da Massimo De Sabbata (2025)."
    },
    "pair": "boris-pahor"
  },
  "gabrijel-fiser": {
    "name": "Gabrijel Fišer",
    "place": "Gorizia / Gorica e Nova Gorica",
    "placeId": "gorizia",
    "eraId": "frontiera",
    "years": "2020",
    "headline": "Sette disegni da una parte, sette dall’altra",
    "teaser": "Quando ricomparvero le barriere tra Gorizia e Nova Gorica, il chirurgo Gabrijel Fišer fece stampare insieme i disegni dei bambini delle due città. Il cartellone arrivò a tre valichi.",
    "sections": [
      {
        "title": "La frontiera sotto casa",
        "text": "Fišer era un chirurgo dell’ospedale sloveno intitolato a Franc Derganc. Nella primavera del 2020 le restrizioni sanitarie cambiarono i percorsi tra Gorizia e Nova Gorica. Il passaggio del Rafut era a pochi passi dalla casa in cui viveva. In una videochiamata raccontò la sorpresa di ritrovare quel confine chiuso.",
        "refs": [
          "forward-fiser-2023",
          "gect-2020-billboard"
        ]
      },
      {
        "title": "Quattordici disegni e tre valichi",
        "text": "Fišer raccolse su un cartellone i disegni di sette bambini di Nova Gorica e sette di Gorizia. Lo fece stampare e lo affisse a tre passaggi di frontiera. Il GECT GO, il gruppo di cooperazione territoriale dell’area, ne diede notizia il 18 aprile. Il resoconto indica le due città e il numero dei valichi. I nomi dei tre punti e il giorno in cui vi comparve il cartellone restano da accertare.",
        "refs": [
          "gect-2020-billboard"
        ]
      },
      {
        "title": "Una piazza europea durante la pandemia",
        "text": "Nelle osservazioni raccolte per BorderObs, Svetlana Buko descrisse le barriere e le nuove indicazioni per chi doveva attraversare l’agglomerato urbano. Prima delle restrizioni si passava da una città all’altra per lavorare, andare a scuola o fare acquisti. Una fotografia del 3 maggio 2020 mostra la rete sulla piazza della Transalpina. Permette di vedere come si presentava il luogo in quei giorni. Il gesto di Fišer è documentato dal resoconto sui disegni.",
        "refs": [
          "borderobs-2020",
          "pandemicPhoto",
          "gect-2020-billboard"
        ]
      }
    ],
    "record": {
      "title": "Il racconto alla videochiamata",
      "body": "Le parole di Fišer furono riprese nel 2023 da Forward in un articolo dedicato al confine italo-sloveno. La pubblicazione risale a tre anni dopo la videochiamata. La notizia del GECT GO, invece, uscì già nell’aprile 2020. In una fonte si ritrova una reazione personale. Nell’altra si possono verificare il numero di bambini coinvolti e quello dei valichi a cui arrivò il cartellone.",
      "refs": [
        "gect-2020-billboard",
        "borderobs-2020",
        "forward-fiser-2023"
      ],
      "quote": "Non mi sarei mai immaginato di rivedere questa frontiera chiusa.",
      "quoteCredit": "Gabrijel Fišer, videochiamata della primavera 2020, citata da Forward nel marzo 2023."
    },
    "plateId": "pandemicPhoto",
    "pair": "anna-zbogar-amalia-cerne"
  },
  "mario-tonzar": {
    "name": "Mario Tonzar",
    "place": "Turriaco, Monfalcone, Fiume / Rijeka e Zenica",
    "placeId": "monfalcone",
    "eraId": "esodo",
    "years": "1935–1953",
    "headline": "Un falegname in viaggio verso la Jugoslavia",
    "teaser": "Il 3 marzo 1947 Mario Tonzar salì su un treno per Fiume con altri tre giovani. Aveva imparato il mestiere a Monfalcone. A Zenica, in Bosnia, l’avrebbe esercitato in un’officina.",
    "sections": [
      {
        "title": "Un mestiere e una scelta politica",
        "text": "Nato nel 1920 a Turriaco, da una famiglia contadina, Tonzar cominciò nel 1935 come apprendista falegname ai cantieri navali di Monfalcone. Nel cantiere maturò il suo antifascismo. Dopo la guerra partì per la Jugoslavia insieme ad altri giovani. Nell’intervista raccontò che la decisione aveva una motivazione politica. Il primo passaggio fu l’ufficio del lavoro di Fiume, che lo destinò a Zenica.",
        "refs": [
          "anpiBio",
          "tonzarInterview"
        ]
      },
      {
        "title": "Dall’officina al cantiere",
        "text": "Nell’officina bosniaca lavorò da falegname. Ricordava le amicizie, una paga che giudicava discreta e l’aiuto ricevuto quando si ammalò. Nell’aprile 1948 chiese di rientrare a Fiume per curarsi. Dopo circa un mese riuscì a riprendere il lavoro al cantiere navale. Lì lo raggiunse la notizia della rottura fra il gruppo dirigente jugoslavo e il Cominform, l’organismo che riuniva diversi partiti comunisti sotto l’influenza sovietica.",
        "refs": [
          "tonzarInterview"
        ]
      },
      {
        "title": "I lavori forzati e il ritorno a Turriaco",
        "text": "Nel giugno 1948 il Cominform condannò la direzione del partito comunista jugoslavo. Tonzar aderì alla risoluzione. Secondo il ricordo biografico firmato dalla sezione ANPI di Turriaco, la polizia politica jugoslava lo arrestò e fu condannato ai lavori forzati. Passò per Uljanik e Bileća. La liberazione arrivò nel dicembre 1952, il ritorno al suo paese nel giugno 1953. Fra le due date trascorse ancora mezzo anno.",
        "refs": [
          "anpiBio",
          "tonzarInterview"
        ]
      }
    ],
    "record": {
      "title": "Un treno nelle parole di chi partì",
      "body": "Il passo dell’intervista pubblicato da Chiara Fragiacomo riporta le parole di Tonzar sull’arrivo in treno, sul lavoro a Zenica e sul ritorno a Fiume. In un archivio diverso, alla Fondazione Feltrinelli, il fondo Cominform registra un’intervista del 1979 di ventisei pagine. L’inventario ne attesta l’esistenza. Per l’itinerario qui raccontato si può leggere direttamente l’estratto pubblicato.",
      "refs": [
        "tonzarInterview",
        "bonelliInventory",
        "anpiBio"
      ],
      "quote": "Il punto d’arrivo era Fiume",
      "quoteCredit": "Mario Tonzar, intervista riprodotta in Chiara Fragiacomo, Novecento.org, n. 8, agosto 2017."
    },
    "pair": "silvio-zulle",
    "otherPlaceIds": [
      "fiume"
    ]
  },
  "marica-nadlisek-bartol": {
    "name": "Marica Nadlišek Bartol",
    "place": "Trieste / Trst",
    "placeId": "trieste",
    "eraId": "impero",
    "years": "1896–1902",
    "headline": "Il primo numero di Slovenka",
    "teaser": "Il 2 gennaio 1897 le lettrici di Trieste trovarono un nuovo supplemento in sloveno. A dirigerlo era Marica Nadlišek, maestra a San Giovanni. In fondo alla prima pagina si legge ancora il nome del giornale che lo distribuiva.",
    "sections": [
      {
        "title": "Tra le aule e la redazione",
        "text": "Marica era nata nel rione triestino di Cologna. Studiò prima in sloveno e poi in una scuola cittadina in italiano. All’istituto magistrale di Gorizia sostenne la maturità nelle due lingue. Divenne maestra a Prosecco e poi a San Giovanni, a Trieste. Quando nel 1896 assunse la direzione di una nuova rivista per le donne slovene, insegnava ancora.",
        "refs": [
          "sbl-marica"
        ]
      },
      {
        "title": "Una prima pagina da leggere fino in fondo",
        "text": "Sopra le due colonne di testo si leggono il numero, l’anno e la data di uscita a Trieste. Sotto le colonne, in corpo più piccolo, il tipografo indicò che il fascicolo era un supplemento del primo numero di Edinost. Testata, lingua e distribuzione spiegano insieme come una rivista nuova potesse raggiungere lettrici che già ricevevano un altro giornale.",
        "refs": [
          "dlib-slovenka"
        ]
      },
      {
        "title": "Chi poteva pubblicare",
        "text": "La redazione pubblicava poesia e narrativa accanto ad articoli sulle donne e sulla vita sociale. Su Slovenka, Zofka Kveder pubblicò la sua prima prosa narrativa. Il repertorio biografico sloveno più recente colloca nel 1899 il passaggio della direzione a Ivanka Anžič Klemenčič. Una voce biografica precedente fa arrivare la direzione di Marica al 1900. La serie triestina proseguì fino al 1902.",
        "refs": [
          "sbl-marica",
          "zajc-2023",
          "dlib-slovenka"
        ]
      }
    ],
    "record": {
      "title": "Le tre parole sotto la testata",
      "body": "Il sottotitolo identifica il pubblico a cui si rivolgeva la redazione. Accanto alla lingua, il primo numero offre altre tracce concrete. L’indicazione Letnik I colloca il fascicolo nella prima annata. In basso, la nota di supplemento lo lega a Edinost. La riproduzione integrale della prima pagina permette di confrontare le dimensioni e la posizione che il tipografo riservò a queste informazioni.",
      "refs": [
        "dlib-slovenka"
      ],
      "quote": "Glasilo slovenskega ženstva",
      "quoteLang": "sl",
      "translation": "Periodico delle donne slovene",
      "quoteCredit": "Sottotitolo di Slovenka, anno I, numero 1, Trieste, 2 gennaio 1897."
    },
    "plateId": "slovenkaOpening",
    "pair": "giuseppina-martinuzzi"
  },
  "jolanda-ficur": {
    "name": "Jolanda Fičur",
    "place": "Portorose / Portorož e Capodistria / Koper",
    "placeId": "capodistria",
    "eraId": "trattati",
    "years": "1947–1953 · la scuola",
    "headline": "Come si preparava una lezione di fisica",
    "teaser": "A Jolanda Fičur rimase in mente il gesto con cui la professoressa Duša Gajšek Felle introduceva ogni argomento nuovo. Mostrava un esperimento. Le carte della scuola permettono di ricostruire gli strumenti a disposizione di chi insegnava.",
    "sections": [
      {
        "title": "Un esperimento per cominciare",
        "text": "Intervistata il 12 agosto 2021, l’ex allieva Jolanda Fičur tornò con la memoria alle lezioni di fisica. Di Duša Gajšek Felle ricordava il modo di introdurre un argomento attraverso un esperimento. Il ricordo è stato pubblicato in sloveno dalle studiose Mirjana Kontestabile Rovis e Jurka Lepičnik-Vodopivec. Nel passaggio citato Fičur descrive un’abitudine della sua insegnante.",
        "refs": [
          "ficurAudio",
          "teachingAidsStudy"
        ]
      },
      {
        "title": "La scuola nella zona B",
        "text": "L’istituto magistrale che formava docenti in lingua slovena aprì a Portorose nel febbraio 1947. In settembre entrò in vigore il trattato di pace e Portorose fu compresa nella zona B del Territorio Libero di Trieste, sotto amministrazione militare jugoslava. Nel 1953 la scuola si trasferì a Capodistria. Fu anche l’ultimo anno d’insegnamento di Gajšek Felle nell’istituto. La sede della lezione ricordata da Jolanda resta imprecisata.",
        "refs": [
          "schoolHistory",
          "teachingAidsStudy",
          "ftt"
        ]
      },
      {
        "title": "Comprare gli strumenti",
        "text": "Nel 1947 la scuola ordinò il primo armadio per la fisica. Fra gli strumenti ordinati nel 1949 figuravano un apparecchio per lo studio del moto centrifugo, un regolatore di Watt e la sezione di un motore a vapore. Per i futuri maestri la fisica passava dunque anche da oggetti da conservare, ordinare e maneggiare. Il fondo scolastico consente di seguire questo lavoro fino all’elenco dei materiali mancanti del 14 aprile 1955.",
        "refs": [
          "teachingAidsStudy"
        ]
      }
    ],
    "record": {
      "title": "Un ricordo, un inventario e un limite preciso",
      "body": "L’intervista ha una segnatura nell’Archivio regionale di Capodistria, SI PAK KP/0783/001. Nel loro articolo le autrici ne riportano il ricordo sul metodo della docente e, separatamente, citano gli acquisti e le richieste della scuola. L’inventario attesta la disponibilità o la mancanza di uno strumento. Per sapere quale apparecchio Gajšek Felle mostrò a Jolanda in una determinata lezione occorrerebbe un’altra testimonianza.",
      "refs": [
        "ficurAudio",
        "teachingAidsStudy"
      ],
      "quote": "Meni je bila všeč prof. Gajškova, ona je za vsako novo poglavje pri fiziki pokazala eksperiment.",
      "quoteLang": "sl",
      "translation": "Mi piaceva la professoressa Gajšek. Per ogni nuovo capitolo di fisica mostrava un esperimento.",
      "quoteCredit": "Jolanda Fičur, intervista del 12 agosto 2021, ripresa in Kronika, 2022, nota 95."
    },
    "pair": "giuseppina-martinuzzi"
  },
  "angela-gombac-marija-hrvatin": {
    "name": "Angela Gombač e Marija Hrvatin",
    "place": "Isola / Izola",
    "placeId": "isola",
    "eraId": "esodo",
    "years": "1943–dopoguerra",
    "headline": "Due voci dalla fabbrica di conserve",
    "teaser": "Angela Gombač entrò in fabbrica nel 1943. Quando le chiesero delle compagne del suo primo reparto, ricordò le partenze verso l’Italia. Marija Hrvatin, intervistata separatamente, spiegò invece come il pescato e il tempo regolassero i turni.",
    "sections": [
      {
        "title": "Le compagne di Angela",
        "text": "Nel novembre 2021 Nada Dellore chiese ad Angela Gombač se conoscesse ancora qualcuna delle donne con cui aveva lavorato durante la guerra a Isola. Angela rispose pensando alle colleghe partite per l’Italia. Ricordava anche poche famiglie con cognomi italiani rimaste in città. Il ricordo riguarda persone che aveva conosciuto. La domanda dell’intervistatrice permette di capire a chi si riferiva.",
        "refs": [
          "opassiChapter",
          "oralArchive"
        ]
      },
      {
        "title": "I turni di Marija",
        "text": "Per inscatolare il pesce bisognava seguire il ritmo delle barche. Marija Hrvatin raccontò ad Anna Maria Grego che si lavorava in piedi, a volte anche nella tempesta. A seconda della quantità di pescato si organizzavano due o tre turni e il lavoro poteva durare dodici ore. Dopo la nascita di un figlio Marija restò a casa un paio d’anni. Passò poi alla Mehanotehnika, una fabbrica di giocattoli che le offrì mansioni fisicamente meno gravose.",
        "refs": [
          "opassiChapter",
          "oralArchive"
        ]
      },
      {
        "title": "Il personale nel 1955",
        "text": "Nel rapporto aziendale del 1955 la direzione registrò il ricambio di personale e la necessità di insegnare il mestiere a molte nuove addette. Alla fine di quell’anno, su 662 dipendenti, 503 erano donne. Dal 1947 Isola aveva fatto parte della zona B del Territorio Libero. Nell’ottobre 1954 vi era subentrata l’amministrazione civile jugoslava. Il rapporto restituisce un organico in un momento preciso. La voce di Angela permette di seguire il cambiamento dalla prospettiva del suo reparto.",
        "refs": [
          "opassiChapter",
          "vademecum",
          "regionStatus"
        ]
      }
    ],
    "record": {
      "title": "Le persone dietro due registrazioni",
      "body": "Oskar Opassi pubblica il ricordo di Angela in traduzione inglese a pagina 140 e identifica il passaggio dell’intervista al minuto 22.40. A Marija risalgono gli altri due passi, fra i minuti 2.30 e 3.42 sulle condizioni di lavoro e fra 5.31 e 5.37 sul cambio di impiego dopo la maternità. Lo ZRS Koper conserva entrambe le registrazioni del progetto Racconti sulla pesca.",
      "refs": [
        "opassiChapter",
        "oralArchive"
      ],
      "quote": "all of them went to Italy, there were three, four families [with Italian surnames] left",
      "quoteLang": "en",
      "translation": "Sono andate tutte in Italia, erano rimaste tre, quattro famiglie [con cognomi italiani].",
      "quoteCredit": "Angela Gombač a Nada Dellore, novembre 2021. Versione inglese pubblicata da Oskar Opassi, p. 140, nota 21. Le parentesi quadre compaiono nel testo pubblicato."
    },
    "pair": "nelida-milani"
  }
});
