from kit import *
import re
B={}
def m(d):return d+''.join('') 
def esd(ds):  # espelha caminho em pontos
    import re
    o=ds
    for sub in ds.split('Z'):
        n=re.findall(r'-?\d+\.\d',sub)
        if n:
            v=list(map(float,n));o+=pol([(800-v[i],v[i+1]) for i in range(0,len(v),2)])
    return o
GAL=[((424,560),(505,540),(600,440),(560,235),30,9),((452,548),(470,505),(455,470),(468,430),18,4),((512,502),(515,450),(482,400),(494,335),20,4),((556,425),(556,370),(520,320),(530,250),19,4),((560,415),(610,400),(646,350),(640,280),19,4),((540,462),(600,462),(650,430),(662,375),18,4),((566,310),(588,285),(604,250),(602,200),14,3)]
def galhada(dy=0,cor=PR,s=1):
    d=''.join(ramo(*[(400+(x-400)*s,560+(y-560)*s+dy) for x,y in g[:4]],g[4]*s,g[5]*s) for g in GAL);return peca(esd(d),cor)
# 1 Rovanov
fl=''.join(f'<g transform="translate(400 300) rotate({60*i})">{l("M0 0V-78M0 -30L-17 -47M0 -30L17 -47M0 -52L-14 -66M0 -52L14 -66",K,15)}</g>' for i in range(6))+''.join(f'<g transform="translate(400 300) rotate({60*i})">{l("M0 0V-78M0 -30L-17 -47M0 -30L17 -47M0 -52L-14 -66M0 -52L14 -66",OS,7)}</g>' for i in range(6))
B[1]=brasao(campo('#1d5137'),fl+galhada(20)+f('M400 548L432 566L420 612L400 632L380 612L368 566Z',PR)+l('M400 566V614',PE)+onda(670,20,OS)+onda(722,20,PR,20),'O frio não mata quem nasce nele.','#1d5137')
# 3 Medísio
def pena(a,c,n):
    v='M0 -88C-40 -122 -46 -170 -36 -214L-24 -206L-34 -240C-28 -290 -12 -326 8 -352C26 -300 38 -250 34 -206L22 -196L34 -178C32 -140 22 -110 0 -88Z'
    b=''.join(f'M0 {-110-i*34}L-24 {-134-i*34}M0 {-110-i*34}L22 {-134-i*34}' for i in range(6))
    return f'<g transform="translate(400 640) rotate({a})">{l("M0 0V-100",K,15)}{l("M0 0V-100",c,6)}{f(v,c)}{l(b,n,3)}{l("M0 -60Q-4 -200 6 -330",n,4)}</g>'
