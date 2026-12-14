# Sonidos de «El sillón» (s13): las patas que se arrastran por el parquet, la madera del armazón, los muelles y el cojín,
# la cadena y el candado contra el radiador de hierro, la bombilla que revienta, el cuerpo contra el suelo, el cerrojo,
# la lluvia y el goteo; el reloj de pared del salón. Ambientes de un piso viejo de Zaragoza (salón y pasillo) y el archivo.
# (se carga dentro de audio_bl.py después de s12fx.py: usa SR, rng, bp, env, add, seg, brown, _put, _birds, _babble, _fridge, _grains,
#  _cars, _pipes, _s12zone, _slap)
S13Z = ('l13night', 'l13lit', 'l13day', 'l13rain', 'l13lamp', 'h13night', 'h13lit', 'h13day', 'h13rain', 'arch13')
S13FX = ('y_scrape', 'y_jerk', 'y_creak', 'y_sink', 'y_chain', 'y_taut', 'y_padlock', 'y_snap', 'y_bulb', 'y_hum', 'y_body',
         'y_chairdrop', 'y_drips', 'y_rainin', 'y_bolt', 'y_tape', 'y_tapekey', 'y_squelch', 'y_cloth', 'y_breath', 'y_groan')
ZG13 = {'l13night': 1.0, 'l13lit': 1.0, 'l13day': 1.0, 'l13rain': 1.0, 'l13lamp': 1.0, 'h13night': 1.0, 'h13lit': 1.0, 'h13day': 1.0, 'h13rain': 1.0, 'arch13': 1.0}

def _clock(tt, amp):  # el reloj de pared del salón: tic y tac a cada segundo (el tac algo más grave)
    n = len(tt); s = np.zeros(n); sec = np.floor(tt); edges = np.nonzero(np.diff(sec) > 0)[0] + 1
    if tt[0] == np.floor(tt[0]): edges = np.r_[0, edges]
    m = int(SR * .06); y = np.arange(m) / SR
    for i in edges:
        tock = int(sec[i]) % 2; f = 2350 if tock else 3050
        k = (bp(rng.normal(0, 1, m), 1800, 8000) * np.exp(-y*700) + np.sin(2*np.pi*f*y) * np.exp(-y*260) * .5 + np.sin(2*np.pi*f*1.53*y) * np.exp(-y*400) * .2)
        _put(k, s, i, amp * (.85 if tock else 1))
    return s

def _radtick(n, amp):  # el radiador de hierro que se enfría: algún clic metálico suelto
    s = np.zeros(n)
    for k in range(int(n / SR / 5) + 1):
        i = int(rng.uniform(0, max(1, n - SR))); m = int(SR * .4); y = np.arange(m) / SR; f = rng.uniform(900, 1700)
        _put(np.sin(2*np.pi*f*y) * np.exp(-y*30) * .6 + np.sin(2*np.pi*f*2.76*y) * np.exp(-y*60) * .3 + bp(rng.normal(0, 1, m), 2000, 7000) * np.exp(-y*500), s, i, amp * rng.uniform(.4, 1))
    return s

def _rain(n, amp, muff=0):  # lluvia contra la ventana: el siseo, las gotas gordas en el alféizar y el canalón
    s = bp(rng.normal(0, 1, n), 1200 if not muff else 300, 9000 if not muff else 2200) * .55 + bp(rng.normal(0, 1, n), 200, 900) * .35
    d = np.zeros(n)
    for k in range(int(n / SR * (14 if not muff else 5))):
        i = int(rng.uniform(0, max(1, n - 4000))); m = 3000; y = np.arange(m) / SR; f = rng.uniform(900, 2600)
        _put(np.sin(2*np.pi*f*(1 + 40*y)*y) * np.exp(-y*90) + bp(rng.normal(0, 1, m), 500, 4000) * np.exp(-y*300) * .4, d, i, rng.uniform(.2, 1))
    s += (bp(d, 300, 2500) if muff else d) * .5
    x = np.arange(n) / SR; s += bp(rng.normal(0, 1, n), 400, 1600) * (.5 + .5*np.sin(2*np.pi*.23*x)) * .25   # el agua del canalón
    return s * amp

def _street(n, amp):  # una calle de Zaragoza por la mañana: coches, alguna moto, el cierzo contra el cristal
    x = np.arange(n) / SR
    return (_cars(n, .4, .016, 60, 1200) + bp(rng.normal(0, 1, n), 150, 700) * (.4 + .6*np.clip(np.sin(2*np.pi*.11*x + 1) * np.sin(2*np.pi*.047*x), 0, 1)) * .012) * amp

