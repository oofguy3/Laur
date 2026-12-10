// Characters + props for "Naruto vs DIO" (original cartoon drawings).
const NC = { skin: '#f7c391', skinSh: '#e3a170', hair: '#ffd43b', hairDk: '#e5a514', hairHi: '#fff2a6', jacket: '#ff8a1f', jacketDk: '#d4670f', black: '#232533', blackDk: '#171822', band: '#1d2443', plate: '#ccd4e0', cloak: '#cf2a2e', cloakDk: '#951820', flame: '#18080b', sandal: '#2a3654', eye: '#1f7fe8' };
const KC = { body: '#ffc928', bodyLt: '#fff0a0', bodyDk: '#f29a12', mark: '#1a0f04', fire: '255,170,40' };
const DC = { skin: '#fbe3d2', skinSh: '#e9bca6', hair: '#ffe27a', hairDk: '#e2b03a', hairHi: '#fff7cc', jacket: '#f4cc37', jacketDk: '#c99a17', top: '#1c1b26', pants: '#f2c93a', pantsDk: '#c69c1c', heart: '#2a9a6a', lip: '#2c6b3a', eye: '#d6162a', boot: '#2b2a38', band: '#eab830' };
const WC = { body: '#ffd447', bodyDk: '#d7a11c', bodyHi: '#fff0a8', teal: '#17786a', tealDk: '#0d4a42', eye: '#dcfff2' };

// ---------- skeleton ----------
const SK = { tor: 88, nk: 36, ua: 50, fa: 48, th: 60, sh: 58 };
// angles: limbs use seg() (0 = down, +PI/2 = forward); ta = torso lean (+ = forward)
const POSES = {
  idle: { ta: .02, hd: 0, ba: [-.12, -.02], fa: [.16, .3], bl: [-.1, -.04], fl: [.14, .04] },
  guard: { ta: .14, hd: -.06, ba: [.55, 2.4], fa: [1.0, 2.45], bl: [-.38, -.12], fl: [.5, .12] },
  punch: { ta: .32, hd: -.1, ba: [-.5, .55], fa: [1.57, 1.57], bl: [-.7, -.35], fl: [.75, .25] },
  kick: { ta: -.3, hd: .1, ba: [-.7, -.2], fa: [.9, 2.1], bl: [-.05, -.08], fl: [1.62, 1.62] },
  kickUp: { ta: -.55, hd: .25, ba: [-1.3, -.9], fa: [1.1, .7], bl: [-.25, -.6], fl: [2.6, 2.62] },
  heel: { ta: .25, hd: -.25, ba: [-.9, -.5], fa: [-.6, -.2], bl: [-.5, -1.2], fl: [2.95, 3.0] },
  block: { ta: .06, hd: -.15, ba: [1.05, 2.75], fa: [1.25, 2.55], bl: [-.4, -.14], fl: [.45, .1] },
  hurt: { ta: -.55, hd: -.4, ba: [-1.7, -1.3], fa: [2.3, 2.7], bl: [.35, -.25], fl: [.95, .45] },
  sign: { ta: .06, hd: -.05, ba: [.62, 2.45], fa: [.55, 2.55], bl: [-.42, -.1], fl: [.48, .1], hb: 'sign', hf: 'sign' },
  holdOrb: { ta: .22, hd: -.1, ba: [1.0, 1.9], fa: [1.15, 1.45], bl: [-.55, -.25], fl: [.75, .1], hb: 'open', hf: 'open' },
  orbRun: { ta: .55, hd: -.35, ba: [-1.1, -.7], fa: [1.45, 1.5], bl: [-.6, -.9], fl: [1.1, .2], hf: 'open' },
  dash: { ta: .72, hd: -.5, ba: [-1.25, -.95], fa: [-1.05, -.8], bl: [-.7, -1.3], fl: [1.2, .3] },
  raise: { ta: -.04, hd: .15, ba: [.35, .55], fa: [2.95, 3.08], bl: [-.35, -.1], fl: [.4, .08], hf: 'open' },
  throw: { ta: .4, hd: -.15, ba: [-.8, -.4], fa: [1.6, 1.45], bl: [-.75, -.4], fl: [.85, .2], hf: 'open' },
  thumbs: { ta: 0, hd: .05, ba: [.12, .18], fa: [1.2, 2.55], bl: [-.14, -.04], fl: [.2, .05], hf: 'thumb' },
  crouch: { ta: .5, hd: -.3, ba: [-.5, .2], fa: [.6, .3], bl: [1.0, -.55], fl: [1.35, -.2] },
  meditate: { ta: 0, hd: .05, ba: [.55, 1.3], fa: [.5, 1.35], bl: [1.45, -1.52], fl: [1.38, -1.4] },
  jojo: { ta: -.28, hd: .2, ba: [-.85, -.4], fa: [2.25, 3.75], bl: [-.3, -.05], fl: [.35, -.15], hb: 'claw', hf: 'claw' },
  point: { ta: -.05, hd: .05, ba: [-.25, -.1], fa: [1.65, 1.65], bl: [-.25, -.05], fl: [.3, .05], hf: 'point' },
  cross: { ta: -.1, hd: .1, ba: [.95, 2.6], fa: [.75, 2.75], bl: [-.22, -.06], fl: [.26, .06] },
  leap: { ta: .15, hd: -.1, ba: [-2.3, -2.6], fa: [2.4, 2.8], bl: [.9, -.6], fl: [1.5, .1] },
  lift: { ta: -.12, hd: .1, ba: [2.85, 3.0], fa: [3.05, 3.2], bl: [.7, -.5], fl: [1.3, .1], hb: 'open', hf: 'open' },
  fly: { ta: -1.0, hd: -.6, ba: [-2.3, -2.0], fa: [2.6, 2.2], bl: [.5, .1], fl: [-.4, -.6], hb: 'claw', hf: 'claw' },
  spread: { ta: -.15, hd: .1, ba: [-1.3, -1.1], fa: [1.7, 1.9], bl: [-.3, -.08], fl: [.35, .08], hb: 'claw', hf: 'claw' },
  pound: { ta: .55, hd: -.2, ba: [.3, 1.2], fa: [1.9, 1.3], bl: [.9, -.4], fl: [1.2, -.1] },
  pointSky: { ta: -.06, hd: .14, ba: [.12, .2], fa: [2.3, 2.3], bl: [-.14, -.04], fl: [.2, .05], hf: 'point' },
  tease: { ta: -.05, hd: .1, ba: [.2, .3], fa: [1.4, 3.1], bl: [-.2, -.05], fl: [.25, .05], hf: 'point' },
};
function runPose(ph, lean = .5, nin = false) {
  const s = Math.sin(ph), c = Math.cos(ph);
  const arms = nin ? { ba: [-1.25 - .1 * s, -.95], fa: [-1.05 + .1 * s, -.8] } : { ba: [-.7 * s, .9 - .7 * s + 1.1], fa: [.7 * s, .9 + .7 * s + 1.1] };
  return Object.assign({ ta: lean, hd: -lean * .45, bl: [.25 + .95 * s, .25 + .95 * s - .4 - 1.0 * Math.max(0, -c)], fl: [.25 - .95 * s, .25 - .95 * s - .4 - 1.0 * Math.max(0, c)] }, arms);
}
function walkPose(ph) {
  const s = Math.sin(ph), c = Math.cos(ph);
  return { ta: .04, hd: 0, ba: [-.25 * s, -.25 * s + .25], fa: [.25 * s, .25 * s + .25], bl: [.05 + .42 * s, .05 + .42 * s - .1 - .55 * Math.max(0, -c)], fl: [.05 - .42 * s, .05 - .42 * s - .1 - .55 * Math.max(0, c)] };
}
function mixPose(a, b, k) {
  a = typeof a === 'string' ? POSES[a] : a; b = typeof b === 'string' ? POSES[b] : b;
  const o = {}; for (const key of ['ta', 'hd']) o[key] = lerp(a[key] || 0, b[key] || 0, k);
  for (const key of ['ba', 'fa', 'bl', 'fl']) o[key] = lerpA(a[key], b[key], k);
  o.hb = k < .5 ? a.hb : b.hb; o.hf = k < .5 ? a.hf : b.hf; return o;
}
function skeleton(p) {
  const ta = p.ta, hip = [0, 0];
  const neck = [Math.sin(ta) * SK.tor, -Math.cos(ta) * SK.tor];
  const sho = [Math.sin(ta) * (SK.tor - 12), -Math.cos(ta) * (SK.tor - 12)];
  const ha = ta + (p.hd || 0);
  const head = [neck[0] + Math.sin(ha) * SK.nk, neck[1] - Math.cos(ha) * SK.nk];
  const arm = (A, sd) => { const s0 = [sho[0] + sd * 5, sho[1]]; const e = seg(s0, A[0], SK.ua); const h = seg(e, A[1], SK.fa); return [s0, e, h]; };
  const leg = (L, sd) => { const h0 = [sd * 7, 0]; const k = seg(h0, L[0], SK.th); const f = seg(k, L[1], SK.sh); return [h0, k, f]; };
  return { hip, neck, sho, head, ta, ha, armB: arm(p.ba, -1), armF: arm(p.fa, 1), legB: leg(p.bl, -1), legF: leg(p.fl, 1) };
}

