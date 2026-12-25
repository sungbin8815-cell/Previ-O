const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

// 단계 3 of docs/ux-redesign-plan.md: one search list for cameras, lenses, lights and furniture
const start = async (o, pro) => { const r = await open(o); after(() => r.b.close()); await r.p.waitForTimeout(400);
  await r.p.evaluate(() => { const h = document.getElementById('rotHint'); if (h) h.style.pointerEvents = 'none'; }); await blank(r.p, pro);
  await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; }); await r.p.waitForTimeout(300); return r; };
const DESK = { viewport: { width: 1440, height: 900 } }, PHONE = { device: 'iPhone 13' };

test('camera: 알렉사 finds the ALEXA bodies; ↓ and Enter pick one and close the list', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'fmt'); }); await p.click('#camPick'); await p.waitForTimeout(300);
  // a desk browser puts the keys in the search box; the box is a combobox over a listbox
  const q = p.locator('#camPanel .pkq');
  assert.equal(await p.evaluate(() => document.activeElement.matches('#camPanel .pkq')), true);
  assert.equal(await q.getAttribute('role'), 'combobox'); assert.equal(await q.getAttribute('aria-expanded'), 'true');
  await p.keyboard.type('알렉사'); await p.waitForTimeout(500);
  const names = await p.evaluate(() => [...document.querySelectorAll('#camPanel .pki .pkt')].map(e => e.textContent));
  assert.ok(names.length >= 10 && names.every(n => /ALEXA/.test(n)), names.join(' / '));
  assert.match(await p.locator('#camPanel .pkcount').textContent(), /알렉사.*\d+개/);
  await p.keyboard.press('ArrowDown'); await p.waitForTimeout(100);
  const act = await q.getAttribute('aria-activedescendant'); assert.ok(act && await p.evaluate(id => document.getElementById(id).classList.contains('is-active'), act));
  await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  assert.match(await p.evaluate(() => SENSOR().name), /ALEXA/);
  assert.equal(await p.evaluate(() => $('#camPanel').hidden), true);
  assert.deepEqual(errs, []);
});

test('lens: master finds Master primes; Esc clears the text first, then closes', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'fmt'); }); await p.click('#lensPick'); await p.waitForTimeout(300);
  await p.keyboard.type('master'); await p.waitForTimeout(500);
  const names = await p.evaluate(() => [...document.querySelectorAll('#lensPanel .pki')].map(e => e.textContent));
  assert.ok(names.length > 0 && names.every(n => /master/i.test(n)), names.join(' / '));
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  assert.equal(await p.locator('#lensPanel .pkq').inputValue(), ''); assert.equal(await p.evaluate(() => $('#lensPanel').hidden), false);
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => $('#lensPanel').hidden), true);
  assert.deepEqual(errs, []);
});

test('brand chips run in one straight row that slides sideways; every brand is there', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'fmt'); }); await p.click('#lensPick'); await p.waitForTimeout(300);
  const r = await p.evaluate(() => { const c = $('#lensPanel .pkchips'), b = [...c.querySelectorAll('button')];
    return { rows: new Set(b.map(x => x.offsetTop)).size, n: b.length, hidden: b.filter(x => x.hidden).length, more: !!$('#lensPanel .pkmore'), slides: c.scrollWidth > c.clientWidth, tog: !!$('#lensPanel .pkrow > .pktog') }; });
  assert.deepEqual(r, { rows: 1, n: r.n, hidden: 0, more: false, slides: true, tog: true }); assert.ok(r.n > 20);
  // a mouse wheel slides the row
  await p.hover('#lensPanel .pkchips'); await p.mouse.wheel(0, 300); await p.waitForTimeout(200);
  assert.ok(await p.evaluate(() => $('#lensPanel .pkchips').scrollLeft) > 0);
  // a brand far along the row narrows the list to that brand and stays in sight
  await p.click('#lensPanel .pkb[data-b="Cooke"]'); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => [...document.querySelectorAll('#lensPanel .pki small')].every(s => !/ZEISS|Canon/.test(s.textContent))));
  assert.ok(await p.evaluate(() => { const c = $('#lensPanel .pkchips').getBoundingClientRect(), b = $('#lensPanel .pkb[data-b="Cooke"]').getBoundingClientRect(); return b.left >= c.left - 1 && b.right <= c.right + 1; }));
  assert.deepEqual(errs, []);
});

