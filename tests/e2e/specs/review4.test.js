// 2027-01 점검에서 고친 것: 샷 크기가 얼굴을 찾는지, 프롬프트의 장소와 빛, 「무빙」과 실행 취소, 한글 자판, 반사광의 색
const { test, after } = require('node:test'), assert = require('node:assert/strict');
const { open } = require('../lib/harness.js'), { blank } = require('../lib/start.js');
const begin = async (o, pro = true) => { const r = await open(o); after(() => r.b.close()); await blank(r.p, pro); return r; };
const PC = { viewport: { width: 1440, height: 900 } };

test('샷 크기를 누르면 어떤 자세든 얼굴이 화면 가운데쯤에 온다', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(PC);
  const r = await p.evaluate(() => { const s = cur(), bad = [], none = []; s.f = 35;
    for (const pose of Object.keys(EN_POSE)) for (const face of [0, 90, 200]) for (const size of ['MS', 'MCU', 'CU', 'ECU']) {
      Object.assign(s.A, { pose, face, x: 0, z: 0 }); Object.assign(s.cam, { x: 1.2, y: 1.5, z: -2.6 }); const la = lookAngles(s.cam, headAt(s, 'A')); s.cam.pan = la.pan; s.cam.tilt = la.tilt; const was = JSON.stringify(s.cam); shotPlace({ size, commit: false });
      if (JSON.stringify(s.cam) === was) { none.push(`${pose} ${size}`); continue; }
      const o = optics(s), B = shotBasis(s), d = sub3(headAt(s, 'A'), B.P), z = dot(d, B.f), x = dot(d, B.r) / z / o.tanH, y = dot(d, B.u) / z / o.tanV;
      if (z < 0.05 || Math.abs(x) > 0.5 || Math.abs(y) > 0.95) bad.push([pose, face, size, x.toFixed(2), y.toFixed(2)].join(' ')); }
    return { bad, none: [...new Set(none)], n: Object.keys(EN_POSE).length }; });
  assert.deepEqual(r.bad, []); assert.ok(r.none.length <= 2, r.none.join(', ')); assert.deepEqual(errs, []);
});

test('프롬프트: 장소 이름, 벽 없는 실내, 모닥불과 천장 전구, 초당 프레임', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(PC);
  const say = (k, lang) => p.evaluate(([k, l]) => { newProject('t', 'set:' + k); const q = promptParts(cur(), l); return [q.place, ...q.lights].join(' / '); }, [k, lang]);
  assert.match(await say('studio', 'ko'), /^실내: 촬영 스튜디오/); assert.match(await say('stage', 'en'), /^Interior: a concert stage/); assert.match(await say('cafe', 'en'), /^Interior: a cafe, a room of about .*hanging light bulb/); assert.match(await say('rooftop', 'ko'), /^야외: 옥상/);
  const fire = await say('camping', 'en'); assert.match(fire, /campfire/); assert.doesNotMatch(fire, /lamp/);
  const fps = await p.evaluate(() => { state.fps = 60; return [promptVideo(cur(), 0, 'ko'), promptVideo(cur(), 0, 'en')].map(t => t.match(/\d+fps/)[0]); }); assert.deepEqual(fps, ['60fps', '60fps']);
  assert.match(await p.evaluate(() => { state.meta.location = '우리 집 거실'; return promptParts(cur(), 'ko').place; }), /우리 집 거실/); assert.deepEqual(errs, []);
});

test('「무빙」을 열었다 닫아도 다시 실행이 남고, 다른 탭을 누르면 「무빙」이 끝난다', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin({ device: 'iPhone 13' });
  const n = await p.evaluate(() => { cur().cam.x += 0.3; changed(true); undo(); return [undoS.length, redoS.length]; });
  const tab = name => p.locator('#rail').getByRole('button', { name, exact: true }).tap();
  await tab('무빙'); await p.waitForTimeout(400); await tab('무빙'); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => { histCommit(); return [undoS.length, redoS.length, moveOn]; }), [...n, false]);
  await tab('무빙'); await p.waitForTimeout(300); await tab('카메라'); await p.waitForTimeout(300);
  const r = await p.evaluate(() => { const on = [...document.querySelectorAll('#rail [data-pane][aria-pressed="true"]')].map(x => x.dataset.pane); shotPlace({ size: 'CU' }); return { moveOn, on, move: cur().move, end: !!cur().end }; });
  assert.deepEqual(r, { moveOn: false, on: ['cam'], move: 'static', end: false }); assert.deepEqual(errs, []);
});

