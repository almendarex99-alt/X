# Sonidos de «Me comen vivo» (s25): una herida con larvas grabada con el móvil, de noche, en urgencias y en el cuarto.
# Las larvas (chasquidos húmedos, burbujas en el pus), el dedo que aprieta, las pinzas, el tirón y el «plop», la batea,
# el esparadrapo, la gasa, la tierra de la maceta, las cápsulas, las moscas (en el cristal, en la calle, en el objetivo),
# su respiración, la calle por la ventana abierta y el móvil que se cae. Se carga dentro de audio_bl.py: usa SR, rng, bp,
# env, add, seg, norm, _babble y _put.
S25Z = ('m25h', 'm25d', 'm25e', 'm25r', 'm25g', 'm25s')
S25FX = ('g_mass', 'g_press', 'g_ooze', 'g_scratch', 'g_click', 'g_stretch', 'g_pop', 'g_tink', 'g_plop', 'g_tape', 'g_gauze',
         'g_dig', 'g_crack', 'g_fly', 'g_flies', 'g_mosq', 'g_breath', 'g_hiss', 'g_whine', 'g_handle', 'g_drop', 'g_scooter',
         'g_sheet', 'g_step', 'g_lens', 'g_plane', 'g_trolley', 'g_beepmon', 'g_gasp')

def _kf25(c, n, idx=1, default=1.0):  # envolvente por fotogramas clave [[t, g, pan], ...] (t relativo al inicio)
    kf = c.get('kf')
    if not kf: return np.full(n, default)
    x = np.arange(n) / SR; return np.interp(x, [k[0] for k in kf], [k[idx] if len(k) > idx else 0.0 for k in kf])
def _duck(c, at, n):  # baja las camas mientras habla la voz (y suben en las pausas)
    D = c.get('duck')
    if not D: return 1.0
    x = at + np.arange(n) / SR; e = np.ones(n); k = c.get('dk', .38)
    for a, b in D:
        if b < at - .3 or a > at + n / SR + .3: continue
        w = np.clip(np.minimum((x - (a - .15)) / .15, ((b + .15) - x) / .15), 0, 1); e = np.minimum(e, 1 - (1 - k) * w)
    return e
def _addLR(y, at, g, P):  # paneo variable
    add(y * (1 - np.maximum(P, 0)), at, g, -1.0); add(y * (1 + np.minimum(P, 0)), at, g, 1.0)

# ---------- granos húmedos ----------
def _bub(f0=None, d=None, rise=None):
    f0 = f0 or rng.uniform(500, 2800); d = d or rng.uniform(.012, .04); rise = rng.uniform(.2, 1.2) if rise is None else rise
    n = int(SR * d * 4); x = np.arange(n) / SR; f = f0 * (1 + rise * x / (d * 4))
    return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-x / d) * np.minimum(1, x / .0008)
def _smk():
    n = int(SR * .022); x = np.arange(n) / SR; return bp(rng.normal(0, 1, n), 1100, 7500) * np.exp(-x * 300)
_GR25 = {}
def _gr():
    if _GR25: return _GR25
    _GR25['bub'] = [_bub() for _ in range(90)]
    _GR25['bubL'] = [_bub(rng.uniform(240, 700), rng.uniform(.03, .07), rng.uniform(.3, 1.0)) for _ in range(30)]
    _GR25['smk'] = [_smk() for _ in range(48)]
    return _GR25
