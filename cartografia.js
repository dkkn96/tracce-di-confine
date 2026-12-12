"use strict";

const historicalMap = {
  title: "Trieste e l’Istria settentrionale",
  date: "1959",
  by: "U.S. Department of State, Map Division · base cartografica dell’Army Map Service",
  catalog: "https://catalog.princeton.edu/catalog/99131562859406421",
  full: "https://iiif-cloud.princeton.edu/iiif/2/bd%2F4f%2F91%2Fbd4f919ac10d4551b6b49523c34bd72e%2Fintermediate_file/full/1850,/0/default.jpg",
  original: "https://iiif-cloud.princeton.edu/iiif/2/bd%2F4f%2F91%2Fbd4f919ac10d4551b6b49523c34bd72e%2Fintermediate_file/full/full/0/default.jpg",
  rights: "https://maps.princeton.edu/catalog/princeton-dcwp988z99v",
  width: 1850,
  height: 3399,
  alt: "Foglio topografico americano con i toponimi in nero e le aree di amministrazione italiana e jugoslava indicate in rosso.",
  introduction: "Su questo foglio statunitense del 1959 le scritte in rosso indicano le due aree di amministrazione dell’ex Territorio Libero di Trieste. Sotto il rosso si leggono le strade, i rilievi e i nomi di luogo di una carta militare del 1946.",
  sourceNote: "Scansione della Princeton University Library, scala originale 1:100.000.",
  views: [
    {id:"golfo", label:"Trieste e Muggia", file:"assets/trieste-1959-golfo.webp", small:"assets/trieste-1959-golfo-768.webp", width:1800, height:1157,
      alt:"Trieste sul golfo, Muggia sulla sponda meridionale e le indicazioni americane in rosso sopra la topografia in nero.",
      caption:"Trieste e Muggia figurano nell’area amministrata dall’Italia. A sud di Punta Sottile la linea rossa raggiunge il mare. Chi proseguiva lungo la costa verso Capodistria passava dall’amministrazione civile italiana a quella jugoslava."},
    {id:"quieto", label:"Il fiume Quieto", file:"assets/trieste-1959-quieto.webp", small:"assets/trieste-1959-quieto-768.webp", width:1800, height:1165,
      alt:"Il tratto rosso presso Porto del Quieto, alla foce del fiume nell’Istria occidentale.",
      caption:"Alla foce del Quieto (Mirna), il tratteggio rosso corre vicino al fiume. Segna il margine meridionale dell’ex Territorio Libero. Sia a nord sia a sud di questo tratto, nel 1959 amministrava la Jugoslavia."},
    {id:"cartiglio", label:"Il cartiglio", file:"assets/trieste-1959-cartiglio.webp", small:"assets/trieste-1959-cartiglio-768.webp", width:1500, height:1473,
      alt:"Titolo e nota in inglese che spiegano l’uso della carta per le quote di immigrazione negli Stati Uniti.",
      caption:"La nota in inglese serviva agli uffici statunitensi dell’immigrazione. Se una persona straniera chiedeva di immigrare negli Stati Uniti ed era nata nell’ex Territorio Libero, il luogo di nascita determinava la quota. Per una località allora amministrata dall’Italia si applicava la quota italiana, per una amministrata dalla Jugoslavia quella jugoslava."}
  ]
};

