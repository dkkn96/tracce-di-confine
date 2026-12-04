#!/usr/bin/env python3
"""Deterministic cross-language audit for the generated EN and SL editions.

Run from any directory:
    python3 .redazione/check-edition-language.py

The audit uses only Python's standard library. It checks matching static routes,
rendered text and language-bearing attributes, translation dictionaries,
multilingual locale catalogs, and the explicit runtime control labels in
edizioni/lingue.js. Quotes, citation titles, marked names, and place-name aliases
are treated as source material when their markup or catalog data says so.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from collections import defaultdict
from dataclasses import dataclass, field
from functools import lru_cache
from html.parser import HTMLParser
from pathlib import Path
from typing import Iterable

from site_paths import edition_pages


SITE = Path(__file__).resolve().parents[1]
LANGS = ("en", "sl")
POLA_CARD_HEADING = "Le storie di Pola"
POLA_CARD_LEAD = (
    "Silvio Zulle portò con sé i libri di scuola. Egea Haffner ricorda la fotografia con la valigia e Giulio Marongiu il porto visto dal mare. "
    "Un disegno di Sergio Endrigo è rimasto nell’album del suo compagno di banco Claudio Bronzin. "
    "Lidia Bastianich racconta il viaggio a Trieste. Altre voci ricordano Vergarolla e la vita di chi rimase a Pola."
)
POLA_CARD_BAD_EN_LEAD = (
    "V Vergarolli je bil Claudio Bronzin na pomolu, Giuseppe Berdini pa v čolnu. V mestu je Geppino "
    "Micheletti oskrboval ranjene. Po vojni je Silvana Vellenich obiskovala šolo v begunskem taborišču "
    "Laterina. Nelida Milani je odraščala v Pulju."
)
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
PROTECTED_TAGS = {"blockquote", "q", "cite", "code", "pre", "script", "style"}
TEXT_BLOCKS = {"p", "h1", "h2", "h3", "h4", "h5", "h6", "dt", "dd", "figcaption", "summary", "button", "label", "option"}
CHECK_ATTRS = {"alt", "aria-label", "aria-description", "placeholder", "title", "data-title", "data-credit", "data-source-date"}
META_FIELDS = {"description", "og:title", "og:description", "og:image:alt", "twitter:title", "twitter:description"}
CITATION_CLASSES = {"study-reading", "research-sources", "verg-sources", "film-references", "officina-references", "source-list", "bibliography", "references", "citation-list"}

# The lexical checks are intentionally conservative. Short texts need multiple
# language-specific markers. Place names, personal names, and most titles do not
# provide enough evidence to trip these rules by themselves.
LEXICONS = {
    "it": {
        "il", "lo", "la", "i", "gli", "le", "un", "uno", "una", "del", "dello", "della",
        "dei", "degli", "delle", "dell", "nel", "nello", "nella", "nei", "nelle", "dalla",
        "dalle", "dagli", "che", "non", "sono", "era", "erano", "fu", "per", "con", "tra",
        "fra", "mentre", "dopo", "prima", "quando", "dove", "questo", "questa", "questi",
        "queste", "anche", "più", "sulla", "sul", "dell", "alla", "alle", "agli", "nella",
    },
    "en": {
        "the", "and", "of", "with", "from", "was", "were", "is", "are", "this", "that",
        "which", "who", "whose", "their", "its", "they", "them", "between", "under", "into",
        "after", "before", "while", "when", "where", "because", "through", "has", "have", "had",
        "will", "would", "should", "could", "these", "those", "not", "for", "by", "on", "at",
    },
    "sl": {
        "viri", "zgodba", "zgodbe", "zgodbo", "zgodb", "iz", "je", "so", "se", "ki", "da", "v", "na", "za",
        "od", "pri", "kot", "tudi", "med", "ob", "po", "pred", "potem", "bila", "bilo", "bili",
        "bile", "bil", "bodo", "lahko", "kjer", "saj", "brez", "ter", "ali", "svoj", "svoja",
        "svoje", "svoji", "njen", "njegov", "njihov", "njihova", "njihove", "njegova", "njegove",
        "mesto", "mesta", "mestu", "kraju", "virov", "časa", "času", "članku", "časopis",
        "časopisa", "spominja", "opisuje", "navaja", "pravi", "povedal", "povedala", "živela",
    },
}
STRONG_CUES = {
    "it": {"il", "lo", "la", "gli", "le", "un", "uno", "una", "della", "delle", "degli", "dalla", "dalle", "che", "non", "sono", "era", "erano", "fu", "mentre", "dopo", "quando", "dove", "questa", "questo"},
    "en": {"the", "and", "of", "with", "from", "was", "were", "which", "who", "whose", "their", "because", "through", "between", "under", "into", "while", "when", "where", "has", "have", "had", "will", "would", "should", "could"},
    "sl": {"viri", "zgodba", "zgodbe", "zgodbo", "zgodb", "je", "so", "se", "ki", "da", "iz", "bila", "bilo", "bili", "bile", "bil", "bodo", "lahko", "kjer", "saj", "brez", "ter", "svoj", "svoja", "svoje", "svoji", "njen", "njegov", "njihov", "mesto", "mesta", "mestu", "časa", "času", "članku", "časopis", "časopisa"},
}
UI_MARKERS = {
    "it": {"cerca", "cercare", "qualsiasi", "lingua", "lingue", "scegli", "seleziona", "mostra", "apri", "leggi", "torna", "vai", "contenuto", "ricerca", "ricerche", "storie", "storia", "tutti", "tutte", "altre", "altro", "confronta", "ingrandisci", "passaggi", "percorso", "luogo", "nome", "nomi"},
    "en": {"choose", "search", "find", "select", "show", "open", "read", "back", "skip", "contents", "stories", "story", "places", "place", "language", "languages", "compare", "magnify", "all", "more", "other", "watch", "play"},
    "sl": {"poiščite", "poišči", "izberite", "izberi", "prikaži", "odpri", "preberi", "nazaj", "preskoči", "vsebina", "vsebini", "zgodbe", "zgodba", "kraji", "kraj", "jezik", "jeziku", "primerjajte", "povečajte", "vsi", "vse", "druge", "predvajajte", "predvajaj"},
}
WORD_RE = re.compile(r"[^\W\d_]+(?:[’'][^\W\d_]+)?", re.UNICODE)
SENTENCE_RE = re.compile(r"(?<=[.!?;])\s+|\n+")
SLOVENE_PLACE_LEAK = re.compile(r"(?<![\w])(?:Pula|Pola)(?![\w])")


def norm(value: str) -> str:
    return " ".join(value.split())


def words(value: str) -> list[str]:
    return [word.lower().replace("’", "'") for word in WORD_RE.findall(value)]


def evidence(value: str) -> dict[str, int]:
    tokens = words(value)
    return {lang: len(set(tokens) & LEXICONS[lang]) for lang in LEXICONS}


def without_quoted_spans(value: str) -> str:
    for pattern in (r"»[^«»\n]*«", r"«[^«»\n]*»", r"“[^”\n]*”", r"„[^“\n]*“", r"‘[^’\n]*’", r'"[^"\n]*"', r"'[^'\n]*'"):
        value = re.sub(pattern, " ", value)
    return norm(value)


def foreign_language(value: str, target: str, *, keep_quotes: bool = False) -> tuple[str, str] | None:
    """Return a high-confidence foreign language and evidence description."""
    candidates = []
    inspected = norm(value) if keep_quotes else without_quoted_spans(value)
    for sentence in SENTENCE_RE.split(inspected):
        tokens = words(sentence)
        if len(tokens) < 2:
            continue
        scores = evidence(sentence)
        target_score = scores[target]
        for source in ("it", "en", "sl"):
            if source == target:
                continue
            score = scores[source]
            strong = len(set(tokens) & STRONG_CUES[source])
            # Short UI strings can be classified from two distinctive markers;
            # prose needs more support and no matching target-language signals.
            if len(tokens) <= 6:
                threshold = 2
            elif len(tokens) <= 12:
                threshold = 3
            else:
                threshold = 4
            if score >= threshold and strong >= min(2, threshold) and target_score == 0:
                candidates.append((score, source, sentence.strip(), strong))
            elif len(tokens) <= 4 and score >= 2 and target_score == 0 and strong >= 2:
                candidates.append((score, source, sentence.strip(), strong))
        # A substantial foreign-language segment mixed into target prose is also
        # actionable. Require at least two unique markers on both sides.
        for source in ("it", "en", "sl"):
            if source == target:
                continue
            source_score = scores[source]
            if source_score >= 3 and scores[target] >= 2:
                candidates.append((source_score, source, sentence.strip(), scores[source]))
    if not candidates:
        return None
    score, source, example, strong = max(candidates, key=lambda row: (row[0], row[3]))
    return source, f"{source} lexical cues ({score}; e.g. {example[:95]})"


def without_protected_phrases(value: str, protected: set[str]) -> str:
    """Remove known multiword source names/titles before checking prose around them."""
    result = norm(value)
    folded = result.casefold()
    for phrase in sorted(protected, key=len, reverse=True):
        phrase = norm(phrase)
        if len(words(phrase)) < 2 or phrase.casefold() not in folded:
            continue
        result = re.sub(rf"(?<![\w]){re.escape(phrase)}(?![\w])", " ", result, flags=re.IGNORECASE)
        folded = result.casefold()
    return norm(result)


def foreign_editorial_language(value: str, target: str, protected: set[str]) -> tuple[str, str] | None:
    """Check prose while allowing exact, catalogued names and source titles."""
    detected = foreign_language(value, target)
    if not detected:
        return None
    stripped = without_protected_phrases(value, protected)
    if stripped != norm(value):
        return foreign_language(stripped, target)
    return detected


def foreign_ui_language(value: str, target: str) -> tuple[str, str] | None:
    """Classify short control labels using distinctive UI vocabulary."""
    detected = foreign_language(value, target, keep_quotes=True)
    if detected:
        return detected
    tokens = words(value)
    if not 2 <= len(tokens) <= 10:
        return None
    scores = evidence(value)
    matches = []
    for source in ("it", "en", "sl"):
        if source == target:
            continue
        markers = len(set(tokens) & UI_MARKERS[source])
        if markers >= 2 and scores[target] == 0:
            matches.append((markers, source))
    if not matches:
        return None
    count, source = max(matches)
    return source, f"{source} UI vocabulary ({count} markers)"


def looks_like_italian_sentence(value: str) -> bool:
    tokens = words(value)
    if len(tokens) < 8:
        return False
    scores = evidence(value)
    hard = len(set(tokens) & STRONG_CUES["it"])
    return scores["it"] >= 3 and hard >= 2


@dataclass
class Element:
    tag: str
    attrs: dict[str, str]
    parent: Element | None = None
    children: list[Element | str] = field(default_factory=list)
    line: int = 0

    def text(self, exclude_protected: bool = False) -> str:
        parts: list[str] = []
        for child in self.children:
            if isinstance(child, str):
                parts.append(child)
            elif not exclude_protected or (not protected_element(child) and not (child.tag in {"a", "small", "cite"} and citation_context(child))):
                parts.append(child.text(exclude_protected=exclude_protected))
        return norm(" ".join(parts))

    def ancestors(self) -> list[Element]:
        result: list[Element] = []
        node: Element | None = self
        while node is not None:
            result.append(node)
            node = node.parent
        return list(reversed(result))


class TreeParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.root = Element("#document", {})
        self.stack = [self.root]

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        node = Element(tag.lower(), {key.lower(): value or "" for key, value in attrs}, self.stack[-1], line=self.getpos()[0])
        self.stack[-1].children.append(node)
        if tag.lower() not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        node = Element(tag.lower(), {key.lower(): value or "" for key, value in attrs}, self.stack[-1], line=self.getpos()[0])
        self.stack[-1].children.append(node)

    def handle_endtag(self, tag: str) -> None:
        tag = tag.lower()
        for index in range(len(self.stack) - 1, 0, -1):
            if self.stack[index].tag == tag:
                self.stack = self.stack[:index]
                break

    def handle_data(self, data: str) -> None:
        if data and self.stack:
            self.stack[-1].children.append(data)


@lru_cache(maxsize=512)
def parse_html(path: Path) -> Element:
    parser = TreeParser()
    parser.feed(path.read_text(encoding="utf-8"))
    return parser.root


def walk_elements(root: Element) -> Iterable[Element]:
    for child in root.children:
        if isinstance(child, Element):
            yield child
            yield from walk_elements(child)


def protected_element(node: Element) -> bool:
    if node.tag in PROTECTED_TAGS:
        return True
    if node.attrs.get("translate", "").lower() == "no":
        return True
    if node.tag != "html" and node.attrs.get("lang") in {"it", "en", "sl", "hr"}:
        return True
    classes = set(node.attrs.get("class", "").split())
    return bool(classes & {"edition-switch", "source-title", "original-title", "source-quote", "source-citation"})


def citation_context(node: Element) -> bool:
    for ancestor in node.ancestors():
        if set(ancestor.attrs.get("class", "").split()) & CITATION_CLASSES:
            return True
    return False


def protected_context(node: Element, target: str, catalog_protected: set[str], source_protected: set[str], value: str) -> bool:
    if norm(value) in catalog_protected or norm(value) in source_protected:
        return True
    for ancestor in node.ancestors():
        if ancestor.tag in PROTECTED_TAGS or ancestor.attrs.get("translate", "").lower() == "no":
            return True
        lang = ancestor.attrs.get("lang", "")
        if ancestor.tag != "html" and lang and lang != target:
            return True
        if "edition-switch" in ancestor.attrs.get("class", "").split():
            return True
    if node.tag in {"a", "small", "cite"} and citation_context(node):
        return True
    return False


@dataclass
class Candidate:
    value: str
    path: str
    kind: str
    element: Element
    line: int

    @property
    def interactive(self) -> bool:
        return self.element.tag in {"button", "label", "input", "select", "option"} or self.element.attrs.get("role") in {"button", "menuitem"}


def element_path(node: Element) -> str:
    parts = []
    for ancestor in node.ancestors():
        if ancestor.tag == "#document":
            continue
        label = ancestor.tag
        if ancestor.attrs.get("id"):
            label += "#" + ancestor.attrs["id"]
        if ancestor.attrs.get("class"):
            label += "." + ".".join(ancestor.attrs["class"].split()[:2])
        parts.append(label)
    return "/".join(parts)


def html_candidates(root: Element) -> list[Candidate]:
    result: list[Candidate] = []
    seen: set[tuple[str, str, str]] = set()

    def add(value: str, path: str, kind: str, element: Element, line: int) -> None:
        value = norm(value)
        if not value:
            return
        key = (value, path, kind)
        if key in seen:
            return
        seen.add(key)
        result.append(Candidate(value, path, kind, element, line))

    for node in walk_elements(root):
        if any(ancestor.tag in {"script", "style", "noscript"} for ancestor in node.ancestors()):
            continue
        path = element_path(node)
        for attr in CHECK_ATTRS:
            if node.attrs.get(attr):
                add(node.attrs[attr], f"{path}[@{attr}]", "attribute", node, node.line)
        if node.tag == "meta":
            field_name = node.attrs.get("property", node.attrs.get("name", "")).lower()
            if field_name in META_FIELDS and node.attrs.get("content"):
                add(node.attrs["content"], f"{path}[@content:{field_name}]", "metadata", node, node.line)
        for child in node.children:
            if isinstance(child, str):
                add(child, path, "text", node, node.line)
        if node.tag in TEXT_BLOCKS:
            aggregate = node.text(exclude_protected=True)
            add(aggregate, path, "block", node, node.line)
    return result


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def translation_table(path: Path) -> dict[str, str]:
    raw = path.read_text(encoding="utf-8")
    match = re.match(r"\s*window\.ATLAS_TRANSLATIONS\s*=\s*(.*);\s*$", raw, re.S)
    if not match:
        raise ValueError(f"Cannot parse translation table: {path}")
    parsed = json.loads(match.group(1))
    return {norm(k): norm(v) for k, v in parsed.items() if isinstance(k, str) and isinstance(v, str)}


def add_protected_catalog_values(value, protected: set[str], trail: tuple[str, ...] = ()) -> None:
    if isinstance(value, dict):
        for key, child in value.items():
            next_trail = trail + (str(key).lower(),)
            if isinstance(child, str) and key.lower() == "protected":
                protected.update(norm(item) for item in child.splitlines() if norm(item))
            if isinstance(child, str) and key.lower() in {"title", "citation", "citation_title", "original_title"}:
                if any(part in {"sources", "source", "citations", "references", "refs", "catalogue", "films", "originals"} for part in trail):
                    protected.add(norm(child))
            if isinstance(child, str) and key.lower() in {"name", "label"}:
                if any(part in {"sources", "source", "citations", "references", "refs", "channel"} for part in trail):
                    protected.add(norm(child))
            add_protected_catalog_values(child, protected, next_trail)
    elif isinstance(value, list):
        for child in value:
            add_protected_catalog_values(child, protected, trail)


def expand_protected_phrases(values: set[str]) -> set[str]:
    """Keep separately marked credits/titles usable when surrounding text is translated."""
    result = set(values)
    for value in values:
        for part in re.split(r"\s*[;·|]\s*", norm(value)):
            part = norm(part)
            if len(words(part)) >= 2:
                result.add(part)
    return result


def locale_catalog_paths(root: Path) -> list[Path]:
    paths = sorted((root / "edizioni" / "ricerche").glob("*.json"))
    paths.extend(root / "edizioni" / filename for filename in ("periodo.json", "citazioni.json"))
    paths.extend(sorted((root / "video").glob("*.json")))
    return [path for path in paths if path.is_file()]


def catalog_protected_values(root: Path) -> set[str]:
    protected: set[str] = set()
    names = root / "edizioni" / "toponimi.json"
    if names.is_file():
        data = load_json(names)
        protected.update(norm(item) for item in data.get("protected", []) if isinstance(item, str))
        for place in data.get("places", []):
            if isinstance(place, dict):
                for key in ("it", "en", "sl"):
                    if isinstance(place.get(key), str):
                        protected.add(norm(place[key]))
                protected.update(norm(item) for item in place.get("forms", []) if isinstance(item, str))
    for path in locale_catalog_paths(root):
        add_protected_catalog_values(load_json(path), protected)
    return expand_protected_phrases({item for item in protected if item})


def collect_source_quote_values(root: Path) -> set[str]:
    """Treat explicitly modeled JavaScript quote fields as original source text."""
    protected: set[str] = set()
    quote_field = re.compile(r'(?:"quote"|\bquote)\s*:\s*("(?:\\.|[^"\\])*")')
    for path in root.glob("*.js"):
        try:
            source = path.read_text(encoding="utf-8")
        except (OSError, UnicodeError):
            continue
        for match in quote_field.finditer(source):
            try:
                value = json.loads(match.group(1))
            except json.JSONDecodeError:
                continue
            if isinstance(value, str) and norm(value):
                protected.add(norm(value))
    return protected


def collect_protected_page_text(root: Element) -> set[str]:
    result: set[str] = set()
    for node in walk_elements(root):
        if protected_element(node) or (node.tag in {"a", "small", "cite"} and citation_context(node)):
            full = node.text()
            if full:
                result.add(full)
                unquoted = quote_body(full)
                if unquoted:
                    result.add(unquoted)
        if node.tag == "meta" and node.attrs.get("content"):
            if node.attrs.get("property", "").startswith("og:"):
                continue
        for attr in CHECK_ATTRS:
            if attr in node.attrs and (node.tag in {"cite", "q", "blockquote"} or node.attrs.get("translate") == "no"):
                result.add(norm(node.attrs[attr]))
    return result


def source_page_texts(root: Element) -> set[str]:
    return {candidate.value for candidate in html_candidates(root) if candidate.value}


@dataclass
class Finding:
    category: str
    language: str
    location: str
    message: str
    sample: str = ""

    def key(self) -> tuple[str, str, str, str]:
        return self.category, self.language, self.location, self.message


def classify_catalog(root: Path, tables: dict[str, dict[str, str]], protected: set[str]) -> tuple[list[Finding], int]:
    findings: list[Finding] = []
    variants: dict[tuple[str, str], list[tuple[str, str, str]]] = defaultdict(list)
    sources = locale_catalog_paths(root)
    catalog_fields = 0

    def visit(value, path: Path, trail: tuple[str, ...] = ()) -> None:
        nonlocal catalog_fields
        if isinstance(value, dict):
            if isinstance(value.get("it"), str) and all(re.fullmatch(r"[a-z]{2,3}", key) for key in value):
                for lang in ("en", "sl"):
                    if not isinstance(value.get(lang), str):
                        findings.append(Finding("catalog-missing-language", lang, f"{path}:{'/'.join(trail)}",
                                                "editorial field is missing this edition", norm(value["it"])[:160]))
            if all(isinstance(value.get(lang), str) for lang in ("it", "en", "sl")):
                catalog_fields += 1
                italian = norm(value["it"])
                for lang in LANGS:
                    localized = norm(value[lang])
                    if not localized:
                        findings.append(Finding("empty-locale-value", lang, f"{path}:{'/'.join(trail)}", "multilingual catalog field is empty", italian[:160]))
                        continue
                    variants[(italian, lang)].append((localized, f"{path}:{'/'.join(trail)}", "/".join(trail).lower()))
                    same_quote = quote_body(italian) is not None and quote_body(italian) == quote_body(localized)
                    if localized == italian and looks_like_italian_sentence(italian) and italian not in protected and not same_quote:
                        findings.append(Finding("catalog-untranslated-sentence", lang, f"{path}:{'/'.join(trail)}", "catalog narrative equals its Italian source", italian[:180]))
                    else:
                        is_control = any(part.lower() in {"controls", "control", "buttons", "button", "labels", "label", "aria-label", "placeholder"} for part in trail)
                        wrong = foreign_ui_language(localized, lang) if is_control else foreign_editorial_language(localized, lang, protected)
                        if wrong and localized not in protected:
                            findings.append(Finding("catalog-wrong-language", lang, f"{path}:{'/'.join(trail)}", wrong[1], localized[:180]))
            else:
                for key, child in value.items():
                    visit(child, path, trail + (str(key),))
        elif isinstance(value, list):
            for index, child in enumerate(value):
                visit(child, path, trail + (str(index),))

    for path in sources:
        if path.is_file():
            visit(load_json(path), path.relative_to(root))

    for (italian, lang), records in variants.items():
        if len(records) < 2 or not looks_like_italian_sentence(italian) or italian in protected:
            continue
        by_value: dict[str, list[str]] = defaultdict(list)
        for localized, location, _trail in records:
            by_value[localized].append(location)
        if len(by_value) > 1:
            preview = " | ".join(f"{value[:90]} ({len(locations)} catalog fields)" for value, locations in sorted(by_value.items()))
            findings.append(Finding("catalog-translation-conflict", lang, ", ".join(location for _, location, _trail in records[:3]), "the same Italian narrative has unequal translations across catalogs", preview[:260]))

    # Compare each structured locale value with the live runtime translation map.
    # A mismatch matters only for long editorial strings; short labels and original
    # titles can legitimately vary by component.
    for (italian, lang), records in variants.items():
        if not looks_like_italian_sentence(italian) or italian in protected:
            continue
        mapped = tables[lang].get(italian)
        if mapped is None:
            continue
        distinct = {localized for localized, _location, _trail in records}
        if any(localized != mapped for localized in distinct) and len(distinct) == 1:
            localized = next(iter(distinct))
            if localized != italian:
                findings.append(Finding("catalog-dictionary-disagreement", lang, ", ".join(location for _, location, _trail in records[:3]), "catalog translation differs from the runtime dictionary value", f"catalog: {localized[:100]} | dictionary: {mapped[:100]}"))
    return findings, catalog_fields


def runtime_control_findings(root: Path) -> list[Finding]:
    path = root / "edizioni" / "lingue.js"
    if not path.is_file():
        return [Finding("missing-runtime-controls", "both", str(path), "runtime localization module is missing")]
    source = path.read_text(encoding="utf-8")
    findings: list[Finding] = []
    for match in re.finditer(r"const\s+labels\s*=\s*\{(.*?)\n\s*\};", source, re.S):
        body = match.group(1)
        maps: dict[str, list[str]] = {}
        for lang_match in re.finditer(r"\b(it|en|sl)\s*:\s*(\[[^\]]*\])", body, re.S):
            try:
                values = json.loads(lang_match.group(2))
            except json.JSONDecodeError:
                continue
            maps[lang_match.group(1)] = [norm(item) for item in values if isinstance(item, str)]
        italian = maps.get("it", [])
        for lang in LANGS:
            for index, value in enumerate(maps.get(lang, [])):
                if value in italian and value:
                    findings.append(Finding("runtime-control-identical", lang, f"{path.relative_to(root)}:labels[{index}]", "runtime control output is identical to an Italian control label", value))
                wrong = foreign_ui_language(value, lang)
                if wrong:
                    findings.append(Finding("runtime-control-wrong-language", lang, f"{path.relative_to(root)}:labels[{index}]", wrong[1], value[:160]))
    return findings


def collect_ui_source_keys(root: Path) -> set[str]:
    """Read UI labels from Italian source pages so short dictionary mistakes count."""
    keys: set[str] = set()
    for path in edition_pages(root):
        try:
            tree = parse_html(path)
        except (OSError, UnicodeError):
            continue
        for candidate in html_candidates(tree):
            is_ui = candidate.interactive or (candidate.element.tag == "a" and any(a.tag == "nav" for a in candidate.element.ancestors()))
            if is_ui and len(words(candidate.value)) >= 2:
                keys.add(norm(candidate.value))
    return keys


def dictionary_lines(path: Path) -> dict[str, int]:
    result: dict[str, int] = {}
    key_re = re.compile(r'^\s*("(?:\\.|[^"\\])*")\s*:')
    for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        match = key_re.match(line)
        if match:
            try:
                result[norm(json.loads(match.group(1)))] = number
            except json.JSONDecodeError:
                pass
    return result


def dictionary_findings(root: Path, tables: dict[str, dict[str, str]], protected: set[str], ui_source_keys: set[str]) -> list[Finding]:
    findings: list[Finding] = []
    for lang in LANGS:
        path = root / "edizioni" / f"testi-{lang}.js"
        line_numbers = dictionary_lines(path)
        for source, output in tables[lang].items():
            source = norm(source)
            output = norm(output)
            if not output or output in protected or source in protected:
                continue
            same_quote = quote_body(source) is not None and quote_body(source) == quote_body(output)
            if same_quote:
                continue
            if output == source and source not in ui_source_keys and not looks_like_italian_sentence(source):
                continue
            wrong = foreign_ui_language(output, lang) if source in ui_source_keys else foreign_editorial_language(output, lang, protected)
            # A long Italian source kept verbatim is suspicious only when it is a
            # sentence, not a document title or quoted original.
            if output == source and looks_like_italian_sentence(source):
                remainder = without_protected_phrases(source, protected)
                if source not in protected and looks_like_italian_sentence(remainder) and not (source.startswith(("«", "“", '"', "'")) and source.endswith(("»", "”", '"', "'"))):
                    findings.append(Finding("dictionary-untranslated-sentence", lang, f"edizioni/testi-{lang}.js:{line_numbers.get(source, '?')}", "translation value equals a long Italian source sentence", f"{source[:95]} -> {output[:95]}"))
                continue
            if wrong:
                findings.append(Finding("dictionary-wrong-language", lang, f"edizioni/testi-{lang}.js:{line_numbers.get(source, '?')}", wrong[1], f"{source[:90]} -> {output[:120]}"))
    return findings


def pola_card_findings(root: Path, tables: dict[str, dict[str, str]]) -> list[Finding]:
    """Keep the known dynamic Pola card's heading and complete lead qualified."""
    source_path = root / "storie.js"
    if not source_path.is_file():
        return [Finding("pola-card-source-missing", "both", "storie.js", "dynamic Pola card source is missing")]
    source = source_path.read_text(encoding="utf-8")
    checks = (("selection-title", POLA_CARD_HEADING), ("selection-intro", POLA_CARD_LEAD))
    findings: list[Finding] = []
    for field_name, italian in checks:
        if italian not in source:
            findings.append(Finding("pola-card-fixture-stale", "both", f"storie.js:{field_name}", "known Italian card text changed; update this regression fixture", italian[:180]))
            continue
        for lang in LANGS:
            localized = norm(tables[lang].get(norm(italian), italian))
            other = "sl" if lang == "en" else "en"
            other_value = norm(tables[other].get(norm(italian), italian))
            wrong = foreign_language(localized, lang)
            if localized == norm(italian):
                findings.append(Finding("pola-card-untranslated", lang, f"storie.js:{field_name}", "dynamic Pola card text has no distinct localized value", localized[:180]))
            elif wrong:
                findings.append(Finding("pola-card-wrong-language", lang, f"storie.js:{field_name}", wrong[1], localized[:180]))
            elif lang == "en" and localized == other_value and localized != norm(italian):
                findings.append(Finding("pola-card-cross-locale", lang, f"storie.js:{field_name}", "English Pola card output is identical to the Slovene value", localized[:180]))
    return findings


