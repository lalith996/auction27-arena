import re,json,html
def lakh(s):
    s=s.replace(',','')
    m=re.search(r'([\d.]+)\s*(crore|cr|lakh)',s,re.I)
    if not m:
        m=re.search(r'Rs\s*(\d{7,})',s)
        return round(int(m.group(1))/1e5) if m else None
    v=float(m.group(1)); return round(v*100) if m.group(2).lower().startswith('cr') else round(v)
norm=lambda s:re.sub('[^a-z]','',s.lower())
TEAMS={'Chennai Super Kings':'CSK','Delhi Capitals':'DC','Gujarat Titans':'GT','Kolkata Knight Riders':'KKR','Lucknow Super Giants':'LSG','Mumbai Indians':'MI','Punjab Kings':'PBKS','Rajasthan Royals':'RR','Royal Challengers Bengaluru':'RCB','Sunrisers Hyderabad':'SRH'}
# 2025 roanuz
h=open('raw/m25_roanuz.html').read()
txt=re.sub(r'<[^>]+>','\t',h); txt=html.unescape(txt)
order=['CSK','DC','LSG','MI','RCB','SRH','RR','GT','KKR','PBKS']
heads=[m.start() for m in re.finditer(r'Players? bought by|List of players bought by',txt)]
r25=[]
for i,st in enumerate(heads[:10]):
    seg=txt[st:heads[i+1] if i+1<len(heads) else len(txt)]
    seg=seg.split('retain')[0]
    for m in re.finditer(r'\t([A-Z][A-Za-z.\' -]+?)\t+\s*(Rs[^\t]*)\t+\s*(Rs[^\t]*)\t',seg):
        r25.append({'name':m.group(1).strip(),'team':order[i],'base':lakh(m.group(2)),'price':lakh(m.group(3))})
print('roanuz 2025',len(r25),sum(x['price'] for x in r25))
w=json.load(open('build/wiki2025.json'))
# 2026 crickettimes
m=json.load(open('raw/s26_sold.json'))['markdown']
r26=[]
for a,b,c in re.findall(r'\|\s*([^|\n]+?)\s*\|\s*('+'|'.join(TEAMS)+r')\s*\|\s*INR\s*([^|]+)\|',m):
    r26.append({'name':a.strip(),'team':TEAMS[b],'price':lakh(c)})
print('crickettimes 2026',len(r26),sum(x['price'] for x in r26))
json.dump({'2025':r25,'2026':r26},open('build/sold_alt.json','w'),indent=0)
for y,alt in (('2025',r25),('2026',r26)):
    wk={norm(s['name']):s for s in json.load(open(f'build/wiki{y}.json'))['sold']}
    miss=[a['name'] for a in alt if norm(a['name']) not in wk]
    diff=[(a['name'],a['price'],wk[norm(a['name'])]['price']) for a in alt if norm(a['name']) in wk and wk[norm(a['name'])]['price']!=a['price']]
    print(y,'alt not in wiki',len(miss),miss[:40]); print(' price diffs',diff[:20])
