# Sonidos de «Di mi nombre» (s16): la cizalla hidráulica (el pedal, la válvula, el golpe de la cuchilla contra la chapa,
# contra la carne y en vacío, la subida, el atasco, la chapa que se dobla y la que cae), el protector, la sangre (los chorros
# a pulsos, la lluvia de gotas, el hilo que cae de la bancada, los goterones de la cuchilla), la cabeza que cae en la chapa,
# el cuerpo (convulsiones, resbala, rodillas, cae), la fregona, el precinto que se rompe, el walkie (silenciador, estática)
# y las voces de la escena (gritos en la nave, la radio, la voz de Maite) con el eco de la nave.
# Ambientes: la nave de noche (fluorescentes y el grupo hidráulico en marcha), de día, abandonada en 2026 (infrarrojos),
# la oficina de noche y la mesa de los insertos.
# (se carga dentro de audio_bl.py después de s15fx.py: usa SR, rng, bp, env, add, seg, brown, _put, _birds, _clock, _irhum)
S16Z = ('n16lit', 'n16day', 'n16ir', 'o16', 'ins16')
S16FX = ('k_pedal', 'k_cut', 'k_rise', 'k_stall', 'k_bend', 'k_clang', 'k_scrape', 'k_guard', 'k_spray', 'k_splat', 'k_thud',
         'k_slide', 'k_twitch', 'k_slap', 'k_drip', 'k_stream', 'k_kneel', 'k_cloth', 'k_lid', 'k_lips', 'k_mop', 'k_bucket',
         'k_tape', 'k_squelch', 'k_rx', 'k_vx', 'k_osd', 'k_watch')

def _fluo(tt, amp):  # los fluorescentes: zumbido de 100 Hz con sus armónicos y el pitido fino de las reactancias
    s = sum(np.sin(2*np.pi*100*k*tt + k) / k ** 1.3 for k in range(1, 7))
    return (s * .5 + np.sin(2*np.pi*13800*tt) * .03) * amp

def _pump(n, tt, amp):  # el grupo hidráulico de la cizalla en marcha: motor, el rizado de la bomba y el siseo del aceite
    x = np.arange(n) / SR
    s = np.sin(2*np.pi*50*tt) * .5 + np.sin(2*np.pi*100*tt) * .3 + np.sin(2*np.pi*150*tt) * .1
    s += bp(rng.normal(0, 1, n), 150, 600) * (.6 + .4*np.sin(2*np.pi*24.6*x)) * .8 + np.sin(2*np.pi*1230*tt) * .03 + bp(rng.normal(0, 1, n), 2000, 6000) * .08
    return s * amp

def _ticks(n, rate, amp, lo=1500, hi=6000, tail=60):  # chasquidos sueltos (chapa que se dilata, gotas, palomas en el tejado...)
    s = np.zeros(n)
    for k in range(int(n / SR * rate) + 1):
        i = int(rng.uniform(0, max(1, n - SR))); m = int(SR * .4); y = np.arange(m) / SR
        _put(bp(rng.normal(0, 1, m), lo, hi) * np.exp(-y*tail), s, i, amp * rng.uniform(.3, 1))
    return s

def _hall(n, tt):  # la nave vacía: tono de sala grande, la ventilación del techo, algún coche lejos y la chapa que cruje
    x = np.arange(n) / SR; car = np.zeros(n)
    for k in range(int(n / SR / 14) + 1):
        i = int(rng.uniform(0, max(1, n - SR))); m = int(SR * 6); y = np.arange(m) / SR
        _put(bp(rng.normal(0, 1, m), 70, 700) * np.sin(np.pi*y/6) ** 2, car, i, .5)
    return brown(n) * .016 + bp(rng.normal(0, 1, n), 60, 500) * .008 + bp(rng.normal(0, 1, n), 300, 2500) * .004 * (.7 + .3*np.sin(2*np.pi*.07*x)) + car * .012 + _ticks(n, .25, .02, 400, 3000, 25)

