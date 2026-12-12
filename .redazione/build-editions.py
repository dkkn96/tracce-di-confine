"""Build the three static language editions. Shared media and source files stay at the root."""
import argparse
import hashlib
import json
import posixpath
import re
import subprocess
from functools import lru_cache
from html import escape, unescape
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

from lxml import etree, html
from PIL import Image
from place_names import PlaceNames
from site_paths import edition_pages
from story_cards import localize_story_card, render_card
from review_material import write_material

SITE = Path(__file__).resolve().parents[1]
NAMES = PlaceNames(SITE)
PUBLIC = 'https://dkkn96.github.io/tracce-di-confine/'
LANGS = {'it':'Italiano', 'sl':'Slovenščina', 'en':'English'}
SITE_NAME = {
    'it': 'Storie del confine orientale',
    'en': 'Stories from the Eastern Borderlands',
    'sl': 'Zgodbe z vzhodne meje',
}
SITE_SUBTITLE = {
    'it': 'Luoghi, vicende e testimonianze',
    'en': 'Places, events and testimonies',
    'sl': 'Kraji, dogodki in pričevanja',
}
FOOTER = {
    'sl':'Slovenska izdaja je prevedena iz italijanščine s pomočjo strojnega prevajanja. Citati, izvirni dokumenti in posnetki so v jeziku vira.',
    'en':'This edition was translated from Italian with machine assistance. Quotations, original documents and recordings retain the language of the source.'}
LABELS = {'it':'Lingua dell’edizione', 'sl':'Jezik izdaje', 'en':'Edition language'}
COPY = [
 ('Collegamento permanente:', 'Permanent link:', 'Trajna povezava:'),
 ('Quattro percorsi per iniziare', 'Four starting points', 'Štiri izhodišča'),
 ('Esplora l’archivio', 'Explore the archive', 'Raziščite arhiv'),
 ('Dai ricordi dei bambini di Pola alle scelte di cittadinanza del 1947. Quattro percorsi tra testimonianze, fotografie e documenti del confine orientale.', 'From childhood memories of Pula to decisions about citizenship in 1947. Four paths through the testimonies, photographs and documents of the eastern borderlands.', 'Od otroških spominov na Pulj do odločitev o državljanstvu leta 1947. Štiri poti skozi pričevanja, fotografije in dokumente o vzhodni meji.'),
 ('I bambini dell’esodo', 'Children of the exodus', 'Otroci eksodusa'),
 ('Sette voci raccontano che cosa significò lasciare Pola.', 'Seven people recall leaving Pula as children.', 'Sedem ljudi se spominja, kako so kot otroci zapustili Pulj.'),
 ('La strage di Vergarolla', 'The Vergarolla massacre', 'Pokol v Vergaroli'),
 ('Pola, 18 agosto 1946. Le famiglie, i testimoni e i nomi delle vittime.', 'Pula, 18 August 1946. Families, witnesses and the names of the victims.', 'Pulj, 18. avgusta 1946. Družine, priče in imena žrtev.'),
 ('Norma Cossetto', 'Norma Cossetto', 'Norma Cossetto'),
 ('Le carte di una studentessa uccisa in Istria e la lettera della sorella Licia.', 'The papers of a student killed in Istria and a letter from her sister Licia.', 'Dokumenti študentke, umorjene v Istri, in pismo njene sestre Licie.'),
 ('Il trattato di Parigi del 1947', 'The 1947 Treaty of Paris', 'Pariška mirovna pogodba leta 1947'),
 ('Come l’articolo 19 incise sulla cittadinanza nelle famiglie dei territori ceduti.', 'How Article 19 affected citizenship within families in the ceded territories.', 'Kako je 19. člen vplival na državljanstvo članov družin na odstopljenih ozemljih.'),

 ('Storie del','Stories from the','Zgodbe z'),
 ('Luoghi, vicende e testimonianze dal 1800 a oggi.','Places, events and testimonies from 1800 to the present.','Kraji, dogodki in pričevanja od leta 1800 do danes.'),
 ('Scarica la bibliografia in formato RIS','Download the RIS bibliography','Prenesite bibliografijo RIS'),
 ('Apri il file RIS in Zotero. Le voci controllate sul frontespizio o in catalogo comprendono anche il tipo di pubblicazione e i dati bibliografici disponibili.','Open the RIS file in Zotero. Entries checked against a title page or catalogue include the publication type and available bibliographic details.','Datoteko RIS odpri v programu Zotero. Zapisi, preverjeni na naslovnici ali v katalogu, vsebujejo tudi vrsto publikacije in razpoložljive bibliografske podatke.'),
 ('Pagine del documento','Document pages','Strani dokumenta'),
 ('L’estratto in italiano','English translation','Slovenski prevod'),
 ('Famiglie e spostamenti','Families and migration','Družine in selitve'),('Lavoro e città','Work and cities','Delo in mesta'),('Leggere le fonti','Reading the sources','Branje virov'),('Tutti i percorsi di ricerca','All research guides','Vsi raziskovalni vodniki'),('Archivi e lingue','Archives and languages','Arhivi in jeziki'),('Migrazioni','Migration','Selitve'),('Navigazione e sanità','Shipping and public health','Plovba in javno zdravje'),('Il porto ungherese','The Hungarian port','Ogrsko pristanišče'),
 ('Fascicolo originale','Original issue','Izvirna številka'),('Confronta con il testo italiano','Compare with the Italian text','Primerjajte z italijanskim besedilom'),('Ingrandisci il documento','Magnify the document','Povečajte dokument'),('Storia del lavoro','Labour history','Zgodovina dela'),('Parole e documenti','Words and documents','Besede in dokumenti'),('Gazzetta Ufficiale · condizioni di riproduzione','Gazzetta Ufficiale · reproduction terms','Gazzetta Ufficiale · pogoji uporabe'),('Traduzione italiana','Italian translation','Italijanski prevod'),
 ('. Storie del confine orientale.','. Stories from the Eastern Borderlands.','. Zgodbe z vzhodne meje.'),
 ('Percorsi di ricerca','Research guides','Raziskovalne poti'),('I confini nelle fonti','Borders in the sources','Meje v virih'),('Documenti e studi','Documents and scholarship','Dokumenti in študije'),('Luoghi e persone','Places and people','Kraji in ljudje'),('Altri percorsi di ricerca','More research guides','Druge raziskovalne poti'),('In questo percorso','In this guide','V tem vodniku'),('Indice del percorso','Guide contents','Kazalo vodnika'),('Cerca un nome in qualsiasi lingua','Find a place name in any language','Poiščite krajevno ime v katerem koli jeziku'),('Esplora il luogo','Explore this place','Raziščite kraj'),('Storia del luogo','History of this place','Zgodovina kraja'),('Storie sulla carta','Stories on the map','Zgodbe na zemljevidu'),('Toponomastica','Place names','Krajevna imena'),('Vai al contenuto','Skip to content','Preskoči na vsebino'),('Tracce di confine','Tracce di confine','Tracce di confine'),('Storie dal','Stories from the','Zgodbe z'),('confine orientale','eastern borderlands','vzhodne meje'),('Approfondisci negli studi','Explore the research guides','Več v raziskovalnih vodnikih'),('Atlante storico','Historical atlas','Zgodovinski atlas'),('dell’Adriatico orientale','of the eastern Adriatic','vzhodnega Jadrana'),('Leggere la fonte','Reading the source','Branje vira'),('Fonti e bibliografia dell’atlante','Atlas sources and bibliography','Viri in literatura atlasa'),('Apri la fonte','Open the source','Odprite vir'),('Atlante storico e documentario','Historical and documentary atlas','Zgodovinski in dokumentarni atlas'),
  ('e','and','in'),('Scegli una storia:','Choose a story:','Izberite zgodbo:'),('. Consulta anche:','. Also see:','. Oglejte si še:'),
  ('il dossier su Vergarolla','the dossier on Vergarolla','dosje o Vergarolli'),('la videoteca','the video library','videoteko'),('la guida alle fonti','the guide to sources','vodnik po virih')]
