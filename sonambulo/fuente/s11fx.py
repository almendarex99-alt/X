# Sonidos de «La cara del suelo» (s11): cemento, pico, llana, pala, huesos, grietas, la losa; ambientes de la casa del pueblo
# (se carga dentro de audio_bl.py: usa SR, rng, bp, env, add, seg, brown, babble)
S11Z = ('kitnight', 'kitlit', 'kitday', 'bedroom', 'bednight', 'archive', 'diagram')
S11FX = ('k_face', 'k_pick', 'k_swing', 'k_scrub', 'k_trowel', 'k_pour', 'k_shovel', 'k_dirt', 'k_bonehit', 'k_skull', 'k_soil', 'k_crack',
         'k_slab', 'k_pebbles', 'k_bag', 'k_bell', 'k_glasses', 'k_doorcreak', 'k_fardoor', 'k_farradio', 'k_tvhiss')

def _babble(n, voices=3, lo=250, hi=2600):
    s = np.zeros(n); x = np.arange(n) / SR
    for v in range(voices):
        syl = np.clip(np.sin(2*np.pi*rng.uniform(3, 5.5)*x + rng.uniform(0, 6)) + rng.uniform(-.2, .4), 0, 1) * (np.sin(2*np.pi*rng.uniform(.1, .3)*x + rng.uniform(0, 6)) > -.2)
        f0 = rng.uniform(110, 230); voice = np.sign(np.sin(2*np.pi*f0*x*(1 + .03*np.sin(2*np.pi*1.3*x)))) * .3 + rng.normal(0, .3, n)
        s += bp(voice, lo, hi) * syl
    return s / (np.abs(s).max() + 1e-9)

def _put(s, dst, i, g=1.0):
    if i < 0 or i >= len(dst): return
    m = min(len(s), len(dst) - i); dst[i:i + m] += s[:m] * g

def _crickets(n, rate, amp):
    cr = np.zeros(n)
    for k in range(int(n / SR * rate)):
        i = int(rng.uniform(0, max(1, n - SR * .4))); m = int(SR * rng.uniform(.12, .32)); y = np.arange(m) / SR; f = rng.uniform(4100, 4800)
        _put(np.sin(2*np.pi*f*y) * (np.sin(2*np.pi*rng.uniform(26, 38)*y) > 0) * np.sin(np.pi*y/(m/SR)) * rng.uniform(.5, 1.0), cr, i)
    return bp(cr, 3000, 6500) * amp

def _dog(n, amp):
    s = np.zeros(n)
    for k in range(int(n / SR / 8) + 1):
        i = int(rng.uniform(0, max(1, n - SR * 1.2)))
        for b in range(int(rng.integers(1, 4))):
            m = int(SR * rng.uniform(.14, .22)); y = np.arange(m) / SR; f0 = rng.uniform(360, 520)
            bark = np.sign(np.sin(2*np.pi*np.cumsum(f0 * (1 + .35*np.sin(np.pi*y/(m/SR))))/SR)) * np.sin(np.pi*y/(m/SR)) ** .5
            _put(bp(bark + rng.normal(0, .4, m), 250, 1300), s, i + int(b * SR * rng.uniform(.3, .42)), amp)
    return s

def _birds(n, rate, amp):
    s = np.zeros(n)
    for k in range(int(n / SR * rate)):
        i = int(rng.uniform(0, max(1, n - SR))); m = int(SR * rng.uniform(.05, .16)); y = np.arange(m) / SR
        f = rng.uniform(3000, 5600) + rng.uniform(500, 1500) * np.sin(2*np.pi*rng.uniform(10, 26)*y)
        _put(np.sin(2*np.pi*np.cumsum(f)/SR) * np.sin(np.pi*y/(m/SR)), s, i, amp * rng.uniform(.4, 1))
    return s

def _fridge(tt, amp):
    return (np.sin(2*np.pi*50*tt) + .6*np.sin(2*np.pi*100*tt) + .3*np.sin(2*np.pi*150*tt) + .12*np.sin(2*np.pi*250*tt)) * amp * (1 + .08*np.sin(2*np.pi*.21*tt))

