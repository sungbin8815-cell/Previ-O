const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');
const BIG = { viewport: { width: 1440, height: 900 } };
// a blank pro project with n shots, in the storyboard view
const board = async (n = 3, opts = BIG) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, true);
  await r.p.evaluate(n => { const c = document.getElementById('coach'); if (c) c.hidden = true; for (let i = 1; i < n; i++) $('#addBtn').click(); setView('board'); }, n); await r.p.waitForTimeout(600); return r; };
const box = (p, sel) => p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top), b: Math.round(r.bottom), h: Math.round(r.height) }; }, sel);

// ---- Task 1 ----
test('one row per shot, top to bottom, with auto info', { timeout: 180_000 }, async () => {
  const { p, errs } = await board(3);
  const rows = await p.evaluate(() => [...document.querySelectorAll('#board .brow')].map(e => { const r = e.getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top), b: Math.round(r.bottom) }; }));
  assert.equal(rows.length, 3);
  for (let i = 1; i < 3; i++) { assert.ok(rows[i].t >= rows[i - 1].b - 1); assert.equal(rows[i].l, rows[0].l); }
  const info = await p.evaluate(() => { const s = state.shots[0]; return { t: document.querySelector('#board .brow .binfo').textContent, sz: autoSize(s, optics(s)), f: Math.round(s.f), d: s.dur }; });
  assert.ok(info.t.includes(info.sz), info.t); assert.ok(info.t.includes(info.f + 'mm')); assert.ok(info.t.includes(info.d + '초'));
  await p.screenshot({ path: path.join(OUT, 'board-desk.png') });
  assert.deepEqual(errs, []);
});

test('writing in a row saves the shot', { timeout: 180_000 }, async () => {
  const { p } = await board(3);
  await p.click('#board .brow[data-i="1"] textarea[data-bf="action"]'); await p.keyboard.type('문을 열고 들어온다');
  assert.equal(await p.evaluate(() => state.shots[1].action), '문을 열고 들어온다');
  await p.waitForTimeout(800); await p.reload(); await p.waitForTimeout(1500);
  assert.equal(await p.evaluate(() => state.shots[1].action), '문을 열고 들어온다');
});

test('typing keeps focus', { timeout: 180_000 }, async () => {
  const { p } = await board(2);
  await p.click('#board .brow[data-i="0"] textarea[data-bf="note"]'); await p.keyboard.type('abcdefghij klmnopqrst');
  assert.equal(await p.evaluate(() => document.activeElement.dataset.bf + ':' + document.activeElement.closest('.brow').dataset.i), 'note:0');
  assert.equal(await p.evaluate(() => state.shots[0].note), 'abcdefghij klmnopqrst');
});

test('long text grows its box', { timeout: 180_000 }, async () => {
  const { p } = await board(2);
  await p.click('#board .brow[data-i="0"] textarea[data-bf="dialogue"]');
  for (let i = 0; i < 8; i++) { await p.keyboard.type('대사 한 줄 ' + i); await p.keyboard.press('Shift+Enter'); }
  const r = await p.evaluate(() => { const t = document.querySelector('#board .brow[data-i="0"] textarea[data-bf="dialogue"]'); return { h: t.clientHeight, sh: t.scrollHeight, rb: t.closest('.brow').getBoundingClientRect().bottom, nt: document.querySelector('#board .brow[data-i="1"]').getBoundingClientRect().top }; });
  assert.ok(r.h + 2 >= r.sh, JSON.stringify(r)); assert.ok(r.rb <= r.nt + 1);
});

test('prompt matches the AI prompt and copies', { timeout: 180_000 }, async () => {
  const { p } = await board(2);
  assert.equal(await p.evaluate(() => document.querySelector('#board .brow[data-i="0"] .bptext').textContent), await p.evaluate(() => promptImage(state.shots[0], 0)));
  await p.click('#bKind [data-k="vid"]'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => document.querySelector('#board .brow[data-i="0"] .bptext').textContent), await p.evaluate(() => promptVideo(state.shots[0], 0)));
  await p.evaluate(() => { navigator.clipboard.writeText = t => { window.__copied = t; return Promise.resolve(); }; });
  await p.click('#board .brow[data-i="1"] .bcopy'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => window.__copied), await p.evaluate(() => promptVideo(state.shots[1], 1)));
});

