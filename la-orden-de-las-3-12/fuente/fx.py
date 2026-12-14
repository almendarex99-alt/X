# voces: 'v' = hombre que susurra (grave, aire, sin tono), 'a' = altavoz (agudo, sintético)
import json,sys,os,subprocess,shutil,numpy as np,soundfile as sf
d=os.path.dirname(os.path.abspath(__file__));L=json.load(open(os.path.join(d,'lines.json')))
def run(a):subprocess.run(['ffmpeg','-y','-loglevel','error']+a,check=True)
for i,l in enumerate(L):
    p=os.path.join(d,'voz',f'{i:02d}.wav');o=p[:-4]+'_orig.wav'
    if l['voice']=='n':continue
    if not os.path.exists(o):shutil.copy(p,o)
    if l['voice']=='a':
        run(['-i',o,'-af','asetrate=22050*1.2,aresample=22050,atempo=0.8333,highpass=f=260,lowpass=f=3600,tremolo=f=35:d=0.12,aecho=0.6:0.4:14:0.22,acompressor=threshold=-22dB:ratio=3,volume=1.1',p])
    else:
        run(['-i',o,'-af','asetrate=22050*0.9,aresample=22050,atempo=1.111,highpass=f=120,lowpass=f=4500','-ar','22050',p[:-4]+'_t.wav'])
        a,sr=sf.read(p[:-4]+'_t.wav');a=a.astype(np.float64)
        N=1024;H=256;w=np.hanning(N);rng=np.random.default_rng(i+7)
        pad=np.concatenate([np.zeros(N),a,np.zeros(N)]);out=np.zeros(len(pad))
        for s in range(0,len(pad)-N,H):
            S=np.fft.rfft(pad[s:s+N]*w);m=np.abs(S);ph=rng.uniform(0,2*np.pi,len(S));out[s:s+N]+=np.fft.irfft(m*np.exp(1j*ph))*w
        out=out[N:N+len(a)];out*=np.max(np.abs(a))/(np.max(np.abs(out))+1e-9)*0.9
        sf.write(p[:-4]+'_w.wav',.8*out+.15*a,sr)
        run(['-i',p[:-4]+'_w.wav','-af','highpass=f=140,lowpass=f=5000,acompressor=threshold=-26dB:ratio=4,aecho=0.7:0.5:90:0.25,volume=1.4',p])
        os.remove(p[:-4]+'_t.wav');os.remove(p[:-4]+'_w.wav')
    print('fx',i,l['voice'])
