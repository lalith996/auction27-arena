"""Fit next-season IPL impact on the two latest seasons of ball-by-ball data, using dated splits.

Impact rewards volume and rate: runs, strike rate above par, wickets, economy
below par, and death-over (overs 17-20) runs and wickets. The regression learns
how much the latest season counts against the one before.

Recent form also counts every men's T20 outside the IPL (internationals, other
franchise leagues, Syed Mushtaq Ali) in the 12 months before each IPL season.
Competition weights below are design parameters, not measured strengths.

Data: Cricsheet (cricsheet.org/downloads). ipl_json.zip unpacks into ipl_json/;
t20s, bbl, psl, cpl, sat, ilt, mlc, ntb, bpl, lpl, sma and hnd _json.zip unpack
into t20_json/<code>/."""
import collections as C, json, pathlib, re, numpy as np
root=pathlib.Path(__file__).resolve().parents[1]
dest=root/'apps/web/src/studio'
import sys
players=json.load(open(sys.argv[2]))
LAST=int(sys.argv[1])
data=C.defaultdict(lambda:C.defaultdict(lambda:np.zeros(10)))
for p in sorted((root/'ipl_json').glob('[0-9]*.json')):
 m=json.loads(p.read_text());yr=int(m['info']['dates'][0][:4])
 if yr<2014 or yr>LAST:continue
 for side in m['info']['players'].values():
  for n in side:data[yr][n][0]+=1
 for inn in m['innings']:
  if inn.get('super_over'):continue
  for over in inn['overs']:
   for b in over['deliveries']:
    bat=data[yr][b['batter']];bowl=data[yr][b['bowler']];extras=b.get('extras',{})
    bat[1]+=b['runs']['batter'];bat[2]+='wides' not in extras
    bat[3]+=int(b['runs']['batter']>=4)
    bowl[4]+=sum(w['kind'] in ['bowled','caught','caught and bowled','stumped','lbw','hit wicket'] for w in b.get('wickets',[]))
    bowl[5]+=b['runs']['batter']+extras.get('wides',0)+extras.get('noballs',0)
    bowl[6]+=int('wides' not in extras and 'noballs' not in extras)
    if over['over']>=16:
     bowl[7]+=1;bat[8]+=b['runs']['batter']
     bowl[9]+=sum(w['kind'] in ['bowled','caught','caught and bowled','stumped','lbw','hit wicket'] for w in b.get('wickets',[]))
ident={}
for p in (root/'ipl_json').glob('[0-9]*.json'):
 ident.update(json.loads(p.read_text())['info']['registry']['people'])
LEAGUE={'bbl':.85,'psl':.85,'sat':.9,'ilt':.8,'mlc':.8,'hnd':.8,'cpl':.75,'ntb':.75,'sma':.7,'bpl':.65,'lpl':.65}
FULL={'India','Australia','England','South Africa','New Zealand','Pakistan','Sri Lanka','West Indies','Afghanistan','Bangladesh','Ireland','Zimbabwe'}
LABEL={'t20s':'T20I','bbl':'BBL','psl':'PSL','sat':'SA20','ilt':'ILT20','mlc':'MLC','hnd':'Hundred','cpl':'CPL','ntb':'Blast','sma':'SMAT','bpl':'BPL','lpl':'LPL'}
form=C.defaultdict(lambda:C.defaultdict(lambda:np.zeros(10)))
raw_form=C.defaultdict(lambda:np.zeros(10));comps=C.defaultdict(set);alias_of={}
def window(date):
 # season Y form: 12 months before IPL Y starts (20 March)
 y=int(date[:4]);return y+1 if date[5:]>='03-20' else y
for comp in sorted(LEAGUE)+['t20s']:
 for p in (root/'t20_json'/comp).glob('[0-9]*.json'):
  m=json.loads(p.read_text());i=m['info']
  if i.get('gender')!='male':continue
  if comp=='t20s':wt=.95 if set(i['teams'])<=FULL else .5
  else:wt=LEAGUE[comp]
  Y=window(i['dates'][0])
  if Y<2015 or Y>LAST+1:continue
  if Y==LAST+1 and i['dates'][0]>sys.argv[5]:continue  # nothing after auction day
  reg=i['registry']['people'];seen=set()
  def acc(n,j,v):
   pid=reg.get(n,n);form[Y][pid][j]+=wt*v
   if Y==LAST+1:raw_form[pid][j]+=v;comps[pid].add(LABEL[comp]);alias_of.setdefault(n,pid)
  for side in i['players'].values():
   for n in side:acc(n,0,1)
  for inn in m['innings']:
   if inn.get('super_over'):continue
   for over in inn['overs']:
    for b in over['deliveries']:
     ex=b.get('extras',{});r=b['runs']['batter']
     wk=sum(w['kind'] in ['bowled','caught','caught and bowled','stumped','lbw','hit wicket'] for w in b.get('wickets',[]))
     acc(b['batter'],1,r);acc(b['batter'],2,'wides' not in ex);acc(b['batter'],3,int(r>=4))
     acc(b['bowler'],4,wk);acc(b['bowler'],5,r+ex.get('wides',0)+ex.get('noballs',0))
     acc(b['bowler'],6,int('wides' not in ex and 'noballs' not in ex))
     if over['over']>=16:acc(b['bowler'],7,1);acc(b['batter'],8,r);acc(b['bowler'],9,wk)
