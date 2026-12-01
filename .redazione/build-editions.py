"""Build the three static language editions. Shared media and source files stay at the root."""
import argparse
import hashlib
import json
import posixpath
import re
from functools import lru_cache
from html import escape
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

from lxml import etree, html
from place_names import PlaceNames

SITE = Path(__file__).resolve().parents[1]
NAMES = PlaceNames(SITE)
PUBLIC = 'https://dkkn96.github.io/tracce-di-confine/'
LANGS = {'it':'Italiano', 'sl':'Slovenščina', 'en':'English'}
FOOTER = {
    'sl':'Slovenska izdaja je prevedena iz italijanščine s pomočjo strojnega prevajanja. Citati, izvirni dokumenti in posnetki so v jeziku vira.',
    'en':'This edition was translated from Italian with machine assistance. Quotations, original documents and recordings retain the language of the source.'}
LABELS = {'it':'Lingua dell’edizione', 'sl':'Jezik izdaje', 'en':'Edition language'}
COPY = [
 ('Famiglie e spostamenti','Families and migration','Družine in selitve'),('Lavoro e città','Work and cities','Delo in mesta'),('Leggere le fonti','Reading the sources','Branje virov'),('Tutti i percorsi di ricerca','All research guides','Vsi raziskovalni vodniki'),('Archivi e lingue','Archives and languages','Arhivi in jeziki'),('Migrazioni','Migration','Selitve'),('Navigazione e sanità','Shipping and public health','Plovba in javno zdravje'),('Il porto ungherese','The Hungarian port','Ogrsko pristanišče'),
 ('Fascicolo originale','Original issue','Izvirna številka'),('Confronta con il testo italiano','Compare with the Italian text','Primerjajte z italijanskim besedilom'),('Ingrandisci il documento','Magnify the document','Povečajte dokument'),('Storia del lavoro','Labour history','Zgodovina dela'),('Parole e documenti','Words and documents','Besede in dokumenti'),('Gazzetta Ufficiale · condizioni di riproduzione','Gazzetta Ufficiale · reproduction terms','Gazzetta Ufficiale · pogoji uporabe'),('Traduzione italiana','Italian translation','Italijanski prevod'),
 ('Percorsi di ricerca','Research guides','Raziskovalne poti'),('I confini nelle fonti','Borders in the sources','Meje v virih'),('Documenti e studi','Documents and scholarship','Dokumenti in študije'),('Luoghi e persone','Places and people','Kraji in ljudje'),('Altri percorsi di ricerca','More research guides','Druge raziskovalne poti'),('In questo percorso','In this guide','V tem vodniku'),('Indice del percorso','Guide contents','Kazalo vodnika'),('Cerca un nome in qualsiasi lingua','Find a place name in any language','Poiščite krajevno ime v katerem koli jeziku'),('Esplora il luogo','Explore this place','Raziščite kraj'),('Storia del luogo','History of this place','Zgodovina kraja'),('Storie sulla carta','Stories on the map','Zgodbe na zemljevidu'),('Toponomastica','Place names','Krajevna imena'),('Vai al contenuto','Skip to content','Preskoči na vsebino'),('Tracce di confine','Tracce di confine','Tracce di confine'),('Storie dal','Stories from the','Zgodbe z'),('confine orientale','eastern borderlands','vzhodne meje'),('Approfondisci negli studi','Explore the research guides','Več v raziskovalnih vodnikih'),('Atlante storico','Historical atlas','Zgodovinski atlas'),('dell’Adriatico orientale','of the eastern Adriatic','vzhodnega Jadrana'),('Leggere la fonte','Reading the source','Branje vira'),('Fonti e bibliografia dell’atlante','Atlas sources and bibliography','Viri in literatura atlasa'),('Apri la fonte','Open the source','Odprite vir'),('Atlante storico e documentario','Historical and documentary atlas','Zgodovinski in dokumentarni atlas')]
ATTRS = ('alt','aria-label','aria-description','title','placeholder','data-title')
BLOCK = re.compile(r'<!-- lang:(head|switch|notice) -->.*?<!-- /lang:\1 -->\n?', re.S)
SCRIPT_LINK = re.compile(r'(<script\b[^>]*?src="|<link\b[^>]*?href=")([^"?#]+\.(?:css|js))(?:\?[^"#]*)?(?=")', re.I)
CODE_FRAGMENT = re.compile(r'''^\s*(?:["']?\s*(?:aria-[\w-]+|data-[\w-]+|alt|class|style|href|src|srcset|width|height|loading|role)\s*=|[.#][\w-]+(?:\s+[.#\w-]+|[:{>\[])|[);+]+\s*(?::|currentRoute)|(?:if\s*\(|(?:window|document|location)\.)|use strict$)''', re.I)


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
             *(p for p in SITE.rglob('index.html') if p.relative_to(SITE).parts[0] not in {'sl','en','.git'})]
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
    table = json.loads(path.read_text().split(' = ',1)[1].rstrip('\n;')) if not incoming and path.exists() else {}
    if incoming:
        files = [incoming/f'mt-{lang}.json',incoming/f'editor-{lang}.json',*sorted(incoming.glob(f'review-*-{lang}.json'))]
        for file in files:
            if file.is_file():
                entries=read_json(file)
                if not all(isinstance(v,str) for v in entries.values()): raise ValueError(f'Expected a flat translation dictionary: {file}')
                table.update({norm(k):v for k,v in entries.items() if v.strip()})
        if (incoming/'originals.json').exists():
            for key in read_json(incoming/'originals.json'): table[norm(key)] = norm(key)
    for file in sorted((SITE/'edizioni/ricerche').glob('*.json')):
        data = read_json(file)
        walk_strings(data,table,lang)
        for group in ('chapters','people','places'):
            for item in data.get(group,[]):
                for source in item.get('sources',[]): table[norm(source['title'])]=source['title']
                if 'name' in item: table[item['name']] = item['name']
    walk_strings(read_json(SITE/'edizioni/periodo.json'),table,lang)
    for collection in ('passaggi', 'percorsi', 'officina'):
        source = SITE / 'video' / (collection + '.json')
        if source.is_file():
            walk_strings(read_json(source),table,lang)
    table.update(date_labels()[lang])
    for it,en,sl in COPY: table[it]=en if lang=='en' else sl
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
    if lang!='it':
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