def _mass(n, dens=90, close=1.0, bub=0.0, x0=0.0):  # la masa de larvas: chasquidos y burbujas que van en oleadas
    G = _gr(); s = np.zeros(n + SR // 4); x0 = float(x0)
    for j in range(int(n / SR * dens * 1.4)):
        i = int(rng.uniform(0, n)); xx = x0 + i / SR
        w = .55 + .45 * np.sin(2*np.pi*.37*xx + 1.3) * np.sin(2*np.pi*.11*xx + .4)
        if rng.random() > w * .75 + .2: continue
        r = rng.random()
        if r < .38: _put(G['smk'][rng.integers(0, 48)], s, i, rng.uniform(.12, .45))
        elif r < .86: _put(G['bub'][rng.integers(0, 90)], s, i, rng.uniform(.05, .22))
        else: _put(G['bubL'][rng.integers(0, 30)], s, i, rng.uniform(.08, .25))
    s = s[:n]; x = np.arange(n) / SR + x0
    s += bp(rng.normal(0, 1, n), 180, 1400) * (.5 + .5*np.sin(2*np.pi*.6*x)) * (.5 + .5*np.sin(2*np.pi*1.7*x + 2)) * .06
    if bub > 0:  # «respiran por ahí»: burbujas lentas en el pus
        t = rng.uniform(0, .6)
        while t < n / SR:
            _put(G['bubL'][rng.integers(0, 30)] * 1.0, s, int(t * SR), .35 * bub); _put(G['bub'][rng.integers(0, 90)], s, int((t + .05) * SR), .2 * bub); t += rng.uniform(.6, 1.0)
    return bp(s, 150, 2600 + 4200 * close)
def _press(d=.7):  # el dedo que hunde la carne: se aplasta, burbujea y rezuma
    n = int(SR * d); x = np.arange(n) / SR; G = _gr()
    e = np.minimum(1, x / .06) * np.exp(-np.maximum(0, x - .15) * 5)
    s = bp(rng.normal(0, 1, n), 140, 1600) * e * (.6 + .4 * np.abs(np.sin(2*np.pi*23*x))) * .8 + bp(rng.normal(0, 1, n), 1500, 6000) * e * .12
    for j in range(30): _put(G['bub'][rng.integers(0, 90)], s, int(rng.uniform(0, d * .75) * SR), rng.uniform(.1, .35))
    for j in range(7): _put(G['bubL'][rng.integers(0, 30)], s, int(rng.uniform(.05, d * .6) * SR), rng.uniform(.25, .5))
    return s
def _ooze(d=.8):
    n = int(SR * d); x = np.arange(n) / SR; G = _gr(); e = np.minimum(1, x / .03) * np.exp(-x * 2.5 / max(d, .3))
    s = bp(rng.normal(0, 1, n), 900, 5000) * e * (.5 + .5 * np.abs(np.sin(2*np.pi*31*x))) * .25
    for j in range(int(34 * d)):
        i = int(rng.uniform(0, d * .85) * SR); _put(G['bub'][rng.integers(0, 90)], s, i, rng.uniform(.08, .3) * (.4 + .6 * np.exp(-i / SR * 1.5)))
    return s
def _scr(d=.09):  # una pasada de uña por la piel (y el vello)
    n = int(SR * d); x = np.arange(n) / SR; e = np.sin(np.pi * x / d) ** .7
    return bp(rng.normal(0, 1, n), 1800, 8000) * e * (.6 + .4 * (rng.random(n) > .7)) + bp(rng.normal(0, 1, n), 300, 1500) * e * .25
def _click(soft=False):  # las pinzas: acero contra acero
    n = int(SR * .45); x = np.arange(n) / SR; s = np.zeros(n)
    for f, a, d in ((2950, .5, .05), (4720, .35, .035), (7310, .25, .02), (1830, .2, .07)): s += np.sin(2*np.pi*f*(1 + rng.uniform(-.03, .03))*x) * a * np.exp(-x / d)
    s += bp(rng.normal(0, 1, n), 2000, 12000) * np.exp(-x * 400) * .8
    return s * (.5 if soft else 1)
def _stretch(d):  # la larva no quiere salir: la carne se estira, cruje y chupa
    n = int(SR * d); x = np.arange(n) / SR; k = x / d; G = _gr()
    ph = np.cumsum(30 + 120 * k ** 1.5) / SR; pul = (np.sin(2*np.pi*ph) > .9).astype(float) * (1 + rng.normal(0, .3, n))
    s = bp(pul, 300, 3200) * 1.1 + bp(rng.normal(0, 1, n), 200, 1800) * (.4 + .6 * k) * .3
    for j in range(int(30 * d)): _put(G['bub'][rng.integers(0, 90)], s, int(rng.uniform(0, n)), rng.uniform(.05, .25))
    return s * np.minimum(1, x / .1)
def _plop(f0=None, wet=1.0):
    n = int(SR * .4); x = np.arange(n) / SR; f0 = f0 or rng.uniform(300, 520); f = f0 * (1 + 1.4 * np.minimum(1, x / .04))
    return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-x * 30) * .8 + bp(rng.normal(0, 1, n), 400, 4000) * np.exp(-x * 60) * .4 * wet