def block_signature(node: Element) -> tuple[str, ...]:
    parts = []
    for ancestor in node.ancestors():
        if ancestor.tag == "#document":
            continue
        if ancestor.tag in {"html", "body", "main", "article", "section", "header", "footer", "nav", "aside", "figure", "div"}:
            classes = ".".join(ancestor.attrs.get("class", "").split()[:2])
            parts.append(ancestor.tag + ("#" + ancestor.attrs["id"] if ancestor.attrs.get("id") else "") + ("." + classes if classes else ""))
    return tuple(parts[-6:] + [node.tag, "#" + node.attrs.get("id", ""), "." + ".".join(node.attrs.get("class", "").split()[:2])])


def quote_body(value: str) -> str | None:
    value = norm(value)
    pairs = (("«", "»"), ("“", "”"), ("„", "“"), ("\"", "\""), ("'", "'"), ("‘", "’"), ("»", "«"))
    for opening, closing in pairs:
        if value.startswith(opening) and value.endswith(closing) and len(value) > len(opening) + len(closing):
            return norm(value[len(opening):len(value) - len(closing)])
    return None


def slovene_city_alias_leak(candidate: Candidate, route: str, protected: set[str], city_titles: tuple[str, ...] = ()) -> bool:
    if not SLOVENE_PLACE_LEAK.search(candidate.value):
        return False
    if norm(candidate.value) in protected or protected_context(candidate.element, "sl", protected, set(), candidate.value):
        return False
    if any(ancestor.attrs.get("data-original-names") is not None for ancestor in candidate.element.ancestors()):
        return False
    remainder = candidate.value
    if not city_titles:
        city_titles = tuple(item for item in protected if len(words(item)) >= 2 and SLOVENE_PLACE_LEAK.search(item))
    for item in city_titles:
        remainder = re.sub(re.escape(item), " ", remainder)
    # A historical inscription may retain the name Pola in its original words.
    outside_quotes = without_quoted_spans(remainder)
    return bool(SLOVENE_PLACE_LEAK.search(outside_quotes or remainder))