test('한글 자판에서도 단축키가 듣는다', { timeout: 120_000 }, async () => {
  const { p, errs } = await begin(PC);
  const key = (key, code, o = {}) => p.evaluate(([key, code, o]) => { document.activeElement.blur(); document.body.dispatchEvent(new KeyboardEvent('keydown', { key, code, bubbles: true, cancelable: true, ...o })); document.body.dispatchEvent(new KeyboardEvent('keyup', { key, code, bubbles: true, ...o })); }, [key, code, o]);
  await key('ㅣ', 'KeyL'); assert.equal(await p.evaluate(() => pane), 'light'); await key('Process', 'KeyC'); assert.equal(await p.evaluate(() => pane), 'cam');
  await p.evaluate(() => { cur().cam.x += 0.3; changed(true); }); const u = await p.evaluate(() => undoS.length); await key('ㅋ', 'KeyZ', { metaKey: true }); assert.equal(await p.evaluate(() => undoS.length), u - 1); assert.deepEqual(errs, []);
});

test('화질은 어디서나 실시간이고, 화분의 초록이 벽에 번지지 않는다', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(PC);
  assert.deepEqual(await p.evaluate(() => { guideMenu(true); const n = document.querySelectorAll('[data-gqual]').length; guideMenu(false); return [QUAL.hi, n]; }), [false, 0]);
  await p.evaluate(() => newProject('t', 'set:living')); await p.waitForTimeout(1500);
  const r = await p.evaluate(() => { const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), W = (c.width = 128), H = (c.height = 72);
    const pic = q => { const was = { ...SKY }; Object.assign(SKY, q); skyF = null; gl.keys = {}; renderShot(g, W, H, cur(), { lit: true, slot: 'chk' }); Object.assign(SKY, was); skyF = null; return g.getImageData(0, 0, W, H).data; };
    const a = pic({}), b = pic({ dirs: 300, cells: 1800, near: 0 }); let sum = 0; for (let i = 0; i < a.length; i += 4) { const d = k => a[i + k] - b[i + k]; sum += d(1) - (d(0) + d(2)) / 2; } return sum / (W * H); });
  assert.ok(Math.abs(r) < 1.5, 'green ' + r); assert.deepEqual(errs, []);
});

test('「무빙」 막대는 두 줄이고, 도면과 작은 모니터는 막대 밑으로 내려간다', { timeout: 180_000 }, async () => {
  for (const o of [PC, { device: 'iPad Mini landscape' }, { device: 'iPhone 13' }]) { const { b, p, errs } = await open(o); after(() => b.close()); await blank(p, true); await p.evaluate(() => { newProject('t', 'set:cafe'); moveMode(true); setMode('top'); }); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => { const q = $('#kfBar .toolbar').getBoundingClientRect(), m = $('#pip').getBoundingClientRect(), n = $('#mvName'), w = $('#world').getBoundingClientRect(), R = roomInfo(), V = viewerBasis(w.width, w.height), d = sub3({ x: 0, y: 0, z: R.z1 }, V.P), at = V.proj({ x: dot(d, V.r), y: dot(d, V.u), z: dot(d, V.f) });
      return { h: q.height, hit: m.width > 0 && q.left < m.right - 1 && q.right > m.left + 1 && q.top < m.bottom - 1 && q.bottom > m.top + 1, name: n.scrollWidth <= n.clientWidth + 1, room: multi() || w.top + at.y >= q.bottom - 1 }; });
    assert.ok(r.h <= 92, JSON.stringify([o, r])); assert.deepEqual([r.hit, r.name, r.room], [false, true, true], JSON.stringify([o, r])); assert.deepEqual(errs, []); await b.close(); }
});

test('겹친 카메라의 샷 번호는 지금 카메라 옆으로 비켜난다', { timeout: 120_000 }, async () => {
  const { p, errs } = await begin({ device: 'iPhone 13' });
  const r = await p.evaluate(async () => { addShot(); addShot(); setMode('top'); await new Promise(f => setTimeout(f, 900)); renderAll(); drawWorld(); const q = setupHits.map(h => [h.x, h.y]); return { n: q.length, d: q.length > 1 ? Math.hypot(q[0][0] - q[1][0], q[0][1] - q[1][1]) : 0 }; });
  assert.ok(r.n === 2 && r.d > 20, JSON.stringify(r)); assert.deepEqual(errs, []);
});
