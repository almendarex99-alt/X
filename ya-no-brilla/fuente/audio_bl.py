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
CUT = [None]   # corte de plano: lo que suene después de este instante no se oye
def add(sig, at, gain=1.0, pan=0.0):
    if CUT[0] is not None:
        m = int((CUT[0] - at) * SR)
        if m <= 0: return
        if m < len(sig): sig = np.array(sig[:m], dtype=np.float64); f = min(480, m); sig[-f:] *= np.linspace(1, 0, f)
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
    if kind == 'heli':  # rotor de helicóptero + viento
        rot = (0.5 + 0.5 * np.sign(np.sin(2*np.pi*5.2*tt))) * np.exp(-((tt*5.2) % 1) * 6)
        return bp(rng.normal(0, 1, n), 40, 400) * rot * .18 + bp(rng.normal(0, 1, n), 300, 3000) * .03 + np.sin(2*np.pi*44*tt) * rot * .05
    if kind == 'rain':  # lluvia y zumbido de farola
        return bp(rng.normal(0, 1, n), 1500, 9000) * .08 + bp(rng.normal(0, 1, n), 200, 900) * .03 + np.sin(2*np.pi*120*tt) * .006
    if kind == 'logo':
        return np.sin(2*np.pi*36*tt) * .05 + brown(n) * .03
    if kind == 'lab':  # zumbido estéril, ventilación y pitidos
        s = bp(rng.normal(0, 1, n), 100, 900) * .03 + np.sin(2*np.pi*60*tt) * .015 + np.sin(2*np.pi*180*tt) * .006
        for k in range(int(n / SR / 1.5)):
            at = int((k * 1.5 + .3) * SR); m = int(SR * .08); y = np.arange(m) / SR
            if at + m < n: s[at:at + m] += np.sin(2*np.pi*1760*y) * np.exp(-y*30) * .03
        return s
    if kind == 'forest':  # viento, grillos y búho
        s = bp(rng.normal(0, 1, n), 150, 1200) * .05 * (.6 + .4*np.sin(2*np.pi*.08*tt)) + bp(rng.normal(0, 1, n), 4000, 6000) * (np.sin(2*np.pi*22*tt) > .3) * .01
        return s
    if kind == 'city':  # incendio, ciudad que arde, gemidos lejanos
        s = bp(rng.normal(0, 1, n), 30, 250) * .08 + brown(n) * .04
        cr = np.zeros(n); idx = rng.integers(0, n, int(n / SR * 40)); cr[idx] = rng.normal(0, 1, len(idx)); s += bp(cr, 800, 6000) * .5
        return s
    if kind == 'dawn':
        return bp(rng.normal(0, 1, n), 80, 700) * .06 * (.7 + .3*np.sin(2*np.pi*.1*tt)) + brown(n) * .03
    if kind == 'room':  # ventilador del PC, lluvia en la ventana, zumbido eléctrico
        return bp(rng.normal(0, 1, n), 80, 600) * .035 + np.sin(2*np.pi*120*tt) * .006 + bp(rng.normal(0, 1, n), 2000, 8000) * .02 * (.7 + .3*np.sin(2*np.pi*.2*tt))
    if kind == 'game':  # bosque del juego: viento, grillos, nada más
        return bp(rng.normal(0, 1, n), 120, 900) * .05 * (.6 + .4*np.sin(2*np.pi*.1*tt)) + bp(rng.normal(0, 1, n), 4200, 6200) * (np.sin(2*np.pi*20*tt) > .4) * .012
    if kind == 'morning':  # mañana: pájaros y tráfico lejano
        s = bp(rng.normal(0, 1, n), 60, 400) * .03
        for k in range(int(n / SR * 2)):
            at = int(rng.uniform(0, n / SR - .5) * SR); m = int(SR * .18); y = np.arange(m) / SR
            if at + m < n: s[at:at + m] += np.sin(2*np.pi*(3200 + 900*np.sin(2*np.pi*14*y))*y) * np.sin(np.pi*y/.18) * .02
        return s
    if kind == 'lobby':
        return brown(n) * .015
    if kind == 'eas':  # estática de televisión y zumbido
        return bp(rng.normal(0, 1, n), 1000, 8000) * .025 + np.sin(2*np.pi*60*tt) * .008 + bp(rng.normal(0, 1, n), 40, 200) * .02
    if kind in ('hall', 'sisroom'):  # casa de noche: tono de sala, nevera lejana, reloj y lluvia
        s = brown(n) * .025 + (np.sin(2*np.pi*60*tt) + .5*np.sin(2*np.pi*120*tt)) * .0035 + bp(rng.normal(0, 1, n), 2500, 9000) * .012 * (.7 + .3*np.sin(2*np.pi*.13*tt))
        for k in range(int(n / SR)):
            i = int(k * SR + (1 - (t0 % 1)) * SR) % max(1, n)
            m = min(400, n - i); s[i:i + m] += bp(rng.normal(0, 1, 400), 2500, 7000)[:m] * np.exp(-np.arange(m) / 40) * .05
        if kind == 'sisroom':
            s += bp(rng.normal(0, 1, n), 250, 700) * .006 * (1 + .4*np.sin(2*np.pi*4*tt))
        return s
    if kind == 'dark':  # sin luz: casi silencio, viento fuera y crujidos de la casa
        s = bp(rng.normal(0, 1, n), 100, 600) * .02 * (.6 + .4*np.sin(2*np.pi*.07*tt)) + brown(n) * .012
        for k in range(int(n / SR / 6)):
            i = int(rng.uniform(0, max(1, n - SR))); m = int(SR * .5); x = np.arange(m) / SR
            s[i:i + m] += bp(2 * ((np.cumsum(140 + 60*np.sin(2*np.pi*2*x)) / SR) % 1) - 1, 200, 1500) * np.sin(np.pi*x/.5) * .02
        return s
    if kind == 'nbdawn':  # amanecer: pájaros, casa en calma
        s = brown(n) * .02 + (np.sin(2*np.pi*60*tt)) * .003
        for k in range(int(n / SR * 1.5)):
            i = int(rng.uniform(0, max(1, n - SR))); m = int(SR * rng.uniform(.08, .2)); x = np.arange(m) / SR
            f = rng.uniform(2800, 5200) + 900*np.sin(2*np.pi*rng.uniform(8, 20)*x); s[i:i + m] += np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi*x/(m/SR)) * .03
        return s
    if kind == 'indoor':  # piso a oscuras: lluvia en los cristales, nevera, zumbido
        s = bp(rng.normal(0, 1, n), 150, 1800) * .03 * (.7 + .3*np.sin(2*np.pi*.11*tt)) + (np.sin(2*np.pi*50*tt) + .5*np.sin(2*np.pi*100*tt)) * .004
        for k in range(int(n / SR * 6)):
            i = int(rng.uniform(0, max(1, n - 600))); m = 600; s[i:i + m] += bp(rng.normal(0, 1, m), 2000, 8000) * np.exp(-np.arange(m)/80) * .02
        return s
    if kind == 'elev':  # cabina: zumbido del fluorescente, ventilador, cables
        return (np.sin(2*np.pi*100*tt) + .4*np.sin(2*np.pi*200*tt)) * .006 + bp(rng.normal(0, 1, n), 150, 1200) * .025 + bp(rng.normal(0, 1, n), 3000, 9000) * .006
    if kind == 'office':  # cuarto de seguridad: zumbido de monitores
        return np.sin(2*np.pi*15700*tt) * .002 + bp(rng.normal(0, 1, n), 100, 900) * .02 + np.sin(2*np.pi*60*tt) * .005
    if kind == 'phone':  # calle a las 3 de la madrugada: tráfico lejano, viento suave
        return bp(rng.normal(0, 1, n), 80, 700) * .03 * (.7 + .3*np.sin(2*np.pi*.08*tt)) + bp(rng.normal(0, 1, n), 2000, 7000) * .005
    if kind == 'street':
        return bp(rng.normal(0, 1, n), 60, 600) * .045 + bp(rng.normal(0, 1, n), 1500, 6000) * .008 + np.sin(2*np.pi*120*tt) * .003
    if kind == 'car':  # dentro del coche: motor y rodadura
        return (np.sin(2*np.pi*42*tt) * .5 + np.sin(2*np.pi*84*tt) * .25) * .03 + bp(rng.normal(0, 1, n), 60, 500) * .07 + bp(rng.normal(0, 1, n), 800, 3000) * .01
    if kind == 'tape':
        return bp(rng.normal(0, 1, n), 2000, 11000) * .03 + np.sin(2*np.pi*50*tt) * .01
    if kind == 'morgue':  # depósito con luz: reactancias de los fluorescentes, compresor de las cámaras frigoríficas, alguna gota
        s = bp(np.sign(np.sin(2*np.pi*100*tt)) * .5 + np.sin(2*np.pi*50*tt) + .3*np.sin(2*np.pi*150*tt), 60, 2500) * .02
        s += (np.sin(2*np.pi*49.6*tt) + .6*np.sin(2*np.pi*99.2*tt)) * .012 * (1 + .1*np.sin(2*np.pi*.17*tt)) + bp(rng.normal(0, 1, n), 60, 500) * .035
        s += bp(rng.normal(0, 1, n), 2500, 8000) * .004
        for k in range(int(n / SR / 4)):
            i = int(rng.uniform(0, max(1, n - SR * .5))); m = int(SR * .5); y = np.arange(m) / SR
            d = np.sin(2*np.pi*np.cumsum(600 + 900*np.minimum(y / .025, 1))/SR) * np.exp(-y*45)
            for dd, gg in ((.031, .5), (.067, .35), (.11, .22)): k2 = int(dd * SR); d[k2:] += d[:-k2] * gg
            s[i:i + m] += d * .02
        return s
    if kind == 'morgdark':  # sin corriente: el compresor parado, aire quieto, la chapa que se contrae, alguna gota
        s = brown(n) * .018 + bp(rng.normal(0, 1, n), 40, 260) * .018
        for k in range(int(n / SR / 2.5)):
            i = int(rng.uniform(0, max(1, n - SR * .5))); m = int(SR * .5); y = np.arange(m) / SR
            if rng.random() < .5: d = np.sin(2*np.pi*rng.uniform(900, 1700)*y) * np.exp(-y*50) * .012   # tic de la chapa
            else:
                d = np.sin(2*np.pi*np.cumsum(600 + 900*np.minimum(y / .025, 1))/SR) * np.exp(-y*45) * .016
                for dd, gg in ((.031, .5), (.067, .35), (.11, .22)): k2 = int(dd * SR); d[k2:] += d[:-k2] * gg
            s[i:i + m] += d
        return s
    if kind == 'er':  # urgencias: ventilación, voces lejanas y pitidos de otros monitores
        s = bp(rng.normal(0, 1, n), 100, 900) * .03 + bp(rng.normal(0, 1, n) * np.clip(np.sin(2*np.pi*4.1*tt) * np.sin(2*np.pi*.23*tt) + .2, 0, 1) + rng.normal(0, .3, n) * np.clip(np.sin(2*np.pi*3.3*tt + 2) * np.sin(2*np.pi*.17*tt + 1), 0, 1), 300, 1500) * .016 + np.sin(2*np.pi*60*tt) * .004
        for k in range(int(n / SR / 1.1)):
            i = int(rng.uniform(0, max(1, n - SR * .2))); m = int(SR * .1); y = np.arange(m) / SR
            s[i:i + m] += np.sin(2*np.pi*rng.choice([1500, 1760, 2093])*y) * np.minimum(1, (0.1 - y) / .01) * .006
        return s
    if kind == 'odark':  # cuarto de seguridad sin luz: nada más que el aire
        return brown(n) * .02 + bp(rng.normal(0, 1, n), 80, 400) * .01
    if kind == 'taller':  # taller de noche: nave vacía, compresor lejano, reactancia de la luz de emergencia, chapa que se contrae
        s = bp(rng.normal(0, 1, n), 30, 180) * .035 + (np.sin(2*np.pi*49.7*tt) + .5*np.sin(2*np.pi*99.4*tt)) * .006 + bp(np.sign(np.sin(2*np.pi*100*tt)), 100, 1800) * .004 + brown(n) * .02
        for k in range(int(n / SR / 3.5)):
            i = int(rng.uniform(0, max(1, n - SR * .4))); m = int(SR * .4); y = np.arange(m) / SR
            s[i:i + m] += np.sin(2*np.pi*rng.uniform(700, 1500)*y) * np.exp(-y*60) * .02 + bp(rng.normal(0, 1, m), 900, 5000) * np.exp(-y*120) * .012
        return s
    if kind == 'desk':  # mesa con flexo: tono de sala y el transformador del flexo
        return brown(n) * .018 + bp(rng.normal(0, 1, n), 120, 900) * .01 + np.sin(2*np.pi*100*tt) * .003
    if kind == 'scope':  # osciloscopio y frecuencímetro: ventilador del aparato, zumbido, silbido de línea del tubo
        return bp(rng.normal(0, 1, n), 200, 1600) * .025 + (np.sin(2*np.pi*50*tt) + .4*np.sin(2*np.pi*150*tt)) * .006 + np.sin(2*np.pi*15625*tt) * .0015 + brown(n) * .012
    if kind == 'ctrl':  # sala de control: monitores de tubo, el vídeo en reposo, el flexo
        return np.sin(2*np.pi*15625*tt) * .0018 + (np.sin(2*np.pi*50*tt) + .5*np.sin(2*np.pi*100*tt)) * .007 + bp(rng.normal(0, 1, n), 120, 1000) * .016 + brown(n) * .016
    if kind in S11Z: return s11zone(kind, n, tt)
    if kind in S12Z: return s12zone(kind, n, tt)
    if kind in S13Z: return s13zone(kind, n, tt)
    if kind in S14Z: return s14zone(kind, n, tt)
    if kind in S15Z: return s15zone(kind, n, tt)
    if kind in S16Z: return s16zone(kind, n, tt)
    if kind in S17Z: return s17zone(kind, n, tt)
    if kind in S18Z: return s18zone(kind, n, tt)
    if kind in S19Z: return s19zone(kind, n, tt)
    if kind in S20Z: return s20zone(kind, n, tt)
    if kind in S21Z: return s21zone(kind, n, tt)
    if kind in S22Z: return s22zone(kind, n, tt)
    if kind in S23Z: return s23zone(kind, n, tt)
    if kind in S24Z: return s24zone(kind, n, tt)
    if kind in S25Z: return s25zone(kind, n, tt)
    if kind in S26Z: return s26zone(kind, n, tt)
    return np.zeros(n)

