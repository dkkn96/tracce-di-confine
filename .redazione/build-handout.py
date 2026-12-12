#!/usr/bin/env python3
"""Build self-contained, trilingual classroom handouts from published study pages."""

from __future__ import annotations

import argparse
import base64
import html
from html.parser import HTMLParser
import mimetypes
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
from urllib.parse import urljoin, urlparse


LANGUAGES = ("it", "en", "sl")
SITE_URL = "https://dkkn96.github.io/tracce-di-confine/"
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
MAX_IMAGE_BYTES = 1_300_000
MAX_BUNDLE_BYTES = 4_500_000
EXPLICIT_LICENSE_TEXT = re.compile(
    r"\b(?:CC\s?(?:BY(?:-SA|-NC|-ND)?|0)|Creative Commons\s+(?:Attribution|Public Domain)|"
    r"Public Domain(?: Mark)?|dominio pubblico|pubblico dominio|licenza CC(?: BY)?|"
    r"domena javnosti|javna domena|CC BY-SA)\b",
    re.IGNORECASE,
)


COPY = {
    "it": {
        "pack": "Fascicolo",
        "sheet": "Scheda studente",
        "submission": "Scrivete la risposta finale su un foglio a parte o in un documento digitale.",
        "fallback": "Apri l’immagine o il facsimile originale (serve una connessione).",
        "refs": "Fonti",
        "stop": "Tappa",
        "itinerary": "Itinerario e soste",
        "watch": "Guarda il film",
        "credits": "Fonti e crediti",
        "source": "Fonte della tappa",
        "films": "Film e risorse audiovisive",
        "online": "Apri lo studio online",
        "study": "Studio storico",
        "contents": "Indice del fascicolo",
        "rights": "Le didascalie indicano la licenza delle immagini riprodotte. I collegamenti portano alle altre immagini e alle fonti utilizzate.",
        "footer": "Fascicolo autonomo per telefono e stampa A4"
    },
    "en": {
        "pack": "Classroom pack",
        "sheet": "Student worksheet",
        "submission": "Write your final answer on a separate sheet or in a digital document.",
        "fallback": "View the original image or facsimile online.",
        "refs": "Sources",
        "stop": "Stop",
        "itinerary": "Route and stops",
        "watch": "Watch the film",
        "credits": "Sources and credits",
        "source": "Source for this stop",
        "films": "Films and recordings",
        "online": "Read the guide online",
        "study": "Historical study",
        "contents": "Contents",
        "rights": "Captions give the licence for each reproduced image. The links lead to the other images and to the sources used in this guide.",
        "footer": "Offline edition for phones and A4 printing"
    },
    "sl": {
        "pack": "Učno gradivo",
        "sheet": "Delovni list",
        "submission": "Končno besedilo napišite na poseben list ali v elektronski dokument.",
        "fallback": "Oglejte si izvirno sliko ali faksimile na spletu.",
        "refs": "Viri",
        "stop": "Postanek",
        "itinerary": "Pot in postanki",
        "watch": "Oglejte si film",
        "credits": "Viri in avtorstvo",
        "source": "Vir za ta postanek",
        "films": "Filmi in posnetki",
        "online": "Preberite vodnik na spletu",
        "study": "Zgodovinska študija",
        "contents": "Kazalo gradiva",
        "rights": "V podpisih so navedene licence objavljenih slik. Povezave vodijo do preostalih slik in do virov za ta vodnik.",
        "footer": "Gradivo za telefon in tisk na papir A4"
    }
}


class Element:
    def __init__(self, tag: str, attrs: dict[str, str | None] | None = None):
        self.tag = tag
        self.attrs = attrs or {}
        self.children: list[Element | str] = []

    def walk(self):
        yield self
        for child in self.children:
            if isinstance(child, Element):
                yield from child.walk()

    def find_all(self, tag: str | None = None, cls: str | None = None, id_: str | None = None):
        matches = []
        for node in self.walk():
            classes = set((node.attrs.get("class") or "").split())
            if tag and node.tag != tag:
                continue
            if cls and cls not in classes:
                continue
            if id_ and node.attrs.get("id") != id_:
                continue
            matches.append(node)
        return matches

    def first(self, tag: str | None = None, cls: str | None = None, id_: str | None = None):
        matches = self.find_all(tag, cls, id_)
        return matches[0] if matches else None

    def has_class(self, cls: str) -> bool:
        return cls in (self.attrs.get("class") or "").split()

    def text(self) -> str:
        parts = []
        for child in self.children:
            if isinstance(child, str):
                parts.append(child)
            elif child.tag not in {"script", "style", "svg"}:
                parts.append(child.text())
        return re.sub(r"\s+", " ", " ".join(parts)).strip()


class DocumentParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Element("document")
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = Element(tag, dict(attrs))
        self.stack[-1].children.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].children.append(Element(tag, dict(attrs)))

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, 0, -1):
            if self.stack[index].tag == tag:
                del self.stack[index:]
                return

    def handle_data(self, data):
        if data:
            self.stack[-1].children.append(data)


def parse_document(path: Path) -> Element:
    parser = DocumentParser()
    parser.feed(path.read_text(encoding="utf-8"))
    return parser.root


def has_class(node: Element | None, cls: str) -> bool:
    return bool(node and node.has_class(cls))


def direct_children(node: Element, tag: str | None = None):
    return [child for child in node.children if isinstance(child, Element) and (tag is None or child.tag == tag)]


def text_only_inline(node: Element, canonical: str, source_url: str) -> str:
    """Keep the source text and safe links while dropping scripts and layout markup."""
    rendered = []
    for child in node.children:
        if isinstance(child, str):
            rendered.append(html.escape(child))
            continue
        if child.tag in {"script", "style", "svg", "button"}:
            continue
        if child.tag == "br":
            rendered.append(" ")
        elif child.tag == "a" and child.attrs.get("href"):
            href = absolute_href(child.attrs["href"], canonical, source_url)
            rendered.append(f'<a href="{html.escape(href, quote=True)}">{text_only_inline(child, canonical, source_url)}</a>')
        elif child.tag in {"strong", "b", "em", "i", "sup", "sub", "span", "div", "p", "h3", "h4", "article", "ol", "ul", "li", "small", "details", "summary"}:
            attributes = ' open' if child.tag == "details" else ""
            for key in ("id", "lang", "class", "translate"):
                if child.attrs.get(key):
                    attributes += f' {key}="{html.escape(child.attrs[key], quote=True)}"'
            rendered.append(f"<{child.tag}{attributes}>{text_only_inline(child, canonical, source_url)}</{child.tag}>")
        else:
            rendered.append(text_only_inline(child, canonical, source_url))
    return "".join(rendered)


