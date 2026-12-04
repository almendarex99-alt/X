import wave,numpy as np,json,sys
V=sys.argv[1]; lines=[int(x) for x in sys.argv[2:]]
out={}
for i in lines:
    w=wave.open(f'w/{V}/voz/{i:02d}.wav'); sr=w.getframerate(); n=w.getnframes(); d=np.frombuffer(w.readframes(n),dtype=np.int16).astype(np.float32)/32768
    if w.getnchannels()>1: d=d.reshape(-1,w.getnchannels()).mean(1)
    hop=sr//50; m=len(d)//hop; r=np.array([np.sqrt(np.mean(d[k*hop:(k+1)*hop]**2)) for k in range(m)])
    r=r/(r.max()+1e-9); out[i]=[round(float(v),2) for v in r]
open(f'{V}_env.js','w').write('window.ENVD='+json.dumps(out)+';\n'); print({k:len(v) for k,v in out.items()})