def recent(Y,k):
 f=form[Y][ident.get(k,k)]
 # rate only: a games-played term would punish busy league players, since
 # players who skip the next IPL score zero there
 return [impact(f)/(f[0]+4)]
def feats(y,k):
 a=data[y][k];b=data[y-1][k]
 return [1,*a,*b,(a[1]+135)/(a[2]+100),(a[5]+90)/(a[6]+60),*recent(y+1,k)]
def impact(b):
 # par: strike rate 135, economy 8.6 an over
 return b[1]+0.5*(b[1]-1.35*b[2])+21*b[4]+0.5*(b[6]*8.6/6-b[5])+0.3*b[8]+6*b[9]
def rows(lo,hi):
 X=[];Y=[]
 for y in range(lo,hi):
  for k,a in list(data[y].items()):
   if not a[0]:continue
   X.append(feats(y,k));Y.append(impact(data[y+1].get(k,np.zeros(10))))
  # newcomers and returners: no IPL last season, rated on outside form
  for k,b in list(data[y+1].items()):
   if b[0] and not data[y][k][0]:X.append(feats(y,k));Y.append(impact(b))
 return np.array(X),np.array(Y)
def fit(x,y):
 scale=x.std(0);scale[scale==0]=1
 return np.linalg.solve((x/scale).T@(x/scale)+np.eye(x.shape[1])*24,(x/scale).T@y)/scale
