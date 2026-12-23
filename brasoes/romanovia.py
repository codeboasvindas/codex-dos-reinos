from kit import *
import reais
from reais import esd
# Sorel no mesmo molde
src=open('sorel.py').read()
g={};exec(src,g)
corona=f'<g fill="none" stroke-linejoin="round"><path d="{g["esp"]}" fill="{K}"/>'+''.join(f'<path d="{g["ramo"](x)}" stroke="{K}" stroke-width="13"/><path d="{g["ramo"](x)}" stroke="{g["VE"]}" stroke-width="6"/>' for x in(0,math.pi))+'</g>'
L={49:'O espinho guarda a rosa.'}
B={49:brasao(campo(OS,False),corona+g['rosa']+f'<circle cx="400" cy="470" r="25" fill="{OU}" stroke="{K}" stroke-width="4"/>'+g['sem'],L[49],None,f'<path d="{g["am"]}" fill="{g["AZ"]}"/><path d="{g["am"]}" fill="url(#h)" stroke="{K}" stroke-width="6"/>'+g['be'])}
# topo de Romanovia: três pinheiros e borda de neblina
def pinho(x,y,s=1,c=OU):return f'<g transform="translate({x} {y}) scale({s})">'+f('M-6 34H6V52H-6Z','#7a4b26',4)+f('M0 -52L20 -20H11L30 8H18L38 36H-38L-18 8H-30L-11 -20H-20Z',c,4)+'</g>'
bor='M95 50H705V212'+''.join(f'q-12 -26 -36 -26q-26 0 -36 26q-12 26 -38 26q-26 0 -37 -26' if 0 else '' for _ in range(1))
x=705;bor='M95 50H705V206'
for i in range(5):bor+='c0 34 -61 34 -61 0c0 -34 -61 -34 -61 0'
bor+='Z'
T=faixa('#1d5137',bor,''.join(pinho(x,130,1.02) for x in(230,400,570)))
def R(i,c,corpo,lema,trama=True):L[i]=lema;B[i]=brasao(campo(c,trama),corpo,lema,None,T)
def peixe(cx,cy,r,s,c=PR,c2=PE):
    return f'<g transform="translate({cx} {cy}) rotate({r}) scale({s})">'+f('M118 0L176 -52C168 -20 168 20 176 52Z',c2)+f('M-20 -52C10 -86 50 -80 74 -38Z',c2)+f('M-6 50C14 76 40 74 54 40Z',c2)+f('M-150 4C-110 -60 -10 -78 70 -34C96 -20 112 -10 128 0C112 12 96 22 70 34C-10 74 -110 62 -150 4Z',c)+l('M-92 -40C-70 -14 -70 18 -92 46',K,5)+l('M-40 -20q14 20 0 40M-4 -22q14 22 0 44M32 -20q12 20 0 40',c2,5)+f'<circle cx="-112" cy="-8" r="8" fill="{K}"/></g>'
# 2 Vrask
arp=f'<g transform="rotate(42 400 500)">'+f('M391 300H409V790H391Z','#7a4b26')+f('M400 216L432 300L450 356L409 326V350H391V326L350 356L368 300Z',PR)+l('M388 352H412M388 368H412M388 384H412',OS,6)+'</g>'
R(2,'#234a63',arp+peixe(396,500,-24,1.25)+onda(690,20,OS,20)+onda(738,20,PR,20),'O peixe que não se move, apodrece.')
# 27 Duvorn
R(27,'#b9c4c2',f('M80 760L250 300L330 420L388 700V860H80Z','#2b302f')+f('M720 760L556 280L470 430L412 700V860H720Z','#3d4442')+f('M250 300L330 420L318 452L280 418L252 470L214 420L200 436Z',OS,4)+f('M556 280L470 430L494 468L524 416L560 470L590 420L612 444Z',OS,4)
 +raios(400,540,70,150,16,OU,.6)if 0 else f('M80 780L250 300L330 420L384 720V860H80Z','#2b302f')+f('M720 780L556 280L470 430L416 720V860H720Z','#3d4442')+f('M250 300L330 420L318 456L280 418L252 470L214 420L200 440Z',OS,4)+f('M556 280L470 430L490 470L524 416L560 470L590 420L616 456Z',OS,4)
 +'<g transform="translate(-128 -190) scale(1.32)">'+reais.raios(400,520,82,128,12,OU,.42)+f('M366 470H434L446 490V566H354V490Z',OU)+f('M400 484C424 512 420 552 400 554C380 552 376 512 400 484Z','#d9632b',4)+f('M346 562H454V584H346Z',K,3)+l('M366 470Q400 424 434 470',K,8)+'</g>'+onda(640,18,OS,30)+onda(700,18,PR,30)+onda(760,18,OS,60),'A neblina esconde. Nós lembramos.')
