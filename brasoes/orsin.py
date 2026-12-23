from pecas import *
B={};L={}
con=lambda x,y,s=1,c=OS:g(x,y,s,f('M0 36L-14 26C-46 14 -56 -16 -44 -34C-30 -54 30 -54 44 -34C56 -16 46 14 14 26Z',c,5)+l('M0 26V-44M-6 24L-22 -42M6 24L22 -42M-10 20L-40 -28M10 20L40 -28','#b98a65',3.5)+f('M-16 30H16V42H-16Z',c,4))
w='M95 50H705V200';x=705
for i in range(5):w+='q-30.5 44 -61 0t-61 0';x-=122
T=faixa('#0f6370',w+'Z',''.join(con(x,126) for x in(230,400,570)))
def H(i,c,corpo,lema,trama=True):L[i]=lema;B[i]=brasao(campo(c,trama),corpo,lema,None,T)
H(76,'#1b2740',f('M80 760C180 700 300 680 420 700L520 900H80Z','#4a4f55',7)+farol(300,700,.86,False,OS,'#0f6370')+estrela(300,330,60,OU,8,.36,5)+estrela(560,360,88,OS,8,.3,6)+onda(740,22,'#2f86b5',200),'A estrela guia a costa.')
alg=l('M400 420C380 360 430 330 400 270M340 430C300 380 330 340 290 300M460 430C500 380 470 340 510 300',K,26)+l('M400 420C380 360 430 330 400 270M340 430C300 380 330 340 290 300M460 430C500 380 470 340 510 300','#4f9a4a',15)
mor=alg+f'<g transform="rotate(34 470 430)">'+f('M452 200H488L494 470H446Z',OS,6)+circ(470,196,26,OS,6)+'</g>'+f('M230 430H570C570 560 520 630 460 660V700H510V740H290V700H340V660C280 630 230 560 230 430Z','#cfd8dc',8)+f('M214 410H586V446H214Z',OS,7)+l('M270 540q20 -24 40 0t40 0t40 0t40 0t40 0t40 0','#0f6370',9)
H(77,'#a8483a',mor,'O mar cura quem volta.')
H(78,'#d9a45a',f('M80 860V620L200 380L280 520L330 470C240 600 260 720 400 740C540 720 560 600 470 470L520 520L600 380L720 620V860Z','#6f6257',8)+f('M200 380L236 450L206 440L180 480L160 460Z',OS,4)+f('M600 380L564 450L594 440L620 480L640 460Z',OS,4)+f('M80 780C240 740 560 740 720 780V900H80Z','#0f6370',6)+f('M290 640C330 620 470 620 510 640C520 720 470 744 400 748C330 744 280 720 290 640Z','#2f86b5',6)+navio(400,672,.62)+onda(700,10,OS,10,60,300),'A montanha guarda o porto.')
nev=lambda y,w,c=OS:l(f'M{400-w} {y}H{400+w}',K,30)+l(f'M{400-w} {y}H{400+w}',c,19)
H(79,'#4a5f6b',canideo('#b9b7b0','#fbf7ec','#8b8a86','#e8b45a',False,.92,-6)+l('M120 640H330M470 640H690',K,30)+l('M120 640H330M470 640H690',PR,19)+nev(690,210)+nev(740,140,PR),'A névoa conhece os seus.')
esu=f('M400 270H570V500C570 640 480 720 400 760C320 720 230 640 230 500V270Z','#17161a',10)+f('M400 270H570V500C570 640 480 720 400 760Z','#0c0b0e',0,'none')+f'<path d="M250 290H550V500C550 628 468 702 400 738C332 702 250 628 250 500Z" fill="none" stroke="{PR}" stroke-width="13"/>'+''.join(circ(x,y,9,PR,3) for x,y in((250,290),(400,290),(550,290),(250,460),(550,460)))+circ(400,480,52,PR,7)+circ(400,480,24,'#8b9493',5)+l('M400 330V428M400 532V690M300 480H348M452 480H500',PE,10)
H(122,OS,''.join(f(f'M{x} 900V{y}H{x+64}V900Z',c,5) for x,y,c in((90,440,'#6b7075'),(154,530,'#55595e'),(218,640,'#6b7075'),(518,640,'#55595e'),(582,530,'#6b7075'),(646,440,'#55595e')))+esu,'O escudo negro nunca recua.',False)
def espiral():
    a,k=9,.178;cx,cy=380,530
    q=lambda t,m=1:(cx+m*a*math.exp(k*t)*math.cos(t),cy+m*a*math.exp(k*t)*math.sin(t))
    tm=math.tau*2.72
    corpo=pol([q(tm-math.tau+i*math.tau/90) for i in range(91)])
    o=f(corpo,'#e2b48c',9)
    for i in range(17):  # câmaras
        t=tm-.25-i*.36;p,r=q(t),q(t-math.tau);mx,my=(p[0]+r[0])/2,(p[1]+r[1])/2;s=.16*math.hypot(p[0]-r[0],p[1]-r[1])
        o+=l(f'M{p[0]:.1f} {p[1]:.1f}Q{mx+s*math.sin(t):.1f} {my-s*math.cos(t):.1f} {r[0]:.1f} {r[1]:.1f}','#a3603a',6)
    o+=l('M'+'L'.join('%.1f %.1f'%q(i*tm/160) for i in range(161)),K,8)
    p,r=q(tm),q(tm-math.tau)
    return o+f(f'M{p[0]:.1f} {p[1]:.1f}Q{(p[0]+r[0])/2+46:.1f} {(p[1]+r[1])/2+20:.1f} {r[0]:.1f} {r[1]:.1f}Q{(p[0]+r[0])/2-30:.1f} {(p[1]+r[1])/2+30:.1f} {p[0]:.1f} {p[1]:.1f}Z','#c9705a',7)
H(130,'#5a4a78','<g transform="translate(-118 -194) scale(1.36)">'+espiral()+'</g>'+l('M130 760H300M350 760H560M220 300H380',PR,13)+l('M600 330q30 10 34 44M610 280q64 14 70 92',OS,11),'Na névoa, ouvir vale mais que ver.')
rod=lambda x,y,s:g(x,y,s,f'<circle r="150" fill="none" stroke="{K}" stroke-width="52"/><circle r="150" fill="none" stroke="{MD}" stroke-width="38"/>'+''.join(g(0,0,1,f('M-10 -134H10V-30H-10Z',MD),r) for r in range(0,360,45))+circ(0,0,38,MD,6)+circ(0,0,15,OU,4))
H(131,'#c9b27a',lanca(44,400,520,1.02)+lanca(-44,400,520,1.02)+rod(400,540,1.0)+onda(640,22,'#0f8090',28)+onda(690,22,OS,22)+onda(736,22,'#0f6370',200),'Quem guarda o vau, guarda o reino.')
N={76:'Casa de Sírius',77:'Algar',78:'Serral',79:'Velane',122:'Torvane',130:'Bruden',131:'Cosman'}
if __name__=='__main__':
    for i in B:salvar(i,B[i],L[i])
    folha_prova(list(N),N,'Casas de Orsin.png',4)
