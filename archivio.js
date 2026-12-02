"use strict";

const sources = {
  photo: {
    title: "La fotografia in cui Silvio riconobbe la sua famiglia",
    localizedTitle: true,
    by: "Fotografo non identificato per nome. Avvenire attribuisce lo scatto a un giornalista militare inglese.",
    localizedBy: true,
    date: "Pola, febbraio 1947. Silvio data il viaggio al 2 febbraio. Il giorno esatto dello scatto resta da verificare.",
    origin: "Fotografia pubblicata da Avvenire nell’intervista a Silvio Zulle. La scheda archivistica dello scatto resta da identificare.",
    url: "https://www.avvenire.it/_ipx/f_webp%26s_1536x864/https%3A//avv-naxos-prod-cdn.azureedge.net/avvenire/stories/2020/02/10/1920x1080/abe6136f-fefc-4736-8f69-959a4f322604.jpg%3Fv%3D1778515990",
    link: "Osserva la fotografia su Avvenire"
  },
  harbor: {
    title: "Il porto di Pola sotto la neve",
    localizedTitle: true,
    by: "Andrea Benedetti",
    date: "2 febbraio 1947 secondo la didascalia · pubblicazione del 10 giugno 1995",
    origin: "Benedetti scattò la fotografia dall’Alberghetto Moncenisio. Lui e Stefi la inviarono da New York a L’Arena di Pola, che la pubblicò in prima pagina nel n. 2887.",
    url: "https://arenadipola.com/articoli/23988",
    link: "Consulta la fotografia nell’archivio de L’Arena di Pola"
  },
  silvio: {
    title: "Il racconto di Silvio Zulle",
    localizedTitle: true,
    by: "Silvio Zulle, intervistato da Lucia Bellaspiga",
    localizedBy: true,
    date: "10 febbraio 2020",
    origin: "Avvenire, sezione Agorà. Intervista «Foibe, storia di Silvio: dall’esodo alla vita da profugo».",
    url: "https://www.avvenire.it/agora/cultura/foibe-storia-di-silvio-dallesodo-alla-vita-da-profugo_42926",
    link: "Leggi l’intervista su Avvenire"
  },
  rai: {
    title: "Il bimbo con la cartella, l’esodo da Pola",
    by: "Francesca Nacini intervista Samanta Zulle, nipote di Silvio",
    localizedBy: true,
    date: "10 febbraio 2025",
    origin: "Rai TGR Piemonte. Servizio televisivo sulla fotografia e sulla cesta conservata dalla famiglia.",
    url: "https://www.rainews.it/tgr/piemonte/video/2025/02/il-bimbo-con-la-cartella-lesodo-da-pola-0c0f2a08-a5a3-4da9-a131-f2ea5c324b9f.html",
    link: "Guarda il servizio della Rai"
  },
  film: {
    title: "«Pola, addio»",
    by: "Enrico Moretti, regia · Gianni Alberto Vitrotti, fotografia · La Settimana Incom, n. 46",
    localizedBy: true,
    date: "21 febbraio 1947 · 8 min 43 s secondo la scheda di Ca’ Foscari",
    origin: "Copie presso l’Archivio storico Luce e la Cineteca del Friuli. Film e scheda critica nel progetto CBA TRIESTE dell’Università Ca’ Foscari Venezia. La scheda è in inglese, il film in italiano.",
    url: "https://pric.unive.it/projects/cbatrieste/digital-archive/pola-goodbye-1947",
    link: "Apri il film integrale e la scheda di Ca’ Foscari",
    view: { url: "https://pric.unive.it/fileadmin/user_upload/CBA_TRIESTE/video/Pola_addio.mp4#t=463,480", label: "Guarda la sequenza sul ponte" },
    alternate: { url: "https://www.youtube.com/watch?v=hWRjMVX1Mo0", label: "Guarda sul canale di Archivio Luce" },
    player: {title:"La bandiera e i passeggeri sul ponte",credit:"La Settimana Incom n. 46, 1947 · Canale ufficiale Archivio Luce",url:"https://www.youtube-nocookie.com/embed/hWRjMVX1Mo0?start=465&end=480&playsinline=1&rel=0"}
  },
  objects: {
    title: "Le masserizie di «Magazzino 18»",
    by: "IRCI, Istituto Regionale per la Cultura Istriano-fiumano-dalmata. Intervista di Federica D’Auria al direttore Pietro Delbello.",
    date: "Oggetti dell’esodo del dopoguerra · intervista del 10 febbraio 2026",
    origin: "Porto Vecchio, Trieste, Magazzino 26. Il Bo Live, Università di Padova, pubblica la visita e le fotografie.",
    url: "https://ilbolive.unipd.it/it/news/cultura/giorno-ricordo-trieste-masserizie-esuli",
    link: "Osserva la raccolta su Il Bo Live"
  },
  museumFilm: {
    title: "Le masserizie al Magazzino 26",
    by: "Telequattro, telegiornale della sera",
    date: "9 ottobre 2021",
    origin: "Servizio girato nel nuovo allestimento al Porto Vecchio di Trieste e pubblicato sul canale dell’emittente.",
    url: "https://www.youtube.com/watch?v=hA6_hFNeLu4",
    link: "Guarda il servizio sul canale di Telequattro",
    player: {title:"Dentro il Magazzino 26",credit:"Telequattro · Servizio del 9 ottobre 2021",url:"https://www.youtube-nocookie.com/embed/hA6_hFNeLu4?playsinline=1&rel=0"}
  },
  file: {
    title: "Il fascicolo universitario di Norma Cossetto",
    by: "Università di Padova · documenti della studentessa e dei suoi docenti",
    date: "Iscrizione nel 1939 · argomento di tesi assegnato nel febbraio 1942",
    origin: "Archivio storico dell’Università di Padova, fascicolo della studentessa. Chiara Mezzalira ne presenta due riproduzioni su Il Bo Live, 10 febbraio 2021. L’articolo non indica la segnatura archivistica.",
    url: "https://ilbolive.unipd.it/it/news/cultura/colpa-fatale-essere-italiana",
    link: "Guarda i documenti su Il Bo Live",
    alternate: { url: "https://ilbolive.unipd.it/sites/default/files/2021-02/iscrizioneunipd_0.jpg", label: "Consulta la scansione dell’iscrizione su Il Bo Live" }
  },
  "locchi-conferenza": {
    title: "Norma Cossetto e Vergarolla. La conferenza alla scuola Locchi",
    by: "Maria Grazia Ziberna · Comitato provinciale ANVGD di Gorizia",
    date: "Registrazione pubblicata il 30 maggio 2021",
    origin: "Il comitato goriziano ha pubblicato sul proprio canale l’incontro con gli studenti. Per il Giorno del Ricordo 2022 il programma di Novi Ligure annunciò la diffusione online della conferenza con un’introduzione dell’assessore alla cultura Andrea Sisti.",
    url: "https://www.youtube.com/watch?v=jketwoc1u_4", link: "Guarda la conferenza sul canale ANVGD Gorizia",
    alternate: {url:"https://www.anvgd.it/giorno-del-ricordo-2022-le-iniziative-dellanvgd-in-piemonte/",label:"Il programma di Novi Ligure del 2022"},
    player: {title:"La conferenza alla scuola Locchi su Norma Cossetto e Vergarolla",credit:"Maria Grazia Ziberna · canale ANVGD Gorizia · pubblicato il 30 maggio 2021",url:"https://www.youtube-nocookie.com/embed/jketwoc1u_4?playsinline=1&rel=0"}
  },
  letter: {
    title: "La lettera di Licia al rettore",
    by: "Licia Cossetto a Egidio Meneghetti, rettore dell’Università di Padova",
    date: "Novara, 29 aprile 1948",
    origin: "Estratto trascritto da Chiara Mezzalira in «La colpa fatale di essere italiana», Il Bo Live, Università di Padova, 10 febbraio 2021. La scansione delle due pagine è pubblicata a corredo di una ricerca del collettivo Nicoletta Bourbaki su Giap, 2024.",
    url: "https://ilbolive.unipd.it/it/news/cultura/colpa-fatale-essere-italiana",
    link: "Leggi il passo pubblicato da Il Bo Live",
    alternate: {url:"https://www.wumingfoundation.com/giap/wp-content/uploads/2024/04/Lettera_di_Licia_Cossetto_29041948.pdf", label:"Apri le due pagine della lettera (PDF)"}
  },
  award: {
    title: "Medaglia d’oro al merito civile, alla memoria",
    by: "Presidenza della Repubblica Italiana",
    date: "9 dicembre 2005 · data del conferimento",
    origin: "Quirinale, banca dati delle onorificenze della Repubblica. Scheda nominativa di Norma Cossetto e motivazione del conferimento.",
    url: "https://www.quirinale.it/onorificenze/insigniti/161496",
    link: "Leggi la motivazione sul Quirinale",
    alternate: {url:"https://www.gazzettaufficiale.it/eli/gu/2006/08/31/202/so/190/sg/pdf#page=7", label:"Apri la pagina della Gazzetta Ufficiale (PDF)"}
  },
  treaty: {
    title: "L’articolo 19 del trattato di pace",
    by: "Trattato fra l’Italia e le Potenze Alleate ed Associate",
    date: "Parigi, 10 febbraio 1947 · in vigore dal 15 settembre 1947",
    origin: "Testo pubblicato nel supplemento alla Gazzetta Ufficiale n. 295 del 24 dicembre 1947. L’articolo 19 riguarda gli abitanti dei territori ceduti e l’opzione di cittadinanza.",
    url: "https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=047U1430&art.dataPubblicazioneGazzetta=1947-12-24&art.flagTipoArticolo=2&art.idArticolo=19&art.idGruppo=7&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1",
    link: "Leggi l’articolo 19 nella Gazzetta Ufficiale",
    alternate: {url:"https://www.gazzettaufficiale.it/eli/gu/1947/12/24/295/so/000/sg/pdf#page=46", label:"Guarda la pagina stampata nel 1947 (PDF)"}
  },
  exodusStudy: {
    title: "Esodo dei giuliano-dalmati",
    by: "Raoul Pupo, storico",
    date: "Data di pubblicazione non indicata nella scheda",
    origin: "Istituto regionale per la storia della Resistenza e dell’età contemporanea nel Friuli Venezia Giulia. La scheda distingue luoghi, ondate e ragioni delle partenze.",
    url: "https://www.regionestoriafvg.eu/tematiche/tema/370/Esodo-dei-giuliano-dalmati",
    link: "Leggi la ricostruzione delle partenze"
  },
  thesis: {
    title: "La carta relativa alla tesi di Norma",
    by: "Università di Padova · fascicolo della studentessa Norma Cossetto",
    date: "Assegnazione nel febbraio 1942, secondo la ricostruzione dell’ateneo",
    origin: "Archivio storico dell’Università di Padova. Riproduzione pubblicata con la scheda di Chiara Mezzalira su Il Bo Live, 10 febbraio 2021.",
    url: "https://ilbolive.unipd.it/sites/default/files/2021-02/lorenzi_0.jpg",
    link: "Apri la carta sulla tesi nell’archivio di Il Bo Live"
  },
  senate: {
    title: "La risposta al Senato sulla laurea di Norma",
    by: "Stefano Caldoro, sottosegretario di Stato, riferisce la comunicazione del rettore di Padova",
    date: "Risposta del 31 maggio 2002 · pubblicata il 12 giugno 2002",
    origin: "Senato della Repubblica, XIV legislatura. Risposta all’interrogazione di Renato Meduri n. 4-01152, fascicolo n. 33, pp. 1283–1284. Il passo sulla laurea è a p. 1284.",
    url: "https://www.senato.it/service/PDF/PDFServer/DF/69933.pdf#page=34",
    link: "Consulta la risposta nel fascicolo del Senato (PDF)"
  },
  recoveryStudy: {
    title: "Norma Cossetto... e le altre?",
    by: "Mario Bonifacio",
    date: "Marzo–aprile 2019 su Il Trillo · giugno 2019 su Qualestoria",
    origin: "Su Il Trillo, periodico della Comunità degli Italiani di Pirano, il passo sul recupero è a p. 17. Su Qualestoria, n. 1, sezione Interventi, pp. 201–207, lo stesso passo si trova a p. 203.",
    url: "https://comunitapirano.com/wp-content/uploads/2019/05/TR_FOGL_44_WEB.pdf#page=17",
    link: "Leggi il passo di Bonifacio a p. 17 de Il Trillo (PDF)",
    alternate: {url:"https://www.irsrecfvg.eu/editoria/volume/144/Qualestoria-12019-Il-comunismo-nellarea-Alpe-Adria-Protagonisti-miti-demistificazioni", label:"Apri il sommario di Qualestoria"}
  },
  ceremony: {
    title: "Licia riceve la medaglia per Norma",
    by: "Presidenza della Repubblica, Cerimoniale",
    date: "8 febbraio 2006",
    origin: "Diario storico della Presidenza della Repubblica, cerimonia al Palazzo del Quirinale. La voce sulla consegna riporta il nome di Licia. La galleria ufficiale conserva anche la fotografia.",
    url: "https://archivio.quirinale.it/aspr/diari/EVENT-002-019174/presidente/carlo-azeglio-ciampi",
    link: "Leggi il Diario storico del Quirinale",
    alternate: {url:"https://presidenti.quirinale.it/elementi/202646", label:"Guarda Licia alla cerimonia"}
  },
  handbook: {
    title: "Vademecum per il Giorno del Ricordo",
    by: "Gloria Nemec, Raoul Pupo, Fabio Todero e Anna Vinci. A cura di Raoul Pupo.",
    date: "Seconda edizione, 2020",
    origin: "Istituto regionale per la storia della Resistenza e dell’età contemporanea nel Friuli Venezia Giulia. Voci sul fascismo di confine, sulle occupazioni italiane, sulle foibe e sull’esodo.",
    url: "https://www.irsrecfvg.eu/didattica/materiale/218/vademecum-per-il-giorno-del-ricordo-seconda-edizione",
    link: "Consulta il Vademecum dell’IRSREC FVG"
  }
};

