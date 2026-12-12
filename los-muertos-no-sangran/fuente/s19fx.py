# Sonidos de «Los muertos no sangran» (s19): la sala de autopsias de noche grabada por la cámara del techo (los fluorescentes,
# las cámaras frigoríficas, el desagüe), la camilla que entra por la puerta de vaivén, la bolsa de vinilo que se mueve, los
# gases, los guantes de látex, el capuchón del rotulador, el bisturí que abre la piel, la sangre que brota y corre, el latido
# (2004: el del motorista; 2026: el del celador, por dentro, ahogado), el llanto con la boca cerrada y el instrumental.
# (se carga dentro de audio_bl.py después de s18fx.py: usa SR, rng, bp, env, add, seg, brown, _put, _ticks, _sweep, _room, _fluo)
S19Z = ('m04', 'm26')
S19FX = ('f_heart', 'f_slice', 'f_blood', 'f_wheels', 'f_door', 'f_bag', 'f_gas', 'f_glove', 'f_clink', 'f_vhs', 'f_sob', 'f_cap')

def _fridge(n, tt, amp):  # las cámaras frigoríficas: el compresor grave que late y el ventilador
    x = np.arange(n) / SR
    return (np.sin(2*np.pi*49*tt) * .6 + np.sin(2*np.pi*98*tt) * .3 + bp(rng.normal(0, 1, n), 60, 260) * (.8 + .2*np.sin(2*np.pi*.4*x))) * amp

ZG19 = {'m04': 4.0, 'm26': 3.3}
def s19zone(kind, n, tt): return _s19zone(kind, n, tt) * ZG19.get(kind, 1)
def _s19zone(kind, n, tt):
    if kind == 'm04':  # 2004: los tubos, las cámaras, el desagüe que gotea y el motor de la cámara del techo
        drip = np.zeros(n); i = int(SR * .5)
        while i < n - SR:
            m = int(SR * .2); y = np.arange(m) / SR; f = rng.uniform(1000, 1400) * (1 + 1.1*np.minimum(y/.02, 1))
            _put(np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-y*80), drip, i, .006); i += int(SR * rng.uniform(1.6, 3.2))
        return _room(n, .012) + _fluo(tt, .0045) + _fridge(n, tt, .006) + drip + _ticks(n, .06, .003, 400, 3000, 30)
    if kind == 'm26':  # 2026: la sala nueva, más silenciosa: la climatización, las cámaras y un pitido digital muy fino
        return _room(n, .010) + bp(rng.normal(0, 1, n), 250, 2200) * .004 + _fridge(n, tt, .005) + np.sin(2*np.pi*15600*tt) * .0008
    return np.zeros(n)

def _lp(s, hi): return bp(s, 20, hi)