def absolute_href(href: str, canonical: str, source_url: str) -> str:
    href = href.strip()
    if not href:
        return "#"
    if href.startswith("#"):
        return href
    target = urljoin(canonical, href)
    current = urlparse(canonical)
    parsed = urlparse(target)
    if parsed.scheme in {"http", "https"} and parsed.netloc == current.netloc and parsed.path.rstrip("/") == current.path.rstrip("/"):
        return ("#" + parsed.fragment) if parsed.fragment else canonical
    if parsed.scheme in {"http", "https"}:
        return target
    return source_url


def parse_canonical(doc: Element, locale: str, slug: str) -> str:
    for link in doc.find_all("link"):
        if link.attrs.get("rel") == "canonical" and link.attrs.get("href"):
            return link.attrs["href"]
    prefix = "" if locale == "it" else f"{locale}/"
    return urljoin(SITE_URL, f"{prefix}studi/{slug}/")


def local_asset(src: str, page: Path, site_root: Path) -> Path | None:
    parsed = urlparse(src)
    if parsed.scheme or parsed.netloc:
        return None
    decoded_path = Path(parsed.path)
    for candidate in ((page.parent / decoded_path).resolve(), (site_root / decoded_path).resolve()):
        try:
            candidate.relative_to(site_root.resolve())
        except ValueError:
            continue
        if candidate.is_file():
            return candidate
    marker = "/assets/"
    if marker in parsed.path:
        candidate = (site_root / "assets" / parsed.path.split(marker, 1)[1]).resolve()
        if candidate.is_file():
            return candidate
    return None


def local_page_from_url(url: str, site_root: Path) -> Path | None:
    parsed = urlparse(url)
    site = urlparse(SITE_URL)
    if parsed.netloc != site.netloc or not parsed.path.startswith(site.path):
        return None
    relative = parsed.path[len(site.path):].strip("/")
    candidate = (site_root / relative).resolve()
    try:
        candidate.relative_to(site_root.resolve())
    except ValueError:
        return None
    if candidate.is_dir():
        candidate = candidate / "index.html"
    elif not candidate.suffix:
        candidate = candidate / "index.html"
    return candidate if candidate.is_file() else None


def explicit_reuse(figure: Element) -> bool:
    if figure.attrs.get("data-study-reproduction") in {"atlas-original", "official-text"}:
        return True
    caption = figure.first("figcaption")
    if not caption:
        return False
    text = caption.text()
    if EXPLICIT_LICENSE_TEXT.search(text):
        return True
    for anchor in caption.find_all("a"):
        href = (anchor.attrs.get("href") or "").lower()
        if "creativecommons.org/licenses/" in href or "creativecommons.org/publicdomain/" in href:
            return True
        if href.rstrip("/") == "https://rightsstatements.org/vocab/noc-nc/1.0":
            return True
    return False


def compact_image(path: Path, temp_dir: Path) -> tuple[bytes, str] | None:
    raw = path.read_bytes()
    mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    if mime in {"image/jpeg", "image/webp"} and shutil.which("sips"):
        probe = subprocess.run([shutil.which("sips"), "-g", "pixelWidth", "-g", "pixelHeight", str(path)], capture_output=True, text=True, check=False)
        dimensions = [int(value) for value in re.findall(r"(?:pixelWidth|pixelHeight):\s*(\d+)", probe.stdout)]
        if len(dimensions) == 2 and max(dimensions) > 900:
            sips = shutil.which("sips")
            for width in (900, 760, 640):
                out = temp_dir / f"{path.stem}-{width}.jpg"
                result = subprocess.run(
                    [sips, "-Z", str(width), "-s", "format", "jpeg", "-s", "formatOptions", "72", str(path), "--out", str(out)],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    check=False,
                )
                if result.returncode == 0 and out.is_file() and out.stat().st_size <= MAX_IMAGE_BYTES:
                    return out.read_bytes(), "image/jpeg"
    if len(raw) <= MAX_IMAGE_BYTES:
        return raw, mime
    if mime == "image/svg+xml":
        return None
    sips = shutil.which("sips")
    if not sips:
        return None
    for width in (1600, 1200, 900):
        out = temp_dir / f"{path.stem}-{width}.jpg"
        result = subprocess.run(
            [sips, "-Z", str(width), "-s", "format", "jpeg", "-s", "formatOptions", "78", str(path), "--out", str(out)],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            check=False,
        )
        if result.returncode == 0 and out.is_file() and out.stat().st_size <= MAX_IMAGE_BYTES:
            return out.read_bytes(), "image/jpeg"
    return None


def image_figure(figure: Element, page: Path, site_root: Path, canonical: str, source_url: str, budget: dict, temp_dir: Path, labels: dict) -> str:
    figure_id = figure.attrs.get("id")
    identifier = f' id="{html.escape(figure_id, quote=True)}"' if figure_id else ""
    caption = figure.first("figcaption")
    if caption:
        caption.children = [child for child in caption.children if
                            not isinstance(child, Element) or not child.has_class("facsimile-actions")]
    # Preserve both the catalogue and licence links without repeating the licence.
    if caption:
        links = caption.find_all("a")
        if len(links) == 2 and links[1].text() == "CC BY-NC" and len(links[0].children) == 1:
            label = links[0].children[0]
            if isinstance(label, str):
                links[0].children[0] = re.sub(r"; (?:licenza CC BY-NC|CC BY-NC licence|licenca CC BY-NC)\.$", ".", label)
    caption_markup = text_only_inline(caption, canonical, source_url) if caption else ""
    image = figure.first("img")
    if not image:
        return ""
    src = image.attrs.get("src") or ""
    alt = image.attrs.get("alt") or ""
    wide_text = figure.attrs.get("data-study-reproduction") == "official-text"
    figure_class = "licensed-image text-excerpt" if wide_text else "licensed-image"
    image_link = next((a.attrs.get("href") for a in figure.find_all("a") if a.attrs.get("href")), src)
    absolute_image_link = absolute_href(image_link, canonical, source_url)
    asset = local_asset(src, page, site_root)
    can_embed = explicit_reuse(figure) and asset is not None
    if can_embed:
        packed = compact_image(asset, temp_dir)
        if packed:
            raw, mime = packed
            payload = base64.b64encode(raw).decode("ascii")
            encoded_size = len(payload)
            if encoded_size <= MAX_IMAGE_BYTES * 4 // 3 and budget["bytes"] + encoded_size <= MAX_BUNDLE_BYTES:
                budget["bytes"] += encoded_size
                return (
                    f'<figure class="{figure_class}"{identifier}>'
                    f'<img src="data:{mime};base64,{payload}" alt="{html.escape(alt, quote=True)}" loading="lazy">'
                    f"<figcaption>{caption_markup}</figcaption></figure>"
                )
    fallback = f'<p class="image-source"{identifier}><a href="{html.escape(absolute_image_link, quote=True)}">{labels["fallback"]}</a></p>'
    if caption_markup:
        fallback += f'<p class="image-credit">{caption_markup}</p>'
    return fallback


