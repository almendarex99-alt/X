# Sonidos de «Siguen bailando» (s24): la verbena de un pueblo, grabada con una videocámara en agosto del 98.
# La orquesta (un pasodoble por los altavoces, con su eco en la plaza), la gente (charla, risas, aplausos, silbidos, petardos),
# los tacones de ella, su llanto, el corro, los instrumentos que caen, los pies de todos a la vez a las cuatro, el tío que baila
# con la cámara en la mano y jadea pegado al micro, los grabados de 1518 (un tamboril y una flauta lejos, una campana) y la
# última noche. Se carga dentro de audio_bl.py: usa SR, rng, bp, env, add, seg, norm, babble y _put.
S24Z = ('p24v', 'p24q', 'p24t', 'p24n', 'p24m')
S24FX = ('b_band', 'b_final', 'b_applause', 'b_laugh', 'b_whistle', 'b_heel', 'b_sob', 'b_shoe', 'b_scuffle', 'b_gasp', 'b_stomp',
         'b_pant', 'b_camstep', 'b_uncle', 'b_tap', 'b_drop', 'b_keyhold', 'b_crash', 'b_feet', 'b_medi', 'b_toll', 'b_turn', 'b_mass',
         'b_handle', 'b_play', 'b_petardo')

def _bab24(n, v, lo, hi): return norm(_babble(n, v, lo, hi))
def _hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def _mic(s, drive=2.0):  # el micro de la videocámara: sin graves ni agudos, y se satura con la música alta
    return np.tanh(bp(s, 110, 6800) * drive) / drive
def _echo(s, a=.24, b=.12):  # la plaza: el rebote en las fachadas
    y = s.copy(); d1 = int(.112 * SR); d2 = int(.29 * SR)
    y[d1:] += s[:-d1] * a; y[d2:] += bp(s, 80, 3000)[:-d2] * b
    return y

# ---------- la orquesta ----------
def _tone(f, d, kind):
    n = max(8, int(SR * d)); x = np.arange(n) / SR
    vib = 1 + (0 if kind in ('keys', 'bass') else .007) * np.sin(2*np.pi*5.4*x + 1) * np.clip((x - .1) / .15, 0, 1)
    ph = 2*np.pi*np.cumsum(f * vib) / SR; s = np.zeros(n)
    if kind == 'tpt':
        for k in range(1, 13):
            if f * k > 9000: break
            s += np.sin(k * ph) / k ** .9 * (1 if k < 3 else .65 + .35 * np.exp(-x * 6))
        a = np.clip(x / .02, 0, 1) * (1 + .35 * np.exp(-x * 30))
    elif kind == 'sax':
        for k in range(1, 12):
            if f * k > 8000: break
            s += np.sin(k * ph) / k * (1 if k % 2 else .5)
        s += bp(rng.normal(0, 1, n), 1200, 4000) * .07; a = np.clip(x / .035, 0, 1)
    elif kind == 'voc':
        saw = np.zeros(n)
        for k in range(1, 30):
            if f * k > 5500: break
            saw += np.sin(k * ph) / k
        s = bp(saw, 620, 960) + bp(saw, 1050, 1350) * .55 + bp(saw, 2500, 3100) * .22; a = np.clip(x / .06, 0, 1)
    elif kind == 'keys':  # el órgano de la orquesta de verbena
        s = np.sin(ph) + .6 * np.sin(2*ph) + .35 * np.sin(3*ph) + .25 * np.sin(4*ph) + .12 * np.sin(6*ph); a = np.clip(x / .006, 0, 1)
    else:  # bajo
        s = np.sin(ph) + .35 * np.sin(2*ph) + .1 * np.sin(3*ph); a = np.clip(x / .01, 0, 1) * np.exp(-x * 3)
    return s * a * np.clip((d - x) / .035, 0, 1)
def _kick(g=1.0):
    n = int(SR * .3); x = np.arange(n) / SR; return np.sin(2*np.pi*np.cumsum(48 + 90*np.exp(-x*30))/SR) * np.exp(-x*14) * g
