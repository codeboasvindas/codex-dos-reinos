from kit import *
from reais import esd,raios
from romanovia import cha,peixe,pinho
from merithia import g,espiga,olho,ven,palma
MD='#7a4b26';ME='#5b3820';PD='#9b978a';PS='#6f6c64'
def circ(x,y,r,c,s=5,o=K):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke="{o}" stroke-width="{s}"/>'
def disco(x,y,r,c=OU,e=OE):return circ(x,y,r,c,6)+circ(x,y,r*.72,'none',r*.09,e)
def tl(d,c,w,b=10):return l(d,K,w+b)+l(d,c,w)
def torre(x,y,w,h,c=PD,porta=True,jan=True,seta='#33302e'):
    a=w/2;b=a+w*.14;m=w*.13;t=w*.16;q=(2*b)/5
    d=f'M{x-a} {y}V{y-h+t*2.2}H{x-b}V{y-h-t*.2}'+f'h{q:.1f}v{t*.9:.1f}h{q:.1f}v{-t*.9:.1f}h{q:.1f}v{t*.9:.1f}h{q:.1f}v{-t*.9:.1f}h{q:.1f}'+f'V{y-h+t*2.2}H{x+a}V{y}Z'
    o=f(d,c,6)+l(f'M{x-a} {y-h+t*2.2}H{x+a}',K,4)
    if porta:o+=f(f'M{x-a*.42} {y}V{y-h*.18}Q{x} {y-h*.34} {x+a*.42} {y-h*.18}V{y}Z',seta,4)
    if jan:o+=f(f'M{x-w*.07} {y-h*.6}H{x+w*.07}V{y-h*.44}H{x-w*.07}Z',seta,3)
    return o+l(f'M{x-a*.7} {y-h*.36}h{w*.2}M{x+a*.3} {y-h*.52}h{w*.18}M{x-a*.6} {y-h*.66}h{w*.18}','#7f7b6e',5)
def espada(c=PR,cabo='#4a2377',a=0,x=400,y=500,s=1):  # ponta para cima, centro 0,0
    return f'<g transform="translate({x} {y}) rotate({a}) scale({s})">'+f('M-15 150V-190L0 -240L15 -190V150Z',c,6)+l('M0 140V-190',PE,5)+f('M-88 148H88V176H-88Z',OU,6)+f('M-11 176H11V238H-11Z',cabo)+circ(0,254,19,OU)+'</g>'
def lanca(a,x=400,y=520,s=1,c=PR,h=MD):
    return f'<g transform="translate({x} {y}) rotate({a}) scale({s})">'+f('M-8 -190H8V330H-8Z',h)+f('M0 -310L28 -232L0 -188L-28 -232Z',c)+l('M0 -290V-200',PE,4)+l('M-12 -176H12M-12 -162H12',OU,6)+'</g>'
def alabarda(a,x=400,y=520,s=1):
    return f'<g transform="translate({x} {y}) rotate({a}) scale({s})">'+f('M-8 -200H8V330H-8Z',MD)+f('M0 -310L16 -200H-16Z',PR)+f('M8 -196C40 -206 74 -214 88 -196C98 -160 98 -130 88 -96C70 -114 40 -122 8 -120Z',PR)+f('M-8 -184L-58 -160L-8 -138Z',PE)+'</g>'
def machado(a,x=400,y=520,s=1):
    return f'<g transform="translate({x} {y}) rotate({a}) scale({s})">'+f('M-12 -220H12V290H-12Z',MD)+f('M12 -200H30C70 -218 108 -224 134 -238C154 -180 154 -130 134 -80C108 -98 70 -106 30 -114H12Z',PR,6)+l('M128 -226C144 -176 144 -132 126 -92',OS,7)+f('M-26 -198H-12V-118H-26Z',PE)+'</g>'
