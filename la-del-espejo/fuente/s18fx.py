# Sonidos de «La del espejo» (s18): el baño de noche grabado con una videocámara (el motor de la cinta, la cisterna, el tic-tac del
# temporizador de cocina), el interruptor, la lamparita que parpadea y se apaga, el pitido del modo noche, los golpes en el cristal
# desde dentro (sordos, con el espejo vibrando), el timbre del temporizador, la puerta, el final de la cinta, los golpes en la
# pantalla del móvil y un zumbido grave cuando el espejo hace algo que no debe.
# (se carga dentro de audio_bl.py después de s17fx.py: usa SR, rng, bp, env, add, seg, brown, _put, _ticks, _irhum, _sweep, _room)
S18Z = ('b18on', 'b18lamp', 'b18ir', 'ph18')
S18FX = ('e_timer', 'e_ring', 'e_switch', 'e_lampoff', 'e_lampon', 'e_knock', 'e_stool', 'e_nightbeep', 'e_door', 'e_drone',
         'e_knockph', 'e_tapeend', 'e_smile')

def _cammotor(tt, amp):  # el mecanismo de la videocámara grabando: un zumbido fino con el tambor de cabezas
    return (np.sin(2*np.pi*150*tt) * .5 + np.sin(2*np.pi*300*tt) * .25 + np.sin(2*np.pi*1800*tt) * .06) * amp

def _cistern(n, amp):  # la cisterna que pierde un hilo de agua
    return bp(rng.normal(0, 1, n), 900, 4000) * amp * (1 + .3*np.sin(np.arange(n)/SR*2*np.pi*.23))

ZG18 = {'b18on': 3.6, 'b18lamp': 4.2, 'b18ir': 4.4, 'ph18': 2.4}
def s18zone(kind, n, tt): return _s18zone(kind, n, tt) * ZG18.get(kind, 1)
def _s18zone(kind, n, tt):
    if kind == 'b18on':  # el baño con la luz del techo: el plafón zumba un poco, la cisterna, el motor de la cámara
        return _room(n, .014) + _cistern(n, .003) + _cammotor(tt, .0016) + (np.sin(2*np.pi*100*tt) * .002)
    if kind == 'b18lamp':  # solo la lamparita: el filamento, la cisterna, la cámara, algún crujido de la casa
        return _room(n, .012) + _cistern(n, .0025) + _cammotor(tt, .0018) + _ticks(n, .08, .004, 300, 2500, 30) + np.sin(2*np.pi*50*tt) * .0012
    if kind == 'b18ir':  # a oscuras con el modo noche: más silencio, el foco de infrarrojos
        return _room(n, .011) + _cammotor(tt, .0018) + _irhum(tt, .003) + _cistern(n, .0015)
    if kind == 'ph18':  # la pantalla negra: casi nada, un zumbido muy bajo
        return brown(n) * .006 + np.sin(2*np.pi*60*tt) * .0012
    return np.zeros(n)

