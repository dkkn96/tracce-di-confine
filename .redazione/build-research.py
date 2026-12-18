"""Build the thematic reading pages and register their people and sources in the atlas."""
import hashlib
import json
import re
from html import escape
from pathlib import Path
from urllib.parse import urlparse

import classroom
import census_table

SITE = Path(__file__).resolve().parents[1]
DATA = SITE / "edizioni/ricerche"
BASE = "https://dkkn96.github.io/tracce-di-confine/"
GROUPS = {
    "Famiglie e spostamenti": ("feste-prima-e-dopo-esodo", "sport-esodo", "wagna", "merna-cimitero", "torino-famiglie", "pola-buenos-aires", "bambini-esuli-di-pola", "gorizia-buenos-aires", "terremoto-breginj", "grado-profughi", "padriciano", "campagnuzza", "alessandria", "profughi", "abitare", "rotte"),
    "Lavoro e città": ("cosulich", "ana-slavec", "servola-donne-del-pane", "anita-pittoni", "magajna-sciopero-primorski", "giro-pieris-1946", "isola-marija-stibilj", "narodni-dom", "pola-tempio-augusto-dopoguerra", "zara-in-fotografia", "operai-in-jugoslavia", "buccari-nuvole-e-terremoti", "scienza-sul-confine", "atelier-wulz", "trieste-e-le-maree", "gorizia-in-volo", "pescatori-del-carso", "tabacco-adriatico", "ferrovia", "saline-di-pirano", "corso-9", "savrinke", "servola", "san-giovanni", "miniere", "porti", "budapest"),
    "Scuola e lingue": ("il-nome-di-san-pietro", "scuola-bilingue-di-speter", "pola-fotografie-di-scuola", "ita-rina", "pola-in-un-disco", "cecilia-seghizzi", "ana-vidovic-anka-i-stanko", "rovigno-canti-1877", "tomizza-e-materada", "carolina-luzzatto-stampa", "carso-in-pagina", "radio-capodistria", "scuole", "voci-istriane"),
    "Guerra e persecuzioni": ("borovnica", "due-ritorni", "lanischie", "ospedale-franja", "rom-sinti-confine", "fiume-1813", "persecuzioni", "el-shatt"),
    "Leggere le fonti": ("una-piazza-due-stati", "versi-memorie-disegni", "censimento-1910", "confronti", "trattati", "archivi", "nomi", "lessico"),
}
ORDER = [slug for group in GROUPS.values() for slug in group]
FEATURED = ("feste-prima-e-dopo-esodo", "sport-esodo", "censimento-1910", "bambini-esuli-di-pola")
HOME = {
    "cosulich": ("1889–1984", "Monfalcone", "assets/carta-rilievo-golfo-600.webp"),
    "wagna": ("1915–1918", "Wagna", "assets/wagna-sala-1915.webp"),
    "il-nome-di-san-pietro": ("1867–1899", "San Pietro al Natisone", "assets/speter-pf-122-740.webp"),
    "scuola-bilingue-di-speter": ("1977–2002", "San Pietro al Natisone", "assets/gruden-375-740.webp"),
    "merna-cimitero": ("1947–2025", "Merna", "assets/merna-2015-480.webp"),
    "lanischie": ("1947–2000", "Ana Šverko · Marija Šajina", "assets/carta-rilievo-adriatico-600.webp"),
    "due-ritorni": ("1945–2017", "Pola e Gorizia", "assets/carta-rilievo-adriatico-600.webp"),
    "borovnica": ("1945–1946", "Borovnica", "assets/locandine/nino-ceccarelli-borovnica-480.webp"),
    "torino-famiglie": ("1944–1956", "Zara e Torino", "assets/rotte-adriatico-fisica-750.webp"),
    "pola-fotografie-di-scuola": ("1936–2013", "Pola", "assets/pola-scuola-giusti-480.webp"),
    "pola-buenos-aires": ("1985–1995", "Pola e Buenos Aires", "assets/pola-anita-nereo.webp"),
    "ana-slavec": ("1882–1939", "Banne", "assets/carta-rilievo-golfo-600.webp"),
    "servola-donne-del-pane": ("1860–1997", "Servola", "assets/servola-wulz-recto-480.webp"),
    "anita-pittoni": ("1928–1954", "Trieste", "assets/illustrazioni/anita-pittoni-480.webp"),
    "ita-rina": ("1926–1930", "Divaccia", "assets/divaccia-museo-2013-600.webp"),
    "magajna-sciopero-primorski": ("1950–1977", "Trieste", "assets/teatro-sloveno-legge-1976-620.webp"),
    "feste-prima-e-dopo-esodo": ("Novecento", "San Nicolò, Natale e Pasqua", "assets/illustrazioni/san-nicolo-720.webp"),
    "sport-esodo": ("1928–2026", "Isola e Fiume", "assets/fiume-cartolina-1933-720.webp"),
    "giro-pieris-1946": ("1946", "Pieris e Trieste", "assets/montebello-2007-620.webp"),
    "terremoto-breginj": ("1976–2016", "Bergogna", "assets/breginj-centro-2026-600.webp"),
    "cecilia-seghizzi": ("1915–2008", "Gorizia", "assets/wagna-ingresso-1915.webp"),
    "isola-marija-stibilj": ("1954–1989", "Isola", "assets/isola-arrigoni-1927-480.webp"),
    "gorizia-buenos-aires": ("1924–1935", "Gorizia e Buenos Aires", "assets/buenos-aires-moli-1913-640.webp"),
    "narodni-dom": ("1901–2022", "Trieste", "assets/trieste-piazza.webp"),
    "padriciano": ("1954–1972", "Padriciano", "assets/trieste-1959-golfo-768.webp"),
    "zara-in-fotografia": ("1945–1955", "Zara", "assets/zara-porta-terraferma-750.webp"),
    "operai-in-jugoslavia": ("1947–1952", "Monfalcone", "assets/adriatico-atlante-mobile.webp"),
    "versi-memorie-disegni": ("1884–2022", "Trieste, Pola, Boccavizza e Fiume", "assets/pola-monumento-massimiliano-anteprima.webp"),
    "bambini-esuli-di-pola": ("1945–2025", "Bambini di Pola, figli dell’esodo", "assets/pola-porto-benedetti.jpg"),
    "una-piazza-due-stati": ("1906–2026", "Gorizia e Nova Gorica", "assets/gorizia-stazione.jpg"),
    "ospedale-franja": ("1918–1969", "Circhina", "assets/franja-pasice-2007-480.webp"),
    "buccari-nuvole-e-terremoti": ("1857–1992", "Buccari", "assets/buccari-nuvole-preview.webp"),
    "pola-in-un-disco": ("1933–2012", "Pola", "assets/endrigo-recanati-1999-preview.webp"),
    "rovigno-canti-1877": ("1877", "Rovigno", "assets/rovigno-canti-1877-anteprima.webp"),
    "pola-tempio-augusto-dopoguerra": ("1945–1959", "Pola", "assets/pola-tempio-fotocromo-550.webp"),
    "ana-vidovic-anka-i-stanko": ("1841–1856", "Sebenico e Zara", "assets/zara-porta-terraferma-750.webp"),
    "tomizza-e-materada": ("1935–1999", "Giurizzani", "assets/tomizza-portrait-1975.jpg"),
    "scienza-sul-confine": ("1916–2006", "Trieste", "assets/hack-zanotti-2006-480.webp"),
    "atelier-wulz": ("1866–1981", "Trieste", "assets/wulz-trieste-preview.jpg"),
    "trieste-e-le-maree": ("1840–2018", "Trieste", "assets/mareografo-sartorio-480.webp"),
    "gorizia-in-volo": ("1897–1960", "Gorizia", "assets/rusjan-portrait-1911.jpg"),
    "pescatori-del-carso": ("1803–2026", "Santa Croce", "assets/censimento-1910-santa-croce.webp"),
    "rom-sinti-confine": ("1937–2009", "Gonars", "assets/gonars-sacrario-2009-480.webp"),
    "carolina-luzzatto-stampa": ("1883–1899", "Gorizia", "assets/luzzatto-soca-1889-cover.webp"),
    "tabacco-adriatico": ("1872–2024", "Rovigno e Pola", "assets/manifattura-rovigno-2021.webp"),
    "censimento-1910": ("1910–1918", "Trieste e Gorizia", "assets/censimento-1910-trieste.webp"),
    "saline-di-pirano": ("1816–2026", "Pirano", "assets/saline-pirano-jarba-2010-480.webp"),
    "grado-profughi": ("1947–2023", "Grado", "assets/grado-porto-cartolina.webp"),
    "carso-in-pagina": ("1912–1927", "Slataper e Kosovel", "assets/slataper-carso-1912.webp"),
    "fiume-1813": ("1813–2024", "Fiume", "assets/fiume-marshall-dispaccio.webp"),
    "corso-9": ("1906–2026", "Fiume, Corso 9", "assets/fiume-corso-9.webp"),
    "savrinke": ("XX secolo", "Marija Franca", "assets/trieste-molo-fronte.webp"),
    "servola": ("1822–1846", "Il catasto di Servola", "assets/trieste-1959-golfo-768.webp"),
    "campagnuzza": ("Gorizia", "Campagnuzza", "assets/campagnuzza-piazza-fiume-750.webp"),
    "radio-capodistria": ("Dal 1949", "Radio Capodistria", "assets/istria-quarnaro-eox-2025-750.webp"),
    "alessandria": ("1869–1956", "Le lavoratrici goriziane in Egitto", "assets/atlante-1800.jpg"),
    "ferrovia": ("1850–1919", "La ferrovia verso Trieste", "assets/gorizia-stazione.jpg"),
    "san-giovanni": ("1908–1978", "Dentro gli ospedali psichiatrici", "assets/trieste-1959-golfo-768.webp"),
    "scuole": ("Scuola e lingue", "La scuola di confine", "assets/atlante-1800.jpg"),
    "persecuzioni": ("1938–1949", "Persecuzione e resistenza ebraica", "assets/trieste-1959-golfo-768.webp"),
    "el-shatt": ("1943–1946", "Profughi dalmati a El Shatt", "assets/el-shatt-gilmore-band-1944.jpg"),
    "voci-istriane": ("1904–2015", "Le voci istroromene", "assets/istroromeno-calindaru-1905.webp"),
    "profughi": ("1915–1919", "Famiglie in fuga dal fronte dell’Isonzo", "assets/wagna-ingresso-1915.webp"),
    "abitare": ("1947–2023", "Vivere tra Gorizia e Nova Gorica", "assets/gorizia-piazzale-2010.webp"),
    "trattati": ("1920–1977", "Il confine nei trattati", "assets/trattato-opzione.webp"),
    "nomi": ("Toponomastica", "I nomi dei luoghi", "assets/trieste-1959-golfo-768.webp"),
    "miniere": ("Storia del lavoro", "Le miniere dell’Istria", "assets/martinuzzi-lapide-albona.webp"),
    "lessico": ("Parole e documenti", "Lessico del confine", "assets/confine-trattato.webp"),
    "confronti": ("1942–1947", "Confrontare le testimonianze", "assets/micheletti-gu-1947-p3717.webp"),
    "archivi": ("Archivi e lingue", "Leggere gli archivi", "assets/trieste-1959-golfo-768.webp"),
    "rotte": ("Migrazioni", "Oltre l’oceano", "assets/pola-porto-benedetti.jpg"),
    "porti": ("Navigazione e sanità", "Porti e lazzaretti", "assets/spalato-riva-photoglob-650.webp"),
    "budapest": ("Il porto ungherese", "Fiume e Budapest", "assets/istria-quarnaro-eox-2025-750.webp"),
}
PLACE_LABELS = {"trieste":"Trieste / Trst", "gorizia":"Gorizia e Nova Gorica", "capodistria":"Capodistria / Koper", "pola":"Pola / Pula", "fiume":"Fiume / Rijeka", "monfalcone":"Monfalcone", "gonars":"Gonars", "istria":"Labinci", "isola":"Isola / Izola", "albona":"Albona / Labin"}
PLACE_LABELS.update({"arbe":"Arbe / Rab", "pisino":"Pisino / Pazin", "split":"Spalato / Split", "zara":"Zara / Zadar", "pedena":"Pedena / Pićan", "parenzo":"Parenzo / Poreč", "lipa":"Lipa", "borovnica":"Borovnica", "beram":"Vermo / Beram"})
PLACE_LABELS.update({"seiane":"Seiane / Žejane", "susgnevizza":"Susgnevizza / Šušnjevica", "gimino":"Gimino / Žminj", "bergodaz":"Bergodaz / Brgudac", "el-shatt":"El Shatt"})
PLACE_LABELS.update({"tomaj":"Tomadio / Tomaj", "grado":"Grado / Gradež",
                     "pirano":"Pirano / Piran", "rovigno":"Rovigno / Rovinj",
                     "santa-croce-trieste":"Santa Croce / Križ",
                     "aurisina-nabrezina":"Aurisina / Nabrežina",
                     "basovizza":"Basovizza / Bazovica",
                     "giurizzani":"Giurizzani / Juricani",
                     "materada":"Matterada / Materada"})