_DR = {}
def _drums():
    if _DR: return _DR
    def sn():
        n = int(SR * .2); x = np.arange(n) / SR; return (bp(rng.normal(0, 1, n), 1500, 7500) * .8 + np.sin(2*np.pi*190*x) * .5) * np.exp(-x*22)
    def ht():
        n = int(SR * .07); x = np.arange(n) / SR; return bp(rng.normal(0, 1, n), 6000, 12000) * np.exp(-x*55)
    _DR['sn'] = [sn() for _ in range(4)]; _DR['ht'] = [ht() for _ in range(4)]; _DR['k'] = _kick(); return _DR
def _crash(d=2.2):
    n = int(SR * d); x = np.arange(n) / SR; return bp(rng.normal(0, 1, n), 3000, 12000) * np.exp(-x*2.0) * (1 + .3*np.sin(2*np.pi*7*x))
_PD = []
def _song():  # el pasodoble (inventado): 16 compases de 2/4 en la menor armónico, con la cadencia andaluza
    if _PD: return _PD[0]
    r = np.random.default_rng(1998)
    Am, Dm, E7, G, F = [57, 60, 64], [62, 65, 69], [64, 68, 71, 74], [55, 59, 62], [53, 57, 60]
    ch = [Am, Am, Dm, Dm, E7, E7, Am, Am, Dm, Am, G, F, E7, E7, Am, E7]
    pats = [[1.5, .5, 1, 1], [2, 1, 1], [1, 1, 2], [1.5, .5, 2], [1, 1, 1, 1]]
    mel = []; cur = 76
    for b, c in enumerate(ch):
        pat = [4] if b % 8 == 7 else pats[r.integers(0, len(pats))]; pos = 0
        tones = sorted(set(m + 12 * o for m in c for o in (0, 1, 2) if 64 <= m + 12 * o <= 84))
        for d in pat:
            if b % 8 == 7: tgt = min(tones, key=lambda m: abs(m - (69 if b < 8 else 71)))
            else:
                cand = [m for m in tones if 0 < abs(m - cur) <= 5] or tones; tgt = cand[r.integers(0, len(cand))]
            mel.append((b, pos, d, tgt)); cur = tgt; pos += d
    _PD.append((ch, mel)); return _PD[0]
def _band(at, end, beat0, bpm, stops=None, gain=1.0, pan=-.08):
    bt = 60 / bpm; bar = 2 * bt; n = int((end - at + 2.5) * SR); K = ('sing', 'sax', 'tpt', 'keys', 'drum', 'bass')
    st = {k: np.zeros(n) for k in K}; ch, mel = _song(); D = _drums()
    i0 = int(np.floor((at - beat0) / bar)) - 1; i1 = int(np.ceil((end - beat0) / bar)) + 1
    for i in range(i0, i1):
        o = beat0 + i * bar - at
        if o + bar < -.5: continue
        b = i % 16; c = ch[b]
        for (bb, p, d, m) in mel:
            if bb != b: continue
            ts = o + p * bt / 2; du = d * bt / 2
            if ts < 0: continue
            j = int(ts * SR); _put(_tone(_hz(m), du * .93, 'tpt'), st['tpt'], j, .3)
            ct = sorted(set(x + 12 * q for x in c for q in (0, 1, 2)))
            lo = max([x for x in ct if x <= m - 3] or [m - 4]); _put(_tone(_hz(lo), du * .93, 'sax'), st['sax'], j, .2)
            _put(_tone(_hz(m - 12), du * .98, 'voc'), st['sing'], j, .09)
        for q in range(2):  # el compás: bajo y bombo en la parte, órgano y charles a contratiempo
            tq = o + q * bt
            if tq >= 0:
                j = int(tq * SR); _put(_tone(_hz(c[0] - 24 + (7 if q else 0)), bt * .9, 'bass'), st['bass'], j, .32); _put(D['k'], st['drum'], j, .55 if q == 0 else .4)
                if q == 1: _put(D['sn'][i % 4], st['drum'], j, .22)
            ta = tq + bt / 2
            if ta >= 0:
                j = int(ta * SR); _put(D['ht'][(i + q) % 4], st['drum'], j, .18)
                for x in c[:3]: _put(_tone(_hz(x + 12 if x < 60 else x), bt * .32, 'keys'), st['keys'], j, .07)
        if b % 8 == 7:  # redoble al final de la frase
            for k in range(8):
                tq = o + bt + k * bt / 8
                if tq >= 0: _put(D['sn'][k % 4], st['drum'], int(tq * SR), .1 + .02 * k)
        if b % 8 == 0 and o >= 0: _put(_crash(1.6), st['drum'], int(o * SR), .2)
    if stops:
        for k, ts in stops.items():
            j = int((ts - at) * SR)
            if k in st and 0 <= j < n: f = min(int(.06 * SR), n - j); st[k][j:j + f] *= np.linspace(1, 0, f); st[k][j + f:] = 0
            if k == 'keys' and 0 <= j < n: st['bass'][j:] = 0
    s = sum(st.values()); s = _echo(_mic(s * 1.4, 2.2)); m = int((end - at) * SR); s = s[:m]
    f = min(int(.03 * SR), m); s[-f:] *= np.linspace(1, 0, f); add(s, at, gain * .55, pan)
