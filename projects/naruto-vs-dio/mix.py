# Naruto vs DIO soundtrack: original synthesized score + fight SFX + character voices (stereo).
import json, wave, subprocess, re
import numpy as np

import os
P = os.path.dirname(os.path.abspath(__file__))
SR = 44100
TL = json.load(open(f'{P}/timeline.json'))
EV = TL['ev']; SC = {s['id']: s for s in TL['scenes']}; CUE = {c['id']: c for c in TL['cues']}
DUR = TL['duration'] + 0.3
N = int(SR * DUR)
rng = np.random.default_rng(11)
def cs(i): return CUE[i]['start']
def ce(i): return CUE[i]['start'] + CUE[i]['dur']

# ---------------- basics ----------------
def tarr(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))
def fft_filter(x, lo=None, hi=None, order=4):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-6
    H = np.ones_like(f)
    if hi: H *= 1 / np.sqrt(1 + (f / hi) ** (2 * order))
    if lo: H *= 1 / np.sqrt(1 + (lo / f) ** (2 * order))
    return np.fft.irfft(X * H, len(x))
def mtof(m): return 440 * 2 ** ((m - 69) / 12)
def env(d, a=.01, r=.1):
    t = tarr(d); e = np.minimum(1, t / max(a, 1e-4)); e *= np.clip((d - t) / max(r, 1e-4), 0, 1)
    return e
_tables = {}
def saw(f, d, bright=3500, ph0=0.0, fm=None):
    """band-limited saw via a per-(f,bright) wavetable; fm = optional per-sample frequency multiplier"""
    n = int(d * SR); K = max(1, int(min(bright * 2.2, 16000) / f))
    key = (round(f, 2), bright)
    if key not in _tables:
        k = np.arange(1, K + 1); amp = 1 / k / np.sqrt(1 + (k * f / bright) ** 4)
        th = np.arange(2048) / 2048 * 2 * np.pi
        _tables[key] = (np.sin(np.outer(th, k) + k) * amp).sum(1)
    tb = _tables[key]
    inc = np.full(n, f / SR) if fm is None else f * fm[:n] / SR
    ph = ((ph0 + np.cumsum(inc)) % 1.0) * 2048
    i0 = ph.astype(int); fr = ph - i0
    return tb[i0 % 2048] * (1 - fr) + tb[(i0 + 1) % 2048] * fr

music = np.zeros((N, 2)); sfx = np.zeros((N, 2)); voice = np.zeros((N, 2))
def pan_g(p):
    th = (np.clip(p, -1, 1) + 1) * np.pi / 4
    return np.sqrt(2) * np.cos(th), np.sqrt(2) * np.sin(th)
def place(buf, x, t, g=1.0, pan=0.0):
    i = int(round(t * SR))
    if x.ndim == 1:
        gl, gr = pan_g(pan); x = np.stack([x * gl, x * gr], 1)
    if i < 0: x = x[-i:]; i = 0
    if i >= len(buf) or len(x) == 0: return
    n = min(len(x), len(buf) - i); buf[i:i + n] += x[:n] * g
_side = [1]
def placeW(buf, x, t, g=1.0, ms=11):
    """mono source widened with a small inter-channel delay (alternating side)"""
    d = int(ms * SR / 1000); xd = np.concatenate([np.zeros(d), x])[:len(x)]
    _side[0] *= -1
    place(buf, np.stack([x, xd], 1) if _side[0] > 0 else np.stack([xd, x], 1), t, g)
def sx_pan(x): return float(np.clip((x - 960) / 960 * .7, -.8, .8))  # screen x -> pan

# ---------------- instruments ----------------
def taiko(g=1.0, pitch=1.0):
    d = .9; t = tarr(d); f = (48 + 70 * np.exp(-t / .06)) * pitch
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .32)
    sk = fft_filter(noise(d), hi=900) * np.exp(-t / .04) * .6
    return (body + sk) * g
def kick(g=1.0):
    d = .35; t = tarr(d); f = 45 + 110 * np.exp(-t / .035)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .16) + fft_filter(noise(d), lo=1500, hi=6000) * np.exp(-t / .004) * .35) * g
def snare(g=1.0):
    d = .3; t = tarr(d)
    tone = np.sin(2 * np.pi * 185 * t) * np.exp(-t / .05) * .6 + np.sin(2 * np.pi * 330 * t) * np.exp(-t / .03) * .3
    return (tone + fft_filter(noise(d), lo=1200, hi=8000) * np.exp(-t / .09)) * g
def hat(g=.3, open_=False):
    d = .25 if open_ else .06; t = tarr(d)
    return fft_filter(noise(d), lo=7000) * np.exp(-t / (.09 if open_ else .015)) * g
def crash(g=.5, d=2.2):
    t = tarr(d); nz = fft_filter(noise(d), lo=3500, hi=14000) * np.exp(-t / .7)
    ring = sum(np.sin(2 * np.pi * f * t + i) * np.exp(-t / .9) for i, f in enumerate((3311, 4523, 5717, 6911))) * .05
    return (nz + ring) * env(d, .002, .3) * g
def rcrash(d=.8, g=.4):  # reversed cymbal swell
    t = tarr(d); x = fft_filter(noise(d), lo=3000, hi=13000) * (t / d) ** 2.5
    return x * g
def roll(d, g=.4, rate=24):  # snare roll crescendo
    out = np.zeros(int(d * SR) + SR // 3); n = int(d * rate)
    for i in range(n): place1(out, snare(1) * (.25 + .75 * (i / n) ** 1.6) * (.85 + .3 * rng.random()), i / rate)
    return out * g
def cut(x, d, fade=.12):
    n = max(1, int(d * SR)); y = x[:n].copy(); f = min(len(y), int(fade * SR)); y[-f:] *= np.linspace(1, 0, f); return y
def place1(buf, x, t):
    i = int(t * SR); n = min(len(x), len(buf) - i)
    if n > 0: buf[i:i + n] += x[:n]
def bass(m, d, g=.3):
    return saw(mtof(m), d, 700) * env(d, .005, .05) * np.exp(-tarr(d) / .6) * g
def pad(notes, d, g=.12, a=.6, r=.9, bright=1600):
    out = np.zeros(int(d * SR))
    for m in notes:
        for j, det in enumerate((-.07, 0, .07)):
            out += saw(mtof(m + det), d, bright, ph0=j * .31)
    return out * env(d, a, r) * g / len(notes)
def stac(m, d=.16, g=.25, bright=2600):
    return saw(mtof(m), d, bright) * np.exp(-tarr(d) / .07) * env(d, .003, .02) * g
def brass(notes, d=.6, g=.2, bright=1500):
    t = tarr(d); out = np.zeros(len(t))
    for m in notes:
        fm = 1 + .003 * np.sin(2 * np.pi * 5 * t) * np.minimum(1, t / .3)
        out += saw(mtof(m), d, bright, fm=fm) + saw(mtof(m) * 1.003, d, bright, ph0=.5)
    return out / (2 * len(notes)) * env(d, .03, .2) * (.75 + .25 * np.exp(-t / .3)) * g
def lead(m, d, g=.15):
    t = tarr(d); fm = 1 + .004 * np.sin(2 * np.pi * 5.6 * t) * np.minimum(1, t / .25)
    x = saw(mtof(m), d, 3000, fm=fm) + saw(mtof(m) * 1.005, d, 3000, ph0=.4, fm=fm)
    return x * .5 * env(d, .012, .06) * (.8 + .2 * np.exp(-t / .2)) * g
def piano(m, d=2.6, g=.3):
    t = tarr(d); f = mtof(m); out = np.zeros_like(t)
    for k in range(1, 8):
        out += np.sin(2 * np.pi * f * k * (1 + .0004 * k * k) * t) / k ** 1.4 * np.exp(-t * (1 + k * .7) / 1.4)
    return out * env(d, .004, .3) * g
def bell(m, d=2.5, g=.2):
    t = tarr(d); f = mtof(m)
    x = sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t / (d * .4 / (1 + i))) * a for i, (r, a) in enumerate([(1, 1), (2.0, .5), (3.01, .35), (4.17, .2), (5.43, .12)]))
    return x * env(d, .002, .2) * g