PLACE_LABELS.update({"buccari":"Buccari / Bakar", "volosca":"Volosca / Volosko", "zagabria":"Zagabria / Zagreb"})
PLACE_LABELS["orsera"] = "Orsera"
PLACE_LABELS["merna"] = "Merna"
PLACE_LABELS["speter"] = "San Pietro al Natisone"
PLACE_LABELS["wagna"] = "Wagna"
PLACE_LABELS["darda"] = "Darda"
PLACE_LABELS["vienna"] = "Vienna"
PLACE_LABELS["cerkno"] = "Circhina / Cerkno"
PLACE_LABELS["bukovica"] = "Boccavizza"
PLACE_LABELS["padriciano"] = "Padriciano / Padriče"
PLACE_LABELS["sebenico"] = "Sebenico / Šibenik"
PLACE_LABELS["breginj"] = "Bergogna"
PLACE_LABELS["divaca"] = "Divaccia"
PLACE_LABELS.update({"pieris": "Pieris", "servola": "Servola", "gracischie": "Gracischie", "pinguente": "Pinguente"})
PLACE_LABELS.update({"banne": "Banne", "torino": "Torino", "el-khatatba": "El Khatatba"})
LANGS = {"it":"Italiano","sl":"Slovenščina","hr":"Hrvatski","de":"Deutsch","en":"English","es":"Español","la":"Latina","fur":"Furlan","vec":"Vèneto","hu":"Magyar","ruo":"Vlaški / Žejanski","ar":"العربية"}
PUBLISHERS = {"gazzettaufficiale.it":"Gazzetta Ufficiale", "treaties.un.org":"United Nations Treaty Collection", "digitallibrary.un.org":"United Nations Digital Library", "doi.org":"Benedetto Zaccaria · Cold War History"}
DATES = {"gazzettaufficiale.it/eli/gu/1920":"1920", "gazzettaufficiale.it/eli/gu/1947":"1947", "080000028028c6f9":"1947", "080000028014704f":"1954", "record/593473":"1954", "08000002800cda20":"1975–1977", "10.1080/14682745":"2019–2020"}

def src_id(url):
    return "ricerca-" + hashlib.sha256(url.encode()).hexdigest()[:14]

def line(item):
    return item.get("it", "") if isinstance(item, dict) else str(item or "")

def display_strings(value):
    if isinstance(value, str):
        return [value]
    if isinstance(value, dict):
        return [text for part in value.values() for text in display_strings(part)]
    if isinstance(value, (list, tuple)):
        return [text for part in value for text in display_strings(part)]
    return [] if value is None else [str(value)]

def validate_story_period(item_id, display_period, explicit_period=None):
    if explicit_period is not None:
        if not isinstance(explicit_period, dict):
            raise ValueError(f'{item_id}: storyPeriod must be an object with a numeric startYear')
        start_year = explicit_period.get("startYear")
        end_year = explicit_period.get("endYear")
        if type(start_year) is not int or (end_year is not None and type(end_year) is not int):
            raise ValueError(f'{item_id}: storyPeriod must use integer startYear and optional endYear values')
        if start_year < 1800:
            raise ValueError(f'{item_id}: documented story period starts in {start_year}, before the 1800 atlas boundary')
        if end_year is not None and end_year < start_year:
            raise ValueError(f'{item_id}: storyPeriod endYear {end_year} precedes startYear {start_year}')
        return dict(explicit_period)

    years = [int(year) for value in display_strings(display_period)
             for year in re.findall(r'(?<!\d)\d{3,4}(?!\d)', value)]
    earlier_years = sorted({year for year in years if year < 1800})
    if earlier_years:
        found = ", ".join(str(year) for year in earlier_years)
        raise ValueError(f'{item_id}: displayed dates {found} predate 1800. They may describe a person\'s life or an inventory item. Add an explicit storyPeriod={{"startYear": ..., "endYear": ...}} for the documented narrative; do not infer it from the era or display label.')
    return None

def a(href, label, attrs=""):
    return f'<a href="{escape(href,quote=True)}"{attrs}>{escape(label)}</a>'

def place_reading(reading):
    """Share one escaped, translatable passage between the place page and map."""
    article = reading["article"]
    context = reading["context"]
    for url in (article["url"], article["scan"], context["url"]):
        if urlparse(url).scheme != "https" or not urlparse(url).netloc:
            raise ValueError(f"Invalid place reading link: {url}")
    if not re.fullmatch(r"[a-z0-9-]+", reading["id"]):
        raise ValueError("Invalid place reading anchor")
    text = "".join(f'<p>{escape(line(p))}</p>' for p in reading["paragraphs"])
    title = a(article["url"], article["title"], ' lang="it" translate="no"')
    page = a(article["scan"], line(article["page"]),
             ' aria-label="' + escape(line(article["scanLabel"]), quote=True) + '"')
    return (f'<section class="essay-section place-reading" id="{reading["id"]}">'
            f'<h2>{escape(line(reading["title"]))}</h2>{text}'
            f'<footer class="study-refs"><p>{escape(article["author"])}, «{title}», '
            f'<cite translate="no">{escape(article["journal"])}</cite>, '
            f'<span>{escape(line(article["issue"]))}</span>, {page}.</p>'
            f'<p>{a(context["url"], line(context["label"]))}</p></footer></section>')

def refs(items, anchor_prefix=None):
    out = []
    for number, source in enumerate(items, 1):
        detail = line(source.get("detail"))
        page_pdf = source.get("pagePdf")
        page_attr = ""
        if page_pdf:
            target = urlparse(page_pdf)
            if target.scheme != "https" or not target.netloc or target.fragment:
                raise ValueError(f"Invalid PDF for page references: {page_pdf}")
            page_attr = f' data-page-pdf="{escape(page_pdf, quote=True)}"'
        annotation = f'<p{page_attr}>{escape(detail)}</p>' if detail else ""
        title_anchor = f' id="{escape(anchor_prefix + str(number) + "-titolo",quote=True)}"' if anchor_prefix else ""
        link = a(source["url"],source["title"],title_anchor + ' translate="no"')
        attribution = [line(source.get(field)) for field in ("by","date")]
        original_byline = not isinstance(source.get("by"), dict)
        credit = " · ".join((('<span translate="no">' if i==0 and original_byline else '<span data-original-names>') + escape(part) + '</span>') for i,part in enumerate(attribution) if part)
        author = f'<small class="research-citation">{credit}</small>' if credit else ""
        anchor = f' id="{escape(anchor_prefix + str(number),quote=True)}"' if anchor_prefix else ""
        out.append(f'<li{anchor}>{link}{author}{annotation}</li>')
    tag = "ol" if anchor_prefix else "ul"
    return f'<{tag} class="research-sources">' + "".join(out) + f"</{tag}>"

def bibliography_sections(data):
    return data["places"] if "places" in data else data.get("chapters", [])


# Only works reviewed against their title page or a catalogue record.
# Several articles can share a PDF. A URL alone is never an author match.
RIS_REVIEWED = json.loads((SITE / ".redazione/ris-reviewed.json").read_text(encoding="utf-8"))

def ris_description(source):
    title = " ".join(source["title"].split())
    base = source["url"].partition("#")[0]
    entry = RIS_REVIEWED.get(base)
    if entry and source["title"] in entry["matchTitles"]:
        record = entry
    else:
        record = source.get("ris", {})
    fields = []

    def emit(tag, value):
        if not isinstance(value, str) or not value.strip() or len(value.splitlines()) != 1:
            raise ValueError(f"Bad RIS value for {tag} in {base}")
        fields.append(f"{tag}  - {' '.join(value.split())}")

    emit("TY", record.get("type", "ELEC"))
    emit("TI", record.get("title", title))
    for role, tag in (("authors", "AU"), ("editors", "A2")):
        people = record.get(role, [])
        if not isinstance(people, list):
            raise ValueError(f"Invalid RIS creator list in {base}")
        for person in people:
            emit(tag, person)
    for key, tag in (("editor", "A2"), ("container", "T2"), ("volume", "VL"), ("issue", "IS"),
                     ("start", "SP"), ("end", "EP"), ("publisher", "PB"), ("city", "CY"),
                     ("isbn", "SN"), ("number", "SN"), ("doi", "DO")):
        if value := record.get(key):
            emit(tag, value)
    year = record.get("year", source.get("date"))
    if isinstance(year, str) and re.fullmatch(r"[0-9]{4}", year):
        emit("PY", year)
    # Retain exact locator in UR, and keep the original credit for unsigned items.
    notes = []
    if title != record.get("title", title):
        notes.append(title)
    for key in ("by", "date"):
        text = " ".join(line(source.get(key)).split())
        if text and text != year:
            notes.append(text)
    if record:
        notes.append(" ".join(line(source.get("detail")).split()))
    if note := " · ".join(filter(None, notes)):
        emit("N1", note)
    if pdf := source.get("pagePdf"):
        emit("L1", pdf)
    return fields

