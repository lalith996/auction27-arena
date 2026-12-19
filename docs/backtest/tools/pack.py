import re,json,csv,shutil,pathlib,sys
import os; R=os.environ.get('REPO_ROOT','.').rstrip('/')+'/'
import os; S=os.environ.get('BACKTEST_WORK','./work').rstrip('/')+'/'
norm=lambda s:re.sub('[^a-z]','',s.lower())
D=json.load(open(S+'build/roles.json')); role,cap=D['role'],D['cap']
EXTRA={'Jos Buttler':'Keeper','Shreyas Iyer':'Batter','Rishabh Pant':'Keeper','Kagiso Rabada':'Pacer','Arshdeep Singh':'Pacer','Mitchell Starc':'Pacer','Yuzvendra Chahal':'Spinner','Liam Livingstone':'All-rounder','David Miller':'Batter','KL Rahul':'Keeper','Mohammed Shami':'Pacer','Mohammed Siraj':'Pacer','Abhishek Porel':'Keeper','Mitchell Owen':'All-rounder','Rasikh Salam':'Pacer','Saurabh Netravalkar':'Pacer'}
for n,r in EXTRA.items(): role[norm(n)]=r
TEAMS=['CSK','DC','GT','KKR','LSG','MI','PBKS','RCB','RR','SRH']
ALIAS={'ravichandaranashwin':'rashwin','syedkhaleelahmed':'khaleelahmed','shahbazahamad':'shahbazahmed','msiddharth':'manimaransiddharth','allahghazanfar':'allahmohammadghazanfar','bevanjohnjacobs':'bevonjacobs','venkatasatyanarayanapenmetsa':'pvsnraju','shrijithkrishnan':'krishnanshrijith','rasikhdar':'rasikhsalam','lungisaningidi':'lungingidi','swastikchhikara':'swastikchikara','mohammadshami':'mohammedshami','yudhvircharak':'yudhvirsingh','kumarkartikeyasingh':'kumarkartikeya','mohammadsiraj':'mohammedsiraj','rsaikishore':'saikishore','mohdarshadkhan':'arshadkhan','quintondekock':'quintondekock','vyshakvijaykumar':'vijaykumarvyshak','pravindubey':'praveendubey','auqibdar':'auqibnabidar','zackfoulkes':'zakaryfoulkes','faffuplessis':'fafduplessis','tnatarajan':'tnatarajan','jakefrasermcgurk':'jakefrasermcgurk','sahilparekh':'sahilparakh'}
def matcher(lots):
    by={norm(l['name']):l for l in lots}
    def find(n):
        k=norm(n); k=ALIAS.get(k,k)
        if k in by: return by[k]
        last=norm(n.split()[-1]); first=norm(n)[0]
        c=[l for l in lots if norm(l['name'].split()[-1])==last and norm(l['name'])[0]==first]
        if len(c)==1: return c[0]
        c=[l for l in lots if k in norm(l['name']) or norm(l['name']) in k]
        return c[0] if len(c)==1 else None
    return find
def getrole(n,default=None):
    k=norm(n); k2=ALIAS.get(k,k)
    return role.get(k) or role.get(k2) or default
