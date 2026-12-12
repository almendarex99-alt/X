# Sonidos de «Llueve carne» (s22): el patio de una casa de pueblo de Teruel con una cámara de vigilancia a color. La carne que cae
# del cielo (en la tierra, en las sábanas tendidas, en el techo del coche, en la caseta), los buitres (alas, siseos, gruñidos, la
# colonia del cortado), el perro (ladridos, gemidos, la cadena), el portón del pajar y la cría gigante (siseo, respiración, el pico,
# el tragar, el grito). Se carga dentro de audio_bl.py después de s21fx.py: usa SR, rng, bp, env, add, seg, brown, _put, _grains,
# _birds, _crickets y _camhiss.
S22Z = ('s22d', 's22k', 's22n', 's22q')
S22FX = ('l_meat', 'l_fall', 'l_lens', 'l_wings', 'l_vult', 'l_colony', 'l_bark', 'l_whimper', 'l_paws', 'l_chain', 'l_door',
         'l_hiss', 'l_breath', 'l_beg', 'l_snap', 'l_squelch', 'l_gulp', 'l_slither', 'l_step', 'l_flap', 'l_screech', 'l_flies', 'l_barrow')

def _wind(n, tt, amp):  # el viento del monte: ráfagas lentas
    g = .55 + .45 * np.sin(2*np.pi*.07*tt + 1.3) * np.sin(2*np.pi*.031*tt + .4)
    return (bp(rng.normal(0, 1, n), 90, 900) * .8 + bp(rng.normal(0, 1, n), 900, 3000) * .15) * g * amp

def _scops(n, amp):  # el autillo: un «tiu» limpio cada dos o tres segundos
    s = np.zeros(n); k = rng.uniform(.3, 1.5)
    while k < n / SR - .3:
        m = int(SR * .16); y = np.arange(m) / SR; f = 1260 * (1 + .03 * np.sin(np.pi * y / .16))
        _put(np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi * y / .16) ** 1.5, s, int(k * SR), amp)
        k += rng.uniform(2.2, 3.0)
    return s

def _bulb(n, tt, amp):  # la bombilla del portón: un zumbido fino
    return (np.sin(2*np.pi*100*tt) + .4 * np.sin(2*np.pi*200*tt)) * amp * (1 + .2 * np.sin(2*np.pi*.5*tt))

def _vcall(d, p=1.0):  # un buitre: gruñido ronco que se rompe en cacareo, con aire
    n = int(SR * d); x = np.arange(n) / SR
    f0 = (85 + 40 * rng.random()) * p * (1 + .15 * np.sin(2*np.pi*rng.uniform(2, 5)*x)) * (1 + rng.normal(0, .06, n))
    ph = np.cumsum(f0) / SR; pulse = (ph % 1 < .18).astype(float) - .18
    syl = np.clip(np.sin(2*np.pi*rng.uniform(6, 11)*x + rng.uniform(0, 6)), 0, 1) ** .6
    v = bp(pulse, 300, 900) + bp(pulse, 1000, 1700) * .6 + bp(pulse, 2200, 3200) * .3
    s = v * syl + bp(rng.normal(0, 1, n), 1200, 5000) * syl * .25
    s = s * np.sin(np.pi * np.clip(x / d, 0, 1)) ** .4
    return s / (np.abs(s).max() + 1e-9)

def _farvult(n, rate, amp):  # buitres lejos, en el cortado
    s = np.zeros(n)
    for k in range(int(n / SR * rate) + 1):
        _put(_vcall(rng.uniform(.25, .7), rng.uniform(.8, 1.2)), s, int(rng.uniform(0, max(1, n - SR * 1.2))), amp * rng.uniform(.4, 1))
    return bp(s, 200, 2500)

def _flybed(n, tt, amp):  # moscas que van y vienen
    s = np.zeros(n)
    for j in range(3):
        f = rng.uniform(170, 240) * (1 + .04 * np.sin(2*np.pi*rng.uniform(.3, .9)*tt + rng.uniform(0, 6)))
        saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
        e = np.clip(np.sin(2*np.pi*rng.uniform(.08, .2)*tt + rng.uniform(0, 6)) * 1.4 - .2, 0, 1)
        s += bp(saw, 200, 3000) * e
    return s * amp

