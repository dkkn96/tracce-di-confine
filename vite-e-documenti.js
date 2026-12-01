"use strict";

const furtherSources = {
  "bronzin-libro-scuola": {
    title:"In tempo di pace. Il progetto nato a Scandicci",by:"Beatrice Raveggi e Daniela Velli",date:"La nave dei sogni, Treviso, 2023",
    origin:"Le autrici raccontano come nacque il libro a partire dall’incontro scolastico del 2022. Nella sezione «La testimonianza» pubblicano il racconto di Claudio e le didascalie dell’album di famiglia.",
    url:"https://sites.google.com/view/in-tempo-di-pace/la-testimonianza",link:"Sfoglia le fotografie sul sito delle autrici",
    alternate:{url:"https://sites.google.com/view/in-tempo-di-pace/home-page",label:"Come è nato il libro"}
  },
  "bronzin-presentazione": {
    title:"Vergarolla, la testimonianza di Claudio Bronzin diventa un libro",by:"Associazione Nazionale Venezia Giulia e Dalmazia",date:"1 dicembre 2023",
    origin:"Il resoconto della presentazione a Scandicci identifica le due autrici, l’editore e la partecipazione del testimone.",
    url:"https://www.anvgd.it/vergarolla-in-un-libro-la-testimonianza-di-claudio-bronzin-esule-da-pola/",link:"La presentazione di Scandicci"
  },
  "bronzin-pontile": {
    "title": "Il 18 agosto ricordato da Claudio Bronzin",
    "by": "Claudio Bronzin intervistato da Lucia Bellaspiga per Avvenire",
    "date": "18 agosto 2026",
    "origin": "Intervista a Firenze per l’ottantesimo anniversario della strage. Bronzin ricostruisce il pranzo della famiglia, la pesca con la cugina Marisa e la ricerca dei parenti dopo l’esplosione.",
    "url": "https://www.avvenire.it/attualita/vergarolla-80-anni-dopo-nel-ricordo-di-un-bambino-giocavamo-sulle-bombe-prima-dellinferno_112047",
    "link": "Leggi il racconto raccolto da Lucia Bellaspiga"
  },
  "bronzin-varutti": {
    "title": "La strage di Vergarolla raccontata da Claudio Bronzin",
    "by": "Claudio Bronzin intervistato da Elio Varutti",
    "date": "Intervista telefonica del 4 dicembre 2020, seguita da corrispondenza del 6–8 dicembre",
    "origin": "Il ricercatore rende consultabili le fotografie che Bronzin conservava di Pola e del negozio dei genitori a Firenze. Il testimone ne fornisce le didascalie.",
    "url": "https://varutti.wordpress.com/2020/12/08/la-strage-di-vergarolla-raccontata-da-claudio-bronzin-esule-da-pola-a-firenze/",
    "link": "Vedi le fotografie di famiglia e l’intervista originale"
  },
  "bronzin-firenze": {
    "title": "Io, testimone della strage di Vergarolla",
    "by": "Intervista a Claudio Bronzin pubblicata da La Firenze Che Vorrei",
    "date": "2026, pagine 7–9 del PDF",
    "origin": "Quaderno Da Pola a Firenze, memorie degli esuli istriani. L’intervista collega le fotografie di famiglia, il viaggio, il negozio dei genitori al mercato di San Lorenzo e il lavoro di Claudio come geometra.",
    "url": "https://lafirenzechevorrei.it/wp-content/uploads/2026/03/LFCV_2026_Istriani_e_Fiorentini_BOOK.pdf#page=7",
    "link": "Apri l’intervista alle pagine 7–9 (PDF)"
  },
  "bronzin-destinazione": {
    "title": "Esuli istriani, quelle vite perdute. Il viaggio da Pola a Firenze",
    "by": "Claudio Bronzin intervistato da La Nazione",
    "date": "Febbraio 2024",
    "origin": "Nelle risposte Bronzin ricorda il modulo di spedizione dei mobili, lo sbarco a Trieste, il banco di alimentari a San Lorenzo e i suoi ritorni in Istria.",
    "url": "https://www.lanazione.it/cronaca/esuli-istria-9694261e",
    "link": "Leggi l’intervista a Bronzin su La Nazione"
  },
  "bronzin-voce": {
    "title": "Coltivare la Memoria, intervista all’esule di Pola Claudio Bronzin",
    "by": "Florence TV",
    "date": "18 ottobre 2022, circa 25 minuti",
    "origin": "Intervista integrale pubblicata dall’emittente sul proprio canale. Il lettore riproduce il video distribuito da Florence TV.",
    "url": "https://www.youtube.com/watch?v=09Tkn_8kFAM",
    "link": "Guarda l’intervista sul canale di Florence TV",
    "player": {
      "title": "La voce di Claudio Bronzin",
      "credit": "Florence TV · Intervista integrale, 18 ottobre 2022 · circa 25 minuti",
      "url": "https://www.youtube-nocookie.com/embed/09Tkn_8kFAM?playsinline=1&rel=0",
      "chapters": [
        {"seconds": 358, "label": "La spiaggia nei ricordi d’infanzia"},
        {"seconds": 463, "label": "La partenza sulla motonave Pola"},
        {"seconds": 621, "label": "Dove spedire i mobili di casa"},
        {"seconds": 861, "label": "Il banco del padre a Firenze"}
      ]
    }
  },
  "bronzin-io-cero": {
    "title": "Io c’ero a Vergarolla",
    "by": "Claudio Bronzin, Arcipelago Adriatico",
    "date": "Firmato a Firenze nell’agosto 2025",
    "origin": "Il testo si apre con la data della strage. In calce l’autore indica luogo e data di stesura. La parte sul pranzo di famiglia e sul pontile conserva i ricordi della giornata. Le pagine successive contengono le sue riflessioni sulle responsabilità.",
    "url": "https://www.arcipelagoadriatico.it/io-cero-a-vergarolla-la-testimonianza-di-claudio-bronzin/",
    "link": "Leggi il racconto firmato da Bronzin"
  },
  "bronzin-cascina": {
    "title": "L’intervento di Claudio Bronzin davanti al Consiglio comunale di Cascina",
    "by": "Comune di Cascina, resoconto della seduta consiliare",
    "date": "13 febbraio 2019, pp. 32–33 del verbale",
    "origin": "Intervento orale trascritto. A pagina 32 Bronzin riferisce da dove udì l’esplosione. A pagina 33 la trascrizione riporta per la partenza «14 agosto». Nell’intervista a Lucia Bellaspiga compare il 12 febbraio 1947.",
    "url": "https://www.comune.cascina.pi.it/s3prod/uploads/ckeditor/attachments/6/7/9/0/5/Verbale_CC_13.Febbraio.2019.Approvato.pdf#page=32",
    "link": "Apri il verbale all’intervento di Bronzin (PDF)"
  },
  "vergarolla-dukovski": {
    "title": "Povijesna ekspertiza tragedije na pulskoj Vargaroli (Vergarolla) 18. kolovoza 1946.",
    "by": "Darko Dukovski, Università di Fiume / Rijeka",
    "date": "Histria, n. 1, 2011, pp. 79–112",
    "origin": "Ricerca basata anche sui documenti dell’amministrazione militare alleata conservati ai National Archives britannici. L’articolo ricostruisce il contesto di Pola e mette a confronto i risultati dell’inchiesta con le interpretazioni successive.",
    "url": "https://hrcak.srce.hr/en/83172",
    "link": "Leggi lo studio e il riassunto in italiano",
    "alternate": {
      "url": "https://hrcak.srce.hr/en/file/123828#page=28",
      "label": "Il riassunto italiano nell’articolo (PDF)"
    }
  },
  "vergarolla-pupo": {
    "title": "Vergarolla, la strage che scatenò l’esodo da Pola",
    "by": "Raoul Pupo",
    "date": "Il Piccolo, 18 agosto 2006",
    "origin": "Rievocazione storica ripubblicata dall’ANVGD. Pupo ricostruisce le dichiarazioni d’intenzione raccolte a Pola nel luglio 1946 e il peso della strage sulle scelte degli abitanti.",
    "url": "https://www.anvgd.it/05-ago-vergarolla-la-strage-che-scateno-lesodo-da-pola/",
    "link": "Leggi la ricostruzione di Raoul Pupo"
  },
  "vergarolla-cippo": {
    "title": "Il cippo di Vergarolla presso la cattedrale di Pola",
    "by": "Diabrotico, fotografo e autore del file su Wikimedia Commons",
    "date": "7 agosto 2016",
    "origin": "La fotografia documenta il cippo commemorativo nello spazio pubblico accanto alla cattedrale di Pola. Sul monumento si leggono il nome Vergarola e la data della strage.",
    "url": "https://commons.wikimedia.org/wiki/File:Cippo_in_memoria_della_strage_di_Vergarolla_a_Pola_(Croazia).jpg",
    "link": "Fotografia originale e licenza dell’autore"
  },
  "priv-746": {
    "title": "Descrizione della ruota motrice a vite. Privilegiensammlung, n. 746",
    "by": "Archivio della Technische Universität Wien",
    "date": "Trieste, 28 novembre 1826",
    "origin": "TU Wien, Archiv, Universitätssammlungen, Privilegiensammlung. Scheda con scansioni del frontespizio, di 17 pagine e del verso.",
    "url": "https://www.tuwien.at/tu-wien/organisation/zentrale-bereiche/archiv/universitaetssammlungen/privilegiensammlung/priv-reg-nr-0746-joseph-ressel-schiffsschraube",
    "link": "Scheda e scansioni consultabili della domanda"
  },
  "murko": {
    "title": "Ressel, Josef (1793–1857)",
    "by": "Vladimir Murko, Slovenski biografski leksikon",
    "date": "Voce del 1960, edizione digitale 2013",
    "origin": "Slovenska biografija, Slovenska akademija znanosti in umetnosti e Znanstvenoraziskovalni center SAZU. Voce biografica con cronologia degli incarichi e cautela su alcune prove attribuite a Ressel.",
    "url": "https://www.slovenska-biografija.si/oseba/sbi503632/#slovenski-biografski-leksikon",
    "link": "Leggi la voce biografica di Vladimir Murko"
  },
  "unesco-ressel": {
    "title": "Nachlass Josef Ressel",
    "by": "Österreichische UNESCO-Kommission",
    "date": "Senza data",
    "origin": "Memory of Austria, sezione Dokumentenerbe. Descrive il fondo conservato dal Technisches Museum Wien e dall’Österreichische Mediathek: sette contenitori e circa 500 documenti manoscritti originali.",
    "url": "https://www.unesco.at/kommunikation/dokumentenerbe/memory-of-austria/verzeichnis/detail/article/nachlass-josef-ressel",
    "link": "Scheda del fondo Ressel nel Memory of Austria"
  },
  "museo-mare": {
    "title": "Josef L. F. Ressel",
    "by": "Museo del Mare di Trieste",
    "date": "Aggiornamento del 2 ottobre 2023",
    "origin": "Il museo presenta il modello ligneo della Civetta realizzato negli anni Settanta del Novecento, inventario 1251, accanto alla storia della prova del 1829.",
    "url": "https://museodelmaretrieste.it/en/civic-maritime-museum-in-trieste/josef-l-f-ressel/",
    "link": "Leggi la scheda del Museo del Mare"
  },
  "zanella-dichiarazione": {
    "title": "Dichiarazione autografa di Riccardo Zanella, Fiume, 3 marzo 1922 (trascrizione e nota sulla provenienza)",
    "by": "Riccardo Zanella. Trascrizione di Danilo L. Massagrande",
    "date": "3 marzo 1922, pubblicazione della trascrizione nel 2002",
    "origin": "I governi di Fiume indipendente 1918–1924, in Fiume, n. 5, p. 47, nota 76. Massagrande rinvia alla riproduzione in G. Barbieri, L’Album de l’Olocausta, Milano, 1934, p. 468.",
    "url": "https://www.fiumemondo.com/wp-content/uploads/2021/05/Fiume-1918_1924_Massagrande.pdf#page=42",
    "link": "Leggi la dichiarazione e la nota 76 (PDF)"
  },
  "lazio900-libro-rosso": {
    "title": "Libro Rosso, fascicolo del fondo Riccardo Zanella",
    "by": "Fondo Riccardo Zanella, descritto nel portale archivistico Lazio’900",
    "date": "Febbraio–marzo 1922",
    "origin": "Scatola 4. Il fascicolo riunisce quattro carte, fra cui la trascrizione di un telegramma e una busta con la dicitura manoscritta Libro Rosso.",
    "url": "https://www.lazio900.it/oggetti/209181-libro-rosso",
    "link": "Consulta l’inventario del fascicolo"
  },
  "treccani-zanella": {
    "title": "Zanella, Riccardo",
    "by": "Riccardo Martelli",
    "date": "2020",
    "origin": "Dizionario Biografico degli Italiani, vol. 100, Treccani",
    "url": "https://www.treccani.it/enciclopedia/riccardo-zanella_(Dizionario-Biografico)/",
    "link": "Voce di Riccardo Martelli nel Dizionario Biografico degli Italiani"
  },
  "verginella-2000-secondo-processo": {
    "title": "Nenapisane strani zgodovine sodnega procesa proti Pinku Tomažiču in ostalim",
    "by": "Marta Verginella",
    "date": "2000",
    "origin": "Prispevki za novejšo zgodovino, XL, n. 1, pp. 151–158. A p. 157 Marta Verginella identifica il fascicolo di Tončič e la relazione di polizia. La sintesi in inglese è a p. 158.",
    "url": "https://www.sistory.si/cdn/publikacije/1-1000/226/Prispevki_za_novejso_zgodovino_2000_1.pdf#page=157",
    "link": "Leggi lo studio e le note in sloveno (PDF)"
  },
  "acs-toncic-fascicolo-xlix": {
    "title": "Procedimento a carico di Toncic, fascicolo XLIX",
    "by": "Tribunale speciale per la difesa dello Stato",
    "date": "1941",
    "origin": "Archivio centrale dello Stato, fondo del Tribunale speciale. Marta Verginella indica la collocazione nella nota 15 a p. 157.",
    "url": "https://www.sistory.si/cdn/publikacije/1-1000/226/Prispevki_za_novejso_zgodovino_2000_1.pdf#page=157",
    "link": "Segnatura del fascicolo nella nota 15 (PDF)",
    "alternate": {
      "url": "https://search.acs.beniculturali.it/OpacACS/guida/IT-ACS-AS0001-0003603",
      "label": "Guida al fondo del Tribunale speciale"
    }
  },
  "oznsk-rapporto-1941-12-08": {
    "title": "Relazione mensile della situazione politico-economica e dello spirito pubblico",
    "by": "Polizia di Trieste, documento citato da Marta Verginella",
    "date": "8 dicembre 1941",
    "origin": "OZNŠK, II. tržaški proces, policijski dokumenti, fasc. 5. Lo studio di Verginella riporta il riferimento alla relazione nella nota 16 a p. 157.",
    "url": "https://www.sistory.si/cdn/publikacije/1-1000/226/Prispevki_za_novejso_zgodovino_2000_1.pdf#page=157",
    "link": "Passo e segnatura della relazione (PDF)"
  },
  "sazu-toncic": {
    "title": "Tončič, Frane (1893–1978)",
    "by": "Martin Jevnikar e Lavoslav Čermelj",
    "date": "Voci del 1990 e del 1980. Edizione digitale 2013.",
    "origin": "Primorski slovenski biografski leksikon, 16° fascicolo, voce di Martin Jevnikar, riprodotta da Slovenska biografija; il sito riporta anche la voce distinta di Lavoslav Čermelj nello Slovenski biografski leksikon, 1980.",
    "url": "https://www.slovenska-biografija.si/oseba/sbi712938/",
    "link": "Le due voci del repertorio Slovenska biografija"
  },
  "robusti-letter": {
    "title": "Lettera a Laura Mulli di Giuseppe (Pino) Robusti",
    "by": "Giuseppe Robusti. Edizione e scheda del progetto Ultime lettere, Istituto nazionale Ferruccio Parri",
    "date": "5 aprile 1945",
    "origin": "Fotocopia cartacea conservata dall’istituto regionale di Trieste, Raccolta di documenti sul Novecento in Venezia Giulia, b. 20, fasc. 71, n. 900/024. Il progetto fornisce la trascrizione diplomatica integrale.",
    "url": "https://www.ultimelettere.it/?doc=124&page_id=52&ricerca=213",
    "view": {"url":"https://www.ultimelettere.it/?page_id=35&ricerca=213","label":"Profilo di Robusti con le date riportate da Parri"},
    "link": "Scheda archivistica e trascrizione diplomatica",
    "alternate": {
      "url": "https://www.ultimelettere.it/wp-content/uploads/trascrizioni/letgiurob450405.pdf",
      "label": "Trascrizione integrale nel sito dell’Istituto Parri (PDF)"
    }
  },
  "museum-memorial": {
    "title": "Lapide in memoria di Giuseppe “Pino” Robusti, inv. CMSAOA041578",
    "by": "Catalogo dei Beni Culturali, Musei Civici del Comune di Trieste",
    "date": "Scheda catalografica consultata il 1 dicembre 2026",
    "origin": "Comune di Trieste, Civico Museo della Risiera di San Sabba, sala delle commemorazioni. La scheda descrive la lapide e la data di morte riportata dal museo.",
    "url": "https://beniculturali.comune.trieste.it/opera/?s_id=362374",
    "link": "Scheda del catalogo civico"
  },
  "villa-study": {
    "title": "La Risiera di San Sabba: un libro di memorie mai sfogliato",
    "by": "Micol Villa, La ricerca – Loescher",
    "date": "23 gennaio 2024",
    "origin": "Articolo di ricerca derivato da una tesi magistrale; ricostruisce la vicenda attraverso documenti e testimonianze del processo del 1976, compresa la deposizione di Laura Mulli. Identifica Robusti, il fermo mentre attendeva la fidanzata e la lettera del 5 aprile; rinvia agli atti processuali pubblicati da Adolfo Scalpelli.",
    "url": "https://laricerca.loescher.it/la-risiera-di-san-sabba-un-libro-di-memorie-mai-sfogliato/",
    "link": "Leggi la ricostruzione e la bibliografia"
  },
  "vellenich-interview": {
    "title": "Il tragico esodo dei Vellenich da Pola",
    "by": "Elio Varutti, con la ricerca di Claudio Ausilio",
    "date": "Intervista del 21 ottobre 2021, articolo del 22 ottobre 2021",
    "origin": "L’ANVGD pubblica i racconti di più componenti della famiglia. Fra le testimonianze distingue quella di Silvana, nata nel 1944, da quella di sua cugina Silva.",
    "url": "https://www.anvgd.it/il-tragico-esodo-dei-vellenich-da-pola/",
    "link": "Leggi l’intervista e le fonti dichiarate"
  },
  "laterina-register": {
    "title": "Elenco alfabetico profughi giuliani, lettera V",
    "by": "Comune di Laterina. Trascrizione della Federazione delle associazioni degli esuli istriani, fiumani e dalmati",
    "date": "Registro 1949–1961",
    "origin": "Elenco alfabetico comunale, lettera V. La riga di Silvana Vellenich riporta il fascicolo 684 e il trasferimento a Firenze il 29 marzo 1956.",
    "url": "https://www.federesuli.org/memoria/campi-di-raccolta-profughi-ed-insediamenti-in-italia/laterina-arezzo/campo-di-raccolta-profughi-di-laterina/lettera-v/",
    "link": "Consulta la trascrizione della lettera V"
  },
  "laterina-sias": {
    "title": "Centro raccolta profughi – CRP di Laterina",
    "by": "Ministero della Cultura, Sistema informativo degli Archivi di Stato (SIAS)",
    "date": "Scheda del 23 agosto 2021",
    "origin": "La scheda archivistica descrive il centro come istituzione statale attiva dal 1948 al 1963 e registra che il Ministero dell’Interno ne prese in carico il complesso il 28 luglio 1948 per accogliere profughi, inclusi quelli istriano-giuliano-dalmati.",
    "url": "https://sias-archivi.cultura.gov.it/cgi-bin/pagina.pl?Chiave=99006&TipoPag=prodente",
    "link": "Apri la scheda istituzionale SIAS"
  },
  "laterina-inventory": {
    "title": "Centro Raccolta Profughi di Laterina, inventario del fondo",
    "by": "Giuseppe Bronzi, Archivio di Stato di Arezzo",
    "date": "Carte del 1948–1963",
    "origin": "L’inventario descrive tra le altre serie i fascicoli personali, il movimento degli assistiti, le carte delle scuole e le pagelle degli anni 1954–1957.",
    "url": "https://archiviodistatoarezzo.cultura.gov.it/fileadmin/risorse/file_pdf_inventari/CENTRO_RACCOLTA_PROFUGHI_LATERINA_PDF.pdf",
    "link": "Apri l’inventario ufficiale del fondo (PDF)"
  },
  "kamraTestimony": {
    "title": "Leonarda Šircelj",
    "by": "Leonarda Šircelj. Collezione digitale a cura di Breda Seljak, Goriška knjižnica Franceta Bevka",
    "date": "17 ottobre 2016, aggiornamento del 14 gennaio 2022",
    "origin": "Nova Gorica. Zgradili smo mesto. La biblioteca pubblica in sloveno il ricordo sul lavoro, l’itinerario quotidiano e il permesso per la fascia di cento metri.",
    "url": "https://www.kamra.si/it/collezioni-digitali/leonarda-sircelj/",
    "link": "Leggi la testimonianza in sloveno su Kamra"
  },
  "goriskimuzej": {
    "title": "Muzejska zbirka Miren",
    "by": "Goriški muzej",
    "date": "Mostra permanente di Miren",
    "origin": "Il Goriški muzej documenta l’uso dei lasciapassare da parte dei residenti della fascia di confine a partire dal 1955.",
    "url": "https://goriskimuzej.si/stalne-zbirke/muzej-na-meji/muzejska-zbirka-miren",
    "link": "Consulta il contesto del Goriški muzej"
  },
  "24urReport": {
    "title": "Rojstvo nekega mesta: ‘Če sem želela kupiti metlo, sem ponjo morala v staro Gorico’",
    "by": "Anja Intihar, 24ur.com",
    "date": "17 giugno 2017",
    "origin": "Nell’intervista giornalistica Šircelj colloca nel 1957 una caduta al confine. La dinamica raccontata differisce dal passo che aveva pubblicato la biblioteca.",
    "url": "https://www.24ur.com/novice/slovenija/rojstvo-nekega-mesta-ce-sem-zelela-kupiti-metlo-sem-ponjo-morala-v-staro-gorico.html",
    "link": "Leggi la versione pubblicata da 24ur"
  },
  "pontani": {
    "title": "Simone Assemani da Vienna a Trieste (1782–1783)",
    "by": "Anna Pontani, Università degli Studi di Padova",
    "date": "2015, atti del convegno di Trieste del settembre 2014",
    "origin": "In 4th Simone Assemani Symposium, EUT Edizioni Università di Trieste, pp. 1–15. L’edizione trascrive la lettera n. 121 dal Fondo Garampi, volume 273. La domanda di lavoro è discussa a p. 5.",
    "url": "https://www.openstarts.units.it/server/api/core/bitstreams/6b600887-d86c-4958-803c-9e61b0a59707/content#page=5",
    "link": "Leggi la trascrizione e il commento della lettera 121"
  },
  "assemani-treccani": {
    "title": "Assemani, Simone",
    "by": "Giorgio Levi della Vida",
    "date": "1962; Dizionario Biografico degli Italiani, vol. 4",
    "origin": "Istituto della Enciclopedia Italiana Treccani. Voce biografica su Assemani, il suo ministero, gli studi e gli anni di insegnamento a Padova.",
    "url": "https://www.treccani.it/enciclopedia/simone-assemani_(Dizionario-Biografico)/",
    "link": "Leggi la biografia nel Dizionario Biografico degli Italiani"
  },
  "assemani-oebl": {
    "title": "Assemani, Simone (1752–1821)",
    "by": "Österreichisches Biographisches Lexikon",
    "date": "Voce pubblicata nel 1954; edizione digitale",
    "origin": "Österreichische Akademie der Wissenschaften, Austrian Centre for Digital Humanities and Cultural Heritage. La voce indica Tripoli e il 20 febbraio 1752, in divergenza dalla voce Treccani.",
    "url": "https://www.biographien.ac.at/oebl/oebl_A/Assemani_Simone_1752_1821.xml",
    "link": "Leggi la voce dell’Österreichisches Biographisches Lexikon"
  },
  "assemani-frontespizio": {
    "title": "Globus caelestis Cufico-Arabicus Veliterni musei Borgiani",
    "by": "Simone Assemani. Riproduzione digitale della Biblioteca Europea di Informazione e Cultura",
    "date": "Padova, 1790",
    "origin": "Frontespizio dell’opera sul globo celeste del Museo Borgiano, Padova, 1790. BEIC 3888614. Riproduzione in pubblico dominio.",
    "url": "https://commons.wikimedia.org/wiki/File:Assemani,_Simone_%E2%80%93_Globus_caelestis_Cufico-Arabicus_Veliterni_musei_Borgiani,_1790_%E2%80%93_BEIC_3888614.jpg",
    "link": "Apri il frontespizio digitale e le condizioni di riuso"
  },
  "arena-di-pola-1949-11-16": {
    "title": "L’assassinio di Zara visto dall’alto di un campanile. Puntata: Natale e Capodanno tra freddo e fiamme",
    "by": "Giovanni Lovrovich, L’Arena di Pola",
    "date": "16 novembre 1949, annotazioni del dicembre 1943",
    "origin": "Edizione digitalizzata dall’Università di Pola, anno V, n. 109 (n. 685), p. 3. L’annotazione sul soccorso si trova sotto la data del 23 dicembre.",
    "url": "https://ino.unipu.hr/data/arena/1949/1116.pdf#page=3",
    "link": "Leggi la pagina di giornale del 1949 (PDF)"
  },
  "karaula-2010-lovrovich": {
    "title": "Dnevničko svjedočanstvo o Zadru u posljednjim godinama Drugog svjetskog rata",
    "by": "Željko Karaula",
    "date": "2010",
    "origin": "Radovi Zavoda za hrvatsku povijest, vol. 42, pp. 488–491; recensione dell’edizione del diario di Giovanni Eleuterio Lovrovich, Zadar. Od bombardiranja do izgnanstva (1943–1947), Edit, 2008.",
    "url": "https://hrcak.srce.hr/file/94952#page=10",
    "link": "La recensione di Željko Karaula (PDF)"
  },
  "dazd-storia-archivio": {
    "title": "The State Archives in Zadar — History",
    "by": "Državni arhiv u Zadru (Archivio di Stato di Zara)",
    "date": "Pagina istituzionale, non datata",
    "origin": "Il resoconto dell’Archivio di Stato riferisce i gravi danni subiti dal centro cittadino e dalla sede archivistica nei bombardamenti del 1943–1944, nonché il recupero dei documenti dalle rovine dopo il 1º novembre 1944.",
    "url": "https://www.dazd.hr/en/visit-us/history/19",
    "link": "La storia dell’Archivio di Stato di Zara"
  },
  "libraryReport": {
    "title": "Gradska knjižnica Zadar 2009: godišnje izvješće / Zadar Public Library 2009: Annual Report",
    "by": "Biserka Kulaš, Gradska knjižnica Zadar",
    "date": "2010, relazione sull’anno 2009",
    "origin": "Il ricordo del 1991 e la firma Ogranak Ploča sono a p. 57 della relazione annuale (pagina 58 del PDF).",
    "url": "https://www.gkzd.hr/sites/default/files/sluzbene_informacije/izvjesce_2009.pdf#page=58",
    "link": "Leggi il ricordo nella relazione della biblioteca (PDF)"
  },
  "unizdThesis": {
    "title": "Knjižnice u Zadru tijekom Domovinskog rata i očuvanje knjižnične građe: analiza propisa i smjernica vezanih uz postupanje u slučaju oružanih sukoba",
    "by": "Josipa Šimunović, Università di Zara. Relatrice Marijana Tomić",
    "date": "2016",
    "origin": "Tesi di laurea triennale nel Repository istituzionale dell’Università di Zadar. Alle pp. stampate 5–6 (PDF pp. 11–12) riferisce che la Gradska knjižnica nella Kneževa palača fu colpita nel 1991 da otto proiettili, quattro dei quali esplosero, e descrive i danni all’edificio.",
    "url": "https://repozitorij.unizd.hr/islandora/object/unizd%3A591/datastream/PDF/view#page=11",
    "link": "Le pagine sui danni alle biblioteche di Zara (PDF)"
  },
  "croatiaContext": {
    "title": "Zadar — Hrvatska enciklopedija",
    "by": "Leksikografski zavod Miroslav Krleža",
    "date": "Hrvatska enciklopedija, edizione online",
    "origin": "La voce sulla città colloca gli attacchi a Zara a partire dalla metà di settembre 1991 e ne ricostruisce il contesto nella guerra in Croazia.",
    "url": "https://www.enciklopedija.hr/clanak/zadar",
    "link": "Voce enciclopedica su Zadar"
  }
};

