const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const T = { timeout: 180_000 };
const begin = async (o, pro) => { const r = await open(o); after(() => r.b.close()); await blank(r.p, pro);
  await r.p.evaluate(() => { startSt.off = true; startSave(); startRender(); const s = cur(); s.B.on = true; Object.assign(s.A, { x: 0, z: 0 }); Object.assign(s.B, { x: 1, z: 0 }); s.cam.x = 0; s.cam.z = -4; addShot(); cur().cam.z = 4; addShot(); cur().cam.z = -3; changed(true, true); }); return r; };
const tab = async (p, t) => { await p.locator('#bTabs button', { hasText: t }).click(); await p.waitForTimeout(400); };
const seen = p => p.evaluate(() => ['board', 'bOrder', 'bTech', 'bMap', 'bKind'].filter(k => $('#' + k).getClientRects().length));

for (const [say, o] of [['컴퓨터', {}], ['휴대폰', { device: 'iPhone 13' }]]) test(`스토리보드 ${say}: 콘티 · 촬영 순서 · 테크비즈가 한 곳에 있다`, T, async () => {
  const { p, errs } = await begin(o, true); await p.evaluate(() => setView('board')); await p.waitForTimeout(400);
  assert.deepEqual(await seen(p), ['board', 'bKind']);
  await tab(p, '촬영 순서'); assert.deepEqual(await seen(p), ['bOrder', 'bMap']); assert.ok(await p.evaluate(() => { const c = $('#bMap'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) > 60) n++; return n > 200; }), 'the cameras are drawn');
  await tab(p, '테크비즈'); assert.deepEqual(await seen(p), ['bTech']); assert.equal(await p.locator('#techList table').count(), 3); await p.waitForFunction(() => document.querySelector('#techList canvas').dataset.drawn);
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && $('#boardView').scrollWidth <= $('#boardView').clientWidth + 1), 'no sideways scroll');
  assert.deepEqual(errs, []); });

test('간편: 스토리보드에는 콘티만, 보던 탭이 있어도 콘티로 돌아온다; 콘티 PDF는 어느 탭에서나 카드로', T, async () => {
  const { p, errs } = await begin({}, true); await p.evaluate(() => boardTab('tech')); await p.waitForTimeout(300);
  await p.evaluate(() => { window.print = () => { window.__p = $('#board').hidden + ':' + document.querySelectorAll('#board .bpic img').length; }; $('#printBtn').click(); }); await p.waitForFunction(() => window.__p); assert.equal(await p.evaluate(() => __p), 'false:3');
  await p.evaluate(() => { boardTab('tech'); setUiMode('simple', true); }); await p.waitForTimeout(400); assert.deepEqual(await seen(p), ['board', 'bKind']); assert.equal(await p.locator('#bTabs').isVisible(), false); assert.deepEqual(errs, []); });

for (const [say, o] of [['컴퓨터', {}], ['휴대폰', { device: 'iPhone 13' }]]) test(`가상선 ${say}: 도면의 단추 한 번으로 켜고 끈다; 되돌리기와 프로젝트에 남고, 짓는 동안에는 단추가 없다`, T, async () => {
  const { p, errs } = await begin(o, true); await p.evaluate(() => { openPane(null); setMode('top'); }); await p.waitForTimeout(700);
  const b = p.locator(':is([data-pshow="axis"], [data-tool="axis"]):visible').first(), at = () => p.evaluate(() => [axisOf().show, [...document.querySelectorAll('[data-pshow="axis"], [data-tool="axis"]')].every(e => e.getAttribute('aria-pressed') === String(axisOf().show))]);
  assert.deepEqual(await at(), [true, true]); assert.ok(await p.evaluate(() => [...document.querySelectorAll('[data-pshow]')].filter(e => e.offsetParent).every(e => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; })));
  const drawn = () => p.evaluate(() => { let n = 0; const f = drawAxis; drawAxis = (...a) => { n++; return f(...a); }; renderAll(); if (vp3()) drawPassive(true); drawAxis = f; return n > 0; }); assert.equal(await drawn(), true);
  await b.click(); await p.waitForTimeout(400); assert.deepEqual(await at(), [false, true]); assert.equal(await drawn(), false);
  await p.evaluate(() => undo()); await p.waitForTimeout(400); assert.deepEqual(await at(), [true, true]);
  await p.evaluate(() => { const s = cur(); s.C = JSON.parse(JSON.stringify(s.B)); state.shots.forEach(x => { x.C = { ...s.C, x: 1, on: true }; x.B.on = false; }); state.cast.C = { ...castOf('B') }; changed(true, true); }); assert.deepEqual(await p.evaluate(() => [axisOf().a, axisOf().b]), ['A', 'C'], 'the two who are there');
  await p.evaluate(() => planStart('wall')); await p.waitForTimeout(500); assert.equal(await p.locator(':is([data-pshow="axis"], [data-tool="axis"]):visible').count(), 0); assert.deepEqual(errs, []); });