def citations_markup(reading: Element | None, canonical: str, source_url: str, labels: dict) -> str:
    if not reading:
        return ""
    items = []
    for li in reading.find_all("li"):
        anchor = li.first("a")
        if not anchor:
            continue
        href = absolute_href(anchor.attrs.get("href") or "#", canonical, source_url)
        title = anchor.text()
        credit = li.first("small", "research-citation")
        notes = [child.text() for child in direct_children(li, "p") if child.text()]
        body = f'<a href="{html.escape(href, quote=True)}">{html.escape(title)}</a>'
        if credit and credit.text():
            body += f'<p class="credit">{html.escape(credit.text())}</p>'
        body += "".join(f"<p>{html.escape(note)}</p>" for note in notes)
        source_id = li.attrs.get("id")
        list_id = f' id="{html.escape(source_id, quote=True)}"' if source_id else ""
        items.append(f"<li{list_id}>{body}</li>")
    if not items:
        return ""
    heading = reading.first("h3")
    label = heading.text() if heading else labels["refs"]
    return f'<aside class="reading"><h3>{html.escape(label)}</h3><ol>{"".join(items)}</ol></aside>'


def chapter_data(chapter: Element, page: Path, site_root: Path, canonical: str, source_url: str, budget: dict, temp_dir: Path, labels: dict):
    heading = chapter.first("h2")
    period = chapter.first("p", "overline") or chapter.first("p", "micro")
    pieces = []
    for child in direct_children(chapter):
        if child.tag == "p" and not (child.has_class("micro") or child.has_class("overline")):
            pieces.append(f"<p>{text_only_inline(child, canonical, source_url)}</p>")
        elif child.has_class("lesson-work"):
            pieces.append(f'<section class="lesson-work">{text_only_inline(child, canonical, source_url)}</section>')
        elif child.has_class("chapter-originals") or child.has_class("chapter-interview"):
            pieces.append(f'<aside class="reading">{text_only_inline(child, canonical, source_url)}</aside>')
        elif child.tag == "dl" and child.has_class("source-comparison"):
            rows = []
            for div in child.find_all("div"):
                term = div.first("dt")
                values = [dd for dd in direct_children(div, "dd") if "hidden" not in dd.attrs]
                if term and values:
                    cells = []
                    for value in values:
                        attrs = f' lang="{html.escape(value.attrs["lang"], quote=True)}"' if value.attrs.get("lang") else ""
                        if value.has_class("excerpt-translation"):
                            attrs += ' class="translation"'
                        cells.append(f"<dd{attrs}>{html.escape(value.text())}</dd>")
                    rows.append(f'<div><dt>{html.escape(term.text())}</dt>{"".join(cells)}</div>')
            if rows:
                layout = "comparison comparison-pair" if len(rows) == 2 else "comparison"
                pieces.append(f'<dl class="{layout}">{"".join(rows)}</dl>')
        elif child.tag == "details" and child.has_class("chapter-facsimile"):
            figure = child.first("figure")
            if figure:
                pieces.append(image_figure(figure, page, site_root, canonical, source_url, budget, temp_dir, labels))
        elif child.tag == "aside" and child.has_class("study-reading"):
            reading = citations_markup(child, canonical, source_url, labels)
            if reading:
                pieces.append(reading)
    return {
        "id": chapter.attrs.get("id") or "chapter",
        "period": period.text() if period else "",
        "title": heading.text() if heading else "",
        "body": "".join(pieces),
    }


def restrict_to_student_chapter(doc: Element, chapter_id: str) -> None:
    """Keep one student worksheet and its source list, dropping teacher notes and other chapters."""
    main = doc.first("main", "study-page")
    if not main:
        raise ValueError("No main.study-page found")
    opening = main.first("header", "research-opening") or main.first("header", "study-opening")
    if not opening or not opening.first("h1"):
        raise ValueError("Study title is missing")
    layout = main.first("div", "study-layout")
    chapters_container = main.first("div", "study-chapters")
    if not layout or not chapters_container:
        raise ValueError("Study chapters are missing")
    matches = [
        chapter for chapter in direct_children(chapters_container, "section")
        if chapter.attrs.get("id") == chapter_id
    ]
    if len(matches) != 1:
        raise ValueError(f"Expected one chapter #{chapter_id}; found {len(matches)}")

    chapter = matches[0]
    lesson = chapter.first("div", "lesson-work")
    fields = lesson.first("ol", "worksheet-fields") if lesson else None
    reading = chapter.first("aside", "study-reading")
    if not chapter.first("h2") or not lesson or not fields:
        raise ValueError(f"Chapter #{chapter_id} has no printable student worksheet")
    if not reading or not reading.find_all("li"):
        raise ValueError(f"Chapter #{chapter_id} has no source references")

    def remove_details(node: Element) -> None:
        node.children = [
            child for child in node.children
            if not (isinstance(child, Element) and child.tag == "details")
        ]
        for child in node.children:
            if isinstance(child, Element):
                remove_details(child)

    remove_details(lesson)
    # This worksheet introduces its question in a sibling of the lesson block.
    question = None
    if chapter_id == "per-la-classe":
        question = next((p for p in direct_children(chapter, "p")
                         if not p.has_class("overline") and not p.has_class("micro")), None)
    chapter.children = [
        child for child in chapter.children
        if isinstance(child, Element) and (
            child.tag == "h2"
            or child is question
            or child.has_class("lesson-work")
            or (child.tag == "aside" and child.has_class("study-reading"))
        )
    ]

    def keep_study_title(node: Element) -> None:
        kept = []
        for child in node.children:
            if not isinstance(child, Element):
                continue
            if child.tag == "h1" or (
                child.tag == "p" and (child.has_class("micro") or child.has_class("overline"))
            ):
                kept.append(child)
            elif child.tag in {"div", "header"}:
                keep_study_title(child)
                if child.children:
                    kept.append(child)
        node.children = kept

    keep_study_title(opening)
    layout.children = [child for child in layout.children if child is chapters_container]
    chapters_container.children = [chapter]
    main.children = [child for child in main.children if child is opening or child is layout]