exec(open(os.path.join(here, 's11fx.py')).read())
S12Z, S12FX = (), ()
if os.path.exists(os.path.join(here, 's12fx.py')): exec(open(os.path.join(here, 's12fx.py')).read())
S13Z, S13FX = (), ()
if os.path.exists(os.path.join(here, 's13fx.py')): exec(open(os.path.join(here, 's13fx.py')).read())
S14Z, S14FX = (), ()
if os.path.exists(os.path.join(here, 's14fx.py')): exec(open(os.path.join(here, 's14fx.py')).read())
S15Z, S15FX = (), ()
if os.path.exists(os.path.join(here, 's15fx.py')): exec(open(os.path.join(here, 's15fx.py')).read())
S16Z, S16FX = (), ()
if os.path.exists(os.path.join(here, 's16fx.py')): exec(open(os.path.join(here, 's16fx.py')).read())
S17Z, S17FX = (), ()
if os.path.exists(os.path.join(here, 's17fx.py')): exec(open(os.path.join(here, 's17fx.py')).read())
S18Z, S18FX = (), ()
if os.path.exists(os.path.join(here, 's18fx.py')): exec(open(os.path.join(here, 's18fx.py')).read())
S19Z, S19FX = (), ()
if os.path.exists(os.path.join(here, 's19fx.py')): exec(open(os.path.join(here, 's19fx.py')).read())
S20Z, S20FX = (), ()
if os.path.exists(os.path.join(here, 's20fx.py')): exec(open(os.path.join(here, 's20fx.py')).read())
S21Z, S21FX = (), ()
if os.path.exists(os.path.join(here, 's21fx.py')): exec(open(os.path.join(here, 's21fx.py')).read())
S22Z, S22FX = (), ()
if os.path.exists(os.path.join(here, 's22fx.py')): exec(open(os.path.join(here, 's22fx.py')).read())
S23Z, S23FX = (), ()
if os.path.exists(os.path.join(here, 's23fx.py')): exec(open(os.path.join(here, 's23fx.py')).read())
S24Z, S24FX = (), ()
if os.path.exists(os.path.join(here, 's24fx.py')): exec(open(os.path.join(here, 's24fx.py')).read())
S25Z, S25FX = (), ()
if os.path.exists(os.path.join(here, 's25fx.py')): exec(open(os.path.join(here, 's25fx.py')).read())
S26Z, S26FX = (), ()
if os.path.exists(os.path.join(here, 's26fx.py')): exec(open(os.path.join(here, 's26fx.py')).read())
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
    CUT[0] = c.get('cut')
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
    elif ty == 'missile':
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 400, 7000) * (x / (n / SR)) ** 1.5 + np.sin(2*np.pi*np.cumsum(1400 - 900*x/(n/SR))/SR) * (x/(n/SR))**2 * .3, .5)
    elif ty == 'boom':
        d = 1.5 if c.get('small') else 6.0; n = int(SR * d); x = np.arange(n) / SR
        s = np.tanh((bp(rng.normal(0, 1, n), 20, 400) * np.exp(-x * (2.2 if d > 2 else 4)) * 3 + np.sin(2*np.pi*np.cumsum(25 + 50*np.exp(-x*3))/SR) * np.exp(-x*1.2) * 2) * 1.5)
        s += bp(rng.normal(0, 1, n), 1000, 8000) * np.exp(-x*8) * .6
        add(s, at, 1.0)
    elif ty == 'thunder':
        n = int(SR * 4); x = np.arange(n) / SR; add(np.tanh(bp(rng.normal(0, 1, n), 25, 300) * np.exp(-x*1.1) * (1 + .6*np.sin(2*np.pi*3*x)) * 2.5), at, .6, pan=-.3)
    elif ty == 'logo':
        n = int(SR * 3); x = np.arange(n) / SR; s = np.sin(2*np.pi*np.cumsum(55 + 30*np.exp(-x*4))/SR) * np.exp(-x*1.2) + sum(np.sin(2*np.pi*f*x) * np.exp(-x*1.6) * .12 for f in (880, 1320, 1760, 2640))
        add(s, at, .7)
    elif ty == 'vial':
        for k in range(3):
            n = int(SR * .6); x = np.arange(n) / SR; add((np.sin(2*np.pi*3150*x) + .6*np.sin(2*np.pi*4720*x)) * np.exp(-x*9), at + k*.09, .25, pan=.2)
    elif ty == 'heli':
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 40, 500) * (0.4 + 0.6*np.exp(-((x*5.5) % 1)*5)) * (.5 + .5*np.sin(np.pi*x/(n/SR))), .45, pan=-.4)
    elif ty == 'crow':
        for k in range(3):
            n = int(SR * .35); x = np.arange(n) / SR; f = 650 + 200*np.sin(2*np.pi*3*x); add(bp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) + rng.normal(0, .5, n), 500, 3500) * np.sin(np.pi*x/.35) * .35, at + k*.5, .35, pan=.5)
    elif ty == 'groan':
        n = int(SR * 2.2); x = np.arange(n) / SR; f0 = rng.uniform(85, 120); f = f0 * (1 + .15*np.sin(2*np.pi*.7*x) - .1*x)
        v = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * .5 + rng.normal(0, .35, n); s = bp(v, 150, 1400) * np.sin(np.pi*x/2.2) ** .7 * (.7 + .3*np.sin(2*np.pi*5*x))
        add(s, at, .45, pan=rng.uniform(-.6, .6))
    elif ty == 'siren':
        seg(at, end, lambda x, n: np.sin(2*np.pi*np.cumsum(700 + 350*np.sin(2*np.pi*.45*x))/SR) * .5, .12, pan=.4)
    elif ty == 'stomp':
        k = at; rate = c.get('rate', 1)
        while k < end:
            n = int(SR * .7); x = np.arange(n) / SR; add(np.tanh((np.sin(2*np.pi*(38 + 40*np.exp(-x*25))*x) * env(n, .002, .18) + bp(rng.normal(0, 1, n), 100, 1500) * np.exp(-x*30) * .7) * 2.5), k, .9); k += 1 / rate
    elif ty == 'wind':
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 100, 900) * (.6 + .4*np.sin(2*np.pi*.15*x)), .25)
    elif ty == 'notify':
        for k, f in enumerate((880, 1320)):
            n = int(SR * .25); x = np.arange(n) / SR; add(np.sin(2*np.pi*f*x) * np.exp(-x*12) * .5, at + k*.09, .35)
    elif ty == 'click':
        n = int(SR * .05); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 2000, 9000) * np.exp(-x*200) + np.sin(2*np.pi*2600*x) * np.exp(-x*150) * .5, at, .5)
    elif ty == 'error':
        n = int(SR * .45); x = np.arange(n) / SR; add(np.sign(np.sin(2*np.pi*180*x)) * np.exp(-x*5) * .4 * ((x % .2) < .15), at, .35)
    elif ty == 'feedback':
        seg(at, end, lambda x, n: np.sin(2*np.pi*np.cumsum(2400 + 400*x/(n/SR))/SR) * (x/(n/SR))**2 * (1 + .3*np.sin(2*np.pi*9*x)) + bp(rng.normal(0, 1, n), 300, 4000) * .15 * (x/(n/SR)), .18)
    elif ty == 'wav':
        with wave.open(os.path.join(here, c['file'])) as w:
            sr = w.getframerate(); ch = w.getnchannels(); y = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
        if ch == 2: y = y.reshape(-1, 2).mean(1)
        if sr != SR: y = np.interp(np.arange(int(len(y) * SR / sr)) * sr / SR, np.arange(len(y)), y)
        add(y, at, c.get('gain', 1.0), pan=c.get('pan', 0))
    elif ty == 'eas':
        seg(at, end, lambda x, n: (np.sin(2*np.pi*853*x) + np.sin(2*np.pi*960*x)) * .5, c.get('gain', .16))
    elif ty == 'step':
        surf = c.get('surf', 'wood'); kid = c.get('kid'); soft = c.get('soft'); n = int(SR * .35); x = np.arange(n) / SR
        if surf in ('wood', 'roof'):
            s = np.sin(2*np.pi*(95 if not kid else 130)*x) * env(n, .002, .05) + bp(rng.normal(0, 1, n), 300, 3200) * np.exp(-x*45) * .7
            if surf == 'roof': s += bp(rng.normal(0, 1, n), 900, 5000) * np.exp(-x*25) * .4
        elif surf == 'wet':
            s = np.sin(2*np.pi*100*x) * env(n, .002, .04) * .7 + bp(rng.normal(0, 1, n), 700, 6000) * np.exp(-x*28) * .9 + bp(rng.normal(0, 1, n), 2500, 9000) * np.exp(-x*12) * .25
        elif surf == 'boot':
            s = np.tanh(np.sin(2*np.pi*(70 + 30*np.exp(-x*40))*x) * env(n, .002, .07) * 2) + bp(rng.normal(0, 1, n), 500, 5000) * np.exp(-x*30) * .7
        elif surf == 'stone':
            s = bp(rng.normal(0, 1, n), 900, 7000) * np.exp(-x*70) + np.sin(2*np.pi*130*x) * env(n, .001, .03) * .7
            for dd, gg in ((.05, .4), (.11, .25), (.19, .14)): k2 = int(dd * SR); s[k2:] += s[:-k2] * gg
        elif surf == 'heel':
            s = (np.sin(2*np.pi*2400*x) * np.exp(-x*90) * .5 + bp(rng.normal(0, 1, n), 1500, 9000) * np.exp(-x*160) + np.sin(2*np.pi*180*x) * env(n, .001, .02) * .5)
            for dd, gg in ((.04, .4), (.09, .25), (.16, .14)): k2 = int(dd * SR); s[k2:] += s[:-k2] * gg
        elif surf == 'tile':
            s = bp(rng.normal(0, 1, n), 800, 6000) * np.exp(-x*70) + np.sin(2*np.pi*120*x) * env(n, .001, .03) * .6
        elif surf == 'grass':
            s = bp(rng.normal(0, 1, n), 1500, 7000) * np.exp(-x*22) * .8 + np.sin(2*np.pi*80*x) * env(n, .003, .03) * .4
        else:
            s = bp(rng.normal(0, 1, n), 1200, 6000) * np.exp(-x*60) + np.sin(2*np.pi*120*x) * env(n, .001, .03) * .6
        g = (.32 if kid else .48) * (.55 if soft else 1) * c.get('gain', 1)
        if c.get('far'): s = bp(s, 60, 2200)
        add(s, at, g, pan=(-.35 if c.get('far') else rng.uniform(-.15, .15)))
        cr = c.get('creak', 0)
        if cr and surf == 'wood' and (cr >= 2 or rng.uniform() < .55):
            d = rng.uniform(.25, .45); m = int(SR * d); x = np.arange(m) / SR; f0 = rng.uniform(170, 320)
            f = f0 * (1 + .35*np.sin(np.pi*x/d)) ; ss = bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 250, 3000) * (.5 + .5*np.abs(np.sin(2*np.pi*rng.uniform(18, 35)*x))) * np.sin(np.pi*x/d)
            add(ss, at + .02, .22 if cr < 2 else .34, pan=rng.uniform(-.3, .3))
    elif ty == 'chairsqueak':
        n = int(SR * .55); x = np.arange(n) / SR; f = 1050 + 250*np.sin(2*np.pi*2.2*x)
        add(bp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * (.5 + .5*(np.sin(2*np.pi*31*x) > 0)), 700, 4000) * np.sin(np.pi*x/.55) * .5 + bp(rng.normal(0, 1, n), 100, 800) * .2 * np.sin(np.pi*x/.55), at, .28, pan=.2)
    elif ty == 'chairroll':
        n = int(SR * .85); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 70, 900) * (.6 + .4*np.sin(2*np.pi*18*x)) * np.sin(np.pi*np.minimum(x/.85, 1))
        m = int(SR * .2); s[-m:] += (np.sin(2*np.pi*90*np.arange(m)/SR) * np.exp(-np.arange(m)/SR*30))[:m] * .6
        add(s, at, .42, pan=.25)
    elif ty == 'typing':
        k = at
        while k < end:
            n = int(SR * .05); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 2000, 8000) * np.exp(-x*250) + np.sin(2*np.pi*rng.uniform(160, 230)*x) * np.exp(-x*90) * .5, k, .13 * c.get('gain', 1.0), pan=.35)
            k += rng.uniform(.06, .19) if rng.uniform() < .85 else rng.uniform(.3, .7)
    elif ty == 'tvon':
        n = int(SR * 1.0); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*(55 + 30*np.exp(-x*20))*x) * env(n, .001, .15) * 3) * .7 + bp(rng.normal(0, 1, n), 1000, 9000) * np.exp(-x*3) * .5 + np.sin(2*np.pi*11800*x) * .04 * (x > .1)
        add(s, at, .6, pan=-.3)
    elif ty == 'cloth':
        n = int(SR * .45); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 700, 5000) * np.sin(np.pi*x/.45) ** 2 * (.6 + .4*np.sin(2*np.pi*9*x)), at, .14)
    elif ty == 'pat':
        n = int(SR * .2); x = np.arange(n) / SR; s = np.sin(2*np.pi*140*x) * env(n, .001, .03) + bp(rng.normal(0, 1, n), 400, 4000) * np.exp(-x*80) * .6
        if c.get('rattle'):
            for k in range(5): i = int(rng.uniform(.01, .15) * SR); s[i:i + 300] += np.sin(2*np.pi*rng.uniform(2500, 4500)*np.arange(300)/SR) * np.exp(-np.arange(300)/60) * .5
        add(s, at, .42, pan=.3)
    elif ty == 'thud':
        n = int(SR * .3); x = np.arange(n) / SR; add(np.sin(2*np.pi*(100 + 40*np.exp(-x*40))*x) * env(n, .002, .08) + bp(rng.normal(0, 1, n), 300, 3000) * np.exp(-x*60) * .5, at, .25 if c.get('soft') else .5)
    elif ty == 'pickup':
        n = int(SR * .2); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 1500, 7000) * np.exp(-x*40) * .5 + np.sin(2*np.pi*1800*x) * np.exp(-x*120) * .4, at, .25, pan=.3)
    elif ty in ('unlock', 'flash'):
        n = int(SR * .12); x = np.arange(n) / SR; add(np.sin(2*np.pi*(2400 if ty == 'unlock' else 3100)*x) * np.exp(-x*90) * .6 + bp(rng.normal(0, 1, n), 2000, 9000) * np.exp(-x*300), at, .28)
    elif ty == 'knobtouch':
        n = int(SR * .2); x = np.arange(n) / SR; add(np.sin(2*np.pi*2650*x) * np.exp(-x*35) * .5 + np.sin(2*np.pi*4100*x) * np.exp(-x*50) * .3, at, .22, pan=-.4)
    elif ty in ('latch', 'lock', 'doorclose', 'knobsnap'):
        n = int(SR * .5); x = np.arange(n) / SR; s = np.zeros(n)
        for k, (dt, f) in enumerate(((0, 1800), (.07, 1250)) if ty != 'knobsnap' else ((0, 2200),)):
            i = int(dt * SR); m = n - i; xx = np.arange(m) / SR; s[i:] += (np.sin(2*np.pi*f*xx) * np.exp(-xx*45) + bp(rng.normal(0, 1, m), 1500, 9000) * np.exp(-xx*200)) * (1 if k == 0 else .7)
        if ty == 'doorclose': s += np.tanh(np.sin(2*np.pi*(70 + 30*np.exp(-x*30))*x) * env(n, .001, .12) * 3) * .8
        add(s, at, .55 if ty != 'knobsnap' else .5, pan=-.4)
    elif ty == 'bump':
        n = int(SR * .5); x = np.arange(n) / SR; s = np.tanh(np.sin(2*np.pi*(85 + 40*np.exp(-x*30))*x) * env(n, .001, .1) * 3) + np.sin(2*np.pi*310*x) * np.exp(-x*25) * .4 + bp(rng.normal(0, 1, n), 300, 4000) * np.exp(-x*50) * .6
        add(s, at, .8)
    elif ty == 'scrape':
        n = int(SR * .4); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 200, 2500) * (.5 + .5*np.sign(np.sin(2*np.pi*42*x))) * np.sin(np.pi*x/.4), at, .45)
    elif ty == 'glass':
        n = int(SR * 1.6); x = np.arange(n) / SR; s = np.tanh(np.sin(2*np.pi*(90 + 50*np.exp(-x*30))*x) * env(n, .001, .08) * 3) * .7 + bp(rng.normal(0, 1, n), 2000, 12000) * np.exp(-x*9) * .8
        for k in range(60):
            i = int(rng.exponential(.15) * SR); i = min(i, n - 3000); m = 3000; xx = np.arange(m) / SR
            s[i:i + m] += np.sin(2*np.pi*rng.uniform(3000, 9000)*xx) * np.exp(-xx*rng.uniform(25, 70)) * rng.uniform(.2, .6)
        add(s, at, 1.0)
    elif ty == 'crunch':
        n = int(SR * .4); s = bp(rng.normal(0, 1, n), 2500, 10000) * np.exp(-np.arange(n)/SR*18) * .6
        for k in range(14):
            i = int(rng.uniform(0, .2) * SR); m = 1500; xx = np.arange(m) / SR; s[i:i + m] += np.sin(2*np.pi*rng.uniform(3500, 8000)*xx) * np.exp(-xx*80) * .4
        add(s, at, .6)
    elif ty == 'drip':
        n = int(SR * .5); x = np.arange(n) / SR; f = 600 + 900 * np.minimum(x / .025, 1)
        s = np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-x*45)
        for dd, gg in ((.031, .5), (.067, .35), (.11, .22), (.17, .12)): k2 = int(dd * SR); s[k2:] += s[:-k2] * gg
        add(s, at, .26, pan=-.35)
    elif ty == 'kitchen':
        k = at
        while k < end:
            if rng.uniform() < .55:
                n = int(SR * .4); x = np.arange(n) / SR; add(bp(np.sin(2*np.pi*rng.uniform(900, 2400)*x) * np.exp(-x*30) + rng.normal(0, .3, n) * np.exp(-x*60), 200, 1500), k, .16, pan=.5)
            else:
                n = int(SR * .9); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 80, 700) * np.sin(np.pi*x/.9) * (.6 + .4*np.sin(2*np.pi*3*x)), k, .14, pan=.5)
            k += rng.uniform(1.2, 3.2)
    elif ty == 'thingstep':
        n = int(SR * .9); x = np.arange(n) / SR; s = np.tanh(np.sin(2*np.pi*(48 + 30*np.exp(-x*20))*x) * env(n, .003, .2) * 2.5) + bp(rng.normal(0, 1, n), 120, 1400) * np.exp(-x*20) * .5
        if c.get('stair'):
            d = .6; m = int(SR * d); xx = np.arange(m) / SR; s[:m] += bp(2 * ((np.cumsum(120 + 80*np.sin(np.pi*xx/d)) / SR) % 1) - 1, 200, 2000) * np.sin(np.pi*xx/d) * .5
        if c.get('far'): s = bp(s, 30, 900)
        add(s, at, c.get('gain', .5), pan=rng.uniform(-.2, .2))
    elif ty == 'monbeep':
        n = int(SR * .9); x = np.arange(n) / SR; add(np.sin(2*np.pi*2000*x) * (x < .12) * .5 + bp(rng.normal(0, 1, n), 800, 7000) * np.minimum(1, x / .3) * .12, at, .4)
    elif ty == 'nosignal':
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 500, 8000) * .8, .32)
    elif ty == 'knob':
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 1500, 6000) * (.4 + .6*(np.sin(2*np.pi*23*x) > .3)) * (.6 + .4*np.sin(2*np.pi*.9*x)) + bp(np.sign(np.sin(2*np.pi*np.cumsum(700 + 200*x)/SR)), 600, 3000) * .15, .3, pan=-.4)
    elif ty == 'knock':
        n = int(SR * .4); x = np.arange(n) / SR; s = np.sin(2*np.pi*120*x) * env(n, .001, .04) + (np.sin(2*np.pi*230*x) + .6*np.sin(2*np.pi*360*x)) * np.exp(-x*22) * .5 + bp(rng.normal(0, 1, n), 800, 5000) * np.exp(-x*150) * .4
        add(s, at, .45 if c.get('soft') else .65, pan=c.get('pan', -.4))
    elif ty == 'bang':
        n = int(SR * .9); x = np.arange(n) / SR; s = np.tanh((np.sin(2*np.pi*(65 + 40*np.exp(-x*25))*x) * env(n, .001, .15) * 3 + (np.sin(2*np.pi*190*x) + .5*np.sin(2*np.pi*290*x)) * np.exp(-x*14) * .6) * 1.6)
        for k in range(4): i = int(rng.uniform(.03, .2) * SR); m = 900; s[i:i + m] += np.sin(2*np.pi*rng.uniform(1500, 2600)*np.arange(m)/SR) * np.exp(-np.arange(m)/120) * .35
        add(s, at, c.get('gain', .8), pan=-.35)
    elif ty == 'strain':
        seg(at, end, lambda x, n: bp(2 * ((np.cumsum(90 + 40*np.sin(2*np.pi*.5*x)) / SR) % 1) - 1, 150, 1800) * (.3 + .7*np.abs(np.sin(2*np.pi*1.05*x))) * (.5 + .5*(np.sin(2*np.pi*17*x) > 0)), .22, pan=-.35)
    elif ty == 'breaker':
        n = int(SR * 1.4); x = np.arange(n) / SR; hum = (np.sin(2*np.pi*50*x) + .5*np.sin(2*np.pi*100*x) + .3*np.sin(2*np.pi*150*x)) * np.clip(1 - x / .35, 0, 1) * np.exp(-x*2)
        s = hum * .6 + np.tanh(np.sin(2*np.pi*(60 + 30*np.exp(-x*40))*x) * env(n, .001, .1) * 3) * (x > .3) * .8 + bp(rng.normal(0, 1, n), 1000, 7000) * np.exp(-np.maximum(x - .3, 0)*40) * (x > .3) * .5
        add(s, at - .3, .75)
    elif ty == 'powerup':
        n = int(SR * 2); x = np.arange(n) / SR; s = (np.sin(2*np.pi*50*x) + .5*np.sin(2*np.pi*100*x)) * np.minimum(1, x / .6) * np.exp(-np.maximum(x - 1.2, 0)*3) * .3 + np.tanh(np.sin(2*np.pi*70*x) * env(n, .001, .08) * 3) * .6
        add(s, at, .55)
    elif ty == 'radioon':
        n = int(SR * .8); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 300, 6000) * np.exp(-x*3) * .8 + np.sin(2*np.pi*1000*x) * (x < .15) * .4, at, .55, pan=.3)
    elif ty == 'radiostatic':
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 300, 3500) * (.8 + .2*np.sin(2*np.pi*.3*x)), .07, pan=.3)
    elif ty == 'radiooff':
        n = int(SR * .15); x = np.arange(n) / SR; add(np.sin(2*np.pi*1600*x) * np.exp(-x*80) * .6 + bp(rng.normal(0, 1, n), 300, 6000) * (x < .05) * .6, at, .45, pan=.3)
    elif ty == 'breath3':
        n = int((end - at) * SR); x = np.arange(n) / SR; s = np.zeros(n)
        for (lo, hi, ph, f0) in ((250, 900, 0, 0), (700, 1800, .4, 0), (120, 500, .8, 68)):
            cyc = np.maximum(0, np.sin(2*np.pi*x/2.4 + ph*6.28)) ** 1.5
            v = bp(rng.normal(0, 1, n), lo, hi) * cyc
            if f0: v += bp(np.sign(np.sin(2*np.pi*np.cumsum(f0 + 6*np.sin(2*np.pi*.7*x))/SR)), 80, 400) * cyc * .4
            s += v
        add(s * np.minimum(1, np.minimum(x / .8, (x[-1] - x + 1e-3) / .8)), at, .38, pan=-.35)
    elif ty == 'ringdist':
        k = at
        while k < end:
            for j, f in enumerate((1047, 1319, 1568, 1319)):
                n = int(SR * .2); x = np.arange(n) / SR; add(bp((np.sin(2*np.pi*f*x) + .3*np.sin(2*np.pi*2*f*x)) * np.exp(-x*12), 200, 1400), k + j * .17, .2, pan=.4)
            k += 2.0
    elif ty == 'car':
        n = int((end - at) * SR); x = np.arange(n) / SR; arr = np.clip(x / 3.4, 0, 1); rpm = 35 + 25 * (1 - arr) + 3*np.sin(2*np.pi*.5*x)
        s = bp(np.sign(np.sin(2*np.pi*np.cumsum(rpm)/SR)) * .6 + rng.normal(0, .3, n), 30, 500) * (.4 + .6*arr) + bp(rng.normal(0, 1, n), 300, 3000) * (1 - arr) * arr * 1.5
        i = int(3.2 * SR)
        if i < n - SR // 2: m = SR // 2; s[i:i + m] += bp(rng.normal(0, 1, m), 2000, 6000) * np.sin(np.pi*np.arange(m)/m) * .3
        add(s, at, .45, pan=.3)
    elif ty == 'cardoor':
        n = int(SR * .6); x = np.arange(n) / SR; add(np.tanh(np.sin(2*np.pi*(60 + 30*np.exp(-x*30))*x) * env(n, .001, .12) * 3) * .8 + bp(rng.normal(0, 1, n), 800, 5000) * np.exp(-x*40) * .4, at, .6, pan=.35)
    elif ty == 'ringout':
        seg(at, at + 1.5, lambda x, n: np.sin(2*np.pi*425*x) * .5, .12)
        n = int(SR * .1); add(bp(rng.normal(0, 1, n), 1000, 4000) * .4, at + 1.9, .2)
    elif ty == 'window':
        n = int(SR * .9); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 400, 4000) * (.5 + .5*np.sin(2*np.pi*13*x)) * np.sin(np.pi*x/.9) + np.sin(2*np.pi*90*x) * np.exp(-np.maximum(x - .8, 0)*40) * (x > .8) * .5, at, .32, pan=.2)
    elif ty == 'buzz':
        n = int(SR * .7); x = np.arange(n) / SR; add(bp(np.sign(np.sin(2*np.pi*170*x)), 100, 900) * (((x % .35) < .22)) * .6, at, .42)
    elif ty == 'whoosh':
        n = int(SR * .3); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 1500, 7000) * np.sin(np.pi*x/.3) ** 2, at, .18)
    elif ty == 'ptap':
        n = int(SR * .04); x = np.arange(n) / SR; add(np.sin(2*np.pi*1900*x) * np.exp(-x*300) * .4 + bp(rng.normal(0, 1, n), 2000, 8000) * np.exp(-x*400) * .3, at, .14)
    elif ty == 'keys':
        n = int(SR * .6); x = np.arange(n) / SR; s = np.zeros(n)
        for k in range(9):
            i = int(rng.uniform(0, .35) * SR); m = n - i; xx = np.arange(m) / SR; f = rng.uniform(2800, 7000)
            s[i:] += (np.sin(2*np.pi*f*xx) + .5*np.sin(2*np.pi*f*1.51*xx)) * np.exp(-xx*rng.uniform(18, 40)) * rng.uniform(.3, .7)
        add(s, at, .3, pan=.15)
    elif ty == 'keydrop':
        n = int(SR * 1.2); x = np.arange(n) / SR; s = np.zeros(n)
        for k, dt in enumerate((0, .09, .2, .27)):
            i = int(dt * SR); m = n - i; xx = np.arange(m) / SR; f = rng.uniform(2500, 6000)
            s[i:] += ((np.sin(2*np.pi*f*xx) + .6*np.sin(2*np.pi*f*1.37*xx)) * np.exp(-xx*14) + bp(rng.normal(0, 1, m), 1500, 8000) * np.exp(-xx*80)) * (1 - k*.2)
        s += bp(rng.normal(0, 1, n), 400, 6000) * np.exp(-x*12) * .6 * (x > .01)
        add(s, at, .7, pan=.1)
    elif ty == 'keyin':
        n = int(SR * .35); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 1500, 7000) * (.5 + .5*(np.sin(2*np.pi*60*x) > 0)) * np.exp(-x*8) + np.sin(2*np.pi*3200*x) * np.exp(-x*30) * .3, at, .35)
    elif ty == 'keyturn':
        n = int(SR * .5); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 1200, 6000) * np.minimum(1, x/.05) * np.exp(-x*6) * .4
        for dt, f in ((.22, 1400), (.3, 900)):
            i = int(dt * SR); m = n - i; xx = np.arange(m) / SR; s[i:] += (np.sin(2*np.pi*f*xx) * np.exp(-xx*50) + bp(rng.normal(0, 1, m), 1500, 8000) * np.exp(-xx*250)) * .9
        add(s, at, .6)
    elif ty == 'slam':
        n = int(SR * 2.2); x = np.arange(n) / SR; s = np.tanh((np.sin(2*np.pi*(55 + 40*np.exp(-x*30))*x) * env(n, .001, .2) * 3 + bp(rng.normal(0, 1, n), 200, 3000) * np.exp(-x*25)) * 1.5)
        s += (np.sin(2*np.pi*1600*x) * np.exp(-x*40) + bp(rng.normal(0, 1, n), 1500, 7000) * np.exp(-x*120)) * .5
        for dd, gg in ((.07, .5), (.15, .36), (.26, .24), (.41, .15), (.6, .09)): k2 = int(dd * SR); s[k2:] += s[:-k2] * gg
        add(s, at, .95, pan=-.3)
    elif ty == 'rings':
        n = int(SR * .7); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 1500, 7000) * np.sin(np.pi*x/.7) * .4
        for k in range(6): i = int(rng.uniform(0, .5) * SR); m = 2500; xx = np.arange(m) / SR; s[i:i + m] += np.sin(2*np.pi*rng.uniform(3000, 5200)*xx) * np.exp(-xx*60) * .4
        add(s, at, .35, pan=.3)
    elif ty in ('timer', 'timeroff'):
        n = int(SR * .4); x = np.arange(n) / SR; s = np.sin(2*np.pi*1800*x) * np.exp(-x*90) * .6 + bp(rng.normal(0, 1, n), 1500, 8000) * np.exp(-x*300)
        if ty == 'timer': s += np.sin(2*np.pi*100*x) * np.minimum(1, x/.1) * .08
        add(s, at, .55, pan=-.45)
        if ty == 'timer': seg(at + .1, at + 6.0, lambda x, n: (np.sin(2*np.pi*100*x) + .4*np.sin(2*np.pi*200*x)) * .5, .02, pan=-.45)
    elif ty == 'paper':
        n = int(SR * 1.2); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 1200, 9000) * (.4 + .6*np.abs(np.sin(2*np.pi*5*x))) * np.sin(np.pi*x/1.2) ** .6, at, .45 * c.get('gain', 1.0), pan=-.35)
    elif ty == 'rainwin':
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 500, 9000) * .8, .12)
    elif ty == 'whine':
        d = max(.3, end - at); n = int(SR * d); x = np.arange(n) / SR; k = x / d
        f = 1800 * (6.5 / 1.8) ** (k ** .7); ph = 2*np.pi*np.cumsum(f) / SR
        s = (np.sin(ph) + .35*np.sin(2*ph) + .15*np.sin(3*ph)) * (.25 + .75*k) * (1 + .15*np.sin(2*np.pi*31*x))
        s *= np.minimum(1, x / .05) * np.minimum(1, (d - x) / .03 + .2)
        add(s, at, .1, pan=0)
    elif ty == 'shutter':
        n = int(SR * .12); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 1500, 9000) * np.exp(-x*220) + np.sin(2*np.pi*2300*x) * np.exp(-x*160) * .5
        i = int(.03 * SR); s[i:] += (bp(rng.normal(0, 1, n - i), 1200, 7000) * np.exp(-np.arange(n - i)/SR*260)) * .7
        add(s, at, .45)
    elif ty == 'flashpop':
        big = c.get('big'); n = int(SR * (1.4 if big else .8)); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 2500, 12000) * np.exp(-x*90) * 1.2 + np.sin(2*np.pi*(90 + 60*np.exp(-x*60))*x) * env(n, .001, .09) * .9
        s += np.sin(2*np.pi*np.cumsum(7000 - 4500*np.minimum(1, x/.25))/SR) * np.exp(-x*9) * .12
        if big: s = np.tanh(s * 1.8) + bp(rng.normal(0, 1, n), 40, 300) * np.exp(-x*3) * .8
        add(s, at, 1.0 if big else .7)
    elif ty == 'ratchet':
        stuck = c.get('stuck'); k = 0
        for j in range(3 if stuck else 7):
            n = int(SR * .04); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 2000, 9000) * np.exp(-x*300) + np.sin(2*np.pi*3600*x) * np.exp(-x*200) * .4, at + j * (.07 if stuck else .05), .35)
        if stuck:
            n = int(SR * .15); x = np.arange(n) / SR; add(np.sin(2*np.pi*180*x) * env(n, .001, .03) * .6 + bp(rng.normal(0, 1, n), 500, 3000) * np.exp(-x*80) * .4, at + .22, .45)
    elif ty == 'springs':
        n = int(SR * .9); x = np.arange(n) / SR; s = np.zeros(n)
        for j in range(5):
            i = int(rng.uniform(0, .6) * SR); m = n - i; xx = np.arange(m) / SR; f = rng.uniform(300, 700)
            s[i:] += np.sin(2*np.pi*f*xx*(1 + .1*np.sin(2*np.pi*6*xx))) * np.exp(-xx*rng.uniform(8, 18)) * .4
        s += bp(rng.normal(0, 1, n), 150, 1200) * np.sin(np.pi*x/.9) * .3
        add(s, at, .3, pan=.25)
    elif ty == 'mailbox':
        n = int(SR * 1.4); x = np.arange(n) / SR; s = bp(2 * ((np.cumsum(260 + 120*np.sin(2*np.pi*1.5*x)) / SR) % 1) - 1, 600, 5000) * np.sin(np.pi*np.minimum(x/.5, 1)) * (x < .5) * .4
        i = int(.5 * SR); m = n - i; xx = np.arange(m) / SR; s[i:] += (np.sin(2*np.pi*780*xx) + .7*np.sin(2*np.pi*1170*xx) + .4*np.sin(2*np.pi*1950*xx)) * np.exp(-xx*6) * .5 + bp(rng.normal(0, 1, m), 800, 6000) * np.exp(-xx*60) * .5
        add(s, at, .55, pan=-.2)
    elif ty == 'camgrab':
        n = int(SR * .5); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 800, 6000) * np.exp(-x*20) * .5
        for j in range(4): i = int(rng.uniform(0, .3) * SR); m = 900; s[i:i + m] += np.sin(2*np.pi*rng.uniform(1500, 3500)*np.arange(m)/SR) * np.exp(-np.arange(m)/120) * .4
        add(s, at, .4)
    elif ty == 'photo':
        n = int(SR * .35); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 600, 8000) * np.exp(-x*30) * (1 + np.exp(-x*200)) + np.sin(2*np.pi*140*x) * env(n, .001, .02) * .5, at, .4, pan=rng.uniform(-.2, .2))
    elif ty == 'btn':
        n = int(SR * .25); x = np.arange(n) / SR; add(np.sin(2*np.pi*1350*x) * (x < .12) * .5 + bp(rng.normal(0, 1, n), 2000, 8000) * np.exp(-x*400) * .6, at, .32, pan=.2)
    elif ty == 'ding':
        n = int(SR * 2.4); x = np.arange(n) / SR; f0 = 523 if c.get('low') else 880
        add((np.sin(2*np.pi*f0*x) + .5*np.sin(2*np.pi*f0*2.76*x)*np.exp(-x*3) + .3*np.sin(2*np.pi*f0*5.4*x)*np.exp(-x*6)) * env(n, .002, .9) * .5, at, .5 if not c.get('low') else .6)
    elif ty == 'edoor':
        d = .7 if c.get('short') else 1.3; n = int(SR * d); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 200, 2500) * np.sin(np.pi*x/d) * .5 + np.sin(2*np.pi*90*x) * np.sin(np.pi*x/d) * .15
        m = int(SR * .15); s[-m:] += (np.sin(2*np.pi*110*np.arange(m)/SR) * np.exp(-np.arange(m)/SR*40))[:m] * .5
        add(s, at, .4, pan=-.3)
    elif ty == 'motor':
        n = int((end - at) * SR); x = np.arange(n) / SR; k = x / max(1e-3, end - at); f = 52 + (28*k if c.get('rise') else 0)
        s = (np.sin(2*np.pi*np.cumsum(np.full(n, 1.0) * f)/SR) + .4*np.sin(2*np.pi*np.cumsum(np.full(n, 1.0) * f*2)/SR)) * .5 + bp(rng.normal(0, 1, n), 80, 600) * .4
        s *= np.minimum(1, x / .4) * np.minimum(1, (x[-1] - x + 1e-3) / .4) * (1 + (.6*k if c.get('rise') else 0))
        add(s, at, .22)
    elif ty == 'tick':
        n = int(SR * .2); x = np.arange(n) / SR; add(np.sin(2*np.pi*1900*x) * np.exp(-x*60) * .4 + bp(rng.normal(0, 1, n), 1500, 7000) * np.exp(-x*300) * .5 + np.tanh(np.sin(2*np.pi*70*x) * env(n, .001, .06) * 3) * .4, at, .4)
    elif ty == 'breath':
        n = int((end - at) * SR); x = np.arange(n) / SR; cyc = np.maximum(0, np.sin(2*np.pi*x/1.6)) ** 2
        s = bp(rng.normal(0, 1, n), 500, 4000) * cyc * np.minimum(1, x / 1.0)
        add(s, at, .32, pan=.35)
    elif ty == 'ffwd':
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 1500, 7000) * (.7 + .3*np.sin(2*np.pi*30*x)) + np.sin(2*np.pi*np.cumsum(np.full(n, 3200.0))/SR) * .08, .12)
    elif ty == 'idle':
        seg(at, end, lambda x, n: (np.sin(2*np.pi*np.cumsum(np.full(n, 31.0))/SR) * .6 + bp(rng.normal(0, 1, n), 40, 300) * .4) * (1 + .1*np.sin(2*np.pi*3*x)), .25, pan=.2)
    elif ty == 'cardoor2':
        n = int(SR * .7); x = np.arange(n) / SR
        if c.get('open'): s = bp(rng.normal(0, 1, n), 800, 6000) * np.exp(-x*40) * .5 + np.sin(2*np.pi*1600*x) * np.exp(-x*60) * .4
        else: s = np.tanh((np.sin(2*np.pi*(65 + 30*np.exp(-x*30))*x) * env(n, .001, .14) * 3 + bp(rng.normal(0, 1, n), 300, 4000) * np.exp(-x*50)) * 1.5)
        add(s, at, .7)
    elif ty == 'carhandle':
        n = int(SR * .2); x = np.arange(n) / SR; add(np.sin(2*np.pi*1100*x) * np.exp(-x*70) * .5 + bp(rng.normal(0, 1, n), 1000, 6000) * np.exp(-x*150), at, .4)
    elif ty == 'engine':
        n = int(SR * 2.5); x = np.arange(n) / SR; f = 28 + 22*np.minimum(1, x/1.2) - 6*np.maximum(0, x - 1.2)
        s = np.tanh((np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * .5 + rng.normal(0, .3, n)) * 1.2); s = bp(s, 30, 900) * np.minimum(1, x/.15) * np.exp(-np.maximum(0, x - 1.5)*2)
        add(s, at, .55)
    elif ty == 'lockclick':
        n = int(SR * .4); x = np.arange(n) / SR; s = np.zeros(n)
        for j, dt in enumerate((0, .03, .05, .08)):
            i = int(dt * SR); m = n - i; xx = np.arange(m) / SR; s[i:] += (np.tanh(np.sin(2*np.pi*(180 + 60*np.exp(-xx*50))*xx) * env(m, .001, .03) * 3) * .6 + bp(rng.normal(0, 1, m), 1500, 7000) * np.exp(-xx*250)) * (1 - j*.15)
        add(s, at, .75)
    elif ty == 'indicator':
        k = at
        while k < end:
            for dt in (0, .27):
                n = int(SR * .05); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 1500, 6000) * np.exp(-x*200) + np.sin(2*np.pi*1200*x) * np.exp(-x*120) * .4, k + dt, .3)
            k += .55
    elif ty == 'trunkknock':
        n = int(SR * .7); x = np.arange(n) / SR; s = np.tanh((np.sin(2*np.pi*(80 + 30*np.exp(-x*30))*x) * env(n, .001, .12) * 3 + (np.sin(2*np.pi*240*x) + .6*np.sin(2*np.pi*410*x)) * np.exp(-x*18) * .7) * 1.5)
        add(bp(s, 40, 2500), at, .9, pan=-.1)
    elif ty == 'handle':
        n = int(SR * .3); x = np.arange(n) / SR; s = np.tanh(np.sin(2*np.pi*(300 + 100*np.exp(-x*60))*x) * env(n, .001, .03) * 3) * .5 + bp(rng.normal(0, 1, n), 1200, 7000) * np.exp(-x*120) * .6
        i = int(.08 * SR); s[i:] += (np.sin(2*np.pi*900*np.arange(n - i)/SR) * np.exp(-np.arange(n - i)/SR*80)) * .4
        add(s, at, .6, pan=.4)
    elif ty == 'ringback':
        k = at
        while k < end:
            seg(k, min(end, k + .8), lambda x, n: np.sin(2*np.pi*425*x) * .5, .1); k += 2.2
    elif ty == 'ringtrunk':
        k = at; notes = (659, 784, 988, 784, 659, 523)
        while k < end:
            for j, f in enumerate(notes):
                n = int(SR * .18); x = np.arange(n) / SR; add(bp((np.sin(2*np.pi*f*x) + .3*np.sin(2*np.pi*2*f*x)) * np.exp(-x*10), 150, 1100), k + j * .16, .32, pan=-.05)
            k += 1.6
    elif ty == 'radio':
        n = int((end - at) * SR); x = np.arange(n) / SR; bpm = 96; beat = (x * bpm / 60) % 1
        kick = np.sin(2*np.pi*(55 + 60*np.exp(-beat*25))*x) * np.exp(-beat*9); bass = np.sin(2*np.pi*np.cumsum(np.where((x*bpm/60) % 4 < 2, 55.0, 49.0))/SR) * .4
        pad = sum(np.sin(2*np.pi*f*x) * .12 for f in (220, 277, 330)) * (.6 + .4*np.sin(2*np.pi*.25*x)); s = (kick + bass + pad) * np.minimum(1, x / .9) + bp(rng.normal(0, 1, n), 1000, 7000) * .05
        add(bp(s, 60, 6000), at, .42, pan=.0)
    elif ty == 'brake':
        n = int(SR * 2.2); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 2500, 7000) * np.sin(np.pi*np.minimum(x/2.0, 1)) * .3 + np.sin(2*np.pi*np.cumsum(2900 - 300*x)/SR) * .12 * np.sin(np.pi*np.minimum(x/2.0, 1)), at, .4)
    elif ty == 'glassbang':
        n = int(SR * .6); x = np.arange(n) / SR; s = np.tanh(np.sin(2*np.pi*(110 + 50*np.exp(-x*40))*x) * env(n, .001, .07) * 3) * .8 + (np.sin(2*np.pi*1800*x) + .5*np.sin(2*np.pi*2700*x)) * np.exp(-x*30) * .3 + bp(rng.normal(0, 1, n), 800, 6000) * np.exp(-x*90) * .4
        add(s, at, .85, pan=.45)
    elif ty == 'run':
        for j in range(8):
            n = int(SR * .2); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 400, 4000) * np.exp(-x*50) + np.sin(2*np.pi*100*x) * env(n, .001, .03) * .6, at + j * .28, .4 * (1 - j/9), pan=-.3 - j*.06)
    elif ty == 'sub':
        seg(at, end, lambda x, n: np.sin(2*np.pi*np.cumsum(38 + 22*x/(n/SR))/SR) * (x/(n/SR))**1.5 * .8 + bp(rng.normal(0, 1, n), 60, 260) * (x/(n/SR)) * .12, .55)
    elif ty == 'wake':
        for f, dl in ((659, 0), (988, .13)):
            n = int(SR * .9); x = np.arange(n) / SR; sg = (np.sin(2*np.pi*f*x) + .35*np.sin(2*np.pi*2*f*x) + .12*np.sin(2*np.pi*3*f*x)) * np.exp(-x*5.5) * np.minimum(1, x / .004)
            add(sg, at + dl, .34, pan=-.1)
    elif ty == 'think':
        k = at
        while k < end:
            n = int(SR * .05); x = np.arange(n) / SR; add(np.sin(2*np.pi*1800*x) * np.exp(-x*90), k, .13, pan=-.1); k += .22
    elif ty == 'wardclose':
        n = int(SR * .5); x = np.arange(n) / SR; sg = np.tanh(np.sin(2*np.pi*(70 + 30*np.exp(-x*30))*x) * env(n, .001, .1) * 3) * .8 + bp(rng.normal(0, 1, n), 400, 3500) * np.exp(-x*40) * .4
        add(sg, at, .8)
        n = int(SR * .1); x = np.arange(n) / SR; add((np.sin(2*np.pi*2400*x) + np.sin(2*np.pi*3700*x) * .5) * np.exp(-x*160), at + .07, .35)
    elif ty == 'wardslam':
        n = int(SR * .9); x = np.arange(n) / SR; sg = np.tanh((np.sin(2*np.pi*(55 + 40*np.exp(-x*20))*x) * env(n, .001, .2) * 3 + bp(rng.normal(0, 1, n), 200, 3000) * np.exp(-x*18) * .7) * 1.4)
        add(sg, at, .9)
    elif ty == 'sosbeep':
        k = at
        while k < end:
            n = int(SR * .2); x = np.arange(n) / SR; sg = np.sign(np.sin(2*np.pi*1100*x)) * .5 * np.minimum(1, x / .004) * np.minimum(1, (.2 - x) / .01)
            add(bp(sg, 700, 3500), k, .75, pan=.1); k += .55
    elif ty == 'eject':
        n = int(SR * .5); x = np.arange(n) / SR; add(np.tanh(np.sin(2*np.pi*(80 + 50*np.exp(-x*40))*x) * env(n, .001, .1) * 3) + bp(rng.normal(0, 1, n), 1000, 5000) * np.exp(-x*50), at, .6)
    # ======== s6: la emisora de los números ========
    elif ty == 'monhiss':
        g0 = float(c.get('gain', .035))
        def mh(x, n):
            sl = .75 + .25*np.sin(2*np.pi*.37*x)
            h = bp(rng.normal(0, 1, n), 1400, 5600) * sl
            chirp = np.zeros(n)
            for k in range(int(n / SR * .9)):   # interferencia 2,4 GHz: chasquidos digitales sueltos
                i = int(rng.uniform(0, max(1, n - 4000))); m = int(rng.uniform(.01, .035) * SR); xx = np.arange(m) / SR
                chirp[i:i + m] += np.sin(2*np.pi*rng.uniform(1500, 3800)*xx) * np.exp(-xx*150) * rng.uniform(.3, 1)
            return h * .9 + bp(chirp, 1200, 6000) * .5
        seg(at, end, mh, g0, pan=.15)
    elif ty == 'squelch':
        n = int(SR * .16); x = np.arange(n) / SR
        add(bp(rng.normal(0, 1, n), 800, 7000) * np.exp(-x*22) * .9 + np.sin(2*np.pi*1750*x) * np.exp(-x*60) * .3, at, .45, pan=.1)
    elif ty == 'monbreath':
        n = int((end - at) * SR); x = np.arange(n) / SR; cyc = np.maximum(0, np.sin(2*np.pi*x/2.4)) ** 1.5
        v = bp(rng.normal(0, 1, n), 260, 2400) * cyc + bp(np.sign(np.sin(2*np.pi*np.cumsum(88 + 7*np.sin(2*np.pi*.5*x))/SR)), 90, 700) * cyc * .25
        add(v * np.minimum(1, x / .3), at, .55 * float(c.get('gain', 1)), pan=.1)
    elif ty == 'monput':
        n = int(SR * .3); x = np.arange(n) / SR
        add(np.sin(2*np.pi*(180 + 60*np.exp(-x*40))*x) * env(n, .001, .05) * .7 + bp(rng.normal(0, 1, n), 1200, 6500) * np.exp(-x*160) * .55 + np.sin(2*np.pi*2100*x) * np.exp(-x*90) * .2, at, .55, pan=.2)
    elif ty == 'monpick':
        n = int(SR * .22); x = np.arange(n) / SR
        add(bp(rng.normal(0, 1, n), 1500, 7000) * np.exp(-x*110) * .6 + np.sin(2*np.pi*140*x) * env(n, .001, .03) * .5, at, .45, pan=.2)
    elif ty == 'clocktick':
        per = float(c.get('per', 1.0)); t0 = at; k = 0
        while t0 < end:
            n = int(SR * .09); x = np.arange(n) / SR; f = 1500 if k % 2 == 0 else 1300
            add(np.sin(2*np.pi*f*x) * np.exp(-x*140) * .35 + bp(rng.normal(0, 1, n), 1800, 7500) * np.exp(-x*400) * .5, t0, .22, pan=-.3)
            t0 += per; k += 1
    elif ty == 'babybreath':
        n = int((end - at) * SR); x = np.arange(n) / SR; cyc = np.maximum(0, np.sin(2*np.pi*x/1.3 + .5)) ** 1.4
        v = bp(rng.normal(0, 1, n), 700, 3200) * cyc * (.8 + .2*np.sin(2*np.pi*.15*x))
        add(v * np.minimum(1, np.minimum(x / .4, (x[-1] - x + 1e-3) / .4)), at, .1, pan=-.15)
    elif ty == 'babygiggle':
        n = int(SR * 1.5); x = np.arange(n) / SR; s = np.zeros(n)
        for k, d in enumerate((.05, .31, .55, .76, .95)):
            i = int(d * SR); m = int(.17 * SR); xx = np.arange(m) / SR
            f0 = 520 + 120*(1 - xx/.17) + 25*k
            tone = np.sign(np.sin(2*np.pi*np.cumsum(f0 + 18*np.sin(2*np.pi*6*xx))/SR)) * .5
            s[i:i + m] += (bp(tone, 400, 1100) + bp(tone, 1800, 3200) * .7) * np.sin(np.pi*xx/.17) ** 1.2 * (1 - k*.12)
        add(s, at, .4, pan=-.1)
    elif ty == 'tapetear':
        n = int(SR * .5); x = np.arange(n) / SR; sc = (np.abs(np.sin(2*np.pi*(26 + 70*x)*x)) ** 3)
        s = bp(rng.normal(0, 1, n), 1800, 9000) * sc * np.sin(np.pi * x / .5) ** .6 + bp(rng.normal(0, 1, n), 300, 1200) * sc * .3
        add(s, at, .55, pan=.2)
    elif ty == 'tapepress':
        n = int(SR * .18); x = np.arange(n) / SR
        add(bp(rng.normal(0, 1, n), 600, 4200) * np.exp(-x*70) * .7 + np.sin(2*np.pi*130*x) * env(n, .001, .03) * .4, at, .4, pan=.2)
    elif ty == 'monwhisper':
        n = int((end - at) * SR); x = np.arange(n) / SR
        s = babble(n, 2, 250, 2200) * np.clip(np.sin(2*np.pi*3.2*x) + .5, 0, 1) * np.sin(np.pi * x / (n / SR)) ** 1.2
        add(s, at, .22, pan=.3)
    elif ty == 'hum50':
        seg(at, end, lambda x, n: (np.sin(2*np.pi*50*x) + .55*np.sin(2*np.pi*100*x) + .3*np.sin(2*np.pi*150*x) + .12*np.sin(2*np.pi*250*x)) * (1 + .08*np.sin(2*np.pi*.4*x)) * .5 + bp(rng.normal(0, 1, n), 3000, 8000) * .02, float(c.get('gain', .12)), pan=.3)
    elif ty == 'tune':
        pts = np.array(c['pts']); stn = np.array(c['stn']); n = int((end - at) * SR); x = np.arange(n) / SR
        nd = np.interp(x, np.arange(len(pts)) * .05, pts); d = np.min(np.abs(nd[:, None] - stn[None, :]), axis=1)
        f = 260 + d * 5200; wh = np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-d*14) * (1 + .25*np.sin(2*np.pi*6.5*x))
        spd = np.abs(np.gradient(nd) * SR); hiss = bp(rng.normal(0, 1, n), 400, 4200) * (.45 + .55*np.clip(spd * 2.2, 0, 1))
        near = np.exp(-d*28); vo = babble(n, 3, 300, 2400) * near * .9
        cr = (rng.random(n) < .0006) * rng.normal(0, 1, n); cr = bp(cr, 1500, 6000) * 2
        sg = wh * .45 + hiss * .6 + vo * .55 + cr * .5; fd = np.minimum(1, np.minimum(x / .2, (n / SR - x) / .2))
        add(sg * fd, at, .45, pan=.3)
    elif ty == 'tubelock':
        n = int(SR * .5); x = np.arange(n) / SR
        add(np.sin(2*np.pi*(95 + 40*np.exp(-x*25))*x) * env(n, .002, .09) * .8 + bp(rng.normal(0, 1, n), 300, 3200) * np.exp(-x*28) * .5 + np.sin(2*np.pi*660*x) * np.exp(-x*9) * .2, at, .55, pan=.3)
    elif ty == 'musicbox':
        mel = [392, 392, 440, 494, 587, 494, 440, 392]; dn = (end - at) / len(mel)
        for k, fq in enumerate(mel):
            n = int(SR * .9); x = np.arange(n) / SR
            tone = (np.sin(2*np.pi*fq*x) + .42*np.sin(2*np.pi*fq*2.01*x) * np.exp(-x*6) + .22*np.sin(2*np.pi*fq*3.98*x) * np.exp(-x*11)) * np.exp(-x*4.2) * np.minimum(1, x / .003)
            add(bp(tone, 400, 5200), at + k * dn, .5, pan=.3)
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 500, 3800), .03, pan=.3)
    elif ty == 'shortwave':
        def swf(x, n):
            h = bp(rng.normal(0, 1, n), 300, 3200) * (.7 + .3*np.sin(2*np.pi*.23*x)); cr = bp((rng.random(n) < .0004) * rng.normal(0, 1, n), 1200, 6000) * 3
            return h * .8 + cr * .6 + np.sin(2*np.pi*np.cumsum(900 + 500*np.sin(2*np.pi*.11*x))/SR) * .012 * (np.sin(2*np.pi*.17*x) > .7)
        seg(at, end, swf, .06, pan=.3)
    elif ty == 'recclick':
        n = int(SR * .4); x = np.arange(n) / SR
        s = np.sin(2*np.pi*(78 + 40*np.exp(-x*30))*x) * env(n, .001, .05) * .9 + bp(rng.normal(0, 1, n), 600, 4200) * np.exp(-x*90) * .7
        k2 = int(.075 * SR); y = np.sin(2*np.pi*150*x[:n-k2]) * np.exp(-x[:n-k2]*60) * .5 + bp(rng.normal(0, 1, n - k2), 1500, 7000) * np.exp(-x[:n-k2]*200) * .5; s[k2:] += y
        add(s, at, .5, pan=.1)
    elif ty == 'reelmotor':
        def rm(x, n):
            wow = 1 + .004*np.sin(2*np.pi*.8*x); ph = np.cumsum(118*wow)/SR
            return (np.sin(2*np.pi*ph) + .4*np.sin(4*np.pi*ph) + .2*np.sin(6*np.pi*ph)) * .5 + bp(rng.normal(0, 1, n), 2500, 7500) * .1 + bp((np.sin(2*np.pi*8.4*x) > .985) * 1.0, 800, 3000) * 2
        seg(at, end, rm, .055, pan=.3)
    elif ty == 'pscr':
        d = float(c.get('dur', .2)); n = max(int(SR * d), 200); x = np.arange(n) / SR
        st = np.abs(np.sin(2*np.pi*rng.uniform(9, 15)*x + rng.uniform(0, 6))); sg = bp(rng.normal(0, 1, n), 1800, 7500) * st * np.sin(np.pi*x/(n/SR)) ** .7
        add(sg + bp(rng.normal(0, 1, n), 200, 700) * st * .1, at, .3, pan=-.1)
    elif ty == 'pencildrop':
        n = int(SR * .5); x = np.arange(n) / SR; s = np.zeros(n)
        for dd, gg in ((0, 1), (.07, .6), (.12, .45), (.155, .3), (.18, .2)):
            k2 = int(dd * SR); m = int(.05 * SR); xx = np.arange(m) / SR; s[k2:k2 + m] += (np.sin(2*np.pi*(2200 - dd*3000)*xx) * np.exp(-xx*110) * .5 + bp(rng.normal(0, 1, m), 1500, 7000) * np.exp(-xx*170) * .6) * gg
        add(s, at, .55, pan=-.05)
    elif ty == 'swclick':
        n = int(SR * .2); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 2000, 8000) * np.exp(-x*400) * .8 + np.sin(2*np.pi*170*x) * np.exp(-x*70) * .6
        k2 = int(.035 * SR); m = n - k2; xx = np.arange(m) / SR; s[k2:] += bp(rng.normal(0, 1, m), 1200, 6000) * np.exp(-xx*300) * .6 + np.sin(2*np.pi*120*xx) * np.exp(-xx*60) * .5
        add(s, at, .7, pan=.3)
    elif ty == 'radiodie':
        n = int(SR * .9); x = np.arange(n) / SR
        thump = np.sin(2*np.pi*(70 + 35*np.exp(-x*30))*x) * env(n, .001, .1) * .8
        fdn = np.sin(2*np.pi*np.cumsum(3800 * np.exp(-x*6.5) + 60)/SR) * np.exp(-x*5.5) * .3
        noi = bp(rng.normal(0, 1, n), 300, 3500) * np.exp(-x*9) * .45
        hum = np.sin(2*np.pi*50*x) * np.exp(-x*7) * .35
        add(thump + fdn + noi + hum, at, .7, pan=.3)
    elif ty == 'tubeup':
        n = int(SR * 1.3); x = np.arange(n) / SR; k = np.minimum(1, x / 1.1)
        s = (np.sin(2*np.pi*np.cumsum(30 + 20*k)/SR) + .5*np.sin(2*np.pi*np.cumsum(60 + 40*k)/SR)) * k * .6 + np.sin(2*np.pi*np.cumsum(900 + 5600*k**1.6)/SR) * k * .06 + bp((rng.random(n) < .0012) * rng.normal(0, 1, n), 1000, 7000) * 2.2 * k
        add(s, at, .5, pan=.3)
    elif ty == 'chain':
        for j in range(9):
            dd = rng.uniform(0, .5); m = int(.14 * SR); xx = np.arange(m) / SR; fq = rng.uniform(2800, 5600)
            add((np.sin(2*np.pi*fq*xx) + .5*np.sin(2*np.pi*fq*1.52*xx)) * np.exp(-xx*rng.uniform(35, 60)) * .5 + bp(rng.normal(0, 1, m), 3000, 9000) * np.exp(-xx*200) * .3, at + dd, .26 * (1 - dd), pan=.45)
    elif ty == 'wheels':
        n = int((end - at) * SR); x = np.arange(n) / SR; k = x / max(x[-1], 1e-3)
        roll = bp(rng.normal(0, 1, n), 150, 1500) * (.6 + .4*np.sin(2*np.pi*7*x)); imp = np.zeros(n); stp = int(SR / 9.5); imp[::stp] = 1.0
        cl = bp(imp, 800, 2800) * 1.5 + np.convolve(imp, np.sin(2*np.pi*1300*np.arange(300)/SR) * np.exp(-np.arange(300)/60), 'same') * .6
        sg = (roll * .8 + cl * .5) * np.minimum(1, np.minimum(x / .25, (x[-1] - x) / .35)) * np.sin(np.pi * k) ** .5
        add(sg * (1 - k), at, .3, pan=-.55); add(sg * k, at, .3, pan=.55)
    elif ty == 'tone1k':  # el pitido de la carta de ajuste por el altavoz de la tele
        g0 = float(c.get('gain', .03))
        def tn(x, n):
            s = np.tanh((np.sin(2*np.pi*1000*x) + .1*np.sin(2*np.pi*2000*x)) * (1 + .03*np.sin(2*np.pi*.23*x)) * 1.3)
            return s + bp(rng.normal(0, 1, n), 2000, 7000) * .04 + np.sin(2*np.pi*50*x) * .05
        seg(at, end, tn, g0, pan=.25)
    elif ty == 'tonebreath':  # el pitido se va convirtiendo en una respiración
        g0 = float(c.get('gain', .03))
        def tb(x, n):
            d = n / SR; k = np.clip(x / d, 0, 1)
            cyc = np.maximum(0, np.sin(2*np.pi*x/2.3 - .6)) ** 1.5
            tone = np.tanh(np.sin(2*np.pi*np.cumsum(1000 - 140*k*cyc)/SR) * 1.3) * (1 - k*.9*(1 - cyc)) * (1 - .6*k)
            br = bp(rng.normal(0, 1, n), 350, 2600) * cyc * k * 2.4 + bp(np.sign(np.sin(2*np.pi*np.cumsum(95 + 10*cyc)/SR)), 120, 900) * cyc * k * .3
            return tone + br
        seg(at, end, tb, g0, pan=.25)
    elif ty == 'roll':  # la imagen rueda: zumbido de 50 Hz y barrido de ruido
        n = int(SR * 1.3); x = np.arange(n) / SR
        s = bp(np.sign(np.sin(2*np.pi*50*x)), 80, 4000) * np.exp(-x*1.5) * .5 + bp(rng.normal(0, 1, n), 400, 6000) * np.sin(np.pi*np.minimum(x/1.3, 1)) * .5
        s += np.sin(2*np.pi*np.cumsum(140*np.exp(-x*2) + 40)/SR) * np.exp(-x*2) * .4
        add(s, at, .4, pan=.25)
    elif ty == 'roomtone':  # la tele "escucha" el salón: soplido de micro abierto
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 200, 3500) * (.8 + .2*np.sin(2*np.pi*.3*x)) + np.sin(2*np.pi*50*x) * .15, .04, pan=.25)
    elif ty == 'crtoff':  # se apaga el tubo: golpe, chispazo agudo que cae y crepitar de estática
        n = int(SR * 1.6); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*(55 + 40*np.exp(-x*25))*x) * env(n, .001, .09) * 3) * .7
        s += np.sin(2*np.pi*np.cumsum(7000*np.exp(-x*9) + 300)/SR) * np.exp(-x*7) * .22 + bp(rng.normal(0, 1, n), 2500, 9000) * np.exp(-x*3) * .18
        cr = np.zeros(n)
        for k in range(26):
            i = min(int(rng.uniform(0, 1)**2 * 1.4 * SR), n - 300); cr[i:i + 300] += rng.normal(0, 1, 300) * np.exp(-np.arange(300)/30) * rng.uniform(.3, 1)
        add(s + bp(cr, 1500, 9000) * .5, at, .6, pan=.25)
    elif ty == 'crton':  # se enciende sola: golpe del relé, desmagnetizado (zumbido que tiembla y cae), estática
        n = int(SR * 2.2); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*(60 + 50*np.exp(-x*30))*x) * env(n, .001, .12) * 3) * .8
        s += (np.sin(2*np.pi*50*x) + .6*np.sin(2*np.pi*100*x) + .3*np.sin(2*np.pi*150*x)) * np.exp(-x*2.2) * np.minimum(1, x/.03) * (1 + .5*np.sin(2*np.pi*7*x)) * .55
        s += np.sin(2*np.pi*np.cumsum(120 + 40*np.exp(-x*3))/SR) * np.exp(-x*3) * .2 + bp(rng.normal(0, 1, n), 1000, 9000) * np.exp(-x*4) * .3
        s += np.sin(2*np.pi*np.cumsum(2000 + 7000*np.minimum(1, x/.4))/SR) * np.minimum(1, x/.1) * np.exp(-x*1.5) * .04
        add(s, at, .7, pan=.25)
    elif ty == 'remclick':  # botón de goma del mando
        n = int(SR * .12); x = np.arange(n) / SR
        add(bp(rng.normal(0, 1, n), 1500, 6000) * np.exp(-x*500) * .7 + np.sin(2*np.pi*900*x) * np.exp(-x*160) * .3, at, .45, pan=-.1)
    # ---------------- s9 · el cajón 14 ----------------
    elif ty == 'flatline':  # monitor en asistolia: tono continuo por el altavoz pequeño
        seg(at, end, lambda x, n: bp(np.tanh(np.sin(2*np.pi*960*x) * 1.6) + rng.normal(0, .03, n), 400, 5000), c.get('gain', .07), pan=.15)
    elif ty == 'ecgbeep':
        n = int(SR * .16); x = np.arange(n) / SR; e = np.clip(np.minimum(x / .004, (.11 - x) / .006), 0, 1)
        add(bp(np.tanh(np.sin(2*np.pi*1046*x) * 1.4), 400, 5000) * e, at, c.get('gain', .13), pan=.15)
    elif ty == 'gurney':  # camilla: ruedas, chirrido de una rueda loca y traqueteo del armazón
        n = int((end - at) * SR); x = np.arange(n) / SR; d = n / SR; k = np.clip(x / d, 0, 1)
        sp = np.sin(np.pi * k) ** .6
        roll = bp(rng.normal(0, 1, n), 120, 1400) * (.6 + .4*np.sin(2*np.pi*6*x))
        sq = bp(np.sign(np.sin(2*np.pi*np.cumsum(1250 + 180*np.sin(2*np.pi*1.7*x))/SR)), 900, 4500) * (np.sin(2*np.pi*2.3*x) > .55) * .18
        rat = np.zeros(n)
        for j in range(int(d * 14)):
            i = int(rng.uniform(0, max(1, n - 2000))); m = 2000; y = np.arange(m) / SR
            rat[i:i + m] += np.sin(2*np.pi*rng.uniform(1800, 4200)*y) * np.exp(-y*rng.uniform(60, 120)) * rng.uniform(.2, .6)
        s = (roll * .7 + sq + rat * .5) * sp
        add(s * (1 - k), at, c.get('gain', .34), pan=c.get('p0', .6)); add(s * k, at, c.get('gain', .34), pan=c.get('p1', -.2))
    elif ty == 'swingdoor':  # puerta batiente del pasillo: golpe de goma, bisagra y vaivén al volver
        hold = c.get('hold', 1.0); n = int(SR * (hold + 2.4)); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*(80 + 40*np.exp(-x*30))*x) * env(n, .002, .08) * 2.2) * .7 + bp(rng.normal(0, 1, n), 300, 2500) * np.exp(-x*35) * .5
        hg = np.sign(np.sin(2*np.pi*np.cumsum(420 + 160*np.sin(2*np.pi*.9*x))/SR)) * (.5 + .5*np.abs(np.sin(2*np.pi*23*x)))
        s += bp(hg, 500, 3500) * np.exp(-x*3) * np.minimum(1, x / .05) * .2
        for dd, gg in ((.35 + hold, .4), (.35 + hold + .75, .22), (.35 + hold + 1.3, .1)):  # vuelve y pasa por el centro
            i = int(dd * SR); m = min(int(.4 * SR), n - i); y = np.arange(m) / SR
            if m > 0: s[i:i + m] += (bp(rng.normal(0, 1, m), 150, 1200) * np.exp(-y*20) + np.sin(2*np.pi*95*y) * np.exp(-y*25) * .6 + bp(np.sign(np.sin(2*np.pi*480*y)), 500, 3000) * np.exp(-y*8) * .15) * gg
        add(s, at, c.get('gain', .5), pan=c.get('pan', .6))
    elif ty == 'trayroll':  # bandeja de acero por los rieles: rodamientos, traqueteo y un tope al final
        n = int((end - at) * SR); x = np.arange(n) / SR; d = n / SR; k = np.clip(x / d, 0, 1)
        sp = np.sin(np.pi * k) ** .7
        imp = np.zeros(n); ph = np.cumsum(sp * 38) / SR; idx = np.nonzero(np.diff(np.floor(ph)) > 0)[0]; imp[idx] = rng.uniform(.5, 1, len(idx))
        tick = np.convolve(imp, np.sin(2*np.pi*2600*np.arange(240)/SR) * np.exp(-np.arange(240)/40), 'same')
        rum = bp(rng.normal(0, 1, n), 90, 900) * sp + bp(rng.normal(0, 1, n), 1500, 5000) * sp * .25
        ring = sum(np.sin(2*np.pi*f*x) for f in (612, 947, 1433)) * sp * .05
        add(rum * .8 + tick * .6 + ring, at, c.get('gain', .4), pan=c.get('pan', -.25))
        if c.get('stop'):
            m = int(SR * 1.2); y = np.arange(m) / SR
            st = np.tanh(np.sin(2*np.pi*(70 + 30*np.exp(-y*40))*y) * env(m, .001, .09) * 2.5) * .8 + (np.sin(2*np.pi*740*y) + .6*np.sin(2*np.pi*1120*y) + .3*np.sin(2*np.pi*2210*y)) * np.exp(-y*6) * .25 + bp(rng.normal(0, 1, m), 1200, 7000) * np.exp(-y*90) * .5
            add(st, end - .03, c['stop'], pan=c.get('pan', -.25))
    elif ty == 'colddoor':  # puerta de cámara frigorífica: junta de goma, chapa gruesa y el cajón que resuena
        n = int(SR * 1.8); x = np.arange(n) / SR
        if c.get('open'):
            s = bp(rng.normal(0, 1, n), 200, 3000) * np.exp(-x*25) * .4 + np.sin(2*np.pi*(120 + 60*np.exp(-x*50))*x) * env(n, .001, .03) * .5   # se despega la junta
            s += bp(rng.normal(0, 1, n), 2000, 9000) * np.exp(-x*4) * np.minimum(1, x / .05) * .12   # sale el aire frío
        else:
            s = np.tanh(np.sin(2*np.pi*(62 + 45*np.exp(-x*35))*x) * env(n, .001, .14) * 3) * .9 + bp(rng.normal(0, 1, n), 150, 2000) * np.exp(-x*40) * .5
            s += (np.sin(2*np.pi*183*x) + .7*np.sin(2*np.pi*291*x) + .4*np.sin(2*np.pi*467*x)) * np.exp(-x*5) * .25 + bp(rng.normal(0, 1, n), 1500, 8000) * np.exp(-x*120) * .4
            if c.get('crush'):   # no cierra: la puerta rebota contra unos dedos
                s *= .8; s += bp(rng.normal(0, 1, n), 300, 2500) * np.exp(-x*30) * .5
                for j in range(6):
                    i = int(rng.uniform(.005, .05) * SR); m = 900; y = np.arange(m) / SR; s[i:i + m] += bp(rng.normal(0, 1, m), 2000, 9000) * np.exp(-y*400) * .5
        add(s, at, c.get('gain', .7), pan=c.get('pan', -.25))
    elif ty == 'lever':  # palanca cromada del cierre
        n = int(SR * .7); x = np.arange(n) / SR; s = np.zeros(n)
        for dt, f, g0 in ((0, 2350, 1), (.045, 1620, .8), (.09, 3100, .35)):
            i = int(dt * SR); m = n - i; y = np.arange(m) / SR
            s[i:] += (np.sin(2*np.pi*f*y) * np.exp(-y*28) * .5 + bp(rng.normal(0, 1, m), 1500, 9000) * np.exp(-y*260) + np.sin(2*np.pi*140*y) * np.exp(-y*60) * .4) * g0
        add(s, at, c.get('gain', .45), pan=c.get('pan', -.25))
    elif ty == 'steelknock':  # puñetazos desde dentro de un cajón de acero: retumba, sordo
        big = c.get('big', 0); n = int(SR * (1.6 if big else 1.0)); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*(58 + 50*np.exp(-x*40))*x) * env(n, .001, .12 if big else .07) * (3.5 if big else 2.2))
        for f, g0, dk in ((96, .5, 7), (151, .4, 9), (236, .3, 12), (377, .2, 16), (612, .12, 22)): s += np.sin(2*np.pi*f*x + rng.uniform(0, 6)) * np.exp(-x*dk*(.6 if big else 1)) * g0
        s += bp(rng.normal(0, 1, n), 200, 1800) * np.exp(-x*45) * .6
        if big:
            for j in range(10):   # tiemblan las puertas de al lado
                i = int(rng.uniform(.02, .35) * SR); m = 2400; y = np.arange(m) / SR
                s[i:i + m] += np.sin(2*np.pi*rng.uniform(900, 2600)*y) * np.exp(-y*rng.uniform(25, 50)) * rng.uniform(.15, .4)
        add(bp(s, 30, 6000 if big else 3200), at, c.get('gain', 1.0 if big else .75), pan=c.get('pan', -.25))
    elif ty == 'latchbreak':  # salta el cierre: chasquido de metal, muelle que vibra y un tornillo que rebota
        n = int(SR * 2.0); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 1500, 11000) * np.exp(-x*140) * 1.2 + np.sin(2*np.pi*(1900 + 400*np.exp(-x*20))*x) * np.exp(-x*12) * .4
        s += np.sin(2*np.pi*np.cumsum(3400 - 900*np.minimum(1, x / .6))/SR) * np.exp(-x*6) * (1 + .6*np.sin(2*np.pi*31*x)) * .18
        for dt, f in ((.55, 4200), (.71, 3900), (.83, 4500), (.9, 4100), (.96, 4300)):
            i = int(dt * SR); m = 1800; y = np.arange(m) / SR; s[i:i + m] += np.sin(2*np.pi*f*y) * np.exp(-y*60) * .25 * (1.05 - dt)
        add(s, at, c.get('gain', .6), pan=c.get('pan', -.25))
    elif ty == 'hinge':  # bisagra pesada que chirría al abrirse (y golpe al llegar al tope)
        d = c.get('dur', 1.2); n = int(SR * d); x = np.arange(n) / SR
        f = 260 + 140*np.sin(np.pi*x/d) + 30*np.sin(2*np.pi*3.1*x); stick = .5 + .5*np.abs(np.sin(2*np.pi*(14 + 10*x/d)*x))
        add(bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 250, 3200) * stick * np.sin(np.pi*x/d) ** .6, at, c.get('gain', .3), pan=c.get('pan', -.25))
        if c.get('bump'):
            m = int(SR * .8); y = np.arange(m) / SR
            add(np.tanh(np.sin(2*np.pi*(90 + 40*np.exp(-y*40))*y) * env(m, .001, .06) * 2) * .7 + (np.sin(2*np.pi*520*y) + .5*np.sin(2*np.pi*830*y)) * np.exp(-y*8) * .3, at + d - .05, c['bump'], pan=c.get('pan', -.25))
    elif ty == 'skinslide':  # piel húmeda resbalando por el acero: chirridos de goma, roce y la sábana
        n = int((end - at) * SR); x = np.arange(n) / SR; d = n / SR; sq = np.zeros(n)
        for j in range(int(d * 5) + 2):
            i = int(rng.uniform(0, max(1, n - SR * .3))); m = int(SR * rng.uniform(.08, .22)); y = np.arange(m) / SR; f = rng.uniform(500, 1300) * (1 + .3*np.sin(np.pi*y/(m/SR)))
            sq[i:i + m] += bp(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * (.5 + .5*(np.sin(2*np.pi*rng.uniform(40, 80)*y) > 0)), 400, 4000) * np.sin(np.pi*y/(m/SR)) * .5
        fr = bp(rng.normal(0, 1, n), 200, 2500) * (.6 + .4*np.sin(2*np.pi*3*x)) * .5 + bp(rng.normal(0, 1, n), 2000, 8000) * .15
        add((sq + fr) * np.sin(np.pi*np.clip(x/d, 0, 1)) ** .5, at, c.get('gain', .4), pan=c.get('pan', -.25))
    elif ty == 'bodydrop':  # peso muerto contra las baldosas: golpe sordo, la cabeza rebota, algo cruje
        n = int(SR * 1.6); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*(52 + 45*np.exp(-x*25))*x) * env(n, .002, .16) * 3.5) + bp(rng.normal(0, 1, n), 250, 3500) * np.exp(-x*30) * .8
        s += bp(rng.normal(0, 1, n), 1500, 7000) * np.exp(-x*60) * .4 * (1 + np.sin(2*np.pi*60*x))
        i = int(.11 * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += np.sin(2*np.pi*(180 + 60*np.exp(-y*60))*y) * env(m, .001, .04) * .8 + bp(rng.normal(0, 1, m), 600, 5000) * np.exp(-y*90) * .5
        for j in range(7):
            i = int(rng.uniform(.02, .12) * SR); m = 900; y = np.arange(m) / SR; s[i:i + m] += bp(rng.normal(0, 1, m), 2000, 9000) * np.exp(-y*350) * .5
        add(s, at, c.get('gain', 1.0), pan=c.get('pan', -.2))
    elif ty == 'handslap':  # palma en carne viva contra las baldosas, pegajosa al despegarse
        n = int(SR * .45); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 700, 6000) * np.exp(-x*80) + np.sin(2*np.pi*(140 + 60*np.exp(-x*80))*x) * env(n, .001, .03) * .6
        s += bp(rng.normal(0, 1, n), 1200, 5000) * np.exp(-np.maximum(0, x - .03)*40) * (x > .03) * .35 * (1 + np.sin(2*np.pi*90*x))
        add(s, at, c.get('gain', .4), pan=c.get('pan', 0))
    elif ty == 'drag':  # un cuerpo húmedo arrastrándose: roce bajo, chapoteo y chirrido de piel
        n = int((end - at) * SR); x = np.arange(n) / SR; d = n / SR; k = np.clip(x / d, 0, 1)
        s = bp(rng.normal(0, 1, n), 90, 1100) * .8 + bp(rng.normal(0, 1, n), 1500, 6000) * (.3 + .7*(np.sin(2*np.pi*11*x + rng.uniform(0, 6)) > .6)) * .25
        m = int(SR * .15); y = np.arange(m) / SR; i = int(rng.uniform(.2, .6) * n)
        if i + m < n: s[i:i + m] += bp(np.sign(np.sin(2*np.pi*rng.uniform(700, 1100)*y)), 500, 3000) * np.sin(np.pi*y/.15) * .25
        add(s * np.sin(np.pi*k) ** .7, at, c.get('gain', .35), pan=c.get('pan', 0))
    elif ty == 'crepitus':  # costillas rotas que rozan: chasquidos secos y menudos
        cnt = c.get('n', 6); sp = c.get('spread', .5); n = int(SR * (sp + .2)); s = np.zeros(n)
        for j in range(cnt):
            i = int(rng.uniform(0, sp) * SR); m = 1400; y = np.arange(m) / SR
            s[i:i + m] += (bp(rng.normal(0, 1, m), 1200, 9000) * np.exp(-y*500) + np.sin(2*np.pi*rng.uniform(300, 700)*y) * np.exp(-y*200) * .5) * rng.uniform(.4, 1)
        add(s, at, c.get('gain', .4), pan=c.get('pan', 0))
    elif ty == 'bonesnap':  # el cuello: un crujido seco y enorme, con cola de astillas
        n = int(SR * 1.4); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 800, 12000) * np.exp(-x*160) * 1.4 + np.tanh(np.sin(2*np.pi*(90 + 70*np.exp(-x*50))*x) * env(n, .001, .05) * 3) * .7
        for j in range(18):
            i = min(int((.015 + rng.exponential(.05)) * SR), n - 1500); m = 1500; y = np.arange(m) / SR
            s[i:i + m] += bp(rng.normal(0, 1, m), 1500, 10000) * np.exp(-y*400) * rng.uniform(.2, .7)
        s += bp(rng.normal(0, 1, n), 100, 900) * np.exp(-x*12) * .3
        add(s, at, c.get('gain', 1.0), pan=c.get('pan', 0))
    elif ty == 'neckgrind':  # vértebras girando: crujido continuo y un chirrido sordo de tendones
        n = int((end - at) * SR); x = np.arange(n) / SR; d = n / SR; s = np.zeros(n)
        for j in range(int(d * c.get('dens', 40))):
            i = int(rng.uniform(0, max(1, n - 1400))); m = 1400; y = np.arange(m) / SR
            s[i:i + m] += (bp(rng.normal(0, 1, m), 1500, 9000) * np.exp(-y*600) + np.sin(2*np.pi*rng.uniform(250, 600)*y) * np.exp(-y*250) * .4) * rng.uniform(.2, 1)
        s += bp(2 * ((np.cumsum(85 + 25*np.sin(2*np.pi*.8*x)) / SR) % 1) - 1, 100, 1200) * (.4 + .6*np.abs(np.sin(2*np.pi*9*x))) * .3
        add(s * np.minimum(1, np.minimum(x / .1, (d - x) / .1)), at, c.get('gain', .45), pan=c.get('pan', 0))
    elif ty == 'rattle':  # el aire que sale de un muerto por la garganta: estertor bajo y húmedo
        n = int((end - at) * SR); x = np.arange(n) / SR; d = n / SR
        gl = np.sign(np.sin(2*np.pi*np.cumsum(62 + 8*np.sin(2*np.pi*1.3*x) - 10*x/d)/SR)) * .4
        wet = bp(rng.normal(0, 1, n), 250, 1600) * (.5 + .5*(np.sin(2*np.pi*23*x + 3*np.sin(2*np.pi*2*x)) > .2))
        add(bp(gl + wet * .8, 90, 1800) * np.sin(np.pi*x/d) ** .8, at, c.get('gain', .3), pan=c.get('pan', 0))
    elif ty == 'barefoot':  # pie descalzo y frío sobre la baldosa
        n = int(SR * .35); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 500, 4500) * np.exp(-x*70) * .9 + np.sin(2*np.pi*(95 + 30*np.exp(-x*60))*x) * env(n, .002, .05) * .8
        s += bp(rng.normal(0, 1, n), 1500, 6000) * np.exp(-np.maximum(0, x - .05)*35) * (x > .05) * .2
        add(s, at, c.get('gain', .4), pan=c.get('pan', 0))
    elif ty == 'gasp':  # la doctora: una inspiración corta de susto
        n = int(SR * .45); x = np.arange(n) / SR; e = np.minimum(1, x / .03) * np.exp(-np.maximum(0, x - .12) * 9)
        s = (bp(rng.normal(0, 1, n), 900, 2600) + bp(rng.normal(0, 1, n), 2600, 5200) * .5 + bp(np.sign(np.sin(2*np.pi*np.cumsum(260 + 80*x)/SR)), 250, 1800) * .15) * e
        add(s, at, c.get('gain', .4), pan=c.get('pan', 0))
    elif ty == 'flashdrop':  # la linterna contra el suelo: golpe, rebotes y rueda por las juntas
        n = int(SR * 2.2); x = np.arange(n) / SR; s = np.zeros(n)
        for dt, g0 in ((0, 1), (.22, .55), (.36, .35), (.46, .2)):
            i = int(dt * SR); m = int(SR * .2); y = np.arange(m) / SR
            s[i:i + m] += (bp(rng.normal(0, 1, m), 1200, 8000) * np.exp(-y*120) + np.sin(2*np.pi*rng.uniform(700, 1100)*y) * np.exp(-y*50) * .5 + np.sin(2*np.pi*2900*y) * np.exp(-y*40) * .2) * g0
        i = int(.5 * SR); m = n - i; y = np.arange(m) / SR
        imp = np.zeros(m); pos = np.cumsum(3.2 * np.exp(-y*1.4)) / SR / .2; idx = np.nonzero(np.diff(np.floor(pos)) > 0)[0]; imp[idx] = 1
        s[i:] += bp(rng.normal(0, 1, m), 400, 3000) * np.exp(-y*1.6) * .25 + np.convolve(imp, np.exp(-np.arange(300)/50) * np.sin(2*np.pi*1500*np.arange(300)/SR), 'same') * .5
        add(s, at, c.get('gain', .5), pan=c.get('pan', 0))
    elif ty == 'phonevoice':  # la doctora al otro lado del auricular: voz diminuta y metálica
        n = int((end - at) * SR); x = np.arange(n) / SR
        s = np.tanh(babble(n, voices=1, lo=500, hi=3000) * 2.5) * (np.sin(2*np.pi*.35*x + 1) > -.3)
        add(bp(s, 700, 2800) * np.minimum(1, np.minimum(x / .1, (x[-1] - x + 1e-3) / .1)), at, c.get('gain', .08), pan=c.get('pan', -.6))
    elif ty == 'hangup':  # cuelga: el auricular en la horquilla y la campanilla que tintinea
        n = int(SR * 1.2); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*(160 + 60*np.exp(-x*60))*x) * env(n, .001, .03) * 2) * .6 + bp(rng.normal(0, 1, n), 1000, 7000) * np.exp(-x*150) * .7
        s += (np.sin(2*np.pi*2310*x) + .5*np.sin(2*np.pi*3470*x)) * np.exp(-x*7) * .07
        add(s, at, c.get('gain', .45), pan=c.get('pan', -.6))
    elif ty == 'irclick':  # el filtro de infrarrojos de la cámara: un solenoide diminuto
        n = int(SR * .3); x = np.arange(n) / SR; s = np.zeros(n)
        for dt in (0, .018):
            i = int(dt * SR); m = n - i; y = np.arange(m) / SR; s[i:] += bp(rng.normal(0, 1, m), 2000, 10000) * np.exp(-y*700) + np.sin(2*np.pi*3800*y) * np.exp(-y*200) * .3
        add(s, at, c.get('gain', .3), pan=c.get('pan', .4))
    elif ty == 'lightsoff':  # se va la corriente: golpe del relé y los fluorescentes mueren con un zumbido que cae
        n = int(SR * 1.8); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*(60 + 40*np.exp(-x*40))*x) * env(n, .001, .08) * 3) * .7 + bp(rng.normal(0, 1, n), 1500, 8000) * np.exp(-x*120) * .5
        s += bp(np.sign(np.sin(2*np.pi*np.cumsum(100 * (1 - .35*np.minimum(1, x / .9)))/SR)) * np.exp(-x*3.5), 80, 3000) * .35
        for dt in (.04, .07, .12):
            i = int(dt * SR); m = 1200; y = np.arange(m) / SR; s[i:i + m] += np.sin(2*np.pi*rng.uniform(4000, 6000)*y) * np.exp(-y*120) * .2
        add(s, at, c.get('gain', .7), pan=c.get('pan', 0))
    elif ty == 'fluo':  # fluorescentes encendidos (zumbido de reactancia); se corta en seco
        seg(at, end, lambda x, n: bp(np.sign(np.sin(2*np.pi*100*x)) * .5 + np.sin(2*np.pi*50*x) + .3*np.sin(2*np.pi*150*x), 60, 2500) * (1 + .06*np.sin(2*np.pi*.4*x)), c.get('gain', .035))
    elif ty == 'nailscratch':  # dedos sin uñas arañando la chapa por dentro: carne y hueso contra el acero
        n = int((end - at) * SR); s = np.zeros(n); tt = 0.0
        while True:
            dd = rng.uniform(.45, .85); i = int(tt * SR); m = int(dd * SR)
            if i + m >= n: break
            y = np.arange(m) / SR; ek = np.sin(np.pi*y/dd) ** .8
            sc = bp(rng.normal(0, 1, m), 1200, 6000) * (.5 + .5*np.abs(np.sin(2*np.pi*rng.uniform(25, 45)*y)))
            sq = bp(np.sign(np.sin(2*np.pi*np.cumsum(rng.uniform(1800, 2900) * (1 + .15*np.sin(np.pi*y/dd)))/SR)), 1200, 5000) * (np.sin(2*np.pi*rng.uniform(5, 9)*y) > .4) * .2
            s[i:i + m] += (sc + sq + bp(rng.normal(0, 1, m), 300, 1500) * .25) * ek; tt += dd + rng.uniform(.08, .35)
        add(bp(s, 200, c.get('lp', 4200)), at, c.get('gain', .4), pan=c.get('pan', 0))
    elif ty == 'liftding':  # el ascensor, al fondo del pasillo
        n = int(SR * 2.6); x = np.arange(n) / SR; s = (np.sin(2*np.pi*1046*x) + .5*np.sin(2*np.pi*2093*x)) * env(n, .002, .8) * .6
        for dd, gg in ((.09, .45), (.19, .3), (.33, .2), (.5, .12)): k2 = int(dd * SR); s[k2:] += s[:-k2] * gg
        add(bp(s, 300, 3200), at, c.get('gain', .3), pan=c.get('pan', .6))
    elif ty == 'hidebreath':  # escondido: respiración corta y temblorosa, tapándose la boca
        n = int((end - at) * SR); x = np.arange(n) / SR; d = n / SR
        cyc = np.sin(2*np.pi*c.get('rate', .85)*x); inh = np.maximum(0, cyc) ** 1.2; exh = np.maximum(0, -cyc) ** 1.6; trem = 1 + .5*np.sin(2*np.pi*7.5*x)
        s = bp(rng.normal(0, 1, n), 400, 2200) * inh * trem * .8 + bp(rng.normal(0, 1, n), 200, 1200) * exh * trem * .6
        add(s * np.minimum(1, np.minimum(x / .5, (d - x) / .4)), at, c.get('gain', .22), pan=c.get('pan', .25))
    # ---------------- s10 · 19 hercios ----------------
    elif ty == 'fan':  # extractor: aire a golpes de pala (4 palas x 4,75 vueltas/s = 19 Hz), motor a 50 Hz, lamas; al cortarlo se para despacio
        n = int((end - at) * SR); x = np.arange(n) / SR; tt = at + x
        off = c.get('off'); tau = c.get('tau', 2.1); rps0 = c.get('rps', 4.75)
        r = np.ones(n) if off is None else np.where(tt < off, 1.0, np.exp(-np.maximum(0, tt - off) / tau))
        pw = np.ones(n) if off is None else np.clip((off - tt) / .02, 0, 1)
        ph = np.cumsum(rps0 * r) / SR + c.get('ph0', 0)
        puls = (.5 + .5*np.cos(2*np.pi*((ph * 4) % 1))) ** 3
        air = bp(rng.normal(0, 1, n), 180, 2600) * r**2 * (.5 + .9*puls)
        thump = bp(rng.normal(0, 1, n), 35, 170) * r**2 * puls * 1.7
        hum = (np.sin(2*np.pi*50*tt) + .5*np.sin(2*np.pi*100*tt) + .25*np.sin(2*np.pi*150*tt)) * pw * .2
        whine = np.sin(2*np.pi*np.cumsum(rps0*r*131)/SR) * r**1.5 * .045
        tick = bp(((ph % 1) < .004).astype(float), 1500, 6000) * np.minimum(1, r * 1.5) * .9
        rat = bp((rng.random(n) < .0009) * rng.normal(0, 1, n), 1800, 6000) * 1.2 * r
        s = air * .9 + thump * .8 + hum + whine + tick + rat
        fd = np.minimum(1, np.minimum(x / .04, (n / SR - x) / .04)); add(s * fd, at, c.get('gain', .3), pan=c.get('pan', .2))
    elif ty == 'bladebuzz':  # la hoja de sierra en el tornillo: tiembla con el paso de pala y zumba contra las mordazas
        n = int((end - at) * SR); x = np.arange(n) / SR; tt = at + x
        off = c.get('off'); tau = c.get('tau', 2.1)
        r = np.ones(n) if off is None else np.where(tt < off, 1.0, np.exp(-np.maximum(0, tt - off) / tau))
        amp = c.get('amp', 1.0) * r**2; amp = amp * np.clip((amp - .02) / .05, 0, 1)
        ph = np.cumsum(19 * r) / SR + c.get('ph0', 0); fl = np.floor(ph * 2)
        exc = np.zeros(n); hits = np.nonzero(np.diff(fl, prepend=fl[0]) > 0)[0]; exc[hits] = np.where(fl[hits] % 2 == 0, 1.0, .55) * (1 + rng.normal(0, .15, len(hits)))
        m = int(SR * .12); y = np.arange(m) / SR; ir = np.zeros(m)
        for f, d, g in ((1830, 38, 1), (2710, 55, .7), (4150, 80, .5), (5480, 110, .35), (920, 25, .45)): ir += g * np.sin(2*np.pi*f*y) * np.exp(-y*d)
        M = 1 << int(np.ceil(np.log2(n + m))); res = np.fft.irfft(np.fft.rfft(exc, M) * np.fft.rfft(ir, M), M)[:n]
        siz = bp(rng.normal(0, 1, n), 3000, 8500) * (.5 + .5*np.cos(2*np.pi*ph)) ** 6
        body = np.sin(2*np.pi*142*x) * (.5 + .5*np.cos(2*np.pi*ph)) * .25
        s = (res * .55 + siz * .6 + body) * amp
        fd = np.minimum(1, np.minimum(x / .04, (n / SR - x) / .04)); add(s * fd, at, c.get('gain', .25), pan=c.get('pan', -.1))
    elif ty == 'isolator':  # seccionador rotativo: el mando gira, la leva salta, los contactos se abren de golpe y cae el contactor
        n = int(SR * .9); x = np.arange(n) / SR; s = np.zeros(n)
        m = int(SR * .12); y = np.arange(m) / SR; s[:m] += bp(rng.normal(0, 1, m), 800, 5000) * np.sin(np.pi*y/.12) * .25
        i = int(.11 * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += np.tanh(np.sin(2*np.pi*(95 + 60*np.exp(-y*50))*y) * env(m, .0005, .06) * 2.5 + bp(rng.normal(0, 1, m), 1500, 9000) * np.exp(-y*160) * 1.2)
        s[i:] += (np.sin(2*np.pi*1720*y) + .6*np.sin(2*np.pi*2930*y)) * np.exp(-y*35) * .18
        s[i:i + 1500] += bp(rng.normal(0, 1, 1500), 3000, 10000) * np.exp(-np.arange(1500) / 250) * .5
        i2 = int(.16 * SR); m2 = n - i2; y2 = np.arange(m2) / SR
        s[i2:] += np.sin(2*np.pi*(70 + 30*np.exp(-y2*40))*y2) * env(m2, .001, .05) * .6 + bp(rng.normal(0, 1, m2), 600, 3000) * np.exp(-y2*120) * .4
        add(s, at - .11, c.get('gain', .7), pan=c.get('pan', -.3))
    elif ty == 'louver':  # las lamas de la persiana del extractor caen cerradas al pararse el aire
        n = int(SR * .9); s = np.zeros(n)
        for j in range(9):
            i = int((j*.035 + rng.uniform(0, .03) + (.32 if j > 6 else 0)) * SR); m = 2400; y = np.arange(m) / SR
            s[i:i + m] += (np.sin(2*np.pi*rng.uniform(1400, 2600)*y) * np.exp(-y*90) + bp(rng.normal(0, 1, m), 1500, 7000) * np.exp(-y*220) * .8) * (rng.uniform(.5, 1) if j <= 6 else .3)
        add(s, at, c.get('gain', .3), pan=c.get('pan', .25))
    elif ty == 'flutter19':  # lo que no se oye: presión que tiembla a 19 golpes por segundo
        rise, fall = max(.01, c.get('rise', 1.0)), max(.01, c.get('fall', .3))
        def f19(x, n):
            d = n / SR; k = np.minimum(1, x / rise) * np.minimum(1, (d - x) / fall); pul = (.5 + .5*np.cos(2*np.pi*19*x)) ** 2
            return (bp(rng.normal(0, 1, n), 30, 220) * (.3 + 1.2*pul) + np.sin(2*np.pi*38*x) * pul * .4 + bp(rng.normal(0, 1, n), 900, 3000) * pul * .08) * k
        seg(at, end, f19, c.get('gain', .3), pan=c.get('pan', 0))
    elif ty == 'pen':  # boli sobre papel fotocopiado: rasgueo que sigue la velocidad del trazo
        n = int((end - at) * SR); x = np.arange(n) / SR; sp = .45 + .55*np.abs(np.sin(2*np.pi*c.get('rate', 2.5)*x))
        s = bp(rng.normal(0, 1, n), 1800, 8000) * sp * (.75 + .25*(rng.random(n) < .3)) + bp(rng.normal(0, 1, n), 300, 1200) * sp * .15
        fd = np.minimum(1, np.minimum(x / .03, (n / SR - x) / .05)); add(s * fd, at, c.get('gain', .22), pan=c.get('pan', .15))
    elif ty == 'beep':
        f = c.get('f', 2000); d = c.get('dur', .12); n = int(SR * d); x = np.arange(n) / SR
        add(np.sin(2*np.pi*f*x) * np.minimum(1, np.minimum(x / .004, (d - x) / .01)), at, c.get('gain', .12), pan=c.get('pan', 0))
    elif ty == 'ticks':  # frecuencímetro contando: tic electrónico regular
        k = at; per = 1 / c.get('rate', 12)
        while k < end:
            m = 500; y = np.arange(m) / SR; add(bp(rng.normal(0, 1, m), 2500, 9000) * np.exp(-y*900) + np.sin(2*np.pi*3300*y) * np.exp(-y*500) * .3, k, c.get('gain', .07), pan=c.get('pan', .1)); k += per
    elif ty == 'pushbar':  # barra antipánico de la puerta de chapa: golpe, pestillo que se retira, la hoja que vibra
        n = int(SR * 1.0); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*(85 + 40*np.exp(-x*45))*x) * env(n, .001, .07) * 2.4) * .8 + bp(rng.normal(0, 1, n), 900, 6000) * np.exp(-x*110) * .8
        s += (np.sin(2*np.pi*410*x) + .7*np.sin(2*np.pi*655*x) + .4*np.sin(2*np.pi*1180*x)) * np.exp(-x*9) * .12
        i = int(.06 * SR); m = n - i; y = np.arange(m) / SR; s[i:] += bp(rng.normal(0, 1, m), 2000, 8000) * np.exp(-y*300) * .5 + np.sin(2*np.pi*2900*y) * np.exp(-y*160) * .25
        add(s, at, c.get('gain', .6), pan=c.get('pan', .55))
    elif ty == 'doorclose':  # el cierrapuertas la devuelve: siseo del brazo, golpe contra el marco y el pestillo encaja (at = el golpe)
        dur = c.get('dur', 1.2); n = int(SR * (dur + .9)); x = np.arange(n) / SR; s = np.zeros(n)
        k = np.clip(x / dur, 0, 1); s += bp(rng.normal(0, 1, n), 300, 2500) * (np.sin(np.pi*k) ** .7) * (x < dur) * .08
        i = int(dur * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += np.tanh(np.sin(2*np.pi*(70 + 45*np.exp(-y*40))*y) * env(m, .001, .1) * 2.6) * .9 + bp(rng.normal(0, 1, m), 700, 5000) * np.exp(-y*80) * .7
        s[i:] += (np.sin(2*np.pi*395*y) + .7*np.sin(2*np.pi*640*y) + .4*np.sin(2*np.pi*1210*y)) * np.exp(-y*7) * .14
        i2 = i + int(.07 * SR); m2 = n - i2; y2 = np.arange(m2) / SR; s[i2:] += bp(rng.normal(0, 1, m2), 2500, 9000) * np.exp(-y2*400) * .6 + np.sin(2*np.pi*3100*y2) * np.exp(-y2*200) * .3
        add(s, at - dur, c.get('gain', .65), pan=c.get('pan', .55))
    elif ty == 'vhscase':  # la cinta: plástico hueco que roza y choca con las de al lado
        n = int(SR * .5); x = np.arange(n) / SR; s = np.zeros(n)
        for d0, g in ((0, 1), (.07, .6), (.19, .4)):
            i = int(d0 * SR); m = n - i; y = np.arange(m) / SR
            s[i:] += (bp(rng.normal(0, 1, m), 900, 6000) * np.exp(-y*120) + np.sin(2*np.pi*rng.uniform(600, 900)*y) * np.exp(-y*90) * .4) * g
        add(s, at, c.get('gain', .35), pan=c.get('pan', -.3))
    elif ty == 'vcrin':  # la cinta entra: tapa, empujón, el carro la baja con el motor, clonc, y el tambor arranca
        n = int(SR * 2.0); x = np.arange(n) / SR; s = np.zeros(n)
        s += bp(rng.normal(0, 1, n), 700, 5000) * np.exp(-x*40) * .5 + np.sin(2*np.pi*(120 + 50*np.exp(-x*40))*x) * env(n, .001, .04) * .4
        i = int(.18 * SR); m = int(.55 * SR); y = np.arange(m) / SR
        s[i:i + m] += (np.sin(2*np.pi*np.cumsum(180 + 120*y/.55)/SR) * .2 + bp(rng.normal(0, 1, m), 300, 2500) * .25) * np.sin(np.pi*y/.55) ** .5
        i = int(.75 * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += np.tanh(np.sin(2*np.pi*(90 + 40*np.exp(-y*50))*y) * env(m, .001, .05) * 2) * .6 + bp(rng.normal(0, 1, m), 1200, 6000) * np.exp(-y*180) * .5
        i = int(.95 * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += (np.sin(2*np.pi*np.cumsum(60 + 60*np.minimum(1, y/.6))/SR) * .12 + bp(rng.normal(0, 1, m), 2000, 7000) * .05) * np.minimum(1, y/.3) * np.exp(-np.maximum(0, y - .6)*3)
        add(s, at, c.get('gain', .45), pan=c.get('pan', -.25))
    elif ty == 'vcrplay':  # PLAY: la tecla, las guías enhebran la cinta (motor, clic, clic) y arranca el arrastre
        n = int(SR * 1.4); x = np.arange(n) / SR; s = np.zeros(n)
        s += bp(rng.normal(0, 1, n), 1500, 7000) * np.exp(-x*400) * .6 + np.sin(2*np.pi*1100*x) * np.exp(-x*160) * .25
        i = int(.08 * SR); m = int(.7 * SR); y = np.arange(m) / SR
        s[i:i + m] += (np.sin(2*np.pi*np.cumsum(240 + 80*np.sin(np.pi*y/.7))/SR) * .15 + bp(rng.normal(0, 1, m), 400, 3000) * .2) * np.sin(np.pi*y/.7) ** .6
        for d0 in (.42, .63, .8):
            i = int(d0 * SR); m = 1600; y = np.arange(m) / SR; s[i:i + m] += (bp(rng.normal(0, 1, m), 1500, 7000) * np.exp(-y*300) + np.sin(2*np.pi*170*y) * np.exp(-y*90) * .4) * .6
        add(s, at, c.get('gain', .45), pan=c.get('pan', -.25))
    elif ty == 'vcrpause':  # en pausa: el tambor de cabezas sigue girando sobre la cinta quieta
        seg(at, end, lambda x, n: bp(np.sign(np.sin(2*np.pi*50*x)) * .5 + rng.normal(0, .3, n), 60, 1800) * .4 + bp(rng.normal(0, 1, n), 3000, 9000) * .15 * (.6 + .4*np.sin(2*np.pi*25*x)) + np.sin(2*np.pi*750*x) * .03, c.get('gain', .12), pan=c.get('pan', 0))
    elif ty == 'muxclick':  # tecla del multiplexor, el relé de dentro y el monitor que cambia de fuente
        n = int(SR * .6); x = np.arange(n) / SR; s = np.zeros(n)
        s += bp(rng.normal(0, 1, n), 1800, 8000) * np.exp(-x*500) * .8 + np.sin(2*np.pi*(150 + 60*np.exp(-x*60))*x) * env(n, .0005, .025) * .6
        i = int(.035 * SR); m = n - i; y = np.arange(m) / SR; s[i:] += (bp(rng.normal(0, 1, m), 2500, 9000) * np.exp(-y*700) + np.sin(2*np.pi*3600*y) * np.exp(-y*300) * .3) * .6
        i = int(.06 * SR); m = n - i; y = np.arange(m) / SR; s[i:] += (np.sin(2*np.pi*50*y) + .5*np.sin(2*np.pi*100*y)) * np.exp(-y*9) * np.minimum(1, y/.01) * .25 + bp(rng.normal(0, 1, m), 1000, 6000) * np.exp(-y*14) * .15
        add(s, at, c.get('gain', .5), pan=c.get('pan', -.2))
    elif ty == 'exhale':  # aire frío muy cerca de la oreja: largo, sin voz
        d = end - at; n = int(SR * d); x = np.arange(n) / SR; k = x / d
        s = bp(rng.normal(0, 1, n), 250, 2600) * np.sin(np.pi*k) ** 1.5 * (1 + .15*np.sin(2*np.pi*5*x)) + bp(rng.normal(0, 1, n), 2500, 7000) * np.sin(np.pi*k) ** 3 * .3
        add(s, at, c.get('gain', .18), pan=c.get('pan', -.45))
    elif ty in S11FX: s11fx(ty, c, at, end)
    elif ty in S12FX: s12fx(ty, c, at, end)
    elif ty in S13FX: s13fx(ty, c, at, end)
    elif ty in S14FX: s14fx(ty, c, at, end)
    elif ty in S15FX: s15fx(ty, c, at, end)
    elif ty in S16FX: s16fx(ty, c, at, end)
    elif ty in S17FX: s17fx(ty, c, at, end)
    elif ty in S18FX: s18fx(ty, c, at, end)
    elif ty in S19FX: s19fx(ty, c, at, end)
    elif ty in S20FX: s20fx(ty, c, at, end)
    elif ty in S21FX: s21fx(ty, c, at, end)
    elif ty in S22FX: s22fx(ty, c, at, end)
    elif ty in S23FX: s23fx(ty, c, at, end)
    elif ty in S24FX: s24fx(ty, c, at, end)
    elif ty in S25FX: s25fx(ty, c, at, end)
    elif ty in S26FX: s26fx(ty, c, at, end)
CUT[0] = None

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
