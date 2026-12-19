import json,statistics as st,math,sys,collections as C
import os; S=os.environ.get('BACKTEST_WORK','./work').rstrip('/')+'/'
def q(v,p):
    v=sorted(v); return v[min(len(v)-1,int(p*(len(v)-1)))] if v else 0
def spearman(a,b):
    def rk(v):
        o=sorted(range(len(v)),key=lambda i:v[i]); r=[0]*len(v)
        i=0
        while i<len(o):
            j=i
            while j+1<len(o) and v[o[j+1]]==v[o[i]]: j+=1
            for k in range(i,j+1): r[o[k]]=(i+j)/2
            i=j+1
        return r
    ra,rb=rk(a),rk(b); n=len(a); ma,mb=sum(ra)/n,sum(rb)/n
    cov=sum((x-ma)*(y-mb) for x,y in zip(ra,rb)); return cov/math.sqrt(sum((x-ma)**2 for x in ra)*sum((y-mb)**2 for y in rb))
out={}
import re
def meta(season):
    t=open(S+f'packs/{season}/season.ts').read()
    m={}
    for _,_,code,n,ctry,role,status,base in re.findall(r'\[(\d+),\s*(\d+),\s*"([^"]*)",\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)",\s*(\d+)\]',t):
        m[n]=dict(role=role,seg='Overseas' if ctry!='India' else ('Capped Indian' if status=='Capped' else 'Uncapped Indian'))
    return m