def journey_data(main: Element, canonical: str, source_url: str, labels: dict):
    stops_list = main.first("ol", "journey-stops")
    if not stops_list:
        return None
    section = next((node for node in main.find_all("section") if node.first("ol", "journey-stops")), None)
    title = section.first("h2") if section else None
    note = next((child for child in direct_children(section) if child.tag == "p"), None) if section else None
    stops = []
    for index, li in enumerate(direct_children(stops_list, "li"), 1):
        heading = li.first("h3")
        paragraph = next((child for child in direct_children(li) if child.tag == "p"), None)
        anchor = li.first("a")
        href = absolute_href(anchor.attrs.get("href") or "#", canonical, source_url) if anchor else ""
        stops.append({
            "id": li.attrs.get("id") or f"scalo-{index}",
            "title": heading.text() if heading else f'{labels["stop"]} {index}',
            "detail": paragraph.text() if paragraph else "",
            "link": href,
            "link_label": anchor.text() if anchor else "",
        })
    return {"title": title.text() if title else labels["itinerary"], "note": note.text() if note else "", "stops": stops}


def media_links(doc: Element, canonical: str, source_url: str, site_root: Path, labels: dict):
    found = {}
    linked_film_pages = []
    for anchor in doc.find_all("a"):
        href = anchor.attrs.get("href") or ""
        target = absolute_href(href, canonical, source_url)
        parsed = urlparse(target)
        if "/video/" in parsed.path:
            film_page = local_page_from_url(target, site_root)
            if film_page and film_page not in linked_film_pages:
                linked_film_pages.append(film_page)
            continue
        if "youtube.com/watch" not in target and "youtu.be/" not in target:
            continue
        label = anchor.text() or labels["watch"]
        found[target] = label
    for node in doc.walk():
        video_id = node.attrs.get("data-video-id")
        if video_id:
            target = f"https://www.youtube.com/watch?v={video_id}"
            found.setdefault(target, node.attrs.get("data-title") or labels["watch"])
    for film_page in linked_film_pages:
        film_doc = parse_document(film_page)
        chapter_list = film_doc.first("ol", "film-chapter-list")
        if not chapter_list:
            continue
        for item in direct_children(chapter_list, "li"):
            anchor = item.first("a")
            if not anchor:
                continue
            target = anchor.attrs.get("href") or ""
            if "youtube.com/watch" not in target and "youtu.be/" not in target:
                continue
            label_node = next((child for child in direct_children(anchor) if child.tag == "span"), None)
            label = label_node.text() if label_node else anchor.text()
            found[target] = label or labels["watch"]
    timed_video_ids = {
        (urlparse(url).hostname, dict(re.findall(r"([^&=]+)=([^&]*)", urlparse(url).query)).get("v"))
        for url in found if time_hint(url, found[url])
    }
    found = {
        url: label for url, label in found.items()
        if time_hint(url, label) or (urlparse(url).hostname, dict(re.findall(r"([^&=]+)=([^&]*)", urlparse(url).query)).get("v")) not in timed_video_ids
    }
    return [{"url": url, "label": label} for url, label in found.items()]


def time_hint(url: str, label: str) -> str:
    parsed = urlparse(url)
    query = dict(re.findall(r"([^&=]+)=([^&]*)", parsed.query))
    raw = query.get("t") or query.get("start") or query.get("time_continue") or parsed.fragment.removeprefix("t=").removeprefix("passaggio-")
    if raw:
        match = re.fullmatch(r"(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?|\d+", raw)
        if match:
            if raw.isdigit():
                seconds = int(raw)
            else:
                hours, minutes, secs = (int(value or 0) for value in match.groups())
                seconds = hours * 3600 + minutes * 60 + secs
            return f"{seconds // 60}:{seconds % 60:02d}"
    match = re.search(r"(?<!\d)(?:(\d{1,2}):)?(\d{1,2}):(\d{2})(?!\d)", label)
    if match:
        hours, minutes, seconds = (int(v or 0) for v in match.groups())
        total = hours * 3600 + minutes * 60 + seconds
        return f"{total // 60}:{total % 60:02d}"
    return ""


def label_without_leading_time(label: str, minute: str) -> str:
    """Avoid printing a time code both beside and inside a video link label."""
    if not minute:
        return label.strip()
    match = re.match(r"\s*((?:\d{1,2}:)?\d{1,2}:\d{2})(?=$|\s|[·—–:])", label)
    if not match or time_hint("", match.group(1)) != minute:
        return label.strip()
    remainder = label[match.end():].lstrip(" \t\u00a0·—–:|").strip()
    return remainder or label.strip()


FILM_CHAPTER_LABELS = {
    "it": {"1:02": "Cessione dei territori e esodo", "6:43": "Vita familiare nei campi profughi", "19:31": "La chiesa nel villaggio di Campagnuzza"},
    "en": {"1:02": "Territory transfer and exodus", "6:43": "Family life in refugee camps", "19:31": "The church in Campagnuzza village"},
    "sl": {"1:02": "Odstop ozemelj in eksodus", "6:43": "Družinsko življenje v begunskih taboriščih", "19:31": "Cerkev v vasi Campagnuzza"},
}
FILM_NOTES = {
    "it": "I minuti indicano l’inizio del passaggio; le etichette redazionali si basano sui sottotitoli automatici. Il brano a 6:43 riguarda i campi profughi, non il collegio Filzi.",
    "en": "Times mark the start of each passage; the editorial labels follow the automatic Italian subtitles. The 6:43 passage concerns refugee camps, not the Filzi boarding school.",
    "sl": "Časi označujejo začetek odlomka; uredniški naslovi temeljijo na samodejnih italijanskih podnapisih. Odlomek pri 6:43 govori o begunskih taboriščih, ne o zavodu Filzi.",
}


