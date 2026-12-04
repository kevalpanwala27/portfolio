import re, sys, json
from html.parser import HTMLParser
VOID={'meta','link','br','img','input','hr','circle','rect','path','line','polyline','polygon','ellipse','stop','use','source','col','wbr','area','base','embed','track'}
class P(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True); s.stack=[]; s.err=[]
    def handle_starttag(s,t,a):
        if t not in VOID: s.stack.append((t,s.getpos()[0]))
    def handle_startendtag(s,t,a): pass
    def handle_endtag(s,t):
        if t in VOID: return
        if not s.stack: s.err.append(f'stray </{t}> line {s.getpos()[0]}'); return
        if s.stack[-1][0]==t: s.stack.pop(); return
        s.err.append(f'</{t}> line {s.getpos()[0]} but open <{s.stack[-1][0]}> from line {s.stack[-1][1]}')
        for i in range(len(s.stack)-1,-1,-1):
            if s.stack[i][0]==t: del s.stack[i:]; break
for path in sys.argv[1:]:
    t=open(path,encoding='utf-8').read(); out=[]
    for need in ['<script src="./support.js"></script>','<x-dc>','</x-dc>','data-dc-script','class Component extends DCLogic','renderVals']:
        if need not in t: out.append('MISSING '+need)
    body=t.split('<x-dc>')[1].split('</x-dc>')[0] if '<x-dc>' in t and '</x-dc>' in t else ''
    script=t.split('</x-dc>')[1] if '</x-dc>' in t else ''
    p=P(); p.feed(body); out+=p.err[:8]
    if p.stack: out.append('unclosed: '+str(p.stack[:5]))
    m=re.search(r"data-props='([^']*)'",t)
    if m:
        try:
            props=json.loads(m.group(1)); out.append('preview '+str(props.get('$preview')))
        except Exception as e: out.append('BAD data-props json: '+str(e)); props={}
    else: out.append('NO data-props'); props={}
    holes=set(re.findall(r'\{\{\s*([^}]*?)\s*\}\}',body))
    bad=[h for h in holes if not re.fullmatch(r'[\w$]+(\.[\w$]+)*',h)]
    if bad: out.append('EXPRESSION holes: '+str(bad[:8]))
    loopvars=set(re.findall(r'as="(\w+)"',body))|{'$index','true','false'}
    roots={h.split('.')[0] for h in holes if h not in bad}-loopvars
    missing=[r for r in sorted(roots) if not re.search(r'\b'+re.escape(r)+r'\s*:',script)]
    if missing: out.append('holes not returned by renderVals?: '+str(missing))
    for pat,name in [(r'\d(vh|vw)\b','vh/vw unit'),('—','em dash'),(r'<iframe','iframe'),(r'innerHTML','innerHTML'),(r'\bimport\s','import'),(r'=>','arrow fn (ok but check)'),(r'<img\b','img tag'),(r'url\(\s*["\']?https?:','external url()'),(r'class="','class attr'),(r'height:\s*100%','height 100%')]:
        n=len(re.findall(pat,t))
        if n: out.append(f'{name}: {n}')
    emo=re.findall('[\U0001F300-\U0001FAFF☀-➿]',t)
    if emo: out.append('emoji/symbols: '+''.join(sorted(set(emo))))
    out.append('fonts: '+str(re.findall(r'family=([^&"]+)',t)[:4]))
    out.append(f'lines {t.count(chr(10))+1}, bytes {len(t.encode())}, buttons {body.count("<button")}, onClick {body.count("onClick")}, sc-for {body.count("<sc-for")}, sc-if {body.count("<sc-if")}')
    print('==',path.split('/')[-1]); [print('  ',o) for o in out]
