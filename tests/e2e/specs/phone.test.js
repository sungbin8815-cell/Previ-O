const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');

test('phone landscape opens and the camera panel opens', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13 landscape' }); after(() => b.close());
  await blank(p, true); await p.waitForTimeout(1500);
  await p.evaluate(() => { $('#coach') && ($('#coach').hidden = true); openPane('cam'); }); await p.waitForTimeout(900);
  await p.screenshot({ path: path.join(OUT, 'phone-camera.png') });
  assert.equal(await p.evaluate(() => pane), 'cam'); assert.deepEqual(errs, []);
});

// ---- step 7: phone workspace ----
const LAND = { device: 'iPhone 13 landscape' };
const phoneStart = async (opts = LAND, pro = true) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; }); await r.p.waitForTimeout(800); return r; };
const rectOf = (p, s) => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; }, s);
const tabs = p => p.evaluate(() => [...document.querySelectorAll('#rail .ax-host button, #rail > button:not(.ax-legacy)')].filter(b => b.getBoundingClientRect().width > 0).map(b => { const r = b.getBoundingClientRect(); let t = b.textContent.replace(/[A-Z]$/, '').trim(); if (t.length % 2 === 0 && t.slice(0, t.length / 2) === t.slice(t.length / 2)) t = t.slice(0, t.length / 2); return { t, w: r.width, h: r.height }; }));

test('landscape: tabs along the bottom, one full-width view', { timeout: 180_000 }, async () => {
  const { p, errs } = await phoneStart();
  const vh = await p.evaluate(() => innerHeight), rail = await rectOf(p, '#rail'), st = await rectOf(p, '#stage'), ww = await rectOf(p, '#worldwrap');
  assert.ok(Math.abs(rail.b - vh) <= 1, JSON.stringify(rail)); assert.ok(rail.h <= 56, 'rail ' + rail.h);
  const t = await tabs(p);
  assert.deepEqual(t.map(x => x.t), ['카메라', '장비', '조명', '세트', '샷', '스토리보드', '더보기']);
  assert.ok(t.every(x => x.w >= 44 && x.h >= 44), JSON.stringify(t));
  assert.equal(ww.l, st.l); assert.equal(await p.evaluate(() => getComputedStyle($('#camBar')).display), 'none');
  const sh = await rectOf(p, '.shots'); assert.ok(sh.r <= rail.l + 1 && Math.abs(sh.t - rail.t) <= 4, JSON.stringify([sh, rail]));
  assert.equal(await p.evaluate(() => { const c = document.querySelector('.shots .card[data-id] canvas'); return c ? getComputedStyle(c).display : 'none'; }), 'none');
  await p.screenshot({ path: path.join(OUT, 'ph7-land.png') }); assert.deepEqual(errs, []);
});

test('camera tools are the first row of the camera sheet', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart();
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(600);
  const ct = await rectOf(p, '.pane[data-pane="cam"] .ctools'), dr = await rectOf(p, '#drawer');
  assert.ok(ct && ct.w > 0 && ct.t >= dr.t && ct.t < dr.t + 140, JSON.stringify([ct, dr]));
  const v0 = await p.evaluate(() => JSON.stringify(viewer));
  await p.evaluate(() => { viewer.dist *= 2; }); await p.click('.ctools [data-proxy="#fitBtn"]'); await p.waitForTimeout(700);
  assert.notEqual(await p.evaluate(() => JSON.stringify(viewer)), v0);
});

test('simple mode tabs fit', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart(LAND, false);
  const t = await tabs(p); assert.ok(!t.some(x => x.t === '장비'));
  assert.ok(await p.evaluate(() => { const r = $('#rail'); return r.scrollWidth <= r.clientWidth + 1; }));
});

test('computer-only parts stay off phones', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart();
  assert.deepEqual(await p.evaluate(() => ['.palette', '#cmdBtn', '#vpLay', '.vpframe'].filter(s => [...document.querySelectorAll(s)].some(e => e.getBoundingClientRect().width > 0))), []);
});

