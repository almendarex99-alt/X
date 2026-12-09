# Sonidos de «No le hagas fotos» (s14): la porcelana del cuello que rasca al girar, las articulaciones del muñeco, el terciopelo,
# la cerradura de latón de la vitrina, la puerta de cristal, los pasitos con zapatitos sobre la tarima, el cable que se tensa,
# la cámara que cae y se rompe contra el suelo; el flash del director. Ambientes: la sala del museo (noche con infrarrojos,
# con los focos, de día), la garita del vigilante (monitor de tubo, vídeo, reloj, lluvia de Asturias), la cámara caída y la mesa.
# (se carga dentro de audio_bl.py después de s13fx.py: usa SR, rng, bp, env, add, seg, brown, _put, _birds, _babble, _fridge, _cars, _slap, _rain, _clock)
S14Z = ('m14ir', 'm14lit', 'm14day', 'g14lamp', 'g14day', 'f14', 'ins14', 'mus14')
S14FX = ('w_porc', 'w_joint', 'w_fabric', 'w_lock', 'w_glassdoor', 'w_glasstap', 'w_hop', 'w_tstep', 'w_tug', 'w_camfall', 'w_scuff',
         'w_title', 'w_paperglass', 'w_box', 'w_buzz', 'w_crawl')
ZG14 = {'m14ir': 1.0, 'm14lit': 1.0, 'm14day': 1.0, 'g14lamp': 1.0, 'g14day': 1.0, 'f14': 1.0, 'ins14': 1.0, 'mus14': 1.0}

def _hvac(n, amp):  # el aire acondicionado del museo: retumbo grave y el soplido de las rejillas
    x = np.arange(n) / SR
    return (bp(rng.normal(0, 1, n), 35, 180) * .9 + bp(rng.normal(0, 1, n), 400, 2400) * .25 * (1 + .1*np.sin(2*np.pi*.07*x))) * amp

def _exit(tt, amp):  # el cartel de SALIDA: reactancia vieja que zumba
    return (np.sin(2*np.pi*100*tt) + .5*np.sin(2*np.pi*200*tt) + .25*np.sin(2*np.pi*300*tt)) * amp * (1 + .05*np.sin(2*np.pi*.3*tt))

def _bldg(n, amp):  # el edificio de noche: algún crujido de la madera y un chasquido de la estructura que se enfría
    s = np.zeros(n)
    for k in range(int(n / SR / 6) + 1):
        i = int(rng.uniform(0, max(1, n - SR))); m = int(SR * rng.uniform(.25, .6)); y = np.arange(m) / SR; d = m / SR
        f = rng.uniform(90, 160) + 40*np.sin(np.pi*y/d)
        _put(bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 150, 1500) * np.sin(np.pi*y/d) * (.4 + .6*np.abs(np.sin(2*np.pi*13*y)) ** 3), s, i, amp * rng.uniform(.3, 1))
    return s

def _drizzle(n, amp):  # el orbayu contra el lucernario / la ventana de la garita: siseo fino y alguna gota
    s = bp(rng.normal(0, 1, n), 1500, 7000) * .5 + bp(rng.normal(0, 1, n), 300, 1200) * .3
    for k in range(int(n / SR * 4)):
        i = int(rng.uniform(0, max(1, n - 3000))); m = 2400; y = np.arange(m) / SR
        _put(np.sin(2*np.pi*rng.uniform(1200, 2800)*y) * np.exp(-y*120), s, i, rng.uniform(.1, .5))
    return s * amp

def _crt(tt, amp):  # el monitor de tubo y el vídeo grabando: el pitido de 15 kHz, el zumbido y el motor del cabezal
    return (np.sin(2*np.pi*15625*tt) * .35 + (np.sin(2*np.pi*50*tt) + .5*np.sin(2*np.pi*100*tt)) * .5 + np.sin(2*np.pi*25*tt) * .3 + np.sin(2*np.pi*1500*tt) * .02) * amp

