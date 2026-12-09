# Sonidos de «Ninguna volvía» (s15): pisadas en la nieve (con cuerpo y sin él), pisadas mojadas y de polvo en la losa,
# los peldaños que crujen, pasos sordos en el desván y el polvo que cae, la trampilla que se entreabre y la que cae de golpe,
# la leña, el cesto, las llaves, la lata que bota, la manta, la linterna, la puerta de la despensa, la puerta de la calle con la ráfaga.
# Ambientes: fuera en el Pirineo (noche con infrarrojos, día, atardecer que empieza a nevar, sin nieve), la entrada de la casa
# (noche, día, con la lámpara y la estufa), y la mesa de los insertos.
# (se carga dentro de audio_bl.py después de s14fx.py: usa SR, rng, bp, env, add, seg, brown, _put, _birds, _slap, _clock)
S15Z = ('e15ir', 'e15day', 'e15dusk', 'e15bare', 'h15ir', 'h15day', 'h15lit', 'ins15')
S15FX = ('s_snow', 's_wet', 's_dust', 's_tread', 's_attic', 's_trickle', 's_lidjig', 's_lidbang', 's_logs', 's_logdrop', 's_keyring',
         's_keyfloor', 's_can', 's_blanket', 's_torch', 's_boot', 's_shoe', 's_pantry', 's_door', 's_gust', 's_pats', 's_pencil', 's_rummage')

def _firs(n, amp):  # viento en los abetos: rumor grave que va y viene, y el silbido fino de las agujas
    x = np.arange(n) / SR; sw = .55 + .45*np.sin(2*np.pi*.045*x + 1.3) * np.sin(2*np.pi*.11*x)
    return (bp(rng.normal(0, 1, n), 120, 700) * sw + bp(rng.normal(0, 1, n), 1800, 6000) * .22 * sw ** 2) * amp

def _branch(n, amp):  # la nieve que cae de una rama: un soplo y el golpe blando
    s = np.zeros(n)
    for k in range(int(n / SR / 7) + 1):
        i = int(rng.uniform(0, max(1, n - SR))); m = int(SR * .5); y = np.arange(m) / SR
        _put(bp(rng.normal(0, 1, m), 300, 3000) * np.minimum(1, y/.08) * np.exp(-y*9) + np.sin(2*np.pi*70*y) * env(m, .004, .05) * .5, s, i, amp * rng.uniform(.3, 1))
    return s

def _beams(n, amp):  # la casa vieja de noche: las vigas que crujen con el frío
    s = np.zeros(n)
    for k in range(int(n / SR / 5) + 1):
        i = int(rng.uniform(0, max(1, n - SR))); m = int(SR * rng.uniform(.2, .5)); y = np.arange(m) / SR; d = m / SR
        f = rng.uniform(110, 190) + 50*np.sin(np.pi*y/d)
        _put(bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 150, 1600) * np.sin(np.pi*y/d) * (.4 + .6*np.abs(np.sin(2*np.pi*11*y)) ** 3), s, i, amp * rng.uniform(.3, 1))
    return s

def _stove(n, amp):  # la estufa de leña de la cocina, al lado: crepitar y el tiro
    s = bp(rng.normal(0, 1, n), 60, 400) * .5
    for k in range(int(n / SR * 9)):
        i = int(rng.uniform(0, max(1, n - 600))); m = 600; y = np.arange(m) / SR
        _put(rng.normal(0, 1, m) * np.exp(-y*600), s, i, rng.uniform(.2, 1) * (2.5 if rng.random() < .08 else 1))
    return bp(s, 80, 5000) * amp

def _irhum(tt, amp):  # el foco de infrarrojos de la cámara: zumbido fino
    return (np.sin(2*np.pi*50*tt) * .4 + np.sin(2*np.pi*150*tt) * .25 + np.sin(2*np.pi*12000*tt) * .05) * amp