def ris_bibliography(chapters):
    """Keep sources in reading order, retaining distinct pages of the same publication."""
    records = []
    seen_urls = set()
    for chapter in chapters:
        for item in chapter.get("printReferences", []):
            title = " ".join(item["title"].split())
            note = " ".join(line(item.get("detail")).split())
            records.extend(["TY  - GEN", f"TI  - {title}"])
            if note:
                records.append(f"N1  - {note}")
            records.extend(["ER  -", ""])
        for source in chapter.get("sources", []):
            title = source.get("title")
            url = source.get("url")
            parsed = urlparse(url) if isinstance(url, str) else None
            if not isinstance(title, str) or not title.strip():
                raise ValueError(f'RIS source has no original title in {chapter["id"]}')
            if (parsed is None or parsed.scheme not in {"https", "http"} or not parsed.netloc
                    or "\r" in url or "\n" in url):
                raise ValueError(f'RIS source has an invalid URL in {chapter["id"]}: {url!r}')
            if url in seen_urls:
                continue
            seen_urls.add(url)
            fields = ris_description(source)
            fields.extend((f"UR  - {url}", "ER  -", ""))
            records.extend(fields)
    return "\n".join(records)

def write_ris_bibliography(data):
    sections = bibliography_sections(data)
    if not any(section.get("sources") or section.get("printReferences") for section in sections):
        return
    path = SITE / "studi" / data["id"] / "bibliography.ris"
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as output:
        output.write(ris_bibliography(sections))

def study_opening(data):
    # Keep the opening links in chapter order, including when an editor moves a story.
    paragraphs = []
    for chapter in data.get("chapters", []):
        lead = chapter.get("opening")
        if not lead:
            continue
        link = a("#" + chapter["id"], lead["name"], ' translate="no"')
        text = line(lead["text"])
        separator = "" if text.startswith(",") else " "
        paragraphs.append(f'<p class="study-intro">{link}{separator}{escape(text)}</p>')
    if paragraphs:
        return "".join(paragraphs)
    return "".join(f'<p class="study-intro">{escape(line(part))}</p>'
                   for part in [data["intro"], *data.get("openingContinuation", [])])

def shell(data, content):
    slug, title, intro = data["id"],line(data["title"]),line(data["intro"])
    subtitle = f'<p class="study-subtitle">{escape(line(data["subtitle"]))}</p>' if data.get("subtitle") else ""
    url = BASE+"studi/"+slug+"/"
    lesson_id = data.get("handoutChapter") or ("lezione" if data.get("lessonPack") else None)
    pack_class = " classroom-pack" if lesson_id else ""
    print_button = ""
    if lesson_id:
        chapter_ids = {chapter["id"] for chapter in data["chapters"]}
        if lesson_id not in chapter_ids:
            raise ValueError(f"{slug}: missing classroom chapter {lesson_id}")
        visit = a("#sosta-piazza-fiume", "Inizia la passeggiata") if "sosta-piazza-fiume" in chapter_ids else ""
        tools_label = "Fascicolo per la classe e per la visita" if visit else "Fascicolo per la classe"
        student_sheet = ""
        if data.get("handoutChapter"):
            student_sheet = '<a data-edition-file href="scheda-studente.pdf" download>Scheda per gli studenti (PDF)</a>'
        print_button = (f'<nav class="study-tools" aria-label="{tools_label}">'
                        + a("#" + lesson_id, "Vai alla lezione") + visit + student_sheet
                        + '<a data-edition-file href="fascicolo.pdf" download>Scarica il fascicolo in PDF</a>'
                        '<a data-edition-file href="fascicolo.html" download>Scarica la pagina per il telefono</a>'
                        '<button type="button" class="button outline" data-print-pack hidden>Stampa il fascicolo</button></nav>')
    nav = [("index.html#vite","Storie"),("index.html#atlante","Periodi"),("index.html#luoghi","Luoghi"),("index.html#carta","Carta"),("video/index.html","Video"),("index.html#percorsi","Dossier"),("index.html#fonti","Fonti"),("studi/index.html","Studi")]
    links = "".join(a("../../"+href,label) for href,label in nav)
    figure = ""
    image = data.get("image")
    if image and (SITE / image["src"]).is_file():
        src, credit = escape(image["src"]), escape(line(image["credit"]))
        if image.get("url"): credit = a(image["url"],line(image["credit"]))
        if image.get("licenseUrl"): credit += " · " + a(image["licenseUrl"],line(image.get("license")) or "Licenza")
        frame = ""
        if image.get("portrait"):
            width = int(image["width"])
            frame = f' class="portrait-plate" style="--original-width:{width}px"'
        preview = image.get("preview")
        rendition = escape(preview["src"], quote=True) if preview else src
        sizes = ""
        if preview:
            sizes = (f' srcset="../../{rendition} {preview["width"]}w, ../../{src} {image["width"]}w"'
                     ' sizes="(max-width: 760px) 90vw, 42vw"')
        dimensions = f' width="{image["width"]}" height="{image["height"]}"' if image.get("width") and image.get("height") else ""
        figure_url = "../../" + src
        if chapter_id := image.get("readInChapter"):
            chapter = next((c for c in data.get("chapters", []) if c["id"] == chapter_id), {})
            if chapter.get("facsimile", {}).get("src") != image["src"]:
                raise ValueError(f'Opening image missing from {slug}/{chapter_id}')
            figure_url = "#documento-" + escape(chapter_id, quote=True)
        figure = f'<figure{frame}><a href="{figure_url}"><img fetchpriority="high" src="../../{rendition}"{sizes}{dimensions} alt="{escape(line(image["alt"]),quote=True)}"></a><figcaption>{credit}</figcaption></figure>'
    if pair := data.get("openingPages"):
        chapters = {c["id"]: c for c in data["chapters"]}
        pages = []
        for item in pair["pages"]:
            chapter = chapters[item["chapter"]]
            plate = chapter["facsimile"]
            thumb = escape(item["preview"], quote=True)
            label = escape(line(item["label"]))
            pages.append(f'<a href="#documento-{chapter["id"]}"><img width="{plate["width"]}" height="{plate["height"]}" src="../../{thumb}" alt=""><span>{label}</span></a>')
        figure = f'<figure class="paired-editions"><div>{"".join(pages)}</div><figcaption>{escape(line(pair["caption"]))}</figcaption></figure>'
    photo = (image.get("shareSrc") or image["src"]) if image else data.get("shareSrc") or HOME[slug][2]
    if data.get("openingPages"):
        image = data["openingPages"]
        photo = image["shareSrc"]
    sharing = ""
    citation_tools = '<script data-tools defer src="../../strumenti-lettura.js"></script>'
    sections = bibliography_sections(data)
    has_print = any(section.get("printReferences") for section in sections)
    bibliography_download = ""
    if has_print or any(section.get("sources") for section in sections):
        bibliography_download = '<p><a class="cite-action" href="bibliography.ris" download>Scarica la bibliografia in formato RIS</a></p>'
        if not has_print:
            bibliography_download += '<p class="research-citation">Apri il file RIS in Zotero. Le voci controllate sul frontespizio o in catalogo comprendono anche il tipo di pubblicazione e i dati bibliografici disponibili.</p>'
    if any({"interview", "recording", "film", "archiveAudio", "wburAudio"} & c.keys() for c in data.get("chapters", [])):
        citation_tools += '<script data-tools defer src="../../lettori-dossier.js"></script>'
    if image and image.get("shareSrc"):
        sharing = ('<meta property="og:image:alt" content="'
                   + escape(line(image["shareAlt"]), quote=True) + '">')
    citation = (f'<details class="reading-detail reading-citation" data-reading-citation data-citation-kind="study">'
                f'<summary><span>Cita questo studio</span></summary><div>'
                f'<p><cite data-citation-title>{escape(title)}</cite>. Tracce di confine.</p>'
                f'<p class="citation-permalink"><span>Collegamento permanente: </span>'
                f'<a data-citation-permalink translate="no" href="{escape(url,quote=True)}">{escape(url)}</a></p>'
                f'{bibliography_download}'
                f'<button class="cite-action" type="button" data-reading-cite hidden>Copia la citazione</button>'
                f'<span class="citation-feedback" role="status" aria-live="polite"></span></div></details>')
    return f'''<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(title)} · Tracce di confine</title><link rel="home" href="{BASE}"><link rel="canonical" href="{url}">
<meta name="description" content="{escape(intro,quote=True)}"><meta property="og:type" content="article"><meta property="og:title" content="{escape(title,quote=True)}"><meta property="og:description" content="{escape(intro,quote=True)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{BASE}{photo}">{sharing}<meta property="og:locale" content="it_IT">
<link rel="icon" href="../../assets/segno.svg" type="image/svg+xml"><link rel="stylesheet" href="../../stile.css"><link rel="stylesheet" href="../studi.css">{citation_tools}</head>
<body><a class="skip" href="#contenuto">Vai al contenuto</a><header class="masthead"><div class="wrap header-inner"><a class="brand" href="../../index.html"><img src="../../assets/segno.svg" alt="" width="39" height="39"><span>Tracce di confine</span></a><span class="brand-sub">Atlante storico<br>dell’Adriatico orientale</span><nav aria-label="Navigazione principale">{links}</nav></div></header>
<main class="wrap study-page{pack_class}" id="contenuto" tabindex="-1"><nav class="crumbs" aria-label="Posizione">{a("../index.html","Studi")}<span aria-hidden="true">/</span><span>{escape(title)}</span></nav>
<header class="study-opening research-opening"><div><p class="micro overline">{escape(line(data.get("periodLabel") or HOME[slug][0]))}</p><h1>{escape(title)}</h1>{subtitle}{study_opening(data)}{print_button}</div>{figure}</header>
{content}
{citation}
<footer class="study-footer">{a("../index.html#ricerche","Altri percorsi di ricerca")}{a("../../index.html#fonti","Fonti e bibliografia dell’atlante")}</footer></main>
<footer class="page-foot"><div class="wrap foot-inner"><a class="foot-brand" href="../../index.html">Tracce di confine</a><span>Atlante storico e documentario</span><a class="foot-credits-link" href="../../crediti-riproduzioni/index.html" data-credit-link="yes">Crediti e riproduzioni</a></div></footer></body></html>
'''