const plates = {
  harbor: {
    title: "La banchina di Pola fotografata da Andrea Benedetti",
    src: "assets/pola-porto-benedetti.jpg", width: 642, height: 463,
    alt: "Fotografia in bianco e nero ripresa dall’alto. Oltre una cancellata, le masserizie coperte di neve occupano la banchina. Più lontano si vedono l’acqua e le sagome delle navi.",
    caption: "Il porto militare di Pola visto dall’Alberghetto Moncenisio. La didascalia data la foto al 2 febbraio 1947 e identifica sullo sfondo il piroscafo Toscana.",
    credit: "Andrea Benedetti · Arena di Pola, n. 2887, 10 giugno 1995, p. 1",
    url: sources.harbor.url,
    license: {label:"CC BY 4.0",url:"https://creativecommons.org/licenses/by/4.0/deed.it"}
  },
  handover: {
    title: "Ciampi consegna la medaglia a Licia",
    src: "assets/licia-ciampi.jpg", width: 455, height: 320,
    alt: "Carlo Azeglio Ciampi, a sinistra, appunta la decorazione sulla giacca di Licia Cossetto, che abbassa lo sguardo verso la medaglia.",
    caption: "Licia Cossetto al Quirinale l’8 febbraio 2006. Riceve da Carlo Azeglio Ciampi la medaglia alla memoria della sorella.",
    credit: "Presidenza della Repubblica · fotografia ufficiale",
    url: sources.ceremony.alternate.url,
    license: {label:"Condizioni d’uso",url:"https://www.quirinale.it/it/pagine/guida-navigazione"}
  },
  senate: {
    title: "Il passaggio sull’atto di notorietà",
    src: "assets/senato-laurea.webp", width: 1468, height: 296,
    alt: "Il testo dice che i familiari parteciparono all’istruttoria e che la pretura di Trieste emise un atto di notorietà il 5 agosto 1948.",
    caption: "Nel 2002 il sottosegretario Caldoro riferì al Senato quanto comunicato dal rettore di Padova. Il particolare riproduce il capoverso sull’istruttoria.",
    credit: "Senato della Repubblica, XIV legislatura, fasc. 33, 12 giugno 2002, p. 1284",
    url: sources.senate.url
  },
  decree: {
    title: "L’atto che conferisce la medaglia a Norma",
    src: "assets/decreto-norma.webp", width: 1117, height: 254,
    alt: "La voce dedicata a Norma Cossetto riporta il conferimento della medaglia d’oro al merito civile e la motivazione. Si chiude con il luogo Villa Surani e la data del 5 ottobre 1943.",
    caption: "Il conferimento alla memoria di Norma Cossetto. È riprodotta l’intera voce che la riguarda.",
    credit: "Gazzetta Ufficiale, 31 agosto 2006, supplemento n. 190, p. 7",
    url: sources.award.alternate.url
  },
  treaty: {
    title: "L’articolo 19 del trattato di pace",
    src: "assets/trattato-opzione.webp", width: 1236, height: 1772,
    alt: "Articolo 19, paragrafi da 1 a 3. Il secondo descrive chi poteva optare per la cittadinanza italiana. Il terzo riguarda il trasferimento in Italia.",
    caption: "Articolo 19 del trattato di pace. I paragrafi 2 e 3 stabiliscono le condizioni dell’opzione e del trasferimento.",
    credit: "Gazzetta Ufficiale, 24 dicembre 1947, supplemento al n. 295, p. 46",
    url: sources.treaty.alternate.url
  }
};

