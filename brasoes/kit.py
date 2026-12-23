import math,random
K='#14110f';OS='#ece6d3';OU='#cf9f3c';OE='#8a6420';PR='#cfd3d1';PE='#8b9493'
S='M110 60H690V430C690 640 560 770 400 850C240 770 110 640 110 430Z'
def pol(p):return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in p)+'Z'
def P(r,a,cx=400,cy=440):return(cx+r*math.sin(a),cy-r*math.cos(a))
def ramo(p0,p1,p2,p3,w0,w1,n=22):
    L,R=[],[]
    for i in range(n+1):
        t=i/n;u=1-t
        x=u**3*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t**3*p3[0];y=u**3*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t**3*p3[1]
        dx=3*u*u*(p1[0]-p0[0])+6*u*t*(p2[0]-p1[0])+3*t*t*(p3[0]-p2[0]);dy=3*u*u*(p1[1]-p0[1])+6*u*t*(p2[1]-p1[1])+3*t*t*(p3[1]-p2[1])
        l=math.hypot(dx,dy) or 1;w=(w0+(w1-w0)*t)/2
        L.append((x-dy/l*w,y+dx/l*w));R.append((x+dy/l*w,y-dx/l*w))
    return pol(L+R[::-1])
def peca(d,f,s=5,c=K):  # une vários caminhos com contorno único
    return f'<path d="{d}" fill="{c}" stroke="{c}" stroke-width="{s*2}" stroke-linejoin="round"/><path d="{d}" fill="{f}"/>'
def f(d,c,s=5,o=K):return f'<path d="{d}" fill="{c}" stroke="{o}" stroke-width="{s}" stroke-linejoin="round"/>'
def l(d,c=K,s=4):return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{s}" stroke-linecap="round" stroke-linejoin="round"/>'
def esp(x):return x+f'<g transform="matrix(-1 0 0 1 800 0)">{x}</g>'
def estrela(cx,cy,r,c=OU,n=5,q=.42,s=4):
    return f(pol([P(r if i%2==0 else r*q,i*math.pi/n,cx,cy) for i in range(2*n)]),c,s)+l(''.join(f'M{cx} {cy}L{P(r*.8,i*math.tau/n,cx,cy)[0]:.1f} {P(r*.8,i*math.tau/n,cx,cy)[1]:.1f}' for i in range(n)),OE if c==OU else PE,2.5)
def onda(y,a,c,h=26,per=145,x0=95,s=5):
    d=f'M{x0} {y}';x=x0;k=1
    while x<710:d+=f'q{per/4} {-a*k} {per/2} 0';x+=per/2;k=-k
    e=f'V{y+h}';b=x;k=-k
    while b>x0+1:e+=f'q{-per/4} {-a*k} {-per/2} 0';b-=per/2;k=-k
    return f(d+e+'Z',c,s)
def coroa(g):
    b='M262 34L240 -62L312 -20L344 -88L400 -28L456 -88L488 -20L560 -62L538 34Q400 58 262 34Z'
    o=f(b,OU,7)+l('M266 6Q400 30 534 6',OE,4)
    for x,y in((240,-68),(344,-94),(456,-94),(560,-68)):o+=f'<circle cx="{x}" cy="{y}" r="11" fill="{OS}" stroke="{K}" stroke-width="5"/>'
    o+=f(pol([(400,-66),(418,-42),(400,-14),(382,-42)]),g,5)
    for x,y in((310,24),(400,31),(490,24)):o+=f(pol([(x,y-10),(x+13,y),(x,y+10),(x-13,y)]),g,3)
    return o
def brasao(campo,corpo,lema,coroado=None,topo=''):
    fs=min(43,585/(max(1,len(lema))*.405))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {-120 if coroado else 20} 800 {1170 if coroado else 1030}"><defs><clipPath id="c"><path d="{S}"/></clipPath>
<style>/*F*/</style><pattern id="h" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 3.5H7" stroke="#fff" stroke-opacity=".1" stroke-width="1.6"/></pattern><path id="t" d="M100 946Q400 990 700 946"/></defs>
<path d="{S}" fill="{K}" stroke="{K}" stroke-width="34" stroke-linejoin="round"/><path d="{S}" fill="none" stroke="{OU}" stroke-width="20" stroke-linejoin="round"/>
<g clip-path="url(#c)">{campo}{corpo}{topo}<path d="M400 0H800V900H400Z" fill="#000" opacity=".1"/></g><path d="{S}" fill="none" stroke="{K}" stroke-width="5"/>
{coroa(coroado) if coroado else ''}
<g stroke="{K}" stroke-width="5" stroke-linejoin="round"><path d="M100 932L22 912L52 956L14 994Q80 1012 142 1012V945Z" fill="#b9ae90"/><path d="M700 932L778 912L748 956L786 994Q720 1012 658 1012V945Z" fill="#b9ae90"/><path d="M92 980L142 1012V984ZM708 980L658 1012V984Z" fill="#6f664e"/><path d="M92 902Q400 956 708 902V980Q400 1034 92 980Z" fill="{OS}"/></g>
<text font-family="Fell,'IM Fell English',serif" font-style="italic" font-size="{fs:.1f}" fill="{K}" text-anchor="middle"><textPath href="#t" startOffset="50%">{lema}</textPath></text></svg>'''
def campo(c,trama=True):return f'<rect width="800" height="900" fill="{c}"/>'+('<rect width="800" height="900" fill="url(#h)"/>' if trama else '')
def metade(a,b):return f'<rect width="400" height="900" fill="{a}"/><rect x="400" width="400" height="900" fill="{b}"/><rect width="800" height="900" fill="url(#h)"/>'

import base64,io,os,html
from fontTools.ttLib import TTFont
from fontTools import subset
def salvar(i,svg,lema):
    ft=TTFont('im-fell-english-latin-400-italic.woff2');o=subset.Options();o.flavor='woff2';o.layout_features=['*'];sb=subset.Subsetter(o);sb.populate(text=lema);sb.subset(ft);b=io.BytesIO();ft.flavor='woff2';ft.save(b)
    os.makedirs('out',exist_ok=True)
    open(f'out/{i}.svg','w').write(svg.replace('/*F*/',"@font-face{font-family:Fell;font-style:italic;src:url(data:font/woff2;base64,"+base64.b64encode(b.getvalue()).decode()+")}"))
def faixa(c,borda,simb):  # topo das vassalas
    return f(borda,c,6)+f'<path d="{borda}" fill="url(#h)"/>'+simb
def folha_prova(ids,nomes,arq,cols=4):
    import asyncio
    from playwright.async_api import async_playwright
    h='<style>@font-face{font-family:Fell;font-style:italic;src:url(im-fell-english-latin-400-italic.woff2)}body{margin:0;background:#e3e7dc;padding:36px 30px;width:%dpx;display:flex;flex-wrap:wrap;justify-content:center;gap:34px 26px}figure{margin:0;width:420px;text-align:center;font:italic 34px Fell}img{width:400px;display:block;margin:auto}</style>'%(446*cols)+''.join(f'<figure><img src="out/{i}.svg"><figcaption>{nomes[i]}</figcaption></figure>' for i in ids)
    open('folha.html','w').write(h)
    async def go():
        async with async_playwright() as p:
            b=await p.chromium.launch();g=await b.new_page(viewport=dict(width=446*cols+60,height=700));await g.goto('file://'+os.path.abspath('folha.html'));await g.wait_for_timeout(700);await g.screenshot(path=arq,full_page=True);await b.close()
    asyncio.run(go())