def _final(at, g):  # «¡tachán!»: el acorde final de todos, con platillo
    D = _drums(); n = int(SR * 2.4); s = np.zeros(n)
    for k in range(6): _put(D['sn'][k % 4], s, int(k * .045 * SR), .12 + .03 * k)
    j = int(.27 * SR)
    for m, kd, gg in ((76, 'tpt', .3), (81, 'tpt', .22), (72, 'sax', .22), (69, 'voc', .08), (45, 'bass', .4)): _put(_tone(_hz(m), 1.5, kd), s, j, gg)
    for m in (57, 60, 64, 69): _put(_tone(_hz(m), 1.2, 'keys'), s, j, .08)
    _put(D['k'], s, j, .7); _put(_crash(2.0), s, j, .35)
    add(_echo(_mic(s * 1.4, 2.2)), at - .27, g * .55, -.08)

# ---------- la gente ----------
def _voice(f0, d, F, br=.15, gl=0.0):
    n = int(SR * d); x = np.arange(n) / SR; ph = 2*np.pi*np.cumsum(f0 * (1 + gl * x / max(d, .01)) * (1 + .02*np.sin(2*np.pi*5*x))) / SR
    src = np.zeros(n)
    for k in range(1, 40):
        if f0 * k > 5000: break
        src += np.sin(k * ph) / k
    src += rng.normal(0, 1, n) * br
    return sum(bp(src, fr * .85, fr * 1.15) * gg for fr, gg in F)
def _laugh(fem):
    f0 = rng.uniform(210, 280) if fem else rng.uniform(115, 165); k = int(rng.integers(4, 8)); per = rng.uniform(.15, .2)
    d = k * per + .25; v = _voice(f0, d, ((760, 1), (1220, .5), (2650, .2)), br=.35, gl=-.25); x = np.arange(len(v)) / SR
    e = np.zeros(len(v))
    for j in range(k):
        y = (x - j * per) / (per * .7); e += np.where((y > 0) & (y < 1), np.sin(np.pi * np.clip(y, 0, 1)) ** 1.5, 0) * (1 - j / (k + 1))
    return v * e
def _applause(d, N=45):
    n = int(SR * (d + .4)); s = np.zeros(n); C = []
    for j in range(10):
        m = int(SR * .02); y = np.arange(m) / SR; C.append(bp(rng.normal(0, 1, m), rng.uniform(700, 1200), rng.uniform(3500, 6000)) * np.exp(-y * rng.uniform(70, 120)))
    for p in range(N):
        a = rng.uniform(0, .35); b = d - rng.uniform(0, .6); rate = rng.uniform(3.8, 6.2); g = rng.uniform(.3, 1); t = a
        while t < b:
            _put(C[rng.integers(0, 10)], s, int(t * SR), g * (1 - .5 * max(0, (t - b + .5) / .5))); t += 1 / rate * rng.uniform(.9, 1.1)
    return s / np.sqrt(N)
def _whistle():
    n = int(SR * .9); x = np.arange(n) / SR; f = np.where(x < .28, 1900 + 900 * x / .28, 2000 + 1100 * np.sin(np.pi * np.clip((x - .36) / .5, 0, 1)))
    e = np.where(x < .28, np.sin(np.pi * x / .28), np.where(x > .36, np.sin(np.pi * np.clip((x - .36) / .5, 0, 1)) ** .6, 0))
    return (np.sin(2*np.pi*np.cumsum(f)/SR) + bp(rng.normal(0, 1, n), 1800, 3200) * .15) * e