def render_handout(
    doc: Element,
    page: Path,
    site_root: Path,
    slug: str,
    locale: str,
    budget: dict,
    temp_dir: Path,
    student_sheet: bool = False,
) -> tuple[str, str, str]:
    labels = COPY[locale]
    site_name = next((node.attrs.get("content") for node in doc.find_all("meta")
                      if node.attrs.get("property") == "og:site_name"), None)
    if not site_name:
        raise ValueError(f"No atlas name found in {page}")
    main = doc.first("main", "study-page")
    if not main:
        raise ValueError(f"No main.study-page found in {page}")
    canonical = parse_canonical(doc, locale, slug)
    source_url = canonical
    opening = main.first("header", "research-opening") or main.first("header", "study-opening")
    h1 = opening.first("h1") if opening else main.first("h1")
    title = h1.text() if h1 else slug.replace("-", " ").title()
    intro_node = opening.first("p", "study-intro") if opening else None
    intro = intro_node.text() if intro_node else ""
    period_node = opening.first("p", "overline") if opening else None
    period = period_node.text() if period_node else ""

    cover = ""
    if opening:
        cover_figure = opening.first("figure")
        if cover_figure:
            cover = image_figure(cover_figure, page, site_root, canonical, source_url, budget, temp_dir, labels)

    chapters_container = main.first("div", "study-chapters")
    chapters = []
    if chapters_container:
        for section in direct_children(chapters_container, "section"):
            if slug == "una-piazza-due-stati" and section.attrs.get("id") == "per-la-classe":
                # Keep the worksheet in step with the three-source assignment.
                fields = section.first("ol", "worksheet-fields")
                if fields:
                    items = list(direct_children(fields, "li"))
                    if len(items) == 8 and " 2 · " in items[-2].text():
                        third = Element("li")
                        third.children = [items[-2].text().replace(" 2 · ", " 3 · ", 1)]
                        fields.children.insert(fields.children.index(items[-1]), third)
                if student_sheet:
                    lesson = section.first("div", "lesson-work")
                    if lesson:
                        submission = Element("p", {"class": "submission"})
                        submission.children = [labels["submission"]]
                        lesson.children.append(submission)
            chapters.append(chapter_data(section, page, site_root, canonical, source_url, budget, temp_dir, labels))
    if not chapters:
        raise ValueError(f"No study chapters found in {page}")

    journey = journey_data(main, canonical, source_url, labels)
    media = media_links(doc, canonical, source_url, site_root, labels)
    contents = []
    if journey and journey["stops"]:
        contents.append(f'<li><a href="#itinerario">{html.escape(journey["title"])}</a></li>')
    for chapter in chapters:
        contents.append(f'<li><a href="#{html.escape(chapter["id"], quote=True)}">{html.escape(chapter["title"])}</a></li>')
    if not student_sheet:
        contents.append(f'<li><a href="#fonti-e-crediti">{labels["credits"]}</a></li>')

    stops_html = ""
    if journey:
        rows = []
        for number, stop in enumerate(journey["stops"], 1):
            link = f'<a href="{html.escape(stop["link"], quote=True)}">{html.escape(stop["link_label"] or labels["source"])}</a>' if stop["link"] else ""
            rows.append(
                f'<li id="{html.escape(stop["id"], quote=True)}"><p class="eyebrow">{number:02d}</p>'
                f'<h3>{html.escape(stop["title"])}</h3><p>{html.escape(stop["detail"])}</p>{link}</li>'
            )
        note = f'<p class="route-note">{html.escape(journey["note"])}</p>' if journey["note"] else ""
        stops_html = f'<section class="route" id="itinerario"><h2>{html.escape(journey["title"])}</h2>{note}<ol>{"".join(rows)}</ol></section>'

    chapters_html = []
    for chapter in chapters:
        period_markup = f'<p class="eyebrow">{html.escape(chapter["period"])}</p>' if chapter["period"] else ""
        chapters_html.append(
            f'<section class="chapter" id="{html.escape(chapter["id"], quote=True)}">'
            f'{period_markup}<h2>{html.escape(chapter["title"])}</h2>{chapter["body"]}</section>'
        )

    media_html = ""
    if media:
        media_items = []
        for item in sorted(media, key=lambda item: int(re.search(r"\d+", time_hint(item["url"], item["label"]) or "999999").group(0))):
            minute = time_hint(item["url"], item["label"])
            label = FILM_CHAPTER_LABELS[locale].get(minute, item["label"]) if slug == "campagnuzza" else label_without_leading_time(item["label"], minute)
            timing = f'<span class="time">{html.escape(minute)}</span> ' if minute else ""
            media_items.append(f'<li>{timing}<a href="{html.escape(item["url"], quote=True)}">{html.escape(label)}</a></li>')
        note = f'<p class="film-note">{FILM_NOTES[locale]}</p>' if slug == "campagnuzza" and any(time_hint(item["url"], item["label"]) for item in media) else ""
        media_html = f'<section class="media"><h2>{labels["films"]}</h2><ul>{"".join(media_items)}</ul>{note}</section>'

    online = f'<a class="online" href="{html.escape(canonical, quote=True)}">{labels["online"]}</a>'
    locale_name = {"it": "Italiano", "en": "English", "sl": "Slovenščina"}[locale]
    intro_markup = f'<p class="intro">{html.escape(intro)}</p>' if intro else ""
    toc_markup = "" if student_sheet else f'<nav class="toc"><details open><summary>{labels["contents"]}</summary><ol>{"".join(contents)}</ol></details></nav>'
    credits_markup = "" if student_sheet else f'<section class="credits" id="fonti-e-crediti"><h2>{labels["credits"]}</h2><p>{labels["rights"]}</p>{online}</section>'
    edition_label = labels["sheet"] if student_sheet else labels["pack"]
    footer_markup = "" if student_sheet else f'<footer class="footer"><span>{labels["footer"]} · {html.escape(locale_name)}</span><a href="{html.escape(canonical, quote=True)}">{html.escape(canonical)}</a></footer>'
    html_doc = f'''<!doctype html>
<html lang="{locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)} · {edition_label}</title><meta name="description" content="{html.escape(intro, quote=True)}">
<style>
*{{box-sizing:border-box}}html{{scroll-behavior:smooth}}body{{margin:0;background:#f7f5ef;color:#202725;font:17px/1.62 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}}a{{color:#245c52;text-decoration-thickness:1px;text-underline-offset:.18em;overflow-wrap:anywhere}}a:focus-visible,summary:focus-visible{{outline:3px solid #bd7744;outline-offset:3px}}.page{{max-width:950px;margin:0 auto;padding:clamp(1rem,4vw,3rem)}}.masthead{{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(12rem,.7fr);align-items:end;gap:2rem;border-bottom:1px solid #9ea6a1;padding-bottom:1.5rem}}.brand,.eyebrow,.credit,.edition{{font-size:.83rem;letter-spacing:.06em;text-transform:uppercase;color:#52635e}}h1,h2,h3{{font-family:Georgia,"Times New Roman",serif;line-height:1.13}}h1{{font-size:clamp(2.4rem,7vw,4.7rem);margin:.35rem 0 1rem;max-width:19ch}}.intro{{font:1.28rem/1.42 Georgia,"Times New Roman",serif;max-width:60ch;margin:.5rem 0 1.4rem}}.licensed-image{{margin:0;max-width:38rem;justify-self:end}}.licensed-image img{{display:block;width:100%;height:auto;max-height:14cm;object-fit:contain;background:#fff}}figcaption{{font-size:.78rem;line-height:1.45;color:#455450;margin-top:.4rem}}.online{{display:inline-flex;min-height:44px;align-items:center;font-weight:650}}.toc{{margin:1.4rem 0;border-block:1px solid #9ea6a1;padding:.55rem 0}}.toc summary{{cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center}}.toc ol{{margin:.3rem 0 1rem;padding-left:1.5rem;columns:2;column-gap:2rem}}.toc li{{break-inside:avoid;padding:.15rem 0}}main{{margin-top:1.5rem}}.route,.chapter,.media,.credits{{margin:2.5rem 0;padding-bottom:1.5rem;border-bottom:1px solid #bdc3bd}}h2{{font-size:clamp(1.8rem,4vw,2.8rem);margin:.2rem 0 1rem}}h3{{font-size:1.35rem;margin:.2rem 0 .45rem}}.route-note{{max-width:68ch;color:#394844}}.route ol{{list-style:none;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.9rem}}.route li{{border-top:2px solid #58746d;padding:.7rem .75rem 1rem;background:#efeee8;scroll-margin-top:1rem}}.route li:target{{outline:3px solid #bd7744}}.route li p{{margin:.35rem 0 .7rem}}.route .eyebrow{{margin:0;font-weight:700}}.chapter{{scroll-margin-top:1rem}}.chapter>p{{max-width:72ch;margin:.8rem 0}}.comparison{{display:grid;grid-template-columns:repeat(auto-fit,minmax(12rem,1fr));gap:.7rem;margin:1.2rem 0}}.comparison>div{{border-top:2px solid #58746d;padding:.5rem 0}}.comparison dt{{font-size:.82rem;color:#52635e}}.comparison dd{{margin:.25rem 0;font:1.1rem Georgia,serif}}.reading{{margin:1.5rem 0;background:#ecebe5;padding:1rem 1.1rem;border-left:3px solid #a87b50}}.reading h3{{margin-top:0}}.reading ol{{padding-left:1.2rem;margin:.5rem 0}}.reading li{{margin:.8rem 0;overflow-wrap:anywhere}}.reading p{{font-size:.86rem;line-height:1.48;margin:.25rem 0}}.credit,.image-credit{{font-size:.82rem;color:#56645f;letter-spacing:0;text-transform:none}}.licensed-image{{margin:1.2rem auto}}.licensed-image figcaption a{{white-space:normal}}.image-source{{font-size:.95rem}}.image-credit{{font-size:.8rem}}.media ul{{padding-left:1.2rem}}.media li{{margin:.5rem 0}}.time{{display:inline-block;margin-right:.28em;font-variant-numeric:tabular-nums;font-weight:700}}.credits{{font-size:.9rem}}.footer{{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;color:#52635e;font-size:.85rem;padding:1rem 0}}@media(max-width:700px){{body{{font-size:16px}}.masthead{{grid-template-columns:1fr;gap:.6rem}}.licensed-image{{justify-self:start;max-width:none}}.toc ol{{columns:1}}.route ol{{grid-template-columns:1fr}}.route li{{min-height:7rem}}.footer{{align-items:flex-start}}}}@media print{{@page{{size:A4;margin:14mm 15mm 16mm}}html{{scroll-behavior:auto}}body{{background:#fff;font:9.5pt/1.43 Arial,Helvetica,sans-serif;color:#111}}.page{{max-width:none;padding:0}}.masthead{{grid-template-columns:1fr auto;gap:1rem;padding-bottom:4mm}}.brand,.eyebrow,.credit,.edition{{font-size:7.5pt}}h1{{font-size:25pt;margin:1mm 0 3mm}}.intro{{font-size:12pt;line-height:1.32;margin:2mm 0 4mm}}.licensed-image{{max-width:55mm;max-height:45mm}}.licensed-image img{{max-height:42mm}}.toc{{margin:4mm 0;padding:1mm 0}}.toc summary{{min-height:0}}.toc ol{{columns:2;margin:1mm 0 2mm;font-size:8.5pt}}.route,.chapter,.media,.credits{{margin:7mm 0;padding-bottom:3mm;break-inside:auto}}h2,h3{{break-after:avoid}}.route li{{background:#fff;padding:2mm 2mm 3mm;break-inside:avoid;font-size:8.7pt}}.route ol{{gap:2mm;grid-template-columns:repeat(2,minmax(0,1fr))}}.route-note,.chapter>p{{max-width:none}}.chapter>p{{margin:2mm 0;font-size:9.4pt;line-height:1.42;orphans:3;widows:3}}.reading{{padding:2mm 3mm;margin:3mm 0;background:#fff;break-inside:avoid}}.reading li{{margin:2mm 0}}.reading p{{font-size:7.5pt}}.comparison{{grid-template-columns:repeat(3,minmax(0,1fr));gap:2mm}}.licensed-image{{max-height:125mm;break-inside:avoid}}.licensed-image img{{max-height:120mm}}a{{color:#111;text-decoration:none}}.media a:after,.reading a:after,.image-source a:after{{content:""}}.footer{{border-top:1px solid #aaa;padding-top:2mm;font-size:7.5pt}}}}
.paragraph-citations{{margin-left:.35em;font-size:.83em;color:#39594e}}
.paragraph-citations a{{white-space:nowrap}}
#lezione .lesson-work>ol:not([class]){{list-style:none;padding-inline-start:1.2em}}
.lesson-work h3,.lesson-work summary{{font-family:Georgia,serif;font-weight:650}}.lesson-work details{{margin-block:1rem}}
.comparison dd.translation{{margin-top:.45em;padding-left:.6em;border-left:2px solid #bdc3bd;font:inherit}}
@media print{{.chapter>.eyebrow{{break-after:avoid;page-break-after:avoid;margin-bottom:0}}.chapter>h2{{break-before:avoid;break-after:avoid;page-break-before:avoid;page-break-after:avoid}}.chapter>h2+p{{break-before:avoid;page-break-before:avoid}}.film-note{{font-size:8pt}}.reading{{break-inside:auto}}.reading li,.lesson-work li{{break-inside:avoid}}.worksheet-fields li{{min-height:14mm;border-bottom:1px solid #bbb}}.lesson-work h3,.lesson-work summary{{break-after:avoid}}}}

@media print{{h1,h2,h3,h4,summary{{break-inside:avoid;page-break-inside:avoid;break-after:avoid;page-break-after:avoid}}}}
@media print{{
  .comparison-pair{{grid-template-columns:repeat(2,minmax(0,1fr))}}
  .chapter .licensed-image{{display:grid;grid-template-columns:minmax(0,84mm) minmax(0,1fr);align-items:center;gap:6mm;max-width:100%;margin:3mm 0}}
  .chapter .licensed-image img{{width:auto;max-width:100%;max-height:86mm;margin:0 auto}}
  .chapter .licensed-image figcaption{{font-size:8pt;line-height:1.35}}
  .chapter .text-excerpt{{display:block}} .chapter .text-excerpt img{{width:100%;max-height:none}}
  .full-pack main{{margin-top:3mm}}
  .full-pack .chapter{{margin:3mm 0}}
  .full-pack .chapter>p{{line-height:1.4}}
  .full-pack .media{{margin:3mm 0 0;padding-bottom:0;border-bottom:0}}
  @page{{
    @bottom-left{{content:"{edition_label} · {locale.upper()}";font:8pt Arial,sans-serif;color:#455450}}
    @bottom-right{{content:counter(page) " / " counter(pages);font:8pt Arial,sans-serif;color:#455450}}
  }}
  .footer{{display:none}}
  .credits{{break-inside:avoid;margin:3mm 0 0;padding:2mm 0 0;border:0;border-top:1px solid #9ea6a1;font:9pt/1.4 Arial,sans-serif}}
  .credits h2{{font-size:14pt;margin:0 0 2mm}}.credits p{{margin:1mm 0}}.credits .online{{display:none}}
  .full-pack .chapter h2{{font-size:15pt;line-height:1.16;margin:1mm 0 2mm}}
  .full-pack .chapter h3{{font-size:12pt;line-height:1.2}}
  .reading h3+ol{{break-before:avoid}}
  .reading p{{font-size:8pt;line-height:1.38}}
  .lesson-work p{{orphans:3;widows:3}}
  .chapter .licensed-image{{margin:4mm 0}}
  .toc a::after{{content:leader(".") target-counter(attr(href),page)}}
  .toc ol{{columns:1;list-style:none;padding-left:0}}
  .toc li{{padding:.1mm 0}}
  .lesson-source,.lesson-work details,.worksheet-fields,.media{{break-inside:avoid}}
  .lesson-work h3+p,.lesson-work h3+ol,.lesson-work h3+ul{{break-before:avoid}}
  .full-pack #lezione .lesson-work details+h3,.full-pack #lezione .worksheet-fields~details{{break-before:page}}
  .full-pack #lezione .worksheet-fields li{{min-height:40mm}}
  .full-pack #per-la-classe{{break-before:page}}
  .student-sheet .masthead{{display:block;padding-bottom:2mm}}
  .student-sheet .brand,.student-sheet .edition{{margin:0 0 1mm}}
  .student-sheet h1{{font-size:22pt;margin-bottom:1mm}}
  .student-sheet .online{{min-height:0}}
  .student-sheet main,.student-sheet .chapter{{margin:3mm 0 0}}
  .student-sheet .chapter h2{{font-size:17pt;margin:2mm 0}}
  .student-sheet .lesson-work h3{{font-size:13pt;margin:2mm 0}}
  .student-sheet .lesson-work p{{margin:2mm 0}}
  .student-sheet .worksheet-fields{{margin:2mm 0 0}}
  .student-sheet .worksheet-fields+ol li{{margin-bottom:1.4mm}}
  .student-sheet .reading p{{font-size:8.5pt}}
  .student-sheet .submission{{font-weight:bold}}
  .masthead .online:after{{content:" · " attr(href);font:7.5pt Arial,sans-serif;overflow-wrap:anywhere}}
  .student-sheet .worksheet-fields li{{min-height:19mm}} .student-sheet .worksheet-fields+ol{{break-before:page}}
}}
</style></head><body class="{'student-sheet' if student_sheet else 'full-pack'}"><div class="page">
<header class="masthead"><div><p class="brand">{html.escape(site_name)} · {html.escape(locale_name)}</p><p class="edition">{html.escape(period or labels["study"])}</p><h1>{html.escape(title)}</h1>{intro_markup}{online}</div>{cover}</header>
{toc_markup}
<main>{stops_html}{"".join(chapters_html)}{media_html}{credits_markup}</main>
{footer_markup}
</div></body></html>'''
    return html_doc, title, canonical


