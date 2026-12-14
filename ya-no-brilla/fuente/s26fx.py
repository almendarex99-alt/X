# Sonidos de «Ya no brilla» (s26): la relojería de noche (decenas de relojes que hacen tic-tac a destiempo), el micro de la
# cámara de vigilancia, el pincel (moja, se lo mete en la boca, pinta), el diente que cae, la tos y el escupitajo, el contador
# Geiger, el contenedor de la calle y lo que hace ella sin mandíbula. Se carga dentro de audio_bl.py: usa SR, rng, bp, env,
# add, norm, _babble y _put (y _duck, _kf25, _addLR de s25fx).
S26Z = ('m26n', 'm26d', 'm26b', 'm26c')
S26FX = ('r_geiger', 'r_stroke', 'r_dip', 'r_lip', 'r_tooth', 'r_cough', 'r_spit', 'r_tweez', 'r_bin', 'r_clink', 'r_menu',
         'r_gurgle', 'r_scream', 'r_newsp')

# ---------- los relojes de la tienda: cada uno con su ritmo, sin coincidir nunca ----------
_CLK26 = [(1.0, .13, 1.0, 1800), (1.0, .61, .7, 2600), (.5, .27, .45, 3400), (.2, .05, .22, 5200), (.25, .17, .25, 4600),
          (1.0, .83, .55, 1300), (.4, .33, .3, 3900), (.2, .11, .16, 6000)]
def _tick26(f, tock):
    n = int(SR * .02); x = np.arange(n) / SR
    s = bp(rng.normal(0, 1, n), f * .6, min(15000, f * 2.6)) * np.exp(-x * 650) + np.sin(2*np.pi*f*(.8 if tock else 1)*x) * np.exp(-x * 900) * .5
    return s
