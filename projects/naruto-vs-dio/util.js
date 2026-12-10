// Shared drawing utilities for "Naruto vs DIO".
const W = 1920, H = 1080;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const ctx = cv.getContext('2d');
const TL = window.TL, EV = TL.ev;
const SC = {}; TL.scenes.forEach(s => SC[s.id] = s);
const CUE = {}; TL.cues.forEach(c => CUE[c.id] = c);
const cs = id => CUE[id].start, ce = id => CUE[id].start + CUE[id].dur;

const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const P = (t, a, b) => clamp((t - a) / (b - a));
const eOut = t => 1 - Math.pow(1 - t, 3);
const eIn = t => t * t * t;
const eIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const eBack = t => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const eEl = t => t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -9 * t) * Math.sin((t * 10 - .75) * TAU / 3) + 1;
function RNG(seed) { let s = seed >>> 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shake(t, amp, seed = 1) { return [(Math.sin(t * 53 + seed) + Math.sin(t * 31.7 + seed * 2)) * amp * .5, (Math.sin(t * 47.3 + seed * 3) + Math.sin(t * 29.1 + seed)) * amp * .5]; }
const seg = (p, a, l) => [p[0] + Math.sin(a) * l, p[1] + Math.cos(a) * l]; // a=0 points down, +PI/2 points forward (right)
const lerpA = (a, b, k) => a.map((v, i) => Array.isArray(v) ? lerpA(v, b[i], k) : lerp(v, b[i], k));
// value from keyframes [[t,v],...] easing between consecutive keys over `ramp` seconds
function keyed(keys, t, ramp = .45) { let v = keys[0][1], prev = v; for (const [tt, val] of keys) { if (t >= tt) { v = lerp(prev, val, eOut(clamp((t - tt) / ramp))); prev = val; } } return v; }

let SIL = null; // silhouette colour override
const LINE = '#120a14';
function fillStroke(fill, stroke = LINE, lw = 5) {
  if (SIL) { ctx.fillStyle = SIL; ctx.fill(); if (lw) { ctx.lineWidth = Math.max(1, lw * .6); ctx.strokeStyle = SIL; ctx.lineJoin = 'round'; ctx.stroke(); } return; }
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke && lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
}
function capsule(x1, y1, x2, y2, w, fill, outline = LINE, ow = 5) {
  ctx.lineCap = 'round';
  if (SIL) { fill = SIL; outline = null; }
  if (outline) { ctx.strokeStyle = outline; ctx.lineWidth = w + ow * 2; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
  ctx.strokeStyle = fill; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function ell(x, y, rx, ry, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); }
function circ(x, y, r) { ctx.beginPath(); ctx.arc(x, y, Math.abs(r), 0, TAU); }
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function LG(x0, y0, x1, y1, stops) { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function RG(x, y, r0, r1, stops) { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function poly(pts, close = true) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); if (close) ctx.closePath(); }
function glowDot(x, y, r, rgb, a = 1) { ctx.fillStyle = RG(x, y, 0, r, [[0, `rgba(${rgb},${a})`], [.4, `rgba(${rgb},${a * .4})`], [1, `rgba(${rgb},0)`]]); ctx.fillRect(x - r, y - r, r * 2, r * 2); }

function txt(s, x, y, o = {}) {
  const { font = 'Anton', size = 80, fill = '#fff', stroke = null, sw = 0, align = 'center', base = 'middle', alpha = 1, glow = null, ls = 0, blur = 30, italic = false } = o;
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.font = `${italic ? 'italic ' : ''}${size}px ${font}`; ctx.textAlign = align; ctx.textBaseline = base; ctx.letterSpacing = ls + 'px';
  if (stroke && sw) { ctx.lineJoin = 'round'; ctx.miterLimit = 2; ctx.strokeStyle = stroke; ctx.lineWidth = sw; ctx.strokeText(s, x, y); }
  if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = blur; }
  ctx.fillStyle = fill; ctx.fillText(s, x, y);
  ctx.restore();
}
function camera(cx, cy, z) { ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-cx, -cy); }

