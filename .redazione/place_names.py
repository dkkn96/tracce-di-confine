"""Compile one gazetteer for the static editions and the interactive atlas."""
import itertools
import json
import re
from pathlib import Path


class PlaceNames:
    def __init__(self, site):
        data = json.loads((site / 'edizioni/toponimi.json').read_text())
        self.search = [p['forms'] for p in data['places']]
        self.by_italian = {p['it']: p for p in data['places']}
        owners = {}
        for place in data['places']:
            for form in place['forms']:
                if form in owners and owners[form] != place['it']:
                    raise ValueError(f'Ambiguous place name {form!r}: {owners[form]} and {place["it"]}')
                owners[form] = place['it']
        self.rules = {}
        self.labels = {}
        self.matches = {}
        for lang in ('it', 'en', 'sl'):
            words = {}
            labels = {}
            for place in data['places']:
                forms = place['forms']
                for form in forms:
                    if place.get('contextOnly'):
                        continue
                    labels[form] = place[lang]
                    if lang != 'en':
                        words[form] = place[lang]
                for left, right in itertools.permutations(forms, 2):
                    for separator in (' / ', ' ('):
                        pair = left + separator + right + (')' if separator == ' (' else '')
                        words[pair] = place[lang]
                # Consume the full name before a shorter component (e.g. Nova Gorica).
                words[place[lang]] = place[lang]
            words.update(dict.fromkeys(data['protected']))
            words.update(data['phrases'][lang])
            words = {key: key if value is None else value for key, value in words.items()}
            ordered = sorted(words, key=len, reverse=True)
            expression = '|'.join(re.escape(key).replace(r'\ /\ ', r'\s*/\s*') for key in ordered)
            # Quoted words may identify a newspaper, district, archival inscription or speech.
            self.matches[lang] = re.compile(r'»[^«»\n]*«|«[^«»\n]*»|“[^“”\n]*”|(?<!\w)(?:' + expression + r')(?!\w)')
            self.rules[lang], self.labels[lang] = words, labels

    def apply(self, value, lang):
        if not value or not value.strip():
            return value
        stripped = value.strip()
        if stripped in self.labels[lang]:
            return value.replace(stripped, self.labels[lang][stripped], 1)
        def replace(match):
            original = match[0]
            key = re.sub(r'\s*/\s*', ' / ', original)
            return self.rules[lang].get(key, original)
        return self.matches[lang].sub(replace, value)

    def publish(self, site):
        # The browser compiles the very same literal rules with Unicode word boundaries.
        for lang, words in self.rules.items():
            payload = {'rules': words, 'labels': self.labels[lang], 'search': self.search}
            if lang != 'it':
                payload['italian'] = {'rules': self.rules['it'], 'labels': self.labels['it']}
            (site / 'edizioni' / ('nomi-' + lang + '.js')).write_text(
                'window.ATLAS_PLACE_NAMES = ' + json.dumps(payload, ensure_ascii=False, separators=(',', ':')) + ';\n')