def gong(g=.6, base=96):
    d = 4.5; t = tarr(d)
    x = sum(np.sin(2 * np.pi * base * r * t + i) * np.exp(-t / (2.4 / (1 + i * .35))) * a for i, (r, a) in enumerate([(1, 1), (1.47, .7), (2.09, .55), (2.56, .45), (3.2, .3), (4.1, .2), (5.3, .12)]))
    mallet = fft_filter(noise(d), hi=600) * np.exp(-t / .03) * .8
    return (x * .45 + mallet) * env(d, .004, .5) * g

# ---------------- sound effects ----------------
def boom(g=1.0, length=2.5):
    d = length; t = tarr(d); f = 28 + 60 * np.exp(-t / .25)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (length * .45))
    rum = fft_filter(noise(d), hi=220) * np.exp(-t / (length * .3)) * 1.4
    crack = fft_filter(noise(d), lo=900, hi=4000) * np.exp(-t / .07) * .5
    return (sub + rum + crack) * g
def whoosh(d=.45, g=.5, lo=300, hi=3500):
    t = tarr(d); e = np.sin(np.pi * t / d) ** 2
    return fft_filter(noise(d), lo=lo, hi=hi) * e * g
def riser(d=1.2, g=.4, f0=300, f1=1800):
    t = tarr(d); e = (t / d) ** 2.2
    nz = fft_filter(noise(d), lo=1500, hi=9000) * e
    sw = np.sin(2 * np.pi * np.cumsum(f0 + (f1 - f0) * (t / d) ** 2) / SR) * e * .25
    return (nz + sw) * g
def slash(g=.6):
    d = .7; t = tarr(d)
    return (fft_filter(noise(d), lo=2500) * np.exp(-t / .05) + sum(np.sin(2 * np.pi * f * t) * np.exp(-t / .35) for f in (3150, 4720, 6230)) * .25) * g
def stampfx(g=.7):
    d = .5; t = tarr(d)
    return (np.sin(2 * np.pi * 85 * t) * np.exp(-t / .12) + np.sin(2 * np.pi * 320 * t) * np.exp(-t / .03) * .5 + fft_filter(noise(d), lo=1500) * np.exp(-t / .012) * .5) * g
def blip(up=False, g=.18):
    a = np.sin(2 * np.pi * (660 if up else 990) * tarr(.07)) * env(.07, .003, .02)
    b = np.sin(2 * np.pi * (990 if up else 520) * tarr(.11)) * env(.11, .003, .05)
    return np.concatenate([a, np.zeros(int(.02 * SR)), b]) * g
def sparkle(g=.15, base=86):
    out = np.zeros(int(.9 * SR))
    for i, m in enumerate([base, base + 4, base + 7, base + 12]):
        place1(out, np.sin(2 * np.pi * mtof(m) * tarr(.6)) * np.exp(-tarr(.6) / .15), i * .05)
    return out * g
def punch(g=.6, pitch=1.0):
    d = .3; t = tarr(d); f = (55 + 140 * np.exp(-t / .02)) * pitch
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .07) + fft_filter(noise(d), lo=300, hi=3500) * np.exp(-t / .025) * .8) * g
def bighit(g=.8):
    d = .9; t = tarr(d); f = 40 + 160 * np.exp(-t / .03)
    th = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .18)
    cr = fft_filter(noise(d), lo=500, hi=6000) * np.exp(-t / .04)
    tail = fft_filter(noise(d), hi=400) * np.exp(-t / .25) * .6
    return (th + cr * .9 + tail) * g
def poofS(g=.4):
    d = .6; t = tarr(d)
    puff = fft_filter(noise(d), lo=200, hi=2200) * np.minimum(1, t / .008) * np.exp(-t / .12)
    pop = np.sin(2 * np.pi * np.cumsum(420 - 250 * t / d) / SR) * np.exp(-t / .03) * .5
    return (puff + pop) * g
def clang(g=.4, base=420, tau=.6):
    d = tau * 3; t = tarr(d)
    x = sum(np.sin(2 * np.pi * base * r * t + i) * np.exp(-t / (tau / (1 + i * .6))) * a for i, (r, a) in enumerate([(1, 1), (2.76, .6), (5.40, .4), (8.93, .25), (13.3, .15)]))
    return (x * .5 + fft_filter(noise(d), lo=2000) * np.exp(-t / .01) * .6) * g
def ting(g=.35): return clang(g, 1850, .28)
def shing(g=.3):
    d = .45; t = tarr(d); out = np.zeros(len(t))
    sw = fft_filter(noise(d), lo=3000, hi=9000) * np.exp(-t / .05)
    ring = sum(np.sin(2 * np.pi * f * t) * np.exp(-t / .18) for f in (5230, 7910)) * .2
    return (sw * .7 + ring) * g
def thunk(g=.5):
    d = .3; t = tarr(d)
    return (np.sin(2 * np.pi * 170 * t) * np.exp(-t / .06) + np.sin(2 * np.pi * 390 * t) * np.exp(-t / .03) * .6 + fft_filter(noise(d), lo=1500) * np.exp(-t / .005) * .5) * g
def woodblock(g=.3, f=900):
    d = .2; t = tarr(d); return (np.sin(2 * np.pi * f * t) * np.exp(-t / .03) + np.sin(2 * np.pi * f * 2.3 * t) * np.exp(-t / .015) * .4) * g
def laser(d=.6, g=.4):
    t = tarr(d); f = 2600 - 1800 * (t / d) ** .5
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .3 + np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR) * .3
    hiss = fft_filter(noise(d), lo=3000, hi=12000) * .5
    return (fft_filter(s, hi=9000) * env(d, .005, .2) + hiss * env(d, .01, .3) * .6) * g