// ---------- generic bits ----------
function hand(h, ang, kind, skin, s = 1, nail = null) {
  const [x, y] = h; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (kind === 'open' || kind === 'claw') {
    ctx.rotate(-ang + Math.PI);
    ell(0, -6, 12, 13); fillStroke(skin, LINE, 3.5);
    for (let i = 0; i < 4; i++) { const a = -.55 + i * .37 + (kind === 'claw' ? (i - 1.5) * .18 : 0); const l = kind === 'claw' ? 19 : 17; const b = [Math.sin(a) * 8, -10 - Math.cos(a) * 4]; const e = [b[0] + Math.sin(a) * l, b[1] - Math.cos(a) * l]; capsule(b[0], b[1], e[0], e[1], 6.5, skin, LINE, 3); if (nail && !SIL) { ctx.fillStyle = nail; circ(e[0], e[1], 2.6); ctx.fill(); } }
    capsule(-9, -2, -19, -12, 6.5, skin, LINE, 3);
  } else if (kind === 'thumb') { // thumbs-up: short thumb at the back-top, boxy fist with finger creases in front
    capsule(-5, -8, -8, -29, 7.5, skin, LINE, 3);
    rr(-14, -12, 28, 25, 9); fillStroke(skin, LINE, 3.5);
    if (!SIL) { ctx.strokeStyle = LINE; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const y = -5 + i * 6.5; ctx.beginPath(); ctx.moveTo(4, y); ctx.lineTo(14, y); ctx.stroke(); } }
  } else {
    circ(0, 0, 13); fillStroke(skin, LINE, 3.5);
    if (kind === 'point') { ctx.rotate(-ang + Math.PI / 2); capsule(4, -3, 26, -3, 7, skin, LINE, 3); }
  }
  ctx.restore();
}
function flame(x, y, w, h, col) { ctx.beginPath(); ctx.moveTo(x, y - h); ctx.quadraticCurveTo(x + w * 1.1, y - h * .25, x + w * .55, y + w * .35); ctx.quadraticCurveTo(x, y + w * .75, x - w * .55, y + w * .35); ctx.quadraticCurveTo(x - w * 1.1, y - h * .25, x, y - h); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
function limbPath(pts, w) { // used for silhouettes/glows
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
}

// ---------- Naruto ----------
function nCloak(sk, t, o) {
  const wind = (o.wind ?? 1) * .7, wv = t * (o.windSpeed || 8);
  ctx.save(); ctx.translate(0, 0); ctx.rotate(sk.ta);
  const bot = 96, fl = (i) => Math.sin(wv + i) * 10 * wind;
  ctx.beginPath(); ctx.moveTo(18, -84); ctx.quadraticCurveTo(-4, -98, -26, -84);
  ctx.bezierCurveTo(-36 - 16 * wind, -20, -48 - 30 * wind + fl(0), 50, -60 - 38 * wind + fl(1), bot + fl(2) * .6);
  const pts = 7; for (let i = 0; i <= pts; i++) { const k = i / pts; ctx.lineTo(lerp(-60 - 38 * wind, 24, k) + fl(i) * .4, bot + 6 + (i % 2 ? -8 : 6) + fl(i + 3) * .5 - k * 10); }
  ctx.bezierCurveTo(30, 60, 32, -20, 18, -84); ctx.closePath();
  fillStroke(NC.cloak, LINE, 4.5);
  if (!SIL) { // black flame hem
    ctx.save(); ctx.clip();
    ctx.fillStyle = NC.flame; ctx.beginPath(); ctx.moveTo(-160, bot + 40);
    for (let i = 0; i <= 12; i++) { const xx = lerp(-150, 40, i / 12), hh = (i % 2 ? 22 : 46) + Math.sin(wv * .7 + i) * 5; ctx.quadraticCurveTo(xx - 6, bot - hh * .4, xx, bot - hh); ctx.quadraticCurveTo(xx + 4, bot - hh * .3, xx + 8, bot + 4); }
    ctx.lineTo(60, bot + 40); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = NC.cloakDk; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-30, -70); ctx.quadraticCurveTo(-50 - 20 * wind, 10, -60 - 30 * wind, 90); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
function nLeg(L, back, kcm) {
  const [h0, k, f] = L, c = kcm ? (back ? KC.bodyDk : KC.body) : (back ? NC.jacketDk : NC.jacket);
  capsule(h0[0], h0[1], k[0], k[1], 27, c, LINE, 4.5);
  capsule(k[0], k[1], f[0], f[1], 23, c, LINE, 4.5);
  if (!kcm) { const m = [lerp(k[0], f[0], .62), lerp(k[1], f[1], .62)]; capsule(m[0], m[1], f[0], f[1], 22, back ? '#2c3550' : NC.sandal, LINE, 0); }
  else if (!SIL) { ctx.strokeStyle = KC.mark; ctx.lineWidth = 4; const m = [lerp(h0[0], k[0], .35), lerp(h0[1], k[1], .35)]; ctx.beginPath(); ctx.moveTo(m[0] - 12, m[1]); ctx.lineTo(m[0] + 12, m[1]); ctx.stroke(); }
  capsule(f[0] - 2, f[1] + 2, f[0] + 20, f[1] + 5, 15, kcm ? KC.bodyDk : (back ? '#202840' : NC.sandal), LINE, 4);
}
function nArm(A, back, kcm, hk) {
  const [s0, e, h] = A, c = kcm ? (back ? KC.bodyDk : KC.body) : (back ? NC.jacketDk : NC.jacket);
  capsule(s0[0], s0[1], e[0], e[1], 21, c, LINE, 4.5);
  if (!kcm) { const m = [lerp(s0[0], e[0], .55), lerp(s0[1], e[1], .55)]; capsule(s0[0], s0[1], m[0], m[1], 21, back ? NC.blackDk : NC.black, LINE, 0); }
  capsule(e[0], e[1], h[0], h[1], 19, c, LINE, 4.5);
  if (kcm && !SIL) { ctx.strokeStyle = KC.mark; ctx.lineWidth = 4; const m = [lerp(e[0], h[0], .7), lerp(e[1], h[1], .7)]; const a = Math.atan2(h[1] - e[1], h[0] - e[0]) + Math.PI / 2; ctx.beginPath(); ctx.moveTo(m[0] - Math.cos(a) * 10, m[1] - Math.sin(a) * 10); ctx.lineTo(m[0] + Math.cos(a) * 10, m[1] + Math.sin(a) * 10); ctx.stroke(); }
  const ang = Math.atan2(h[0] - e[0], h[1] - e[1]);
  hand(h, ang, hk, kcm ? KC.bodyLt : NC.skin);
}
function nTorso(sk, kcm) {
  ctx.save(); ctx.rotate(sk.ta);
  const path = () => { ctx.beginPath(); ctx.moveTo(-23, 6); ctx.bezierCurveTo(-29, -30, -31, -62, -27, -86); ctx.quadraticCurveTo(-8, -98, 12, -94); ctx.bezierCurveTo(31, -82, 33, -40, 25, 6); ctx.closePath(); };
  path(); fillStroke(kcm ? KC.body : NC.jacket, LINE, 5);
  if (!SIL) {
    ctx.save(); path(); ctx.clip();
    if (kcm) {
      ctx.fillStyle = RG(6, -40, 4, 70, [[0, KC.bodyLt], [1, 'rgba(255,240,160,0)']]); ctx.fillRect(-40, -110, 80, 120);
      ctx.strokeStyle = KC.mark; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-30, -82); ctx.quadraticCurveTo(0, -70, 34, -84); ctx.stroke();
      ctx.fillStyle = KC.mark; for (let i = 0; i < 4; i++) { circ(-18 + i * 14, -74 + Math.abs(i - 1.5) * 2, 4); ctx.fill(); }
      ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(20, -70); ctx.lineTo(18, 4); ctx.stroke();
      circ(6, -30, 11); ctx.stroke();
    } else {
      ctx.fillStyle = NC.black; ctx.beginPath(); ctx.moveTo(-40, -58); ctx.quadraticCurveTo(0, -50, 40, -62); ctx.lineTo(40, -110); ctx.lineTo(-40, -110); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#f4efe6'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(22, -60); ctx.lineTo(19, 4); ctx.stroke();
      ctx.fillStyle = NC.jacketDk; ctx.fillRect(-40, -6, 80, 14);
    }
    ctx.restore();
  }
  // collar
  ctx.beginPath(); ctx.moveTo(-20, -88); ctx.quadraticCurveTo(-2, -104, 18, -96); ctx.lineTo(16, -84); ctx.quadraticCurveTo(0, -90, -18, -80); ctx.closePath(); fillStroke(kcm ? KC.mark : '#f6ead8', LINE, 3.5);
  if (kcm && !SIL) { // flared coat hem with flame tips
    ctx.beginPath(); ctx.moveTo(-26, -6); for (let i = 0; i <= 6; i++) { const xx = lerp(-40, 38, i / 6); ctx.lineTo(xx, (i % 2 ? 26 : 40)); } ctx.lineTo(28, -6); ctx.closePath(); fillStroke(KC.body, LINE, 4);
    ctx.strokeStyle = KC.mark; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-28, 2); ctx.lineTo(30, 2); ctx.stroke();
  }
  ctx.restore();
}
function nHead(sk, t, o, kcm) {
  const [hx, hy] = sk.head, wv = t * (o.windSpeed || 8), wind = o.wind ?? 1;
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(sk.ha);
  // headband tails
  if (!kcm) for (const [dy, ph] of [[-12, 0], [-6, 1.3]]) { ctx.beginPath(); ctx.moveTo(-24, dy); ctx.quadraticCurveTo(-46 * wind - 10, dy + 6 + Math.sin(wv + ph) * 6, -64 * wind - 14, dy + 16 + Math.sin(wv + ph + 1) * 9); ctx.lineTo(-62 * wind - 14, dy + 24 + Math.sin(wv + ph + 1) * 9); ctx.quadraticCurveTo(-44 * wind - 10, dy + 14 + Math.sin(wv + ph) * 6, -22, dy + 8); ctx.closePath(); fillStroke(NC.band, LINE, 3); }
  // spiky hair
  const hc = kcm ? KC.bodyLt : NC.hair;
  const spikes = kcm ? [[-170, 30], [-145, 44], [-122, 64], [-98, 40], [-76, 46], [-54, 66], [-30, 34], [-8, 22]] : [[-168, 26], [-142, 36], [-116, 42], [-90, 44], [-64, 40], [-38, 32], [-12, 22]];
  ctx.beginPath(); ctx.moveTo(-26, 12);
  for (const [ad, len] of spikes) { const a = ad * Math.PI / 180; ctx.lineTo(Math.cos(a - .27) * 24, Math.sin(a - .27) * 24 - 6); ctx.lineTo(Math.cos(a) * (24 + len), Math.sin(a) * (24 + len) - 6); ctx.lineTo(Math.cos(a + .27) * 24, Math.sin(a + .27) * 24 - 6); }
  ctx.lineTo(26, 2); ctx.closePath(); fillStroke(hc, LINE, 4);
  // face
  ctx.beginPath(); ctx.moveTo(-25, -8); ctx.bezierCurveTo(-28, 16, -14, 33, 12, 36); ctx.quadraticCurveTo(28, 26, 30, 4); ctx.bezierCurveTo(32, -26, -22, -32, -25, -8); ctx.closePath();
  fillStroke(kcm ? KC.bodyLt : NC.skin, LINE, 4);
  ell(-16, 6, 6, 9); fillStroke(kcm ? KC.body : NC.skinSh, LINE, 3); // ear
  if (!SIL) {
    // eyes
    const eyeCol = kcm ? '#ff8c12' : o.mode === 'sage' ? '#ffcf2a' : NC.eye;
    for (const [ex, w] of [[18, 8], [3, 6]]) {
      if (o.mode === 'sage') { ctx.fillStyle = '#e0482a'; ell(ex, -3, w + 3, 5, -.1); ctx.fill(); }
      if (o.blink) { ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ex - w, 2); ctx.lineTo(ex + w, 1); ctx.stroke(); continue; }
      ell(ex, 3, w, 6.5); ctx.fillStyle = '#fff'; ctx.fill();
      ell(ex + 1.5, 3.5, w * .55, 5.2); ctx.fillStyle = eyeCol; ctx.fill();
      ctx.fillStyle = '#0b0b12'; if (o.mode === 'sage') ctx.fillRect(ex - 2, 2.5, 6, 2); else if (kcm) ctx.fillRect(ex + .5, 0, 2, 7); else { circ(ex + 1.5, 4, 2.2); ctx.fill(); }
      ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ex - w - 1, 1); ctx.quadraticCurveTo(ex, -5, ex + w + 1, 0); ctx.stroke();
    }
    // whiskers
    ctx.strokeStyle = kcm ? KC.mark : '#6b3d20'; ctx.lineWidth = kcm ? 3 : 2;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(20, 13 + i * 5); ctx.lineTo(29, 12 + i * 6); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-1, 13 + i * 5); ctx.lineTo(-9, 12 + i * 6); ctx.stroke(); }
    // mouth
    const ex = o.expr || 'grin';
    if (ex === 'shout') { ell(14, 25, 7, 6); ctx.fillStyle = '#3a0d14'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(9, 19, 10, 3); }
    else if (ex === 'grin') { ctx.beginPath(); ctx.moveTo(6, 21); ctx.quadraticCurveTo(14, 32, 25, 19); ctx.closePath(); ctx.fillStyle = '#3a0d14'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(8, 20, 15, 3); }
    else if (ex === 'hurt') { ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(6, 25); ctx.lineTo(10, 21); ctx.lineTo(14, 25); ctx.lineTo(18, 21); ctx.lineTo(22, 25); ctx.stroke(); }
    else { ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(8, 23); ctx.quadraticCurveTo(15, 26, 23, 21); ctx.stroke(); }
  }
  // headband + front locks
  if (!kcm) {
    ctx.beginPath(); ctx.moveTo(-25, -14); ctx.quadraticCurveTo(4, -22, 31, -12); ctx.lineTo(31, -3); ctx.quadraticCurveTo(4, -12, -25, -5); ctx.closePath(); fillStroke(NC.band, LINE, 3);
    rr(6, -19, 24, 14, 3); fillStroke(NC.plate, LINE, 3);
    if (!SIL) { ctx.strokeStyle = '#59606e'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(18, -12, 3.5, 0, Math.PI * 1.6); ctx.lineTo(24, -14); ctx.stroke(); }
  }
  ctx.beginPath(); ctx.moveTo(14, -18); ctx.lineTo(36, -26); ctx.lineTo(24, -12); ctx.lineTo(38, -12); ctx.lineTo(26, -4); ctx.closePath(); fillStroke(hc, LINE, 3);
  ctx.restore();
}
function kcmAura(sk, t, o, s = 1) {
  const pts = [sk.head, sk.neck, sk.sho, sk.armB[1], sk.armB[2], sk.armF[1], sk.armF[2], sk.hip, sk.legB[1], sk.legB[2], sk.legF[1], sk.legF[2], [sk.neck[0] - 20, sk.neck[1] + 30], [sk.head[0] - 10, sk.head[1] - 40]];
  const cx = (sk.head[0] + sk.hip[0]) / 2, cy = (sk.head[1] + sk.hip[1]) / 2;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  glowDot(cx, cy + 10, 230, KC.fire, .32);
  pts.forEach(([x, y], i) => {
    const f = .75 + .25 * Math.sin(t * 23 + i * 1.7), w = (26 + (i * 7) % 14) * f, h = (70 + (i * 13) % 40) * f;
    flame(x + Math.sin(t * 9 + i) * 4, y + 6, w, h, `rgba(255,150,30,0.55)`);
    flame(x + Math.sin(t * 11 + i) * 3, y + 4, w * .55, h * .65, `rgba(255,236,150,0.6)`);
  });
  ctx.restore();
}
function drawNaruto(sk, p, t, o) {
  const kcm = o.mode === 'kcm';
  if (kcm && !SIL && !o.noAura) kcmAura(sk, t, o);
  if (!kcm && o.cloak !== false) nCloak(sk, t, o);
  nLeg(sk.legB, true, kcm); nArm(sk.armB, true, kcm, p.hb || 'fist');
  nTorso(sk, kcm);
  nLeg(sk.legF, false, kcm);
  nHead(sk, t, o, kcm);
  nArm(sk.armF, false, kcm, p.hf || 'fist');
}