def _pop():  # sale: un «chop» húmedo y las gotas
    n = int(SR * 1.2); x = np.arange(n) / SR; G = _gr(); f = 240 + 560 * np.minimum(1, x / .05)
    s = np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-x * 26) * .95 + bp(rng.normal(0, 1, n), 300, 5000) * np.exp(-x * 20) * .75
    for j in range(16):
        i = int(rng.uniform(.04, .55) * SR); _put(_smk(), s, i, rng.uniform(.25, .6)); _put(G['bub'][rng.integers(0, 90)], s, i, rng.uniform(.1, .3))
    return s
def _tink():  # la punta de la pinza toca la batea de acero
    n = int(SR * 2.4); x = np.arange(n) / SR; s = np.zeros(n)
    for f, a, d in ((1712, .5, .9), (2633, .4, .6), (4021, .3, .4), (5870, .2, .25), (8110, .12, .12)): s += np.sin(2*np.pi*f*x + rng.uniform(0, 6)) * a * np.exp(-x / d)
    return s * np.minimum(1, x / .0005) + bp(rng.normal(0, 1, n), 3000, 12000) * np.exp(-x * 300) * .5
def _tape(d):  # esparadrapo que se despega
    n = int(SR * d); x = np.arange(n) / SR; imp = (rng.random(n) < (400 + 1800 * (x / d)) / SR) * rng.uniform(.3, 1, n)
    return (bp(imp, 1500, 9000) * 2.4 + bp(rng.normal(0, 1, n), 2000, 7000) * .08) * np.minimum(1, x / .03) * np.minimum(1, (d - x) / .03)
def _gauze(d):  # la gasa pegada a la herida: fibras que se rompen y una succión al final
    n = int(SR * d); x = np.arange(n) / SR; k = x / d; G = _gr()
    s = bp((rng.random(n) < (200 + 900 * np.sin(np.pi * k)) / SR) * 1.0, 800, 6000) * 1.6 + bp(rng.normal(0, 1, n), 200, 2000) * np.sin(np.pi * k) * .25
    for j in range(int(34 * d)): _put(G['bub'][rng.integers(0, 90)], s, int(rng.uniform(0, n)), rng.uniform(.08, .3))
    _put(_plop(220), s, int(n * .82), .8); return s
def _dig(d):  # dedos en la tierra húmeda de la maceta
    n = int(SR * d); s = np.zeros(n); t = .05
    while t < d - .2:
        L = rng.uniform(.18, .35); m = int(L * SR); y = np.arange(m) / SR
        gr = (rng.random(m) < (1500 * np.sin(np.pi * y / L)) / SR) * rng.uniform(.2, 1, m)
        _put(bp(gr, 1200, 9000) * 1.7 + bp(rng.normal(0, 1, m), 150, 900) * np.sin(np.pi * y / L) * .4, s, int(t * SR), rng.uniform(.6, 1)); t += rng.uniform(.35, .6)
    return s