def journey_map(journey):
    """Place source links on the corresponding points of the Natural Earth Mediterranean sheet."""
    if journey.get("map", {}).get("projection") == "EPSG:3857":
        return regional_journey_map(journey)
    marks, rows = [], []
    for number, stop in enumerate(journey["stops"], 1):
        x, y = (stop["lon"] - 10) / 25 * 100, (46 - stop["lat"]) / 19 * 100
        if not (0 <= x <= 100 and 0 <= y <= 100):
            raise ValueError(f'Itinerary stop falls outside the Mediterranean sheet: {stop["name"]}')
        label = escape(line(stop["short"]))
        side = "left" if x > 62 or number == 2 else "right"
        marks.append(f'<a href="#scalo-{number}" class="journey-marker {side}" style="left:{x:.4f}%;top:{y:.4f}%"><span class="stop-symbol">{number}</span><b>{label}</b></a>')
        source = a(stop["sourceUrl"],"Fonte della tappa")
        rows.append(f'<li id="scalo-{number}" tabindex="-1"><h3>{escape(line(stop["name"]))}</h3><p>{escape(line(stop["detail"]))}</p>{source}</li>')
    credit = a("https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/","Natural Earth 1:10m",' translate="no"')
    return (f'<section id="itinerario"><h2>{escape(line(journey["title"]))}</h2><p>{escape(line(journey["note"]))}</p>'
            f'<div class="journey-layout"><figure><div class="journey-map"><img src="../../assets/mediterraneo-el-shatt.svg" width="750" height="720" alt="">'
            '<span class="sea-name adriatic">Mare Adriatico</span><span class="sea-name ionian">Mar Ionio</span><span class="sea-name mediterranean">Mar Mediterraneo</span>'
            f'{"".join(marks)}<span class="journey-scale"><span>250 km · 37° N</span></span></div><figcaption><span>Base cartografica</span> · {credit}</figcaption></figure><ol class="journey-stops">{"".join(rows)}</ol></div></section>')

def regional_journey_map(journey):
    """Place the documented stops on a registered EPSG:3857 map."""
    from math import log, pi, radians, tan

    spec = journey["map"]
    bounds = spec["bounds"]
    width, height = int(spec["width"]), int(spec["height"])
    radius = 6378137.0

    def project(lon, lat):
        lat = max(-85.05112878, min(85.05112878, float(lat)))
        return radius * radians(float(lon)), radius * log(tan(pi / 4 + radians(lat) / 2))

    west, south = project(bounds["west"], bounds["south"])
    east, north = project(bounds["east"], bounds["north"])

    def position(lon, lat):
        x, y = project(lon, lat)
        px = (x - west) / (east - west) * 100
        py = (north - y) / (north - south) * 100
        if not (0 <= px <= 100 and 0 <= py <= 100):
            raise ValueError(f'Itinerary point falls outside its regional map: {lon}, {lat}')
        return px, py

    marks, rows, references = [], [], []
    story_label = line(spec["storyLinkLabel"])
    coordinate_label = line(spec["coordinateLinkLabel"])
    for number, stop in enumerate(journey["stops"], 1):
        x, y = position(stop["lon"], stop["lat"])
        label = escape(line(stop["short"]))
        side = stop.get("side", "right")
        if side not in {"left", "right"}:
            raise ValueError(f'Invalid regional map label side for {stop["name"]}')
        marks.append(
            f'<a href="#scalo-{number}" class="journey-marker {side}" style="left:{x:.4f}%;top:{y:.4f}%">'
            f'<span class="stop-symbol">{number}</span><b>{label}</b></a>'
        )
        source_links = [a(source["url"], line(source["label"])) for source in stop.get("sources", [])]
        if not source_links and stop.get("sourceUrl"):
            source_links.append(a(stop["sourceUrl"], story_label))
        if stop.get("coordinateUrl"):
            source_links.append(a(stop["coordinateUrl"], coordinate_label))
        rows.append(
            f'<li id="scalo-{number}" tabindex="-1"><h3>{escape(line(stop["name"]))}</h3>'
            f'<p>{escape(line(stop["detail"]))}</p>{" · ".join(source_links)}</li>'
        )

    for point in spec.get("contextPoints", []):
        x, y = position(point["lon"], point["lat"])
        references.append(
            f'<span class="journey-context-marker" style="left:{x:.4f}%;top:{y:.4f}%" aria-hidden="true">'
            f'<b>{escape(line(point["name"]))}</b><i></i></span>'
        )

    references.append(map_labels(spec))
    credits = map_credits(spec)
    related = ""
    if detail := spec.get("relatedMap"):
        related = a(detail["href"], line(detail["label"]), ' class="map-detail-link"')
    projection = escape(line(spec["projectionLabel"]))
    src = escape(spec["src"], quote=True)
    srcset = escape(spec["srcset"], quote=True)
    map_image = (
        f'<img src="{src}" srcset="{srcset}" sizes="(max-width: 850px) 100vw, 58vw" '
        f'width="{width}" height="{height}" alt="" decoding="async" loading="lazy">'
    )
    return (
        f'<section id="itinerario"><h2>{escape(line(journey["title"]))}</h2><p>{escape(line(journey["note"]))}</p>'
        f'<div class="journey-layout"><figure><div class="journey-map journey-map--regional" '
        f'style="--journey-map-ratio:{width}/{height}">{map_image}{"".join(references)}{"".join(marks)}</div>'
        f'<figcaption>{escape(line(spec["creditPrefix"]))} {credits} · <span>{projection}</span>{related}</figcaption>'
        f'</figure><ol class="journey-stops">{"".join(rows)}</ol></div></section>'
    )

def map_credits(spec):
    return " · ".join(a(item["url"], item["label"], ' translate="no"') for item in spec["credits"])


def map_labels(spec):
    labels = []
    for label in spec.get("labels", []):
        x, y = label["position"]
        labels.append(f'<span class="map-region" style="left:{x}%;top:{y}%">{escape(line(label["name"]))}</span>')
    return "".join(labels)


def reference_map(spec):
    marks, notes = [], []
    for point in spec["points"]:
        x, y = point["position"]
        if not (0 <= x <= 100 and 0 <= y <= 100):
            raise ValueError(f"Point outside map: {point['place']}")
        label = escape(line(point["name"]))
        target = "riferimento-" + point["place"]
        side = point.get("labelSide", "below")
        if side not in {"below", "above", "right", "upper-right", "lower-right"}:
            raise ValueError(f"Unknown map label position: {side}")
        marks.append(f'<a class="reference-point" data-side="{side}" href="#{target}" style="left:{x}%;top:{y}%"><b>{label}</b></a>')
        source = a(point["url"], line(point["credit"]))
        notes.append(f'<li id="{target}" tabindex="-1"><h4>{a("../../luoghi/" + point["place"] + "/index.html", line(point["name"]))}</h4>'
                     f'<p>{escape(line(point["note"]))}</p>{source}</li>')
    marks.append(map_labels(spec))
    credits = map_credits(spec)
    return (f'<section class="reference-map" id="{spec["id"]}"><h3>{escape(line(spec["title"]))}</h3>'
            f'<div class="journey-layout"><figure><div class="journey-map">'
            f'<img src="../../{spec["small"]}" srcset="../../{spec["small"]} 800w, ../../{spec["src"]} 1600w" '
            f'sizes="(max-width: 850px) 95vw, 45vw" width="1600" height="1232" alt="{escape(line(spec["alt"]), quote=True)}" loading="lazy">'
            f'{"".join(marks)}<span class="journey-scale" style="width:{spec["scalePercent"]}%"><span>{escape(spec["scale"])}</span></span>'
            f'</div><figcaption>{escape(line(spec["caption"]))} {credits}</figcaption></figure>'
            f'<ul class="reference-notes">{"".join(notes)}</ul></div></section>')


def document_pages(chapter):
    if "facsimile" not in chapter:
        if chapter.get("additionalFacsimiles"):
            raise ValueError(f'Additional pages require a first facsimile in {chapter["id"]}')
        return []
    return [(chapter["id"], chapter["facsimile"]),
            *((entry["id"], entry) for entry in chapter.get("additionalFacsimiles", []))]


def citation_documents(chapter):
    """Match a citation to a local page, including different pages of the same publication."""
    pages = dict(document_pages(chapter))
    targets = {}
    for source in chapter["sources"]:
        url = source["url"]
        addresses = {url, source.get("pdfUrl")}
        matches = [slug for slug, page in pages.items()
                   if page["url"] in addresses or page["url"].split("#")[0] in addresses]
        if matches:
            targets[url] = matches[0]
        for number, slug in source.get("pageByParagraph", {}).items():
            index = int(number)
            if (slug not in pages or not 1 <= index <= len(chapter["paragraphSources"])
                    or url not in chapter["paragraphSources"][index - 1]):
                raise ValueError(f'Invalid local citation in {chapter["id"]}, paragraph {number}')
            targets[url, index] = slug
    return targets


def sheet_details(image, doc_slug):
    links = []
    width, height = image["width"], image["height"]
    for detail in image.get("details", []):
        x, y, w, h = detail["rect"]
        if min(x, y) < 0 or min(w, h) <= 0 or x + w > width or y + h > height:
            raise ValueError(f"Detail outside document {doc_slug}: {detail['rect']}")
        fractions = (x / width, y / height, w / width, h / height)
        area = ",".join(str(round(value * 10000)) for value in fractions)
        href = f"?area-{doc_slug}={area}#documento-{doc_slug}"
        links.append(a(href, line(detail["label"])))
    if not links:
        return ""
    return '<nav class="sheet-details" aria-label="Particolari del documento">' + "".join(links) + '</nav>'


def caption_index(chapter, pages):
    index = chapter["captionIndex"]
    identifier = "nomi-" + chapter["id"]
    groups = []
    for doc_id, image in pages:
        if not image.get("captionRows"):
            continue
        rows = []
        for number, row in enumerate(image["captionRows"], 1):
            names = ", ".join(f'<span data-caption-name translate="no">{escape(name)}</span>' for name in row["names"])
            rows.append(f'<div data-caption-row id="fila-{doc_id}-{number}"><dt>{escape(line(row["label"]))}</dt><dd>{names}</dd></div>')
        original = a("#documento-" + doc_id, line(image["pageLabel"]))
        groups.append(f'<div data-caption-group><h3>{original}</h3><dl>{"".join(rows)}</dl></div>')
    if not groups:
        raise ValueError(f'No named rows for {identifier}')
    return (f'<details class="caption-index" id="{identifier}" data-caption-index>'
            f'<summary>{escape(line(index["title"]))}</summary><p>{escape(line(index["note"]))}</p>'
            f'<div role="search" hidden><label for="{identifier}-query">Cerca tra i nomi delle didascalie</label>'
            f'<div class="caption-query"><input id="{identifier}-query" type="search" aria-controls="{identifier}-results">'
            '<button type="button" hidden>Azzera la ricerca</button></div>'
            '<p role="status" aria-atomic="true"><span data-count hidden><span>Corrispondenze nelle didascalie</span> · <output></output></span>'
            '<span data-empty hidden>Nessuna corrispondenza. Prova con una parte del cognome.</span></p></div>'
            f'<div id="{identifier}-results">{"".join(groups)}</div></details>')


