// Run: node tests/make-pdfs.js once, serve the repo (python3 -m http.server 8765), then node tests/markup-resize.js [url]
// Markup: drag the blue dot on a picked label's corner to resize the box, then "All this size". Saves markup-resize.png to look at.
const { chromium } = require('playwright');
(async () => {
  const url = process.argv[2] || 'http://localhost:8765/beta/markup/';
  const b = await chromium.launch(); const ctx = await b.newContext({ serviceWorkers: 'block', viewport: { width: 900, height: 700 } }); const p = await ctx.newPage();
  const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(url);
  await p.setInputFiles('#file', __dirname + '/a.pdf');
  await p.waitForFunction(() => document.getElementById('title').textContent === 'a.pdf' && document.getElementById('pfIn'));
  await p.evaluate(() => openPage(1)); await p.waitForFunction(() => S.page && S.pageNo === 1);
  await p.evaluate(() => {
    $('pages').hidden = true; S.marks = []; $('idIn').value = 'G.13-100'; addMark({ x: 150, y: 250 }); addMark({ x: 420, y: 300 });
    S.marks[1].note = 'G.13-62 G.13-63 G.13-64 G.13-65 G.13-66 G.13-67 G.13-68 G.13-69';
    tidy('keep'); select(S.marks[0]); draw();
  });
  await p.waitForTimeout(200);
  const before = await p.evaluate(() => { const L = layout(S.marks[0]); return { w: L.w, h: L.h }; });
  const sc = await p.evaluate(() => { const c = gripAt(S.sel), r = cv.getBoundingClientRect(); return { x: r.left + c.x * S.view.k + S.view.tx, y: r.top + c.y * S.view.k + S.view.ty, k: S.view.k }; });
  // drag the corner down and to the right: the small tidied box gets bigger
  await p.mouse.move(sc.x, sc.y); await p.mouse.down();
  for (let i = 1; i <= 8; i++) await p.mouse.move(sc.x + i * 15, sc.y + i * 10);
  await p.mouse.up();
  const grown = await p.evaluate(() => { const L = layout(S.marks[0]); return { w: L.w, h: L.h, picked: S.sel === S.marks[0], x: S.marks[0].x, y: S.marks[0].y }; });
  // drag it smaller again
  const sc2 = await p.evaluate(() => { const c = gripAt(S.sel), r = cv.getBoundingClientRect(); return { x: r.left + c.x * S.view.k + S.view.tx, y: r.top + c.y * S.view.k + S.view.ty }; });
  await p.mouse.move(sc2.x, sc2.y); await p.mouse.down(); for (let i = 1; i <= 5; i++) await p.mouse.move(sc2.x - i * 12, sc2.y - i * 8); await p.mouse.up();
  const shrunk = await p.evaluate(() => { const L = layout(S.marks[0]); return { w: L.w, h: L.h }; });
  // the note box: make it wider, its lines rewrap
  const nb = await p.evaluate(() => { select(S.marks[1]); const L = layout(S.marks[1]); return { lines: L.lines.length }; });
  const sc3 = await p.evaluate(() => { const c = gripAt(S.sel), r = cv.getBoundingClientRect(); return { x: r.left + c.x * S.view.k + S.view.tx, y: r.top + c.y * S.view.k + S.view.ty }; });
  await p.mouse.move(sc3.x, sc3.y); await p.mouse.down(); for (let i = 1; i <= 6; i++) await p.mouse.move(sc3.x + i * 25, sc3.y); await p.mouse.up();
  const nb2 = await p.evaluate(() => layout(S.marks[1]).lines.length);
  await p.evaluate(() => { select(S.marks[0]); }); await p.click('#sameBtn');
  const same = await p.evaluate(() => S.marks.map((m) => { const L = layout(m); return [Math.round(L.w), Math.round(L.h)]; }));
  await p.evaluate(() => select(S.marks[0])); await p.waitForTimeout(150);
  await p.screenshot({ path: __dirname + '/markup-resize.png' });
  const undo = await p.evaluate(() => { $('undoBtn').click(); return layout(S.marks[1]).lines.length; });
  // Tidy: plain labels get a small box, a label with a long note grows only itself, a box sized by hand keeps its size
  const td = await p.evaluate(() => {
    S.marks = []; $('idIn').value = 'G.13-100';
    addMark({ x: 150, y: 250 }); addMark({ x: 420, y: 300 }); addMark({ x: 300, y: 120 }); addMark({ x: 500, y: 100 });
    S.marks[1].note = 'G.13-62 G.13-63 G.13-64 G.13-65 G.13-66 G.13-67 G.13-68 G.13-69';
    const m3 = S.marks[3]; m3.fw = 220; m3.fh = 90; m3.own = true;
    tidy('keep'); const sz = S.marks.map((m) => { const L = layout(m); return [Math.round(L.w), Math.round(L.h)]; });
    const idOnly = layout(Object.assign({}, S.marks[0], { fw: 0, fh: 0 }));
    return { sz, idW: Math.round(idOnly.w), idH: Math.round(idOnly.h) };
  });
  const tidyOk = td.sz[0][0] === td.sz[2][0] && td.sz[0][1] === td.sz[2][1] && td.sz[0][0] <= td.idW + 2 && td.sz[0][1] <= td.idH + 2 && td.sz[1][1] > td.sz[0][1] && td.sz[3][0] === 220 && td.sz[3][1] === 90;
  console.log({ before, grown, shrunk, noteLines: [nb.lines, nb2], same, undoLines: undo, tidy: JSON.stringify(td), errors });
  const ok = tidyOk && grown.w > before.w && grown.h > before.h && grown.picked && shrunk.w < grown.w && shrunk.w >= before.w - 0.5 && nb2 < nb.lines && same[0][0] <= same[1][0] && undo === nb2 && !errors.length;
  console.log(ok ? 'GREEN' : 'RED');
  await b.close();
})();
