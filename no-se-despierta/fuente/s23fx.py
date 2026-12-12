# Sonidos de «No se despierta» (s23): el corral de ovejas de Soria con una cámara de vigilancia vieja en blanco y negro
# (infrarrojos de noche). El zumbido de la cámara, el viento de la meseta en el tejado, las ovejas (respiran, rumian, balan,
# algún cencerro), el bicho (la caída, las uñas en la paja, el lametón, las gotas, el chasquido, la respiración pegada al
# micro), la escoba contra la carcasa, la escoba que cae, las botas, el cubo, la esponja, la lengua en el cristal y el ala.
# Se carga dentro de audio_bl.py después de s22fx.py: usa SR, rng, bp, env, add, seg, brown, _put, _grains, _birds y _camhiss.
S23Z = ('s23n', 's23d', 's23k')
S23FX = ('v_drop', 'v_land', 'v_step', 'v_lap', 'v_drip', 'v_chit', 'v_breath', 'v_bleat', 'v_boots', 'v_broom', 'v_bdrop',
         'v_claw', 'v_bucket', 'v_sponge', 'v_lens', 'v_wing', 'v_shift', 'v_mount')

def _mwind(n, tt, amp):  # el cierzo en las tejas y el cañizo: ráfagas lentas, algún silbido
    g = .5 + .5 * np.sin(2*np.pi*.06*tt + .7) * np.sin(2*np.pi*.023*tt + 2.1)
    return (bp(rng.normal(0, 1, n), 160, 900) * .7 + bp(rng.normal(0, 1, n), 1200, 3200) * .22 * g) * g * amp

def _irhum(n, tt, amp):  # la cámara vieja: el transformador a 50 Hz, el ventilador y el pitido de los leds
    return (np.sin(2*np.pi*50*tt) * .15 + np.sin(2*np.pi*100*tt) * .12 + np.sin(2*np.pi*150*tt) * .1) * amp + bp(rng.normal(0, 1, n), 400, 2400) * amp * .7 + np.sin(2*np.pi*7800*tt) * amp * .1

def _flockbr(n, tt, amp):  # las ovejas dormidas: respiraciones lentas que se pisan
    s = np.zeros(n)
    for j in range(5):
        per = rng.uniform(3.2, 4.6); ph = (tt / per + rng.random()) % 1
        e = np.sin(np.pi * np.clip(ph / .4, 0, 1)) ** 2 * (ph < .4) * .6 + np.sin(np.pi * np.clip((ph - .45) / .45, 0, 1)) ** 2 * (ph >= .45)
        s += bp(rng.normal(0, 1, n), 140, 900) * e * rng.uniform(.5, 1)
    return s * amp

def _rumia(n, amp):  # una oveja rumiando: el roce de las muelas, a ratos
    s = np.zeros(n); k = rng.uniform(.5, 3)
    while k < n / SR - 1:
        for j in range(int(rng.uniform(5, 12))):
            m = int(SR * .09); y = np.arange(m) / SR
            _put(bp(rng.normal(0, 1, m), 400, 2600) * np.exp(-y * 40), s, int((k + j * .72) * SR), amp)
        k += rng.uniform(9, 16)
    return s

def _cencerro(n, amp):  # un cencerro que suena una vez de vez en cuando
    s = np.zeros(n); k = rng.uniform(2, 7)
    while k < n / SR - 1:
        m = int(SR * 1.2); y = np.arange(m) / SR
        c = sum(np.sin(2*np.pi*f*y + rng.uniform(0, 6)) * np.exp(-y * d) * a for f, d, a in ((880, 6, 1), (1370, 8, .6), (2240, 11, .35), (3150, 15, .2)))
        for r in range(int(rng.uniform(1, 3))): _put(c * np.minimum(1, y / .002), s, int((k + r * rng.uniform(.18, .35)) * SR), amp * rng.uniform(.5, 1))
        k += rng.uniform(9, 18)
    return s

