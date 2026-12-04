import json,sys,re
p='project/canvas.json'; c=json.load(open(p))
for f in sys.argv[1:]:
    t=open('project/'+f,encoding='utf-8').read()
    h=json.loads(re.search(r"data-props='([^']*)'",t).group(1))['$preview']['height']
    c['boards'][f]['h']=h; print(f,h)
json.dump(c,open(p,'w'),separators=(',',':'),ensure_ascii=False)
