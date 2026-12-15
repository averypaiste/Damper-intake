// Run: node tests/make-pdfs.js once, serve the repo (python3 -m http.server 8765), then node tests/markup-id-lines.js [url] [picture]
// Markup: Return in the ID field lists several IDs in one label, all bold and lined up; Tidy keeps the other labels small.
const { chromium } = require('playwright');
(async () => {
  const url = process.argv[2] || 'http://localhost:8765/beta/markup/';
  const shot = process.argv[3] || __dirname + '/markup-id-lines.png';
  const b = await chromium.launch(); const ctx = await b.newContext({ serviceWorkers: 'block', viewport: { width: 900, height: 700 } }); const p = await ctx.newPage();
  const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(url);
  await p.setInputFiles('#file', __dirname + '/a.pdf');
  await p.waitForFunction(() => document.getElementById('title').textContent === 'a.pdf' && document.getElementById('pfIn'));
  await p.evaluate(() => openPage(1)); await p.waitForFunction(() => S.page && S.pageNo === 1);
  await p.evaluate(() => { $('pages').hidden = true; S.marks = []; $('idIn').value = 'G.13-100'; addMark({ x: 150, y: 300 }); addMark({ x: 420, y: 300 }); select(S.marks[1]); });
  await p.fill('#idIn', ''); await p.click('#idIn');
  await p.keyboard.type('G.13-62 G.13-63'); await p.keyboard.press('Enter'); await p.keyboard.type('G.13-64 G.13-65'); await p.keyboard.press('Enter'); await p.keyboard.type('G.13-99');
  await p.click('#doneBtn');
  const r = await p.evaluate(() => {
    tidy(); select(S.marks[1]); select(null);
    const L0 = layout(S.marks[0]), L1 = layout(S.marks[1]);
    return { id: S.marks[1].id, idLines: L1.idLines, next: $('idIn').value, small: [Math.round(L0.w), Math.round(L0.h)], big: [Math.round(L1.w), Math.round(L1.h)], fs: [L0.fs, L1.fs] };
  });
  // a label with IDs in the Note box: Tidy asks first, then moves them into the ID (one Undo puts it back)
  await p.evaluate(() => { $('idIn').value = 'G.13-70'; addMark({ x: 300, y: 120 }); S.marks[2].note = 'G.13-71 G.13-72'; select(null); });
  await p.click('#tidyBtn');
  const asked = await p.isVisible('#askSheet');
  await p.click('#askMove');
  const moved = await p.evaluate(() => ({ id: S.marks[2].id, note: S.marks[2].note }));
  await p.click('#undoBtn');
  const undone = await p.evaluate(() => S.marks[2].note);
  await p.click('#tidyBtn'); await p.click('#askKeep');
  const kept = await p.evaluate(() => S.marks[2].note);
  console.log({ asked, moved, undone, kept });
  const ok2 = asked && moved.id === 'G.13-70\nG.13-71 G.13-72' && moved.note === '' && undone === 'G.13-71 G.13-72' && kept === 'G.13-71 G.13-72';
  await p.click('#tidyBtn'); await p.click('#askMove'); await p.evaluate(() => draw());
  await p.waitForTimeout(150); await p.screenshot({ path: shot });
  console.log(r, errors);
  const ok = ok2 && r.idLines.length === 3 && r.idLines[2] === 'G.13-99' && r.small[1] < r.big[1] / 2 && r.fs[0] === r.fs[1] && !errors.length;
  console.log(ok ? 'GREEN' : 'RED');
  await b.close();
})();
