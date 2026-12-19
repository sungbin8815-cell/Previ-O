const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

const pane = (p, n, t) => p.evaluate(([n, t]) => { const c = $('#coach'); if (c) c.hidden = true; openPane(n); if (t) paneTab(n, t); }, [n, t]);

test('휴대폰 세로: 패널이 작은 모니터를 가리지 않고, 렌즈 "일반" 브랜드가 열린다, 값 화살표 터치 범위', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  await pane(p, 'rig'); await p.waitForTimeout(800);
  const cov = await p.evaluate(() => { const a = $('#pip').getBoundingClientRect(), d = $('#drawer').getBoundingClientRect(); return Math.max(0, a.bottom - d.top); });
  assert.equal(cov, 0, 'the sheet leaves the monitor clear');
  await pane(p, 'cam', 'fmt'); await p.waitForTimeout(500);
  await p.evaluate(() => $('#lensPick').click()); await p.waitForTimeout(200);
  await p.evaluate(() => document.querySelector('#lensPanel [data-b="일반"]').click()); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => $('#lensPanel').querySelectorAll('[data-id]').length > 0), 'the 일반 shelf lists its sets');
  await p.evaluate(() => document.querySelector('#lensPanel [data-id]').click()); await p.waitForTimeout(300);
  await pane(p, 'set', 'add'); // panel choices are chips now; a long list (made here) still shows ‹ value ›
  await p.evaluate(() => { const d = document.createElement('div'); d.className = 'seg'; d.setAttribute('aria-label', '긴 목록'); d.innerHTML = Array.from({ length: 12 }, (_, i) => `<button aria-pressed="${i === 0}">아주 긴 선택지 ${i + 1}</button>`).join(''); $('#propAdd').append(d); });
  // the bridge redraws on the next frame; with software 3D a frame right after a panel switch can take most of a second
  await p.waitForFunction(() => [...document.querySelectorAll('#drawer .ax-step > button')].some(e => e.getBoundingClientRect().width), null, { timeout: 8000 });
  assert.deepEqual(await p.evaluate(() => { const bt = [...document.querySelectorAll('#drawer .ax-step > button')].find(e => e.getBoundingClientRect().width); bt.scrollIntoView({ block: 'center' }); const r = bt.getBoundingClientRect();
    const hit = y => bt.contains(document.elementFromPoint(r.left + r.width / 2, y)); return [hit(r.top - 4), hit(r.bottom + 4)]; }), [true, true], 'arrows take taps just outside their edge');
  assert.deepEqual(errs, []);
});

test('휴대폰 모니터 모드: 아래 메뉴로 패널을 열어도 화면이 깨지지 않고 모니터가 패널 위에 보인다', { timeout: 180_000 }, async () => {
  const r = await open({ device: 'iPhone 13' }); after(() => r.b.close()); const p = r.p; await blank(p, true);
  await p.evaluate(() => setMode('mon')); await p.waitForTimeout(600);
  for (const k of ['cam', 'light', 'person']) {
    await p.click(`#rail [data-pane="${k}"]`); await p.waitForTimeout(700);
    const g = await p.evaluate(() => { const a = $('#app').getBoundingClientRect(), d = $('#drawer').getBoundingClientRect(), v = $('#view').getBoundingClientRect(), n = $('#rail').getBoundingClientRect();
      return { app: [Math.round(a.top), Math.round(a.height)], inner: innerHeight, view: v.height, above: v.bottom <= d.top + 1, navLow: n.top >= d.bottom - 1, pos: getComputedStyle($('#app')).position }; });
    assert.equal(g.pos !== 'fixed' || g.app[1] >= g.inner - 2, true, k + ': the app keeps the whole screen');
    assert.ok(g.view > 120, k + ': the monitor stays visible (' + g.view + ')'); assert.equal(g.above, true, k + ': the monitor sits above the panel'); assert.equal(g.navLow, true, k + ': the menu stays at the bottom');
    await p.evaluate(() => openPane(null)); await p.waitForTimeout(300); }
  assert.deepEqual(r.errs, []);
});

// the readouts never sit under the move keys or the view switch and full-screen buttons
test('휴대폰 모니터 모드: 정보 글자가 이동 키 · 보기 전환 · 전체 화면 버튼과 겹치지 않는다', { timeout: 240_000 }, async () => {
  const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  for (const device of ['iPhone 13']) { // phones are used upright only
    const { b, p, errs } = await open({ device }); after(() => b.close()); await p.waitForTimeout(600);
    await p.evaluate(() => { const h = document.getElementById('rotHint'); if (h) h.style.pointerEvents = 'none'; }); await blank(p, false);
    await p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; setMode('mon'); }); await p.waitForTimeout(800);
    const r = await p.evaluate(() => { const box = e => { const b = e.getBoundingClientRect(); return { left: b.left, right: b.right, top: b.top, bottom: b.bottom }; };
      const text = [...document.querySelectorAll('.vfbox .hud span, .vfbox .hud .mf')].filter(e => e.textContent.trim() && e.getBoundingClientRect().width).map(box);
      const keys = [...document.querySelectorAll('#movePad button, .ov-tl button, #fsBtn')].filter(e => e.offsetParent && e.getBoundingClientRect().width).map(box);
      return { text, keys }; });
    assert.ok(r.text.length > 3 && r.keys.length > 3, device);
    for (const t of r.text) for (const k of r.keys) assert.ok(!hit(t, k), `${device}: ${JSON.stringify(t)} over ${JSON.stringify(k)}`);
    assert.deepEqual(errs, []); }
});
