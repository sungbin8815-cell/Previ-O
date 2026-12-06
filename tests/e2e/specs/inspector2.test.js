const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');
const BIG = { viewport: { width: 1440, height: 900 } };
const start = async (pro = true, opts = BIG) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; }); await r.p.waitForTimeout(400); return r; };
// the section headers shown in the drawer, top to bottom
const secs = p => p.evaluate(() => [...document.querySelectorAll('#drawer .psh')].filter(h => h.getBoundingClientRect().height > 0).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top).map(h => h.textContent.trim())); // as seen, top to bottom
const shown = (p, s) => p.evaluate(s => { const e = document.querySelector(s); return !!e && e.getBoundingClientRect().width > 0; }, s);

test('each tool on the index has its own sections, no 샷 | 씬 tabs', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(true);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  assert.equal(await shown(p, '#inspTabs'), false); assert.equal(await shown(p, '#dTabs'), false);
  assert.equal(await p.evaluate(() => [...document.querySelectorAll('#drawer .ptabs')].some(e => e.getBoundingClientRect().height > 0)), false, 'no tabs inside tabs');
  assert.deepEqual(await secs(p), ['렌즈', '초점', '노출', '거리']);
  await p.screenshot({ path: path.join(OUT, 'insp2-shot.png') });
  await p.click('#rail [data-pane="shot"]'); await p.waitForTimeout(300); assert.deepEqual(await secs(p), ['무빙']);
  await p.click('#rail [data-pane="light"]'); await p.waitForTimeout(300); assert.deepEqual(await secs(p), ['배치된 조명', '조명 추가', '시간 · 날씨']);
  await p.click('#rail [data-pane="set"]'); await p.waitForTimeout(300); const set = await secs(p);
  for (const n of ['공간', '배치된 가구', '가구 추가']) assert.ok(set.includes(n), set.join());
  await p.click('#rail [data-pane="person"]'); await p.waitForTimeout(300); assert.deepEqual(await secs(p), ['인물', '동작']);
  await p.screenshot({ path: path.join(OUT, 'insp2-scene.png') }); assert.deepEqual(errs, []);
});

test('rarely touched settings sit in the top bar window; the 180° line beside the palette', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(true);
  await p.locator('.ax-host[data-for="infoBtn"] button').click(); await p.waitForTimeout(300);
  assert.equal(await shown(p, '#infoPop'), true);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#infoTabs [data-info]')].map(b => b.textContent)), ['메모', '촬영 순서', '테크비즈', '카메라']);
  await p.locator('#infoTabs [data-info="shot:memo"]').click(); await p.waitForTimeout(200);
  await p.locator('#fAction').fill('창 안에서 쓴 액션'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => cur().action), '창 안에서 쓴 액션');
  await p.keyboard.press('Escape'); await p.waitForTimeout(200); assert.equal(await shown(p, '#infoPop'), false);
  await p.locator('#palette [data-tool="axis"]').click(); await p.waitForTimeout(300);
  assert.equal(await shown(p, '#axisPop'), true); assert.equal(await shown(p, '#axShow'), true);
  // phones: the same sections are back in their panels
  await p.setViewportSize({ width: 800, height: 400 }); await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => !!document.querySelector('.pane[data-pane="shot"] .ptab[data-tab="memo"]') && !!document.querySelector('.pane[data-pane="cam"] .ptab[data-tab="fmt"]')), true);
  assert.deepEqual(errs, []);
});

test('simple mode keeps pro sections hidden', { timeout: 180_000 }, async () => {
  const { p } = await start(false);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  const s = await secs(p); assert.ok(!s.includes('초점') && !s.includes('노출'), s.join()); assert.ok(s.includes('렌즈'));
});

test('phones keep the tabbed sheet', { timeout: 180_000 }, async () => {
  const { p } = await start(true, { device: 'iPhone 13 landscape' });
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => $('#app').classList.contains('inspx')), false);
  assert.equal(await p.evaluate(() => [...document.querySelectorAll('.pane[data-pane="cam"] .ptab')].filter(e => e.getBoundingClientRect().height > 0).length), 1);
});

test('paneTab opens and shows its section', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'dist'); }); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#drawer .psh[aria-expanded="true"]')].filter(h => h.getBoundingClientRect().height > 0).map(h => h.dataset.sec)), ['cam:dist']);
  await p.evaluate(() => { openPane('shot'); paneTab('shot', 'tech'); }); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => !$('#infoPop').hidden && infoSel), 'shot:tech', 'a top-bar section opens its window');
});

test('picking switches to the picked thing and back', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => { openPane('light'); paneTab('light', 'add'); }); await p.waitForTimeout(300);
  for (let i = 0; i < 3; i++) { const btn = await p.$('[data-pane="light"] button[data-fx]:not([data-fx="SUN"])'); if (!btn) { const up = await p.$('[data-pane="light"] [data-fam]'); if (up) await up.click(); await p.waitForTimeout(300); continue; } await btn.click(); break; }
  await p.waitForTimeout(400);
  await p.evaluate(() => { selObj = null; camSel = false; syncBars(); }); await p.waitForTimeout(200);
  await p.evaluate(() => { selObj = { id: shotLights()[0].id, kind: 'light' }; syncBars(); }); await p.waitForTimeout(300);
  assert.deepEqual(await secs(p), ['배치된 조명']);
  await p.evaluate(() => { selObj = null; camSel = false; syncBars(); }); await p.waitForTimeout(300);
  assert.deepEqual(await secs(p), ['배치된 조명', '조명 추가', '시간 · 날씨'], 'back to the whole 조명 panel');
});