def _crack():  # una cápsula vacía que cruje entre los dedos
    n = int(SR * .3); x = np.arange(n) / SR; s = np.zeros(n)
    for j in range(6):
        m = int(.012 * SR); y = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 2500, 11000) * np.exp(-y * 500), s, int(rng.uniform(0, .06) * SR), rng.uniform(.5, 1))
    return s + bp(rng.normal(0, 1, n), 800, 4000) * np.exp(-x * 80) * .3

# ---------- moscas ----------
def _buzz(n, f0=185, x0=0.0, seed=1, nh=16):
    x = np.arange(n) / SR + x0; r = np.random.default_rng(int(seed * 1000) + 7)
    j = np.cumsum(r.normal(0, 1, n)); j = j - np.convolve(j, np.ones(2401) / 2401, 'same'); j /= (np.abs(j).max() + 1e-9)
    f = f0 * (1 + .04 * np.sin(2*np.pi*7.3*x + seed) + .03 * np.sin(2*np.pi*2.1*x + 1) + .06 * j); ph = 2*np.pi*np.cumsum(f) / SR; s = np.zeros(n)
    for k in range(1, nh): s += np.sin(k * ph + k * k * .3) / k ** .85 * (1.0 if k % 2 else .7)
    return bp(s + r.normal(0, .15, n), 110, 5500)
def _flies(n, nf, x0, muff=1.0):  # varias moscas en el cristal: ráfagas de zumbido y golpecitos contra el vidrio
    s = np.zeros(n)
    for q in range(nf):
        t = rng.uniform(0, 1.2)
        while t < n / SR:
            L = rng.uniform(.25, 1.1); m = int(L * SR); y = np.arange(m) / SR
            b = _buzz(m, rng.uniform(165, 215), x0 + t, q + t, 12) * np.minimum(1, y / .04) * np.minimum(1, (L - y) / .05) * rng.uniform(.3, 1)
            _put(b, s, int(t * SR), 1)
            for kk in range(int(rng.integers(1, 4))):  # se da contra el cristal
                mm = int(.01 * SR); yy = np.arange(mm) / SR; _put(np.sin(2*np.pi*rng.uniform(2800, 4200)*yy) * np.exp(-yy * 600), s, int((t + rng.uniform(0, L)) * SR), rng.uniform(.3, .7))
            t += L + rng.uniform(.4, 2.2)
    return bp(s, 120, 3000 + 4000 * (1 - muff))

# ---------- él ----------
def _breath(d, per=2.4, shaky=.5):  # respiración nerviosa pegada al micro
    n = int(SR * d); s = np.zeros(n + SR * 3); t = rng.uniform(0, .3)
    while t < d:
        ia = rng.uniform(.55, .8) * per / 2.4; m = int(ia * SR); y = np.arange(m) / SR
        _put(bp(rng.normal(0, 1, m), 700, 4200) * np.sin(np.pi * y / ia) ** 1.5 * (1 + shaky * .5 * np.sin(2*np.pi*9*y)) * .7, s, int(t * SR), rng.uniform(.7, 1)); t += ia + rng.uniform(.05, .15)
        ea = rng.uniform(.7, 1.1) * per / 2.4; m = int(ea * SR); y = np.arange(m) / SR
        _put(bp(rng.normal(0, 1, m), 250, 2600) * np.minimum(1, y / .06) * np.exp(-y * 2.2) * (1 + shaky * .6 * np.sin(2*np.pi*7*y)), s, int(t * SR), rng.uniform(.8, 1.1)); t += ea + per * rng.uniform(0, .25)
    return s[:n]
def _hiss(d=.9):  # dolor: aire entre los dientes y un quejido con la boca cerrada
    n = int(SR * d); x = np.arange(n) / SR; e = np.minimum(1, x / .05) * np.clip((d - x) / .3, 0, 1)
    s = bp(rng.normal(0, 1, n), 3500, 9000) * e * .55 + bp(rng.normal(0, 1, n), 1800, 3500) * e * .2
    f = 118 * (1 + .25 * x / d) * (1 + .02 * np.sin(2*np.pi*6*x)); ph = 2*np.pi*np.cumsum(f) / SR
    return s + bp(sum(np.sin(k * ph) / k for k in range(1, 12)), 100, 900) * e * .25
