const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const T = { timeout: 180_000 };
const begin = async (o, pro) => { const r = await open(o); after(() => r.b.close()); await blank(r.p, pro);
  await r.p.evaluate(() => { startSt.off = true; startSave(); startRender(); const s = cur(); s.B.on = true; Object.assign(s.A, { x: 0, z: 0 }); Object.assign(s.B, { x: 1, z: 0 }); s.cam.x = 0; s.cam.z = -4; addShot(); cur().cam.z = 4; addShot(); cur().cam.z = -3; changed(true, true); }); return r; };
const tab = async (p, t) => { await p.locator('#bTabs button', { hasText: t }).click(); await p.waitForTimeout(400); };
const seen = p => p.evaluate(() => ['board', 'bOrder', 'bAxis', 'bTech', 'bMap', 'bKind'].filter(k => $('#' + k).getClientRects().length));

for (const [say, o] of [['컴퓨터', {}], ['휴대폰', { device: 'iPhone 13' }]]) test(`스토리보드 ${say}: 콘티 · 촬영 순서 · 가상선 · 테크비즈가 한 곳에 있다`, T, async () => {
  const { p, errs } = await begin(o, true); await p.evaluate(() => setView('board')); await p.waitForTimeout(400);
  assert.deepEqual(await seen(p), ['board', 'bKind']);
  await tab(p, '촬영 순서'); assert.deepEqual(await seen(p), ['bOrder', 'bMap']); assert.ok(await p.evaluate(() => { const c = $('#bMap'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) > 60) n++; return n > 200; }), 'the cameras are drawn');
  await tab(p, '테크비즈'); assert.deepEqual(await seen(p), ['bTech']); assert.equal(await p.locator('#techList table').count(), 3); await p.waitForFunction(() => document.querySelector('#techList canvas').dataset.drawn);
  await tab(p, '가상선'); assert.deepEqual(await seen(p), ['bAxis', 'bMap']);
  const rows = () => p.evaluate(() => [...document.querySelectorAll('.axrow')].map(r => r.querySelector('.axgo span').textContent)); assert.deepEqual(await rows(), ['기준', '선을 넘음', '같은 쪽']);
  await p.locator('.axrow input').click(); await p.waitForTimeout(300); assert.deepEqual([(await rows())[1], await p.evaluate(() => state.shots[1].cross)], ['일부러 넘김', true]);
  await p.locator('#axMaster').getByText('S02').click(); await p.waitForTimeout(300); assert.deepEqual(await rows(), ['선을 넘음', '기준', '선을 넘음']);
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && $('#boardView').scrollWidth <= $('#boardView').clientWidth + 1), 'no sideways scroll');
  await p.locator('.axgo').nth(2).click(); await p.waitForTimeout(500); assert.deepEqual(await p.evaluate(() => [view, mode, state.sel]), ['edit', 'top', 2], 'a shot over the line opens on the plan'); assert.deepEqual(errs, []); });

test('간편: 스토리보드에는 콘티와 가상선만, 프로에서 바꾸면 콘티로 돌아온다; 콘티 PDF는 어느 탭에서나 카드로', T, async () => {
  const { p, errs } = await begin({}, true); await p.evaluate(() => boardTab('tech')); await p.waitForTimeout(300);
  await p.evaluate(() => setUiMode('simple', true)); await p.waitForTimeout(400); assert.deepEqual(await seen(p), ['board', 'bKind']);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#bTabs button')].filter(b => b.offsetParent).map(b => b.textContent)), ['콘티', '가상선']);
  await tab(p, '가상선'); await p.evaluate(() => { window.print = () => { window.__p = $('#board').hidden + ':' + document.querySelectorAll('#board .bpic img').length; }; $('#printBtn').click(); }); await p.waitForFunction(() => window.__p); assert.equal(await p.evaluate(() => __p), 'false:3'); assert.deepEqual(errs, []); });
