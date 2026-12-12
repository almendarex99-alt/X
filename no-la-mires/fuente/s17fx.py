# Sonidos de «No la mires» (s17): la sangre que brota de los poros (crepitar húmedo muy bajito), las gotas en la tela y en el
# parqué, la respiración de Marta (dormida, agitada), el mando a distancia, el vídeo (PLAY ya existe; aquí STOP), el audio de la
# cinta que suena por la tele, los pasos descalzos y pegajosos, la mano que golpea la cámara y se arrastra por el cristal, el
# servo del zoom de la cámara, la caja de cartón y el precinto, y los toques en el móvil.
# Ambientes: el dormitorio de noche con infrarrojos (1999 y 2026), el dormitorio de día, el salón con la tele encendida,
# el salón de día y la pantalla del móvil.
# (se carga dentro de audio_bl.py después de s16fx.py: usa SR, rng, bp, env, add, seg, brown, _put, _birds, _clock, _irhum,
#  _sweep, _ticks, _slap)
S17Z = ('b17ir', 'b17day', 's17tv', 's17day', 'b17ir26', 'ph17')
S17FX = ('m_drop', 'm_ooze', 'm_pant', 'm_remote', 'vcrstop', 'm_tapeaud', 'm_bare', 'm_lenshit', 'm_smear', 'm_zoom',
         'm_flap', 'm_packtape', 'm_tap', 'm_crt')

def _room(n, amp):  # tono de una habitación pequeña de noche: aire quieto y la nevera lejos
    return brown(n) * amp + bp(rng.normal(0, 1, n), 80, 400) * amp * .4

def _traffic(n, amp):  # algún coche que pasa lejos, por la calle mojada
    s = np.zeros(n)
    for k in range(int(n / SR / 9) + 1):
        i = int(rng.uniform(0, max(1, n - SR))); m = int(SR * rng.uniform(4, 7)); y = np.arange(m) / SR
        _put(bp(rng.normal(0, 1, m), 90, 1400) * np.sin(np.pi*y/(m/SR)) ** 2, s, i, amp * rng.uniform(.5, 1))
    return s

def _crtwhine(tt, amp):  # el pitido de línea del televisor de tubo
    return np.sin(2*np.pi*15625*tt) * amp + np.sin(2*np.pi*50*tt) * amp * 1.5 + np.sin(2*np.pi*100*tt) * amp * .8

ZG17 = {'b17ir': 4.2, 'b17day': 3.8, 's17tv': 3.4, 's17day': 3.4, 'b17ir26': 4.2, 'ph17': 2.2}
def s17zone(kind, n, tt): return _s17zone(kind, n, tt) * ZG17.get(kind, 1)
def _s17zone(kind, n, tt):
    if kind == 'b17ir':  # el dormitorio a las tres: casi nada, el foco IR de la cámara, la nevera al otro lado del pasillo, un coche
        return _room(n, .014) + _irhum(tt, .004) + _traffic(n, .006) + _ticks(n, .12, .006, 300, 2500, 30)
    if kind == 'b17ir26':  # 2026: lo mismo, más silencio; un zumbido más fino de cargador y la calle más lejos
        return _room(n, .012) + _irhum(tt, .003) + _traffic(n, .004) + np.sin(2*np.pi*8000*tt) * .0015
    if kind == 'b17day':  # el dormitorio de día: la calle, pájaros, una persiana que vibra
        return _room(n, .016) + _birds(n, .8, .004) + _traffic(n, .012) + bp(rng.normal(0, 1, n), 120, 1500) * .005
    if kind == 's17tv':  # el salón de noche: el televisor encendido (el pitido de línea), el vídeo que gira, la nevera
        return _room(n, .013) + _crtwhine(tt, .0025) + bp(rng.normal(0, 1, n), 60, 300) * .004 + _ticks(n, .1, .005, 300, 2500, 30)
    if kind == 's17day':  # el salón de día: la calle, los pájaros y alguien en el piso de arriba
        return _room(n, .016) + _birds(n, .7, .0035) + _traffic(n, .014)
    if kind == 'ph17':  # la pantalla del móvil: el cuarto de noche, casi nada
        return _room(n, .009)
    return np.zeros(n)

