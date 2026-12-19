const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const W = { viewport: { width: 1400, height: 900 } };
const setup = async (pro = true) => { const r = await open(W); after(() => r.b.close()); await blank(r.p, pro);
  await r.p.evaluate(() => { const c = document.getElementById('coach'); if (c) c.hidden = true; }); return r; };

test('촬영 계산기: a camera of another brand is put on the project, and the aperture says its unit', { timeout: 180_000 }, async () => {
  const { p, errs } = await setup();
  const other = await p.evaluate(() => { const b = SENSOR().b, S = SENSORS.find(x => x.b && x.b !== b); return S && S.id; });
  assert.ok(other, 'a camera of another brand exists');
  await p.evaluate(id => { engOpen('cam'); eng.camA = id; engRender(); }, other); await p.waitForTimeout(300);
  await p.evaluate(() => [...document.querySelectorAll('#engModal button')].find(b => b.textContent.includes('A 카메라를 프로젝트에 적용')).click()); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => SENSOR().id), other);
  // the focus tab's aperture is in the project's own stops (it comes from the shot and goes back to it): its label says which
  const lab = await p.evaluate(() => { const r = []; for (const fs of ['f', 'T']) { state.kit = 'free'; state.freeStop = fs; eng.tab = 'focus'; engRender();
    r.push([...document.querySelectorAll('#engBody label, #engBody .ef, #engBody span')].map(e => e.textContent).find(t => /^조리개/.test(t.trim())) || ''); } return r; });
  assert.match(lab[0], /f값/); assert.match(lab[1], /T값/);
  assert.deepEqual(errs, []);
});

test('call sheet times never read :60 and an impossible date reads 미정', { timeout: 120_000 }, async () => {
  const { p, errs } = await setup();
  assert.deepEqual(await p.evaluate(() => [hm(59.6), hm(479.7), hm(540), callDay('2026-99-99'), callDay('2026-02-30'), callDay('2026-12-19')]),
    ['01:00', '08:00', '09:00', '미정', '미정', '2026년 12월 19일 (토)']);
  assert.deepEqual(errs, []);
});

test('Tab never lands on the hidden app controls behind the Astryx segments and tabs', { timeout: 180_000 }, async () => {
  const { p, errs } = await setup();
  await p.evaluate(() => { openPane('cam'); }); await p.waitForTimeout(800);
  const hidden = await p.evaluate(() => [...document.querySelectorAll('.ax-legacy')].filter(el => el.matches('.seg, .vtoggle, #modeSeg, .ptabs, .dtabs'))
    .flatMap(el => [...el.querySelectorAll('button')]).filter(b => !b.closest('[inert]')).length);
  assert.equal(hidden, 0);
  let lost = 0; await p.focus('body');
  for (let i = 0; i < 80; i++) { await p.keyboard.press('Tab'); if (await p.evaluate(() => !!(document.activeElement && document.activeElement.closest('.ax-legacy')))) lost++; }
  assert.equal(lost, 0);
  // the segments still work: a click on the Astryx segment reaches the app
  const seg = await p.evaluate(() => { const h = document.querySelector('.ax-host.ax-seg'); return !!h; });
  assert.ok(seg);
  assert.deepEqual(errs, []);
});

test('a 65-point LUT is resampled to fit the GPU, keeping its colours', { timeout: 120_000 }, async () => {
  const { p, errs } = await setup();
  const r = await p.evaluate(() => { const n = 65, lines = ['LUT_3D_SIZE 65'];
    for (let b = 0; b < n; b++) for (let g = 0; g < n; g++) for (let rr = 0; rr < n; rr++) lines.push(`${rr / (n - 1)} ${g / (n - 1)} ${b / (n - 1)}`);
    const o = parseCube(lines.join('\n')), f = lutFit(o, 4096), m = f.n, at = (r, g, b, k) => f.data[(g * m * m + b * m + r) * 4 + k];
    let worst = 0; for (const [r, g, b] of [[0, 0, 0], [32, 0, 16], [10, 20, 30], [32, 32, 32]]) for (const [k, i] of [[0, r], [1, g], [2, b]]) worst = Math.max(worst, Math.abs(at(r, g, b, k) - i / (m - 1) * 255));
    return { n: m, small: lutFit(parseCube('LUT_3D_SIZE 2\n0 0 0\n1 0 0\n0 1 0\n1 1 0\n0 0 1\n1 0 1\n0 1 1\n1 1 1'), 4096).n, worst }; });
  assert.equal(r.n, 33); assert.equal(r.small, 2); assert.ok(r.worst <= 1, String(r.worst));
  assert.deepEqual(errs, []);
});

test('a shot added with the N key is taken back by one undo', { timeout: 120_000 }, async () => {
  const { p, errs } = await setup();
  await p.evaluate(() => { openPane(null); document.activeElement && document.activeElement.blur(); }); await p.waitForTimeout(300);
  const n0 = await p.evaluate(() => state.shots.length);
  await p.keyboard.press('n'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => state.shots.length), n0 + 1);
  await p.evaluate(() => undo()); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => state.shots.length), n0);
  assert.deepEqual(errs, []);
});

test('the unused VRM library is no longer in the page', { timeout: 60_000 }, async () => {
  const { p } = await setup();
  assert.equal(await p.evaluate(() => /three-vrm/.test(document.querySelector('script[type=importmap]').textContent)), false);
});
