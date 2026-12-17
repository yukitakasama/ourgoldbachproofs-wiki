#!/usr/bin/env python3
"""Expand FOOTNOTES markers and resync expanded definitions from research/footnotes.json."""
import json, re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
defs = json.loads((root / 'research/footnotes.json').read_text())
pages = sorted((root / 'content/pages').glob('*.md'))
for p in pages:
    text = p.read_text()
    original = text
    # Resync definitions already expanded by an earlier run.
    for key, val in defs.items():
        text = re.sub(r'^\[\^' + re.escape(key) + r'\]:.*$', lambda m: val, text, flags=re.M)
    # Expand markers.
    def repl(m):
        keys = [k.strip() for k in m.group(1).split(',') if k.strip()]
        missing = [k for k in keys if k not in defs]
        if missing:
            raise SystemExit(f'{p.name}: unknown footnote {missing}')
        return '\n'.join(defs[k] for k in keys)
    text = re.sub(r'<!--\s*FOOTNOTES:\s*([^>]*?)\s*-->', repl, text)
    # Append definitions for newly referenced footnotes that have no definition yet.
    used = re.findall(r'\[\^([A-Za-z0-9_-]+)\](?!:)', text)
    have = set(re.findall(r'^\[\^([^\]]+)\]:', text, flags=re.M))
    missing = []
    for key in used:
        if key not in have and key not in missing:
            if key not in defs:
                raise SystemExit(f'{p.name}: unknown footnote {key}')
            missing.append(key)
    if missing:
        text = text.rstrip() + '\n\n' + '\n'.join(defs[k] for k in missing) + '\n'
    if text != original:
        p.write_text(text)
        print('updated', p.name)
