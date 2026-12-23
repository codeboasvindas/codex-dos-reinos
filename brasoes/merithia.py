from kit import *
from reais import esd,raios
from romanovia import cha
B={};L={}
RX='#4a2377'
z='M95 50H705V196';x=705
for i in range(10):z+=f'L{x-30.5:.1f} 232L{x-61:.1f} 196';x-=61
T=faixa(RX,z+'Z',''.join(estrela(x,126,44) for x in(230,400,570)))
# ramos reais: lambel de cinco pendentes, um por príncipe
lam='M95 176H705V200H690'
xs=[620,510,400,290,180]
lam='M95 172H705V198'
for c in xs:lam+=f'H{c+22}L{c+32} 246H{c-32}L{c-22} 198'
lam+='H95Z'
TR=faixa(RX,'M95 50H705V176H95Z',''.join(estrela(x,114,40) for x in(230,400,570))+f(lam,OU,6)+l('M110 185H690',OE,4))
def M(i,c,corpo,lema,topo=T,trama=True):L[i]=lema;B[i]=brasao(campo(c,trama),corpo,lema,None,topo)
g=lambda x,y,s,d,r=0:f'<g transform="translate({x} {y}) scale({s}) rotate({r})">{d}</g>'
espiga=lambda c=OU:l('M0 190V-20',K,16)+l('M0 190V-20',c,7)+''.join(f(f'M0 {y}C-8 {y-22} -34 {y-26} -38 {y-52}C-14 {y-50} 0 {y-34} 0 {y}Z',c,4)+f(f'M0 {y}C8 {y-22} 34 {y-26} 38 {y-52}C14 {y-50} 0 {y-34} 0 {y}Z',c,4) for y in(70,34,-2,-38))+f('M0 -44C-18 -62 -14 -88 0 -108C14 -88 18 -62 0 -44Z',c,4)
def olho(cx,cy,s,iris):
    return g(cx,cy,s,f('M-120 0Q0 -110 120 0Q0 110 -120 0Z',OS,6)+f'<circle r="50" fill="{iris}" stroke="{K}" stroke-width="6"/><circle r="22" fill="{K}"/><circle cx="14" cy="-16" r="8" fill="{OS}"/>')
# 41 Vettra
tj=''.join(f'M{x} {y}h{w}' for x,y,w in((190,470,60),(270,440,50),(190,540,70),(560,470,50),(500,440,40),(550,540,60),(200,620,50),(550,620,60),(270,690,60),(480,700,60)))
M(41,'#2c4a37',f('M170 860V380H170V320H232V360H290V320H352V360H448V320H510V360H568V320H630V860Z','#9b978a',7)+l('M170 392H630',K,5)+l(tj,'#6f6c64',7)+f('M292 760V560C292 480 340 446 400 446C460 446 508 480 508 560V760Z','#33302e',7)+olho(400,560,.78,'#8b5cc9')+l('M330 640V760M377 640V760M423 640V760M470 640V760M292 690H508',PE,9),'A muralha estuda quem se aproxima.')
# 42 Olveiro
M(42,'#6e2418',f('M80 800L210 600L280 700L400 560L520 700L590 600L720 800V900H80Z','#2b2320',6)
 +f('M400 300C500 300 548 380 540 490C534 600 470 690 400 720C330 690 266 600 260 490C252 380 300 300 400 300Z','#5b5148',7)
 +esp(f('M530 420C580 480 580 600 500 680C520 600 500 520 462 470Z','#3b342e'))+f('M400 480C450 480 470 540 460 600C446 660 420 690 400 704C380 690 354 660 340 600C330 540 350 480 400 480Z','#b9ae90')+esp(l('M412 540q14 14 28 0M412 580q14 14 28 0M410 620q12 12 26 0',OE,5))
 +f('M286 268C330 290 360 316 400 330C440 316 470 290 514 268C510 320 540 350 530 410C510 470 450 480 400 500C350 480 290 470 270 410C260 350 290 320 286 268Z','#7d7063',7)
 +esp(f'<circle cx="456" cy="398" r="48" fill="{OU}" stroke="{K}" stroke-width="7"/><circle cx="456" cy="398" r="24" fill="{K}"/><circle cx="466" cy="388" r="8" fill="{OS}"/>')+f('M400 408L420 440L400 480L380 440Z',OU)
 +f('M250 716H550V736H250Z','#7a4b26')+esp(l('M430 704V742M450 700V742M470 696V740',K,14)+l('M430 704V738M450 700V738M470 696V736',OU,7)),'O medo vigia melhor que cem sentinelas.')
