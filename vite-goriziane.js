"use strict";

const sorliSources = {
  "sorli-nozze": {
    title:"Ljubka Šorli in Lojze Bratuž",by:"Marko Klavora, Goriški muzej",date:"Dicembre 2025, con un estratto radiofonico del 1975",
    origin:"La pagina del museo raccoglie la fotografia delle nozze a Tolmino, i nomi delle persone ritratte e un passaggio dell’intervista concessa da Ljubka a Marija Češčut per Radio Trst A.",
    url:"https://goriskimuzej.si/items/65",link:"Apri la fotografia delle nozze e il ricordo di Ljubka"
  },
  "sorli-attacco": {
    title:"Dali so mu piti črno olje",by:"Tadeja Tominšek Čehulić, Archivio della Repubblica di Slovenia",date:"1 novembre 2020",
    origin:"La curatrice ricostruisce l’aggressione avvenuta dopo la messa a Podgora e presenta le carte con cui la Questura organizzò la sorveglianza del funerale e della tomba.",
    url:"https://www.gov.si/novice/2020-11-01-dali-so-mu-piti-crno-olje/",link:"Leggi la ricostruzione dell’Archivio della Repubblica di Slovenia",
    alternate:{url:"https://www.gov.si/en/news/2020-11-01-they-made-him-drink-black-oil/",label:"Edizione inglese e documenti originali"}
  },
  "sorli-ufficio": {
    title:"Il rapporto al questore di Gorizia sul funerale di Lojze Bratuž",by:"Regia Questura di Gorizia, vicequestore",date:"19 febbraio 1937",
    origin:"Archivio della Repubblica di Slovenia, fondo SI AS 1829 delle Regie Questure di Trieste e Gorizia. La prima pagina del PDF riproduce il rapporto, unità 1047. Seguono le carte predisposte per sorvegliare il funerale.",
    url:"https://www.gov.si/assets/organi-v-sestavi/Arhiv-RS/Arhivalija-meseca-/2020/November-2020/Arhivalija-meseca-novembra.pdf#page=1",link:"Leggi il rapporto originale in italiano (PDF)",
    alternate:{url:"https://www.gov.si/en/news/2020-11-01-they-made-him-drink-black-oil/",label:"Descrizione archivistica e immagini dei documenti"}
  },
  "sorli-famiglia": {
    title:"Goriška rodbina Bratuž Šorli",by:"Ivanka Uršič e Jure Gregorčič, Pokrajinski arhiv v Novi Gorici",date:"Mostra del 2025, pannelli 10 e 11",
    origin:"Il pannello 10 accosta tre documenti del fondo di famiglia PANG 1264. Sono la cartolina del 5 maggio 1943 (unità 6), il certificato del corso per insegnanti (unità 5) e la nomina alla scuola Simon Gregorčič (unità 7). Nel pannello successivo compaiono le fotografie della scuola e il saluto di genitori e alunni.",
    url:"https://www.pa-ng.si/wp-content/uploads/2026/02/Bratuz_Sorli_panoji.pdf#page=10",link:"Guarda la cartolina e le carte della scuola (PDF, p. 10)"
  },
  "sorli-biografia": {
    title:"Šorli, Ljubka, por. Bratuž",by:"Tomaž Pavšič, Primorski slovenski biografski leksikon",date:"1989, fascicolo 15, pp. 567–570",
    origin:"La voce, resa disponibile dall’Accademia slovena delle scienze e delle arti, ricostruisce l’arresto del 1943, la carriera di insegnante e l’opera poetica.",
    url:"https://www.slovenska-biografija.si/oseba/sbi662413/#primorski-slovenski-biografski-leksikon",link:"Leggi la biografia di Ljubka Šorli"
  },
  "sorli-1957": {
    title:"Šorli, Ljubka (1910–1993)",by:"Marijan Brecelj, Slovenski biografski leksikon",date:"1971, edizione originale",
    origin:"Brecelj identifica il libro pubblicato a Gorizia nel 1957 e ne descrive la forma di corona di sonetti con un acrostico. La voce si trova accanto alle voci biografiche più recenti.",
    url:"https://www.slovenska-biografija.si/oseba/sbi662413/#slovenski-biografski-leksikon",link:"Consulta la voce sulle poesie e sulle prime edizioni"
  }
};
Object.assign(sources,sorliSources);
Object.assign(storySources,sorliSources);