def comparison_blocks(root: Element) -> dict[tuple[str, ...], list[str]]:
    result: dict[tuple[str, ...], list[str]] = defaultdict(list)
    for node in walk_elements(root):
        if node.tag not in TEXT_BLOCKS | {"a"}:
            continue
        if protected_element(node):
            continue
        value = node.text(exclude_protected=True)
        if value:
            result[block_signature(node)].append(value)
    return result


def untranslated_fragment(value: str, table: dict[str, str]) -> str | None:
    """Credit lines often join translated labels and links with punctuation."""
    for part in re.split(r"[·•|]", value):
        key = norm(part.strip(" –—"))
        if key in table and table[key] != key and len(words(key)) >= 3:
            return key
    return None


def static_findings(root: Path, tables: dict[str, dict[str, str]], protected: set[str]) -> tuple[list[Finding], dict[str, int]]:
    findings: list[Finding] = []
    counts: dict[str, int] = {}
    source_root = root
    city_titles = tuple(item for item in protected if len(words(item)) >= 2 and SLOVENE_PLACE_LEAK.search(item))
    source_paths = edition_pages(source_root)
    source_routes = {p.relative_to(source_root).as_posix() for p in source_paths}
    edition_routes: dict[str, set[str]] = {}
    for lang in LANGS:
        base = root / lang
        edition_paths = edition_pages(base)
        edition_routes[lang] = {p.relative_to(base).as_posix() for p in edition_paths}
        counts[lang] = len(edition_paths)
        missing = sorted(source_routes - edition_routes[lang])
        extra = sorted(edition_routes[lang] - source_routes)
        for route in missing:
            findings.append(Finding("missing-static-route", lang, f"{lang}/{route}", "localized route has no generated page"))
        for route in extra:
            findings.append(Finding("unpaired-static-route", lang, f"{lang}/{route}", "localized route has no Italian source page"))

    for route in sorted(source_routes):
        source_file = root / route
        try:
            source_tree = parse_html(source_file)
        except (OSError, UnicodeError) as error:
            findings.append(Finding("source-html-read-error", "it", route, str(error)))
            continue
        source_text = source_page_texts(source_tree)
        source_protected = collect_protected_page_text(source_tree)
        source_blocks = comparison_blocks(source_tree)
        for lang in LANGS:
            if route not in edition_routes[lang]:
                continue
            file = root / lang / route
            try:
                tree = parse_html(file)
            except (OSError, UnicodeError) as error:
                findings.append(Finding("edition-html-read-error", lang, f"{lang}/{route}", str(error)))
                continue
            html_nodes = [node for node in walk_elements(tree) if node.tag == "html"]
            declared = html_nodes[0].attrs.get("lang", "") if html_nodes else ""
            if declared != lang:
                findings.append(Finding("html-language-metadata", lang, f"{lang}/{route}:html@lang", f"document declares lang={declared!r}, expected {lang!r}"))
            for candidate in html_candidates(tree):
                if protected_context(candidate.element, lang, protected, source_protected, candidate.value):
                    continue
                if candidate.kind == "text":
                    fragment = untranslated_fragment(candidate.value, tables[lang])
                    if fragment and not protected_context(candidate.element, lang, protected, source_protected, fragment):
                        findings.append(Finding("static-untranslated-fragment", lang, f"{lang}/{route}:{candidate.path}", "visible text contains an untranslated dictionary entry", fragment[:200]))
                        continue
                is_ui = candidate.interactive or (candidate.element.tag == "a" and any(a.tag == "nav" for a in candidate.element.ancestors()))
                if lang == "sl" and slovene_city_alias_leak(candidate, route, protected, city_titles):
                    findings.append(Finding("static-slovene-place-alias", lang, f"{lang}/{route}:{candidate.path}", "Pula/Pola appears outside an explicitly protected original name or citation", candidate.value[:200]))
                wrong = foreign_ui_language(candidate.value, lang) if is_ui else foreign_editorial_language(candidate.value, lang, protected)
                if wrong:
                    category = "static-ui-wrong-language" if is_ui else "static-wrong-language"
                    findings.append(Finding(category, lang, f"{lang}/{route}:{candidate.path}", wrong[1], candidate.value[:200]))
                    continue
                # Check that a visible block left the Italian source as expected.
                # Exact source strings with an available translation are a stronger
                # signal than lexical scoring and catch markup-split translations.
                normalized = norm(candidate.value)
                mapped = tables[lang].get(normalized)
                if is_ui and mapped is not None and mapped != normalized and len(words(normalized)) >= 2:
                    findings.append(Finding("static-untranslated-ui", lang, f"{lang}/{route}:{candidate.path}", "rendered control text is still an Italian dictionary key", normalized[:200]))
                    continue
                if mapped is not None and mapped != normalized and looks_like_italian_sentence(normalized):
                    category = "static-ui-untranslated-source" if is_ui else "static-untranslated-mapped-text"
                    findings.append(Finding(category, lang, f"{lang}/{route}:{candidate.path}", "rendered text is a mapped Italian source string", normalized[:200]))
                elif normalized in source_text and looks_like_italian_sentence(normalized):
                    category = "static-ui-untranslated-source" if is_ui else "static-untranslated-source-text"
                    findings.append(Finding(category, lang, f"{lang}/{route}:{candidate.path}", "rendered text exactly matches Italian source content", normalized[:200]))

            # If a built block reuses the other language's catalog value for the
            # same Italian source block, flag it even if the phrase is too short
            # for language heuristics (for example a three-word section heading).
            target_blocks = comparison_blocks(tree)
            for signature, source_values in source_blocks.items():
                target_values = target_blocks.get(signature, [])
                if len(source_values) != len(target_values):
                    continue
                for italian, rendered in zip(source_values, target_values):
                    key = norm(italian)
                    if key not in tables["en"] or key not in tables["sl"]:
                        continue
                    if key in protected or not key:
                        continue
                    expected = norm(tables[lang][key])
                    other = "sl" if lang == "en" else "en"
                    other_expected = norm(tables[other][key])
                    actual = norm(rendered)
                    if expected != other_expected and actual == other_expected and actual != expected:
                        findings.append(Finding("static-cross-catalog-output", lang, f"{lang}/{route}:{'/'.join(signature)}", f"rendered block equals the {other.upper()} dictionary value for its Italian source", f"source: {key[:90]} | actual: {actual[:120]} | expected: {expected[:120]}"))
    return findings, counts


