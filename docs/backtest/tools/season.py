import re,json,csv,collections as C
import os; R=os.environ.get('REPO_ROOT','.').rstrip('/')+'/'
norm=lambda s:re.sub('[^a-z]','',s.lower())
SETROLE={'BA':'Batter','AL':'All-rounder','WK':'Keeper','FA':'Pacer','SP':'Spinner'}
role={};cap={}
def put(n,r,c=None,force=False):
    k=norm(n)
    if r and (force or k not in role): role[k]=r
    if c is not None and k not in cap: cap[k]=c
# season2027 lots and squads
s27=open(R+'services/auction-manager/src/season2027.ts').read()
for _,_,code,n,ctry,r,st,_ in re.findall(r'\[(\d+),(\d+),"([^"]+)","([^"]+)","([^"]+)","([^"]+)","([^"]+)",(\d+)\]',s27): put(n,r,st=='Capped' or ctry!='India')
pool=open(R+'apps/web/src/studio/pool.ts').read()
tags=dict(re.findall(r"\n  ([A-Z]+): '([BKAPSbkaps ]+)',",pool))
for t,block in re.findall(r"\n  ([A-Z]+): \{\n    purse: \d+,\n    name: '[^']+',\n    squad: \[(.*?)\]",s27,re.S):
    names=re.findall(r"'([^']+)'",block); codes=tags[t].replace(' ','')
    for n,c in zip(names,codes): put(n.rstrip('*'),['Batter','Keeper','All-rounder','Pacer','Spinner']['BKAPS'.index(c.upper())],c.isupper())
# 2026 list
for r in csv.DictReader(open(R+'IPL_2026_Full_AuctionList_Authoritative.csv')):
    sc=r['Set_2026']; u=sc.startswith('U'); put(r['Player'],SETROLE.get(sc.lstrip('U')[:2]),(not u) or r['Category']!='Indian',force=True)
# 2025 list
L25=[]
for r in csv.reader(open('raw/m25_list.csv'),delimiter='\t'):
    if not r[0].strip().isdigit(): continue
    sr,setno,sc,n,ctry,prev,cu,base=[x.strip() for x in r]
    L25.append(dict(name=n,country=ctry,prev=prev,cap=cu!='Uncapped',base=round(float(base)*100),code=sc,set=int(setno) if setno.isdigit() else 99))
    if sc[:2] in SETROLE or sc[1:3] in SETROLE: put(n,SETROLE.get(sc.lstrip('U')[:2]),cu!='Uncapped',force=True)
# wiki sold (set captions)
for y in ('2025','2026'):
    for s in json.load(open(f'build/wiki{y}.json'))['sold']:
        r={'Batter':'Batter','All-rounder':'All-rounder','Wicket-keeper':'Keeper','Wicketkeeper':'Keeper'}.get(s['role'])
        st=s['set'].lower()
        if not r: r='Spinner' if 'spin' in st else 'Pacer' if 'fast' in st else 'Keeper' if 'keeper' in st else 'All-rounder' if 'all-round' in st else 'Batter' if 'batter' in st else ('Pacer' if s['role']=='Bowler' else None)
        put(s['name'],r,s['cat']!='Uncapped' if s['cat'] else None)
MANUAL={'Virat Kohli':'Batter','Rohit Sharma':'Batter','Jasprit Bumrah':'Pacer','Suryakumar Yadav':'Batter','Hardik Pandya':'All-rounder','Tilak Varma':'Batter','Ruturaj Gaikwad':'Batter','Ravindra Jadeja':'All-rounder','Matheesha Pathirana':'Pacer','Shivam Dube':'All-rounder','MS Dhoni':'Keeper','Axar Patel':'All-rounder','Kuldeep Yadav':'Spinner','Tristan Stubbs':'Batter','Abishek Porel':'Keeper','Rashid Khan':'Spinner','Shubman Gill':'Batter','Sai Sudharsan':'Batter','Rahul Tewatia':'All-rounder','Shahrukh Khan':'Batter','Rinku Singh':'Batter','Varun Chakaravarthy':'Spinner','Varun Chakravarthy':'Spinner','Sunil Narine':'Spinner','Andre Russell':'All-rounder','Harshit Rana':'Pacer','Ramandeep Singh':'All-rounder','Nicholas Pooran':'Keeper','Ravi Bishnoi':'Spinner','Mayank Yadav':'Pacer','Mohsin Khan':'Pacer','Ayush Badoni':'Batter','Shashank Singh':'Batter','Prabhsimran Singh':'Keeper','Sanju Samson':'Keeper','Yashasvi Jaiswal':'Batter','Riyan Parag':'All-rounder','Dhruv Jurel':'Keeper','Shimron Hetmyer':'Batter','Sandeep Sharma':'Pacer','Rajat Patidar':'Batter','Yash Dayal':'Pacer','Heinrich Klaasen':'Keeper','Pat Cummins':'Pacer','Abhishek Sharma':'All-rounder','Travis Head':'Batter','Nitish Kumar Reddy':'All-rounder'}
for n,r in MANUAL.items(): put(n,r,True)
json.dump({'role':role,'cap':cap},open('build/roles.json','w'))
print('role dict',len(role)); json.dump(L25,open('build/list2025.json','w'))
print('2025 list',len(L25))