def whine(d, g=.2, f0=500, f1=2500):  # rising charge whine
    t = tarr(d); f = f0 + (f1 - f0) * (t / d) ** 1.5
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .3 * np.sin(2 * np.pi * np.cumsum(f * 2.01) / SR)
    return x * (t / d) ** 1.2 * env(d, .05, .05) * g
def water(d=1.5, g=.3):
    t = tarr(d); out = fft_filter(noise(d), lo=400, hi=5000) * env(d, .02, .6) * .5
    for _ in range(int(d * 30)):
        tt = rng.random() * d * .9; place1(out, np.sin(2 * np.pi * (900 + 1500 * rng.random()) * tarr(.03)) * np.exp(-tarr(.03) / .008) * .6, tt)
    return out * g
def whirr(d, g=.3, fc=1200, am=26, rise=True):  # spinning chakra ball
    t = tarr(d); nz = fft_filter(noise(d), lo=fc * .5, hi=fc * 2.2)
    m = .55 + .45 * np.sin(2 * np.pi * am * t)
    hum = np.sin(2 * np.pi * np.cumsum(fc * .25 * (1 + .3 * t / d)) / SR) * .25
    e = (np.minimum(1, t / (d * .6)) if rise else np.ones(len(t))) * env(d, .05, .08)
    return (nz * m + hum) * e * g
def screech(d, g=.25):  # rasen-shuriken: high spinning blades
    t = tarr(d); out = whirr(d, 1, 2600, 34) * .6
    for f in (1180, 1250, 1760):
        out += saw(f, d, 5000, fm=1 + .02 * np.sin(2 * np.pi * 17 * t)) * .07
    return out * np.minimum(1, (t / d) * 1.4) * env(d, .1, .05) * g
def tick(g=.25, hi=True):
    d = .08; t = tarr(d)
    return (fft_filter(noise(d), lo=2500, hi=9000) * np.exp(-t / .004) + np.sin(2 * np.pi * (1800 if hi else 1250) * t) * np.exp(-t / .02) * .5) * g
def ts_stop(g=.9):
    """ZA WARUDO time-stop: a deep downward 'vwoom' + inverted shimmer, then a bell 'dong' as the world freezes"""
    d = 3.0; t = tarr(d)
    f = 30 + 190 * np.exp(-t / .3)
    sweep = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .9) * env(d, .02, .4)
    nz = fft_filter(noise(d), lo=150, hi=1500) * np.exp(-t / .35) * .6
    shim = sum(np.sin(2 * np.pi * np.cumsum(fr * (1 - .55 * np.minimum(1, t / .65))) / SR) for fr in (2900, 3700, 4400)) * np.exp(-t / .3) * .12
    out = sweep + nz + shim
    place1(out, bell(45, 2.2, .5) + bell(57, 2.2, .3), .65)
    return out * g
def ts_resume(g=.6):
    d = .7; t = tarr(d); f = 40 + 260 * (t / d) ** 2
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (t / d) * env(d, .02, .08) + fft_filter(noise(d), lo=800, hi=6000) * (t / d) ** 2 * .5
    out = np.concatenate([x, np.zeros(int(.2 * SR))]); place1(out, tick(1.2), d - .02)
    return out * g
def rumble(d, g=.3, trem=7):
    t = tarr(d); return fft_filter(noise(d), lo=25, hi=140) * (.6 + .4 * np.sin(2 * np.pi * trem * t)) * env(d, .3, .5) * g
def thunder(g=.6):
    d = 3.0; t = tarr(d)
    crk = fft_filter(noise(d), lo=1200, hi=9000) * np.exp(-t / .05)
    rum = fft_filter(noise(d), hi=180) * np.exp(-t / .9) * env(d, .05, .5) * 2.2
    return (crk + rum) * g
def fire(d, g=.4):
    t = tarr(d); out = fft_filter(noise(d), lo=80, hi=900) * env(d, .25, .5)
    for _ in range(int(d * 25)):
        place1(out, fft_filter(noise(.02), lo=1500) * np.exp(-tarr(.02) / .004) * .5, rng.random() * d * .95)
    return out * g
def growl(d=1.4, g=.18):
    t = tarr(d); f = 70 + 10 * np.sin(2 * np.pi * 3 * t)
    return fft_filter(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .5 + noise(d) * .3, hi=500) * env(d, .3, .5) * g
def wind(d, g=.15):
    t = tarr(d); mod = .55 + .45 * np.sin(2 * np.pi * .23 * t + 1) * np.sin(2 * np.pi * .11 * t)
    return fft_filter(noise(d), lo=120, hi=700) * mod * env(d, .8, .8) * g
def fizz(d, g=.15):
    t = tarr(d); return fft_filter(noise(d), lo=4000, hi=11000) * (.5 + .5 * np.sin(2 * np.pi * 13 * t)) * env(d, .2, .5) * g
def footstep(g=.2):
    d = .15; t = tarr(d); return (np.sin(2 * np.pi * 90 * t) * np.exp(-t / .03) + fft_filter(noise(d), lo=800, hi=4000) * np.exp(-t / .02) * .4) * g
def rubble(d=1.2, g=.3):
    out = np.zeros(int(d * SR))
    for _ in range(int(d * 40)):
        tt = rng.random() ** 1.8 * d * .9; place1(out, fft_filter(noise(.04), lo=300, hi=3000) * np.exp(-tarr(.04) / .008) * (1 - tt / d), tt)
    return out * g
def barrage_fx(t0, t1, rate=14, g=.35, pan=.3, metal=False):
    k = 0; t = t0
    while t < t1:
        place(sfx, fft_filter(punch(g * (.7 + .3 * rng.random()), 1 + .3 * rng.random()), hi=1400), t, pan=pan + (rng.random() - .5) * .3)
        if metal: place(sfx, clang(g * .2, 300 + 200 * rng.random(), .2), t, pan=pan)
        t += 1 / rate * (.8 + .4 * rng.random()); k += 1
def stand_summon(g=.5):
    d = 1.2; t = tarr(d)
    sw = np.sin(2 * np.pi * np.cumsum(60 + 140 * (t / d)) / SR) * np.sin(np.pi * t / d) ** 2
    sh = sum(np.sin(2 * np.pi * f * t) for f in (1320, 1980, 2640)) * .06 * np.sin(np.pi * t / d) ** 2
    return (sw * .7 + sh + fft_filter(noise(d), lo=200, hi=2500) * np.sin(np.pi * t / d) ** 2 * .3) * g
