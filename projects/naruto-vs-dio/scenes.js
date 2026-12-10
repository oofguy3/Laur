// Scenes for "Naruto vs DIO" + render(t).
const S = SC;

function sTitle(lt, t) {
  const k = eOut(P(lt, .05, .7));
  ctx.save(); poly([[0, 0], [1110, 0], [810, H], [0, H]]); ctx.clip();
  ctx.fillStyle = LG(0, 0, 1100, H, [[0, '#ffb02a'], [.5, '#ff6a14'], [1, '#a8200c']]); ctx.fillRect(0, 0, W, H);
  rays(430, 640, 24, t * .25, 'rgba(255,240,180,0.16)');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; speedLines(t, 430, 600, 30, 'rgba(255,255,255,0.16)', 4); ctx.restore();
  narutoBust(lerp(-380, 470, k), 610, 1.6, t, { expr: 'grin', mode: 'sage', look: .3 });
  ctx.restore();
  ctx.save(); poly([[1110, 0], [W, 0], [W, H], [810, H]]); ctx.clip();
  ctx.fillStyle = LG(W, 0, 800, H, [[0, '#5a1a8a'], [.6, '#2a0a4a'], [1, '#0a0418']]); ctx.fillRect(0, 0, W, H);
  rays(1500, 640, 24, -t * .25, 'rgba(255,210,90,0.12)');
  menacing(1200, 190, t, .75, 'ゴ', k, 4);
  dioBust(lerp(2300, 1460, k), 610, 1.6, t, { expr: 'menace', glowEyes: true, look: -.3 });
  ctx.restore();
  bolt(1110, -20, 810, H + 20, t, 9, '#ffe9a0', 16, 30, 14);
  const vk = P(lt, EV.title_vs, EV.title_vs + .3);
  if (vk > 0) {
    const [sx, sy] = shake(lt, 16 * (1 - P(lt, EV.title_vs + .25, EV.title_vs + .8)));
    ctx.save(); ctx.translate(960 + sx, 540 + sy); const sc = lerp(3, 1, eOut(vk)); ctx.scale(sc, sc); ctx.rotate(-.1);
    txt('VS', 0, 0, { font: 'Bangers', size: 330, fill: LG(0, -150, 0, 150, [[0, '#fff6b0'], [.5, '#ffd23f'], [1, '#ff7a1a']]), stroke: '#1a0a10', sw: 26, alpha: clamp(vk * 3), glow: 'rgba(255,200,80,0.8)', blur: 40 });
    ctx.restore(); flash(lt, EV.title_vs, .25, .8);
  }
  const nk = eOut(P(lt, EV.title_name, EV.title_name + .35));
  if (nk > 0) {
    txt('NARUTO', 90 - (1 - nk) * 300, 975, { font: 'Bangers', size: 150, align: 'left', fill: '#fff', stroke: '#1a0a10', sw: 18, ls: 4, alpha: nk });
    txt('DIO', 1830 + (1 - nk) * 300, 975, { font: 'Bangers', size: 150, align: 'right', fill: '#ffd23f', stroke: '#1a0a10', sw: 18, ls: 6, alpha: nk });
  }
  const wk = P(lt, EV.title_sub, EV.title_sub + .3);
  if (wk > 0) { ctx.save(); ctx.translate(960, 105); const s = lerp(1.6, 1, eBack(wk)); ctx.scale(s, s); txt('WHO WOULD WIN?', 0, 0, { font: 'Bangers', size: 112, fill: '#fff', stroke: '#000', sw: 16, ls: 6, alpha: clamp(wk * 3) }); ctx.restore(); }
}

function cardRows(rows, times, x0, y0, t, col) {
  rows.forEach(([name, ic], i) => {
    const a = eOut(P(t, times[i], times[i] + .3)); if (a <= 0) return;
    const y = y0 + i * 104, x = x0 + (1 - a) * 80;
    ctx.save(); ctx.globalAlpha = a; rr(x, y - 42, 740, 84, 14); ctx.fillStyle = 'rgba(10,4,16,0.5)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = col; ctx.stroke();
    abilityIcon(ic, x + 50, y, t); txt(name, x + 102, y + 2, { size: 50, align: 'left', fill: '#fff', ls: 3 }); ctx.restore();
  });
}
function sNCard(lt, t) {
  ctx.fillStyle = LG(0, 0, W, H, [[0, '#ff9a2a'], [.6, '#e0540e'], [1, '#7a1a08']]); ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = .08; ctx.fillStyle = '#fff'; for (let i = -6; i < 30; i++) { const x = i * 120 + (t * 60) % 120; poly([[x, 0], [x + 50, 0], [x - 400, H], [x - 450, H]]); ctx.fill(); } ctx.restore();
  txt('ナルト', 1380, 600, { font: 'Dela', size: 400, fill: 'rgba(255,255,255,0.07)' });
  const k = eOut(P(lt, 0, .5)), op = talk('n13', t);
  const thumb = eBack(P(t, ce('n13') - 1.15, ce('n13') - .8));
  narutoBust(lerp(150, 500, k), 590, 1.5, t, { expr: op > .3 ? 'shout' : 'grin', thumb, look: .25, blink: blinkAt(lt, 2.9) });
  const pk = eOut(P(lt, .25, .7)), x0 = 1000 + (1 - pk) * 120;
  ctx.save(); ctx.globalAlpha = pk;
  txt('NARUTO', x0, 190, { font: 'Bangers', size: 190, align: 'left', fill: '#fff', stroke: '#2a0a04', sw: 18, ls: 4 });
  txt('UZUMAKI', x0 + 8, 318, { font: 'Bangers', size: 96, align: 'left', fill: '#ffd23f', stroke: '#2a0a04', sw: 14, ls: 8 });
  ctx.fillStyle = '#fff'; ctx.fillRect(x0, 384, 740 * pk, 6);
  txt('HIDDEN LEAF NINJA  ·  NINE-TAILS HOST', x0, 424, { size: 36, align: 'left', fill: '#fff', ls: 4 });
  ctx.restore();
  cardRows([['SHADOW CLONES', 'clone'], ['RASENGAN', 'ras'], ['SAGE MODE', 'sage'], ['NINE-TAILS CHAKRA', 'fire']], EV.ncard_ab, x0, 520, t, 'rgba(255,220,160,0.6)');
}
function sDCard(lt, t) {
  ctx.fillStyle = LG(0, 0, W, H, [[0, '#0a0418'], [.5, '#2a0a4a'], [1, '#5a1a8a']]); ctx.fillRect(0, 0, W, H);
  rays(1380, 520, 20, -t * .12, 'rgba(255,210,90,0.06)');
  txt('ディオ', 560, 600, { font: 'Dela', size: 400, fill: 'rgba(255,255,255,0.06)' });
  const k = eOut(P(lt, 0, .5)), op = talk('d19', t);
  menacing(1530, 120, t, .8, 'ゴ', P(lt, .1, .5), 4);
  dioBust(lerp(1800, 1400, k), 590, 1.5, t, { expr: op > .3 ? 'shout' : 'smug', hand: eBack(P(lt, .25, .7)), look: -.25, glowEyes: true });
  const pk = eOut(P(lt, .25, .7)), x0 = 140 - (1 - pk) * 120;
  ctx.save(); ctx.globalAlpha = pk;
  txt('DIO', x0, 210, { font: 'Bangers', size: 250, align: 'left', fill: '#ffd23f', stroke: '#14041e', sw: 20, ls: 10, glow: 'rgba(255,210,80,0.5)', blur: 30 });
  ctx.fillStyle = '#ffd23f'; ctx.fillRect(x0, 372, 740 * pk, 6);
  txt('VAMPIRE  ·  STAND USER', x0, 414, { size: 38, align: 'left', fill: '#fff', ls: 4 });
  ctx.restore();
  cardRows([['VAMPIRE BODY', 'vamp'], ['STAND: THE WORLD', 'world'], ['STOPS TIME', 'clock']], EV.dcard_ab, x0, 520, t, 'rgba(200,150,255,0.6)');
}
function sStats(lt, t) {
  ctx.fillStyle = LG(0, 0, W, 0, [[0, '#5a1e06'], [.5, '#120a22'], [1, '#2a0a4a']]); ctx.fillRect(0, 0, W, H);
  rays(960, 540, 18, t * .05, 'rgba(255,255,255,0.03)');
  const bk = eOut(P(lt, 0, .45));
  narutoBust(lerp(-220, 230, bk), 660, .92, t, { expr: 'grin', look: .4, blink: blinkAt(lt, 2.6) });
  dioBust(lerp(2140, 1690, bk), 660, .92, t, { expr: 'smug', look: -.4 });
  txt('STATS', 960, 105, { font: 'Bangers', size: 110, fill: '#fff', stroke: '#000', sw: 12, ls: 8, alpha: bk });
  const ROWS = [['STRENGTH', 8, 9], ['SPEED', 9, 9], ['DURABILITY', 9, 7], ['ABILITIES', 9, 10], ['BATTLE IQ', 8, 8]];
  ROWS.forEach(([name, a, b], i) => {
    const t0 = EV.stats_rows[i], k = eOut(P(t, t0, t0 + .5)), al = clamp((t - t0) / .15); if (al <= 0) return;
    const y = 240 + i * 110;
    ctx.save(); ctx.globalAlpha = al;
    rr(420, y - 34, 1080, 68, 12); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fill();
    txt(name, 960, y + 2, { size: 40, fill: '#fff', ls: 4 });
    const lw = a * 32 * k, rw = b * 32 * k;
    rr(828 - lw, y - 16, lw, 32, 8); ctx.fillStyle = LG(500, 0, 828, 0, [[0, '#ff6a14'], [1, '#ffb02a']]); ctx.fill();
    rr(1092, y - 16, rw, 32, 8); ctx.fillStyle = LG(1092, 0, 1420, 0, [[0, '#ffe27a'], [1, '#c99a17']]); ctx.fill();
    txt(String(Math.round(a * k)), 828 - lw - 36, y + 2, { size: 40, fill: '#ffb02a' });
    txt(String(Math.round(b * k)), 1092 + rw + 36, y + 2, { size: 40, fill: '#ffe27a' });
    ctx.restore();
  });
  const tt = S.stats.start + 2.45, tk = eOut(P(t, tt, tt + .3));
  if (tk > 0) { ctx.save(); ctx.globalAlpha = tk; rr(420, 790, 1080, 90, 14); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fill(); txt('TOTAL', 960, 836, { size: 50, fill: '#fff', ls: 6 }); txt('43', 640, 836, { font: 'Bangers', size: 84, fill: '#ffb02a', stroke: '#000', sw: 10 }); txt('43', 1280, 836, { font: 'Bangers', size: 84, fill: '#ffe27a', stroke: '#000', sw: 10 }); ctx.restore(); }
  const et = S.stats.start + 2.85;
  if (t > et) { const q = P(t, et, et + .25); ctx.save(); ctx.translate(960, 560); ctx.rotate(-.1); const s = lerp(2.2, 1, eOut(q)); ctx.scale(s, s); txt('DEAD EVEN?!', 0, 0, { font: 'Bangers', size: 170, fill: '#ff3b4e', stroke: '#fff', sw: 14, ls: 6, alpha: clamp(q * 3), glow: 'rgba(255,40,60,0.7)', blur: 30 }); ctx.restore(); }
}

