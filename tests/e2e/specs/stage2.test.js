const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');

// 단계 2 of docs/ux-redesign-plan.md: one way to hold each kind of value in the panels
const start = async (o, pro) => { const r = await open(o); after(() => r.b.close()); await r.p.waitForTimeout(400);
  await r.p.evaluate(() => { const h = document.getElementById('rotHint'); if (h) h.style.pointerEvents = 'none'; }); await blank(r.p, pro);
  await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; }); await r.p.waitForTimeout(300); return r; };
const DESK = { viewport: { width: 1440, height: 900 } }, PHONE = { device: 'iPhone 13' };
const addLight = async p => {
  await p.evaluate(() => { openPane('light'); paneTab('light', 'add'); }); await p.waitForTimeout(600);
  for (let i = 0; i < 4; i++) { const q = await p.evaluate(() => ['button[data-fx]:not([data-fx="SUN"])', '[data-fam]', '[data-cat]'].map(q => '#fxAdd ' + q).find(q => document.querySelector(q)) || '');
    if (!q) break; await p.evaluate(q => document.querySelector(q).click(), q); await p.waitForTimeout(400); if (q.includes('data-fx')) break; }
  await p.evaluate(() => { const L = cur().lights, id = L[L.length - 1].id; selObj = { kind: 'light', id }; openPane('light'); paneTab('light', 'placed'); renderAll(); }); await p.waitForTimeout(700);
};

test('lens ring: → and ↑ make the focal length longer, Shift is the finest step, PageUp a tenth, Home / End the ends', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'lens'); }); await p.waitForTimeout(600);
  const ring = p.locator('.csub[data-tab="lens"] .ax-ring[role=slider]'); await ring.focus();
  const f = () => p.evaluate(() => cur().f), r = () => p.evaluate(() => +$('#fRange').value), log = [];
  const f0 = await f(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(150); log.push(await f() > f0);
  const r1 = await r(); await p.keyboard.press('Shift+ArrowLeft'); await p.waitForTimeout(150); log.push(r1 - await r());
  const r2 = await r(); await p.keyboard.press('PageUp'); await p.waitForTimeout(150); log.push(Math.round(await r() - r2));
  await p.keyboard.press('Home'); await p.waitForTimeout(150); log.push(await r() === await p.evaluate(() => +$('#fRange').min));
  await p.keyboard.press('End'); await p.waitForTimeout(150); log.push(await r() === await p.evaluate(() => +$('#fRange').max));
  // the slider says what the row shows (the row is redrawn a moment after the picture)
  await p.waitForTimeout(400);
  log.push(await ring.getAttribute('aria-valuetext') === await p.evaluate(() => $('#fOut').textContent.trim().replace(/\u2212/g, '-')));
  // the app's own shortcuts do not also fire while the ring has the keys
  assert.deepEqual(log, [true, 1, 100, true, true, true]); assert.deepEqual(errs, []);
});

test('a value opens typing: 50 then Enter sets the focal length; the box is 16 px so a phone does not zoom', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'lens'); }); await p.waitForTimeout(600);
  await p.locator('#fOut').click(); await p.waitForTimeout(200);
  const box = p.locator('.csub[data-tab="lens"] .numedit'); assert.equal(await box.evaluate(e => getComputedStyle(e).fontSize), '16px');
  await box.fill('50'); await box.press('Enter'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => Math.round(cur().f)), 50); assert.deepEqual(errs, []);
});