liv=f('M400 640C360 610 280 606 214 626V742C280 722 360 726 400 756C440 726 520 722 586 742V626C520 606 440 610 400 640Z',OE)+f('M400 626C360 596 290 592 228 610V720C290 702 360 708 400 738C440 708 510 702 572 720V610C510 592 440 596 400 626Z',OS)+l('M400 626V738')+esp(l('M430 642Q490 622 548 632M430 668Q490 648 548 658M430 694Q490 674 548 684','#8d8573',4))
B[3]=brasao(campo('#4a2377'),estrela(180,140,38)+estrela(400,140,38)+estrela(620,140,38)+'<g transform="translate(28 -22) scale(.93)">'+''.join(pena(a,*c) for a,c in((-56,(OU,OE)),(56,(OU,OE)),(-28,(OU,OE)),(28,('#1c1720','#7d7488')),(0,(OU,OE))))+liv+'</g>','Cinco vozes. Uma só pode estar errada.','#7a3fc0')
# 4 Brenn
fag=''.join(l(f'M{P(150,a,400,452)[0]:.0f} {P(150,a,400,452)[1]:.0f}L{P(r,a,400,452)[0]:.0f} {P(r,a,400,452)[1]:.0f}',c,6) for a,r,c in((-1.3,235,OU),(-1.08,205,'#d9632b'),(-.84,245,OU),(-.58,205,'#d9632b'),(1.3,235,OU),(-.34,240,OU)))
big=f('M232 470H540C546 512 500 528 470 534V590C470 612 520 616 536 650H264C280 616 336 612 336 590V540C290 536 180 520 160 474H232Z',PE)+f('M232 462H556V492H232Z',PR)+l('M262 632H538',K,3)
mar='<g transform="rotate(-16 392 380)">'+f('M430 352H660V382H430Z','#7a4b26')+f('M352 290H432L440 312V424L432 458H352L344 424V312Z',PR)+f('M346 418H438L432 458H352Z',PE)+l('M364 312V396',OS,5)+f('M636 346H672V388H636Z',OU)+'</g>'
moe=''.join(f'<circle cx="{x}" cy="{y}" r="29" fill="{OU}" stroke="{K}" stroke-width="5"/><circle cx="{x}" cy="{y}" r="18" fill="none" stroke="{OE}" stroke-width="4"/>' for x,y in((318,706),(400,728),(482,706)))
B[4]=brasao(campo('#33443a'),fag+mar+big+moe,'Compramos o direito. Forjamos a honra.','#b3431f')
# 9 Orbel
folha='M0 0C-10 -8 -22 -6 -20 -18C-32 -22 -28 -36 -18 -36C-24 -50 -8 -58 0 -66C8 -58 24 -50 18 -36C28 -36 32 -22 20 -18C22 -6 10 -8 0 0Z'
fo=esp(''.join(f'<g transform="translate({x} {y}) rotate({r}) scale(.85)">{f(folha,"#4f9a4a",4)}</g>' for x,y,r in((565,262,14),(597,325,34),(615,400,52),(507,288,-8))))
lan=''.join(f'<g transform="rotate({a} 400 470)">{f("M392 210H408V800H392Z","#7a4b26")}{f("M400 120L424 196L400 220L376 196Z",PR)}</g>' for a in(33,-33))
cab=esp(f('M428 556C470 520 520 524 552 548C520 588 470 596 436 584Z','#a87a2a'))+f('M400 526C440 526 456 556 450 596C446 640 430 668 432 706C430 742 416 756 400 756C384 756 370 742 368 706C370 668 354 640 350 596C344 556 360 526 400 526Z',OU)+esp(f('M418 606L444 594L440 618Z',K,2))+f('M380 720H420L410 746H390Z',K,2)+l('M400 548V690',OE,5)
B[9]=brasao(metade('#1f5a35','#1f4590'),lan+galhada(0,OU,.82)+fo+cab,'No galho, o escudo. No galope, a vitória.','#1f4590')
# 14 Holt
pes=''.join([ramo((352,262),(430,285),(280,390),(400,432),30,62)])
gar=l('M446 520L430 690M500 530L520 600L496 690',K,20)+l('M446 520L430 690M500 530L520 600L496 690',PE,9)+peca(pes,PR)+f('M378 398C450 356 548 420 640 566C590 556 560 566 520 552C460 560 400 530 376 480C362 450 360 420 378 398Z',PR)+f('M420 430C500 420 560 480 604 540C540 530 470 530 430 490C414 470 410 445 420 430Z',PE)+l('M446 452Q520 470 570 520M446 478Q510 490 548 520',K,4)+f('M322 246L188 284L318 282Z',OU)+f('M318 244C340 226 378 236 384 262C378 286 340 292 316 282Z',PR)+f(ramo((352,238),(400,214),(450,226),(486,262),13,2),K,2)+f(ramo((362,248),(410,240),(446,260),(470,296),11,2),K,2)+f'<circle cx="341" cy="258" r="6" fill="{K}"/>'
B[14]=brasao(campo('#a0441a'),gar+onda(668,24,OS,20)+onda(690,24,'#1f6a45',200)+onda(742,20,OS,12),'A maré não pede permissão.','#1f6a45')
# 17 Needle
mon=esp(f('M470 640L560 400L600 450L640 420L720 640Z',PE)+f('M560 400L600 450L640 420L664 486L630 476L610 510L580 470L540 500L527 488Z',OS,4))+f('M270 640L330 450L360 480L396 190H404L446 470L476 440L540 640Z','#a9b1af')+f('M400 190L404 190L446 470L476 440L540 640H400Z','#7e8886',4)+f('M396 190H404L430 366L412 344L400 392L384 350L372 374Z',OS,4)+l('M330 450L352 520L340 600M476 440L456 530L480 610',K,4)
B[17]=brasao(campo('#5c5b14'),''.join(l(f'M{P(56,a,400,170)[0]:.0f} {P(56,a,400,170)[1]:.0f}L{P(84,a,400,170)[0]:.0f} {P(84,a,400,170)[1]:.0f}',OU,6) for a in[i*math.tau/12 for i in range(12)])+f'<circle cx="400" cy="170" r="46" fill="{OU}" stroke="{K}" stroke-width="5"/>'+mon+f('M90 632L180 616L262 634L400 612L540 636L640 616L710 632V900H90Z',OS)+l('M210 676L300 664L372 682M430 664L520 680L590 668M320 726L400 716L470 730','#b9b299',5),'Iverth não move.','#8c8a1f')
# 18 Vahrin
tri=f('M390 330H410V770H390Z','#7a4b26')+peca(esd(ramo((400,400),(470,404),(506,350),(500,262),24,16)),PR)+f('M387 400V250H413V400Z',PR)+f('M400 150L436 236L413 256H387L364 236Z',PR)+esp(f('M500 190L530 262L500 280L470 262Z',PR))+f('M372 384H428V424H372Z',OU)+f('M380 440H420V456H380Z',OU,4)
def on(dx,dy,s):
    q=lambda *p:[(400+(x-400)*s+dx,760+(y-760)*s+dy) for x,y in p]
    return esd(ramo(*q((440,790),(440,600),(520,510),(612,548)),60*s,30*s)+ramo(*q((604,545),(668,574),(646,650),(590,628)),32*s,8*s))