test('thirty shots draw quickly', { timeout: 240_000 }, async () => {
  const { p } = await board(30);
  const ms = await p.evaluate(() => { const t = performance.now(); buildBoard(); return performance.now() - t; });
  assert.ok(ms < 1000, ms + 'ms');
});

// ---- Task 2 ----
test('pressing a picture opens that shot in 3D', { timeout: 180_000 }, async () => {
  const { p, errs } = await board(3);
  await p.click('#board .brow[data-i="2"] .bpic'); await p.waitForTimeout(500);
  assert.deepEqual(await p.evaluate(() => ({ view, sel: state.sel, mode, act: VP.act })), { view: 'edit', sel: 2, mode: '3d', act: 0 });
  assert.deepEqual(errs, []);
});

test('pressing the shot number does the same', { timeout: 180_000 }, async () => {
  const { p } = await board(3);
  await p.click('#board .brow[data-i="1"] .bno'); await p.waitForTimeout(500);
  assert.deepEqual(await p.evaluate(() => ({ view, sel: state.sel })), { view: 'edit', sel: 1 });
});

test('rows move up and down', { timeout: 180_000 }, async () => {
  const { p } = await board(3);
  const ids0 = await p.evaluate(() => state.shots.map(s => s.id));
  await p.click('#board .brow[data-i="1"] .bmv[data-mv="-1"]'); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => state.shots.map(s => s.id)), [ids0[1], ids0[0], ids0[2]]);
  await p.evaluate(() => $('#undoBtn').click()); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => state.shots.map(s => s.id)), ids0);
});

test('+ 샷 adds a row', { timeout: 180_000 }, async () => {
  const { p } = await board(2);
  await p.click('#bAdd'); await p.waitForTimeout(500);
  assert.equal(await p.evaluate(() => document.querySelectorAll('#board .brow').length), 3);
  assert.equal(await p.evaluate(() => view), 'board');
});

test('board edits show in the shot panel', { timeout: 180_000 }, async () => {
  const { p } = await board(2);
  await p.click('#board .brow[data-i="0"] textarea[data-bf="note"]'); await p.keyboard.type('역광으로');
  await p.click('#board .brow[data-i="0"] .bno'); await p.waitForTimeout(500);
  assert.deepEqual(await p.evaluate(() => [$('#fNote').value, $('#tlNote').value]), ['역광으로', '역광으로']);
});

test('phones get no turn hint on the storyboard', { timeout: 180_000 }, async () => {
  const { p } = await board(2, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await p.evaluate(() => { document.documentElement.classList.remove('port-ok'); }); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => getComputedStyle($('#rotHint')).display), 'none');
  await p.screenshot({ path: path.join(OUT, 'board-phone.png') });
  await p.evaluate(() => setView('edit')); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => getComputedStyle($('#rotHint')).display), 'flex');
});

test('print keeps the two-column board', { timeout: 180_000 }, async () => {
  const { p } = await board(3);
  await p.evaluate(() => { state.shots[0].action = '걷는다'; buildBoard(); });
  await p.emulateMedia({ media: 'print' }); await p.waitForTimeout(300);
  const r = await p.evaluate(() => ({ edit: getComputedStyle(document.querySelector('.bedit')).display, pr: getComputedStyle(document.querySelector('.bprompt')).display, pt: getComputedStyle(document.querySelector('.bprint')).display, cols: getComputedStyle($('#board')).gridTemplateColumns.split(' ').length, txt: document.querySelector('.bprint').textContent }));
  assert.equal(r.edit, 'none'); assert.equal(r.pr, 'none'); assert.equal(r.pt, 'block'); assert.equal(r.cols, 2); assert.ok(r.txt.includes('걷는다'));
});