# 43 Passeni
pra=l('M560 366L500 560M560 366L620 560',K,7)+f('M480 556H640C632 612 596 630 560 630C524 630 488 612 480 556Z',OU,6)+l('M500 580H620',OE,5)
M(43,'#1f4a63',esp(pra)+f('M392 300H408V720H392Z',OU)+f('M320 720H480L500 760H300Z',OU,6)+f('M170 372C250 330 340 350 400 344C460 350 550 330 630 372L622 388C550 356 460 372 400 366C340 372 250 356 178 388Z',OU)+f'<circle cx="400" cy="296" r="26" fill="{OU}" stroke="{K}" stroke-width="6"/>'
 +''.join(f'<circle cx="{x}" cy="{y}" r="22" fill="{PR}" stroke="{K}" stroke-width="5"/>' for x,y in((222,540),(258,540),(240,512)))+f('M512 548L560 500L608 548Z',OS)+l('M540 536L580 524',K,3),'Toda passagem tem seu preço.')
# 44 Anelde
M(44,'#9a4a22',f'<circle cx="400" cy="540" r="168" fill="none" stroke="{K}" stroke-width="62"/><circle cx="400" cy="540" r="168" fill="none" stroke="{OU}" stroke-width="48"/><circle cx="400" cy="540" r="186" fill="none" stroke="{OE}" stroke-width="5"/><circle cx="400" cy="540" r="150" fill="none" stroke="{OE}" stroke-width="5"/>'
 +f('M330 372L352 290H448L470 372L400 420Z','#8b5cc9',7)+l('M352 290L378 340H422L448 290M378 340L400 418L422 340M330 372L378 340M470 372L422 340',K,4)
 +f'<circle cx="400" cy="494" r="36" fill="none" stroke="{K}" stroke-width="28"/><circle cx="400" cy="494" r="36" fill="none" stroke="{PR}" stroke-width="16"/>'+f('M391 528H409V640H391Z',PR)+f('M409 596H444V612H409ZM409 622H434V638H409Z',PR),'O anel fecha. Nós guardamos.')
# 45 Chefia Vulgar — o topo rasgado: domados só no papel
ras=faixa(RX,'M95 50H705V150L670 196L648 150L610 222L580 176L548 190L520 132L470 214L440 160L404 178L380 138L330 232L300 170L262 196L236 140L190 206L160 160L128 188L95 150Z',estrela(230,102,32)+estrela(400,96,32)+estrela(570,102,32))
lanv=''.join(f'<g transform="rotate({a} 400 520)">'+f('M392 280H408V880H392Z','#5b3820')+f('M400 196L426 270L400 306L374 270Z','#55504a')+l('M388 312H412M388 326H412',OS,6)+f('M390 336L360 392L386 384ZM410 336L440 392L414 384Z','#b3431f',4)+'</g>' for a in(38,-38))
M(45,'#8a7347',lanv+peca(esd(ramo((440,440),(560,470),(640,400),(610,290),50,6)),OS)+f('M400 400C470 396 500 440 490 500C486 540 460 560 452 600C446 660 440 720 400 730C360 720 354 660 348 600C340 560 314 540 310 500C300 440 330 396 400 400Z',OS,7)+esp(f('M428 500C450 484 476 490 476 512C470 536 440 540 428 524Z',K,3)+f('M410 660C424 650 428 672 420 690H408Z',K,3))+l('M400 420L388 450L406 474L396 500','#8d8573',5)+esp(l('M430 580L446 566M428 604L444 594','#b3431f',8)),'O que caçamos é nosso.',ras)
# 87 Fiorendi
def ven(y,w,r,c=OS):
    d=f'M130 {y}H{w}C{w+r*1.4} {y} {w+r*1.4} {y-2*r} {w} {y-2*r}C{w-r} {y-2*r} {w-r} {y-r*.7} {w-r*.1} {y-r*.8}'
    return l(d,K,30)+l(d,c,18)