def _whine(d=.8):  # «mmh»: un gemido ahogado
    n = int(SR * d); x = np.arange(n) / SR; k = x / d; f = 120 * (1 + .45 * np.sin(np.pi * k) ** 1.5 - .15 * k) * (1 + .025 * np.sin(2*np.pi*7*x))
    ph = 2*np.pi*np.cumsum(f) / SR; v = sum(np.sin(j * ph) / j ** 1.1 for j in range(1, 18))
    return (bp(v, 180, 1300) + bp(v, 2200, 3000) * .15 + bp(rng.normal(0, 1, n), 300, 2500) * .08) * np.sin(np.pi * k) ** .8 * (1 + .3 * np.sin(2*np.pi*9*x))
def _gasp():
    n = int(SR * .5); x = np.arange(n) / SR; e = np.minimum(1, x / .03) * np.exp(-np.maximum(0, x - .14) * 8)
    return (bp(rng.normal(0, 1, n), 900, 2800) + bp(rng.normal(0, 1, n), 2800, 5600) * .5 + bp(np.sign(np.sin(2*np.pi*np.cumsum(150 + 60*x)/SR)), 250, 1600) * .15) * e
def _handle(d):  # el móvil en la mano: golpes sordos y roce
    n = int(SR * d); s = np.zeros(n); t = rng.uniform(0, .3)
    while t < d:
        m = int(.12 * SR); y = np.arange(m) / SR
        _put(np.sin(2*np.pi*rng.uniform(55, 110)*y) * np.exp(-y * 40) + bp(rng.normal(0, 1, m), 300, 3000) * np.exp(-y * 30) * .5, s, int(t * SR), rng.uniform(.3, 1)); t += rng.uniform(.25, .9)
    return s
def _drop(hit_at=.5):  # se le cae el móvil: aire, golpe, rebote y el micro que roza
    n = int(SR * 2.2); x = np.arange(n) / SR; s = np.zeros(n); h = int(hit_at * SR)
    w = np.clip(x / hit_at, 0, 1) * (x < hit_at); s += bp(rng.normal(0, 1, n), 200, 3000) * w ** 2 * .6 + bp(rng.normal(0, 1, n), 40, 200) * w * .5
    m = int(.5 * SR); y = np.arange(m) / SR
    imp = np.sin(2*np.pi*np.cumsum(55 + 140*np.exp(-y*25))/SR) * np.exp(-y * 9) * 1.4 + bp(rng.normal(0, 1, m), 1500, 9000) * np.exp(-y * 60) * 1.2
    _put(np.tanh(imp * 2.5), s, h, 1.0); _put(np.tanh(imp * 1.2) * .5, s, h + int(.19 * SR), .55); _put(np.tanh(imp) * .3, s, h + int(.31 * SR), .35)
    k = h + int(.4 * SR); m2 = n - k; y2 = np.arange(m2) / SR; s[k:] += bp(rng.normal(0, 1, m2), 400, 4000) * np.exp(-y2 * 4) * .18
    return s

# ---------- la calle, el cuarto, urgencias ----------
def _hum25(tt, f=50): return np.sin(2*np.pi*f*tt) + .5*np.sin(2*np.pi*2*f*tt) + .25*np.sin(2*np.pi*3*f*tt)
def _mic25(n): return bp(rng.normal(0, 1, n), 2500, 12000) * .0009 + bp(rng.normal(0, 1, n), 50, 260) * .0016
def _traffic(n, tt, a, lo=50, hi=900):
    s = bp(rng.normal(0, 1, n), lo, hi) * (.65 + .35 * np.sin(2*np.pi*.045*tt + 1)) * a; t = rng.uniform(0, 4)
    while t < n / SR:  # un coche que pasa lejos
        L = rng.uniform(3, 6); m = int(L * SR); y = np.arange(m) / SR; e = np.exp(-((y - L / 2) / (L / 5)) ** 2)
        _put(bp(rng.normal(0, 1, m), lo + 40, hi + 600) * e * a * rng.uniform(1.2, 2.4), s, int(t * SR), 1); t += rng.uniform(3, 9)
    return s
