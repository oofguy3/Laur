const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const times = process.argv.slice(2).map(Number);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + __dirname + '/index.html');
  await p.evaluate(async () => { for (const f of ['Anton', 'Bangers', 'Dela']) await document.fonts.load('80px ' + f); await document.fonts.load('80px Dela', 'ゴドナルト'); await document.fonts.ready; });
  fs.mkdirSync(__dirname + '/prev', { recursive: true });
  for (const t of times) {
    const t0 = Date.now();
    const d = await p.evaluate(t => { render(t); return document.getElementById('c').toDataURL('image/jpeg', 0.85); }, t);
    fs.writeFileSync(`${__dirname}/prev/f_${t.toFixed(2)}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
    if (times.length < 4) console.log(t, Date.now() - t0, 'ms');
  }
  if (errs.length) console.log('ERRORS:\n' + errs.join('\n'));
  await b.close();
})();