def _pigeons(n, amp):  # palomas en las cerchas: el arrullo grave y algún aleteo
    s = np.zeros(n)
    for k in range(int(n / SR / 4) + 1):
        i = int(rng.uniform(0, max(1, n - 2*SR))); m = int(SR * 1.3); y = np.arange(m) / SR; f = rng.uniform(260, 330)
        coo = np.sin(2*np.pi*np.cumsum(f * (1 + .08*np.sin(2*np.pi*5*y)) * (1 - .15*y)) / SR) * (np.sin(np.pi*np.clip(y/.35, 0, 1)) + .7*np.sin(np.pi*np.clip((y - .45)/.7, 0, 1)))
        _put(bp(coo + .2*rng.normal(0, 1, m), 180, 1200), s, i, amp * rng.uniform(.4, 1))
        if rng.random() < .35:
            j = int(rng.uniform(0, max(1, n - SR))); m2 = int(SR * .6); y2 = np.arange(m2) / SR
            _put(bp(rng.normal(0, 1, m2), 300, 3000) * (.4 + .6*(np.sin(2*np.pi*11*y2) > 0)) * np.sin(np.pi*y2/.6), s, j, amp * 1.4)
    return s

ZG16 = {'n16lit': 2.4, 'n16day': 3.6, 'n16ir': 4.6, 'o16': 3.4, 'ins16': 1.5}
def s16zone(kind, n, tt): return _s16zone(kind, n, tt) * ZG16.get(kind, 1)
def _s16zone(kind, n, tt):
    if kind == 'n16lit':  # de noche, con todo encendido
        return _hall(n, tt) + _fluo(tt, .006) + _pump(n, tt, .014)
    if kind == 'n16day':  # de día, la máquina parada: los fluorescentes, la calle, los gorriones que se cuelan
        return _hall(n, tt) * 1.1 + _fluo(tt, .003) + _birds(n, .6, .004) + bp(rng.normal(0, 1, n), 80, 900) * .006
    if kind == 'n16ir':  # 2026, sin luz: el viento por los lucernarios rotos, el agua que gotea, las palomas, el foco IR
        x = np.arange(n) / SR; sw = .55 + .45*np.sin(2*np.pi*.05*x + .7) * np.sin(2*np.pi*.13*x)
        wind = bp(rng.normal(0, 1, n), 150, 1100) * sw * .02 + bp(rng.normal(0, 1, n), 700, 900) * sw ** 3 * .02
        drip = np.zeros(n); i = int(SR * .3)
        while i < n - SR:
            m = int(SR * .2); y = np.arange(m) / SR; f = rng.uniform(900, 1300) * (1 + 1.2*np.minimum(y/.02, 1))
            _put(np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-y*70), drip, i, .02); i += int(SR * rng.uniform(1.2, 2.4))
        return brown(n) * .016 + wind + drip + _pigeons(n, .01) + _irhum(tt, .004)
    if kind == 'o16':  # la oficina de noche: el tubo, el reloj de pared, la máquina que se oye a través de la pared
        return brown(n) * .012 + _fluo(tt, .005) + _clock(tt, .007) + bp(_pump(n, tt, .03), 40, 320) + bp(rng.normal(0, 1, n), 100, 800) * .004
    if kind == 'ins16':  # la mesa con el flexo
        return (brown(n) * .016 + bp(rng.normal(0, 1, n), 120, 900) * .009 + np.sin(2*np.pi*100*tt) * .0025) * 2.2
    return np.zeros(n)

def _ring(n, parts, x):  # un golpe metálico: parciales inarmónicos que se apagan a ritmos distintos
    return sum(np.sin(2*np.pi*f*x + rng.uniform(0, 6)) * np.exp(-x*d) * a for f, d, a in parts)

def _sweep(f, n):
    return np.sin(2*np.pi*np.cumsum(f) / SR)