def chrome_path() -> str | None:
    candidates = [
        shutil.which("chromium"),
        shutil.which("chromium-browser"),
        shutil.which("google-chrome"),
    ]
    return next((candidate for candidate in candidates if candidate and Path(candidate).is_file()), None)


def playwright_module() -> Path | None:
    configured = os.environ.get("TRACCE_HANDOUT_PLAYWRIGHT")
    candidates = [
        Path(configured) if configured else None,
        Path.home() / ".cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright",
    ]
    return next((candidate for candidate in candidates if candidate and (candidate / "package.json").is_file()), None)


def print_pdf(html_path: Path, pdf_path: Path) -> tuple[bool, str]:
    if sys.platform == "darwin":
        return print_pdf_macos(html_path, pdf_path)
    chrome = chrome_path()
    if not chrome:
        return False, "Chrome/Chromium non disponibile; PDF saltato."
    pdf_path.parent.mkdir(parents=True, exist_ok=True)
    node = shutil.which("node")
    module = playwright_module()
    if node and module:
        script = """
const { chromium } = require(process.env.TRACCE_HANDOUT_PLAYWRIGHT);
const { pathToFileURL } = require('node:url');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.TRACCE_HANDOUT_CHROME, headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await page.goto(pathToFileURL(process.env.TRACCE_HANDOUT_HTML).href, { waitUntil: 'load' });
    await page.evaluate(async () => Promise.all(Array.from(document.images, image => {
      image.loading = 'eager';
      return image.decode().catch(() => undefined);
    })));
    await page.emulateMedia({ media: 'print' });
    await page.pdf({ path: process.env.TRACCE_HANDOUT_PDF, format: 'A4', printBackground: true, preferCSSPageSize: true });
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
"""
        environment = os.environ.copy()
        environment.update({
            "TRACCE_HANDOUT_PLAYWRIGHT": str(module),
            "TRACCE_HANDOUT_CHROME": chrome,
            "TRACCE_HANDOUT_HTML": str(html_path.resolve()),
            "TRACCE_HANDOUT_PDF": str(pdf_path.resolve()),
        })
        try:
            result = subprocess.run([node, "-e", script], capture_output=True, text=True, timeout=120, check=False, env=environment)
        except subprocess.TimeoutExpired:
            return False, "Playwright non ha completato il PDF entro 120 secondi."
        if result.returncode == 0 and pdf_path.is_file() and pdf_path.stat().st_size >= 5000:
            return pdf_status(pdf_path)
        playwright_error = (result.stderr or result.stdout or "Playwright non ha prodotto un PDF valido.").strip()[-900:]
    else:
        playwright_error = "Playwright/Node non disponibile."
    with tempfile.TemporaryDirectory(prefix="tracce-handout-chrome-") as profile:
        command = [
            chrome,
            "--headless=new",
            "--disable-gpu",
            "--disable-extensions",
            "--no-first-run",
            "--no-default-browser-check",
            "--no-pdf-header-footer",
            f"--user-data-dir={profile}",
            f"--print-to-pdf={pdf_path}",
            html_path.resolve().as_uri(),
        ]
        try:
            result = subprocess.run(command, capture_output=True, text=True, timeout=120, check=False)
        except subprocess.TimeoutExpired:
            return False, "Chrome non ha completato il PDF entro 120 secondi."
    if result.returncode != 0 or not pdf_path.is_file() or pdf_path.stat().st_size < 5000:
        error = (result.stderr or result.stdout or "Chrome non ha prodotto un PDF valido.").strip()
        return False, f"{playwright_error} · {error[-700:]}"
    return pdf_status(pdf_path)