ATTRS = ('alt','aria-label','aria-description','title','placeholder','data-title','data-credit','data-source-date')
SOURCE_VALUES = 'data-edition-source-values'
SOURCE_VALUE_FIELDS = set(ATTRS) | {'content', 'text', 'tail'}
BLOCK = re.compile(r'<!-- lang:(head|switch|notice) -->.*?<!-- /lang:\1 -->\n?', re.S)
SCRIPT_LINK = re.compile(r'(<script\b[^>]*?src="|<link\b[^>]*?href=")([^"?#]+\.(?:css|js))(?:\?[^"#]*)?(?=")', re.I)
CODE_FRAGMENT = re.compile(r'''^\s*(?:["']?\s*(?:aria-[\w-]+|data-[\w-]+|alt|class|style|href|src|srcset|width|height|loading|role)\s*=|[.#][\w-]+(?:\s+[.#\w-]+|[:{>\[])|[);+]+\s*(?::|currentRoute)|(?:if\s*\(|(?:window|document|location)\.)|use strict$)''', re.I)


SCRIPT_TAG = re.compile(r'<script\b(?P<attrs>[^>]*)>(?P<body>.*?)</script\s*>', re.I | re.S)
SCRIPT_SRC = re.compile(r'\bsrc=["\']([^"\']+)["\']', re.I)
HOME_CORE = {'archivio.js', 'trieste-gorizia.js', 'atlante.js', 'cartografia.js',
             'storie.js', 'letture.js', 'laboratorio.js'}


def region(kind,content):
    return f'<!-- lang:{kind} -->{content}<!-- /lang:{kind} -->\n'


def norm(value):
    return ' '.join(value.split())


def walk_strings(node, table, lang):
    if isinstance(node,dict):
        if all(isinstance(node.get(k),str) for k in ('it','en','sl')):
            table[norm(node['it'])]=node[lang]
        else:
            for value in node.values(): walk_strings(value,table,lang)
    elif isinstance(node,list):
        for value in node: walk_strings(value,table,lang)


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8'))


@lru_cache(maxsize=3)
def franja_link_targets(lang):
    """Map only verified Franja Museum page URLs to their published edition."""
    targets = {}
    for family in franja_link_families():
        target = family.get(lang)
        if not target:
            continue
        for source_lang in LANGS:
            source = family.get(source_lang)
            if source and source != target:
                targets[source] = target
    return targets


@lru_cache(maxsize=1)
def franja_link_families():
    return read_json(SITE / 'edizioni/franja-link-languages.json')


