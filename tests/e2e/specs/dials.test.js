const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');

const addLight = async p => {
  await p.evaluate(() => { openPane('light'); paneTab('light', 'add'); }); await p.waitForTimeout(600);
  for (let i = 0; i < 3; i++) { const btn = await p.$('[data-pane="light"] button[data-fx]:not([data-fx="SUN"])'); if (!btn) { const up = await p.$('[data-pane="light"] [data-fam]'); if (up) await up.click(); await p.waitForTimeout(300); continue; } await btn.click(); break; }
  await p.waitForTimeout(800); await p.evaluate(() => { paneTab('light', 'placed'); }); await p.waitForTimeout(600);
};

test('stop ruler sets T8; brightness is a bar slider like every other value, no knob', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { $('#coach') && ($('#coach').hidden = true); openPane('cam'); paneTab('cam', 'expo'); }); await p.waitForTimeout(600);
  // the ruler stays in the page for its clicks; the panel shows the stop ring in its place
  await p.evaluate(() => $('#nRuler [data-ni="6"]').click()); await p.waitForTimeout(300); const N = await p.evaluate(() => cur().N);
  await addLight(p);
  const r = await p.evaluate(() => [document.querySelectorAll('.dial, .dialin').length, document.querySelectorAll('#lightEdit .ax-c1-bar').length]);
  assert.equal(N, 8); assert.equal(r[0], 0); assert.ok(r[1] >= 1, JSON.stringify(r)); assert.deepEqual(errs, []);
});

test('brightness bar: drag right is brighter, a tap on the track jumps there, the keys step it', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { $('#coach') && ($('#coach').hidden = true); }); await addLight(p);
  await p.evaluate(() => { shotLights()[0].dim = 0.5; changed(true, true); }); await p.waitForTimeout(800);
  const dim = () => p.evaluate(() => Math.round(shotLights()[0].dim * 100)), log = [];
  const bar = () => p.$('#lightEdit .xrow:has(> input[data-k="dim"]) .ax-c1-bar'), th = () => p.$('#lightEdit .xrow:has(> input[data-k="dim"]) .ax-c1-thumb');
  let t = await (await th()).boundingBox(); const y = t.y + t.height / 2;
  await p.mouse.move(t.x + t.width / 2, y); await p.mouse.down(); await p.mouse.move(t.x + t.width / 2 + 60, y, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(300);
  log.push((await dim()) > 50);
  const bb = await (await bar()).boundingBox(); await p.mouse.click(bb.x + 14, bb.y + 22); await p.waitForTimeout(300); log.push((await dim()) <= 10);
  await (await th()).focus(); const d0 = await dim(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(200); log.push((await dim()) > d0);
  await p.keyboard.press('End'); await p.waitForTimeout(200); log.push(await dim());
  assert.deepEqual(log, [true, true, true, 100]); assert.deepEqual(errs, []);
});

test('furniture has plain sliders: no light knob, no lens ring; the rings stay on focal length, focus and aperture', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { $('#coach') && ($('#coach').hidden = true); startPlace('chair'); movePlace({ x: 0, z: 1 }); confirmPlace(); const o = state.set.props[state.set.props.length - 1]; selObj = { id: o.id, kind: 'prop' }; openPane('set'); syncSet(); syncBars(); });
  await p.waitForTimeout(800);
  const r = await p.evaluate(() => [document.querySelectorAll('#propEdit input[type=range]').length, document.querySelectorAll('#propEdit .ax-ring').length]);
  assert.ok(r[0] > 0 && r[1] === 0, JSON.stringify(r));
  await p.evaluate(() => { selObj = null; syncSet(); openPane('cam'); paneTab('cam', 'expo'); }); await p.waitForTimeout(800);
  assert.ok(await p.evaluate(() => document.querySelectorAll('.drawer .ax-ring').length) >= 1);
  assert.deepEqual(errs, []);
});