_TK26 = {}
def _ticks26(n, tt, a):
    s = np.zeros(n + SR // 20); t0 = tt[0]
    for ci, (P, ph, g, f) in enumerate(_CLK26):
        key = (ci, 0); key1 = (ci, 1)
        if key not in _TK26: _TK26[key] = _tick26(f, 0); _TK26[key1] = _tick26(f, 1)
        k = int(np.ceil((t0 - ph) / P))
        while True:
            tk = ph + k * P
            if tk >= t0 + n / SR: break
            i = int((tk - t0) * SR)
            if i >= 0: _put(_TK26[(ci, k % 2)], s, i, g * (.85 + .3 * hash01(ci * 31 + k)))
            k += 1
    return s[:n] * a
def hash01(i): return (np.sin(i * 12.9898) * 43758.5453) % 1.0
def _cctv26(n):  # el micro barato de la cámara: siseo fino y un zumbido de alimentación
    return bp(rng.normal(0, 1, n), 1800, 7000) * .0012 + bp(rng.normal(0, 1, n), 60, 300) * .0012
def s26zone(kind, n, tt):
    hum = bp(_hum25(tt, 50), 45, 700)
    if kind == 'm26n':  # la tienda de noche: los relojes, la nevera del cuarto de atrás, la calle muy lejos, el micro
        return bp(_ticks26(n, tt, .0075), 500, 7500) + hum * .0006 + _traffic(n, tt, .0008, 40, 400) + _cctv26(n)
    if kind == 'm26d':  # de día: los relojes, la calle detrás del escaparate, gente que pasa
        return bp(_ticks26(n, tt, .0055), 400, 8000) + _traffic(n, tt, .0026) + bp(_babble(n, 3, 250, 2400), 300, 2200) * .0008 + _cctv26(n) * .8
    if kind == 'm26b':  # la videocámara en la mano dentro de la tienda: el motor de la cinta y los relojes
        x = tt - tt[0]
        return bp(_ticks26(n, tt, .0065), 400, 9000) + bp(rng.normal(0, 1, n), 900, 3200) * (.8 + .2*np.sin(2*np.pi*31*x)) * .0011 + bp(_hum25(tt, 60), 50, 600) * .0004 + _traffic(n, tt, .0016)
    if kind == 'm26c':  # la calle de noche, junto al contenedor: viento, coches lejos, la farola
        x = tt - tt[0]
        return _traffic(n, tt, .0035, 40, 700) + bp(rng.normal(0, 1, n), 120, 900) * (.6 + .4*np.sin(2*np.pi*.17*x)) * .003 + bp(_hum25(tt, 100), 90, 1500) * .0003
    return np.zeros(n)

# ---------- granos ----------
def _gclick():  # un clic de Geiger: chasquido seco del tubo y el piezo que suena un instante
    n = int(SR * .006); x = np.arange(n) / SR
    return bp(rng.normal(0, 1, n), 1800, 11000) * np.exp(-x * 2400) + np.sin(2*np.pi*3150*x) * np.exp(-x * 1500) * .45
def _stroke(d):  # el pincel sobre el esmalte de la esfera
    n = int(SR * d); x = np.arange(n) / SR; e = np.sin(np.pi * x / d) ** 1.5
    return bp(rng.normal(0, 1, n), 2200, 8000) * e * (.7 + .3 * (rng.random(n) < .05)) + bp(rng.normal(0, 1, n), 600, 2000) * e * .15
def _wetk(f0=None):  # chasquido húmedo
    n = int(SR * .03); x = np.arange(n) / SR; f0 = f0 or rng.uniform(700, 1600)
    return np.sin(2*np.pi*np.cumsum(f0 * (1 + 1.2 * x / .03))/SR) * np.exp(-x * 160) * .6 + bp(rng.normal(0, 1, n), 900, 6000) * np.exp(-x * 420)
def _lip():  # los labios se cierran sobre el pincel, chupan y lo sueltan
    n = int(SR * .42); s = np.zeros(n); x = np.arange(n) / SR
    _put(_wetk(1100), s, 0, .8); _put(_wetk(1500), s, int(.07 * SR), .6)
    m = int(.2 * SR); y = np.arange(m) / SR; suck = bp(rng.normal(0, 1, m), 400, 2600) * np.sin(np.pi * y / .2) ** 2 * .35
    _put(suck, s, int(.12 * SR), 1); _put(_wetk(900), s, int(.34 * SR), .9)
    return s
def _dip():  # el pincel entra en el platillo de pintura: un toque y el borde
    n = int(SR * .3); s = np.zeros(n); _put(_wetk(1300), s, 0, .7)
    m = int(.12 * SR); y = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 2500, 9000) * np.sin(np.pi*y/.12) * .3, s, int(.1 * SR), 1)
    k = int(.01 * SR); _put(np.sin(2*np.pi*2400*np.arange(k)/SR) * np.exp(-np.arange(k)/SR*600) * .3, s, int(.22 * SR), 1)
    return s
def _hard(f=4200, ring=1.0):  # algo duro y pequeño contra algo duro
    n = int(SR * .08); x = np.arange(n) / SR
    return bp(rng.normal(0, 1, n), 1500, 9000) * np.exp(-x * 700) + np.sin(2*np.pi*f*x) * np.exp(-x * 90) * .25 * ring + np.sin(2*np.pi*f*1.47*x) * np.exp(-x * 130) * .12 * ring
def _cough(d=.55):  # tos húmeda, con flema
    n = int(SR * d); s = np.zeros(n)
    for k, (t, a) in enumerate(((0, 1), (.2, .75))):
        m = int(.17 * SR); y = np.arange(m) / SR; e = np.minimum(1, y / .008) * np.exp(-y * 14)
        v = bp(rng.normal(0, 1, m), 250, 3200) * e + bp(rng.normal(0, 1, m), 120, 500) * e * (.6 + .4*np.sin(2*np.pi*38*y)) * .8
        _put(np.tanh(v * 2) * a, s, int(t * SR), 1)
    m = int(.25 * SR); y = np.arange(m) / SR; g = bp(rng.normal(0, 1, m), 150, 900) * (.5 + .5*np.sign(np.sin(2*np.pi*11*y))) * np.exp(-y * 6) * .5
    _put(g, s, int(.3 * SR), 1)
    return s
