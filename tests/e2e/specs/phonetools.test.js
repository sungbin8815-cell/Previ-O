// A phone's camera sheet holds only the camera; what belongs to the view or to building stands there. And the app fills an iPhone's whole screen after the keyboard.
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const T = { timeout: 180_000 };
const boot = async (o, pro) => { const r = await open(o); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { startSt.off = true; startSave(); startRender(); const s = cur(); s.B.on = true; Object.assign(s.A, { x: 0, z: 0 }); Object.assign(s.B, { x: 1, z: 0 }); s.cam.x = 0; s.cam.z = -4; changed(true, true); }); return r; };

test('휴대폰 카메라 패널에는 카메라 것만: 바라보기는 샷 크기·앵글에, 줄자는 짓기에, 맞춤은 화면 모서리에', T, async () => {
  const { p, errs } = await boot({ device: 'iPhone 13' }, true); await p.evaluate(() => { openPane('cam'); paneTab('cam', 'dist'); }); await p.waitForTimeout(500);
  assert.deepEqual(await p.evaluate(() => [!!$('.ctools'), [...document.querySelectorAll('.pane[data-pane=cam] .aim .ax-host button')].filter(e => e.offsetParent).map(e => e.textContent.trim())]), [false, ['A 보기', 'B 보기', '수평']]);
  const pan = () => p.evaluate(() => Math.round(cur().cam.pan)); await p.evaluate(() => { cur().cam.pan += 40; cur().cam.roll = 9; changed(true); }); const off = await pan();
  await p.locator('.pane[data-pane=cam]').getByRole('button', { name: 'A 보기', exact: true }).tap(); await p.waitForTimeout(300); assert.notEqual(await pan(), off); await p.locator('.pane[data-pane=cam]').getByRole('button', { name: '수평', exact: true }).tap(); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => cur().cam.roll), 0);
  await p.waitForTimeout(500); assert.equal(await p.evaluate(() => { const v = $('#vFit').getBoundingClientRect(); return v.height >= 44 && v.bottom <= $('#drawer').getBoundingClientRect().top + 1; }), true, 'above the sheet');
  await p.evaluate(() => { openPane('set'); paneTab('set', 'build'); }); await p.waitForTimeout(500); await p.locator('#bTape').tap(); await p.waitForTimeout(500);
  assert.deepEqual(await p.evaluate(() => [mode, tape.on, $('#drawer').hidden, !!$('#vTape').offsetParent]), ['top', true, true, true]); await p.locator('#vTape').tap(); await p.waitForTimeout(200); assert.deepEqual(await p.evaluate(() => [tape.on, !!$('#vTape').offsetParent]), [false, false]);
  await p.evaluate(() => { viewer.dist *= 4; renderWorld(); }); const far = await p.evaluate(() => viewer.dist); await p.locator('#vFit').tap(); await p.waitForTimeout(700); assert.ok(await p.evaluate(() => viewer.dist) < far);
  await p.evaluate(() => setMode('mon')); await p.waitForTimeout(300); assert.equal(await p.locator('#vFit').isVisible(), false); assert.deepEqual(errs, []); });

test('아이폰 홈 화면 앱: 자판이 닫힌 뒤 iOS가 짧은 높이를 줘도 화면을 다 쓴다; 글자를 쓰는 동안과 브라우저에서는 보이는 만큼만', T, async () => {
  const { p, errs } = await boot({ device: 'iPhone 13' }, true), scr = { width: 393, height: 852 };
  assert.deepEqual(await p.evaluate(scr => [appHeight(722, 793, scr, true, 393, false), appHeight(500, 852, scr, true, 393, true), appHeight(500, 720, scr, false, 393, false), appHeight(393, 393, scr, true, 852, false), appHeight(700, 700, { width: 820, height: 1180 }, true, 400, false)], scr), [852, 500, 720, 393, 700]); assert.deepEqual(errs, []); });

test('컴퓨터에는 이 단추들이 겹쳐 나오지 않는다', T, async () => {
  const { p, errs } = await boot({}, true); await p.evaluate(() => { openPane('cam'); }); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#viewBtns button, .aim button, #bTape')].filter(e => e.offsetParent).length), 0); assert.deepEqual(errs, []); });