test('lights: 600d finds the 600 W COB by its other name; a click places it', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  await p.evaluate(() => { openPane('light'); paneTab('light', 'add'); }); await p.waitForTimeout(400);
  await p.click('#fxAdd .pkq'); await p.keyboard.type('600d'); await p.waitForTimeout(500);
  const ids = await p.evaluate(() => [...document.querySelectorAll('#fxAdd [data-fx]')].map(b => b.dataset.fx));
  assert.deepEqual(ids, ['cob600']);
  assert.match(await p.locator('#fxAdd [data-fx="cob600"]').textContent(), /다른 이름/);
  const n0 = await p.evaluate(() => cur().lights.length);
  await p.click('#fxAdd [data-fx="cob600"]'); await p.waitForTimeout(500);
  assert.equal(await p.evaluate(() => cur().lights.length), n0 + 1);
  assert.deepEqual(errs, []);
});

test('furniture: 소파 and sofa find the sofas; clearing the box brings the groups back', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  await p.evaluate(() => { openPane('set'); paneTab('set', 'add'); }); await p.waitForTimeout(400);
  await p.click('#propFind .pkq'); await p.keyboard.type('소파'); await p.waitForTimeout(500);
  const ko = await p.evaluate(() => [...document.querySelectorAll('#propRes [data-prop]')].map(b => b.dataset.prop));
  assert.ok(ko.includes('sofa') && ko.length >= 3, ko.join(','));
  assert.equal(await p.evaluate(() => $('#propAdd').classList.contains('searching')), true);
  await p.fill('#propFind .pkq', 'sofa'); await p.waitForTimeout(500);
  assert.ok((await p.evaluate(() => [...document.querySelectorAll('#propRes [data-prop]')].map(b => b.dataset.prop))).includes('sofa'));
  await p.fill('#propFind .pkq', ''); await p.waitForTimeout(500);
  assert.equal(await p.evaluate(() => $('#propAdd').classList.contains('searching')), false);
  assert.equal(await p.evaluate(() => $('#propRes').hidden), true);
  assert.deepEqual(errs, []);
});

test('camera moves: the same 15 chips, under five named groups', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  await p.evaluate(() => { openPane('shot'); paneTab('shot', 'move'); }); await p.waitForTimeout(400);
  const g = await p.evaluate(() => [...document.querySelectorAll('#moves .mvgrp')].map(e => [e.getAttribute('role'), e.querySelector('.mvhd').textContent, e.querySelectorAll('button').length]));
  assert.deepEqual(g.map(x => x[1]), ['고정·회전', '이동', '높이', '렌즈', '손']);
  assert.ok(g.every(x => x[0] === 'group'));
  assert.equal(g.reduce((a, x) => a + x[2], 0), 15);
  assert.deepEqual(errs, []);
});

test('phone: the search box is 16 px, opening a list lifts the sheet and closing it lets it down', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(PHONE, true);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'fmt'); }); await p.waitForTimeout(400);
  await p.evaluate(() => $('#camPick').click()); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => getComputedStyle($('#camPanel .pkq')).fontSize), '16px');
  assert.equal(await p.evaluate(() => $('#app').classList.contains('picking')), true);
  // a touch screen does not pop the keyboard by itself
  assert.equal(await p.evaluate(() => document.activeElement.matches('.pkq')), false);
  // options are big enough for a finger
  assert.ok(await p.evaluate(() => [...document.querySelectorAll('#camPanel .pki')].slice(0, 5).every(b => b.getBoundingClientRect().height >= 44)));
  await p.evaluate(() => $('#camPick').click()); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => $('#app').classList.contains('picking')), false);
  assert.deepEqual(errs, []);
});

