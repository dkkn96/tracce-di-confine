"use strict";

Object.assign(sources, {
  "stgg-1867-gazzetta": {
    title:"Il Staatsgrundgesetz sui diritti dei cittadini",
    by:"Reichs-Gesetz-Blatt für das Kaiserthum Österreich · foglio 61, n. 142/1867",
    date:"21 dicembre 1867 · pp. 394–396 · promulgato il 22 dicembre",
    origin:"Il n. 142 del foglio 61 inizia a p. 394 e termina a p. 396. Quest’ultima pagina reca l’intestazione dello stesso numero e contiene gli articoli 15–20, compreso l’art. 19 sulle «Volksstämme», le lingue e l’istruzione. La scheda Commons identifica entrambe le immagini come scansioni del documento storico e come pubblico dominio secondo il diritto austriaco (§ 7 UrhG); non indica la biblioteca che conserva l’esemplare. Il RIS conferma titolo, numero, date e pagina iniziale.",
    url:"https://www.ris.bka.gv.at/Dokument.wxe?Abfrage=BgblAlt&Dokumentnummer=rgb1867_0142_00394",
    link:"Consulta il record ufficiale nel RIS",
    alternate:{url:"https://commons.wikimedia.org/wiki/File:Reichsgesetzblatt_(Austria)_1867_0396.jpg",label:"Consulta la scansione dell’art. 19 su Wikimedia Commons"}
  }
});

plates.stgg1867Article19Page = {
  title:"L’articolo 19 sulle lingue e le nazionalità",
  src:"assets/stgg-1867-p396.webp",
  previewSrc:"assets/stgg-1867-p396-750.webp",
  previewWidth:750,
  width:2336,
  height:3231,
  sourceId:"stgg-1867-gazzetta",
  alt:"Pagina 396 del n. 142/1867: l’articolo 19 tutela le lingue e le nazionalità dei gruppi che abitano la monarchia.",
  caption:"L’art. 19 usa il termine «Volksstämme» e riconosce a ogni gruppo un diritto inalienabile alla conservazione della propria nazionalità e lingua; nelle regioni plurilingui prevede istruzione nella propria lingua senza coercizione ad apprendere un’altra lingua del territorio.",
  credit:"Reichs-Gesetz-Blatt für das Kaiserthum Österreich, n. 142/1867, p. 396 · scansione: Wikimedia Commons",
  url:"https://commons.wikimedia.org/wiki/File:Reichsgesetzblatt_(Austria)_1867_0396.jpg",
  license:{label:"Pubblico dominio secondo il diritto austriaco · § 7 UrhG",url:"https://www.ris.bka.gv.at/Dokument.wxe?Abfrage=Bundesnormen&Dokumentnummer=NOR12024408"}
};

plates.stgg1867Page394 = {
  title:"L’inizio della legge fondamentale del 1867",
  src:"assets/stgg-1867-p394.webp",
  previewSrc:"assets/stgg-1867-p394-750.webp",
  previewWidth:750,
  width:2336,
  height:3227,
  sourceId:"stgg-1867-gazzetta",
  alt:"Pagina 394 del Reichs-Gesetz-Blatt: in alto termina un atto precedente; nella metà inferiore iniziano il n. 142, i territori d’applicazione della legge e i primi quattro articoli.",
  caption:"La p. 394 si apre con la conclusione dell’atto precedente; nella metà inferiore comincia il n. 142. L’intestazione della legge nomina i territori della monarchia, compresi Istria, Gorizia, Gradisca e Trieste; seguono gli articoli 1–4.",
  credit:"Reichs-Gesetz-Blatt für das Kaiserthum Österreich, n. 142/1867, p. 394 · scansione: Wikimedia Commons",
  url:"https://commons.wikimedia.org/wiki/File:Reichsgesetzblatt_(Austria)_1867_0394.jpg",
  license:{label:"Pubblico dominio secondo il diritto austriaco · § 7 UrhG",url:"https://www.ris.bka.gv.at/Dokument.wxe?Abfrage=Bundesnormen&Dokumentnummer=NOR12024408"}
};

const stampaDocumentEntries = [
  {
    id:"stgg-1867-gazzetta-142",
    title:"Le lingue dei gruppi nazionali nella legge del 1867",
    date:"21 dicembre 1867 · promulgazione 22 dicembre",
    plates:["stgg1867Article19Page","stgg1867Page394"],
    viewLabels:["Articolo 19 · p. 396","Inizio della legge · p. 394"],
    sourceId:"stgg-1867-gazzetta",
    topic:"Atti e lettere",
    note:"La prima vista, p. 396, presenta gli articoli 15–20 del n. 142. Nell’art. 19 la parola tedesca «Volksstämme» indica i gruppi nazionali: il testo afferma la loro parità e tutela il diritto di ciascuno a conservare e coltivare lingua e nazionalità; prevede inoltre strumenti d’istruzione nella propria lingua senza imporre l’apprendimento di una seconda lingua locale. La seconda vista, p. 394, mostra l’avvio della legge e l’elenco dei territori, tra cui Istria, Gorizia, Gradisca e Trieste.",
    related:[{href:"studi/index.html#lingue",label:"Le lingue dell’impero"}],
    rightsNote:"Legge ufficiale di pubblico dominio secondo la scheda Commons e § 7 della legge austriaca sul diritto d’autore. Le due scansioni sono attribuite alle rispettive pagine Commons; i derivati WebP conservano il contenuto integrale."
  }
];
