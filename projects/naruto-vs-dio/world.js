// Rooftop arena, camera, time-stop grading and overlays.
const GROUND = 905, DX0 = 1400, NX0 = 700;
function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
function mixC(a, b, k) { if (k <= 0) return a; if (k >= 1) return b; const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; }
const blinkAt = (t, per = 3.1, off = 0) => ((t + off) % per) > per - .13;
function talk(id, t) { const c = CUE[id]; if (!c) return 0; const i = Math.floor((t - c.start) * 30); return (i >= 0 && i < c.env.length) ? c.env[i] : 0; }

const IMPACTS = [[EV.punch, 6, .2], [EV.kick, 14, .35], [EV.clash, 30, .6], [EV.beam, 10, .3], ...EV.ukick.map(k => [k, 12, .3]), [EV.slam, 34, .7], [EV.rr_hit, 20, .45], [EV.tr2, 38, .9], [EV.kcm, 26, .9], [EV.rs_hit, 44, 1.1], [EV.ko, 18, .45], ...EV.muda.map(k => [k, 6, .15]), ...EV.ting.map(k => [k, 7, .15]), [EV.log_hit, 6, .2]];
function shakeAt(t) { let a = 0; for (const [ti, amp, d] of IMPACTS) if (t >= ti && t < ti + d) a += amp * (1 - (t - ti) / d); return a ? shake(t, a) : [0, 0]; }
function dawnAmt(t) { return eIO(P(t, EV.dawn, EV.dawn + 1.3)); }

