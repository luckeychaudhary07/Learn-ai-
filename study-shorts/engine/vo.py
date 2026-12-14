#!/usr/bin/env python3
"""vo.py dir clip1.wav clip2.wav ... : trims each clip, joins them, writes dir/vo.wav and dir/words.json (cue times from dir/script.txt, one line per clip)"""
import sys,re,json,subprocess,numpy as np
d,*clips=sys.argv[1:];sr=24000
L=[l.strip() for l in open(d+'/script.txt',encoding='utf8') if l.strip()];assert len(L)==len(clips),(len(L),len(clips))
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,'float32')
out=[np.zeros(int(.35*sr),'float32')];t=.35;W=[]
for i,(l,p) in enumerate(zip(L,clips)):
    x=load(p);e=np.sqrt(np.convolve(x**2,np.ones(240)/240,'same'));on=np.nonzero(e>max(.01,e.max()*.04))[0];x=x[max(0,on[0]-480):on[-1]+960]
    dur=len(x)/sr;w=l.split();n=[len(re.sub(r'\W','',q))+2+(3 if q[-1] in ',.?!' else 0) for q in w];T=sum(n);c=t
    for j,(q,k) in enumerate(zip(w,n)): dd=dur*k/T;W.append([q,round(c,3),round(c+dd*.92,3),1 if j==len(w)-1 else 0]);c+=dd
    gap=.45 if i in (0,1) else .22
    out+= [x,np.zeros(int(gap*sr),'float32')];print(f'{t:6.2f} {dur:5.2f} {l}');t+=dur+gap
y=np.concatenate(out);D=t+1.6
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-',d+'/vo.wav'],input=y.tobytes(),check=True)
json.dump({'D':round(D,3),'words':W},open(d+'/words.json','w'));print('D =',round(D,2))