const satelliteMap = {
  src: "assets/adriatico-spalato-2025.webp",
  small: "assets/adriatico-spalato-2025-800.webp",
  width: 1440,
  height: 1267,
  bounds: {west:12.25,south:43.23,east:17.116748148802312,north:46.27},
  alt: "Veduta satellitare dalla pianura friulana alla costa dalmata presso Spalato, con il golfo di Trieste, l’Istria e le isole del Quarnaro.",
  caption: "Il mosaico Sentinel-2 del 2025 segue la costa dalla pianura friulana a Spalato, attraverso il golfo di Trieste, l’Istria e le isole del Quarnaro. Ogni nome apre la scheda del luogo.",
  credit: "EOxCloudless",
  url: "https://cloudless.eox.at/",
  licenseUrl: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
  licenseText: "CC BY-NC-SA 4.0",
  spots: [
    {id:"gorizia",label:"Gorizia",lon:13.62381075,lat:45.94329995,lx:30,ly:5,align:"start",mobile:{lx:1.5,ly:14.2,align:"start"}},
    {id:"speter",label:"San Pietro al Natisone",mapLabels:{it:"San Pietro al Natisone",sl:"Špeter",en:"San Pietro al Natisone / Špeter"},lon:13.48296,lat:46.11444,lx:22,ly:6,align:"end",mobile:{lx:2,ly:5,align:"start"}},
    {id:"merna",label:"Merna",mapLabels:{it:"Merna",sl:"Miren",en:"Miren / Merna"},lon:13.6080056504,lat:45.898907016,lx:19,ly:13,align:"end",mobile:{lx:2,ly:20,align:"start"}},
    {id:"bukovica",label:"Boccavizza",mapLabels:{it:"Boccavizza",sl:"Bukovica",en:"Bukovica / Boccavizza"},mapLabelLines:{en:["Bukovica /","Boccavizza"]},lon:13.66935,lat:45.90043,lx:22,ly:16,align:"end",mobile:{lx:50,ly:22,align:"center"}},
    {id:"borovnica",label:"Borovnica",lon:14.36444,lat:45.91752,lx:48,ly:8,align:"start",mobile:{lx:98.5,ly:4,align:"end"}},
    {id:"cerkno",label:"Circhina",mapLabels:{it:"Circhina",sl:"Cerkno",en:"Cerkno / Circhina"},lon:13.9833333,lat:46.1166667,lx:36,ly:10,align:"start",mobile:{lx:50,ly:14.2,align:"center"}},
    {id:"breginj",label:"Bergogna",mapLabels:{it:"Bergogna",sl:"Breginj",en:"Breginj / Bergogna"},mapLabelLines:{en:["Breginj /","Bergogna"]},lon:13.42778,lat:46.26472,lx:24,ly:2,align:"center",mobile:{lx:50,ly:3,align:"center"},mapEdge:{it:"presso il margine nord della carta",en:"near the northern edge of the map",sl:"ob severnem robu zemljevida"}},
    {id:"divaca",label:"Divaccia",mapLabels:{it:"Divaccia",sl:"Divača",en:"Divača / Divaccia"},mapLabelLines:{en:["Divača /","Divaccia"]},lon:13.97093,lat:45.68422,lx:60,ly:16,align:"start",mobile:{lx:98.5,ly:38,align:"end"}},
    {id:"pieris",label:"Pieris",lon:13.4478,lat:45.8089,lx:12,ly:21,align:"start",mobile:{lx:1.5,ly:34,align:"start"}},
    {id:"servola",label:"Servola",mapLabels:{it:"Servola",sl:"Škedenj",en:"Servola / Škedenj"},lon:13.785618,lat:45.625569,lx:32,ly:23,align:"start",mobile:{lx:48,ly:37,align:"center"}},
    {id:"banne",label:"Banne",mapLabels:{it:"Banne",sl:"Bani",en:"Banne / Bani"},lon:13.8023740,lat:45.6777857,lx:42,ly:14,align:"start",mobile:{lx:46,ly:26,align:"center"}},
    {id:"gracischie",label:"Gracischie",mapLabels:{it:"Gracischie",sl:"Gračišče",en:"Gračišče / Gracischie"},lon:13.876944,lat:45.505,lx:43,ly:27,align:"start",mobile:{lx:48,ly:43,align:"center"}},
    {id:"pinguente",label:"Pinguente",mapLabels:{it:"Pinguente",sl:"Buzet",en:"Buzet / Pinguente"},lon:13.966667,lat:45.409444,lx:47,ly:34,align:"start",mobile:{lx:47,ly:47,align:"center"}},
    {id:"trieste",label:"Trieste",lon:13.7685138889,lat:45.6493166667,lx:34,ly:17,align:"start",mobile:{lx:1.5,ly:34.6,align:"start"}},
    {id:"padriciano",label:"Padriciano / Padriče",mapLabels:{it:"Padriciano",sl:"Padriče",en:"Padriciano / Padriče"},mapLabelLines:{en:["Padriciano /","Padriče"]},lon:13.8433522,lat:45.6556425,lx:31,ly:12,align:"center",mobile:{lx:49,ly:35,align:"center"}},
    {id:"basovizza",label:"Basovizza / Bazovica",mapLabels:{it:"Basovizza",sl:"Bazovica",en:"Basovizza"},lon:13.8639,lat:45.6439,lx:52,ly:19,align:"start",mobile:{lx:98.5,ly:28,align:"end"}},
    {id:"capodistria",label:"Capodistria",lon:13.7296,lat:45.54694,lx:29,ly:41,align:"end",mobile:{lx:1.5,ly:44.8,align:"start"}},
    {id:"istria",label:"Labinci",mapLabels:{it:"Santa Domenica di Visinada",sl:"Labinci",en:"Labinci"},mapLabelLines:{it:["Santa Domenica","di Visinada"]},lon:13.6913889,lat:45.2975,lx:18,ly:40,align:"end",mobile:{lx:1.5,ly:65,align:"start"}},
    {id:"pisino",label:"Pisino",lon:13.93945,lat:45.23917,lx:31,ly:43,align:"end",mobile:{lx:98.5,ly:44.8,align:"end"}},
    {id:"pedena",label:"Pedena / Pićan",lon:14.05,lat:45.2,lx:44,ly:46,align:"start",mobile:{lx:98.5,ly:55,align:"end"}},
    {id:"albona",label:"Albona",lon:14.11972,lat:45.095,lx:49,ly:54,align:"start",mobile:{lx:1.5,ly:85.6,align:"start"}},
    {id:"pola",label:"Pola",lon:13.84806,lat:44.86833,lx:27,ly:57,align:"end",mobile:{lx:1.5,ly:90,align:"start"}},
    {id:"fiume",label:"Fiume",lon:14.44241,lat:45.32673,lx:55,ly:31,align:"start",mobile:{lx:98.5,ly:34.6,align:"end"}},
    {id:"volosca",label:"Volosca / Volosko",mapLabels:{it:"Volosca",sl:"Volosko",en:"Volosko"},lon:14.31645,lat:45.35013,lx:40,ly:29,align:"center",mobile:{lx:50,ly:29,align:"center"}},
    {id:"buccari",label:"Buccari / Bakar",mapLabels:{it:"Buccari",sl:"Bakar",en:"Bakar"},lon:14.53028,lat:45.30861,lx:48,ly:33,align:"center",mobile:{lx:98.5,ly:17,align:"end"}},
    {id:"zagabria",label:"Zagabria / Zagreb",mapLabels:{it:"Zagabria",sl:"Zagreb",en:"Zagreb"},lon:15.9817349,lat:45.8131708,lx:77,ly:14,align:"center",mobile:{lx:75,ly:10,align:"center"}},
    {id:"arbe",label:"Kampor",lon:14.71028,lat:44.79222,lx:54,ly:56,align:"start",mobile:{lx:98.5,ly:70,align:"end"}},
    {id:"zara",label:"Zara",lon:15.22514,lat:44.11578,lx:63,ly:73,align:"start",mobile:{lx:98.5,ly:85.6,align:"end"}},
    {id:"sebenico",label:"Sebenico",mapLabels:{it:"Sebenico",sl:"Šibenik",en:"Šibenik / Sebenico"},lon:15.89420,lat:43.73429,lx:72,ly:80,align:"start",mobile:{lx:97,ly:77,align:"end"}},
    {id:"monfalcone",label:"Monfalcone",lon:13.53292,lat:45.80463,lx:17,ly:21,align:"end",mobile:{lx:1.5,ly:24.4,align:"start"}},
    {id:"grado",label:"Grado",mapLabels:{it:"Grado",sl:"Gradež",en:"Grado / Gradež"},lon:13.40323,lat:45.67774,lx:22,ly:31,align:"center",mobile:{lx:47,ly:19,align:"center"}},
    {id:"tomaj",label:"Tomadio",mapLabels:{it:"Tomadio",sl:"Tomaj",en:"Tomadio / Tomaj"},lon:13.85306,lat:45.75583,lx:20,ly:14,align:"start",mobile:{lx:52,ly:8,align:"center"}},
    {id:"pirano",label:"Pirano",mapLabels:{it:"Pirano",sl:"Piran",en:"Piran / Pirano"},lon:13.57056,lat:45.52778,lx:7,ly:44,align:"start",mobile:{lx:49,ly:40,align:"center"}},
    {id:"giurizzani",label:"Giurizzani / Juricani",mapLabels:{it:"Giurizzani",sl:"Juricani",en:"Juricani"},lon:13.5917108,lat:45.4064209,lx:25,ly:26,align:"center",mobile:{lx:25,ly:31,align:"center"}},
    {id:"materada",label:"Matterada / Materada",mapLabels:{it:"Matterada",sl:"Materada",en:"Materada"},lon:13.6166667,lat:45.4,lx:37,ly:28,align:"start",mobile:{lx:75,ly:28,align:"center"}},
    {id:"santa-croce-trieste",label:"Santa Croce / Križ",mapLabels:{it:"Santa Croce",sl:"Križ",en:"Santa Croce / Križ"},lon:13.6928,lat:45.7347,lx:29,ly:22,align:"center",mobile:{lx:49,ly:61,align:"center"}},
    {id:"aurisina-nabrezina",label:"Aurisina / Nabrežina",mapLabels:{it:"Aurisina",sl:"Nabrežina",en:"Aurisina"},lon:13.6786,lat:45.7475,lx:40,ly:35,align:"center",mobile:{lx:48,ly:50,align:"center"}},
    {id:"rovigno",label:"Rovigno",mapLabels:{it:"Rovigno",sl:"Rovinj",en:"Rovinj / Rovigno"},lon:13.63457,lat:45.08268,lx:12,ly:52,align:"start",mobile:{lx:49,ly:72,align:"center"}},
    {id:"isola",label:"Isola / Izola",lon:13.66014628,lat:45.53661379,lx:41,ly:26,align:"start",mobile:{lx:1.5,ly:55,align:"start"}},
    {id:"lipa",label:"Lipa · museo",mapLabels:{it:"Lippa",sl:"Lipa",en:"Lipa"},lon:14.30432,lat:45.46647,lx:48,ly:24,align:"start",manifestId:"lipa-memorial",mobile:{lx:98.5,ly:14.2,align:"end"}},
    {id:"orsera",label:"Orsera",mapLabels:{it:"Orsera",sl:"Vrsar",en:"Vrsar / Orsera"},lon:13.60528,lat:45.14917,lx:15,ly:43,align:"end",mobile:{lx:2,ly:75,align:"start"}},
    {id:"parenzo",label:"Parenzo / Poreč",lon:13.59511,lat:45.225674,lx:18,ly:31,align:"end",mobile:{lx:1.5,ly:70,align:"start"}},
    {id:"beram",label:"Beram / Vermo",lon:13.89972,lat:45.25167,lx:39,ly:37,align:"start",mobile:{lx:98.5,ly:24.4,align:"end"}},
    {id:"gonars",label:"Gonars",lon:13.23713,lat:45.89592,lx:15,ly:8,align:"end",mobile:{lx:1.5,ly:4,align:"start"}},
    {id:"split",label:"Spalato / Split",lon:16.43915,lat:43.50891,lx:86,ly:89,align:"start",mobile:{lx:98.5,ly:90,align:"end"}},
    {id:"seiane",label:"Seiane / Žejane",mapLabels:{it:"Seiane",sl:"Žejane",en:"Žejane"},lon:14.19528,lat:45.43944,lx:49,ly:14,align:"center",mobile:{lx:50,ly:84,align:"center"}},
    {id:"susgnevizza",label:"Susgnevizza / Šušnjevica",mapLabels:{it:"Susgnevizza",sl:"Šušnjevica",en:"Šušnjevica"},lon:14.146111,lat:45.248056,lx:70,ly:37,align:"start",mobile:{lx:98.5,ly:65,align:"end"}},
    {id:"gimino",label:"Gimino / Žminj",mapLabels:{it:"Gimino",sl:"Žminj",en:"Žminj"},lon:13.90868,lat:45.14391,lx:35,ly:50,align:"center",mobile:{lx:50,ly:50,align:"center"}},
    {id:"bergodaz",label:"Bergodaz / Brgudac",mapLabels:{it:"Bergodaz",sl:"Brgudac",en:"Brgudac"},lon:14.14258,lat:45.38086,lx:30,ly:30,align:"center",mobile:{lx:50,ly:30,align:"center"}}
  ]
};

