"use strict";

const storySources = {
  "martinuzzi-labin-plaque": {
    "title": "La lapide in italiano e croato sulla casa natale di Giuseppina Martinuzzi",
    "by": "Janjko, fotografia originale",
    "date": "24 luglio 2021, data riportata nei metadati della fotografia",
    "origin": "Albona / Labin. In cima alla lapide una stella incisa sovrasta la dedica alla maestra in italiano e croato. La data dello scatto riguarda la fotografia. La scheda non data la posa della lapide.",
    "url": "https://commons.wikimedia.org/wiki/File:Plaque_about_Giuseppina_Martinuzzi.jpg",
    "link": "Fotografia originale e condizioni di riuso"
  },
  "vipaccoPrefettura": {
    "title": "Dal Vipacco alle piramidi. Le carte di Anna Žbogar e di sua madre",
    "by": "Archivio di Stato di Gorizia, a cura di Elena De Vecchi",
    "date": "Fascicolo del dopoguerra, con notizie dal 1919",
    "origin": "Prefettura di Gorizia, Archivio generale, b. 608, f. 1687. La scheda pubblica brani dei documenti.",
    "url": "https://archiviodistatogorizia.cultura.gov.it/vipacco-piramidi/",
    "link": "Leggi la scheda e i documenti dell’Archivio"
  },
  "vipaccoMuseo": {
    "title": "The Egyptian children and their nannies – the Alexandrian women",
    "by": "Daša Koprivec, Slovenski etnografski muzej",
    "date": "Etnolog, 18, 2008",
    "origin": "Ricerca del Museo etnografico sloveno sulle lavoratrici del Goriziano in Egitto, sui bambini loro affidati e sulle loro famiglie.",
    "url": "https://www.etno-muzej.si/en/etnolog/etnolog-18-2008/the-egyptian-children-and-their-nannies-the-alexandrian-women",
    "link": "Studio e sintesi del museo"
  },
  "martinuzzi-viskovic2023": {
    "title": "Giuseppina Martinuzzi’s Political Activities and her Involvement in the Struggle for Women’s Suffrage",
    "by": "Olja Višković",
    "date": "2023",
    "origin": "RADOVI – Zavod za hrvatsku povijest, vol. 55, n. 1, pp. 73–86. DOI 10.17234/RadoviZHP.55.5. L’autrice lavora al Narodni muzej Labin e cita il Manuale mnemonico del fondo Martinuzzi conservato nel museo.",
    "url": "https://hrcak.srce.hr/file/457017",
    "link": "Articolo scientifico in accesso aperto (PDF)"
  },
  "martinuzzi-treccani": {
    "title": "Martinuzzi, Giuseppina",
    "by": "Patrizia Gabrielli",
    "date": "Dizionario Biografico degli Italiani, vol. 71, 2008",
    "origin": "Istituto della Enciclopedia Italiana Treccani. Ricostruisce formazione, tappe scolastiche, manuale del 1886, attività politica e fonti d’archivio.",
    "url": "https://www.treccani.it/enciclopedia/giuseppina-martinuzzi_(Dizionario-Biografico)/",
    "link": "Voce del Dizionario Biografico degli Italiani"
  },
  "martinuzzi-triestePhoto": {
    "title": "Giuseppina Martinuzzi, positivo F022637",
    "by": "Foto Bettini–Bechtinger",
    "date": "Ante 1 settembre 1922",
    "origin": "Fototeca dei Civici Musei di Storia ed Arte, Palazzo Gopcevich. Il catalogo descrive il positivo su carta alla gelatina ai sali d’argento e permette di vedere il ritratto nel sito del museo.",
    "url": "https://beniculturali.comune.trieste.it/fotografia/?s_id=160272",
    "link": "Scheda e immagine nel catalogo dei Musei Civici di Trieste"
  },
  "isonzo-letter": {
    "title": "Korrespondenz Alice Schalek mit General Maximilian von Hoen (Görz, 24. März 1916)",
    "by": "Alice Schalek, lettera al generale von Hoen",
    "date": "24 marzo 1916",
    "origin": "Österreichisches Staatsarchiv, Kriegsarchiv, KA, NLS B/46, Mappe S. La scheda indica Maximilian von Hoen nel titolo. Nella trascrizione dell’indirizzo compare il nome Alexander.",
    "url": "https://wk1.staatsarchiv.at/frau-im-krieg/alice-schalek/",
    "link": "Leggi la lettera nella mostra dell’Archivio"
  },
  "isonzo-photo-catalog": {
    "title": "Bildersammlung 1. Weltkrieg, KA, BS Isonzo 2200: Kirchenrücken von Oslavija",
    "by": "Österreichisches Staatsarchiv, Kriegsarchiv",
    "date": "1915–1918",
    "origin": "Archivplansuche del Österreichisches Staatsarchiv, Bildersammlung Isonzo",
    "url": "https://archivinformationssystem.at/archivplansuche.aspx?ID=3039102",
    "link": "Scheda della fotografia in archivio"
  },
  "isonzo-book": {
    "title": "Am Isonzo. März bis Juli 1916: mit 109 Abbildungen meist nach eigenen Aufnahmen und einer Übersichtskarte",
    "by": "Alice Schalek",
    "date": "1916",
    "origin": "L. W. Seidel & Sohn. Copia digitalizzata dalla Narodna in univerzitetna knjižnica, dLib.si, URN:NBN:SI:DOC-5M1UHQOY",
    "url": "https://www.dlib.si/details/URN:NBN:SI:DOC-5M1UHQOY",
    "link": "Scheda dell’edizione del 1916"
  },
  "isonzo-encyclopedia": {
    "title": "Schalek, Alice",
    "by": "Christian Rapp",
    "date": "Versione 1.0, aggiornata l’8 gennaio 2017",
    "origin": "International Encyclopedia of the First World War",
    "url": "https://encyclopedia.1914-1918-online.net/article/schalek-alice/",
    "link": "Leggi la biografia di Christian Rapp"
  },
  "isonzo-sabotino-stampa": {
    title:"Bei der Isonzoarmee. Eine Mondnacht auf dem Monte Sabotino",
    by:"Alice Schalek, Neue Freie Presse, Morgenblatt",
    date:"14 aprile 1916, n. 18551, pp. 1–4",
    origin:"Reportage dal Sabotino nel quotidiano viennese. Il passaggio sull’arrivo in cima è a pagina 3. La Österreichische Nationalbibliothek conserva il numero nell’emeroteca ANNO.",
    url:"https://anno.onb.ac.at/cgi-content/anno?aid=nfp&datum=19160414&seite=3&zoom=33",link:"Apri la pagina del quotidiano viennese",
    alternate:{url:"https://hrcak.srce.hr/file/253771#page=8",label:"Il passaggio nell’articolo di Miladinović Zalaznik"}
  },
  "isonzo-sabotino-varianti": {
    title:"Die Reporterin Alice Schalek bei der Isonzoarmee",
    by:"Mira Miladinović Zalaznik",
    date:"Zagreber Germanistische Beiträge, 25 (2016), pp. 271–290",
    origin:"Alle pagine 278–279 la studiosa confronta l’articolo ripreso da Karl Kraus e la versione in volume. La nota 28 identifica la pagina del quotidiano.",
    url:"https://hrcak.srce.hr/file/253771#page=8",link:"Leggi il confronto fra giornale e libro (PDF)"
  },
  "campo-centropa": {
    "title": "Elvira Kohn",
    "by": "Elvira Kohn, intervistata da Lea Siljak",
    "date": "Maggio 2003, secondo l’inventario dello United States Holocaust Memorial Museum",
    "origin": "Testimonianza autobiografica in prima persona pubblicata da Centropa. La pagina identifica l’intervistatrice, l’anno e la città dell’intervista. Il testo riporta il percorso di internamento, la Leica e la vita a Kampor.",
    "url": "https://www.centropa.org/en/biography/elvira-kohn",
    "link": "Leggi la testimonianza pubblicata da Centropa"
  },
  "campo-ushmm": {
    "title": "Centropa Collection, fascicolo di Elvira Kohn",
    "by": "United States Holocaust Memorial Museum, Archives",
    "date": "Intervista del maggio 2003, collezione 2022.254.1",
    "origin": "La sezione Croatia 2003 dell’inventario identifica Lea Siljak come intervistatrice e registra un’intervista audio di 2 ore e 50 minuti, oltre a materiali biografici e fotografie.",
    "url": "https://collections.ushmm.org/findingaids/2022.254.1_01_fnd_en.pdf#page=148",
    "link": "Consulta il finding aid dello USHMM (PDF)"
  },
  "campo-hbl": {
    "title": "Kohn, Elvira",
    "by": "Višnja Flego, Hrvatski biografski leksikon",
    "date": "2009, edizione online del Leksikografski zavod Miroslav Krleža",
    "origin": "Voce biografica che riporta date di nascita e morte, formazione fotografica, lavoro a Dubrovnik, internamento a Kupare e nel campo italiano di Kampor, e attività con i partigiani dopo la capitolazione italiana.",
    "url": "https://hbl.lzmk.hr/clanak/kohn-elvira",
    "link": "Leggi la voce del leksikon croato"
  },
  "bucci-cdec-bucci-records": {
    "title": "Bucci, Alessandra e Tatiana Liliana: schede nominative",
    "by": "CDEC, Digital Library",
    "date": "Schede digitali basate anche su Il libro della memoria (2002)",
    "origin": "Schede collegate della Digital Library CDEC: record person-7261 (Andra) e person-7262 (Tatiana). Citano Liliana Picciotto, Il libro della memoria, Mursia, 2002, pp. 66–71 e 77–80. Registrano nascita, arresto, convoglio, arrivo e liberazione.",
    "url": "https://digital-library.cdec.it/cdec-opac/person/detail/person-7261/bucci-alessandra",
    "link": "Scheda nominativa di Andra, collegata a quella di Tatiana"
  },
  "bucci-cdec-av-1996": {
    "title": "Intervista a Andra e Tatiana Bucci",
    "by": "Marcello Pezzetti (intervista) e Ruggero Gabbai (riprese), Fondazione CDEC",
    "date": "25 aprile 1996",
    "origin": "Scheda audiovisiva del CDEC: intervista realizzata a Trieste e indice dei temi trattati. L’abstract avverte che i ricordi d’infanzia sono frammentari e in parte derivano dai racconti materni. La collezione dichiara che l’uso dei materiali da parte di terzi richiede previa autorizzazione.",
    "url": "https://digital-library.cdec.it/cdec-opac/audiovideo/detail/IT-CDEC-AV0001-000023/andra-e-tatiana-bucci",
    "link": "Scheda dell’intervista registrata"
  },
  "bucci-europeana-bucci": {
    "title": "Andra and Tatiana Bucci",
    "by": "Europeana, mostra digitale Europe Remembers, racconto basato sul libro delle sorelle",
    "date": "Il libro citato nella mostra è Always Remember Your Name (2022)",
    "origin": "Percorso espositivo che riprende la memoria delle sorelle dal loro libro. Riporta il 21 marzo 1944 come data dell’arresto, in contrasto con le schede e l’intervista CDEC, che indicano il 28 marzo.",
    "url": "https://www.europeana.eu/en/exhibitions/europe-remembers/andra-and-tatiana-bucci",
    "link": "Mostra Europeana sul racconto delle sorelle"
  },
  "milani-milani2011": {
    "title": "Noi istriani «vittime invincibili»",
    "by": "Carlo Napoli, intervista a Nelida Milani",
    "date": "febbraio 2011, n. 1280, p. 77",
    "origin": "Messaggero di sant’Antonio. Testo dell’intervista riprodotto nella raccolta digitale La cultura istriana e fiumana del Novecento.",
    "url": "https://www.odos.cloud/images/files/muscardin.pdf#page=63",
    "link": "Intervista riprodotta nella raccolta PDF"
  },
  "milani-sambiChronology": {
    "title": "Cronologia della vita e delle opere di Nelida Milani",
    "by": "Mauro Sambi",
    "date": "2021",
    "origin": "In Nelida Milani, Cronaca delle Baracche, I. L’osteria della Parenzana, Ronzani Editore, pp. 17–18. Estratto ufficiale dell’editore.",
    "url": "https://ronzanieditore.it/wp-content/uploads/2021/03/Milani_Baracche_1_estratto.pdf#page=19",
    "link": "Cronologia nell’estratto editoriale Ronzani"
  },
  "milani-rusiEssay": {
    "title": "Persistenza, precarietà e metamorfosi nella scrittura di Nelida Milani",
    "by": "Michela Rusi",
    "date": "30 aprile 2020",
    "origin": "L’altro sono io / El otro soy yo, Edizioni Ca’ Foscari, pp. 145–154, DOI 10.30687/978-88-6969-396-0/012. Saggio universitario open access.",
    "url": "https://edizionicafoscari.unive.it/it/edizioni4/libri/978-88-6969-396-0/persistenza-precarieta-e-metamorfosi-nella-scrittu/",
    "link": "Leggi il saggio su Edizioni Ca’ Foscari"
  },
  "zara-missoni2012": {
    "title": "Missoni: «Non solo le case Ci hanno tolto i sogni»",
    "by": "Silvio Maranzana, intervista a Ottavio Missoni",
    "date": "8 gennaio 2012",
    "origin": "Il Piccolo, puntata conclusiva di un excursus in diciassette storie sulle proprietà confiscate. Include il racconto personale dell’infanzia a Zara e del trasferimento della famiglia.",
    "url": "https://www.ilpiccolo.it/cronaca/missoni-non-solo-le-case-ci-hanno-tolto-i-sogni-jt5rrp4y",
    "link": "Leggi l’intervista sul Piccolo"
  },
  "zara-icbsaZara": {
    "title": "Intervista a Ottavio Missoni — gli anni giovani a Zara",
    "by": "Valentina Furlanetto, intervista a Ottavio Missoni",
    "date": "Data della registrazione non indicata, raccolta dell’ICBSA",
    "origin": "Trascrizione di un’intervista audio nella Digital Library Ti Racconto in Italiano. Frammento sulla vita giovanile, l’ultimo Natale a Zara nel 1941 e la partenza per il servizio militare (00:14:16–00:14:45).",
    "url": "https://tiracconto.icbsa.it/index.php?id=52&page=Browse.Activity&s=1047",
    "link": "Trascrizione del frammento su Zara"
  },
  "zara-icbsaReturn": {
    "title": "Intervista a Ottavio Missoni — i ricordi della guerra",
    "by": "Valentina Furlanetto, intervista a Ottavio Missoni",
    "date": "Data della registrazione non indicata, raccolta dell’ICBSA",
    "origin": "Trascrizione dell’intervista audio nella Digital Library Ti Racconto in Italiano. Frammento sul rientro a Trieste alla fine del 1946 e sui genitori ritrovati in città (00:33:27–00:36:14).",
    "url": "https://tiracconto.icbsa.it/index.php?id=52&page=Browse.Activity&s=1052",
    "link": "Trascrizione del frammento sul rientro"
  },
  "zara-missoniArchive": {
    "title": "Biografia — Archivio Missoni",
    "by": "Archivio Missoni",
    "date": "scheda biografica online, s.d.",
    "origin": "Cronologia dell’Archivio Missoni: nascita a Ragusa, trasferimento a Zara durante l’infanzia e successivi studi a Trieste e Milano.",
    "url": "https://www.archiviomissoni.org/biografia/",
    "link": "Consulta la biografia nell’Archivio Missoni"
  },
  "zara-icbsaBiography": {
    "title": "Biografia di Ottavio Missoni",
    "by": "Digital Library Ti Racconto in Italiano, ICBSA",
    "date": "scheda biografica, s.d.",
    "origin": "Esercizio di lingua italiana (livello B1–B2) che riprende una biografia da Affaritaliani. Le date del servizio militare e del ritorno a Trieste si possono confrontare con le trascrizioni della voce di Missoni.",
    "url": "https://tiracconto.icbsa.it/index.php?id=52&page=Browse.Activity&s=1034",
    "link": "Scheda didattica e indicazione della fonte"
  },
  "schalek-paesaggio": {
    title:"Isonzo – Soča, il fiume visto dal Sabotin", by:"T137, Wikimedia Commons", date:"2010",
    origin:"L’autore ha fotografato il corso dell’Isonzo dalla montagna, con la centrale idroelettrica di Solkan in primo piano. Il paesaggio documenta l’aspetto della valle nel 2010.",
    url:"https://commons.wikimedia.org/wiki/File:Isonzo_-_So%C4%8Da.jpg",link:"Consulta la fotografia e i dati dell’autore"
  },
  "schalekPortrait": {
    "title": "Alice Schalek, ritratto di Franz Löwy",
    "by": "Franz Löwy, Österreichische Nationalbibliothek",
    "date": "Circa 1930",
    "origin": "Ritratto conservato nella Österreichische Nationalbibliothek, identificativo 10E886A1. La riproduzione digitale è disponibile anche su Wikimedia Commons.",
    "url": "https://onb.digital/result/10E886A1",
    "link": "Scheda del ritratto nella biblioteca nazionale austriaca",
    "alternate": {
      "url": "https://commons.wikimedia.org/wiki/File:Alice_Schalek_(F._L%C3%B6wy,_c._1930).png",
      "label": "Riproduzione e stato dei diritti"
    }
  },
  "missoniRace": {
    "title": "Missoni salta l’ostacolo",
    "by": "Fotografo non identificato, riproduzione di Arena di Pola",
    "date": "Londra, 1948. Pubblicazione del 3 aprile 1993",
    "origin": "Arena di Pola, n. 2780, p. 4. La didascalia identifica Missoni durante la gara olimpica dei 400 metri ostacoli.",
    "url": "https://arenadipola.com/articoli/16593",
    "link": "Scheda e pagina della testata"
  },
  "missoniPortrait": {
    "title": "Ottavio Missoni al tavolo di lavoro",
    "by": "Giuseppe Pino, per concessione di Missoni S.p.A.",
    "date": "1990",
    "origin": "Ritratto a Sumirago. La scheda su Wikimedia Commons documenta la concessione e la licenza CC BY-SA 3.0.",
    "url": "https://commons.wikimedia.org/wiki/File:Ottavio_Missoni_(foto_di_Giuseppe_Pino,_1990).png",
    "link": "Scheda, fotografia e licenza"
  }
};
Object.assign(sources,storySources);