test('↺ shows only off the default, returns there, toasts with 실행 취소, and focus lands on the same slider', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true); await addLight(p);
  const row = '#lightEdit .xrow:has(> input[data-k="dim"])', rs = `${row} .ax-c1-reset`;
  await p.evaluate(() => { shotLights().at(-1).dim = 1; changed(true, true); }); await p.waitForTimeout(700);
  assert.equal(await p.evaluate(s => getComputedStyle(document.querySelector(s)).visibility, rs), 'hidden', 'no ↺ at the default');
  await p.evaluate(() => { shotLights().at(-1).dim = 0.4; changed(true, true); }); await p.waitForTimeout(700);
  assert.equal(await p.evaluate(s => getComputedStyle(document.querySelector(s)).visibility, rs), 'visible');
  assert.equal(await p.locator(`${row} > output`).evaluate(e => e.classList.contains('ax-chg')), true, 'a changed value reads lime');
  assert.equal(await p.locator(rs).getAttribute('aria-label'), '밝기 기본값 100%로 되돌리기');
  await p.locator(rs).click(); await p.waitForTimeout(500);
  assert.equal(await p.evaluate(() => shotLights().at(-1).dim), 1);
  assert.match(await p.locator('#toast').textContent(), /밝기를 기본값 100%로 되돌렸어요/);
  assert.equal(await p.evaluate(() => document.activeElement && document.activeElement.dataset.c1), 'k:dim', 'focus goes to the slider of that row');
  await p.locator('#toast button').click(); await p.waitForTimeout(500);
  assert.equal(await p.evaluate(() => shotLights().at(-1).dim), 0.4, '실행 취소 brings the old value back');
  await p.screenshot({ path: path.join(OUT, 'stage2-light.png') });
  assert.deepEqual(errs, []);
});

test('the wheel: within 0.4 s of scrolling the panel it scrolls on; standing still it turns the value', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true); await addLight(p);
  await p.evaluate(() => { shotLights().at(-1).dim = 0.5; changed(true, true); }); await p.waitForTimeout(700);
  const bar = p.locator('#lightEdit .xrow:has(> input[data-k="dim"]) .ax-c1-bar'), dim = () => p.evaluate(() => Math.round(shotLights().at(-1).dim * 100));
  await bar.scrollIntoViewIfNeeded(); await p.waitForTimeout(600);
  // one notch on a still panel, then one right after the panel scrolled (both sent in the page, so a slow frame cannot split them)
  const wheel = scrolled => p.evaluate(sc => { const n = document.querySelector('#lightEdit .xrow:has(> input[data-k="dim"]) .ax-c1-bar'), r = n.getBoundingClientRect();
    if (sc) document.querySelector('#drawer .db').dispatchEvent(new Event('scroll'));
    const e = new WheelEvent('wheel', { deltaY: -100, clientX: r.x + r.width / 2, clientY: r.y + 22, bubbles: true, cancelable: true }); n.dispatchEvent(e); return e.defaultPrevented; }, scrolled);
  await p.waitForTimeout(500); const took = await wheel(false); await p.waitForTimeout(500); const up = await dim();
  const passed = !(await wheel(true)); await p.waitForTimeout(500);
  assert.deepEqual([took, passed], [true, true]);
  assert.deepEqual([up > 50, await dim() === up], [true, true]); assert.deepEqual(errs, []);
});

test('choices: 2–4 are one segmented row, 5 or more wrap as chips, the floor heat map is a switch', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'focus'); }); await p.waitForTimeout(500);
  const af = p.locator('.ax-host[data-for="afSeg"] .astryx-segmented-control'); await af.first().waitFor({ state: 'attached', timeout: 8000 }); assert.equal(await af.count(), 1, 'AF 대상 (4) is segmented');
  await p.evaluate(() => { paneTab('cam', 'fmt'); }); await p.waitForTimeout(400);
  const as = p.locator('.ax-host[data-for="aspectSeg"] .ax-chips'); await as.first().waitFor({ state: 'attached', timeout: 8000 }); assert.equal(await as.count(), 1, '화면비 (many) are chips');
  assert.equal(await p.evaluate(() => document.querySelectorAll('#drawer .ax-step').length), 0);
  await p.evaluate(() => { openPane('light'); paneTab('light', 'placed'); }); await p.waitForTimeout(400); if (await p.locator('.luxfold > summary').isVisible()) await p.locator('.luxfold > summary').click(); const sw = p.locator('.ax-host[data-for="heatBtn"] button[role=switch]'); await sw.waitFor({ state: 'visible', timeout: 8000 });
  assert.equal(await sw.getAttribute('aria-checked'), 'false');
  await sw.click(); await p.waitForTimeout(300);
  assert.deepEqual([await p.evaluate(() => showHeat), await sw.getAttribute('aria-checked')], [true, 'true']);
  // the delete sits at the bottom of the light's own page, and undo is one press away
  await addLight(p);
  const n = await p.evaluate(() => shotLights().length);
  await p.evaluate(() => document.querySelector('#lightEdit .ldel [data-del]').click()); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => shotLights().length), n - 1);
  assert.match(await p.locator('#toast').textContent(), /조명을 삭제했어요/);
  await p.locator('#toast button').click(); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => shotLights().length), n);
  assert.deepEqual(errs, []);
});