def source_comparison(table, chapter):
    columns = table["headers"]
    rows = table["rows"]
    if not columns or not rows or any(len(row) != len(columns) for row in rows):
        raise ValueError(f'Invalid comparison dimensions in {chapter["id"]}')
    row_urls = table.get("rowSourceUrls")
    single_url = table.get("sourceUrl")
    if bool(single_url) == bool(row_urls) or (row_urls and len(row_urls) != len(rows)):
        raise ValueError(f'Expected one source for the table or one per row in {chapter["id"]}')
    references = {source["url"] for source in chapter["sources"]}
    if not set(row_urls or [single_url]).issubset(references):
        raise ValueError(f'Unlisted table source in {chapter["id"]}')

    headings = "".join(f'<th role="columnheader" scope="col">{escape(line(col))}</th>' for col in columns)
    body = []
    for index, (label, *values) in enumerate(rows):
        row_title = a(row_urls[index], line(label)) if row_urls else escape(line(label))
        cells = []
        for header, value in zip(columns[1:], values):
            mobile_label = f'<span class="comparison-label" aria-hidden="true">{escape(line(header))}</span>' if row_urls else ""
            cells.append(f'<td role="cell">{mobile_label}{escape(line(value))}</td>')
        body.append(f'<tr role="row"><th role="rowheader" scope="row">{row_title}</th>{"".join(cells)}</tr>')
    action = " " + a(single_url, "Apri la fonte") if single_url else ""
    style = " study-comparison" if row_urls else ""
    return (f'<figure class="study-source-table{style}"><table role="table"><caption>{escape(line(table["caption"]))}</caption>'
            f'<thead role="rowgroup"><tr role="row">{headings}</tr></thead>'
            f'<tbody role="rowgroup">{"".join(body)}</tbody></table>'
            f'<figcaption>{escape(line(table["note"]))}{action}</figcaption></figure>')


def chapters_page(data, names):
    chapters = data["chapters"]
    document_ids = [slug for chapter in chapters for slug, _ in document_pages(chapter)]
    if len(set(document_ids)) != len(document_ids) or any(not re.fullmatch(r"[a-z0-9-]+", doc_id) for doc_id in document_ids):
        raise ValueError(f'Invalid or repeated facsimile identifier in {data["id"]}')
    toc = "".join("<li>"+a("#"+c["id"],line(c["title"]))+"</li>" for c in chapters)
    sections = []
    if "journey" in data:
        sections.append(journey_map(data["journey"]))
        toc = "<li>"+a("#itinerario",line(data["journey"]["title"]))+"</li>"+toc
    for c in chapters:
        paragraph_sources = c.get("paragraphSources")
        source_anchor_prefix = f'fonte-{data["id"]}-{c["id"]}-'
        if paragraph_sources is None:
            paragraphs = "".join(
                f'<p id="passo-{c["id"]}-{index}">{escape(line(paragraph))}</p>'
                for index, paragraph in enumerate(c["paragraphs"], 1)
            )
        else:
            source_urls = [source["url"] for source in c["sources"]]
            valid_source_urls = all(
                isinstance(url, str) and urlparse(url).scheme in {"https", "http"} and urlparse(url).netloc
                for url in source_urls
            )
            if (not isinstance(paragraph_sources, list)
                    or len(paragraph_sources) != len(c["paragraphs"])
                    or not valid_source_urls
                    or len(set(source_urls)) != len(source_urls)):
                raise ValueError(f'Invalid paragraph references in {data["id"]}/{c["id"]}')
            source_numbers = {url: number for number, url in enumerate(source_urls, 1)}
            documents = citation_documents(c)
            rendered_paragraphs = []
            for index, (paragraph, urls) in enumerate(zip(c["paragraphs"], paragraph_sources), 1):
                if (not isinstance(urls, list) or not urls
                        or any(not isinstance(url, str) or url not in source_numbers for url in urls)):
                    raise ValueError(f'Invalid paragraph references in {data["id"]}/{c["id"]}/{index}')
                citations = []
                for url in dict.fromkeys(urls):
                    number = source_numbers[url]
                    target = f'{source_anchor_prefix}{number}'
                    page = documents.get((url, index), documents.get(url))
                    local = f' data-local-document="documento-{escape(page, quote=True)}"' if page else ""
                    citations.append(
                        f'<a class="paragraph-citation" href="#{escape(target,quote=True)}"{local} '
                        f'aria-describedby="{escape(target + "-titolo",quote=True)}">'
                        f'<span class="sr-only">Rimando alla fonte</span> <span>[{number}]</span></a>'
                    )
                rendered_paragraphs.append(
                    f'<p id="passo-{c["id"]}-{index}">{escape(line(paragraph))}'
                    f'<span class="paragraph-citations">{" ".join(citations)}</span></p>'
                )
            paragraphs = "".join(rendered_paragraphs)
        if originals := c.get("originals"):
            available = {source["url"] for source in c["sources"]}
            links = []
            for entry in originals:
                if entry["url"] not in available:
                    raise ValueError(f'Unlisted original in {data["id"]}/{c["id"]}: {entry["url"]}')
                links.append('<li>' + a(entry["url"], line(entry["label"]))
                             + f'<p>{escape(line(entry["note"]))}</p></li>')
            paragraphs += ('<aside class="chapter-originals"><h3>Leggi gli originali</h3>'
                           + '<ul>' + "".join(links) + '</ul></aside>')
        pack = data.get("lessonPack")
        if pack and c["id"] == "lezione":
            paragraphs += classroom.lesson(pack)
        if pack and c["id"] == "universita":
            paragraphs += classroom.seminar(pack)
        if c.get("worksheet") and c.get("instructorKey"):
            paragraphs += classroom.worksheet(c["worksheet"], c["instructorKey"])
        if "censusTable" in c:
            paragraphs += census_table.render(c["censusTable"], c["id"])
        if table := c.get("sourceTable"):
            paragraphs += source_comparison(table, c)
        media_readers = (
            ("interview", "intervista-", "Guarda l’intervista qui", "Apri l’intervista su YouTube"),
            ("recording", "registrazione-", "Ascolta la registrazione", "Apri la registrazione su YouTube"),
            ("film", "film-", "Guarda il filmato qui", "Apri il filmato su YouTube"),
        )
        for field, prefix, play_label, external_label in media_readers:
            media = c.get(field)
            if not media:
                continue
            video_id = media["youtubeId"]
            if not re.fullmatch(r'[A-Za-z0-9_-]{11}', video_id):
                raise ValueError(f'Invalid media identifier in {data["id"]}/{c["id"]}')
            watch_url = "https://www.youtube.com/watch?v=" + video_id
            if watch_url not in {source["url"] for source in c["sources"]}:
                raise ValueError(f'Recording missing from chapter sources: {watch_url}')
            start = media.get("startSeconds", 0)
            if type(start) is not int or start < 0 or start >= media.get("durationSeconds", 1):
                raise ValueError(f'Invalid opening time in {data["id"]}/{c["id"]}: {start}')
            embed_start = f"&amp;start={start}" if start else ""
            watch_start = f"&t={start}s" if start else ""
            panel = prefix + escape(c["id"], quote=True)
            title = escape(line(media["title"]), quote=True)
            moments = []
            last_second = -1
            for moment in media.get("moments", []):
                second = moment["seconds"]
                if type(second) is not int or second <= last_second or second >= media["durationSeconds"]:
                    raise ValueError(f'Invalid film time in {data["id"]}/{c["id"]}: {second}')
                last_second = second
                stamp = f'{second//60}:{second%60:02}'
                moments.append(
                    f'<li id="passaggio-{panel}-{second}"><a href="{escape(watch_url, quote=True)}&amp;t={second}s" data-film-moment="{second}"'
                    f' aria-controls="{panel}"><time datetime="PT{second}S">{stamp}</time>'
                    f'<span>{escape(line(moment["label"]))}</span></a>'
                    f'<button type="button" class="cite-action" hidden data-cite-seconds="{second}">Cita il passaggio</button></li>'
                )
            timeline = '<ol class="film-moments">' + "".join(moments) + '</ol>' if moments else ""
            paragraphs += (f'<div class="verg-external chapter-interview"><h3>{title}</h3>'
                           f'<p>{escape(line(media["credit"]))}</p>{timeline}<button class="button outline" type="button"'
                           f' hidden data-remote-reader="film" data-title="{title}"'
                           f' data-url="https://www.youtube-nocookie.com/embed/{video_id}?playsinline=1&amp;rel=0{embed_start}"'
                           f' aria-controls="{panel}" aria-expanded="false">{play_label}</button> '
                           + a(watch_url + watch_start, external_label)
                           + f'<div id="{panel}" hidden></div></div>')
        if audio := c.get("archiveAudio"):
            record_url = audio["url"]
            archive_id = re.fullmatch(r"https://www\.radioradicale\.it/scheda/(\d+)/[\w-]+/?", record_url)
            if not archive_id or record_url not in {source["url"] for source in c["sources"]}:
                raise ValueError(f'Unlisted Radio Radicale recording in {data["id"]}/{c["id"]}')
            title = escape(line(audio["title"]), quote=True)
            panel = 'ascolto-' + escape(c["id"], quote=True)
            embed = f'https://www.radioradicale.it/scheda/{archive_id[1]}/iframe'
            paragraphs += (f'<div class="verg-external chapter-interview"><h3>{title}</h3>'
                           f'<p>{escape(line(audio["credit"]))}</p><button class="button outline" type="button"'
                           f' hidden data-remote-reader="audio" data-title="{title}" data-url="{embed}"'
                           f' aria-controls="{panel}" aria-expanded="false">Ascolta la registrazione</button> '
                           + a(record_url, "Apri la scheda di Radio Radicale")
                           + f'<div id="{panel}" hidden></div></div>')
        if audio := c.get("wburAudio"):
            record_url = audio["url"]
            parsed_url = urlparse(record_url)
            wbur_route = re.fullmatch(
                r"/onpoint/(20\d{2})/(0[1-9]|1[0-2])/([0-2]\d|3[01])/([a-z0-9][a-z0-9-]*)/?",
                parsed_url.path,
            )
            if (parsed_url.scheme != "https" or parsed_url.netloc != "www.wbur.org"
                    or parsed_url.query or parsed_url.fragment or not wbur_route
                    or record_url not in {source["url"] for source in c["sources"]}):
                raise ValueError(f'Unlisted or invalid WBUR interview in {data["id"]}/{c["id"]}')
            duration = audio.get("durationSeconds")
            if type(duration) is not int or duration <= 0:
                raise ValueError(f'Invalid WBUR audio duration in {data["id"]}/{c["id"]}')
            embed = "https://player.wbur.org/onpoint/" + "/".join(wbur_route.groups())
            title = escape(line(audio["title"]), quote=True)
            panel = 'ascolto-wbur-' + escape(c["id"], quote=True)
            paragraphs += (f'<div class="verg-external chapter-interview"><h3>{title}</h3>'
                           f'<p>{escape(line(audio["credit"]))}</p><button class="button outline" type="button"'
                           f' hidden data-remote-reader="audio" data-title="{title}" data-url="{embed}"'
                           f' aria-controls="{panel}" aria-expanded="false">Ascolta l’intervista su WBUR</button> '
                           + a(record_url, "Apri l’intervista su WBUR")
                           + f'<div id="{panel}" hidden></div></div>')
        if broadcast := c.get("broadcast"):
            watch_url = broadcast["watchUrl"]
            if watch_url not in {source["url"] for source in c["sources"]}:
                raise ValueError(f'Broadcast missing from chapter sources: {watch_url}')
            paragraphs += (f'<aside class="verg-external chapter-interview"><h3>{escape(line(broadcast["title"]))}</h3>'
                           f'<p>{escape(line(broadcast["credit"]))}</p>'
                           + a(watch_url, "Apri il servizio su RaiNews") + '</aside>')
        if c.get("evidence"):
            pairs = []
            for entry in c["evidence"]:
                original_lang = entry.get("originalLang")
                if original_lang and original_lang not in LANGS:
                    raise ValueError(f'Unknown source language in {data["id"]}/{c["id"]}: {original_lang}')
                attrs = f' lang="{original_lang}" translate="no"' if original_lang else ""
                reading = ""
                if translation := entry.get("translation"):
                    if not original_lang:
                        raise ValueError(f'Translated excerpt needs a source language in {data["id"]}/{c["id"]}')
                    # A translated document can name an official historical spelling verbatim.
                    reading = (f'<dd class="excerpt-translation" data-quote-reading="{original_lang}" data-original-names>'
                               f'{escape(line(translation))}</dd>')
                pairs.append(f'<div><dt>{escape(line(entry["label"]))}</dt><dd{attrs}>{escape(line(entry["value"]))}</dd>{reading}</div>')
            note = f'<p class="comparison-note">{escape(line(c["evidenceNote"]))}</p>' if c.get("evidenceNote") else ""
            paragraphs = note + '<dl class="source-comparison">' + "".join(pairs) + '</dl>' + paragraphs
        if c.get("referenceMap"):
            paragraphs += reference_map(c["referenceMap"])
        pages = document_pages(c)
        if c.get("captionIndex"):
            paragraphs += caption_index(c, pages)
        if len(pages) > 1:
            page_links = "".join(a("#documento-"+doc_id, line(plate["pageLabel"])) for doc_id, plate in pages)
            paragraphs += ('<nav class="document-pages" aria-label="Pagine del documento">'
                           f'<span>Pagine del documento</span>{page_links}</nav>')
        for doc_slug, image in pages:
            src = "../../" + image["src"]
            source = a(image["url"], line(image.get("sourceLabel")) or "Fascicolo originale", " data-original-source")
            if image.get("licenseUrl"):
                source += " · " + a(image["licenseUrl"], line(image["license"]), "" if isinstance(image["license"], dict) else ' translate="no"')
            if download := image.get("localPdf"):
                pdf = Path(download["src"])
                if pdf.is_absolute() or ".." in pdf.parts or pdf.suffix != ".pdf" or not (SITE / pdf).is_file():
                    raise ValueError(f'Invalid local PDF for {doc_slug}: {pdf}')
                source += " · " + a("../../" + pdf.as_posix(), line(download["label"]), " download")
            frame = " compact-facsimile" if image.get("compact") else ""
            if image.get("diagram"):
                frame += " diagram-facsimile"
            variants = ""
            if image.get("thumbWidth"):
                thumb = escape(image["thumb"], quote=True)
                variants = (f' srcset="../../{thumb} {image["thumbWidth"]}w, {escape(src,quote=True)} {image["width"]}w"'
                            ' sizes="auto, (max-width: 760px) 92vw, 800px"')
            for language, path in image.get("srcLanguages", {}).items():
                if language not in {"en", "sl"} or not (SITE / path).is_file():
                    raise ValueError(f'Invalid localized image for {doc_slug}: {language} {path}')
                variants += f' data-edition-src-{language}="../../{escape(path, quote=True)}"'
            doc_id = "documento-" + escape(doc_slug, quote=True)
            catalogue = image.get("catalogue", {})
            reference = next((s for s in c["sources"] if s["url"] == image["url"]), {})
            original_title = catalogue.get("originalTitle") or reference.get("title", "")
            date = line(catalogue.get("date") or reference.get("date"))
            actions = (f'<div class="facsimile-actions"><a href="#{doc_id}">Link a questo documento</a>'
                       f'<button type="button" class="cite-action" hidden data-study-cite'
                       f' data-original-title="{escape(original_title,quote=True)}" data-source-date="{escape(date,quote=True)}">'
                       'Copia la citazione</button><span class="citation-feedback" role="status"></span></div>')
            expanded = " open" if image.get("showInline") else ""
            reproduction = image.get("reproduction")
            if reproduction and reproduction not in {"atlas-original", "official-text"}:
                raise ValueError(f'Unknown reproduction terms for {doc_slug}')
            terms = f' data-study-reproduction="{reproduction}"' if reproduction else ""
            controls = (f'<div class="sheet-controls" hidden><button type="button" class="facsimile-zoom" aria-expanded="false" aria-controls="{doc_id}-tools {doc_id}-sheet">'
                        '<span>Ingrandisci il documento</span><span hidden>Documento intero</span></button>'
                        '<small>Puoi anche scegliere un punto sull’immagine.</small>'
                        f'<div id="{doc_id}-tools" class="sheet-tools" hidden>'
                        '<button type="button" data-smaller aria-label="Riduci ingrandimento">−</button>'
                        '<button type="button" data-larger aria-label="Aumenta ingrandimento">+</button>'
                        '<button type="button" data-share-area>Copia link al dettaglio</button>'
                        '<span class="citation-feedback" role="status"></span></div></div>')
            paragraphs += (f'<details class="chapter-facsimile{frame}"{expanded}><summary>{escape(line(image["title"]))}</summary>'
                           f'{sheet_details(image, doc_slug)}<figure id="{doc_id}" tabindex="-1"{terms}>{controls}<div class="facsimile-sheet" id="{doc_id}-sheet"><img loading="lazy" src="{escape(src,quote=True)}"{variants} width="{image["width"]}" height="{image["height"]}" alt="{escape(line(image["alt"]),quote=True)}"></div>'
                           f'<figcaption>{escape(line(image["caption"]))} {source}{actions}</figcaption></figure></details>')
        people = [a("../../persone/"+slug+"/index.html",names[slug]) for slug in c.get("people",[]) if slug in names]
        place = c["placeId"]
        links = [a("../../luoghi/lanischie/index.html","Lanischie")] if place == "lanischie" else [a("../../index.html#luoghi/"+place,PLACE_LABELS.get(place,place.capitalize()))]
        links.extend(people)
        links.extend(a("../../"+item["href"],line(item["title"])) for item in c.get("extraRoutes",[]))
        print_refs = "".join(
            '<p><cite translate="no">' + escape(item["title"]) + '</cite></p><p>'
            + escape(line(item["detail"])) + '</p>' for item in c.get("printReferences", [])
        )
        years_label = line(c.get("yearsLabel") or c["years"])
        sections.append(f'<section id="{escape(c["id"])}"><p class="micro overline">{escape(years_label)}</p><h2>{escape(line(c["title"]))}</h2>{paragraphs}<aside class="study-reading"><h3>Documenti e studi</h3>{print_refs}{refs(c["sources"], source_anchor_prefix if paragraph_sources is not None else None)}</aside><nav class="study-people" aria-label="Luoghi e persone">{"".join(links)}</nav></section>')
    companions = [a("../../persone/"+p["id"]+"/index.html", line(p["companionLabel"]))
                  for p in data.get("people", []) if p.get("companionLabel")]
    companion_links = '<p class="study-people">' + "".join(companions) + '</p>' if companions else ""
    return shell(data,f'{companion_links}<div class="study-layout"><nav class="study-index" aria-label="Indice del percorso"><h2>In questo percorso</h2><ol>{toc}</ol></nav><div class="study-chapters">{"".join(sections)}</div></div>')