def print_pdf_macos(html_path: Path, pdf_path: Path) -> tuple[bool, str]:
    # A full Chrome bundle registers with the shared macOS desktop even in headless mode.
    local_renderer = Path(__file__).parent / ".venv/bin/weasyprint"
    renderer = str(local_renderer) if local_renderer.is_file() else shutil.which("weasyprint")
    if not renderer:
        return False, "Per i PDF su macOS installare WeasyPrint nel PATH o in .redazione/.venv."
    pdf_path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=pdf_path.parent, prefix=".stampa-") as directory:
        candidate = Path(directory) / "document.pdf"
        try:
            result = subprocess.run(
                [renderer, "--quiet", "--pdf-tags", str(html_path.resolve()), str(candidate)],
                capture_output=True, text=True, timeout=120,
            )
        except (OSError, subprocess.TimeoutExpired) as error:
            return False, str(error)
        if result.returncode or not candidate.is_file() or candidate.stat().st_size < 5000:
            return False, result.stderr.strip()[-900:] or "WeasyPrint non ha generato un PDF valido."
        with candidate.open("rb") as stream:
            if stream.read(5) != b"%PDF-":
                return False, "Il documento generato non ha una firma PDF valida."
        candidate.replace(pdf_path)
    return pdf_status(pdf_path)


