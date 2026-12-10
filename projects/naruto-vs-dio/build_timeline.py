# Builds the timeline (scene + cue times and sync events) for "Naruto vs DIO".
import wave, json
import numpy as np
import os
P = os.path.dirname(os.path.abspath(__file__))
L = {l[0]: l for l in json.load(open(f'{P}/lines.json'))}
def dur(f):
    w = wave.open(f); return w.getnframes() / w.getframerate()
def envelope(f):
    w = wave.open(f); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.
    hop = sr // 30; e = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) for i in range(0, len(x), hop)])
    e = np.clip(e / (np.percentile(e, 90) + 1e-9), 0, 1)
    return [round(float(v), 2) for v in e]

# cues shown as a big move call-out instead of a caption
NOCAP = {'n2', 'd3', 'd4', 'd5', 'd6', 'd7', 'n8', 'd10', 'd10b', 'd11', 'd12', 'n4', 'n6', 'n14', 'd20'}

# (scene, [(cue, gap_before)], tail)
plan = [
    ('title',     [], 4.0),
    ('ncard',     [('n13', .5)], .35),
    ('dcard',     [('d19', .65)], 1.45),
    ('stats',     [], 3.7),
    ('standoff',  [('d1', 1.0), ('n1', .35), ('d2', .3)], 2.1),
    ('clash',     [('n12', .3), ('d18', .25), ('n8', .75), ('d3', .45)], 1.45),
    ('ripper',    [('d20', .25)], 1.35),
    ('clones',    [('n2', .3), ('d4', .95)], .5),
    ('barrage',   [('n14', .25), ('d21', .95)], .55),
    ('stop1',     [('d5', .3), ('d13', .5), ('d8', .6), ('n9', .95), ('d14', .25)], .4),
    ('stop2',     [('d15', .2), ('d10', .25), ('d6', .5), ('d7', .6), ('d16', .3)], 1.35),
    ('twist',     [('n3', .65), ('d9', .25)], .4),
    ('power',     [('n10', .3), ('k1', .4), ('n4', .3)], 1.25),
    ('stop3',     [('d10b', .2), ('d11', .4), ('n5', 1.05), ('d17', .3)], .4),
    ('finish',    [('n6', .25), ('d12', 1.65), ('n11', .95)], .6),
    ('winner',    [('n7', 1.0)], 5.9),
]
t = 0; scenes = []; cues = []
for name, items, tail in plan:
    s = t
    for cid, gap in items:
        t += gap
        src = cid[:-1] if cid.endswith('b') else cid  # d10b reuses d10
        f = f'{P}/vo/{src}.wav'; d = dur(f); ln = L[src]
        cues.append(dict(id=cid, file=f'vo/{src}.wav', start=round(t, 3), dur=round(d, 3), text=ln[3], speaker=ln[1], nocap=cid in NOCAP, env=envelope(f)))
        t += d
    t += tail
    scenes.append(dict(id=name, start=round(s, 3), end=round(t, 3)))
C = {c['id']: c for c in cues}
S = {s['id']: s for s in scenes}
def st(c): return C[c]['start']
def en(c): return C[c]['start'] + C[c]['dur']

ev = {}
ev['title_vs'] = .8; ev['title_name'] = 1.45; ev['title_sub'] = 2.15
ev['ncard_ab'] = [st('n13') + .55 + i * .95 for i in range(4)]
ev['dcard_ab'] = [st('d19') + .35 + i * .5 for i in range(3)]
ev['stats_rows'] = [S['stats']['start'] + .35 + i * .38 for i in range(5)]
ev['fight_r1'] = en('d2') + .2; ev['fight_go'] = ev['fight_r1'] + .9
ev['dash'] = st('n12') + .05; ev['punch'] = st('n12') + .42
ev['kick'] = st('d18') + .32
ev['ras_charge'] = en('n8') + .12; ev['clash'] = st('d3') + .4
ev['beam'] = en('d20') + .05
ev['poof'] = en('n2') - .1
ev['muda'] = [st('d4') + x for x in (.03, .47, .82, 1.21, 1.67, 1.95)]
ev['ukick'] = [st('n14') + x for x in (.05, .79, 1.54, 2.44)]
ev['slam'] = st('n14') + 4.02
ev['regen'] = st('d21') + .5
ev['ts1'] = st('d5') + .72; ev['knives'] = st('d13') + .2; ev['tr1'] = en('d8') + .08
ev['log_hit'] = ev['tr1'] + .2
ev['leap'] = st('d15') + .55; ev['ts2'] = st('d10') + .52
ev['rr_drop'] = en('d6') + .12; ev['rr_hit'] = ev['rr_drop'] + .4
ev['tr2'] = en('d16') + .06; ev['fake_ko'] = ev['tr2'] + .45
ev['twist_poof'] = S['twist']['start'] + .2
ev['sage_open'] = st('n10') + .1
ev['kcm'] = st('n4') + .35
ev['ts3'] = st('d10b') + .5
ev['ting'] = [st('d11') + x for x in (.04, .25, .43, .67)]
ev['nodmg'] = en('d11') + .05; ev['tr3'] = en('d11') + .55
ev['rs_form'] = st('n6'); ev['throw'] = en('n6') + .12; ev['rs_hit'] = ev['throw'] + .5
ev['dawn'] = ev['rs_hit'] + .55
ev['twinkle'] = en('d12') - .05; ev['ko'] = en('d12') + .3
ev['win_title'] = S['winner']['start'] + .15
ev['reasons'] = [en('n7') + .35 + i * .85 for i in range(4)]
ev['stops'] = [[ev['ts1'], ev['tr1']], [ev['ts2'], ev['tr2']], [ev['ts3'], ev['tr3']]]

# health keyframes: [time, value]
ev['hpN'] = [[0, 100], [ev['kick'], 88], [ev['clash'], 80], [ev['beam'] + .12, 72], [ev['tr2'] + .12, 0], [ev['twist_poof'] + .35, 72]]
ev['hpD'] = [[0, 100], [ev['clash'], 90]] + [[k + .04, 86 - 4 * i] for i, k in enumerate(ev['ukick'])] + [[ev['slam'], 60], [ev['regen'], 60], [ev['regen'] + 1.6, 75], [ev['rs_hit'] + .1, 0]]

def rnd(v):
    if isinstance(v, list): return [rnd(x) for x in v]
    return round(v, 3)
ev = {k: rnd(v) for k, v in ev.items()}
TL = dict(duration=round(t, 3), fps=30, scenes=scenes, cues=cues, ev=ev)
json.dump(TL, open(f'{P}/timeline.json', 'w'), indent=1)
open(f'{P}/timeline.js', 'w').write('window.TL=' + json.dumps(TL) + ';')
print('duration', round(t, 2))
for s in scenes: print(f"{s['id']:9s} {s['start']:7.2f} {s['end']:7.2f}  ({s['end'] - s['start']:.2f})")