def s18fx(ty, c, at, end):
    g = c.get('gain', 1.0) * c.get('v', 1.0); pan = c.get('pan', 0.0)
    if ty == 'e_timer':  # el temporizador de cocina (de cuerda): tic-tac seco y rápido
        def f(x, n):
            s = np.zeros(n); i = 0; k = 0
            while i < n - 600:
                m = int(SR * .012); y = np.arange(m) / SR
                _put(bp(rng.normal(0, 1, m), 2500, 8000) * np.exp(-y*700) + np.sin(2*np.pi*(3100 if k % 2 else 2700)*y) * np.exp(-y*600) * .4, s, i, .8 + .2*rng.random())
                i += int(SR * .2); k += 1
            return s
        seg(at, end, f, g * .1, pan)
    elif ty == 'e_ring':  # el timbre del temporizador: martillo contra la campana, unos dos segundos
        n = int(SR * 2.6); x = np.arange(n) / SR; s = np.zeros(n); on = x < 2.0
        bell = (np.sin(2*np.pi*2350*x) + .6*np.sin(2*np.pi*3480*x) + .35*np.sin(2*np.pi*5210*x))
        rate = 22; ph = (x * rate) % 1; hit = np.exp(-ph*30) * on
        s = bell * (.35 + .65*hit) * (np.minimum(1, (2.4 - x)/.4).clip(0, 1)) + bp(rng.normal(0, 1, n), 2000, 7000) * hit * .3
        add(s, at, g * .09, pan)
    elif ty == 'e_switch':  # el interruptor de la luz (de tecla, años 90)
        n = int(SR * .15); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 1200, 6000) * np.exp(-x*260) + np.sin(2*np.pi*620*x) * np.exp(-x*140) * .5
        i = int(.012*SR); s[i:] += bp(rng.normal(0, 1, n - i), 2500, 8000) * np.exp(-x[:n-i]*500) * .5
        add(s, at, g * .45, pan)
    elif ty == 'e_lampoff':  # la lamparita parpadea (zumbido que se corta) y se funde: un «pic» y nada
        n = int(SR * .9); x = np.arange(n) / SR; fl = (rng.random(n // 400 + 1) > .4).repeat(400)[:n] * (x < .55)
        s = (np.sin(2*np.pi*100*x) + .5*np.sin(2*np.pi*200*x)) * fl * .5 + bp(rng.normal(0, 1, n), 2000, 7000) * fl * .2
        i = int(.58*SR); m = int(.12*SR); y = np.arange(m)/SR; s[i:i+m] += (np.sin(2*np.pi*4200*y) * np.exp(-y*90) + bp(rng.normal(0, 1, m), 3000, 9000)*np.exp(-y*200)) * .8
        add(s, at, g * .3, pan)
    elif ty == 'e_lampon':  # vuelve la corriente: un golpe eléctrico y el zumbido que entra
        n = int(SR * 1.0); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 80, 2000) * np.exp(-x*30) * .8 + (np.sin(2*np.pi*100*x) + .4*np.sin(2*np.pi*300*x)) * np.exp(-x*3) * .3
        add(s, at, g * .4, pan)
    elif ty == 'e_knock':  # un golpe en el cristal DESDE DENTRO: sordo, con el espejo que vibra contra la pared
        n = int(SR * 1.3); x = np.arange(n) / SR
        thud = np.sin(2*np.pi*(95 + 40*np.exp(-x*30))*x) * np.exp(-x*14) * 1.0 + bp(rng.normal(0, 1, n), 120, 900) * np.exp(-x*40) * .8
        glass = (np.sin(2*np.pi*1730*x) * .5 + np.sin(2*np.pi*2890*x) * .35 + np.sin(2*np.pi*4410*x) * .2) * np.exp(-x*9) * .25
        rattle = bp(rng.normal(0, 1, n), 1500, 6000) * np.exp(-x*12) * (1 + np.sin(2*np.pi*38*x)) * .12
        add(thud + glass + rattle, at, g * .95, pan)
    elif ty == 'e_stool':  # el taburete de madera que cruje
        n = int(SR * .5); x = np.arange(n) / SR
        f0 = rng.uniform(180, 260) * (1 + .4*x)
        s = bp(np.sign(np.sin(2*np.pi*np.cumsum(f0)/SR)) * (rng.random(n) > .3), 300, 3000) * np.sin(np.pi*x/.5) ** 2
        add(s, at, g * .12, pan)
    elif ty == 'e_nightbeep':  # el pitido del botón de modo noche y el relé del filtro de infrarrojos
        n = int(SR * .4); x = np.arange(n) / SR
        s = np.sin(2*np.pi*3800*x) * (x < .08) * .5 + bp(rng.normal(0, 1, n), 1500, 6000) * np.exp(-np.abs(x - .2)*300) * .7
        add(s, at, g * .2, pan)
    elif ty == 'e_door':  # el picaporte y la puerta que se abre despacio (bisagra)
        n = int(SR * 1.6); x = np.arange(n) / SR
        latch = bp(rng.normal(0, 1, n), 1500, 6000) * np.exp(-x*80) * .8 + np.sin(2*np.pi*900*x) * np.exp(-x*60) * .3
        f = 300 + 200*np.sin(np.pi*np.clip((x - .2)/1.2, 0, 1)); hinge = bp(np.sin(2*np.pi*np.cumsum(f)/SR) * (rng.random(n) > .5), 400, 3000) * np.clip((x - .2)/.2, 0, 1) * np.clip((1.5 - x)/.4, 0, 1) * .35
        add(latch + hinge, at, g * .3, pan)
    elif ty == 'e_drone':  # el zumbido grave del espejo: dos tonos que baten y suben (k0 → k1)
        k0, k1 = c.get('k0', .3), c.get('k1', 1.)
        def f(x, n):
            d = n / SR; k = k0 + (k1 - k0) * x / d
            return (np.sin(2*np.pi*55*x) + np.sin(2*np.pi*56.3*x) + .5*np.sin(2*np.pi*110.7*x) + bp(rng.normal(0, 1, n), 60, 300) * .5) * k * np.clip(x/.4, 0, 1)
        seg(at, end, f, g * .16, pan)
    elif ty == 'e_knockph':  # un golpe en el cristal del móvil, desde el otro lado: seco y cercano
        n = int(SR * .5); x = np.arange(n) / SR
        s = np.sin(2*np.pi*(160 + 120*np.exp(-x*50))*x) * np.exp(-x*22) + bp(rng.normal(0, 1, n), 800, 5000) * np.exp(-x*90) * .7 + np.sin(2*np.pi*2400*x) * np.exp(-x*40) * .15
        add(s, at, g * .9, pan)
    elif ty == 'e_tapeend':  # se acaba la cinta: el motor que frena, el clac del final y el siseo de la cinta vacía
        n = int(SR * 1.4); x = np.arange(n) / SR
        mot = np.sin(2*np.pi*np.cumsum(150*np.exp(-x*2.5))/SR) * np.exp(-x*2) * .4
        i = int(.35*SR); clac = np.zeros(n); m = n - i; y = np.arange(m)/SR; clac[i:] = bp(rng.normal(0, 1, m), 800, 6000) * np.exp(-y*120) + np.sin(2*np.pi*240*y) * np.exp(-y*60) * .5
        add(mot + clac, at, g * .5, pan)
    elif ty == 'e_smile':  # la sonrisa: un chasquido húmedo de labios y un tono agudo que se queda
        n = int(SR * 2.4); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 1800, 6000) * np.exp(-x*120) * .6 + (np.sin(2*np.pi*1320*x) + .5*np.sin(2*np.pi*1327*x)) * np.clip(x/.6, 0, 1) * np.exp(-np.maximum(0, x - 1.6)*4) * .12
        add(s, at, g * .6, pan)