const storyGulfMap = {
  src:"assets/golfo-storie.webp", small:"assets/golfo-storie-mobile.webp", width:1200, height:1116,
  alt:"Veduta satellitare del golfo di Trieste, da Gorizia e Boccavizza alla costa tra Monfalcone e Isola. Nord in alto.",
  bounds:{west:13.12,south:45.42,east:14.06,north:46.03},
  spots:[
    {id:"gorizia",label:"Gorizia",lon:13.62381075,lat:45.94329995,lx:47,ly:10,align:"end",mobile:{lx:47,ly:10,align:"end"}},
    {...satelliteMap.spots.find(spot=>spot.id==="merna"),lx:43,ly:22,align:"end",mobile:{lx:44,ly:24,align:"end"}},
    {...satelliteMap.spots.find(spot=>spot.id==="bukovica"),lx:66,ly:20,align:"start",mobile:{lx:67,ly:20,align:"start"}},
    {id:"monfalcone",label:"Monfalcone",lon:13.53292,lat:45.80463,lx:35,ly:35,align:"end",mobile:{lx:35,ly:39,align:"end"}},
    {id:"trieste",label:"Trieste",lon:13.7685138889,lat:45.6493166667,lx:74,ly:56,align:"start",mobile:{lx:74,ly:54,align:"start"}},
    {...satelliteMap.spots.find(spot=>spot.id==="padriciano"),lx:97,ly:48,align:"end",mobile:{lx:99,ly:48,align:"end"}},
    {...satelliteMap.spots.find(spot=>spot.id==="basovizza"),lx:90,ly:68,align:"end",mobile:{lx:91,ly:64,align:"end"}},
    {id:"capodistria",label:"Capodistria",lon:13.7296,lat:45.54694,lx:68,ly:75,align:"start",mobile:{lx:64,ly:72,align:"start"}},
    {id:"isola",label:"Isola / Izola",lon:13.66014628,lat:45.53661379,lx:51,ly:88,align:"end",mobile:{lx:51,ly:91,align:"end"}},
    {id:"gonars",label:"Gonars",lon:13.23713,lat:45.89592,lx:8,ly:23,align:"start",mobile:{lx:8,ly:23,align:"start"}},
    {...satelliteMap.spots.find(spot=>spot.id==="grado"),lx:9,ly:61,align:"start",mobile:{lx:5,ly:63,align:"start"}},
    {...satelliteMap.spots.find(spot=>spot.id==="pirano"),lx:13,ly:80,align:"start",mobile:{lx:5,ly:81,align:"start"}},
    {...satelliteMap.spots.find(spot=>spot.id==="santa-croce-trieste"),lx:53,ly:48,align:"center",mobile:{lx:45,ly:48,align:"center"}},
    {...satelliteMap.spots.find(spot=>spot.id==="aurisina-nabrezina"),lx:63,ly:40,align:"start",mobile:{lx:98.5,ly:40,align:"end"}},
    {...satelliteMap.spots.find(spot=>spot.id==="tomaj"),lx:95,ly:27,align:"end",mobile:{lx:97,ly:26,align:"end"}},
    {...satelliteMap.spots.find(spot=>spot.id==="divaca"),lx:97,ly:39,align:"end",mobile:{lx:98,ly:37,align:"end"}},
    {...satelliteMap.spots.find(spot=>spot.id==="pieris"),lx:15,ly:36,align:"end",mobile:{lx:4,ly:35,align:"start"}},
    {...satelliteMap.spots.find(spot=>spot.id==="banne"),lx:70,ly:49,align:"end",mobile:{lx:63,ly:45,align:"end"}},
    {...satelliteMap.spots.find(spot=>spot.id==="servola"),lx:72,ly:63,align:"start",mobile:{lx:55,ly:63,align:"start"}},
    {...satelliteMap.spots.find(spot=>spot.id==="gracischie"),lx:73,ly:88,align:"start",mobile:{lx:73,ly:85,align:"start"}}
  ]
};