function fightBanner(t) {
  const r1 = EV.fight_r1, go = EV.fight_go;
  if (t >= r1 && t < go) {
    const k = eOut(P(t, r1, r1 + .25)), a = 1 - P(t, go - .12, go);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 440 - 90 * k, W, 180 * k);
    txt('ROUND 1', 960 + (1 - k) * 400, 452, { font: 'Bangers', size: 150, fill: '#fff', stroke: '#000', sw: 14, ls: 12 }); ctx.restore();
  } else if (t >= go && t < go + 1.05) {
    const q = P(t, go, go + .22), a = 1 - P(t, go + .8, go + 1.05);
    ctx.save(); ctx.translate(960, 450); const s = lerp(3, 1, eOut(q)); ctx.scale(s, s); ctx.rotate(-.06);
    txt('FIGHT!', 0, 0, { font: 'Bangers', size: 260, fill: LG(0, -120, 0, 120, [[0, '#fff6b0'], [.5, '#ffd23f'], [1, '#ff5a1a']]), stroke: '#1a0a10', sw: 22, ls: 8, alpha: a * clamp(q * 3), glow: 'rgba(255,140,40,0.8)', blur: 40 });
    ctx.restore(); flash(t, go, .2, .6);
  }
}
function sStandoff(lt, t) {
  const n1a = cs('n1') - .08, d2a = cs('d2') - .08, r1 = EV.fight_r1;
  if (t >= n1a && t < d2a) {
    bgBurst(t, '#ff9a2a', '#7a1a04', 760, 520, .12);
    const op = talk('n1', t);
    narutoBust(780, 600, 1.75, t, { expr: op > .3 ? 'shout' : 'grin', thumb: eBack(P(t, ce('n1') - .95, ce('n1') - .6)), look: .35, blink: blinkAt(t, 2.7) });
    return;
  }
  if (t >= d2a && t < r1) {
    bgBurst(t, '#5a1a8a', '#0a0418', 1150, 520, -.12);
    menacing(1480, 170, t, .8, 'ゴ', P(t, d2a, d2a + .3), 4);
    const op = talk('d2', t);
    dioBust(1120, 600, 1.75, t, { expr: op > .3 ? 'shout' : 'smug', hand: eBack(P(t, d2a + .15, d2a + .5)), look: -.35, glowEyes: true });
    return;
  }
  const s0 = S.standoff.start, we = ce('d1');
  const nx = t < we ? lerp(360, 660, P(t, s0 + .2, we)) : 660;
  const z = t < n1a ? 1 + P(t, s0, n1a) * .12 : 1.05;
  beginWorld(t, 1010, 580, z);
  const fight = t >= r1;
  fighter('dio', DX0, 0, 1.25, fight ? 'guard' : 'cross', t, { ground: GROUND, face: -1, expr: 'smug' });
  fighter('naruto', nx, 0, 1.25, t < we ? walkPose((t - s0) * 7.5) : (fight ? 'guard' : 'idle'), t, { ground: GROUND, expr: 'grin', blink: blinkAt(t, 3.3) });
  endWorld();
  if (t < n1a) menacing(1480, 280, t, .7, 'ゴ', P(t, cs('d1'), cs('d1') + .3), 4);
  fightBanner(t);
}

