# Diseño de sonido del video largo de Backrooms (niveles 1-5), sincronizado con bl_cues.json
# Cada nivel tiene su ambiente (zumbido, maquinaria, electricidad, oficina, jazz de tocadiscos, calderas)
import json, os, sys, wave, numpy as np
V = sys.argv[1] if len(sys.argv) > 1 else 'bl'
here = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(here, f'{V}_cues.json'))); cues = D['cues']; DUR = float(D['dur'])
SR = 48000; N = int(SR * DUR)
rng = np.random.default_rng(23)
L = np.zeros(N, np.float32); R = np.zeros(N, np.float32)

def bp(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    m = np.clip(np.minimum((f - lo) / (lo * .3 + 1), (hi - f) / (hi * .3 + 1)), 0, 1)
    return np.fft.irfft(X * m, len(x))
def add(sig, at, gain=1.0, pan=0.0):
    i = int(at * SR)
    if i < 0: sig = sig[-i:]; i = 0
    sig = sig[: max(0, N - i)]
    if len(sig) == 0: return
    L[i:i + len(sig)] += (sig * gain * (1 - max(pan, 0))).astype(np.float32); R[i:i + len(sig)] += (sig * gain * (1 + min(pan, 0))).astype(np.float32)
def env(n, a, d):
    e = np.ones(n); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na); return e * np.exp(-np.arange(n) / SR / d)
def brown(n):
    b = np.cumsum(rng.normal(0, 1, n)); b -= np.convolve(b, np.ones(4801) / 4801, 'same'); return b / (np.abs(b).max() + 1e-9)
def norm(x): return x / (np.abs(x).max() + 1e-9)

# ---------- ambientes por zona ----------
def zone_bed(kind, n, t0):
    x = np.arange(n) / SR; tt = x + t0
    if kind == 'l0':  # zumbido de fluorescentes ("hum-buzz")
        buzz = np.sign(np.sin(2*np.pi*120*tt)) * .5 + np.sin(2*np.pi*60*tt) + .4*np.sin(2*np.pi*180*tt)
        return bp(buzz, 50, 2500) * .05 * (1 + .1*np.sin(2*np.pi*.3*tt)) + brown(n) * .04
    if kind == 'l1':  # almacén: aire, ecos y golpes lejanos en tuberías
        s = bp(rng.normal(0, 1, n), 40, 400) * .05 + np.sin(2*np.pi*50*tt) * .01
        for k in range(int(n / SR / 4)):
            at = int((k * 4 + rng.uniform(0, 3)) * SR); m = int(SR * 2.5); y = np.arange(m) / SR
            clang = (np.sin(2*np.pi*rng.uniform(180, 420)*y) + .6*np.sin(2*np.pi*rng.uniform(600, 1100)*y)) * np.exp(-y*2.2) * .05
            if rng.random() < .5: clang = (np.sin(2*np.pi*rng.uniform(1500, 2500)*y) * np.exp(-y*30)) * .04  # gota
            s[at:at + m] += clang[: len(s) - at] if at < len(s) else 0
        return s
    if kind == 'l2':  # maquinaria que zumba bajito y siseo de tuberías
        whine = np.sin(2*np.pi*(410 + 8*np.sin(2*np.pi*.13*tt))*tt) * .012
        hum = (np.sin(2*np.pi*50*tt) + .5*np.sin(2*np.pi*100*tt)) * .03
        return hum + whine + bp(rng.normal(0, 1, n), 2500, 8000) * .012 + bp(rng.normal(0, 1, n), 30, 200) * .05
    if kind == 'l3':  # electricidad: zumbido fuerte de 100 Hz con armónicos
        saw = 2 * ((100 * tt) % 1) - 1
        return bp(saw, 90, 1800) * .05 * (1 + .25*np.sin(2*np.pi*.7*tt)) + np.sin(2*np.pi*60*tt) * .02 + brown(n) * .03
    if kind == 'l4':  # oficina vacía: ventilación y fluorescentes suaves
        return bp(rng.normal(0, 1, n), 150, 1600) * .03 + np.sin(2*np.pi*120*tt) * .008 + brown(n) * .02
    if kind in ('l5', 'bev'):  # hotel: silencio caro
        return brown(n) * .025 + bp(rng.normal(0, 1, n), 200, 900) * .006
    if kind in ('boil', 'heat'):  # calderas: rugido, siseo y golpes
        h = 1.6 if kind == 'heat' else 1
        s = bp(rng.normal(0, 1, n), 25, 160) * .09 * h + bp(rng.normal(0, 1, n), 3000, 9000) * .012 * h + np.sin(2*np.pi*38*tt) * .03 * h
        for k in range(int(n / SR / 3)):
            at = int((k * 3 + rng.uniform(0, 2.5)) * SR); m = int(SR * .5); y = np.arange(m) / SR
            if at + m < n: s[at:at + m] += np.tanh(np.sin(2*np.pi*(90 + 40*np.exp(-y*30))*y) * np.exp(-y*12) * 2) * .05
        return s
    if kind == 'lobby':
        return brown(n) * .015
    if kind == 'tape':
        return bp(rng.normal(0, 1, n), 2000, 11000) * .03 + np.sin(2*np.pi*50*tt) * .01
    return np.zeros(n)