def name_story_index(rows, people, chapter_titles):
    if not rows:
        return ""
    places = json.loads((SITE / "edizioni/toponimi.json").read_text())["places"]
    lexicon = {place["it"]: place for place in places}
    entries = []
    seen = set()
    for row in rows:
        identifier = row["id"]
        if identifier in seen:
            raise ValueError(f"Duplicate story place: {identifier}")
        seen.add(identifier)
        place = lexicon[row["place"]]
        forms = dict.fromkeys([place["it"], place["sl"], *place["forms"]])
        search = escape(" / ".join(forms), quote=True)
        label = " / ".join(dict.fromkeys([place["it"], place["sl"]]))
        links = [a(f'../../persone/{pid}/index.html', people[pid], ' translate="no"') for pid in row.get("people", [])]
        if route := row.get("study"):
            slug, anchor = route
            links.append(a(f'../../studi/{slug}/index.html#{anchor}', chapter_titles[slug, anchor]))
        if film := row.get("film"):
            target = SITE / "video" / film["slug"] / "index.html"
            if not all(re.fullmatch(r'[a-z0-9-]+', film[key]) for key in ("slug", "anchor")) or not target.is_file():
                raise ValueError(f'Invalid film destination in {identifier}')
            links.append(a(f'../../video/{film["slug"]}/index.html#{film["anchor"]}', line(film["label"])))
        if not links:
            raise ValueError(f"Story place has no narrative destination: {identifier}")
        if source := row.get("nameSource"):
            links.append(a(source["url"], source["title"], ' translate="no"'))
        items = "".join(f"<li>{link}</li>" for link in links)
        entries.append(f'<li id="nome-{escape(identifier, quote=True)}" data-name-story data-search="{search}">'
                       f'<h2 data-place-key="{escape(place["it"], quote=True)}">{escape(label)}</h2><p>{escape(line(row["note"]))}</p><ul>{items}</ul></li>')
    return ('<details id="luoghi-nelle-storie" class="name-story-index"><summary>Altri luoghi nelle storie</summary>'
            f'<ul class="name-story-list">{"".join(entries)}</ul></details>')

def gazetteer(data, people, chapter_titles):
    cards = []
    for p in data["places"]:
        forms = p["forms"]
        groups = p.get("formGroups", [{"forms":forms}])
        display = " / ".join(dict.fromkeys(f["name"] for group in groups for f in group["forms"]))
        tables = []
        for group in groups:
            heading = f'<h3>{escape(line(group["label"]))}</h3>' if "label" in group else ""
            rows = "".join(f'<div><dt lang="{escape(f["lang"],quote=True)}" translate="no">{escape(LANGS.get(f["lang"],f["lang"]))}</dt><dd lang="{escape(f["lang"],quote=True)}" translate="no">{escape(f["name"])}</dd></div>' for f in group["forms"])
            tables.append(f'{heading}<dl>{rows}</dl>')
        place = escape(p["id"],quote=True)
        label = "Arbe e Campora" if place == "arbe" else PLACE_LABELS.get(place, forms[0]["name"])
        itinerary = p.get("mapEntry",{}).get("mapHref")
        if itinerary:
            map_action = a("../../"+itinerary, "Trova il luogo sulla carta")
        else:
            map_action = a("../../index.html#carta/luoghi/"+place, "Trova il luogo sulla veduta satellitare")
        cards.append(f'<article class="name-entry" id="{place}" data-name-entry data-search="{escape(display,quote=True)}"><h2>{escape(label)}</h2>{"".join(tables)}<p data-original-names>{escape(line(p["note"]))}</p><div data-original-names>{refs(p["sources"])}</div><nav class="study-people" aria-label="Esplora il luogo">{map_action}{a("../../luoghi/"+place+"/index.html","Storia del luogo")}</nav></article>')
    related = name_story_index(data.get("storyPlaces", []), people, chapter_titles)
    return shell(data,'<div class="name-filter" hidden data-name-filter><label for="name-query">Cerca un nome in qualsiasi lingua</label><input id="name-query" type="search" autocomplete="off"><p role="status" aria-live="polite"></p></div>'+related+'<div class="name-grid">'+''.join(cards)+'</div>')