# 28 Halgir
R(28,'#7a2a20',f('M330 330L400 268L466 322L486 700H318Z','#33302e',6)+f('M330 330L400 268L402 700H318Z','#4a4643',4)+l('M400 372V600M400 372L446 418M400 440L446 486M400 600L356 556',K,24)+l('M400 372V600M400 372L446 418M400 440L446 486M400 600L356 556',OU,12)
 +f('M206 560H254V700H206Z','#33302e')+f('M254 510H318V700H254Z','#4a4643')+f('M486 490H546V700H486Z','#4a4643')+f('M546 550H594V700H546Z','#33302e')+f('M80 696H720V730H80Z','#1f1c1a')+onda(738,18,PR,24),'Juramento é pedra.')
# 29 Sorva
chi=ramo((430,390),(520,250),(690,360),(622,500),70,48)+ramo((622,496),(580,590),(480,560),(506,480),48,14)
R(29,'#5a3b26',peca(esd(chi),'#c9b386')+esp(l('M470 340L494 378M528 320L540 366M584 334L578 380M624 382L598 414M644 440L602 446M634 500L596 482M596 542L574 506M540 552L544 516',OE,6))
 +esp(f('M452 452L548 446C540 486 500 506 460 496Z','#8f7b58'))+f('M400 330C450 326 474 366 466 420C468 520 446 640 400 668C354 640 332 520 334 420C326 366 350 326 400 330Z',OS,6)+f('M400 316C424 296 450 312 446 334C474 340 474 372 452 380C446 402 418 402 400 388C382 402 354 402 348 380C326 372 326 340 354 334C350 312 376 296 400 316Z','#fffaf0')
 +esp(f'<ellipse cx="436" cy="468" rx="9" ry="14" fill="{K}"/>')+l('M382 606Q400 622 418 606M400 616V640M400 640Q386 652 374 644M400 640Q414 652 426 644',K,6)+l('M400 420V570','#b9ae90',5),'O rebanho sobrevive junto.')