def _birds25(n, a):
    s = np.zeros(n); t = rng.uniform(0, 1)
    while t < n / SR:
        for k in range(int(rng.integers(2, 6))):
            m = int(.07 * SR); y = np.arange(m) / SR; f = rng.uniform(3200, 5200) * (1 + .3 * np.sin(np.pi * y / .07))
            _put(np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi * y / .07) ** 2, s, int((t + k * .11) * SR), a * rng.uniform(.5, 1))
        t += rng.uniform(.8, 3.5)
    return bp(s, 2500, 7000)
def _monitor(tt, a):  # el monitor de la sala de al lado
    ph = (tt % .92); return np.sin(2*np.pi*988*tt) * (ph < .085) * a
def s25zone(kind, n, tt):
    if kind == 'm25h':  # su cuarto, de noche: casi nada; la nevera, la calle lejos, el micro del móvil
        return bp(rng.normal(0, 1, n), 40, 400) * .0035 + _mic25(n) + bp(_hum25(tt, 50), 40, 400) * .0005 + _traffic(n, tt, .0011)
    if kind == 'm25d':  # por la mañana: gorriones, tráfico, el cuarto
        return bp(rng.normal(0, 1, n), 40, 400) * .003 + _mic25(n) + _traffic(n, tt, .0018) + _birds25(n, .0011)
    if kind == 'm25e':  # urgencias: fluorescentes, ventilación, gente lejos, el monitor de al lado
        flu = bp(np.sign(np.sin(2*np.pi*100*tt)) * .5 + np.sin(2*np.pi*50*tt) + .3*np.sin(2*np.pi*150*tt), 60, 2500) * .0045
        return flu + bp(rng.normal(0, 1, n), 200, 1800) * .004 + bp(_babble(n, 6, 250, 2500), 300, 2200) * .0016 + bp(_monitor(tt, .0016), 600, 3000) + _mic25(n)
    if kind == 'm25r':  # el cuarto por la tarde, con la ventana abierta: la calle, una tele lejos
        return bp(rng.normal(0, 1, n), 40, 400) * .003 + _mic25(n) + _traffic(n, tt, .0024) + bp(_babble(n, 2, 250, 2200), 300, 2000) * .0007
    if kind == 'm25g':  # el cristal cerrado de noche: la calle, apagada
        return bp(rng.normal(0, 1, n), 40, 400) * .003 + _mic25(n) + _traffic(n, tt, .0022, 40, 500)
    if kind == 'm25s':  # la ventana abierta: la calle, la farola, gente lejos, aire
        x = tt - tt[0]
        return _traffic(n, tt, .0045) + bp(_babble(n, 4, 250, 2400), 300, 2200) * .0012 + bp(_hum25(tt, 100), 90, 1200) * .00035 + bp(rng.normal(0, 1, n), 100, 900) * (.6 + .4*np.sin(2*np.pi*.13*x)) * .002 + _mic25(n)
    return np.zeros(n)