// ---------- background ----------
function cairo(seed, baseY, col, sc, win, t) {
  const r = RNG(seed); let x = -1400; const wins = [];
  ctx.fillStyle = col;
  while (x < 3300) {
    const ty = r(), w = (90 + r() * 150) * sc, h = (50 + r() * 190) * sc;
    if (ty < .16) {
      const mh = h + 230 * sc, mw = 24 * sc;
      ctx.fillRect(x, baseY - mh, mw, mh + 400); ctx.fillRect(x - 9 * sc, baseY - mh * .72, mw + 18 * sc, 10 * sc); ctx.fillRect(x - 6 * sc, baseY - mh * .9, mw + 12 * sc, 8 * sc);
      ctx.beginPath(); ctx.arc(x + mw / 2, baseY - mh, mw * .7, Math.PI, 0); ctx.fill();
      poly([[x + mw / 2 - 3 * sc, baseY - mh - mw * .6], [x + mw / 2, baseY - mh - 60 * sc], [x + mw / 2 + 3 * sc, baseY - mh - mw * .6]]); ctx.fill();
      x += mw + 40 * sc;
    } else if (ty < .38) {
      ctx.fillRect(x, baseY - h, w, h + 400); ctx.beginPath(); ctx.ellipse(x + w / 2, baseY - h, w * .36, w * .42, 0, Math.PI, 0); ctx.fill();
      ctx.fillRect(x + w / 2 - 2 * sc, baseY - h - w * .42 - 34 * sc, 4 * sc, 36 * sc);
      if (win) wins.push([x, baseY - h, w, h]); x += w + 8 * sc;
    } else {
      ctx.fillRect(x, baseY - h, w, h + 400); if (r() < .5) ctx.fillRect(x + w * .2, baseY - h - 18 * sc, w * .25, 18 * sc);
      if (win) wins.push([x, baseY - h, w, h]); x += w + 4 * sc;
    }
  }
  if (win) { const r2 = RNG(seed + 7); for (const [bx, by, bw, bh] of wins) for (let wy = by + 24 * sc; wy < by + bh; wy += 46 * sc) for (let wx = bx + 16 * sc; wx < bx + bw - 22 * sc; wx += 38 * sc) if (r2() < .3) { ctx.globalAlpha = win.a * (.5 + .5 * r2()); ctx.fillStyle = win.c; ctx.fillRect(wx, wy, 12 * sc, 18 * sc); } ctx.globalAlpha = 1; }
}
function layer(p, cx, cy, z, sx, sy, fn) {
  ctx.save(); const zz = 1 + (z - 1) * p; ctx.translate(W / 2 + sx * p, H / 2 + sy * p); ctx.scale(zz, zz); ctx.translate(-(960 + (cx - 960) * p), -(540 + (cy - 540) * p)); fn(); ctx.restore();
}
function skyBG(t, dawn) {
  ctx.fillStyle = LG(0, 0, 0, H, [[0, '#03051a'], [.55, '#151239'], [1, '#36204f']]); ctx.fillRect(0, 0, W, H);
  if (dawn > 0) { ctx.globalAlpha = dawn; ctx.fillStyle = LG(0, 0, 0, H, [[0, '#2c3a8a'], [.38, '#b8688e'], [.6, '#ff9a5a'], [.8, '#ffcf88'], [1, '#ffe8b0']]); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  const r = RNG(5); ctx.fillStyle = '#fff';
  for (let i = 0; i < 150; i++) { const x = r() * W, y = r() * 700, s = r() * 2.2 + .6, ph = r() * TAU; ctx.globalAlpha = (1 - dawn) * (.3 + .7 * Math.abs(Math.sin(t * 1.3 + ph))); ctx.fillRect(x, y, s, s); }
  ctx.globalAlpha = 1;
}
function moonSun(dawn) {
  const ma = 1 - dawn;
  if (ma > 0) {
    const x = 1480, y = 250, r = 140;
    ctx.save(); ctx.globalAlpha = ma;
    ctx.fillStyle = RG(x, y, r * .8, r * 3.6, [[0, 'rgba(210,220,255,0.35)'], [1, 'rgba(210,220,255,0)']]); circ(x, y, r * 3.6); ctx.fill();
    ctx.fillStyle = RG(x - 30, y - 30, 10, r, [[0, '#ffffff'], [1, '#dfe6fa']]); circ(x, y, r); ctx.fill();
    ctx.fillStyle = 'rgba(170,180,215,0.45)'; for (const [dx, dy, rr2] of [[-40, -30, 28], [36, 40, 22], [50, -50, 14], [-20, 60, 16]]) { circ(x + dx, y + dy, rr2); ctx.fill(); }
    ctx.restore();
  }
  if (dawn > 0) {
    const x = 1500, y = lerp(1000, 520, dawn), r = 130;
    ctx.save(); ctx.globalAlpha = dawn;
    ctx.fillStyle = RG(x, y, r * .5, r * 7, [[0, 'rgba(255,235,170,0.9)'], [.25, 'rgba(255,180,100,0.35)'], [1, 'rgba(255,140,80,0)']]); ctx.fillRect(x - r * 7, y - r * 7, r * 14, r * 14);
    ctx.fillStyle = '#fff4d0'; circ(x, y, r); ctx.fill(); ctx.restore();
  }
}
// ---------- roof props ----------
function antenna(x, y, t) {
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#2c2440'; ctx.lineCap = 'round';
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(-14, -610); ctx.moveTo(70, 0); ctx.lineTo(14, -610); ctx.stroke();
  ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i < 9; i++) { const y0 = -i * 68, y1 = -(i + 1) * 68, w0 = lerp(70, 14, i / 9), w1 = lerp(70, 14, (i + 1) / 9); ctx.moveTo(-w0, y0); ctx.lineTo(w1, y1); ctx.moveTo(w0, y0); ctx.lineTo(-w1, y1); ctx.moveTo(-w1, y1); ctx.lineTo(w1, y1); } ctx.stroke();
  rr(-60, -626, 120, 18, 4); fillStroke('#3a3052', LINE, 4);
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(40, -626); ctx.lineTo(40, -720); ctx.stroke();
  const on = (t % 1.6) < .8; ctx.save(); ctx.shadowColor = '#ff3030'; ctx.shadowBlur = on ? 30 : 6; ctx.fillStyle = on ? '#ff5a4a' : '#6a1a1a'; circ(40, -724, 7); ctx.fill(); ctx.restore();
  ctx.restore();
}
function acUnit(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-90, -110, 180, 110, 8); fillStroke('#3d3454', LINE, 5); circ(-30, -55, 36); fillStroke('#28223a', LINE, 4); ctx.strokeStyle = '#4a4064'; ctx.lineWidth = 4; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-30, -55); ctx.lineTo(-30 + Math.cos(i * 1.57 + .4) * 32, -55 + Math.sin(i * 1.57 + .4) * 32); ctx.stroke(); } for (let i = 0; i < 4; i++) { ctx.fillStyle = '#2c2540'; ctx.fillRect(22, -88 + i * 18, 52, 8); } ctx.restore(); }
function shed(x, y) { ctx.save(); ctx.translate(x, y); rr(-150, -260, 300, 260, 6); fillStroke('#352c4c', LINE, 6); rr(-50, -190, 100, 190, 4); fillStroke('#241e36', LINE, 5); ctx.fillStyle = '#ffcf7a'; ctx.save(); ctx.shadowColor = '#ffb050'; ctx.shadowBlur = 20; ctx.fillRect(-20, -240, 40, 24); ctx.restore(); ctx.restore(); }
function crater(x, y, s = 1, seed = 4) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, 0, 190, 40); ctx.fillStyle = '#0b0812'; ctx.fill();
  ctx.strokeStyle = '#08060c'; ctx.lineWidth = 5; const r = RNG(seed);
  for (let i = 0; i < 10; i++) { const a = r() * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 170, Math.sin(a) * 34); ctx.lineTo(Math.cos(a) * (240 + r() * 120), Math.sin(a) * (50 + r() * 26)); ctx.stroke(); }
  for (let i = 0; i < 9; i++) { const a = r() * TAU, d = 170 + r() * 40; poly([[Math.cos(a) * d - 14, Math.sin(a) * 36 - 6], [Math.cos(a) * d + 10, Math.sin(a) * 36 - 16], [Math.cos(a) * d + 16, Math.sin(a) * 36 + 4]]); fillStroke('#4a3e5e', LINE, 3); }
  ctx.restore();
}
function roof(t, dawn) {
  ctx.fillStyle = LG(0, 790, 0, 1500, [[0, mixC('#2e2644', '#6e5058', dawn)], [1, mixC('#100c1a', '#2c1c22', dawn)]]); ctx.fillRect(-2600, 790, 7000, 1400);
  ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 3; ctx.beginPath();
  for (const y of [830, 880, 950, 1040, 1160, 1320]) { ctx.moveTo(-2600, y); ctx.lineTo(4400, y); }
  for (let i = -30; i <= 34; i++) { ctx.moveTo(960 + i * 70, 790); ctx.lineTo(960 + i * 300, 1500); }
  ctx.stroke();
  ctx.fillStyle = mixC('#3a3054', '#8a6a70', dawn); ctx.fillRect(-2600, 748, 7000, 46);
  ctx.fillStyle = 'rgba(255,255,255,0.10)'; ctx.fillRect(-2600, 748, 7000, 4);
  antenna(-260, 776, t);
  shed(-760, 790); acUnit(1060, 796, 1); acUnit(1760, 796, .9); shed(2350, 790);
  const cut = t > EV.beam ? 1 : 0; waterTower(200, 778, 1, cut, t - EV.beam);
  if (t > EV.slam) crater(1400, GROUND + 6, 1, 4);
  if (t > EV.log_hit && t < SC.stop2.start) logProp(760, GROUND + 8, 1.15, t, { knives: LOG_KNIVES });
  if (t > EV.tr2 + .05) { crater(760, GROUND + 10, 1.25, 9); roadRoller(760, GROUND + 40, 1.25, t, { squash: .55, rot: .06 }); }
  if (dawn > 0) { ctx.save(); ctx.globalAlpha = dawn * .18; ctx.fillStyle = '#ff9a5a'; ctx.fillRect(-2600, 740, 7000, 1400); ctx.restore(); }
}
const LOG_KNIVES = [[-30, -180, .5], [20, -120, 2.6], [-10, -70, .2], [26, -210, 3.0], [-34, -110, -.3]];