ZG = {'kitnight': 2.2, 'kitlit': 2.2, 'kitday': 2.0, 'bedroom': 2.6, 'bednight': 2.6, 'archive': 4.0, 'diagram': 2.2}
def s11zone(kind, n, tt): return _s11zone(kind, n, tt) * ZG.get(kind, 1)
def _s11zone(kind, n, tt):
    if kind == 'kitnight':  # cocina de pueblo de madrugada: nevera vieja, grillos fuera, un perro lejos, la casa que cruje
        s = _fridge(tt, .010) + bp(rng.normal(0, 1, n), 60, 500) * .012 + brown(n) * .012 + _crickets(n, 2.4, .012) + _dog(n, .010)
        for k in range(int(n / SR / 7)):
            i = int(rng.uniform(0, max(1, n - SR))); m = int(SR * .4); y = np.arange(m) / SR
            _put(bp(2 * ((np.cumsum(120 + 50*np.sin(2*np.pi*2*y)) / SR) % 1) - 1, 200, 1400) * np.sin(np.pi*y/.4) * .012, s, i)
        return s
    if kind == 'kitlit':  # al anochecer, con la bombilla: nevera, menos grillos, la tele de un vecino a lo lejos
        return _fridge(tt, .011) + bp(rng.normal(0, 1, n), 60, 500) * .012 + brown(n) * .012 + _crickets(n, 1.2, .009) + bp(_babble(n, 3, 300, 1500), 300, 1200) * .006
    if kind == 'kitday':  # de día: gorriones, la calle del pueblo, una moto lejos, la nevera
        s = _fridge(tt, .006) + bp(rng.normal(0, 1, n), 80, 900) * .016 * (.8 + .2*np.sin(2*np.pi*.09*tt)) + brown(n) * .012 + _birds(n, 3.2, .016) + _dog(n, .005)
        for k in range(int(n / SR / 14) + 1):  # una moto que pasa lejos
            m = int(SR * rng.uniform(3, 5)); i = int(rng.uniform(0, max(1, n - m))); y = np.arange(m) / SR; d = m / SR
            f = 95 * (1 + .08*np.tanh((y - d/2) * -2)); mot = bp(2 * ((np.cumsum(f) / SR) % 1) - 1 + rng.normal(0, .3, m), 150, 1500) * np.sin(np.pi*y/d) ** 2
            _put(mot, s, i, .012)
        return s
    if kind in ('bedroom', 'bednight'):  # dormitorio: la tele de tubo (pitido y soplido), zumbido, grillos detrás de la persiana
        s = np.sin(2*np.pi*15625*tt) * .0016 + bp(rng.normal(0, 1, n), 2500, 8000) * .004 + (np.sin(2*np.pi*50*tt) + .5*np.sin(2*np.pi*100*tt)) * .006 + brown(n) * .014
        s += bp(_crickets(n, 2.0 if kind == 'bednight' else 1.2, .010), 3000, 4600) * .7
        if kind == 'bednight':
            for k in range(int(n / SR / 6)):
                i = int(rng.uniform(0, max(1, n - SR))); m = int(SR * .35); y = np.arange(m) / SR
                _put(bp(2 * ((np.cumsum(150 + 70*np.sin(2*np.pi*3*y)) / SR) % 1) - 1, 200, 1500) * np.sin(np.pi*y/.35) * .01, s, i)
        return s
    if kind == 'archive':  # mesa de archivo: tono de sala, el flexo
        return brown(n) * .018 + bp(rng.normal(0, 1, n), 120, 900) * .01 + np.sin(2*np.pi*100*tt) * .003
    if kind == 'diagram':  # recreación: zumbido grave que late
        return (np.sin(2*np.pi*55*tt) + .7*np.sin(2*np.pi*55.6*tt) + .4*np.sin(2*np.pi*82.4*tt)) * .02 + bp(rng.normal(0, 1, n), 40, 220) * .03 + bp(rng.normal(0, 1, n), 3000, 8000) * .003
    return np.zeros(n)

def _grains(n, cnt, t0, t1, lo, hi, amp, dec=200, decay=None):
    s = np.zeros(n)
    for k in range(int(cnt)):
        u = rng.uniform(0, 1); u = u ** (decay or 1)
        i = int((t0 + (t1 - t0) * u) * SR); m = int(SR * rng.uniform(.004, .02)); y = np.arange(m) / SR
        _put(bp(rng.normal(0, 1, m), lo, hi) * np.exp(-y*dec) * rng.uniform(.3, 1), s, i, amp)
    return s

