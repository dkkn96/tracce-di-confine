"use strict";

Object.assign(sources, {
  "vivoda-sergio": {
    title:"Vergarolla, 18 agosto 1946. Il ricordo di Sergio",
    by:"Lino Vivoda, L’esodo di Pola · riproduzione digitale Istrianet",
    date:"1989 · sezione «Sergio»",
    origin:"L’autore aveva quindici anni nel 1946. Nel capitolo dedica al fratello una sezione in prima persona. Istrianet ripubblica il testo per cortesia de L’Arena di Pola.",
    url:"https://www.istrianet.org/istria/people/diaries/vivoda/vergarolla.htm#:~:text=Mio%20fratello%20Sergio",link:"Leggi il ricordo del fratello"
  },
  "vivoda-registro": {
    title:"Il registro delle sepolture del cimitero civile di Pola, voce 152",
    by:"Tea Čonč, Povijest u nastavi, VII, n. 14",
    date:"2009, p. 162 · p. 30 del PDF",
    origin:"Nello studio croato su Vergarolla, la tabella trascrive i dati dell’ottavo registro delle sepolture e li confronta con la stampa del tempo. Alla riga di Sergio compaiono i nomi dei genitori, l’indirizzo e l’ora della sepoltura.",
    url:"https://hrcak.srce.hr/en/file/122728#page=30",link:"Vai alla voce 152 della tabella"
  },
  "vivoda-padrini": {
    title:"Maria Novak e Francesco Toniolo nelle fonti del 1946",by:"Tea Čonč, Povijest u nastavi, VII, n. 14",
    date:"2009, p. 164 · tabella 2",origin:"La storica confronta i nomi pubblicati sui giornali con le informazioni sui cimiteri di Pola. Distingue le sepolture accertate da quelle ipotizzate in base alle notizie di stampa.",
    url:"https://hrcak.srce.hr/en/file/122728#page=32",link:"Leggi la tabella e la nota sul cimitero militare"
  },
  "vivoda-arena-elenco": {
    title:"Le vittime di Vergarolla",by:"L’Arena di Pola, dall’elenco pubblicato da Lino Vivoda",
    date:"30 agosto 2009, p. 2",origin:"Il giornale ripubblica dal volume di Vivoda i nomi e le età delle vittime. In fondo all’elenco compaiono i padrini di Sergio. La scheda dell’archivio rimanda alla scansione integrale.",
    url:"https://arenadipola.com/articoli/6604",link:"Consulta la scheda e la scansione del giornale"
  },
  "vivoda-decreto": {
    title:"Elenco degli insigniti, allegato al D.P.R. del 30 novembre 2012",
    by:"Presidente della Repubblica · copia pubblicata dalla Presidenza del Consiglio dei ministri",
    date:"30 novembre 2012, p. 4 dell’elenco · p. 5 del PDF",
    origin:"Nella riga dedicata ai Vivoda, Lino figura nella colonna degli insigniti e Sergio in quella delle vittime. La colonna centrale registra il legame di parentela.",
    url:"https://www.governo.it/sites/governo.it/files/documenti/documenti/Presidenza/DICA/Attivita/Foibe/Decreti/DPR_20121130.pdf#page=5",link:"Apri la pagina intera del decreto"
  },
  "vivoda-quirinale": {
    title:"Giorno del Ricordo, elenco degli insigniti e rispettive motivazioni",
    by:"Archivio storico della Presidenza della Repubblica · diario della presidenza Napolitano",
    date:"11 febbraio 2013, allegato 1, p. 6 del PDF",
    origin:"Il programma della cerimonia al Quirinale riporta il nome del fratello insignito, l’età di Sergio e il luogo della sua morte.",
    url:"https://archivio.quirinale.it/diari-pdf/NapolitanoDiap2013_020.pdf#page=6",link:"Leggi la motivazione nell’archivio del Quirinale"
  },
  "vivoda-esodo": {
    title:"Lino Vivoda, testimone dell’esodo",
    by:"Lorenzo Salimbeni, Associazione Nazionale Venezia Giulia e Dalmazia",
    date:"4 luglio 2022",
    origin:"Nel ricordare il proprio consigliere, l’associazione ricostruisce il viaggio da Pola alla Spezia e indica i titoli degli scritti in cui Vivoda tornò su entrambe le città.",
    url:"https://www.anvgd.it/lanvgd-in-lutto-per-la-scomparsa-di-lino-vivoda-testimone-dellesodo/",link:"Segui il viaggio e consulta le opere"
  },
  "vivoda-rovigno": {
    title:"L’intervento di Lino Vivoda all’incontro con Guido Rumici",
    by:"Lino Vivoda · registrazione pubblicata da Bruno Cherin",
    date:"Rovigno, settembre 2014 · pubblicazione gennaio 2015",
    origin:"Al 57° raduno della Famìa Ruvignisa, Vivoda prese la parola per ricordare Vergarolla. La registrazione dura circa sette minuti e mezzo.",
    url:"https://www.youtube.com/watch?v=rmlI4MpxCsw",link:"Ascolta l’intervento integrale",
    player:{title:"La voce di Lino Vivoda a Rovigno",credit:"Incontro con Guido Rumici · canale di Bruno Cherin · circa 7 minuti e mezzo",url:"https://www.youtube-nocookie.com/embed/rmlI4MpxCsw?playsinline=1&rel=0"}
  }
});