def picareta(a,x=400,y=520,s=1):
    return f'<g transform="translate({x} {y}) rotate({a}) scale({s})">'+f('M-11 -190H11V280H-11Z',MD)+f('M-170 -130C-110 -200 -50 -216 0 -216C50 -216 110 -200 170 -130C110 -170 50 -178 0 -178C-50 -178 -110 -170 -170 -130Z',PR,6)+f('M-22 -224H22V-168H-22Z',PE)+'</g>'
def martelo(a,x=400,y=520,s=1):
    return f'<g transform="translate({x} {y}) rotate({a}) scale({s})">'+f('M-11 -150H11V260H-11Z',MD)+f('M-92 -230H80L98 -200V-164L80 -136H-92Z',PR,6)+f('M-92 -230H-62V-136H-92Z',PE)+'</g>'
def chave(x=400,y=500,a=0,s=1,c=OU):
    return f'<g transform="translate({x} {y}) rotate({a}) scale({s})">'+f'<circle cy="-130" r="58" fill="none" stroke="{K}" stroke-width="40"/><circle cy="-130" r="58" fill="none" stroke="{c}" stroke-width="27"/>'+f('M-13 -66H13V200H-13Z',c)+f('M13 104H62V130H40V146H62V174H13Z',c)+f('M-24 -72H24V-46H-24Z',c)+'</g>'
def elo(x,y,r=0,s=1,c=PR):return f'<g transform="translate({x} {y}) rotate({r}) scale({s})"><rect x="-34" y="-62" width="68" height="124" rx="34" fill="none" stroke="{K}" stroke-width="36"/><rect x="-34" y="-62" width="68" height="124" rx="34" fill="none" stroke="{c}" stroke-width="24"/></g>'
def ancora(x=400,y=500,a=0,s=1,c=PR):
    return f'<g transform="translate({x} {y}) rotate({a}) scale({s})">'+f'<circle cy="-196" r="30" fill="none" stroke="{K}" stroke-width="28"/><circle cy="-196" r="30" fill="none" stroke="{c}" stroke-width="16"/>'+f('M-94 -140H94V-112H-94Z',MD)+f('M-14 -166H14V170H-14Z',c)+f('M-176 40L-190 -40L-120 14L-142 24C-120 100 -60 140 0 144C60 140 120 100 142 24L120 14L190 -40L176 40C150 140 80 190 0 210C-80 190 -150 140 -176 40Z',c,6)+'</g>'
def navio(x=400,y=600,s=1,vela=OS,casco=ME,sim='',inv=False):
    m='-' if inv else ''
    return f'<g transform="translate({x} {y}) scale({m}{s} {s})">'+f('M-8 -300H8V0H-8Z',MD)+f('M8 -284C110 -250 120 -130 90 -60H8Z',vela)+f('M-8 -250C-90 -210 -104 -130 -84 -60H-8Z',vela)+sim+f('M-190 -40C-120 -14 110 -14 180 -56L200 -66L160 50H-140Z',casco,6)+l('M-166 -4C-90 16 90 16 176 -20',OU,6)+f('M8 -330L70 -314L8 -298Z','#b3431f',4)+'</g>'
def louro(x=400,y=520,r=190,c='#4f9a4a',n=8,s=1):
    o=''
    for i in range(n):
        a=math.pi-.28-i*(2.45/n);p=P(r,a,x,y);q=math.degrees(a)-90
        for e,k in((24,1),(-34,.92)):o+=f'<g transform="translate({p[0]:.1f} {p[1]:.1f}) rotate({q-90+ (32 if e>0 else -32)}) scale({s*k})">'+f('M0 0C-20 -20 -18 -50 0 -72C18 -50 20 -20 0 0Z',c,4)+'</g>'
    arc='M'+'L'.join('%.1f %.1f'%P(r,math.pi-.05-i*.12,x,y) for i in range(21))
    return esp(l(arc,K,14)+l(arc,c,6)+o)