def _bleat(d=.9, p=1.0):  # un balido: «beee» con temblor
    n = int(SR * d); x = np.arange(n) / SR
    f0 = 230 * p * (1 + .05 * np.sin(2*np.pi*7*x)) * (1 + .12 * np.exp(-x * 6)) * (1 + rng.normal(0, .01, n))
    ph = np.cumsum(f0) / SR; pulse = (ph % 1 < .3).astype(float) - .3
    v = bp(pulse, 500, 900) + bp(pulse, 1500, 2300) * .7 + bp(pulse, 2600, 3400) * .3 + bp(rng.normal(0, 1, n), 1000, 4000) * .05
    e = np.minimum(1, x / .06) * np.minimum(1, (d - x) / .15) * (1 + .3 * np.sin(2*np.pi*9*x))
    s = v * e; return s / (np.abs(s).max() + 1e-9)

def _farbleat(n, rate, amp):
    s = np.zeros(n)
    for k in range(int(n / SR * rate) + 1):
        _put(bp(_bleat(rng.uniform(.6, 1.1), rng.uniform(.85, 1.2)), 300, 3000), s, int(rng.uniform(0, n / SR - 1.2) * SR), amp * rng.uniform(.4, 1))
    return s

ZG23 = {'s23n': 6.3, 's23d': 6.3, 's23k': 5.6}
def s23zone(kind, n, tt): return _s23zone(kind, n, tt) * ZG23.get(kind, 1)
def _s23zone(kind, n, tt):
    if kind == 's23n':  # de noche: el viento, las ovejas que respiran y rumian, un cencerro, la cámara
        return _mwind(n, tt, .0035) + _flockbr(n, tt, .0016) + _rumia(n, .0012) + _cencerro(n, .0007) + _irhum(n, tt, .0011) + _camhiss(n, tt, .0011)
    if kind == 's23d':  # de día: gorriones, el viento, balidos, la cámara
        return _mwind(n, tt, .0045) + _birds(n, .6, .0014) + _farbleat(n, .12, .0025) + _cencerro(n, .0009) + _irhum(n, tt, .0007) + _camhiss(n, tt, .001)
    if kind == 's23k':  # en directo, de noche: casi nada; la cámara y las ovejas
        return _mwind(n, tt, .002) + _flockbr(n, tt, .0013) + _irhum(n, tt, .0014) + _camhiss(n, tt, .0013)
    return np.zeros(n)

def _straw(n, cnt, t1, amp):  # paja que cruje
    return _grains(n, cnt, 0, t1, 1500, 7000, amp, 260, 1.5)