def localized(source,lang,page,base,table):
    doc=html.fromstring(source,parser=html.HTMLParser(encoding='utf-8'))
    doc.set('lang',lang)
    locbase=posixpath.join('' if lang=='it' else lang,base)
    def render(value, preserve_names=False):
        edited = translated(value,table) if lang!='it' else value
        return edited if preserve_names else NAMES.apply(edited,lang)
    def visit(node,parent_protected=False,preserve_names=False):
        if not isinstance(node.tag,str): return
        tag=node.tag
        protected=parent_protected or tag in {'script','style','blockquote','code'} or node.get('translate')=='no' or (tag!='html' and 'lang' in node.attrib)
        preserve_names = preserve_names or 'data-original-names' in node.attrib
        if not protected:
            if name_key := node.get('data-place-key'):
                node.text = NAMES.by_italian[name_key][lang]
            elif node.text:
                node.text = render(node.text,preserve_names)
            for attr in ATTRS:
                if attr in node.attrib: node.set(attr,render(node.get(attr),preserve_names))
        for child in node:
            visit(child,protected,preserve_names)
            if not protected and child.tail: child.tail=render(child.tail,preserve_names)
        if tag=='link' and node.get('rel')=='home': node.set('href',canonical(lang,'index.html'))
        if tag=='link' and node.get('rel')=='canonical': node.set('href',canonical(lang,page))
        if tag=='meta':
            field=node.get('property') or node.get('name')
            if field=='og:locale': node.set('content',{'it':'it_IT','en':'en_GB','sl':'sl_SI'}[lang])
            elif field=='og:url': node.set('content',canonical(lang,page))
            elif field in {'description','og:description','og:title','og:image:alt','twitter:title','twitter:description'}: node.set('content',render(node.get('content','')))
        if lang=='it' or 'data-editions' in node.attrib or 'data-page' in node.attrib or tag=='base': return
        def asset(url):
            parts=urlsplit(url)
            if parts.scheme or parts.netloc or not parts.path or parts.path.startswith('/'): return url
            ext=posixpath.splitext(parts.path)[1].lower()
            if not ext or ext in {'.html','.htm'}: return url
            physical=posixpath.normpath(posixpath.join(base,parts.path))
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
    for nav in doc.xpath('//header[contains(concat(" ",normalize-space(@class)," ")," masthead " )]//nav'):
        for anchor in nav.xpath('./a[contains(@href,"video/index.html")]'):
            anchor.text={'it':'Video','sl':'Videoteka','en':'Videos'}[lang]
    return '<!doctype html>\n'+etree.tostring(doc,method='html',encoding='unicode')+'\n'


def build(incoming):
    NAMES.publish(SITE)
    tables={l:build_table(l,incoming) for l in ('en','sl')}
    pages=sorted(p for p in SITE.rglob('index.html') if p.relative_to(SITE).parts[0] not in {'sl','en','.git'})
    for file in pages:
        page=file.relative_to(SITE).as_posix()
        original=BLOCK.sub('',file.read_text(encoding='utf-8'))
        base_tag=re.search(r'<base href="([^"]+)"',original)
        base=posixpath.dirname(posixpath.normpath(posixpath.join(posixpath.dirname(page),base_tag[1]))) if base_tag else posixpath.dirname(page)
        def hashed(match):
            url=match[2]
            path=posixpath.normpath(posixpath.join(base,url))
            return match[1]+url+'?v='+version(path)
        clean=SCRIPT_LINK.sub(hashed,original)
        for lang in LANGS:
            rendered=prepare(clean,lang,page,base)
            dest=SITE/edition_path(lang,page)
            rendered=localized(rendered,lang,page,base,tables.get(lang,{}))
            dest.parent.mkdir(parents=True,exist_ok=True)
            dest.write_text(rendered,encoding='utf-8')
    print(f'{len(pages)} pages per edition; '+', '.join(f'{l}: {len(t)} entries' for l,t in tables.items()))


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--input',type=Path,help='Import and merge translation dictionaries before rebuilding')
    build(parser.parse_args().input)