def build(season,lots,squads,purses,sold,last,cutoff,rel):
    out=pathlib.Path(S+'packs/'+season); shutil.rmtree(out,ignore_errors=True); out.mkdir(parents=True)
    for f in pathlib.Path(R+'apps/web/src/studio').iterdir():
        if f.suffix in ('.ts','.json'): shutil.copy(f,out/f.name)
    shutil.copy(R+'apps/web/src/studio/engine.ts',out/'engine_cur.ts')
    shutil.copy(R+'backups/engine.need-based-wip.ts',out/'engine_need.ts')
    (out/'engine.ts').unlink()
    s27=open(R+'services/auction-manager/src/season2027.ts').read()
    unknown=[]
    rows=[]
    for i,l in enumerate(lots):
        r=getrole(l['name'])
        if not r: unknown.append(l['name']); r='Batter'
        rows.append([i,l['set'],l['code'],l['name'],l['country'],r,'Capped' if l['cap'] else 'Uncapped',l['base']])
    fr={};tags={};origin={}
    for t in TEAMS:
        labels=[];codes=''
        for p in squads[t]:
            f=p['country']!='IND'
            r=getrole(p['name'])
            if not r: unknown.append('[squad] '+p['name']); r='Batter'
            c=cap.get(norm(p['name']), f or (p.get('salary') or 0)>=500)
            labels.append(p['name']+('*' if f else '')); codes+='BKAPS'['Batter Keeper All-rounder Pacer Spinner'.split().index(r)]
            codes=codes[:-1]+(codes[-1] if (c or f) else codes[-1].lower())
            if f: origin[p['name']]=p['country']
        fr[t]={'name':t,'purse':purses[t],'squad':labels}; tags[t]=codes
    nxt=s27[s27.index('export function nextOffer'):s27.index('export function spendingLimit')]
    (out/'season.ts').write_text('// generated season pack: '+season+'\nexport const franchises: Record<string,{name:string;purse:number;squad:string[]}> = '+json.dumps(fr,indent=1)+';\n'
      +'export const seasonTags: Record<string,string> = '+json.dumps(tags)+';\nexport const seasonOrigin: Record<string,string> = '+json.dumps(origin)+';\n'
      +'export interface Lot {id:number;set:number;code:string;name:string;country:string;role:string;status:string;base:number}\n'
      +'const rows: [number,number,string,string,string,string,string,number][] = '+json.dumps(rows)+';\n'
      +'export const lots: Lot[] = rows.map(([id,set,code,name,country,role,status,base])=>({id,set,code,name,country,role,status,base}));\n'
      +'export const teamIds = Object.keys(franchises) as any[];\n'+nxt)
    p=open(out/'pool.ts').read()
    p=p.replace("'../../../../services/auction-manager/src/season2027'","'./season'")
    p=p.replace("  nextOffer,\n} from './season';","  nextOffer,\n  seasonTags,\n  seasonOrigin,\n} from './season';")
    p=re.sub(r"const tags: Record<Club, string> = \{.*?\n\};","const tags = seasonTags as Record<Club, string>;",p,flags=re.S)
    p=re.sub(r"const prior: Record<string, Club> = \{.*?\n\};","const prior: Record<string, Club> = {};",p,flags=re.S)
    p=re.sub(r"const origin: Record<string, string> = \{.*?\n\};","const origin = seasonOrigin;",p,flags=re.S)
    open(out/'pool.ts','w').write(p)
    find=matcher(lots); real=[];miss=[]
    seen=set()
    for s in sold:
        l=find(s['name'])
        if not l: miss.append(s['name']); continue
        if l['name'] in seen: continue
        seen.add(l['name']); real.append({**s,'lot':l['name']})
        if norm(l['name'])!=norm(s['name']): print('  fuzzy',s['name'],'->',l['name'])
    json.dump({'sold':real,'unmatched':miss,'purses':purses},open(out/'real.json','w'),indent=0)
    names=[l['name'] for l in lots]+[p['name'] for t in TEAMS for p in squads[t]]
    json.dump(names,open(out/'names.json','w'))
    json.dump({'rel':{},'leaders':{}},open(out/'source.json','w'))
    json.dump({'rel':{n:TEAMS.index(t) for n,t in rel.items() if t in TEAMS}},open(out/'rel.json','w'))
    print(season,'lots',len(lots),'squads',sum(len(v) for v in squads.values()),'purse',sum(purses.values()),'real sold',len(real),'unmatched',miss,'unknown roles',len(unknown),unknown[:60])
W25=json.load(open(S+'build/wiki2025.json')); W26=json.load(open(S+'build/wiki2026.json')); ALT=json.load(open(S+'build/sold_alt.json'))
CODE={'CSK':'CSK','DC':'DC','GT':'GT','KKR':'KKR','LSG':'LSG','MI':'MI','PBKS':'PBKS','RCB':'RCB','RR':'RR','SRH':'SRH'}
# 2025 mega
L=json.load(open(S+'build/list2025.json'))
lots25=[dict(name=l['name'],country=l['country'],cap=l['cap'] or l['country']!='India',base=l['base'],code=l['code'],set=l['set'] if l['set']!=99 else 80) for l in L]
sq25={t:W25['retained'][t] for t in TEAMS}
pur25={t:12000-sum(p['salary'] for p in sq25[t]) for t in TEAMS}
build('2025mega',lots25,sq25,pur25,ALT['2025'],2024,'2024-11-23',{l['name']:l['prev'] for l in L})
# 2026 mini
lots26=[]
for r in csv.DictReader(open(R+'IPL_2026_Full_AuctionList_Authoritative.csv')):
    sc=r['Set_2026']; lots26.append(dict(name=r['Player'],country='India' if r['Category']=='Indian' else 'Overseas',cap=not sc.startswith('U') or r['Category']!='Indian',base=int(r['BasePrice_Lakh']),code=sc,set=int(r['Set'])))
sq26={t:W26['retained'][t] for t in TEAMS}
pur26={'KKR':6430,'CSK':4340,'SRH':2550,'LSG':2290,'DC':2180,'RCB':1640,'RR':1605,'GT':1290,'PBKS':1150,'MI':275}
u={}
for s in W26['sold']+ALT['2026']: u.setdefault(norm(s['name']),s)
build('2026mini',lots26,sq26,pur26,list(u.values()),2025,'2025-12-15',{})
