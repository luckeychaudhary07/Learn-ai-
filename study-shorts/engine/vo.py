#!/usr/bin/env python3
"""vo.py dir clip1.wav clip2.wav ... : trims each clip, joins them, writes dir/vo.wav and dir/words.json
(cue times from dir/script.txt, one line per clip). A line like (2.5) is a silent pause of that many seconds
and takes no clip. [Shown|बोला] = captions show "Shown" (e.g. English B.Ed, Mitochondria), the voice says "बोला";
make the Speko texts with tts_lines.py. Works for Roman or Devanagari scripts."""
import sys,os,re,json,subprocess,numpy as np
d,*clips=sys.argv[1:];sr=24000
L=[re.sub(r'\[([^|\]]+)\|[^\]]+\]',r'\1',l.strip()) for l in open(d+'/script.txt',encoding='utf8') if l.strip()]
P=re.compile(r'^\((\d+(?:\.\d+)?)\)$')
spoken=[l for l in L if not P.match(l)];assert len(spoken)==len(clips),(len(spoken),len(clips))
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,'float32')
def wl(q): return len(re.sub(r'[^\w\u0900-\u097F]','',q))
LEAD=float(os.environ.get('LEAD','0.55'))  # silence at the start: the thumbnail frame (THUMB, 0.3 s) shows first
GAP=float(os.environ.get('GAP','0.5'))  # pause after every line (owner 2026-12-24: explain slowly)
out=[np.zeros(int(LEAD*sr),'float32')];t=LEAD;W=[];ci=0
for i,l in enumerate(L):
    m=P.match(l)
    if m:
        s=float(m.group(1));out.append(np.zeros(int(s*sr),'float32'));print(f'{t:6.2f} {s:5.2f} (pause)');t+=s;continue
    x=load(clips[ci]);ci+=1;e=np.sqrt(np.convolve(x**2,np.ones(240)/240,'same'));on=np.nonzero(e>max(.01,e.max()*.04))[0];x=x[max(0,on[0]-480):on[-1]+960]
    dur=len(x)/sr;w=l.split();n=[wl(q)+2+(3 if q[-1] in ',.?!।' else 0) for q in w];T=sum(n);c=t
    for j,(q,k) in enumerate(zip(w,n)): dd=dur*k/T;W.append([q,round(c,3),round(c+dd*.92,3),1 if j==len(w)-1 else 0]);c+=dd
    gap=max(GAP,.45) if i in (0,1) else GAP
    out+= [x,np.zeros(int(gap*sr),'float32')];print(f'{t:6.2f} {dur:5.2f} {l}');t+=dur+gap
y=np.concatenate(out);D=t+1.6
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-',d+'/vo.wav'],input=y.tobytes(),check=True)
json.dump({'D':round(D,3),'words':W},open(d+'/words.json','w'),ensure_ascii=False);print('D =',round(D,2))