ZG22 = {'s22d': 5.0, 's22k': 5.0, 's22n': 5.0, 's22q': 4.5}
def s22zone(kind, n, tt): return _s22zone(kind, n, tt) * ZG22.get(kind, 1)
def _s22zone(kind, n, tt):
    if kind == 's22d':  # de día: el viento del monte, gorriones, los buitres lejos, alguna mosca, la cámara
        return _wind(n, tt, .006) + _birds(n, .5, .0016) + _farvult(n, .12, .0035) + _flybed(n, tt, .0005) + _camhiss(n, tt, .0011)
    if kind == 's22k':  # atardecer: menos viento, los primeros grillos, los buitres que vuelven al cortado
        return _wind(n, tt, .004) + _crickets(n, 2.0, .0012) + _farvult(n, .3, .004) + _camhiss(n, tt, .0012)
    if kind == 's22n':  # de noche: grillos, el autillo, la bombilla del portón, la cámara
        return _wind(n, tt, .0025) + _crickets(n, 5.0, .0016) + _scops(n, .0018) + _bulb(n, tt, .0008) + _camhiss(n, tt, .0013)
    if kind == 's22q':  # hoy: de día pero sin pájaros; el viento, las moscas en el rastro y la cámara
        return _wind(n, tt, .0055) + _flybed(n, tt, .0011) + _camhiss(n, tt, .0012)
    return np.zeros(n)

def _splat(n, x, v, wet=1.0):  # carne mojada contra el suelo: el golpe sordo, el chof, el chapoteo y las salpicaduras
    s = np.sin(2*np.pi*(55 + 70*np.exp(-x*35))*x) * env(n, .002, .05 + v * .2)
    s += bp(rng.normal(0, 1, n), 200, 2500) * np.exp(-x * (40 - v * 40)) * .9
    s += bp(rng.normal(0, 1, n), 700, 1900) * np.exp(-np.maximum(0, x - .015) * 28) * (x > .015) * (.5 + .5 * np.sin(2*np.pi*rng.uniform(25, 45)*x)) * .6 * wet
    s += _grains(n, 18 + v * 60, .01, .25, 1800, 7000, .35 * wet, 260, 1.8)
    return s

def _bark1(p=1.0):  # un ladrido de perro grande: voz áspera que sube y cae, con el golpe de aire
    d = rng.uniform(.17, .26); n = int(SR * d); x = np.arange(n) / SR; k = x / d
    f0 = (300 + 120 * np.sin(np.pi * np.clip(k * 1.3, 0, 1))) * p * (1 + rng.normal(0, .03, n))
    saw = 2 * ((np.cumsum(f0) / SR) % 1) - 1
    v = bp(saw, 400, 900) + bp(saw, 1100, 1800) * .7 + bp(saw, 2300, 3300) * .35 + bp(rng.normal(0, 1, n), 800, 4000) * .3
    e = np.minimum(1, x / .008) * np.exp(-np.maximum(0, k - .35) * 5)
    s = np.tanh(v * e * 2) * .7; out = np.zeros(n + int(.07 * SR)); out[:n] += s; out[int(.06 * SR):int(.06 * SR) + n] += s * .22   # la pared del patio
    return out

def _chainS(d, dens=40):  # eslabones que tintinean y se arrastran
    n = int(SR * d) + int(SR * .08); s = np.zeros(n)
    for k in range(max(1, int(d * dens))):
        m = int(SR * .06); y = np.arange(m) / SR; f = rng.uniform(2200, 5200)
        _put((np.sin(2*np.pi*f*y) + .5 * np.sin(2*np.pi*f*1.47*y)) * np.exp(-y * rng.uniform(60, 110)) + bp(rng.normal(0, 1, m), 3000, 9000) * np.exp(-y*500) * .5, s, int(rng.uniform(0, d) * SR), rng.uniform(.2, 1))
    return s

