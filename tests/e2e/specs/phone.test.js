const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');

test('phone opens and the camera panel opens', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close());
  await blank(p, true); await p.waitForTimeout(1500);
  await p.evaluate(() => { $('#coach') && ($('#coach').hidden = true); openPane('cam'); }); await p.waitForTimeout(900);
  await p.screenshot({ path: path.join(OUT, 'phone-camera.png') });
  assert.equal(await p.evaluate(() => pane), 'cam'); assert.deepEqual(errs, []);
});

// ---- step 7: phone workspace ----
const LAND = { device: 'iPhone 13' }; // phones are upright only
const phoneStart = async (opts = LAND, pro = true) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; }); await r.p.waitForTimeout(800); return r; };
const rectOf = (p, s) => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; }, s);
const tabs = p => p.evaluate(() => [...document.querySelectorAll('#rail .ax-host button, #rail > button:not(.ax-legacy)')].filter(b => b.getBoundingClientRect().width > 0).map(b => { const r = b.getBoundingClientRect(); let t = b.textContent.replace(/[A-Z]$/, '').trim(); if (t.length % 2 === 0 && t.slice(0, t.length / 2) === t.slice(t.length / 2)) t = t.slice(0, t.length / 2); return { t, w: r.width, h: r.height }; }));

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
test('portrait panel floats low over the picture, just above the bottom bar', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart(PORT);
  await p.evaluate(() => { document.documentElement.classList.add('port-ok'); openPane('cam'); }); await p.waitForTimeout(500);
  const d = await rectOf(p, '#drawer'), rail = await rectOf(p, '#rail');
  assert.ok(rail.t - d.b >= 0 && rail.t - d.b <= 8, JSON.stringify([d, rail])); assert.ok(d.h <= 300, 'a low panel ' + d.h); // the camera's: its values and one dial
  for (const k of ['light', 'set', 'person']) { await p.evaluate(k => openPane(k), k); await p.waitForTimeout(400); const q = await rectOf(p, '#drawer'); assert.ok(q.h >= 100 && q.h <= 300, k + ': as tall as what it holds, never over the limit: ' + q.h); assert.ok(rail.t - q.b >= 0 && rail.t - q.b <= 8, k + ': on the bottom bar'); }
  assert.equal(await p.evaluate(() => $('#app').dataset.sheet), 'peek');
  await p.screenshot({ path: path.join(OUT, 'ph7-port-sheet.png') });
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
  await p.click('#fOut'); await p.setViewportSize({ width: 390, height: 420 }); await p.waitForTimeout(500);
  const r = await p.evaluate(() => { const e = document.activeElement.getBoundingClientRect(); return { t: e.top, b: e.bottom, h: innerHeight, type: document.activeElement.type }; });
  assert.equal(r.type, 'number'); assert.ok(r.t >= 0 && r.b <= r.h, JSON.stringify(r));
});

test('only numbers that are the slider\'s own value can be typed; looking changes nothing', { timeout: 180_000 }, async () => {
  const { p, errs } = await phoneStart();
  // the focus ring shows metres, not its slider position: tapping it opens nothing and changes nothing
  await p.evaluate(() => { cur().focus = 'M'; openPane('cam'); paneTab('cam', 'focus'); }); await p.waitForTimeout(400); // AF: the distance stands on the board alone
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

test('portrait: the four panels are in the bottom bar and each opens in one press, 무빙 opens no panel; 장비 is a camera tab', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart(PORT);
  await p.evaluate(() => { document.documentElement.classList.add('port-ok'); openPane('cam'); }); await p.waitForTimeout(400);
  for (const pn of ['light', 'set', 'person', 'cam']) { await p.click(`#rail [data-pane="${pn}"]`); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => pane), pn); }
  await p.click('#rail [data-pane="shot"]'); await p.waitForTimeout(300); assert.deepEqual(await p.evaluate(() => [pane, moveOn, !!$('#mvBar').offsetParent]), [null, true, true]);
  await p.evaluate(() => openPane('rig')); await p.waitForTimeout(300); assert.deepEqual(await p.evaluate(() => [pane, paneTabSel.cam, !!$('#rigList').offsetParent]), ['cam', 'rig', true]);
  assert.ok((await rectOf(p, '#rail')).h >= 44);
});

