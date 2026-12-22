from PIL import Image
import numpy as np, os, cv2, sys
R='raw/';O='/home/claude/aisite/ai/city/'
def s(f,o,size,q=80):
    if not os.path.exists(R+f+'.png'): print('wait',f); return
    i=Image.open(R+f+'.png'); i=i.convert('RGBA' if i.mode=='RGBA' else 'RGB'); i=i.resize(size,Image.LANCZOS); i.save(O+o+'.webp',quality=q,method=6); print(o,size,os.path.getsize(O+o+'.webp')//1024,'KB')
s('f_house','f_house',(1024,1536),78); s('f_tower','f_tower',(1024,1536),76); s('f_souk','f_souk',(1024,1536),80)
s('full','me-full',(1024,1536),88); s('abra','abra',(900,600),82); s('shops','shops',(1536,1024),80); (lambda i:(i.crop((int(i.width*.052),int(i.height*.03),int(i.width*.985),int(i.height*.97))).resize((1536,1024),Image.LANCZOS).save(O+'shops2.webp',quality=80,method=6)))(Image.open(R+'shops2.png').convert('RGB')); s('shops3','shops3',(1536,1024),80)
s('keyart','keyart',(2400,1022),80); s('portrait','me-portrait',(900,1200),84)
if os.path.exists(R+'keyart.png'):
    i=Image.open(R+'keyart.png').convert('RGB'); W,H=i.size; i.crop((int(W*.55),0,W-int(W*.02),H)).resize((1000,int(1000*H/(W*.43))),Image.LANCZOS).save(O+'keyart-m.webp',quality=80,method=6)
    i.crop((int(W*.13),0,int(W*.13)+int(H*1.905),H)).resize((1200,630),Image.LANCZOS).save(O+'og.jpg',quality=84) if W*.87>H*1.905 else None
if os.path.exists(R+'sky.png'):
    i=Image.open(R+'sky.png').convert('RGB'); W,H=i.size; a=np.asarray(i.crop((0,0,W,int(H*.80)))).astype(float); h=a.shape[0]
    al=np.ones(h); k=int(h*.22); al[-k:]=np.linspace(1,0,k)**1.2; t=int(h*.18); al[:t]=np.linspace(0,1,t)
    fog=np.array([10,23,28.]); a=a*al[:,None,None]+fog*(1-al[:,None,None]); Image.fromarray(a.astype('uint8')).resize((2048,int(2048*h/W)),Image.LANCZOS).save(O+'sky.webp',quality=80,method=6)
if os.path.exists(R+'ground.png'):
    a=cv2.imread(R+'ground.png'); H,W=a.shape[:2]; src=np.float32([[W*.17,H*.18],[W*.83,H*.18],[W,H],[0,H]]); M=cv2.getPerspectiveTransform(src,np.float32([[0,0],[1024,0],[1024,1024],[0,1024]])); w=cv2.warpPerspective(a,M,(1024,1024),flags=cv2.INTER_AREA).astype(float)
    low=cv2.GaussianBlur(w,(0,0),120); w=np.clip(w/low*low.mean()*.95,0,255).astype('uint8'); g=np.concatenate([np.concatenate([w,w[:,::-1]],1),np.concatenate([w[::-1],w[::-1,::-1]],1)],0); g=cv2.resize(g,(1024,1024),interpolation=cv2.INTER_AREA); Image.fromarray(g[...,::-1]).save(O+'ground.webp',quality=74,method=6)
if os.path.exists(R+'stall.png'):
    i=Image.open(R+'stall.png').convert('RGB').resize((1600,900),Image.LANCZOS); a=np.asarray(i); y,x=np.mgrid[0:900,0:1600]; e=np.minimum(np.minimum(x,1599-x)/170,np.minimum(y/110,(899-y)/60)); al=(np.clip(e,0,1)**1.3*255).astype('uint8'); Image.fromarray(np.dstack([a,al])).save(O+'stall.webp',quality=84,method=6)

if os.path.exists(R+'walkers.png'):
    i=Image.open(R+'walkers.png').convert('RGBA'); W,H=i.size; out=Image.new('RGBA',(1536,768))
    for k,(a,b) in enumerate(((.075,.345),(.345,.665),(.69,.9))):
        c=i.crop((int(a*W),0,int(b*W),H)); c=c.crop(c.getbbox()); r=min(752/c.height,506/c.width); c=c.resize((int(c.width*r),int(c.height*r)),Image.LANCZOS); out.paste(c,(k*512+(512-c.width)//2,768-c.height),c)
    out.save(O+'walkers.webp',quality=86,method=6)
