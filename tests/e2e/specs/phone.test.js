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