zones = [c for c in cues if c['type'] == 'zone']
XF = .9
for z in zones:
    a, b = z['t'] - XF / 2, z['end'] + XF / 2; a = max(0, a); b = min(DUR, b); n = int((b - a) * SR)
    s = zone_bed(z['kind'], n, a); f = int(XF * SR); e = np.ones(n); e[:f] = np.linspace(0, 1, f); e[-f:] = np.minimum(e[-f:], np.linspace(1, 0, f))
    add(s * e, a, 1.0)

# ---------- jazz suave de tocadiscos antiguo (cambia al azar) ----------
def jazz(n, t0, key, bpm, seed):
    r = np.random.default_rng(seed); out = np.zeros(n); beat = 60 / bpm
    prog = [[2, 5, 9, 12], [7, 11, 14, 17], [0, 4, 7, 11], [9, 13, 16, 19]]  # ii-V-I-VI
    i = 0; tb = 0.0
    while tb * SR < n:
        ch = prog[(i // 4) % 4]; bi = i % 4; at = int(tb * SR)
        # contrabajo caminando
        note = key - 24 + ch[[0, 1, 2, 3][bi]] + (0 if bi < 3 else r.choice([-1, 1])); f = 440 * 2 ** ((note - 9) / 12)
        m = int(beat * SR); y = np.arange(m) / SR; bass = (np.sin(2*np.pi*f*y) + .3*np.sin(4*np.pi*f*y)) * np.exp(-y*4) * .5
        out[at:at + m] += bass[: max(0, n - at)][: len(out[at:at + m])]
        # piano en 2 y 4 (con swing)
        if bi in (1, 3):
            a2 = int((tb + beat * .08) * SR); m2 = int(beat * 1.4 * SR); y2 = np.arange(m2) / SR; pn = np.zeros(m2)
            for k in ch: fq = 440 * 2 ** ((key + k - 9) / 12); pn += (np.sin(2*np.pi*fq*y2) + .2*np.sin(4*np.pi*fq*y2*1.001)) * np.exp(-y2*3)
            seg = pn[: max(0, n - a2)] * .16; out[a2:a2 + len(seg)] += seg
        # escobillas y ride
        m3 = int(.25 * SR); y3 = np.arange(m3) / SR; br = r.normal(0, 1, m3) * np.exp(-y3*14) * .12
        out[at:at + m3] += br[: len(out[at:at + m3])]
        for sw in ((0,), (0, .66))[bi % 2]:
            a4 = int((tb + sw * beat) * SR); m4 = int(.4 * SR); y4 = np.arange(m4) / SR
            ride = (np.sin(2*np.pi*5200*y4) + np.sin(2*np.pi*7300*y4) + r.normal(0, .6, m4)) * np.exp(-y4*9) * .03
            out[a4:a4 + m4] += ride[: len(out[a4:a4 + m4])]
        i += 1; tb += beat
    out = bp(out, 220, 3800)  # altavoz antiguo
    crack = np.zeros(n); idx = r.integers(0, n, int(n / SR * 9)); crack[idx] = r.normal(0, 1, len(idx)) * .5
    out += bp(crack, 1000, 6000) * .5 + bp(r.normal(0, 1, n), 1500, 7000) * .006
    return norm(out)

l5 = [z for z in zones if z['kind'] in ('l5', 'bev')]
jz = next((c for c in cues if c['type'] == 'jazzup'), {'t': -1, 'end': -1})
for z in l5:
    a, b = z['t'], z['end']; n = int((b - a) * SR)
    # el tema cambia de golpe a mitad del tramo (la música "cambia al azar")
    cut = int(n * .55); j = np.concatenate([jazz(cut, a, 65, 96, 1), jazz(n - cut, a + cut / SR, 70, 78, 2)])
    g = np.full(n, .05 if z['kind'] == 'l5' else .03); tt = a + np.arange(n) / SR
    g[(tt >= jz['t']) & (tt < jz['end'])] = .13
    g = np.convolve(g, np.ones(9600) / 9600, 'same'); f = int(.8 * SR); g[:f] *= np.linspace(0, 1, f); g[-f:] *= np.linspace(1, 0, f)
    add(j * g, a, 1.0, pan=-.15)

# ---------- efectos ----------
def hit(big=True):
    n = int(SR * (1.6 if big else .9)); x = np.arange(n) / SR; f = 30 + (95 if big else 70) * np.exp(-x * 7)
    s = np.sin(2*np.pi*np.cumsum(f)/SR) * env(n, .003, .55 if big else .3) + rng.normal(0, 1, n) * np.exp(-x*40) * (.35 if big else .2)
    return np.tanh(s * 1.6)
def glitch():
    n = int(SR * .26); s = np.round(rng.normal(0, 1, n) * 4) / 4; s *= (np.sin(2*np.pi*37*np.arange(n)/SR) > 0)
    s += np.sin(2*np.pi*1400*np.arange(n)/SR) * (np.arange(n) % 2400 < 1200) * .4
    return bp(s, 300, 7000) * np.linspace(1, 0, n)
def stinger():
    n = int(SR * 3.2); x = np.arange(n) / SR; s = np.zeros(n)
    for f in (233.1, 246.9, 349.2, 370.0, 493.9, 698.5): s += (2 * ((f * x) % 1) - 1) * .16
    s = bp(s, 120, 6000) * env(n, .004, 1.1) + rng.normal(0, 1, n) * np.exp(-x*6) * .5
    s += np.sin(2*np.pi*np.cumsum(28 + 70*np.exp(-x*5))/SR) * env(n, .002, .9) * 1.2
    return np.tanh(s * 1.4)
def riser(d):
    n = int(SR * d); x = np.arange(n) / SR; k = x / d
    tone = np.sin(2*np.pi*np.cumsum(180 + 900*k**2)/SR) * k**2 * (0.6 + 0.4*np.sin(2*np.pi*(4 + 18*k)*x))
    return tone * .5 + bp(rng.normal(0, 1, n) * k**3, 1500, 9000) * .6
def heartbeat(a, b, bpm0, bpm1):
    tt = a
    while tt < b:
        k = (tt - a) / (b - a); bpm = bpm0 + (bpm1 - bpm0) * k
        for off, g in ((0, 1), (.16, .7)):
            n = int(SR * .22); x = np.arange(n) / SR
            add(np.sin(2*np.pi*(48 + 30*np.exp(-x*30))*x) * env(n, .004, .07), tt + off, .9 * g * (.5 + .5*k))
        tt += 60 / bpm
def seg(a, b, fn, gain, pan=0):
    n = int((b - a) * SR)
    if n <= 0: return
    x = np.arange(n) / SR; s = fn(x, n); fade = np.minimum(1, np.minimum(x / .05, (n / SR - x) / .05)); add(s * fade, a, gain, pan)
def babble(n, voices=6, lo=250, hi=2600):
    s = np.zeros(n); x = np.arange(n) / SR
    for v in range(voices):
        syl = np.clip(np.sin(2*np.pi*rng.uniform(3, 5.5)*x + rng.uniform(0, 6)) + rng.uniform(-.2, .4), 0, 1) * (np.sin(2*np.pi*rng.uniform(.1, .3)*x + rng.uniform(0, 6)) > -.2)
        f0 = rng.uniform(110, 230); voice = np.sign(np.sin(2*np.pi*f0*x*(1 + .03*np.sin(2*np.pi*1.3*x)))) * .3 + rng.normal(0, .3, n)
        s += bp(voice, lo, hi) * syl
    return norm(s)

for c in cues:
    ty, at = c['type'], c['t']; end = c.get('end', at)
    if ty == 'hit': add(hit(True), at, .9)
    elif ty == 'hit2': add(hit(False), at, .45)
    elif ty == 'glitch': add(glitch(), at, .3, pan=.3)
    elif ty == 'stinger': add(stinger(), at, 1.0)
    elif ty == 'riser': add(riser(end - at), at, .55)
    elif ty == 'heart': heartbeat(at, end, c['bpm0'], c['bpm1'])
    elif ty == 'silence':
        a, b = int(at * SR), int(end * SR); f = 2400; L[max(0, a - f):a] *= np.linspace(1, 0, min(f, a)); R[max(0, a - f):a] *= np.linspace(1, 0, min(f, a)); L[a:b] = 0; R[a:b] = 0
    elif ty == 'stampfx':
        n = int(SR * .5); x = np.arange(n) / SR
        add(np.tanh((np.sin(2*np.pi*(70 + 60*np.exp(-x*30))*x) * env(n, .001, .12) + bp(rng.normal(0, 1, n), 400, 5000) * np.exp(-x*60) * .8) * 2), at, .5)
    elif ty == 'fogpad':
        seg(at, end, lambda x, n: (np.sin(2*np.pi*55*x) + np.sin(2*np.pi*82.4*x) + .6*np.sin(2*np.pi*110.3*x) + .4*np.sin(2*np.pi*164.8*x)) * np.sin(np.pi*x/(n/SR)), .1)
    elif ty == 'noclip':
        n = int(SR * 1.6); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 200, 6000) * np.sin(np.pi * np.minimum(x / 1.0, 1)) * np.exp(-np.maximum(x - 1, 0) * 6)
        s += np.sin(2*np.pi*np.cumsum(140 * np.exp(-x*2) + 30)/SR) * env(n, .5, .6) * .8
        add(np.tanh(s * 1.5), at - .9, .8)
    elif ty == 'clunk':
        n = int(SR * .7); x = np.arange(n) / SR
        add(np.tanh(np.sin(2*np.pi*(55 + 40*np.exp(-x*40))*x) * env(n, .001, .12) * 3 + bp(rng.normal(0, 1, n), 1500, 6000) * np.exp(-x*90)), at, .75)
    elif ty == 'buzzon':
        for k in range(4):
            n = int(SR * rng.uniform(.04, .12)); x = np.arange(n) / SR
            add(bp(np.sign(np.sin(2*np.pi*120*x)), 100, 3000) * .6 + rng.normal(0, .2, n), at + k * .13, .25)
    elif ty == 'pop':
        n = int(SR * 1.2); x = np.arange(n) / SR
        s = rng.normal(0, 1, n) * np.exp(-x*30) + np.sin(2*np.pi*3100*x) * np.exp(-x*8) * .3
        for k in range(14): i = int(rng.uniform(.02, .6) * SR); s[i:i + 200] += rng.normal(0, .8, 200)
        add(bp(s, 600, 11000), at, .7, pan=-.2)
    elif ty == 'steps':
        rate = c.get('rate', 2); heavy = c.get('heavy', 0); k = at
        while k < end:
            n = int(SR * .3); x = np.arange(n) / SR
            s = np.sin(2*np.pi*(60 if heavy else 90)*x) * env(n, .002, .05) + bp(rng.normal(0, 1, n), 200, 2500) * np.exp(-x*(40 if heavy else 60)) * .6
            add(s, k, .55 if heavy else .4, pan=rng.uniform(-.3, .3)); k += 1 / rate
    elif ty == 'crackle':
        d = c.get('dur', .12) + .15; n = int(SR * d); s = np.zeros(n)
        for k in range(int(30 * d) + 3): i = rng.integers(0, max(1, n - 300)); s[i:i + 300] += rng.normal(0, 1, 300) * np.exp(-np.arange(300) / 40)
        s += bp(2 * ((180 * np.arange(n) / SR) % 1) - 1, 150, 4000) * .25 * np.exp(-np.arange(n) / SR * 6)
        add(bp(s, 800, 12000), at, .35, pan=rng.uniform(-.6, .6))
    elif ty == 'flutter':
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 150, 1500) * (.5 + .5*np.sin(2*np.pi*24*x)) * (.6 + .4*np.sin(2*np.pi*.4*x)), .25, pan=.2)
    elif ty == 'ding':
        n = int(SR * 2.5); x = np.arange(n) / SR; add((np.sin(2*np.pi*1318*x) + .6*np.sin(2*np.pi*2637*x)) * env(n, .002, .7) * .5, at, .45)
    elif ty == 'slide':
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 60, 500) * (.6 + .4*np.sin(2*np.pi*7*x)), .3)
    elif ty == 'glug':
        for k in range(4):
            n = int(SR * .18); x = np.arange(n) / SR; add(np.sin(2*np.pi*np.cumsum(260 + 300*x/.18)/SR) * env(n, .01, .06), at + k * .22, .35)
    elif ty == 'creak':
        d = 2.2 if c.get('long') else .7; n = int(SR * d); x = np.arange(n) / SR
        f = 110 + 90 * np.sin(2*np.pi*.6*x/d) + 25 * rng.normal(0, 1, n).cumsum() / np.sqrt(np.arange(1, n + 1))
        s = bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 300, 3500) * (.5 + .5*np.abs(np.sin(2*np.pi*(9 + 6*x)*x))) * np.sin(np.pi * x / d)
        add(s, at, .4, pan=-.4)
    elif ty == 'chatter':
        n = int((end - at) * SR); s = babble(n) * np.sin(np.pi * np.arange(n) / n) ** .5
        add(bp(s, 200, 1600), at, .12, pan=.5)
    elif ty == 'whisper':
        n = int((end - at) * SR); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 2500, 8000) * np.clip(np.sin(2*np.pi*4.3*x) + .2, 0, 1) * np.sin(np.pi * x / (n / SR))
        add(s, at, .22, pan=.85); add(np.roll(s, 9000), at + .3, .14, pan=-.85)
    elif ty == 'tap':
        for k in range(2):
            n = int(SR * .12); x = np.arange(n) / SR; add(np.sin(2*np.pi*150*x) * env(n, .001, .02) + bp(rng.normal(0, 1, n), 300, 3000) * np.exp(-x*120) * .5, at + k * .18, .6, pan=.7)
    elif ty == 'tiles':
        for k in range(7):
            n = int(SR * .05); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 2000, 9000) * np.exp(-x*150) + np.sin(2*np.pi*3400*x) * np.exp(-x*90) * .4, at + k * rng.uniform(.12, .3), .35, pan=rng.uniform(-.4, .4))
    elif ty == 'steam':
        n = int(SR * 1.8); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 2500, 10000) * np.minimum(1, x / .05) * np.exp(-x*1.6), at, .35, pan=rng.uniform(-.6, .6))
    elif ty == 'bell':
        n = int(SR * 3); x = np.arange(n) / SR; add((np.sin(2*np.pi*2350*x) + .7*np.sin(2*np.pi*3130*x) + .3*np.sin(2*np.pi*5600*x)) * env(n, .001, .9) * .4, at, .5, pan=.2)
    elif ty == 'tinnitus':
        seg(at, end, lambda x, n: np.sin(2*np.pi*4100*x) * np.sin(np.pi * x / (n / SR)), .04)
    elif ty == 'rewind':
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 500, 6000) * (.6 + .4*np.sin(2*np.pi*(8 + 20*x)*x)) + np.sin(2*np.pi*np.cumsum(400 + 900*x/(n/SR))/SR) * .25, .3)
    elif ty == 'eject':
        n = int(SR * .5); x = np.arange(n) / SR; add(np.tanh(np.sin(2*np.pi*(80 + 50*np.exp(-x*40))*x) * env(n, .001, .1) * 3) + bp(rng.normal(0, 1, n), 1000, 5000) * np.exp(-x*50), at, .6)

def verb(x, big=False):
    y = x.copy().astype(np.float32)
    for d, g in ((0.043, .35), (0.071, .28), (0.113, .22), (0.167, .16), (0.239, .11), (0.331, .07), (0.47, .05)):
        k = int(d * SR); y[k:] += x[:-k] * g
    return y
L, R = verb(L), verb(np.roll(R, 37))
f = int(.4 * SR); fd = np.ones(N, np.float32); fd[:f] = np.linspace(0, 1, f); fd[-f:] = np.linspace(1, 0, f); L *= fd; R *= fd
mx = max(np.abs(L).max(), np.abs(R).max()); L, R = L / mx * .89, R / mx * .89
with wave.open(os.path.join(here, f'{V}_sfx.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.stack([L, R], 1) * 32767).astype(np.int16).tobytes())
print(V, 'sfx ok', DUR)