// ---- step 7 task 2: the three-step sheet ----
const PORT = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
test('sheet opens small on the right and grows in three steps', { timeout: 180_000 }, async () => {
  const { p, errs } = await phoneStart();
  await p.evaluate(() => openPane('light')); await p.waitForTimeout(500);
  const vw = await p.evaluate(() => innerWidth);
  let d = await rectOf(p, '#drawer'); assert.equal(await p.evaluate(() => $('#app').dataset.sheet), 'peek');
  assert.ok(Math.abs(d.w - 300) <= 2 && Math.abs(d.r - vw) <= 1, JSON.stringify(d));
  await p.click('#sheetGrip'); await p.waitForTimeout(400); d = await rectOf(p, '#drawer');
  assert.equal(await p.evaluate(() => $('#app').dataset.sheet), 'half'); assert.ok(Math.abs(d.w - vw / 2) <= 3, JSON.stringify(d));
  await p.click('#sheetGrip'); await p.waitForTimeout(400); d = await rectOf(p, '#drawer'); const bar = await rectOf(p, '.bar');
  assert.equal(await p.evaluate(() => $('#app').dataset.sheet), 'full'); assert.ok(d.l <= 1 && Math.abs(d.t - bar.b) <= 1, JSON.stringify(d));
  await p.screenshot({ path: path.join(OUT, 'ph7-sheet-full.png') });
  await p.click('#sheetGrip'); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => $('#app').dataset.sheet), 'peek'); assert.deepEqual(errs, []);
});

test('dragging the grip snaps to the nearest step', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart();
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(500);
  const g = await rectOf(p, '#sheetGrip'), vw = await p.evaluate(() => innerWidth);
  await p.mouse.move(g.l + g.w / 2, g.t + g.h / 2); await p.mouse.down(); await p.mouse.move(vw / 2 - 20, g.t + g.h / 2, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => $('#app').dataset.sheet), 'half');
});

test('portrait sheet comes up from the bottom', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart(PORT);
  await p.evaluate(() => { document.documentElement.classList.add('port-ok'); camMini = false; openPane('cam'); }); await p.waitForTimeout(500); // the full panel (전체), not the quick bar
  const d = await rectOf(p, '#drawer'), rail = await rectOf(p, '#rail'), app = await rectOf(p, '#app');
  assert.ok(Math.abs(d.b - rail.t) <= 2, JSON.stringify([d, rail])); assert.ok(Math.abs(d.h / app.h - 0.34) < 0.05, d.h / app.h);
  await p.click('#sheetGrip'); await p.waitForTimeout(400);
  const d2 = await rectOf(p, '#drawer'); assert.ok(Math.abs(d2.h / app.h - 0.55) < 0.05, d2.h / app.h);
  await p.screenshot({ path: path.join(OUT, 'ph7-port-sheet.png') });
});

test('rotating keeps the sheet on screen', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart();
  await p.evaluate(() => { document.documentElement.classList.add('port-ok'); camMini = false; openPane('set'); sheetStage('full'); }); await p.waitForTimeout(400);
  await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(700);
  const d = await rectOf(p, '#drawer'); assert.ok(d.l >= -1 && d.r <= 391 && d.t >= 0 && d.b <= 845 && d.h > 100, JSON.stringify(d));
});

test('storyboard closes the sheet', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart();
  await p.evaluate(() => openPane('set')); await p.waitForTimeout(300);
  await p.evaluate(() => $('#navBoard').click()); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => $('#drawer').hidden), true);
});

// ---- step 7 task 3: numbers typed in ----
const camSheet = async () => { const r = await phoneStart(); await r.p.evaluate(() => { openPane('cam'); paneTab('cam', 'lens'); }); await r.p.waitForTimeout(500); return r; };
test('tapping a number types it', { timeout: 180_000 }, async () => {
  const { p, errs } = await camSheet();
  await p.click('#fOut'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => document.activeElement.type), 'number');
  await p.keyboard.press('Control+a'); await p.keyboard.type('50'); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  assert.ok(Math.abs(await p.evaluate(() => cur().f) - 50) <= 1); assert.deepEqual(errs, []);
});

