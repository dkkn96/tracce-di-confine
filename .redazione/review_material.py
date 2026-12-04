"""Collect only already published Italian material for a browser-local reading pass."""
from copy import deepcopy
from hashlib import sha256
import json
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from lxml import html

ROOT = 'https://dkkn96.github.io/tracce-di-confine/'
TOPICS = [
    ('bambini', 'I bambini dell’esodo', 'studi/bambini-esuli-di-pola'),
    ('vergarolla', 'La strage di Vergarolla', 'dossier/vergarolla'),
    ('norma', 'Norma Cossetto', 'persone/norma-cossetto'),
    ('parigi', 'Il trattato di Parigi del 1947', 'studi/trattati'),
]


def clean(node):
    # Preserve punctuation around inline links and separate adjacent block labels.
    return ' '.join(node.text_content().split())


def collect(site):
    result = []
    for key, topic, path in TOPICS:
        route = path+'/index.html'
        doc = html.fromstring((site/route).read_text())
        base = urljoin(ROOT+route, next(iter(doc.xpath('//base/@href')), ''))
        for element in doc.xpath('//main//*[@src or @href]'):
            for attr in ('src','href'):
                if element.get(attr):
                    element.set(attr,urljoin(base,element.get(attr)))
        main = doc.xpath('//main')[0]
        if key == 'parigi':
            sections = [main.get_element_by_id('parigi'), main.get_element_by_id('carta-1d-1946')]
        elif key == 'norma':
            sections = main.xpath('.//header[@class="person-head"] | .//div[@class="person-essay"]/section')
        else:
            sections = main.xpath('./header | .//div[@class="study-chapters" or @class="verg-essay"]/section')
        for number, original in enumerate(sections):
            node = deepcopy(original)
            for item in node.xpath('.//button | .//*[@hidden] | .//*[@class="paragraph-citations"] | .//*[@class="sr-only"]'):
                if item.getparent() is not None:
                    item.drop_tree()
            for item in node.xpath('.//a[normalize-space(.)="Link a questo documento"]'):
                item.drop_tree()
            title = clean(node.xpath('.//h1|.//h2')[0])
            anchor = node.get('id') or next(iter(node.xpath('.//p[starts-with(@id,"passo-")]/@id')), '')
            href = route+('#'+anchor if anchor else '')
            images, links = [], {}
            for img in node.xpath('.//img[@src]'):
                url = img.get('src')
                if not url.startswith(ROOT+'assets/'):
                    continue
                caption = img.xpath('ancestor::figure[1]/figcaption')
                images.append(dict(src=url[len(ROOT):], alt=img.get('alt') or title,
                                   caption=clean(caption[0]) if caption else img.get('alt','')))
            for link in node.xpath('.//a[@href]'):
                url = link.get('href')
                if urlsplit(url).scheme not in ('http','https') or not clean(link):
                    continue
                parent = link.getparent()
                label = ' '.join(' '.join(parent.itertext()).split()) if parent.tag=='li' else clean(link)
                links.setdefault(url.removeprefix(ROOT),label)
            if key=='norma' and number==0:
                links['index.html#foibe']='Il fascicolo universitario, la lettera di Licia e gli atti commemorativi'
            if not number:
                preview = doc.xpath('//meta[@property="og:image"]/@content')
                if preview and preview[0].startswith(ROOT+'assets/'):
                    src = preview[0][len(ROOT):]
                    if not any(i['src']==src for i in images):
                        images.append(dict(src=src,alt='Anteprima del collegamento',caption='Immagine mostrata quando si condivide la pagina.'))
            for item in node.xpath('.//nav | .//aside[@class="study-reading"] | .//details[contains(@class,"sources") or contains(@class,"paragraph-refs")]'):
                if item.getparent() is not None:
                    item.drop_tree()
            blocks = []
            for element in node.xpath('.//h1|.//h2|.//h3|.//h4|.//p|.//blockquote|.//li|.//figcaption|.//tr'):
                if any(a.tag in ('li','figcaption','blockquote','tr') for a in element.iterancestors()):continue
                text = ' '.join(' '.join(element.itertext()).split()) if element.tag in ('li','tr') else clean(element)
                if text and text not in blocks: blocks.append(text)
            row = dict(id=key+'-'+(anchor or ('apertura' if number==0 else 'parte-'+str(number+1))),
                       group=key,topic=topic,title=title,href=href,text='\n\n'.join(blocks),
                       images=images,links=[dict(href=k,label=v) for k,v in links.items()])
            row['version']=sha256(json.dumps(row,sort_keys=True).encode()).hexdigest()[:16]
            result.append(row)
    if len({r['id'] for r in result}) != len(result) or any(not r['text'] for r in result):
        raise ValueError('Check review section identifiers and text')
    for row in result:
        for item in row['images']+row['links']:
            url=urlsplit(item.get('src') or item['href'])
            if not url.scheme and not (site/url.path).is_file():
                raise ValueError(f'Missing review material in {row["id"]}: {url.path}')
    return result


def write_material(site):
    rows=collect(site)
    output=site/'revisione-materiali.js'
    output.write_text('window.REVIEW_MATERIAL = '+json.dumps(rows,ensure_ascii=False,indent=2)+';\n')
    page=site/'revisione.html'
    if page.exists():
        import re
        def version(match):
            path=match[1]
            return path+'?v='+sha256((site/path).read_bytes()).hexdigest()[:12]
        page.write_text(re.sub(r'(revisione(?:-materiali)?\.(?:js|css))(?:\?v=[a-f0-9]+)?',version,page.read_text()))
    print(f'{len(rows)} sections available for editorial review.')


if __name__=='__main__':
    write_material(Path(__file__).resolve().parents[1])