function storyGulfPosition(spot) {
  return storyPosition(spot,storyGulfMap.bounds);
}

const storyRegionalMap = {
  src:"assets/istria-quarnaro-eox-2025.jpg", small:"assets/istria-quarnaro-eox-2025-750.webp", width:1280, height:1200,
  alt:"Veduta satellitare dell’Istria e del Quarnaro. Parenzo è sulla costa occidentale, Pola a sud, Fiume e l’isola di Arbe a est. Nord in alto.",
  bounds:{west:13.5382088,south:44.690395,east:14.8634601,north:45.5669201},
  attribution:"EOxCloudless https://cloudless.eox.at by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2025)",
  licenseUrl:"https://creativecommons.org/licenses/by-nc-sa/4.0/", licenseText:"CC BY-NC-SA 4.0",
  spots:[
    {id:"istria",label:"Labinci",mapLabels:{it:"Santa Domenica di Visinada",sl:"Labinci",en:"Labinci"},mapLabelLines:{it:["Santa Domenica","di Visinada"]},lon:13.6913889,lat:45.2975,lx:4,ly:27,align:"start",mobile:{lx:4,ly:19,align:"start"}},
    {...satelliteMap.spots.find(spot=>spot.id==="pirano"),lx:5,ly:9,align:"start",mobile:{lx:48,ly:13,align:"center"}},
    {...satelliteMap.spots.find(spot=>spot.id==="giurizzani"),lx:18,ly:14,align:"start",mobile:{lx:31,ly:3,align:"center"}},
    {...satelliteMap.spots.find(spot=>spot.id==="materada"),lx:30,ly:22,align:"start",mobile:{lx:96,ly:26,align:"end"}},
    {...satelliteMap.spots.find(spot=>spot.id==="orsera"),lx:4,ly:62,align:"start",mobile:{lx:4,ly:71,align:"start"}},
    {...satelliteMap.spots.find(spot=>spot.id==="rovigno"),lx:4,ly:69,align:"start",mobile:{lx:48,ly:73,align:"center"}},
    {id:"parenzo",label:"Parenzo / Poreč",lon:13.59511,lat:45.225674,lx:4,ly:56,align:"start",mobile:{lx:96,ly:19,align:"end"}},
    {id:"pisino",label:"Pisino",lon:13.93945,lat:45.23917,lx:22,ly:46,align:"end",mobile:{lx:4,ly:31,align:"start"}},
    {id:"beram",label:"Beram / Vermo",lon:13.89972,lat:45.25167,lx:34,ly:34,align:"start",mobile:{lx:50,ly:31,align:"center"}},
    {id:"pedena",label:"Pedena",lon:14.05,lat:45.2,lx:58,ly:37,align:"start",mobile:{lx:96,ly:55,align:"end"}},
    {id:"albona",label:"Albona",lon:14.11972,lat:45.095,lx:52,ly:58,align:"start",mobile:{lx:4,ly:55,align:"start"}},
    {id:"pola",label:"Pola",lon:13.84806,lat:44.86833,lx:15,ly:87,align:"end",mobile:{lx:4,ly:79,align:"start"}},
    {id:"lipa",label:"Lipa · museo",mapLabels:{it:"Lippa",sl:"Lipa",en:"Lipa"},lon:14.30432,lat:45.46647,lx:63,ly:8,align:"start",manifestId:"lipa-memorial",mobile:{lx:4,ly:7,align:"start"}},
    {id:"fiume",label:"Fiume",lon:14.44241,lat:45.32673,lx:77,ly:23,align:"start",mobile:{lx:96,ly:43,align:"end"}},
    {...satelliteMap.spots.find(spot=>spot.id==="volosca"),lx:57,ly:18,align:"center",mobile:{lx:4,ly:43,align:"start"}},
    {...satelliteMap.spots.find(spot=>spot.id==="buccari"),lx:80,ly:37,align:"start",mobile:{lx:50,ly:36,align:"center"}},
    {id:"arbe",label:"Kampor",lon:14.71028,lat:44.79222,lx:95,ly:93,align:"end",mobile:{lx:96,ly:91,align:"end"}},
    {id:"seiane",label:"Seiane / Žejane",mapLabels:{it:"Seiane",sl:"Žejane",en:"Žejane"},lon:14.19528,lat:45.43944,lx:49,ly:14,align:"center",mobile:{lx:96,ly:7,align:"end"}},
    {id:"susgnevizza",label:"Susgnevizza / Šušnjevica",mapLabels:{it:"Susgnevizza",sl:"Šušnjevica",en:"Šušnjevica"},lon:14.146111,lat:45.248056,lx:51,ly:46,align:"center",mobile:{lx:4,ly:67,align:"start"}},
    {id:"gimino",label:"Gimino / Žminj",mapLabels:{it:"Gimino",sl:"Žminj",en:"Žminj"},lon:13.90868,lat:45.14391,lx:29,ly:54,align:"center",mobile:{lx:50,ly:49,align:"center"}},
    {id:"bergodaz",label:"Bergodaz / Brgudac",mapLabels:{it:"Bergodaz",sl:"Brgudac",en:"Brgudac"},lon:14.14258,lat:45.38086,lx:64,ly:21,align:"center",mobile:{lx:70,ly:31,align:"center"}},
    {...satelliteMap.spots.find(spot=>spot.id==="gracischie"),lx:25,ly:8,align:"center",mobile:{lx:28,ly:11,align:"center"}},
    {...satelliteMap.spots.find(spot=>spot.id==="pinguente"),lx:35,ly:18,align:"center",mobile:{lx:42,ly:20,align:"center"}}
  ]
};