def fall_whistle(d=.5, g=.3, f0=1800, f1=500):
    t = tarr(d); f = f0 + (f1 - f0) * t / d
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(d, .03, .05) * g
def bird(g=.08):
    d = .25; t = tarr(d); f = 3200 + 1600 * np.sin(np.pi * t / d) + 300 * np.sin(2 * np.pi * 30 * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** 2 * g

# ---------------- score ----------------
BPM = 150; B = 60 / BPM; BAR = 4 * B
CH = {'Dm': [50, 53, 57], 'Bb': [46, 50, 53], 'C': [48, 52, 55], 'A': [45, 49, 52], 'D': [50, 54, 57], 'G': [43, 47, 50], 'Bm': [47, 50, 54], 'Gm': [43, 50, 55]}
def droot(ch):
    r = CH[ch][0]
    while r > 44: r -= 12
    return r
DRUMS = {
    'rock': {'k': [0, 6, 8, 10], 's': [4, 12], 'h': [0, 2, 4, 6, 8, 10, 12, 14], 'o': [14]},
    'drive': {'k': [0, 3, 6, 8, 11, 14], 's': [4, 12], 'h': list(range(16)), 'o': []},
    'half': {'k': [0, 10], 's': [8], 'h': [0, 4, 8, 12], 'o': []},
    'soft': {'k': [0, 8], 's': [], 'h': [4, 12], 'o': []},
}
def drums_bar(t0, style, g=1.0, until=None):
    for kind, steps in DRUMS[style].items():
        for st in steps:
            tt = t0 + st * B / 4
            if until is not None and tt >= until: continue
            if kind == 'k': place(music, kick(.85 * g), tt)
            elif kind == 's': place(music, snare(.5 * g), tt, pan=.05)
            elif kind == 'h': place(music, hat(.14 * g * (1.2 if st % 4 == 0 else .8)), tt, pan=.3)
            else: place(music, hat(.18 * g, True), tt, pan=.3)
def bass_bar(t0, ch, g=1.0, until=None, pattern=(0, 0, 12, 0, 0, 0, 12, 0)):
    r = droot(ch)
    for i, o in enumerate(pattern):
        tt = t0 + i * B / 2
        if until is not None and tt >= until: break
        place(music, bass(r + o, B / 2 * .9, .30 * g), tt)
def arp_bar(t0, ch, g=1.0, until=None, oct=12, pat=(0, 1, 2, 3, 2, 1, 0, 1, 0, 1, 2, 3, 2, 1, 2, 1)):
    n = CH[ch]; tones = [n[0] + oct, n[1] + oct, n[2] + oct, n[0] + oct + 12]
    for i, p in enumerate(pat):
        tt = t0 + i * B / 4
        if until is not None and tt >= until: break
        place(music, stac(tones[p], .11, .09 * g, 3000), tt, pan=-.35 if i % 2 else .35)
def phrase(t0, notes, g=1.0, until=None, inst='lead', step=B / 2, transpose=0):
    i = 0
    while i < len(notes):
        m = notes[i]
        if m is None or m == '-': i += 1; continue
        j = i + 1
        while j < len(notes) and notes[j] == '-': j += 1
        tt = t0 + i * step; d = (j - i) * step
        if until is not None:
            if tt >= until: break
            d = min(d, until - tt)
        x = lead(m + transpose, d * .95 + .04, .13 * g) if inst == 'lead' else brass([m + transpose], d * .95 + .08, .22 * g)
        placeW(music, x, tt)
        i = j
def section(t0, t1, chords, style='rock', g=1.0, melody=None, lead_g=1.0, arp=True, inst='lead', pads=True, bassp=(0, 0, 12, 0, 0, 0, 12, 0), crash_every=4):
    nb = int(np.ceil((t1 - t0) / BAR - 1e-6))
    for b in range(nb):
        tb = t0 + b * BAR; ch = chords[b % len(chords)]
        if style: drums_bar(tb, style, g, until=t1)
        if bassp: bass_bar(tb, ch, g, until=t1, pattern=bassp)
        if arp: arp_bar(tb, ch, g * .8, until=t1)
        if pads: placeW(music, pad([n + 12 for n in CH[ch]], min(BAR + .25, t1 - tb + .05), .08 * g, a=.04, r=.25), tb)
        if crash_every and b % crash_every == 0 and style: place(music, taiko(.5 * g), tb); place(music, crash(.22 * g, 1.6), tb, pan=-.25)
    if melody:
        L = len(melody) // 8
        for b in range(0, nb, L): phrase(t0 + b * BAR, melody, g * lead_g, until=t1, inst=inst)

MEL_A = [69, '-', 74, '-', 77, '-', 76, 74,   77, '-', '-', '-', 74, '-', 70, '-',
         72, '-', 76, '-', 79, '-', 77, 76,   76, '-', '-', '-', 73, '-', 69, '-',
         69, '-', 74, '-', 77, '-', 81, '-',  79, 77, 74, '-', 70, '-', 74, '-',
         76, '-', 79, '-', 84, '-', 82, 79,   81, '-', '-', '-', '-', '-', None, None]
MEL_B = [78, '-', 81, '-', 86, '-', 85, 81,  76, '-', '-', '-', 81, '-', 85, '-',
         86, '-', 83, '-', 78, '-', 74, '-',  79, '-', 83, '-', 86, '-', '-', '-']
FANFARE = [69, '-', 74, '-', 78, '-', 81, '-',  83, '-', 81, '-', 79, '-', 83, '-',
           81, '-', '-', '-', 76, '-', 73, '-',  74, '-', '-', '-', '-', '-', '-', '-']

S = SC
# --- title ---
place(music, pad([38, 45, 50], 4.4, .14, a=.6, r=.6, bright=700), 0)
place(sfx, rumble(3.6, .35), .4, pan=.4)
place(sfx, riser(.6, .3), EV['title_vs'] - .6)
place(sfx, boom(.9, 2.2), EV['title_vs']); place(music, taiko(.9), EV['title_vs']); place(music, crash(.4), EV['title_vs'])
place(music, brass([38, 45, 50, 53], .9, .45), EV['title_vs'])
place(sfx, whoosh(.4, .45), EV['title_name'] - .25, pan=-.5); place(sfx, whoosh(.4, .45), EV['title_name'] - .2, pan=.5)
place(music, brass([45, 52, 57], .6, .35), EV['title_name']); place(music, taiko(.6, 1.2), EV['title_name'])
place(sfx, stampfx(.7), EV['title_sub']); place(music, brass([50, 57, 62, 65], 1.4, .4), EV['title_sub']); place(music, taiko(.8), EV['title_sub'])
place(music, rcrash(.9, .3), S['ncard']['start'] - .9)
# --- Naruto card: bright and heroic ---
section(S['ncard']['start'], S['ncard']['end'], ['D', 'A', 'Bm', 'G'], 'soft', .8, arp=True, crash_every=0)
place(music, crash(.2), S['ncard']['start'])
for i, tt in enumerate(EV['ncard_ab']): place(sfx, blip(True, .14), tt, pan=.3); place(sfx, stampfx(.25), tt)
place(sfx, sparkle(.13), ce('n13') - 1.1, pan=-.3)
# --- DIO card: menacing ---
d0, d1_ = S['dcard']['start'], S['dcard']['end']
placeW(music, pad([38, 50, 51, 57], d1_ - d0 + .4, .13, a=.3, r=.4, bright=900), d0)
for k in range(4): place(music, taiko(.7 - k * .08, .9), d0 + k * 1.0)
place(sfx, rumble(d1_ - d0, .4, 6), d0, pan=.4)
for tt in EV['dcard_ab']: place(sfx, stampfx(.35), tt, pan=-.2); place(music, stac(38, .5, .25, 900), tt)
place(music, brass([50, 51, 57], 1.2, .3), cs('d19') + 1.4)  # on "DIO!"
# --- stats: tension build ---
s0, s1 = S['stats']['start'], S['stats']['end']; et = s0 + 2.85
for i in range(int((et - s0) / (B / 4))): place(music, stac(62 if i % 4 else 50, .1, .06 + .08 * i / 28, 2200), s0 + i * B / 4, pan=.3 if i % 2 else -.3)
for k in range(int((et - s0) / B)): place(music, taiko(.45 + .1 * k, 1.1), s0 + k * B)
for tt in EV['stats_rows']: place(sfx, blip(False, .12), tt); place(sfx, whoosh(.25, .2, 1500, 7000), tt + .02)
place(sfx, riser(et - s0 - .5, .25), s0 + .5)
place(sfx, stampfx(.8), et); place(music, crash(.4), et); place(music, brass([50, 56, 62], .9, .4), et); place(sfx, boom(.4, 1.4), et)
# --- standoff ---
so0 = S['standoff']['start']; r1, go = EV['fight_r1'], EV['fight_go']
place(sfx, wind(r1 - so0 + 1.5, .22), so0)
placeW(music, pad([38, 45], r1 - so0, .11, a=1.0, r=.6, bright=600), so0)
for k in range(int((r1 - so0) / BAR)): place(music, taiko(.35, .8), so0 + k * BAR); place(music, taiko(.25, .8), so0 + k * BAR + .32)
for k in range(int((ce('d1') - so0 - .2) / .42)): place(sfx, footstep(.25), so0 + .25 + k * .42, pan=-.4)
place(sfx, rumble(cs('n1') - cs('d1'), .4), cs('d1'), pan=.5)
place(sfx, sparkle(.13), ce('n1') - .9, pan=-.2)
place(sfx, rumble(r1 - cs('d2') + .2, .35), cs('d2') - .1, pan=.4)
place(music, stac(38, .5, .3, 800), cs('d2') - .08)
# ROUND 1 / FIGHT!
place(music, gong(.55), r1); place(music, roll(go - r1 - .05, .35), r1 + .05)
place(sfx, boom(.8, 2.0), go); place(music, crash(.5), go); place(music, brass([50, 57, 62, 65], .8, .5), go); place(music, taiko(.9), go)

# --- battle theme A (fight up to the first time stop) ---
section(go, EV['ts1'], ['Dm', 'Bb', 'C', 'A'], 'rock', 1.0, melody=MEL_A, lead_g=1.0)
place(music, rcrash(cs('d5') - .1 - (EV['ts1'] - .8) + .8, .35), EV['ts1'] - .8)
# battle theme A again after the first stop
section(EV['log_hit'], EV['ts2'], ['Dm', 'Bb', 'C', 'A'], 'rock', .95, melody=MEL_A[32:] + MEL_A[:32], lead_g=.9)
place(music, rcrash(.7, .35), EV['ts2'] - .7)
# fake K.O. sting
fk, tp = EV['fake_ko'], EV['twist_poof']
place(music, brass([57, 60], .5, .35), fk); place(music, brass([53, 56], .5, .35), fk + .32); place(music, cut(brass([50, 53, 38], 1.4, .4), tp - fk - .64), fk + .64)
place(music, cut(gong(.45, 70), tp - fk), fk)
# twist: "POOF?!" pluck, then the mysterious sage theme
place(music, stac(74, .2, .25, 3000), EV['twist_poof'] + .15); place(music, stac(79, .3, .25, 3000), EV['twist_poof'] + .32)
sg0 = cs('n3') - .1; sg1 = cs('d9') - .1
placeW(music, pad([50, 57, 64, 66], sg1 - sg0 + .3, .12, a=.8, r=.3, bright=1300), sg0)
place(music, bass(38, sg1 - sg0, .22), sg0)
for k in range(9): place(music, bell([74, 76, 78, 81, 83, 86, 81, 78, 76][k], 1.6, .07), sg0 + .3 + k * .3, pan=(k % 3 - 1) * .4)
# DIO shocked
place(music, brass([50, 51, 56, 57], 1.0, .45), sg1 + .05); place(sfx, thunder(.7), sg1)
for i in range(int((S['twist']['end'] - sg1) / (B / 4))): place(music, stac(50 + (i % 2), .09, .07, 1800), sg1 + .6 + i * B / 4)
# --- power up ---
pw0 = S['power']['start']; so_ = EV['sage_open']; kb = cs('k1') - .2; kc = EV['kcm']
placeW(music, pad([50, 57, 62], so_ - pw0 + .2, .08, a=.3, r=.2, bright=900), pw0)
place(sfx, boom(.6, 2.0), so_); place(sfx, sparkle(.2, 81), so_); place(sfx, fizz(1.5, .12), so_)
section(so_, kb, ['D', 'G', 'A', 'A'], 'half', .85, arp=True, crash_every=0)
place(music, crash(.3), so_)
place(music, brass([38, 45, 50], 1.1, .45), kb); place(music, brass([38, 44, 50], 1.1, .45), kb + 1.2)
for k in range(3): place(music, taiko(.8, .85), kb + k * .8)
place(sfx, growl(2.2, .3), kb); place(sfx, fire(cs('n4') - kb, .3), kb)
place(music, roll(kc - (cs('n4') - .1), .45), cs('n4') - .1); place(sfx, riser(kc - cs('n4') + .1, .4), cs('n4') - .1)
place(sfx, boom(1.1, 3.0), kc); place(music, crash(.55), kc); place(sfx, fire(1.8, .45), kc); place(music, brass([50, 54, 57, 62], 1.0, .5), kc)
# battle theme B (triumphant) after Nine-Tails Chakra Mode
section(kc, EV['ts3'], ['D', 'A', 'Bm', 'G'], 'rock', 1.0, melody=MEL_B)
place(music, rcrash(.6, .35), EV['ts3'] - .6)
fin0 = S['finish']['start']; th, hit = EV['throw'], EV['rs_hit']
section(EV['tr3'], fin0, ['D', 'A', 'Bm', 'G'], 'rock', .9, melody=MEL_B, lead_g=.8)
section(fin0, hit, ['Bm', 'G', 'A', 'A'], 'drive', 1.0, melody=None)
place(music, roll(th - (th - 1.0), .5), th - 1.0); place(sfx, riser(hit - (hit - 2.0), .4), hit - 2.0)
# rasen-shuriken hit, dawn
place(sfx, boom(1.5, 4.0), hit); place(music, crash(.6, 3.0), hit); place(sfx, bighit(.9), hit); place(sfx, fft_filter(noise(1.2), lo=600, hi=9000) * np.exp(-tarr(1.2) / .3) * .5, hit)
dn = EV['dawn']; w0 = S['winner']['start']
for k, ch in enumerate([[50, 57, 62, 66], [45, 52, 57, 61]]):  # D, A as the sun comes up
    placeW(music, pad(ch, 1.75, .11, a=.5, r=.5, bright=1800), dn + k * 1.6)
    place(music, piano(ch[3] + 12, 2.0, .12), dn + k * 1.6 + .1)
place(music, brass([50, 57, 62, 66], 2.0, .45), EV['ko']); place(music, taiko(.9), EV['ko'])
for k, ch in enumerate([[47, 54, 59, 62], [43, 50, 55, 59], [50, 57, 62, 66]]):  # Bm, G, D under the last line
    t0_ = EV['ko'] + .6 + k * 1.45; d_ = min(1.8, w0 + .1 - t0_)
    placeW(music, pad(ch, d_, .09, a=.5, r=min(.5, d_ / 2), bright=1600), t0_)
    place(music, cut(piano(ch[3] + 12, 1.8, .1), min(1.8, w0 + .1 - t0_ - .1)), t0_ + .1)
# --- winner fanfare ---
wt = EV['win_title']
section(wt, wt + 4 * BAR, ['D', 'G', 'A', 'D'], 'rock', .85, melody=FANFARE, inst='brass', crash_every=4)
fe = wt + 4 * BAR
place(music, brass([50, 54, 57, 62, 66], DUR - fe, .5), fe); place(music, crash(.45, 2.5), fe); place(music, taiko(.9), fe); place(music, bass(38, DUR - fe, .3), fe)

# ---------------- fight SFX ----------------
# scene-change whooshes on the intro cards and the winner screen
for sid in ('ncard', 'dcard', 'stats', 'standoff', 'winner'): place(sfx, whoosh(.4, .35), S[sid]['start'] - .25)
# clash
place(sfx, whoosh(.4, .32, 250, 2500), EV['dash'] - .05, pan=-.2)
place(sfx, punch(.8), EV['punch'], pan=.35); place(sfx, footstep(.3), EV['punch'] - .05, pan=.2)
place(sfx, bighit(.75), EV['kick'], pan=.25); place(sfx, fft_filter(noise(.5), lo=200, hi=2000) * env(.5, .02, .3) * .2, EV['kick'] + .05, pan=-.2)
place(sfx, whirr(EV['clash'] - cs('n8'), .3, 1100, 26), cs('n8'), pan=-.25)
place(sfx, whoosh(.6, .4, 200, 2500), EV['ras_charge'], pan=0)
place(sfx, stand_summon(.45), cs('d3') - .15, pan=.45)
place(sfx, boom(1.2, 3.0), EV['clash']); place(sfx, bighit(.8), EV['clash']); place(music, crash(.5), EV['clash']); place(sfx, rubble(1.0, .25), EV['clash'] + .1)
# space ripper
place(sfx, whine(EV['beam'] - cs('d20'), .12, 400, 2200), cs('d20'), pan=0)
place(sfx, laser(.55, .45), EV['beam'], pan=.3); place(sfx, slash(.6), EV['beam'] + .1, pan=-.6)
place(sfx, punch(.35, 1.6), EV['beam'] + .03, pan=-.2); place(sfx, water(1.3, .25), EV['beam'] + .15, pan=-.7)
# shadow clones
place(sfx, whirr(EV['poof'] - cs('n2'), .12, 600, 9), cs('n2'), pan=-.3)
for j, (x0, i) in enumerate([[440, 0], [560, 1], [840, 2], [960, 3], [320, 4], [1080, 5]]):
    place(sfx, poofS(.32), EV['poof'] + j * .025, pan=(x0 - 760) / 900)
place(sfx, stand_summon(.4), cs('d4') - .3, pan=.5)
barrage_fx(cs('d4') - .05, ce('d4'), 15, .25, pan=.45)
for i, mt in enumerate(EV['muda']):
    x0 = [440, 560, 840, 960, 320, 1080][i]; ts_ = mt - (1250 - x0) / 1500
    place(sfx, whoosh(.3, .22), ts_, pan=-.1); place(sfx, bighit(.5), mt, pan=.35); place(sfx, poofS(.35), mt + .02, pan=.35)
# U-ZU-MA-KI barrage
for i, k in enumerate(EV['ukick']):
    place(sfx, poofS(.3), k - .08, pan=.2); place(sfx, bighit(.75), k, pan=.25); place(sfx, whoosh(.3, .3, 400, 4000), k - .05, pan=.2); place(sfx, poofS(.25), k + .58, pan=.2)
place(sfx, poofS(.3), EV['slam'] - .84, pan=.2); place(sfx, fall_whistle(.32, .2, 1500, 400), EV['slam'] - .32, pan=.2); place(sfx, whoosh(.35, .5), EV['slam'] - .33)
place(sfx, boom(1.1, 3.0), EV['slam']); place(sfx, fft_filter(bighit(.9), hi=900), EV['slam']); place(music, crash(.5), EV['slam']); place(sfx, rubble(1.5, .35), EV['slam'] + .05)
# regeneration
place(sfx, fizz(1.9, .09), EV['regen'], pan=.3); place(sfx, sparkle(.08, 88), EV['regen'] + .2, pan=.3); place(sfx, sparkle(.07, 91), EV['regen'] + 1.0, pan=.3)
# time stops: stop sound, eerie drone + ticking clock, resume sound
for a, b in EV['stops']:
    place(sfx, ts_stop(.85), a)
    t = a + .7; k = 0
    while t < b - .05: place(sfx, tick(.22, k % 2 == 0), t, pan=-.15 if k % 2 else .15); t += .5; k += 1
    dd = b - a - .3; tt = tarr(dd)
    place(sfx, (np.sin(2 * np.pi * 55 * tt) + .6 * np.sin(2 * np.pi * 82.7 * tt)) * (.7 + .3 * np.sin(2 * np.pi * .6 * tt)) * env(dd, .6, .2) * .07, a + .3)
    place(sfx, ts_resume(.6), b - .62)
# stop 1: knives, then the log
place(sfx, stand_summon(.35), cs('d5') - .15, pan=.4)
for i in range(12): place(sfx, shing(.16), EV['knives'] + i * .07, pan=-.35 + (i % 4) * .1)
place(sfx, whoosh(.25, .35, 1500, 8000), EV['tr1'] + .02, pan=-.2)
for i in range(5): place(sfx, thunk(.35), EV['log_hit'] + i * .025, pan=-.25)
place(sfx, poofS(.45), EV['log_hit'], pan=-.25)
place(sfx, woodblock(.25, 900), EV['log_hit'] + .25); place(sfx, woodblock(.25, 1200), EV['log_hit'] + .4)
place(sfx, whoosh(.3, .3), EV['tr1'] + .62 - .2)
place(sfx, sparkle(.13), cs('n9') + 1.5, pan=-.1)
place(sfx, rumble(S['stop1']['end'] - cs('d14') + .1, .45, 9), cs('d14') - .1, pan=.2); place(sfx, boom(.4, 1.2), cs('d14') - .05)
# stop 2: the road roller
place(sfx, whoosh(.45, .5, 200, 3000), EV['leap'] - .05, pan=.4); place(sfx, footstep(.4), EV['leap'], pan=.4)
place(sfx, whoosh(.35, .3), cs('d10') - .25)
place(sfx, stand_summon(.4), cs('d6') - .1); place(sfx, clang(.5, 160, .8), cs('d6') - .05); place(sfx, boom(.4, 1.0), cs('d6') - .05)
place(sfx, fall_whistle(EV['rr_hit'] - EV['rr_drop'], .25, 1400, 300), EV['rr_drop'], pan=-.1)
place(sfx, boom(1.3, 3.0), EV['rr_hit'], pan=-.1); place(sfx, clang(.7, 110, 1.0), EV['rr_hit'], pan=-.1); place(sfx, rubble(1.4, .35), EV['rr_hit'] + .05, pan=-.1); place(sfx, crash(.4), EV['rr_hit'])
barrage_fx(cs('d7'), ce('d7') + .1, 12, .22, pan=-.1, metal=True)
jo = cs('d16') + .2
place(sfx, whoosh(.5, .35), jo, pan=.2); place(sfx, footstep(.45), jo + .55, pan=.3)
place(sfx, boom(1.1, 2.5), EV['tr2'], pan=-.1); place(sfx, bighit(.8), EV['tr2'], pan=-.1); place(sfx, rubble(1.2, .3), EV['tr2'] + .05, pan=-.1)
# twist: the crushed Naruto was a clone
place(sfx, poofS(.55), EV['twist_poof'], pan=-.2)
place(sfx, wind(sg1 - sg0 + .5, .2), sg0)
for k in range(6): place(sfx, sparkle(.06, 93 + (k % 3) * 2), sg0 + .4 + k * .45, pan=(k % 2 - .5) * .6)
# power up
place(sfx, rumble(1.0, .3), so_ - .3)
place(sfx, rumble(2.0, .35, 5), kb, pan=0)
place(sfx, fizz(1.2, .1), kc + .3)
# stop 3: invincible cloak
place(sfx, stand_summon(.35), cs('d10b') - .1, pan=.4)
place(sfx, whoosh(.5, .45), EV['ts3'] + .25, pan=.4)
barrage_fx(cs('d11') - .03, ce('d11') + .05, 14, .15, pan=.1)
for tt in EV['ting']: place(sfx, ting(.32), tt, pan=-.15)
place(sfx, stampfx(.6), EV['nodmg'])
place(sfx, boom(.7, 1.6), EV['tr3']); place(sfx, bighit(.6), EV['tr3'] + .02, pan=.3); place(sfx, whoosh(.4, .4), EV['tr3'], pan=.4)
place(sfx, thunder(.55), cs('d17') - .05)
# finish
place(sfx, screech(th - cs('n6'), .19), cs('n6'), pan=-.25)
place(sfx, whoosh(.5, .6, 300, 5000), th - .02)
place(sfx, whirr(hit - th + .05, .35, 2400, 34, rise=False), th, pan=.2)
place(sfx, fall_whistle(2.6, .12, 1200, 2600), hit + .45, pan=.6)
place(sfx, sparkle(.2, 93), EV['twinkle'], pan=.6)
place(sfx, boom(1.0, 2.5), EV['ko']); place(sfx, bighit(.8), EV['ko']); place(music, crash(.55, 2.5), EV['ko']); place(music, gong(.5), EV['ko'])
for k in range(7): place(sfx, bird(.06), cs('n11') + .4 + k * .53 + rng.random() * .2, pan=(rng.random() - .5) * 1.2)
# winner
place(sfx, stampfx(.8), wt); place(sfx, boom(.6, 1.6), wt)
place(sfx, sparkle(.14), cs('n7') - .1, pan=-.3)
for tt in EV['reasons']: place(sfx, stampfx(.45), tt, pan=.2); place(sfx, blip(True, .1), tt + .05, pan=.2)

# ---------------- voices ----------------
def readwav(f):
    w = wave.open(f); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768
    if w.getnchannels() == 2: x = x.reshape(-1, 2).mean(1)
    assert w.getframerate() == SR, f
    return x
def active_rms(x):
    xb = fft_filter(x, lo=300, hi=4000)
    e = np.convolve(np.abs(xb), np.ones(441) / 441, 'same'); m = e > e.max() * .15
    return np.sqrt(np.mean(xb[m] ** 2)) if m.any() else np.sqrt(np.mean(xb ** 2))
def pitch_shift(x, semis, grain=.07):
    r = 2 ** (semis / 12); L = int(grain * SR); hop = L // 4; w = np.hanning(L)
    out = np.zeros(len(x) + L); nrm = np.zeros(len(x) + L)
    for pos in range(0, len(x) - int(L * r) - 1, hop):
        seg = x[pos:pos + int(L * r)]
        g = np.interp(np.linspace(0, len(seg) - 1, L), np.arange(len(seg)), seg)
        out[pos:pos + L] += g * w; nrm[pos:pos + L] += w
    return out[:len(x)] / np.maximum(nrm[:len(x)], 1e-3)
def echo(x, taps, lo=200, hi=4500):
    tail = max(d for d, _ in taps) + .1; y = np.concatenate([x, np.zeros(int(tail * SR))]); e = np.zeros_like(y)
    for d, g in taps: k = int(d * SR); e[k:k + len(x)] += x * g
    return y + fft_filter(e, lo=lo, hi=hi)
ECHO = {'d5': [(.17, .38), (.34, .24), (.51, .14), (.68, .08)], 'd10': [(.17, .38), (.34, .24), (.51, .14), (.68, .08)], 'd10b': [(.17, .38), (.34, .24), (.51, .14), (.68, .08)],
        'd7': [(.12, .25), (.24, .15)], 'd12': [(.15, .3), (.3, .2), (.45, .12)], 'k1': [(.09, .25), (.19, .15), (.29, .08)]}
PAN = {'naruto': -.15, 'dio': .15, 'kurama': 0}
for c in TL['cues']:
    x = readwav(os.path.join(P, c['file']))
    x = fft_filter(x, lo=85)
    x = x + .3 * fft_filter(x, lo=2000, hi=5000)  # presence
    if c['id'] == 'k1':  # Nine-Tails: deeper, growly voice
        x = .55 * x + .8 * fft_filter(pitch_shift(x, -5), hi=3500)
        x = np.tanh(x * 2.2 / (np.max(np.abs(x)) + 1e-9)) * .6
    shout = c.get('nocap', False)
    x = x / (active_rms(x) + 1e-9) * (.085 if shout else .075)
    x = np.tanh(x * 1.6) / 1.6  # gentle saturation / peak control
    if c['id'] in ECHO: x = echo(x, ECHO[c['id']])
    if c['id'] == 'd12':  # DIO blasted into the sky: pan right and fade with distance
        n = len(x); r = np.linspace(0, 1, n); g = 1 - .5 * r ** 1.3; p = .2 + .65 * r
        gl, gr = pan_g(p); place(voice, np.stack([x * g * gl, x * g * gr], 1), c['start'])
    else:
        place(voice, x, c['start'], pan=PAN[c['speaker']])
# light room reverb on all voices
rv = np.zeros_like(voice)
for dl, g in ((.029, .16), (.043, .13), (.067, .10), (.097, .07), (.139, .05), (.181, .03)):
    k = int(dl * SR); rv[k:] += voice[:-k] * g
rv[:, 0] = fft_filter(rv[:, 0], lo=200, hi=5000); rv[:, 1] = fft_filter(rv[:, 1], lo=200, hi=5000)
voice = voice + rv[:, ::-1] * .9

# ---------------- music gate during time stops ----------------
gate = np.ones(N)
for a, b in EV['stops']:
    ia, ib = int(a * SR), int(b * SR); f1 = int(.03 * SR); f2 = int(.25 * SR)
    gate[ia:ib] = 0; gate[ia - f1:ia] = np.minimum(gate[ia - f1:ia], np.linspace(1, 0, f1)); gate[ib:ib + f2] = np.linspace(0, 1, f2)
music *= gate[:, None]

def compress(x, ratio=3.0, above_pct=85, win=.015, smooth=.04):
    p = (x ** 2).mean(1); k = int(win * SR); e = np.sqrt(np.convolve(p, np.ones(k) / k, 'same') + 1e-12)
    thr = np.percentile(e[e > 1e-3], above_pct); lvl = 20 * np.log10(e / thr)
    gr = -np.maximum(0, lvl) * (1 - 1 / ratio); k2 = int(smooth * SR); gr = np.convolve(gr, np.ones(k2) / k2, 'same')
    print(f'  compressor: max reduction {-gr.min():.1f} dB')
    return x * (10 ** (gr / 20))[:, None]
sfx = compress(sfx, 3.0, 85)
# ---------------- duck + mix ----------------
vm = np.abs(voice).max(1); k = int(.05 * SR); envv = np.convolve(vm, np.ones(k) / k, 'same')
envv = np.clip(envv / (np.percentile(envv[envv > 1e-4], 90) + 1e-9) * 2.2, 0, 1)
k2 = int(.2 * SR); envv = np.convolve(envv, np.ones(k2) / k2, 'same')
music *= (1 - .82 * envv)[:, None]
sfx *= (1 - .6 * envv)[:, None]
MG, SG, VG = .5, .6, 1.25
mix = voice * VG + music * MG + sfx * SG
# fade out with the picture
fo0, fo1 = int((TL['duration'] - .85) * SR), int(TL['duration'] * SR)
mix[fo0:fo1] *= np.linspace(1, 0, fo1 - fo0)[:, None] ** 1.5; mix[fo1:] = 0
mix[:int(.05 * SR)] *= np.linspace(0, 1, int(.05 * SR))[:, None]

# ---------------- loudness: -14 LUFS, limiter ----------------
def write(fn, x):
    y = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    w = wave.open(fn, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes()); w.close()
def lufs(fn):
    r = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', fn, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1]); tp = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', r)[-1])
    return I, tp