plates.vivodaRow = {
  title:"Lino e Sergio nell’elenco del 2012",src:"assets/vivoda-decreto-particolare.webp",width:1570,height:433,sourceId:"vivoda-decreto",
  alt:"Al centro del ritaglio le tre colonne riportano «VIVODA LINO», «FRATELLO» e «VIVODA SERGIO».",
  caption:"La riga dei Vivoda nell’elenco allegato al decreto del 30 novembre 2012. A sinistra compare chi riceve il riconoscimento, a destra la vittima.",
  credit:"Presidenza del Consiglio dei ministri · D.P.R. 30 novembre 2012 · particolare di p. 4 dell’elenco",url:sources["vivoda-decreto"].url,
  license:{label:"Testo di atto ufficiale · art. 5, legge 633/1941",url:"https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1941-04-22;633~art5"}
};
plates.vivodaPage = {
  ...plates.vivodaRow,title:"La pagina completa dell’elenco",src:"assets/vivoda-decreto-p4.webp",width:1273,height:1800,
  alt:"Pagina 4 dell’elenco degli insigniti con le intestazioni delle tre colonne. La riga dei Vivoda è la nona.",
  caption:"Pagina 4 dell’elenco. Le intestazioni spiegano come leggere i nomi di ogni famiglia.",
  credit:"Presidenza del Consiglio dei ministri · D.P.R. 30 novembre 2012 · p. 4 dell’elenco, integrale"
};
plates.vivodaArena = {
  title:"La colonna con i nomi dei padrini",src:"assets/vivoda-arena-2009.webp",width:647,height:600,sourceId:"vivoda-arena-elenco",
  alt:"Ritaglio della seconda pagina dell’Arena di Pola. Nelle righe finali dell’elenco compaiono Francesco Toniolo, Maria Novak in Toniolo e Sergio Vivoda.",
  caption:"Il giornale riprese nel 2009 l’elenco del libro di Lino. Il riconoscimento del legame fra i tre nomi viene dal racconto dello stesso Lino.",
  credit:"L’Arena di Pola · 30 agosto 2009, p. 2 · ritaglio della colonna «Le vittime di Vergarolla»",url:sources["vivoda-arena-elenco"].url,
  license:{label:"CC BY 4.0",url:"https://creativecommons.org/licenses/by/4.0/"}
};

people["lino-sergio-vivoda"] = {
  publishedOn:"2026-12-01",
  name:"Lino e Sergio Vivoda",years:"Pola 1946 · La Spezia 1947",place:"Pola / Pula e La Spezia",placeId:"pola",eraId:"esodo",
  headline:"L’ultima passeggiata in clivo San Francesco",
  teaser:"Il sabato prima delle gare di nuoto a Vergarolla, due fratelli uscirono insieme. Lino era diretto al cinema. Sergio, otto anni, andava a dormire dai padrini. Per strada incontrarono Carlo e Renzo Micheletti. Fu l’ultima volta che Lino vide vivi i tre bambini.",
  sections:[
    {title:"Un compagno di scuola",text:"Sergio frequentava la Dante Alighieri di Pola. Uno dei figli del chirurgo Geppino Micheletti era suo compagno di classe. Il 17 agosto 1946, quando li incontrò in clivo San Francesco, Sergio raccontò ai due bambini che l’indomani avrebbe passato la giornata al mare. Lo avrebbero portato a Vergarolla i suoi padrini di battesimo, Francesco Toniolo e sua moglie, che Lino ricorda come Mery. Un tempo abitavano al piano di sotto. Lino conservò quel ricordo e lo mise per iscritto più di quarant’anni dopo.",refs:["vivoda-sergio","micheletti_arena_1956"]},
    {title:"La domenica, fra casa e ospedale",text:"Quel pomeriggio Lino rimase a casa a leggere Vent’anni dopo di Alexandre Dumas. All’esplosione corse al Castello. Vide il fumo e partì con suo padre alla ricerca dei familiari. Trovarono la cugina a Stoia, su un’altra spiaggia. Di Sergio ebbero notizia grazie a Nora Oberdorfer, un’infermiera amica di famiglia che lo aveva riconosciuto all’ospedale. Morirono anche i suoi padrini. Nel registro del cimitero civile la sepoltura di Sergio è annotata il 20 agosto, alle cinque del pomeriggio.",refs:["vivoda-sergio","vivoda-registro"]},
    {title:"Francesco e Maria, i padrini di Sergio",text:"Per Lino erano i «santoli» di Sergio. Nel descrivere i funerali dà a Mery il suo nome per esteso, Maria Novak in Toniolo. Nella tabella compilata da Tea Čonč, Maria è nata a Vienna nel 1898. Per lei e per Francesco risulta lo stesso indirizzo a Pola, in via Sergia. Maria aveva quarantotto anni, Francesco quarantacinque. La ricerca incontra qui un limite preciso. Per i due coniugi la storica dispone delle notizie di stampa e indica come presunta la sepoltura nel cimitero militare. Per Sergio ha invece potuto leggere la registrazione nel cimitero civile.",refs:["vivoda-sergio","vivoda-padrini","vivoda-arena-elenco","vivoda-registro"]},
    {title:"Dalla nave al campo della Spezia",text:"Nei primi mesi del 1947 Lino lasciò Pola a bordo della motonave Toscana. Sbarcò ad Ancona e proseguì in treno fino alla Spezia. Visse nel campo profughi allestito nella caserma Ugo Botti. Tornò su entrambi i luoghi da adulto. Nel 1989 pubblicò il libro su Pola da cui proviene il ritratto di Sergio. Nel 1998 dedicò un volume al campo. A Rovigno, nel settembre 2014, raccontò ancora Vergarolla davanti agli esuli riuniti per il raduno della Famìa Ruvignisa.",refs:["vivoda-esodo","vivoda-sergio","vivoda-rovigno"]}
  ],
  record:{title:"Il nome di Sergio in due elenchi",body:"La storica Tea Čonč ha rintracciato Sergio alla voce 152 del registro delle sepolture. Accanto al nome figurano i genitori Riccardo e Francesca Scubla, la nascita a Pola il 23 maggio 1938 e l’indirizzo di via Castropola. Nel decreto italiano del 2012 ricompare suo fratello. È Lino a ricevere il riconoscimento in memoria di Sergio. Fra il registro dell’agosto 1946 e la cerimonia al Quirinale dell’11 febbraio 2013 erano passati più di sessantasei anni.",refs:["vivoda-registro","vivoda-decreto","vivoda-quirinale"]},
  plateId:"vivodaRow",secondPlate:"vivodaArena",playerSource:"vivoda-rovigno",pair:"geppino-micheletti"
};