def s14zone(kind, n, tt): return _s14zone(kind, n, tt) * ZG14.get(kind, 1)
def _s14zone(kind, n, tt):
    base = brown(n) * .012 + bp(rng.normal(0, 1, n), 80, 700) * .006
    if kind == 'm14ir':  # la sala a las 3:10: el aire del museo, el cartel de salida, la estructura, el orbayu en el lucernario
        return base + _hvac(n, .03) + _exit(tt, .0028) + _bldg(n, .012) + _drizzle(n, .006)
    if kind == 'm14lit':  # con los focos encendidos: los transformadores de los halógenos zumban
        return base + _hvac(n, .03) + _exit(tt, .0025) + (np.sin(2*np.pi*100*tt) + .3*np.sin(2*np.pi*300*tt)) * .004 + _drizzle(n, .004)
    if kind == 'm14day':  # de día: el aire, pasos y voces lejos en otras salas, la calle
        return base * 1.2 + _hvac(n, .028) + bp(_babble(n, 3, 300, 1400), 250, 1200) * .006 + _cars(n, .15, .008) + _birds(n, .8, .004)
    if kind == 'g14lamp':  # la garita de noche: el monitor, el vídeo, el flexo, el reloj de pared y la lluvia en la ventana
        return base + _crt(tt, .006) + _clock(tt, .010) + (np.sin(2*np.pi*100*tt) * .003) + _drizzle(n, .012) + _cars(n, .05, .006)
    if kind == 'g14day':  # la garita por la mañana con la puerta abierta: el pasillo, voces, el monitor, el reloj
        return base * 1.2 + _crt(tt, .005) + _clock(tt, .008) + bp(_babble(n, 2, 300, 1500), 250, 1300) * .008 + _cars(n, .2, .008)
    if kind == 'f14':  # la cámara en el suelo: el tono de la sala desde abajo, y la cámara rota que chisporrotea
        x = np.arange(n) / SR
        return base * 1.3 + bp(_hvac(n, .03), 30, 400) + _exit(tt, .002) + bp(rng.normal(0, 1, n), 2500, 9000) * .004 * (np.sin(2*np.pi*.9*x) > .6)
    if kind == 'ins14':  # la mesa con el flexo
        return (brown(n) * .016 + bp(rng.normal(0, 1, n), 120, 900) * .009 + np.sin(2*np.pi*100*tt) * .0025) * 2.2
    if kind == 'mus14':  # un museo de día con visitantes: murmullo, pasos que resuenan
        return base * 1.3 + _hvac(n, .025) + bp(_babble(n, 6, 250, 1800), 250, 1800) * .012
    return np.zeros(n)

def _grind(n, d, rate, lo, hi, ring):  # porcelana contra porcelana: granos que rascan y un tintineo de cerámica
    x = np.arange(n) / SR; k = np.clip(x / d, 0, 1); vel = np.sin(np.pi*k) ** .8 * (x < d)
    s = bp(rng.normal(0, 1, n), lo, hi) * vel * (.35 + .65*np.abs(np.sin(2*np.pi*rate*x + 3*np.sin(2*np.pi*1.7*x))) ** 4)
    g = np.zeros(n)
    for j in range(int(d * rate * .6)):
        i = int(rng.uniform(0, d) * SR); m = 900; y = np.arange(m) / SR
        _put(np.sin(2*np.pi*rng.uniform(2200, 4200)*y) * np.exp(-y*ring), g, i, rng.uniform(.2, .7) * vel[min(i, n - 1)])
    return s + g * .5