def sliding_min(x, w):
    n = len(x); pad_ = (-n) % w
    xp = np.concatenate([x, np.full(pad_ + w, np.inf)]); nb = len(xp) // w
    blk = xp[:nb * w].reshape(nb, w)
    pre = np.minimum.accumulate(blk, axis=1).ravel(); suf = np.minimum.accumulate(blk[:, ::-1], axis=1)[:, ::-1].ravel()
    i = np.arange(n); return np.minimum(suf[i], pre[i + w - 1])
def limiter(x, ceil=.79, w_ms=6):
    W = int(w_ms * SR / 1000)
    pk = np.abs(x).max(1); req = np.minimum(1, ceil / np.maximum(pk, 1e-9))
    m = sliding_min(np.concatenate([np.ones(W), req, np.ones(W)]), 2 * W + 1)[:len(req)]  # centered min over +-W
    cs_ = np.cumsum(np.concatenate([[0], np.concatenate([np.ones(W // 2), m, np.ones(W)])]))
    a = (cs_[W:W + len(m)] - cs_[:len(m)]) / W
    g_ = np.minimum(a, req); print(f'  limiter: max reduction {-20 * np.log10(g_.min()):.1f} dB, >3 dB for {np.mean(g_ < .708) * 100:.2f}% of samples'); return x * g_[:, None]
tmp = f'{P}/_mix_tmp.wav'
mix = mix / np.abs(mix).max() * .5
write(tmp, mix); I0, _ = lufs(tmp)
for it in range(3):
    gain = 10 ** ((-14.0 - I0) / 20); y = limiter(mix * gain)
    write(tmp, y); I0b, tp = lufs(tmp)
    print(f'pass {it}: in {I0:.2f} -> out {I0b:.2f} LUFS, peak {tp:.2f} dBFS')
    if abs(I0b + 14) < .3: break
    I0 = I0 + (I0b + 14)  # compensate for limiter loss
write(f'{P}/soundtrack.wav', y)
print('soundtrack', round(len(y) / SR, 2), 's')

def rms(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
print('cue    voice  bg     diff(dB, 300-4000 Hz)')
bad = 0
for c in TL['cues']:
    a, b = int(c['start'] * SR), int((c['start'] + c['dur']) * SR)
    vb = fft_filter(voice[a:b].mean(1) * VG, lo=300, hi=4000); mb = fft_filter((music[a:b] * MG + sfx[a:b] * SG).mean(1), lo=300, hi=4000)
    ev_ = np.convolve(np.abs(vb), np.ones(882) / 882, 'same'); act = ev_ > ev_.max() * .25  # only where the voice is actually sounding
    v = rms(vb[act]); m = rms(mb[act])
    flag = '' if v - m >= 8 else '  <-- low'
    bad += v - m < 8
    print(f"{c['id']:6s} {v:6.1f} {m:6.1f} {v - m:6.1f}{flag}")
print('low cues:', bad)