def _beg(d, p=1.0):  # la cría pide comida: un quejido ronco y enorme que cae, con una octava por debajo
    n = int(SR * d); x = np.arange(n) / SR; k = x / d
    f0 = (260 - 110 * k + 40 * np.sin(np.pi * k)) * p * (1 + .05 * np.sin(2*np.pi*23*x) + rng.normal(0, .02, n))
    ph = np.cumsum(f0) / SR; v = 2 * (ph % 1) - 1; sub = np.sign(np.sin(np.pi * ph))
    s = bp(v, 400, 1100) + bp(v, 1300, 2400) * .6 + bp(sub, 120, 600) * .5 + bp(rng.normal(0, 1, n), 1000, 5000) * .35
    e = np.minimum(1, x / .05) * np.clip((d - x) / .15, 0, 1)
    return np.tanh(s * e * 1.6) * .8

def s22fx(ty, c, at, end):
    g = c.get('gain', 1.0) * c.get('v2', 1.0); pan = c.get('pan', 0.0)
    if ty == 'l_meat':  # un trozo de carne que cae: en la tierra, en la sábana, en el techo del coche o en la caseta
        v = c.get('v', .15); k = float(np.clip(v / .2, .35, 1.7)); dz = c.get('dz', 9.0); dist = 1 / (1 + max(0, dz - 3) / 5)
        surf = c.get('surf', ''); n = int(SR * .9); x = np.arange(n) / SR
        if surf == 'sheet':   # contra la sábana tendida: el golpe de tela y el alambre que vibra
            s = bp(rng.normal(0, 1, n), 120, 1400) * np.exp(-x*22) + np.sin(2*np.pi*(80 + 30*np.exp(-x*30))*x) * env(n, .003, .06) * .5
            s += np.sin(2*np.pi*112*x) * np.exp(-x*5) * .12 * (1 + .5 * np.sin(2*np.pi*5*x)) + _grains(n, 12, .01, .2, 1500, 6000, .25, 260, 1.5)
        elif surf == 'car':   # en el techo del coche: la chapa que retumba y el chof
            s = _splat(n, x, k * .2, .8) * .7 + sum(np.sin(2*np.pi*f*x + rng.uniform(0, 6)) * np.exp(-x*dd) * a for f, dd, a in ((143, 9, .7), (311, 12, .45), (587, 16, .3), (1240, 24, .15))) * np.minimum(1, x / .002)
        elif surf == 'ken':   # en el tejado de la caseta: madera hueca
            s = _splat(n, x, k * .2, .8) * .7 + sum(np.sin(2*np.pi*f*x) * np.exp(-x*dd) * a for f, dd, a in ((210, 28, .6), (530, 40, .35), (980, 55, .2))) * np.minimum(1, x / .002)
        else:
            s = _splat(n, x, k * .2)
        if c.get('ff'): s = s[::2][:int(SR * .3)]   # en cámara rápida: corto y más agudo
        add(s * k ** .8, at, g * .5 * dist, pan)
    elif ty == 'l_fall':  # algo que cae justo encima de la cámara: el aire que silba cada vez más cerca
        d = max(.08, end - at); n = int(SR * d); x = np.arange(n) / SR; k = x / d
        add(bp(rng.normal(0, 1, n), 300, 4000) * k ** 2.5 * .8 + np.sin(2*np.pi*np.cumsum(300 + 900*k)/SR) * k ** 3 * .1, at, g * .5, pan)
    elif ty == 'l_lens':  # el golpe contra la cúpula de la cámara: pegado al micro, satura, la carcasa vibra y queda tapado
        n = int(SR * 2.0); x = np.arange(n) / SR
        s = np.tanh((np.sin(2*np.pi*(48 + 80*np.exp(-x*30))*x) * env(n, .001, .14) * 3.5 + bp(rng.normal(0, 1, n), 80, 3500) * np.exp(-x*20) * 2.2) * 2.5)
        s += sum(np.sin(2*np.pi*f*x) * np.exp(-x*dd) * a for f, dd, a in ((380, 12, .35), (870, 16, .25), (1650, 22, .15)))
        s += bp(rng.normal(0, 1, n), 500, 1800) * np.exp(-np.maximum(0, x - .03) * 9) * (x > .03) * (.5 + .5 * np.sin(2*np.pi*31*x)) * .5
        s += bp(rng.normal(0, 1, n), 60, 500) * (x > .15) * np.exp(-np.maximum(0, x - .15) * 1.6) * .35
        add(s, at, g * .9, pan)
    elif ty == 'l_wings':  # alas grandes que baten: el aire que empujan y el roce de las plumas
        nf = int(c.get('n', 4)); per = c.get('per', .42); dist = c.get('dist', 1.0)
        for j in range(nf):
            n = int(SR * .5); x = np.arange(n) / SR; e = np.sin(np.pi * np.clip(x / .32, 0, 1)) ** 2 * (x < .32)
            s = bp(rng.normal(0, 1, n), 80, 700) * e + bp(rng.normal(0, 1, n), 1500, 6000) * e ** 2 * .25 + np.sin(2*np.pi*45*x) * e * .3
            add(s, at + j * per * rng.uniform(.92, 1.08), g * .5 * dist * rng.uniform(.7, 1), float(np.clip(pan + (j - nf / 2) * .06, -.9, .9)))
    elif ty == 'l_vult':  # buitres cerca: gruñidos y siseos
        for j in range(int(c.get('n', 2))):
            s = _vcall(rng.uniform(.35, .8), rng.uniform(.85, 1.15))
            if rng.random() < .6:
                m = int(SR * rng.uniform(.4, .9)); y = np.arange(m) / SR; h = bp(rng.normal(0, 1, m), 1500, 7000) * np.sin(np.pi * y / (m / SR)) ** .8 * .6
                o = np.zeros(max(len(s), m)); o[:len(s)] += s; o[:m] += h; s = o
            add(s, at + j * rng.uniform(.3, .7), g * .35 * c.get('dist', 1.0), float(np.clip(pan + rng.uniform(-.15, .15), -.9, .9)))
    elif ty == 'l_colony':  # la colonia del cortado: muchos buitres a la vez, con el eco de la roca
        d = max(.5, end - at); n = int(SR * (d + .8)); s = np.zeros(n)
        for k in range(int(d * 5)):
            _put(_vcall(rng.uniform(.25, .7), rng.uniform(.8, 1.2)), s, int(rng.uniform(0, d) * SR), rng.uniform(.3, 1))
        e = s.copy()
        for dl, a in ((.23, .4), (.41, .25), (.66, .15)):
            i = int(dl * SR); e[i:] += s[:n - i] * a
        x = np.arange(n) / SR; e = bp(e, 250, 3000) * np.minimum(1, np.minimum(x / .4, (n / SR - x) / .6))
        add(e, at, g * .25, pan)
    elif ty == 'l_bark':  # el perro ladra
        for j in range(int(c.get('n', 1))):
            add(_bark1(c.get('p', 1.0) * rng.uniform(.95, 1.05)), at + j * c.get('per', .32) * rng.uniform(.9, 1.15), g * .4 * rng.uniform(.8, 1), pan)
    elif ty == 'l_whimper':  # el perro gime: un quejido agudo que sube y se rompe
        d = c.get('d', .9); n = int(SR * d); x = np.arange(n) / SR; k = x / d
        f0 = (900 + 300 * np.sin(np.pi * k) - 250 * k) * (1 + .02 * np.sin(2*np.pi*7*x))
        s = np.sin(2*np.pi*np.cumsum(f0)/SR) + .3 * np.sin(2*np.pi*np.cumsum(2*f0)/SR)
        s = bp(s + rng.normal(0, .15, n), 500, 3500) * np.sin(np.pi * k) ** .7 * (1 - .5 * (np.sin(2*np.pi*4*x) > .7))
        add(s, at, g * .18, pan)
    elif ty == 'l_paws':  # el perro que corre a esconderse: uñas en la tierra y la cadena
        d = max(.3, end - at); n = int(SR * d); x = np.arange(n) / SR
        s = _grains(n, d * 40, 0, d, 2000, 7000, .5, 400) + bp(rng.normal(0, 1, n), 300, 2000) * (.3 + .7 * (np.sin(2*np.pi*7*x) > .3)) * .15
        add(s, at, g * .35, pan); add(_chainS(d, 30), at, g * .2, pan)
    elif ty == 'l_chain':  # la cadena del perro
        add(_chainS(max(.2, end - at), c.get('dens', 35)), at, g * .25, pan)
    elif ty == 'l_door':  # el portón del pajar que se abre solo, despacio: la bisagra oxidada y la madera que cruje
        d = max(.4, end - at); n = int(SR * (d + .6)); x = np.arange(n) / SR; k = np.clip(x / d, 0, 1); live = x < d
        f = 260 + 220 * np.sin(np.pi * k * 1.3) + 60 * np.sin(2*np.pi*1.7*x)
        stick = (np.sin(2*np.pi*np.cumsum(rng.uniform(18, 26) + 8 * np.sin(2*np.pi*.8*x))/SR) > .2).astype(float)
        sq = bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 250, 3500) * (.4 + .6 * stick) * np.sin(np.pi * k) ** .5 * live
        groan = bp(rng.normal(0, 1, n), 60, 400) * np.sin(np.pi * k) * live * .6 + np.sin(2*np.pi*np.cumsum(70 + 20*k)/SR) * np.sin(np.pi * k) * live * .25
        s = sq * .5 + groan; i = int(d * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += np.sin(2*np.pi*90*y) * np.exp(-y*12) * .5 + bp(rng.normal(0, 1, m), 200, 2000) * np.exp(-y*30) * .4
        add(s, at, g * .5, pan)
    elif ty == 'l_hiss':  # la cría sisea: un siseo enorme y ronco, con un gruñido debajo
        d = c.get('d', 1.2); n = int(SR * d); x = np.arange(n) / SR; k = x / d
        e = np.minimum(1, x / .08) * np.exp(-np.maximum(0, k - .5) * 4)
        s = bp(rng.normal(0, 1, n), 700, 6000) * (1 + .4 * np.sin(2*np.pi*13*x)) * .6 + bp(rng.normal(0, 1, n), 250, 900) * .5
        s += np.sin(2*np.pi*np.cumsum(42 + 8 * np.sin(2*np.pi*3*x))/SR) * .35 * (np.sin(2*np.pi*24*x) > -.3)
        add(s * e, at, g * .45, pan)
    elif ty == 'l_breath':  # la cría respira en lo oscuro: hondo, mojado, con un silbido al soltar el aire
        per = c.get('per', 1.6)
        def f(x, n):
            ph = (x / per) % 1; inh = np.sin(np.pi * np.clip(ph / .42, 0, 1)) ** 1.5 * (ph < .42); exh = np.sin(np.pi * np.clip((ph - .48) / .5, 0, 1)) ** 1.2 * (ph >= .48)
            return bp(rng.normal(0, 1, n), 200, 1500) * (inh * .6 + exh * .9) + bp(rng.normal(0, 1, n), 1800, 4500) * exh * .25 + np.sin(2*np.pi*48*x) * exh * .25 * (np.sin(2*np.pi*31*x) > 0)
        seg(at, end, f, g * .3, pan)
    elif ty == 'l_beg':  # la cría pide comida
        add(_beg(c.get('d', 1.0), c.get('p', 1.0)), at, g * .5, pan)
    elif ty == 'l_snap':  # el pico que se cierra: un chasquido duro de cuerno
        n = int(SR * .25); x = np.arange(n) / SR
        s = sum(np.sin(2*np.pi*f*x) * np.exp(-x*dd) * a for f, dd, a in ((1850, 60, .6), (3300, 90, .35), (720, 40, .4)))
        s += bp(rng.normal(0, 1, n), 2000, 9000) * np.exp(-x*400) * .8 + np.sin(2*np.pi*120*x) * env(n, .001, .02) * .5
        add(s, at, g * .4, pan)
    elif ty == 'l_squelch':  # el pico se clava en la carne y la arranca del montón
        n = int(SR * .6); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 400, 2200) * np.exp(-x*7) * (.4 + .6 * np.abs(np.sin(2*np.pi*(18 + 20*x)*x))) * .8 + np.sin(2*np.pi*(90 + 60*np.exp(-x*20))*x) * env(n, .004, .08) * .5
        s += _grains(n, 25, .02, .4, 1500, 6000, .3, 300, 1.5)
        add(s, at, g * .5, pan)
    elif ty == 'l_gulp':  # se lo traga: el bulto que baja por el cuello, un glup hondo y mojado
        d = c.get('d', .8); n = int(SR * (d + .4)); x = np.arange(n) / SR; k = np.clip(x / d, 0, 1)
        s = np.sin(2*np.pi*np.cumsum(170*np.exp(-x*3) + 45)/SR) * np.sin(np.pi * k) ** .6 * (x < d) * .6
        s += bp(rng.normal(0, 1, n), 150, 900) * (.5 + .5 * np.sin(2*np.pi*(6 + 4*k)*x)) * np.sin(np.pi * k) * (x < d) * .6
        for t in (.05, .3, d * .85):
            m = int(SR * .12); y = np.arange(m) / SR
            _put(bp(rng.normal(0, 1, m), 500, 2500) * np.exp(-y*60) + np.sin(2*np.pi*(260 - 140*y/.12)*y) * np.exp(-y*30) * .6, s, int(t * SR), .8)
        add(s, at, g * .55, pan)
    elif ty == 'l_slither':  # el cuello que roza la madera del portón
        r = rng.uniform(2, 4)
        def f(x, n): return bp(rng.normal(0, 1, n), 250, 2500) * (.35 + .65 * np.abs(np.sin(2*np.pi*r*x))) * .6 + bp(rng.normal(0, 1, n), 60, 300) * .3
        seg(at, end, f, g * .25, pan)
    elif ty == 'l_step':  # una pisada de la cría: el peso y las uñas que rascan el suelo
        run = c.get('run', 0); n = int(SR * .5); x = np.arange(n) / SR
        s = np.sin(2*np.pi*(52 + 40*np.exp(-x*30))*x) * env(n, .003, .05 if run else .07) + bp(rng.normal(0, 1, n), 100, 1200) * np.exp(-x*30) * .5
        for j in range(3):
            m = int(SR * .05); y = np.arange(m) / SR; f = rng.uniform(2400, 4800)
            _put(np.sin(2*np.pi*f*y) * np.exp(-y*120) * .4 + bp(rng.normal(0, 1, m), 2500, 8000) * np.exp(-y*200) * .5, s, int(rng.uniform(.01, .08) * SR), .7)
        s += bp(rng.normal(0, 1, n), 1500, 6000) * np.exp(-np.maximum(0, x - .03) * 25) * (x > .03) * .2
        add(s, at, g * (.7 if run else .55), pan)
    elif ty == 'l_flap':  # los muñones de alas que baten al correr
        n = int(SR * .3); x = np.arange(n) / SR; e = np.sin(np.pi * np.clip(x / .2, 0, 1)) ** 2 * (x < .2)
        add(bp(rng.normal(0, 1, n), 150, 1500) * e * .7 + bp(rng.normal(0, 1, n), 2000, 7000) * e * .2, at, g * .3, pan)
    elif ty == 'l_screech':  # el grito del final: la cría se lanza a la cámara
        d = c.get('d', .7); n = int(SR * d); x = np.arange(n) / SR; k = x / d
        f0 = (300 + 260 * np.sin(np.pi * np.clip(k * 1.2, 0, 1))) * (1 + .08 * np.sin(2*np.pi*31*x) + rng.normal(0, .03, n))
        ph = np.cumsum(f0) / SR; v = 2 * (ph % 1) - 1
        s = bp(v, 500, 1500) + bp(v, 1800, 3200) * .7 + bp(np.sign(np.sin(np.pi * ph)), 150, 700) * .6 + bp(rng.normal(0, 1, n), 1500, 8000) * .5
        e = np.minimum(1, x / .02) * np.clip((d - x) / .05, 0, 1)
        add(np.tanh(s * e * 3) * .8, at, g * .6, pan)
    elif ty == 'l_flies':  # moscas encima del rastro
        def f(x, n): return _flybed(n, x, 1.0)
        seg(at, end, f, g * .006, pan)
    elif ty == 'l_barrow':  # la carne que cae en la carretilla: chapa hueca y el chof
        n = int(SR * .9); x = np.arange(n) / SR
        s = _splat(n, x, .15, .7) * .6 + sum(np.sin(2*np.pi*f*x + rng.uniform(0, 6)) * np.exp(-x*dd) * a for f, dd, a in ((196, 10, .45), (430, 14, .3), (870, 20, .18)))
        add(s, at, g * .4, pan)