def _splat():  # cae algo húmedo y pesado en la alfombrilla: golpe sordo, chapoteo y gotas
    n = int(SR * .7); x = np.arange(n) / SR; s = np.sin(2*np.pi*(90 + 60*np.exp(-x*40))*x) * np.exp(-x * 16) * .9
    s += bp(rng.normal(0, 1, n), 300, 2600) * np.exp(-x * 22) * .7
    G = _gr()
    for i in range(12): _put(G['bub'][rng.integers(0, 90)], s, int(rng.uniform(.01, .35) * SR), rng.uniform(.15, .4))
    for i in range(6): _put(_wetk(rng.uniform(900, 2000)), s, int(rng.uniform(.12, .6) * SR), rng.uniform(.1, .3))
    return s
def _gurgle(d):  # respira por donde estaba la mandíbula: sangre en la garganta, burbujas, un gorgoteo
    n = int(SR * d); x = np.arange(n) / SR; G = _gr()
    br = .5 + .5 * np.sin(2*np.pi*x / 1.7 - 1.2); s = bp(rng.normal(0, 1, n), 140, 1100) * br * (.55 + .45*np.abs(np.sin(2*np.pi*9*x))) * .6
    s += bp(rng.normal(0, 1, n), 900, 4200) * br ** 2 * .12
    t = .05
    while t < d - .05:
        _put(G['bubL'][rng.integers(0, 30)], s, int(t * SR), rng.uniform(.3, .7) * (.3 + br[min(n - 1, int(t * SR))])); t += rng.uniform(.04, .12)
    return s
def _scream(d=.9):  # un grito sin mandíbula: la voz sin boca, rota, con la cinta que se estira
    n = int(SR * d); x = np.arange(n) / SR; k = x / d
    f0 = 380 + 260 * np.sin(np.pi * np.minimum(1, k * 1.3)) + 18 * np.sin(2*np.pi*7*x); ph = 2*np.pi*np.cumsum(f0) / SR
    v = sum(np.sin(j * ph) / j ** .8 for j in range(1, 24)); v = bp(v, 300, 3800) + bp(rng.normal(0, 1, n), 700, 5000) * .6
    e = np.minimum(1, x / .04) * np.minimum(1, (d - x) / .12); return np.tanh(v * 2.6) * e