def s19fx(ty, c, at, end):
    g = c.get('gain', 1.0) * c.get('v', 1.0); pan = c.get('pan', 0.0)
    if ty == 'f_heart':  # un latido (pum-pum): muf = ahogado, como oído por dentro del cuerpo
        n = int(SR * .5); x = np.arange(n) / SR; s = np.zeros(n)
        for off, a in ((0, 1.0), (.15, .65)):
            i = int(off * SR); m = n - i; y = x[:m]
            s[i:] += (np.sin(2*np.pi*(44 + 26*np.exp(-y*30))*y) * env(m, .004, .07) + bp(rng.normal(0, 1, m), 30, 180) * np.exp(-y*35) * .5) * a
        if c.get('muf'): s = _lp(s, 140) * 1.4
        add(np.tanh(s * 1.3), at, g * .75, pan)
    elif ty == 'f_slice':  # el bisturí que abre la piel: crepitar húmedo, la piel que cede y un chasquido grave de vez en cuando
        k = c.get('k', 1.0)
        def f(x, n):
            imp = (rng.random(n) < 110 / SR) * rng.uniform(.2, 1, n); s = bp(np.convolve(imp, np.exp(-np.arange(300) / SR * 650))[:n], 1400, 7000) * 1.2
            lfo = .5 + .5*np.clip(bp(rng.normal(0, 1, n), 2, 9) * 5, -1, 1)
            s += bp(rng.normal(0, 1, n), 450, 2600) * lfo * .45 + bp(rng.normal(0, 1, n), 3500, 6000) * .08
            imp2 = (rng.random(n) < 7 / SR) * rng.uniform(.4, 1, n); s += bp(np.convolve(imp2, np.exp(-np.arange(1800) / SR * 60))[:n], 120, 700) * 1.1
            return s * np.clip(x / .08, 0, 1)
        seg(at, end, f, g * .3 * k, pan)
    elif ty == 'f_blood':  # la sangre que brota de la herida y corre por la piel y el acero: burbujeo y hilo (k0 → k1)
        k0, k1 = c.get('k0', .3), c.get('k1', 1.)
        def f(x, n):
            d = n / SR; k = k0 + (k1 - k0) * x / d; s = np.zeros(n); i = int(SR * rng.uniform(0, .1))
            while i < n - 2000:
                m = int(SR * .05); y = np.arange(m) / SR; f0 = rng.uniform(280, 700) * (1 + 1.5*np.minimum(y/.03, 1))
                _put(np.sin(2*np.pi*np.cumsum(f0)/SR) * np.exp(-y*90), s, i, rng.uniform(.3, 1) * (.2 + k[i])); i += int(SR * rng.uniform(.05, .2) / (.3 + k[i]))
            gate = np.clip(bp(rng.normal(0, 1, n), 6, 22) * 3 + .5, 0, 1)
            return s * .6 + bp(rng.normal(0, 1, n), 700, 4200) * gate * k * .35 + bp(rng.normal(0, 1, n), 150, 500) * k * .15
        seg(at, end, f, g * .3, pan)
    elif ty == 'f_wheels':  # la camilla por el suelo de baldosa: el rodar, las juntas, la carrocería que tiembla y una rueda que chirría
        def f(x, n):
            d = n / SR; s = bp(rng.normal(0, 1, n), 60, 420) * .7
            for t0 in np.arange(.1, d, .27):
                i = int(t0 * SR); m = int(SR * .06); y = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 200, 2500) * np.exp(-y*120), s, i, .6)
            s += bp(rng.normal(0, 1, n), 2000, 6000) * (.5 + .5*np.sin(2*np.pi*13*x)) * .12
            for t0 in (d*.3, d*.75):
                i = int(t0 * SR); m = int(SR * .25); y = np.arange(m) / SR; _put(_sweep(1900 + 300*np.sin(np.pi*y/.25), m) * np.sin(np.pi*y/.25) ** 2 * .12, s, i)
            return s * np.clip(np.minimum(x / .2, (d - x) / .3), 0, 1)
        seg(at, end, f, g * .5, pan)
    elif ty == 'f_door':  # la puerta de vaivén: el empujón y el golpe de las hojas; al cerrarse, las hojas que baten y se paran
        n = int(SR * 2.2); x = np.arange(n) / SR; s = np.zeros(n)
        hits = ((0, 1.0), (.55, .45), (.95, .22), (1.25, .1)) if c.get('close') else ((0, 1.0), (.35, .3))
        for off, a in hits:
            i = int(off * SR); m = n - i; y = x[:m]
            s[i:] += (np.sin(2*np.pi*(85 + 40*np.exp(-y*40))*y) * env(m, .002, .06) + bp(rng.normal(0, 1, m), 150, 2500) * np.exp(-y*45) * .6) * a
        hinge = bp(_sweep(500 + 260*np.sin(np.pi*np.clip(x/.8, 0, 1)), n) * (rng.random(n) > .5), 500, 3000) * np.clip(x/.1, 0, 1) * np.clip((.9 - x)/.3, 0, 1) * .25
        add(s + hinge, at, g * .45, pan)
    elif ty == 'f_bag':  # la bolsa de vinilo: el crujido del plástico grueso y el peso de dentro que se mueve (amp)
        a = c.get('amp', .06) / .06; d = max(.3, end - at); n = int(SR * d); x = np.arange(n) / SR; k = x / d
        cr = (rng.random(n) < 260 / SR) * rng.uniform(.2, 1, n); s = bp(np.convolve(cr, np.exp(-np.arange(200) / SR * 900))[:n], 1200, 7000) * 1.4
        s += bp(rng.normal(0, 1, n), 300, 1800) * .25
        s *= np.sin(np.pi*k) ** .8
        m = int(SR * .5); y = np.arange(m) / SR; th = np.sin(2*np.pi*(62 + 25*np.exp(-y*25))*y) * env(m, .01, .12) * .9 * a; _put(th, s, int(n * .3))
        add(s, at, g * .45 * min(1.5, .6 + .4*a), pan)
    elif ty == 'f_gas':  # los gases que salen del cuerpo al apretar la bolsa: un estertor húmedo y grave y un siseo
        n = int(SR * 1.3); x = np.arange(n) / SR; e = np.clip(x/.15, 0, 1) * np.clip((1.3 - x)/.6, 0, 1)
        fl = .5 + .5*np.sin(2*np.pi*(22 + 8*x)*x); s = bp(rng.normal(0, 1, n), 60, 380) * fl * 1.2 + bp(rng.normal(0, 1, n), 900, 4000) * .25 + bp(np.sign(np.sin(2*np.pi*(70 - 20*x)*x)), 80, 600) * fl * .3
        add(s * e, at, g * .5, pan)
    elif ty == 'f_glove':  # el guante de látex que se estira y restalla contra la muñeca
        n = int(SR * .5); x = np.arange(n) / SR; s = np.zeros(n)
        st = bp(_sweep(900 + 1400*np.clip(x/.25, 0, 1), n) * (rng.random(n) > .4), 800, 5000) * np.clip(x/.05, 0, 1) * (x < .26) * .15
        i = int(.27 * SR); m = n - i; y = np.arange(m) / SR
        s[i:] = bp(rng.normal(0, 1, m), 900, 7000) * np.exp(-y*160) + np.sin(2*np.pi*190*y) * np.exp(-y*80) * .5
        add(s + st, at, g * .4, pan)
    elif ty == 'f_clink':  # el instrumental: el acero contra la bandeja de acero (y el roce al cogerlo)
        n = int(SR * 1.2); x = np.arange(n) / SR
        s = sum(np.sin(2*np.pi*f*x + p) * np.exp(-x*d) * a for f, d, a, p in ((2930, 6, .5, 0), (4710, 9, .35, 1), (6820, 14, .25, 2), (1460, 5, .2, 3)))
        s = s * np.clip(x/.002, 0, 1) + bp(rng.normal(0, 1, n), 2000, 8000) * np.exp(-x*90) * .5
        if c.get('scrape'):
            m = int(SR * .3); y = np.arange(m) / SR; sc = bp(rng.normal(0, 1, m), 2500, 8000) * np.sin(np.pi*y/.3) * .3; s[:m] += sc
        add(s, at, g * .22, pan)
    elif ty == 'f_vhs':  # la cinta VHS que dejan en la mesa: el clac del plástico y la tapa que vibra
        n = int(SR * .4); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 500, 5000) * np.exp(-x*110) + np.sin(2*np.pi*880*x) * np.exp(-x*70) * .4 + np.sin(2*np.pi*190*x) * np.exp(-x*40) * .4
        add(s, at, g * .45, pan)
    elif ty == 'f_sob':  # el llanto con la boca cerrada: gemidos por la nariz, entrecortados (muf: aún más ahogado)
        def f(x, n):
            d = n / SR; s = np.zeros(n); t0 = rng.uniform(0, .3)
            while t0 < d - .4:
                L_ = rng.uniform(.18, .4); m = int(SR * L_); y = np.arange(m) / SR; f0 = rng.uniform(170, 230) * (1 - .15*y/L_) * (1 + .02*np.sin(2*np.pi*7*y))
                v = np.sign(np.sin(2*np.pi*np.cumsum(f0)/SR)) * .4 + rng.normal(0, .25, m)
                _put(bp(v, 150, 1100) * np.sin(np.pi*y/L_) ** 1.5, s, int(t0 * SR), rng.uniform(.5, 1))
                t0 += L_ + rng.uniform(.05, .35) + (.6 if rng.random() < .25 else 0)
            br = bp(rng.normal(0, 1, n), 300, 2500) * (.5 + .5*np.sin(2*np.pi*.35*x)) * .12
            out = s + br
            return _lp(out, 650) * 1.6 if c.get('muf') else out
        seg(at, end, f, g * .26, pan)
    elif ty == 'f_cap':  # el capuchón del rotulador: el «toc» al quitarlo
        n = int(SR * .15); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 1000, 6000) * np.exp(-x*300) + np.sin(2*np.pi*620*x) * np.exp(-x*120) * .5
        add(s, at, g * .35, pan)