def replace_region(doc, region, markup, before):
    start,end = '<!-- '+region+' -->','<!-- /'+region+' -->'
    marked = start+'\n'+markup+'\n'+end
    pattern = re.escape(start)+'.*?'+re.escape(end)
    if start in doc: return re.sub(pattern,lambda _:marked,doc,flags=re.S)
    if before not in doc: raise ValueError(f"Missing insertion point {before}")
    return doc.replace(before,marked+'\n'+before,1)

def shelf(data, prefix, person_names):
    books = {book["id"]:book for book in data}
    place_forms = {
        entry["id"]: [form["name"] for form in entry["forms"]]
        for entry in books.get("nomi", {}).get("places", [])
    }

    def search_terms(book):
        chapters = book.get("chapters", [])
        people = book.get("people", [])
        terms = [*book["title"].values(), *(person["name"] for person in people)]
        terms.extend(person_names[pid] for chapter in chapters for pid in chapter.get("people", []) if pid in person_names)
        places = [entry["placeId"] for entry in [*chapters, *people]]
        places.extend(place for entry in [*chapters, *people] for place in entry.get("otherPlaceIds", []))
        places.extend(entry["id"] for entry in book.get("places", []))
        for place in dict.fromkeys(places):
            terms.extend(place_forms.get(place, [PLACE_LABELS.get(place, place)]))
        for chapter in chapters:
            terms.extend(chapter["title"].values())
            terms.extend(chapter.get("guideKeywords", []))
            for source in chapter["sources"]:
                terms.append(source["title"])
                author = source.get("by")
                if author:
                    terms.extend(author.values() if isinstance(author, dict) else [author])
            for _, image in document_pages(chapter):
                for detail in image.get("details", []):
                    terms.extend(detail["label"].values())
                for row in image.get("captionRows", []):
                    terms.extend(name for name in row["names"] if name != "?")
        return " ".join(dict.fromkeys(terms))

    def materials(book):
        chapters = book.get("chapters", [])
        types = []
        if any("facsimile" in c for c in chapters):
            types.append("documenti")
        if any({"interview", "recording", "film", "archiveAudio", "wburAudio"} & c.keys() for c in chapters):
            types.append("media")
        if book.get("journey"):
            types.append("itinerari")
        if any("sourceTable" in c or "censusTable" in c for c in chapters):
            types.append("tabelle")
        return " ".join(types)

    def card(book):
        slug = book["id"]
        when,_,fallback = HOME[slug]
        when = line(book.get("periodLabel") or when)
        cover = book.get("image") or {}
        opening = book.get("openingPages", {}).get("pages", [])
        img = cover.get("thumb") or cover.get("src") or (opening[0]["preview"] if opening else None)
        if not img:
            img = next((c["facsimile"].get("thumb") or c["facsimile"]["src"] for c in book.get("chapters",[]) if "facsimile" in c), None)
        if not img and slug not in {"lanischie","due-ritorni","savrinke","radio-capodistria","persecuzioni","alessandria","scuole","san-giovanni","ferrovia","padriciano","zara-in-fotografia","operai-in-jugoslavia","ana-vidovic-anka-i-stanko"}:
            img = fallback
        picture = f'<img loading="lazy" src="{prefix}{escape(img,quote=True)}" alt="" width="320" height="180">' if img else ""
        names = " · ".join(p["name"] for p in book.get("people",[])[:3])
        people = f'<span class="shelf-names" translate="no">{escape(names)}</span>' if names and not picture else ""
        search = (f' data-guide-keywords="{escape(search_terms(book),quote=True)}"'
                  f' data-materials="{materials(book)}"') if prefix else ""
        return f'<a href="{prefix}studi/{slug}/index.html"{search}>{picture}<span><small>{escape(when)}</small><strong>{escape(line(book["title"]))}</strong>{people}</span></a>'
    def row(slugs):
        return '<div class="research-cards">'+''.join(card(books[slug]) for slug in slugs if slug in books)+'</div>'
    heading = '<h2 id="research-title">Percorsi di ricerca</h2>'
    if prefix:
        topics = {"Famiglie e spostamenti": "famiglie", "Lavoro e città": "lavoro",
                  "Scuola e lingue": "scuola", "Guerra e persecuzioni": "guerra", "Leggere le fonti": "fonti"}
        options = "".join(f'<option value="{topics[label]}">{escape(label)}</option>' for label in GROUPS)
        controls = ('<form class="guide-filter" role="search" aria-label="Cerca negli studi" data-guide-filter hidden>'
                    '<label for="guide-query">Trova uno studio</label><div class="guide-query">'
                    '<input id="guide-query" name="studio" type="search" autocomplete="off"'
                    ' aria-controls="guide-results" placeholder="Titolo, luogo, persona o fonte">'
                    '</div><div class="guide-selects">'
                    '<label><span>Argomento</span><select name="tema" aria-controls="guide-results">'
                    f'<option value="">Tutti gli argomenti</option>{options}</select></label>'
                    '<label><span>Materiali nello studio</span><select name="materiale" aria-controls="guide-results">'
                    '<option value="">Tutti i materiali</option>'
                    '<option value="documenti">Documenti ingrandibili</option>'
                    '<option value="media">Audio e video</option>'
                    '<option value="itinerari">Itinerari su carta</option>'
                    '<option value="tabelle">Tabelle di confronto</option></select></label></div>'
                    '<div class="guide-outcome">'
                    '<p role="status" aria-live="polite" aria-atomic="true">'
                    '<span data-guide-count><span>Studi trovati</span> · <span data-guide-total></span></span>'
                    '<span data-guide-empty hidden>Nessuno studio corrisponde alla ricerca.</span></p>'
                    '<button type="button" data-guide-clear hidden>Azzera la ricerca</button></div></form>')
        groups = ''.join(f'<section data-guide-group="{topics[label]}"><h3>'+escape(label)+'</h3>'+row(slugs)+'</section>'
                         for label,slugs in GROUPS.items() if any(s in books for s in slugs))
        content = heading+controls+'<div id="guide-results">'+groups+'</div>'
    else:
        more = a('studi/index.html#ricerche','Tutti i percorsi di ricerca',' class="text-action"')
        content = '<header class="shelf-head">'+heading+more+'</header>'+row(FEATURED)
    return '<section class="research-shelf" id="ricerche" aria-labelledby="research-title">'+content+'</section>'

