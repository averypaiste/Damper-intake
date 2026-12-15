// Run: node tests/make-pdfs.js once, serve the repo (python3 -m http.server 8765), then node tests/markup-note-lines.js [url]
// Markup: pressing Return in a label's note starts a new line in the box (one ID per line). Saves markup-note-lines.png to look at.
const { chromium } = require('playwright');
(async () => {
  const url = process.argv[2] || 'http://localhost:8765/beta/markup/';
  const shot = process.argv[3] || __dirname + '/markup-note-lines.png';
  const b = await chromium.launch(); const ctx = await b.newContext({ serviceWorkers: 'block', viewport: { width: 900, height: 700 } }); const p = await ctx.newPage();
  const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(url);
  await p.setInputFiles('#file', process.argv[4] || __dirname + '/a.pdf');
  await p.waitForFunction(() => document.getElementById('title').textContent === 'a.pdf' && document.getElementById('pfIn'));
  await p.evaluate(() => openPage(1)); await p.waitForFunction(() => S.page && S.pageNo === 1);
  await p.evaluate(() => { $('pages').hidden = true; S.marks = []; $('idIn').value = 'G.13-62'; addMark({ x: 300, y: 250 }); select(S.marks[0]); });
  await p.click('#noteIn');
  await p.keyboard.type('G.13-63'); await p.keyboard.press('Enter'); await p.keyboard.type('G.13-64'); await p.keyboard.press('Enter'); await p.keyboard.type('G.13-65');
  const r = await p.evaluate(() => ({ note: S.marks[0].note, lines: layout(S.marks[0]).lines, focused: document.activeElement.id, h: $('noteIn').offsetHeight }));
  await p.waitForTimeout(150); await p.screenshot({ path: shot });
  console.log(r, errors);
  console.log(r.lines.join('|') === 'G.13-63|G.13-64|G.13-65' && r.focused === 'noteIn' && r.h > 40 && !errors.length ? 'GREEN' : 'RED');
  await b.close();
})();
