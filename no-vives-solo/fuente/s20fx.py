# Sonidos de «No vives solo» (s20): la cocina y el pasillo de un piso de Valladolid en 1998 (la nevera, el reloj, la cámara de
# infrarrojos), de día y de noche; 2026 (piso nuevo, cámaras digitales); y lo que hace ella: la nevera que se abre, el cartón de
# leche, los tragos, el altillo que cruje, los clavos que ceden y saltan, el cuchillo, la pelea, las puñaladas.
# (se carga dentro de audio_bl.py después de s19fx.py: usa SR, rng, bp, env, add, seg, brown, _put, _ticks, _sweep, _room, _fridge, _slap)
S20Z = ('k20n', 'k20d', 'h20n', 'h20d', 'v20', 'd26', 'n26')
S20FX = ('n_fridge', 'n_fhum', 'n_carton', 'n_gulp', 'n_strain', 'n_nailpop', 'n_hammer', 'n_stab', 'n_struggle', 'n_knife', 'n_lock', 'n_shh', 'n_choke')

def _clock(n, amp, per=1.0):  # el reloj de pared de la cocina: tic-tac
    s = np.zeros(n); i = int(SR * rng.uniform(0, per)); k = 0
    while i < n - 3000:
        m = 2600; y = np.arange(m) / SR; f = 1500 if k % 2 == 0 else 1250
        _put(np.sin(2*np.pi*f*y) * np.exp(-y*500) + bp(rng.normal(0, 1, m), 2000, 7000) * np.exp(-y*900) * .5, s, i, amp); i += int(SR * per); k += 1
    return s

def _cctv(n, tt, amp):  # la cámara de vigilancia: el pitido de 15 kHz del monitor y el zumbido del transformador
    return (np.sin(2*np.pi*15625*tt) * .25 + (np.sin(2*np.pi*50*tt) + .4*np.sin(2*np.pi*150*tt)) * .5) * amp

def _street(n, amp):  # la calle lejos, por la ventana cerrada
    return bp(rng.normal(0, 1, n), 60, 700) * amp * (.8 + .2*np.sin(2*np.pi*.07*np.arange(n)/SR))

ZG20 = {'k20n': 4.5, 'k20d': 6.5, 'h20n': 4.5, 'h20d': 7.0, 'v20': 5.0, 'd26': 5.0, 'n26': 4.5}
def s20zone(kind, n, tt): return _s20zone(kind, n, tt) * ZG20.get(kind, 1)
def _s20zone(kind, n, tt):
    if kind == 'k20n':
        return _room(n, .011) + _fridge(n, tt, .007) + _clock(n, .004) + _cctv(n, tt, .003) + _ticks(n, .04, .002, 600, 4000, 40)
    if kind == 'k20d':
        return _room(n, .012) + _fridge(n, tt, .005) + _clock(n, .003) + _street(n, .012) + _ticks(n, .05, .002, 2500, 7000, 80)
    if kind == 'h20n':
        return _room(n, .010) + _fridge(n, tt, .003) + _clock(n, .0015) + _cctv(n, tt, .003) + _ticks(n, .05, .002, 400, 3000, 30)
    if kind == 'h20d':
        return _room(n, .012) + _street(n, .010) + _clock(n, .0012) + _ticks(n, .04, .002, 2500, 7000, 80)
    if kind == 'v20':   # la habitación a oscuras: casi nada, un aire grave y quieto
        return _room(n, .008) + bp(rng.normal(0, 1, n), 30, 120) * .012
    if kind == 'd26':   # 2026, de día: la climatización, el tráfico lejano y la nevera nueva
        return _room(n, .010) + bp(rng.normal(0, 1, n), 250, 2200) * .004 + _street(n, .008) + _fridge(n, tt, .003)
    if kind == 'n26':   # 2026, de noche: el silencio con el pitido digital y la nevera
        return _room(n, .010) + _fridge(n, tt, .003) + np.sin(2*np.pi*15600*tt) * .0008 + bp(rng.normal(0, 1, n), 3000, 9000) * .0015
    return np.zeros(n)