function sClash(lt, t) {
  const p = EV.punch, kk = EV.kick, rc = EV.ras_charge, cl = EV.clash, n8 = cs('n8');
  let nx = NX0, np = 'guard', dx = DX0, dp = 'guard', ras = 0, nE = 'determined', dE = 'smug';
  if (t >= EV.dash && t < p) { nx = lerp(NX0, 1180, eIn(P(t, EV.dash, p))); np = 'dash'; nE = 'shout'; }
  else if (t >= p && t < kk) { nx = 1180 - Math.sin(Math.min(t - p, .3) * 10) * 6; np = 'punch'; dp = 'block'; nE = 'shout'; dE = t > cs('d18') ? 'shout' : 'smug'; }
  else if (t >= kk && t < n8) { const q = P(t, kk, kk + .5); nx = lerp(1180, 640, eOut(q)); np = q < .6 ? 'hurt' : mixPose('crouch', 'guard', P(t, kk + .5, kk + .9)); dp = t < kk + .3 ? 'kick' : 'guard'; nE = 'hurt'; }
  else if (t >= n8 && t < rc) { nx = 640; np = 'holdOrb'; ras = eOut(P(t, n8, n8 + .6)); nE = 'shout'; }
  else if (t >= rc && t < cl) { nx = lerp(640, 1130, eIn(P(t, rc, cl))); np = 'orbRun'; ras = 1; nE = 'shout'; dE = 'shout'; }
  else if (t >= cl) { const q = P(t, cl, cl + .6); nx = lerp(1130, 880, eOut(q)); np = q < .55 ? 'hurt' : 'guard'; dx = lerp(DX0, 1490, eOut(q)); dp = q < .55 ? 'hurt' : 'guard'; ras = 1 - P(t, cl, cl + .12); nE = q < .55 ? 'hurt' : 'determined'; }
  if (t < EV.dash) nx = NX0;
  const cx = (nx + dx) / 2 + 30, z = 1.12 + .12 * P(t, cl - .3, cl) * (1 - P(t, cl + .3, cl + .9));
  beginWorld(t, cx, 610, z);
  if (np === 'dash' || np === 'orbRun') { ctx.save(); ctx.globalAlpha = .5; for (let i = 1; i <= 3; i++) fighter('naruto', nx - i * 55, 0, 1.25, np, t, { ground: GROUND, alpha: .25 / i, expr: nE }); ctx.restore(); }
  const wa = P(t, cs('d3') - .1, cs('d3') + .15) * (1 - P(t, cl + .7, cl + 1.1));
  if (wa > 0) theWorld(dx + 95, GROUND - 160, 1.0, t, { face: -1, alpha: wa * .92, arms: [[.5, 2.3], lerpA([1.0, 2.45], [1.25, 1.3], P(t, cl - .15, cl))] });
  fighter('dio', dx, 0, 1.25, dp, t, { ground: GROUND, face: -1, expr: dE });
  const N = fighter('naruto', nx, 0, 1.25, np, t, { ground: GROUND, expr: nE, wind: np === 'dash' || np === 'orbRun' ? 1.6 : 1 });
  if (ras > 0) { const hp = N.wp(N.sk.armF[2]); rasengan(hp[0] + 26, hp[1] - 2, 46 * ras, t); }
  impactStar(1330, 650, t - p, .8, '#fff', '#ffd23f', 3, .25);
  impactStar(1235, 735, t - kk, 1.1, '#fff', '#ff5a3a', 4, .3);
  if (t >= cl) { const q = t - cl; ctx.save(); ctx.globalCompositeOperation = 'lighter'; glowDot(1285, 640, 520 * (1 - P(q, .2, .8)) + 80, '140,200,255', 1 - P(q, .1, .8)); ctx.restore(); shockRing(1285, 640, q, 700, '200,235,255', .6, 40); shockRing(1285, 640, q - .1, 500, '255,230,150', .5, 26); impactStar(1285, 640, q, 2.4, '#fff', '#8fd8ff', 7, .4); sparks(1285, 640, q, 11, 26, '200,240,255', 900, .6); }
  endWorld();
  if (t >= kk && t < kk + .7) sfxWord('BAM!', 1040, 380, t - kk, { size: 150, fill: '#ff5a3a', rot: -.15 });
  if (t >= cl) { sfxWord('KA-BOOM!', 960, 330, t - cl, { size: 190, fill: '#8fd8ff', dur: 1.0, rot: -.08 }); flash(t, cl, .18, 1); }
  flash(t, p, .06, .5);
}

function sRipper(lt, t) {
  const bt = EV.beam;
  if (t < bt - .06) {
    bgBurst(t, '#6a0a1a', '#12020a', 960, 520, .2);
    const op = talk('d20', t), g = P(t, cs('d20'), ce('d20')), s = 1.85 + g * .3;
    dioBust(960, 590 + Math.sin(t * 40) * 2 * g, s, t, { expr: op > .3 ? 'shout' : 'menace', glowEyes: true });
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const sd of [-1, 1]) glowDot(960 + sd * 44 * s, 590 + 11 * s, 30 + 90 * g, '255,70,70', .35 + .55 * g); ctx.restore();
    return;
  }
  const q = t - bt;
  beginWorld(t, 900, 600, 1.0);
  const ck = P(q, -.06, .04) * (1 - P(q, .55, .85));
  const N = fighter('naruto', NX0, 0, 1.25, mixPose('guard', 'crouch', ck), t, { ground: GROUND, expr: q < .8 ? 'hurt' : 'determined' });
  const D = fighter('dio', 1450, 0, 1.25, q < .6 ? 'point' : 'cross', t, { ground: GROUND, face: -1, expr: q < .4 ? 'shout' : 'smug' });
  if (q < .5) {
    const hp = D.wp(D.sk.head), a = 1 - P(q, .28, .5);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
    for (const dy of [-5, 7]) { ctx.strokeStyle = `rgba(200,240,255,${a})`; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(hp[0] - 22, hp[1] + dy); ctx.lineTo(-200, 470 + dy * 4); ctx.stroke(); ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = 5; ctx.stroke(); }
    ctx.restore();
  }
  const hh = N.wp(N.sk.head); sparks(hh[0] + 10, hh[1] - 30, q - .02, 5, 10, '255,120,120', 400, .4);
  endWorld();
  sfxWord('GRAZED!', 640, 360, q - .05, { size: 120, fill: '#ff5a5a', rot: -.12, dur: .8 });
  sfxWord('SLICE!', 300, 280, q - .12, { size: 110, fill: '#bfefff', rot: .1, dur: .8 });
  flash(t, bt, .08, .6);
}

const CLONES = [[440, 0], [560, 1], [840, 2], [960, 3], [320, 4], [1080, 5]];
function sClones(lt, t) {
  const pf = EV.poof, d4 = cs('d4');
  const m = eOut(P(t, pf, pf + .5));
  const z = t < pf ? lerp(1.55, 1.4, P(t, S.clones.start, pf)) : lerp(1.4, 1.0, m);
  beginWorld(t, t < pf ? 760 : lerp(760, 960, m), t < pf ? 690 : lerp(690, 600, m), z);
  const wa = P(t, d4 - .25, d4) * (1 - P(t, ce('d4') + .1, ce('d4') + .4));
  if (wa > 0) theWorld(DX0 + 85, GROUND - 160, 1.0, t, { face: -1, alpha: wa * .9, arms: [[1.2, 1.3], [1.35, 1.25]] });
  fighter('dio', DX0, 0, 1.25, wa > .5 ? 'spread' : 'cross', t, { ground: GROUND, face: -1, expr: wa > .5 && t < ce('d4') ? 'shout' : 'smug' });
  if (wa > .3 && t < ce('d4')) barrage(DX0 - 40, 600, 1250, 650, t, 1, 3, 14, 110);
  CLONES.forEach(([x0, i]) => {
    if (t < pf) return;
    const pt = EV.muda[i], arr = 1250, sp = 1500, ts = pt - (arr - x0) / sp;
    if (t >= pt) { poof(arr, GROUND - 160, t - pt, 1.05, 50 + i); return; }
    let x = x0, pose = 'guard';
    if (t >= ts) { x = lerp(x0, arr, (t - ts) / (pt - ts)); pose = runPose(t * 16 + i, .6, true); }
    fighter('naruto', x, 0, 1.2, pose, t, { ground: GROUND, expr: 'shout', wind: 1.4 });
    poof(x0, GROUND - 160, t - pf, 1.1, 30 + i, i === 2);
  });
  fighter('naruto', NX0, 0, 1.25, t < pf + .25 ? 'sign' : 'guard', t, { ground: GROUND, expr: t < ce('n2') ? 'shout' : 'grin' });
  if (t < pf + .2) { const k = P(t, cs('n2'), pf); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glowDot(NX0 + 30, GROUND - 250, 160 * k, '120,200,255', .5 * k); ctx.restore(); }
  endWorld();
  EV.muda.forEach((mt, i) => { const r = RNG(70 + i); sfxWord('MUDA!', 1060 + r() * 520, 330 + r() * 280, t - mt, { size: 110 + r() * 40, fill: '#ffd447', rot: (r() - .5) * .5, dur: .5 }); });
}