def s14fx(ty, c, at, end):
    g = c.get('gain', 1.0); pan = c.get('pan', 0.0)
    if ty == 'w_porc':  # la cabeza de porcelana gira sobre el cuello: raspado a tirones
        d = max(.2, end - at); n = int(SR * (d + .3)); s = _grind(n, d, c.get('rate', 22), 900, 6500, 160) + bp(_grind(n, d, 9, 200, 900, 60), 150, 1000) * .6
        add(s, at, g * c.get('v', .3), pan)
    elif ty == 'w_joint':  # las articulaciones del muñeco: un crujido corto de pasta y madera y el roce de la ropa
        d = max(.15, end - at); n = int(SR * (d + .2)); x = np.arange(n) / SR; k = np.clip(x / d, 0, 1); f = c.get('f', 380) + 120*np.sin(np.pi*k)
        s = bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 300, 3500) * (.3 + .7*np.abs(np.sin(2*np.pi*(14 + 6*k)*x)) ** 3) * np.sin(np.pi*k) ** .7 * (x < d)
        s += bp(rng.normal(0, 1, n), 900, 6000) * np.sin(np.pi*k) * (x < d) * .3
        add(s, at, g * c.get('v', .25), pan)
    elif ty == 'w_fabric':  # el traje de terciopelo: roce
        d = max(.15, end - at); seg(at, at + d, lambda x, n: bp(rng.normal(0, 1, n), 700, 5000) * (.4 + .6*np.abs(np.sin(2*np.pi*4*x))) * np.sin(np.pi*x/(n/SR)), g * c.get('v', .12), pan)
    elif ty == 'w_lock':  # la cerradurita de latón: el pestillo que gira desde dentro (tres clics y el resbalón)
        n = int(SR * .45); x = np.arange(n) / SR; s = np.zeros(n)
        for dt, f, a in ((0, 3400, .6), (.07, 2800, .5), (.16, 3900, 1.0)):
            i = int(dt * SR); m = n - i; y = np.arange(m) / SR; s[i:] += (np.sin(2*np.pi*f*y) * np.exp(-y*90) * .6 + bp(rng.normal(0, 1, m), 2500, 10000) * np.exp(-y*400)) * a
        s += bp(rng.normal(0, 1, n), 1500, 6000) * (x > .08) * (x < .16) * .15
        add(s, at, g * c.get('v', .35), pan)
    elif ty == 'w_glassdoor':  # la puerta de cristal se abre: la bisagra chilla fino y el vidrio vibra en el marco; tope al final
        d = max(.3, end - at); n = int(SR * (d + 1.2)); x = np.arange(n) / SR; k = np.clip(x / d, 0, 1); f = 1100 + 500*np.sin(np.pi*k) + 80*np.sin(2*np.pi*3*x)
        s = bp(2 * ((np.cumsum(f) / SR) % 1) - 1, 800, 5000) * (.3 + .7*np.abs(np.sin(2*np.pi*(9 + 6*k)*x)) ** 3) * np.sin(np.pi*k) ** .6 * (x < d) * .5
        i = int(d * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += sum(np.sin(2*np.pi*f2*y) * np.exp(-y*dd) * a for f2, dd, a in ((1250, 7, .4), (2930, 10, .3), (4150, 14, .2))) + bp(rng.normal(0, 1, m), 1500, 9000) * np.exp(-y*60) * .4
        add(s, at, g * c.get('v', .35), pan)
    elif ty == 'w_glasstap':  # la manita contra el cristal
        n = int(SR * .9); x = np.arange(n) / SR
        s = sum(np.sin(2*np.pi*f2*x) * np.exp(-x*dd) * a for f2, dd, a in ((1310, 9, .35), (3020, 14, .25), (4400, 20, .15))) + _slap(n, 400, 3000, 90, 160, .3) * .5
        add(s, at, g * c.get('v', .3), pan)
    elif ty == 'w_hop':  # baja de un salto de la vitrina: golpe pequeño en la tarima, un clac de porcelana y la ropa
        n = int(SR * .8); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*(120 + 60*np.exp(-x*50))*x) * env(n, .001, .06) * 2) * .7 + bp(rng.normal(0, 1, n), 300, 3000) * np.exp(-x*50) * .5
        i = int(.012 * SR); m = 700; y = np.arange(m) / SR; s[i:i + m] += np.sin(2*np.pi*3300*y) * np.exp(-y*150) * .5
        s += bp(rng.normal(0, 1, n), 1000, 6000) * np.exp(-x*12) * .12
        add(s, at, g * c.get('v', .5), pan)
    elif ty == 'w_tstep':  # un pasito con zapatito de cuero sobre la tarima (o sobre el terciopelo, apagado)
        n = int(SR * .3); x = np.arange(n) / SR; deck = c.get('deck')
        s = bp(rng.normal(0, 1, n), 900 if not deck else 300, 5000 if not deck else 1500) * np.exp(-x*(110 if not deck else 60)) + np.sin(2*np.pi*(170 + 50*np.exp(-x*60))*x) * env(n, .001, .025) * .5
        if not deck and rng.uniform() < .35: s += bp(2 * ((np.cumsum(np.full(n, 140.0)) / SR) % 1) - 1, 150, 1200) * np.exp(-np.maximum(0, x - .03)*25) * (x > .03) * .15
        add(s, at, g * c.get('v', .3) * rng.uniform(.8, 1.1), pan)
    elif ty == 'w_tug':  # un tirón del cable: el plástico que se estira, el soporte que cruje y la carcasa que golpea
        n = int(SR * .9); x = np.arange(n) / SR; d = .22; k = np.clip(x / d, 0, 1)
        s = bp(2 * ((np.cumsum(600 + 900*k) / SR) % 1) - 1, 400, 4000) * np.sin(np.pi*k) * (x < d) * .35 + bp(rng.normal(0, 1, n), 200, 2000) * np.sin(np.pi*k) * (x < d) * .3
        i = int(.08 * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += np.tanh(np.sin(2*np.pi*(140 + 80*np.exp(-y*40))*y) * env(m, .001, .05) * 2) * .5 + sum(np.sin(2*np.pi*f2*y) * np.exp(-y*dd) * a for f2, dd, a in ((780, 18, .2), (1930, 25, .15)))
        add(s, at, g * c.get('v', .55), pan)
    elif ty == 'w_camfall':  # la cámara se suelta, cae dos metros y revienta contra el suelo; rebota y se le caen piezas
        d = max(.3, end - at); n = int(SR * (d + 2.2)); x = np.arange(n) / SR; s = np.zeros(n)
        m = int(.25 * SR); y = np.arange(m) / SR; s[:m] += np.tanh(bp(rng.normal(0, 1, m), 600, 8000) * np.exp(-y*30) * 3) * .6 + np.sin(2*np.pi*900*y) * np.exp(-y*40) * .3   # el soporte que salta
        k = np.clip(x / d, 0, 1); s += bp(rng.normal(0, 1, n), 300, 2500) * k ** 2 * (x < d) * .25   # el aire
        i = int(d * SR); m = n - i; y = np.arange(m) / SR
        s[i:] += np.tanh(np.sin(2*np.pi*(60 + 70*np.exp(-y*30))*y) * env(m, .001, .12) * 4) * .9 + np.tanh(bp(rng.normal(0, 1, m), 500, 9000) * np.exp(-y*25) * 4) * .7
        for dt, a in ((.22, .4), (.38, .2)):
            j = i + int(dt * SR); mm = n - j; yy = np.arange(mm) / SR; s[j:] += (np.sin(2*np.pi*(110 + 50*np.exp(-yy*60))*yy) * env(mm, .001, .05) + bp(rng.normal(0, 1, mm), 800, 6000) * np.exp(-yy*50)) * a
        for q in range(9):
            j = i + int(rng.uniform(.05, 1.4) * SR); _put(np.sin(2*np.pi*rng.uniform(2500, 6000)*np.arange(1200)/SR) * np.exp(-np.arange(1200)/SR*70), s, j, rng.uniform(.05, .2))
        add(s, at, g * c.get('v', 1.0), pan)
    elif ty == 'w_scuff':  # rodillas y manitas de porcelana contra la tarima, y el terciopelo que roza
        d = max(.2, end - at); n = int(SR * (d + .3)); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 500, 4000) * (.3 + .7*np.abs(np.sin(2*np.pi*2.5*x))) * (x < d) * .3
        for j in range(int(d * 3) + 1):
            i = int(rng.uniform(0, d) * SR); _put(_slap(int(SR * .2), 700, 5000, 120, 200, .3) + np.sin(2*np.pi*3100*np.arange(int(SR * .2))/SR) * np.exp(-np.arange(int(SR * .2))/SR*120) * .3, s, i, rng.uniform(.4, 1))
        add(s, at, g * c.get('v', .25), pan)
    elif ty == 'w_crawl':  # se acerca a gatas: arrastre suave y golpecitos rítmicos (mano, rodilla, mano...)
        d = max(.3, end - at); n = int(SR * (d + .3)); s = bp(rng.normal(0, 1, n), 400, 3000) * .12 * (np.arange(n) < d * SR)
        for j, u in enumerate(np.arange(0, d, .26)):
            _put(_slap(int(SR * .2), 600, 4500, 110, 180, .35) + np.sin(2*np.pi*(2900 if j % 2 else 3500)*np.arange(int(SR * .2))/SR) * np.exp(-np.arange(int(SR * .2))/SR*140) * .25, s, int(u * SR), .6 + .4*(j % 2))
        add(s, at, g * c.get('v', .3), pan)
    elif ty == 'w_title':  # la cartela: golpe grave, el zumbido de la cinta y un chasquido de cabezal
        n = int(SR * 3.2); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*np.cumsum(48*np.exp(-x*.6) + 22)/SR) * env(n, .004, 1.6) * 2.4) * .9 + bp(rng.normal(0, 1, n), 40, 200) * np.exp(-x*1.5) * .5
        s += sum(np.sin(2*np.pi*f2*x) * np.exp(-x*dd) * a for f2, dd, a in ((311, 1.2, .12), (622.5, 1.6, .07), (1244, 2.5, .04)))
        s += bp(rng.normal(0, 1, n), 1500, 9000) * np.exp(-x*30) * .5
        add(s, at, g * .8, pan)
    elif ty == 'w_paperglass':  # la carta que se deja encima del cristal: el papel que resbala y un toque seco
        n = int(SR * .7); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 1500, 9000) * np.minimum(1, x/.03) * np.exp(-x*8) * .5
        i = int(.25 * SR); m = n - i; y = np.arange(m) / SR; s[i:] += (np.sin(2*np.pi*1300*y) * np.exp(-y*25) * .15 + bp(rng.normal(0, 1, m), 600, 4000) * np.exp(-y*90) * .4)
        add(s, at, g * c.get('v', .3), pan)
    elif ty == 'w_box':  # la caja de cartón que se abre y el papel de seda que cruje
        d = max(.4, end - at); n = int(SR * (d + .4)); x = np.arange(n) / SR
        s = np.tanh(np.sin(2*np.pi*(90 + 40*np.exp(-x*30))*x) * env(n, .002, .08) * 2) * .4 + bp(rng.normal(0, 1, n), 500, 3000) * np.exp(-x*12) * .4
        cr = np.zeros(n)
        for j in range(int(d * 40)):
            i = int(rng.uniform(.05, d) * SR); _put(bp(rng.normal(0, 1, 600), 2500, 11000) * np.exp(-np.arange(600)/SR*300), cr, i, rng.uniform(.2, 1))
        add(s + cr * .5, at, g * c.get('v', .35), pan)
    elif ty == 'w_buzz':  # la cámara rota: chisporroteo eléctrico a ratos
        seg(at, end, lambda x, n: bp(np.sign(np.sin(2*np.pi*100*x)) * (rng.random(n) < .4), 800, 6000) * (np.sin(2*np.pi*1.3*x) > .3) * .6 + (np.sin(2*np.pi*50*x)) * .2, g * c.get('v', .05), pan)
