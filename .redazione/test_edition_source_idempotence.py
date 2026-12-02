"""Focused regression check for static Italian and translated place names."""
import importlib.util
import sys
import unittest
from pathlib import Path


REDAZIONE = Path(__file__).resolve().parent
sys.path.insert(0, str(REDAZIONE))
spec = importlib.util.spec_from_file_location('build_editions', REDAZIONE / 'build-editions.py')
build_editions = importlib.util.module_from_spec(spec)
spec.loader.exec_module(build_editions)

SOURCE = '''<!doctype html>
<html lang="it"><head><title>Santa Croce / Križ · Grado / Gradež</title></head>
<body><main><p>Santa Croce / Križ</p><p>Grado / Gradež</p>
<p>«Grado – Porto – Hafen»</p></main></body></html>'''
PAGE = 'studi/test-nomi/index.html'
BASE = 'studi/test-nomi'


def visible_text(markup):
    doc = build_editions.html.fromstring(markup)
    return ' '.join(text.strip() for text in doc.itertext() if text.strip())


class EditionSourceIdempotenceTests(unittest.TestCase):
    def test_italian_names_remain_visible_and_round_trip(self):
        first = build_editions.localized(SOURCE, 'it', PAGE, BASE, {})
        second = build_editions.localized(first, 'it', PAGE, BASE, {})
        self.assertEqual(first, second)

        text = visible_text(first)
        self.assertIn('Santa Croce', text)
        self.assertIn('Grado', text)
        self.assertNotIn('Santa Croce / Križ', text)
        self.assertNotIn('Grado / Gradež', text)
        self.assertIn('«Grado – Porto – Hafen»', text)

    def test_translations_restore_authored_source_and_keep_titles(self):
        italian = build_editions.localized(SOURCE, 'it', PAGE, BASE, {})
        for lang, expected in (
            ('en', ('Santa Croce / Križ', 'Grado / Gradež')),
            ('sl', ('Križ', 'Gradež')),
        ):
            with self.subTest(lang=lang):
                direct = build_editions.localized(SOURCE, lang, PAGE, BASE, {})
                from_italian_output = build_editions.localized(italian, lang, PAGE, BASE, {})
                self.assertEqual(direct, from_italian_output)
                text = visible_text(from_italian_output)
                for name in expected:
                    self.assertIn(name, text)
                self.assertIn('«Grado – Porto – Hafen»', text)
                self.assertNotIn(build_editions.SOURCE_VALUES, from_italian_output)

    def test_manual_changes_survive_source_restoration(self):
        italian = build_editions.localized(SOURCE, 'it', PAGE, BASE, {})
        doc = build_editions.html.fromstring(italian)
        doc.xpath('//main/p')[0].text = 'Nuova formulazione editoriale'
        edited = '<!doctype html>\n' + build_editions.etree.tostring(
            doc, method='html', encoding='unicode') + '\n'

        rendered = build_editions.localized(edited, 'it', PAGE, BASE, {})
        self.assertIn('Nuova formulazione editoriale', visible_text(rendered))


if __name__ == '__main__':
    unittest.main()