def s25fx(ty, c, at, end):
    g = c.get('gain', 1.0); pan = c.get('pan', 0.0); d = max(.05, end - at)
    if ty == 'g_mass':
        n = int(d * SR); y = _mass(n, c.get('dens', 90), c.get('close', 1.0), c.get('bub', 0.0), at) * _kf25(c, n) * _duck(c, at, n)
        f = np.minimum(1, np.minimum(np.arange(n) / SR / .08, (n / SR - np.arange(n) / SR) / .08)); add(y * f, at, g * .5, pan)
    elif ty == 'g_press': add(_press(c.get('d', .7)), at, g * .55, pan)
    elif ty == 'g_ooze': y = _ooze(d if 'end' in c else .8); add(y * _duck(c, at, len(y)), at, g * .5, pan)
    elif ty == 'g_scratch':
        t = 0.0; n = int(d * SR); s = np.zeros(n + SR)
        while t < d - .05: _put(_scr(rng.uniform(.07, .12)), s, int(t * SR), rng.uniform(.6, 1)); t += 1 / c.get('rate', 6.5) * rng.uniform(.8, 1.2)
        add(s[:n] * _duck(c, at, n), at, g * .45, pan)
    elif ty == 'g_click': add(_click(c.get('soft', False)), at, g * .4, pan)
    elif ty == 'g_stretch': add(_stretch(d), at, g * .45, pan)
    elif ty == 'g_pop': add(_pop(), at, g * .6, pan)
    elif ty == 'g_tink': add(_tink(), at, g * .3, pan)
    elif ty == 'g_plop': add(_plop(c.get('f0')), at, g * .5, pan)
    elif ty == 'g_tape': add(_tape(d), at, g * .35, pan)
    elif ty == 'g_gauze': add(_gauze(d), at, g * .45, pan)
    elif ty == 'g_dig': y = _dig(d); add(y * _duck(c, at, len(y)), at, g * .5, pan)
    elif ty == 'g_crack': add(_crack(), at, g * .5, pan)
    elif ty == 'g_fly':  # una mosca: kf = [[t, cerca(0..1+), pan], ...]
        n = int(d * SR); Gk = _kf25(c, n, 1); P = _kf25(c, n, 2, 0.0); s = _buzz(n, c.get('f0', 185), at, c.get('seed', 1))
        far = bp(s, 110, 1600); m = np.clip(Gk, 0, 1); y = (far * (1 - m) + s * m) * Gk * _duck(c, at, n)
        if c.get('close'): y = np.tanh(y * 2.2) / 2.2 + bp(y, 80, 400) * .5  # pegada al micro
        f = np.minimum(1, np.minimum(np.arange(n) / SR / .05, (n / SR - np.arange(n) / SR) / .05)); _addLR(y * f, at, g * .45, P)
    elif ty == 'g_flies':
        n = int(d * SR); y = _flies(n, c.get('n', 4), at, c.get('muff', 1.0)) * _kf25(c, n) * _duck(c, at, n)
        f = np.minimum(1, np.minimum(np.arange(n) / SR / .1, (n / SR - np.arange(n) / SR) / .1)); add(y * f, at, g * .35, pan)
    elif ty == 'g_mosq':
        n = int(d * SR); x = np.arange(n) / SR; s = _buzz(n, 560, at, 3, 8); e = np.exp(-((x - d * .5) / (d * .28)) ** 2)
        _addLR(bp(s, 400, 6000) * e, at, g * .16, np.linspace(-.7, .6, n))
    elif ty == 'g_breath':
        n = int(d * SR); y = _breath(d, c.get('per', 2.4), c.get('shaky', .5)) * _kf25(c, n) * _duck(c, at, n); add(y, at, g * .3, pan)
    elif ty == 'g_hiss': add(_hiss(c.get('d', .9)), at, g * .4, pan)
    elif ty == 'g_whine': add(_whine(c.get('d', .8)), at, g * .3, pan)
    elif ty == 'g_gasp': add(_gasp(), at, g * .4, pan)
    elif ty == 'g_handle': add(_handle(d), at, g * .35, pan)
    elif ty == 'g_drop': add(_drop(c.get('hit', .5)), at, g * .8, pan)
    elif ty == 'g_scooter':  # una moto que pasa por la calle
        n = int(d * SR); x = np.arange(n) / SR; k = x / d; e = np.exp(-((k - .5) / .22) ** 2)
        f = 96 * (1 + .05 * np.tanh((.5 - k) * 6)) * (1 + .01 * np.sin(2*np.pi*3*x)); ph = 2*np.pi*np.cumsum(f) / SR
        s = sum(np.sin(j * ph) / j ** .7 for j in range(1, 30)); y = (bp(s, 70, 1200) * (1 - e) + bp(s, 70, 3700) * e) * e + bp(rng.normal(0, 1, n), 200, 2500) * e * .3
        _addLR(y, at, g * .1, np.linspace(c.get('p0', -.7), c.get('p1', .7), n))
    elif ty == 'g_sheet':
        n = int(SR * c.get('d', .7)); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 500, 6000) * np.sin(np.pi*x/(n/SR)) ** 2 * (.6 + .4*np.sin(2*np.pi*7*x)), at, g * .18, pan)
    elif ty == 'g_step':  # descalzo sobre la tarima, que cruje un poco
        n = int(SR * .5); x = np.arange(n) / SR; s = np.sin(2*np.pi*(70 + 50*np.exp(-x*30))*x) * np.exp(-x * 18) + bp(rng.normal(0, 1, n), 200, 1500) * np.exp(-x * 40) * .3
        if c.get('creak'):
            m = int(.3 * SR); y = np.arange(m) / SR; pul = (np.sin(2*np.pi*np.cumsum(40 + 60*y)/SR) > .9) * 1.0; _put(bp(pul, 300, 1400) * np.sin(np.pi*y/.3), s, int(.05 * SR), .5)
        add(s, at, g * .35, pan)
    elif ty == 'g_lens':  # se posa en el objetivo: un toque duro, las patas que raspan el micro, aleteos
        n = int(d * SR); s = np.zeros(n + SR); m = int(.02 * SR); y = np.arange(m) / SR
        _put(bp(rng.normal(0, 1, m), 1500, 9000) * np.exp(-y * 300) * 1.4, s, 0, 1)
        t = .15
        while t < d - .1:
            mm = int(.03 * SR); yy = np.arange(mm) / SR; _put(bp(rng.normal(0, 1, mm), 2500, 9000) * np.exp(-yy * 120), s, int(t * SR), rng.uniform(.2, .6)); t += rng.uniform(.04, .16)
        for a in c.get('flicks', []):
            mm = int(.18 * SR); _put(np.tanh(_buzz(mm, 175, at + a, 9) * 2.5) * np.hanning(mm), s, int(a * SR), .9)
        add(s[:n], at, g * .5, pan)
    elif ty == 'g_plane':  # una avioneta de hélice que cruza lejos
        n = int(d * SR); x = np.arange(n) / SR; k = x / d; e = np.sin(np.pi * k) ** 1.5
        ph = 2*np.pi*np.cumsum(72 * (1 + .03 * np.tanh((.5 - k) * 5))) / SR; s = sum(np.sin(j * ph) / j for j in range(1, 20)) * (1 + .35 * np.sin(2*np.pi*13*x))
        _addLR(bp(s, 60, 1400) * e, at, g * .12, np.linspace(-.6, .6, n))
    elif ty == 'g_trolley':
        n = int(d * SR); x = np.arange(n) / SR; e = np.sin(np.pi * x / d) ** 2
        add((bp(rng.normal(0, 1, n), 80, 600) * (.6 + .4*np.abs(np.sin(2*np.pi*3.3*x))) + bp(rng.normal(0, 1, n), 2000, 6000) * (rng.random(n) < .002) * 3) * e, at, g * .1, pan)
    elif ty == 'g_beepmon':
        n = int(SR * .25); x = np.arange(n) / SR; add(np.sin(2*np.pi*988*x) * (x < .09) * np.minimum(1, x / .004), at, g * .06, pan)