let CAM = { cx: 960, cy: 540, z: 1, sx: 0, sy: 0 };
function beginWorld(t, cx, cy, z, o = {}) {
  const dawn = o.dawn ?? dawnAmt(t), [sx, sy] = o.noShake ? [0, 0] : shakeAt(t);
  CAM = { cx, cy, z, sx, sy };
  skyBG(t, dawn);
  layer(.06, cx, cy, z, sx, sy, () => moonSun(dawn));
  layer(.22, cx, cy, z, sx, sy, () => cairo(3, 800, mixC('#221a40', '#7a5070', dawn), 1, null, t));
  ctx.fillStyle = LG(0, 500, 0, 1000, [[0, 'rgba(140,90,200,0)'], [1, `rgba(140,90,200,${.22 * (1 - dawn)})`]]); ctx.fillRect(0, 500, W, 600);
  layer(.45, cx, cy, z, sx, sy, () => cairo(9, 830, mixC('#130f28', '#46283e', dawn), 1.3, { c: '#ffb860', a: .75 * (1 - dawn) }, t));
  ctx.save(); ctx.translate(sx, sy); camera(cx, cy, z);
  roof(t, dawn);
}
function endWorld() { ctx.restore(); }
function camOnly(fn) { ctx.save(); ctx.translate(CAM.sx, CAM.sy); camera(CAM.cx, CAM.cy, CAM.z); fn(); ctx.restore(); }
const toScreen = (x, y) => [W / 2 + (x - CAM.cx) * CAM.z + CAM.sx, H / 2 + (y - CAM.cy) * CAM.z + CAM.sy];