Object.assign(sources, {
  "sirotti-intervista": {
    title:"Bruna Sirotti, intervista sulla vita a Campagnuzza",by:"Diego Kuzmin e Francesca Santoro, Il villaggio dell’esule. Storia della Campagnuzza e della sua chiesa",
    date:"ANVGD Gorizia, 2007, pp. 41–42",
    origin:"Nel capitolo intitolato a Bruna Sirotti la testimone distingue il viaggio da bambina, conosciuto dai racconti familiari, dagli episodi che ricorda della vita a Gorizia. Il volume è consultabile nella copia condivisa dal coautore Diego Kuzmin.",
    url:"https://www.academia.edu/36044255/Il_villaggio_dellesule_storia_della_Campagnuzza_e_della_sua_chiesa",link:"Leggi l’intervista alle pagine 41–42"
  },
  "campagnuzza-film": {
    title:"Campagnuzza, storia del villaggio dell’esule di Gorizia",by:"Giovanni Ziberna e Valeria Baldan · ANVGD Gorizia con il Centro di Documentazione Multimediale",
    date:"2023 · 23 minuti e 47 secondi",
    origin:"Documentario prodotto dal comitato goriziano. Il testo si basa sul volume di Maria Grazia Ziberna e Francesca Santoro dedicato al quartiere. Il film è pubblicato sul canale del comitato.",
    url:"https://www.youtube.com/watch?v=qqaFlbUe6Ag",link:"Guarda il documentario sul canale del produttore",
    alternate:{url:"https://www.anvgd.it/campagnuzza-storia-del-villaggio-dellesule-di-gorizia/",label:"La scheda del documentario"},
    player:{title:"Campagnuzza, storia del villaggio dell’esule di Gorizia",credit:"Giovanni Ziberna e Valeria Baldan · ANVGD Gorizia e CDM · 2023",url:"https://www.youtube-nocookie.com/embed/qqaFlbUe6Ag?playsinline=1&rel=0"}
  },
  "sirotti-radio": {
    title:"Sconfinamenti. Il villaggio dell’esule di Gorizia",by:"Massimo Gobessi, L’Ora della Venezia Giulia · RAI Friuli Venezia Giulia",
    date:"25 marzo 2023",
    origin:"Puntata dedicata al documentario, con Brunetta Sirotti fra gli ospiti annunciati. L’ANVGD la presenta come residente del villaggio ed ex segretaria di redazione de L’Arena di Pola. RaiPlay Sound può richiedere l’accesso per l’ascolto.",
    url:"https://www.raiplaysound.it/audio/2023/03/LORA-DELLA-VENEZIA-GIULIA-del-25032023-1cd16a0f-1b11-4121-846a-5214f54b8b9d.html",link:"Apri la puntata nell’archivio RAI",
    alternate:{url:"https://www.anvgd.it/la-trasmissione-sconfinamenti-presenta-il-documentario-sul-quartiere-campagnuzza/",label:"Il programma e i nomi degli ospiti"}
  },
  "sirotti-arena": {
    title:"Nozze Sirotti–Salatei",by:"L’Arena di Pola · cronaca familiare",date:"19 luglio 1980",
    origin:"Nel dare notizia del matrimonio di Gianni, la redazione nomina sua sorella Brunetta, la propria segretaria, e i genitori Guido ed Emilia Sferco, entrambi profughi da Pisino.",
    url:"https://arenadipola.com/ricerca?videata=5023",link:"Leggi la notizia nell’archivio de L’Arena"
  },
  "campagnuzza-cronache": {
    title:"1947–1969. Don Luciano Manzin racconta il Villaggio dell’Esule",by:"Christian Massaro, Borc San Roc, n. 29",
    date:"2017, pp. 20–25",
    origin:"Massaro trascrive passi dal primo tomo delle cronache della parrocchia. In nota precisa di avere consultato una copia anastatica del manoscritto conservato nell’archivio parrocchiale. Accanto alle citazioni si trovano fotografie della cappella e del cantiere.",
    url:"https://www.cataledit.it/pbfl/borcsanroc.it/editoria/articoli/20210930_213510_id_52.pdf",link:"Leggi le cronache nell’edizione di Massaro",
    alternate:{url:"https://www.cataledit.it/pbfl/borcsanroc.it/editoria/articoli/20210930_213510_id_52.pdf#page=3",label:"Vai al racconto della cappella provvisoria"}
  },
  "campagnuzza-atto": {
    title:"Riconoscimento civile della parrocchia della Madonna della Misericordia",by:"D.P.R. 21 marzo 1956, n. 339 · Gazzetta Ufficiale della Repubblica Italiana",
    date:"8 maggio 1956, n. 112, p. 1602 · p. 4 del PDF",
    origin:"Il decreto identifica la zona di Campagnuzza e richiama sia l’atto diocesano del 20 giugno 1954 sia la sua integrazione dell’8 novembre 1955. È conservato nella raccolta digitale della Gazzetta Ufficiale.",
    url:"https://www.gazzettaufficiale.it/eli/gu/1956/05/08/112/sg/pdf#page=4",link:"Apri la pagina della Gazzetta Ufficiale"
  },
  "manzin-arena": {
    title:"Festeggiato a Gorizia il XXV di sacerdozio",by:"L’Arena di Pola, n. 1392, p. 4",date:"1° ottobre 1963",
    origin:"La cronaca del venticinquesimo anniversario presenta don Luciano Manzin come parroco della Madonna della Misericordia a Campagnuzza e rievoca gli studi nei seminari di Capodistria e Gorizia.",
    url:"https://arenadipola.com/articoli/cerca?numero=1392&pagina=4",link:"Consulta la pagina del 1963"
  },
  "campagnuzza-cartolina": {
    title:"Gorizia, Campagnuzza, Villaggio dell’esule",by:"Fondazione Cassa di Risparmio di Gorizia · collezione Mischou, inventario 02979",
    date:"Edizione della cartolina, circa 1969",
    origin:"La scheda di catalogo descrive una veduta in cui si riconosce la chiesa della Madonna della Misericordia. La presenza dell’edificio aiuta a datare l’immagine.",
    url:"https://www.fondazionecarigo.it/it/22453/002733",link:"Guarda la cartolina nella collezione Mischou"
  },
  "campagnuzza-piazza": {
    title:"Piazza Fiume a Campagnuzza",by:"Erardo Galbi · Wikimedia Commons",date:"26 dicembre 2024",
    origin:"L’autore ha pubblicato una fotografia della piazza nel quartiere goriziano. La data dello scatto e la licenza sono indicate nella scheda dell’immagine.",
    url:"https://commons.wikimedia.org/wiki/File:Re%C5%A1ki_trg_Piazza_Fiume_Reka_(Rojce_Campagnuzza_GO).jpg",link:"Consulta la fotografia e i dati dell’autore"
  }
});

