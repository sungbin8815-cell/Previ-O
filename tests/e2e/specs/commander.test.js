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
  assert.ok(all.includes('tab:cam:shoot'));
  assert.equal(await p.evaluate(() => cmdItems().find(x => x.id === 'tab:cam:shoot').name), '카메라 › 렌즈 · 화면비');
});

test('recent keeps the last five, newest first', { timeout: 180_000 }, async () => {
  const { p } = await start();
  await p.evaluate(() => ['btn:csvBtn', 'btn:copyBtn', 'view:vp1', 'view:vp3', 'tool:lightAdd', 'btn:keysBtn'].forEach(cmdRemember));
  const r = await p.evaluate(() => cmdRecent().map(x => x.id));
  assert.ok(r.length <= 5); assert.equal(r[0], 'btn:keysBtn'); assert.ok(!r.includes('btn:csvBtn'));
  await p.reload(); await p.waitForTimeout(1500);
  assert.deepEqual(await p.evaluate(() => JSON.parse(localStorage.getItem('previo.cmdrecent'))).then(a => a[0]), 'btn:keysBtn');
});

// ---- Task 2: the dialog ----
const shown = p => p.evaluate(() => !document.getElementById('cmdk').hidden);
const sel = p => p.evaluate(() => { const r = document.querySelector('#cmdList [role="option"][aria-selected="true"]'); return r ? r.textContent : null; });

test('ctrl+K opens it, typing filters, enter runs the first match', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  await p.keyboard.press('Control+k'); await p.waitForTimeout(200);
  assert.equal(await shown(p), true); assert.equal(await p.evaluate(() => document.activeElement.id), 'cmdInput');
  await p.keyboard.type('초점'); await p.waitForTimeout(200);
  assert.match(await sel(p), /초점/);
  await p.screenshot({ path: path.join(OUT, 'cmdk-search.png') });
  await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  assert.equal(await shown(p), false);
  assert.equal(await p.evaluate(() => pane), 'cam');
  assert.equal(await p.evaluate(() => document.querySelector('.pane[data-pane="cam"]  #camVals [data-cv="focus"]').getAttribute('aria-pressed')), 'true');
  assert.deepEqual(errs, []);
});

test('arrow keys move the choice; esc closes and focus returns', { timeout: 180_000 }, async () => {
  const { p } = await start();
  await p.evaluate(() => { const b = document.querySelector('.ax-host[data-for="addBtn"] button'); b.focus(); });
  const before = await p.evaluate(() => document.activeElement.outerHTML.slice(0, 60));
  await p.keyboard.press('Control+k'); await p.keyboard.type('샷'); await p.waitForTimeout(200);
  const first = await sel(p); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(100);
  assert.notEqual(await sel(p), first);
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  assert.equal(await shown(p), false);
  assert.equal(await p.evaluate(() => document.activeElement.outerHTML.slice(0, 60)), before);
});

test('empty input shows recent and favourites', { timeout: 180_000 }, async () => {
  const { p } = await start();
  await p.keyboard.press('Control+k'); await p.keyboard.type('csv'); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  await p.evaluate(() => { localStorage.setItem('previo.favs', JSON.stringify(['lightAdd'])); buildPalette(); });
  await p.keyboard.press('Control+k'); await p.waitForTimeout(200);
  const g = await p.evaluate(() => [...document.querySelectorAll('#cmdList .cmdgroup')].map(x => x.textContent));
  assert.deepEqual(g.slice(0, 2), ['최근', '즐겨찾기']);
  const rows = await p.evaluate(() => [...document.querySelectorAll('#cmdList [role="option"]')].map(x => x.dataset.cmd));
  assert.equal(rows[0], 'btn:csvBtn'); assert.ok(rows.includes('tool:lightAdd'));
  await p.screenshot({ path: path.join(OUT, 'cmdk-empty.png') });
});

test('the toolbar search button opens it', { timeout: 180_000 }, async () => {
  const { p } = await start();
  await p.locator('.ax-host[data-for="cmdBtn"] button').click(); await p.waitForTimeout(200);
  assert.equal(await shown(p), true);
});

test('no match shows a line and enter does nothing', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  await p.keyboard.press('Control+k'); await p.keyboard.type('zzzz'); await p.waitForTimeout(200);
  assert.match(await p.evaluate(() => document.getElementById('cmdList').textContent), /찾는 도구가 없어요/);
  await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  assert.equal(await shown(p), true); assert.deepEqual(errs, []);
});

test('enter while composing Korean does not run', { timeout: 180_000 }, async () => {
  const { p } = await start();
  await p.keyboard.press('Control+k'); await p.keyboard.type('csv'); await p.waitForTimeout(200);
  await p.evaluate(() => document.getElementById('cmdInput').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true, cancelable: true })));
  await p.waitForTimeout(200);
  assert.equal(await shown(p), true);
});

