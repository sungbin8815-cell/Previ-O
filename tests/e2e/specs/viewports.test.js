const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');
const BIG = { viewport: { width: 1440, height: 900 } };
const hideCoach = p => p.evaluate(() => { $('#coach').hidden = true; });
const rect = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); if (!e || e.hidden || !e.offsetParent && getComputedStyle(e).position !== 'fixed') return null; const r = e.getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; }, sel);
const inside = (a, b) => a && b && a.l >= b.l - 1 && a.t >= b.t - 1 && a.l + a.w <= b.l + b.w + 1 && a.t + a.h <= b.t + b.h + 1;

test('three views: 3D left and largest, top right, camera bottom right', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(BIG); after(() => b.close());
  await blank(p, true); await hideCoach(p); await p.waitForTimeout(400);
  const r = {};
  r.start = await p.evaluate(() => ({ vp: vpLay, vp3: $('#app').classList.contains('vp3') }));
  const st = await rect(p, '#stage'), f0 = await rect(p, '.vpframe[data-vpi="0"]'), f1 = await rect(p, '.vpframe[data-vpi="1"]'), f2 = await rect(p, '.vpframe[data-vpi="2"]');
  assert.equal(r.start.vp, '3'); assert.equal(r.start.vp3, true);
  assert.ok(f0.w > f1.w, 'the 3D pane is the largest'); assert.equal(f0.l, st.l);
  assert.ok(f1.t < f2.t); assert.equal(f1.l, f2.l);
  assert.ok(inside(await rect(p, '#worldwrap'), f0), '3D in pane 0');
  assert.ok(inside(await rect(p, '#world2wrap'), f1), 'top in pane 1');
  assert.ok(inside(await rect(p, '#vf'), f2), 'camera in pane 2');
  assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.vpframe[data-vpi="0"]')).borderTopColor), 'rgb(201, 221, 79)');
  assert.equal(await p.evaluate(() => document.querySelector('.vpframe[data-vpi="1"] .vphead button[data-vview="top"]').getAttribute('aria-pressed')), 'true');
  // full playback keeps the layout and lights the red frame only while it plays
  await p.evaluate(() => { $('#addBtn').click(); }); await p.waitForTimeout(300);
  await p.keyboard.press('p'); await p.waitForTimeout(500);
  r.play = await p.evaluate(() => ({ anim: $('#app').classList.contains('anim'), vp: vpLay, border: getComputedStyle($('#view')).boxShadow.slice(0, 40) }));
  await p.keyboard.press('p'); await p.waitForTimeout(400);
  r.after = await p.evaluate(() => ({ anim: $('#app').classList.contains('anim'), border: getComputedStyle($('#view')).boxShadow.slice(0, 40) }));
  r.f6 = []; for (let i = 0; i < 4; i++) { await p.keyboard.press('F6'); r.f6.push(await p.evaluate(() => { const z = document.activeElement.closest('.bar, #stage, #drawer, .shots'); return z ? (z.id || z.className.split(' ')[0]) : ''; })); }
  assert.equal(r.play.anim, true); assert.equal(r.play.vp, '3'); assert.ok(r.play.border.startsWith('rgb(229, 72, 58)'));
  assert.equal(r.after.anim, false); assert.ok(r.f6.includes('stage') && r.f6.includes('shots'), r.f6.join()); assert.deepEqual(errs, []);
  await p.screenshot({ path: path.join(OUT, 'vp-three.png') });
});

test('a stored two-view layout opens as three views', { timeout: 180_000 }, async () => {
  const { b, p } = await open(BIG); after(() => b.close());
  await p.evaluate(() => localStorage.setItem('previo.vp', '2')); await p.reload(); await p.waitForTimeout(600);
  await blank(p, true);
  assert.equal(await p.evaluate(() => vpLay), '3');
});

test('narrow computers start with one view', { timeout: 180_000 }, async () => {
  const { b, p } = await open({ viewport: { width: 1100, height: 800 } }); after(() => b.close());
  await blank(p, true);
  assert.equal(await p.evaluate(() => vpLay), '1');
  assert.equal(await p.evaluate(() => $('#app').classList.contains('vpm')), false);
});

test('shrinking below the computer size falls back to one view and comes back', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(BIG); after(() => b.close());
  await blank(p, true); await hideCoach(p);
  const views = () => p.evaluate(() => VP.panes.map(x => x.view).join());
  const v0 = await views();
  await p.setViewportSize({ width: 900, height: 700 }); await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => $('#app').classList.contains('vpm')), false);
  await p.setViewportSize({ width: 1440, height: 900 }); await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => $('#app').classList.contains('vp3')), true);
  assert.equal(await views(), v0); assert.deepEqual(errs, []);
});