plates.campagnuzzaSquare = {
  title:"Piazza Fiume a Campagnuzza",src:"assets/campagnuzza-piazza-fiume.webp",previewSrc:"assets/campagnuzza-piazza-fiume-750.webp",width:1600,height:1200,sourceId:"campagnuzza-piazza",
  alt:"Un sentiero attraversa il prato alberato della piazza. Case basse a due piani si affacciano sui lati.",
  caption:"Piazza Fiume nel dicembre 2024. È il quartiere dove Brunetta Sirotti crebbe a partire dal 1950. La fotografia mostra come si presenta la piazza molti decenni dopo.",
  credit:"Erardo Galbi · Wikimedia Commons · fotografia integrale ridimensionata",url:sources["campagnuzza-piazza"].url,
  license:{label:"CC BY-SA 4.0",url:"https://creativecommons.org/licenses/by-sa/4.0/"}
};
plates.campagnuzzaDecree = {
  title:"Il decreto sulla parrocchia di Campagnuzza",src:"assets/campagnuzza-gazzetta-1956.webp",width:1082,height:875,sourceId:"campagnuzza-atto",
  alt:"Il decreto n. 339 nomina la Madonna della Misericordia in zona Campagnuzza e indica le date dei due atti diocesani.",
  caption:"La parrocchia ebbe il riconoscimento civile nel marzo del 1956. Mancavano ancora tre anni alla posa della prima pietra della nuova chiesa.",
  credit:"Gazzetta Ufficiale, 8 maggio 1956, n. 112, p. 1602 · ritaglio dal PDF ufficiale. Riproduzione non autentica e gratuita",url:sources["campagnuzza-atto"].url,
  license:{label:"Condizioni della Gazzetta Ufficiale",url:"https://www.gazzettaufficiale.it/"}
};

