import json,math,numpy as np,cv2,sys,copy,pickle
from PIL import Image,ImageDraw,ImageFont
sys.path.insert(0,'/home/claude')
import gv
A=np.load('A1.npy');H,W=A.shape[:2];L=json.load(open('L.json'));G='/home/claude/codex-dos-reinos/public/mapa/elvilia.json';geo=json.load(open(G))
r,_=gv.load('/home/claude/elv/new.bin');ls=r['labels'].v
escritos={l['text'].v for l in ls}
FX={}
def F(s):return FX.setdefault(s,ImageFont.truetype('fell.ttf',s))
LX=ImageFont.truetype('lan.ttf',15)
# custo: textos pesam muito, símbolos e rios pesam pouco
g=cv2.cvtColor(A,cv2.COLOR_BGR2GRAY).astype(np.float32);det=np.abs(g-cv2.GaussianBlur(g,(0,0),6));C=np.clip(det-9,0,40)/40
T=np.zeros((H,W),np.float32)
for l in ls:
    t=l['text'].v
    if t=='Floresta da Onça':continue
    s=l['size'].v;x,y=l['position'].v;fo=ImageFont.truetype('lan.ttf' if l['font'].v=='Lancelot' else 'fell.ttf',s);b=fo.getbbox(t);w,h=(b[2]-b[0])/2+4,(b[3]-b[1])/2+3
    q=cv2.boxPoints(((x,y),(2*w,2*h),l['rotation'].v));peso=.35 if l['color'].v[3]<.6 else 1
    if abs(l['curve'].v)>.05:q=cv2.boxPoints(((x,y),(2*w,2*h+abs(l['curve'].v)*w*.7),l['rotation'].v))
    m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[q.astype(np.int32)],1);T[m>0]=np.maximum(T[m>0],peso)
for n,v in geo['cidades'].items():
    R=46 if v[2]=='C' else 24;T[v[1]-R:v[1]+R,v[0]-R:v[0]+R]=1
land=np.load('/home/claude/elv/geo.npz')['land'];K=1.7*C+3*T+.5*(land==0)
I=lambda M:cv2.integral(M.astype(np.float32),sdepth=cv2.CV_64F)
driv=np.load('/home/claude/elv/driv.npy')
def custo(x,y,w,h,a):
    if a==0:
        s=K[int(y-h):int(y+h)+1,int(x-w):int(x+w)+1]
    else:
        M=cv2.getRotationMatrix2D((x,y),a,1);M[0,2]+=w-x;M[1,2]+=h-y;s=cv2.warpAffine(K,M,(int(2*w)+1,int(2*h)+1),flags=cv2.INTER_NEAREST)
    return float(s.mean()) if s.size else 9
COR={'Rio':(.10,.24,.32),'Lago':(.10,.24,.32),'Costa':(.13,.24,.30),'Floresta':(.13,.24,.10),'Planície':(.40,.26,.08),'Jardim':(.42,.14,.24),'Montanha':(.27,.17,.09),'Caverna':(.20,.13,.08),'Marco':(.40,.26,.08)}
ANT={'Veia Negra','Monte Monsant','Cavernas de Nymoon','Vertente de Syrio','Vau de Lordello','Vau de Quebra Maré','Nascente do Rio dos Mercantes','Encostas de Éllenia','Alto de Highnest'}
novos=[l for l in L if (l[0] is None or l[2] in ANT) and l[2] not in escritos]
sai=[]
def poe(txt,x,y,s,cand,tipo,alpha=.62):
    b=F(s).getbbox(txt);w,h=(b[2]-b[0])/2,(b[3]-b[1])/2;best=None
    for cx,cy,a,p in cand(w,h):
        if not(60+w<cx<W-60-w and 60<cy<H-60):continue
        c=custo(cx,cy,w+5,h+4,-a)+p
        if best is None or c<best[0]:best=(c,cx,cy,a)
    c,cx,cy,a=best;q=cv2.boxPoints(((cx,cy),(2*w+6,2*h+4),a));m=np.zeros((H,W),np.uint8);cv2.fillPoly(m,[q.astype(np.int32)],1);K[m>0]+=3
    sai.append((txt,cx,cy,s,a,tipo,alpha,c))
