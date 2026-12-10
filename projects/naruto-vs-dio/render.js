// Renders frames [chunk k of K] of the animation to chunk_k.mp4 (no audio).
// usage: node render.js <k> <K>
const { chromium } = require('playwright');
const { spawn } = require('child_process');
(async () => {
  const k = Number(process.argv[2] || 0), K = Number(process.argv[3] || 1);
  const tl = require('./timeline.json');
  const fps = 30, total = Math.ceil((tl.duration + 0.3) * fps);
  const a = Math.floor(total * k / K), b = Math.floor(total * (k + 1) / K);
  const out = `${__dirname}/chunk_${k}.mp4`;
  const ff = spawn('ffmpeg', ['-nostdin', '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(fps), out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const br = await chromium.launch();
  const p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + __dirname + '/index.html');
  await p.evaluate(async () => { for (const f of ['Anton', 'Bangers', 'Dela']) await document.fonts.load('80px ' + f); await document.fonts.load('80px Dela', 'ゴドナルト'); await document.fonts.ready; });
  const t0 = Date.now();
  for (let i = a; i < b; i++) {
    const d = await p.evaluate(t => { render(t); return document.getElementById('c').toDataURL('image/jpeg', 0.95); }, i / fps);
    const buf = Buffer.from(d.slice(d.indexOf(',') + 1), 'base64');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if ((i - a) % 150 === 0) console.log(`[${k}] frame ${i - a}/${b - a}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  await br.close();
  if (errs.length) console.log(`[${k}] PAGE ERRORS:\n` + errs.slice(0, 10).join('\n'));
  console.log(`[${k}] done ${b - a} frames (${a}..${b - 1}) in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
})();