people["brunetta-sirotti"] = {
  publishedOn:"2026-12-01",
  name:"Brunetta Sirotti",years:"Campagnuzza 1950 · Testimonianze 2007–2023",place:"Pisino / Pazin e Gorizia / Gorica",placeId:"gorizia",otherPlaceIds:["pisino"],eraId:"esodo",
  headline:"Dalla soffitta di corso Verdi alla casa con l’orto",
  teaser:"Prima del trasloco la madre di Brunetta andava ad aprire le finestre di una casa in cui la famiglia ancora non abitava. Era l’alloggio assegnato ai Sirotti nel nuovo villaggio di Campagnuzza. Nel maggio del 1950 vi si trasferirono.",
  sections:[
    {title:"Tredici mesi all’arrivo",text:"I Sirotti venivano da Pisino, nell’interno dell’Istria. Brunetta aveva tredici mesi quando arrivò a Gorizia. Nell’intervista pubblicata nel 2007 spiegò di avere pochi ricordi di quel viaggio. Suo padre Guido faceva l’idraulico. In attesa di una sistemazione stabile, lui e la moglie Emilia Sferco vissero con la bambina in una soffitta sopra il bar Principe, in corso Verdi. Altri parenti rimasero a Pisino. Brunetta sarebbe tornata a trovarli.",refs:["sirotti-intervista","sirotti-arena"]},
    {title:"Una chiave in febbraio, il trasloco in maggio",text:"Il 19 febbraio 1950, a Campagnuzza, una cerimonia pubblica accompagnò la consegna delle chiavi. Nel suo quaderno il sacerdote Luciano Manzin contò ottantotto alloggi. I Sirotti aspettarono maggio prima di lasciare la soffitta. Per Brunetta la casa nuova voleva dire poter tenere un orto. Ricordava le elementari nel quartiere e, dopo le lezioni, i giochi nei campi con gli altri bambini. La data dell’inaugurazione e quella in cui lei cominciò ad abitarci raccontano due momenti del villaggio.",refs:["sirotti-intervista","campagnuzza-cronache"]},
    {title:"I negozi che davano un nome alle strade",text:"Nel racconto di Brunetta compaiono i negozianti che vedeva ogni giorno. Caterina Decleva e sua madre tenevano il forno. Carlo Agostinis vendeva alimentari. La vicinanza fra famiglie che avevano lasciato paesi diversi dell’Istria prese la forma di piccole abitudini, come comprare il pane o andare insieme a scuola. Brunetta cominciò a collaborare con L’Arena di Pola nel 1968. Da segretaria di redazione incontrò per decenni altri esuli, le cui storie arrivavano sulle pagine del settimanale.",refs:["sirotti-intervista","sirotti-radio"]}
  ],
  record:{title:"Bruna nel libro, Brunetta alla radio",body:"Nel libro del 2007 l’intervista porta il nome di Bruna Sirotti. Il giornale in cui lavorava la chiama Brunetta, lo stesso nome con cui è presentata fra gli ospiti della puntata radiofonica del 2023. Nel libro si può seguire il suo racconto, dalla soffitta alle botteghe. Nel film di Giovanni Ziberna e Valeria Baldan il punto di osservazione si allarga alle famiglie del quartiere e al collegio Fabio Filzi.",refs:["sirotti-intervista","sirotti-arena","sirotti-radio","campagnuzza-film"]},
  plateId:"campagnuzzaSquare",playerSource:"campagnuzza-film",pair:"luciano-manzin"
};