B[18]=brasao(campo('#1f5a80'),peca(on(24,-30,1),PR)+peca(on(20,20,.78),'#4fa0c4')+peca(on(14,50,.52),OS)+onda(780,16,OS,90)+tri,'O homem que o mar respeita.','#2f86b5')
# 20 Cassivorn
def raios(cx,cy,r1,r2,n,c,w=.55):
    o=''
    for i in range(n):
        a=i*math.tau/n;R=r2 if i%2==0 else r2*.86;h=math.pi/n*w
        o+=pol([P(r1,a-h,cx,cy),P(R,a,cx,cy),P(r1,a+h,cx,cy)])
    return peca(o,c)
esd8=f('M386 250H414V720L400 770L386 720Z',PR)+l('M400 262V730',PE,5)+f('M296 226H504V256H296Z',OU)+f('M388 150H412V228H388Z','#5a1018')+f'<circle cx="400" cy="138" r="21" fill="{OU}" stroke="{K}" stroke-width="5"/><circle cx="296" cy="241" r="17" fill="{OU}" stroke="{K}" stroke-width="5"/><circle cx="504" cy="241" r="17" fill="{OU}" stroke="{K}" stroke-width="5"/>'
B[20]=brasao(campo('#8c1420'),raios(400,460,118,250,24,OU,.9)+f'<circle cx="400" cy="460" r="126" fill="{OU}" stroke="{K}" stroke-width="6"/><circle cx="400" cy="460" r="104" fill="none" stroke="{OE}" stroke-width="5"/>'+esd8+estrela(180,130,36)+estrela(620,130,36),'Um sol. Uma lei.','#8c1420')
# 21 Solenne
gir=''.join(f'<path d="{pol([(400,430),P(900,i*math.tau/12,400,430),P(900,(i+1)*math.tau/12,400,430)])}" fill="{OS if i%2 else "#2c5f3a"}"/>' for i in range(12))+'<rect width="800" height="900" fill="url(#h)"/>'
B[21]=brasao(gir,raios(400,430,140,262,32,OU,.95)+f'<circle cx="400" cy="430" r="152" fill="{OU}" stroke="{K}" stroke-width="6"/><circle cx="400" cy="430" r="126" fill="{K}"/><path d="{ramo((292,365),(330,300),(400,290),(470,312),3,3)}" fill="none"/><path d="M296 396A110 110 0 0 1 440 328A122 122 0 0 0 296 396Z" fill="#4a4238"/>'+estrela(489,341,40,OS,4,.26,3),'Somos a sombra do Sol.','#2c5f3a')
# 23 Orsini
RA='#d9742b';RE='#a84f17'
rap=esp(f('M420 368L540 208C566 270 572 340 560 414Z',RA)+f('M468 356L534 254C546 296 548 336 542 380Z',K,3))+f('M400 340C440 332 500 350 556 396C580 430 596 470 618 512C570 516 530 530 500 560C470 592 440 640 400 660C360 640 330 592 300 560C270 530 230 516 182 512C204 470 220 430 244 396C300 350 360 332 400 340Z',RA)+esp(f('M618 512C570 516 530 530 500 560C470 592 440 640 402 660L404 600C430 560 440 520 490 488C530 470 570 480 618 512Z',OS)+f('M440 470C456 438 500 428 524 434C516 466 482 486 446 482Z',OU,4)+f'<ellipse cx="487" cy="455" rx="7" ry="17" fill="{K}"/>'+l('M428 372L418 440M470 380L446 430',RE,6))+f('M366 622C380 612 420 612 434 622C430 648 412 664 400 666C388 664 370 648 366 622Z',K,3)
B[23]=brasao(campo('#0f6370'),estrela(400,180,62,OS,8,.36)+rap+onda(706,20,PR,24)+onda(760,20,PR,20),'A raposa guia.','#17a0b0')
# 24 Braganz
MA='#6b4326';MC='#a9764a'
urs=esp(f'<circle cx="530" cy="292" r="58" fill="{MA}" stroke="{K}" stroke-width="6"/><circle cx="530" cy="296" r="30" fill="{MC}" stroke="{K}" stroke-width="4"/>')+f('M400 262C500 258 572 320 586 420C606 440 604 474 624 498C598 504 600 530 610 552C580 554 566 580 562 606C530 604 520 640 490 660C460 690 430 700 400 700C370 700 340 690 310 660C280 640 270 604 238 606C234 580 220 554 190 552C200 530 202 504 176 498C196 474 194 440 214 420C228 320 300 258 400 262Z',MA,6)+f('M400 450C450 450 490 500 492 560C492 620 450 668 400 668C350 668 308 620 308 560C310 500 350 450 400 450Z',MC)+f('M350 486C370 474 430 474 450 486C452 516 424 540 400 544C376 540 348 516 350 486Z',K,3)+l('M400 540V588M400 588Q372 588 344 616M400 588Q428 588 456 616',K,7)+esp(f'<ellipse cx="490" cy="420" rx="15" ry="17" fill="{K}"/><circle cx="495" cy="414" r="5" fill="{OS}"/>'+l('M446 408L524 380',K,10))
red=esp(l('M400 560Q470 560 512 528L560 400L516 300',K,28)+l('M400 560Q470 560 512 528L560 400L516 300',OU,17)+l('M512 548Q560 640 520 760',K,24)+l('M512 548Q560 640 520 760',OU,13)+f'<circle cx="513" cy="530" r="22" fill="none" stroke="{K}" stroke-width="19"/><circle cx="513" cy="530" r="22" fill="none" stroke="{OU}" stroke-width="9"/>')+l('M288 330Q400 372 512 330',K,28)+l('M288 330Q400 372 512 330',OU,17)+f(pol([(400,322),(424,352),(400,384),(376,352)]),'#b03aa8')
B[24]=brasao(campo('#6a1f64'),''.join(estrela(x,y,36) for x,y in((180,130),(400,150),(620,130)))+urs+red,'Quem monta o urso.','#b03aa8')
NOME={1:'Rovanov',3:'Medísio',4:'Brenn',9:'Orbel',14:'Holt',17:'Needle',18:'Vahrin',20:'Cassivorn',21:'Solenne',23:'Orsini',24:'Braganz'}
LEM={i:re.search(r'startOffset="50%">(.*?)<',s)[1] for i,s in B.items()}
if __name__=='__main__':
    for i,s in B.items():salvar(i,s,LEM[i])
    folha_prova(list(B),NOME,'Brasoes das casas reais.png')