def s13zone(kind, n, tt): return _s13zone(kind, n, tt) * ZG13.get(kind, 1)
def _s13zone(kind, n, tt):
    base = brown(n) * .012 + bp(rng.normal(0, 1, n), 80, 700) * .006
    if kind == 'l13night':  # el salón a las 3:33: el reloj, la nevera de la cocina, el radiador que se enfría, la calle casi muerta
        return base + _clock(tt, .010) + _fridge(tt, .004) + _radtick(n, .006) + _cars(n, .04, .008)
    if kind == 'l13lit':  # a las diez de la noche con la luz del techo: la tele del vecino, coches, el reloj
        return base + _clock(tt, .009) + bp(_babble(n, 3, 300, 1400), 300, 1100) * .007 + _cars(n, .12, .012) + np.sin(2*np.pi*100*tt) * .0018
    if kind == 'l13day':  # por la mañana: gorriones, la calle, el cierzo, el reloj
        return base * 1.2 + _clock(tt, .008) + _birds(n, 2.2, .012) + _street(n, 1) + _pipes(n, .005)
    if kind == 'l13rain':  # llueve: el agua contra la ventana del salón y el canalón; el reloj
        return base + _clock(tt, .009) + _rain(n, .05) + _radtick(n, .004)
    if kind == 'l13lamp':  # a medianoche, solo la lámpara de pie: muy poco; el reloj y algún coche mojado
        return base * .9 + _clock(tt, .011) + _cars(n, .08, .009) + _fridge(tt, .003)
    if kind == 'h13night': return _s12zone('h12night', n, tt)
    if kind == 'h13lit': return _s12zone('h12lit', n, tt)
    if kind == 'h13day': return _s12zone('h12day', n, tt)
    if kind == 'h13rain':  # el pasillo esa noche: la lluvia se oye amortiguada por la escalera
        return _s12zone('h12night', n, tt) + _rain(n, .022, muff=1)
    if kind == 'arch13':  # la mesa del archivo: tono de sala y el flexo
        return brown(n) * .016 + bp(rng.normal(0, 1, n), 120, 900) * .009 + np.sin(2*np.pi*100*tt) * .0025
    return np.zeros(n)

def _link(m, amp):  # un eslabón contra otro: parciales agudos y un chasquido
    y = np.arange(m) / SR; f = rng.uniform(2600, 4800)
    return (np.sin(2*np.pi*f*y) * np.exp(-y*rng.uniform(70, 130)) + np.sin(2*np.pi*f*1.71*y) * np.exp(-y*160) * .5 + np.sin(2*np.pi*f*2.43*y) * np.exp(-y*220) * .3
            + bp(rng.normal(0, 1, m), 3000, 10000) * np.exp(-y*900) * .8) * amp

def _ironring(m, amp, f0=140):  # el tubo del radiador de hierro golpeado: parciales graves inarmónicos que tardan en morir
    y = np.arange(m) / SR; s = np.zeros(m)
    for r, dcy, a in ((1, 2.2, 1), (2.23, 3.1, .7), (3.98, 4.5, .45), (6.1, 6, .3), (8.7, 9, .18)):
        s += np.sin(2*np.pi*f0*r*y + rng.uniform(0, 6)) * np.exp(-y*dcy) * a
    return s * amp

def _scrape(n, d, amt, wet, lo=120, hi=1400):  # pata de madera que se arrastra: tirones (stick-slip), la madera que resuena, algún chirrido
    x = np.arange(n) / SR; k = np.clip(x / d, 0, 1); sp = np.sin(np.pi*k) ** .6 * (x < d)
    rate = 26 + 30*sp + 7*np.sin(2*np.pi*3.1*x) + 5*np.sin(2*np.pi*7.3*x); ph = np.cumsum(rate) / SR
    puls = ((ph % 1) < .14).astype(float) * rng.normal(0, 1, n)
    s = bp(puls, lo, hi) * sp * 1.3 + bp(rng.normal(0, 1, n), 40, 170) * sp * .7 + bp(rng.normal(0, 1, n), 1800, 6500) * sp * .12
    gate = np.clip(bp(rng.normal(0, 1, n), .5, 6) * 40, 0, 1) if n > SR // 2 else np.ones(n) * .5
    f = 1150 + 380*np.sin(2*np.pi*.8*x) + 160*np.sin(2*np.pi*5.5*x)
    s += bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 900, 4200) * sp * gate * .22 * (1 - .7*wet)
    if wet:  # la tela empapada y el agua bajo las patas
        s += bp(rng.normal(0, 1, n), 200, 1600) * sp * (.5 + .5*np.abs(np.sin(2*np.pi*4.3*x))) * .5 * wet + _grains(n, d * 18, 0, d, 900, 3500, .35 * wet, 160)
    return s * amt

