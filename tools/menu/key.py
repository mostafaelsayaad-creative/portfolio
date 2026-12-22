# open the blank screens so real films can play behind the photograph
import cv2,numpy as np,json
im=cv2.imread('raw/ab2.png');H,W=im.shape[:2];k=W/1600
f=im.astype(np.float32);B,G,R=f[...,0],f[...,1],f[...,2]
d=np.minimum(B,G)-R*.9; v=np.minimum(B,G); m=np.clip((d-34)/44,0,1)*np.clip((v-105)/50,0,1)
zone=np.zeros((H,W),np.uint8)
Z=[[(0,185),(452,244),(452,704),(0,740)],[(476,288),(806,304),(804,534),(474,536)],[(494,556),(780,546),(788,748),(500,770)],[(820,115),(1110,115),(1110,315),(818,312)],[(820,332),(1180,332),(1180,655),(816,652)]]
for z in Z: cv2.fillPoly(zone,[np.int32(np.array(z)*k)],255)
m*=zone/255.
b=(m>.5).astype(np.uint8);n,l,st,c=cv2.connectedComponentsWithStats(b);big=[i for i in range(1,n) if st[i,4]>W*H*.004];print(len(big),[ (st[i]/k).round().astype(int).tolist() for i in big])
keep=np.isin(l,big).astype(np.uint8);keep=cv2.morphologyEx(keep,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));m=np.maximum(m*cv2.dilate(keep,np.ones((9,9),np.uint8)),cv2.erode(keep,np.ones((7,7),np.uint8)).astype(np.float32))
a=1-m; key=np.array([232.,226,150]); a3=np.maximum(a,.02)[...,None]; fg=np.clip((f-key*(1-a[...,None])*.96)/a3,0,255); mix=np.where((a>.02)[...,None],fg,0); t=((a>.02)&(a<.98))[...,None]; mix=np.where(t,np.minimum(mix,f),np.where((a>=.98)[...,None],f,mix))
out=np.dstack([mix,a*255]).clip(0,255).astype(np.uint8); out=cv2.resize(out,(2200,int(2200*H/W)),interpolation=cv2.INTER_AREA); cv2.imwrite('/home/claude/aisite/ai/x/desk.webp',out,[cv2.IMWRITE_WEBP_QUALITY,84])
# corners of each screen
for i in big:
    cnt=max(cv2.findContours((l==i).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=cv2.contourArea)[:,0]/k
    s=cnt.sum(1);q=cnt[:,0]-cnt[:,1];print([cnt[s.argmin()].round(1).tolist(),cnt[q.argmax()].round(1).tolist(),cnt[s.argmax()].round(1).tolist(),cnt[q.argmin()].round(1).tolist()])
import os;print(os.path.getsize('/home/claude/aisite/ai/x/desk.webp')//1024,'KB',out.shape)
t=out[...,:3]*(out[...,3:]/255.)+np.array([90,20,160])*(1-out[...,3:]/255.);cv2.imwrite('s/key.jpg',cv2.resize(t.astype(np.uint8),(1600,904)))