def franja_link_script():
    data=json.dumps(franja_link_families(),ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
    return 'window.ATLAS_EXTERNAL_LINK_FAMILIES='+data+';\n'


def write_franja_link_script():
    (SITE/'edizioni/franja-link-languages.js').write_text(franja_link_script(),encoding='utf-8')


def script_sources(source):
    result=[]
    for match in SCRIPT_TAG.finditer(source):
        attrs=match.group('attrs')
        if not re.search(r'\bdefer\b',attrs,re.I): continue
        if re.search(r'\bdata-(?:editions|tools|avvio-app)\b',attrs,re.I): continue
        found=SCRIPT_SRC.search(attrs)
        if found: result.append(found.group(1))
    return result


def expand_app_scripts(source):
    def expand(match):
        manifest = re.search(r'\bdata-app-srcs="([^"]*)"', match.group('attrs'))
        if not manifest: return match.group(0)
        paths = json.loads(unescape(manifest.group(1)))
        return '\n'.join(f'<script defer src="{escape(path,quote=True)}"></script>' for path in paths)
    return SCRIPT_TAG.sub(expand, source)


def app_paths(source,base):
    return {posixpath.normpath(posixpath.join(base,urlsplit(src).path))
            for src in script_sources(source)}


def mark_app_scripts(source,known_paths,base):
    def mark(match):
        attrs=match.group('attrs')
        found=SCRIPT_SRC.search(attrs)
        if not found or re.search(r'\bdata-(?:editions|tools|avvio-app)\b',attrs,re.I):
            return match.group(0)
        physical=posixpath.normpath(posixpath.join(base,urlsplit(found.group(1)).path))
        if physical not in known_paths: return match.group(0)
        return f'<script{attrs} data-avvio-app="">{match.group("body")}</script>'
    return SCRIPT_TAG.sub(mark,source)


def build_home_data():
    result=subprocess.run(['node',str(SITE/'.redazione/build-home-data.mjs')],cwd=SITE,
                          check=True,capture_output=True,text=True)
    return json.loads(result.stdout)


def collect_texts(value,found):
    if isinstance(value,str): found.add(norm(value))
    elif isinstance(value,dict):
        for item in value.values(): collect_texts(item,found)
    elif isinstance(value,list):
        for item in value: collect_texts(item,found)


def write_lexicons(tables,home_data):
    home_text=set()
    collect_texts(home_data,home_text)
    home_sources = '\n'.join((SITE/name).read_text(encoding='utf-8') for name in HOME_CORE)
    for lang in ('en','sl'):
        localized_ui={}
        for collection in ('strumenti','rimandi','interfaccia'):
            source=SITE/'edizioni'/(collection+'.json')
            if source.is_file(): walk_strings(read_json(source),localized_ui,lang)
        for it,en,sl in COPY: localized_ui[it]=en if lang=='en' else sl
        localized_ui={key:value for key,value in localized_ui.items() if not CODE_FRAGMENT.match(key)}
        home=dict(localized_ui)
        # The map controls, accessible labels and composed credits also come
        # from the renderer. The editorial catalogue alone cannot supply them.
        for key, value in tables[lang].items():
            if key in home_text or key in home_sources: home[key]=value
        for name,entries in (('lessico-ui',localized_ui),('lessico-home',home)):
            path=SITE/'edizioni'/f'{name}-{lang}.js'
            raw=json.dumps(dict(sorted(entries.items())),ensure_ascii=False,separators=(',',':'))
            path.write_text('window.ATLAS_TRANSLATIONS = '+raw+';\n',encoding='utf-8')

def video_labels(lang):
    """Keep film headings, share previews and the accessible player title in the same edition."""
    catalog = read_json(SITE / 'video/catalogo.json')
    library = {'en': 'Video library', 'sl': 'Videoteka'}[lang]
    credits = {'en': 'Credits', 'sl': 'Sodelujoči'}[lang]
    labels = {}
    for film in catalog['films']:
        edition = film.get('editions', {}).get(lang)
        if not edition:
            continue
        title, credit = film['title'], film['credit']
        localized_title, localized_credit = edition['title'], edition['credit']
        labels.update({
            title: localized_title,
            credit: localized_credit,
            f'Crediti: {credit}': f'{credits}: {localized_credit}',
            f'{title} · {credit}': f'{localized_title} · {localized_credit}',
            f'{title} · Tracce di confine': f'{localized_title} · Tracce di confine',
            f'{title} · Videoteca · Tracce di confine': f'{localized_title} · {library} · Tracce di confine',
        })
        for field in ('summary', 'context', 'place', 'category'):
            source, localized = film.get(field), edition.get(field)
            if isinstance(source, str) and isinstance(localized, str):
                labels[source] = localized
        if cover_alt := film.get('coverAlt'):
            labels[cover_alt['it']] = cover_alt[lang]
        for item in [*film.get('related', []), *film.get('references', [])]:
            translations = item.get('labels')
            if translations is None:
                continue
            if (not isinstance(translations, dict) or translations.get('it') != item['label']
                    or not all(isinstance(translations.get(key), str) and translations[key].strip()
                               for key in ('en', 'sl'))):
                raise ValueError(f'Incomplete link labels in video/{film["slug"]}: {item["label"]}')
            labels[item['label']] = translations[lang]
        attribution = film.get('coverAttribution') or {}
        for field in ('caption', 'sourceLabel', 'alt'):
            value = attribution.get(field)
            if isinstance(value, dict) and all(isinstance(value.get(key), str) for key in ('it', 'en', 'sl')):
                labels[value['it']] = value[lang]
    return labels


@lru_cache(maxsize=1)
def date_labels():
    months = {
        'it': 'gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre'.split(),
        'en': 'January February March April May June July August September October November December'.split(),
        'sl': 'januar februar marec april maj junij julij avgust september oktober november december'.split(),
    }
    expression = re.compile(r'(?<!\d)([1-9]|[12]\d|3[01])(?:[–-]([1-9]|[12]\d|3[01]))? ('+
                            '|'.join(months['it'])+r') ((?:18|19|20)\d{2})(?!\d)', re.I)
    paths = [*SITE.glob('*.js'), *(SITE/'edizioni/ricerche').glob('*.json'),
             *edition_pages(SITE)]
    labels = {'en': {}, 'sl': {}}
    for path in paths:
        for date in expression.finditer(path.read_text(encoding='utf-8')):
            first, last, month, year = date.groups()
            idx = months['it'].index(month.lower())
            english = f'{first}–{last}' if last else first
            slovene = f'{first}.–{last}.' if last else f'{first}.'
            labels['en'][date[0]] = f"{english} {months['en'][idx]} {year}"
            labels['sl'][date[0]] = f"{slovene} {months['sl'][idx]} {year}"
    return labels


def build_table(lang, incoming):
    path = SITE/'edizioni'/f'testi-{lang}.js'
    table = json.loads(path.read_text().split(' = ',1)[1].rstrip('\n;')) if path.exists() else {}
    if incoming:
        files = [incoming/f'mt-{lang}.json',incoming/f'editor-{lang}.json',*sorted(incoming.glob(f'review-*-{lang}.json'))]
        for file in files:
            if file.is_file():
                entries=read_json(file)
                if not all(isinstance(v,str) for v in entries.values()): raise ValueError(f'Expected a flat translation dictionary: {file}')
                table.update({norm(k):v for k,v in entries.items() if v.strip()})
        if (incoming/'originals.json').exists():
            for key in read_json(incoming/'originals.json'): table[norm(key)] = norm(key)
    if lang == 'en':
        table.update(read_json(SITE / 'edizioni/revisioni-en.json'))
    for file in sorted((SITE/'edizioni/ricerche').glob('*.json')):
        data = read_json(file)
        walk_strings(data,table,lang)
    walk_strings(read_json(SITE/'edizioni/periodo.json'),table,lang)
    for collection in ('passaggi', 'percorsi', 'officina'):
        source = SITE / 'video' / (collection + '.json')
        if source.is_file():
            walk_strings(read_json(source),table,lang)
    table.update(date_labels()[lang])
    table.update(video_labels(lang))
    for it,en,sl in COPY: table[it]=en if lang=='en' else sl
    for collection in ('strumenti', 'rimandi', 'interfaccia', 'citazioni'):
        source=SITE/'edizioni'/(collection+'.json')
        if source.is_file(): walk_strings(read_json(source),table,lang)
    # A standalone place label uses the gazetteer even if a film or biography
    # also uses the same Italian string to describe its venue.
    table.update({italian: place[lang] for italian, place in NAMES.by_italian.items()})
    # Page titles are composed from the localized heading and the atlas brand.
    for key in list(table):
        if key.endswith(' · Tracce di confine'):
            parts = key.split(' · ')
            if all(part in table for part in parts):
                table[key] = ' · '.join(table[part] for part in parts)
    if incoming and (incoming/'retired.json').is_file():
        for key in read_json(incoming/'retired.json'): table.pop(norm(key),None)
    table={key:value for key,value in table.items() if not CODE_FRAGMENT.match(key)}
    # Some Italian static pages are also build inputs. Keep their edited Italian
    # place names usable as translation keys on the next build.
    for key, value in tuple(table.items()):
        updated = NAMES.apply(key, 'it')
        if updated != key:
            table.setdefault(updated, value)
    # Source titles are searchable and reusable as they appear in library catalogues.
    raw = json.dumps(dict(sorted(table.items())),ensure_ascii=False,indent=1)
    path.write_text('window.ATLAS_TRANSLATIONS = '+raw+';\n',encoding='utf-8')
    return table


def translated(value, table):
    if not value or not value.strip(): return value
    key=norm(value)
    target=table.get(key)
    if target is None and ' · ' in key: target=' · '.join(table.get(x,x) for x in key.split(' · '))
    if target is None and key.startswith('«') and key.endswith('»'):
        target='«'+table.get(key[1:-1],key[1:-1])+'»'
    if target is None: return value
    return value[:len(value)-len(value.lstrip())]+target+value[len(value.rstrip()):]


def edition_path(lang,page):
    return posixpath.join(lang if lang!='it' else '',page)


def canonical(lang,page):
    return PUBLIC+edition_path(lang,page).removesuffix('index.html')


def relative(file,directory):
    return posixpath.relpath(file, directory or '.')


@lru_cache(maxsize=None)
def version(file):
    return hashlib.sha256((SITE/file).read_bytes()).hexdigest()[:12]


def prepare(source,lang,page,base):
    locbase=posixpath.join('' if lang=='it' else lang,base)
    head = ''.join(f'<link rel="alternate" hreflang="{l}" href="{canonical(l,page)}">\n' for l in LANGS)
    head += f'<link rel="alternate" hreflang="x-default" href="{canonical("it",page)}">\n'
    if 'rel="canonical"' not in source: head+=f'<link rel="canonical" href="{canonical("it",page)}">\n'
    if 'property="og:url"' not in source: head+=f'<meta property="og:url" content="{canonical("it",page)}">\n'
    if 'property="og:site_name"' not in source: head+=f'<meta property="og:site_name" content="{SITE_NAME[lang]}">\n'
    if 'storie.js' in source:
        head+=case_notes_script(lang)
    name='edizioni/franja-link-languages.js'
    head+=f'<script data-editions defer src="{relative(name,locbase)}?v={version(name)}"></script>\n'
    if lang!='it':
        name=f'edizioni/lessico-{ "home" if page=="index.html" else "ui"}-{lang}.js'
        if not (SITE / 'avvio-app.js').is_file() or not (SITE / name).is_file():
            name=f'edizioni/testi-{lang}.js'
        head+=f'<script data-editions defer src="{relative(name,locbase)}?v={version(name)}"></script>\n'
    name=f'edizioni/nomi-{lang}.js'
    head+=f'<script data-editions defer src="{relative(name,locbase)}?v={version(name)}"></script>\n'
    name='edizioni/lingue.js'
    head+=f'<script data-editions defer src="{relative(name,locbase)}?v={version(name)}"></script>\n'
    first=re.search(r'<script\b|</head>',source)
    source=source[:first.start()]+region('head',head)+source[first.start():]
    links=[]
    for l,name in LANGS.items():
        path=relative(edition_path(l,page),locbase)
        active=' aria-current="page"' if lang==l else ''
        links.append(f'<a lang="{l}" hreflang="{l}" title="{name}" aria-label="{name}" href="{path}" data-page="{path}"{active}>{l.upper()}</a>')
    switch=f'<div class="edition-switch" role="navigation" aria-label="{LABELS[lang]}" translate="no">'+''.join(links)+'</div>'
    marker=re.search(r'<nav\b[^>]*aria-label="Navigazione principale"[^>]*>.*?</nav>',source,re.S)
    if not marker: raise ValueError(f'No primary navigation in {page}')
    source=source[:marker.end()]+region('switch',switch)+source[marker.end():]
    if lang!='it':
        pos=source.index('</footer>',source.index('class="page-foot"')) if 'class="page-foot"' in source else source.index('</body>')
        source=source[:pos]+region('notice',f'<p class="wrap edition-note" translate="no">{FOOTER[lang]}</p>')+source[pos:]
    return source


@lru_cache(maxsize=3)
def localized_posters(lang):
    paths = {}
    for film in read_json(SITE / 'video/catalogo.json')['films']:
        if lang not in film.get('coverLanguages', []):
            continue
        prefix = 'assets/locandine/' + film['slug']
        for size in ('480.webp', '896.webp', '1280.webp', 'social.jpg'):
            original = prefix + '-' + size
            rendition = prefix + '-' + lang + '-' + size
            if not (SITE / rendition).is_file():
                raise ValueError(f'Missing {lang} poster for {film["slug"]}: {rendition}')
            paths[original] = rendition
    return paths


@lru_cache(maxsize=None)
def social_image_metadata(url):
    if not url.startswith(PUBLIC + "assets/"):
        return {}
    parts = urlsplit(url).path.split("/assets/", 1)[1]
    path = (SITE / "assets" / parts).resolve()
    if not path.is_relative_to(SITE / "assets"):
        raise ValueError(f"Sharing image is outside public assets: {url}")
    with Image.open(path) as image:
        width, height = image.size
        return {"type": Image.MIME[image.format], "width": str(width), "height": str(height)}


@lru_cache(maxsize=None)
def edition_card(lang):
    period = {'it':'Dal 1800 a oggi','en':'From 1800 to the present','sl':'Od leta 1800 do danes'}
    render_card(SITE/f'assets/edizione-{lang}.jpg', SITE/'assets/fonts',
                SITE_NAME[lang], SITE_SUBTITLE[lang], period[lang])



def complete_place_sharing(doc, page, lang, name):
    """Reuse the book cover typography for places lacking a historical photograph."""
    head = doc.find("head")
    image = head.find('meta[@property="og:image"]')
    folder = 'assets/luoghi/'
    if image is not None and not image.get("content", "").startswith(PUBLIC+folder):
        return
    slug = page.split('/')[1] if page != "luoghi/index.html" else "indice"
    region = ' '.join(doc.xpath('//main//header/p[1]')[0].text_content().split())
    if not name or not region or not re.fullmatch('[a-z0-9-]+', slug):
        raise ValueError(f'Invalid place card: {page}')
    # Prefer the language-specific heading and region to a static Italian caption.
    filename = f'{folder}{slug}-{lang}.jpg'
    render_card(SITE/filename, SITE/'assets/fonts', name, region, SITE_NAME[lang])
    description = head.find('meta[@property="og:description"]').get('content')
    title = head.find('meta[@property="og:title"]').get('content')
    for key, text in [('og:image', PUBLIC+filename), ('og:image:alt', f'{name} · {region}'),
                      ('twitter:card', 'summary_large_image'), ('twitter:image', PUBLIC+filename),
                      ('twitter:image:alt', f'{name} · {region}'), ('twitter:description', description),
                      ('twitter:title', title)]:
        attr = "property" if key.startswith("og:") else "name"
        node = head.find(f'meta[@{attr}="{key}"]')
        if node is None:
            node = etree.SubElement(head, 'meta', {attr:key})
        node.set('content', text)


def describe_social_image(doc):
    head = doc.find("head")
    image = head.find('meta[@property="og:image"]')
    if image is None:
        return
    for key, value in social_image_metadata(image.get("content", "")).items():
        name = "og:image:" + key
        field = head.find(f'meta[@property="{name}"]')
        if field is None:
            field = etree.Element("meta", property=name)
            image.addnext(field)
        field.set("content", value)


def field_value(node, field):
    if field == 'text': return node.text
    if field == 'tail': return node.tail
    return node.get(field)


def set_field_value(node, field, value):
    if field == 'text': node.text = value
    elif field == 'tail': node.tail = value
    else: node.set(field, value)


def restore_editorial_values(doc):
    """Restore authored values carried through the previous Italian output."""
    for node in doc.iter():
        if not isinstance(node.tag, str):
            continue
        raw = node.attrib.pop(SOURCE_VALUES, None)
        if raw is None:
            continue
        saved = json.loads(raw)
        if not isinstance(saved, dict):
            raise ValueError(f'Invalid {SOURCE_VALUES} object')
        for field, record in saved.items():
            if (field not in SOURCE_VALUE_FIELDS
                    or not isinstance(record, list) or len(record) != 2
                    or not all(isinstance(value, str) for value in record)):
                raise ValueError(f'Invalid {SOURCE_VALUES} record for {field!r}')
            source, rendered_hash = record
            current = field_value(node, field)
            if current is not None and hashlib.sha256(current.encode('utf-8')).hexdigest() == rendered_hash:
                set_field_value(node, field, source)


def remember_editorial_value(node, field, source, rendered):
    if source == rendered:
        return
    raw = node.get(SOURCE_VALUES)
    saved = json.loads(raw) if raw else {}
    saved[field] = [source, hashlib.sha256(rendered.encode('utf-8')).hexdigest()]
    node.set(SOURCE_VALUES, json.dumps(saved, ensure_ascii=False, separators=(',', ':')))


def link_pdf_pages(paragraph):
    """Link page numbers after translating the complete bibliographic note."""
    text = paragraph.text or ''
    matches = list(re.finditer(r'\(((?:pp?|str)\.\s*(\d+)(?:[–-]\d+)?)\)', text))
    if not matches:
        raise ValueError(f'Missing page references in {text!r}')
    paragraph.text = text[:matches[0].start(1)]
    for index, match in enumerate(matches):
        url = paragraph.get('data-page-pdf') + '#page=' + match[2]
        link = etree.SubElement(paragraph, 'a', href=url)
        link.text = match[1]
        link.set('aria-label', f'{match[1]} (PDF)')
        end = matches[index + 1].start(1) if index + 1 < len(matches) else len(text)
        link.tail = text[match.end(1):end]



def case_excerpt(story, lang):
    """Build the same language-specific note for static and interactive readers."""
    if story == 'anita-glavicich':
        caption = etree.Element('small', {'data-reviewed-excerpt': 'name', 'translate':'no'})
        caption.text = {
            'it': 'Nella pagina stampata si legge «Insieme ad Amalia». La trascrizione digitale riporta «Amelia». Anche Anita, nel suo racconto, chiama la madre Amalia.',
            'en': 'The printed page reads “Insieme ad Amalia”. The digital transcription gives “Amelia”. Anita herself calls her mother Amalia in her account.',
            'sl': 'Na tiskani strani piše »Insieme ad Amalia«, v digitalnem prepisu pa »Amelia«. Tudi Anita v svoji pripovedi mater imenuje Amalia.',
        }[lang]
        caption.text += ' '
        etree.SubElement(caption, 'a', href='letture/voce-e-giornale.html#giornale').text = {
            'it':'Confronta le due grafie', 'en':'Compare the two spellings', 'sl':'Primerjaj oba zapisa'}[lang]
        return caption
    if story != 'ciril-zlobec':
        raise ValueError(story)
    fig = etree.Element('figure', {'class':'document-plate', 'data-reviewed-excerpt':'voice', 'translate':'no'})
    label, text, credit, full, transcript = {
        'it': ('Ciril Zlobec ricorda il primo giorno di scuola. Audio in sloveno, otto secondi.',
               '«Alzai la mano e diedi un sonoro schiaffo al maestro che si chinava su di me.»',
               '22 novembre 2006. Estratto dal secondo filmato, da 1:05,26 a 1:13,11. Conversione in MP3 mono. Traduzione della redazione.',
               'Ascolta il racconto nel filmato', 'Trascrizione slovena normalizzata'),
        'en': ('Ciril Zlobec recalls his first day at school. Eight seconds in Slovenian.',
               '“I raised my hand and gave the teacher a good slap as he bent over me.”',
               '22 November 2006. Extract from part two, 1:05.26 to 1:13.11. Converted to mono MP3. Translation by the editors.',
               'Hear the passage in context', 'Normalised Slovenian transcript'),
        'sl': ('Ciril Zlobec se spominja prvega šolskega dne. Osem sekund v slovenščini.',
               '»… in sem dvignil roko tako, da sem učitelju, ki se je sklanjal nadme, primazal eno pošteno klofuto.«',
               '22. novembra 2006. Odlomek iz drugega posnetka, od 1:05,26 do 1:13,11. Pretvorba v enokanalni zapis MP3. Prepis je jezikovno prilagojen.',
               'Poslušaj odlomek v izvirnem posnetku', ''),
    }[lang]
    path = ('' if lang == 'it' else '../') + 'assets/ciril-zlobec-02.mp3'
    etree.SubElement(fig, 'span', {'class':'micro'}).text = {
        'it':'Ciril Zlobec · Sloveno · 8 s',
        'en':'Ciril Zlobec · Slovenian · 8 s',
        'sl':'Ciril Zlobec · Slovenščina · 8 s'}[lang]
    etree.SubElement(fig, 'audio', {'src':path, 'preload':'none', 'controls':'',
                                   'aria-label':label, 'aria-describedby':'zlobec-transcript'})
    caption = etree.SubElement(fig, 'figcaption', id='zlobec-transcript')
    caption.text = text
    if transcript:
        details = etree.SubElement(caption, 'details')
        etree.SubElement(details, 'summary').text = transcript
        etree.SubElement(details, 'span', lang='sl').text = (
            '»… in sem dvignil roko tako, da sem učitelju, ki se je sklanjal nadme, primazal eno pošteno klofuto.«')
    note = etree.SubElement(caption, 'small')
    link = etree.SubElement(note, 'a', href='https://commons.wikimedia.org/wiki/File:02_First_contacts_with_fascism_(Ciril_Zlobec).webm')
    link.text = 'European Resistance Archive · Ciril Zlobec'
    link.tail = ' · ' + credit + ' '
    license_link = etree.SubElement(note, 'a', href='https://creativecommons.org/licenses/by/3.0/')
    license_link.text = 'CC BY 3.0'
    license_link.tail = ' · '
    etree.SubElement(note, 'a', href='https://www.youtube.com/watch?v=mwsxsCMCtT4&t=65s').text = full


    context = etree.SubElement(caption, 'small')
    etree.SubElement(context, 'a', href='letture/voce-e-giornale.html#voce').text = {
        'it':'Ascolta i 40 secondi e confronta le trascrizioni',
        'en':'Listen to the 40-second passage and compare the transcripts',
        'sl':'Poslušaj 40-sekundni odlomek in primerjaj prepisa'}[lang]
    return fig


def linked_readings(lang):
    items = [
        ('letture/voce-e-giornale.html','Ciril Zlobec · Anita Glavicich',
         {'it':('Voce e stampa','Una voce e una riga di giornale','Che cosa cambia fra la fonte e il suo testo digitale? Ascolta il racconto di Ciril e ingrandisci l’annuncio che riguarda la famiglia di Anita.'),
          'en':('Voice and print','A voice and a line in a newspaper','How does a digital transcript differ from its source? Listen to Ciril’s story and enlarge the notice about Anita’s family.'),
          'sl':('Glas in tisk','Glas in vrstica v časopisu','V čem se digitalni prepis razlikuje od vira? Poslušaj Cirilovo zgodbo in povečaj obvestilo o Anitini družini.')}),
        ('studi/lanischie/index.html','Ana Šverko · Marija Šajina',
         {'it':('Istria · 1947','Le sorelle di Lanischie','Una madre all’ingresso, una madrina in mezzo alla chiesa. Cosa poteva vedere ciascuna durante la cresima del 24 agosto?'),
          'en':('Istria · 1947','The sisters of Lanišće','A mother at the entrance, a godmother in the middle of the church. What could each see during the confirmation on 24 August?'),
          'sl':('Istra · 1947','Sestri iz Lanišča','Mati pri vhodu, botra sredi cerkve. Kaj je med birmo 24. avgusta lahko videla vsaka od njiju?')}),
        ('studi/due-ritorni/index.html','Angelo Tomasello · Gino Gorlato',
         {'it':('Pola e Gorizia · 1945–1949','Due ritorni, a Pola e alla Casa Rossa','Un nome resta negli elenchi dei dispersi. Un altro compare fra i rimpatriati sul giornale. Come si ricostruisce la data di un ritorno?'),
          'en':('Pula and Gorizia · 1945–1949','Two returns, one to Pula and one through Casa Rossa','One name stays on lists of the missing. Another appears in a newspaper list of returnees. How can we establish the date of a return?'),
          'sl':('Pulj in Gorica · 1945–1949','Dve vrnitvi, v Pulj in čez mejni prehod Rdeča hiša','Eno ime ostane na seznamih pogrešanih. Drugo se pojavi v časopisu med povratniki. Kako ugotovimo datum vrnitve?')}),
    ]
    for url, names, copy in items:
        group, title, lead = copy[lang]
        item = etree.Element('li', {'data-reviewed-excerpt':'reading', 'translate':'no'})
        link = etree.SubElement(item, 'a', href=url)
        for tag, text in [('small',group),('strong',title),('span',names),('p',lead)]:
            etree.SubElement(link, tag).text = text
        yield item


@lru_cache(maxsize=3)
def case_notes_script(lang):
    def markup(element):
        return etree.tostring(element, encoding='unicode', method='html')
    entries = {key:markup(case_excerpt(key,lang)) for key in ('anita-glavicich','ciril-zlobec')}
    entries['readings'] = ''.join(map(markup,linked_readings(lang)))
    data = json.dumps(entries,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
    return '<script id="source-excerpts" type="application/json" data-editions>'+data+'</script>\n'


def add_case_evidence(doc, lang, page, base):
    story = doc.get('data-story')
    if story == 'anita-glavicich':
        caption, = doc.xpath('//figure[@class="document-plate"]/figcaption')
        caption.append(case_excerpt(story,lang))
    elif story == 'ciril-zlobec':
        paragraph, = doc.xpath('//p[@id="passo-2"]')
        paragraph.addnext(case_excerpt(story,lang))
    elif page == 'letture/index.html':
        cards, = doc.xpath('//ul[@class="reading-cards"]')
        cards.extend(linked_readings(lang))
    elif page in ('studi/index.html','studi/rotte/index.html','studi/profughi/index.html','studi/bambini-esuli-di-pola/index.html'):
        directory = posixpath.join('' if lang=='it' else lang,base)
        intro = doc.xpath('//main/header/div/p[@class="study-intro"]')[-1]
        links = etree.Element('div', {'class':'guide-jumps','data-reviewed-excerpt':'resources', 'translate':'no'})
        intro.getparent().append(links)
        etree.SubElement(links,'a',href=relative('assets/quattro-tempi-esodo.pdf',directory),hreflang='it').text = {
            'it':'Quattro tempi dell’esodo · PDF, 6 pagine',
            'en':'Four moments of the exodus · PDF in Italian, 6 pages',
            'sl':'Štirje trenutki eksodusa · PDF v italijanščini, 6 strani'}[lang]
        if page == 'studi/index.html':
            etree.SubElement(links,'a',href=relative('assets/studi-sul-confine.ris',directory),download='studi-sul-confine.ris').text = {
                'it':'Bibliografia scelta · 16 opere in RIS',
                'en':'Selected bibliography · 16 works in RIS',
                'sl':'Izbrana bibliografija · 16 del v zapisu RIS'}[lang]


def localized(source,lang,page,base,table):
    doc=html.fromstring(source,parser=html.HTMLParser(encoding='utf-8'))
    for previous in doc.xpath('//*[@data-reviewed-excerpt]'):
        previous.getparent().remove(previous)
    # A previous Italian build may already contain the generated page links.
    page_notes = doc.xpath('//p[@data-page-pdf]')
    for paragraph in page_notes:
        for link in paragraph.findall('a'):
            link.drop_tag()
    restore_editorial_values(doc)
    doc.set('lang',lang)
    if page == 'crediti-riproduzioni/index.html':
        rows = read_json(SITE / 'edizioni/crediti-riproduzioni.json')
        table = {**table, **{norm(row['it']): row[lang] for row in rows}}
    locbase=posixpath.join('' if lang=='it' else lang,base)
    posters=localized_posters(lang)
    card = doc.xpath('//meta[@property="og:image" and contains(@content,"/assets/biografie/")]')
    for link in doc.xpath('//header//nav[@aria-label="Navigazione principale"]/a[@href]'):
        if urlsplit(link.get('href')).fragment == 'luoghi':
            link.set('href', relative('luoghi/index.html', base))
    if doc.find('head/base') is not None:
        for skip in doc.xpath('//a[contains(concat(" ", normalize-space(@class), " "), " skip ")][starts-with(@href, "#")]'):
            skip.set('href', relative(page, base) + skip.get('href'))
    def render(node, field, value, preserve_names=False):
        edited = translated(value,table) if lang!='it' else value
        edited = edited.replace('Tracce di confine', SITE_NAME[lang])
        rendered = edited if preserve_names else NAMES.apply(edited,lang)
        if lang == 'it': remember_editorial_value(node,field,value,rendered)
        return rendered
    def visit(node,parent_protected=False,preserve_names=False):
        if not isinstance(node.tag,str): return
        tag=node.tag
        protected=parent_protected or tag in {'script','style','blockquote','code'} or node.get('translate')=='no' or (tag!='html' and 'lang' in node.attrib)
        preserve_names = preserve_names or 'data-original-names' in node.attrib
        if not protected:
            if name_key := node.get('data-place-key'):
                node.text = NAMES.by_italian[name_key][lang]
            elif node.text:
                node.text = render(node,'text',node.text,preserve_names)
            for attr in ATTRS:
                if attr in node.attrib: node.set(attr,render(node,attr,node.get(attr),preserve_names))
        for child in node:
            visit(child,protected,preserve_names)
            if not protected and child.tail: child.tail=render(child,'tail',child.tail,preserve_names)
        if source_lang := node.get('data-quote-reading'):
            if source_lang == lang: node.set('hidden','')
            else: node.attrib.pop('hidden',None)
        if tag == 'a' and node.get('data-credit-link') == 'yes':
            target = posixpath.join('' if lang == 'it' else lang, 'crediti-riproduzioni/index.html')
            node.set('href', relative(target, locbase or '.'))
        if percent := node.get('data-table-percent'):
            node.text = (percent if lang == 'en' else percent.replace('.', ',')) + '%'
        if tag == 'img' and (edition_image := node.get('data-edition-src-' + lang)):
            node.set('src', edition_image)
        if tag=='link' and node.get('rel')=='home': node.set('href',canonical(lang,'index.html'))
        if tag=='link' and node.get('rel')=='canonical': node.set('href',canonical(lang,page))
        if tag=='a' and 'data-citation-permalink' in node.attrib:
            target=canonical(lang,page)
            node.set('href',target)
            node.text={'it':'Apri la pagina','en':'Open the page','sl':'Odpri stran'}[lang]
        if tag=='meta':
            field=node.get('property') or node.get('name')
            if field=='og:locale': node.set('content',{'it':'it_IT','en':'en_GB','sl':'sl_SI'}[lang])
            elif field=='og:url': node.set('content',canonical(lang,page))
            elif field in {'og:image','twitter:image'} and node.get('content','').startswith(PUBLIC):
                source_image=node.get('content')[len(PUBLIC):]
                if source_image in posters: node.set('content',PUBLIC+posters[source_image])
            elif field == 'og:image:alt' and card:
                pass  # Derived below from the localized heading, including personal names.
            elif field in {'description','og:description','og:title','og:image:alt','twitter:title','twitter:description','twitter:image:alt'}:
                node.set('content',render(node,'content',node.get('content','')))
        if tag=='a' and (target:=franja_link_targets(lang).get(node.get('href'))): node.set('href',target)
        if lang=='it' or 'data-editions' in node.attrib or 'data-edition-file' in node.attrib or 'data-page' in node.attrib or tag=='base': return
        def asset(url):
            parts=urlsplit(url)
            if url.startswith(PUBLIC) and url[len(PUBLIC):] in posters:
                return PUBLIC+posters[url[len(PUBLIC):]]
            if parts.scheme or parts.netloc or not parts.path or parts.path.startswith('/'): return url
            ext=posixpath.splitext(parts.path)[1].lower()
            if not ext or ext in {'.html','.htm'}: return url
            physical=posixpath.normpath(posixpath.join(base,parts.path))
            physical=posters.get(physical,physical)
            if not (SITE/physical).is_file(): return url
            return urlunsplit(('','',relative(physical,locbase),parts.query,parts.fragment))
        for attr in ('src','href','poster'):
            if attr in node.attrib: node.set(attr,asset(node.get(attr)))
        if 'srcset' in node.attrib:
            candidates=[s.strip().split(maxsplit=1) for s in node.get('srcset').split(',')]
            node.set('srcset',', '.join(' '.join([asset(c[0]),*c[1:]]) for c in candidates if c))
        if 'style' in node.attrib:
            node.set('style',re.sub(r'''url\((['"]?)([^)'"]+)\1\)''',lambda m:"url('"+asset(m[2])+"')",node.get('style')))
    visit(doc)
    for paragraph in page_notes:
        link_pdf_pages(paragraph)
    head = doc.find('head')
    site_name = head.find('meta[@property="og:site_name"]')
    if site_name is None:
        site_name = etree.SubElement(head, 'meta', property='og:site_name')
        site_name.tail = '\n'
    site_name.set('content', SITE_NAME[lang])
    for label in doc.xpath('//header//span[contains(concat(" ", normalize-space(@class), " "), " brand-sub ")]'):
        label.clear(keep_tail=True)
        label.set('class', 'brand-sub')
        label.text = SITE_SUBTITLE[lang]
    if page == 'index.html':
        head.find('title').text = SITE_NAME[lang]
        head.find('meta[@property="og:title"]').set('content', SITE_NAME[lang])
    if page.startswith('luoghi/'):
        heading = doc.xpath('//main//h1')[0]
        title = ' '.join(''.join(heading.itertext()).split()) + ' · ' + SITE_NAME[lang]
        doc.find('head/title').text = title
        for node in doc.xpath('//meta[@property="og:title" or @name="twitter:title"]'):
            node.set('content', title)
        complete_place_sharing(doc, page, lang, ' '.join(heading.text_content().split()))
    localize_story_card(doc, SITE, PUBLIC, lang, SITE_NAME[lang])
    # Old social artwork carried the former title inside the bitmap.
    general = ('assets/atlante-1800.jpg', 'assets/edizione-')
    for prefix, alt_key in (('og', 'property'), ('twitter', 'name')):
        image = head.find(f'meta[@{alt_key}="{prefix}:image"]')
        if image is None or not image.get('content','').startswith(tuple(PUBLIC+p for p in general)):
            continue
        filename = f'assets/edizione-{lang}.jpg'
        edition_card(lang)
        image.set('content', PUBLIC+filename)
        alt = head.find(f'meta[@{alt_key}="{prefix}:image:alt"]')
        if alt is None:
            alt = etree.SubElement(head,'meta',**{alt_key:prefix+':image:alt'})
        alt.attrib.pop(SOURCE_VALUES,None)
        alt.set('content', SITE_NAME[lang]+' · '+SITE_SUBTITLE[lang])
    describe_social_image(doc)
    add_case_evidence(doc, lang, page, base)
    for nav in doc.xpath('//header[contains(concat(" ",normalize-space(@class)," ")," masthead " )]//nav'):
        for anchor in nav.xpath('./a[contains(@href,"video/index.html")]'):
            anchor.text={'it':'Video','sl':'Videoteka','en':'Videos'}[lang]
    return '<!doctype html>\n'+etree.tostring(doc,method='html',encoding='unicode')+'\n'


def optimize_app_scripts(source,lang,page,base):
    app=[]
    for match in SCRIPT_TAG.finditer(source):
        attrs=match.group('attrs')
        if not re.search(r'\bdata-avvio-app\b',attrs): continue
        found=SCRIPT_SRC.search(attrs)
        if found: app.append(found.group(1))
    if not app: return source

    locbase=posixpath.join('' if lang=='it' else lang,base)
    def asset(file): return relative(file,locbase)+'?v='+version(file)
    mode='home' if page=='index.html' else 'page'
    attributes=[f'data-app-mode="{mode}"',
                f'data-app-srcs="{escape(json.dumps(app,separators=(",",":")),quote=True)}"']
    if mode=='home':
        selected=[src for src in app if posixpath.basename(urlsplit(src).path) in HOME_CORE]
        selected=[src for src in selected if posixpath.basename(urlsplit(src).path)!='laboratorio.js']
        lab=next((src for src in app if posixpath.basename(urlsplit(src).path)=='laboratorio.js'),None)
        if not lab: raise ValueError('Home app scripts do not include laboratorio.js')
        core=[*selected,asset('avvio-home-merge.js'),lab]
        attributes.extend([
            f'data-app-core="{escape(json.dumps(core,separators=(",",":")),quote=True)}"',
            f'data-app-home-data="{asset("avvio-dati-home.js")}"',
            f'data-app-refresh="{asset("avvio-refresh-media.js")}"'])
    if lang!='it':
        attributes.append(f'data-app-lexicon="{asset(f"edizioni/testi-{lang}.js")}"')
    loader=f'<script defer src="{asset("avvio-app.js")}" '+ ' '.join(attributes) +'></script>'
    inserted=False
    def replace(match):
        nonlocal inserted
        if not re.search(r'\bdata-avvio-app\b',match.group('attrs')): return match.group(0)
        if inserted: return ''
        inserted=True
        return loader
    head, end, body = SCRIPT_TAG.sub(replace,source).partition('</head>')
    return '\n'.join(line for line in head.split('\n') if line.strip()) + end + body


def build(incoming):
    write_franja_link_script()
    home_data=build_home_data()
    data_raw=json.dumps(home_data,ensure_ascii=False,separators=(',',':'))
    (SITE/'avvio-dati-home.js').write_text('window.ATLAS_HOME_DATA = '+data_raw+';\n',encoding='utf-8')
    NAMES.publish(SITE)
    tables={l:build_table(l,incoming) for l in ('en','sl')}
    write_lexicons(tables,home_data)
    root=expand_app_scripts((SITE/'index.html').read_text(encoding='utf-8'))
    known_app_paths=app_paths(root,'.')
    pages=edition_pages(SITE)
    for file in pages:
        page=file.relative_to(SITE).as_posix()
        original=expand_app_scripts(BLOCK.sub('',file.read_text(encoding='utf-8')))
        base_tag=re.search(r'<base href="([^"]+)"',original)
        base=posixpath.dirname(posixpath.normpath(posixpath.join(posixpath.dirname(page),base_tag[1]))) if base_tag else posixpath.dirname(page)
        def hashed(match):
            url=match[2]
            path=posixpath.normpath(posixpath.join(base,url))
            return match[1]+url+'?v='+version(path)
        clean=mark_app_scripts(SCRIPT_LINK.sub(hashed,original),known_app_paths,base)
        for lang in LANGS:
            rendered=prepare(clean,lang,page,base)
            dest=SITE/edition_path(lang,page)
            rendered=localized(rendered,lang,page,base,tables.get(lang,{}))
            rendered=optimize_app_scripts(rendered,lang,page,base)
            dest.parent.mkdir(parents=True,exist_ok=True)
            dest.write_text(rendered,encoding='utf-8')
    write_material(SITE)
    print(f'{len(pages)} pages per edition; '+', '.join(f'{l}: {len(t)} entries' for l,t in tables.items()))


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--input',type=Path,help='Import and merge translation dictionaries before rebuilding')
    build(parser.parse_args().input)