# ---------- disparo ----------
def s26fx(ty, c, at, end):
    g = c.get('gain', 1.0); pan = c.get('pan', 0.0); d = max(.05, end - at)
    if ty == 'r_geiger':  # kf = [[t, clics por segundo], ...] (t relativo); llega a ráfagas
        n = int(d * SR); R = _kf25(c, n, 1, 1.0); s = np.zeros(n + SR // 50); dt = .001; t = 0.0
        while t < d:
            r = R[min(n - 1, int(t * SR))]
            if rng.random() < r * dt: _put(_gclick(), s, int(t * SR), rng.uniform(.6, 1.0))
            t += dt
        add(bp(s[:n], 600, 12000), at, g * .5, pan)
    elif ty == 'r_stroke':  # pinceladas (rate por segundo)
        n = int(d * SR); s = np.zeros(n + SR); t = 0.0; rate = c.get('rate', 4.0)
        while t < d - .05: dd = rng.uniform(.1, .2); _put(_stroke(dd), s, int(t * SR), rng.uniform(.6, 1)); t += 1 / rate * rng.uniform(.8, 1.25)
        add(s[:n] * _duck(c, at, n), at, g * .22, pan)
    elif ty == 'r_dip': add(_dip(), at, g * .35, pan)
    elif ty == 'r_lip': add(_lip(), at, g * .45, pan)
    elif ty == 'r_tooth':
        s = np.zeros(int(SR * .6)); _put(_hard(4800, .8), s, 0, 1); _put(_hard(5200, .5), s, int(.11 * SR), .45); _put(_hard(5600, .3), s, int(.19 * SR), .2); add(s, at, g * .45, pan)
    elif ty == 'r_cough': add(_cough(), at, g * .55, pan)
    elif ty == 'r_spit':
        s = np.zeros(int(SR * 1.0)); m = int(.08 * SR); y = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 200, 2500) * np.exp(-y * 40), s, 0, .8); _put(_splat(), s, int(.14 * SR), 1); add(s, at, g * .7, pan)
    elif ty == 'r_tweez':
        s = np.zeros(int(SR * .5)); _put(_hard(6200, 1.2), s, 0, .8); m = int(.2 * SR); y = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 2500, 9000) * np.sin(np.pi*y/.2) * .25, s, int(.06 * SR), 1)
        _put(_wetk(1200), s, int(.22 * SR), .4); add(s, at, g * .4, pan)
    elif ty == 'r_clink':
        s = np.zeros(int(SR * .8))
        for i in range(int(c.get('n', 5))): _put(_hard(rng.uniform(3500, 6500), rng.uniform(.6, 1.2)), s, int(rng.uniform(0, .5) * SR), rng.uniform(.3, .8))
        add(s, at, g * .35, pan)
    elif ty == 'r_bin':  # la caja cae al contenedor (aire, golpe de cartón, los relojes que tintinean, las bolsas) y la tapa al final
        n = int(SR * (d + .8)); s = np.zeros(n); x = np.arange(n) / SR; imp = c.get('imp', .55)
        m = int(.5 * SR); y = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 300, 2500) * (y / .5) ** 2 * .25, s, max(0, int((imp - .5) * SR)), 1)
        m = int(.6 * SR); y = np.arange(m) / SR; box = np.sin(2*np.pi*(70 + 40*np.exp(-y*30))*y) * np.exp(-y * 12) + bp(rng.normal(0, 1, m), 150, 1800) * np.exp(-y * 25) * .8
        _put(box, s, int(imp * SR), 1)
        for i in range(14): _put(_hard(rng.uniform(3000, 7000), rng.uniform(.5, 1.3)), s, int((imp + rng.uniform(.0, .55)) * SR), rng.uniform(.2, .7))
        m = int(.8 * SR); y = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 1500, 8000) * np.exp(-y * 4) * (rng.random(m) < .3) * .4, s, int((imp + .05) * SR), 1)
        lid = c.get('lid')
        if lid is not None:
            m = int(.9 * SR); y = np.arange(m) / SR; sl = np.sin(2*np.pi*(55 + 50*np.exp(-y*25))*y) * np.exp(-y * 7) * 1.2 + bp(rng.normal(0, 1, m), 100, 2200) * np.exp(-y * 14) * .9
            sl += bp(rng.normal(0, 1, m), 800, 3000) * np.exp(-y * 9) * (np.sin(2*np.pi*23*y) > .3) * .3; _put(sl, s, int(lid * SR), 1)
        add(s, at, g * .7, pan)
    elif ty == 'r_menu':
        n = int(SR * .04); x = np.arange(n) / SR; add(np.sign(np.sin(2*np.pi*c.get('f', 1600)*x)) * np.minimum(1, x / .002) * np.minimum(1, (.04 - x) / .004), at, g * .05, pan)
    elif ty == 'r_gurgle':
        n = int(d * SR); y = _gurgle(d) * _kf25(c, n); f = np.minimum(1, np.minimum(np.arange(n) / SR / .1, (n / SR - np.arange(n) / SR) / .1)); add(y * f * _duck(c, at, n), at, g * .45, pan)
    elif ty == 'r_scream': add(_scream(c.get('d', .9)), at, g * .5, pan)
    elif ty == 'r_newsp':  # el periódico arrugado del fondo de la caja
        n = int(SR * c.get('d', .6)); x = np.arange(n) / SR; cr = (rng.random(n) < .015) * rng.normal(0, 1, n) * 4
        add(bp(rng.normal(0, 1, n) * .3 + cr, 700, 7000) * np.sin(np.pi * x / (n / SR)) ** 1.2, at, g * .2, pan)