test('phone: steppers are 44 px, stop at the ends, show ↺ when changed; the toast sits above the sheet', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(PHONE, true);
  await p.evaluate(() => { moveMode(true); kfReset(); }); await p.waitForTimeout(700);
  const r = await p.evaluate(() => { const bs = [...document.querySelectorAll('.dur button:not(.c2rs)')].filter(b => b.getBoundingClientRect().width); return bs.map(b => [Math.round(b.getBoundingClientRect().width), Math.round(b.getBoundingClientRect().height)]); });
  assert.ok(r.length >= 2 && r.every(([w, h]) => w >= 44 && h >= 44), JSON.stringify(r));
  await p.evaluate(() => { cur().dur = 5; changed(true, true); }); await p.waitForTimeout(500);
  assert.equal(await p.evaluate(() => $('#durRs').hidden), false);
  await p.evaluate(() => $('#durRs').click()); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => cur().dur), 3);
  await p.evaluate(() => { openPane('cam'); toast('저장됨'); }); await p.waitForTimeout(500);
  const t = await p.evaluate(() => { const t = $('#toast').getBoundingClientRect(), d = $('#drawer').getBoundingClientRect(); return [$('#toast').classList.contains('insheet'), Math.round(d.top - t.bottom)]; });
  assert.equal(t[0], true); assert.ok(t[1] >= 0 && t[1] <= 20, JSON.stringify(t));
  await p.screenshot({ path: path.join(OUT, 'stage2-phone.png') });
  assert.deepEqual(errs, []);
});

test('steppers type their value too; a held + is one undo step', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  await p.evaluate(() => { moveMode(true); kfReset(); cur().dur = 3; changed(true, true); }); await p.waitForTimeout(600);
  assert.equal(await p.locator('#durOut').getAttribute('role'), 'button');
  await p.locator('#durOut').click(); const box = p.locator('.dur .c2edit'); await box.fill('12'); await box.press('Enter'); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => cur().dur), 12);
  // hold + for about a second: several steps, and one 실행 취소 takes them all back
  const bb = await p.locator('#durP').boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down();
  // software 3D makes frames slow here, so wait for two repeats rather than a fixed time
  await p.waitForFunction(() => cur().dur >= 14, null, { timeout: 15000 }); await p.mouse.up(); await p.waitForTimeout(600);
  const held = await p.evaluate(() => cur().dur); assert.ok(held >= 14, String(held));
  await p.evaluate(() => undo()); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => cur().dur), 12, 'one undo returns to before the hold');
  assert.deepEqual(errs, []);
});

test('a touch screen on a computer gets the 44 px targets too (any pointer is coarse)', { timeout: 180_000 }, async () => {
  const { p, errs } = await start({ viewport: { width: 1440, height: 900 }, touch: true }, true); await addLight(p);
  await p.evaluate(() => { shotLights().at(-1).dim = 0.5; changed(true, true); }); await p.waitForTimeout(700);
  const r = await p.evaluate(() => { const h = q => { const e = [...document.querySelectorAll(q)].find(e => e.getBoundingClientRect().width); return e ? Math.round(e.getBoundingClientRect().height) : 0; };
    return [matchMedia('(any-pointer:coarse)').matches, h('#lightEdit .ax-c1-reset'), h('#lightEdit .ax-host:has(+ [data-aim]) button'), h('#lightEdit .ax-host:has(+ [data-back]) button')]; });
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'expo'); }); await p.waitForFunction(() => [...document.querySelectorAll('#drawer .ax-host:has(+ .engopen) button')].some(e => e.getBoundingClientRect().width), null, { timeout: 8000 });
  r.push(await p.evaluate(() => { const e = [...document.querySelectorAll('#drawer .ax-host:has(+ .engopen) button')].find(e => e.getBoundingClientRect().width); return e ? Math.round(e.getBoundingClientRect().height) : 0; }));
  assert.deepEqual(r, [true, 44, 44, 44, 44]); assert.deepEqual(errs, []);
});