def s11fx(ty, c, at, end):
    g = c.get('gain', 1.0); pan = c.get('pan', 0.0)
    if ty == 'k_face':  # el cemento húmedo «se mueve»: burbujas, chasquidos mojados, un gemido grave
        d = max(.2, end - at); n = int(SR * (d + .4)); x = np.arange(n) / SR; sp = c.get('speed', 1.0)
        ramp = np.clip(x / d, 0, 1) ** .8 * np.minimum(1, np.maximum(0, (d + .35 - x) / .35))
        s = np.zeros(n)
        for k in range(int(d * 70 * sp)):
            u = rng.uniform(0, 1) ** .7; i = int(u * d * SR); m = int(SR * rng.uniform(.008, .03)); y = np.arange(m) / SR; f0 = rng.uniform(700, 2400)
            _put(np.sin(2*np.pi*np.cumsum(f0 * (1 + .6*y/(m/SR)))/SR) * np.exp(-y*rng.uniform(80, 200)) * rng.uniform(.3, 1) * (.3 + .7*u), s, i)
        for k in range(int(d * 6 * sp)):
            i = int(rng.uniform(0, 1) ** .6 * d * SR); m = int(SR * .09); y = np.arange(m) / SR
            _put(np.sin(2*np.pi*np.cumsum(260 - 150*y/.09)/SR) * np.exp(-y*40) * .8, s, i)
        f = 52 + 14*np.sin(2*np.pi*.4*x) + 6*np.sin(2*np.pi*1.7*x)
        s += bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 60, 500) * .35 * ramp + bp(rng.normal(0, 1, n), 2000, 7000) * .05 * ramp
        add(s * np.maximum(ramp, .25 * (x < d)), at, g * .5, pan)
    elif ty == 'k_pick':  # pico contra cemento: golpe, campanazo del acero, crujido y esquirlas que caen
        n = int(SR * 1.0); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*(95 + 60*np.exp(-x*50))*x) * env(n, .0008, .05) * 3) * .9 + bp(rng.normal(0, 1, n), 900, 9500) * np.exp(-x*70) * 1.1
        for f, dcy, a in ((2310, 26, .32), (3470, 34, .24), (5120, 45, .16), (7400, 60, .1)): s += np.sin(2*np.pi*f*x) * np.exp(-x*dcy) * a
        s += _grains(n, 26, .0, .14, 1500, 8000, .7, 260) + _grains(n, 9, .16, .7, 2500, 9000, .35, 400, 1.5)
        add(s, at, g * .8, pan)
    elif ty == 'k_swing':
        n = int(SR * .24); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 300, 2600) * np.sin(np.pi*x/.24) ** 2, at, g * .22, pan)
    elif ty == 'k_scrub':  # trapo mojado frotando en círculos (dos pasadas por vuelta)
        d = end - at; n = int(SR * d); x = np.arange(n) / SR; u = c.get('u0', 0) + x; ph = 2*np.pi*c.get('rate', 1.7)*u
        stop = c.get('stop', end) - at; fade = np.clip((stop + .55 - x) / .55, 0, 1)
        a = (.55 + .45*np.abs(np.sin(ph))) * fade * np.minimum(1, x / .1)
        s = bp(rng.normal(0, 1, n), 700, 5200) * a + bp(rng.normal(0, 1, n), 180, 1100) * a ** 2 * .6
        s += _grains(n, d * 25, 0, d, 2000, 7000, .25, 500) * a
        add(s, at, g * .38, pan)
    elif ty == 'k_trowel':  # llana sobre cemento fresco: raspado mojado al ritmo de la mano
        d = end - at; n = int(SR * d); x = np.arange(n) / SR; u = c.get('u0', 0) + x; v = np.abs(np.cos(c.get('w', 2.3) * u))
        s = bp(rng.normal(0, 1, n), 900, 6000) * v ** 1.3 * .65 + bp(rng.normal(0, 1, n), 150, 900) * v * .45
        s += _grains(n, d * 30, 0, d, 2500, 8000, .25, 600) * v
        add(s * np.minimum(1, x / .08), at, g * .42, pan)
    elif ty == 'k_pour':  # cemento que cae del cubo: chapoteo espeso
        d = end - at; n = int(SR * (d + .3)); x = np.arange(n) / SR; e = np.clip(np.minimum(x / .08, (d + .3 - x) / .3), 0, 1)
        s = bp(rng.normal(0, 1, n), 70, 600) * (.6 + .4*np.sin(2*np.pi*rng.uniform(5, 9)*x)) * e
        for k in range(int(d * 14)):
            i = int(rng.uniform(0, d) * SR); m = int(SR * .12); y = np.arange(m) / SR
            _put(np.sin(2*np.pi*np.cumsum(rng.uniform(120, 260) * (1 - .4*y/.12))/SR) * np.exp(-y*30) * .7, s, i)
        add(s, at, g * .45, pan)
    elif ty == 'k_shovel':  # la pala entra en tierra con piedras
        n = int(SR * .5); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 1200, 7000) * np.exp(-x*11) * .8 + np.tanh(np.sin(2*np.pi*(70 + 30*np.exp(-x*40))*x) * env(n, .002, .06) * 2) * .5
        s += _grains(n, 30, 0, .25, 1500, 8000, .5, 300) + np.sin(2*np.pi*2900*x) * np.exp(-x*50) * .08
        add(s, at, g * .55, pan)
    elif ty == 'k_dirt':  # la tierra cae sobre el montón
        n = int(SR * .7); x = np.arange(n) / SR
        s = np.sin(2*np.pi*(60 + 20*np.exp(-x*30))*x) * env(n, .004, .07) * .6 + bp(rng.normal(0, 1, n), 300, 2500) * np.exp(-x*9) * .5
        s += _grains(n, 60, 0, .45, 500, 4000, .45, 180, 1.6)
        add(s, at, g * .5, pan)
    elif ty == 'k_bonehit':  # la pala da con algo duro y hueco
        n = int(SR * .9); x = np.arange(n) / SR
        s = np.sin(2*np.pi*520*x) * np.exp(-x*32) * .7 + np.sin(2*np.pi*1240*x) * np.exp(-x*45) * .45 + np.sin(2*np.pi*180*x) * env(n, .001, .05) * .8
        s += np.sin(2*np.pi*2950*x) * np.exp(-x*70) * .25 + bp(rng.normal(0, 1, n), 1500, 8000) * np.exp(-x*120) * .6 + _grains(n, 14, .02, .3, 1500, 7000, .3, 300)
        add(s, at, g * .95, pan)
    elif ty == 'k_skull':  # el cráneo apoyado en el cemento: toc hueco y un balanceo
        n = int(SR * .7); x = np.arange(n) / SR; s = np.zeros(n)
        for dt, a in ((0, 1), (.075, .45), (.13, .2)):
            i = int(dt * SR); m = n - i; y = np.arange(m) / SR
            s[i:] += (np.sin(2*np.pi*760*y) * np.exp(-y*38) * .6 + np.sin(2*np.pi*1880*y) * np.exp(-y*60) * .35 + np.sin(2*np.pi*150*y) * env(m, .001, .04) * .7 + bp(rng.normal(0, 1, m), 1500, 7000) * np.exp(-y*200) * .4) * a
        s += _grains(n, 18, .02, .5, 1200, 6000, .25, 250, 1.4)
        add(s, at, g * .7, pan)
    elif ty == 'k_soil':  # tierra suelta que se desprende
        d = end - at; n = int(SR * (d + .2)); s = _grains(n, d * 70, 0, d, 600, 5000, .5, 220)
        add(s, at, g * .4, pan)
    elif ty == 'k_crack':  # el cemento se raja: chasquidos secos y un crujido grave que rechina
        d = max(.15, end - at); n = int(SR * (d + .5)); x = np.arange(n) / SR; s = np.zeros(n)
        for k in range(int(8 + d * 14)):
            i = int(rng.uniform(0, 1) ** .8 * d * SR); m = int(SR * .05); y = np.arange(m) / SR
            _put((bp(rng.normal(0, 1, m), 1200, 10000) * np.exp(-y*350) + np.sin(2*np.pi*rng.uniform(2200, 5200)*y) * np.exp(-y*160) * .4) * rng.uniform(.4, 1), s, i)
        e = np.clip(np.minimum(x / .03, (d + .1 - x) / .25), 0, 1)
        f = 70 + 40*rng.normal(0, 1, n).cumsum() / np.sqrt(np.arange(1, n + 1)) + 25*np.sin(2*np.pi*3*x)
        s += bp(2 * ((np.cumsum(np.abs(f)) / SR) % 1) - 1, 150, 1800) * (.5 + .5*(np.sin(2*np.pi*17*x) > 0)) * e * .35 + bp(rng.normal(0, 1, n), 40, 260) * e * .5
        add(s, at, g * .75, pan)
    elif ty == 'k_slab':  # la losa se hunde de golpe: golpe sordo, escombro, polvo
        n = int(SR * 3.2); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*np.cumsum(30 + 34*np.exp(-x*9))/SR) * env(n, .002, .55) * 3.5) * 1.0 + bp(rng.normal(0, 1, n), 80, 2200) * np.exp(-x*5) * .9
        s += _grains(n, 120, .02, 1.6, 500, 6000, .55, 160, 1.8) + bp(rng.normal(0, 1, n), 2000, 9000) * np.exp(-x*1.3) * np.minimum(1, x / .1) * .14
        add(s, at, g * 1.0, pan)
    elif ty == 'k_pebbles':  # piedrecitas y arenilla que siguen cayendo al hueco
        d = end - at; n = int(SR * (d + .2)); s = _grains(n, d * 26, 0, d, 1500, 8000, .6, 300, 1.7)
        add(s, at, g * .35, pan)
    elif ty == 'k_bag':  # bolsa de plástico del súper
        d = end - at; n = int(SR * d); x = np.arange(n) / SR; s = np.zeros(n)
        dens = np.clip(.5 + .5*np.sin(2*np.pi*rng.uniform(1.5, 3)*x + rng.uniform(0, 6)), 0, 1)
        for k in range(int(d * 260)):
            i = int(rng.uniform(0, d) * SR); m = int(SR * .006); y = np.arange(m) / SR
            if i < n and rng.uniform() < dens[min(i, n - 1)]: _put(bp(rng.normal(0, 1, m), 3000, 11000) * np.exp(-y*900), s, i, rng.uniform(.3, 1))
        add(s * np.minimum(1, np.minimum(x / .05, (d - x) / .1)).clip(0, 1), at, g * .35, pan)
    elif ty == 'k_bell':  # la campana de la iglesia del pueblo, lejos
        n = int(SR * 7); x = np.arange(n) / SR; f0 = c.get('f0', 196); s = np.zeros(n)
        for r, tau, a in ((.5, 3.5, .6), (1, 2.6, 1), (1.19, 2.2, .5), (1.5, 1.6, .35), (2, 1.3, .4), (2.51, 1.0, .25), (2.66, .9, .2), (3.01, .7, .15)):
            s += np.sin(2*np.pi*f0*r*x + rng.uniform(0, 6)) * np.exp(-x/tau) * a * (1 + .05*np.sin(2*np.pi*rng.uniform(1, 3)*x))
        s += bp(rng.normal(0, 1, n), 800, 4000) * np.exp(-x*60) * .4
        s = bp(s, 80, 2400); k2 = int(.31 * SR); s[k2:] += s[:-k2] * .25
        add(s, at, g * .3, pan)
    elif ty == 'k_glasses':  # uña contra la montura de pasta
        n = int(SR * .08); x = np.arange(n) / SR; add(np.sin(2*np.pi*3300*x) * np.exp(-x*260) * .6 + bp(rng.normal(0, 1, n), 3000, 9000) * np.exp(-x*500) * .4, at, g * .3, pan)
    elif ty == 'k_doorcreak':  # bisagra vieja de la puerta de madera
        d = end - at; n = int(SR * d); x = np.arange(n) / SR; k = x / d
        f = 140 + 150*np.sin(np.pi*k) + 18*rng.normal(0, 1, n).cumsum() / np.sqrt(np.arange(1, n + 1))
        s = bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 300, 3600) * (.45 + .55*np.abs(np.sin(2*np.pi*(11 + 8*k)*x))) * np.sin(np.pi*k) ** .6
        add(s, at, g * .32, pan)
    elif ty == 'k_fardoor':  # puerta de coche en la calle, lejos
        n = int(SR * .7); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*(60 + 30*np.exp(-x*30))*x) * env(n, .001, .12) * 3) * .8 + bp(rng.normal(0, 1, n), 600, 3000) * np.exp(-x*40) * .4
        s = bp(s, 50, 1100); k2 = int(.12 * SR); s[k2:] += s[:-k2] * .35
        add(s, at, g * .22, pan)
    elif ty == 'k_farradio':  # la emisora del coche patrulla, ahogada por la pared
        d = end - at; n = int(SR * d); x = np.arange(n) / SR
        s = bp(_babble(n, 1, 300, 2400), 400, 1800) * np.minimum(1, np.minimum(x / .05, (d - x) / .08)).clip(0, 1)
        m = int(SR * .14); y = np.arange(m) / SR; s[:m] += bp(rng.normal(0, 1, m), 800, 5000) * np.exp(-y*25) * .6
        add(s, at, g * .07, pan)
    elif ty == 'k_tvhiss':  # la tele enseñando la cámara: soplido de la señal
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 1800, 7500) * (.8 + .2*np.sin(2*np.pi*.5*x)) + np.sin(2*np.pi*15625*x) * .3, g * .09, pan)
