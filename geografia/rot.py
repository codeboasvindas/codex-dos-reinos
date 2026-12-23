import json,math,numpy as np,cv2,sys,pickle
from PIL import Image,ImageDraw,ImageFont
sys.path.insert(0,'/home/claude')
A=cv2.imread('/mnt/user-data/uploads/WonderDraft/Elvilia Corrigida.png',-1)[...,:3].copy();H,W=A.shape[:2];O=A.copy()
F=lambda s:ImageFont.truetype('fell.ttf',s)
# --- 1. apaga "Floresta da Onça" sobre Trastaria
def faixa(t,x,y,s):
    im=Image.new('L',(W//8,120),0);d=ImageDraw.Draw(im);b=F(s).getbbox(t);d.text((400-(b[0]+b[2])/2,60-(b[1]+b[3])/2),t,font=F(s),fill=255);m=np.array(im);M=np.zeros((H,W),np.uint8);M[y-60:y+60,x-400:x-400+m.shape[1]]=m;return M
x0,x1,y0,y1=4036,4184,840,874
R=O[y0:y1,x0:x1];M=np.zeros((H,W),np.uint8)
hsv=R.astype(int);cre=(hsv.min(2)>150)&(hsv[...,2]-hsv[...,0]>25)&(hsv[...,2]>205);esc=R.max(2)<120
t=cv2.dilate(faixa('Floresta da Onça',4111,860,22),np.ones((3,3)),iterations=1)[y0:y1,x0:x1]>40
M[y0:y1,x0:x1]=cv2.dilate(((cre)|(t)).astype(np.uint8),np.ones((3,3)))*255
np.save('M.npy',M[y0-10:y1+10,x0-10:x1+10])
B=cv2.inpaint(A[780:930,3960:4260],M[780:930,3960:4260],5,cv2.INPAINT_TELEA)
sub=A[780:930,3960:4260];mm=M[780:930,3960:4260]>0
# grão do papel, tirado do gramado limpo ao lado
g=O[800:840,4030:4062].astype(np.float32);g=g-cv2.GaussianBlur(g,(0,0),4);gr=np.tile(np.vstack([np.hstack([g,g[:,::-1]]),np.hstack([g[::-1],g[::-1,::-1]])]),(3,6,1))[:150,:300]
low=cv2.GaussianBlur(B.astype(np.float32),(0,0),2.2);sub[mm]=np.clip(low+gr,0,255)[mm]
# margem do lago e riacho refeitos
def linha(p,c,w):cv2.polylines(sub,[np.array([(int((x-3960)*16),int((y-780)*16)) for x,y in p])],False,c,w,cv2.LINE_AA,4)
print('margem',O[832:838,4130:4150].reshape(-1,3).min(0),O[866:872,4124:4131].reshape(-1,3).tolist()[:7])
linha([(4117.2,847),(4117.5,851),(4120,856),(4124.5,861),(4127.5,866),(4128,871)],(30,52,84),1)
rio=[(4109.4,854),(4108,857),(4105,862),(4103.8,867),(4103.6,870)]
linha(rio,(70,92,86),2);linha(rio,(158,160,140),1)
cv2.imwrite('ap.png',cv2.resize(A[790:925,4000:4230],None,fx=6,fy=6,interpolation=cv2.INTER_CUBIC))
np.save('A1.npy',A)
