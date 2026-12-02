"""Check localized source-date metadata and its static/dynamic outputs."""
import json
import re
from collections import Counter
from html import unescape
from pathlib import Path

from lxml import html


SITE = Path(__file__).resolve().parents[1]
DATE_FORMS = {
    "1 giugno 2023": ("1 June 2023", "1. junij 2023", 2),
    "15 settembre 1947": ("15 September 1947", "15. september 1947", 1),
    "9 giugno 1945": ("9 June 1945", "9. junij 1945", 1),
    "10 febbraio 1947": ("10 February 1947", "10. februar 1947", 2),
    "2021, n. 2": ("2021, no. 2", "2021, št. 2", 1),
    "2021, n. 2 · stampa pp. 28–30; PDF pp. 30–32": (
        "2021, no. 2 · print pp. 28–30; PDF pp. 30–32",
        "2021, št. 2 · tiskane str. 28–30; PDF str. 30–32",
        1,
    ),
    "2022, n. 2": ("2022, no. 2", "2022, št. 2", 1),
    "11 aprile 2026": ("11 April 2026", "11. april 2026", 1),
    "16 settembre 2022": ("16 September 2022", "16. september 2022", 1),
    "10 febbraio 1947; entrata in vigore il 15 settembre 1947": (
        "10 February 1947; in force 15 September 1947",
        "10. februar 1947; začetek veljavnosti 15. september 1947",
        1,
    ),
    "Edizione inglese, dicembre 1999": (
        "English edition, December 1999",
        "Angleška izdaja, december 1999",
        3,
    ),
    "21 dicembre 2007": ("21 December 2007", "21. december 2007", 1),
}
ENGLISH_MONTH = re.compile(
    r"\b(?:January|February|March|April|May|June|July|August|September|"
    r"October|November|December)\b"
)


def date_nodes(value):
    if isinstance(value, dict):
        if "date" in value:
            yield value["date"]
        for child in value.values():
            yield from date_nodes(child)
    elif isinstance(value, list):
        for child in value:
            yield from date_nodes(child)


def translation_table(lang):
    path = SITE / "edizioni" / f"testi-{lang}.js"
    payload = path.read_text(encoding="utf-8").split(" = ", 1)[1].strip().rstrip(";")
    return json.loads(payload)


def static_reference_dates(lang, href_part):
    page = SITE / ("" if lang == "it" else lang) / "persone/veniero-venier/index.html"
    doc = html.fromstring(page.read_text(encoding="utf-8"))
    dates = []
    for anchor in doc.xpath("//li/a[contains(@href, $part)]", part=href_part):
        item = anchor.getparent()
        spans = item.xpath('./span[not(@translate="no")]')
        dates.extend(" ".join(unescape(" ".join(span.itertext())).split()) for span in spans)
    return dates


def main():
    counts = Counter()
    research_files = sorted((SITE / "edizioni/ricerche").glob("*.json"))
    for path in research_files:
        filename = path.name
        data = json.loads(path.read_text(encoding="utf-8"))
        for date in date_nodes(data):
            if isinstance(date, dict):
                assert all(isinstance(date.get(lang), str) for lang in ("it", "en", "sl")), (
                    f"{filename}: incomplete localized date {date!r}"
                )
                counts[date["it"]] += 1
            elif isinstance(date, str):
                assert not ENGLISH_MONTH.search(date), f"{filename}: unlocalized date {date!r}"

    expected_counts = {it: forms[2] for it, forms in DATE_FORMS.items()}
    assert all(counts[key] >= minimum for key, minimum in expected_counts.items()), (
        f"date coverage mismatch: {counts}"
    )

    for lang, index in (("en", 0), ("sl", 1)):
        table = translation_table(lang)
        for it, forms in DATE_FORMS.items():
            assert table.get(it) == forms[index], f"{lang}: {it!r} -> {table.get(it)!r}"

    research_js = (SITE / "vite-ricerche.js").read_text(encoding="utf-8")
    for it in ("11 aprile 2026", "2021, n. 2 · stampa pp. 28–30; PDF pp. 30–32"):
        assert re.search(r'"date"\s*:\s*' + re.escape(json.dumps(it, ensure_ascii=False)), research_js), (
            f"dynamic research data does not retain Italian source date {it!r}"
        )

    hrefs = {
        "barbacian/2021%202%20L.pdf#page=30": {
            "it": "2021, n. 2 · stampa pp. 28–30; PDF pp. 30–32",
            "en": DATE_FORMS["2021, n. 2 · stampa pp. 28–30; PDF pp. 30–32"][0],
            "sl": DATE_FORMS["2021, n. 2 · stampa pp. 28–30; PDF pp. 30–32"][1],
        },
        "anvgd.it/lanvgd-gorizia-presenta-dove-si-stava-bene": {
            "it": "11 aprile 2026",
            "en": "11 April 2026",
            "sl": "11. april 2026",
        },
    }
    for lang in ("it", "en", "sl"):
        for href_part, expected in hrefs.items():
            values = static_reference_dates(lang, href_part)
            assert values and set(values) == {expected[lang]}, (
                f"{lang}: static source date {href_part!r} rendered as {values!r}"
            )

    print(f"Localized source dates: {sum(counts.values())} records across {len(research_files)} dossiers, lexicons, dynamic data and IT/EN/SL static bibliography OK.")


if __name__ == "__main__":
    main()
