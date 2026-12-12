"""Typeset social previews from the same localized heading the reader sees."""
from functools import lru_cache
from math import sin

from PIL import Image, ImageDraw, ImageFont

SIZE = (1200, 630)
PAPER, GOLD = '#fffaf0', '#efc58d'


@lru_cache(maxsize=1)
def stationery():
    # Abstract engraved lines stay outside the central square used by chat apps.
    image = Image.new('RGB', (2400, 1260), '#143d36')
    draw = ImageDraw.Draw(image)
    for side in (0, 1):
        for n in range(35):
            points = []
            for y in range(-4, 636, 3):
                t = (630 - y if side else y) / 115
                x = 216 - 12*n + 44*sin(t + n*.025) + 16*sin(2.4*t + n*.08)
                points.append((round(2*(1200-x if side else x)), y*2))
            draw.line(points, fill='#447164' if n % 6 else '#77907a', width=2 if n % 6 else 3)
    # The folded map mark used in assets/segno.svg.
    for path in (((5,11.5),(17,5.7),(30,10.9),(42.5,5),(42.5,35.5),(30,42),(17,36.3),(5,42),(5,11.5)),
                 ((17,6),(17,36)), ((30,11),(30,42)), ((8.5,28.4),(17,24.3),(25,27.5),(30,20.8),(39.1,16.5))):
        draw.line([(1200+3*(x-24),166+3*(y-24)) for x,y in path], fill=GOLD, width=6, joint='curve')
    draw.line((1110,1060,1290,1060),fill=GOLD,width=3)
    return image.resize(SIZE, Image.Resampling.LANCZOS)


@lru_cache(maxsize=160)
def font(folder, face, size):
    return ImageFont.truetype(str(folder / (face+'-normal.ttf')), size)


def fit(text, folder, face, maximum, minimum, width):
    """Prefer one line at full size, otherwise balance two lines at word boundaries."""
    words = text.split()
    options = [(text,)] + [(' '.join(words[:i]),' '.join(words[i:])) for i in range(1,len(words))]
    if face == 'baskervville' and text.count(' / ') == 1:
        # Stack bilingual titles without leaving the separator on a line edge.
        parts = tuple(text.split(' / '))
        minimum = min(44, minimum)
        options = [(text,), parts]
    for size in range(maximum, minimum-1, -2):
        f = font(folder, face, size)
        def score(lines):
            lengths = [f.getlength(line) for line in lines]
            if max(lengths) > width:
                return float('inf')
            if len(lines) == 1:
                return -1
            awkward = lines[0].split()[-1] in ('e','in','and','/','·','di','da') or lines[1][0] in '/·,'
            boundary = lines[1].split()[0] in ('e', 'in', 'and') or lines[0].endswith(',')
            return (width if awkward else 0) + abs(lengths[0]-lengths[1]) - (width*.55 if boundary else 0)
        best = min(options, key=score)
        if score(best) != float('inf'):
            return f, best
    raise ValueError(f'Check the length of the sharing card text: {text}')


def render_card(path, fonts, name, places, brand):
    image = stationery().copy()
    draw = ImageDraw.Draw(image)
    for max_title in range(102, 49, -2):
        title, names = fit(name, fonts, 'baskervville', max_title, 50, 596)
        subtitle, locations = fit(places, fonts, 'dm-sans', min(40, max_title//2), 22, 604)
        lines = [(title,s,PAPER) for s in names]+[(subtitle,s,GOLD) for s in locations]
        boxes = [draw.textbbox((0,0),s,font=f) for f,s,_ in lines]
        gaps = [35 if i == len(names)-1 else 14 for i in range(len(lines)-1)] + [0]
        height = sum(b-t for _,t,_,b in boxes)+sum(gaps)
        if height <= 365:
            break
    else:
        raise ValueError(f'Sharing card too tall: {name}')
    y = 318-height//2
    for (f,s,color),(l,t,r,b),gap in zip(lines,boxes,gaps):
        draw.text((600-(l+r)//2,y-t),s,font=f,fill=color)
        y += b-t+gap
    draw.text((600,574),brand,font=font(fonts,'dm-sans',26),anchor='mm',fill=PAPER)
    path.parent.mkdir(parents=True,exist_ok=True)
    image.save(path,format='JPEG',quality=89,optimize=True)


def localize_story_card(doc, site, public, lang, brand):
    slug = doc.get('data-story')
    meta = doc.find('head/meta[@property="og:image"]')
    if not slug or meta is None or not meta.get('content','').startswith(public+'assets/biografie/'):
        return
    header = doc.xpath('//main//header[@class="person-head"]')[0]
    name = header.find('h1').text_content().strip()
    places = header.xpath('./p[1]/span[last()]')[0].text_content().strip()
    if not name or not places or '/' in slug or '..' in slug:
        raise ValueError(f'Invalid story card: {slug}')
    filename = f'assets/biografie/{slug}-{lang}.jpg'
    render_card(site/filename, site/'assets/fonts', name, places, brand)
    meta.set('content',public+filename)
    alt = doc.find('head/meta[@property="og:image:alt"]')
    alt.set('content',f'{name} · {places}')
