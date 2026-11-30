import json,sys,numpy as np,soundfile as sf,os
from kokoro_onnx import Kokoro
B=sys.argv[1]
beats=["In this town, everyone gets a superpower on their tenth birthday.",
"My best friend Max got super speed.",
"The girl next door, Lily, can fly.",
"Today was finally my birthday. I blew out the candles... and nothing happened.",
"At school, everyone laughed. They called me Powerless Pete.",
"But then, the power plant exploded,",
"and every superpower in town just switched off.",
"Max couldn't run. Lily fell out of the sky. Everyone panicked.",
"Everyone except me. I'd been powerless my whole life, so I knew exactly what to do.",
"I ran into the smoke and pulled everyone out, one by one.",
"That night, the mayor gave me a medal.",
"Turns out, you don't need powers to be a hero. Follow for part two!"]
k=Kokoro(os.path.expanduser('~/kokoro/kokoro-v1.0.onnx'),os.path.expanduser('~/kokoro/voices-v1.0.bin'))
out=[]
for i,t in enumerate(beats):
    a,sr=k.create(t,voice='am_puck',speed=1.08,lang='en-us')
    # trim silence edges, add 0.25s pad
    nz=np.where(np.abs(a)>0.01)[0]; a=a[max(nz[0]-800,0):nz[-1]+800]
    a=np.concatenate([a,np.zeros(int(sr*0.25),dtype=a.dtype)])
    f=f'{B}/beat{i+1:02d}.wav'; sf.write(f,a,sr); out.append({'text':t,'dur':len(a)/sr})
json.dump(out,open(f'{B}/beats.json','w'),indent=1)
print(sum(o['dur'] for o in out),[round(o['dur'],2) for o in out])