people["luciano-manzin"] = {
  publishedOn:"2026-12-01",
  name:"Luciano Manzin",years:"1911–1969",place:"Pola / Pula e Gorizia / Gorica",placeId:"gorizia",otherPlaceIds:["pola"],eraId:"esodo",
  headline:"La parrocchia che esisteva prima della sua chiesa",
  teaser:"Nella primavera del 1951 a Campagnuzza si poteva già battezzare un bambino e celebrare un matrimonio. La chiesa che oggi si vede nel quartiere era ancora da costruire. Don Luciano Manzin annotò nel quaderno parrocchiale come gli abitanti avevano adattato un vecchio edificio per riunirsi.",
  sections:[
    {title:"La cappella fra le case nuove",text:"Manzin aveva studiato nei seminari di Capodistria e Gorizia. Fu vicario cooperatore nel duomo di Pola. Christian Massaro ne ricostruisce il percorso attraverso Rovigo e Udine fino a Gorizia. Quando le prime famiglie presero possesso delle case di Campagnuzza, Manzin si rivolse al sindaco Ferruccio Bernardis per poter sistemare una baracca. La cappella provvisoria fu benedetta il 22 aprile 1951. Il suo quaderno registra il primo battesimo il 1° giugno e il primo matrimonio due settimane dopo.",refs:["manzin-arena","campagnuzza-cronache"]},
    {title:"La statua arrivata da Pola",text:"Una piccola Madonna di legno era appartenuta alla chiesa della Misericordia di Pola. Manzin annotò il nome di chi l’aveva portata via, Giulio Bella, già sacrestano della cattedrale. Nel suo racconto la statua viaggiò sulla nave Saturnia e passò per più campi profughi prima di arrivare alla cappella. Nel febbraio 1952 un altro gesto legò il quartiere all’Istria. Alla festa di san Biagio parteciparono sacerdoti provenienti da Dignano e Albona. Manzin registrò che vennero anche fedeli di Gorizia.",refs:["campagnuzza-cronache"]},
    {title:"Il primo Natale nel nuovo edificio",text:"La diocesi istituì la parrocchia nel 1954. Lo Stato la riconobbe nel 1956. La prima pietra della chiesa fu benedetta soltanto nell’aprile del 1959. A Natale Manzin celebrò nell’edificio appena aperto e annotò di aver parlato della convivenza fra persone di lingue e provenienze diverse. La consacrazione solenne seguì nell’agosto del 1961. È questa chiesa che permette di datare la veduta del villaggio conservata nella collezione Mischou di Gorizia.",refs:["campagnuzza-cronache","campagnuzza-atto","campagnuzza-cartolina"]}
  ],
  record:{title:"Una seconda grafia nel quaderno",body:"Christian Massaro ha letto una copia anastatica delle cronache conservate dalla parrocchia. Nelle ultime pagine la mano di Manzin diventa meno ferma. Dal 1968 si trovano anche brevi annotazioni del cappellano Cesare Scolobig, che lo sostituiva durante i ricoveri. A Natale Manzin scrisse ai parrocchiani spiegando che non poteva essere con loro. Morì il 5 gennaio 1969. Le pagine su cui per anni aveva annotato gli inizi della comunità conservano così anche la traccia del passaggio da un parroco al successivo.",refs:["campagnuzza-cronache"]},
  plateId:"campagnuzzaDecree",pair:"brunetta-sirotti"
};

Object.assign(sources, {
  "pasquinelli-biografia": {
    title:"Maria Pasquinelli",by:"Giuseppe Parlato, Dizionario Biografico degli Italiani, vol. 81",date:"2014",
    origin:"La voce ricostruisce la formazione politica e l’insegnamento a Spalato. La voce colloca la commutazione della pena nel 1954. La prima pagina di Libertà del 22 maggio 1947 pubblicava già il comunicato alleato che la annunciava.",
    url:"https://www.treccani.it/enciclopedia/maria-pasquinelli_(Dizionario-Biografico)/",link:"Consulta la voce biografica"
  },
  "de-winton-sherborne": {
    title:"Robert William Michael de Winton",by:"Archivio della Sherborne School · necrologio in The Shirburnian",
    date:"1947 · scheda d’archivio pubblicata nel 2013",
    origin:"L’archivio della scuola britannica conserva una fotografia dell’ex allievo e trascrive il necrologio del giornale scolastico. Vi figurano il passaggio a Sandhurst, il servizio nei Gordon Highlanders e i familiari.",
    url:"https://www.flickr.com/photos/sherborneschoolarchives/9412189651",link:"Leggi il ricordo della sua scuola"
  },
  "de-winton-hansard": {
    title:"Brigadier De Winton (Murder)",by:"Regno Unito, Camera dei Comuni · Hansard, vol. 433",
    date:"18 febbraio 1947",
    origin:"All’interrogazione sull’uccisione del comandante della 13ª brigata di fanteria britannica rispose il ministro della Guerra Frederick Bellenger. Comunicò che era ancora in attesa dei risultati dell’indagine sul posto.",
    url:"https://api.parliament.uk/historic-hansard/commons/1947/feb/18/brigadier-de-winton-murder",link:"Leggi la risposta a Westminster"
  },
  "pasquinelli-processo": {
    title:"Italian Woman Kills British Brigadier",by:"Northern Advocate · conservato dalla National Library of New Zealand, Papers Past",
    date:"20 marzo 1947, p. 7",
    origin:"Il giornale pubblicò un dispaccio del 19 marzo sull’apertura del processo a Trieste. Riporta le dichiarazioni attribuite a Pasquinelli e il modo in cui l’accusa presentò i fatti.",
    url:"https://paperspast.natlib.govt.nz/newspapers/NA19470320.2.63",link:"Leggi la cronaca del processo in inglese"
  },
  "pasquinelli-commutazione": {
    title:"Commutata nell’ergastolo la condanna a morte della Pasquinelli",by:"Libertà · raccolta della Biblioteca civica Vincenzo Joppi di Udine",
    date:"22 maggio 1947, seconda edizione, p. 1",
    origin:"La prima pagina riproduce il comunicato del comando alleato che annunciò la commutazione. Permette di datare la decisione già alla primavera del 1947.",
    url:"https://manoscrittisbhu.comune.udine.it/uploads/PERIODICI/liberta/1947/liberta_19470522_seconda_edizione.pdf#page=1",link:"Leggi il comunicato sulla prima pagina"
  },
  "pasquinelli-camera": {
    title:"Interrogazione Manco e Leccisi sulla grazia a Maria Pasquinelli",by:"Camera dei deputati, III legislatura · seduta n. 369",
    date:"2 dicembre 1960, pp. 18077–18078 · da p. 7 del PDF",
    origin:"Il sottosegretario alla Giustizia Francesco Maria Dominedò rispose sull’eventualità della grazia. Riassunse il giudizio della corte militare alleata e discusse se il governo potesse proporre la grazia contro la volontà espressa dalla condannata.",
    url:"https://documenti.camera.it/_dati/leg03/lavori/stenografici/sed0369/sed0369.pdf#page=7",link:"Apri il resoconto stenografico"
  },
  "pasquinelli-presentazione": {
    title:"Tutto ciò che vidi. Parla Maria Pasquinelli",by:"Rosanna Turcinovich e Rossana Poletti · presentazione del Comitato provinciale ANVGD di Gorizia",
    date:"Libro del 2020 · registrazione pubblicata il 7 maggio 2021",
    origin:"Le autrici presentano la loro edizione delle carte di Pasquinelli. Il video si apre con un’introduzione storica di Maria Grazia Ziberna. La descrizione del canale indica circa quaranta minuti per questa prima parte.",
    url:"https://www.youtube.com/watch?v=Xvc6M0Nzuqk",link:"Guarda l’incontro con le autrici",
    alternate:{url:"https://www.librioltre.it/biblioteca/store/comersus_viewitem.asp?IDproduct=3532",label:"Il volume nel catalogo dell’editore"},
    player:{title:"Le carte di Maria Pasquinelli raccontate dalle curatrici",credit:"ANVGD Gorizia · Rosanna Turcinovich e Rossana Poletti · 7 maggio 2021",url:"https://www.youtube-nocookie.com/embed/Xvc6M0Nzuqk?playsinline=1&rel=0"}
  }
});