function storyPosition(spot,bounds) {
  const radius = 6378137;
  const project = (lon,lat) => [radius*lon*Math.PI/180,
    radius*Math.log(Math.tan(Math.PI/4 + Math.max(-85.05112878,Math.min(85.05112878,lat))*Math.PI/360))];
  const [west,south] = project(bounds.west,bounds.south);
  const [east,north] = project(bounds.east,bounds.north);
  const [x,y] = project(spot.lon,spot.lat);
  return {x:(x-west)/(east-west)*100,y:(north-y)/(north-south)*100};
}

function mapMarkerControls(spots,{positionFor,hrefFor} = {}) {
  const t=value=>window.atlasEdition?.t(value)||value;
  const controls=[];
  for (const spot of spots) {
    const position=positionFor ? positionFor(spot) : storyPosition(spot,satelliteMap.bounds);
    const name=places[spot.id]?.name||spot.mapLabels?.[document.documentElement.lang]||spot.label;
    const translatedName=t(name);
    const edgeNote=spot.mapEdge?.[document.documentElement.lang];
    const accessibleName=edgeNote ? translatedName+'. '+edgeNote : translatedName;
    controls.push('<a class="map-point-hit" data-map-place-id="'+escapeText(spot.id)+'" href="'+
      escapeText(hrefFor(spot))+'" style="left:'+position.x+'%;top:'+position.y+'%" aria-label="'+
      escapeText(t("Scheda del luogo"))+': '+escapeText(accessibleName)+'"></a>');
  }
  return controls.join("");
}

function mapMarkerCandidates(layer,event) {
  if (event.detail===0 || !Number.isFinite(event.clientX) || !Number.isFinite(event.clientY)) return [];
  const matches=[];
  for (const link of layer.querySelectorAll("a[data-map-place-id]")) {
    const bounds=link.getBoundingClientRect();
    const containsX=event.clientX>=bounds.left && event.clientX<=bounds.right;
    const containsY=event.clientY>=bounds.top && event.clientY<=bounds.bottom;
    if (containsX && containsY) matches.push(link);
  }
  return matches;
}

function satelliteCredit() {
  return 'EOxCloudless <a href="' + satelliteMap.url + '">https://cloudless.eox.at</a> · ' +
    '<a href="https://eox.at/">EOX IT Services GmbH</a> <span lang="en" translate="no">(Contains modified Copernicus Sentinel data 2025)</span> · ' +
    externalLink(satelliteMap.licenseUrl,satelliteMap.licenseText);
}

sources.sheetTrieste = {
  title: "Areas of Italian and Yugoslav administration in the former free territory of Trieste",
  by: historicalMap.by, date: historicalMap.date,
  origin: "Princeton University Library, collezione cartografica. Base dell’Army Map Service del 1946, dai fogli 40A, 53A e 65A della serie GSGS 4164.",
  url: historicalMap.catalog, link: "Scheda della carta a Princeton",
  alternate: {url:"https://geodiscovery.uwm.edu/catalog/princeton-dcwp988z99v",label:"Scheda cartografica in AGSL GeoDiscovery"}
};
sources.satelliteAdriatic = {
  title: "L’Adriatico orientale nelle immagini Sentinel-2",
  by: "Copernicus Sentinel-2 · EOX IT Services GmbH", date: "2025",
  origin: "Ritaglio del mosaico Sentinel-2 cloudless, 1440 × 1267 px. Gli estremi in longitudine e latitudine sono 12,25° E, 43,23° N a sud-ovest e circa 17,11675° E, 46,27° N a nord-est. Il raster e i punti di riferimento usano la proiezione Web Mercator (EPSG:3857).",
  url: satelliteMap.url, link: "Il mosaico e i suoi dati"
};
sources.londonMap = {
  title: "Allegato I al Memorandum di Londra. Carta delle aree di amministrazione civile",
  by: "Siglata da Italia, Jugoslavia, Regno Unito e Stati Uniti. Base cartografica dell’U.S. Army Map Service.", date: "5 ottobre 1954",
  origin: "Tavola pubblicata nella United Nations Treaty Series, vol. 235, fra le pagine 120 e 121. La legenda distingue la linea fra le due amministrazioni civili dal confine fra Jugoslavia e Territorio Libero. Una nota indica come preliminare il tracciato di quest’ultimo.",
  url: "https://treaties.un.org/doc/Treaties/1956/04/19560425%2009-09%20AM/I-3297-vol-235-map-.color.pdf",
  link: "Carta dell’Allegato I (PDF)",
  alternate: {url:"https://tile.loc.gov/storage-services/service/ll/lltreaties/lltreaties-5-3/lltreaties-5-3.pdf#page=49",label:"Esemplare della Library of Congress (PDF, tavola a p. 49 del file)"}
};

plates.historicSheet = {
  title: "La tavola completa · " + historicalMap.date, src: historicalMap.full,
  width: historicalMap.width, height: historicalMap.height, alt: historicalMap.alt,
  caption: historicalMap.introduction, credit: historicalMap.by + " · Princeton University Library",
  url: historicalMap.catalog, nativeZoom: true, center: [.59, .39]
};
for (const view of historicalMap.views) {
  plates["map-" + view.id] = {
    title: view.label + " · " + historicalMap.date, src: view.file,
    width: view.width, height: view.height, alt: view.alt, caption: view.caption,
    credit: plates.historicSheet.credit, url: historicalMap.catalog, nativeZoom: true
  };
}
plates.atlas = {
  title: "L’Adriatico orientale dal satellite", src: satelliteMap.src,
  width: satelliteMap.width, height: satelliteMap.height, alt: satelliteMap.alt,
  caption: satelliteMap.caption, credit: satelliteMap.credit, url: satelliteMap.url,
  license: {url:satelliteMap.licenseUrl, label:satelliteMap.licenseText}, nativeZoom:true
};