def run_self_test() -> int:
    from tempfile import TemporaryDirectory

    credit = "Proiezione di Mercatore (EPSG:3857), nord in alto."
    table = {credit: "Web Mercator (EPSG:3857), north up."}
    assert untranslated_fragment(" · " + credit, table) == credit
    assert untranslated_fragment(" · " + table[credit], table) is None
    wrong = "Zgodbe iz Pulja"
    assert foreign_language(wrong, "en") is not None, "Slovene phrase in English must be detected"
    assert foreign_language("Viri za to zgodbo", "en") is not None, "A foreign bibliography heading must be detected"
    assert foreign_language("Viri za to zgodbo", "sl") is None
    assert foreign_language(wrong, "sl") is None, "Correct Slovene phrase must pass for SL"
    assert foreign_language(POLA_CARD_BAD_EN_LEAD, "en") is not None
    assert foreign_language(POLA_CARD_BAD_EN_LEAD, "sl") is None
    assert foreign_language("The story follows families who left the city after the treaty.", "en") is None
    assert foreign_language("Družine so se po vojni preselile v mesto.", "en") is not None
    assert looks_like_italian_sentence("Nel 1991, la Slovenia e la Croazia proclamarono l’indipendenza e il territorio della Venezia Giulia si trovava nei tre Stati.")
    assert foreign_ui_language("Cerca un nome in qualsiasi lingua", "en")[0] == "it"
    assert foreign_ui_language("«Cerca un nome in qualsiasi lingua»", "en")[0] == "it", "quoted Italian UI copy must still be checked"
    assert without_quoted_spans("Napis »Pola addio!« na zidu v Pola") == "Napis na zidu v Pola"
    organization = "Istituto regionale per la storia della Resistenza e dell’età contemporanea nel Friuli Venezia Giulia"
    english_with_original_title = organization + ". The record distinguishes places, waves and reasons for departure."
    italian_with_original_title = organization + ". La scheda del catalogo distingue i luoghi, le ondate e le ragioni delle partenze."
    assert foreign_language(english_with_original_title, "en") is not None
    assert foreign_editorial_language(english_with_original_title, "en", {organization}) is None
    assert foreign_editorial_language(italian_with_original_title, "en", {organization}) is not None
    organization_credit = "Ordine dei Medici Chirurghi e degli Odontoiatri della provincia di Gorizia"
    credit_protected = expand_protected_phrases({"A cura di Erica Cettul; " + organization_credit})
    assert organization_credit in credit_protected
    assert foreign_editorial_language("Edited by Erica Cettul; " + organization_credit + " · 2010", "en", credit_protected) is None

    protected = {"L’Arena di Pola", "Pola / Pula", "Giuseppe Berdini"}
    assert "L’Arena di Pola" in protected and "Giuseppe Berdini" in protected

    with TemporaryDirectory() as temp:
        fixture_root = Path(temp)
        research_dir = fixture_root / "edizioni" / "ricerche"
        research_dir.mkdir(parents=True)
        (research_dir / "missing-sl.json").write_text(json.dumps({"title": {"it": "Una storia", "en": "A story", "hr": "Priča"}}))
        missing_language, _ = classify_catalog(fixture_root, {"en": {}, "sl": {}}, set())
        assert any(item.category == "catalog-missing-language" and item.language == "sl" for item in missing_language)
        same_sentence = "La fonte racconta la storia della famiglia che abitava nella città prima della guerra."
        (research_dir / "conflicting.json").write_text(json.dumps([
            {"it":same_sentence, "en":"The source describes a family before the war.", "sl":"Vir opisuje družino pred vojno."},
            {"it":same_sentence, "en":"A different account of the same family.", "sl":"Vir opisuje družino pred vojno."},
        ]))
        conflicts, _ = classify_catalog(fixture_root, {"en": {}, "sl": {}}, set())
        assert any(item.category == "catalog-translation-conflict" and item.language == "en" for item in conflicts)
        fixture = fixture_root / "en.html"
        fixture.write_text(
            '<!doctype html><html lang="en"><body>'
            '<h1>Zgodbe iz Pulja</h1><p>Zgodbe iz Pulja. Viri so zapisali zgodbo o mestu.</p><meta name="description" content="Zgodbe iz Pulja. Viri so zapisali zgodbo o mestu.">'
            '<button aria-label="Cerca un nome in qualsiasi lingua" data-title="Cerca un nome in qualsiasi lingua" data-credit="Cerca un nome in qualsiasi lingua">Open</button>'
            '<blockquote lang="it">Nel giugno 1991 Slovenia e Croazia proclamarono l’indipendenza.</blockquote>'
            '<span lang="it">«Le famiglie erano rimaste nella città.»</span>'
            '<cite>L’Arena di Pola</cite><span lang="hr" translate="no">Pula</span>'
            '<p>Giuseppe Berdini</p></body></html>', encoding="utf-8")
        tree = parse_html(fixture)
        found = [c.value for c in html_candidates(tree) if (foreign_ui_language(c.value, "en") if c.interactive else foreign_language(c.value, "en"))]
        assert any(value == wrong for value in found), "fixture heading/description must be detected"
        assert sum("Cerca un nome" in value for value in found) >= 3, "Italian aria-label, data-title and data-credit controls must be detected"
        candidates = html_candidates(tree)
        blockquote = next(c for c in candidates if c.element.tag == "blockquote")
        assert protected_context(blockquote.element, "en", protected, set(), blockquote.value)
        assert "Le famiglie erano rimaste nella città." in collect_protected_page_text(tree), "explicitly marked quoted source text must be protected"
        citation = next(c for c in candidates if c.value == "L’Arena di Pola")
        assert protected_context(citation.element, "en", protected, set(), citation.value)
        alias = next(c for c in candidates if c.value == "Pula")
        assert protected_context(alias.element, "en", protected, set(), alias.value)

        (fixture_root / "storie.js").write_text(f'const heading = "{POLA_CARD_HEADING}"; const lead = "{POLA_CARD_LEAD}";', encoding="utf-8")
        (fixture_root / "dynamic.js").write_text('const data = {quote: "Sono rimaste molte famiglie nella città."};', encoding="utf-8")
        assert "Sono rimaste molte famiglie nella città." in collect_source_quote_values(fixture_root)
        broken_tables = {
            "en": {POLA_CARD_HEADING: wrong, POLA_CARD_LEAD: POLA_CARD_BAD_EN_LEAD},
            "sl": {POLA_CARD_HEADING: wrong, POLA_CARD_LEAD: POLA_CARD_BAD_EN_LEAD},
        }
        broken = pola_card_findings(fixture_root, broken_tables)
        assert {item.location for item in broken if item.language == "en"} == {"storie.js:selection-title", "storie.js:selection-intro"}
        good_tables = {
            "en": {
                POLA_CARD_HEADING: "Stories of Pula",
                POLA_CARD_LEAD: "At Vergarolla, Claudio Bronzin stood on the pier while Giuseppe Berdini was in a boat. Geppino Micheletti treated the injured in town. After the war, Silvana Vellenich attended a school at the Laterina camp. Nelida Milani grew up in Pula.",
            },
            "sl": {
                POLA_CARD_HEADING: "Zgodbe iz Pulja",
                POLA_CARD_LEAD: "Na Vergarolli je Claudio Bronzin stal na pomolu, Giuseppe Berdini pa je bil v čolnu. Geppino Micheletti je v mestu zdravil ranjence. Po vojni je Silvana Vellenich obiskovala šolo v begunskem taborišču Laterina. Nelida Milani je odraščala v Pulju.",
            },
        }
        assert not pola_card_findings(fixture_root, good_tables), "correct EN and SL Pola card fixtures must pass"
    print("Self-check passed: wrong-language headings, descriptions and UI attributes are caught; citations, names and aliases are protected.")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=SITE, help="site root (default: repository root)")
    parser.add_argument("--json", action="store_true", help="print a JSON report")
    parser.add_argument("--max-findings", type=int, default=100, help="maximum findings shown in text mode")
    parser.add_argument("--self-test", action="store_true", help="run focused in-memory regression fixtures")
    args = parser.parse_args(argv)
    if args.self_test:
        return run_self_test()

    root = args.root.resolve()
    try:
        tables = {lang: translation_table(root / "edizioni" / f"testi-{lang}.js") for lang in LANGS}
        protected = catalog_protected_values(root)
        protected.update(collect_source_quote_values(root))
        source_paths = edition_pages(root)
        for path in source_paths:
            try:
                protected.update(collect_protected_page_text(parse_html(path)))
            except (OSError, UnicodeError):
                pass
        protected = expand_protected_phrases(protected)
        ui_source_keys = collect_ui_source_keys(root)
        findings = dictionary_findings(root, tables, protected, ui_source_keys)
        findings.extend(pola_card_findings(root, tables))
        catalog_findings, catalog_fields = classify_catalog(root, tables, protected)
        findings.extend(catalog_findings)
        findings.extend(runtime_control_findings(root))
        static, counts = static_findings(root, tables, protected)
        findings.extend(static)
    except (OSError, ValueError, json.JSONDecodeError) as error:
        print(f"Audit setup failed: {error}", file=sys.stderr)
        return 2

    unique = {finding.key(): finding for finding in findings}
    findings = sorted(unique.values(), key=lambda item: (item.language, item.category, item.location, item.message))
    route_counts = {"source": len(edition_pages(root)), **counts}
    summary = {
        "root": str(root),
        "routes": route_counts,
        "translation_entries": {lang: len(table) for lang, table in tables.items()},
        "locale_catalog_files": [path.relative_to(root).as_posix() for path in locale_catalog_paths(root)],
        "locale_catalog_fields": catalog_fields,
        "pola_card_semantics": 2,
        "pola_card_findings": sum(item.category.startswith("pola-card-") for item in findings),
        "catalog_findings": sum(item.category.startswith("catalog-") for item in findings),
        "dictionary_findings": sum(item.category.startswith("dictionary-") for item in findings),
        "runtime_control_findings": sum(item.category.startswith("runtime-control-") for item in findings),
        "static_findings": sum(item.category.startswith("static-") or item.category in {"missing-static-route", "unpaired-static-route", "html-language-metadata"} for item in findings),
        "finding_count": len(findings),
        "findings": [item.__dict__ for item in findings],
    }
    if args.json:
        print(json.dumps(summary, ensure_ascii=False, indent=2))
    else:
        print(f"Edition language audit: {route_counts['source']} Italian routes; EN {counts.get('en', 0)}, SL {counts.get('sl', 0)}.")
        print(f"Translation entries: EN {len(tables['en'])}, SL {len(tables['sl'])}; locale catalog files {len(summary['locale_catalog_files'])}, multilingual fields {catalog_fields}.")
        print("Findings: " + ", ".join(f"{key} {summary[key]}" for key in ("static_findings", "dictionary_findings", "catalog_findings", "runtime_control_findings")) + f"; total {len(findings)}.")
        if findings:
            print()
            for item in findings[:max(1, args.max_findings)]:
                print(f"[{item.category}] {item.language} {item.location}: {item.message}")
                if item.sample:
                    print(f"  {item.sample}")
            remaining = len(findings) - max(1, args.max_findings)
            if remaining > 0:
                print(f"... {remaining} more findings; use --json for the complete report.")
        else:
            print("No high-confidence cross-language leaks found.")
    return 1 if findings else 0


if __name__ == "__main__":
    raise SystemExit(main())