test('a sheet starts at its top, and its tabs stay in sight while it is scrolled', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart(PORT); await p.evaluate(() => newProject('s', 'set:cafe')); await p.waitForTimeout(2500);
  const at = () => p.evaluate(() => { const db = $('#drawer .db'), bar = document.querySelector('.pane:not([hidden]) .ax-host:has(+ .ptabs) > .astryx-segmented-control'), r = bar && bar.getBoundingClientRect(), hit = r && document.elementFromPoint(r.left + 24, r.top + 20); return { y: db.scrollTop, room: db.scrollHeight - db.clientHeight, top: r && Math.round(r.top - db.getBoundingClientRect().top), hit: !!hit && bar.contains(hit) }; });
  for (const [pn, t] of [['cam', 'shoot'], ['light', 'sky'], ['set', 'add'], ['set', 'room'], ['person', 'pose']]) {
    await p.evaluate(([a, b]) => { openPane(a); paneTab(a, b); }, [pn, t]); await p.waitForTimeout(400); const a = await at(); assert.deepEqual([a.y, a.top, a.hit], [0, 0, true], `${pn}:${t} ` + JSON.stringify(a));
    await p.evaluate(() => { $('#drawer .db').scrollTop = 120; }); await p.waitForTimeout(150); const c = await at(); assert.ok(c.y > 0 || !a.room, `${pn}:${t} scrolls`); assert.deepEqual([c.top, c.hit], [0, true], `${pn}:${t} scrolled ` + JSON.stringify(c)); }
  // what a sheet holds is there in the first frame it is seen: nothing in it jumps down when its tabs and rows arrive (the sheet itself stands at once at its own height)
  const first = ([a, b]) => new Promise(ok => { openPane(a); paneTab(a, b); requestAnimationFrame(() => requestAnimationFrame(() => ok(__rows()))); });
  await p.evaluate(() => { openPane(null); window.__rows = () => { const d = $('#drawer').getBoundingClientRect(); return [Math.round(d.height), ...[...document.querySelectorAll('.pane:not([hidden]) > .ptab:not([hidden]) button, .pane:not([hidden]) .ptab:not([hidden]) small')].filter(e => e.getClientRects().length && !e.closest('.ax-legacy')).slice(0, 40).map(e => Math.round(e.getBoundingClientRect().top - d.top))]; }; });
  for (const q of [['light', 'sky'], ['cam', 'shoot'], ['set', 'room'], ['person', 'cast'], ['set', 'add'], ['cam', 'shoot']]) { const a = await p.evaluate(first, q); await p.waitForTimeout(1200); assert.ok(a.length > 3); assert.deepEqual(await p.evaluate(() => __rows()), a, q.join(':') + ' jumps'); }
});

test('the shot chips follow the current shot', { timeout: 180_000 }, async () => {
  const { p } = await phoneStart();
  await p.evaluate(() => { for (let i = 0; i < 8; i++) $('#addBtn').click(); }); await p.waitForTimeout(600);
  const r = await p.evaluate(() => { const c = document.querySelector('#strip .card[aria-current="true"]').getBoundingClientRect(), s = $('#strip').getBoundingClientRect(); return c.left >= s.left - 1 && c.right <= s.right + 1; });
  assert.equal(r, true);
});