// ---------- DIO ----------
function dLeg(L, back) {
  const [h0, k, f] = L, c = back ? DC.pantsDk : DC.pants;
  capsule(h0[0], h0[1], k[0], k[1], 25, c, LINE, 4.5);
  capsule(k[0], k[1], f[0], f[1], 21, c, LINE, 4.5);
  if (!back && !SIL) { heartShape(k[0] + 9, k[1] - 2, 9, DC.heart); }
  capsule(f[0] - 3, f[1] + 2, f[0] + 20, f[1] + 5, 16, DC.boot, LINE, 4);
}
function dArm(A, back, hk) {
  const [s0, e, h] = A, c = back ? DC.skinSh : DC.skin;
  capsule(s0[0], s0[1], e[0], e[1], 19, c, LINE, 4.5);
  capsule(e[0], e[1], h[0], h[1], 17, c, LINE, 4.5);
  const m = [lerp(e[0], h[0], .78), lerp(e[1], h[1], .78)]; capsule(m[0], m[1], lerp(e[0], h[0], .9), lerp(e[1], h[1], .9), 20, DC.band, LINE, 3);
  hand(h, Math.atan2(h[0] - e[0], h[1] - e[1]), hk, c, 1, '#1f3a2a');
}
function heartShape(x, y, r, col, stroke = LINE, lw = 3) { ctx.beginPath(); ctx.moveTo(x, y + r * .9); ctx.bezierCurveTo(x - r * 1.4, y - r * .1, x - r * .7, y - r * 1.2, x, y - r * .45); ctx.bezierCurveTo(x + r * .7, y - r * 1.2, x + r * 1.4, y - r * .1, x, y + r * .9); ctx.closePath(); fillStroke(col, stroke, lw); }
function dTorso(sk) {
  ctx.save(); ctx.rotate(sk.ta);
  // high collar behind neck
  ctx.beginPath(); ctx.moveTo(-26, -78); ctx.lineTo(-36, -122); ctx.quadraticCurveTo(-14, -112, -4, -92); ctx.closePath(); fillStroke(DC.jacketDk, LINE, 4);
  const path = () => { ctx.beginPath(); ctx.moveTo(-21, 6); ctx.bezierCurveTo(-27, -30, -31, -62, -27, -86); ctx.quadraticCurveTo(-8, -98, 14, -92); ctx.bezierCurveTo(32, -80, 28, -40, 23, 6); ctx.closePath(); };
  path(); fillStroke(DC.top, LINE, 5);
  if (!SIL) {
    ctx.save(); path(); ctx.clip();
    ctx.fillStyle = DC.jacket; ctx.beginPath(); ctx.moveTo(-40, 10); ctx.lineTo(-40, -110); ctx.lineTo(14, -100); ctx.quadraticCurveTo(4, -60, 8, -34); ctx.lineTo(-6, -30); ctx.lineTo(-10, 10); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = LINE; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(14, -100); ctx.quadraticCurveTo(4, -60, 8, -34); ctx.lineTo(-6, -30); ctx.lineTo(-10, 10); ctx.stroke();
    ctx.fillStyle = DC.jacketDk; ctx.fillRect(-40, -4, 80, 12);
    ctx.restore();
    heartShape(10, 0, 7, DC.band);
  }
  ctx.restore();
}
function dHead(sk, t, o) {
  const [hx, hy] = sk.head, wv = t * (o.windSpeed || 5), wind = o.wind ?? .6;
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(sk.ha);
  // back hair (wavy, to the shoulders)
  ctx.beginPath(); ctx.moveTo(18, -26); ctx.quadraticCurveTo(-6, -40, -28, -22);
  ctx.bezierCurveTo(-40 - 6 * wind, 0, -34 - 10 * wind + Math.sin(wv) * 3, 22, -42 - 14 * wind + Math.sin(wv + 1) * 4, 44);
  ctx.quadraticCurveTo(-30, 40, -26 - 8 * wind, 52 + Math.sin(wv + 2) * 3); ctx.quadraticCurveTo(-18, 36, -10, 30); ctx.lineTo(0, 0); ctx.closePath();
  fillStroke(DC.hairDk, LINE, 4);
  // face
  ctx.beginPath(); ctx.moveTo(-22, -8); ctx.bezierCurveTo(-24, 14, -10, 32, 14, 38); ctx.quadraticCurveTo(26, 26, 28, 4); ctx.bezierCurveTo(30, -26, -20, -30, -22, -8); ctx.closePath();
  fillStroke(DC.skin, LINE, 4);
  if (!SIL) {
    const ex = o.expr || 'smug';
    for (const [x0, w] of [[17, 8], [3, 6]]) {
      ctx.beginPath(); ctx.moveTo(x0 - w, 3); ctx.quadraticCurveTo(x0, -3 - (ex === 'shock' ? 3 : 0), x0 + w + 1, 0); ctx.quadraticCurveTo(x0, 7 + (ex === 'shock' ? 2 : 0), x0 - w, 3); ctx.closePath(); ctx.fillStyle = '#fff6f0'; ctx.fill();
      ctx.fillStyle = DC.eye; circ(x0 + 1, 2.5, ex === 'shock' ? 2.4 : 3.4); ctx.fill();
      ctx.strokeStyle = LINE; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 - w - 1, 2); ctx.quadraticCurveTo(x0, -4, x0 + w + 3, -2); ctx.stroke();
      ctx.lineWidth = 2.5; ctx.strokeStyle = '#b8892a'; ctx.beginPath(); const bd = ex === 'angry' || ex === 'shout' ? 4 : 0; ctx.moveTo(x0 - w, -7 + (x0 > 10 ? bd : -bd) * .3); ctx.lineTo(x0 + w, -8 + (x0 > 10 ? bd : 0)); ctx.stroke();
    }
    ctx.fillStyle = DC.lip; ctx.strokeStyle = LINE; ctx.lineWidth = 2;
    if (ex === 'shout' || ex === 'shock') { ell(15, 25, 6, ex === 'shock' ? 6 : 7); ctx.fillStyle = '#2a0a12'; ctx.fill(); ctx.strokeStyle = DC.lip; ctx.lineWidth = 2.5; ctx.stroke(); ctx.fillStyle = '#fff'; poly([[11, 20], [12.5, 24], [14, 20]]); ctx.fill(); poly([[16, 20], [17.5, 24], [19, 20]]); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(8, 23); ctx.quadraticCurveTo(15, 26, 24, 20); ctx.quadraticCurveTo(16, 23, 8, 23); ctx.closePath(); ctx.lineWidth = 3; ctx.strokeStyle = DC.lip; ctx.stroke(); }
  }
  // heart headband
  ctx.beginPath(); ctx.moveTo(-22, -16); ctx.quadraticCurveTo(4, -24, 29, -14); ctx.lineTo(29, -8); ctx.quadraticCurveTo(4, -17, -22, -10); ctx.closePath(); fillStroke(DC.band, LINE, 3);
  heartShape(18, -14, 7, DC.band, LINE, 2.5);
  // front locks
  ctx.beginPath(); ctx.moveTo(22, -20); ctx.quadraticCurveTo(36, -6, 31, 18); ctx.quadraticCurveTo(29, 6, 25, 0); ctx.quadraticCurveTo(27, 12, 23, 22); ctx.quadraticCurveTo(22, 2, 16, -10); ctx.closePath(); fillStroke(DC.hair, LINE, 3);
  ctx.beginPath(); ctx.moveTo(-20, -18); ctx.quadraticCurveTo(-4, -44, 24, -30); ctx.quadraticCurveTo(32, -26, 30, -16); ctx.quadraticCurveTo(10, -30, -20, -12); ctx.closePath(); fillStroke(DC.hair, LINE, 3);
  ctx.restore();
}
function drawDio(sk, p, t, o) {
  dLeg(sk.legB, true); dArm(sk.armB, true, p.hb || 'fist');
  dTorso(sk); dLeg(sk.legF, false);
  dHead(sk, t, o);
  dArm(sk.armF, false, p.hf || 'fist');
}