# 30 Karev
R(30,OS,''.join(peixe(P(128,a,400,496)[0],P(128,a,400,496)[1],math.degrees(a)+8,.98,'#2c6a8c','#1c4760') for a in(0,math.tau/3,2*math.tau/3))+f'<circle cx="400" cy="496" r="34" fill="{OU}" stroke="{K}" stroke-width="5"/>'+l('M380 496H420M400 476V516',OE,5),'O mar frio também alimenta.',False)
# 38 Myth
R(38,'#8fb4c4',f('M389 300H411V800H389Z','#5b3820')+l('M389 640L411 662M389 670L411 692M389 700L411 722','#c9b386',6)+esp(f('M408 372C450 372 490 330 520 276C590 350 590 470 520 544C490 490 450 450 408 450Z','#2b302f',6)+l('M520 276C590 350 590 470 520 544',K,16)+l('M524 290C584 356 584 464 524 530',PR,8))+f('M378 356H422V466H378Z',OU)+f('M400 252L418 300V322H382V300Z',PR)+l('M400 380V440M384 410H416',OE,5),'Uma única resposta.')
# 40 Ostrev
cha=lambda x,y,s:f'<g transform="translate({x} {y}) scale({s})">'+f('M0 0C-52 -10 -60 -66 -30 -104C-28 -80 -18 -76 -12 -84C-24 -124 -2 -156 14 -176C10 -142 44 -120 48 -76C58 -84 58 -96 56 -106C82 -60 58 -6 0 0Z','#d9632b')+f('M2 -8C-26 -16 -28 -48 -8 -72C-4 -56 6 -58 10 -84C36 -56 34 -16 2 -8Z',OU,3)+'</g>'
R(40,'#211d1c',f('M292 700V396H280V336H318V360H350V336H384V372L412 420L440 398L462 470L490 452L508 700Z','#8d8a80',6)+f('M384 372L412 420L440 398L462 470L490 452L508 700H420Z','#6f6c64',4)+l('M292 450H350M330 500H400M292 550H360M400 560H470M330 610H420M440 640H500M350 336V360',K,4)+f('M340 470C340 440 372 440 372 470V520H340Z',K,3)+l('M412 420L396 470L416 510L398 560',K,7)+f('M548 690L590 640L640 690Z','#6f6c64')+f('M170 694L206 650L262 694Z','#8d8a80')+cha(250,706,.62)+cha(550,706,.7)+cha(400,722,.6)+f('M90 700H710V900H90Z','#3a3230')+''.join(f'<circle cx="{x}" cy="{y}" r="5" fill="#d9632b"/>' for x,y in((232,480),(560,420),(600,520),(520,330),(250,390),(190,560))),'Das cinzas ainda vigiamos.')
# 82 Broya
fl=''.join(f'<g transform="translate(400 500) rotate({60*i})">'+l('M0 0V-176M0 -70L-36 -106M0 -70L36 -106M0 -120L-30 -150M0 -120L30 -150',K,24)+'</g>' for i in range(6))+''.join(f'<g transform="translate(400 500) rotate({60*i})">'+l('M0 0V-176M0 -70L-36 -106M0 -70L36 -106M0 -120L-30 -150M0 -120L30 -150',OS,12)+'</g>' for i in range(6))
R(82,'#23406b','<g transform="translate(-96 -120) scale(1.24)">'+'<clipPath id="e"><path d="M0 0H400V900H0Z"/></clipPath><clipPath id="d"><path d="M400 0H800V900H400Z"/></clipPath><g clip-path="url(#d)">'+reais.raios(400,500,100,196,20,OU,.95)+f'<circle cx="400" cy="500" r="108" fill="{OU}" stroke="{K}" stroke-width="6"/><circle cx="400" cy="500" r="86" fill="none" stroke="{OE}" stroke-width="5"/></g><g clip-path="url(#e)">'+fl+'</g>'+l('M400 300V700',K,7)+'</g>','O frio sem vento é quente.')
# 83 Voldrik
R(83,'#4a2b40',f('M400 270L548 362V612L400 720L252 612V362Z','#bfe0ea',7)+f('M400 270L400 360L484 412V568L400 624V720L548 612V362Z','#7fb3c6',4)+f('M400 360L484 412V568L400 624L316 568V412Z','#e8f6fa',4)+l('M400 270V360M252 362L316 412M548 362L484 412M252 612L316 568M548 612L484 568M400 624V720',K,5)+cha(396,592,1.12)+l('M286 400V540M306 640L360 680',OS,8),'O gelo guarda o que o fogo esquece.')
# 84 Zimenko
rai=ramo((400,600),(430,650),(500,640),(560,690),30,5)+ramo((404,600),(420,680),(470,700),(490,770),26,5)+ramo((470,646),(500,650),(520,690),(530,730),14,4)
R(84,'#3d6680',f('M80 610C200 570 300 596 400 590C520 584 600 570 720 612V900H80Z',OS,6)+peca(esd(rai)+ramo((400,600),(400,680),(396,740),(400,800),26,5),OU)+f('M384 520H416V622H384Z','#7a4b26')+f('M400 260L460 350H434L494 430H462L530 530H270L338 430H306L366 350H340Z','#2c6a45',6)+l('M366 350Q400 366 434 350M338 430Q400 452 462 430',K,5)+f('M400 260L432 308L412 300L400 316L388 300L368 308Z',OS,4)+f('M340 350L366 350L360 364Z',OS,3)+f('M460 350H434L440 364Z',OS,3)+f('M306 430H338L326 448Z',OS,3)+f('M494 430H462L474 448Z',OS,3),'Neve funda, raiz firme.')
# 85 Draskov
def rede():
    o='';n=''
    for k in range(-9,20):
        o+=f'M{k*76-200} 200L{k*76+500} 900M{k*76+200} 200L{k*76-500} 900'
    return l(o,K,13)+l(o,'#c9b386',6)
