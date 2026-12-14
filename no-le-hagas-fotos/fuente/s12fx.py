# Sonidos de «Sonámbulo» (s12): la campanilla del picaporte, la cerradura, el cajón, pies descalzos con barro (terrazo y parquet),
# la cama, la cámara rápida, el corte de la cinta; ambientes de un piso de Madrid (dormitorio y recibidor, de noche, con luz y de día)
# (se carga dentro de audio_bl.py después de s11fx.py: usa SR, rng, bp, env, add, seg, brown y _put, _birds, _babble, _fridge, _grains)
S12Z = ('b12night', 'b12lit', 'b12day', 'h12night', 'h12lit', 'h12day', 'arch12')
S12FX = ('z_bell', 'z_keyturn', 'z_keyin', 'z_keyout', 'z_handle', 'z_rattle', 'z_door', 'z_doorstop', 'z_drawer', 'z_keys', 'z_step', 'z_bed', 'z_sheet',
         'z_breath', 'z_lapse', 'z_tapecut', 'z_static', 'z_stamp', 'z_marker', 'z_photo', 'z_sting', 'z_gasp', 'z_string', 'z_lift')
ZG12 = {'b12night': 1.0, 'b12lit': 1.0, 'b12day': 1.0, 'h12night': 1.0, 'h12lit': 1.0, 'h12day': 1.0, 'arch12': 1.0}

def _cars(n, rate, amp, lo=60, hi=900):  # coches que pasan por la calle, lejos (el ruido sube y baja)
    s = np.zeros(n)
    for k in range(max(1, int(n / SR * rate))):
        m = int(SR * rng.uniform(3, 6)); i = int(rng.uniform(-.5, 1) * max(1, n - m)); y = np.arange(m) / SR; d = m / SR
        car = bp(rng.normal(0, 1, m), lo, hi) * np.exp(-((y - d/2) / (d/4)) ** 2) + bp(2 * ((np.cumsum(np.full(m, rng.uniform(70, 110))) / SR) % 1) - 1, 80, 400) * np.exp(-((y - d/2) / (d/5)) ** 2) * .3
        if i < 0: car = car[-i:]; i = 0
        _put(car, s, i, amp * rng.uniform(.5, 1))
    return s

def _pipes(n, amp):  # agua por las tuberías del edificio
    s = np.zeros(n)
    for k in range(int(n / SR / 9) + 1):
        m = int(SR * rng.uniform(1.5, 3)); i = int(rng.uniform(0, max(1, n - m))); y = np.arange(m) / SR; d = m / SR
        _put(bp(rng.normal(0, 1, m), 300, 1400) * (.6 + .4*np.sin(2*np.pi*rng.uniform(5, 9)*y)) * np.sin(np.pi*y/d) ** 2, s, i, amp)
    return s

