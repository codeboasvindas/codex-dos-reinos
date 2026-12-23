from pecas import *
B={};L={}
sol=lambda x:raios(x,122,24,48,12,OU,.8)+circ(x,122,25,OU,4)
T=faixa('#8c1420','M95 50H705V200H95Z',''.join(sol(x) for x in(230,400,570))+f('M95 186H705V200H95Z',OU,5)+f('M95 212H705V224H95Z',OU,5))
def H(i,c,corpo,lema,trama=True):L[i]=lema;B[i]=brasao(campo(c,trama),corpo,lema,None,T)
H(36,'#1f4a63',torre(200,640,120,330)+torre(600,640,120,330)+navio(400,700,.92,'#b3202c','#3a2414',circ(46,-170,26,OU))+onda(630,20,'#2f86b5',40)+onda(700,20,OS,20)+onda(740,18,'#17344a',160),'A baía obedece.')
ped=lambda x,y,s,r=0:g(x,y,s,f('M-60 30L-50 -30L0 -56L52 -26L60 34L10 54Z',PS,6)+f('M-50 -30L0 -56L8 -6L-60 30Z',PD,4)+l('M8 -6L52 -26M8 -6L10 54',K,4),r)
mac=f'<g transform="translate(410 430) rotate(38)">'+f('M-12 40H12V380H-12Z',MD)+l('M-10 300L10 320M-10 330L10 350',OU,6)+''.join(g(0,0,1,f('M-20 -76L0 -138L20 -76Z',PR),r) for r in range(0,360,45))+circ(0,0,86,PE,8)+circ(0,0,44,PR,5)+'</g>'
H(65,'#6b5a3a',ped(250,690,1.25)+ped(380,760,1.1,30)+ped(170,560,.7,20)+ped(560,730,.9,-20)+mac+l('M230 440L280 470M300 330L330 370M560 350L520 390M580 480L530 470',OS,10),'A pedra quebrada ainda esmaga.')
H(66,'#2a2e3a',''.join(elo(400+(i-4)*74*.72,500+(i-4)*70*.9,-40,.66) for i in range(0,9))+''.join(elo(400-(i-4)*74*.72,500+(i-4)*70*.9,40,.66) for i in range(0,9))+disco(400,500,124)+f('M372 440H428V456H402C420 470 432 484 432 506C432 540 412 560 380 566V546C396 540 404 526 404 508C404 484 390 466 372 456Z',OE,0,'none')*0+torre(400,560,70,110,OE,True,False,OU),'Tudo que entra, paga.')
sal=f('M160 700L330 420L400 470L460 380L640 700Z','#fffdf6',7)+f('M460 380L500 520L450 600L520 700H640Z','#cfd8dc',4)+f('M330 420L300 540L360 620L330 700H160Z','#e6ecee',4)
cub=lambda x,y,s:g(x,y,s,f('M0 -50L46 -26V26L0 50L-46 26V-26Z','#eef4f6',6)+f('M0 0L46 -26V26L0 50Z','#a9c0ca',4)+l('M0 0L-46 -26',K,4))
H(67,'#4a6f7f',raios(560,330,40,80,14,OU,.7)+circ(560,330,42,OU)+sal+f('M80 700H720V900H80Z','#c7b896',6)+cub(280,760,.75)+cub(400,780,.95)+cub(520,756,.7)+f'<g transform="translate(300 480) rotate(28)">'+f('M-8 -190H8V60H-8Z',MD)+f('M-30 -206H30V-186H-30Z',MD)+f('M-44 50H44V130C44 170 0 190 0 190C0 190 -44 170 -44 130Z',PE,6)+'</g>','O sal conserva o Império.')
per=f('M280 320H520V840H280Z',OS,7)+f('M250 290C230 290 230 340 250 340H550C570 340 570 290 550 290Z','#d9ceb0',7)+l('M312 380H488M312 414H488M312 448H470M312 482H488M312 516H480M312 550H488M312 584H440M312 618H488M312 652H470M312 686H488M312 720H460','#8d8573',7)
H(68,'#46306b',per+f('M392 640L372 760L406 738L440 760L420 640Z','#8c1420',5)+circ(406,620,52,'#b3202c',7)+circ(406,620,34,'none',4,'#5a0c16')+estrela(406,620,24,OU,5,.42,3),'Vila pequena, lei comprida.')
H(69,'#d9632b',raios(400,560,140,330,22,'#f0b04a',.8)+circ(400,560,150,'#f7d27a',6)+f('M80 570C240 560 560 560 720 570V900H80Z','#1f3a56',6)+l('M280 620H520M310 660H490M340 700H460','#f0b04a',9)+f('M80 640L150 560L280 570L310 700L240 800H80Z','#33302e',6)+torre(210,580,110,270,PS)+g(560,640,.5,navio(0,0,1,OS)),'Últimos a ver o sol, primeiros a ver o inimigo.')
tam=f('M220 450V650C220 730 580 730 580 650V450Z','#8c1420',8)+f('M220 450C220 370 580 370 580 450C580 530 220 530 220 450Z',OS,7)+l('M222 480L280 690L340 510L400 710L460 510L520 690L578 480',OU,9)+tl('M220 470C230 540 570 540 580 470',OU,14)+tl('M220 650C230 720 570 720 580 650',OU,14)
H(119,'#3a4a58',tam+''.join(f'<g transform="translate(400 400) rotate({a})">'+f('M-8 -190H8V20H-8Z',MD)+circ(0,26,20,'#c98a45')+'</g>' for a in(48,-48)),'Força sem ordem é apenas ruído.')
pal=''.join(f(f'M{x} 860V{390+abs(x-376)*.12:.0f}L{x+24} {330+abs(x-376)*.12:.0f}L{x+48} {390+abs(x-376)*.12:.0f}V860Z',MD,6) for x in range(88,712,48))
esu=f('M400 390H540V560C540 670 470 730 400 760C330 730 260 670 260 560V390Z','#8c1420',9)+f('M400 390H540V560C540 670 470 730 400 760Z','#6e0f19',0,'none')+f'<path d="M262 392H538V560C538 668 468 728 400 758C332 728 262 668 262 560Z" fill="none" stroke="{OU}" stroke-width="12"/>'
H(120,'#8fa6a0',pal+f('M80 520H720V546H80Z',ME,5)+f('M80 700H720V726H80Z',ME,5)+esu+raios(400,550,50,104,16,OU,.8)+circ(400,550,52,OU),'Quem guarda a fronteira, guarda o Império.')
ban=f('M288 240H306V840H288Z',MD)+f('M297 196L318 244H276Z',OU)+f('M306 280C400 250 460 320 610 280V560C460 600 400 530 306 560Z','#b3202c',8)+f('M306 280C400 250 460 320 610 280V312C460 352 400 282 306 312Z',OU,5)+raios(452,436,34,74,14,OU,.8)+circ(452,436,36,OU)
H(121,'#c7b896',f('M80 780C240 740 560 740 720 780V900H80Z','#6b5a3a',6)+ban+''.join(lanca(0,x,660,.42) for x in(380,450,520,590)),'Um só passo, uma só bandeira.')
H(132,'#2c3f5f',''.join(circ(x,y,5,OS,0,'none') for x,y in((180,320),(250,420),(600,300),(640,440),(560,520),(200,540)))+f('M80 740H720V900H80Z','#2b2320',6)+f('M290 700H510V744H290Z',PS)+f('M256 744H544V790H256Z',PD)+torre(400,700,150,430)+tl('M330 700C300 620 360 580 336 500C320 450 370 420 350 380','#4f9a4a',8,8)+''.join(oli for oli in(f'<g transform="translate({x} {y}) rotate({r})">'+f('M0 0C-14 -12 -12 -34 0 -44C12 -34 14 -12 0 0Z','#4f9a4a',4)+'</g>' for x,y,r in((322,650,-70),(332,620,60),(346,570,-60),(346,540,70),(330,480,-60),(344,440,60),(358,410,-50),(350,384,20)))),'A torre foi erguida para durar mais que nós.')
N={36:'Seros',65:'Valtorn',66:'Brant',67:'Ashfeld',68:'Pevrel',69:'Vesper',119:'Dravmoor',120:'Ostwind',121:'Belmarch',132:'Myguarn'}
if __name__=='__main__':
    for i in B:salvar(i,B[i],L[i])
    folha_prova(list(N),N,'Casas de Zolérnia.png',5)