_HL = []
def _heels():
    if _HL: return _HL
    for j in range(8):
        m = int(SR * .09); y = np.arange(m) / SR; f = rng.uniform(950, 1300)
        _HL.append(bp(rng.normal(0, 1, m), 1800, 7000) * np.exp(-y*180) + np.sin(2*np.pi*f*y) * np.exp(-y*130) * .45 + np.sin(2*np.pi*150*y) * np.exp(-y*60) * .35)
    return _HL
_FT = []
def _feet():  # una pisada: el golpe sordo y la suela en la piedra
    if _FT: return _FT
    for j in range(16):
        m = int(SR * .16); y = np.arange(m) / SR
        _FT.append(np.sin(2*np.pi*(52 + 40*rng.random())*y) * np.exp(-y*32) * .9 + bp(rng.normal(0, 1, m), 250, 2600) * np.exp(-y*70) * .55 + bp(rng.normal(0, 1, m), 2500, 7000) * np.exp(-y*95) * .12)
    return _FT
_ST = {}
def _stomp(N, var):  # N personas pisando a la vez (no del todo a la vez)
    key = (N, var)
    if key in _ST: return _ST[key]
    F = _feet(); r = np.random.default_rng(N * 31 + var); s = np.zeros(int(SR * .55))
    for j in range(N): _put(F[r.integers(0, 16)], s, int((abs(r.normal(0, .016)) + r.uniform(0, .008)) * SR), r.uniform(.45, 1))
    s /= np.sqrt(N); y = np.arange(len(s)) / SR; s += np.sin(2*np.pi*38*y) * np.exp(-y*16) * min(1.2, N / 60) * .6
    _ST[key] = s; return s
def _sob(d):  # ella llora: hipidos al coger aire y un llanto que tiembla
    n = int(SR * d); s = np.zeros(n); t = rng.uniform(0, .2)
    while t < d - .3:
        m = int(SR * .2); y = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 700, 3200) * np.sin(np.pi * y / .2) ** 2 * (1 + y * 4), s, int(t * SR), .5)
        if rng.random() < .5: _put(_voice(rng.uniform(420, 520), .12, ((600, 1), (1100, .5)), br=.4), s, int((t + .05) * SR), .45)
        t += .24; L = rng.uniform(.45, .9); v = _voice(rng.uniform(330, 400), L, ((520, 1), (980, .55), (2800, .18)), br=.3, gl=-.18)
        y = np.arange(len(v)) / SR; v *= np.sin(np.pi * y / L) ** .7 * (1 + .45 * np.sin(2*np.pi*7.5*y)); _put(v, s, int(t * SR), .55); t += L + rng.uniform(.15, .45)
    return s
def _pant(n, x, voices, per, amp, close=False):
    s = np.zeros(n)
    for j in range(voices):
        r = np.random.default_rng(900 + j); p = per * r.uniform(.94, 1.06); ph = (x / p + r.random()) % 1
        inh = np.sin(np.pi * np.clip(ph / .35, 0, 1)) ** 1.4 * (ph < .35); exh = np.sin(np.pi * np.clip((ph - .42) / .5, 0, 1)) ** 1.2 * (ph >= .42)
        s += bp(rng.normal(0, 1, n), 300 if not close else 120, 2400) * (inh * .5 + exh) * r.uniform(.5, 1)
    return s * amp / np.sqrt(voices)

# ---------- ambientes ----------
def _crick(n, tt, amp, cnt=6):  # grillos de agosto
    s = np.zeros(n)
    for j in range(cnt):
        r = np.random.default_rng(700 + j); f = r.uniform(4200, 5300); per = r.uniform(.42, .65); ph0 = r.random(); ch = (tt / per + ph0) % 1
        s += np.sin(2*np.pi*f*tt) * (ch < .15) * np.sin(np.pi * ((ch * per * 32) % 1)) ** 2 * r.uniform(.35, 1) * (.6 + .4*np.sin(2*np.pi*r.uniform(.02, .06)*tt + j))
    return s * amp
def _ccam(n, tt, amp):  # la videocámara: el siseo de la cinta y el motor del tambor
    return bp(rng.normal(0, 1, n), 2500, 9000) * amp + sum(np.sin(2*np.pi*25*k*tt) * .05 / k for k in (1, 2, 3, 4)) * amp * 6 + np.sin(2*np.pi*6250*tt) * amp * .06