const paths = {
  esodo: {
    number: "01", atlas:"atlante/esodo", subject: "L’esodo giuliano-dalmata", title: "Il deposito del porto", person: "Silvio Zulle",
    period: "Pola · febbraio 1947", image: "assets/deposito.webp",
    alt: "Scena illustrata con una cesta coperta, alcune casse e il mare oltre il portone.",
    sceneNote: "Deposito immaginario · illustrazione IA",
    headline: "Pola, la partenza degli Zulle",
    intro: "Nel febbraio 1947 Silvio Zulle aveva sei anni. Frequentava la prima elementare a Pola, una città sulla punta dell’Istria dove si parlavano più lingue. Un mattino si avviò verso il porto con la cartella sotto il braccio. Un fotografo lo riprese insieme alla sua famiglia.",
    background: "Allora Pola era amministrata dagli angloamericani. La prospettiva del passaggio alla Jugoslavia aveva spinto molte famiglie a preparare la partenza. Per gli Zulle il viaggio continuò ben oltre il porto di arrivo. Silvio raccontò di aver trascorso undici anni nei campi profughi italiani.",
    scope: "La scena accosta tre storie. La cesta appartiene agli Zulle, la nave compare nel cinegiornale e le casse rimandano ai beni di altre famiglie oggi esposti a Trieste.",
    start: "La fotografia degli Zulle",
    docs: [
      {
        id: "fotografia", short: "La cesta", title: "Silvio Zulle nella fotografia di Pola", type: "Fotografia e testimonianza", period: "Pola, febbraio 1947", icon: "photo", x: 44, y: 72,
        lead: "Silvio incontrò di nuovo il bambino della foto nel 1994, sfogliando una rivista di storia. Riconobbe la propria famiglia. Quasi mezzo secolo separava lo scatto da quel momento.",
        evidenceTitle: "La cesta nella fotografia di famiglia",
        evidenceIntro: "Il tessuto copre l’interno della cesta. L’identificazione di Giancarlo viene dalla testimonianza del fratello Silvio. Avvenire pubblica insieme intervista e fotografia.",
        lenses: [
          {label: "La fotografia degli Zulle", heading: "La coperta nasconde l’interno", text: "Due adulti reggono una cesta di vimini. Accanto a loro un bambino stringe una cartella sotto il braccio. Si distinguono l’intreccio del vimini e il tessuto steso sopra. Le persone diventano identificabili attraverso il confronto con l’intervista.", source: "photo"},
          {label: "La testimonianza di Silvio", heading: "Un nome sotto le coperte", quote: "nella cesta non si vede ma sotto le coperte c’è Giancarlo", credit: "Silvio Zulle a Lucia Bellaspiga, Avvenire, 2020", text: "Giancarlo era suo fratello e aveva tre mesi. Silvio colloca l’imbarco della famiglia il 2 febbraio. Nella cartella portava i libri di prima elementare. La nipote Samanta racconta alla Rai che l’aveva ricevuta per i buoni voti della prima pagella.", source: "silvio"}
        ],
        storyPlate: "harbor", storyTitle: "Dal porto di Pola al campo di Chiavari",
        story: ["Andrea Benedetti fotografò il porto dall’alto. Il giornale che pubblicò il suo scatto lo data al giorno in cui Silvio ricorda di essersi imbarcato. In questa veduta si distinguono i bagagli di tante famiglie. Per riconoscere il bambino con la cartella serve lo scatto ravvicinato descritto sopra.", "Silvio ricorda Chiavari come il primo campo in cui visse. Seguirono, fra gli altri, Cinecittà a Roma, Bagnoli e Capua. Nei grandi locali condivisi le famiglie tendevano una corda e vi appoggiavano coperte per ricavare uno spazio proprio. La traversata durò una piccola parte del tempo che occorse per ritrovare una casa."],
        bridge: "Un fotografo inquadrò gli Zulle. Un cinegiornale mostrò agli spettatori italiani una città che si imbarcava.",
        nextLabel: "Guarda il cinegiornale", primary: "photo", extra: ["silvio","harbor","rai"]
      },
      {
        id: "cinegiornale", short: "La nave", title: "Una città sul ponte", type: "Cinegiornale", period: "La Settimana Incom · 21 febbraio 1947", icon: "film", x: 78, y: 39,
        lead: "Gli spettatori che vedevano le notizie al cinema ricevevano le immagini di Pola già montate e commentate. All’inizio del film si legge un saluto scritto su un muro. Da quella scritta viene il titolo con cui oggi conosciamo il cinegiornale, «Pola, addio».",
        evidenceTitle: "Il montaggio e il commento di «Pola, addio»",
        evidenceIntro: "Nella sequenza sul ponte della Toscana la voce introduce la casa lasciata a terra. L’accostamento della bandiera e dei passeggeri dipende da una scelta di montaggio.",
        player: "film",
        lenses: [
          {label: "Le immagini", heading: "Prima la bandiera, poi il ponte", text: "Verso 7 min 50 s compare la bandiera sul mare. L’inquadratura cambia e vediamo alcune persone di spalle sul ponte della Toscana. Fra le due immagini c’è un taglio. Nessuno dei viaggiatori in queste inquadrature prende la parola.", source: "film", variant: "view"},
          {label: "Il commento", heading: "La finestra evocata dalla voce narrante", text: "Il commentatore paragona la bandiera della nave a una bandiera esposta alla finestra. Sullo schermo c’è il mare. La casa entra nel racconto attraverso la voce. Lo spettatore è così invitato a leggere anche quel tratto di navigazione come un addio.", source: "film"}
        ],
        storyPlate: "treaty", storyTitle: "Le partenze e il trattato",
        story: ["Il cinegiornale uscì il 21 febbraio 1947. Il trattato di pace era stato firmato a Parigi il 10 febbraio. Entrò in vigore il 15 settembre, quando molte famiglie avevano già lasciato Pola. Il secondo paragrafo dell’articolo 19 definiva i requisiti per optare per la cittadinanza italiana.", "Enrico Moretti diresse il numero 46 della Settimana Incom. Gianni Alberto Vitrotti curò la fotografia. Dai preparativi a terra al viaggio verso Venezia, il montaggio dà al pubblico un racconto collettivo.", "Nella sua intervista Silvio dice di aver riconosciuto il padre in un filmato Luce dell’arrivo a Venezia. Non ne indica il titolo. Attribuire al padre un volto in questo numero di Incom richiederebbe un ulteriore riscontro."],
        bridge: "Gli inventari del porto di Trieste permettono di seguire il viaggio di mobili, attrezzi e altri beni lasciati in deposito dagli esuli.",
        nextLabel: "Segui gli oggetti a Trieste", primary: "film", extra: ["treaty","silvio"]
      },
      {
        id: "masserizie", short: "Le casse", title: "Le masserizie dell’esodo a Trieste", type: "Oggetti e testimonianza", period: "Porto Vecchio di Trieste · dal dopoguerra", icon: "box", x: 90, y: 73,
        lead: "A Trieste mobili, stoviglie e attrezzi portati via dagli esuli vennero depositati in attesa che i proprietari potessero ritirarli. Gli addetti li contrassegnarono con nomi e numeri.",
        evidenceTitle: "La storia del deposito e quella delle famiglie",
        evidenceIntro: "Il servizio di Telequattro documenta l’allestimento del Magazzino 26. Pietro Delbello, direttore dell’IRCI, ricostruisce i trasferimenti che hanno cambiato il modo di conservare gli oggetti.",
        player: "museumFilm",
        lenses: [
          {label: "Una pila di piatti", heading: "Il servizio da tavola e la famiglia", text: "Sugli scaffali ci sono piatti, bicchieri e pentole. All’origine i beni erano riuniti per famiglia. Oggi oggetti simili sono spesso accostati. Un piatto ci parla di una tavola apparecchiata. Per attribuirlo a una casa precisa occorrerebbero un contrassegno leggibile e un riscontro nell’inventario.", source: "objects"},
          {label: "I magazzini del porto", heading: "I trasferimenti della raccolta", text: "In origine i beni erano nei magazzini 21 e 22. Nel 1988 la prefettura li affidò all’IRCI e passarono al 26. Negli anni Novanta furono trasferiti al 18. Hanno conservato quel nome anche dopo il ritorno al Magazzino 26 restaurato, dove si visitano oggi.", source: "objects"}
        ],
        storyTitle: "Due modi di custodire un oggetto",
        story: ["Pietro Delbello, direttore dell’IRCI, ricorda che i traslochi mescolarono beni appartenuti a persone diverse. Il deposito permette ancora di studiare il lavoro e la vita domestica di un’intera comunità. Per molte singole famiglie il filo si è interrotto.", "La cesta di Giancarlo ha avuto un’altra sorte. Gli Zulle l’hanno conservata, e nel servizio Rai del 2025 la memoria passa attraverso la nipote Samanta. Qui possiamo associare una cosa a una persona e a un episodio preciso."],
        bridge: "La vicenda degli Zulle attraversa una delle diverse fasi dell’esodo adriatico.",
        nextLabel: "Concludi la storia di Silvio", primary: "objects", extra: ["museumFilm","rai"]
      }
    ]
  },
  foibe: {
    number: "02", atlas:"atlante/violenze", subject: "Le foibe e la memoria", title: "Il tavolo d’archivio", person: "Norma Cossetto",
    period: "Istria e Padova · 1939–2006", image: "assets/tavolo.webp",
    alt: "Scena illustrata con un fascicolo universitario, un foglio piegato e una cartella su un tavolo.",
    sceneNote: "Tavolo immaginario · illustrazione IA",
    headline: "Norma Cossetto nelle carte di Padova",
    intro: "Nel 1939 Norma Cossetto si iscrisse a Lettere all’Università di Padova. Era cresciuta a Santa Domenica di Visinada, in Istria, e a Padova divideva un alloggio in via Zabarella con l’amica Andreina. Il piano di studi e i ricordi di Andreina documentano il suo interesse per la geografia.",
    background: "Nell’autunno 1943 Norma fu arrestata in Istria e uccisa. Le prime carte sul tavolo risalgono ai suoi anni di università. Le altre furono scritte dopo la guerra da chi cercava il modo di ricordarla. Il fascicolo conserva le scelte di studio di Norma. La corrispondenza successiva documenta l’iniziativa della famiglia e dell’ateneo per la laurea alla memoria.",
    scope: "Il tavolo è una scenografia. Il fascicolo è conservato a Padova, il passo della lettera è pubblicato da Il Bo Live e l’atto del 2005 si consulta al Quirinale.",
    start: "Il fascicolo universitario",
    docs: [
      {
        id:"fascicolo", short:"Il fascicolo", title:"Norma prima dell’arresto", type:"Fascicolo universitario", period:"Padova · 1939–1943", icon:"folder", x:19, y:60,
        lead:"Quando Norma si iscrisse a Lettere e filosofia nel 1939, l’università aprì un fascicolo a suo nome. Fu così anche per molti altri studenti. Proprio la normalità di queste carte ci restituisce qualcosa che una commemorazione rischia di lasciare in ombra.",
        evidenceTitle:"La firma di Norma e la memoria di Andreina",
        evidenceIntro:"Nella domanda d’iscrizione compare la firma della studentessa. Sul piano di studi, l’indicazione della tesi lega l’interesse per la geografia al nome di un docente.",
        lenses:[
          {label:"L’iscrizione", heading:"La richiesta di Norma", quote:"di essere iscritta al I corso della Facoltà di lettere", credit:"Trascrizione parziale della domanda di Norma Cossetto, 31 ottobre 1939 · Archivio storico dell’Università di Padova", text:"Sul foglio Norma indica Santa Domenica, scrive la data e firma con il proprio nome.", source:"file", variant:"alternate"},
          {label:"La tesi", heading:"La geografia con Arrigo Lorenzi", quote:"Geografia - prof. Lorenzi", credit:"Trascrizione della voce sulla tesi nel piano di studi · Archivio storico dell’Università di Padova", text:"Il Bo Live colloca l’assegnazione nel febbraio 1942. Il foglio attesta la disciplina e il docente. Il ricordo delle visite in bicicletta alle cave di bauxite istriane viene dall’amica Andreina.", source:"thesis"}
        ],
        storyTitle:"Il ritorno in Istria nel 1943",
        story:["Quando fu annunciato l’armistizio dell’8 settembre, Norma era a Santa Domenica. Suo padre Giuseppe, già podestà fascista di Visinada, si trovava a Trieste. La madre indicò poi il 2 ottobre come giorno del prelevamento da casa. Altre testimonianze riportano anche un precedente arresto seguito da un rilascio.", "Verso la metà di dicembre 1943 i vigili del fuoco di Pola recuperarono il corpo di Norma dalla foiba di Villa Surani. Due ricostruzioni riportano giorni diversi. Su Il Bo Live, Chiara Mezzalira indica il 10 dicembre per il recupero dei 26 corpi. Su Qualestoria, Mario Bonifacio indica l’11 per il recupero del corpo di Norma."],
        bridge:"Nel 1948 l’ateneo cercò informazioni sul lavoro di tesi di Norma. La sorella Licia rispose da Novara.",
        nextLabel:"Leggi la lettera di Licia", primary:"file", extra:["thesis","recoveryStudy"]
      },
      {
        id:"lettera", short:"La lettera", title:"Licia scrive al rettore", type:"Lettera familiare", period:"Novara · 29 aprile 1948", icon:"letter", x:50, y:46,
        lead:"Nel dopoguerra l’Università di Padova cominciò a valutare lauree alla memoria per studenti morti durante la guerra. Il rettore Egidio Meneghetti chiese alle facoltà di proporre dei nomi. Arrigo Lorenzi conosceva il lavoro di Norma. La commissione doveva ancora decidere sul suo caso.",
        evidenceTitle:"Una sorella scrive a chi deve decidere",
        evidenceIntro:"Nella prima pagina Licia ringrazia il rettore mentre la decisione è ancora in sospeso. Nella seconda fa riferimento al manoscritto della tesi e si offre di spedirlo.",
        lenses:[
          {label:"Pagina 1", heading:"Una decisione ancora attesa", quote:"Inutile dirvi quanto piacere ci farà la laurea ad honorem […]", credit:"Licia Cossetto, Novara, 29 aprile 1948 · estratto della prima pagina trascritto da Il Bo Live", text:"Il verbo è al futuro. Licia sta scrivendo a chi può decidere sul riconoscimento. La lettera ci porta al momento dell’attesa. La data della decisione va cercata nelle carte dell’ateneo.", source:"letter"},
          {label:"Pagina 2", heading:"La tesi che la famiglia conserva", quote:"Abbiamo pronta anche la tesi […] e se avete bisogno ve la manderemo.", credit:"Licia Cossetto, stessa lettera · estratto trascritto dalla seconda pagina della lettera autografa", text:"Fra questi due passi Licia scrive che Norma aveva finito il lavoro pochi giorni prima di morire. La lettera documenta l’offerta della famiglia. Per sapere se la tesi arrivò a Padova servirebbe un’altra traccia.", source:"letter", variant:"alternate"}
        ],
        storyPlate:"senate", storyTitle:"Una laurea nel 1949",
        story:["Il 5 agosto 1948 la pretura di Trieste emise un atto di notorietà. A ricordarlo, molti anni dopo, fu il rettore di Padova in una comunicazione riportata al Senato. L’8 maggio 1949 l’ateneo conferì a Norma la laurea in lettere alla memoria. Il suo nome compare anche sulla stele degli studenti caduti a Palazzo Bo."],
        bridge:"Nel 2005 la Presidenza della Repubblica conferì a Norma la medaglia d’oro al merito civile. Licia la ricevette l’anno seguente.",
        nextLabel:"Leggi l’atto del Quirinale", primary:"letter", extra:["file","senate"]
      },
      {
        id:"onorificenza", short:"L’onorificenza", title:"La medaglia nelle mani di Licia", type:"Onorificenza e diario della cerimonia", period:"Roma · 2005–2006", icon:"award", x:83, y:58,
        lead:"L’8 febbraio 2006, nel Salone delle Feste del Quirinale, Licia ricevette da Carlo Azeglio Ciampi la medaglia conferita alla memoria della sorella. Sono passati quasi sessant’anni dalla sua lettera al rettore. Questa volta possiamo affiancare le parole ufficiali al documento della cerimonia.",
        evidenceTitle:"Il linguaggio dello Stato e il gesto della consegna",
        evidenceIntro:"Il decreto esprime il motivo del riconoscimento. La fotografia e il diario della Presidenza documentano la cerimonia e la persona che rappresentò la famiglia.",
        lenses:[
          {label:"Il conferimento", heading:"9 dicembre 2005 · la decisione", plate:"decree", quote:"Luminosa testimonianza di coraggio e di amor patrio.", credit:"Motivazione della Medaglia d’oro al merito civile, Presidenza della Repubblica", text:"Queste parole spiegano il valore che lo Stato riconosce a Norma. La motivazione colloca la vicenda a Villa Surani il 5 ottobre 1943. Il 5 ottobre è quindi la data accolta dalla motivazione ufficiale del 2005.", source:"award", variant:"alternate"},
          {label:"La consegna", heading:"8 febbraio 2006 · la cerimonia", plate:"handover", quote:"alla memoria della Sig.ra Norma Cossetto (ritira la sorella Licia).", credit:"Estratto del Diario storico, 8 febbraio 2006 · Archivio storico della Presidenza della Repubblica, EVENT-002-019174", text:"La parentesi del diario identifica la persona accanto a Ciampi. È la stessa Licia che nel 1948 aveva scritto al rettore.", source:"ceremony"}
        ],
        storyTitle:"Sessant’anni fra la morte e il riconoscimento",
        story:["Nel dicembre 1943 i vigili del fuoco ritrovarono il corpo di Norma. Il 9 dicembre 2005 la Repubblica le conferì la medaglia alla memoria. L’8 febbraio 2006 Ciampi la consegnò a Licia. Il decreto e la fotografia permettono di seguire il passaggio dalla decisione dello Stato al gesto con cui la famiglia riceve il riconoscimento.", "Nel 2021 il comitato ANVGD di Gorizia pubblicò una conferenza di Maria Grazia Ziberna per la scuola Locchi. Nell’incontro la storia di Norma è accostata alla strage di Vergarolla, avvenuta tre anni dopo la sua morte. Il fascicolo di Padova conserva la firma della studentessa. La registrazione permette di ascoltare quali aspetti della sua vita furono scelti, molti decenni dopo, per presentarla a una classe."],
        storyPlayer:"locchi-conferenza",
        bridge:"La vicenda di Norma si colloca nella crisi dell’Istria seguita all’armistizio del settembre 1943.",
        nextLabel:"Concludi la storia di Norma", primary:"award", extra:["ceremony","file","locchi-conferenza"]
      }
    ]
  }
};
