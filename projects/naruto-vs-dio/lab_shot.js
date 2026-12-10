const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const pages = process.argv.slice(2).map(Number);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + __dirname + '/lab.html');
  await p.evaluate(async () => { for (const f of ['Anton', 'Bangers', 'Dela']) await document.fonts.load('80px ' + f); await document.fonts.ready; });
  fs.mkdirSync(__dirname + '/prev', { recursive: true });
  for (const pg of pages) { const d = await p.evaluate(pg => { render(pg); return document.getElementById('c').toDataURL('image/jpeg', .85); }, pg); fs.writeFileSync(`${__dirname}/prev/lab_${pg}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
  if (errs.length) console.log('ERRORS:\n' + errs.join('\n'));
  await b.close();
})();
