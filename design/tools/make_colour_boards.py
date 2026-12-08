"""Write the colour-option artboards: a slice of the page (hero, hand me, projects, reports, background, contact)
drawn once per option in tools/palettes.py, five to a row. Run from design/:  python3 -I tools/make_colour_boards.py
"""
import json, re, sys
sys.path.insert(0, 'tools')
from palettes import PALETTES, mapping

SRC = 'project/PhoneOS.dc.html'
KEEP = ['handme', 'projects', 'reports', 'about', 'contact']   # after the hero, in page order
PAGE_H, SLICE_H = 11700, 5600                               # measured on the built site at 1440 wide, plus a margin

src = open(SRC, encoding='utf-8').read()

# the whole page: keep its recorded height in step with the page
src = re.sub(r'"\$preview":\{"width":1440,"height":\d+\}', '"$preview":{"width":1440,"height":%d}' % PAGE_H, src)
open(SRC, 'w', encoding='utf-8').write(src)

# the slice: drop every chapter that is not kept
slice_ = src
for sid in re.findall(r'<section id="([a-z-]+)"', src):
    if sid in KEEP:
        continue
    a = slice_.index('<section id="%s"' % sid)
    b = slice_.index('</section>', a) + len('</section>')
    slice_ = slice_[:a] + slice_[b:].lstrip('\n')
slice_ = slice_.replace('"height":%d}' % PAGE_H, '"height":%d}' % SLICE_H)

boards = {}
for i, (name, (stem, title, *_)) in enumerate(PALETTES.items()):
    hexes, shadows = mapping(name)
    out = slice_
    # two passes through placeholders, so one swap cannot feed the next
    for n, old in enumerate(hexes):
        out = re.sub(re.escape(old), '\u0001%d\u0002' % n, out, flags=re.I)
    for n, old in enumerate(hexes):
        out = out.replace('\u0001%d\u0002' % n, hexes[old])
    for old, new in shadows.items():
        out = out.replace('rgba(%d,%d,%d,' % old, 'rgba(%d,%d,%d,' % new)
    out = re.sub(r'<title>.*?</title>', '<title>Colour option: %s</title>' % title, out, count=1)
    open('project/%s.dc.html' % stem, 'w', encoding='utf-8').write(out)
    boards[stem + '.dc.html'] = {'x': (i % 5) * 1520, 'y': (i // 5) * (SLICE_H + 120), 'w': 1440, 'h': SLICE_H, 'title': title, 'page': 'colours', 'expand': 'fill', 'is_interactive': True}
    print(stem, len(out), hexes['#3A2BD9'], hexes['#2A1FA8'], hexes['#1A1446'])

p = 'project/canvas.json'
c = json.load(open(p))
c['pages'] = [{'id': 'site', 'name': 'The site'}, {'id': 'colours', 'name': 'Colour options'}]
c['boards']['PhoneOS.dc.html']['h'] = PAGE_H
c['boards']['PhoneOS.dc.html']['page'] = 'site'
for k in [k for k in c['boards'] if k.startswith('Colours-')]:
    del c['boards'][k]
c['boards'].update(boards)
c['order'] = ['PhoneOS.dc.html'] + list(boards)
c['notes'] = {k: v for k, v in c.get('notes', {}).items() if k != 'colours-title'}
c['notes']['colours-title'] = {'x': 0, 'y': -300, 'text': 'Ten base colours. The site shows one at random on each visit.', 'kind': 'title1', 'maxW': 5 * 1440 + 4 * 80, 'page': 'colours'}
json.dump(c, open(p, 'w'), separators=(',', ':'), ensure_ascii=False)
print(json.dumps(c)[:400])