# Floresta da Onça no lugar certo, no mesmo estilo dos outros nomes
onca=lambda w,h:[(x,y,0,.0006*math.hypot(x-5060,y-1060)) for x in range(4950,5260,6) for y in range(955,1250,4)]
poe('Floresta da Onça',5050,1040,22,onca,'onca',1.)
for i,rei,n,t,x,y,d in sorted(novos,key=lambda l:l[3]!='Rio'):
    if t=='Rio' and 'Vau' not in n and 'Nascente' not in n:
        rr=60;sb=driv[y-rr:y+rr,x-rr:x+rr];yy,xx=np.nonzero(sb<1.5);k=np.hypot(xx-rr,yy-rr)<55
        def cand(w,h,x=x,y=y,xx=xx[k],yy=yy[k]):
            o=[]
            if len(xx)>8:
                p=np.c_[xx,yy].astype(float);u=np.linalg.svd(p-p.mean(0),full_matrices=False)[2][0];a=math.degrees(math.atan2(u[1],u[0]));a=(a+90)%180-90
                for s in(-1,1):
                    for e in range(-40,41,8):
                        for df in(h+5,h+9,h+14):
                            ra=math.radians(a);o.append((x+e*math.cos(ra)-s*df*math.sin(ra),y+e*math.sin(ra)+s*df*math.cos(ra),a,.02+abs(e)*.0012+(df-h)*.002))
            return o+geral(w,h,x,y,.12)
    else:cand=lambda w,h,x=x,y=y:geral(w,h,x,y)
    def geral(w,h,x,y,extra=0):
        o=[]
        for dy in range(-88,89,3):
            for dx in range(-int(w)-64,int(w)+65,6):
                if abs(dx)<w+9 and abs(dy)<h+8:continue
                fx,fy=max(0,abs(dx)-w),max(0,abs(dy)-h);o.append((x+dx,y+dy,0,extra+.0038*math.hypot(fx,fy)+.0008*abs(dx)))
        return o
    poe(n,x,y,14 if len(n)<24 else 13,cand,t)
json.dump(sai,open('sai.json','w'),ensure_ascii=False)
print(len(sai),'piores',[(s[0],round(s[-1],2)) for s in sorted(sai,key=lambda s:-s[-1])[:14]])
# --- desenha, com 4x de suavização
out=A.copy()
for txt,cx,cy,s,a,t,al,c in sai:
    Z=4;b=ImageFont.truetype('fell.ttf',s*Z).getbbox(txt);w,h=b[2]-b[0]+40*Z//2,b[3]-b[1]+40*Z//2
    im=Image.new('L',(w,h),0);d=ImageDraw.Draw(im);p=(w/2-(b[0]+b[2])/2,h/2-(b[1]+b[3])/2);fo=ImageFont.truetype('fell.ttf',s*Z)
    d.text(p,txt,font=fo,fill=255);fx=np.array(im);im2=Image.new('L',(w,h),0);ImageDraw.Draw(im2).text(p,txt,font=fo,fill=255,stroke_width=(3 if t=='onca' else 2)*Z);hal=np.array(im2)
    R=int(math.hypot(w,h)/Z/2)+4;x0,y0=int(cx)-R,int(cy)-R;M=cv2.getRotationMatrix2D((w/2,h/2),-a,1/Z);M[0,2]+=cx-x0-w/2;M[1,2]+=cy-y0-h/2
    q=lambda m:cv2.warpAffine(cv2.GaussianBlur(m,(0,0),1.6),M,(2*R,2*R),flags=cv2.INTER_LINEAR).astype(np.float32)[...,None]/255
    co=(.13,.24,.10) if t=='onca' else COR[t];ho,ha=((.93,.88,.74),.80) if t=='onca' else ((.93,.90,.78),.30 if c<.3 else .5)
    S=out[y0:y0+2*R,x0:x0+2*R].astype(np.float32)
    for m,cc,aa in((q(hal),ho,ha),(q(fx),co,al)):S=S*(1-m*aa)+np.float32(cc[::-1])*255*m*aa
    out[y0:y0+2*R,x0:x0+2*R]=np.clip(S,0,255)
np.save('out.npy',out)
for k,(a,b,c,d) in enumerate([(4500,820,5700,1520),(2050,780,3150,1500),(3700,1500,4800,2280),(2600,2250,3950,3000),(3950,2250,5000,3150),(880,1500,1900,2780),(2350,1300,3750,2250),(5150,1100,6250,2100),(3400,600,4500,1300)]):cv2.imwrite(f'v{k}.jpg',cv2.resize(out[b:d,a:c],None,fx=1.5,fy=1.5,interpolation=cv2.INTER_CUBIC))

cv2.imwrite('final.png',out)
# mesmo resultado no arquivo editável
base=next(l for l in ls if l['text'].v=='Oásis do Dormidor')
def novo(txt,x,y,s,a,cor,o,oc):
    l=copy.deepcopy(base);l['text'].v=txt;l['position'].v=(float(x),float(y));l['size'].v=int(s);l['rotation'].v=float(a);l['curve'].v=0.;l['color'].v=cor;l['outline_size'].v=o;l['outline_color'].v=oc;return l
for txt,cx,cy,sz,a,t,al,c in sai:
    if t=='onca':
        l=next(q for q in ls if q['text'].v==txt);l['position'].v=(float(cx),float(cy))
    else:ls.append(novo(txt,cx,cy,sz,a,COR[t]+(al,),2,(.93,.90,.78,.30)))
print('rotulos',len(ls));open('lug.bin','wb').write(gv.dump(r))