function mapNavigation(view) {
  const tabs = [
    ["sheet", "carta", "Trieste 1959"],
    ["coronelli", "carta/1688", "Adriatico 1688"],
    ["furlanetto", "carta/1784", "Furlanetto 1784"],
    ["comparison", "carta/confronto", "Confronto"],
    ["places", "carta/luoghi", "Dal satellite"],
    ["years", "carta/1947", "1945–1954"]
  ];
  return '<nav class="map-navigation" aria-label="Sezioni della cartografia">' +
    tabs.map(([key,route,label]) => '<a href="#' + route + '"' +
      (view === key ? ' aria-current="page"' : '') + '>' + label + '</a>').join("") + '</nav>';
}

function historicalReader() {
  const controls = historicalMap.views.map((view,i) =>
    '<button type="button" data-map-detail="' + view.id + '" aria-pressed="' + (i===0) +
    '" aria-controls="map-detail-content">' + view.label + '</button>').join("");
  return '<section class="historical-reader" aria-labelledby="historical-title">' +
    '<header class="map-intro"><div><p class="map-byline">' + historicalMap.date + ' · ' + historicalMap.by +
    '</p><h2 id="historical-title">' + historicalMap.title +
    '</h2></div><p>' + historicalMap.introduction + '</p></header>' +
    '<div class="detail-choices" role="group" aria-label="Particolari della carta"><h3>Dettagli della tavola</h3>' + controls + '</div>' +
    '<div id="map-detail-content" class="map-detail-content" aria-live="polite"></div>' +
    '<div class="map-source-row"><p>' + historicalMap.sourceNote + ' ' + externalLink(historicalMap.catalog,"Scheda originale") + '</p>' +
    '<button type="button" class="text-action" data-open-plate="historicSheet" aria-haspopup="dialog">' +
    icon("focus") + 'Tavola completa</button>' + externalLink(historicalMap.original,"Scansione originale (20 MB)") + '</div>' +
    '<aside class="map-context"><h3>Il documento del 1954</h3><p>Confronta Trieste e Muggia con la carta allegata al Memorandum di Londra del 1954. La base cartografica era in scala 1:25.000. Per le distanze usa le scale grafiche sul foglio. Il paragrafo 3 prevedeva una prima demarcazione sul terreno e affidava a una commissione il compito di precisare la linea.</p>' +
    externalLink(sources.londonMap.url,sources.londonMap.link) +
    '<p><a class="text-action" href="studi/trattati/index.html#carta-1d-1946">Confronta le carte del 1946, 1953 e 1954</a></p></aside></section>';
}

function showMapDetail(id) {
  const detail = historicalMap.views.find(item => item.id === id);
  if (!detail) return;
  main.querySelectorAll("[data-map-detail]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.mapDetail === id));
  });
  const result = main.querySelector("#map-detail-content");
  result.innerHTML = '<figure class="historical-window"><button type="button" class="map-detail-photo" data-open-plate="map-' +
    detail.id + '" aria-haspopup="dialog" aria-label="Ingrandisci il dettaglio ' + escapeText(detail.label) + '">' +
    '<img src="' + detail.file + '" srcset="' + detail.small + ' 768w, ' + detail.file + ' ' + detail.width +
    'w" sizes="(max-width:760px) 100vw, (max-width:1280px) 72vw, 60rem" width="' + detail.width + '" height="' + detail.height + '" alt="' +
    escapeText(detail.alt) + '"><span>' + icon("focus") + ' Ingrandisci</span></button><figcaption>' +
    escapeText(detail.caption) + '</figcaption></figure>';
}

// The compact marker names leave room for nearby towns. The index, place
// panel and accessible labels keep both names in the English edition.
function mapPlaceLabel(label) {
  const full = window.atlasEdition?.t(label) || label;
  const compact = document.documentElement.lang === "en" ? full.split(" / ")[0] : full;
  return '<span translate="no" class="map-label-copy">' + escapeText(compact) + '</span>';
}

function mapSpotLabel(spot) {
  const short = spot.mapLabels?.[document.documentElement.lang];
  if (!short) return mapPlaceLabel(spot.label);
  const lines = spot.mapLabelLines?.[document.documentElement.lang] || [short];
  return '<span translate="no" class="map-label-copy">' + lines.map(escapeText).join("<br>") + '</span>';
}

const satelliteOverview = new Set(["trieste","pola","fiume","split"]);
const satelliteOverviewLabelPositions = {
  trieste:{lx:31,ly:17,align:"start"},
  fiume:{lx:50,ly:27,align:"start"},
  pola:{lx:33,ly:51,align:"center"},
  split:{lx:98,ly:83,align:"end"}
};
function satelliteLabels(focus) {
  const labeled = satelliteMap.spots.filter(spot=>satelliteOverview.has(spot.id));
  const lines = labeled.map(spot => {
    const point = storyPosition(spot,satelliteMap.bounds);
    const label = satelliteOverviewLabelPositions[spot.id];
    return `<line data-satellite-leader="${spot.id}" class="${spot.id===focus?"satellite-current":"satellite-major"}" x1="${point.x*10}" y1="${point.y*10}" x2="${label.lx*10}" y2="${label.ly*10}" vector-effect="non-scaling-stroke"/>`;
  }).join("");
  const dots = satelliteMap.spots.map(spot => {
    const point = storyPosition(spot,satelliteMap.bounds);
    const active = focus === spot.id;
    return `<span data-satellite-dot="${spot.id}" class="map-dot${active ? " satellite-current-dot" : ""}" aria-hidden="true" style="left:${point.x}%;top:${point.y}%"></span>`;
  }).join("");
  const names = labeled.map(spot=>{
    const label=satelliteOverviewLabelPositions[spot.id];
    const active=focus===spot.id;
    return `<a data-satellite-label="${spot.id}" class="map-place-name align-${label.align} satellite-major${active?" is-selected":""}" style="left:${label.lx}%;top:${label.ly}%" href="#luoghi/${spot.id}" aria-label="${escapeText(spot.ariaLabel || places[spot.id]?.name || storyPlaces[spot.id]?.label || spot.label)}">${mapSpotLabel(spot)}</a>`;
  }).join("");
  const selectedSpot=satelliteMap.spots.find(spot=>spot.id===focus);
  const selectedPosition=selectedSpot?storyPosition(selectedSpot,satelliteMap.bounds):null;
  const selectedPoint=selectedPosition?'<span class="map-selected-point" aria-hidden="true" style="left:'+selectedPosition.x+'%;top:'+selectedPosition.y+'%"></span>':'';
  return '<svg class="map-leaders" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">' +
    lines + '</svg>' + dots + '<div class="map-point-targets" data-satellite-marker-layer></div>' + selectedPoint + names;
}