// fighter(): who 'naruto'|'dio', (x,y) = hips. o: face (1 right / -1 left), ground (auto y), rot, alpha, mode, expr...
function fighter(who, x, y, s, pose, t, o = {}) {
  const p = typeof pose === 'string' ? POSES[pose] : pose; const sk = skeleton(p); const face = o.face || 1;
  if (o.ground != null) y = o.ground - (Math.max(sk.legB[2][1], sk.legF[2][1]) + 12) * s;
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s * face, s * (o.sy || 1));
  if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  if (who === 'dio') drawDio(sk, p, t, o); else drawNaruto(sk, p, t, o);
  ctx.restore();
  const rot = o.rot || 0, cr = Math.cos(rot), sr = Math.sin(rot);
  return { sk, wp: (pt) => { const lx = pt[0] * s * face, ly = pt[1] * s * (o.sy || 1); return [x + lx * cr - ly * sr, y + lx * sr + ly * cr]; }, y };
}

// ---------- The World (stand), origin = waist ----------
function theWorld(x, y, s, t, o = {}) {
  const face = o.face || 1, a = o.alpha ?? 1; if (a <= 0) return;
  const arms = o.arms || [[.5, 2.3], [1.1, 2.4]];
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2.4) * 6); ctx.scale(s * face, s); ctx.globalAlpha *= a;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; glowDot(0, -120, 260, '255,200,60', .35); ctx.restore();
  const sho = [[-62, -150], [58, -150]];
  const arm = (i, back) => {
    const [ua, fa] = arms[i], s0 = sho[i]; const e = seg(s0, ua, 78), h = seg(e, fa, 74);
    capsule(s0[0], s0[1], e[0], e[1], 40, back ? WC.bodyDk : WC.body, LINE, 5);
    capsule(e[0], e[1], h[0], h[1], 34, back ? WC.bodyDk : WC.body, LINE, 5);
    const m = [lerp(e[0], h[0], .72), lerp(e[1], h[1], .72)]; capsule(m[0], m[1], lerp(e[0], h[0], .86), lerp(e[1], h[1], .86), 38, WC.teal, LINE, 4);
    circ(h[0], h[1], 24); fillStroke(back ? WC.bodyDk : WC.body, LINE, 5);
    if (!SIL) { ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(h[0] - 10, h[1] - 8); ctx.lineTo(h[0] + 10, h[1] - 8); ctx.stroke(); }
  };
  // fading lower body
  ctx.save(); ctx.fillStyle = LG(0, -20, 0, 160, [[0, 'rgba(255,210,70,0.85)'], [1, 'rgba(255,210,70,0)']]); poly([[-40, -30], [40, -30], [20, 170], [-24, 170]]); ctx.fill(); ctx.restore();
  arm(0, true);
  // torso
  ctx.beginPath(); ctx.moveTo(-40, 0); ctx.bezierCurveTo(-56, -50, -90, -120, -70, -162); ctx.quadraticCurveTo(0, -184, 70, -162); ctx.bezierCurveTo(90, -120, 56, -50, 40, 0); ctx.closePath(); fillStroke(WC.body, LINE, 6);
  if (!SIL) {
    ctx.fillStyle = WC.teal; ctx.beginPath(); ctx.moveTo(-60, -150); ctx.lineTo(-8, -112); ctx.lineTo(8, -112); ctx.lineTo(60, -150); ctx.lineTo(50, -128); ctx.lineTo(0, -96); ctx.lineTo(-50, -128); ctx.closePath(); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = LINE; ctx.stroke();
    ctx.strokeStyle = WC.bodyDk; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-28, -88); ctx.quadraticCurveTo(-6, -76, -2, -90); ctx.moveTo(28, -88); ctx.quadraticCurveTo(6, -76, 2, -90); ctx.moveTo(0, -80); ctx.lineTo(0, -10); for (let i = 0; i < 3; i++) { ctx.moveTo(-18, -62 + i * 18); ctx.lineTo(18, -62 + i * 18); } ctx.stroke();
    heartShape(0, -6, 13, WC.teal, LINE, 3);
  }
  // shoulder pads
  for (const [sx, sy] of sho) { ell(sx, sy + 4, 30, 22); fillStroke(WC.teal, LINE, 4); }
  // head
  const hx = 4, hy = -214;
  if (!SIL) { ctx.strokeStyle = LINE; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx - 28, hy + 10); ctx.quadraticCurveTo(hx - 64, hy + 30, hx - 54, hy + 66); ctx.stroke(); ctx.strokeStyle = WC.tealDk; ctx.lineWidth = 8; ctx.stroke(); }
  capsule(hx - 4, hy + 30, hx - 2, hy + 52, 30, WC.bodyDk, LINE, 4);
  ctx.beginPath(); ctx.moveTo(hx - 34, hy + 6); ctx.bezierCurveTo(hx - 36, hy - 40, hx + 36, hy - 44, hx + 36, hy - 2); ctx.bezierCurveTo(hx + 38, hy + 24, hx + 20, hy + 40, hx + 4, hy + 40); ctx.bezierCurveTo(hx - 18, hy + 40, hx - 34, hy + 28, hx - 34, hy + 6); ctx.closePath(); fillStroke(WC.body, LINE, 5);
  if (!SIL) {
    ctx.fillStyle = WC.teal; poly([[hx - 34, hy - 6], [hx + 36, hy - 8], [hx + 34, hy + 2], [hx - 34, hy + 4]]); ctx.fill();
    ctx.save(); ctx.shadowColor = '#9fffe0'; ctx.shadowBlur = 16; ctx.fillStyle = WC.eye; ell(hx - 9, hy - 2, 9, 4, .08); ctx.fill(); ell(hx + 17, hy - 2, 9, 4, -.08); ctx.fill(); ctx.restore();
    ctx.strokeStyle = LINE; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(hx - 12, hy + 4); ctx.lineTo(hx - 14, hy + 18); ctx.moveTo(hx + 18, hy + 4); ctx.lineTo(hx + 20, hy + 18); ctx.moveTo(hx - 4, hy + 30); ctx.lineTo(hx + 12, hy + 30); ctx.stroke();
    heartShape(hx + 4, hy - 26, 7, WC.teal, LINE, 2);
    ctx.fillStyle = WC.bodyDk; poly([[hx + 34, hy - 18], [hx + 48, hy - 30], [hx + 38, hy - 6]]); ctx.fill(); poly([[hx - 32, hy - 18], [hx - 46, hy - 30], [hx - 36, hy - 6]]); ctx.fill();
  }
  arm(1, false);
  ctx.restore();
}
// golden fist afterimage barrage from (sx,sy) toward a target box around (tx,ty)
function barrage(sx, sy, tx, ty, t, s = 1, seed = 1, n = 16, spread = 120) {
  const fr = Math.floor(t * 30), r = RNG(seed * 977 + fr * 31);
  ctx.save();
  for (let i = 0; i < n; i++) {
    const fx = tx + (r() - .5) * spread * 1.6, fy = ty + (r() - .5) * spread * 1.4, ox = sx + (r() - .5) * 60, oy = sy + (r() - .5) * 60;
    const a = .25 + r() * .6; ctx.globalAlpha = a;
    capsule(ox, oy, fx - (fx - ox) * .12, fy - (fy - oy) * .12, 30 * s, WC.body, null, 0);
    ctx.globalAlpha = Math.min(1, a + .2); circ(fx, fy, 26 * s); fillStroke(WC.body, LINE, 4 * s);
    ctx.fillStyle = WC.teal; const ang = Math.atan2(fy - oy, fx - ox); ctx.save(); ctx.translate(fx - Math.cos(ang) * 30 * s, fy - Math.sin(ang) * 30 * s); ctx.rotate(ang); ctx.fillRect(-6 * s, -18 * s, 12 * s, 36 * s); ctx.restore();
  }
  ctx.restore();
}

