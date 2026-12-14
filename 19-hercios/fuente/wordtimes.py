import json,sys,wave,numpy as np,re
V=sys.argv[1];L=json.load(open(f'w/{V}/lines.json'));TL=json.loads(open(f'{V}_tl.js').read()[9:-1])
for i,l in enumerate(L):
    w=wave.open(f'w/{V}/voz/{i:02d}.wav');sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
    hop=int(sr*.01);e=np.array([np.sqrt(np.mean(x[j:j+hop]**2)) for j in range(0,len(x)-hop,hop)]);on=e>max(e.max()*.04,1e-3)
    # segmentos de voz separados por silencios > .12 s
    segs=[];j=0;n=len(on)
    while j<n:
        if on[j]:
            k=j
            while k<n and (on[k] or (k+12<n and on[k:k+12].any())):k+=1
            segs.append((j*.01,k*.01));j=k
        else:j+=1
    parts=[p.strip() for p in re.split(r'(?<=[,.;:?!])\s+',l['text']) if p.strip()]
    T=TL['lines'][i]['t']
    print(f"L{i} t={T:.2f} dur={len(x)/sr:.2f} segs={[(round(a,2),round(b,2)) for a,b in segs]}")
    # reparto: si hay tantos segmentos como frases, palabras por caracteres dentro de cada segmento
    if len(segs)>=len(parts):
        # fusiona segmentos sobrantes por cercanía
        while len(segs)>len(parts):
            gaps=[segs[k+1][0]-segs[k][1] for k in range(len(segs)-1)];k=int(np.argmin(gaps));segs[k]=(segs[k][0],segs[k+1][1]);del segs[k+1]
    else:
        segs=[(segs[0][0],segs[-1][1])];parts=[' '.join(parts)]
    out=[]
    for (a,b),p in zip(segs,parts):
        ws=p.split();tot=sum(len(q)+1 for q in ws);c=0
        for q in ws:out.append(f"{q}@{a+(b-a)*c/tot:.2f}");c+=len(q)+1
    print('   ',' '.join(out))