test('one section open at a time, and the open one is remembered', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(200);
  const open = () => p.evaluate(() => [...document.querySelectorAll('#drawer .psh[aria-expanded="true"]')].filter(h => h.getBoundingClientRect().height > 0).map(h => h.dataset.sec));
  assert.deepEqual(await open(), ['cam:lens'], 'the shot view opens on 렌즈 alone');
  await p.click('#drawer .psh[data-sec="cam:expo"]'); await p.waitForTimeout(200);
  assert.deepEqual(await open(), ['cam:expo'], 'opening 노출 closes 렌즈');
  await p.click('#drawer .psh[data-sec="cam:expo"]'); await p.waitForTimeout(200);
  assert.deepEqual(await open(), [], 'pressing the open one closes it');
  await p.click('#drawer .psh[data-sec="cam:dist"]'); await p.waitForTimeout(200);
  await p.reload(); await p.waitForTimeout(1500); await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  assert.deepEqual(await open(), ['cam:dist']);
});

// ---- review fixes ----
test('switching the mode with the drawer open keeps the right sections and their controls', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  await p.evaluate(() => setUiMode('simple', true)); await p.waitForTimeout(500);
  let s = await secs(p); assert.ok(!s.includes('초점') && !s.includes('노출') && !s.includes('장비'), s.join());
  await p.evaluate(() => setUiMode('pro', true)); await p.waitForTimeout(600);
  s = await secs(p); assert.ok(s.includes('초점') && s.includes('노출'), s.join());
  assert.ok(await p.evaluate(() => document.querySelectorAll('.pane[data-pane="cam"] .ptab[data-tab="expo"] .ax-host').length) > 0, 'exposure controls drawn');
});

test('asking for a section while something is picked shows it', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => { selObj = { id: 'A', kind: 'subj', k: 'A' }; syncBars(); }); await p.waitForTimeout(300);
  await p.evaluate(() => { openPane('set'); paneTab('set', 'room'); }); await p.waitForTimeout(400);
  const s = await secs(p); assert.ok(s.includes('공간') && s.length > 1, s.join());
});

test('the title follows the shot', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => openPane('cam')); await p.evaluate(() => $('#addBtn').click()); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => $('#drawerTitle').textContent.trim()), '카메라 · S02');
});

test('a lesson step that asks for a tab can be done on a computer', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => { openPane('set'); }); await p.waitForTimeout(300);
  const t = await p.evaluate(() => { const st = { el: TAB('set', 'room') }, e = stepEl(st); return e ? e.className + ':' + (e.dataset.sec || '') : null; });
  assert.equal(t, 'psh:set:room');
  await p.click('#drawer .psh[data-sec="set:room"]'); await p.click('#drawer .psh[data-sec="set:room"]'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => onTab('set', 'room')()), true);
});

test('the focus planes show while the 초점 section is open', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => inspSecShown('cam', 'focus')), false, 'closed while 렌즈 is the open one');
  await p.click('#drawer .psh[data-sec="cam:focus"]'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => inspSecShown('cam', 'focus')), true);
  await p.click('#drawer .psh[data-sec="cam:focus"]'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => inspSecShown('cam', 'focus')), false);
});

test('the shot picker belongs to the camera panel only', { timeout: 180_000 }, async () => {
  const { p } = await start(false);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => $('#shotPickS').getBoundingClientRect().height) > 0);
  await p.click('#rail [data-pane="set"]'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => $('#shotPickS').getBoundingClientRect().height), 0);
});

// ---- camera-menu look: a choice is one value with ‹ › and its list ----
test('a choice is a value with arrows and a list, no boxes', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(true);
  await p.locator('.ax-host[data-for="infoBtn"] button').click(); await p.waitForTimeout(300);
  await p.locator('#infoTabs [data-info="cam:fmt"]').click(); await p.waitForTimeout(400);
  const step = '.ax-host[data-for="aspectSeg"] .ax-step';
  assert.equal(await shown(p, step), true);
  assert.equal(await p.evaluate(s => document.querySelector(s).getAttribute('aria-label'), step), '화면비');
  const a0 = await p.evaluate(() => state.aspect);
  await p.locator(`${step} > button`).last().click(); await p.waitForTimeout(300);
  const a1 = await p.evaluate(() => state.aspect); assert.notEqual(a1, a0, 'next moves to the next value');
  assert.match(await p.locator(`${step} .astryx-selector button`).textContent(), new RegExp(a1.replace('.', '\\.')));
  await p.locator(`${step} > button`).first().click(); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => state.aspect), a0, 'previous goes back');
  // the list: open it and pick an option by its name
  await p.locator(`${step} .astryx-selector button`).click(); await p.waitForTimeout(300);
  await p.getByRole('option', { name: '4:3' }).click(); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => state.aspect), '4:3');
  // the arrows are reachable by keyboard and named
  assert.equal(await p.locator(`${step} > button`).first().getAttribute('aria-label'), '화면비: 이전');
  // no filled or outlined chips left in the panel's choices
  assert.equal(await p.evaluate(() => document.querySelectorAll('.app.inspx .drawer .ax-chips').length), 0);
  await p.screenshot({ path: path.join(OUT, 'inspector-camera-menu.png') });
  assert.deepEqual(errs, []);
});
