# Sonidos de «No era el gas» (s21): un estudio viejo de Burgos (2026) con una cámara wifi; la caldera vieja (el piloto que sisea,
# el quemador que ruge), la nueva, el detector de monóxido (el pitido de alarma, el enchufe), el tubo de humos que ella suelta,
# las zapatillas de ella en la tarima, la cama que cede cuando se sienta, él con dolor de cabeza.
# (se carga dentro de audio_bl.py después de s20fx.py: usa SR, rng, bp, env, add, seg, brown, _put, _ticks, _room, _fridge, _street)
S21Z = ('s21n', 's21o', 's21d', 's21e', 's21l')
S21FX = ('o_co', 'o_chirp', 'o_plug', 'o_unplug', 'o_place', 'o_pipe', 'o_tools', 'o_ignite', 'o_shuffle', 'o_sit', 'o_ache', 'o_ff')

def _burner(n, tt, amp):  # la caldera encendida: el rugido del quemador, el ventilador y la bomba
    return (bp(rng.normal(0, 1, n), 70, 600) * (1 + .1*np.sin(2*np.pi*.27*tt)) + (np.sin(2*np.pi*48*tt) + .5*np.sin(2*np.pi*96*tt)) * .25
            + bp(rng.normal(0, 1, n), 1400, 4200) * .12) * amp

def _pilot(n, amp):  # el piloto de la caldera vieja: un siseo fino y constante, con algún chasquido de la chapa
    return bp(rng.normal(0, 1, n), 2200, 6500) * amp + _ticks(n, .08, amp * 1.6, 900, 4000, 50)

def _camhiss(n, tt, amp):  # la cámara wifi: el ruido del micro barato y un pitido digital muy fino
    return bp(rng.normal(0, 1, n), 3000, 9000) * amp + np.sin(2*np.pi*11900*tt) * amp * .25

ZG21 = {'s21n': 4.5, 's21o': 4.5, 's21d': 6.0, 's21e': 5.0, 's21l': 5.5}
def s21zone(kind, n, tt): return _s21zone(kind, n, tt) * ZG21.get(kind, 1)
def _s21zone(kind, n, tt):
    if kind == 's21n':   # de noche, caldera nueva apagada: el estudio quieto, la nevera, la cámara
        return _room(n, .010) + _fridge(n, tt, .003) + _camhiss(n, tt, .0016) + _ticks(n, .04, .002, 500, 3500, 35)
    if kind == 's21o':   # de noche, caldera vieja: el piloto que sisea y algún chasquido de la chapa
        return _room(n, .010) + _fridge(n, tt, .003) + _camhiss(n, tt, .0016) + _pilot(n, .0022) + _burner(n, tt, .0025)
    if kind == 's21d':   # de día: la calle de Burgos por la ventana cerrada, la nevera
        return _room(n, .011) + _street(n, .011) + _fridge(n, tt, .004) + _camhiss(n, tt, .0012) + _ticks(n, .05, .002, 2500, 7000, 80)
    if kind == 's21e':   # la tarde del detector: la caldera vieja encendida a tope, la lámpara
        return _room(n, .010) + _street(n, .006) + _burner(n, tt, .010) + _pilot(n, .002) + np.sin(2*np.pi*100*tt) * .0012
    if kind == 's21l':   # ahora, en directo: el día, la caldera nueva encendida con el tubo suelto
        return _room(n, .010) + _street(n, .008) + _burner(n, tt, .006) + _camhiss(n, tt, .0014)
    return np.zeros(n)

def _piezo(d, f=3150):  # el zumbador de un detector: casi cuadrada, con el armónico de la carcasa
    n = int(SR * d); x = np.arange(n) / SR
    s = np.tanh(np.sin(2*np.pi*f*x) * 3) * .7 + np.sin(2*np.pi*2*f*x) * .1 + np.sin(2*np.pi*f*.5*x) * .04
    return s * np.clip(np.minimum(x / .003, (d - x) / .006), 0, 1)

def _knock(m, f0, dec, amp=1.0):  # golpe de plástico o madera: un tono que cae y el ruido del contacto
    y = np.arange(m) / SR
    return (np.sin(2*np.pi*(f0 + f0*.3*np.exp(-y*40))*y) * env(m, .001, dec) + bp(rng.normal(0, 1, m), 900, 6000) * np.exp(-y*90) * .5) * amp