def _iv(Ip_fn, tau0, n):
    tau = tau0 + np.arange(n) / SR; return tau, Ip_fn(tau)

def _spray_I(tau):  # la misma fuerza del chorro que dibuja la imagen (sprayList): latidos a 1,55 Hz que se apagan
    pul = (.5 + .5*np.sin(2*np.pi*1.55*tau - np.pi/2)) ** 3; dec = np.exp(-tau/2.4)
    return np.where(tau >= .1, pul*dec + .12*np.exp(-tau/1.5), 0), np.where(tau >= .1, pul*dec, 0)

def _load(path):
    with wave.open(os.path.join(here, path)) as w:
        sr = w.getframerate(); ch = w.getnchannels(); y = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
    if ch == 2: y = y.reshape(-1, 2).mean(1)
    if sr != SR: y = np.interp(np.arange(int(len(y) * SR / sr)) * sr / SR, np.arange(len(y)), y)
    return y

def _ir(d, lo, hi, decay):  # respuesta de una sala: ruido que se apaga
    m = int(SR * d); y = np.arange(m) / SR; h = bp(rng.normal(0, 1, m), lo, hi) * np.exp(-y*decay); h[:int(SR*.012)] = 0; return h / np.sqrt((h**2).sum())

def _conv(x, h):
    L2 = len(x) + len(h); nf = 1 << (L2 - 1).bit_length(); return np.fft.irfft(np.fft.rfft(x, nf) * np.fft.rfft(h, nf), nf)[:L2]