function settleSatelliteMapLeaders(root=document) {
  for (const line of root.querySelectorAll("[data-satellite-leader]")) {
    const labels=line.closest(".satellite-labels");
    const id=line.dataset.satelliteLeader;
    const dot=labels?.querySelector('[data-satellite-dot="'+id+'"]');
    const link=labels?.querySelector('[data-satellite-label="'+id+'"]');
    if (!labels||!dot||!link) continue;
    const bounds=labels.getBoundingClientRect();
    if (!bounds.width||!bounds.height) continue;
    const dotBounds=dot.getBoundingClientRect();
    const labelBounds=link.getBoundingClientRect();
    const x=Math.min(Math.max(dotBounds.left+dotBounds.width/2,labelBounds.left+3),labelBounds.right-3);
    const y=Math.min(Math.max(dotBounds.top+dotBounds.height/2,labelBounds.top+3),labelBounds.bottom-3);
    line.setAttribute("x1",String((dotBounds.left+dotBounds.width/2-bounds.left)/bounds.width*1000));
    line.setAttribute("y1",String((dotBounds.top+dotBounds.height/2-bounds.top)/bounds.height*1000));
    line.setAttribute("x2",String((x-bounds.left)/bounds.width*1000));
    line.setAttribute("y2",String((y-bounds.top)/bounds.height*1000));
  }
}

function refreshSatelliteMarkerTargets(root=document) {
  for (const layer of root.querySelectorAll("[data-satellite-marker-layer]")) {
    if (layer.dataset.ready==="true") continue;
    layer.innerHTML=mapMarkerControls(satelliteMap.spots,{
      hrefFor:spot=>"#luoghi/"+spot.id
    });
    layer.dataset.ready="true";
  }
  settleSatelliteMapLeaders(root);
}

function satelliteReader(focus) {
  const place = satelliteMap.spots.some(spot => spot.id === focus) ? places[focus] : null;
  const t=value=>window.atlasEdition?.t(value)||value;
  const placeIndexOpen=Boolean(place)||!window.matchMedia("(max-width:760px)").matches;
  const options = satelliteMap.spots.map(spot => {
    const name = places[spot.id]?.name || storyPlaces[spot.id]?.label || spot.label;
    return {id:spot.id,name:window.atlasEdition?.t(name) || name};
  }).sort((a,b) => a.name.localeCompare(b.name,document.documentElement.lang));
  const controls = '<div class="satellite-controls"><label for="satellite-place">Luogo sulla veduta satellitare</label>' +
    '<select id="satellite-place"><option value="">Veduta generale</option>' +
    options.map(({id,name})=>'<option value="'+id+'"'+(focus===id?' selected':'')+'>'+escapeText(name)+'</option>').join("")+
    '</select><button type="button" class="satellite-find-place" data-open-satellite-index aria-controls="satellite-place-list-details">' +
    escapeText(t("Cerca un luogo sulla carta"))+'</button></div>';
  const list = satelliteMap.spots.map(spot=>{
    const name=places[spot.id]?.name||storyPlaces[spot.id]?.label||spot.label;
    const searchNames=[name,spot.label,...Object.values(spot.mapLabels||{})].filter(Boolean)
      .flatMap(value=>value.split(/\s*\/\s*/u))
      .flatMap(value=>window.atlasEdition?.searchForms(value)||[value]);
    return '<li data-place-id="'+spot.id+'" data-search="'+escapeText(searchNames.join(" | "))+'"><a href="#luoghi/'+spot.id+'">'+
      escapeText(name)+icon("right")+'</a></li>';
  }).join("");
  return '<section class="satellite-section" aria-labelledby="satellite-title"><header class="map-intro"><div><p class="map-byline">Sentinel-2 · Adriatico orientale</p>' +
    '<h2 id="satellite-title">Dalla pianura friulana a Spalato</h2></div><p>' + satelliteMap.caption +
    '</p></header>' + controls + '<div class="satellite-reader"><figure><div class="satellite-image"><img src="' + satelliteMap.src +
    '" srcset="' + satelliteMap.small + ' 840w, ' + satelliteMap.src + ' ' + satelliteMap.width +
    'w" sizes="(max-width: 760px) 100vw, 65vw" width="' + satelliteMap.width + '" height="' + satelliteMap.height +
    '" alt="' + satelliteMap.alt + '"><div class="satellite-labels">' + satelliteLabels(focus) +
    '</div></div><figcaption class="satellite-credit">' + satelliteCredit() +
    '</figcaption></figure><aside class="satellite-index">' +
    (place ? '<p class="map-byline">' + escapeText(t("Luogo selezionato")) + '</p><h3>' + escapeText(place.name) +
    '</h3><p>' + escapeText(place.intro) + '</p><a class="text-action" href="#luoghi/' + focus + '">Leggi la scheda ' + icon("right") + '</a>' : '') +
    '<h3><label for="satellite-place-find">' + escapeText(t("Cerca un luogo sulla carta")) + '</label></h3>' +
    '<div class="satellite-place-search"><input id="satellite-place-find" type="search" enterkeyhint="search" autocomplete="off" placeholder="' +
    escapeText(t("Nome storico o in un’altra lingua")) + '" aria-controls="satellite-place-list"><button type="button" data-clear-satellite-search hidden>' +
    escapeText(t("Azzera la ricerca")) + '</button></div><p id="satellite-place-status" role="status" aria-live="polite" aria-atomic="true"></p>' +
    '<details id="satellite-place-list-details"' + (placeIndexOpen ? ' open' : '') + '><summary>' + escapeText(t("Luoghi da esplorare")) +
    ' (' + satelliteMap.spots.length + ')</summary><ul id="satellite-place-list">' + list + '</ul></details><button type="button" class="text-action" data-open-plate="atlas" aria-haspopup="dialog">' +
    icon("focus") + 'Ingrandisci la veduta</button></aside></div></section>';
}

