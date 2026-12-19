import re,json,sys
TEAMS={'Chennai Super Kings':'CSK','Delhi Capitals':'DC','Gujarat Titans':'GT','Kolkata Knight Riders':'KKR','Lucknow Super Giants':'LSG','Mumbai Indians':'MI','Punjab Kings':'PBKS','Rajasthan Royals':'RR','Royal Challengers Bengaluru':'RCB','Sunrisers Hyderabad':'SRH'}
def name_of(cell):
    m=re.search(r'\{\{sortname\|([^|}]*)\|([^|}]*)',cell)
    if m: return (m.group(1)+' '+m.group(2)).strip()
    m=re.search(r'\[\[(?:[^|\]]*\|)?([^\]]+)\]\]',cell)
    return m.group(1).strip() if m else re.sub(r'[{}\[\]]','',cell).strip()
def money(cell):
    m=re.search(r'INRConvert\|([\d.]+)\|(c|l)',cell)
    if m: return round(float(m.group(1))*(100 if m.group(2)=='c' else 1))
    m=re.search(r'([\d,]+)',cell.replace(',',''))
    return int(m.group(1)) if m else None
def tables(txt):
    for t in re.split(r'\n\{\|',txt)[1:]:
        t=t.split('\n|}')[0]
        cap=re.search(r'\n\|\+([^\n]*)',t); cap=cap.group(1) if cap else ''
        rows=[r for r in t.split('\n|-')[1:]]
        yield cap,rows
def cells(r):
    out=[]
    for line in r.strip().split('\n'):
        line=line.strip()
        if not line or line.startswith('|+'): continue
        if line.startswith('!') and 'scope="row"' in line: out.append(line.split('|',1)[1] if '|' in line else line)
        elif line.startswith('!'): continue
        elif line.startswith('|'): out+= [c for c in re.split(r'\|\|',line[1:])]
    return [c.strip() for c in out]
def parse(path):
    txt=open(path).read()
    ret={};sold=[]
    for cap,rows in tables(txt):
        team=next((v for k,v in TEAMS.items() if '['+'['+k in cap),None)
        if team and 'Salary' in ''.join(rows[:1]):
            for r in rows[1:]:
                c=cells(r)
                if len(c)>=4: ret.setdefault(team,[]).append({'name':name_of(c[1]),'country':re.sub(r'\{\{cr\|([A-Z]+).*',r'\1',c[2]),'salary':money(c[3])})
        elif cap.strip().startswith('Set') or 'Accelerated' in cap:
            setcap=cap.strip()
            for r in rows[1:]:
                c=cells(r)
                ti=next((i for i,x in enumerate(c) if i>=2 and any(k in x for k in TEAMS)),None)
                if ti is None or ti+1>=len(c): continue
                tm=next(v for k,v in TEAMS.items() if k in c[ti])
                role=next((x for x in c[2:ti] if x in ('Batter','Bowler','All-rounder','Wicket-keeper','Wicketkeeper')),None)
                cat=next((x for x in c[2:ti] if x in ('Capped','Uncapped','Associate')),None)
                sold.append({'name':name_of(c[1]),'country':re.sub(r'\{\{cr\|([A-Z]+).*',r'\1',c[2]),'role':role,'cat':cat,'base':money(c[ti-1]),'team':tm,'price':money(c[ti+1]),'rtm':'dagger' in c[1],'set':setcap})
    return ret,sold
if __name__=='__main__':
    for y in ['2025','2026']:
        ret,sold=parse(f'raw/wiki{y}.txt')
        json.dump({'retained':ret,'sold':sold},open(f'build/wiki{y}.json','w'),indent=1)
        print(y,'retained',{k:len(v) for k,v in ret.items()},'sum',sum(len(v) for v in ret.values()))
        print(y,'sold',len(sold),'spent',sum(s['price'] or 0 for s in sold),'rtm',sum(s['rtm'] for s in sold))
        print(' sample',sold[:2],sold[-1])
        print(' sal',{k:sum(p['salary'] or 0 for p in v) for k,v in ret.items()})
