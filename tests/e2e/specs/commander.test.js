const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');
const BIG = { viewport: { width: 1440, height: 900 } };
const start = async (pro = true, opts = BIG) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { const c = document.getElementById('coach'); if (c) c.hidden = true; }); await r.p.waitForTimeout(300); return r; };
const ids = (p, q) => p.evaluate(q => cmdSearch(q).map(x => x.id), q);

// ---- Task 1: the list and the search ----
test('search finds palette tools, panel sections, export and settings', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  assert.match((await ids(p, '초점'))[0], /^tab:cam:/);
  assert.equal((await ids(p, 'csv'))[0], 'btn:csvBtn');
  assert.equal((await ids(p, '조명 추가'))[0], 'tool:lightAdd');
  assert.ok((await ids(p, '튜토리얼')).includes('btn:tourBtn'));
  assert.equal((await ids(p, '한 화면'))[0], 'view:vp1'); // three views are on already, so only the one-view switch is offered
  assert.ok(!(await ids(p, '세 화면')).includes('view:vp3'));
  assert.equal(await p.evaluate(() => cmdSearch('초점')[0].name), '카메라 › 초점');
  assert.deepEqual(errs, []);
});

test('unavailable things are left out', { timeout: 180_000 }, async () => {
  const { p } = await start(false);
  const all = await p.evaluate(() => cmdItems().map(x => x.id));
  assert.ok(!all.includes('tool:dup'), 'nothing picked: no duplicate');
  assert.ok(!all.includes('shot:prev'), 'first shot: no previous');
  assert.ok(!all.some(id => id.startsWith('tab:rig:')), 'simple mode: no rig panel');
  assert.ok(!all.includes('tab:cam:focus'), 'simple mode: no pro-only tab');
  assert.ok(all.includes('tab:cam:fmt'));
  assert.equal(await p.evaluate(() => cmdItems().find(x => x.id === 'tab:cam:fmt').name), '카메라 › 화면비');
});

test('recent keeps the last five, newest first', { timeout: 180_000 }, async () => {
  const { p } = await start();
  await p.evaluate(() => ['btn:csvBtn', 'btn:copyBtn', 'view:vp1', 'view:vp3', 'tool:lightAdd', 'btn:keysBtn'].forEach(cmdRemember));
  const r = await p.evaluate(() => cmdRecent().map(x => x.id));
  assert.ok(r.length <= 5); assert.equal(r[0], 'btn:keysBtn'); assert.ok(!r.includes('btn:csvBtn'));
  await p.reload(); await p.waitForTimeout(1500);
  assert.deepEqual(await p.evaluate(() => JSON.parse(localStorage.getItem('previo.cmdrecent'))).then(a => a[0]), 'btn:keysBtn');
});