places.albona = {
  name:"Albona / Labin", region:"Istria orientale", years:"La scuola nell’Istria asburgica",
  intro:"Ad Albona, nell’Istria orientale, Giuseppina Martinuzzi ottenne nel 1873 la sua prima supplenza. Al museo della stessa città è conservata una copia del manuale che pubblicò dopo essersi trasferita a Trieste.",
  text:"Una parte della vita intellettuale di Albona passava dalle lettere. Giovanni Martinuzzi, padre di Giuseppina, discuteva gli studi e i libri della figlia con il concittadino Tommaso Luciani, esule in Italia. Scrivevano delle letture più adatte e dei volumi da acquistare. Quando Giuseppina entrò come supplente nella scuola femminile, nel giugno 1873, aveva alle spalle anni di questa formazione privata.",
  refs:["martinuzzi-triestePhoto","martinuzzi-viskovic2023","martinuzzi-treccani"],
  links:[["atlante/impero","Istruzione e lingue nell’Adriatico asburgico"],["luoghi/trieste","Le scuole e le associazioni a Trieste"]]
};

const personImages = {
  martinuzziPlaque:{
    title:"La lapide sulla casa natale di Martinuzzi ad Albona",src:"assets/martinuzzi-lapide-albona.webp",width:1500,height:844,sourceId:"martinuzzi-labin-plaque",
    alt:"Sulla facciata in pietra una lapide con stella incisa reca due iscrizioni, italiana e croata. Sotto è appesa una corona di rose.",
    caption:"Albona / Labin, fotografia del 24 luglio 2021. L’iscrizione presenta Martinuzzi come maestra e militante. La parte in italiano occupa le prime righe, quella in croato le successive.",
    credit:"Janjko · Wikimedia Commons · fotografia integrale ridimensionata",url:storySources["martinuzzi-labin-plaque"].url,
    license:{label:"CC BY-SA 4.0",url:"https://creativecommons.org/licenses/by-sa/4.0/"}
  },
  schalekValley:{
    title:"L’Isonzo visto dal Monte Sabotino",src:"assets/sabotino-isonzo-2010.jpg",previewSrc:"assets/sabotino-isonzo-2010-750.jpg",width:1600,height:1071,sourceId:"schalek-paesaggio",
    alt:"L’Isonzo scorre tra due pendii boscosi. In primo piano si distinguono la diga e la centrale di Solkan.",
    caption:"Il corso dell’Isonzo / Soča dal Monte Sabotino / Sabotin nel 2010. La centrale idroelettrica di Solkan occupa il primo piano. Il punto esatto da cui Schalek osservò la valle nel 1916 resta incerto.",
    credit:"T137 · Wikimedia Commons · fotografia integrale ridimensionata",url:storySources["schalek-paesaggio"].url,
    license:{label:"CC BY-SA 3.0",url:"https://creativecommons.org/licenses/by-sa/3.0/"}
  },
  schalekPortrait:{
    title:"Alice Schalek nel ritratto di Franz Löwy",src:"assets/schalek-loewy.webp",width:857,height:1200,
    alt:"Primo piano in bianco e nero di Alice Schalek. La firma del fotografo è visibile sul bordo destro.",
    caption:"Alice Schalek ritratta da Franz Löwy intorno al 1930, circa quattordici anni dopo le sue lettere dal fronte dell’Isonzo.",
    credit:"Franz Löwy · Österreichische Nationalbibliothek, 10E886A1 · Wikimedia Commons",url:storySources.schalekPortrait.alternate.url,
    license:{label:"Pubblico dominio",url:"https://creativecommons.org/publicdomain/mark/1.0/"}
  },
  missoniRace:{
    title:"Ottavio Missoni ai Giochi di Londra",src:"assets/missoni-londra-1948.webp",width:539,height:486,
    alt:"Ritaglio di giornale con tre atleti impegnati a superare gli ostacoli sulla pista di Londra.",
    caption:"Londra, 1948. Due anni dopo aver ritrovato i genitori a Trieste, Missoni corse i 400 metri ostacoli alle Olimpiadi. Il ritaglio è riprodotto nel numero del 3 aprile 1993.",
    credit:"Arena di Pola, n. 2780, p. 4 · fotografo non indicato",url:storySources.missoniRace.url,
    license:{label:"CC BY 4.0",url:"https://creativecommons.org/licenses/by/4.0/"}
  },
  missoniPortrait:{
    title:"Ottavio Missoni al tavolo di lavoro",src:"assets/missoni-pino.webp",width:1150,height:1150,
    alt:"Missoni è seduto dietro un tavolo con tessuti e campioni di colore. Altri campioni sono appesi alla parete.",
    caption:"Missoni a Sumirago, fotografato da Giuseppe Pino nel 1990. Riproduzione integrale ridimensionata.",
    credit:"Giuseppe Pino · per concessione di Missoni S.p.A. · Wikimedia Commons",url:storySources.missoniPortrait.url,
    license:{label:"CC BY-SA 3.0",url:"https://creativecommons.org/licenses/by-sa/3.0/"}
  }
};
Object.assign(plates,personImages);