M(87,'#46586a',ven(420,470,58)+ven(480,590,48,PR)+f('M452 470L330 640H404L352 800L540 600H452L520 470Z',OU,7)+f'<g transform="matrix(1 0 0 -1 0 1060)">{ven(520,380,50,PR)}</g>','Quem estuda o vento, prevê a tempestade.')
# 88 Marzetto
def palma(x,y,s):return g(x,y,s,f('M-10 0C-4 -70 -14 -130 6 -190H20C4 -130 16 -70 14 0Z','#7a4b26')+''.join(g(12,-192,1,f('M0 0C30 -46 90 -40 112 14C80 -6 40 -4 0 0Z','#3b8a4a',4),r) for r in(-12,28,-60))+''.join(g(12,-192,1,f('M0 0C-30 -46 -90 -40 -112 14C-80 -6 -40 -4 0 0Z','#2f7340',4),r) for r in(12,-28)))
M(88,'#cfa25a',raios(400,400,76,150,20,'#b3431f',.7)+f'<circle cx="400" cy="400" r="82" fill="#d9632b" stroke="{K}" stroke-width="6"/>'+f('M80 520L220 380L300 450L360 420L440 470L560 370L720 520V600H80Z','#8c3a26',6)+f('M80 520C240 490 560 490 720 520V900H80Z','#e2c27e',6)+f('M420 508C500 530 470 560 400 580C300 610 320 650 440 670C560 690 520 760 380 900H620C660 760 690 660 500 636C400 622 420 600 480 580C540 556 530 520 440 508Z',OS,6)+palma(220,680,1)+f('M150 690C200 670 280 672 300 692C280 716 190 716 150 690Z','#4fa0c4'),'A estrada ensina mais que o mestre.')
# 89 Ostrelli
sul=''.join(f'<path d="{pol([(400+(i)*22,560),(400+(i+1)*22,560),(400+(i+1)*92,900),(400+(i)*92,900)])}" fill="{"#5b3a20" if i%2 else "#7d5430"}" stroke="{K}" stroke-width="4"/>' for i in range(-14,14))
fei=''.join(g(400+dx*.35,560,1.0,espiga(),r) for r,dx in((-34,-40),(34,40),(-17,-20),(17,20),(0,0)))
M(89,'#3f7a48',sul+l('M80 560H720',K,6)+'<g transform="translate(-180 -300) scale(1.45)">'+fei+l('M352 640L330 760M376 650L366 772M400 650V776M424 650L434 772M448 640L470 760',K,16)+l('M352 640L330 760M376 650L366 772M400 650V776M424 650L434 772M448 640L470 760',OU,8)+f('M336 628Q400 652 464 628L470 662Q400 690 330 662Z','#8c1420')+'</g>','O campo generoso paga em silêncio.')
# 90 Cavendi
ros=''.join(f(pol([P(r,a,400,560),P(34,a+.39,400,560),(400,560),P(34,a-.39,400,560)]),c,4) for r,c,o in((120,PE,math.pi/4),(196,OU,0)) for a in[o+i*math.pi/2 for i in range(4)])
an='M250 330C300 330 340 350 366 372C440 330 540 300 640 300C580 340 500 390 452 424C480 460 520 500 590 530C530 530 470 510 436 486L430 520C410 500 392 470 372 440C330 430 300 400 290 372C276 360 262 350 250 330Z'
M(90,OS,f'<circle cx="400" cy="560" r="160" fill="#d9ceb0" stroke="{K}" stroke-width="6"/><circle cx="400" cy="560" r="142" fill="none" stroke="{OE}" stroke-width="5"/>'+ros+'<g transform="translate(-52 -72) scale(1.12)">'+f(an,'#23406b',7,)+f('M290 372C300 400 330 430 372 440C360 416 330 384 300 366Z',OS,4)+f('M252 332C280 334 296 350 300 366C284 370 268 352 252 332Z','#b3431f',3)+f'<circle cx="292" cy="348" r="5" fill="{OS}"/>'+l('M400 386C460 350 530 326 600 312M452 460C490 490 520 508 556 520',PR,4)+'</g>','Toda jornada começa com um mapa certo.',T,False)
# 91 Tornielli
cam='M200 740V640H330V560H210V460H330V380H470V480H590V400M600 520H480V600H600V680H470V760H400V680'
M(91,'#7b2f52',l(cam,K,44)+l(cam,'#c9b386',30)+l('M236 772L548 322',K,34)+l('M236 772L548 322',OU,18)+f('M604 244L588 368L548 338L500 318Z',OU,6)+f('M250 720L196 736L186 800L236 772L274 790L292 744Z',OS,5),'O atalho é a arte dos audazes.')
# 92 Ravenzo
M(92,'#5a7a3c',esp(f('M414 470C396 400 420 280 490 236C530 300 520 420 466 486Z','#a98a62',7)+f('M432 456C424 400 440 320 484 280C500 340 486 410 454 464Z','#dfb8a4',4))+f('M400 440C470 440 520 500 516 580C536 600 540 630 524 654C500 700 450 736 400 736C350 736 300 700 276 654C260 630 264 600 284 580C280 500 330 440 400 440Z','#a98a62',7)+f('M400 600C440 600 480 624 480 660C470 704 430 724 400 724C370 724 330 704 320 660C320 624 360 600 400 600Z',OS)+esp(f'<ellipse cx="462" cy="556" rx="20" ry="25" fill="{K}"/><circle cx="468" cy="547" r="7" fill="{OS}"/>'+l('M440 660L540 640M440 676L536 684',K,4))+f('M382 622H418L400 646Z','#b5605a',4)+l('M400 646V668M400 668Q384 684 370 674M400 668Q416 684 430 674',K,6),'Pequena vila, grandes ouvidos.')
# 123 Ukaw
liv=f('M400 640C360 610 280 606 214 626V742C280 722 360 726 400 756C440 726 520 722 586 742V626C520 606 440 610 400 640Z','#8c1420')+f('M400 626C360 596 290 592 228 610V720C290 702 360 708 400 738C440 708 510 702 572 720V610C510 592 440 596 400 626Z',OS)+l('M400 626V738')+esp(l('M430 642Q490 622 548 632M430 668Q490 648 548 658M430 694Q490 674 548 684','#8d8573',4))
M(123,'#235a5e',f('M376 300H424V390L494 520C514 560 490 586 456 586H344C310 586 286 560 306 520L376 390Z','#d5e8ec',7)+f('M330 486C360 470 390 500 420 486C446 474 460 482 474 488L490 520C506 556 488 578 456 578H344C312 578 294 556 310 520Z','#8b5cc9',4)+f('M364 282H436V306H364Z','#7a4b26')+f'<circle cx="376" cy="530" r="10" fill="{OS}" opacity=".7"/><circle cx="420" cy="546" r="14" fill="{OS}" opacity=".7"/><circle cx="410" cy="446" r="8" fill="#8b5cc9"/>'+l('M350 520L386 430',OS,8)+f'<g transform="translate(-20 0) scale(1.05 1.02)">{liv}</g>','O que se lê duas vezes, não se esquece.',TR)
# 124 Travessia
rio=lambda c,w:l('M190 270C170 380 300 400 420 440C560 486 600 540 480 590C380 630 300 660 330 800',c,w)
rio2=lambda c,w:l('M610 270C630 380 500 400 380 440C240 486 200 540 320 590C420 630 500 660 470 800',c,w)
tor=f('M330 720V390H310V320H346V346H376V320H424V346H454V320H490V390H470V720Z','#b5b1a4',7)+l('M330 392H470',K,5)+f('M372 720V650C372 616 428 616 428 650V720Z',K,3)+f('M388 420H412V466H388Z',K,3)+l('M340 500H376M430 540H466M344 600H380','#7f7b6e',6)
def fr(d,c1,c2):return l(d,K,42)+l(d,c1,30)+l(d,c2,6)
M(124,'#8c2f1c',fr('M640 262C650 340 560 400 470 420M330 480C190 500 160 580 330 620','#4fa0c4',OS)+fr('M160 262C150 340 240 400 330 420M470 480C610 500 640 580 470 620','#2f86b5',OS)+tor+fr('M480 418C430 440 380 452 320 482','#4fa0c4',OS)+fr('M480 622C430 644 380 670 300 800','#2f86b5',OS)+fr('M320 618C370 640 430 670 500 800','#4fa0c4',OS),'Toda ponte tem dono. Esta tem nome.',TR)
# 125 Dolnorm
esd8=f('M384 400H416V740L400 790L384 740Z',PR,6)+l('M400 420V750',PE,5)
esd8=f'<g transform="rotate(180 400 590)">'+f('M385 410H415V720L400 772L385 720Z',PR,6)+l('M400 424V730',PE,5)+f('M310 386H490V414H310Z',OU,6)+f('M389 320H411V388H389Z','#4a2377')+f'<circle cx="400" cy="312" r="20" fill="{OU}" stroke="{K}" stroke-width="5"/></g>'
M(125,'#1b2740',f('M80 700C240 660 560 660 720 700V900H80Z','#b08a4a',6)+l('M200 730L220 700L236 732M560 740L580 706L598 738M290 790L306 764L322 792M500 800L514 776L530 802','#6f5322',6)+esd8+estrela(400,372,104,OS,4,.2,6)+estrela(400,372,52,OU,4,.4,4)+''.join(f'<circle cx="{x}" cy="{y}" r="6" fill="{OS}"/>' for x,y in((200,330),(250,440),(590,320),(560,450),(180,540),(620,560))),'O norte olha primeiro. O norte cobra depois.',TR)
# 126 Marvão
mac=lambda a:f'<g transform="rotate({a} 400 560)">'+f('M388 300H412V840H388Z','#7a4b26')+f('M412 318H430C470 300 510 296 536 280C556 340 556 390 536 440C510 420 470 412 430 404H412Z',PR,6)+l('M530 292C546 344 546 388 530 428',OS,7)+f('M376 322H388V400H376Z',PE)+'</g>'
M(126,OS,f('M80 640L230 420L310 520L400 380L500 530L580 430L720 640V900H80Z','#a9b1af',6)+f('M400 380L446 450L418 440L400 470L378 442L358 446Z','#fffdf6',4)+f('M80 700C240 640 560 640 720 700V900H80Z','#4a7a40',6)+f'<g transform="matrix(-1 0 0 1 800 0)">{mac(34)}</g>'+mac(34)+f('M400 440L450 520H428L476 596H446L500 680H300L354 596H324L372 520H350Z','#2c6a45',7)+f('M386 680H414V750H386Z','#7a4b26')+l('M372 520Q400 534 428 520M354 596Q400 614 446 596',K,5),'Entre a serra e o bosque, o povo primeiro.',TR,False)
# 127 Gadanha
M(127,'#2f5a37',g(290,520,1.15,espiga(),-10)+g(400,560,1.15,espiga(),2)+g(496,600,1.0,espiga(),14)+l('M560 300L300 830',K,32)+l('M560 300L300 830','#8a5a30',20)+l('M470 484L520 508M400 628L450 652',K,24)+l('M470 484L520 508M400 628L450 652','#8a5a30',12)+f('M578 262C470 240 300 280 196 420C290 340 430 312 556 330Z',PR,7)+l('M540 284C430 274 320 310 240 376',PE,6)+f('M540 262L596 288L570 344L520 318Z',PE)+f'<circle cx="560" cy="680" r="34" fill="{OU}" stroke="{K}" stroke-width="6"/><circle cx="560" cy="680" r="21" fill="none" stroke="{OE}" stroke-width="5"/>','Corta-se o trigo e a conversa na mesma foice.',TR)
N={123:'Medísio de Ukaw',124:'Medísio da Travessia',125:'Medísio de Dolnorm',126:'Medísio de Marvão',127:'Medísio de Gadanha',41:'Vettra',42:'Olveiro',43:'Passeni',44:'Anelde',45:'Chefia Vulgar',87:'Fiorendi',88:'Marzetto',89:'Ostrelli',90:'Cavendi',91:'Tornielli',92:'Ravenzo'}
for i in B:salvar(i,B[i],L[i])
if __name__=='__main__':folha_prova(list(N),N,'Casas de Merithia.png',5)