def s12zone(kind, n, tt): return _s12zone(kind, n, tt) * ZG12.get(kind, 1)
def _s12zone(kind, n, tt):
    base = brown(n) * .012 + bp(rng.normal(0, 1, n), 80, 700) * .006
    if kind == 'b12night':  # dormitorio de madrugada: el radiodespertador, la nevera al fondo, la calle casi muerta
        return base + (np.sin(2*np.pi*50*tt) + .4*np.sin(2*np.pi*100*tt)) * .0035 + _fridge(tt, .004) + _cars(n, .05, .010) + bp(rng.normal(0, 1, n), 3000, 8000) * .0015
    if kind == 'b12lit':  # a medianoche con la lámpara: la tele del vecino a través de la pared, coches
        return base + (np.sin(2*np.pi*50*tt) + .4*np.sin(2*np.pi*100*tt)) * .004 + bp(_babble(n, 3, 300, 1400), 300, 1100) * .007 + _cars(n, .12, .012)
    if kind == 'b12day':  # la mañana: gorriones en el patio, la calle despierta, agua por las tuberías
        return base * 1.2 + _birds(n, 2.6, .014) + _cars(n, .35, .016, 60, 1200) + _pipes(n, .006)
    if kind == 'h12night':  # recibidor de madrugada: casi nada; el ascensor del edificio y la caja de la escalera
        s = base * 1.1 + _fridge(tt, .005) + _cars(n, .04, .007)
        for k in range(int(n / SR / 12) + 1):
            m = int(SR * rng.uniform(2, 3.5)); i = int(rng.uniform(0, max(1, n - m))); y = np.arange(m) / SR; d = m / SR
            _put(bp(np.sin(2*np.pi*np.cumsum(np.full(m, 118.0))/SR) + rng.normal(0, .5, m), 70, 400) * np.sin(np.pi*y/d) ** 2, s, i, .006)
        return s
    if kind == 'h12lit':  # recibidor con la luz del techo: la tele del vecino de enfrente, la calle
        return base + bp(_babble(n, 4, 300, 1500), 300, 1200) * .008 + _cars(n, .1, .01) + (np.sin(2*np.pi*100*tt)) * .002
    if kind == 'h12day':  # recibidor por la mañana: la escalera (una puerta que se cierra lejos), la calle
        s = base * 1.2 + _cars(n, .3, .012, 60, 1100) + _pipes(n, .005) + _birds(n, .8, .006)
        for k in range(int(n / SR / 10) + 1):
            i = int(rng.uniform(0, max(1, n - SR))); m = int(SR * .5); y = np.arange(m) / SR
            _put(np.tanh(np.sin(2*np.pi*(70 + 40*np.exp(-y*40))*y) * env(m, .002, .08) * 2) * .5 + bp(rng.normal(0, 1, m), 300, 2000) * np.exp(-y*30) * .2, s, i, .012)
        return s
    if kind == 'arch12':  # la mesa del archivo: tono de sala y el flexo
        return brown(n) * .016 + bp(rng.normal(0, 1, n), 120, 900) * .009 + np.sin(2*np.pi*100*tt) * .0025
    return np.zeros(n)

def _bellhit(m, amp, fsh=1.0):  # un golpe del badajo: parciales inarmónicos de una campanilla de latón
    y = np.arange(m) / SR; s = np.zeros(m)
    for f, dcy, a in ((2870, 4.2, 1.0), (4630, 5.5, .6), (6720, 8, .38), (8950, 11, .22), (11800, 16, .1)):
        s += np.sin(2*np.pi*f*fsh*y + rng.uniform(0, 6)) * np.exp(-y*dcy) * a
    s += bp(rng.normal(0, 1, m), 3000, 11000) * np.exp(-y*400) * .5
    return s * amp

def _slap(m, lo, hi, dec, f0, bodyA):
    y = np.arange(m) / SR
    return bp(rng.normal(0, 1, m), lo, hi) * np.exp(-y*dec) + np.sin(2*np.pi*(f0 + 40*np.exp(-y*60))*y) * env(m, .001, .04) * bodyA