def s21fx(ty, c, at, end):
    g = c.get('gain', 1.0) * c.get('v', 1.0); pan = c.get('pan', 0.0)
    if ty == 'o_co':  # la alarma del detector: cuatro pitidos rápidos y una pausa, una y otra vez
        k = at; per = c.get('per', 1.6)
        while k < end - .05:
            for j in range(4):
                if k + j * .2 < end: add(_piezo(.1), k + j * .2, g * .16, pan)
            k += per
    elif ty == 'o_chirp':  # el detector al enchufarlo: el pitido corto de encendido
        add(_piezo(.07), at, g * .1, pan); add(_piezo(.04, 3300), at + .13, g * .07, pan)
    elif ty == 'o_plug':  # el enchufe que entra: las patillas que rozan y el clac
        n = int(SR * .4); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 1500, 7000) * np.exp(-x*50) * (x < .08) * .35
        i = int(.09 * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += bp(rng.normal(0, 1, m), 800, 6000) * np.exp(-y*260) * .9 + np.sin(2*np.pi*1100*y) * np.exp(-y*120) * .25 + np.sin(2*np.pi*190*y) * np.exp(-y*60) * .35
        add(s, at, g * .45, pan)
    elif ty == 'o_unplug':  # el enchufe que sale: el tirón seco y el roce de las patillas
        n = int(SR * .4); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 900, 6500) * np.exp(-x*220) * .9 + np.sin(2*np.pi*900*x) * np.exp(-x*110) * .25
        s += bp(rng.normal(0, 1, n), 1500, 7000) * np.exp(-np.maximum(0, x - .03)*45) * (x > .03) * (x < .12) * .3
        add(s, at, g * .45, pan)
    elif ty == 'o_place':  # el detector dejado sobre la mesilla: el golpe del plástico y un rebote
        n = int(SR * .5); s = np.zeros(n); _put(_knock(int(SR * .3), 230, .05), s, 0, .8); _put(_knock(int(SR * .2), 260, .03), s, int(.06 * SR), .3)
        add(s, at, g * .45, pan)
    elif ty == 'o_pipe':  # el tubo de humos que se suelta del codo: chapa que roza y gime, el golpe hueco y el hollín que cae
        d = max(.4, end - at); n = int(SR * (d + 1.4)); x = np.arange(n) / SR; k = np.clip(x / d, 0, 1); live = (x < d)
        rasp = bp(rng.normal(0, 1, n), 1500, 6000) * (.4 + .6*np.abs(np.sin(2*np.pi*(9 + 6*k)*x))) * np.sin(np.pi*k) ** .7 * live * .4
        ring = sum(np.sin(2*np.pi*f*x + rng.uniform(0, 6)) * a for f, a in ((2310, .5), (3720, .3), (1180, .4))) * bp(rng.normal(0, 1, n), 200, 900) * np.sin(np.pi*k) * live * 1.2
        s = rasp + ring; i = int(d * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += sum(np.sin(2*np.pi*f*y) * np.exp(-y*dd) * a for f, dd, a in ((420, 5, .6), (1130, 8, .35), (2050, 12, .2), (3300, 18, .1))) * np.minimum(1, y / .002)
        s[i:] += bp(rng.normal(0, 1, m), 300, 3000) * np.exp(-y*40) * .5
        grit = (rng.random(m) < 120 / SR) * rng.uniform(.2, 1, m) * np.exp(-y*3) * (y > .05)
        s[i:] += bp(np.convolve(grit, np.exp(-np.arange(120) / SR * 900))[:m], 2000, 8000) * .6
        add(s, at, g * .5, pan)
    elif ty == 'o_tools':  # el técnico en cámara rápida: llaves, carraca, la chapa de la caldera (todo acelerado)
        def f(x, n):
            d = n / SR; s = bp(rng.normal(0, 1, n), 1200, 6000) * .05; t0 = rng.uniform(0, .1)
            while t0 < d - .1:
                r = rng.random(); i = int(t0 * SR)
                if r < .4:   # carraca
                    for j in range(6):
                        m = int(SR * .02); y = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 2500, 9000) * np.exp(-y*500), s, i + int(j * SR / 55), .6)
                elif r < .75:  # la llave contra el metal
                    m = int(SR * .25); y = np.arange(m) / SR; f0 = rng.uniform(2600, 5200)
                    _put((np.sin(2*np.pi*f0*y) + .5*np.sin(2*np.pi*f0*1.53*y)) * np.exp(-y*35) * .5 + bp(rng.normal(0, 1, m), 3000, 9000) * np.exp(-y*300) * .4, s, i, .7)
                else:   # la chapa o la caldera que se mueve
                    m = int(SR * .2); _put(_knock(m, rng.uniform(180, 320), .04), s, i, .7)
                t0 += rng.uniform(.06, .17)
            return s
        seg(at, end, f, g * .3, pan)
    elif ty == 'o_ignite':  # la caldera arranca: el chispero (tic-tic-tic), el «fum» del gas y el ventilador que sube
        n = int(SR * 2.6); x = np.arange(n) / SR; s = np.zeros(n)
        for j in range(5):
            m = int(SR * .03); y = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 2500, 9000) * np.exp(-y*600) + np.sin(2*np.pi*3800*y) * np.exp(-y*400) * .3, s, int(j * .12 * SR), .6)
        i = int(.6 * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += bp(rng.normal(0, 1, m), 40, 500) * np.minimum(1, y / .05) * (np.exp(-y*3) * .9 + .25) * np.clip((2.0 - y) / .5, 0, 1)
        s[i:] += np.sin(2*np.pi*np.cumsum(60 + 50*np.clip(y / 1.2, 0, 1))/SR) * np.clip(y / .8, 0, 1) * .12 * np.clip((2.0 - y) / .5, 0, 1)
        add(s, at, g * .45, pan)
    elif ty == 'o_shuffle':  # un paso de ella: la zapatilla que se arrastra en la tarima y un golpe muy blando
        n = int(SR * .45); x = np.arange(n) / SR; d = rng.uniform(.26, .34)
        s = bp(rng.normal(0, 1, n), 300, 2600) * np.sin(np.pi*np.clip(x / d, 0, 1)) ** 1.5 * (x < d) * .5
        s += np.sin(2*np.pi*(85 + 25*np.exp(-x*30))*x) * env(n, .004, .05) * .25
        add(s, at, g * .35, pan)
    elif ty == 'o_sit':  # alguien se sienta en la cama: el edredón, los muelles, la madera del somier y el colchón que cede
        n = int(SR * 1.6); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 400, 3500) * np.sin(np.pi*np.clip(x / .6, 0, 1)) ** 1.2 * (x < .6) * .35
        i = int(.18 * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += np.sin(2*np.pi*(70 + 20*np.exp(-y*20))*y) * env(m, .02, .15) * .55
        for j in range(4):
            jj = int(rng.uniform(.2, .7) * SR); mm = n - jj; yy = np.arange(mm) / SR; f0 = rng.uniform(380, 720)
            s[jj:] += np.sin(2*np.pi*f0*yy*(1 + .08*np.sin(2*np.pi*7*yy))) * np.exp(-yy*rng.uniform(9, 16)) * .14
        jj = int(.3 * SR); mm = int(SR * .5); yy = np.arange(mm) / SR; fc = 160 + 60*np.sin(np.pi*yy/.5)
        _put(bp(2 * ((np.cumsum(fc) / SR) % 1) - 1, 200, 2000) * np.sin(np.pi*yy/.5) * (.5 + .5*np.abs(np.sin(2*np.pi*11*yy))) * .3, s, jj, 1.0)
        add(s, at, g * .5 * (.6 if c.get('soft') else 1), pan)
    elif ty == 'o_ache':  # él, con la cabeza a punto de estallar: un «mmh» ahogado y el aire que suelta despacio
        n = int(SR * 1.3); x = np.arange(n) / SR; d = 1.3
        s = bp(rng.normal(0, 1, n), 350, 2400) * np.sin(np.pi*x/d) ** 1.4 * .6
        f0 = 112 * (1 - .08*x); v = np.sign(np.sin(2*np.pi*np.cumsum(f0)/SR)) * .5 + rng.normal(0, .2, n)
        s += bp(v, 150, 900) * np.sin(np.pi*np.clip(x / .7, 0, 1)) ** 1.2 * (x < .7) * .35
        add(s, at, g * .3, pan)
    elif ty == 'o_ff':  # la tarjeta en reproducción rápida: un siseo digital suave y el sonido de la sala a saltos
        def f(x, n):
            return bp(rng.normal(0, 1, n), 2500, 8000) * (.6 + .4*np.sin(2*np.pi*22*x)) * .5 + bp(rng.normal(0, 1, n), 300, 1500) * (np.sin(2*np.pi*9*x) > .3) * .15
        seg(at, end, f, g * .07, pan)