function dioAirH(t) {
  const K = EV.ukick, hs = [210, 400, 590, 770]; let h = 0;
  for (let i = 0; i < 4; i++) if (t >= K[i]) h = lerp(i ? hs[i - 1] : 0, hs[i], eOut(clamp((t - K[i]) / .38)));
  const f0 = EV.slam - .32; if (t >= f0) h = lerp(770, 0, eIn(clamp((t - f0) / .32)));
  return h;
}
function sBarrage(lt, t) {
  const K = EV.ukick, sl = EV.slam;
  if (t < cs('d21') - .25) {
    const h = dioAirH(t), dHip = GROUND - 150 - h;
    beginWorld(t, 1320, 610 - h * .85, .95);
    if (t < sl) fighter('dio', DX0, dHip, 1.25, t < K[0] ? 'guard' : 'hurt', t, { face: -1, rot: t > K[0] ? Math.sin((t - K[0]) * 6) * .35 - .25 : 0, expr: 'shock' });
    else fighter('dio', DX0 + 20, GROUND - 46, 1.25, 'hurt', t, { face: -1, rot: -1.45, expr: 'shock' });
    K.forEach((k, i) => {
      const l2 = t - k; if (l2 < -.08 || l2 > .9) return;
      const hb = i ? [210, 400, 590][i - 1] : 0, face = i % 2 ? -1 : 1;
      const cx2 = DX0 - 72 * face, cy2 = GROUND - 150 - hb + 150, fall = l2 > .15 ? (l2 - .15) ** 2 * 1500 : 0;
      if (l2 < .62) fighter('naruto', cx2, cy2 + fall, 1.2, l2 < 0 ? 'crouch' : 'kickUp', t, { expr: 'shout', face });
      poof(cx2, cy2 - 30, l2 + .08, .9, 80 + i);
      if (l2 > .58) poof(cx2, cy2 + fall - 40, l2 - .58, .9, 90 + i);
      impactStar(DX0, GROUND - 150 - hb + 30, l2, .9, '#fff', '#ff9a2a', 20 + i, .25);
    });
    const ht = sl - .78;
    if (t > ht - .06 && t < sl + .45) {
      let nx2 = DX0 + 40, ny, pose;
      if (t < sl - .32) { ny = GROUND - 150 - 770 - 200; pose = mixPose('heel', 'heel', 0); }
      else if (t < sl) { const q = eIn(P(t, sl - .32, sl)); ny = lerp(GROUND - 150 - 770 - 200, GROUND - 330, q); pose = mixPose('heel', 'crouch', q); }
      else { nx2 = DX0 - 230; ny = GROUND - 150; pose = 'crouch'; }
      fighter('naruto', nx2, ny, 1.25, pose, t, { expr: 'shout', face: t < sl ? 1 : 1, ground: t >= sl ? GROUND : null });
      poof(DX0 + 40, GROUND - 150 - 770 - 220, t - ht + .06, 1.1, 99);
    }
    if (t >= sl) { dustCloud(DX0, GROUND, t - sl, 41, 1.6); shockRing(DX0, GROUND, t - sl, 700, '255,220,180', .6, 30, .25); impactStar(DX0, GROUND - 40, t - sl, 2.2, '#fff', '#ff9a2a', 9, .35); }
    endWorld();
    ['U!', 'ZU!', 'MA!', 'KI!'].forEach((s, i) => sfxWord(s, [700, 1220, 760, 1250][i], [330, 280, 360, 300][i], t - K[i], { size: 230, fill: '#ff9a2a', dur: .65, rot: i % 2 ? .12 : -.12 }));
    if (t >= sl) { sfxWord('KRA-KOOM!', 960, 300, t - sl, { size: 200, fill: '#ff7a2a', dur: 1.0 }); flash(t, sl, .2, .9); }
    return;
  }
  // regeneration
  const r0 = cs('d21') - .25;
  beginWorld(t, DX0 - 60, 640, 1.55);
  const up = P(t, r0, r0 + .7), op = talk('d21', t);
  const pose = up < 1 ? mixPose('crouch', 'idle', eOut(up)) : (t > cs('d21') + 1.0 ? mixPose('idle', 'jojo', eOut(P(t, cs('d21') + 1.0, cs('d21') + 1.35))) : 'idle');
  const D = fighter('dio', DX0, 0, 1.25, pose, t, { ground: GROUND, face: -1, expr: op > .3 ? 'shout' : 'smug' });
  const rk = P(t, EV.regen, EV.regen + 1.8), r = RNG(3);
  for (let i = 0; i < 16; i++) { const ph = (t * .7 + r()) % 1, x = DX0 - 60 + r() * 120, y = GROUND - 120 - r() * 200 - ph * 160; smokeBall(x, y, 30 + ph * 40, .45 * (1 - ph) * (1 - rk * .7), '255,255,255'); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 10; i++) { const ph = (t * .9 + i * .1) % 1; const x = DX0 - 70 + ((i * 37) % 140); txt('+', x, GROUND - 200 - ph * 260, { font: 'Anton', size: 50, fill: `rgba(120,255,160,${(1 - ph) * .8 * (1 - P(t, EV.regen + 1.6, EV.regen + 2))})` }); } ctx.restore();
  endWorld();
  if (t > EV.regen) sfxWord('REGEN +15%', W - 470, 190, t - EV.regen, { size: 70, fill: '#7dff9a', dur: 2.0, rot: 0, font: 'Anton', sw: 10 });
}

// ---------- time stop 1 ----------
const KN = Array.from({ length: 12 }, (_, i) => { const a = -Math.PI + (i / 12) * TAU + .15, r = 200 + (i % 3) * 26; return [Math.cos(a) * r, Math.sin(a) * r * .9]; });
function sStop1(lt, t) {
  const bA = cs('d13') - .12, bB = EV.tr1 + .62, bC = cs('d14') - .05;
  if (t < bA) {
    beginWorld(t, DX0 - 60, 600, 1.45); endWorld();
    const wa = P(t, cs('d5') - .1, cs('d5') + .25), op = talk('d5', t);
    const drawM = () => { theWorld(DX0 + 90, GROUND - 165, 1.05, t, { face: -1, alpha: wa * .95, arms: [[-1.3, -1.6], [1.9, 2.2]] }); fighter('dio', DX0, 0, 1.25, mixPose('cross', 'spread', eOut(P(t, cs('d5'), cs('d5') + .3))), t, { ground: GROUND, face: -1, expr: op > .3 ? 'shout' : 'menace' }); };
    const st = inStop(t); if (!st) camOnly(drawM);
    const [sx, sy] = toScreen(DX0, GROUND - 250); tsGrade(t, sx, sy);
    if (st) camOnly(drawM);
    return;
  }
  if (t < bB) {
    beginWorld(t, 1040, 600, 1.05);
    const NXs = 760, nc = [NXs, GROUND - 235];
    if (t < EV.log_hit) fighter('naruto', NXs, 0, 1.25, 'guard', t, { ground: GROUND, expr: 'determined' });
    const fly = P(t, EV.tr1, EV.log_hit);
    KN.forEach(([kx, ky], i) => {
      const at = EV.knives + i * .07; if (t < at || t > EV.log_hit) return;
      const ang = Math.atan2(-ky, -kx); const k2 = eIn(fly);
      knife(nc[0] + kx * (1 - k2 * .75), nc[1] + ky * (1 - k2 * .75), ang, 1.1, 1 - P(t, at, at + .3));
    });
    endWorld();
    const throwing = t >= cs('d13') && t < EV.knives + .95;
    const drawM = () => { const D = fighter('dio', 1290, 0, 1.25, t > EV.log_hit ? 'block' : throwing ? (Math.floor(t * 8) % 2 ? 'spread' : 'point') : 'jojo', t, { ground: GROUND, face: -1, expr: t > EV.log_hit ? 'shock' : talk('d13', t) + talk('d8', t) > .3 ? 'shout' : 'smug' }); if (throwing) { const hp = D.wp(D.sk.armF[2]); for (let j = 0; j < 3; j++) knife(hp[0] - 8, hp[1] - 10 + j * 10, Math.PI + (j - 1) * .3, .8); } };
    const st = inStop(t); if (!st) camOnly(drawM);
    const [sx, sy] = toScreen(1290, GROUND - 250); tsGrade(t, sx, sy);
    if (st) camOnly(drawM);
    camOnly(() => { poof(NXs, GROUND - 200, t - EV.log_hit, 1.6, 12); });
    if (t > EV.log_hit) sfxWord('A LOG?!', 760, 330, t - EV.log_hit - .25, { size: 130, fill: '#ffd23f', dur: 1.2 });
    if (t > EV.tr1 && t < EV.log_hit + .2) sfxWord('THUNK!', 1000, 420, t - EV.log_hit, { size: 120, fill: '#fff', dur: .5 });
    return;
  }
  if (t < bC) {
    beginWorld(t, 300, 150, 1.15);
    const op = talk('n9', t), sec = t > cs('n9') + 1.5;
    fighter('naruto', 205, 0, 1.25, sec ? 'thumbs' : 'sign', t, { ground: 778 - 300, expr: op > .3 ? 'shout' : 'grin', blink: blinkAt(t, 2.4) });
    endWorld();
    return;
  }
  bgBurst(t, '#a0101a', '#1a0206', 960, 520, .25);
  menacing(1350, 140, t, .9, 'ド', 1, 4); menacing(260, 640, t, .7, 'ド', 1, 3);
  const op = talk('d14', t);
  dioBust(960, 600 + Math.sin(t * 50) * 3, 1.8, t, { expr: op > .3 ? 'shout' : 'angry', glowEyes: true });
}