plates.pasquinelliChamber = {
  title:"La risposta alla Camera su Maria Pasquinelli",src:"assets/pasquinelli-camera-1960.webp",width:1012,height:660,sourceId:"pasquinelli-camera",
  alt:"Nel resoconto il sottosegretario Dominedò ricorda la condanna per omicidio premeditato e la commutazione in ergastolo.",
  caption:"Il 2 dicembre 1960 la Camera discusse se proporre la grazia. Questo brano è l’inizio della risposta del governo italiano, tredici anni dopo il processo.",
  credit:"Camera dei deputati, III legislatura, Discussioni, seduta del 2 dicembre 1960, p. 18077 · particolare",url:sources["pasquinelli-camera"].url,
  license:{label:"Testo di atto ufficiale · art. 5, legge 633/1941",url:"https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1941-04-22;633~art5"}
};

people["maria-pasquinelli"] = {
  publishedOn:"2026-12-01",
  name:"Maria Pasquinelli e Robert de Winton",years:"Pola e Trieste 1947",place:"Pola / Pula e Trieste / Trst",placeId:"pola",otherPlaceIds:["trieste"],eraId:"esodo",
  headline:"Un omicidio nel giorno della firma del trattato",
  teaser:"Il 10 febbraio 1947, mentre a Parigi si firmava la pace con l’Italia, a Pola Maria Pasquinelli uccise l’ufficiale britannico Robert de Winton. Al processo spiegò il significato politico che aveva dato al gesto. In Inghilterra la scuola di de Winton ricordò ai suoi ex compagni chi era l’uomo morto quel giorno.",
  sections:[
    {title:"Una maestra nell’Adriatico in guerra",text:"Nata a Firenze e cresciuta a Bergamo, Pasquinelli si diplomò maestra. Aderì al Partito nazionale fascista nel 1933. Nel 1942 chiese di andare a insegnare italiano a Spalato, nella parte della Dalmazia che l’Italia aveva annesso l’anno precedente. Dopo l’armistizio del settembre 1943 si occupò del recupero delle vittime italiane, fra cui alcuni insegnanti. Raccolse nomi e testimonianze. Anni dopo affidò una parte delle sue carte a chi avrebbe curato il volume Tutto ciò che vidi.",refs:["pasquinelli-biografia","pasquinelli-presentazione"]},
    {title:"Robert William Michael de Winton",text:"De Winton aveva studiato alla Sherborne School e poi all’accademia militare di Sandhurst. Nel necrologio la scuola ricorda il servizio come tenente nei Gordon Highlanders. A Pola comandava la 13ª brigata di fanteria britannica. La città era ancora sotto amministrazione militare alleata quando Pasquinelli lo uccise. Il trattato firmato quel giorno entrò in vigore il 15 settembre. Nel necrologio pubblicato a Sherborne la sua morte giunse agli ex allievi insieme a una notizia di famiglia. Lasciava la moglie e un figlio di tre mesi.",refs:["de-winton-sherborne","de-winton-hansard","treaty"]},
    {title:"Due voci a un mese di distanza",text:"Il 18 febbraio il ministro della Guerra britannico, Frederick Bellenger, comunicò ai Comuni che l’indagine era in corso. Un dispaccio del 19 marzo, pubblicato l’indomani dal Northern Advocate, riferisce che a Trieste Pasquinelli si dichiarò colpevole. I giudici della corte militare alleata respinsero la dichiarazione perché l’imputazione comportava la pena di morte. Il processo proseguì. Secondo il giornale, Pasquinelli spiegò di avere scelto de Winton perché vedeva in lui un rappresentante delle potenze che avevano deciso la sorte della città.",refs:["de-winton-hansard","pasquinelli-processo"]},
    {title:"Condanna, ergastolo e grazia",text:"Nell’aprile del 1947 la corte alleata la condannò a morte per omicidio premeditato. Già il 22 maggio il quotidiano Libertà pubblicava la decisione di commutare la pena in ergastolo. Nel dicembre 1960 due deputati italiani chiesero al governo di promuovere la grazia. Il sottosegretario Dominedò riferì che al ministero non era arrivata alcuna domanda da parte di Pasquinelli. La grazia le fu concessa nel settembre del 1964. Tornò a vivere a Bergamo.",refs:["pasquinelli-commutazione","pasquinelli-camera","pasquinelli-biografia"]}
  ],
  record:{title:"La volontà della condannata nel dibattito sulla grazia",body:"Il brano riprodotto è la risposta del sottosegretario italiano. L’espressione «omicidio premeditato» compare nel suo riepilogo della sentenza. Il dispaccio del marzo 1947 riporta invece la spiegazione che Pasquinelli diede in aula della scelta di de Winton. Tredici anni dopo, a Roma, Dominedò distingueva due situazioni. Riteneva possibile proporre al capo dello Stato la grazia anche senza una domanda. Esitava però a farlo contro la volontà espressa da Pasquinelli, che aveva respinto le iniziative prese in suo favore.",refs:["pasquinelli-camera","pasquinelli-processo"]},
  plateId:"pasquinelliChamber",playerSource:"pasquinelli-presentazione",pair:"giovanni-marotti"
};