Object.assign(storySources, furtherSources);
Object.assign(sources, furtherSources);

const furtherImages = {
  "vergarollaCippo": {
    "title": "Il cippo che ricorda Vergarolla a Pola",
    "src": "assets/vergarolla-cippo-2016.webp",
    "width": 1500,
    "height": 1125,
    "sourceId": "vergarolla-cippo",
    "alt": "Un cippo chiaro reca la scritta Vergarola e la data 18.08.1946. Una ringhiera circonda il monumento.",
    "caption": "Pola, 7 agosto 2016. Il cippo presso la cattedrale ricorda la strage di Vergarolla. La fotografia mostra come la città la commemorava settant’anni dopo.",
    "credit": "Diabrotico · Wikimedia Commons · fotografia integrale ridimensionata",
    "url": "https://commons.wikimedia.org/wiki/File:Cippo_in_memoria_della_strage_di_Vergarolla_a_Pola_(Croazia).jpg",
    "license": {
      "label": "CC BY-SA 4.0",
      "url": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  },
  "assemaniTitle": {
    "title": "Il globo celeste studiato da Simone Assemani",
    "src": "assets/assemani-globo-1790.webp",
    "width": 1175,
    "height": 1609,
    "sourceId": "assemani-frontespizio",
    "alt": "Frontespizio in latino. Al centro si legge il titolo Globus caelestis Cufico-Arabicus e più sotto il nome di Assemani.",
    "caption": "Padova, 1790. È il frontespizio del libro di Assemani sul globo celeste del Museo Borgiano. Uscì sette anni dopo la lettera sui mercanti di Trieste.",
    "credit": "Simone Assemani · Biblioteca Europea di Informazione e Cultura, BEIC 3888614 · Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Assemani,_Simone_%E2%80%93_Globus_caelestis_Cufico-Arabicus_Veliterni_musei_Borgiani,_1790_%E2%80%93_BEIC_3888614.jpg",
    "license": {
      "label": "Pubblico dominio (PDM 1.0)",
      "url": "https://creativecommons.org/publicdomain/mark/1.0/"
    }
  },
  "robustiPage1": {
    "title": "La lettera di Pino a Laura, pagina 1",
    "src": "assets/robusti-trascrizione-1.webp",
    "width": 1190,
    "height": 1684,
    "sourceId": "robusti-letter",
    "alt": "Prima pagina della trascrizione. In alto si leggono Trieste, 5 aprile 1945 e il saluto Laura mia.",
    "caption": "Pagina 1 di 2. Trascrizione diplomatica pubblicata dall’Istituto Parri. Riproduzione integrale della pagina del PDF.",
    "credit": "Giuseppe Robusti · Ultime lettere, Istituto nazionale Ferruccio Parri",
    "url": "https://www.ultimelettere.it/?doc=124&page_id=52&ricerca=213",
    "license": {
      "label": "CC BY-NC-ND 4.0",
      "url": "https://creativecommons.org/licenses/by-nc-nd/4.0/"
    }
  },
  "robustiPage2": {
    "title": "La lettera di Pino a Laura, pagina 2",
    "src": "assets/robusti-trascrizione-2.webp",
    "width": 1190,
    "height": 1684,
    "sourceId": "robusti-letter",
    "alt": "Seconda pagina della trascrizione. Il testo prosegue dalla prima pagina e si chiude con la firma di Pino.",
    "caption": "Pagina 2 di 2. Trascrizione diplomatica pubblicata dall’Istituto Parri. Riproduzione integrale della pagina del PDF.",
    "credit": "Giuseppe Robusti · Ultime lettere, Istituto nazionale Ferruccio Parri",
    "url": "https://www.ultimelettere.it/?doc=124&page_id=52&ricerca=213",
    "license": {
      "label": "CC BY-NC-ND 4.0",
      "url": "https://creativecommons.org/licenses/by-nc-nd/4.0/"
    }
  }
};

Object.assign(personImages, furtherImages);
Object.assign(plates, furtherImages);

Object.assign(people, {
  "claudio-bronzin": {
    "name": "Claudio Bronzin",
    "years": "Infanzia 1946–1948 · Testimonianze 2019–2026",
    "place": "Pola / Pula e Firenze",
    "placeId": "pola",
    "eraId": "esodo",
    "headline": "Dal pontile di Vergarolla al mercato di San Lorenzo",
    "teaser": "Il 18 agosto 1946 Claudio Bronzin aveva undici anni. Pescava con la cugina Marisa sul pontile di Vergarolla quando l’esplosione lo fece correre in cerca dei genitori. Sei mesi dopo lasciò Pola con loro e con il fratellino Fulvio.",
    "sections": [
      {
        "title": "Una domenica con la famiglia",
        "text": "A Vergarolla, sulla costa di Pola, la società nautica Pietas Julia aveva organizzato gare di nuoto. Claudio ricordava che dopo il pranzo al sacco lui e Marisa avevano preso posto sul pontile. Da lì vedevano il mare e la pineta dove si erano fermate alcune zie. Dopo lo scoppio trovò il padre Bruno accanto alla madre Anna, incinta. Il padre affidò i bambini allo zio e andò in cerca degli altri.",
        "refs": [
          "bronzin-pontile",
          "vergarolla-pupo"
        ]
      },
      {
        "title": "Aspettare notizie di chi mancava",
        "text": "All’ospedale le famiglie cercavano chi mancava all’appello. Bronzin raccontò che suo padre vi trovò la sorella Francesca morta. Per due giorni non seppero che cosa fosse accaduto al piccolo Mario. Una coppia aveva accolto il bambino, che per lo spavento non riusciva a dire come si chiamava. Per i Bronzin la ricerca dei parenti proseguì quindi anche dopo il ritorno dalla spiaggia.",
        "refs": [
          "bronzin-pontile",
          "bronzin-firenze"
        ]
      },
      {
        "title": "Un indirizzo per i mobili",
        "text": "Bronzin ricordava il nome della motonave su cui lasciò la sua città, la Pola. Nell’intervista ad Avvenire la partenza è datata al 12 febbraio 1947. La famiglia sbarcò a Trieste e proseguì in treno con il piccolo Fulvio. Anni dopo Claudio spiegò a La Nazione perché finirono a Firenze. Il ferroviere che doveva spedire i mobili chiese una destinazione. Bruno desiderava andare il più lontano possibile dal confine. Fu il ferroviere, nel racconto di Claudio, a scrivere Firenze sul modulo.",
        "refs": [
          "bronzin-pontile",
          "bronzin-destinazione",
          "bronzin-varutti",
          "bronzin-firenze"
        ]
      },
      {
        "title": "Un saluto sull’album di scuola",
        "text": "Tra le cose che Claudio mostrò a Lucia Bellaspiga c’è un piccolo album. Su una pagina, dietro l’Arena di Pola, appare la chiesa di Sant’Antonio. Un arcobaleno tricolore arriva fino a una colomba. Il saluto chiede a Claudio di ricordarsi della sua città quando sfoglierà quelle pagine. Bellaspiga attribuisce il disegno a Sergio Endrigo. Nell’intervista pubblicata a Firenze Claudio ricorda di averlo avuto in classe. L’attribuzione del disegno viene dal racconto che accompagna la fotografia dell’album.",
        "refs": ["bronzin-pontile","bronzin-firenze"]
      },
      {
        "title": "Il negozio in una fotografia del 1948",
        "text": "A Pola i genitori vendevano generi alimentari. Nella fotografia che Claudio affidò a Elio Varutti, Anna e Bruno sono di nuovo dietro un banco, al mercato di San Lorenzo a Firenze. Secondo la didascalia di Claudio, i tre clienti ritratti con loro erano esuli polesani. Claudio diventò geometra e dagli anni Sessanta tornò più volte in Istria. Nel 2022 raccontò davanti alla telecamera di Florence TV il viaggio che aveva fatto da bambino.",
        "refs": [
          "bronzin-varutti",
          "bronzin-firenze",
          "bronzin-destinazione",
          "bronzin-voce"
        ]
      },
      {
        "title": "Dalla voce in Consiglio al racconto scritto",
        "text": "Nel 2019, davanti al Consiglio comunale di Cascina, Claudio ricordò che lui e la cugina erano a un’ottantina di metri. Suo padre corse verso la pineta, dove si trovavano le zie. Il 23 febbraio 2024 Claudio comparve a Cinque minuti su Rai 1 insieme a Franco Luxardo, che era cresciuto a Zara. Nel testo intitolato Io c’ero raccontò di nuovo quel pranzo di famiglia e la pesca con Marisa. La prima data che si legge è quella di Vergarolla, 18 agosto 1946. La firma in fondo alla pagina è di Firenze, agosto 2025. Nel testo del 2025 Bronzin discute anche i resoconti pubblicati sulla strage.",
        "refs": ["bronzin-cascina","zara-pola-cinque-minuti","bronzin-io-cero"]
      },
      {
        "title":"Claudio nell’album e nel libro di Scandicci",
        "text":"Nel 2022 la scuola Altiero Spinelli di Scandicci dedicò un progetto al Giorno del Ricordo. Da quell’esperienza Beatrice Raveggi e Daniela Velli ricavarono In tempo di pace, pubblicato nel 2023. Le autrici affidano la narrazione al Claudio ragazzo. Nell’album che accompagna il libro si può invece seguire la famiglia fotografia dopo fotografia, da Claudio con i genitori a Stoia nel 1942 al negozio di Firenze. Il racconto scritto dalle insegnanti e i nomi sotto le fotografie offrono due modi diversi di riconoscere le persone che Claudio ricordava.",
        "refs":["bronzin-libro-scuola","bronzin-presentazione","bronzin-varutti"]
      }
    ],
    "record": {
      "title": "Che cosa si vedeva dal pontile",
      "body": "Lucia Bellaspiga raccolse queste parole da Bronzin a Firenze, ottant’anni dopo la strage. Nella sua testimonianza si distingue ciò che vide dal pontile da ciò che apprese sulla sorte dei parenti nelle ore e nei giorni successivi. La domanda su chi provocò l’esplosione richiese un’indagine distinta. L’inchiesta militare britannica concluse che era stata intenzionale e lasciò ignota l’identità dei responsabili.",
      "quote": "Ho preso per mano la mia cuginetta e siamo corsi dai nostri genitori.",
      "quoteCredit": "Claudio Bronzin a Lucia Bellaspiga, Avvenire, 18 agosto 2026.",
      "refs": [
        "bronzin-pontile",
        "vergarolla-dukovski"
      ]
    },
    "pair": "silvio-zulle",
    "plateId": "vergarollaCippo",
    "playerSource": "bronzin-voce"
  },
  "joseph-ressel": {
    "name": "Joseph Ressel",
    "years": "1826–1829",
    "place": "Trieste / Triest",
    "placeId": "trieste",
    "eraId": "porti",
    "headline": "Un forestale e una nave a vapore",
    "teaser": "Il 28 novembre 1826 un funzionario dei boschi presentò a Trieste il progetto di una ruota a vite per la navigazione a vapore. Tre anni dopo, nel porto, la nave Civetta uscì per provare un’elica.",
    "sections": [
      {
        "title": "Un mestiere fra legno e mare",
        "text": "Joseph Ressel, nato nel 1793 a Chrudim, nell’attuale Repubblica Ceca, si era formato per il servizio forestale asburgico. Il legno dei boschi costieri serviva anche alla marina. Quando sottoscrisse a Trieste la descrizione di una ruota motrice a vite, accanto al proprio nome indicò l’incarico nell’ispezione forestale del Litorale. È con questo titolo che compare nel documento conservato a Vienna.",
        "refs": [
          "murko",
          "priv-746"
        ]
      },
      {
        "title": "Che cosa chiedeva nel 1826",
        "text": "Il progetto descriveva come sfruttare il movimento di una vite per la navigazione a vapore. Ressel ne prevedeva un’applicazione anche per i mulini. La raccolta dell’Università tecnica di Vienna consente di sfogliare il frontespizio, le pagine della descrizione e il verso. Il deposito risale al novembre 1826. La concessione del privilegio, con cui l’autorità riconobbe il diritto sull’invenzione, seguì nel 1827.",
        "refs": [
          "priv-746",
          "murko"
        ]
      },
      {
        "title": "La prova della Civetta",
        "text": "Nel 1829 la Civetta provò l’elica nel porto di Trieste. Un guasto al condotto del vapore costrinse a fermare la nave e le autorità vietarono altre prove. Il Museo del Mare conserva un modello in legno realizzato negli anni Settanta del Novecento. Le scansioni di Vienna fanno leggere il progetto su cui Ressel chiese protezione. Il modello museale permette invece di osservare come la nave è stata ricostruita a distanza di un secolo e mezzo.",
        "refs": [
          "priv-746",
          "museo-mare",
          "unesco-ressel"
        ]
      }
    ],
    "record": {
      "title": "I fogli del privilegio numero 746",
      "body": "Nella scheda dell’archivio l’invenzione è riassunta in una sola parola tedesca, Schiffsschraube, elica navale. Il titolo scritto da Ressel è più lungo e comprende i mulini. La distinzione conta per la storia della tecnica. L’invenzione che lo rese celebre era soltanto una delle applicazioni contemplate nella domanda del 1826.",
      "refs": [
        "priv-746",
        "museo-mare"
      ],
      "quote": "bey der Dampfmaschine zur Seefahrt",
      "quoteCredit": "Dal titolo della descrizione presentata da Joseph Ressel a Trieste, 28 novembre 1826, TU Wien, Privilegiensammlung, n. 746.",
      "quoteLang": "de",
      "translation": "per la macchina a vapore destinata alla navigazione"
    },
    "pair": "mario-tonzar"
  },
  "riccardo-zanella": {
    "name": "Riccardo Zanella",
    "years": "1918–1924",
    "place": "Fiume / Rijeka",
    "placeId": "fiume",
    "eraId": "grandeGuerra",
    "headline": "La firma imposta al presidente di Fiume",
    "teaser": "Il 3 marzo 1922 Riccardo Zanella lasciò i poteri dopo l’assalto al Palazzo del governo. Nella dichiarazione che gli fu fatta firmare trovò il modo di scrivere che si era arreso sotto costrizione.",
    "sections": [
      {
        "title": "Un fiumano alla conferenza di pace",
        "text": "Nato a Fiume nel 1875, figlio di un padre proveniente dal Vicentino e di una madre di lingua slovena, Zanella studiò commercio a Budapest. Al ritorno in città si batté per l’autonomia cittadina. Dopo la Grande guerra tornò a Fiume il 18 dicembre 1918. Dapprima sostenne l’annessione all’Italia. Quando questa gli apparve impraticabile, difese la soluzione dello Stato libero.",
        "refs": [
          "treccani-zanella"
        ]
      },
      {
        "title": "I voti e la presidenza",
        "text": "Il trattato di Rapallo del novembre 1920 prevedeva uno Stato libero a Fiume. Nell’aprile successivo, alle elezioni per la Costituente, il Partito autonomo ebbe 6.558 voti contro i 3.443 del Blocco nazionale. Fra chi lo votò vi erano anche croati e persone della sinistra cittadina. Il 5 ottobre l’Assemblea proclamò la nascita dello Stato e l’8 elesse Zanella presidente. La sua autorità poggiava su quel voto.",
        "refs": [
          "treccani-zanella",
          "fiumeArchive"
        ]
      },
      {
        "title": "Dopo il 3 marzo",
        "text": "Tra il 2 e il 3 marzo 1922 gli avversari armati del governo occuparono edifici pubblici e attaccarono il palazzo dove si trovava Zanella. La resa lo costrinse a lasciare la città. Continuò a rivendicare la legittimità della Costituente dall’esilio. Nel gennaio 1924 il trattato di Roma assegnò Fiume all’Italia. Zanella protestò presso le cancellerie di Parigi e Londra prima di accettare, in marzo, lo scioglimento dell’Assemblea.",
        "refs": [
          "treccani-zanella",
          "zanella-dichiarazione"
        ]
      }
    ],
    "record": {
      "title": "Una dichiarazione del 3 marzo e una busta di lettere",
      "body": "Danilo Massagrande trascrive la dichiarazione a p. 47, nota 76. Indica dove vide riprodotto il foglio e distingue la firma di Zanella dal timbro del Comitato e dalla firma di Attilio Prodam in calce. Un fascicolo diverso, chiamato Libro Rosso, conserva bozze di lettere e la trascrizione di un telegramma del febbraio e marzo 1922. Le due fonti hanno ciascuna la propria collocazione.",
      "refs": [
        "zanella-dichiarazione",
        "lazio900-libro-rosso"
      ],
      "quote": "mi hanno costretto ad arrendermi alle forze rivoluzionarie",
      "quoteCredit": "Riccardo Zanella, dichiarazione datata Fiume, 3 marzo 1922, trascritta da Danilo L. Massagrande, p. 47, nota 76."
    },
    "pair": "frane-toncic"
  },
  "frane-toncic": {
    "name": "Frane Tončič",
    "years": "1920–1941",
    "place": "Trieste / Trst",
    "placeId": "trieste",
    "eraId": "fascismo",
    "headline": "Un avvocato sul banco degli imputati",
    "teaser": "Nel dicembre 1941 il Tribunale speciale fascista giudicò a Trieste un avvocato che aveva lavorato nella redazione del quotidiano sloveno Edinost. A testimoniare in suo favore si presentò un collega italiano che ricopriva la carica di podestà.",
    "sections": [
      {
        "title": "Dal giornale al foro",
        "text": "Dopo la Grande guerra Frane Tončič lavorò alla redazione di Edinost. Nel 1924 passò al settimanale Novice. Terminati gli studi di legge si dedicò all’avvocatura a Trieste. I due ambienti, la stampa slovena e il foro cittadino, riapparvero nel processo. La polizia si interessava alle sue relazioni politiche, mentre nella propria difesa Tončič richiamò i rapporti di lavoro con giuristi italiani.",
        "refs": [
          "sazu-toncic",
          "verginella-2000-secondo-processo"
        ]
      },
      {
        "title": "Le categorie dell’accusa",
        "text": "Arrestato nel 1940, Tončič fu portato davanti al Tribunale speciale nel secondo processo di Trieste, cominciato il 2 dicembre 1941. L’accusa gli attribuiva la direzione di un gruppo nazionalista. Negli atti studiati da Marta Verginella, l’avvocato respingeva l’accusa di irredentismo. Ruzzier, avvocato e podestà, comparve come testimone a suo favore. Un rapporto di polizia dell’8 dicembre tentò di spiegare perché fosse intervenuto.",
        "refs": [
          "verginella-2000-secondo-processo",
          "acs-toncic-fascicolo-xlix",
          "oznsk-rapporto-1941-12-08"
        ]
      },
      {
        "title": "I sedici anni e il ritorno al lavoro",
        "text": "Il 14 dicembre 1941 il tribunale condannò Tončič a sedici anni di carcere. Il repertorio biografico sloveno ne segue la detenzione a Trieste e a Castelfranco Emilia, il ritorno a Trieste e altri arresti durante l’occupazione tedesca. Nel 1976 l’Ordine degli avvocati di Trieste gli conferì una medaglia commemorativa. La traccia professionale riemerge così anche negli ultimi anni della sua vita.",
        "refs": [
          "sazu-toncic"
        ]
      }
    ],
    "record": {
      "title": "Di chi sono le parole sui motivi del testimone",
      "body": "Nello studio di Verginella compaiono due carte conservate in archivi differenti. Il procedimento a carico di Tončič si trova nel fondo del Tribunale speciale a Roma, fascicolo XLIX. La valutazione sulle ragioni del podestà appartiene invece a un rapporto di polizia conservato a Trieste. Per stabilire che cosa pensasse davvero il testimone servirebbe una sua dichiarazione.",
      "refs": [
        "acs-toncic-fascicolo-xlix",
        "oznsk-rapporto-1941-12-08",
        "verginella-2000-secondo-processo"
      ],
      "quote": "razlogi mirnega življenja in skrbi poklicne narave",
      "quoteCredit": "Motivazione attribuita dalla polizia a Ruzzier, riportata in sloveno da Marta Verginella, nota 16, dal rapporto dell’8 dicembre 1941.",
      "quoteLang": "sl",
      "translation": "ragioni di quieto vivere e preoccupazioni di natura professionale"
    },
    "pair": "marica-nadlisek-bartol"
  },
  "pino-robusti": {
    "name": "Giuseppe «Pino» Robusti",
    "years": "1945",
    "place": "Trieste, dal Coroneo alla Risiera di San Sabba",
    "placeId": "trieste",
    "eraId": "occupazioni",
    "headline": "La lettera a Laura dalla Risiera",
    "teaser": "Il 5 aprile 1945 Pino Robusti scrisse alla fidanzata Laura Mulli dalla Risiera di San Sabba. Le parlò delle persone che vedeva portare via. A ventidue anni era detenuto nella stessa città in cui aveva studiato e dove, poche settimane prima, le aveva dato appuntamento.",
    "sections": [
      {
        "title": "L’appuntamento in piazza Oberdan",
        "text": "A marzo del 1945 Robusti era uno studente di architettura assegnato al lavoro nell’Organizzazione Todt. Il 19 marzo lo arrestarono a Trieste. Nella ricostruzione di Micol Villa, fondata anche sulla deposizione di Laura al processo del 1976, Pino l’aspettava in piazza Oberdan. Il progetto Ultime lettere collega l’arresto all’assenza dal posto di lavoro. Pino fu condotto nelle carceri del Coroneo.",
        "refs": [
          "robusti-letter",
          "villa-study"
        ]
      },
      {
        "title": "Scrivere dalla Risiera",
        "text": "All’inizio di aprile fu trasferito dal Coroneo alla Risiera di San Sabba, che le autorità naziste usavano per la detenzione, la deportazione e l’uccisione di prigionieri. Nella lettera del 5 aprile scrisse alla fidanzata di aver visto partire uomini e donne senza sapere dove li portassero. La frase parla del pericolo così come poteva percepirlo dalla prigionia, a partire da ciò che aveva davanti agli occhi.",
        "refs": [
          "robusti-letter",
          "risiera"
        ]
      },
      {
        "title": "Le date lasciate dalle fonti",
        "text": "La scheda dei Musei Civici descrive la lapide dedicata a Pino nella sala delle commemorazioni della Risiera e colloca la fucilazione al 6 aprile. Nel campo biografico dell’Istituto Parri si legge il 7 aprile. Lo stesso istituto, nel testo che accompagna la scheda, situa invece la morte fra il 6 e il 7. La data che Pino scrisse sulla lettera, il 5, permette di collocare le sue parole immediatamente prima della morte.",
        "refs": [
          "museum-memorial",
          "robusti-letter"
        ]
      }
    ],
    "record": {
      "title": "La lettera conservata in copia",
      "body": "L’archivio dell’istituto regionale di Trieste conserva una fotocopia cartacea, busta 20, fascicolo 71, n. 900/024. Il progetto Ultime lettere dell’Istituto Parri ne ha pubblicato una trascrizione diplomatica, che conserva le forme del testo. Le due pagine si possono leggere qui. La sede dell’autografo resta incerta. Parri segnala come possibile collocazione gli atti del processo sulla Risiera del 1976.",
      "refs": [
        "robusti-letter",
        "villa-study"
      ],
      "quote": "Da due giorni partono a decine uomini e donne per ignota destinazione.",
      "quoteCredit": "Pino Robusti a Laura Mulli, Risiera di San Sabba, 5 aprile 1945. Trascrizione del progetto Ultime lettere."
    },
    "pair": "andra-tatiana-bucci",
    "folio": {
      "title": "La lettera a Laura, in due pagine",
      "pages": [
        "robustiPage1",
        "robustiPage2"
      ],
      "pdf": "assets/lettera-robusti-trascrizione.pdf",
      "label": "PDF originale della trascrizione (34 kB)"
    }
  },
  "silvana-vellenich": {
    "name": "Silvana Vellenich",
    "years": "Primi anni Cinquanta–1956",
    "place": "Da Pola / Pula a Laterina e Firenze",
    "placeId": "pola",
    "eraId": "esodo",
    "headline": "La scuola in baracca, una casa a Firenze",
    "teaser": "Nata a Pola nel 1944, Silvana Vellenich ricordava i pagliericci, lo spaccio e la scuola del centro profughi di Laterina, in Toscana. Una riga di un elenco comunale dice in quale giorno ne uscì per andare a Firenze.",
    "sections": [
      {
        "title": "La stufa nella baracca numero uno",
        "text": "Nel 2021 Elio Varutti intervistò per telefono Silvana Vellenich. Da bambina aveva vissuto nella baracca numero uno di Laterina. Per cucinare si accendeva una stufa di mattoni coperta da una latta. Di notte si dormiva su pagliericci, con coperte tese fra le famiglie. Per fare la spesa c’erano il sussidio e lo spaccio del signor Re. Nel racconto Silvana dà un nome anche al negoziante.",
        "refs": [
          "vellenich-interview"
        ]
      },
      {
        "title": "Dove si faceva scuola",
        "text": "Silvana ricordò di essere andata a scuola in una baracca. Nell’inventario dell’Archivio di Stato di Arezzo compaiono carte sulle scuole elementari del centro e pagelle degli anni 1954–1957. Da queste serie si può ricostruire il servizio scolastico organizzato per i profughi. Per la vita della singola allieva disponiamo della sua testimonianza. L’intervista distingue Silvana dalla cugina Silva, anche lei passata per Laterina.",
        "refs": [
          "vellenich-interview",
          "laterina-inventory"
        ]
      },
      {
        "title": "Una riga nel registro comunale",
        "text": "Nell’elenco alfabetico del Comune di Laterina la voce relativa a Silvana porta il numero di fascicolo 684. Accanto al nome, una data e una destinazione, Firenze il 29 marzo 1956. Intervistata sessantacinque anni dopo, Silvana descrisse una tappa che il registro lascia fuori. A Firenze la famiglia visse prima nel centro di via Guelfa, poi in un alloggio popolare.",
        "refs": [
          "laterina-register",
          "vellenich-interview"
        ]
      }
    ],
    "record": {
      "title": "Dalla lettera V al fascicolo 684",
      "body": "La pagina della Federazione delle associazioni degli esuli trascrive la sezione V di un registro del Comune. Per distinguere persone con nomi o cognomi simili, il compilatore riportò anche il numero di fascicolo. La riga di Silvana collega la testimonianza orale a una partenza datata. L’istituto che la ospitava era stato preso in carico dal Ministero dell’Interno nel 1948 e restò attivo fino al 1963.",
      "refs": [
        "laterina-register",
        "laterina-sias",
        "vellenich-interview"
      ],
      "quote": "ho fatto la scuola in baracca",
      "quoteCredit": "Silvana Vellenich, intervista telefonica di Elio Varutti, 21 ottobre 2021."
    },
    "pair": "silvio-zulle"
  },
  "leonarda-sircelj": {
    "name": "Leonarda Šircelj",
    "years": "1956–1957",
    "place": "Selo, Nova Gorica e Solkan / Salcano",
    "placeId": "gorizia",
    "eraId": "frontiera",
    "headline": "Il permesso per la fascia di cento metri",
    "teaser": "Il 12 luglio 1956 Leonarda Šircelj cominciò un impiego temporaneo nella pubblica sicurezza di Nova Gorica. Fra i suoi compiti c’erano i lasciapassare. Per andare al lavoro aveva bisogno a sua volta di un documento.",
    "sections": [
      {
        "title": "Una scrivania a Villa Bartolomei",
        "text": "Nella testimonianza raccolta dalla biblioteca di Nova Gorica, Leonarda racconta di un posto temporaneo a metà stipendio per aiutare a preparare i lasciapassare italiani. Con una collega lavorava a Villa Bartolomei, a Solkan. Entrambe avevano un documento che consentiva loro di muoversi in una fascia di cento metri. Per chi risiedeva lungo il confine, i permessi di passaggio avevano cominciato a diffondersi nel 1955.",
        "refs": [
          "kamraTestimony",
          "goriskimuzej"
        ]
      },
      {
        "title": "Arrivare dal retro della stazione",
        "text": "Ogni giorno Leonarda veniva in treno da Selo a Nova Gorica. Siccome l’accesso anteriore della stazione era chiuso, lei e la collega uscivano dal retro e proseguivano a piedi verso Solkan. Nella sua testimonianza compaiono le vie Prvomajska e Partizanska e una scorciatoia per Kolodvorska. L’itinerario quotidiano permette di leggere la frontiera anche attraverso le strade che era necessario imboccare per andare a lavorare.",
        "refs": [
          "kamraTestimony"
        ]
      },
      {
        "title": "Un cavallo sulla linea di confine",
        "text": "Sul portale Kamra, Leonarda raccontò di un cavallo imbizzarrito sulla strada di Solkan. Nel farsi da parte l’amica la spinse in territorio italiano. Un soldato jugoslavo intervenne. Nell’intervista a 24ur, pubblicata dopo, Leonarda collocò nel 1957 una caduta proprio sulla linea. Qui erano i cavalli a venirle addosso.",
        "refs": [
          "kamraTestimony",
          "24urReport"
        ]
      }
    ],
    "record": {
      "title": "Il nome del documento ricordato da Leonarda",
      "body": "Nella sua testimonianza in sloveno Šircelj riportò fra virgolette la formula che associava al permesso. La fascia di cento metri riguardava lei e la sua collega. La mostra del Goriški muzej documenta l’uso più generale dei lasciapassare per i residenti di frontiera. I due riferimenti permettono di distinguere la mansione di Leonarda, il documento che ricorda e il sistema dei passaggi locali.",
      "refs": [
        "kamraTestimony",
        "goriskimuzej",
        "24urReport"
      ],
      "quote": "Imeli sva dovoljenje »dozvola za kretanje v 100 meterskom pojasu«.",
      "quoteCredit": "Leonarda Šircelj, testimonianza in sloveno pubblicata dalla Goriška knjižnica Franceta Bevka, 17 ottobre 2016.",
      "quoteLang": "sl",
      "translation": "Avevamo un permesso «per muoverci nella fascia di cento metri»."
    },
    "pair": "gabrijel-fiser"
  },
  "simone-assemani": {
    "name": "Simone Assemani",
    "years": "1782–1783",
    "place": "Trieste / Triest, con il Cairo nella corrispondenza",
    "placeId": "trieste",
    "eraId": "porti",
    "headline": "Duecento fiorini per tradurre le lettere del Levante",
    "teaser": "A Trieste nel gennaio 1783 Simone Assemani valutava un’offerta di lavoro. Un commerciante del Cairo e il suo socio cercavano qualcuno che leggesse le lettere in arabo e rispondesse nella stessa lingua. Paga, pasti e condizioni si leggono ancora nella lettera che Assemani mandò a un amico.",
    "sections": [
      {
        "title": "Un viaggio via Graz",
        "text": "Dopo un soggiorno a Vienna, dove aveva lavorato nella Biblioteca imperiale, Assemani arrivò a Trieste il 5 dicembre 1782. Aveva studiato le lingue orientali ed era vissuto in Siria. In una lettera all’arcivescovo Giuseppe Garampi raccontò anche il lato meno prestigioso del viaggio. Lungo il percorso via Graz gli si erano gonfiate le gambe, tanto da costringerlo quasi a letto.",
        "refs": [
          "pontani",
          "assemani-treccani"
        ]
      },
      {
        "title": "Il mercante che poteva aver bisogno di lui",
        "text": "Il 10 gennaio Assemani spiegò a Garampi come stavano le cose. Zaccar, suo amico e mercante del Cairo, era a Trieste per affari con Belletti. Finché Zaccar fosse rimasto in città, scrisse Assemani, la casa commerciale poteva fare a meno di lui. Se il mercante fosse ripartito, alla casa commerciale sarebbe servito un traduttore per la corrispondenza araba. L’offerta di lavoro dipendeva dalla decisione del mercante.",
        "refs": [
          "pontani"
        ]
      },
      {
        "title": "Chi avrebbe pagato la posta",
        "text": "La proposta prevedeva duecento fiorini, un letto, i pasti e l’invio gratuito delle lettere personali di Assemani. Se avesse dovuto viaggiare per il banco, il viaggio sarebbe stato pagato. La franchigia del porto aveva attirato compagnie e mercanti. La lettera permette di vedere quali accordi quotidiani occorressero per tenere in contatto le due sponde del Mediterraneo. Assemani scrisse di essere tentato e ancora indeciso.",
        "refs": [
          "pontani",
          "freePort"
        ]
      }
    ],
    "record": {
      "title": "Lettera 121, Trieste, 10 gennaio 1783",
      "body": "Le missive a Garampi sono conservate nel volume 273 del suo fondo nell’Archivio Apostolico Vaticano. Anna Pontani pubblica la lettera 121 e ne ricostruisce il contesto. Sette anni dopo il soggiorno a Trieste, il nome di Assemani apparve sul frontespizio latino di un suo libro su un globo celeste arabo. L’offerta di lavoro e il libro seguono due impieghi diversi delle sue conoscenze linguistiche.",
      "refs": [
        "pontani",
        "assemani-frontespizio"
      ],
      "quote": "ancora non sono nell’impiego di cui fa menzione",
      "quoteCredit": "Simone Assemani a Giuseppe Garampi, Trieste, 10 gennaio 1783, lettera 121, edizione di Anna Pontani, p. 5."
    },
    "pair": "joseph-ressel",
    "plateId": "assemaniTitle"
  },
  "giovanni-lovrovich": {
    "name": "Giovanni Eleuterio Lovrovich",
    "years": "1943",
    "place": "Zara / Zadar, Bastione Nuovo",
    "placeId": "zara",
    "eraId": "occupazioni",
    "headline": "Un carretto per la signora Della Torre",
    "teaser": "La signora Della Torre era rimasta sola nella sua casa di Zara durante i bombardamenti alleati. Il 23 dicembre 1943 il sacerdote Giovanni Lovrovich raccontò nel proprio diario come erano andati a prenderla e quali cose lei voleva portare via.",
    "sections": [
      {
        "title": "Scrivere dalla città bombardata",
        "text": "Lovrovich seguiva la parrocchia di San Simeone, nel centro di Zara. Durante i bombardamenti tenne un diario. Molti anni prima dell’edizione in volume, L’Arena di Pola ne aveva pubblicato diverse puntate. Nel numero del 16 novembre 1949 la voce di dicembre sta fra altre notizie destinate al pubblico giuliano e dalmata del dopoguerra. Il giornale dà al racconto un titolo che interpreta la distruzione della città.",
        "refs": [
          "arena-di-pola-1949-11-16",
          "karaula-2010-lovrovich"
        ]
      },
      {
        "title": "Il Bastione Nuovo, 23 dicembre",
        "text": "Un soldato tedesco aveva segnalato al sacerdote la presenza di una donna sola. Lovrovich e il signor Tita la trovarono seduta su una poltrona nella sua casa al Bastione Nuovo. Un allarme li costrinse a interrompere il soccorso. Quando tornarono con un carretto, la donna indicò che cosa desiderava al ricovero di San Francesco. Fra le cose nominate restano i cuscini rosa, i merletti e una poltrona.",
        "refs": [
          "arena-di-pola-1949-11-16"
        ]
      },
      {
        "title": "Che cosa resta della città negli archivi",
        "text": "Anche l’Archivio di Stato di Zara subì danni. Nella storia dell’istituto si legge come il personale recuperò documenti dalle macerie. Le due testimonianze riguardano il medesimo centro urbano e salvano tracce diverse. Nel diario resta il cognome di una donna che impartisce disposizioni su ciò che deve seguirla. Il racconto dell’archivio segue invece il destino delle carte che avrebbero permesso di scrivere la storia della città.",
        "refs": [
          "dazd-storia-archivio",
          "arena-di-pola-1949-11-16"
        ]
      }
    ],
    "record": {
      "title": "Una pagina del 1949, un’annotazione del 1943",
      "body": "La testata e la data di uscita sono in alto. Al centro della pagina 3, sotto il nome di Giovanni Lovrovich, le annotazioni sono ordinate per giorno. Il soccorso si trova sotto la data del 23 dicembre. Fu il sacerdote a riportare le indicazioni sui beni da portare con sé. La voce lascia ignoto il nome proprio della signora Della Torre.",
      "refs": [
        "arena-di-pola-1949-11-16",
        "karaula-2010-lovrovich"
      ],
      "quote": "Un allarme alle 10,20 ci fa interrompere l’azione di salvataggio.",
      "quoteCredit": "Giovanni Lovrovich, annotazione del 23 dicembre 1943. L’Arena di Pola, 16 novembre 1949, p. 3."
    },
    "pair": "biserka-kulas"
  },
  "biserka-kulas": {
    "name": "Biserka Kulaš",
    "years": "1991",
    "place": "Zara / Zadar, biblioteca civica nella Kneževa palača",
    "placeId": "zara",
    "eraId": "frontiera",
    "headline": "La biblioteca rimasta aperta nel corridoio",
    "teaser": "Quando la biblioteca civica di Zara fu colpita, il 4 ottobre 1991, Biserka Kulaš tornò a recuperare libri fra le macerie. Del servizio che riprese nel corridoio ricordava anche il cappotto e i guanti con cui sedeva al banco.",
    "sections": [
      {
        "title": "Due persone su diciannove",
        "text": "Kulaš lavorava al reparto ragazzi della biblioteca. Nell’autunno 1991, durante gli attacchi alla città croata di Zara, i dipendenti sentivano la sirena e andavano nel rifugio sotto i bastioni. Della giornata che descrisse ricordava il numero delle colleghe rimaste. Su diciannove dipendenti c’erano soltanto lei e Josica. Una era sola al reparto ragazzi, l’altra a quello per adulti.",
        "refs": [
          "libraryReport",
          "croatiaContext"
        ]
      },
      {
        "title": "Il messaggio su Radio Zadar",
        "text": "Nel suo ricordo il 4 ottobre ha una data precisa. Dopo che la sede nella Kneževa palača fu colpita, il direttore Ivan Pehar lanciò un appello via Radio Zadar. Kulaš raggiunse il palazzo passando per la Kalelarga, disseminata di pietre. Nei giorni seguenti lei e alcuni colleghi sgombrarono i detriti e divisero i libri che si potevano recuperare da quelli rovinati.",
        "refs": [
          "libraryReport",
          "unizdThesis"
        ]
      },
      {
        "title": "I lettori ritornarono",
        "text": "Quando pioveva, i libri avevano bisogno di teli di plastica. Kulaš descrisse il proprio ritorno nel reparto con una torcia e un ombrello. Nel corridoio d’ingresso il banco funzionava a lume di candela. Tornarono alcuni lettori che conosceva già. Il racconto della bibliotecaria conserva una distinzione importante per la storia del patrimonio. L’edificio era gravemente danneggiato e, nello stesso tempo, un servizio cittadino aveva ricominciato a funzionare.",
        "refs": [
          "libraryReport",
          "unizdThesis"
        ]
      }
    ],
    "record": {
      "title": "La firma in fondo al ricordo",
      "body": "La biblioteca pubblicò il ricordo di Kulaš nel 2010, nella relazione sull’attività del 2009. A pagina 57 si trovano il ricordo in croato dell’ottobre 1991 e la firma, che la colloca nella sede di Ploča. La guerra combattuta in Slovenia nella stessa estate era terminata in luglio. Le sirene ricordate da Kulaš nell’ottobre seguente riguardano la guerra in Croazia.",
      "refs": [
        "libraryReport",
        "slovenia",
        "croatiaContext"
      ],
      "quote": "Od 19 djelatnika, taj dan smo na poslu samo Josica i ja.",
      "quoteCredit": "Biserka Kulaš, Gradska knjižnica Zadar 2009, relazione pubblicata nel 2010, p. 57 (pagina 58 del PDF).",
      "quoteLang": "hr",
      "translation": "Su 19 dipendenti quel giorno al lavoro ci siamo soltanto Josica e io."
    },
    "pair": "giovanni-lovrovich"
  }
});

const zaraReturnSources = {
  "zara-porta-terraferma": {
    "title":"Zara Porta Terraferma, stampa fotocromatica n. 9953", "by":"P.Z., fotografo non identificato. File digitale di Snapshots Of The Past","date":"In catalogo entro il 1905",
    "origin":"Il numero 9953 e il nome della porta sono stampati sul bordo inferiore. La descrizione catalografica della collezione identifica la stampa nel Catalogue J di Detroit Publishing Co. del 1905.",
    "url":"https://commons.wikimedia.org/wiki/File:Zara_Arch_Terra_Firma_(i.e._Porta_di_Terraferma)_Dalmatia_Austro-Hungary.jpg","link":"Vedi la stampa con i dati di riuso",
    "alternate":{"url":"https://loc.getarchive.net/media/zara-arch-terra-firma-ie-porta-di-terraferma-dalmatia-austro-hungary","label":"Scheda della stampa e riferimento al catalogo del 1905"}
  },
  "zara-luxardo-partenza": {
    "title": "Franco Luxardo: «La vita a Zara e la fabbrica di maraschino, poi lo zio sparì»",
    "by": "Dino Messina",
    "date": "9 febbraio 2018",
    "origin": "Dino Messina ricostruisce con Luxardo l’infanzia a Zara e la partenza dell’agosto 1943 per cure in Italia.",
    "url": "https://www.corriere.it/cronache/cards/esilio-foibe-memoria-11-mila-morti-le-violenze-titine/franco-luxardo-la-vita-zara-fabbrica-maraschino-poi-zio-spari.shtml",
    "link": "Leggi il profilo-intervista del Corriere"
  },
  "zara-luxardo-camera": {
    "title": "La storia di una famiglia che è riuscita a rialzarsi. Intervista a Franco Luxardo",
    "by": "Erik Moratto",
    "date": "21 gennaio 2024",
    "origin": "Il Domenicale di San Giusto, n. 111, pp. 5–6. Alla domanda sul suo primo ritorno in città, Luxardo racconta la visita al Barcagno, la camera al secondo piano e l’incontro con gli operai.",
    "url": "https://www.diocesi.trieste.it/wp-content/uploads/2024/01/Il-Domenicale-dSG-111.pdf#page=6",
    "link": "Leggi l’intervista a pagina 6 (PDF)"
  },
  "zara-biblioteca-cronologia": {
    "title": "Povijesna bespuća — Zadar u raljama anglo-američkih bombardera",
    "by": "Gradska knjižnica Zadar / Zadarska retro",
    "date": "Pagina istituzionale, data editoriale non indicata",
    "origin": "La cronologia della Biblioteca civica di Zara data l’occupazione tedesca al 10 settembre 1943 e i bombardamenti alleati fra il novembre 1943 e l’ottobre 1944.",
    "url": "https://www.gkzd.hr/zadaretro/bombardiranje/povijesna-bespu%C4%87a",
    "link": "Consulta la cronologia della Biblioteca civica di Zara"
  },
  "zara-ricostruzione-archivio": {
    "title": "Zadar – poslijeratna urbanističko-arhitektonska obnova 1944–1958",
    "by": "Dubravka Kisić e Antonija Mlikota",
    "date": "2017",
    "origin": "Il Ministero della Cultura croato presenta il volume dell’Archivio di Stato di Zara, uscito con l’omonima mostra. Contiene fotografie e disegni di progetto sulla ricostruzione della città fra il 1944 e il 1958.",
    "url": "https://min-kulture.gov.hr/print.aspx?id=14374&url=print",
    "link": "Vedi la pubblicazione dell’Archivio di Stato di Zara"
  },
  "zara-pola-cinque-minuti": {
    "title": "Cinque Minuti 2023/24 — Claudio Bronzin, Franco Luxardo — 23/02/2024",
    "by": "RaiPlay / RAI",
    "date": "23 febbraio 2024",
    "origin": "La scheda ufficiale di Cinque Minuti identifica gli ospiti della puntata di Bruno Vespa. Claudio Bronzin intervenne come esule istriano e Franco Luxardo come esule dalmata.",
    "url": "https://www.raiplay.it/video/2024/02/Cinque-Minuti---Puntata-del-23022024-10d95a7d-5d39-432b-8c28-ac8995922bc8.html",
    "link": "Guarda la puntata nell’archivio RaiPlay"
  }
};
Object.assign(storySources, zaraReturnSources);
Object.assign(sources, zaraReturnSources);

plates.zaraTerraferma = {
  title:"Porta Terraferma a Zara",src:"assets/zara-porta-terraferma.jpg",previewSrc:"assets/zara-porta-terraferma-750.webp",width:1054,height:828,sourceId:"zara-porta-terraferma",
  alt:"Un cavallo e alcune persone sostano davanti alla porta monumentale di Zara. Sul bordo della stampa si leggono il numero 9953 e il nome della porta.",
  caption:"Porta Terraferma, in una stampa fotocromatica presente nel catalogo Detroit Publishing Co. del 1905. Sessant’anni più tardi Franco e la moglie entrarono da questo varco. La veduta permette di riconoscere la porta che ricorre nel suo racconto.",
  credit:"P.Z., n. 9953 · file digitale di Snapshots Of The Past, via Flickr e Wikimedia Commons · anteprima ridimensionata",url:zaraReturnSources["zara-porta-terraferma"].url,
  license:{label:"CC BY-SA 2.0",url:"https://creativecommons.org/licenses/by-sa/2.0/"}
};
people["franco-luxardo"] = {
  "plateId": "zaraTerraferma",
  "name": "Franco Luxardo",
  "years": "Partenza nel 1943 · Ritorno nel 1965",
  "place": "Zara / Zadar",
  "placeId": "zara",
  "eraId": "occupazioni",
  "headline": "La camera al secondo piano",
  "teaser": "Nel 1965 Franco Luxardo tornò a Zara con la moglie. Una telefonata in albergo, alle sette del mattino, lo riportò nella fabbrica dove da bambino viveva con la famiglia. Nella camera che divideva con il fratello trovò l’ufficio di un dirigente.",
  "sections": [
    {
      "title": "Sette anni, prima dei bombardamenti",
      "text": "A sette anni Franco lasciò Zara per farsi curare in Italia. Nel profilo che Dino Messina gli dedicò sul Corriere della Sera la partenza è datata all’agosto 1943. In quel momento la città dove era cresciuto apparteneva ancora al Regno d’Italia. Le truppe tedesche la occuparono in settembre. La Biblioteca civica di Zara fa cominciare il ciclo dei bombardamenti alleati il 2 novembre. Quando cominciarono gli attacchi, il bambino era già partito.",
      "refs": [
        "zara-luxardo-partenza",
        "zara-biblioteca-cronologia"
      ]
    },
    {
      "title": "Una stanza che qualcuno riconosce",
      "text": "Nel 1965 Franco e la moglie entrarono in città da Porta Terraferma. Lei gli raccontò in seguito di averlo visto passare le dita sulle pietre della porta. Il mattino dopo arrivò l’invito a visitare l’ex casa e fabbrica familiare al Barcagno. Vi produceva liquori un’impresa statale. Un dirigente lo ricevette al secondo piano. Franco riconobbe la stanza in cui aveva dormito con suo fratello Paolo fino all’età di sette anni.",
      "refs": [
        "zara-luxardo-camera"
      ]
    },
    {
      "title": "La fabbrica al piano di sotto",
      "text": "Scesi al piano terra, incontrarono gli operai. Alcuni dei più anziani avevano conosciuto Franco da bambino. Il lavoro si fermò, ci furono abbracci e domande su chi fosse ancora vivo. Quando nel 2024 Erik Moratto lo intervistò, fu questo incontro a dare un volto al ritorno. Per ritrovare la città in cui avvenne bisogna cambiare scala. Le fotografie e i disegni radunati dall’Archivio di Stato di Zara documentano i progetti di ricostruzione del dopoguerra.",
      "refs": [
        "zara-luxardo-camera",
        "zara-ricostruzione-archivio"
      ]
    }
  ],
  "record": {
    "title": "La memoria delle mani sulla pietra",
    "body": "Nel 2024 Franco distinse due ricordi della stessa visita. Poteva raccontare in prima persona la sorpresa di entrare nell’ufficio ricavato nella sua camera. Per il gesto compiuto a Porta Terraferma, invece, raccontò ciò che sua moglie lo aveva visto fare. Nel febbraio dello stesso anno apparve in televisione insieme a Claudio Bronzin. La puntata Rai accosta due infanzie adriatiche, una a Zara e l’altra a Pola.",
    "quote": "la camera da letto in cui avevo vissuto fino a 7 anni",
    "quoteCredit": "Franco Luxardo a Erik Moratto, Il Domenicale di San Giusto, 21 gennaio 2024, p. 6.",
    "refs": [
      "zara-luxardo-camera",
      "zara-pola-cinque-minuti"
    ]
  },
  "pair": "claudio-bronzin"
};