test('out-of-range and empty numbers', { timeout: 180_000 }, async () => {
  const { p, errs } = await camSheet();
  const fmax = await p.evaluate(() => roundF(kitF(r2f(1000))));
  await p.click('#fOut'); await p.keyboard.press('Control+a'); await p.keyboard.type('9999'); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  assert.ok(Math.abs(await p.evaluate(() => cur().f) - fmax) <= 1);
  const f1 = await p.evaluate(() => cur().f);
  await p.click('#fOut'); await p.keyboard.press('Control+a'); await p.keyboard.press('Backspace'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => cur().f), f1);
  await p.click('#fOut'); await p.keyboard.press('Control+a'); await p.keyboard.type('20'); await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => cur().f), f1); assert.equal(await p.evaluate(() => !!document.querySelector('.numedit')), false); assert.deepEqual(errs, []);
});

test('typing a number keeps the field visible', { timeout: 180_000 }, async () => {
  const { p } = await camSheet();
  await p.click('#fOut'); await p.setViewportSize({ width: 844, height: 250 }); await p.waitForTimeout(500);
  const r = await p.evaluate(() => { const e = document.activeElement.getBoundingClientRect(); return { t: e.top, b: e.bottom, h: innerHeight, type: document.activeElement.type }; });
  assert.equal(r.type, 'number'); assert.ok(r.t >= 0 && r.b <= r.h, JSON.stringify(r));
});

test('only numbers that are the slider\'s own value can be typed; looking changes nothing', { timeout: 180_000 }, async () => {
  const { p, errs } = await phoneStart();
  // the focus ring shows metres, not its slider position: tapping it opens nothing and changes nothing
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'focus'); }); await p.waitForTimeout(400);
  const fd0 = await p.evaluate(() => cur().fd);
  await p.click('#fdOut'); await p.waitForTimeout(200); await p.mouse.click(200, 150); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => !!document.querySelector('.numedit')), false); assert.equal(await p.evaluate(() => cur().fd), fd0);
  // the lens: tapping and leaving without typing keeps the value
  await p.evaluate(() => paneTab('cam', 'lens')); await p.waitForTimeout(300); const f0 = await p.evaluate(() => cur().f);
  await p.click('#fOut'); await p.waitForTimeout(200); await p.mouse.click(200, 150); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => cur().f), f0);
  // a plain number beside a slider takes a typed value
  await p.evaluate(() => { openPane('light'); paneTab('light', 'add'); }); await p.waitForTimeout(400);
  for (let i = 0; i < 3; i++) { const btn = await p.$('[data-pane="light"] button[data-fx]:not([data-fx="SUN"])'); if (!btn) { const up = await p.$('[data-pane="light"] [data-fam]'); if (up) await up.click(); await p.waitForTimeout(300); continue; } await btn.click(); break; }
  await p.waitForTimeout(500); await p.evaluate(() => { selObj = { id: shotLights()[0].id, kind: 'light' }; syncBars(); openPane('light'); }); await p.waitForTimeout(500);
  const found = await p.evaluate(async () => { for (const pn of ['light', 'set', 'shot', 'cam']) { openPane(pn); for (const b of document.querySelectorAll(`.pane[data-pane="${pn}"] .ptabs button[data-tab]`)) { paneTab(pn, b.dataset.tab); await new Promise(r => setTimeout(r, 120));
      const o = [...document.querySelectorAll('#drawer output')].find(o => o.id !== 'fOut' && o.getBoundingClientRect().width > 0 && numRange(o)); if (o) { o.dataset.t = '1'; const r = numRange(o); return { min: +r.min, max: +r.max, step: +r.step || 1, q: r.dataset.k ? `#drawer input[type=range][data-k="${r.dataset.k}"]` : r.id ? '#' + r.id : `#drawer input[aria-label="${r.getAttribute('aria-label')}"]` }; } } } return null; });
  assert.ok(found, 'a plain slider number exists somewhere in the sheets');
  const want = Math.round((found.min + (found.max - found.min) * 0.3) / found.step) * found.step;
  await p.click('#drawer output[data-t="1"]'); await p.keyboard.press('Control+a'); await p.keyboard.type(String(want)); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(q => +document.querySelector(q).value, found.q), want); assert.deepEqual(errs, []);
});

test('portrait full keeps the tabs their size; the grip works from the keyboard', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart(PORT);
  await p.evaluate(() => { document.documentElement.classList.add('port-ok'); camMini = false; openPane('cam'); sheetStage('full'); }); await p.waitForTimeout(500);
  assert.ok((await rectOf(p, '#rail')).h >= 44);
  await p.evaluate(() => sheetStage('peek')); await p.focus('#sheetGrip'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => $('#app').dataset.sheet), 'half');
});