x,y=rows(2015,LAST-1);tx,ty=rows(LAST-1,LAST);w=fit(x,y)
print(f'{LAST} holdout',len(ty),'MAE',round(np.abs(tx@w-ty).mean(),2),'prior mean baseline',round(np.abs(y.mean()-ty).mean(),2))
x,y=rows(2015,LAST);w=fit(x,y)
print('weight latest vs prior season runs',round(w[2],3),round(w[12],3),'wickets',round(w[5],3),round(w[15],3))
print('weight recent all-T20 impact rate',round(w[-1],3))
years=range(LAST-2,LAST+1)
keys=set().union(*(set(data[y]) for y in years))|set(alias_of)
def norm(n):return re.sub('[^a-z]','',n.lower())
aliases={'Bhuvneshwar Kumar':'B Kumar','Virat Kohli':'V Kohli','Mohammed Shami':'Mohammed Shami','Mohammad Siraj':'Mohammed Siraj','Jasprit Bumrah':'JJ Bumrah','Nicholas Pooran':'N Pooran','Ravindra Jadeja':'RA Jadeja','MS Dhoni':'MS Dhoni','Rohit Sharma':'RG Sharma','Rishabh Pant':'RR Pant','Krunal Pandya':'KH Pandya','Hardik Pandya':'HH Pandya','Sanju Samson':'SV Samson','Varun Chakaravarthy':'CV Varun','KL Rahul':'KL Rahul','Kuldeep Yadav':'Kuldeep Yadav','Washington Sundar':'Washington Sundar','Rashid Khan':'Rashid Khan','Suryakumar Yadav':'SA Yadav','Sai Sudharsan':'B Sai Sudharsan','Yashasvi Jaiswal':'YBK Jaiswal','Yuzvendra Chahal':'YS Chahal','Trent Boult':'TA Boult','Phil Salt':'PD Salt','Mitchell Santner':'MJ Santner','Jofra Archer':'JC Archer','Shivam Dube':'S Dube','Tilak Varma':'NT Tilak Varma','Devdutt Padikkal':'D Padikkal','Rasikh Dar':'Rasikh Salam','Ruturaj Gaikwad':'RD Gaikwad','Rinku Singh':'RK Singh','Rahul Chahar':'RD Chahar','Vaibhav Sooryavanshi':'V Suryavanshi','Theo van Woerkom':'','Quinton de Kock':'Q de Kock','Will Jacks':'WG Jacks','Pat Cummins':'PJ Cummins','Venkatesh Iyer':'VR Iyer','Shreyas Iyer':'SS Iyer','Mahipal Lomror':'MK Lomror','Abishek Porel':'Abishek Porel','Lungisani Ngidi':'L Ngidi','Matt Henry':'MJ Henry','Mujeeb Ur Rahman':'Mujeeb Ur Rahman','Avesh Khan':'Avesh Khan','Abhishek Sharma':'Abhishek Sharma','Travis Head':'TM Head','Deepak Chahar':'DL Chahar'}
aliases.update({'Cameron Green':'C Green','Karun Nair':'KK Nair','Shubham Dubey':'SB Dubey','Sandeep Sharma':'Sandeep Sharma','Axar Patel':'AR Patel','Nitish Kumar Reddy':'K Nitish Kumar Reddy','Shubman Gill':'Shubman Gill','Abhishek Sharma':'Abhishek Sharma','Shashank Singh':'Shashank Singh','Nitish Rana':'N Rana','Mukesh Kumar':'Mukesh Kumar','Mukesh Choudhary':'Mukesh Choudhary','Ravi Bishnoi':'Ravi Bishnoi','Jitesh Sharma':'JM Sharma','Prabhsimran Singh':'Prabhsimran Singh','Yash Thakur':'Yash Thakur','Khaleel Ahmed':'KK Ahmed','Mohsin Khan':'Mohsin Khan','Arshdeep Singh':'Arshdeep Singh','Arjun Tendulkar':'AS Tendulkar','Harshal Patel':'HV Patel','Harshit Rana':'Harshit Rana','Mayank Yadav':'Mayank Yadav','Shahbaz Ahmed':'Shahbaz Ahmed','Kartik Tyagi':'Kartik Tyagi','Shubman Gill':'Shubman Gill','Aman Khan':'Aman Hakim Khan','Aakash Madhwal':'Akash Madhwal','Kumar Kushagra':'K Kushagra','Varun Chakaravarthy':'CV Varun'})
hist={}
for n in players:
 matches=[k for k in keys if norm(k)==norm(n) or (k[0]==n[0] and norm(k.split()[-1])==norm(n.split()[-1]) and len(k.split()[0])<=3 and n.split()[-1] not in ['Kumar','Singh','Khan','Yadav','Sharma','Ahmed','Patel','Choudhary','Yadav','Rana','Shah','Gill','Malik','Mishra','Reddy','Rahul'])]
 k=aliases.get(n)
 if k not in keys:k=matches[0] if len(matches)==1 else None
 if not k or not (any(data[r][k][0] for r in years) or raw_form[alias_of.get(k,ident.get(k,k))][0]):continue
 a=sum(data[r][k] for r in years)[:8]
 f=data[LAST][k]
 # [name, 3-season totals x8, projected impact, latest season: matches, runs, balls, wickets, conceded, balls bowled]
 pid=ident.get(k) or alias_of.get(k,k);r=raw_form[pid]
 if not ident.get(k):form[LAST+1][k]=form[LAST+1][pid]
 # then: all-T20 form outside the IPL since 20 March {LAST}: matches, runs, balls, wickets, conceded, balls bowled, competitions
 hist[n]=[k,*map(int,a),round(max(0,np.dot(w,feats(LAST,k)))),*map(int,[f[0],f[1],f[2],f[4],f[5],f[6]]),*map(int,[r[0],r[1],r[2],r[4],r[5],r[6]]),' '.join(sorted(comps[pid]))]
for k in keys:
 dup=[a for a,b in hist.items() if b[0]==k]
 if len(dup)>1:
  print('ambiguous',k,dup)
  for n in dup:
   if aliases.get(n)!=k:hist.pop(n)
print('fit',len(y),'player seasons. Matched',len(hist))
print(', '.join(n+'='+v[0] for n,v in hist.items() if norm(n)!=norm(v[0]) and n not in aliases))
pathlib.Path(sys.argv[3]).write_text(json.dumps(hist,indent=1,sort_keys=True))
# season leaders: top 10 run scorers and wicket takers in IPL {LAST}
lead={}
for k,v in sorted(data[LAST].items(),key=lambda kv:-kv[1][1])[:10]: lead[k]=[0,int(v[1]),round(100*v[1]/max(1,v[2]),2)]
for k,v in sorted(data[LAST].items(),key=lambda kv:-kv[1][4])[:10]: lead.setdefault(k,[1,int(v[4]),round(6*v[5]/max(1,v[6]),2)])
inv={v[0]:n for n,v in hist.items()}
pathlib.Path(sys.argv[4]).write_text(json.dumps({inv[k]:v for k,v in lead.items() if k in inv}))