// ---------- time stop 2 ----------
function sStop2(lt, t) {
  const bA = cs('d10') - .1, bB = EV.rr_drop;
  if (t < bA) {
    beginWorld(t, 1080, 600 - P(t, EV.leap, bA) * 300, 1.0);
    const jump = t >= EV.leap, h = jump ? (t - EV.leap) * 1500 : 0;
    fighter('naruto', 760, 0, 1.25, 'guard', t, { ground: GROUND, expr: 'determined' });
    const op = talk('d15', t);
    if (!jump) fighter('dio', DX0, 0, 1.25, t > EV.leap - .35 ? 'crouch' : 'point', t, { ground: GROUND, face: -1, expr: op > .3 ? 'shout' : 'menace' });
    else { fighter('dio', DX0 - (t - EV.leap) * 300, GROUND - 150 - h, 1.25, 'leap', t, { face: -1, expr: 'shout' }); dustCloud(DX0, GROUND, t - EV.leap, 61, .9); }
    endWorld();
    return;
  }
  if (t < bB) {
    // sky shot: DIO high above, in front of the moon
    skyBG(t, 0);
    const mx = 960, my = 470;
    ctx.fillStyle = RG(mx, my, 200, 900, [[0, 'rgba(210,220,255,0.4)'], [1, 'rgba(210,220,255,0)']]); ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = RG(mx - 60, my - 60, 20, 330, [[0, '#ffffff'], [1, '#dfe6fa']]); circ(mx, my, 330); ctx.fill();
    ctx.fillStyle = 'rgba(170,180,215,0.45)'; for (const [dx, dy, r2] of [[-90, -70, 60], [80, 90, 50], [110, -110, 30], [-40, 130, 36]]) { circ(mx + dx, my + dy, r2); ctx.fill(); }
    layer(.4, 960, 900, 1, 0, 0, () => cairo(9, 1180, '#130f28', 1.3, { c: '#ffb860', a: .6 }, t));
    const rk = P(t, cs('d6') - .05, cs('d6') + .2), up = (t - bA) * 20;
    const drawM = () => {
      if (rk > 0) { ctx.save(); ctx.translate(960, 330 - up); roadRoller(0, 0, 1.2 * eBack(rk), t, {}); ctx.restore(); }
      fighter('dio', 960, 610 - up, 1.6, rk > 0 ? 'lift' : 'leap', t, { face: -1, expr: 'shout' });
    };
    const st = inStop(t); if (!st) drawM();
    tsGrade(t, 960, 470 - up);
    if (st) drawM();
    if (rk > 0 && rk < 1) flash(t, cs('d6') - .05, .2, .7);
    return;
  }
  // drop, pound, resume
  beginWorld(t, 980, 560, 1.0);
  const rh = EV.rr_hit, tr = EV.tr2, d7 = cs('d7'), d16 = cs('d16');
  const ry = lerp(-520, GROUND + 40, eIn(P(t, EV.rr_drop, rh)));
  const sq = t < rh ? 0 : .18 + .37 * P(t, d7, ce('d7'));
  if (t < rh + .02) fighter('naruto', 760, 0, 1.25, 'guard', t, { ground: GROUND, expr: 'hurt' });
  const dustT = t < tr ? Math.min(t - rh, .16) : .16 + (t - tr);
  if (t >= rh && t < tr + .05) dustCloud(760, GROUND, dustT, 71, 1.4);
  endWorld();
  const drawM = () => {
    if (t < tr + .05) roadRoller(760, ry, 1.25, t, { squash: sq });
    const topY = ry - 200 * 1.25 * (1 - sq * .45);
    const jumpOff = P(t, d16 + .2, d16 + .75);
    const dx = lerp(760, 1180, eOut(jumpOff)), dy = lerp(topY - 160, GROUND - 150, eIn(jumpOff)) - Math.sin(jumpOff * Math.PI) * 160;
    const pounding = t >= d7 && t < ce('d7') + .1;
    if (pounding) theWorld(dx + 40, dy - 60, .95, t, { face: -1, alpha: .9, arms: [[1.0, .6], [1.2, .7]] });
    fighter('dio', dx, dy, 1.25, jumpOff >= 1 ? 'jojo' : pounding ? 'pound' : 'lift', t, { face: -1, expr: pounding ? 'shout' : 'menace' });
    if (pounding) barrage(dx - 10, dy - 40, 760, topY + 20, t, 1, 5, 14, 140);
  };
  const st = inStop(t); if (!st) camOnly(drawM);
  const [sx, sy] = toScreen(1180, GROUND - 250); tsGrade(t, sx, sy);
  if (st) camOnly(drawM);
  if (t >= rh) sfxWord('CRASH!', 760, 300, t - rh, { size: 170, fill: '#ffd23f', dur: .8 });
  if (t >= tr) { flash(t, tr, .25, .9); sfxWord('KA-BLAM!', 900, 320, t - tr, { size: 200, fill: '#ff5a3a', dur: 1.1 }); }
}

// ---------- twist ----------
function sTwist(lt, t) {
  const bA = cs('n3') - .1, bB = cs('d9') - .1;
  if (t < bA) {
    beginWorld(t, 900, 640, 1.2);
    fighter('dio', 1180, 0, 1.25, t > EV.twist_poof + .3 ? 'block' : 'jojo', t, { ground: GROUND, face: -1, expr: t > EV.twist_poof + .3 ? 'shock' : 'smug' });
    poof(760, GROUND - 120, t - EV.twist_poof, 1.5, 5);
    endWorld();
    if (t > EV.twist_poof + .15) sfxWord('POOF?!', 760, 380, t - EV.twist_poof - .15, { size: 150, fill: '#fff', dur: .8 });
    return;
  }
  if (t < bB) {
    beginWorld(t, -230, 150, 1.4);
    const op = talk('n3', t), opened = t > cs('n3') + 1.5;
    fighter('naruto', -260, 0, 1.4, 'meditate', t, { ground: 776 - 626, expr: op > .3 ? 'shout' : 'smirk', blink: !opened, wind: 1.2 });
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = RNG(8); for (let i = 0; i < 18; i++) { const a = r() * TAU + t * (.5 + r()), d = 120 + r() * 160; glowDot(-260 + Math.cos(a) * d, 30 + Math.sin(a) * d * .6, 14, '140,255,170', .5); } ctx.restore();
    endWorld();
    return;
  }
  bgBurst(t, '#4a1a7a', '#06020e', 960, 540, .3);
  for (let i = 0; i < 3; i++) bolt(200 + i * 700, -20, 300 + i * 650, H + 20, t + i, 30 + i, '#e0c8ff', 8, 60, 10);
  const z = 1.6 + eOut(P(t, cs('d9'), cs('d9') + .18)) * .5;
  dioBust(960, 600, z, t, { expr: 'shock' });
}