def farol(x=400,y=760,s=1,luz=True,c=OS,c2='#b3431f'):
    o=''
    if luz:o+=f('M0 -372L-260 -450V-300Z',OU,4)+f('M0 -372L260 -450V-300Z',OU,4)
    o+=f('M-58 0L-38 -310H38L58 0Z',c,6)+f('M-54 -60L-49 -130H49L54 -60ZM-45 -200L-40 -270H40L45 -200Z',c2,4)+f('M-54 -330H54V-308H-54Z','#33302e')+f('M-32 -410H32V-330H-32Z',OU)+l('M0 -410V-330',K,4)+f('M-44 -410L0 -458L44 -410Z','#33302e')+f('M-14 0V-40Q0 -58 14 -40V0Z',K,2)
    return g(x,y,s,o)
def pedra(x,y,s=1,c=PS,c2=PD):return g(x,y,s,f('M-150 0L-170 -70L-110 -160L-20 -190L80 -170L150 -90L166 0Z',c,6)+f('M-110 -160L-20 -190L-50 -90L-130 -50L-170 -70Z',c2,4)+l('M-50 -90L30 -60L80 -170M30 -60L40 0M-50 -90L-60 0',K,4))
def sino(x=400,y=520,s=1,c=OU):return g(x,y,s,circ(0,-172,22,'none',12)+f('M-30 -150H30C80 -130 100 -60 104 20C108 70 130 90 146 116H-146C-130 90 -108 70 -104 20C-100 -60 -80 -130 -30 -150Z',c,7)+l('M-104 40Q0 62 104 40M-122 88Q0 112 122 88',OE,6))
def taca(x=400,y=520,s=1,c=OU,liq='#8c1420'):return g(x,y,s,f('M-110 -170H110C116 -50 60 10 16 24V120C40 130 80 140 84 168H-84C-80 140 -40 130 -16 120V24C-60 10 -116 -50 -110 -170Z',c,7)+f('M-110 -170C-110 -196 110 -196 110 -170C110 -144 -110 -144 -110 -170Z',liq)+circ(0,60,20,c)+l('M-92 -110Q0 -84 92 -110',OE,5))
def arvore(x=400,y=760,s=1,copa='#3b7a3a',tr=MD,c2='#4f9a4a'):
    return g(x,y,s,f('M-26 0C-20 -80 -24 -130 -60 -190L-40 -200L-6 -150L0 -240L16 -150L56 -210L74 -196C30 -130 22 -80 28 0C50 10 60 20 74 26H-74C-60 20 -46 10 -26 0Z',tr,6)+f('M-60 -170C-130 -160 -180 -210 -160 -260C-200 -300 -160 -370 -110 -360C-100 -420 -20 -430 0 -400C30 -440 110 -420 114 -360C170 -366 200 -300 160 -260C180 -200 120 -160 64 -172C40 -150 -30 -150 -60 -170Z',copa,7)+l('M-110 -300q20 -30 50 -20M-30 -360q24 -24 50 -8M60 -300q30 -24 56 0M-60 -220q24 -20 48 -6M40 -220q24 -20 46 0',c2,9))
def porta(x=400,y=760,w=260,h=380,c=MD,ar=PD):
    a=w/2;return f(f'M{x-a-34} {y}V{y-h+a}C{x-a-34} {y-h-a*.5} {x+a+34} {y-h-a*.5} {x+a+34} {y-h+a}V{y}Z',ar,7)+f(f'M{x-a} {y}V{y-h+a}C{x-a} {y-h-a*.1} {x+a} {y-h-a*.1} {x+a} {y-h+a}V{y}Z',c,6)
def arco(x=400,y=510,a=0,s=1):
    return f'<g transform="translate({x} {y}) rotate({a}) scale({s})">'+l('M-40 -210L-140 0L-40 210',OS,4)+peca(ramo((-46,-222),(60,-190),(70,-60),(40,0),12,24)+ramo((-46,222),(60,190),(70,60),(40,0),12,24),MD)+f('M26 -34H58V34H26Z','#8c1420')+f('M-150 -5H190V5H-150Z',ME,4)+f('M236 0L184 -22V22Z',PR)+f('M-150 0L-196 -24L-176 0L-196 24Z',OS,4)+f('M-120 0L-166 -24L-146 0L-166 24Z',OS,4)+'</g>'