def s16fx(ty, c, at, end):
    g = c.get('gain', 1.0) * c.get('v', 1.0); pan = c.get('pan', 0.0)
    if ty == 'k_pedal':  # el pedal de la cizalla: chasquido metálico, el muelle y el relé de la caja de mandos
        n = int(SR * .35); x = np.arange(n) / SR
        if c.get('rattle'):
            s = bp(rng.normal(0, 1, n), 1500, 7000) * np.exp(-x*500) + np.sin(2*np.pi*rng.uniform(280, 360)*x) * np.exp(-x*80) * .5
            add(s, at, g * .3, pan); return
        up = c.get('up'); s = bp(rng.normal(0, 1, n), 2000, 9000) * np.exp(-x*400) * (.6 if up else 1) + np.sin(2*np.pi*(300 if not up else 380)*x) * np.exp(-x*60) * .6
        s += np.sin(2*np.pi*(900 + 200*np.exp(-x*30))*x) * np.exp(-x*25) * .12
        if not up: i = int(.04 * SR); m = n - i; y = np.arange(m) / SR; s[i:] += bp(rng.normal(0, 1, m), 3000, 8000) * np.exp(-y*600) * .5 + np.sin(2*np.pi*150*y) * env(m, .0005, .02) * .3
        add(s, at, g * .42, pan)
    elif ty == 'k_cut':  # la cuchilla: la válvula, el aceite que empuja, el golpe (contra la chapa, contra la carne o en vacío) y la vibración de toda la máquina
        mode = c.get('mode', 'sheet'); pre = .16; n = int(SR * (pre + 3.0)); x = np.arange(n) / SR; s = np.zeros(n)
        s += np.sin(2*np.pi*(60 + 40*np.exp(-x*30))*x) * env(n, .001, .05) * .5  # la válvula
        k = np.clip(x / pre, 0, 1); s += bp(rng.normal(0, 1, n), 600, 5000) * k ** 2 * (x < pre) * .45  # la cuchilla baja
        i = int(pre * SR); m = n - i; y = np.arange(m) / SR
        hitv = np.tanh((np.sin(2*np.pi*(55 + 50*np.exp(-y*25))*y) * env(m, .001, .18) * 1.6 + bp(rng.normal(0, 1, m), 200, 4000) * np.exp(-y*40)) * 2.2) * .9
        ring = _ring(m, ((233, 2.2, .5), (391, 2.6, .45), (587, 3.2, .4), (811, 4, .35), (1187, 5, .3), (1663, 6.5, .22), (2290, 8, .15)), y) * .5
        if mode == 'sheet':
            s[i:] += hitv + ring * .9 + bp(rng.normal(0, 1, m), 1500, 9000) * np.exp(-y*90) * 1.0 + _sweep(2400 - 600*np.minimum(y/.06, 1), m) * np.exp(-y*30) * .2
        elif mode == 'empty':
            s[i:] += hitv * 1.1 + ring * 1.4 + _ring(m, ((2950, 9, .3), (3710, 12, .25), (4480, 14, .2)), y) * .6
        else:  # la carne: el crujido del hueso, el chapoteo y el golpe sordo
            s[i:] += hitv * .9 + ring * .7
            for d0 in rng.uniform(0, .045, 5):
                j = i + int(d0 * SR); mm = int(SR * .05); yy = np.arange(mm) / SR; s[j:j + mm] += bp(rng.normal(0, 1, mm), 800, 6000) * np.exp(-yy*300) * rng.uniform(.6, 1.2)
            gate = np.clip(bp(rng.normal(0, 1, m), 15, 45) * 3, 0, 1)
            s[i:] += bp(rng.normal(0, 1, m), 200, 1500) * (.4 + .6*gate) * np.exp(-y*12) * .9 + np.sin(2*np.pi*90*y) * env(m, .002, .06) * .7
            s[i:] += bp(rng.normal(0, 1, m), 1000, 7000) * np.exp(-y*10) * .35 * (.5 + .5*gate)
        add(np.tanh(s * 1.2), at - pre, g * .95, pan)
    elif ty == 'k_rise':  # la cuchilla sube: el motor cargado, el aceite que vuelve y el tope arriba
        d = max(.3, end - at); n = int(SR * (d + .5)); x = np.arange(n) / SR; k = np.clip(x / d, 0, 1)
        s = _sweep(380 + 160*k, n) * np.sin(np.pi*k) ** .5 * (x < d) * .12 + bp(rng.normal(0, 1, n), 1200, 6000) * (.3 + .7*(1 - k)) * (x < d) * .3
        s += bp(rng.normal(0, 1, n), 100, 600) * np.sin(np.pi*k) * (x < d) * .4
        i = int(d * SR); mm = n - i; y = np.arange(mm) / SR; s[i:] += np.tanh(np.sin(2*np.pi*(80 + 30*np.exp(-y*30))*y) * env(mm, .001, .06) * 2) * .5 + _ring(mm, ((520, 12, .2), (870, 15, .15)), y)
        add(s, at, g * .5, pan)
    elif ty == 'k_stall':  # se atasca: la cuchilla baja, choca con la chapa doblada, el motor gime forzado y vuelve
        d = max(.6, end - at); n = int(SR * (d + .6)); x = np.arange(n) / SR; s = np.zeros(n)
        s += np.sin(2*np.pi*(60 + 40*np.exp(-x*30))*x) * env(n, .001, .05) * .5 + bp(rng.normal(0, 1, n), 600, 5000) * np.clip(x/.25, 0, 1) ** 2 * (x < .25) * .4
        i = int(.25 * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += np.tanh(np.sin(2*np.pi*(70 + 40*np.exp(-y*30))*y) * env(m, .001, .1) * 2.5) * .7 + _ring(m, ((310, 4, .3), (540, 5, .25), (930, 7, .2), (1490, 9, .12)), y) * .6
        hold = (y < .5)
        s[i:] += bp(2 * ((np.cumsum(45 + 6*np.sin(2*np.pi*7*y)) / SR) % 1) - 1, 40, 900) * hold * np.minimum(1, y/.05) * .45  # el motor forzado
        s[i:] += bp(_sweep(300 + 120*np.minimum(y/.5, 1), m), 200, 2000) * (.3 + .7*np.abs(np.sin(2*np.pi*17*y)) ** 3) * hold * .25  # la chapa que gime
        j = int(.75 * SR); mm = n - j; yy = np.arange(mm) / SR; s[j:] += bp(rng.normal(0, 1, mm), 1500, 7000) * np.exp(-yy*4) * (yy < d - .75) * .35
        add(np.tanh(s * 1.3), at, g * .75, pan)
    elif ty == 'k_bend':  # el trozo de chapa que se levanta doblado: el ¡guau-guau! de la lámina
        n = int(SR * 1.0); x = np.arange(n) / SR
        s = np.sin(2*np.pi*np.cumsum(150 + 70*np.sin(2*np.pi*9*x)*np.exp(-x*3))/SR) * np.exp(-x*5) * .6 + bp(rng.normal(0, 1, n), 800, 4000) * np.exp(-x*20) * .3
        add(s, at, g * .45, pan)
    elif ty == 'k_clang':  # el trozo cortado cae en la chapa de detrás
        n = int(SR * 1.4); x = np.arange(n) / SR; s = np.zeros(n)
        for d0, a in ((0, 1), (.09, .4), (.15, .2)):
            i = int(d0 * SR); m = n - i; y = np.arange(m) / SR
            s[i:] += (_ring(m, ((420, 6, .5), (690, 8, .4), (1130, 10, .3), (1720, 13, .25), (2600, 16, .15)), y) + bp(rng.normal(0, 1, m), 1000, 8000) * np.exp(-y*120)) * a
        add(s, at, g * .5, pan)
    elif ty == 'k_scrape':  # la chapa que empujan por la mesa de acero
        d = max(.3, end - at); n = int(SR * d); x = np.arange(n) / SR; k = x / d
        s = bp(rng.normal(0, 1, n), 800, 5000) * (.6 + .4*np.abs(np.sin(2*np.pi*3*x))) * np.sin(np.pi*k) + np.sin(2*np.pi*(1700 + 80*np.sin(2*np.pi*.8*x))*x) * np.sin(np.pi*k) ** 3 * .05
        add(s, at, g * .22, pan)
    elif ty == 'k_guard':  # el protector de malla que levantan: la bisagra que chirría, la malla que vibra y el tope
        d = max(.3, end - at); n = int(SR * (d + .5)); x = np.arange(n) / SR; k = np.clip(x / d, 0, 1)
        s = bp(2 * ((np.cumsum(520 + 300*np.sin(np.pi*k)) / SR) % 1) - 1, 400, 4000) * (.2 + .8*np.abs(np.sin(2*np.pi*(11 + 6*k)*x)) ** 3) * np.sin(np.pi*k) * (x < d) * .35
        s += (rng.random(n) < 30 / SR * np.sin(np.pi*k) * (x < d)) * rng.uniform(.3, 1, n)
        i = int(d * SR); m = n - i; y = np.arange(m) / SR; s[i:] += np.tanh(np.sin(2*np.pi*(90 + 40*np.exp(-y*40))*y) * env(m, .001, .05) * 2) * .5 + _ring(m, ((760, 14, .2), (1240, 18, .15)), y)
        add(bp(s, 150, 7000), at, g * .5, pan)
    elif ty == 'k_spray':  # la sangre a chorros: el siseo de cada latido, el borbotón grave y la lluvia de gotas que cae
        d = max(.05, end - at); n = int(SR * d); tau0 = c.get('tau0', 0.0); tau = tau0 + np.arange(n) / SR
        I, P = _spray_I(tau); Id, _ = _spray_I(tau - .3)
        s = bp(rng.normal(0, 1, n), 1500, 8000) * I * .7 + bp(rng.normal(0, 1, n), 150, 1200) * P * .9
        imp = (rng.random(n) < np.clip(700 * Id / SR, 0, 1)) * rng.uniform(.2, 1, n); kern = np.exp(-np.arange(240) / SR * 700)
        s += bp(np.convolve(imp, kern)[:n], 1500, 7000) * 1.1
        imp2 = (rng.random(n) < np.clip(60 * Id / SR, 0, 1)) * rng.uniform(.4, 1, n); s += bp(np.convolve(imp2, np.exp(-np.arange(1200) / SR * 90))[:n], 300, 2500) * .9
        add(s, at, g * .5, pan)
    elif ty == 'k_splat':  # algo que cae en la sangre: la cabeza en la chapa (golpe hueco y chapoteo) o el cuerpo en el charco
        n = int(SR * .9); x = np.arange(n) / SR
        if c.get('big'):
            s = bp(rng.normal(0, 1, n), 150, 3000) * np.exp(-x*18) + np.sin(2*np.pi*70*x) * env(n, .002, .08) * .8
            imp = (rng.random(n) < 120 / SR * np.exp(-x*8) * (x > .03)) * rng.uniform(.3, 1, n); s += bp(np.convolve(imp, np.exp(-np.arange(300) / SR * 500))[:n], 1500, 7000) * 1.2
            add(s, at, g * .7, pan)
        else:
            s = np.sin(2*np.pi*(110 + 60*np.exp(-x*40))*x) * env(n, .001, .06) + _ring(n, ((640, 28, .25), (1050, 34, .18)), x) + bp(rng.normal(0, 1, n), 400, 4000) * np.exp(-x*35) * .8
            gate = np.clip(bp(rng.normal(0, 1, n), 20, 60) * 3, 0, 1); s += bp(rng.normal(0, 1, n), 200, 1200) * gate * np.exp(-x*14) * .5
            add(s, at, g * .6, pan)
    elif ty == 'k_thud':  # el cuerpo contra el suelo de hormigón
        w = c.get('w', 1.0); n = int(SR * .8); x = np.arange(n) / SR
        s = np.sin(2*np.pi*(65 + 40*np.exp(-x*30))*x) * env(n, .002, .09) * w + bp(rng.normal(0, 1, n), 100, 1500) * np.exp(-x*30) * .7
        add(np.tanh(s * 1.4), at, g * .6, pan); m = int(SR * .12); y = np.arange(m) / SR; add(bp(rng.normal(0, 1, m), 1500, 6000) * np.sin(np.pi*y/.12) * .2, at - .12, g * .5, pan)
    elif ty == 'k_slide':  # el mono que resbala por el canto de la bancada, las botas que chirrían
        d = max(.15, end - at); n = int(SR * d); x = np.arange(n) / SR; k = x / d
        s = bp(rng.normal(0, 1, n), 300, 3000) * (.5 + .5*np.clip(bp(rng.normal(0, 1, n), 2, 8) * 4, 0, 1)) * np.sin(np.pi*k) ** .7
        if c.get('wet'): s += bp(rng.normal(0, 1, n), 1500, 6000) * np.sin(np.pi*k) * .5
        for _ in range(2 if d > .5 else 0):
            i = int(rng.uniform(.1, .8) * n); m = int(SR * .08); y = np.arange(m) / SR; _put(_sweep(1400 + 300*y/.08, m) * np.sin(np.pi*y/.08) * .25, s, i)
        add(s, at, g * .35, pan)
    elif ty == 'k_twitch':  # un espasmo: la bota que roza el suelo mojado
        n = int(SR * .3); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 600, 5000) * np.exp(-x*25) + np.sin(2*np.pi*120*x) * env(n, .002, .02) * .4
        add(s, at, g * .3, pan)
    elif ty == 'k_slap':  # la mano que golpea la mesa de acero mojada
        n = int(SR * .4); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 800, 6000) * np.exp(-x*60) + np.sin(2*np.pi*180*x) * env(n, .001, .02) * .4 + bp(rng.normal(0, 1, n), 2000, 8000) * np.exp(-x*20) * .3
        add(s, at, g * .32, pan)
    elif ty == 'k_drip':  # un goterón: en el charco (plop) o sobre el metal (tic)
        n = int(SR * .25); x = np.arange(n) / SR
        if c.get('s') == 'metal': s = bp(rng.normal(0, 1, n), 2000, 9000) * np.exp(-x*400) + np.sin(2*np.pi*2800*x) * np.exp(-x*60) * .3
        else: s = _sweep(rng.uniform(800, 1000) * (1 + .8*np.minimum(x/.02, 1)), n) * np.exp(-x*60) + bp(rng.normal(0, 1, n), 1000, 6000) * np.exp(-x*300) * .5
        add(s, at, g * .3, pan)
    elif ty == 'k_stream':  # el hilo de sangre que cae del canto de la bancada al suelo
        d = max(.05, end - at); n = int(SR * d); tau = c.get('tau0', 0.0) + np.arange(n) / SR
        a = np.clip((tau - .9) / .5, 0, 1) * (.35 + .65*np.exp(-np.maximum(0, tau - 1.4) / 5))
        gate = np.clip(bp(rng.normal(0, 1, n), 8, 25) * 3 + .5, 0, 1)
        s = (bp(rng.normal(0, 1, n), 800, 5000) * (.5 + .5*gate) + bp(rng.normal(0, 1, n), 200, 700) * .3) * a
        add(s, at, g * .22, pan)
    elif ty == 'k_kneel':  # se tira de rodillas al suelo mojado
        n = int(SR * .7); x = np.arange(n) / SR
        s = np.sin(2*np.pi*(80 + 30*np.exp(-x*30))*x) * env(n, .002, .06) * .8 + bp(rng.normal(0, 1, n), 300, 5000) * np.exp(-x*22) * .7
        add(s, at, g * .5, pan)
    elif ty == 'k_cloth':  # roce de ropa de trabajo
        d = max(.2, end - at); n = int(SR * d); x = np.arange(n) / SR; k = x / d
        s = bp(rng.normal(0, 1, n), 1200, 6000) * (.5 + .5*np.sin(2*np.pi*2.5*x + 1)) * np.sin(np.pi*k) + bp(rng.normal(0, 1, n), 200, 900) * np.sin(np.pi*k) * .3
        add(s, at, g * .15, pan)
    elif ty == 'k_lid':  # un chasquido húmedo pequeñito (los párpados que se despegan)
        n = int(SR * .12); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 3000, 9000) * np.exp(-x*500) + _sweep(1800 + 900*np.minimum(x/.01, 1), n) * np.exp(-x*120) * .3
        add(s, at, g * .3, pan)
    elif ty == 'k_lips':  # los labios que se despegan
        n = int(SR * .2); x = np.arange(n) / SR; s = np.sin(2*np.pi*420*x) * np.exp(-x*70) * .4 + bp(rng.normal(0, 1, n), 1000, 5000) * np.exp(-x*120)
        add(s, at, g * .3, pan)
    elif ty == 'k_mop':  # una pasada de fregona con lejía sobre el hormigón
        d = max(.3, end - at); n = int(SR * d); x = np.arange(n) / SR; k = x / d
        s = bp(rng.normal(0, 1, n), 300, 4000) * np.sin(np.pi*k) ** .7 * (.7 + .3*np.sin(2*np.pi*7*x)) + bp(rng.normal(0, 1, n), 100, 600) * np.sin(np.pi*k) * .3
        add(s, at, g * .45, pan)
    elif ty == 'k_bucket':  # la fregona entra en el cubo
        n = int(SR * 1.0); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 300, 6000) * np.exp(-x*6) * .6 + _ring(n, ((610, 10, .2), (980, 14, .15)), x)
        add(s, at, g * .4, pan)
    elif ty == 'k_tape':  # el precinto de plástico: se estira, se parte de golpe y aletea
        n = int(SR * 1.0); x = np.arange(n) / SR; s = np.zeros(n); st = .25
        s += bp(2 * ((np.cumsum(300 + 600*np.minimum(x/st, 1)) / SR) % 1) - 1, 300, 4000) * (.2 + .8*np.abs(np.sin(2*np.pi*30*x)) ** 3) * (x < st) * np.minimum(1, x/st) * .4
        i = int(st * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += bp(rng.normal(0, 1, m), 1000, 9000) * np.exp(-y*200) * 1.2 + bp(rng.normal(0, 1, m), 400, 3000) * (np.sin(2*np.pi*25*y) > 0) * np.exp(-y*4) * .25
        add(s, at - st, g * .5, pan)
    elif ty == 'k_squelch':  # el silenciador del walkie que se abre (chasquido) o se cierra (la cola de ruido)
        if c.get('off'): n = int(SR * .3); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 300, 5000) * np.exp(-x*12) * .8
        else: n = int(SR * .08); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 500, 4000) * .7 + np.sin(2*np.pi*1200*x) * np.exp(-x*200) * .3
        add(s, at, g * .35, pan)
    elif ty == 'k_rx':  # el walkie recibiendo: estática de radio y chisporroteos
        d = max(.05, end - at); n = int(SR * d); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 400, 3500) * (.7 + .3*np.clip(bp(rng.normal(0, 1, n), 3, 12) * 4, -1, 1)) + np.sin(2*np.pi*100*x) * .1
        s += bp((rng.random(n) < 25 / SR) * rng.uniform(.5, 2, n), 800, 6000) * 6
        add(s, at, g * .2, pan)
    elif ty == 'k_vx':  # una voz de la escena: por el walkie, en la nave grande o en una sala
        y = _load(c['file']); p = c.get('pitch', 1.0)
        if p != 1.0: y = np.interp(np.arange(0, len(y) - 1, p), np.arange(len(y)), y)
        fx = c.get('fx', 'hall')
        if fx == 'radio':
            y = bp(y, 380, 2900); y = np.tanh(y * 5) / np.tanh(5); y = np.repeat(y[::3], 3)[:len(y)]; y = bp(y, 350, 3200)
            nz = bp(rng.normal(0, 1, len(y)), 400, 3500) * .08; y = y * .9 + nz
        else:
            y = bp(y, 180 if fx == 'hall' else 120, 5000 if fx == 'hall' else 7000)
            h = _ir(1.8, 150, 3500, 3.2) if fx == 'hall' else _ir(.5, 200, 5000, 10)
            wet = _conv(y, h); y = np.concatenate([y, np.zeros(len(wet) - len(y))]) * (.65 if fx == 'hall' else .85) + wet * (.55 if fx == 'hall' else .3) * np.abs(y).max() / (np.abs(wet).max() + 1e-9) * 1.4
        add(y / (np.abs(y).max() + 1e-9), at, g * c.get('lvl', .5), pan)
    elif ty == 'k_osd':  # el rótulo del grabador que se escribe letra a letra
        n = int(SR * .08); x = np.arange(n) / SR; s = np.sin(2*np.pi*1800*x) * np.exp(-x*90) * .5 + bp(rng.normal(0, 1, n), 2000, 8000) * np.exp(-x*400) * .4
        add(s, at, g * .4, pan)
    elif ty == 'k_watch':  # el cronómetro: el botón, el tic-tic de cinco por segundo y el botón otra vez
        d = max(.3, end - at); n = int(SR * (d + .3)); x = np.arange(n) / SR; s = np.zeros(n)
        for t0 in np.arange(.08, d, .2):
            i = int(t0 * SR); m = int(SR * .05); y = np.arange(m) / SR; s[i:i + m] += bp(rng.normal(0, 1, m), 2000, 9000) * np.exp(-y*800) + np.sin(2*np.pi*3300*y) * np.exp(-y*300) * .3
        for t0 in (0, d):
            i = int(t0 * SR); m = int(SR * .15); y = np.arange(m) / SR; s[i:i + m] += bp(rng.normal(0, 1, m), 1500, 7000) * np.exp(-y*250) * 1.5 + np.sin(2*np.pi*700*y) * np.exp(-y*80) * .5
        add(s, at, g * .3, pan)