// ---- upright: a small panel over the picture, everything inside it ----
test('upright, a panel floats small over the picture and keeps its size; all of the panel is inside it', { timeout: 180_000 }, async () => {
  const { open } = require('../lib/harness'); const { blank } = require('../lib/start');
  const r = await open({ device: 'iPhone 13' }); after(() => r.b.close()); const p = r.p;
  await p.evaluate(() => localStorage.setItem('framecontis.portok', '1')); await p.reload(); await p.waitForTimeout(1500);
  await blank(p, true); await p.waitForTimeout(600);
  const box = s => p.evaluate(s => { const b = document.querySelector(s).getBoundingClientRect(); return { t: Math.round(b.top), b: Math.round(b.bottom), h: Math.round(b.height), w: Math.round(b.width) }; }, s);
  const s0 = await box('#stage');
  for (const pn of ['cam', 'light', 'set', 'person']) {
    await p.evaluate(pn => openPane(pn), pn); await p.waitForTimeout(400);
    const st = await box('#stage'), d = await box('#drawer');
    assert.deepEqual([st.t, st.h], [s0.t, s0.h], pn + ': the picture keeps its size');
    const rail = await box('#rail'); assert.ok(d.h <= 290 && d.b <= rail.t && d.t > st.t, pn + ': the panel sits small over the picture ' + JSON.stringify(d));
  }
  // the whole panel is reachable: every sub-tab of the camera shows its controls inside the small sheet
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  for (const t of ['lens', 'focus', 'expo', 'dist', 'fmt']) { await p.evaluate(t => paneTab('cam', t), t); await p.waitForTimeout(200);
    assert.ok(await p.evaluate(t => { const e = document.querySelector(`.pane[data-pane="cam"] [data-tab="${t}"]:is(.ptab,.csub)`); return !e.hidden; }, t), t); }
  assert.equal(await p.evaluate(() => !!document.getElementById('mbFull') || !!document.getElementById('dhMini')), false, 'no 전체 / 작게');
  assert.deepEqual(r.errs, []);
});

// ---- upright only: the panel opens low ('살짝'), the grip pulls it to half and back; held sideways, a wall asks to turn ----
test('the panel opens low and the grip switches it between low and half', { timeout: 180_000 }, async () => {
  const { p, errs } = await phoneStart();
  await p.evaluate(() => sheetStage('half')); await p.evaluate(() => openPane('light')); await p.waitForTimeout(500);
  let d = await rectOf(p, '#drawer'); assert.equal(await p.evaluate(() => $('#app').dataset.sheet), 'peek', 'always opens low'); const low = d.h;
  await p.tap('#sheetGrip'); await p.waitForTimeout(400); d = await rectOf(p, '#drawer');
  assert.equal(await p.evaluate(() => $('#app').dataset.sheet), 'half'); assert.ok(d.h > low + 80, JSON.stringify([low, d]));
  const pip = await rectOf(p, '#pip'); assert.ok(pip.b <= d.t, 'the monitor stays above the sheet');
  await p.tap('#sheetGrip'); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => $('#app').dataset.sheet), 'peek'); assert.deepEqual(errs, []);
});

test('a phone held sideways shows only the turn-back wall', { timeout: 180_000 }, async () => {
  const { b, p } = await open({ device: 'iPhone 13 landscape' }); after(() => b.close()); await p.waitForTimeout(1500);
  const r = await p.evaluate(() => { const w = $('#rotHint'), q = w.getBoundingClientRect(), top = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    return { shown: getComputedStyle(w).display !== 'none', full: q.width >= innerWidth - 1 && q.height >= innerHeight - 1, onTop: w.contains(top), text: $('#rotT').textContent }; });
  assert.deepEqual(r, { shown: true, full: true, onTop: true, text: '휴대폰을 세로로 돌려 주세요' });
  await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => getComputedStyle($('#rotHint')).display), 'none', 'upright again, the app is back');
});

test('tablets and computers are not walled off sideways', { timeout: 180_000 }, async () => {
  for (const o of [{ viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true }, { viewport: { width: 1280, height: 500 } }]) {
    const { b, p } = await open(o); await p.waitForTimeout(800);
    assert.equal(await p.evaluate(() => getComputedStyle($('#rotHint')).display), 'none', JSON.stringify(o)); await b.close(); }
});

test('the keyboard up on an upright phone keeps the phone layout (no wall, no desktop panel)', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; openPane('cam'); paneTab('cam', 'lens'); }); await p.waitForTimeout(600);
  // the keyboard takes most of the height: wider than tall for a moment, but still a phone
  await p.setViewportSize({ width: 390, height: 360 }); await p.waitForTimeout(500);
  const r = await p.evaluate(() => ({ phone: phone.matches, docked: $('#app').classList.contains('docked'), wall: getComputedStyle($('#rotHint')).display, rail: Math.round($('#rail').getBoundingClientRect().bottom) }));
  assert.deepEqual(r, { phone: true, docked: true, wall: 'none', rail: 360 });
  await p.setViewportSize({ width: 390, height: 664 }); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => $('#app').classList.contains('docked')), true);
  assert.deepEqual(errs, []);
});