def javali(c='#5b4636',c2='#8a6b52',cr='#2b2320'):
    return f('M400 290L420 330L446 300L456 346L490 326L484 380H316L310 326L344 346L354 300L380 330Z',cr,5)+esp(f('M480 390C500 330 540 316 572 320C570 370 548 410 512 430Z',c,6)+f('M506 392C520 356 540 344 556 342C552 372 536 396 514 410Z',c2,3))+f('M400 340C480 336 530 400 530 470C530 540 500 580 480 620C470 680 440 730 400 730C360 730 330 680 320 620C300 580 270 540 270 470C270 400 320 336 400 340Z',c,7)+f('M400 590C450 590 474 620 472 656C470 700 436 716 400 716C364 716 330 700 328 656C326 620 350 590 400 590Z',c2,6)+esp(f'<ellipse cx="428" cy="654" rx="13" ry="19" fill="{K}"/>'+f'<ellipse cx="466" cy="482" rx="14" ry="16" fill="{OU}" stroke="{K}" stroke-width="5"/><circle cx="464" cy="484" r="6" fill="{K}"/>'+l('M432 456L496 440',K,10)+f('M470 690C520 690 540 640 526 566C506 610 490 634 462 646Z',OS,5))
def canideo(c,c2,cr,olh=OU,riso=False,s=1,dy=0):
    o=esp(f('M420 368L540 208C566 270 572 340 560 414Z',c)+f('M468 356L534 254C546 296 548 336 542 380Z',K,3))+f('M400 340C440 332 500 350 556 396C580 430 596 470 618 512C570 516 530 530 500 560C470 592 440 640 400 660C360 640 330 592 300 560C270 530 230 516 182 512C204 470 220 430 244 396C300 350 360 332 400 340Z',c)
    o+=esp(f('M618 512C570 516 530 530 500 560C470 592 440 640 402 660L404 600C430 560 440 520 490 488C530 470 570 480 618 512Z',c2)+f('M440 470C456 438 500 428 524 434C516 466 482 486 446 482Z',olh,4)+f'<ellipse cx="487" cy="455" rx="7" ry="17" fill="{K}"/>'+l('M428 372L418 440M470 380L446 430',cr,6))
    if riso:o=f('M300 570C330 620 340 720 400 760C460 720 470 620 500 570Z','#8c1420',6)+f('M370 690C380 660 420 660 430 690C426 730 410 744 400 748C390 744 374 730 370 690Z','#d9776a',4)+o+esp(f('M430 636L446 676L460 608Z',OS,3))
    return f'<g transform="translate({400-400*s} {500-500*s+dy}) scale({s})">'+o+f('M366 622C380 612 420 612 434 622C430 648 412 664 400 666C388 664 370 648 366 622Z',K,3)+'</g>'
def cavalo(c='#5b3820',cr='#2b2320'):
    return f('M330 760C320 640 390 590 420 540C390 548 350 560 320 590C300 612 262 612 246 590C236 570 244 548 262 534C300 490 320 440 340 400C352 366 380 340 412 326L416 270L446 316C540 340 590 440 590 560C592 640 600 700 620 760Z',c,7)+f('M446 316C540 340 590 440 590 560C592 640 600 700 620 760H560C560 700 540 680 552 640C520 620 534 590 526 560C500 540 516 500 496 480C470 470 480 430 456 410C436 404 440 370 420 352L416 270Z',cr,5)+circ(372,420,10,K,0)+l('M356 402Q374 392 392 404',K,6)+l('M268 572Q284 566 294 574M262 548L270 552',K,6)+l('M340 400C330 470 350 510 400 540M300 480L396 440L420 352',OU,9)+circ(348,466,12,OU,4)