def build():
    data = [json.loads((DATA/(s+".json")).read_text()) for s in ORDER if (DATA/(s+".json")).exists()]
    names = {p["id"]:p["name"] for d in data for p in d.get("people",[])}
    chapter_titles = {(d["id"],c["id"]):line(c["title"]) for d in data for c in d.get("chapters",[])}
    for f in (SITE/"persone").glob("*/index.html"):
        from html import unescape
        # Profiles outside the research catalog supply their name in the first heading.
        # The document title also contains the translated site name and edition metadata.
        heading = re.search(r'<h1\b[^>]*>([^<]+)</h1>', f.read_text())
        if heading:
            names.setdefault(f.parent.name, unescape(heading[1]).strip())
    sources, people, connections, names_by_place, illustrations = {}, {}, {}, {}, {}
    person_players = {}
    new_places = {}
    place_guides = {}
    events = []
    gallery = []
    for d in data:
        slug = d["id"]
        for chapter in d.get("chapters",[]):
            validate_story_period(f'{slug}/{chapter["id"]}', chapter.get("years"), chapter.get("storyPeriod"))
        for person in d.get("people",[]):
            validate_story_period(f'{slug}/{person["id"]}', person.get("when"), person.get("storyPeriod"))
        for c in [*d.get("chapters",[]),*d.get("people",[]),*d.get("places",[])]:
            for s in c["sources"]:
                url = s["url"]
                if urlparse(url).scheme not in {"https","http"}: raise ValueError(url)
                host = urlparse(url).netloc.removeprefix("www.")
                sources[src_id(url)] = {"title":s["title"],"url":url,"by":line(s.get("by")) or PUBLISHERS.get(host,host),"date":line(s.get("date")) or next((v for k,v in DATES.items() if k in url),""),"origin":line(s.get("detail")) or line(c.get("note")),"link":"Apri la fonte"}
                if isinstance(s.get("by"), dict):
                    sources[src_id(url)]["localizedBy"] = True
        for p in d.get("people",[]):
            story_period = validate_story_period(f'{slug}/{p["id"]}', p.get("when"), p.get("storyPeriod"))
            ids = [src_id(s["url"]) for s in p["sources"]]
            rec = p.get("record") or {}
            headings = p.get("headings") or []
            section_refs = [[src_id(url) for url in row] for row in p["paragraphSources"]] if p.get("paragraphSources") else [ids for q in p["paragraphs"]]
            if len(section_refs) != len(p["paragraphs"]) or any(not row or not set(row).issubset(ids) for row in section_refs):
                raise ValueError(f'Invalid paragraph references in {p["id"]}')
            if rec.get("sourceUrl") and src_id(rec["sourceUrl"]) not in ids:
                raise ValueError(f'Unlisted document in {p["id"]}')
            sections = [{"title":line(headings[i]) if i < len(headings) else line(p["title"]), "text":line(q),"refs":section_refs[i]} for i,q in enumerate(p["paragraphs"])]
            people[p["id"]] = dict(name=p["name"],placeId=p["placeId"],otherPlaceIds=p.get("otherPlaceIds",[]),eraId=p["era"],years=line(p.get("whenLabel") or p["when"]),place=line(p.get("place")) or PLACE_LABELS.get(p["placeId"],p["placeId"]),headline=line(p["title"]),teaser=line(p["intro"]),sections=sections,publishedOn=p.get("publishedOn", "2026-12-01"),record={"title":line(rec.get("title")) or "Leggere la fonte","body":line(rec.get("body")) or line(p["sources"][0]["detail"]),"refs":[src_id(rec["sourceUrl"])] if rec.get("sourceUrl") and src_id(rec["sourceUrl"]) in sources else ids[:1]})
            profile = people[p["id"]]
            if p.get("companionLabel"):
                connections.setdefault("vite/"+p["id"], []).append({
                    "href": f"studi/{slug}/index.html", "title": line(d["title"])
                })
            if rec.get("atEnd"):
                profile["record"]["atEnd"] = True
            if media := p.get("testimony"):
                if not re.fullmatch(r"https://video[.]corriere[.]it/video-embed/[a-zA-Z0-9-]+", media["embed"]):
                    raise ValueError(f'Unsupported testimony player in {p["id"]}')
                links = [{"url": item["url"], "label": line(item["label"])} for item in media["links"]]
                media_refs = [src_id(item["url"]) for item in links]
                if not set(media_refs).issubset(ids):
                    raise ValueError(f'Unlisted testimony source in {p["id"]}')
                profile["testimony"] = {key: line(media[key]) for key in ("title","credit","button","embed")}
                profile["testimony"].update(links=links, refs=media_refs)
            if story_period is not None:
                people[p["id"]]["storyPeriod"] = story_period
            if p.get("plateId"):
                people[p["id"]]["plateId"] = p["plateId"]
            if selection := p.get("chapterPlayer"):
                chapter_id, kind = selection["chapter"], selection["media"]
                if kind not in {"interview", "film", "recording"}:
                    raise ValueError(f'Unsupported player in {p["id"]}: {kind}')
                media = next((c.get(kind) for c in d["chapters"]
                              if c["id"] == chapter_id and p["id"] in c.get("people", [])), None)
                if not media:
                    raise ValueError(f'Missing {kind} in {slug}/{chapter_id} for {p["id"]}')
                video_id = media["youtubeId"]
                ref = src_id("https://www.youtube.com/watch?v=" + video_id)
                if ref not in ids:
                    raise ValueError(f'Recording missing from the sources for {p["id"]}')
                people[p["id"]]["playerSource"] = ref
                person_players[ref] = {
                    "title":line(media["title"]), "credit":line(media["credit"]),
                    "audioOnly":kind == "recording",
                    "url":f"https://www.youtube-nocookie.com/embed/{video_id}?playsinline=1&rel=0",
                    "chapters":[{"seconds":m["seconds"], "label":line(m["label"])} for m in media.get("moments", [])]
                }
            if art := p.get("editorialImage"):
                if art["sourceUrl"] not in {s["url"] for s in p["sources"]} or not 0 <= art["section"] < len(sections):
                    raise ValueError(f'Unmatched illustration or source in {p["id"]}')
                if not all((SITE / art[key]).is_file() for key in ("src", "small")):
                    raise ValueError(f'Missing illustration in {p["id"]}')
                people[p["id"]]["editorialImage"] = {key:line(value) if isinstance(value,dict) else value for key,value in art.items()}
            photo = d.get("image") or {}
            if (p.get("useStudyImage") or p.get("shareStudyImage")) and photo.get("shareSrc"):
                people[p["id"]]["shareImage"] = {"src":photo["shareSrc"], "alt":line(photo["shareAlt"])}
            if p.get("useStudyImage"):
                key = "studio-"+slug
                illustration = {**{field:photo[field] for field in ("src","width","height","url")}, "title":line(photo["title"]), "alt":line(photo["alt"]), "caption":line(photo["credit"]), "credit":line(photo["creator"]), "sourceId":src_id(photo["url"]), "nativeZoom":True}
                if photo.get("licenseUrl"): illustration["license"]={"label":line(photo["license"]),"url":photo["licenseUrl"]}
                illustrations[key] = illustration
                people[p["id"]]["plateId"] = key
        # Prefer a chapter centred on the place when several chapters mention it.
        primary_places = {c["placeId"] for c in d.get("chapters", [])}
        for c in d.get("chapters",[]):
            link = {"href":f'studi/{slug}/index.html#{c["id"]}',"title":line(c["title"])}
            for place in dict.fromkeys([c["placeId"], *c.get("otherPlaceIds", [])]):
                connections.setdefault("luoghi/" + place, []).append(link)
                if place == c["placeId"] or place not in primary_places:
                    place_guides.setdefault(place, {}).setdefault(slug, {
                        "title": line(d["title"]), "href": link["href"]
                    })
            for person in c.get("people", []):
                connections.setdefault("vite/" + person, []).append(link)
            if event := c.get("timeline"):
                references = [source["url"] for source in c["sources"]]
                event_source = event.get("sourceUrl", references[0])
                if event_source not in references:
                    raise ValueError(f'Unlisted chronology source in {slug}/{c["id"]}')
                events.append({"before":event["before"],"beforeWhen":event.get("beforeWhen"),"sortDate":event["sortDate"],
                               "row":[line(event["when"]),line(event["title"]),line(event["description"]),event["era"],src_id(event_source),link,slug+"-"+c["id"]]})
        for place in d.get("places",[]):
            groups = place.get("formGroups", [{"forms":place["forms"]}])
            names_by_place[place["id"]] = list(dict.fromkeys(f["name"] for group in groups for f in group["forms"]))
            connections.setdefault("luoghi/"+place["id"],[]).append({"href":f'studi/nomi/index.html#{place["id"]}',"title":line(d["title"])})
            if card := place.get("mapEntry"):
                new_places[place["id"]] = {field:line(card[field]) for field in ("region","years","intro","text")}
                new_places[place["id"]].update(name=PLACE_LABELS[place["id"]], refs=[src_id(s["url"]) for s in place["sources"]],
                    links=[["vite/"+person,names[person]] for person in card["people"]])
                if "mapHref" in card:
                    new_places[place["id"]]["mapHref"] = card["mapHref"]
                if reading := card.get("reading"):
                    new_places[place["id"]]["readingHtml"] = place_reading(reading)
                if photo := card.get("image"):
                    key = "luogo-" + place["id"]
                    new_places[place["id"]]["plateId"] = key
                    illustrations[key] = {
                        **{field: photo[field] for field in ("src", "previewSrc", "width", "height", "url")},
                        **{field: line(photo[field]) for field in ("alt", "caption", "credit")},
                        "title": PLACE_LABELS[place["id"]],
                        "license": {"label": photo["license"], "url": photo["licenseUrl"]},
                        "nativeZoom": True,
                    }
        images = [(d.get("image") or {}, "", d["title"], "")]
        for chapter in d.get("chapters", []):
            for doc_id, plate in document_pages(chapter):
                anchor = "documento-" + doc_id if chapter.get("additionalFacsimiles") else chapter["id"]
                images.append((plate, doc_id, chapter["title"], anchor))
        for photo,chapter,section_title,anchor in images:
            record = photo.get("catalogue")
            if not record: continue
            key = "studio-"+slug+("-"+chapter if chapter else "")
            source = src_id(photo["url"])
            credit,caption,title = line(record["by"]),line(photo.get("credit") or photo["caption"]),line(record["title"])
            sources.setdefault(source,{"title":record["originalTitle"],"url":photo["url"],"by":credit,"date":line(record["date"]),"origin":caption,"link":"Apri la fonte"})
            if isinstance(record["by"], dict) and sources[source]["by"] == credit:
                sources[source]["localizedBy"] = True
            plate={**{field:photo[field] for field in ("src","width","height","url")},"title":title,"alt":line(photo["alt"]),"caption":caption,"credit":credit,"sourceId":source,"nativeZoom":True}
            if record.get("licenseUrl"): plate["license"]={"label":line(record["license"]),"url":record["licenseUrl"]}
            illustrations[key]=plate
            for person_id in photo.get("forPeople", []):
                if person_id not in {p["id"] for p in d.get("people", [])}:
                    raise ValueError(f'Unknown person for {key}: {person_id}')
                people[person_id]["plateId"] = key
                sharing_image = photo if photo.get("shareSrc") else d.get("openingPages")
                if sharing_image:
                    people[person_id]["shareImage"] = {"src":sharing_image["shareSrc"], "alt":line(sharing_image["shareAlt"])}
            href=f'studi/{slug}/index.html'+('#'+anchor if anchor else '')
            gallery.append({"id":record["id"],"title":title,"date":line(record["date"]),"plates":[key],"sourceId":source,"topic":line(record["topic"]),"note":line(record["note"]),"related":[{"href":href,"label":line(section_title)}],"rightsNote":line(record["rights"])})
            if record.get("identifier"):
                gallery[-1]["identifier"] = record["identifier"]
        path = SITE/"studi"/slug/"index.html"
        path.parent.mkdir(parents=True,exist_ok=True)
        path.write_text(gazetteer(d,names,chapter_titles) if "places" in d else chapters_page(d,names))
        write_ris_bibliography(d)
    for ref, player in person_players.items():
        sources[ref]["player"] = player
    payload = lambda d:json.dumps(d,ensure_ascii=False,indent=2)
    # Resolve duplicate URLs against the existing catalogue before creating new records.
    js = '''"use strict";
// Generated from edizioni/ricerche by .redazione/build-research.py.
const researchConnections = '''+payload(connections)+''';
const placeStudyGuides = '''+payload({place:list(guides.values()) for place,guides in place_guides.items()})+''';
const researchPlaceNames = '''+payload(names_by_place)+''';
const researchStoryPlaceNames = '''+payload({p["id"]:p["place"] for d in data for p in d.get("storyPlaces",[])})+''';
const researchDocuments = '''+payload(gallery)+''';
(() => {
  const bibliography = '''+payload(sources)+''';
  const additions = '''+payload(people)+''';
  const illustrations = '''+payload(illustrations)+''';
  const byURL = new Map(Object.entries(sources).map(([id,item])=>[item.url,id]));
  const aliases = new Map();
  for (const [id,item] of Object.entries(bibliography)) {
    const existing = byURL.get(item.url);
    if (existing) {
      aliases.set(id,existing);
      if (item.player && !sources[existing].player) sources[existing].player = item.player;
    }
    else { sources[id] = item; byURL.set(item.url,id); }
  }
  const editorialLabels = new Set('''+payload([row["it"] for row in json.loads((SITE/"edizioni/rimandi.json").read_text())])+''');
  for (const item of Object.values(sources)) {
    if (editorialLabels.has(item.title)) item.localizedTitle = true;
  }
  for (const [id,p] of Object.entries(additions)) {
    for (const section of [...p.sections,p.record,...(p.testimony ? [p.testimony] : [])]) section.refs = [...new Set(section.refs.map(ref=>aliases.get(ref) || ref))];
    if (p.playerSource) p.playerSource = aliases.get(p.playerSource) || p.playerSource;
    people[id] = p;
  }
  for (const [id,place] of Object.entries('''+payload(new_places)+''')) {
    place.refs = place.refs.map(ref=>aliases.get(ref) || ref);
    places[id] = place;
  }
  for (const [id,illustration] of Object.entries(illustrations)) {
    illustration.sourceId = aliases.get(illustration.sourceId) || illustration.sourceId;
    plates[id] = illustration;
  }
  for (const item of researchDocuments) item.sourceId = aliases.get(item.sourceId) || item.sourceId;
  for (const event of '''+payload(sorted(events,key=lambda e:e["sortDate"]))+''') {
    const position = chronology.findIndex(entry => entry[4] === event.before && (!event.beforeWhen || entry[0] === event.beforeWhen));
    if (position < 0) throw new Error("Missing chronology entry: " + event.before);
    event.row[4] = aliases.get(event.row[4]) || event.row[4];
    chronology.splice(position, 0, event.row);
  }
})();
'''
    (SITE/"vite-ricerche.js").write_text(js)
    for f,prefix,before in [(SITE/"index.html","","<section class=\"home-video\""),(SITE/"studi/index.html","../",'<div class="study-layout">')]:
        f.write_text(replace_region(f.read_text(),"research-shelf",shelf(data,prefix,names),before))

if __name__ == "__main__":
    build()