def _clinks(n, t0s, amp):  # botellas y tarros que tintinean dentro de la nevera
    s = np.zeros(n)
    for t0 in t0s:
        i = int(t0 * SR); m = min(n - i, int(SR * .4))
        if m <= 0: continue
        y = np.arange(m) / SR; f = rng.uniform(2200, 4200)
        s[i:i + m] += (np.sin(2*np.pi*f*y) + .5*np.sin(2*np.pi*f*1.47*y)) * np.exp(-y*rng.uniform(18, 30)) * amp
    return s

def s20fx(ty, c, at, end):
    g = c.get('gain', 1.0) * c.get('v', 1.0); pan = c.get('pan', 0.0)
    if ty == 'n_fridge':  # la nevera: la goma de la puerta que se despega (y el bote de las botellas) / el portazo blando al cerrar
        n = int(SR * 1.2); x = np.arange(n) / SR; s = np.zeros(n)
        if c.get('close'):
            s += np.tanh(np.sin(2*np.pi*(60 + 30*np.exp(-x*30))*x) * env(n, .002, .09) * 2.5) * .9 + bp(rng.normal(0, 1, n), 200, 2000) * np.exp(-x*35) * .5
            s += bp(rng.normal(0, 1, n), 800, 5000) * np.exp(-x*60) * .25 + _clinks(n, (.03, .06, .11), .25)
        else:
            pe = (rng.random(n) < 900 / SR) * rng.uniform(.2, 1, n) * (x < .18); s += bp(np.convolve(pe, np.exp(-np.arange(200) / SR * 1500))[:n], 700, 6000) * 1.2
            s += bp(rng.normal(0, 1, n), 150, 900) * np.clip(x / .1, 0, 1) * np.exp(-x*4) * .35 + _clinks(n, (.12, .2), .3)
        add(s, at, g * .55, pan)
    elif ty == 'n_fhum':  # la nevera abierta: el motor se arranca y el aire frío sale
        seg(at, end, lambda x, n: (np.sin(2*np.pi*50*x) * .5 + np.sin(2*np.pi*100*x) * .35 + bp(rng.normal(0, 1, n), 80, 500) * .6) * np.clip(x / .6, 0, 1) + bp(rng.normal(0, 1, n), 1500, 6000) * .06, g * .06, pan)
    elif ty == 'n_carton':  # el cartón de leche: el roce del cartón encerado, el golpe contra la balda y la leche que se mueve dentro
        n = int(SR * .8); x = np.arange(n) / SR
        s = np.sin(2*np.pi*(150 + 40*np.exp(-x*50))*x) * env(n, .001, .03) * .8 + bp(rng.normal(0, 1, n), 1000, 5000) * np.exp(-x*25) * .4
        s += bp(rng.normal(0, 1, n), 200, 900) * (.5 + .5*np.sin(2*np.pi*7*x)) * np.clip(x / .05, 0, 1) * np.exp(-x*5) * .55
        add(s, at, g * .5, pan)
    elif ty == 'n_gulp':  # beber a morro: tragos con el golpe de la garganta y el aire por la nariz entre trago y trago
        k = at; per = c.get('per', .62)
        while k < end - .1:
            n = int(SR * .3); x = np.arange(n) / SR
            s = np.sin(2*np.pi*(320*np.exp(-x*12) + 120)*x) * env(n, .004, .05) * .9 + bp(rng.normal(0, 1, n), 300, 1600) * np.exp(-x*20) * .6
            s += bp(rng.normal(0, 1, n), 150, 700) * (.5 + .5*np.sin(2*np.pi*9*x)) * np.exp(-x*8) * .35
            add(s, k, g * .5, pan)
            if rng.random() < .35:
                m = int(SR * .35); y = np.arange(m) / SR; add(bp(rng.normal(0, 1, m), 600, 3000) * np.sin(np.pi*y/.35) ** 2 * .3, k + .3, g * .3, pan)
            k += per * rng.uniform(.85, 1.15)
    elif ty == 'n_strain':  # la madera del altillo que se comba hacia fuera: crujido grave, los clavos que gimen y un golpe sordo
        d = max(.3, end - at); n = int(SR * (d + .6)); x = np.arange(n) / SR; k = np.clip(x / d, 0, 1)
        f = 70 + 50 * np.sin(np.pi*k) + 18 * np.sin(2*np.pi*3.1*x); stick = .4 + .6*np.abs(np.sin(2*np.pi*(6 + 5*k)*x))
        s = bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 120, 2200) * stick * np.sin(np.pi*k) ** .6 * (x < d)
        s += bp(_sweep(1900 + 500*k, n) * (rng.random(n) > .6), 1200, 5000) * np.sin(np.pi*k) ** 2 * .18 * (x < d)
        m = int(SR * .5); y = np.arange(m) / SR; _put(np.tanh(np.sin(2*np.pi*(55 + 30*np.exp(-y*30))*y) * env(m, .002, .1) * 2.5), s, int(d * .55 * SR), .8)
        add(s, at, g * .55, pan)
    elif ty == 'n_nailpop':  # un clavo que salta: chirrido del metal contra la madera, el chasquido y el clavo que cae y rebota en la baldosa
        n = int(SR * 1.6); x = np.arange(n) / SR; s = np.zeros(n)
        m = int(SR * .12); y = np.arange(m) / SR; s[:m] += _sweep(3200 - 1400*y/.12, m) * np.sin(np.pi*y/.12) * .3
        i = int(SR * .11); m = n - i; y = np.arange(m) / SR
        s[i:] += np.tanh(bp(rng.normal(0, 1, m), 1500, 9000) * np.exp(-y*120) * 3) * .7 + np.sin(2*np.pi*5300*y) * np.exp(-y*25) * .25
        if c.get('fall', 1):
            t0 = rng.uniform(.45, .6)
            for j in range(4):
                i = int((t0 + j * .11 * (1 - j * .15)) * SR); m = min(n - i, int(SR * .2))
                if m <= 0: break
                y = np.arange(m) / SR; f0 = rng.uniform(3800, 6000)
                s[i:i + m] += (np.sin(2*np.pi*f0*y) + .6*np.sin(2*np.pi*f0*1.6*y)) * np.exp(-y*45) * .35 * (1 - j * .2)
        add(s, at, g * .6, pan)
    elif ty == 'n_hammer':  # el martillo contra la cabeza del clavo: golpe seco, el metal que canta y la madera que retumba
        n = int(SR * .6); x = np.arange(n) / SR
        s = np.tanh(bp(rng.normal(0, 1, n), 1200, 9000) * np.exp(-x*220) * 3) * .7 + np.sin(2*np.pi*2650*x) * np.exp(-x*35) * .3 + np.sin(2*np.pi*4100*x) * np.exp(-x*50) * .15
        s += np.sin(2*np.pi*(170 + 60*np.exp(-x*40))*x) * env(n, .001, .06) * .7
        add(s, at, g * .6, pan)
    elif ty == 'n_stab':  # una puñalada: el golpe sordo contra el cuerpo, la ropa que se rasga y el chapoteo húmedo
        n = int(SR * .7); x = np.arange(n) / SR; deep = c.get('deep', 1.0)
        s = np.tanh(np.sin(2*np.pi*(70 + 50*np.exp(-x*35))*x) * env(n, .001, .07) * 3) * .9
        s += bp(rng.normal(0, 1, n), 1500, 7000) * np.exp(-x*60) * .35
        imp = (rng.random(n) < 160 / SR) * rng.uniform(.2, 1, n) * (x > .02) * np.exp(-x*7)
        s += bp(np.convolve(imp, np.exp(-np.arange(400) / SR * 500))[:n], 300, 2600) * 1.3 * deep
        add(s, at, g * .7, pan)
    elif ty == 'n_struggle':  # el forcejeo: la ropa, los pies que patinan en la baldosa, golpes contra la pared y los gruñidos ahogados de los dos
        def f(x, n):
            d = n / SR; s = bp(rng.normal(0, 1, n), 700, 5000) * (.4 + .6*np.abs(np.sin(2*np.pi*2.3*x))) * .25
            t0 = rng.uniform(0, .2)
            while t0 < d - .25:
                r = rng.random(); i = int(t0 * SR)
                if r < .35:  # gruñido: aire con algo de voz, entre dientes
                    L_ = rng.uniform(.15, .35); m = int(SR * L_); y = np.arange(m) / SR; f0 = rng.uniform(95, 160) if rng.random() < .5 else rng.uniform(190, 260)
                    v = np.sign(np.sin(2*np.pi*f0*y)) * .3 + rng.normal(0, .5, m); _put(bp(v, 200, 1800) * np.sin(np.pi*y/L_) ** 1.3, s, i, rng.uniform(.4, .8))
                elif r < .6:  # el pie que chirría en la baldosa
                    m = int(SR * .12); y = np.arange(m) / SR; _put(_sweep(1500 + 900*y/.12, m) * np.sin(np.pi*y/.12) * .3, s, i, .6)
                elif r < .8:  # un golpe contra la pared o el armario
                    m = int(SR * .4); y = np.arange(m) / SR; _put(np.tanh(np.sin(2*np.pi*(80 + 40*np.exp(-y*30))*y) * env(m, .001, .06) * 2.5) + bp(rng.normal(0, 1, m), 300, 3000) * np.exp(-y*50) * .5, s, i, .7)
                else:  # la respiración a golpes
                    m = int(SR * .25); y = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 500, 3000) * np.sin(np.pi*y/.25) ** 2, s, i, .4)
                t0 += rng.uniform(.12, .32)
            return s
        seg(at, end, f, g * .5, pan)
    elif ty == 'n_knife':  # el cuchillo: el filo que roza y un brillo metálico fino
        n = int(SR * .9); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 3000, 9500) * np.sin(np.pi*np.clip(x/.25, 0, 1)) ** 2 * (x < .25) * .5 + np.sin(2*np.pi*5600*x) * np.exp(-x*6) * np.clip((x - .2)/.02, 0, 1) * .18
        add(s, at, g * .4, pan)
    elif ty == 'n_lock':  # el candado abierto que se balancea en la armella: tintineo del arco contra el metal
        k = at; per = c.get('per', 1.43); amp = c.get('amp', 1.0)
        while k < end:
            n = int(SR * .35); x = np.arange(n) / SR; f0 = rng.uniform(2800, 3400)
            s = (np.sin(2*np.pi*f0*x) + .5*np.sin(2*np.pi*f0*2.1*x)) * np.exp(-x*22) * .5 + bp(rng.normal(0, 1, n), 3000, 9000) * np.exp(-x*200) * .3
            add(s, k, g * .3 * amp, pan); k += per; amp *= c.get('decay', 1.0)
    elif ty == 'n_shh':  # «chsss»: ella, muy cerca, mandando callar
        d = max(.4, end - at); n = int(SR * d); x = np.arange(n) / SR; k = x / d
        s = bp(rng.normal(0, 1, n), 2200, 7500) * np.sin(np.pi*k) ** .6 * (1 + .2*np.sin(2*np.pi*6*x))
        add(s, at, g * .35, pan)
    elif ty == 'n_choke':  # el último aire con sangre: un gorgoteo en la garganta
        d = max(.5, end - at); n = int(SR * d); x = np.arange(n) / SR; k = x / d
        imp = (rng.random(n) < 60 / SR) * rng.uniform(.3, 1, n); s = bp(np.convolve(imp, np.exp(-np.arange(500) / SR * 300))[:n], 200, 1400) * 1.4
        s += bp(rng.normal(0, 1, n), 300, 2400) * np.sin(np.pi*k) ** 1.5 * .35
        add(s * np.sin(np.pi*k) ** .5, at, g * .45, pan)