// ---------- power up ----------
function sPower(lt, t) {
  const bA = cs('k1') - .2, bB = cs('n4') - .1;
  if (t < bA) {
    const so = EV.sage_open, sage = t >= so;
    ctx.fillStyle = RG(960, 560, 60, 1300, [[0, sage ? '#ff9a3a' : '#3a6a3a'], [.5, sage ? '#7a2a10' : '#143018'], [1, '#05080a']]); ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = RNG(4);
    for (let i = 0; i < 60; i++) { const a0 = r() * TAU, ph = (r() + t * .35) % 1, d = 900 * (1 - ph), a = a0 + ph * 3; glowDot(960 + Math.cos(a) * d, 560 + Math.sin(a) * d * .7, 16 + r() * 14, r() < .5 ? '120,255,140' : '255,200,90', .7 * ph); }
    ctx.restore();
    rays(960, 560, 20, t * .2, 'rgba(255,255,255,0.05)');
    const op = talk('n10', t);
    narutoBust(960, 600, 1.8, t, { mode: sage ? 'sage' : 'base', expr: op > .3 ? 'shout' : 'determined', blink: !sage, look: 0 });
    if (sage) flash(t, so, .2, .5, '255,160,80');
    return;
  }
  if (t < bB) {
    ctx.fillStyle = RG(960, 450, 60, 1200, [[0, '#5a0a06'], [1, '#080102']]); ctx.fillRect(0, 0, W, H);
    const r = RNG(6); for (let i = 0; i < 10; i++) smokeBall(r() * W, 700 + r() * 380, 200 + r() * 160, .12, '255,80,40');
    const ka = P(t, bA, bA + .4), open = eOut(P(t, cs('k1') - .1, cs('k1') + .3));
    kuramaFace(960, 430, 1.12, t, { alpha: ka, open, grin: .4 + talk('k1', t) * .8 });
    SIL = '#050102'; fighter('naruto', 960, 0, 1.4, 'idle', t, { ground: 1060 }); SIL = null;
    return;
  }
  const kc = EV.kcm, k = t >= kc;
  beginWorld(t, 1000, 600, 1.05);
  fighter('dio', DX0, 0, 1.25, k ? 'block' : 'cross', t, { ground: GROUND, face: -1, expr: k ? 'shock' : 'smug' });
  const pose = !k ? mixPose('guard', 'raise', eOut(P(t, bB, kc))) : mixPose('raise', 'guard', eOut(P(t, kc + .4, kc + .9)));
  fighter('naruto', 760, 0, 1.25, pose, t, { ground: GROUND, mode: k ? 'kcm' : 'sage', expr: 'shout' });
  if (k) { const q = t - kc; shockRing(760, GROUND - 230, q, 900, '255,200,80', .7, 50); shockRing(760, GROUND - 230, q - .15, 700, '255,240,160', .6, 30); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glowDot(760, GROUND - 230, 700 * (1 - P(q, .3, 1.2)) + 50, '255,190,60', .9 * (1 - P(q, .2, 1.2))); ctx.restore(); }
  else { const q = P(t, bB, kc); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glowDot(760, GROUND - 230, 300 * q, '255,170,60', .6 * q); ctx.restore(); }
  endWorld();
  if (k) flash(t, kc, .3, 1, '255,240,200');
}

// ---------- time stop 3 ----------
function sStop3(lt, t) {
  const bA = EV.tr3 + .55, bB = cs('d17') - .05;
  if (t < bA) {
    beginWorld(t, 1060, 600, 1.08);
    fighter('naruto', 760, 0, 1.25, 'guard', t, { ground: GROUND, mode: 'kcm', expr: 'determined', noAura: false });
    endWorld();
    const dsh = P(t, EV.ts3 + .2, cs('d11')), back = P(t, EV.tr3, EV.tr3 + .4);
    const dx = back > 0 ? lerp(1010, 1380, eOut(back)) : lerp(DX0, 1010, eIO(dsh));
    const punching = t >= cs('d11') - .05 && t < ce('d11') + .05;
    const drawM = () => {
      if (punching || (t > cs('d10b') && t < EV.tr3)) theWorld(dx + 80, GROUND - 160, 1.0, t, { face: -1, alpha: .9, arms: punching ? [[1.2, 1.3], [1.3, 1.2]] : [[.5, 2.3], [1.0, 2.45]] });
      fighter('dio', dx, 0, 1.25, back > 0 ? (back < 1 ? 'hurt' : 'guard') : punching ? 'spread' : dsh > 0 && dsh < 1 ? 'dash' : 'point', t, { ground: GROUND, face: -1, expr: back > 0 ? 'shock' : 'shout' });
      if (punching) barrage(dx - 40, 600, 800, 660, t, 1, 7, 14, 120);
      EV.ting.forEach((tt, i) => { const r = RNG(40 + i); const x = 760 + r() * 80, y = 600 + r() * 140; sparks(x, y, t - tt, 50 + i, 16, '255,240,170', 700, .35); impactStar(x, y, t - tt, .7, '#fff', '#ffe27a', 60 + i, .2); });
    };
    const st = inStop(t); if (!st) camOnly(drawM);
    const [sx, sy] = toScreen(DX0, GROUND - 250); tsGrade(t, sx, sy);
    if (st) camOnly(drawM);
    EV.ting.forEach((tt, i) => sfxWord('TING!', [640, 900, 700, 980][i], [380, 330, 300, 400][i], t - tt, { size: 100, fill: '#fff6b0', dur: .4, rot: (i % 2 ? .15 : -.15) }));
    if (t > EV.nodmg) sfxWord('NO DAMAGE!', 720, 300, t - EV.nodmg, { size: 150, fill: '#ffd23f', dur: 1.2, rot: -.06 });
    return;
  }
  if (t < bB) {
    bgBurst(t, '#ffb02a', '#7a2a04', 900, 520, .15);
    const op = talk('n5', t);
    narutoBust(900, 600, 1.75, t, { mode: 'kcm', expr: op > .3 ? 'shout' : 'smirk', look: .3 });
    return;
  }
  bgBurst(t, '#3a1060', '#05020c', 960, 540, -.2);
  bolt(250, -20, 420, H + 20, t, 51, '#e0c8ff', 8, 60, 10); bolt(1650, -20, 1500, H + 20, t, 52, '#e0c8ff', 8, 60, 10);
  dioBust(980, 610 + Math.sin(t * 30) * 2, 1.75, t, { expr: 'shock', look: -.2 });
}