def _dog(n, amp):
    s = np.zeros(n); t = rng.uniform(1, 6)
    while t < n / SR - 1:
        for k in range(int(rng.integers(1, 4))): _put(_voice(rng.uniform(380, 520), .13, ((900, 1), (1700, .4)), br=.6, gl=-.3) * np.hanning(int(SR * .13)), s, int((t + k * .32) * SR), 1)
        t += rng.uniform(7, 16)
    return bp(s, 300, 2200) * amp
def _clinks(n, rate, amp):
    s = np.zeros(n); k = int(n / SR * rate)
    for j in range(k):
        m = int(SR * .25); y = np.arange(m) / SR; f = rng.uniform(2400, 4800)
        _put((np.sin(2*np.pi*f*y) + .5*np.sin(2*np.pi*f*2.7*y)) * np.exp(-y*28), s, int(rng.uniform(0, n)), rng.uniform(.2, 1))
    return s * amp
def _feetbed(n, rate, amp):  # muchos pies sueltos que bailan, arrastran y golpean
    F = _feet(); s = np.zeros(n + int(SR * .2)); k = int(n / SR * rate)
    for j in range(k): _put(F[rng.integers(0, 16)], s, int(rng.uniform(0, n)), rng.uniform(.15, 1))
    for j in range(int(n / SR * rate * .15)):
        m = int(SR * rng.uniform(.12, .3)); y = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 400, 3200) * np.sin(np.pi * y / y[-1]), s, int(rng.uniform(0, n)), rng.uniform(.1, .35))
    return s[:n] * amp
ZG24 = {'p24v': 6.0, 'p24q': 6.0, 'p24t': 6.0, 'p24n': 6.0, 'p24m': 6.0}
def s24zone(kind, n, tt): return _s24zone(kind, n, tt) * ZG24.get(kind, 1)
def _s24zone(kind, n, tt):
    if kind == 'p24v':  # la verbena: mucha gente hablando, vasos, algún petardo lejos, grillos y la cámara
        return bp(_bab24(n, 16, 250, 3000), 200, 3500) * .006 + _bab24(n, 8, 300, 2400) * .0028 + _clinks(n, 2.2, .0016) + _crick(n, tt, .0004) + _ccam(n, tt, .0009)
    if kind == 'p24q':  # después de la música: un murmullo, grillos, un perro, la cámara
        return _bab24(n, 7, 250, 2600) * .004 + _crick(n, tt, .0011) + _dog(n, .0009) + _ccam(n, tt, .001) + np.sin(2*np.pi*100*tt) * .00025
    if kind == 'p24t':  # a las tres: pies por todas partes, jadeos, casi nadie habla
        x = tt - tt[0]
        return _bab24(n, 5, 250, 2400) * .0012 + _feetbed(n, 70, .0035) + _pant(n, x, 14, 1.0, .0018) + _crick(n, tt, .0008) + _ccam(n, tt, .001)
    if kind == 'p24n':  # a las cuatro: grillos, un perro lejos y la cámara; nada de voces
        return _crick(n, tt, .0016) + _dog(n, .0007) + _ccam(n, tt, .0011) + np.sin(2*np.pi*100*tt) * .0002
    if kind == 'p24m':  # la noche siguiente: grillos, la cámara y mucha gente respirando
        x = tt - tt[0]
        return _crick(n, tt, .0013) + _ccam(n, tt, .0011) + _pant(n, x, 20, 2 * 60 / 104, .0022)
    return np.zeros(n)