// ---------- busts (close-ups), origin = face centre ----------
function narutoBust(x, y, s, t, o = {}) {
  const mode = o.mode || 'base', kcm = mode === 'kcm', sage = mode === 'sage' || mode === 'sagekcm';
  const ex = o.expr || 'grin', look = o.look || 0, wv = t * 6;
  const skin = kcm ? '#ffd96a' : NC.skin, skinSh = kcm ? '#f0a52a' : NC.skinSh, hair = kcm ? '#fff3a8' : NC.hair, hairDk = kcm ? '#ffc83a' : NC.hairDk;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (kcm) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glowDot(0, 60, 520, KC.fire, .45); for (let i = 0; i < 16; i++) { const a = -Math.PI + i / 15 * Math.PI, f = .7 + .3 * Math.sin(t * 20 + i * 2); flame(Math.cos(a) * 210, 40 + Math.sin(a) * 210 + 60, 46 * f, 150 * f, 'rgba(255,150,30,0.45)'); } ctx.restore(); }
  // headband tails
  for (const [dy, ph] of [[-60, 0], [-40, 1.2]]) { ctx.beginPath(); ctx.moveTo(-80, dy); ctx.quadraticCurveTo(-170, dy + 10 + Math.sin(wv + ph) * 14, -230, dy + 60 + Math.sin(wv + ph + 1) * 20); ctx.lineTo(-222, dy + 84 + Math.sin(wv + ph + 1) * 20); ctx.quadraticCurveTo(-160, dy + 40 + Math.sin(wv + ph) * 14, -80, dy + 26); ctx.closePath(); fillStroke(NC.band, LINE, 5); }
  // hair spikes (behind)
  const sp = kcm ? [[-176, 90], [-152, 130], [-128, 230], [-104, 140], [-80, 150], [-56, 230], [-30, 130], [-4, 90]] : [[-176, 84], [-150, 124], [-124, 146], [-98, 152], [-72, 146], [-46, 130], [-20, 112], [4, 80]];
  ctx.beginPath(); ctx.moveTo(-96, 40);
  for (const [ad, len] of sp) { const a = ad * Math.PI / 180; ctx.lineTo(Math.cos(a - .2) * 88, Math.sin(a - .2) * 88 - 30); ctx.lineTo(Math.cos(a) * (88 + len * .58), Math.sin(a) * (88 + len * .58) - 30); ctx.lineTo(Math.cos(a + .2) * 88, Math.sin(a + .2) * 88 - 30); }
  ctx.lineTo(96, 40); ctx.closePath(); fillStroke(hair, LINE, 6);
  if (!SIL) { ctx.strokeStyle = hairDk; ctx.lineWidth = 6; for (const ad of [-137, -85, -33]) { const a = ad * Math.PI / 180; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 70, Math.sin(a) * 70 - 30); ctx.lineTo(Math.cos(a) * 150, Math.sin(a) * 150 - 30); ctx.stroke(); } }
  // body
  if (!o.noBody) {
    ctx.beginPath(); ctx.moveTo(-40, 90); ctx.lineTo(-44, 180); ctx.quadraticCurveTo(0, 200, 44, 180); ctx.lineTo(40, 90); ctx.closePath(); fillStroke(skin, LINE, 5);
    ctx.fillStyle = skinSh; ctx.beginPath(); ctx.moveTo(-40, 100); ctx.quadraticCurveTo(0, 150, 40, 100); ctx.lineTo(40, 90); ctx.lineTo(-40, 90); ctx.closePath(); ctx.fill();
    const bodyP = () => { ctx.beginPath(); ctx.moveTo(-60, 160); ctx.bezierCurveTo(-170, 170, -250, 210, -270, 300); ctx.lineTo(-290, 520); ctx.lineTo(290, 520); ctx.lineTo(270, 300); ctx.bezierCurveTo(250, 210, 170, 170, 60, 160); ctx.closePath(); };
    bodyP(); fillStroke(kcm ? KC.body : NC.jacket, LINE, 6);
    ctx.save(); bodyP(); ctx.clip();
    if (kcm) {
      ctx.fillStyle = RG(0, 330, 20, 300, [[0, KC.bodyLt], [1, 'rgba(255,240,150,0)']]); ctx.fillRect(-300, 150, 600, 400);
      ctx.strokeStyle = KC.mark; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-200, 190); ctx.quadraticCurveTo(0, 260, 200, 190); ctx.stroke();
      ctx.fillStyle = KC.mark; for (let i = 0; i < 6; i++) { const k = i / 5, xx = lerp(-150, 150, k); circ(xx, 220 + Math.sin(k * Math.PI) * 26 + 22, 13); ctx.fill(); }
      ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 270); ctx.lineTo(0, 520); ctx.stroke(); circ(0, 400, 40); ctx.stroke();
    } else {
      ctx.fillStyle = NC.black; ctx.beginPath(); ctx.moveTo(-300, 300); ctx.quadraticCurveTo(0, 330, 300, 300); ctx.lineTo(300, 140); ctx.lineTo(-300, 140); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#f5ede2'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 230); ctx.lineTo(0, 520); ctx.stroke();
      if (o.cloak !== false) {
        for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 70, 165); ctx.bezierCurveTo(sd * 180, 172, sd * 255, 210, sd * 272, 300); ctx.lineTo(sd * 292, 520); ctx.lineTo(sd * 175, 520); ctx.quadraticCurveTo(sd * 160, 330, sd * 120, 220); ctx.closePath(); fillStroke(NC.cloak, LINE, 5); }
        ctx.fillStyle = NC.flame; for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) { const bx = sd * (190 + i * 26); flame(bx, 540, 16, 70 + (i % 2) * 40, NC.flame); }
      }
    }
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-70, 168); ctx.quadraticCurveTo(-90, 120, -62, 98); ctx.quadraticCurveTo(0, 150, 62, 98); ctx.quadraticCurveTo(90, 120, 70, 168); ctx.quadraticCurveTo(0, 210, -70, 168); ctx.closePath(); fillStroke(kcm ? KC.mark : '#f2e6d6', LINE, 5);
  }
  // face
  const face = () => { ctx.beginPath(); ctx.moveTo(-92, -40); ctx.bezierCurveTo(-96, 40, -66, 98, 0, 124); ctx.bezierCurveTo(66, 98, 96, 40, 92, -40); ctx.bezierCurveTo(90, -120, -90, -120, -92, -40); ctx.closePath(); };
  // ears
  for (const sd of [-1, 1]) { ell(sd * 96, 6, 16, 26, sd * .2); fillStroke(skin, LINE, 5); }
  face(); fillStroke(skin, LINE, 6);
  if (!SIL) {
    ctx.save(); face(); ctx.clip(); ctx.fillStyle = kcm ? 'rgba(240,150,30,0.35)' : 'rgba(205,120,70,0.30)'; ell(0, -50, 120, 46); ctx.fill(); ctx.restore();
    if (!kcm) { ctx.fillStyle = 'rgba(255,110,90,0.18)'; ell(-52, 54, 22, 10); ctx.fill(); ell(52, 54, 22, 10); ctx.fill(); }
    // whiskers
    ctx.strokeStyle = kcm ? KC.mark : '#6d3b1c'; ctx.lineWidth = kcm ? 7 : 4.5; ctx.lineCap = 'round';
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(sd * 52, 40 + i * 14); ctx.quadraticCurveTo(sd * 66, 38 + i * 15, sd * 82, 36 + i * 17); ctx.stroke(); }
    // eyes
    for (const sd of [-1, 1]) {
      const cx = sd * 40, cy = 6;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(sd, 1);
      if (sage) { ctx.fillStyle = '#e44a26'; ctx.beginPath(); ctx.moveTo(-26, -14); ctx.quadraticCurveTo(10, -36, 46, -14); ctx.quadraticCurveTo(44, 2, 36, 12); ctx.quadraticCurveTo(20, -8, -22, -8); ctx.closePath(); ctx.fill(); }
      if (o.blink || (o.wink && sd > 0)) { ctx.strokeStyle = LINE; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-26, 2); ctx.quadraticCurveTo(4, 12, 32, 0); ctx.stroke(); ctx.restore(); continue; }
      const open = ex === 'shout' ? 1.15 : 1;
      ctx.beginPath(); ctx.moveTo(-26, 0); ctx.quadraticCurveTo(2, -22 * open, 32, -6); ctx.quadraticCurveTo(26, 18 * open, -4, 20 * open); ctx.quadraticCurveTo(-22, 16, -26, 0); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.save(); ctx.clip();
      const ix = 4 + look * 8 * sd, iy = 2;
      const ic = kcm ? ['#ffe28a', '#ff8c12', '#b84a06'] : sage ? ['#fff0a0', '#ffcf2a', '#c08a10'] : ['#9fd8ff', '#2a8ff0', '#0b3f9a'];
      ctx.fillStyle = RG(ix, iy, 2, 19, [[0, ic[0]], [.55, ic[1]], [1, ic[2]]]); circ(ix, iy, 18); ctx.fill();
      ctx.fillStyle = '#0a0a12';
      if (sage) ctx.fillRect(ix - 11, iy - 3.5, 22, 7); else if (kcm) { ell(ix, iy, 3.2, 12); ctx.fill(); } else { circ(ix, iy, 8); ctx.fill(); }
      ctx.fillStyle = '#fff'; circ(ix + 7, iy - 8, 5); ctx.fill(); circ(ix - 6, iy + 8, 2.5); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = LINE; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-28, 1); ctx.quadraticCurveTo(2, -24 * open, 34, -7); ctx.stroke();
      ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-4, 20 * open); ctx.quadraticCurveTo(16, 18, 28, 6); ctx.stroke();
      ctx.restore();
    }
    // brows
    const bd = ex === 'shout' || ex === 'determined' ? 1 : ex === 'smirk' ? .4 : 0;
    ctx.strokeStyle = hairDk; ctx.lineWidth = 9; ctx.lineCap = 'round';
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 18, -30 + bd * 8); ctx.quadraticCurveTo(sd * 44, -44 - bd * 2, sd * 72, -38 - bd * 6); ctx.stroke(); }
    // nose
    ctx.strokeStyle = skinSh; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(4, 50); ctx.quadraticCurveTo(10, 62, 0, 66); ctx.stroke();
    // mouth
    ctx.lineJoin = 'round';
    if (ex === 'grin' || ex === 'tease') {
      ctx.beginPath(); ctx.moveTo(-40, 80); ctx.quadraticCurveTo(0, 92, 40, 78); ctx.quadraticCurveTo(26, 116, 0, 116); ctx.quadraticCurveTo(-28, 116, -40, 80); ctx.closePath(); fillStroke('#3c0d18', LINE, 5);
      ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-44, 74, 88, 16); ctx.fillStyle = '#e8606e'; ell(0, 116, 26, 14); ctx.fill(); ctx.restore();
      if (ex === 'tease') { ctx.beginPath(); ctx.moveTo(-14, 104); ctx.quadraticCurveTo(-16, 140, 2, 142); ctx.quadraticCurveTo(18, 140, 14, 104); ctx.closePath(); fillStroke('#ee6a78', LINE, 4); }
    } else if (ex === 'shout') {
      ctx.beginPath(); ctx.moveTo(-34, 76); ctx.quadraticCurveTo(0, 66, 34, 76); ctx.quadraticCurveTo(30, 124, 0, 126); ctx.quadraticCurveTo(-30, 124, -34, 76); ctx.closePath(); fillStroke('#3c0d18', LINE, 5);
      ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-40, 66, 80, 15); ctx.fillStyle = '#e8606e'; ell(0, 124, 22, 12); ctx.fill(); ctx.restore();
    } else if (ex === 'smirk') {
      ctx.strokeStyle = LINE; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-30, 88); ctx.quadraticCurveTo(10, 98, 38, 76); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(34, 72); ctx.lineTo(42, 82); ctx.stroke();
    } else {
      ctx.strokeStyle = LINE; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-26, 90); ctx.quadraticCurveTo(0, 84, 26, 90); ctx.stroke();
    }
  }
  // headband
  {
    ctx.beginPath(); ctx.moveTo(-100, -56); ctx.quadraticCurveTo(0, -82, 100, -56); ctx.lineTo(100, -22); ctx.quadraticCurveTo(0, -48, -100, -22); ctx.closePath(); fillStroke(NC.band, LINE, 5);
    rr(-56, -88, 112, 60, 10); fillStroke(LG(0, -88, 0, -28, [[0, '#eef2f7'], [.5, NC.plate], [1, '#98a3b6']]), LINE, 5);
    if (!SIL) {
      ctx.fillStyle = '#7d8596'; for (const [rx, ry] of [[-46, -78], [46, -78], [-46, -38], [46, -38]]) { circ(rx, ry, 3.5); ctx.fill(); }
      ctx.strokeStyle = '#4d5565'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath();
      for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 3.2, r = 2 + i * .42; const px = Math.cos(a) * r - 4, py = -58 + Math.sin(a) * r * .9; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
      ctx.lineTo(24, -66); ctx.stroke();
    }
  }
  // front hair locks
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 84, -60); ctx.lineTo(sd * 112, 24); ctx.lineTo(sd * 92, -4); ctx.lineTo(sd * 100, 48); ctx.lineTo(sd * 78, 0); ctx.closePath(); fillStroke(hair, LINE, 5); }
  ctx.beginPath(); ctx.moveTo(-60, -84); ctx.lineTo(-30, -132); ctx.lineTo(-20, -86); ctx.lineTo(10, -140); ctx.lineTo(18, -86); ctx.lineTo(48, -128); ctx.lineTo(60, -82); ctx.closePath(); fillStroke(hair, LINE, 5);
  // thumbs up hand
  if (o.thumb > .01) {
    const k = o.thumb; ctx.save(); ctx.translate(lerp(250, 175, k), lerp(560, 150, k)); ctx.rotate(lerp(.4, -.1, k));
    capsule(20, 300, 0, 90, 90, kcm ? KC.body : NC.jacket, LINE, 6);
    if (!kcm) { rr(-50, 60, 100, 40, 12); fillStroke(NC.black, LINE, 5); }
    rr(-46, -10, 92, 84, 30); fillStroke(skin, LINE, 6);
    for (let i = 0; i < 3; i++) { ctx.strokeStyle = LINE; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-6, 14 + i * 20); ctx.lineTo(40, 14 + i * 20); ctx.stroke(); }
    capsule(-30, 6, -34, -84, 30, skin, LINE, 6);
    ctx.restore();
  }
  ctx.restore();
}