def s13fx(ty, c, at, end):
    g = c.get('gain', 1.0); pan = c.get('pan', 0.0)
    if ty == 'y_scrape':  # el sillón que se arrastra por el suelo (más fuerte = más rápido / más peso)
        d = max(.15, end - at); n = int(SR * (d + .35)); add(_scrape(n, d, 1.0, c.get('wet', 0), c.get('lo', 120), c.get('hi', 1400)), at, g * c.get('v', .5) * 2.6, pan)
    elif ty == 'y_jerk':  # un tirón corto: el armazón da un golpe y las patas rascan
        d = max(.12, end - at); n = int(SR * (d + .5)); x = np.arange(n) / SR
        s = _scrape(n, d, 1.2, 0) + np.tanh(_slap(n, 150, 1800, 40, 75, 1.0) * 1.4) * .8
        i = int(d * SR); m = n - i; s[i:] += _slap(m, 200, 2200, 60, 90, .6) * .5
        add(s, at, g * c.get('v', .55), pan)
    elif ty == 'y_creak':  # la madera del armazón que cruje (un quejido grave a tirones)
        d = max(.25, end - at); n = int(SR * d); x = np.arange(n) / SR; k = x / d; f0 = c.get('f', 150)
        f = f0 + 70*np.sin(np.pi*k) + 18*np.sin(2*np.pi*2.1*x); stick = .35 + .65*np.abs(np.sin(2*np.pi*(9 + 7*k)*x)) ** 3
        s = bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 160, 2400) * stick * np.sin(np.pi*k) ** .8 + bp(rng.normal(0, 1, n), 120, 900) * np.sin(np.pi*k) * .15
        add(s, at, g * c.get('v', .35) * 1.6, pan)
    elif ty == 'y_sink':  # el cojín que se hunde: los muelles, la tela, el aire que sale y un golpe sordo
        d = max(.3, end - at); n = int(SR * (d + 1.0)); x = np.arange(n) / SR; k = np.clip(x / d, 0, 1); s = np.zeros(n)
        for j in range(int(5 + d * 6)):
            i = int(rng.uniform(.05, 1) * d * SR); m = n - i; y = np.arange(m) / SR; f = rng.uniform(170, 420)
            s[i:] += np.sin(2*np.pi*f*y*(1 + .06*np.sin(2*np.pi*6*y))) * np.exp(-y*rng.uniform(6, 12)) * .3
        s += bp(rng.normal(0, 1, n), 500, 4200) * np.sin(np.pi*k) ** 1.2 * (x < d) * .45 + bp(rng.normal(0, 1, n), 150, 900) * np.sin(np.pi*k) * (x < d) * .35
        s += np.sin(2*np.pi*(58 + 20*np.exp(-x*8))*x) * np.exp(-np.maximum(0, x - d*.4)*7) * np.minimum(1, x/(d*.4)) * .55
        add(s, at, g * c.get('v', .45), pan)
    elif ty == 'y_chain':  # la cadena que se mueve: eslabones que tintinean (más densos al principio si se balancea)
        d = max(.2, end - at); n = int(SR * (d + .4)); x = np.arange(n) / SR; s = np.zeros(n); dens = c.get('dens', 30); dec = c.get('dec', 0)
        for j in range(int(dens * d)):
            u = rng.uniform(0, d)
            if dec and rng.uniform() > np.exp(-u * dec): continue
            if c.get('swing') and rng.uniform() > abs(np.sin(2*np.pi*1.2*u)) ** .5: continue
            _put(_link(int(SR * .12), rng.uniform(.3, 1)), s, int(u * SR))
        add(s, at, g * c.get('v', .3) * 2.0, pan)
    elif ty == 'y_taut':  # la cadena se tensa de golpe: chasquido de eslabones, el tubo del radiador que vibra, un golpe seco
        n = int(SR * 2.6); s = np.zeros(n)
        for j in range(14): _put(_link(int(SR * .15), rng.uniform(.6, 1.2)), s, int(rng.uniform(0, .05) * SR))
        s += np.tanh(_slap(n, 150, 2500, 30, 70, 1.4) * 1.8) * .7
        if c.get('rad', 1): s += _ironring(n, .5 * c.get('rad', 1)) + bp(rng.normal(0, 1, n), 400, 3000) * np.exp(-np.arange(n)/SR*12) * .2
        add(s, at, g * c.get('v', .7), pan)
    elif ty == 'y_padlock':  # el candado que se cierra: el arco entra y el pestillo engancha
        n = int(SR * .4); s = np.zeros(n)
        for dt, a in ((0, .6), (.07, 1.0)):
            i = int(dt * SR); m = n - i; y = np.arange(m) / SR
            s[i:] += (bp(rng.normal(0, 1, m), 2500, 10000) * np.exp(-y*500) + np.sin(2*np.pi*3700*y) * np.exp(-y*120) * .4 + np.sin(2*np.pi*5900*y) * np.exp(-y*200) * .2) * a
        add(s, at, g * 1.1, pan)
    elif ty == 'y_snap':  # el candado salta: crujido del metal, la anilla que suena y la cadena que cae al suelo
        n = int(SR * 3.0); x = np.arange(n) / SR; s = np.zeros(n)
        s += np.tanh(bp(rng.normal(0, 1, n), 900, 9000) * np.exp(-x*60) * 3) * .9 + np.sin(2*np.pi*4100*x) * np.exp(-x*18) * .35 + np.sin(2*np.pi*6800*x) * np.exp(-x*30) * .2
        s += _ironring(n, .35)
        for j in range(26):  # la cadena se suelta y cae
            u = .05 + rng.uniform(0, .45) ** 1.4; _put(_link(int(SR * .12), rng.uniform(.4, 1)), s, int(u * SR))
        i = int(.42 * SR); m = n - i; s[i:] += np.tanh(_slap(m, 200, 2800, 45, 90, .8) * 1.3) * .5
        add(s, at, g * c.get('v', .75), pan)
    elif ty == 'y_bulb':  # la bombilla de la lámpara revienta: el estallido, el filamento y unos cristalitos
        n = int(SR * 1.2); x = np.arange(n) / SR
        s = np.tanh(bp(rng.normal(0, 1, n), 300, 7000) * np.exp(-x*90) * 3) * .8 + np.sin(2*np.pi*(120 + 60*np.exp(-x*50))*x) * env(n, .0005, .03) * .5
        s += _grains(n, 22, .02, .35, 4000, 11000, .4, 600)
        add(s, at, g * c.get('v', .6) * 1.4, pan)
    elif ty == 'y_hum':  # el zumbido de la bombilla de la lámpara (y el parpadeo antes de fundirse); se corta en seco
        d = max(.1, end - at); n = int(SR * d); x = np.arange(n) / SR; fl0 = c.get('flick', d + 1)
        s = (np.sin(2*np.pi*100*x) + .5*np.sin(2*np.pi*200*x) + .25*np.sin(2*np.pi*300*x)) * .5 + bp(rng.normal(0, 1, n), 2000, 7000) * .05
        fl = x >= fl0
        if fl.any():
            gt = np.array([1.0 if rng.uniform() > .45 else .2 for _ in range(int(d * 30) + 2)])[(x * 30).astype(int)]
            s = np.where(fl, s * gt * 1.6 + bp(rng.normal(0, 1, n), 1500, 6000) * (1 - gt) * .3, s)
        s[-48:] *= np.linspace(1, 0, 48)
        add(s, at, g * c.get('v', .03) * 1.5, pan)
    elif ty == 'y_body':  # un cuerpo que cae de bruces contra el parquet: el golpe, la madera y el aire que se le escapa
        n = int(SR * 1.6); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*(62 + 40*np.exp(-x*25))*x) * env(n, .002, .16) * 2.5) * .9 + bp(rng.normal(0, 1, n), 120, 1500) * np.exp(-x*22) * .8
        i = int(.06 * SR); m = n - i; s[i:] += _slap(m, 250, 3000, 50, 95, .6) * .6   # la mano / la rodilla
        i = int(.12 * SR); m = n - i; y = np.arange(m) / SR; s[i:] += bp(rng.normal(0, 1, m), 400, 2400) * np.minimum(1, y/.02) * np.exp(-y*6) * .25   # el aire
        add(s, at, g * c.get('v', .8), pan)
    elif ty == 'y_chairdrop':  # el sillón vuelve a caer sobre las patas: dos golpes de madera seguidos y el armazón que cruje
        n = int(SR * 1.0); s = np.zeros(n)
        for dt, a in ((0, 1.0), (.045, .75)):
            i = int(dt * SR); m = n - i; s[i:] += np.tanh(_slap(m, 140, 2600, 38, 72, 1.4) * 1.6) * a
        s += _sink_springs(n, .2)
        add(s, at, g * c.get('v', .7), pan)
    elif ty == 'y_drips':  # gotas que caen del sillón empapado al charco
        d = max(.3, end - at); n = int(SR * (d + .3)); s = np.zeros(n); rate = c.get('rate', 4)
        for j in range(int(rate * d) + 1):
            i = int(rng.uniform(0, d) * SR); m = int(SR * .12); y = np.arange(m) / SR; f = rng.uniform(700, 1600)
            _put(np.sin(2*np.pi*f*(1 + 25*y)*y) * np.exp(-y*60) + bp(rng.normal(0, 1, m), 400, 3000) * np.exp(-y*400) * .3, s, i, rng.uniform(.4, 1))
        add(s, at, g * c.get('v', .12) * 1.6, pan)
    elif ty == 'y_rainin':  # la puerta de casa abierta: la lluvia de la escalera entra de golpe y se queda
        d = max(.3, end - at); n = int(SR * d); x = np.arange(n) / SR; k = np.clip(x / c.get('rise', .8), 0, 1)
        add(_rain(n, 1) * k * np.minimum(1, (d - x) / .3), at, g * c.get('v', .05), pan)
    elif ty == 'y_bolt':  # el cerrojo de la puerta se descorre solo: el pasador rasca en su guía y golpea al final
        d = max(.15, end - at); n = int(SR * (d + .5)); x = np.arange(n) / SR; on = x < d
        s = bp(rng.normal(0, 1, n), 1500, 6500) * on * (.5 + .5*np.abs(np.sin(2*np.pi*45*x))) * .5 + bp(rng.normal(0, 1, n), 300, 1500) * on * .2
        i = int(d * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += np.tanh(np.sin(2*np.pi*(210 + 90*np.exp(-y*70))*y) * env(m, .0005, .04) * 3) * .7 + bp(rng.normal(0, 1, m), 2000, 9000) * np.exp(-y*300) * .7
        add(s, at, g * c.get('v', .45), pan)
    elif ty == 'y_tape':  # la grabadora de casete reproduciendo: el motor, el siseo de la cinta y el lloro (wow)
        d = max(.2, end - at); seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 3000, 10000) * .5 + bp(rng.normal(0, 1, n), 60, 400) * (.5 + .5*np.sin(2*np.pi*1.7*x)) * .35
                                   + np.sin(2*np.pi*(98 + .8*np.sin(2*np.pi*.7*x))*x) * .12, g * c.get('v', .05), pan)
    elif ty == 'y_tapekey':  # la tecla de la grabadora
        n = int(SR * .45); x = np.arange(n) / SR
        s = np.tanh(_slap(n, 300, 4000, 70, 110, 1.0) * 1.5) * .7 + bp(rng.normal(0, 1, n), 2000, 8000) * np.exp(-x*250) * .4
        add(s, at, g * .45, pan)
    elif ty == 'y_squelch':  # tela empapada que se aprieta (el sillón mojado que se mueve)
        d = max(.2, end - at); seg(at, at + d, lambda x, n: bp(rng.normal(0, 1, n), 250, 2200) * np.abs(np.sin(2*np.pi*3*x)) ** 2 * np.sin(np.pi*x/(n/SR)), g * c.get('v', .15) * 1.6, pan)
    elif ty == 'y_cloth':  # ropa que roza (al moverse en el sillón o en el suelo)
        d = max(.15, end - at); seg(at, at + d, lambda x, n: bp(rng.normal(0, 1, n), 700, 6000) * np.sin(np.pi*x/(n/SR)) ** 1.5 * (.55 + .45*np.abs(np.sin(2*np.pi*4*x))), g * c.get('v', .12), pan)
    elif ty == 'y_breath':  # respiración de alguien dormido sentado (lenta, algo nasal)
        per = c.get('per', 4.4); seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 300, 1600) * np.clip(np.sin(2*np.pi*x/per + c.get('ph', 0)), 0, 1) ** 2, g * c.get('v', .05) * 2.0, pan)
    elif ty == 'y_groan':  # un quejido ahogado de dolor contra el suelo (aire con algo de voz, sin palabras)
        n = int(SR * 1.1); x = np.arange(n) / SR; e = np.minimum(1, x/.06) * np.exp(-np.maximum(0, x - .35)*5)
        f = 105 + 12*np.sin(2*np.pi*3*x) - 15*x; v = bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 150, 1400) * .35 + bp(rng.normal(0, 1, n), 300, 2500) * .6
        add(v * e, at, g * c.get('v', .16) * 1.6, pan)

def _sink_springs(n, amp):
    s = np.zeros(n)
    for j in range(5):
        i = int(rng.uniform(0, .12) * SR); m = n - i; y = np.arange(m) / SR; f = rng.uniform(180, 380)
        s[i:] += np.sin(2*np.pi*f*y) * np.exp(-y*rng.uniform(8, 14)) * amp
    return s