def s17fx(ty, c, at, end):
    g = c.get('gain', 1.0) * c.get('v', 1.0); pan = c.get('pan', 0.0)
    if ty == 'm_drop':  # una gota de sangre: en la tela (un golpecito sordo) o en el parqué (tic húmedo)
        n = int(SR * .22); x = np.arange(n) / SR
        if c.get('s') == 'cloth': s = bp(rng.normal(0, 1, n), 300, 2500) * np.exp(-x*160) + np.sin(2*np.pi*140*x) * np.exp(-x*90) * .4
        else: s = _sweep(rng.uniform(700, 950) * (1 + .7*np.minimum(x/.015, 1)), n) * np.exp(-x*75) * .8 + bp(rng.normal(0, 1, n), 1200, 7000) * np.exp(-x*350) * .6
        add(s, at, g * .3, pan)
    elif ty == 'm_ooze':  # la sangre que brota por los poros: un crepitar húmedo, muy bajito y muy cerca (sube de k0 a k1)
        k0, k1 = c.get('k0', 0.), c.get('k1', 1.)
        def f(x, n):
            d = n / SR; k = k0 + (k1 - k0) * x / d; s = np.zeros(n); i = 0
            while i < n - 400:
                kk = k[i]; m = int(SR * .03); y = np.arange(m) / SR
                _put(bp(rng.normal(0, 1, m), 1500, 7000) * np.exp(-y*rng.uniform(180, 400)) + np.sin(2*np.pi*rng.uniform(1800, 3200)*y) * np.exp(-y*250) * .3, s, i, rng.uniform(.3, 1) * (.3 + kk))
                i += int(SR * rng.uniform(.02, .09) / (.25 + kk))
            return s + bp(rng.normal(0, 1, n), 400, 2000) * (.2 + .8*np.clip(k, 0, 1.5)) * .08
        seg(at, end, f, g * .26, pan)
    elif ty == 'm_pant':  # la respiración agitada y temblona de Marta (per: segundos por respiración)
        per = c.get('per', 1.1)
        def f(x, n):
            ph = (x / per) % 1; inh = np.clip(np.sin(np.pi*ph/.45), 0, 1) * (ph < .45); exh = np.clip(np.sin(np.pi*(ph - .45)/.55), 0, 1) * (ph >= .45)
            tr = 1 + .35*np.sin(2*np.pi*11*x) * c.get('shake', .5)
            return (bp(rng.normal(0, 1, n), 700, 3200) * inh ** 1.5 * 1.1 + bp(rng.normal(0, 1, n), 250, 1600) * exh ** 1.5 * .9) * tr
        seg(at, end, f, g * .1, pan)
    elif ty == 'm_remote':  # una tecla del mando a distancia (goma y plástico)
        n = int(SR * .12); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 1500, 6000) * np.exp(-x*300) * .6 + np.sin(2*np.pi*rng.uniform(380, 450)*x) * np.exp(-x*120) * .5
        i = int(.07 * SR); m = n - i; y = np.arange(m) / SR; s[i:] += bp(rng.normal(0, 1, m), 2000, 7000) * np.exp(-y*500) * .35
        add(s, at, g * .32, pan)
    elif ty == 'vcrstop':  # STOP: la tecla del aparato, el freno de los carretes, las guías que sueltan la cinta y el motor que para
        n = int(SR * 1.1); x = np.arange(n) / SR; s = np.zeros(n)
        s += bp(rng.normal(0, 1, n), 1500, 7000) * np.exp(-x*400) * .6 + np.sin(2*np.pi*900*x) * np.exp(-x*160) * .2
        i = int(.05 * SR); m = int(.5 * SR); y = np.arange(m) / SR
        s[i:i + m] += (np.sin(2*np.pi*np.cumsum(300 - 200*y/.5)/SR) * .14 + bp(rng.normal(0, 1, m), 400, 3000) * .18) * (1 - y/.5)
        for d0 in (.3, .55):
            i = int(d0 * SR); m = 1600; y = np.arange(m) / SR; s[i:i + m] += (bp(rng.normal(0, 1, m), 1500, 7000) * np.exp(-y*300) + np.sin(2*np.pi*190*y) * np.exp(-y*90) * .4) * .55
        add(s, at, g * .45, pan)
    elif ty == 'm_tapeaud':  # lo que suena por el altavoz de la tele: el siseo de la cinta, su zumbido y el cuarto grabado
        def f(x, n):
            wow = 1 + .004*np.sin(2*np.pi*.7*x)
            s = bp(rng.normal(0, 1, n), 1500, 6500) * .5 + np.sin(2*np.pi*np.cumsum(np.full(n, 50.0) * wow)/SR) * .25 + bp(brown(n), 80, 700) * .6
            return bp(s, 180, 5000) * (1 + .1*np.sin(2*np.pi*25*x))
        seg(at, end, f, g * .07, pan)
    elif ty == 'm_bare':  # un paso descalzo en el parqué, con la planta pegajosa de sangre (se despega)
        n = int(SR * .35); x = np.arange(n) / SR
        s = np.sin(2*np.pi*85*x) * env(n, .003, .04) * .6 + bp(rng.normal(0, 1, n), 300, 2200) * np.exp(-x*60) * .5
        if c.get('wet'):
            i = int(rng.uniform(.12, .2) * SR); m = n - i; y = np.arange(m) / SR
            s[i:] += bp(rng.normal(0, 1, m), 1800, 8000) * np.exp(-y*120) * (rng.random(m) < .4) * .8 + _sweep(1400 + 800*np.minimum(y/.02, 1), m) * np.exp(-y*90) * .15
        add(s, at, g * .42, pan)
    elif ty == 'm_lenshit':  # la palma contra la cámara, pegada al micro: golpe sordo, la carcasa que vibra y el micro que satura
        n = int(SR * 1.2); x = np.arange(n) / SR
        s = np.tanh((np.sin(2*np.pi*(60 + 60*np.exp(-x*30))*x) * env(n, .001, .12) * 3 + bp(rng.normal(0, 1, n), 100, 3000) * np.exp(-x*25) * 1.5) * 2.5)
        s += _ring(n, ((410, 14, .3), (930, 18, .2), (1720, 25, .12)), x) + bp(rng.normal(0, 1, n), 2000, 8000) * np.exp(-x*40) * .4
        s += bp(rng.normal(0, 1, n), 60, 400) * (x > .1) * np.exp(-np.maximum(0, x - .1)*2.2) * .5  # la palma que se queda tapando el micro
        add(s, at, g * .95, pan)
    elif ty == 'm_smear':  # la mano que se arrastra hacia abajo por el cristal: chirrido de piel mojada y el roce
        d = max(.2, end - at)
        def f(x, n):
            k = x / d; fr = 900 + 500*np.sin(2*np.pi*1.3*x) + 300*rng.normal(0, 1, n).cumsum() / np.sqrt(np.arange(1, n + 1)) * .02
            sq = bp(2 * ((np.cumsum(fr) / SR) % 1) - 1, 700, 5000) * (.4 + .6*(np.sin(2*np.pi*17*x) > .2))
            return sq * .5 + bp(rng.normal(0, 1, n), 200, 2500) * .9 * (1 + .4*np.sin(2*np.pi*6*x)) + bp(rng.normal(0, 1, n), 60, 300) * (1 - k) * .8
        seg(at, end, f, g * .5, pan)
    elif ty == 'm_zoom':  # el servo del zoom de la cámara de vigilancia
        def f(x, n):
            d = n / SR; e = np.minimum(1, np.minimum(x / .06, (d - x) / .06)) ** 2
            return (np.sin(2*np.pi*np.cumsum(np.full(n, 620.0) + 40*np.sin(2*np.pi*3*x))/SR) * .3 + bp(rng.normal(0, 1, n), 2500, 7000) * .25 + np.sign(np.sin(2*np.pi*95*x)) * .05) * e
        seg(at, end, f, g * .07, c.get('pan', .35))
    elif ty == 'm_flap':  # una solapa de la caja de cartón que se dobla
        n = int(SR * .45); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 300, 3000) * np.sin(np.pi*x/.45) ** 2 * .6 + np.sin(2*np.pi*110*x) * env(n, .002, .05) * (x > .3) * .5
        add(s, at, g * .3, pan)
    elif ty == 'm_packtape':  # el precinto que se desenrolla sobre la caja: el chirrido rasposo
        def f(x, n):
            fr = 1300 + 400*np.sin(2*np.pi*2.1*x)
            return bp(2 * ((np.cumsum(fr * (1 + .5*rng.normal(0, 1, n) * .02)) / SR) % 1) - 1, 900, 8000) * (.5 + .5*(rng.random(n) < .5)) * .6 + bp(rng.normal(0, 1, n), 2000, 9000) * .5
        seg(at, end, f, g * .2, pan)
    elif ty == 'm_tap':  # un toque en la pantalla del móvil
        n = int(SR * .06); x = np.arange(n) / SR; add(bp(rng.normal(0, 1, n), 800, 5000) * np.exp(-x*300) + np.sin(2*np.pi*260*x) * np.exp(-x*150) * .3, at, g * .22, pan)
    elif ty == 'm_crt':  # el tubo del televisor que cambia de imagen (el chasquido estático y el zumbido que salta)
        n = int(SR * .6); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 2000, 9000) * np.exp(-x*80) * .5 + np.sin(2*np.pi*15625*x) * np.exp(-x*6) * .08 + np.sin(2*np.pi*(60 + 40*np.exp(-x*40))*x) * env(n, .001, .06) * .4
        add(s, at, g * .35, pan)