test('more other names: 600x → the 600 W COB, 아퓨처 → every COB, m18 → HMI 1.8K', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  await p.evaluate(() => { openPane('light'); paneTab('light', 'add'); }); await p.waitForTimeout(400);
  const find = async v => { await p.fill('#fxAdd .pkq', v); await p.waitForTimeout(400); return p.evaluate(() => [...document.querySelectorAll('#fxAdd [data-fx]')].map(b => b.dataset.fx)); };
  assert.deepEqual(await find('600x'), ['cob600']);
  assert.deepEqual(await find('m18'), ['hmi18']);
  const cob = await find('아퓨처'); assert.ok(cob.length >= 10 && cob.every(id => /^cob/.test(id)), cob.join(','));
  assert.deepEqual(errs, []);
});

test('single-choice chips are one radio group: one Tab stop, arrows move and pick', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  await p.evaluate(() => { openPane('shot'); paneTab('shot', 'move'); }); await p.waitForTimeout(400);
  const st = () => p.evaluate(() => { const r = [...document.querySelectorAll('#moves [role=radio]')]; return { group: $('#moves').getAttribute('role'), n: r.length, stops: r.filter(b => b.tabIndex === 0).map(b => b.dataset.move), checked: r.filter(b => b.getAttribute('aria-checked') === 'true').map(b => b.dataset.move), move: cur().move }; });
  const a = await st(); assert.equal(a.group, 'radiogroup'); assert.equal(a.n, 15); assert.deepEqual(a.stops, a.checked); assert.equal(a.checked[0], a.move);
  await p.focus(`#moves [data-move="${a.move}"]`); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300);
  const b = await st(); assert.notEqual(b.move, a.move); assert.deepEqual(b.checked, [b.move]); assert.deepEqual(b.stops, [b.move]);
  assert.equal(await p.evaluate(() => document.activeElement.dataset.move), b.move);
  // the picker's brand chips too
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'fmt'); }); await p.click('#lensPick'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => $('#lensPanel .pkchips').getAttribute('role')), 'radiogroup');
  assert.equal(await p.evaluate(() => [...document.querySelectorAll('#lensPanel .pkb')].filter(b => b.tabIndex === 0).length), 1);
  // the Astryx chips (a catalogue's group tabs) are radios as well
  await p.evaluate(() => { $('#lensPick').click(); openPane('set'); paneTab('set', 'add'); }); await p.waitForFunction(() => document.querySelector('#propAdd .ax-chips [role=radio]'), null, { timeout: 8000 });
  assert.ok(await p.evaluate(() => { const g = document.querySelector('#propAdd .ax-chips'); return !!g && g.getAttribute('role') === 'radiogroup' && g.querySelectorAll('[role=radio][aria-checked="true"]').length === 1; }));
  assert.deepEqual(errs, []);
});

test('phone: every text box is 16 px so the page never zooms in', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(PHONE, true);
  const seen = [];
  for (const [a, t] of [['cam', 'fmt'], ['set', 'add'], ['shot', 'memo']]) { await p.evaluate(([a, t]) => { openPane(a); paneTab(a, t); }, [a, t]); await p.waitForTimeout(400);
    seen.push(...await p.evaluate(() => [...document.querySelectorAll('input:not([type=range]):not([type=checkbox]):not([type=radio]):not([type=hidden]),textarea,select')].filter(e => e.getClientRects().length).map(e => getComputedStyle(e).fontSize))); }
  assert.ok(seen.length > 2 && seen.every(v => v === '16px'), seen.join(','));
  assert.deepEqual(errs, []);
});
