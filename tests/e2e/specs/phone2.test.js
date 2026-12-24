const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

const pane = (p, n, t) => p.evaluate(([n, t]) => { const c = $('#coach'); if (c) c.hidden = true; openPane(n); if (t) paneTab(n, t); }, [n, t]);

test('휴대폰 세로: 패널이 작은 모니터를 가리지 않고, 렌즈 "일반" 브랜드가 열린다, 선택 칩 터치 크기', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  await pane(p, 'rig'); await p.waitForTimeout(800);
  const cov = await p.evaluate(() => { const a = $('#pip').getBoundingClientRect(), d = $('#drawer').getBoundingClientRect(); return Math.max(0, a.bottom - d.top); });
  assert.equal(cov, 0, 'the sheet leaves the monitor clear');
  await pane(p, 'cam', 'fmt'); await p.waitForTimeout(500);
  await p.evaluate(() => $('#lensPick').click()); await p.waitForTimeout(200);
  await p.evaluate(() => document.querySelector('#lensPanel [data-b="일반"]').click()); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => $('#lensPanel').querySelectorAll('[data-id]').length > 0), 'the 일반 shelf lists its sets');
  await p.evaluate(() => document.querySelector('#lensPanel [data-id]').click()); await p.waitForTimeout(300);
  await pane(p, 'set', 'add'); // panel choices are chips; on touch each chip is 44 px tall and wide at least
  await p.waitForFunction(() => [...document.querySelectorAll('#drawer .ax-chips button')].some(e => e.getBoundingClientRect().width), null, { timeout: 8000 });
  assert.deepEqual(await p.evaluate(() => { const bs = [...document.querySelectorAll('#drawer .ax-chips button')].filter(e => e.getBoundingClientRect().width);
    return [bs.every(e => e.getBoundingClientRect().height >= 44), bs.every(e => e.getBoundingClientRect().width >= 44)]; }), [true, true], 'chips are 44 px touch targets');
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

test('a slow phone draws the picture coarser while it moves and whole at rest; one that keeps up sees no change', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, false); await p.evaluate(() => { startSt.off = true; startSave(); startRender(); openPane(null); setMode('3d'); }); await p.waitForTimeout(1500);
  // the rule itself, by the clock: 60 ms from redraw to redraw is slow, 16 ms is not; a rest in between is a new movement
  const r = await p.evaluate(() => { const o = {}; let t = 1e7; const run = (n, d) => { for (let i = 0; i < n; i++) { t += d; PACE.end = t - 10; paceTick('world', t); } clearTimeout(PACE.rest); return [PACE.k, PACE.rough]; }, rest = ms => { t += ms; paceTick('world', t); clearTimeout(PACE.rest); return [PACE.k, PACE.rough]; };
    Object.assign(PACE, { k: 1, gaps: [], last: -1e9, end: -1e9, up: 0, rough: false }); o.fast = [rest(5000), run(40, 16)]; o.pause = [run(3, 16), run(1, 300), run(3, 16)][2]; o.slow = [run(4, 60), run(4, 60)]; o.least = run(20, 60); o.still = rest(1000); o.again = run(1, 60); o.later = rest(20000); Object.assign(PACE, { k: 1, gaps: [], last: -1e9, end: -1e9, up: 0, rough: false }); return o; });
  assert.deepEqual(r.fast, [[1, false], [1, false]], 'a device that keeps up'); assert.deepEqual(r.pause, [1, false], 'a finger that stops for a moment'); assert.equal(r.slow[0][0], 0.7); assert.equal(r.least[0], 0.5); assert.deepEqual(r.still, [0.5, false], 'after a rest the first picture is whole'); assert.deepEqual(r.again, [0.5, true]); assert.deepEqual(r.later, [0.7, false], 'later one step finer is tried');
  // for real: while it moves the picture is worked out with fewer points and the camera gear throws no shadow; when it rests it is the same to the last point as one drawn in peace
  const m = await p.evaluate(async () => { const D = glDraw, L = []; glDraw = (kind, ...a) => { L.push([kind, a[0], gl.camSh]); return D(kind, ...a); }; const c = $('#world'), pic = () => c.toDataURL(); PACE.k = 0.5; PACE.up = 1e12; const wait = ms => new Promise(r => setTimeout(r, ms));
    for (let i = 0; i < 4; i++) { cur().cam.x += 0.02; drawPip(); drawWorld(); } const moving = L.slice(-1)[0], pips = L.filter(q => q[0].startsWith('shotpip')).length; for (let i = 0; i < 80 && PACE.rough; i++) await wait(50); await wait(200); const rest = L.filter(q => q[0].startsWith('world')).slice(-1)[0], a = pic(); PACE.last = PACE.end = -1e9; drawWorld(); const same = a === pic(); glDraw = D; return { moving, rest, same, pip: L.filter(q => q[0].startsWith('shotpip')).length - pips === 1 && L.filter(q => q[0].startsWith('shotpip')).slice(-1)[0][0] === 'shotpip' }; });
  assert.equal(m.moving[0], 'world~'); assert.equal(m.rest[0], 'world'); assert.ok(m.moving[1] < m.rest[1] * 0.6, `${m.moving[1]} points, ${m.rest[1]} at rest`); assert.deepEqual([m.moving[2], m.rest[2], m.same, m.pip], [false, true, true, true]); assert.deepEqual(errs, []);
});