ZG15 = {'e15day': 1.8, 'h15ir': 1.6, 'h15day': 1.5, 'e15ir': 1.2, 'e15bare': 1.4}
def s15zone(kind, n, tt): return _s15zone(kind, n, tt) * ZG15.get(kind, 1)
def _s15zone(kind, n, tt):
    base = brown(n) * .012 + bp(rng.normal(0, 1, n), 80, 600) * .005
    if kind == 'e15ir':  # fuera, a las tres y veinte: el viento en los abetos, la nieve que cae de una rama, el foco
        return base + _firs(n, .022) + _branch(n, .02) + _irhum(tt, .004)
    if kind == 'e15day':  # de día: viento suave, algún pájaro de invierno, un perro lejos
        x = np.arange(n) / SR; dog = np.zeros(n)
        for k in range(int(n / SR / 9) + 1):
            i = int(rng.uniform(0, max(1, n - SR))); m = int(SR * .18); y = np.arange(m) / SR
            for r in range(2): _put(bp(np.sin(2*np.pi*np.cumsum(520 - 200*y/.18)/SR) + .3*rng.normal(0, 1, m), 300, 1500) * np.sin(np.pi*y/.18), dog, i + r*int(SR*.28), .006)
        return base + _firs(n, .014) + _birds(n, .35, .004) + dog
    if kind == 'e15dusk':  # al atardecer, empieza a nevar: viento más fuerte y el siseo de la nieve
        return base + _firs(n, .03) + bp(rng.normal(0, 1, n), 2500, 9000) * .006 + _branch(n, .015)
    if kind == 'e15bare':  # el día 2, sin nieve: viento, pájaros, el río abajo
        return base + _firs(n, .012) + _birds(n, .7, .005) + bp(rng.normal(0, 1, n), 300, 2500) * .005
    if kind == 'h15ir':  # la entrada a oscuras: el reloj de la cocina, las vigas, el viento contra la puerta
        return base + _clock(tt, .006) + _beams(n, .012) + bp(_firs(n, .03), 60, 400) + _irhum(tt, .003)
    if kind == 'h15day':  # de día: el reloj, el viento ahogado fuera, la casa
        return base * 1.1 + _clock(tt, .006) + bp(_firs(n, .025), 60, 500) + _beams(n, .005)
    if kind == 'h15lit':  # la tarde del día 2: la lámpara, la estufa encendida en la cocina
        return base + _clock(tt, .006) + np.sin(2*np.pi*100*tt) * .002 + _stove(n, .014)
    if kind == 'ins15':  # la mesa con el flexo
        return (brown(n) * .016 + bp(rng.normal(0, 1, n), 120, 900) * .009 + np.sin(2*np.pi*100*tt) * .0025) * 2.2
    return np.zeros(n)

def _crunch(n, body, grain):  # una pisada en nieve: compresión grave y los cristales que crujen
    x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 250, 2200) * np.minimum(1, x/.02) * np.exp(-x*16) * body
    for k in range(int(26 * grain)):
        i = int(rng.uniform(0, .16) * SR); m = 900; y = np.arange(m) / SR; _put(np.sin(2*np.pi*rng.uniform(2500, 7500)*y) * np.exp(-y*120), s, i, rng.uniform(.15, .5))
    s += bp(rng.normal(0, 1, n), 3000, 9000) * np.minimum(1, x/.01) * np.exp(-x*30) * .4 * grain
    return s