test('app keys are typed, not run, while it is open', { timeout: 180_000 }, async () => {
  const { p } = await start();
  const m0 = await p.evaluate(() => mode);
  await p.keyboard.press('Control+k'); await p.keyboard.type('w3b'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => mode), m0); assert.equal(await p.evaluate(() => build.on), false);
  assert.equal(await p.evaluate(() => document.getElementById('cmdInput').value), 'w3b');
});

test('opening closes the other menus', { timeout: 180_000 }, async () => {
  const { p } = await start();
  await p.evaluate(() => xMenu(true)); await p.waitForTimeout(200);
  await p.keyboard.press('Control+k'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => document.getElementById('xMenu').hidden), true); assert.equal(await shown(p), true);
});

test('phones open search from ☰ (no toolbar button)', { timeout: 180_000 }, async () => {
  const { p } = await start(true, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  assert.equal(await p.evaluate(() => { const b = document.querySelector('.ax-host[data-for="cmdBtn"]') || document.getElementById('cmdBtn'); return b.getBoundingClientRect().width; }), 0);
  await p.keyboard.press('Control+k'); await p.waitForTimeout(200); assert.equal(await shown(p), true, 'Ctrl+K works with a keyboard attached');
  await p.keyboard.press('Escape'); await p.evaluate(() => appMenu(true)); await p.getByRole('menuitem', { name: '기능 검색' }).click(); await p.waitForTimeout(200); assert.equal(await shown(p), true);
});

// ---- review fixes ----
test('keys reach the app again after it closes', { timeout: 180_000 }, async () => {
  const { p } = await start();
  await p.keyboard.press('Control+k'); await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  await p.mouse.click(400, 400); const m0 = await p.evaluate(() => mode);
  await p.keyboard.press('v'); await p.waitForTimeout(400);
  assert.notEqual(await p.evaluate(() => mode), m0);
});

test('storyboard view offers no tools or panel sections', { timeout: 180_000 }, async () => {
  const { p } = await start();
  await p.evaluate(() => $('#boardBtn').click()); await p.waitForTimeout(400);
  const all = await p.evaluate(() => cmdItems().map(x => x.id));
  assert.ok(!all.some(id => id.startsWith('tool:') || id.startsWith('tab:')), all.filter(id => /^(tool|tab):/.test(id)).join());
  assert.ok(all.includes('view:edit'));
});

test('it does not open over the key guide, focus practice or playback', { timeout: 180_000 }, async () => {
  const { p } = await start();
  await p.evaluate(() => keyHelp(true)); await p.keyboard.press('Control+k'); await p.waitForTimeout(200);
  assert.equal(await shown(p), false); await p.evaluate(() => keyHelp(false));
  await p.evaluate(() => { $('#addBtn').click(); playSeq(); }); await p.waitForTimeout(300);
  await p.keyboard.press('Control+k'); await p.waitForTimeout(200);
  assert.equal(await shown(p), false);
});

test('the reset item shows its confirm button', { timeout: 180_000 }, async () => {
  const { p } = await start();
  await p.keyboard.press('Control+k'); await p.keyboard.type('처음부터'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => !$('#appMenu').hidden && document.activeElement.id), 'resetBtn');
  assert.equal(await p.evaluate(() => cmdItems().find(x => x.id === 'btn:resetBtn').name), '처음부터 새로 시작');
});

test('one entry per action, no doubled key hint', { timeout: 180_000 }, async () => {
  const { p } = await start();
  const names = await p.evaluate(() => cmdSearch('조명 추가').map(x => x.id));
  assert.equal(names.filter(id => id === 'tool:lightAdd' || id === 'tab:light:add').length, 1);
  assert.equal(await p.evaluate(() => cmdItems().find(x => x.id === 'btn:keysBtn').name.includes('(?)')), false);
});

test('from the storyboard the search finds the tools of the edit screen as well, and leads to them', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(); await p.evaluate(() => setView('board')); await p.waitForTimeout(400);
  const go = async (q, id) => { await p.keyboard.press('Control+k'); await p.waitForSelector('#cmdk:not([hidden])'); assert.ok(!(await p.evaluate(() => cmdShown.map(x => x.id))).includes('tab:light:sky'), 'nothing typed: only what the board itself can do');
    await p.keyboard.type(q); await p.waitForTimeout(150); assert.equal(await p.evaluate(() => cmdShown[0].id), id); await p.keyboard.press('Enter'); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => view), 'edit'); };
  await go('시간', 'tab:light:sky'); assert.deepEqual(await p.evaluate(() => [pane, paneTabSel.light]), ['light', 'sky']);
  await p.evaluate(() => { try { localStorage.removeItem('previo.cmdrecent'); } catch (e) {} setView('board'); }); await p.waitForTimeout(300);
  await p.keyboard.press('Control+k'); await p.keyboard.type('소화기'); await p.waitForTimeout(150); assert.match(await p.evaluate(() => cmdShown[0].id), /^prop:/); await p.keyboard.press('Enter'); await p.waitForTimeout(500);
  assert.deepEqual(await p.evaluate(() => [view, !!placing]), ['edit', true]); assert.deepEqual(errs, []);
});