function rays(cx, cy, n, rot, fill, len = 2400, width = .09) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.fillStyle = fill;
  ctx.beginPath();
  for (let i = 0; i < n; i++) { const a = i / n * TAU; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a - width) * len, Math.sin(a - width) * len); ctx.lineTo(Math.cos(a + width) * len, Math.sin(a + width) * len); ctx.closePath(); }
  ctx.fill(); ctx.restore();
}
function speedLines(t, cx, cy, n, rgba, seed = 3, r0b = 520, rate = 2.2) {
  const r = RNG(seed); ctx.strokeStyle = rgba; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const a = r() * TAU, ph = r(), w = 2 + r() * 7; const k = ((t * rate + ph) % 1);
    const r0 = r0b + k * 800, r1 = r0 + 160 + r() * 360;
    ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.stroke();
  }
}
// horizontal motion lines (dash)
function hLines(t, y0, y1, n, rgba, dir = 1, seed = 5, speed = 3000) {
  const r = RNG(seed); ctx.strokeStyle = rgba; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const y = lerp(y0, y1, r()), len = 120 + r() * 420, w = 2 + r() * 6, ph = r() * 4000;
    const x = ((ph - t * speed * dir) % 2600 + 2600) % 2600 - 340;
    ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
  }
}
function smokeBall(x, y, rad, a, col = '255,255,255') { if (a <= 0 || rad <= 0) return; ctx.fillStyle = RG(x, y, 0, rad, [[0, `rgba(${col},${a})`], [.55, `rgba(${col},${a * .75})`], [1, `rgba(${col},0)`]]); circ(x, y, rad); ctx.fill(); }
// ninja smoke puff
function poof(x, y, lt, s = 1, seed = 1, txtOn = false) {
  if (lt < 0 || lt > 1.1) return;
  const r = RNG(seed), k = lt / 1.1;
  for (let i = 0; i < 11; i++) {
    const a = r() * TAU, d = (25 + r() * 70) * s, rad = (40 + r() * 45) * s * (.5 + eOut(clamp(lt / .25)) * .7 + k * .3);
    const px = x + Math.cos(a) * d * (.4 + eOut(k)), py = y + Math.sin(a) * d * .7 * (.4 + eOut(k)) - k * 50 * s;
    smokeBall(px, py, rad, (1 - eIn(k)) * .92, i % 3 ? '238,238,244' : '205,205,218');
  }
  if (txtOn && lt < .7) { const p = eBack(clamp(lt / .2)); ctx.save(); ctx.translate(x, y - 20 * s); ctx.rotate(-.12); ctx.scale(p * s, p * s); txt('POOF!', 0, 0, { font: 'Bangers', size: 78, fill: '#fff', stroke: '#222', sw: 12, ls: 3, alpha: 1 - P(lt, .5, .7) }); ctx.restore(); }
}
function dustCloud(x, y, lt, seed, size = 1, col = '170,150,140', n = 14) {
  if (lt < 0 || lt > 2.4) return; const r = RNG(seed);
  for (let i = 0; i < n; i++) {
    const a = -Math.PI * r(), sp = (70 + r() * 220) * size, k = clamp(lt / 2.2);
    const px = x + Math.cos(a) * sp * eOut(k), py = y + Math.sin(a) * sp * eOut(k) * .55 - k * 50 * size;
    smokeBall(px, py, (45 + r() * 70) * size * (.4 + k), .8 * (1 - k), col);
  }
}
function shockRing(x, y, lt, maxR, col = '255,255,255', dur = .5, w = 30, sy = 1) {
  if (lt < 0 || lt > dur) return; const k = lt / dur;
  ctx.save(); ctx.translate(x, y); ctx.scale(1, sy);
  ctx.strokeStyle = `rgba(${col},${1 - k})`; ctx.lineWidth = w * (1 - k) + 2; circ(0, 0, maxR * eOut(k)); ctx.stroke(); ctx.restore();
}
function impactStar(x, y, lt, s = 1, col = '#fff', col2 = '#ffd23f', seed = 2, dur = .3) {
  if (lt < 0 || lt > dur) return; const k = lt / dur, r = RNG(seed);
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (.6 + k * .6), s * (.6 + k * .6)); ctx.globalAlpha = 1 - eIn(k);
  for (const [sc, c] of [[1, col2], [.6, col]]) { ctx.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, rad = (i % 2 ? 50 : 120 + r() * 60) * sc; ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); } ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
  ctx.restore();
}
function sparks(x, y, lt, seed, n = 14, rgb = '255,230,140', spd = 600, dur = .45) {
  if (lt < 0 || lt > dur) return; const r = RNG(seed), k = lt / dur;
  ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const a = r() * TAU, v = spd * (.4 + r() * .8), l = 20 + r() * 30;
    const px = x + Math.cos(a) * v * lt, py = y + Math.sin(a) * v * lt + 400 * lt * lt;
    ctx.strokeStyle = `rgba(${rgb},${1 - k})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - Math.cos(a) * l, py - Math.sin(a) * l); ctx.stroke();
  }
}
// comic sound-effect word
function sfxWord(s, x, y, lt, o = {}) {
  const { size = 120, fill = '#ffd23f', stroke = '#1a0a10', rot = -.1, dur = .7, font = 'Bangers', sw = 16, glow = null } = o;
  if (lt < 0 || lt > dur) return;
  const p = eBack(clamp(lt / .16)), a = 1 - P(lt, dur - .18, dur);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(p, p);
  txt(s, 0, 0, { font, size, fill, stroke, sw, ls: 2, alpha: a, glow, blur: 20 });
  ctx.restore();
}
// floating menacing katakana (ゴゴゴ)
function menacing(x, y, t, s = 1, ch = 'ゴ', a = 1, n = 4) {
  if (a <= 0) return;
  for (let i = 0; i < n; i++) {
    const bx = x + i * 70 * s + Math.sin(t * 2 + i) * 8 * s, by = y + i * 34 * s + Math.sin(t * 9 + i * 2) * 4 * s;
    const pulse = 1 + .06 * Math.sin(t * 8 + i);
    ctx.save(); ctx.translate(bx, by); ctx.rotate(-.18 + Math.sin(t * 3 + i) * .05); ctx.scale(pulse * s, pulse * s);
    txt(ch, 0, 0, { font: 'Dela', size: 110, fill: '#b33cff', stroke: '#fff', sw: 10, alpha: a * clamp((.75 + .25 * Math.sin(t * 6 + i))) });
    ctx.restore();
  }
}

// ---------- grain + vignette ----------
const noiseCv = document.createElement('canvas'); noiseCv.width = noiseCv.height = 256;
{ const n = noiseCv.getContext('2d'), id = n.createImageData(256, 256), r = RNG(99); for (let i = 0; i < id.data.length; i += 4) { const v = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } n.putImageData(id, 0, 0); }
const noisePat = ctx.createPattern(noiseCv, 'repeat');
function grain(t) {
  const f = Math.floor(t * 30); const r = RNG(f * 7 + 1);
  ctx.save(); ctx.globalAlpha = .04; ctx.globalCompositeOperation = 'overlay'; ctx.translate(-r() * 256, -r() * 256); ctx.fillStyle = noisePat; ctx.fillRect(0, 0, W + 256, H + 256); ctx.restore();
}
function vignette(str = .5) { ctx.fillStyle = RG(W / 2, H / 2, H * .45, H * 1.05, [[0, 'rgba(0,0,0,0)'], [1, `rgba(0,0,0,${str})`]]); ctx.fillRect(0, 0, W, H); }