function filterSatellitePlaces(input) {
  const index=input.closest(".satellite-index");
  const details=index?.querySelector("#satellite-place-list-details");
  const list=index?.querySelector("#satellite-place-list");
  const status=index?.querySelector("#satellite-place-status");
  const clear=index?.querySelector("[data-clear-satellite-search]");
  if (!details||!list) return;
  const query=input.value.trim();
  const grouped=new Set((input.dataset.placeGroup||"").split(",").filter(Boolean));
  const fold=value=>value.normalize("NFD").replace(/\p{Diacritic}/gu,"").toLocaleLowerCase();
  const forms=query ? [query,...(window.atlasEdition?.searchForms(query)||[])] : [];
  const queries=forms.map(value=>fold(value).split(/[^\p{L}\p{N}]+/u).filter(Boolean)).filter(words=>words.length);
  let matches=0;
  for (const row of list.children) {
    const names=(row.dataset.search||"").split("|").map(fold);
    const words=queries.length ? names.some(name=>queries.some(form=>
      form.every(queryWord=>name.split(/[^\p{L}\p{N}]+/u).some(word=>word.startsWith(queryWord))))) : true;
    const visible=query ? words : grouped.size ? grouped.has(row.dataset.placeId) : true;
    row.hidden=!visible;
    if (visible) matches++;
  }
  if (query) details.open=true;
  if (status) status.textContent=query&&matches===0?(window.atlasEdition?.t("Nessun luogo trovato. Prova un altro nome.")||"Nessun luogo trovato. Prova un altro nome."):
    !query&&grouped.size?(window.atlasEdition?.t("Luoghi da esplorare")||"Luoghi da esplorare")+" · "+matches:"";
  if (clear) clear.hidden=!query;
}

document.addEventListener("input",event=>{
  if (event.target.id!=="satellite-place-find") return;
  event.target.dataset.placeGroup="";
  filterSatellitePlaces(event.target);
});

document.addEventListener("click",event=>{
  if (event.target.closest('[data-open-plate="atlas"]')) {
    requestAnimationFrame(()=>refreshSatelliteMarkerTargets(document));
  }
  const marker=event.target.closest("[data-map-place-id]");
  const markerLayer=marker?.closest("[data-satellite-marker-layer]");
  const choices=markerLayer ? mapMarkerCandidates(markerLayer,event) : [];
  const openButton=event.target.closest("[data-open-satellite-index]");
  const clear=event.target.closest("[data-clear-satellite-search]");
  if (choices.length>1 || openButton) {
    if (choices.length>1) {
      event.preventDefault();
      event.stopPropagation();
    }
    const ids=choices.map(link=>link.dataset.mapPlaceId);
    const revealIndex=()=>{
      const index=document.querySelector(".satellite-index");
      const details=index?.querySelector("#satellite-place-list-details");
      const input=index?.querySelector("#satellite-place-find");
      if (!details||!input) {
        if (ids.length) location.hash="#carta/luoghi";
        return;
      }
      input.dataset.placeGroup=ids.join(",");
      input.value="";
      filterSatellitePlaces(input);
      details.open=true;
      input.focus({preventScroll:true});
      input.scrollIntoView({block:"center"});
    };
    const viewer=document.querySelector("#plate-viewer");
    if (markerLayer?.closest(".map-hotspots")&&viewer?.open) {
      viewer.close();
      requestAnimationFrame(revealIndex);
    } else revealIndex();
  } else if (clear) {
    const index=clear.closest(".satellite-index");
    const input=index?.querySelector("#satellite-place-find");
    if (!input) return;
    input.dataset.placeGroup="";
    input.value="";
    filterSatellitePlaces(input);
    input.focus();
  }
},true);

function readYear(index, updateAddress) {
  const snap = borderSnapshots[index];
  main.querySelectorAll("[data-map-year]").forEach(button =>
    button.setAttribute("aria-pressed", String(Number(button.dataset.mapYear) === index)));
  const reading = main.querySelector("#border-reading");
  reading.innerHTML = '<h3>' + snap.title + '</h3><p>' + snap.text + '</p><dl>' +
    snap.entries.map(([id,text])=>'<div><dt><a href="#luoghi/' + id + '">' +
      places[id].name + '</a></dt><dd>' + text + '</dd></div>').join("") +
    '</dl>' + sourceLinks(snap.year === "1954" ? [...snap.refs,"londonMap"] : snap.refs) + '<a class="text-action" href="#atlante/trattati">Il Territorio Libero e Osimo ' + icon("right") + '</a>';
  if (updateAddress) {
    const route = "carta/" + snap.year;
    try {
      history.replaceState(null,"","#"+route);
      currentRoute = route;
    } catch {}
  }
}

function cityComparison() {
  return '<section class="boundaries map-comparison" aria-labelledby="border-title"><h2 id="border-title" tabindex="-1">Cinque città fra il 1945 e il 1954</h2>' +
    '<p>Scegli un anno per confrontare chi amministrava Trieste, Gorizia, Capodistria, Pola e Fiume.</p>' +
    '<a class="text-action" href="studi/trattati/index.html">Leggi gli articoli dei trattati</a>' +
    '<div class="view-switch" role="group" aria-label="Anno del confronto">' +
    borderSnapshots.map((snap,i)=>'<button type="button" data-map-year="' + i + '" aria-controls="border-reading" aria-pressed="false">' +
      snap.year + '</button>').join("") + '</div><div id="border-reading" aria-live="polite"></div></section>';
}

function mapPage(section, focus) {
  const yearIndex = borderSnapshots.findIndex(snap => snap.year === section);
  const view = yearIndex >= 0 ? "years" : section === "luoghi" ? "places" : "sheet";
  const content = view === "years" ? cityComparison() : view === "places" ? satelliteReader(focus) : historicalReader();
  main.innerHTML = '<div class="wrap inner-page map-page"><nav class="crumbs" aria-label="Posizione"><a href="#inizio">Atlante</a>' +
    '<span aria-hidden="true">/</span><span aria-current="page">Cartografia</span></nav>' +
    '<header class="map-heading"><h1 tabindex="-1">Il confine sulla carta</h1></header>' +
    mapNavigation(view) + content + '</div>';
  if (view === "places") requestAnimationFrame(()=>refreshSatelliteMarkerTargets(main));
  if (view === "sheet") {
    showMapDetail(historicalMap.views[0].id);
    main.querySelectorAll("[data-map-detail]").forEach(button => {
      button.addEventListener("click", () => showMapDetail(button.dataset.mapDetail));
    });
  } else if (view === "years") {
    readYear(yearIndex, false);
    main.querySelectorAll("[data-map-year]").forEach(button => {
      button.addEventListener("click", () => readYear(Number(button.dataset.mapYear), true));
    });
  }
}

window.addEventListener("resize",()=>requestAnimationFrame(()=>refreshSatelliteMarkerTargets(document)));