const people = {
  "giuseppina-martinuzzi": {
    "name": "Giuseppina Martinuzzi",
    "place": "Albona / Labin e Trieste / Trst",
    "placeId": "albona",
    "eraId": "impero",
    "years": "1873–1921",
    "headline": "Una maestra fra Albona e Trieste",
    "teaser": "Da Albona a Trieste, Giuseppina Martinuzzi fece dell’istruzione un lavoro nei quartieri popolari e trasformò gli appunti di studio in strumenti per la scuola.",
    "sections": [
      {
        "title": "Dalla scuola femminile di Albona ai quartieri di Trieste",
        "text": "Giuseppina Martinuzzi, nata nel 1844 ad Albona, cominciò a insegnare nella scuola femminile della sua città nel 1873. Aveva studiato privatamente. Insegnò anche a Gallesano e a Muggia. Nel 1875 superò a Trieste l’esame di abilitazione per le scuole popolari. Nel 1877 si trasferì a Trieste. Per quasi trent’anni insegnò nei quartieri operai del porto asburgico.",
        "refs": [
          "martinuzzi-viskovic2023",
          "martinuzzi-treccani",
          "martinuzzi-triestePhoto"
        ]
      },
      {
        "title": "Le tavole per ricordare",
        "text": "Per preparare gli esami di magistero aveva disegnato schemi che le permettevano di vedere insieme le parti di una materia. Li provò in classe. Nel 1886 pubblicò a proprie spese a Trieste il Saggio di un manuale mnemonico. Una maestra che voleva utilizzarlo poteva sfogliare 29 tavole, passando dalla grammatica alla geografia, dalla botanica a Dante.",
        "refs": [
          "martinuzzi-viskovic2023",
          "martinuzzi-treccani"
        ]
      },
      {
        "title": "Dall’irredentismo al socialismo",
        "text": "L’insegnamento mise Martinuzzi a contatto con le famiglie operaie della Trieste asburgica. Negli scritti politici passò dall’irredentismo italiano al socialismo. Difese il diritto di voto delle donne e sostenne che lavoratori italiani e slavi potessero agire insieme. Nel 1921 aderì al Partito comunista d’Italia. Tra il paese di origine e la città in cui insegnava, lingua, classe e appartenenza politica disegnarono per lei geografie diverse.",
        "refs": [
          "martinuzzi-viskovic2023",
          "martinuzzi-treccani"
        ]
      }
    ],
    "record": {
      "title": "Saggio di un manuale mnemonico, edizione ampliata del 1886",
      "body": "Stampato litograficamente a Trieste, il manuale riunisce una prefazione e 29 tavole sinottiche. Gli schemi ordinano temi come grammatica, lingue, geografia, zoologia, botanica e Dante. Martinuzzi li aveva preparati per studiare e li trasformò in un aiuto per allievi e insegnanti. Una copia dell’edizione del 1886 è conservata al Museo popolare di Albona, oggi Narodni muzej Labin.",
      "refs": [
        "martinuzzi-viskovic2023"
      ]
    },
    "plateId": "martinuzziPlaque"
  },
  "alice-schalek": {
    "name": "Alice Schalek",
    "place": "Gorizia (Görz), fronte dell’Isonzo",
    "placeId": "gorizia",
    "eraId": "grandeGuerra",
    "years": "1916",
    "headline": "La reporter ammessa al fronte",
    "teaser": "Il 24 marzo 1916 dal Parkhotel di Gorizia, Alice Schalek scrisse all’ufficiale che autorizzava il suo lavoro. Tre giorni prima una granata era esplosa a pochi metri dalla sua tavola.",
    "sections": [
      {
        "title": "Una corrispondente al fronte",
        "text": "Prima della guerra Alice Schalek, viennese, scriveva e fotografava per i suoi lettori. Nel 1915 chiese l’accredito al Kriegspressequartier, l’ufficio austro-ungarico che organizzava il lavoro della stampa al fronte. Nel marzo 1916 raggiunse Gorizia. Nei giornali i suoi lettori potevano seguire la guerra attraverso luoghi ai quali l’esercito le aveva dato accesso.",
        "refs": [
          "isonzo-encyclopedia",
          "isonzo-letter"
        ]
      },
      {
        "title": "Görz, Parkhotel",
        "text": "Nella lettera del 24 marzo racconta a von Hoen, capo dell’ufficio stampa, una cena al Parkhotel di tre sere prima. Una granata aveva colpito la stanza accanto, a circa sei metri dalla tavola dove sedeva con un comandante di divisione. Elenca alcuni luoghi già visitati, dal Sabotino al Monte Santo. A Podgora contava di andare l’indomani.",
        "refs": [
          "isonzo-letter"
        ]
      },
      {
        "title": "Fotografare, riferire, persuadere",
        "text": "L’Archivio di Stato austriaco attribuisce a Schalek una fotografia delle distruzioni a Oslavia, conservata col numero 2200 della raccolta Isonzo. Nel libro che pubblicò nel 1916 sono riunite 109 illustrazioni. Il frontespizio precisa che per la maggior parte derivano da sue riprese. Per attribuirle un singolo scatto occorre la didascalia o un riscontro nel fondo fotografico.",
        "refs": [
          "isonzo-letter",
          "isonzo-photo-catalog",
          "isonzo-book"
        ]
      },
      {
        "title": "Chi sale sul Sabotino?",
        "text": "Nella lettera del 24 marzo Schalek dice di essere già stata sul Sabotino di notte. Il 14 aprile la Neue Freie Presse di Vienna pubblicò il suo reportage su una notte di luna sullo stesso monte. In un passaggio la giornalista racconta in prima persona plurale l’arrivo in cima. Quando riprese la scena nel libro Am Isonzo, nominò invece il capo di Stato maggiore. La studiosa Mira Miladinović Zalaznik ha confrontato le due formulazioni. La lettera permette di documentare una visita notturna, ma non di identificarla con certezza con quella narrata sul giornale.",
        "refs": ["isonzo-letter","isonzo-sabotino-stampa","isonzo-sabotino-varianti","isonzo-book"]
      }
    ],
    "record": {
      "title": "La lettera dal Parkhotel",
      "body": "Oltre a descrivere il bombardamento, la giornalista aveva una ragione pratica per scrivere a von Hoen. Il comando chiedeva notizie della sua partenza da Vienna. Schalek gli domandò di confermare che l’aveva autorizzata. La stessa lettera fa leggere, accanto all’esperienza della cronista al fronte, il permesso da cui dipendeva il suo lavoro.",
      "refs": [
        "isonzo-letter"
      ],
      "quote": "Hier ist wirklicher Krieg!",
      "quoteCredit": "Alice Schalek al generale von Hoen, Görz, 24 marzo 1916. Österreichisches Staatsarchiv, KA, NLS B/46, Mappe S.",
      "translation": "Qui è guerra vera!",
      "quoteLang": "de"
    },
    "plateId": "schalekPortrait",
    "secondPlate": "schalekValley"
  },
  "boris-pahor": {
    "name": "Boris Pahor",
    "years": "1920 e 2020",
    "place": "Trieste / Trst",
    "placeId": "trieste",
    "eraId": "fascismo",
    "headline": "Dalla festa di San Nicolò all’incendio del Narodni dom",
    "teaser": "Prima del rogo, per Boris il Narodni dom era la casa della festa di San Nicolò. A cent’anni dall’incendio raccontò in sloveno ciò che vide da bambino.",
    "sections": [
      {
        "title": "Un indirizzo familiare",
        "text": "Il Narodni dom riuniva in un solo palazzo associazioni slovene, sale per spettacoli e ambulatori. Boris lo conosceva attraverso le feste dell’infanzia. Il 13 luglio 1920, quando squadre fasciste lo incendiarono, corse verso la piazza con la sorella. Aveva sei anni. La testimonianza raccolta da Poljanka Dolhar conserva anche il punto dal quale ricordava di avere guardato: davanti al caffè Fabris.",
        "refs": [
          "borisVoice",
          "triesteLife",
          "triesteAttack"
        ]
      },
      {
        "title": "Ritornare da scrittore",
        "text": "Nel 2020 Boris tornò sull’incendio in un’intervista in sloveno. In luglio, nel centenario, assistette alla firma del protocollo per restituire l’edificio alla comunità slovena. Il passaggio di proprietà avvenne nel marzo 2022. La memoria di quel bambino e gli atti che regolano la sorte del palazzo hanno ciascuno una propria data.",
        "refs": [
          "borisVoice",
          "protocol",
          "transfer"
        ]
      }
    ],
    "record": {
      "title": "Una piazza osservata a distanza di un secolo",
      "body": "Nella fotografia del rogo il fuoco sale sopra il tetto. Boris ricordò anche le scintille. Da bambino gli erano parse lucciole. Nel dossier si possono leggere l’estratto dell’intervista in sloveno e la traduzione italiana, insieme alla fotografia tramandata sulla stampa.",
      "refs": [
        "borisVoice",
        "triesteFire"
      ]
    },
    "plateId": "borisPortrait",
    "dossier": "trieste"
  },
  "anna-zbogar-amalia-cerne": {
    "name": "Anna Žbogar e Amalia Cerne",
    "place": "Gorizia / Gorica, valle del Vipacco e Il Cairo",
    "placeId": "gorizia",
    "eraId": "trattati",
    "years": "1919–dopoguerra",
    "headline": "Una ricamatrice a Gorizia, sua madre al Cairo",
    "teaser": "Nel fascicolo di Anna, una riga cambia la geografia della famiglia. Sua madre Amalia lavorava alla corte del re d’Egitto.",
    "sections": [
      {
        "title": "Il lavoro in via Morelli",
        "text": "Nel 1946 Anna Žbogar arrivò a Gorizia. Aveva imparato a lavorare con ago e filo: dopo un collegio a Brescia, a Roma aveva fatto l’aiuto sarta. In via Morelli trovò impiego come ricamatrice. L’Archivio di Stato ha ricostruito queste tappe attraverso le carte della Prefettura. Anna era nata nel 1919 a Prvačina, nella valle del Vipacco.",
        "refs": [
          "vipaccoPrefettura"
        ]
      },
      {
        "title": "Un mestiere dall’altra parte del Mediterraneo",
        "text": "Una seconda carta del fascicolo colloca la madre, Amalia Cerne, al Cairo e la indica come dama di corte presso re Faruk. L’archivista Elena De Vecchi collega il suo percorso a quello delle aleksandrinke. Così erano chiamate le donne del Goriziano che partivano per lavorare nelle case d’Egitto. Le loro occupazioni comprendevano il servizio domestico, l’educazione dei bambini e il lavoro di balia.",
        "refs": [
          "vipaccoPrefettura",
          "vipaccoMuseo"
        ]
      },
      {
        "title": "La distanza fra due generazioni",
        "text": "Nelle interviste raccolte dal Museo etnografico sloveno emergono anche i bambini affidati alle balie e quelli cresciuti nei paesi da cui le donne erano partite. Il fascicolo di Anna illumina un altro lato della storia. Mentre l’amministrazione registrava il suo lavoro in città, per ricostruire la famiglia doveva spingere lo sguardo fino all’Egitto. Come Anna e Amalia vivessero quella distanza rimane una domanda aperta.",
        "refs": [
          "vipaccoMuseo",
          "vipaccoPrefettura"
        ]
      }
    ],
    "record": {
      "title": "Una professione tra le righe del fascicolo",
      "body": "«Dama di corte» è la qualifica usata nel documento su Amalia. Il fascicolo permette di localizzare madre e figlia e di distinguerne i mestieri. Per conoscere la loro vita dal punto di vista familiare servirebbero altre tracce, per esempio una lettera. La segnatura per ritrovare le carte è Prefettura di Gorizia, Archivio generale, busta 608, fascicolo 1687.",
      "quote": "come dama di corte presso la casa del Re Faruk",
      "quoteCredit": "Dal fascicolo della Prefettura, nel passo trascritto da Elena De Vecchi per l’Archivio di Stato di Gorizia.",
      "refs": [
        "vipaccoPrefettura"
      ]
    }
  },
  "norma-cossetto": {
    "name": "Norma Cossetto",
    "years": "1939–1943",
    "place": "Santa Domenica di Visinada / Labinci e Padova",
    "placeId": "istria",
    "eraId": "violenze",
    "headline": "La geografia nel fascicolo di una studentessa",
    "teaser": "Norma firmò la domanda di iscrizione a Padova e scelse la geografia. Nel 1948 Licia scrisse all’Università della tesi che la famiglia aveva conservato.",
    "sections": [
      {
        "title": "Seguire una firma",
        "text": "Nella domanda d’iscrizione del 31 ottobre 1939 Norma scrisse il nome del suo paese istriano. A Padova si iscrisse a Lettere e condivise un alloggio con l’amica Andreina. Fra le carte universitarie compare la scelta della geografia per la tesi. È Andreina a ricordare le uscite in bicicletta alle cave di bauxite: una seconda voce si affianca alla firma di Norma.",
        "refs": [
          "file",
          "thesis"
        ]
      },
      {
        "title": "Chi scrisse dopo di lei",
        "text": "Nell’autunno 1943 Norma fu arrestata in Istria e uccisa. Nel 1948 fu la sorella Licia a prendere la penna per sostenere la richiesta di una laurea alla memoria. Nella lettera offrì di mandare a Padova la tesi che la famiglia conservava. L’Università conferì la laurea l’8 maggio 1949.",
        "refs": [
          "file",
          "letter",
          "senate"
        ]
      }
    ],
    "record": {
      "title": "Una riga nel piano di studi",
      "body": "L’indicazione del relatore, Arrigo Lorenzi, permette di ricostruire il progetto di Norma mentre era ancora studentessa. Il dossier mette accanto il piano di studi, due brevi passi della lettera di Licia e un atto del 2005. Chiarisce chi prese la parola in ciascun momento e quali parti della vicenda ciascuno poté conoscere.",
      "quote": "Geografia - prof. Lorenzi",
      "quoteCredit": "Piano di studi di Norma Cossetto, Archivio storico dell’Università di Padova.",
      "refs": [
        "thesis",
        "letter",
        "award"
      ]
    },
    "dossier": "foibe"
  },
  "elvira-kohn": {
    "name": "Elvira Kohn",
    "place": "Kampor, isola di Arbe (Rab)",
    "placeId": "arbe",
    "eraId": "occupazioni",
    "years": "1943",
    "headline": "La Leica, passata di baracca in baracca",
    "teaser": "Durante le perquisizioni del campo italiano di Kampor, Elvira faceva passare la sua macchina fotografica in una baracca già controllata. Raccontò perché per mesi la tenne con sé senza usarla.",
    "sections": [
      {
        "title": "Da Dubrovnik a Kampor",
        "text": "Elvira Kohn lavorava come fotografa a Dubrovnik. Nel 1942 le autorità italiane internarono lei e sua madre. Dopo Gruž e Kupari, nel maggio 1943 arrivarono al campo di Kampor, sull’isola di Arbe. Kohn ricorda le sezioni separate destinate agli ebrei e agli internati sloveni. Con la madre aveva portato anche la macchina fotografica che usava per lavoro.",
        "refs": [
          "campo-centropa",
          "campo-hbl"
        ]
      },
      {
        "title": "Un oggetto da nascondere",
        "text": "Quando dovette imbarcarsi, Elvira restituì la Leica a Miho Ercegović, il suo datore di lavoro a Dubrovnik. Fu lui a dirle di tenerla. Quando i soldati italiani arrivavano per la perquisizione, le internate si avvertivano fra loro. Kohn portava l’apparecchio in una baracca che i soldati avevano già controllato. Così riuscì a conservarlo. Nell’intervista a Lea Siljak spiegò di avere giudicato troppo pericoloso mettersi a fotografare durante la prigionia.",
        "refs": [
          "campo-centropa"
        ]
      },
      {
        "title": "Il ritorno al mestiere",
        "text": "Dopo l’annuncio dell’armistizio italiano, l’8 settembre 1943, sull’isola arrivarono i partigiani. Kohn si presentò come fotografa e disse di avere con sé la Leica. Partì con la madre e lavorò per il servizio d’informazione del movimento partigiano croato. Fra i soggetti che ricordò di avere fotografato vi erano riunioni, mostre e concerti.",
        "refs": [
          "campo-centropa",
          "campo-hbl"
        ]
      }
    ],
    "record": {
      "title": "Una testimonianza custodita nell’archivio Centropa",
      "body": "Centropa pubblica in inglese il racconto raccolto nel 2003. Il repertorio biografico croato attribuisce a Kohn una fotografia del campo e la data al 1943, senza indicare il giorno. In quell’anno sull’isola cambiarono più volte le condizioni in cui Elvira poteva agire. La distinzione fra il periodo di prigionia e le settimane successive è essenziale per leggere l’attribuzione.",
      "refs": [
        "campo-centropa",
        "campo-ushmm",
        "campo-hbl"
      ],
      "quote": "Non scattai fotografie durante la prigionia: sarebbe stato troppo pericoloso.",
      "quoteCredit": "Elvira Kohn a Lea Siljak, maggio 2003. Traduzione dell’atlante dal testo inglese pubblicato da Centropa."
    }
  },
  "andra-tatiana-bucci": {
    "name": "Andra e Tatiana Bucci",
    "place": "Fiume / Rijeka, Trieste e Auschwitz-Birkenau",
    "placeId": "fiume",
    "eraId": "occupazioni",
    "years": "1944–1946",
    "headline": "I nomi che la madre faceva loro ripetere",
    "teaser": "Mira Perlow riuscì più volte a raggiungere le figlie nella baracca dei bambini di Birkenau. A ciascuna chiedeva di dire il proprio nome e cognome.",
    "sections": [
      {
        "title": "La casa di Fiume",
        "text": "Andra e Tatiana vivevano a Fiume. La madre, Mira Perlow, faceva la sarta. Il padre Giovanni, cuoco di bordo, era prigioniero in Sudafrica. Nel racconto delle sorelle, Mira mostrava alle figlie la fotografia del matrimonio perché ricordassero il suo viso. Nel marzo 1944, quando furono arrestate in casa con la madre e con altri familiari, Tatiana aveva sei anni e Andra quattro.",
        "refs": [
          "bucci-europeana-bucci",
          "bucci-cdec-av-1996"
        ]
      },
      {
        "title": "Ripetere il proprio nome",
        "text": "Dopo la detenzione alla Risiera di San Sabba, la famiglia fu deportata da Trieste il 29 marzo. Ad Auschwitz-Birkenau le bambine furono separate dalla madre. Tatiana si chiamava Liliana sui documenti. Le sorelle ricordano che, quando riusciva a visitarle, Mira faceva ripetere a entrambe nome e cognome. Per le bambine il silenzio che seguì la fine delle sue visite volle dire credere di averla perduta.",
        "refs": [
          "bucci-cdec-av-1996",
          "bucci-cdec-bucci-records",
          "bucci-europeana-bucci"
        ]
      },
      {
        "title": "Ritrovarsi dopo il campo",
        "text": "Dopo la liberazione le sorelle passarono per un orfanotrofio vicino a Praga e poi per una casa di accoglienza a Lingfield, in Inghilterra. Entrambi i genitori erano sopravvissuti. Nel 1946 la famiglia si ritrovò. Cinquant’anni più tardi, a Trieste, le sorelle tornarono insieme davanti a una cinepresa sul proprio ricordo dell’arresto, delle visite di Mira e dell’incontro con i genitori.",
        "refs": [
          "bucci-cdec-av-1996",
          "bucci-europeana-bucci"
        ]
      }
    ],
    "record": {
      "title": "Due voci nell’intervista del 1996",
      "body": "L’intervista di Marcello Pezzetti, filmata da Ruggero Gabbai, distingue i ricordi delle bambine dai particolari appresi in seguito da Mira. Anche le date si possono confrontare. Le schede del CDEC indicano il 28 marzo per l’arresto a Fiume. La mostra di Europeana, basata sul libro delle sorelle, riporta il 21 marzo. Entrambe collocano l’arresto prima della deportazione da Trieste.",
      "refs": [
        "bucci-cdec-av-1996",
        "bucci-cdec-bucci-records",
        "bucci-europeana-bucci"
      ]
    }
  },
  "ottavio-missoni": {
    "name": "Ottavio Missoni",
    "place": "Zara / Zadar",
    "placeId": "zara",
    "eraId": "esodo",
    "years": "1941–1946",
    "headline": "L’ultimo Natale a Zara",
    "teaser": "Partito per il servizio militare, Ottavio Missoni passò quattro anni prigioniero in Egitto. Tornando nel 1946 ritrovò i genitori a Trieste.",
    "sections": [
      {
        "title": "Giocare a Zara",
        "text": "Prima di diventare atleta e stilista, Ottavio Missoni era un ragazzo che giocava a calcio per le strade di Zara. Da piccolo, raccontò, gli amici lo mettevano spesso in porta. Anche la scuola aveva contato nella scelta di dove abitare. La famiglia prese casa in affitto in città perché il figlio maggiore potesse studiare in italiano.",
        "refs": [
          "zara-missoni2012",
          "zara-icbsaZara"
        ]
      },
      {
        "title": "Dalla partenza al ritorno",
        "text": "Nell’intervista oggi custodita dall’Istituto centrale per i beni sonori e audiovisivi, Missoni collocò l’ultimo Natale trascorso a Zara nel 1941. Partì per il servizio militare. Combatté a El Alamein e rimase prigioniero in Egitto per quattro anni. Alla fine del 1946 raggiunse a Trieste i genitori. La guerra aveva cambiato l’indirizzo al quale poteva tornare.",
        "refs": [
          "zara-icbsaZara",
          "zara-icbsaReturn",
          "zara-icbsaBiography"
        ]
      },
      {
        "title": "Una città ricordata",
        "text": "Nel 2012 il giornalista Silvio Maranzana gli domandò delle case perdute. Nella risposta ricomparvero gli amici e un’osteria. Per Missoni la casa contava insieme alle persone che sarebbe andato a trovare uscendo in strada. La Zara che ricordava apparteneva agli anni della sua infanzia. È quella rete di rapporti che descrisse al giornalista.",
        "refs": [
          "zara-missoni2012",
          "zara-missoniArchive"
        ]
      }
    ],
    "record": {
      "title": "Due momenti nella voce di Ottavio",
      "body": "L’archivio sonoro consente di seguire due momenti del racconto. Al minuto 14 Missoni ricorda l’ultimo Natale a Zara, al minuto 33 il rientro e l’incontro con i genitori. La scheda non dà la data precisa della registrazione. Nell’intervista a stampa del 2012 tornano i luoghi della sua giovinezza, questa volta sollecitati da una domanda sulla perdita della casa.",
      "refs": [
        "zara-icbsaZara",
        "zara-icbsaReturn",
        "zara-missoni2012"
      ],
      "quote": "La vera Zara non esiste più.",
      "quoteCredit": "Ottavio Missoni, intervista di Silvio Maranzana, Il Piccolo, 8 gennaio 2012."
    },
    "plateId": "missoniRace",
    "secondPlate": "missoniPortrait"
  },
  "silvio-zulle": {
    "name": "Silvio Zulle",
    "years": "1947",
    "headline": "Con la cartella verso il porto",
    "place": "Pola / Pula",
    "placeId": "pola",
    "eraId": "esodo",
    "teaser": "Silvio aveva sei anni quando lasciò Pola. Quasi mezzo secolo dopo riconobbe in una fotografia la propria cartella e la cesta del fratello.",
    "sections": [
      {
        "title": "Che cosa portò via da scuola",
        "text": "Il bambino che si vede nella fotografia degli Zulle tiene una cartella sotto il braccio. Silvio vi portò i libri di prima elementare. Nell’intervista a Lucia Bellaspiga colloca la partenza al 2 febbraio 1947. La città era ancora sotto amministrazione militare angloamericana. Il trattato di pace che l’avrebbe assegnata alla Jugoslavia fu firmato otto giorni dopo.",
        "refs": [
          "silvio",
          "treaty"
        ]
      },
      {
        "title": "Undici anni dopo un imbarco",
        "text": "Nella memoria di Silvio, il primo campo profughi è Chiavari. Di altri ricorda perfino come si ritagliava uno spazio per la propria famiglia: si tendeva una corda e vi si appendeva una coperta. Alla traversata si possono assegnare un luogo e una data. Per tornare ad avere una casa, raccontò, gli occorsero undici anni.",
        "refs": [
          "silvio"
        ]
      }
    ],
    "record": {
      "title": "La cesta rimasta in famiglia",
      "body": "Sotto la coperta, nella fotografia, è impossibile vedere chi c’è. È Silvio a dare un nome al fratellino Giancarlo. Nel 2025 la nipote Samanta mostra alla Rai la cesta custodita dagli Zulle. Si possono così seguire lo stesso oggetto e il suo ricordo attraverso due generazioni.",
      "refs": [
        "silvio",
        "rai"
      ]
    },
    "plateId": "harbor",
    "dossier": "esodo"
  },
  "nelida-milani": {
    "name": "Nelida Milani",
    "place": "Pola / Pula",
    "placeId": "pola",
    "eraId": "esodo",
    "years": "1945–1956",
    "headline": "Restare a Pola e raccontarla in italiano",
    "teaser": "Nelida continuò a frequentare la scuola italiana a Pola mentre i banchi attorno a lei si svuotavano. Da adulta ritrovò nella lingua di casa il suono della città che ricordava.",
    "sections": [
      {
        "title": "Una città che si svuota",
        "text": "Nelida Milani era nata a Pola nel 1939 e crebbe nel rione di San Policarpo. Rimase in città mentre se ne andavano parenti, vicini, compagni di classe. In un’intervista del 2011 tornò più volte sulla stessa frazione, «tre quarti», per dire quanto le pareva di avere perduto. Il suo conto teneva insieme la famiglia, la scuola e la strada di casa.",
        "refs": [
          "milani-milani2011",
          "milani-sambiChronology"
        ]
      },
      {
        "title": "Una scuola fra lingue",
        "text": "Frequentò la scuola elementare italiana a Veruda e il liceo italiano Giosuè Carducci di Pola. La cronologia curata da Mauro Sambi ricostruisce anche l’integrazione del liceo nel ginnasio croato Branko Semelić. Per una ragazza rimasta in città, i cambiamenti del dopoguerra arrivavano fin dentro le aule. L’italiano di scuola conviveva con il dialetto polese che si parlava in famiglia.",
        "refs": [
          "milani-sambiChronology",
          "milani-milani2011"
        ]
      },
      {
        "title": "Dalla vita alla scrittura",
        "text": "Diventata linguista e docente, Milani tornò nei suoi racconti alle Baracche, come veniva chiamato il quartiere dove era cresciuta. Gli stessi luoghi passano dalla biografia alla narrativa. Per leggerli conta chi racconta: in un’intervista è Milani a rispondere delle proprie esperienze, mentre in un racconto può scegliere una voce e darle ricordi di persone diverse.",
        "refs": [
          "milani-rusiEssay",
          "milani-sambiChronology"
        ]
      }
    ],
    "record": {
      "title": "L’italiano e il dialetto di Pola",
      "body": "Nel 2011 Carlo Napoli le chiese se si sentisse italiana, istriana o croata. Milani rispose di sentirsi italiana e istriana. Nello spiegarsi, nominò insieme la lingua della scuola e della scrittura e il dialetto polese che aveva sentito fin dall’infanzia. Entrambi le davano conforto. Per chi aveva continuato ad abitare a Pola, anche il suono delle parole conservava qualcosa della città da cui altri erano partiti.",
      "refs": [
        "milani-milani2011"
      ],
      "quote": "La lingua italiana è la mia area di consolazione e di conforto assieme al dialetto di Pola, lingua madre",
      "quoteCredit": "Nelida Milani, intervista di Carlo Napoli, febbraio 2011."
    }
  }
};
