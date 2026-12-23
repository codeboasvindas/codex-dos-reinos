import json,re,numpy as np,cv2
from lugares import EX,N
G='/home/claude/codex-dos-reinos/public/mapa/elvilia.json';j=json.load(open(G));d=json.load(open('/home/claude/site/db.orig.json'))
R={int(r['id_reino']):r['nome'] for r in d['reinos']}
W,H=6616,3958;M={}
for n,t in j['territorios'].items():
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[np.array(re.findall(r'-?\d+\.?\d*',s),float).reshape(-1,2).astype(np.int32) for s in t['d'].split('M') if s.strip()],1);M[n]=m
riv=np.load('/home/claude/elv/driv.npy');land=np.load('/home/claude/elv/geo.npz')['land'];print(riv.shape,riv.dtype,riv.min(),land.max(),[int((land==v).sum()) for v in np.unique(land)][:4])
cid=[(v[0],v[1],k) for k,v in j['cidades'].items()]
g={int(x['id_geografia']):x for x in d['geografia']}
L=[]
for i,(t,x,y) in EX.items():L.append([i,int(g[i]['id_reino']),g[i]['nome'],t,x,y,None])
for k,v in N.items():
    for n,t,x,y,s in v:L.append([None,k,n,t,x,y,s])
nomes=[l[2] for l in L];assert len(set(nomes))==len(nomes)
def snap(x,y,r=70):
    a=riv[y-r:y+r,x-r:x+r].astype(np.float32);yy,xx=np.mgrid[-r:r,-r:r];c=a*4+np.hypot(xx,yy)*.25;q=np.unravel_index(c.argmin(),c.shape);return x-r+int(q[1]),y-r+int(q[0]),float(a[q])
for l in L:
    if l[3]=='Rio' and l[2]!='Ribeiro de Teodor':
        x,y,v=snap(l[4],l[5]);dd=np.hypot(x-l[4],y-l[5])
        if dd>45 or v>4:print('rio longe',l[2],(l[4],l[5]),(x,y),dd,v)
        l[4],l[5]=x,y
for i,l in enumerate(L):
    x,y=l[4],l[5];own=M[R[l[1]]][max(0,y-12):y+13,max(0,x-12):x+13].any()
    if not own and l[3]!='Costa':print('FORA',l[2],R[l[1]],(x,y),[n for n in M if M[n][y,x]])
    for m in L[:i]:
        e=np.hypot(x-m[4],y-m[5])
        if e<42:print('perto',l[2],m[2],round(e))
    for a,b,n in cid:
        if abs(x-a)<34 and abs(y-b)<34:print('sobre cidade',l[2],n)
from collections import Counter
for k in R:print(R[k],dict(Counter(l[3] for l in L if l[1]==k)))
json.dump(L,open('L.json','w'),ensure_ascii=False);print(len(L),'total',sum(len(v) for v in N.values()),'novos')
