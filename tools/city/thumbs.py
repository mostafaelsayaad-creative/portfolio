from PIL import Image
import json,os
A='/home/claude/aisite/ai/';R={};n=0
for i,p in json.load(open('thumbs.json')):
    if not os.path.exists(A+p): print('missing',p); continue
    m=Image.open(A+p).convert('RGB'); R[i]=round(m.width/m.height,4); m.thumbnail((720,720),Image.LANCZOS); o=A+'city/t/'+i+'.webp'; m.save(o,quality=76,method=6); n+=os.path.getsize(o)
json.dump(R,open('ratios.json','w')); print(len(R),n//1024,'KB')