function dioBust(x, y, s, t, o = {}) {
  const ex = o.expr || 'smug', look = o.look || 0, wv = t * 3;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // back hair
  ctx.beginPath(); ctx.moveTo(0, -130);
  ctx.bezierCurveTo(-140, -140, -150, -20, -140, 60);
  for (let i = 0; i < 5; i++) { const yy = 80 + i * 30, xx = -150 - Math.sin(i * 1.7 + wv) * 10 - i * 4; ctx.quadraticCurveTo(xx - 26, yy - 10, xx + 6, yy + 18); }
  ctx.quadraticCurveTo(-110, 260, -70, 230); ctx.lineTo(70, 230);
  ctx.quadraticCurveTo(110, 260, 150, 230);
  for (let i = 4; i >= 0; i--) { const yy = 80 + i * 30, xx = 150 + Math.sin(i * 1.7 + wv) * 10 + i * 4; ctx.quadraticCurveTo(xx + 26, yy - 10, xx - 6, yy - 12); }
  ctx.bezierCurveTo(150, -20, 140, -140, 0, -130); ctx.closePath(); fillStroke(DC.hairDk, LINE, 6);
  // body
  if (!o.noBody) {
    ctx.beginPath(); ctx.moveTo(-36, 80); ctx.lineTo(-42, 190); ctx.quadraticCurveTo(0, 206, 42, 190); ctx.lineTo(36, 80); ctx.closePath(); fillStroke(DC.skin, LINE, 5);
    ctx.fillStyle = DC.skinSh; ctx.beginPath(); ctx.moveTo(-36, 92); ctx.quadraticCurveTo(0, 150, 36, 92); ctx.lineTo(36, 80); ctx.lineTo(-36, 80); ctx.closePath(); ctx.fill();
    const bodyP = () => { ctx.beginPath(); ctx.moveTo(-60, 175); ctx.bezierCurveTo(-170, 182, -250, 220, -270, 310); ctx.lineTo(-290, 520); ctx.lineTo(290, 520); ctx.lineTo(270, 310); ctx.bezierCurveTo(250, 220, 170, 182, 60, 175); ctx.closePath(); };
    bodyP(); fillStroke(DC.top, LINE, 6);
    ctx.save(); bodyP(); ctx.clip();
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 300, 140); ctx.lineTo(sd * 64, 172); ctx.quadraticCurveTo(sd * 100, 320, sd * 70, 520); ctx.lineTo(sd * 300, 520); ctx.closePath(); fillStroke(DC.jacket, LINE, 5); ctx.strokeStyle = DC.jacketDk; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(sd * 220, 260); ctx.quadraticCurveTo(sd * 236, 380, sd * 230, 520); ctx.stroke(); }
    heartShape(0, 300, 24, DC.heart, LINE, 4);
    ctx.restore();
    // high collar
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 54, 176); ctx.lineTo(sd * 150, 40); ctx.quadraticCurveTo(sd * 140, 110, sd * 128, 186); ctx.closePath(); fillStroke(DC.jacket, LINE, 5); }
  }
  // face
  const face = () => { ctx.beginPath(); ctx.moveTo(-84, -40); ctx.bezierCurveTo(-88, 30, -58, 96, 0, 128); ctx.bezierCurveTo(58, 96, 88, 30, 84, -40); ctx.bezierCurveTo(82, -116, -82, -116, -84, -40); ctx.closePath(); };
  face(); fillStroke(DC.skin, LINE, 6);
  if (!SIL) {
    ctx.save(); face(); ctx.clip();
    ctx.fillStyle = 'rgba(200,140,140,0.30)'; ell(0, -48, 110, 40); ctx.fill();
    ctx.fillStyle = 'rgba(190,130,120,0.18)'; ell(-80, 40, 30, 90); ctx.fill(); ell(80, 40, 30, 90); ctx.fill();
    if (ex === 'menace' || ex === 'angry') { ctx.fillStyle = 'rgba(40,10,60,0.42)'; ctx.fillRect(-100, -120, 200, 100); }
    if (ex === 'shock') { ctx.strokeStyle = 'rgba(60,20,80,0.55)'; ctx.lineWidth = 4; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-70 + i * 18, -100); ctx.lineTo(-74 + i * 18, -40); ctx.stroke(); } }
    ctx.restore();
    // eyes
    for (const sd of [-1, 1]) {
      const cx = sd * 38, cy = 10;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(sd, 1);
      const open = ex === 'shock' ? 1.5 : ex === 'smug' ? .75 : ex === 'menace' ? 1.05 : 1;
      if (o.blink) { ctx.strokeStyle = LINE; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-26, 2); ctx.quadraticCurveTo(4, 8, 34, -4); ctx.stroke(); ctx.restore(); continue; }
      ctx.beginPath(); ctx.moveTo(-24, 4); ctx.quadraticCurveTo(0, -14 * open, 34, -10); ctx.quadraticCurveTo(22, 14 * open, -2, 14 * open); ctx.quadraticCurveTo(-18, 12, -24, 4); ctx.closePath(); ctx.fillStyle = '#fff8f4'; ctx.fill();
      ctx.save(); ctx.clip();
      const ix = 6 + look * 8 * sd, ir = ex === 'shock' ? 8 : 13;
      if (o.glowEyes) { ctx.shadowColor = '#ff2a3a'; ctx.shadowBlur = 20; }
      ctx.fillStyle = RG(ix, 1, 1, ir, [[0, '#ff8a8a'], [.6, DC.eye], [1, '#6a0612']]); circ(ix, 1, ir); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = '#12020a'; circ(ix, 1, ex === 'shock' ? 2.5 : 4.5); ctx.fill();
      ctx.fillStyle = '#fff'; circ(ix + 5, -4, 3); ctx.fill();
      ctx.restore();
      ctx.strokeStyle = LINE; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-26, 4); ctx.quadraticCurveTo(0, -15 * open, 36, -11); ctx.lineTo(46, -16); ctx.stroke();
      ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-2, 14 * open); ctx.quadraticCurveTo(20, 13, 30, 2); ctx.stroke();
      // brow
      const bd = ex === 'angry' || ex === 'shout' ? 1 : ex === 'menace' ? .6 : ex === 'shock' ? -.8 : 0;
      ctx.strokeStyle = '#b98a22'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-16, -24 + bd * 12); ctx.quadraticCurveTo(12, -34 - bd * 4, 44, -34 - bd * 8); ctx.stroke();
      ctx.restore();
    }
    if (ex === 'angry') { ctx.strokeStyle = '#c0283a'; ctx.lineWidth = 6; ctx.lineCap = 'round'; const vx = 58, vy = -66; ctx.beginPath(); for (const [a, b, c, d] of [[-14, -4, -4, -4], [4, -14, 4, -4], [14, 4, 4, 4], [-4, 14, -4, 4]]) { ctx.moveTo(vx + a, vy + b); ctx.quadraticCurveTo(vx + c * .2, vy + d * .2, vx + c, vy + d); } ctx.stroke(); }
    if (ex === 'shock') { ctx.fillStyle = '#bfe6ff'; ctx.strokeStyle = LINE; ctx.lineWidth = 3; for (const [sx, sy] of [[96, -20], [-104, 10]]) { ctx.beginPath(); ctx.moveTo(sx, sy - 22); ctx.quadraticCurveTo(sx + 12, sy, sx, sy + 8); ctx.quadraticCurveTo(sx - 12, sy, sx, sy - 22); ctx.closePath(); ctx.fill(); ctx.stroke(); } }
    // nose
    ctx.strokeStyle = DC.skinSh; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(6, 44); ctx.quadraticCurveTo(12, 60, 0, 64); ctx.stroke();
    // mouth
    ctx.lineJoin = 'round';
    if (ex === 'smug') {
      ctx.beginPath(); ctx.moveTo(-26, 92); ctx.quadraticCurveTo(4, 100, 34, 82); ctx.quadraticCurveTo(10, 96, -26, 92); ctx.closePath(); ctx.lineWidth = 9; ctx.strokeStyle = DC.lip; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = LINE; ctx.stroke();
    } else {
      const op = ex === 'shout' ? 1.1 : ex === 'shock' ? .9 : ex === 'angry' ? .55 : .7;
      ctx.beginPath(); ctx.moveTo(-34, 84); ctx.quadraticCurveTo(0, 74, 36, 82); ctx.quadraticCurveTo(24, 84 + 44 * op, 0, 86 + 44 * op); ctx.quadraticCurveTo(-26, 84 + 44 * op, -34, 84); ctx.closePath();
      ctx.fillStyle = '#2a0710'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = DC.lip; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = LINE; ctx.stroke();
      ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-40, 70, 80, 12); if (ex === 'angry') ctx.fillRect(-40, 84 + 44 * op - 12, 80, 14);
      poly([[-24, 80], [-18, 98], [-12, 80]]); ctx.fill(); poly([[12, 80], [18, 98], [24, 80]]); ctx.fill(); ctx.restore();
    }
  }
  // headband with heart
  ctx.beginPath(); ctx.moveTo(-92, -60); ctx.quadraticCurveTo(0, -86, 92, -60); ctx.lineTo(92, -40); ctx.quadraticCurveTo(0, -66, -92, -40); ctx.closePath(); fillStroke(LG(0, -86, 0, -40, [[0, '#ffe58a'], [1, DC.jacketDk]]), LINE, 5);
  heartShape(0, -66, 26, LG(0, -96, 0, -40, [[0, '#ffe98f'], [1, '#d89a14']]), LINE, 5);
  // front locks framing the face
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sd * 10, -104); ctx.bezierCurveTo(sd * 70, -110, sd * 104, -70, sd * 96, -10);
    ctx.quadraticCurveTo(sd * 112, 40, sd * 100, 96); ctx.quadraticCurveTo(sd * 96, 50, sd * 82, 30); ctx.quadraticCurveTo(sd * 92, 70, sd * 78, 110); ctx.quadraticCurveTo(sd * 76, 40, sd * 70, -20); ctx.quadraticCurveTo(sd * 60, -70, sd * 10, -76); ctx.closePath();
    fillStroke(DC.hair, LINE, 5);
    if (!SIL) { ctx.strokeStyle = DC.hairHi; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sd * 36, -98); ctx.quadraticCurveTo(sd * 80, -96, sd * 92, -40); ctx.stroke(); }
  }
  ctx.beginPath(); ctx.moveTo(-100, -64); ctx.bezierCurveTo(-100, -140, 100, -140, 100, -64); ctx.quadraticCurveTo(40, -112, 0, -100); ctx.quadraticCurveTo(-40, -112, -100, -64); ctx.closePath(); fillStroke(DC.hair, LINE, 5);
  // JoJo pose hand
  if (o.hand > .01) {
    const k = o.hand; ctx.save(); ctx.translate(lerp(260, 150, k), lerp(560, 40, k)); ctx.rotate(lerp(.5, -.35, k));
    capsule(30, 320, 6, 70, 64, DC.skin, LINE, 6); rr(-26, 100, 70, 40, 8); fillStroke(DC.band, LINE, 5);
    ell(0, 0, 50, 56); fillStroke(DC.skin, LINE, 6);
    for (let i = 0; i < 4; i++) { const a = -.75 + i * .42; const b = [Math.sin(a) * 34, -36 - Math.cos(a) * 12]; const e = [b[0] + Math.sin(a) * 72, b[1] - Math.cos(a) * 72]; capsule(b[0], b[1], e[0], e[1], 24, DC.skin, LINE, 5); ctx.fillStyle = '#1f3a2a'; circ(e[0], e[1], 8); ctx.fill(); }
    capsule(-40, 0, -84, -42, 24, DC.skin, LINE, 5); ctx.fillStyle = '#1f3a2a'; circ(-84, -42, 8); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function kuramaFace(x, y, s, t, o = {}) {
  const a = o.alpha ?? 1; if (a <= 0) return; const open = o.open ?? 1, grin = o.grin ?? 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  const fur = '#c2401c', furDk = '#7a1c0c';
  // ears
  for (const sd of [-1, 1]) { poly([[sd * 150, -120], [sd * 330, -420], [sd * 330, -60]]); fillStroke(furDk, '#000', 8); poly([[sd * 190, -130], [sd * 300, -330], [sd * 300, -90]]); ctx.fillStyle = '#3a0a06'; ctx.fill(); }
  // head
  ctx.beginPath(); ctx.moveTo(-340, -80); ctx.quadraticCurveTo(0, -260, 340, -80); ctx.quadraticCurveTo(360, 120, 200, 230); ctx.quadraticCurveTo(0, 330, -200, 230); ctx.quadraticCurveTo(-360, 120, -340, -80); ctx.closePath(); fillStroke(RG(0, -40, 40, 420, [[0, '#e8642a'], [.7, fur], [1, furDk]]), '#000', 8);
  for (const sd of [-1, 1]) { poly([[sd * 300, 60], [sd * 420, 40], [sd * 320, 110], [sd * 430, 140], [sd * 300, 160], [sd * 380, 230], [sd * 230, 200]]); fillStroke(fur, '#000', 7); }
  ctx.fillStyle = '#000'; for (const sd of [-1, 1]) { poly([[sd * 60, -150], [sd * 210, -60], [sd * 90, -60]]); ctx.fill(); }
  // eyes
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(sd * 150, -10); ctx.scale(sd, 1);
    ctx.beginPath(); ctx.moveTo(-70, 10); ctx.quadraticCurveTo(0, -50 * open, 90, -36 * open); ctx.quadraticCurveTo(30, 40 * open, -70, 10); ctx.closePath();
    ctx.save(); ctx.shadowColor = '#ff3020'; ctx.shadowBlur = 40; ctx.fillStyle = '#ffb02a'; ctx.fill(); ctx.restore(); ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.stroke();
    if (open > .2) { ctx.save(); ctx.clip(); ctx.fillStyle = '#d0100c'; circ(10, -4, 34); ctx.fill(); ctx.fillStyle = '#000'; ell(12, -4, 7, 30); ctx.fill(); ctx.restore(); }
    ctx.restore();
  }
  // grin
  ctx.beginPath(); ctx.moveTo(-230, 120); ctx.quadraticCurveTo(0, 180 + 60 * grin, 230, 120); ctx.quadraticCurveTo(0, 230 + 80 * grin, -230, 120); ctx.closePath(); ctx.fillStyle = '#1a0202'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.stroke();
  ctx.save(); ctx.clip(); ctx.fillStyle = '#fff4e0';
  for (let i = 0; i < 11; i++) { const xx = -200 + i * 40, yy = 120 + Math.sin((i + .5) / 11 * Math.PI) * (55 + 60 * grin) * .9; poly([[xx, yy - 30], [xx + 20, yy + 24], [xx + 40, yy - 30]]); ctx.fill(); }
  ctx.restore();
  ctx.restore();
}