def s12fx(ty, c, at, end):
    g = c.get('gain', 1.0); pan = c.get('pan', 0.0)
    if ty == 'z_bell':  # la campanilla atada al picaporte: k golpes del badajo, sacudida más o menos fuerte
        a = c.get('amp', .5); k = int(c.get('n', max(1, round(1 + a * 5)))); dur = c.get('dur', .12 + a * .35); far = c.get('far', 0)
        n = int(SR * (dur + 2.2)); s = np.zeros(n); fsh = c.get('fsh', 1.0)
        for j in range(k):
            i = int((rng.uniform(0, 1) ** 1.3) * dur * SR) if j else 0; _put(_bellhit(int(SR * 2.0), rng.uniform(.5, 1) * (1 - .5 * j / max(1, k)), fsh), s, i)
        if far: s = bp(s, 1500, 6000) * .6
        add(s, at, g * (.12 + .3 * a), pan)
    elif ty == 'z_keyturn':  # vuelta de llave: el roce del paletón y el golpe del pestillo al encajar
        n = int(SR * .55); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 1500, 7000) * np.minimum(1, x/.04) * np.exp(-x*9) * .35
        i = int(.16 * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += np.tanh((np.sin(2*np.pi*(180 + 90*np.exp(-y*80))*y) * env(m, .0005, .03) * 3)) * .7 + bp(rng.normal(0, 1, m), 1800, 9000) * np.exp(-y*260) * .9 + np.sin(2*np.pi*2650*y) * np.exp(-y*60) * .25
        add(s, at - .16, g * .6, pan)
    elif ty == 'z_keyin':  # la llave entra en el bombín (dientes contra los pitones)
        n = int(SR * .4); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 2000, 9000) * (.4 + .6*(np.sin(2*np.pi*55*x) > .2)) * np.exp(-x*7) + np.sin(2*np.pi*3400*x) * np.exp(-x*40) * .2, at, g * .3, pan)
    elif ty == 'z_keyout':
        n = int(SR * .3); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 2000, 9000) * (.4 + .6*(np.sin(2*np.pi*70*x) > .2)) * np.exp(-x*10) + bp(rng.normal(0, 1, n), 3000, 9000) * np.exp(-np.maximum(0, x - .22)*80) * (x > .22) * .5, at, g * .28, pan)
    elif ty == 'z_handle':  # manivela: el resbalón que entra (bajar) o el muelle que la devuelve (soltar)
        up = c.get('up'); n = int(SR * .35); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*((420 if up else 300) + 120*np.exp(-x*60))*x) * env(n, .001, .03) * 3) * .45 + bp(rng.normal(0, 1, n), 1200, 7000) * np.exp(-x*140) * .6
        if not up: s += bp(rng.normal(0, 1, n), 600, 3000) * np.minimum(1, x/.02) * np.exp(-x*18) * .2
        add(s, at, g * .45, pan)
    elif ty == 'z_rattle':  # la puerta cerrada con llave que se sacude: el pestillo golpea el cerradero, la hoja tiembla
        n = int(SR * .5); s = np.zeros(n)
        for j, dt in enumerate((0, .07, .13, .2)):
            i = int(dt * SR); m = n - i; _put(_slap(m, 300, 3000, 60, 85, 1.0) * (1 - j * .15) + bp(rng.normal(0, 1, m), 2500, 8000) * np.exp(-np.arange(m)/SR*200) * .6, s, i)
        add(np.tanh(s * 1.2), at, g * .55, pan)
    elif ty == 'z_door':  # la hoja que se abre: bisagra que gime y el aire de la escalera que entra
        d = max(.3, end - at); n = int(SR * d); x = np.arange(n) / SR; k = x / d; heavy = c.get('heavy', 0)
        f = (180 if heavy else 260) + 120*np.sin(np.pi*k) + 25*np.sin(2*np.pi*2.7*x); stick = .45 + .55*np.abs(np.sin(2*np.pi*(11 + 8*k)*x))
        s = bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 220, 3000) * stick * np.sin(np.pi*k) ** .7 * .8 + bp(rng.normal(0, 1, n), 150, 1200) * np.sin(np.pi*k) * (.5 if heavy else .25)
        add(s, at, g * .32, pan)
    elif ty == 'z_doorstop':  # la puerta llega al tope / encaja en el marco
        n = int(SR * .6); add(np.tanh(_slap(n, 200, 2500, 40, 70, 1.4) * 1.5), at, g * .45, pan)
    elif ty == 'z_drawer':  # cajón de madera de la mesita: roce en las guías (y golpe al cerrar)
        d = max(.12, end - at); n = int(SR * (d + .4)); x = np.arange(n) / SR; on = (x < d)
        s = bp(rng.normal(0, 1, n), 150, 2400) * on * (.6 + .4*np.abs(np.sin(2*np.pi*23*x))) * np.minimum(1, x/.03)
        if c.get('close'): i = int(d * SR); m = n - i; s[i:] += np.tanh(_slap(m, 200, 2500, 50, 90, 1.2) * 1.4) * .9
        add(s, at, g * .4, pan)
    elif ty == 'z_keys':  # la llave cae sobre la madera del cajón / se coge (tintineo de la anilla)
        n = int(SR * .8); x = np.arange(n) / SR; s = _slap(n, 800, 6000, 90, 160, .5) * (0 if c.get('pick') else 1)
        for dt in ((.0, .05, .11) if not c.get('pick') else (.0, .06)):
            i = int(dt * SR); m = n - i; y = np.arange(m) / SR; f = rng.uniform(3200, 6000)
            s[i:] += (np.sin(2*np.pi*f*y) + .5*np.sin(2*np.pi*f*1.41*y)) * np.exp(-y*30) * .5
        add(s, at, g * .4, pan)
    elif ty == 'z_step':  # pie descalzo: terrazo (palmada seca) o parquet (sordo, alguna tabla que cede); con barro, chapoteo y arenilla
        surf = c.get('surf', 'terr'); mud = c.get('mud', 0); n = int(SR * .45); x = np.arange(n) / SR
        if surf == 'terr': s = _slap(n, 600, 5000, 85, 100, .55)
        else:
            s = _slap(n, 250, 2600, 55, 85, .8)
            if rng.uniform() < .3: i = int(.05 * SR); m = n - i; y = np.arange(m) / SR; s[i:] += bp(2 * ((np.cumsum(170 + 60*y) / SR) % 1) - 1, 300, 2200) * np.sin(np.pi*np.minimum(1, y/.25)) * (y < .25) * .25
        if mud:  # despegue pegajoso del barro y granos de arena
            s += bp(rng.normal(0, 1, n), 300, 2200) * np.exp(-x*30) * .5 * mud
            i = int(.16 * SR); m = n - i; y = np.arange(m) / SR; s[i:] += bp(rng.normal(0, 1, m), 800, 4000) * np.minimum(1, y/.02) * np.exp(-y*45) * .35 * mud * (.5 + .5*np.sin(2*np.pi*90*y))
            s += _grains(n, 6, .0, .1, 3000, 9000, .25, 500)
        add(s, at, g * c.get('v', .5), pan)
    elif ty == 'z_bed':  # el colchón (muelles) y las sábanas al moverse encima
        d = max(.3, end - at); n = int(SR * (d + .6)); x = np.arange(n) / SR; s = np.zeros(n); on = np.minimum(1, x / .05) * np.exp(-np.maximum(0, x - d) * 8)
        for j in range(int(4 + d * 6)):
            i = int(rng.uniform(0, d) * SR); m = n - i; y = np.arange(m) / SR; f = rng.uniform(220, 650)
            s[i:] += np.sin(2*np.pi*f*y*(1 + .08*np.sin(2*np.pi*7*y))) * np.exp(-y*rng.uniform(7, 15)) * .35
        s += bp(rng.normal(0, 1, n), 600, 5500) * on * (.5 + .5*np.abs(np.sin(2*np.pi*3.5*x))) * .5 + _slap(n, 80, 600, 20, 60, .6) * c.get('thump', .5)
        add(s, at, g * .32, pan)
    elif ty == 'z_sheet':
        d = max(.2, end - at); seg(at, at + d, lambda x, n: bp(rng.normal(0, 1, n), 700, 6000) * np.sin(np.pi*x/(n/SR)) ** 1.5 * (.55 + .45*np.abs(np.sin(2*np.pi*4*x))), g * .14, pan)
    elif ty == 'z_breath':  # respiración de alguien dormido, lenta (inspira 1,6 s, espira 2,2 s)
        per = c.get('per', 4.2); seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 250, 1800) * np.clip(np.sin(2*np.pi*x/per + c.get('ph', 0)), 0, 1) ** 2 * (.7 + .3*np.sin(2*np.pi*x/per*.5)), g * .05, pan)
    elif ty == 'z_lapse':  # cámara rápida: la cinta corriendo con el sonido acelerado y triturado
        def f(x, n):
            s = bp(rng.normal(0, 1, n), 1500, 8000) * (.6 + .4*np.sin(2*np.pi*25*x)) * .7 + np.sin(2*np.pi*np.cumsum(np.full(n, 3600.0))/SR) * .05
            s += bp(_babble(n, 2, 1200, 5000), 1200, 5000) * .3 * (np.sin(2*np.pi*7*x) > 0)
            return s
        seg(at, end, f, g * .1, pan)
    elif ty == 'z_tapecut':  # la cinta que se corta: arrugado, el tambor que patina y la caída a ruido
        n = int(SR * .5); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 800, 9000) * np.exp(-x*12) * (np.sin(2*np.pi*60*x) > 0) * .8 + np.sin(2*np.pi*np.cumsum(900*np.exp(-x*7) + 60)/SR) * np.exp(-x*5) * .5
        add(np.tanh(s * 1.4), at, g * .5, pan)
    elif ty == 'z_static':  # sin señal: nieve del vídeo con su zumbido de cuadro
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 400, 9000) * .75 + (np.sin(2*np.pi*50*x) + .5*np.sin(2*np.pi*150*x)) * .08 + np.sin(2*np.pi*15625*x) * .02, g * .26, pan)
    elif ty == 'z_stamp':  # sello de goma contra el papel sobre la mesa
        n = int(SR * .6); x = np.arange(n) / SR
        s = np.tanh((np.sin(2*np.pi*(80 + 70*np.exp(-x*40))*x) * env(n, .001, .1) * 2 + bp(rng.normal(0, 1, n), 400, 6000) * np.exp(-x*70)) * 2) + bp(rng.normal(0, 1, n), 2000, 8000) * np.exp(-np.maximum(0, x - .1)*40) * (x > .1) * .15
        add(s, at, g * .6, pan)
    elif ty == 'z_marker':  # rotulador sobre papel: chirrido a trazos
        seg(at, end, lambda x, n: bp(rng.normal(0, 1, n), 1800, 7000) * (.3 + .7*np.abs(np.sin(2*np.pi*3.2*x))) + np.sin(2*np.pi*np.cumsum(1900 + 500*np.sin(2*np.pi*3.2*x))/SR) * .12, g * .1, pan)
    elif ty == 'z_photo':  # una polaroid que cae y resbala sobre la mesa
        n = int(SR * .7); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 1000, 8000) * np.minimum(1, x/.02) * np.exp(-x*7) * .6 + _slap(n, 600, 5000, 80, 200, .25)
        add(s, at, g * .35, pan)
    elif ty == 'z_sting':  # el susto: golpe grave, chirrido metálico que sube y aire
        n = int(SR * 2.4); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*np.cumsum(55 * np.exp(-x*1.5) + 28)/SR) * env(n, .005, 1.4) * 2.2) * .9 + bp(rng.normal(0, 1, n), 60, 300) * np.exp(-x*3) * .5
        sc = bp(2 * ((np.cumsum(1400 + 900*x + 60*np.sin(2*np.pi*13*x)) / SR) % 1) - 1, 1200, 7000) * np.minimum(1, x/.08) * np.exp(-x*1.6) * .35
        add(s + sc, at, g * .75, pan)
    elif ty == 'z_gasp':  # una inspiración corta de susto
        n = int(SR * .5); x = np.arange(n) / SR; e = np.minimum(1, x / .03) * np.exp(-np.maximum(0, x - .14) * 9)
        add((bp(rng.normal(0, 1, n), 900, 2800) + bp(rng.normal(0, 1, n), 2800, 5500) * .5) * e, at, g * .25, pan)
    elif ty == 'z_string':  # el cordel que se anuda al picaporte (roce) con la campanilla que tintinea floja
        d = max(.3, end - at); seg(at, at + d, lambda x, n: bp(rng.normal(0, 1, n), 1500, 6000) * (.4 + .6*np.abs(np.sin(2*np.pi*5*x))) * np.sin(np.pi*x/(n/SR)), g * .1, pan)
        for j in range(3): s12fx('z_bell', {'amp': .12, 'n': 1, 'gain': g * .8, 'pan': pan}, at + d * (j + .5) / 3.2 + rng.uniform(-.05, .05), at)
    elif ty == 'z_lift':  # el ascensor del edificio arrancando lejos
        n = int(SR * 2.5); x = np.arange(n) / SR; add(bp(np.sin(2*np.pi*np.cumsum(np.full(n, 112.0))/SR) + rng.normal(0, .4, n), 60, 500) * np.sin(np.pi*x/2.5) ** 2 + _slap(n, 100, 900, 30, 60, .5) * .4, at, g * .12, pan)
