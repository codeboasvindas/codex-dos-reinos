import math
K='#14110f';AZ='#1f4590';OS='#ece6d3';OU='#c99a3a';VE='#2f5a37'
P=lambda r,a,cx=400,cy=470:(cx+r*math.sin(a),cy-r*math.cos(a))
S='M110 60H690V430C690 640 560 770 400 850C240 770 110 640 110 430Z'
# coroa de espinhos: dois ramos trançados
def ramo(f):
    pts=[P(183+11*math.sin(6*t+f),t) for t in [i*math.tau/240 for i in range(241)]]
    return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)+'Z'
esp=''
for f in(0,math.pi):
    for i in range(18):
        t=i*math.tau/18+(.17 if f else 0);r=183+11*math.sin(6*t+f);s=1 if math.sin(6*t+f)>=0 else -1
        a,b,c=P(r,t-.045),P(r,t+.045),P(r+s*25,t+.075)
        m=P(r+s*8,t+.035);esp+=f'M{a[0]:.1f} {a[1]:.1f}Q{m[0]:.1f} {m[1]:.1f} {c[0]:.1f} {c[1]:.1f}Q{m[0]:.1f} {m[1]:.1f} {b[0]:.1f} {b[1]:.1f}Z'
def petala(R,w,fill,rot,nerv):
    d=f'M0 0C{-w*.55} {-R*.18} {-w*1.12} {-R*.62} {-w*.78} {-R*.9}C{-w*.55} {-R*1.08} {-w*.18} {-R*1.05} 0 {-R*.93}C{w*.18} {-R*1.05} {w*.55} {-R*1.08} {w*.78} {-R*.9}C{w*1.12} {-R*.62} {w*.55} {-R*.18} 0 0Z'
    dob=f'M{-w*.72} {-R*.84}C{-w*.5} {-R*.97} {-w*.2} {-R*.93} 0 {-R*.8}C{w*.2} {-R*.93} {w*.5} {-R*.97} {w*.72} {-R*.84}'
    n=''.join(f'M{x*w*.3} {-R*.5}Q{x*w*.42} {-R*.65} {x*w*.45} {-R*.77}' for x in(-1,0,1)) if nerv else ''
    return f'<g transform="translate(400 470) rotate({rot})"><path d="{d}" fill="{fill}" stroke="{OS}" stroke-width="4" stroke-linejoin="round"/><path d="{dob}{n}" fill="none" stroke="#8d8573" stroke-width="2.6" stroke-linecap="round"/></g>'
sep=''.join(f'<path transform="translate(400 470) rotate({36+72*i})" d="M0 -60C-24 -92 -16 -118 0 -147C16 -118 24 -92 0 -60Z" fill="{VE}" stroke="{K}" stroke-width="4"/>' for i in range(5))
rosa=sep+''.join(petala(134,70,K,72*i,1) for i in range(5))+''.join(petala(78,42,'#2b2622',36+72*i,0) for i in range(5))
sem=''.join(f'<circle cx="{P(13,i*math.tau/6)[0]:.1f}" cy="{P(13,i*math.tau/6)[1]:.1f}" r="3.4" fill="{K}"/>' for i in range(6))
# chefe ameiado (torre de Blackrose)
am='M100 50H700V190'
x=690;w=580/9
for i in range(9):
    y=226 if i%2==0 else 190
    am+=f'L{x:.1f} {y}L{x-w:.1f} {y}';x-=w
am+='L100 190Z'
be=''.join(f'<g><circle cx="{c}" cy="126" r="33" fill="{OU}" stroke="{K}" stroke-width="5"/><circle cx="{c}" cy="126" r="22" fill="none" stroke="#7c5a17" stroke-width="3"/><path d="M{c-9} 136V122H{c-9}V116H{c-4}V121H{c+4}V116H{c+9}V136Z" fill="#7c5a17"/></g>' for c in(240,400,560))