// ---------- finish ----------
function sFinish(lt, t) {
  const th = EV.throw, hit = EV.rs_hit, n11 = cs('n11') - .15;
  if (t < hit + .45) {
    beginWorld(t, 980, 560, 1.0);
    const thrown = t >= th;
    const D = t < hit + .1 ? fighter('dio', DX0, 0, 1.25, t > th ? 'block' : 'guard', t, { ground: GROUND, face: -1, expr: 'shock' }) : null;
    const N = fighter('naruto', 700, 0, 1.25, thrown ? 'throw' : mixPose('guard', 'raise', eOut(P(t, cs('n6'), cs('n6') + .4))), t, { ground: GROUND, mode: 'kcm', expr: 'shout' });
    const hp = N.wp(N.sk.armF[2]);
    if (!thrown) { const r = 175 * eOut(P(t, cs('n6'), ce('n6'))); rasenShuriken(hp[0] + 10, hp[1] - r - 20, r, t); }
    else if (t < hit) { const q = eIn(P(t, th, hit)); rasenShuriken(lerp(hp[0] + 120, DX0, q), lerp(hp[1] - 60, GROUND - 230, q), 175, t); }
    endWorld();
    if (t >= hit) { const q = P(t, hit, hit + .45); const [sx, sy] = toScreen(DX0, GROUND - 230); ctx.save(); ctx.globalCompositeOperation = 'lighter'; glowDot(sx, sy, 2600 * q + 200, '180,235,255', 1); ctx.restore(); ctx.fillStyle = `rgba(255,255,255,${eIn(q)})`; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#fff'; circ(sx, sy, 2300 * eOut(q)); ctx.fill(); }
    return;
  }
  if (t < n11) {
    beginWorld(t, 1060, 520, .95);
    fighter('naruto', 700, 0, 1.25, 'guard', t, { ground: GROUND, mode: 'kcm', expr: 'grin' });
    const q = P(t, hit + .45, EV.twinkle);
    if (q < 1) {
      const x = lerp(DX0, 1900, eOut(q)), y = lerp(650, 150, eOut(q)), s = lerp(1.25, .12, eOut(q));
      for (let i = 1; i < 8; i++) { const qq = Math.max(0, q - i * .03); smokeBall(lerp(DX0, 1900, eOut(qq)), lerp(650, 150, eOut(qq)), 50 * lerp(1.25, .12, eOut(qq)) + 20, .45 * (1 - i / 8), '255,220,190'); }
      fighter('dio', x, y, s, 'fly', t, { face: -1, rot: q * 14, expr: 'shout' });
    }
    endWorld();
    const tw = t - EV.twinkle; if (tw > 0 && tw < .8) { const [sx, sy] = [1500, 300]; ctx.save(); ctx.translate(sx, sy); ctx.rotate(tw * 2); const s = Math.sin(clamp(tw / .8) * Math.PI) * 1.2; ctx.scale(s, s); ctx.fillStyle = '#fff'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 30; poly([[0, -60], [10, -10], [60, 0], [10, 10], [0, 60], [-10, 10], [-60, 0], [-10, -10]]); ctx.fill(); ctx.restore(); }
    const wf = 1 - P(t, hit + .45, hit + 1.1); if (wf > 0) { ctx.fillStyle = `rgba(255,255,255,${wf})`; ctx.fillRect(0, 0, W, H); }
    return;
  }
  beginWorld(t, 760, 600, 1.5);
  const op = talk('n11', t);
  fighter('naruto', 700, 0, 1.25, t > cs('n11') + 1.2 ? 'pointSky' : 'idle', t, { ground: GROUND, mode: 'kcm', expr: op > .3 ? 'shout' : 'grin' });
  endWorld();
}

// ---------- winner ----------
function sWinner(lt, t) {
  ctx.fillStyle = RG(560, 560, 50, 1500, [[0, '#ffd36a'], [.35, '#ff7a1a'], [1, '#5a1004']]); ctx.fillRect(0, 0, W, H);
  rays(560, 560, 24, t * .1, 'rgba(255,255,220,0.12)');
  const bk = eOut(P(lt, 0, .5)), op = talk('n7', t);
  narutoBust(560, 600 + (1 - bk) * 80, 1.55, t, { expr: op > .3 ? 'shout' : 'grin', mode: 'sage', thumb: eBack(P(t, cs('n7') - .15, cs('n7') + .2)), look: .3, blink: blinkAt(lt, 3.2) });
  const wk = P(t, EV.win_title, EV.win_title + .3);
  if (wk > 0) {
    ctx.save(); ctx.translate(1390, 190); const s = lerp(1.8, 1, eOut(wk)); ctx.scale(s, s);
    txt('WINNER', 0, -70, { size: 64, fill: '#fff', ls: 22, alpha: clamp(wk * 3) });
    txt('NARUTO!', 0, 40, { font: 'Bangers', size: 190, fill: LG(0, -60, 0, 120, [[0, '#fff6b0'], [.5, '#ffd23f'], [1, '#ff7a1a']]), stroke: '#2a0804', sw: 20, ls: 8, alpha: clamp(wk * 3), glow: 'rgba(255,200,80,0.7)', blur: 40 });
    ctx.restore();
  }
  const R = [['log', 'SUBSTITUTION', 'TIME-STOP KNIVES HIT A LOG'], ['clone', 'SHADOW CLONES', 'THE ROAD ROLLER CRUSHED A COPY'], ['fire', 'NINE-TAILS CLOAK', 'TANKED THE MUDA RUSH'], ['sun', 'SUNRISE', 'BAD NEWS FOR A VAMPIRE']];
  R.forEach(([ic, k, v], i) => {
    const a = eOut(P(t, EV.reasons[i], EV.reasons[i] + .3)); if (a <= 0) return;
    const y = 420 + i * 132, x = 960 + (1 - a) * 90;
    ctx.save(); ctx.globalAlpha = a;
    rr(x, y - 56, 860, 112, 16); ctx.fillStyle = 'rgba(30,6,0,0.55)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#ffd23f'; ctx.stroke();
    abilityIcon(ic, x + 60, y, t);
    txt(k, x + 118, y - 22, { size: 34, align: 'left', fill: '#ffd23f', ls: 5 });
    txt(v, x + 118, y + 22, { size: 44, align: 'left', fill: '#fff', ls: 1 });
    ctx.restore();
  });
}

// ---------- overlays ----------
function fightClock(t) {
  if (t < EV.fight_go) return 99;
  let el = t - EV.fight_go; for (const [a, b] of EV.stops) { const s0 = Math.max(a + .35, EV.fight_go), s1 = Math.min(b, t); if (s1 > s0) el -= s1 - s0; }
  return Math.max(0, 99 - Math.floor(el));
}
function hpBar(x, y, w, h, v, v2, c1, c2, dir) {
  ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
  const sk = 18, path = (ww) => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(ww, 0); ctx.lineTo(ww - sk, h); ctx.lineTo(-sk, h); ctx.closePath(); };
  path(w); ctx.fillStyle = 'rgba(10,6,18,0.8)'; ctx.fill();
  if (v2 > v) { path(w * v2 / 100); ctx.fillStyle = '#ff3b4e'; ctx.fill(); }
  if (v > .1) { path(w * v / 100); ctx.fillStyle = LG(0, 0, 0, h, [[0, c2], [.5, c1], [1, c1]]); ctx.fill(); }
  path(w); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke();
  ctx.restore();
}
function hud(t) {
  const a = P(t, EV.fight_r1, EV.fight_r1 + .4) * (1 - P(t, S.winner.start - .4, S.winner.start));
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  const hn = keyed(EV.hpN, t, .3), hd = keyed(EV.hpD, t, .3), hn2 = keyed(EV.hpN, t - .45, .5), hd2 = keyed(EV.hpD, t - .45, .5);
  hpBar(176, 46, 660, 46, hn, hn2, '#ff8a1f', '#ffd27a', 1);
  hpBar(W - 176, 46, 660, 46, hd, hd2, '#f2c93a', '#fff3a0', -1);
  const mode = t > EV.kcm ? 'kcm' : t > EV.sage_open ? 'sage' : 'base';
  for (const [px, who] of [[92, 'n'], [W - 92, 'd']]) {
    ctx.save(); circ(px, 74, 62); ctx.fillStyle = who === 'n' ? '#ff8a1f' : '#5a1a8a'; ctx.fill(); ctx.clip();
    if (who === 'n') narutoBust(px + 4, 100, .4, t, { mode, expr: 'grin', noBody: true }); else dioBust(px - 4, 100, .4, t, { expr: t > EV.rs_hit ? 'shock' : 'smug', noBody: true });
    ctx.restore(); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; circ(px, 74, 62); ctx.stroke();
  }
  txt('NARUTO', 186, 124, { font: 'Bangers', size: 46, align: 'left', fill: '#ffb84a', stroke: '#000', sw: 8, ls: 3 });
  txt('DIO', W - 186, 124, { font: 'Bangers', size: 46, align: 'right', fill: '#ffd23f', stroke: '#000', sw: 8, ls: 4 });
  const st = stopState(t), frozen = st && !st.resume && st.frozen;
  rr(898, 26, 124, 92, 14); ctx.fillStyle = 'rgba(10,6,18,0.85)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = frozen ? '#8fe8ff' : '#fff'; ctx.stroke();
  txt(String(fightClock(t)), 960, 74, { font: 'Anton', size: 66, fill: frozen ? '#8fe8ff' : '#fff' });
  if (frozen) {
    const el = t - st.a, sec = Math.floor(el);
    ctx.save(); ctx.translate(960, 178);
    rr(-250, -34, 500, 68, 34); ctx.fillStyle = 'rgba(8,20,32,0.8)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#8fe8ff'; ctx.stroke();
    circ(-205, 0, 22); ctx.strokeStyle = '#8fe8ff'; ctx.lineWidth = 4; ctx.stroke(); const ha = (el % 1) * TAU - Math.PI / 2; ctx.beginPath(); ctx.moveTo(-205, 0); ctx.lineTo(-205 + Math.cos(ha) * 17, Math.sin(ha) * 17); ctx.stroke();
    txt('TIME STOPPED', -10, 2, { size: 40, fill: '#bff3ff', ls: 6 });
    txt(sec + 1 + 's', 205, 2, { size: 40, fill: '#fff' });
    ctx.restore();
  }
  // fake K.O.?
  const fk = t - EV.fake_ko; if (fk > 0 && t < EV.twist_poof) { ctx.save(); ctx.translate(960, 470); ctx.rotate(-.08); const s = lerp(2.4, 1, eOut(clamp(fk / .25))); ctx.scale(s, s); txt('K.O.?', 0, 0, { font: 'Bangers', size: 230, fill: '#ff3b4e', stroke: '#fff', sw: 16, ls: 10, alpha: clamp(fk / .1) * (1 - P(t, EV.twist_poof - .12, EV.twist_poof)) * (Math.sin(t * 20) > -.6 ? 1 : .5) }); ctx.restore(); }
  ctx.restore();
}
function koOverlay(t) {
  const k = t - EV.ko; if (k < 0 || k > 1.7) return;
  const q = eOut(clamp(k / .25)), a = 1 - P(k, 1.4, 1.7);
  ctx.save(); ctx.translate(960, 470); ctx.rotate(-.06); const s = lerp(3.5, 1, q); ctx.scale(s, s);
  txt('K.O.', 0, 0, { font: 'Bangers', size: 330, fill: LG(0, -150, 0, 150, [[0, '#ffe98a'], [.5, '#ff7a1a'], [1, '#c81a1a']]), stroke: '#1a0408', sw: 26, ls: 14, alpha: a * clamp(k / .08), glow: 'rgba(255,120,40,0.9)', blur: 40 });
  ctx.restore();
  flash(t, EV.ko, .2, .8);
}
const CALL = [
  ['n2', 'カゲブンシン', 'SHADOW CLONE JUTSU', '#ff9a2a', 0, 0, 880], ['n8', 'ラセンガン', 'RASENGAN', '#5ab8ff'], ['d3', 'ザ・ワールド', 'THE WORLD', '#ffd23f', 0, .5],
  ['d20', 'スペースリパー', 'SPACE RIPPER STINGY EYES', '#ff4a5a', 0, 1.8], ['n14', 'ナルトレンダン', 'NARUTO BARRAGE', '#ff9a2a', 3.15, .88, 830],
  ['d5', 'ザ・ワールド', 'ZA WARUDO!', '#c38bff', 0, 1.0, 880], ['n9', 'カワリミ', 'SUBSTITUTION JUTSU', '#ff9a2a', 0, 1.5], ['d10', 'ザ・ワールド', 'ZA WARUDO!', '#c38bff', 0, 0, 880],
  ['d6', 'ロードローラー', 'ROAD ROLLER DA!', '#ffd23f', 0, 0, 880], ['d7', 'ウリィィィ', 'WRYYYYY!', '#ff4a5a', 0, 1.5, 880], ['n10', 'センニンモード', 'SAGE MODE', '#ff7a3a', 0, 1.6],
  ['n4', 'キュウビチャクラモード', 'NINE-TAILS CHAKRA MODE', '#ffc928'], ['d10b', 'ザ・ワールド', 'ZA WARUDO!', '#c38bff', 0, 0, 880], ['n6', 'ラセンシュリケン', 'RASEN-SHURIKEN', '#7fdcff', 0, 0, 880],
  ['d12', 'ウリィィィィ', 'WRYYYYYYYY!', '#ff4a5a', 0, 2.7, 880],
];
function callouts(t) {
  for (const [id, jp, en, col, off = 0, dd, byO] of CALL) {
    const c = CUE[id], t0 = c.start + off, d = dd || Math.max(1.3, c.dur + .4), lt = t - t0;
    if (lt < 0 || lt > d) continue;
    const a = clamp(lt / .08) * (1 - P(lt, d - .2, d)), k = eBack(clamp(lt / .22)), by = byO || 330;
    ctx.save(); ctx.globalAlpha = a;
    ctx.save(); ctx.translate(960, by); ctx.rotate(-.05);
    const bw = W * 1.3 * eOut(clamp(lt / .18));
    ctx.fillStyle = 'rgba(8,4,16,0.7)'; ctx.fillRect(-bw / 2, -92, bw, 184); ctx.fillStyle = col; ctx.fillRect(-bw / 2, -92, bw, 8); ctx.fillRect(-bw / 2, 84, bw, 8);
    ctx.font = '150px Bangers'; ctx.letterSpacing = '4px'; const fs = Math.min(1, 1560 / ctx.measureText(en).width);
    const [sx, sy] = shake(lt, 6 * (1 - clamp(lt / .4))); ctx.translate(sx, sy); const sc = lerp(1.6, 1, k) * fs; ctx.scale(sc, sc);
    txt(en, 0, 8, { font: 'Bangers', size: 150, fill: col, stroke: '#0a0610', sw: 18, ls: 4, glow: col, blur: 22 });
    ctx.restore();
    const jk = eOut(clamp((lt - .05) / .25));
    txt(jp, 960 + (1 - jk) * 140, by > 540 ? by + 150 : by - 152, { font: 'Dela', size: 70, fill: '#fff', stroke: col, sw: 12, ls: 6, alpha: jk });
    ctx.restore();
  }
}
function parseWords(text) { let inHL = false; return text.split(' ').map(w => { if (w.startsWith('*')) inHL = true; const hl = inHL; if (w.replace(/^\*/, '').includes('*')) inHL = false; return { w: w.replace(/\*/g, ''), hl }; }); }
const SPK = { naruto: ['NARUTO', '#ff9a2a'], dio: ['DIO', '#ffd23f'], kurama: ['KURAMA', '#ff5a3a'] };
function captions(t) {
  for (let ci = 0; ci < TL.cues.length; ci++) {
    const c = TL.cues[ci], nx = TL.cues[ci + 1]; if (c.nocap) continue;
    let end = c.start + c.dur + .35; if (nx) end = Math.min(end, nx.start - .04); if (t < c.start - .05 || t > end) continue;
    const lt = t - c.start, a = clamp((lt + .05) / .12) * (1 - clamp((t - (end - .15)) / .15));
    const words = parseWords(c.text), [nm, col] = SPK[c.speaker], size = 60;
    ctx.save(); ctx.font = `${size}px Anton`; ctx.letterSpacing = '1px';
    const sp = ctx.measureText(' ').width, maxW = 1500; const lines = [[]]; let lw = 0;
    const total = words.reduce((s, w) => s + w.w.length + 1, 0); let acc = 0;
    words.forEach(w => { w.width = ctx.measureText(w.w).width; w.t0 = acc / total * c.dur * .9; acc += w.w.length + 1; if (lw + w.width > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(w); lw += w.width + sp; });
    const lh = size * 1.18, baseY = 990 - (lines.length - 1) * lh;
    ctx.fillStyle = LG(0, baseY - 150, 0, H, [[0, 'rgba(0,0,0,0)'], [1, `rgba(0,0,0,${.55 * a})`]]); ctx.fillRect(0, baseY - 150, W, H);
    txt(nm, W / 2, baseY - lh * .95, { font: 'Bangers', size: 44, fill: col, ls: 8, alpha: a, stroke: '#000', sw: 8 });
    lines.forEach((ln, li) => {
      const tw = ln.reduce((s, w) => s + w.width, 0) + sp * (ln.length - 1); let x = W / 2 - tw / 2; const y = baseY + li * lh;
      ln.forEach(w => { const k = clamp((lt - w.t0) / .14), pop = k < 1 ? lerp(.7, 1, eBack(k)) : 1, wa = a * clamp(k * 3); if (wa > 0) { ctx.save(); ctx.translate(x + w.width / 2, y); ctx.scale(pop, pop); txt(w.w, 0, 0, { size, fill: w.hl ? col : '#fff', stroke: '#000', sw: 12, alpha: wa, ls: 1 }); ctx.restore(); } x += w.width + sp; });
    });
    ctx.restore();
  }
}

const SCENES = { title: sTitle, ncard: sNCard, dcard: sDCard, stats: sStats, standoff: sStandoff, clash: sClash, ripper: sRipper, clones: sClones, barrage: sBarrage, stop1: sStop1, stop2: sStop2, twist: sTwist, power: sPower, stop3: sStop3, finish: sFinish, winner: sWinner };
window.render = function (t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over'; SIL = null;
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const sc = TL.scenes.find(s => t >= s.start && t < s.end) || TL.scenes[TL.scenes.length - 1];
  const lt = t - sc.start;
  ctx.save(); SCENES[sc.id](lt, t); ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  vignette(.45); grain(t);
  hud(t); koOverlay(t); callouts(t); captions(t);
  if (sc.id !== 'title') { const f = 1 - clamp(lt / .18); if (f > 0) { ctx.fillStyle = `rgba(255,255,255,${f * .55})`; ctx.fillRect(0, 0, W, H); } }
  if (t < .3) { ctx.fillStyle = `rgba(0,0,0,${1 - t / .3})`; ctx.fillRect(0, 0, W, H); }
  const endF = clamp((t - (TL.duration - .8)) / .8); if (endF > 0) { ctx.fillStyle = `rgba(0,0,0,${endF})`; ctx.fillRect(0, 0, W, H); }
};