test('the camera sheet has the tape measure in the top view', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart();
  await p.evaluate(() => { setMode('top'); openPane('cam'); }); await p.waitForTimeout(500);
  assert.ok((await rectOf(p, '.ctools [data-proxy="#tapeBtn"]')).w > 0);
});

test('lesson steps for camera tools point into the camera sheet', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart();
  const r = await p.evaluate(() => { const e = stepEl({ el: '#aimA' }); return { pane, inCtools: !!(e && e.closest('.ctools')) }; });
  assert.deepEqual(r, { pane: 'cam', inCtools: true });
});

test('the shot chips follow the current shot', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart();
  await p.evaluate(() => { for (let i = 0; i < 8; i++) $('#addBtn').click(); }); await p.waitForTimeout(600);
  const r = await p.evaluate(() => { const c = document.querySelector('#strip .card[aria-current="true"]').getBoundingClientRect(), s = $('#strip').getBoundingClientRect(); return c.left >= s.left - 1 && c.right <= s.right + 1; });
  assert.equal(r, true);
});

// ---- the camera's quick bar (phones held upright) ----
test('upright, the camera opens as a quick bar that keeps the picture; 전체 opens the panel and 작게 brings the bar back', { timeout: 180_000 }, async () => {
  const { open } = require('../lib/harness'); const { blank } = require('../lib/start');
  const r = await open({ device: 'iPhone 13' }); after(() => r.b.close()); const p = r.p;
  await p.evaluate(() => localStorage.setItem('framecontis.portok', '1')); await p.reload(); await p.waitForTimeout(1500);
  await blank(p, true); await p.waitForTimeout(600);
  const size = () => p.evaluate(() => { const b = $('#stage').getBoundingClientRect(); return [Math.round(b.width), Math.round(b.height)]; });
  const s0 = await size(); await p.evaluate(() => openPane('cam')); await p.waitForTimeout(500);
  assert.deepEqual(await size(), s0, 'the picture keeps its size');
  assert.equal(await p.evaluate(() => !$('#miniBar').hidden && $('#drawer').hidden), true);
  const ring = await p.locator('#miniBar .ax-ring').boundingBox(), f0 = await p.evaluate(() => cur().f);
  await p.mouse.move(ring.x + ring.width / 2, ring.y + ring.height / 2); await p.mouse.down(); await p.mouse.move(ring.x + ring.width / 2 - 100, ring.y + ring.height / 2, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => cur().f) > f0, 'turning the ring changes the lens');
  await p.locator('#mbFull').click(); await p.waitForTimeout(500);
  assert.equal(await p.evaluate(() => !$('#drawer').hidden && $('#miniBar').hidden), true);
  await p.locator('.ax-host[data-for="dhMini"] button').click(); await p.waitForTimeout(500);
  assert.equal(await p.evaluate(() => !$('#miniBar').hidden), true);
  assert.deepEqual(r.errs, []);
});

test('upright, every panel opens as a quick bar with its own values', { timeout: 180_000 }, async () => {
  const { open } = require('../lib/harness'); const { blank } = require('../lib/start');
  const r = await open({ device: 'iPhone 13' }); after(() => r.b.close()); const p = r.p;
  await p.evaluate(() => localStorage.setItem('framecontis.portok', '1')); await p.reload(); await p.waitForTimeout(1500);
  await blank(p, true); await p.waitForTimeout(600);
  const want = { rig: ['장비'], light: ['시간대', '날씨'], set: ['방 크기', '배경'], shot: ['무빙', '길이', '속도'] };
  for (const [pn, names] of Object.entries(want)) {
    await p.evaluate(pn => openPane(pn), pn); await p.waitForTimeout(400);
    assert.equal(await p.evaluate(() => !$('#miniBar').hidden && $('#drawer').hidden), true, pn);
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#mbChips small')].map(x => x.textContent)), names);
  }
  await p.evaluate(() => openPane('set')); await p.waitForTimeout(300);
  await p.locator('#miniBar .ax-step > button').last().click(); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => state.set.room && state.set.room.py), 3, 'the next room size from the bar');
  assert.deepEqual(r.errs, []);
});