def pdf_status(pdf_path: Path) -> tuple[bool, str]:
    pages = ""
    pdfinfo = shutil.which("pdfinfo")
    if pdfinfo:
        info = subprocess.run([pdfinfo, str(pdf_path)], capture_output=True, text=True, check=False)
        match = re.search(r"^Pages:\s+(\d+)", info.stdout, re.MULTILINE)
        if match:
            pages = f" · {match.group(1)} pagine"
    return True, f"PDF creato{pages} · {pdf_path.stat().st_size / 1024:.0f} KB"


def source_page(site_root: Path, locale: str, slug: str) -> Path:
    prefix = "" if locale == "it" else f"{locale}/"
    return site_root / prefix / "studi" / slug / "index.html"


def output_dir(output_root: Path, locale: str, slug: str) -> Path:
    prefix = "" if locale == "it" else locale
    return output_root / prefix / "studi" / slug


def build(args) -> int:
    site_root = args.site_root.resolve()
    output_root = args.output_root.resolve()
    student_chapter = getattr(args, "student_chapter", None)
    missing = [locale for locale in LANGUAGES if not source_page(site_root, locale, args.slug).is_file()]
    if missing:
        missing_paths = ", ".join(str(source_page(site_root, locale, args.slug)) for locale in missing)
        print(f"Mancano le pagine finali richieste: {missing_paths}", file=sys.stderr)
        return 2
    if student_chapter:
        try:
            for locale in LANGUAGES:
                restrict_to_student_chapter(parse_document(source_page(site_root, locale, args.slug)), student_chapter)
        except ValueError as exc:
            print(f"Scheda studenti non disponibile: {exc}", file=sys.stderr)
            return 2
    total_images = 0
    with tempfile.TemporaryDirectory(prefix="tracce-handout-images-") as tmp:
        temp_dir = Path(tmp)
        for locale in LANGUAGES:
            page = source_page(site_root, locale, args.slug)
            doc = parse_document(page)
            budget = {"bytes": 0}
            html_doc, title, canonical = render_handout(doc, page, site_root, args.slug, locale, budget, temp_dir)
            target_dir = output_dir(output_root, locale, args.slug)
            target_dir.mkdir(parents=True, exist_ok=True)
            html_path = target_dir / "fascicolo.html"
            html_path.write_text(html_doc, encoding="utf-8")
            total_images += budget["bytes"]
            print(f"HTML {locale}: {html_path} · {html_path.stat().st_size / 1024:.0f} KB incorporati")
            if not args.no_pdf:
                ok, info = print_pdf(html_path, target_dir / "fascicolo.pdf")
                if ok:
                    print(f"PDF  {locale}: {info}")
                else:
                    print(f"PDF  {locale}: ERRORE — {info}", file=sys.stderr)
                    return 3
                if student_chapter:
                    student_doc = parse_document(page)
                    restrict_to_student_chapter(student_doc, student_chapter)
                    student_html, _, _ = render_handout(
                        student_doc, page, site_root, args.slug, locale, {"bytes": 0}, temp_dir,
                        student_sheet=True,
                    )
                    student_html_path = temp_dir / f"scheda-studente-{locale}.html"
                    student_html_path.write_text(student_html, encoding="utf-8")
                    student_pdf_path = target_dir / "scheda-studente.pdf"
                    ok, info = print_pdf(student_html_path, student_pdf_path)
                    if ok:
                        print(f"Studenti {locale}: {info}")
                    else:
                        print(f"Studenti {locale}: ERRORE — {info}", file=sys.stderr)
                        return 3
    extra = f" · scheda studenti #{student_chapter}" if student_chapter else ""
    print(f"Pronto: {args.slug}, {len(LANGUAGES)} edizioni{extra} · immagini incorporate totali ~{total_images / 1024:.0f} KB.")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    repo_root = Path(__file__).resolve().parents[1]
    parser.add_argument("--slug", default="campagnuzza", help="ID dello studio, per esempio campagnuzza o abitare")
    parser.add_argument("--site-root", type=Path, default=repo_root, help="Checkout che contiene le pagine studio già generate")
    parser.add_argument("--output-root", type=Path, default=repo_root, help="Destinazione; usare /tmp per i test")
    parser.add_argument("--no-pdf", action="store_true", help="Genera soltanto l’HTML")
    parser.add_argument(
        "--student-chapter",
        metavar="ID",
        help="Genera anche una scheda PDF dal capitolo indicato, senza le note per l’insegnante",
    )
    args = parser.parse_args()
    if args.student_chapter and args.no_pdf:
        parser.error("--student-chapter richiede la generazione dei PDF; rimuovere --no-pdf")
    return build(args)


if __name__ == "__main__":
    raise SystemExit(main())