people["ljubka-sorli"] = {
  name:"Ljubka Šorli",years:"1910–1993",place:"Tolmino / Tolmin e Gorizia / Gorica",placeId:"gorizia",eraId:"fascismo",
  headline:"Un canto di nozze e un rapporto di polizia",
  teaser:"Nel 1975 Ljubka Šorli ricordava ancora la canzone che il coro aveva intonato per le sue nozze. Fra quel giorno e l’intervista erano passati l’assassinio del marito, la prigionia e trent’anni di scuola. Le sue poesie e le carte di famiglia conservano le tracce di quel mondo sloveno fra Tolmino e Gorizia.",
  sections:[
    {title:"Le voci dalla cantoria",text:"A Tolmino, nel settembre 1933, Ljubka sposò il compositore e direttore di coro Lojze Bratuž. Vinko Vodopivec aveva scritto un canto per le nozze. Lo eseguì il tenore Jožko Bratuž, accompagnato all’organo da Emil Komel. Quarantadue anni dopo Ljubka disse alla radio che il momento più commovente era venuto dalla cantoria, quando il coro di Tolmino aveva intonato una canzone cara a entrambi. Nel gruppo fotografato quel giorno compare anche Željka Simčič, cugina di Lojze.",refs:["sorli-nozze"]},
    {title:"La lingua di una preghiera",text:"La domenica del 27 dicembre 1936 il coro di Lojze cantò in sloveno durante la messa a Podgora, presso Gorizia. Dopo la messa un gruppo di fascisti aggredì e avvelenò il direttore. Lojze morì il 16 febbraio 1937. Al funerale la polizia contò i partecipanti, prese nota della lingua in cui pregavano e registrò le targhe delle automobili. Su quel foglio il marito di Ljubka è chiamato con il nome italianizzato Luigi Bertossi.",refs:["sorli-attacco","sorli-ufficio","sorli-nozze","sorli-biografia"]},
    {title:"La cartolina indirizzata a Željka",text:"Il 5 maggio 1943 Ljubka scrisse a Željka Simčič a Gorizia. Era detenuta a Zdravščina, vicino a Sagrado, dopo l’arresto e gli interrogatori a Trieste. Durante la sua prigionia i due figli rimasero con i parenti del marito. La cartolina conservata nell’archivio della famiglia fa ritrovare, dieci anni dopo le nozze, due donne che avevano posato per la stessa fotografia.",refs:["sorli-famiglia","sorli-nozze","sorli-biografia"]},
    {title:"Dalla cattedra ai sonetti",text:"Nell’agosto 1944 Ljubka frequentò a Tolmino un corso per insegnanti. Il 30 ottobre ricevette una nomina temporanea alla scuola Simon Gregorčič. Dal 1948 insegnò nei paesi del Goriziano. Nel 1957 pubblicò a proprie spese a Gorizia Venec spominčic možu na grob, una corona di sonetti dedicata al marito. Fra le carte rimaste c’è anche il saluto che le rivolsero genitori e alunni il 7 giugno 1975, alla fine della sua carriera.",refs:["sorli-famiglia","sorli-1957","sorli-biografia"]}
  ],
  record:{title:"Che cosa interessava al vicequestore?",quote:"il Padre Nostro, in lingua slovena",quoteCredit:"Regia Questura di Gorizia, rapporto al questore, 19 febbraio 1937. Trascrizione di un passo dell’originale.",
    body:"Il rapporto precisa che sei congiunti della vedova erano venuti da Tolmino per portare a spalla la bara. Elenca il colore dei nastri delle corone e segnala che erano privi di scritte. Gli ordini impartiti prima della sepoltura e il rapporto inviato dopo documentano la sorveglianza che la Questura esercitò anche sul lutto della famiglia. Il ricordo delle nozze consegnato da Ljubka alla radio permette di ascoltare che cosa significassero, per la famiglia, quelle stesse voci riunite in una chiesa.",
    refs:["sorli-ufficio","sorli-attacco","sorli-nozze"]},
  pair:"marica-nadlisek-bartol"
};