anz=ramo((400,352),(400,420),(400,520),(400,592),34,34)+ramo((400,586),(400,720),(560,720),(556,560),34,22)+pol([(536,570),(570,480),(584,572),(556,560)])+pol([(545,560),(512,604),(548,600)])
R(85,'#1c4a5c',rede()+f('M400 262C330 262 232 330 220 470C214 620 320 752 420 748C540 744 600 640 596 500C590 350 500 262 400 262Z','#d5e8ec',7)+f('M400 286C340 286 254 350 244 474C238 604 330 728 420 724C520 720 576 624 572 500C566 368 486 286 400 286Z','#17303f',4)+f'<circle cx="374" cy="326" r="24" fill="none" stroke="{K}" stroke-width="26"/><circle cx="374" cy="326" r="24" fill="none" stroke="{PR}" stroke-width="15"/>'+f'<g transform="translate(-26 4)">{peca(anz,PR)}</g>','A rede não teme o gelo.')
# 86 Kalinor
R(86,'#2f3c6b',f('M80 680C220 630 320 664 420 650C540 640 620 640 720 676V900H80Z',OS,6)+peca(ramo((380,680),(360,520),(360,300),(470,322),22,12)+ramo((466,320),(500,326),(506,350),(504,376),12,9),'#4f9a4a')+f('M376 680C300 620 262 520 276 430C330 490 372 580 388 680Z','#4f9a4a')+f('M384 680C420 600 470 540 540 516C520 590 460 650 396 684Z','#3b7a3a')+l('M372 660C340 600 306 530 284 460M400 672C440 610 484 560 526 530','#2a5a2a',4)
 +f('M504 372C470 376 440 430 436 500C462 508 488 480 504 440C520 480 548 508 574 500C570 430 540 376 504 372Z','#fffdf6')+f('M504 380C480 410 476 470 504 520C532 470 528 410 504 380Z',OS)+f('M490 366H518L522 386H486Z','#4f9a4a',4)+l('M504 440V500','#4f9a4a',5)+''.join(f(pol([(x,y-26),(x+20,y),(x,y+26),(x-20,y)]),'#cfe3ea',4) for x,y in((330,760),(400,776),(470,760))),'Quem teme o inverno, não verá a primavera.')
# 129 Estrov
R(129,'#b98a35',f('M470 280H484V620H470Z','#5b3820')+l('M484 300H540V330',K,9)+f('M518 330H562L568 390H512Z',OS)+f('M540 344C554 360 552 380 540 382C528 380 526 360 540 344Z','#d9632b',3)+f('M326 300H340V640H326Z','#5b3820')+f('M340 310C430 330 440 440 420 520H340Z',OS)+l('M340 380H424M340 450H428','#b9ae90',5)+f('M190 566C260 590 520 590 612 560L580 660H226Z','#3d2a1e',6)+l('M206 604C300 622 500 622 598 600',OU,6)+l('M640 300L560 720',K,16)+l('M640 300L560 720','#7a4b26',8)+onda(650,20,OS,24)+onda(696,20,'#1f6a45',24)+onda(742,20,OS,140),'O vau raso também afoga o apressado.')
N={49:'Sorel',2:'Vrask',27:'Duvorn',28:'Halgir',29:'Sorva',30:'Karev',38:'Myth',40:'Ostrev',82:'Broya',83:'Voldrik',84:'Zimenko',85:'Draskov',86:'Kalinor',129:'Estrov'}
for i in B:salvar(i,B[i],L[i])
if __name__=='__main__':folha_prova([i for i in N if i!=49],N,'Casas de Romanovia.png',5)