def s23fx(ty, c, at, end):
    g = c.get('gain', 1.0); pan = c.get('pan', 0.0); dz = c.get('dz', 3.0); dist = 1 / (1 + max(0, dz - 1.5) / 3)
    if ty == 'v_drop':  # cae de al lado de la cámara: el aleteo de piel pegado al micro que se aleja
        d = max(.2, end - at); n = int(SR * (d + .2)); x = np.arange(n) / SR; k = np.clip(x / d, 0, 1)
        fl = (np.sin(2*np.pi*(14 - 6*k)*x) > .2) * 1.0
        s = bp(rng.normal(0, 1, n), 90, 900) * (.4 + .6 * fl) * (1 - .7 * k) + bp(rng.normal(0, 1, n), 1500, 5000) * fl * .25 * (1 - k)
        s += np.sin(2*np.pi*38*x) * (1 - k) * .4 * fl
        add(s * np.minimum(1, x / .02), at, g * .8, pan)
    elif ty == 'v_land':  # cae en la paja: un golpe blando y pesado
        n = int(SR * .8); x = np.arange(n) / SR
        s = np.sin(2*np.pi*(40 + 50*np.exp(-x*25))*x) * env(n, .002, .12) + bp(rng.normal(0, 1, n), 100, 900) * np.exp(-x*18) * .6 + _straw(n, 40, .3, .35)
        add(s, at, g * .9, pan)
    elif ty == 'v_step':  # una pisada del bicho: la muñeca en la paja y las uñas
        run = c.get('run', 0); n = int(SR * .3); x = np.arange(n) / SR
        s = np.sin(2*np.pi*(60 + 40*np.exp(-x*40))*x) * env(n, .002, .03) * .6 + _straw(n, 10, .06, .5)
        for j in range(2):
            m = int(SR * .04); y = np.arange(m) / SR
            _put(bp(rng.normal(0, 1, m), 2500, 8000) * np.exp(-y*160) * .5, s, int(rng.uniform(.0, .05) * SR), .8)
        add(s, at + rng.uniform(-.01, .01), g * .45 * dist * rng.uniform(.75, 1.1), pan)
    elif ty == 'v_lap':  # bebe: la lengua que lame la sangre, rápido y mojado
        rate = c.get('rate', 5.0)
        def f(x, n):
            s = np.zeros(n); k = 0.0
            while k < n / SR:
                m = int(SR * .07); y = np.arange(m) / SR; fr = rng.uniform(900, 1500)
                w = bp(rng.normal(0, 1, m), 600, 3800) * np.exp(-y*55) + np.sin(2*np.pi*fr*y*(1 - y*3)) * np.exp(-y*70) * .4
                _put(w, s, int(k * SR), rng.uniform(.5, 1)); k += 1 / rate * rng.uniform(.8, 1.2)
            return s
        seg(at, end, f, g * .35 * dist, pan)
    elif ty == 'v_drip':  # gotas de sangre en la paja
        dens = c.get('dens', 2.5)
        def f(x, n):
            s = np.zeros(n); k = rng.uniform(0, .4)
            while k < n / SR:
                m = int(SR * .06); y = np.arange(m) / SR
                _put(np.sin(2*np.pi*rng.uniform(700, 1300)*y) * np.exp(-y*90) * .5 + bp(rng.normal(0, 1, m), 1500, 5000) * np.exp(-y*120) * .4, s, int(k * SR), rng.uniform(.4, 1))
                k += rng.exponential(1 / dens)
            return s
        seg(at, end, f, g * .25 * dist, pan)
    elif ty == 'v_chit':  # el bicho: un chasquido rápido de dientes y un siseo agudo; de cerca, muy de cerca
        d = c.get('d', .5); n = int(SR * (d + .2)); x = np.arange(n) / SR; s = np.zeros(n); k = 0.0
        while k < d:
            m = int(SR * .025); y = np.arange(m) / SR
            _put(np.sin(2*np.pi*rng.uniform(2600, 4200)*y*(1 - y*8)) * np.exp(-y*140) + bp(rng.normal(0, 1, m), 3000, 9000) * np.exp(-y*200) * .5, s, int(k * SR), rng.uniform(.5, 1))
            k += rng.uniform(.03, .06)
        s += bp(rng.normal(0, 1, n), 2500, 8000) * np.sin(np.pi * np.clip(x / d, 0, 1)) ** .7 * .5
        s += bp(rng.normal(0, 1, n), 80, 500) * np.sin(np.pi * np.clip(x / d, 0, 1)) * .6 * c.get('low', 1.0)
        add(s, at, g * .55 * dist, pan)
    elif ty == 'v_breath':  # respira pegado al micro: corto, húmedo, con un pitido al soltar el aire
        per = c.get('per', 1.1)
        def f(x, n):
            ph = (x / per) % 1; inh = np.sin(np.pi * np.clip(ph / .38, 0, 1)) ** 1.6 * (ph < .38); exh = np.sin(np.pi * np.clip((ph - .45) / .5, 0, 1)) ** 1.3 * (ph >= .45)
            return bp(rng.normal(0, 1, n), 250, 2200) * (inh * .55 + exh * .9) + bp(rng.normal(0, 1, n), 2500, 7000) * exh * .2 + np.sin(2*np.pi*3100*x) * exh * .04
        seg(at, end, f, g * .3, pan)
    elif ty == 'v_bleat':
        add(bp(_bleat(c.get('d', .9), c.get('p', 1.0)), 200, 5000), at, g * .5 * dist, pan)
    elif ty == 'v_boots':  # las botas del ganadero: tierra, paja y algo de piedra
        per = c.get('per', .55); run = c.get('run', 0); k = 0.0
        while at + k < end:
            n = int(SR * .35); x = np.arange(n) / SR
            s = np.sin(2*np.pi*(70 + 50*np.exp(-x*35))*x) * env(n, .002, .045) + bp(rng.normal(0, 1, n), 150, 1500) * np.exp(-x*35) * .6 + _straw(n, 14, .08, .5)
            add(s, at + k, g * (.55 if run else .42) * dist * rng.uniform(.8, 1.1), pan); k += per * rng.uniform(.93, 1.07)
    elif ty == 'v_broom':  # la escoba contra la carcasa de la cámara, pegada al micro: cerdas que rascan y golpes de plástico
        per = c.get('per', .34)
        def f(x, n):
            ph = (x / per) % 1; e = np.sin(np.pi * np.clip(ph / .7, 0, 1)) ** .8 * (ph < .7)
            s = bp(rng.normal(0, 1, n), 1200, 9000) * e * (1 + .6 * np.sin(2*np.pi*90*x)) + bp(rng.normal(0, 1, n), 120, 700) * e * .5
            for j in range(int(n / SR / per) + 1):
                m = int(SR * .08); y = np.arange(m) / SR; i = int((j * per + rng.uniform(0, .05)) * SR)
                _put(sum(np.sin(2*np.pi*f0*y) * np.exp(-y*dd) for f0, dd in ((340, 50), (910, 70), (1870, 90))) * .6, s, i, 1)
            return s
        seg(at, end, f, g * .5, pan)
    elif ty == 'v_bdrop':  # la escoba que se le cae: el palo que rebota en el suelo
        n = int(SR * 1.0); x = np.arange(n) / SR; s = np.zeros(n)
        for j, (tj, a) in enumerate(((0, 1), (.16, .55), (.27, .3))):
            m = int(SR * .3); y = np.arange(m) / SR
            w = sum(np.sin(2*np.pi*f0*y + rng.uniform(0, 6)) * np.exp(-y*dd) * aa for f0, dd, aa in ((180, 30, 1), (420, 40, .6), (760, 55, .4), (1350, 70, .25))) + bp(rng.normal(0, 1, m), 300, 3000) * np.exp(-y*60) * .5
            _put(w, s, int(tj * SR), a)
        s += _straw(n, 30, .35, .4); add(s, at, g * .7 * dist, pan)
    elif ty == 'v_claw':  # uñas que arañan la carcasa de plástico, junto al micro
        d = max(.15, end - at); n = int(SR * (d + .1)); x = np.arange(n) / SR; s = np.zeros(n); k = 0.0
        while k < d:
            m = int(SR * rng.uniform(.05, .14)); y = np.arange(m) / SR; f0 = rng.uniform(1800, 3800)
            w = bp(rng.normal(0, 1, m), 1500, 9000) * (1 + .8 * np.sin(2*np.pi*rng.uniform(60, 140)*y)) + np.sin(2*np.pi*f0*y*(1 + y*2)) * .3
            _put(w * np.sin(np.pi * y / (m / SR)), s, int(k * SR), rng.uniform(.6, 1)); k += rng.uniform(.06, .15)
        add(s, at, g * .55, pan)
    elif ty == 'v_bucket':  # el cubo de metal que deja en el suelo y el agua que se mueve
        n = int(SR * 1.4); x = np.arange(n) / SR
        s = sum(np.sin(2*np.pi*f0*x + rng.uniform(0, 6)) * np.exp(-x*dd) * a for f0, dd, a in ((260, 9, .8), (610, 12, .5), (1130, 16, .3))) * np.minimum(1, x / .002) * .5
        s += bp(rng.normal(0, 1, n), 300, 2500) * np.exp(-np.maximum(0, x - .1) * 4) * (x > .1) * .25 * (1 + np.sin(2*np.pi*3*x))
        add(s, at, g * .5 * dist, pan)
    elif ty == 'v_sponge':  # la esponja empapada contra la lana: estrujar, escurrir, gotear
        per = c.get('per', .57)
        def f(x, n):
            ph = (x / per) % 1; e = np.sin(np.pi * ph) ** 2
            return bp(rng.normal(0, 1, n), 400, 3500) * e * (1 + .7 * np.sin(2*np.pi*23*x)) + bp(rng.normal(0, 1, n), 2000, 6000) * e ** 3 * .3
        seg(at, end, f, g * .22 * dist, pan)
    elif ty == 'v_lens':  # la lengua en el cristal del objetivo: un chirrido húmedo, el sorbido, las babas
        d = max(.3, end - at); n = int(SR * (d + .3)); x = np.arange(n) / SR; k = np.clip(x / d, 0, 1)
        sq = np.sin(2*np.pi*np.cumsum(900 + 700*np.sin(np.pi*k) + 200*np.sin(2*np.pi*11*x)) / SR) * (np.sin(np.pi*k) ** 2) * .25
        s = bp(rng.normal(0, 1, n), 300, 4000) * np.sin(np.pi*k) * (1 + .6*np.sin(2*np.pi*17*x)) + sq + _grains(n, 50, 0, d, 1500, 6000, .4, 180)
        s += np.sin(2*np.pi*(55 + 30*k)*x) * np.sin(np.pi*k) * .35
        add(s * (x < d + .25), at, g * .8, pan)
    elif ty == 'v_wing':  # el ala que tapa la cámara: un golpe de aire enorme, la piel que roza y todo apagado
        n = int(SR * 1.2); x = np.arange(n) / SR; e = np.sin(np.pi * np.clip(x / .55, 0, 1)) ** 1.5 * (x < .55)
        s = bp(rng.normal(0, 1, n), 40, 600) * e * 1.2 + bp(rng.normal(0, 1, n), 1500, 6000) * e ** 2 * .3 + np.sin(2*np.pi*32*x) * e * .6
        s += bp(rng.normal(0, 1, n), 100, 900) * np.exp(-np.maximum(0, x - .5) * 6) * (x > .5) * .3
        add(s, at, g * .9, pan)
    elif ty == 'v_shift':  # el bulto se recoloca junto a la cámara: piel que cruje, algo que roza el soporte
        n = int(SR * .9); x = np.arange(n) / SR; e = np.sin(np.pi * np.clip(x / .7, 0, 1)) ** 1.2 * (x < .7)
        s = bp(rng.normal(0, 1, n), 200, 2500) * e * (1 + .8 * np.sin(2*np.pi*rng.uniform(7, 12)*x)) * .6 + _grains(n, 25, .05, .6, 800, 4000, .4, 120)
        s += sum(np.sin(2*np.pi*f0*x) * np.exp(-np.maximum(0, x - .2)*30) * (x > .2) * a for f0, a in ((190, .5), (520, .3)))
        add(s, at, g * .6, pan)
    elif ty == 'v_mount':  # la mano que ajusta la cámara: plástico, el tornillo, la rótula
        d = max(.2, end - at); n = int(SR * (d + .2)); x = np.arange(n) / SR; s = np.zeros(n); k = 0.0
        while k < d:
            m = int(SR * .09); y = np.arange(m) / SR
            _put(sum(np.sin(2*np.pi*f0*y) * np.exp(-y*dd) for f0, dd in ((420, 45), (1150, 60), (2700, 90))) * .5 + bp(rng.normal(0, 1, m), 800, 6000) * np.exp(-y*80) * .4, s, int(k * SR), rng.uniform(.5, 1))
            k += rng.uniform(.09, .25)
        s += bp(rng.normal(0, 1, n), 1500, 6000) * .08 * np.sin(np.pi * np.clip(x / d, 0, 1))
        add(s, at, g * .6, pan)