for season in (sys.argv[1:] or ['2027mini','2026mini','2025mega']):
    real=json.load(open(S+f'packs/{season}/real.json'))
    meta_=meta(season); hist=json.load(open(S+f'packs/{season}/history.json'))
    rs={s['lot']:s for s in real['sold']}
    for model in ['cur','need']:
        d=json.load(open(S+f'results/{season}_{model}.json'))
        purse=sum(d['purse'].values()); runs=d['runs']; R=len(runs)
        lots={l['name']:l for l in d['lots']}
        price=C.defaultdict(list); buyer=C.defaultdict(C.Counter)
        spend=[];nsold=[];top=[];top5share=[];teamspend=C.defaultdict(list);short=[]
        for r in runs:
            sp=sum(x[2] for x in r['sold']); spend.append(sp); nsold.append(len(r['sold']))
            ps=sorted((x[2] for x in r['sold']),reverse=True); top.append(ps[0] if ps else 0); top5share.append(sum(ps[:5])/max(1,sp))
            for n,t,p in r['sold']: price[n].append(p); buyer[n][t]+=1
            for t in d['purse']: teamspend[t].append(sum(x[2] for x in r['sold'] if x[1]==t))
            short.append(sum(1 for t,s in r['size'].items() if s<18))
        realsp=sum(s['price'] for s in real['sold']); rps=sorted((s['price'] for s in real['sold']),reverse=True)
        M={}
        M['real_spend_cr']=realsp/100; M['sim_spend_cr_median']=st.median(spend)/100; M['sim_spend_cr_p10_p90']=(q(spend,.1)/100,q(spend,.9)/100); M['purse_cr']=purse/100
        M['real_sold']=len(real['sold']); M['sim_sold_median']=st.median(nsold)
        M['real_max_cr']=rps[0]/100; M['sim_max_cr_median']=st.median(top)/100; M['sim_max_cr_p90']=q(top,.9)/100
        M['real_top5_share']=sum(rps[:5])/realsp; M['sim_top5_share']=st.median(top5share)
        M['real_top10_avg_cr']=sum(rps[:10])/1000; 
        simtop10=[sum(sorted((x[2] for x in r['sold']),reverse=True)[:10])/10 for r in runs]; M['sim_top10_avg_cr']=st.median(simtop10)/100
        M['real_buys_over_10cr']=sum(p>=1000 for p in rps); M['sim_buys_over_10cr_median']=st.median([sum(x[2]>=1000 for x in r['sold']) for r in runs])
        M['real_buys_at_base_pct']=sum(s['price']==lots.get(s['lot'],{}).get('base',-1) for s in real['sold'])/len(real['sold'])
        M['sim_buys_at_base_pct']=st.median([sum(x[2]==lots[x[0]]['base'] for x in r['sold'])/max(1,len(r['sold'])) for r in runs])
        M['teams_under18_per_run']=st.mean(short)
        # per real-sold player
        rows=[]
        for n,s in rs.items():
            v=price.get(n,[]); psold=len(v)/R
            med=st.median(v) if v else 0
            rows.append(dict(name=n,team=s['team'],real=s['price'],psold=psold,med=med,p10=q(v,.1),p90=q(v,.9),q=lots[n]['q'] if n in lots else None,base=lots[n]['base'] if n in lots else None,topbuyer=buyer[n].most_common(1)[0][0] if buyer[n] else None))
        expect=[r['med'] if r['psold']>=.5 else 0 for r in rows]
        M['spearman_sim_vs_real']=spearman(expect,[r['real'] for r in rows])
        M['spearman_rating_vs_real']=spearman([r['q'] or 0 for r in rows],[r['real'] for r in rows])
        inb=[r for r in rows if r['psold']>0 and r['p10']<=r['real']<=r['p90']]
        M['real_price_inside_sim_p10_p90_pct']=len(inb)/len(rows)
        w2=[r for r in rows if r['med']>0 and 0.5<=r['real']/r['med']<=2]; M['within_2x_pct']=len(w2)/len(rows)
        M['real_sold_but_sim_mostly_unsold']=sum(r['psold']<.5 for r in rows)
        M['median_abs_log2_error']=st.median([abs(math.log2(max(r['real'],1)/max(r['med'],1))) for r in rows])
        M['same_team_as_sim_modal_buyer_pct']=sum(r['topbuyer']==r['team'] for r in rows)/len(rows)
        under=sorted(rows,key=lambda r:-(r['real']-r['med']))[:8]
        over=sorted(rows,key=lambda r:-(r['med']-r['real']))[:6]
        # real unsold / not in real sold, but sim sells high
        ghost=sorted(((n,st.median(v),len(v)/R) for n,v in price.items() if n not in rs and len(v)/R>=.5),key=lambda x:-x[1])[:6]
        M['under']=[(r['name'],r['real']/100,r['med']/100,round(r['q'] or 0,2)) for r in under]
        M['over']=[(r['name'],r['real']/100,r['med']/100,round(r['q'] or 0,2)) for r in over]
        M['sim_sells_real_unsold']=[(n,m/100,round(p,2)) for n,m,p in ghost]
        M['team_spend_corr']=spearman([st.median(teamspend[t]) for t in d['purse']],[sum(s['price'] for s in real['sold'] if s['team']==t) for t in d['purse']])
        M['team']={t:(sum(s['price'] for s in real['sold'] if s['team']==t)/100,st.median(teamspend[t])/100,d['purse'][t]/100) for t in d['purse']}
        sc=C.defaultdict(list)
        for r in runs: sc[r['scen']].append((sum(x[2] for x in r['sold']),max([x[2] for x in r['sold']] or [0])))
        M['scen']={k:(round(st.median([a for a,b in v])/100,1),round(st.median([b for a,b in v])/100,2),len(v)) for k,v in sc.items()}
        M['runs']=R
        hr=[r for r in rows if r['name'] in hist]; nr=[r for r in rows if r['name'] not in hist]
        M['rating_vs_real_with_history']=(len(hr),spearman([r['q'] for r in hr],[r['real'] for r in hr]) if len(hr)>3 else None)
        M['rating_vs_real_no_history']=(len(nr),spearman([r['q'] for r in nr],[r['real'] for r in nr]) if len(nr)>3 else None)
        M['big_real_buys_no_ipl_history']=[(r['name'],r['real']/100,r['med']/100,round(r['q'],2)) for r in sorted(nr,key=lambda r:-r['real'])[:5]]
        def segshare(pairs):
            tot=sum(p for _,p in pairs) or 1; a=C.Counter(); b=C.Counter()
            for n,p in pairs:
                mm=meta_.get(n,{}); a[mm.get('seg','?')]+=p; b['Pacer' if mm.get('role')=='Pacer' else 'Other']+=p
            return {k:round(v/tot,3) for k,v in (a+b).items()}
        realseg=segshare([(s['lot'],s['price']) for s in real['sold']])
        simseg=C.defaultdict(list)
        for r in runs:
            for k,v in segshare([(x[0],x[2]) for x in r['sold']]).items(): simseg[k].append(v)
        M['spend_share_real']=realseg; M['spend_share_sim']={k:round(st.median(v),3) for k,v in simseg.items()}
        # squads left short while lots stayed unsold and cash remained
        stuck=0
        for r in runs:
            soldn={x[0] for x in r['sold']}; unsold=[n for n in lots if n not in soldn]
            stuck+=sum(1 for t,sz in r['size'].items() if sz<18 and r['left'][t]>=30*(18-sz) and unsold)
        M['teams_short_with_cash_and_unsold_lots_per_run']=stuck/R
        M['real_spend_over_purse']=realsp/purse
        M['sim_spend_over_purse']=st.median(spend)/purse
        out[f'{season}_{model}']=M
json.dump(out,open(S+'results/summary.json','w'),indent=1)
for k,M in out.items():
    print('\n=====',k)
    for kk,v in M.items():
        if kk in('team','scen','under','over','sim_sells_real_unsold','big_real_buys_no_ipl_history','spend_share_real','spend_share_sim'): print(kk); [print('   ',x) for x in (v.items() if isinstance(v,dict) else v)]
        else: print(kk, round(v,3) if isinstance(v,float) else v)