// ---------- props ----------
function roadRoller(x, y, s, t, o = {}) { // origin = ground centre, facing right
  const sq = o.squash || 0;
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s * (1 + sq * .25), s * (1 - sq * .45));
  ctx.lineJoin = 'round';
  // rear wheel
  circ(-120, -70, 70); fillStroke('#202028', LINE, 6); circ(-120, -70, 34); fillStroke('#6a6a74', LINE, 4);
  // body
  ctx.beginPath(); ctx.moveTo(-200, -80); ctx.lineTo(-200, -170); ctx.lineTo(60, -170); ctx.lineTo(120, -120); ctx.lineTo(160, -120); ctx.lineTo(160, -80); ctx.closePath(); fillStroke('#f6c21b', LINE, 6);
  if (!SIL) { ctx.fillStyle = '#d69e0a'; ctx.fillRect(-196, -110, 350, 26); ctx.fillStyle = '#1a1a1a'; for (let i = 0; i < 9; i++) { poly([[-190 + i * 38, -110], [-172 + i * 38, -110], [-190 + i * 38 + 30, -84], [-190 + i * 38 + 12, -84]]); ctx.fill(); } txt('ROAD ROLLER', -60, -140, { size: 34, fill: '#1a1a1a', ls: 3 }); }
  // cab
  ctx.lineWidth = 10; ctx.strokeStyle = LINE; ctx.beginPath(); ctx.moveTo(-170, -170); ctx.lineTo(-170, -300); ctx.moveTo(20, -170); ctx.lineTo(20, -300); ctx.stroke();
  rr(-200, -320, 250, 28, 6); fillStroke('#f6c21b', LINE, 6);
  capsule(-60, -170, -60, -250, 16, '#202028', LINE, 4); circ(-60, -255, 22); fillStroke('#202028', LINE, 4);
  capsule(90, -170, 90, -250, 12, '#3a3a44', LINE, 4);
  // front drum
  ctx.beginPath(); ctx.ellipse(160, -90, 92, 92, 0, 0, TAU); fillStroke(LG(160, -182, 160, 2, [[0, '#9aa0aa'], [.5, '#d8dce2'], [1, '#6e7480']]), LINE, 7);
  circ(160, -90, 40); fillStroke('#f6c21b', LINE, 5);
  if (!SIL) { ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + (o.spin || 0); ctx.beginPath(); ctx.moveTo(160 + Math.cos(a) * 46, -90 + Math.sin(a) * 46); ctx.lineTo(160 + Math.cos(a) * 86, -90 + Math.sin(a) * 86); ctx.stroke(); } }
  ctx.restore();
}
function knife(x, y, ang, s = 1, glint = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -7); ctx.lineTo(62, -4); ctx.lineTo(80, 0); ctx.lineTo(62, 5); ctx.lineTo(0, 6); ctx.closePath(); fillStroke(LG(0, -7, 0, 7, [[0, '#ffffff'], [.5, '#c9d2de'], [1, '#7d8898']]), LINE, 3);
  rr(-6, -13, 8, 26, 3); fillStroke('#e8b730', LINE, 3);
  rr(-40, -6, 36, 12, 5); fillStroke('#3b2214', LINE, 3);
  if (glint > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glowDot(60, -2, 30 * glint, '255,255,255', glint); ctx.restore(); }
  ctx.restore();
}
function logProp(x, y, s, t, o = {}) { // origin = ground centre
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(-40, -250); ctx.quadraticCurveTo(0, -266, 40, -250); ctx.lineTo(44, 0); ctx.quadraticCurveTo(0, 12, -44, 0); ctx.closePath(); fillStroke('#8a5a32', LINE, 6);
  ctx.strokeStyle = '#5e3a1c'; ctx.lineWidth = 5; for (const xx of [-24, -4, 18, 32]) { ctx.beginPath(); ctx.moveTo(xx, -240); ctx.bezierCurveTo(xx + 6, -170, xx - 6, -90, xx + 2, -6); ctx.stroke(); }
  ell(0, -250, 40, 13); fillStroke('#d8a86c', LINE, 5); ctx.strokeStyle = '#a8763e'; ctx.lineWidth = 3; ell(0, -250, 26, 8); ctx.stroke(); ell(0, -250, 12, 4); ctx.stroke();
  // little branch stub
  ctx.beginPath(); ctx.moveTo(40, -150); ctx.lineTo(70, -170); ctx.lineTo(74, -160); ctx.lineTo(42, -136); ctx.closePath(); fillStroke('#7a4e2a', LINE, 4);
  (o.knives || []).forEach(([kx, ky, ka]) => knife(kx, ky, ka, .9));
  ctx.restore();
}
function rasengan(x, y, r, t, a = 1) {
  if (r <= 1 || a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; glowDot(x, y, r * 2.6, '90,180,255', .55); ctx.restore();
  ctx.fillStyle = RG(x, y, r * .1, r, [[0, '#ffffff'], [.35, '#bfe8ff'], [.75, '#4aa8ff'], [1, '#1b5fd8']]); circ(x, y, r); ctx.fill();
  ctx.save(); circ(x, y, r); ctx.clip(); ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const a0 = t * 14 + i * TAU / 7; ctx.strokeStyle = `rgba(255,255,255,${.55 - i * .04})`; ctx.lineWidth = r * .09; ctx.beginPath(); ctx.arc(x, y, r * (.35 + i * .09), a0, a0 + 2.2); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(200,240,255,0.8)'; ctx.lineWidth = Math.max(2, r * .06); circ(x, y, r * 1.02); ctx.stroke();
  ctx.restore();
}
function rasenShuriken(x, y, r, t, a = 1, spin = 1) {
  if (r <= 1 || a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; glowDot(x, y, r * 2.2, '140,220,255', .5); ctx.restore();
  ctx.save(); ctx.translate(x, y);
  for (let k = 3; k >= 0; k--) {
    ctx.save(); ctx.rotate(t * 22 * spin - k * .09); ctx.globalAlpha = (k === 0 ? .95 : .28) * a;
    for (let i = 0; i < 4; i++) {
      ctx.rotate(TAU / 4); ctx.beginPath(); ctx.moveTo(r * .18, -r * .14); ctx.quadraticCurveTo(r * .7, -r * .32, r * 1.05, r * .05); ctx.quadraticCurveTo(r * .62, -r * .05, r * .2, r * .16); ctx.closePath();
      ctx.fillStyle = LG(0, 0, r, 0, [[0, '#ffffff'], [1, '#9fe0ff']]); ctx.fill();
    }
    ctx.restore();
  }
  ctx.strokeStyle = 'rgba(230,250,255,0.7)'; ctx.lineWidth = r * .03; circ(0, 0, r * .78); ctx.stroke();
  ctx.restore();
  rasengan(x, y, r * .3, t, 1);
  ctx.restore();
}
function waterTower(x, y, s, cut = 0, lt = 0) { // origin = roof level centre
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 12; ctx.lineCap = 'butt';
  ctx.beginPath(); ctx.moveTo(-80, 0); ctx.lineTo(-70, -170); ctx.moveTo(80, 0); ctx.lineTo(70, -170); ctx.moveTo(-76, -60); ctx.lineTo(76, -120); ctx.moveTo(76, -60); ctx.lineTo(-76, -120); ctx.stroke();
  const tank = (top) => { ctx.beginPath(); ctx.moveTo(-100, -170); ctx.lineTo(-100, top); ctx.quadraticCurveTo(0, top - 30, 100, top); ctx.lineTo(100, -170); ctx.closePath(); };
  if (cut <= 0) { tank(-380); fillStroke('#4a3a52', LINE, 6); ctx.beginPath(); ctx.moveTo(-110, -380); ctx.quadraticCurveTo(0, -470, 110, -380); ctx.closePath(); fillStroke('#3a2d42', LINE, 6); ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 4; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-100, -210 - i * 45); ctx.quadraticCurveTo(0, -225 - i * 45, 100, -210 - i * 45); ctx.stroke(); } }
  else {
    tank(-300); fillStroke('#4a3a52', LINE, 6);
    const k = clamp(lt / .9); ctx.save(); ctx.translate(-260 * eIn(k), 300 * eIn(k)); ctx.rotate(-k * .8);
    ctx.beginPath(); ctx.moveTo(-100, -312); ctx.lineTo(-100, -380); ctx.quadraticCurveTo(0, -410, 100, -380); ctx.lineTo(100, -288); ctx.closePath(); fillStroke('#4a3a52', LINE, 6);
    ctx.beginPath(); ctx.moveTo(-110, -380); ctx.quadraticCurveTo(0, -470, 110, -380); ctx.closePath(); fillStroke('#3a2d42', LINE, 6); ctx.restore();
    if (lt < 2.5) { const wa = 1 - P(lt, 1.6, 2.5); for (let i = 0; i < 10; i++) { const xx = -90 + i * 20, sp = 80 + (i % 3) * 30; ctx.strokeStyle = `rgba(150,210,255,${.7 * wa})`; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(xx, -300); ctx.quadraticCurveTo(xx + (xx > 0 ? sp : -sp) * .6, -340, xx + (xx > 0 ? sp : -sp), -100 + i * 6); ctx.stroke(); } }
  }
  ctx.restore();
}