def s15fx(ty, c, at, end):
    g = c.get('gain', 1.0) * c.get('v', 1.0); pan = c.get('pan', 0.0)
    if ty == 's_snow':  # pisada en la nieve (ghost: sin peso de cuerpo, sólo el crujido que se hunde)
        n = int(SR * .45); s = _crunch(n, .2 if c.get('ghost') else 1.0, 1.0)
        if c.get('ghost'): s = bp(s, 600, 9000) * 1.2
        add(s, at, g * .32, pan)
    elif ty == 's_wet':  # pisada mojada sobre la losa: chapoteo y el agua que suelta
        n = int(SR * .5); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 700, 6000) * np.exp(-x*30) * .9 + np.sin(2*np.pi*95*x) * env(n, .002, .03) * .3 + bp(rng.normal(0, 1, n), 2500, 9000) * np.exp(-x*9) * .25
        for k in range(3):
            i = int(rng.uniform(.08, .35) * SR); m = 2400; y = np.arange(m) / SR; f = 900 + 800*np.minimum(y/.02, 1)
            _put(np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-y*60), s, i, .25)
        add(s, at, g * .3, pan)
    elif ty == 's_dust':  # pisada sin cuerpo sobre polvo: un roce seco y la arenilla
        n = int(SR * .35); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 900, 7000) * np.minimum(1, x/.015) * np.exp(-x*22) + np.sin(2*np.pi*120*x) * env(n, .002, .02) * .25
        add(s, at, g * .25, pan)
    elif ty == 's_tread':  # un peldaño de madera que cede: golpe sordo y el crujido de la tabla
        n = int(SR * .7); x = np.arange(n) / SR; f = c.get('f', 160) + 60*np.exp(-x*6)
        s = np.sin(2*np.pi*(90 if not c.get('ghost') else 120)*x) * env(n, .002, .05) * (.2 if c.get('ghost') else .8) + bp(rng.normal(0, 1, n), 300, 3000) * np.exp(-x*45) * .4
        s += bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 150, 1800) * (.3 + .7*np.abs(np.sin(2*np.pi*13*x)) ** 3) * np.minimum(1, x/.05) * np.exp(-x*5) * .6
        add(s, at, g * .3, pan)
    elif ty == 's_attic':  # una pisada en el desván oída desde abajo: un golpe grave apagado a través de las tablas
        n = int(SR * .8); x = np.arange(n) / SR
        s = np.sin(2*np.pi*(55 + 20*np.exp(-x*20))*x) * env(n, .003, .09) + bp(rng.normal(0, 1, n), 60, 400) * np.exp(-x*20) * .6
        s += bp(2 * ((np.cumsum(140 + 40*np.sin(np.pi*np.minimum(x/.4, 1))) / SR) % 1) - 1, 120, 900) * np.minimum(1, x/.06) * np.exp(-x*6) * .25
        add(s, at, g * .5, pan)
    elif ty == 's_trickle':  # polvo y serrín que caen de las juntas del techo
        d = max(.2, end - at); seg(at, at + d, lambda x, n: bp(rng.normal(0, 1, n), 2000, 9000) * (.4 + .6*(rng.random(n) < .2)) * np.exp(-x*2.5), g * .06, pan)
    elif ty == 's_lidjig':  # la tapa de la trampilla se levanta un dedo y vuelve a caer en su marco
        n = int(SR * 1.0); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 200, 2500) * np.exp(-x*30) * .3
        for dt, a in ((0, .5), (c.get('d', .45), 1.0), (c.get('d', .45) + .07, .4), (c.get('d', .45) + .12, .2)):
            i = int(dt * SR); m = n - i; y = np.arange(m) / SR; s[i:] += (np.sin(2*np.pi*120*y) * env(m, .001, .04) + bp(rng.normal(0, 1, m), 300, 3000) * np.exp(-y*60) * .7) * a
        add(np.tanh(s * 1.3), at, g * .5, pan)
    elif ty == 's_lidbang':  # la tapa cae de golpe: bisagra que chilla, el golpe contra la pared y el polvo
        n = int(SR * 2.0); x = np.arange(n) / SR; d = c.get('d', .9); k = np.clip(x / d, 0, 1)
        s = bp(2 * ((np.cumsum(500 + 600*k**2) / SR) % 1) - 1, 400, 4000) * (x < d) * k ** 1.5 * .35
        i = int(d * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += np.tanh((np.sin(2*np.pi*(70 + 40*np.exp(-y*20))*y) * env(m, .001, .12) * 1.4 + bp(rng.normal(0, 1, m), 150, 3500) * np.exp(-y*25)) * 2.2) * .9
        s[i:] += bp(rng.normal(0, 1, m), 1500, 8000) * np.minimum(1, y/.1) * np.exp(-y*2) * .15
        add(s, at, g * .8, pan)
    elif ty == 's_logs':  # coger troncos de la leñera: madera contra madera
        n = int(SR * 1.2); s = np.zeros(n)
        for k in range(c.get('k', 3)):
            i = int((k * .32 + rng.uniform(0, .05)) * SR); m = int(SR * .4); y = np.arange(m) / SR
            _put(np.sin(2*np.pi*rng.uniform(320, 520)*y) * np.exp(-y*40) * .7 + bp(rng.normal(0, 1, m), 300, 3500) * np.exp(-y*50), s, i, rng.uniform(.6, 1))
        add(s, at, g * .45, pan)
    elif ty == 's_logdrop':  # los troncos caen en el cesto de mimbre
        n = int(SR * 1.0); s = np.zeros(n)
        for k in range(3):
            i = int((k * .07 + rng.uniform(0, .03)) * SR); m = int(SR * .5); y = np.arange(m) / SR
            _put(np.sin(2*np.pi*rng.uniform(260, 420)*y) * np.exp(-y*30) * .6 + bp(rng.normal(0, 1, m), 400, 5000) * np.exp(-y*35), s, i, rng.uniform(.6, 1))
        x = np.arange(n) / SR; s += bp(rng.normal(0, 1, n), 1500, 7000) * np.exp(-x*8) * .25
        add(s, at, g * .5, pan)
    elif ty == 's_keyring':  # el llavero: un toque en el gancho y el tintineo
        n = int(SR * .9); x = np.arange(n) / SR; s = np.zeros(n)
        for k in range(5):
            i = int(rng.uniform(0, .15) * SR); m = n - i; y = np.arange(m) / SR; f = rng.uniform(3200, 6800)
            s[i:] += np.sin(2*np.pi*f*y) * np.exp(-y*rng.uniform(15, 30)) * .4
        add(s, at, g * .25, pan)
    elif ty == 's_keyfloor':  # las llaves caen sobre la losa
        n = int(SR * 1.2); x = np.arange(n) / SR; s = np.zeros(n)
        for dt, a in ((0, 1.0), (.08, .5), (.15, .3), (.21, .2)):
            i = int(dt * SR); m = n - i; y = np.arange(m) / SR
            s[i:] += (bp(rng.normal(0, 1, m), 2500, 9000) * np.exp(-y*90) + sum(np.sin(2*np.pi*rng.uniform(3000, 7000)*y) * np.exp(-y*25) * .25 for _ in range(3))) * a
        add(s, at, g * .45, pan)
    elif ty == 's_can':  # una lata vacía: golpe metálico hueco (y rodar si roll)
        if c.get('roll'):
            d = max(.2, end - at); seg(at, at + d, lambda x, n: bp(rng.normal(0, 1, n), 600, 5000) * (.5 + .5*np.abs(np.sin(2*np.pi*7*x))) * np.exp(-x*1.5) + np.sin(2*np.pi*1300*x) * .05 * np.abs(np.sin(2*np.pi*7*x)), g * .12, pan)
        else:
            n = int(SR * .9); x = np.arange(n) / SR
            s = sum(np.sin(2*np.pi*f*x) * np.exp(-x*dd) * a for f, dd, a in ((880, 14, .5), (1370, 18, .35), (2240, 24, .25), (3610, 30, .15))) + bp(rng.normal(0, 1, n), 1500, 9000) * np.exp(-x*120) * .8
            add(s, at, g * .4, pan)
    elif ty == 's_blanket':  # la manta cae al suelo: un golpe blando de tela y aire
        n = int(SR * .8); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 80, 900) * np.minimum(1, x/.01) * np.exp(-x*14) + bp(rng.normal(0, 1, n), 800, 5000) * np.exp(-x*10) * .3
        add(s, at, g * .6, pan)
    elif ty == 's_torch':  # el interruptor de la linterna
        n = int(SR * .12); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 2000, 9000) * np.exp(-x*400) + np.sin(2*np.pi*2100*x) * np.exp(-x*200) * .4, at, g * .3, pan)
    elif ty == 's_boot':  # bota con suela de goma sobre losa / peldaño
        n = int(SR * .4); x = np.arange(n) / SR
        s = np.sin(2*np.pi*85*x) * env(n, .002, .045) * .9 + bp(rng.normal(0, 1, n), 250, 2500) * np.exp(-x*50) * .6 + bp(rng.normal(0, 1, n), 2000, 7000) * np.exp(-x*90) * .2
        add(s, at, g * .38, pan)
    elif ty == 's_shoe':  # zapatilla de casa sobre la losa
        n = int(SR * .3); x = np.arange(n) / SR
        s = np.sin(2*np.pi*110*x) * env(n, .002, .03) * .5 + bp(rng.normal(0, 1, n), 500, 4000) * np.exp(-x*55) * .5
        add(s, at, g * .3, pan)
    elif ty == 's_pantry':  # la puertecita de la despensa: el pestillo y la bisagra
        d = max(.3, end - at); n = int(SR * (d + .3)); x = np.arange(n) / SR; k = np.clip(x / d, 0, 1)
        s = bp(rng.normal(0, 1, n), 2000, 8000) * np.exp(-x*200) * .6 + bp(2 * ((np.cumsum(420 + 300*np.sin(np.pi*k)) / SR) % 1) - 1, 300, 3000) * (.3 + .7*np.abs(np.sin(2*np.pi*(10 + 5*k)*x)) ** 3) * np.sin(np.pi*k) * (x < d) * .45
        add(s, at, g * .45, pan)
    elif ty == 's_door':  # la puerta de la calle (de madera, pesada) se abre sola: bisagra larga y grave
        d = max(.4, end - at); n = int(SR * (d + .6)); x = np.arange(n) / SR; k = np.clip(x / d, 0, 1)
        f = 180 + 160*np.sin(np.pi*k) + 30*np.sin(2*np.pi*2.3*x)
        s = bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 150, 2500) * (.3 + .7*np.abs(np.sin(2*np.pi*(7 + 5*k)*x)) ** 3) * np.sin(np.pi*k) ** .5 * (x < d) * .6
        s += bp(rng.normal(0, 1, n), 60, 400) * np.sin(np.pi*k) * (x < d) * .3
        add(s, at, g * .55, pan)
    elif ty == 's_gust':  # la ráfaga de fuera que entra con nieve
        d = max(.5, end - at); seg(at, at + d, lambda x, n: (bp(rng.normal(0, 1, n), 150, 1500) + bp(rng.normal(0, 1, n), 2500, 9000) * .5) * np.minimum(1, x/.25) * (.6 + .4*np.sin(2*np.pi*.7*x)), g * .3, pan)
    elif ty == 's_pats':  # se palpa los bolsillos
        n = int(SR * .8); s = np.zeros(n)
        for k in range(4):
            i = int((k * .17 + rng.uniform(0, .02)) * SR); m = int(SR * .15); y = np.arange(m) / SR
            _put(bp(rng.normal(0, 1, m), 400, 4000) * np.exp(-y*45) + np.sin(2*np.pi*150*y) * env(m, .001, .02) * .4, s, i, rng.uniform(.6, 1))
        add(s, at, g * .3, pan)
    elif ty == 's_pencil':  # lápiz sobre papel: trazo corto (o golpecitos si taps)
        d = max(.08, end - at); n = int(SR * d); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 1500, 7000) * (.5 + .5*np.abs(np.sin(2*np.pi*c.get('rate', 4)*x))) + bp(rng.normal(0, 1, n), 200, 900) * .2
        s *= np.minimum(1, np.minimum(x / .01, (d - x) / .02 + 1e-6))
        add(s, at, g * .16, pan)
    elif ty == 's_rummage':  # alguien revuelve cosas en el desván (sordo, a través del techo)
        d = max(.3, end - at); seg(at, at + d, lambda x, n: bp(rng.normal(0, 1, n), 100, 900) * (.3 + .7*(np.sin(2*np.pi*2.3*x + 2*np.sin(2*np.pi*.7*x)) > .4)), g * .12, pan)