# ---------- 1518: tamboril y flauta, lejos ----------
def _medi(d, bpm=100):
    n = int(SR * (d + 1)); s = np.zeros(n); bt = 60 / bpm; t = 0.0; i = 0
    tune = [74, 76, 77, 76, 74, 72, 74, 69, 74, 76, 77, 79, 77, 76, 74, 74]
    while t < d:
        m = int(SR * .25); y = np.arange(m) / SR
        tab = np.sin(2*np.pi*175*y) * np.exp(-y*16) + bp(rng.normal(0, 1, m), 900, 4500) * np.exp(-y*22) * .5
        _put(tab, s, int(t * SR), .6 if i % 3 == 0 else .3)
        if i % 3 != 1:
            L = bt * (2 if i % 3 == 0 else 1) * .95; f = _hz(tune[(i // 3 * 2 + (i % 3 == 2)) % 16] + 12)
            m2 = int(SR * L); y2 = np.arange(m2) / SR; ph = 2*np.pi*np.cumsum(f * (1 + .006*np.sin(2*np.pi*5*y2))) / SR
            p = (np.sin(ph) + .15*np.sin(2*ph)) * np.clip(y2 / .03, 0, 1) * np.clip((L - y2) / .05, 0, 1) + bp(rng.normal(0, 1, m2), 1500, 5000) * .05
            _put(p, s, int(t * SR), .22)
        t += bt; i += 1
    return bp(s, 250, 3800)
def _toll(f=196.0, d=7.0):
    n = int(SR * d); x = np.arange(n) / SR; s = np.zeros(n)
    for mu, dc, a in ((.5, 5, .6), (1, 4, 1), (1.19, 3.5, .5), (1.5, 3, .4), (2, 2.5, .45), (2.52, 2, .25), (3.01, 1.6, .2), (4.07, 1.2, .12)):
        s += np.sin(2*np.pi*f*mu*x + rng.uniform(0, 6)) * np.exp(-x / dc) * a
    return s * np.clip(x / .004, 0, 1)

def s24fx(ty, c, at, end):
    g = c.get('gain', 1.0); pan = c.get('pan', 0.0); dz = c.get('dz', 8.0); dist = 1 / (1 + max(0, dz - 2) / 4)
    if ty == 'b_band':
        st = c.get('stops'); _band(at, end, c.get('beat0', at), c.get('bpm', 118), stops=st, gain=g, pan=pan)
    elif ty == 'b_final': _final(at, g)
    elif ty == 'b_applause':
        s = _applause(end - at, c.get('n', 45)); add(_echo(bp(s, 400, 7000)), at, g * .5, pan)
    elif ty == 'b_laugh':
        s = np.zeros(int(SR * 2.2))
        for j in range(int(c.get('n', 3))): _put(_laugh(rng.random() < .55), s, int(rng.uniform(0, .5) * SR), rng.uniform(.5, 1))
        add(_echo(bp(s, 250, 4000)), at, g * .3 * dist, pan)
    elif ty == 'b_whistle': add(_echo(_whistle()), at, g * .12, pan)
    elif ty == 'b_heel':
        H = _heels(); s = H[rng.integers(0, len(H))] * rng.uniform(.8, 1.1)
        if c.get('scuff'): m = int(SR * .14); y = np.arange(m) / SR; s = np.concatenate([s, np.zeros(m)]); s[:m] += bp(rng.normal(0, 1, m), 600, 4000) * np.sin(np.pi * y / y[-1]) * .25
        add(_echo(bp(s, 200, 9000 - 400 * min(dz, 12))), at + rng.uniform(-.008, .008), g * 1.2 * dist, pan)
    elif ty == 'b_sob': add(bp(_sob(end - at), 250, 4200), at, g * .42 * dist, pan)
    elif ty == 'b_shoe':
        F = _feet(); per = c.get('per', .5); k = 0.0
        while at + k < end: add(_echo(F[rng.integers(0, 16)]), at + k, g * .5 * dist * rng.uniform(.8, 1.1), pan); k += per * rng.uniform(.93, 1.07)
    elif ty == 'b_scuffle':  # forcejean: suelas que resbalan, ropa, él gruñe
        def f(x, n):
            s = bp(rng.normal(0, 1, n), 500, 4000) * (.4 + .6*np.abs(np.sin(2*np.pi*1.6*x))) * .35 + bp(rng.normal(0, 1, n), 1500, 6000) * .12
            t = rng.uniform(.1, .4)
            while t < n / SR - .3:
                _put(_voice(rng.uniform(95, 125), .28, ((450, 1), (900, .5)), br=.5, gl=-.2) * np.hanning(int(SR * .28)), s, int(t * SR), .6); t += rng.uniform(.5, 1.0)
            return s
        seg(at, end, f, g * .45 * dist, pan)
    elif ty == 'b_gasp':  # «¡oh!» de mucha gente
        n = int(SR * 1.3); s = np.zeros(n)
        for j in range(18):
            v = _voice(rng.uniform(120, 290), .9, ((520, 1), (880, .6), (2500, .15)), br=.35, gl=-.1); y = np.arange(len(v)) / SR
            _put(v * np.clip(y / .08, 0, 1) * np.exp(-y * 3), s, int(rng.uniform(0, .18) * SR), rng.uniform(.5, 1))
        add(_echo(bp(s, 200, 3800)), at, g * .3, pan)
    elif ty == 'b_stomp':  # todos a la vez
        N = int(c.get('n', 40)); s = _stomp(N, int(rng.integers(0, 5))).copy()
        if c.get('room'):  # en tu casa: amortiguado, como si fuera en el piso de arriba
            add(bp(s, 30, 380) * 1.8, at, g * .55, 0); return
        far = c.get('far', 0.0); s = bp(s, 35, 7000 - 4500 * far)
        add(s, at, g * .62 * (1 - .45 * far), pan); add(bp(s, 60, 2600), at + .112, g * .17 * (1 - .3 * far), pan * .5); add(bp(s, 60, 1500), at + .29, g * .09, -pan * .5)
    elif ty == 'b_pant':
        seg(at, end, lambda x, n: _pant(n, x, int(c.get('n', 12)), c.get('per', 2 * 60 / 104), 1.0, c.get('close', 0)), g * .14, pan)
    elif ty == 'b_camstep':  # el tío pisa con ellos: la cámara da un golpe, la correa, la suela pegada al micro
        F = _feet(); n = int(SR * .35); y = np.arange(n) / SR; s = np.zeros(n)
        _put(F[rng.integers(0, 16)], s, 0, .9); s += np.sin(2*np.pi*(70 + 30*np.exp(-y*30))*y) * np.exp(-y*20) * .9 + bp(rng.normal(0, 1, n), 900, 3200) * np.exp(-y*40) * .25
        for k in range(3):
            m = int(SR * .03); z = np.arange(m) / SR; _put(np.sin(2*np.pi*rng.uniform(3000, 5200)*z) * np.exp(-z*150) * .3, s, int(rng.uniform(.02, .12) * SR), 1)
        add(np.tanh(s * 1.5), at, g * .75, pan)
    elif ty == 'b_uncle':  # el tío jadea pegado al micro, cada vez más ahogado
        per = c.get('per', .577 * 2)
        def f(x, n):
            ph = (x / per) % 1; inh = np.sin(np.pi * np.clip(ph / .3, 0, 1)) ** 1.5 * (ph < .3); exh = np.sin(np.pi * np.clip((ph - .36) / .55, 0, 1)) ** 1.2 * (ph >= .36)
            s = bp(rng.normal(0, 1, n), 120, 2600) * (inh * .6 + exh) + np.sin(2*np.pi*930*x) * inh * .05
            vo = np.zeros(n); t = per * .4
            while t < n / SR - .5: _put(_voice(rng.uniform(100, 125), .4, ((420, 1), (820, .5)), br=.6, gl=-.15) * np.hanning(int(SR * .4)), vo, int(t * SR), .5); t += per * rng.integers(2, 4)
            return s + vo
        seg(at, end, f, g * .5, pan)
    elif ty == 'b_tap':
        H = _heels(); s = bp(H[rng.integers(0, len(H))], 150, 3500); add(s, at, g * .3 * dist, pan)
    elif ty == 'b_drop':  # un instrumento contra la tarima
        kd = c.get('kind', 'sax'); n = int(SR * 1.4); y = np.arange(n) / SR; s = np.sin(2*np.pi*110*y) * np.exp(-y*18) * .7 + bp(rng.normal(0, 1, n), 200, 2500) * np.exp(-y*30) * .5
        P = (1210, 1870, 2650, 3900) if kd == 'sax' else (880, 1450, 2310, 3400) if kd == 'tpt' else ()
        for k, f in enumerate(P): s += np.sin(2*np.pi*f*y + k) * np.exp(-y*(5 + 3*k)) * (.35 / (1 + k * .3))
        if kd == 'sax':
            for k in range(6): m = int(SR * .02); z = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 2000, 8000) * np.exp(-z*200), s, int((.03 + k * rng.uniform(.03, .07)) * SR), .5)
        if kd == 'stick':
            s = np.zeros(n)
            for k, (tq, gg) in enumerate(((0, 1), (.13, .6), (.22, .4), (.28, .25))): m = int(SR * .05); z = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 800, 3500) * np.exp(-z*120) + np.sin(2*np.pi*1400*z) * np.exp(-z*90) * .4, s, int(tq * SR), gg)
        add(_echo(bp(s, 90, 8000)), at, g * .45 * dist, pan)
    elif ty == 'b_keyhold':  # el teclista se va y deja una tecla pisada
        d = end - at; s = sum(_tone(_hz(m), d + .1, 'keys') * gg for m, gg in ((57, .6), (64, .5), (69, .5), (70, .35)))
        x = np.arange(len(s)) / SR; s *= (1 + .25*np.sin(2*np.pi*6*x)) * np.clip(x / .05, 0, 1)
        add(_echo(_mic(s * .35, 2.0))[: int(d * SR)], at, g * .55, pan)
    elif ty == 'b_crash': add(_echo(_mic(_crash(c.get('d', 2.6)) * .5, 2.0)), at, g * .5, pan)
    elif ty == 'b_feet': seg(at, end, lambda x, n: _feetbed(n, c.get('rate', 70), 1.0), g * .3 * dist, pan)
    elif ty == 'b_medi':
        s = _medi(end - at)[: int((end - at) * SR)]; x = np.arange(len(s)) / SR; s *= np.minimum(1, np.minimum(x / .8, (x[-1] - x) / .4))
        y = s.copy()
        for dl, gg in ((.09, .4), (.21, .3), (.37, .22), (.6, .14)): k = int(dl * SR); y[k:] += s[:-k] * gg
        add(y, at, g * .2, pan)
    elif ty == 'b_toll': add(bp(_toll(c.get('f', 196.0)), 100, 4500), at, g * .22, pan)
    elif ty == 'b_turn':  # todos se giran hacia la cámara: arrastran los pies, la ropa, y cogen aire a la vez
        d = end - at; n = int(SR * (d + 1.2)); x = np.arange(n) / SR; s = np.zeros(n); F = _feet()
        for j in range(70): _put(bp(F[rng.integers(0, 16)], 150, 4000), s, int(rng.uniform(0, d) * SR), rng.uniform(.1, .5))
        for j in range(50): m = int(SR * rng.uniform(.15, .35)); y = np.arange(m) / SR; _put(bp(rng.normal(0, 1, m), 500, 4000) * np.sin(np.pi * y / y[-1]), s, int(rng.uniform(0, d) * SR), rng.uniform(.05, .2))
        s += bp(rng.normal(0, 1, n), 350, 2200) * np.clip((x - d + .45) / .45, 0, 1) * (x < d + .05) * .5
        add(_echo(s), at, g * .5, pan)
    elif ty == 'b_mass':  # 1518: muchos pies a lo lejos, cada vez más
        def f(x, n):
            k = (x / (n / SR)) ** 1.3; s = _feetbed(n, 120, 1.0) * (.2 + .8 * k)
            return bp(s, 40, 900) * 1.6 + bp(rng.normal(0, 1, n), 30, 120) * k * .3
        seg(at, end, f, g * .35, pan)
    elif ty == 'b_handle':  # empujones: golpes en la cámara y crujidos de plástico
        def f(x, n):
            s = np.zeros(n); t = rng.uniform(0, .3)
            while t < n / SR - .2:
                m = int(SR * .2); y = np.arange(m) / SR; _put(np.sin(2*np.pi*(60 + 50*np.exp(-y*30))*y) * np.exp(-y*25) + bp(rng.normal(0, 1, m), 800, 3000) * np.exp(-y*35) * .3, s, int(t * SR), rng.uniform(.3, 1)); t += rng.uniform(.25, .7)
            return np.tanh(s * 1.4)
        seg(at, end, f, g * .4, pan)
    elif ty == 'b_play':  # PLAY: la cámara arranca, la cinta se tensa
        n = int(SR * .5); x = np.arange(n) / SR
        s = bp(rng.normal(0, 1, n), 300, 3000) * np.exp(-x*40) * .8 + np.sin(2*np.pi*np.cumsum(30 + 120*np.clip(x / .3, 0, 1))/SR) * np.clip(x / .1, 0, 1) * np.exp(-x*5) * .5
        add(s, at, g * .5, pan)
    elif ty == 'b_petardo':  # un petardo lejos y su eco en las casas
        n = int(SR * 1.5); x = np.arange(n) / SR; s = bp(rng.normal(0, 1, n), 150, 4000) * np.exp(-x*28) + np.sin(2*np.pi*60*x) * np.exp(-x*12) * .4
        add(_echo(s, .4, .25), at, g * .3, pan)
