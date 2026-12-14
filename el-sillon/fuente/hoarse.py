# voz ronca: Piper más grave y lenta, con raspado y distorsión; la de 1977 suena a cinta, la de 2003 al micro de la cámara
import json,sys,os,wave,numpy as np
from piper import PiperVoice
from piper.config import SynthesisConfig
here=os.path.dirname(os.path.abspath(__file__));M=os.path.join(here,'..','..','..','piper','a','es_ES-davefx-medium.onnx');v=PiperVoice.load(M)
rng=np.random.default_rng(7)
def bp(x,lo,hi,sr):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);X[(f<lo)|(f>hi)]=0;return np.fft.irfft(X,len(x))
def mk(text,out,kind):
    p=os.path.join(here,'tmp.wav')
    with wave.open(p,'wb') as w: v.synthesize_wav(text,w,syn_config=SynthesisConfig(length_scale=1/.82,noise_scale=.7,noise_w_scale=.9))
    with wave.open(p) as w: sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
    k=.74;n=int(len(x)/k);x=np.interp(np.arange(n)*k,np.arange(len(x)),x)          # más grave y más lento
    SR=44100;x=np.interp(np.arange(int(len(x)*SR/sr))*sr/SR,np.arange(len(x)),x);sr=SR
    e=np.convolve(np.abs(x),np.ones(441)/441,'same');e/=e.max()+1e-9
    rasp=bp(rng.normal(0,1,len(x)),250,3200,sr)*e*(.6+.4*np.sin(2*np.pi*31*np.arange(len(x))/sr))
    y=x/np.abs(x).max()+rasp*.45;y=np.tanh(y*2.6)
    t=np.arange(len(y))/sr;y*= (1+.12*np.sin(2*np.pi*5.5*t))
    if kind=='tape': y=bp(y,180,3300,sr)+bp(rng.normal(0,1,len(y)),2000,9000,sr)*.03
    else: y=bp(y,90,4200,sr)+bp(y,90,300,sr)*.8+bp(rng.normal(0,1,len(y)),300,6000,sr)*.015
    pad=int(.12*sr);y=np.concatenate([np.zeros(pad),y,np.zeros(int(.5*sr))]);y=y/np.abs(y).max()*.9
    with wave.open(os.path.join(here,out),'wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((y*32767).astype(np.int16).tobytes())
    os.remove(p);return len(y)/sr
L=json.load(open(os.path.join(here,'lines.json')));Q={}
for i,l in enumerate(L):
    if 'quote' not in l: continue
    d=mk(l['quote'],f'q{i:02d}.wav','tape' if i<5 else 'mic');Q[i]=d
    # la línea de la voz deja hueco para la voz ronca
    vp=os.path.join(here,'voz',f'{i:02d}.wav')
    with wave.open(vp) as w: pr=w.getparams();fr=w.readframes(w.getnframes());nd=w.getnframes()/w.getframerate()
    gap=int((d-.35)*pr.framerate)
    with wave.open(vp,'wb') as w: w.setparams(pr);w.writeframes(fr+b'\x00\x00'*gap)
    print(i,'voz',round(nd,2),'ronca',round(d,2))
json.dump({str(k):v for k,v in Q.items()},open(os.path.join(here,'quotes.json'),'w'))