parallelReadings["campagnuzza-case-e-parrocchia"] = {
  title:"Quando nasce un quartiere?",places:"Campagnuzza, Gorizia",period:"1950–1961",
  teaser:"Le chiavi erano state consegnate e gli abitanti avevano una cappella anni prima che sorgesse la chiesa. L’intervista a Brunetta Sirotti e il quaderno di don Luciano Manzin permettono di seguire il villaggio strada per strada.",
  people:["brunetta-sirotti","luciano-manzin"],
  documents:[
    {person:"brunetta-sirotti",date:"2007 · intervista",title:"Una casa ancora da arieggiare",text:"Le prime chiavi furono consegnate in febbraio. I Sirotti si trasferirono in maggio. Nell’attesa la madre di Brunetta andava ad aprire le finestre. Nel ricordo di Brunetta l’orto, la scuola e i primi negozi scandiscono l’arrivo di famiglie in un luogo fino ad allora estraneo.",refs:["sirotti-intervista"]},
    {person:"luciano-manzin",date:"1951–1961 · cronache parrocchiali",title:"Una comunità prima della chiesa",text:"Le prime funzioni si tenevano in una costruzione adattata. Manzin annotava i battesimi, i matrimoni e le feste. Le sue date indicano che una comunità esisteva già al momento del riconoscimento civile del 1956. Nelle fotografie della chiesa in costruzione riprodotte da Massaro si vede un cantiere di diversi anni successivo ai primi riti.",refs:["campagnuzza-cronache","campagnuzza-atto"]}
  ],
  sequence:[
    ["19 febbraio 1950","Cerimonia di consegna delle chiavi delle abitazioni del villaggio.",["campagnuzza-cronache"]],
    ["Maggio 1950","La famiglia Sirotti lascia la soffitta di corso Verdi e si trasferisce nel villaggio.",["sirotti-intervista"]],
    ["22 aprile 1951","Benedizione della cappella provvisoria.",["campagnuzza-cronache"]],
    ["21 marzo 1956","Lo Stato riconosce la parrocchia che la diocesi aveva istituito nel giugno 1954.",["campagnuzza-atto"]],
    ["Natale 1959 e agosto 1961","Manzin celebra il Natale nel nuovo edificio. Nell’agosto del 1961 ha luogo la consacrazione solenne.",["campagnuzza-cronache","campagnuzza-cartolina"]]
  ],
  closingTitle:"Come si data una cartolina del villaggio",
  closing:"La Fondazione Carigo conserva una cartolina della collezione Mischou che mostra il quartiere e la sua chiesa. Il catalogo colloca l’edizione intorno al 1969. La presenza della chiesa stabilisce un limite per la data della ripresa. Le cronache parrocchiali permettono di datare due momenti distinti. Nel 1959 si celebrò il Natale nella nuova chiesa. La consacrazione solenne avvenne nel 1961.",
  closingRefs:["campagnuzza-cartolina","campagnuzza-cronache"],era:"esodo"
};