// ---------- time stop ----------
function stopState(t) {
  for (const [a, b] of EV.stops) {
    if (t >= a && t < b) { const q = (t - a) / .65; return { grey: clamp((q - .55) / .35), r: q < 1 ? eOut(q) * 2400 : 0, inv: q < 1 ? 1 - clamp((q - .78) / .22) : 0, frozen: t > a + .25, a, b }; }
    if (t >= b && t < b + .45) { const q = (t - b) / .45; return { grey: 1 - eOut(q), r: (1 - eOut(q)) * 2400, inv: .5 * (1 - q), frozen: false, resume: true, a, b }; }
  }
  return null;
}
function greyPass(k) {
  if (k <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = `rgba(128,128,128,${k})`; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'color'; ctx.fillStyle = `rgba(60,150,180,${.5 * k})`; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgb(${Math.round(lerp(255, 185, k))},${Math.round(lerp(255, 200, k))},${Math.round(lerp(255, 222, k))})`; ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
function tsGrade(t, sx, sy) {
  const st = stopState(t); if (!st) return;
  greyPass(st.grey);
  if (st.inv > 0 && st.r > 0) {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); circ(sx, sy, st.r); ctx.clip();
    ctx.globalCompositeOperation = 'difference'; ctx.fillStyle = `rgba(255,255,255,${st.inv})`; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(255,255,255,${.85 * st.inv})`; ctx.lineWidth = 12; circ(sx, sy, st.r); ctx.stroke(); ctx.restore();
  }
}
const inStop = t => !!stopState(t);

// ---------- misc fx ----------
function bolt(x0, y0, x1, y1, t, seed, col, w, jag = 40, n = 12) {
  const r = RNG(seed * 1000 + Math.floor(t * 20)); const pts = [];
  for (let i = 0; i <= n; i++) { const k = i / n; pts.push([lerp(x0, x1, k) + (i && i < n ? (r() - .5) * jag * 2 : 0), lerp(y0, y1, k) + (i && i < n ? (r() - .5) * jag * .5 : 0)]); }
  ctx.save(); ctx.lineJoin = 'miter'; ctx.shadowColor = col; ctx.shadowBlur = 30; ctx.strokeStyle = col; ctx.lineWidth = w; poly(pts, false); ctx.stroke(); ctx.shadowBlur = 0; ctx.lineWidth = w * .4; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore();
}
function flash(t, at, dur = .15, a = 1, col = '255,255,255') { const k = (t - at) / dur; if (k < 0 || k > 1) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${a * (1 - k)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function bgBurst(t, c1, c2, cx = 960, cy = 540, rot = .15, lines = true) {
  ctx.fillStyle = RG(cx, cy, 50, 1300, [[0, c1], [1, c2]]); ctx.fillRect(0, 0, W, H);
  rays(cx, cy, 22, t * rot, 'rgba(255,255,255,0.07)');
  if (lines) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; speedLines(t, cx, cy, 44, 'rgba(255,255,255,0.13)'); ctx.restore(); }
}
function abilityIcon(kind, x, y, t) {
  ctx.save();
  if (kind === 'clone') { for (const [dx, a] of [[-16, .45], [0, .7], [16, 1]]) { ctx.globalAlpha = a; circ(x + dx, y, 17); fillStroke(NC.hair, LINE, 3); } }
  else if (kind === 'ras') rasengan(x, y, 22, t);
  else if (kind === 'sage') { ctx.fillStyle = '#e44a26'; ell(x, y - 6, 26, 12); ctx.fill(); ell(x, y + 2, 20, 12); ctx.fillStyle = '#fff'; ctx.fill(); circ(x, y + 2, 9); ctx.fillStyle = '#ffcf2a'; ctx.fill(); ctx.fillStyle = '#000'; ctx.fillRect(x - 6, y, 12, 4); }
  else if (kind === 'fire') { flame(x, y + 14, 20, 52, '#ff8a1f'); flame(x, y + 12, 11, 30, '#ffe98a'); }
  else if (kind === 'vamp') { ctx.fillStyle = '#c8102a'; ctx.beginPath(); ctx.moveTo(x, y - 24); ctx.quadraticCurveTo(x + 20, y + 4, x, y + 22); ctx.quadraticCurveTo(x - 20, y + 4, x, y - 24); ctx.fill(); }
  else if (kind === 'world') heartShape(x, y + 2, 22, '#ffd447', LINE, 3);
  else if (kind === 'clock') { circ(x, y, 22); fillStroke('#e8e0ff', LINE, 3); ctx.strokeStyle = LINE; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 14); ctx.moveTo(x, y); ctx.lineTo(x + 10, y + 4); ctx.stroke(); }
  else if (kind === 'log') { rr(x - 14, y - 24, 28, 48, 6); fillStroke('#8a5a32', LINE, 3); ell(x, y - 24, 14, 5); fillStroke('#d8a86c', LINE, 2); }
  else if (kind === 'sun') { ctx.fillStyle = '#ffcf5a'; circ(x, y, 15); ctx.fill(); ctx.strokeStyle = '#ffcf5a'; ctx.lineWidth = 4; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 20, y + Math.sin(a) * 20); ctx.lineTo(x + Math.cos(a) * 28, y + Math.sin(a) * 28); ctx.stroke(); } }
  ctx.restore();
}
