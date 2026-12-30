// The second list from working with the app: focus on eyes and hands, the camera carried by hand, shots of two, sizes in cm, the film as a file, the phone's upright picture
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const PHONE = { device: 'iPhone 13' };

const begin = async (pro, opts = {}) => { const o = await open(opts); after(() => o.b.close()); await blank(o.p, pro); return o; };
const place = (p, k) => p.evaluate(async k => { newProject(null, 'set:' + k); const t = Date.now(); while (Date.now() - t < 20000 && state.set.props.some(o => (propSrc[o.type] || {}).state === 'loading')) await new Promise(r => setTimeout(r, 100)); }, k);

test('자동 초점은 눈에 맞고, 손이나 발만 찍으면 그 손과 발에 맞는다', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(true);
  const r = await p.evaluate(() => { const s = cur(), out = { eyes: [], limbs: {} };
    const depth = q => { const B = shotBasis(s); return dot(sub3(q, B.P), B.f); };
    for (const f of [35, 50, 85]) for (const size of ['MS', 'CU', 'ECU']) { s.f = f; shotPlace({ size, angle: 'EYE', commit: false }); const y = footY(s.A), d = eyesOf('A', s.A).L.map(e => depth(onBody(s.A, e.p, y))); out.eyes.push({ f, size, fd: optics(s).fd, near: Math.min(...d), far: Math.max(...d), head: depth(headAt(s, 'A')) }); }
    return out; });
  for (const q of r.eyes) { assert.ok(q.fd > q.near - 0.02 && q.fd < q.far + 0.02, `${q.f} ${q.size}: ${q.fd} between the eyes ${q.near}–${q.far}`); }
  const l = await p.evaluate(() => { const s = cur(), J = skeleton('A', s.A).J, out = {}; for (const k of ['haL', 'haR', 'anL', 'anR']) { const q = onBody(s.A, J[k], footY(s.A)), d = 0.7, ang = Math.atan2(q.x - s.A.x, q.z - s.A.z); s.f = 85; s.cam = { x: q.x + Math.sin(ang) * d, y: Math.max(0.1, q.y), z: q.z + Math.cos(ang) * d, pan: 0, tilt: 0, roll: 0 }; const la = lookAngles(s.cam, q); s.cam.pan = la.pan; s.cam.tilt = la.tilt; const L = limbAt(s); out[k] = L ? { fd: optics(s).fd, z: L.z } : null; } return out; });
  const seen = Object.values(l).filter(Boolean); assert.equal(seen.length, 4, JSON.stringify(l)); for (const q of seen) { assert.ok(Math.abs(q.fd - q.z) < 0.01); assert.ok(Math.abs(q.fd - 0.7) < 0.12, JSON.stringify(l)); } assert.deepEqual(errs, []);
});

test('3D에서 카메라를 끌면 인물이 그림 속 제자리에 있고, 렌즈 숫자는 친 그대로다', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(true); await p.evaluate(() => setMode('3d')); await p.waitForTimeout(500);
  const where = () => p.evaluate(() => { const s = cur(), o = optics(s), B = shotBasis(s), d = sub3(headAt(s, 'A'), B.P), z = dot(d, B.f); return { x: dot(d, B.r) / z / o.tanH, cx: s.cam.x, cz: s.cam.z }; });
  for (const [f, size] of [[35, 'FS'], [35, 'MLS'], [35, 'CU'], [50, 'FS']]) {
    await p.evaluate(([f, size]) => { const s = cur(); s.f = f; shotPlace({ size, angle: 'EYE', commit: false }); s.cam.pan += 3; camSel = false; selObj = null; if (pane) openPane(null); changed(true, true); }, [f, size]); await p.waitForTimeout(500);
    const g = await p.evaluate(() => { const r = $('#world').getBoundingClientRect(), h = worldHandles.find(h => h.t === 'cam'); let best = null; for (let y = 40; y < r.height - 80; y += 4) for (let x = 20; x < r.width - 20; x += 4) { const d = h.dist({ x, y }); if (!best || d < best.d) best = { d, x, y }; } return { x: r.left + best.x, y: r.top + best.y, d: best.d, free: h.free }; });
    const a = await where(); await p.mouse.move(g.x, g.y); await p.mouse.down(); for (let i = 1; i <= 8; i++) await p.mouse.move(g.x + 9 * i, g.y - 3 * i); await p.mouse.up(); await p.waitForTimeout(150); const b = await where();
    assert.ok(Math.hypot(b.cx - a.cx, b.cz - a.cz) > 0.15, `${f} ${size}: the camera went ${JSON.stringify([g, a, b])}`); assert.ok(Math.abs(b.x - a.x) < 0.04, `${f} ${size}: ${a.x} → ${b.x}`); }
  await p.evaluate(() => { setMode('mon'); openPane('cam'); }); await p.waitForTimeout(400);
  for (const v of [50, 85, 28, 33.3]) { await p.evaluate(v => { numEdit($('#fOut')); const i = document.querySelector('.numedit'); i.value = v; i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); if (i.isConnected) i.blur(); }, v); assert.equal(await p.evaluate(() => cur().f), v); }
  assert.deepEqual(errs, []);
});

test('두 사람: 투샷에는 둘 다 들어오고, 어깨 너머 컷은 한 사람의 뒤에서 다른 사람을 본다', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(true); await place(p, 'cafe'); await p.evaluate(() => { openPane('cam'); }); await p.waitForTimeout(400);
  for (const k of ['two', '0', '1']) { const r = await p.evaluate(k => { const b = document.querySelector(`[data-pair="${k}"]`); b.click(); const s = cur(), o = optics(s), B = shotBasis(s), on = subj => { const h = headAt(s, subj), d = sub3(h, B.P), z = dot(d, B.f); return { z, x: dot(d, B.r) / z / o.tanH, y: dot(d, B.u) / z / o.tanV }; }; return { pressed: b.getAttribute('aria-pressed'), P: pairOf(s), A: on('A'), B: on('B'), af: afKey(s) }; }, k);
    assert.equal(r.pressed, 'true', k); for (const q of [r.A, r.B]) assert.ok(q.z > 0.2 && Math.abs(q.x) < 1.25, k + JSON.stringify(r)); if (k !== 'two') assert.ok(Math.abs(r.A.z - r.B.z) > 0.4, 'one is in front of the other'); }
  assert.deepEqual(errs, []);
});

test('야외에서 방 크기를 눌러도 까맣지 않고, 싱크대의 높이와 cm 크기가 모형과 같다', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(true); await p.evaluate(() => { openPane('set'); }); await p.waitForTimeout(300);
  const r = await p.evaluate(async () => { const m = () => { const cv = document.createElement('canvas'); cv.width = 160; cv.height = 90; const c = cv.getContext('2d'); renderShot(c, 160, 90, cur(), { labels: false, move: false, lit: true, slot: 'thumb' }); const d = c.getImageData(0, 0, 160, 90).data; let n = 0; for (let i = 0; i < d.length; i += 4) n += d[i] + d[i + 1] + d[i + 2]; return n / (d.length / 4) / 3; };
    const was = m(); $('#roomSeg button[data-py="10"], #roomSeg [data-v="10"]')?.click(); if (!state.set.room) [...document.querySelectorAll('#roomSeg button')].find(b => /10/.test(b.textContent)).click(); await new Promise(r => setTimeout(r, 1200)); return { was, now: m(), room: state.set.room, lamps: state.set.props.filter(o => o.type === 'roomlight').length }; });
  assert.ok(r.now > 40, JSON.stringify(r)); assert.ok(r.lamps); assert.equal(await p.evaluate(() => PROPS.kitchen.full), 2.15); assert.deepEqual(errs, []);
});

test('검색은 현장에서 쓰는 말로 찾는다', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(true); await place(p, 'cafe');
  const r = await p.evaluate(() => { const out = {}; for (const q of ['대본', '줄자', '랙 포커스', '노출계', '투샷', '어깨 너머', '배치도', '동영상', '책상', '인서트']) out[q] = [...cmdSearch(q), ...cmdGoods(q)].filter(Boolean).map(x => x.name); return out; });
  for (const [q, re] of [['대본', /대본으로/], ['줄자', /^줄자/], ['랙 포커스', /초점/], ['노출계', /노출/], ['투샷', /투샷/], ['어깨 너머', /어깨 너머/], ['배치도', /배치도/], ['동영상', /영상 MP4/], ['책상', /책상/], ['인서트', /소품/]]) assert.ok(r[q].some(n => re.test(n)), `${q}: ${r[q].join(' · ')}`); assert.deepEqual(errs, []);
});

test('스토리보드가 MP4 한 개로 나온다: 길이와 크기가 맞고, 그만두면 남는 것이 없다', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(true);
  const r = await p.evaluate(async () => { cur().dur = 1; const c = JSON.parse(JSON.stringify(cur())); c.id = 'v2'; state.shots.push(c); changed(true, true); const saved = JSON.stringify(state.shots); await exportVideo(); const v = $('#vidPlay'); await new Promise((ok, no) => { if (v.readyState > 0) return ok(); v.onloadedmetadata = ok; v.onerror = () => no(new Error('the file does not play')); }); const o = { d: v.duration, w: v.videoWidth, h: v.videoHeight, size: vidSize(), info: $('#vidInfo').textContent, same: saved === JSON.stringify(state.shots) }; $('#vidClose').click(); return { ...o, hidden: $('#vidModal').hidden }; });
  assert.ok(Math.abs(r.d - 2) < 0.05, JSON.stringify(r)); assert.deepEqual([r.w, r.h], r.size); assert.ok(r.same); assert.ok(r.hidden);
  const s = await p.evaluate(async () => { cur().dur = 30; const j = exportVideo(); await new Promise(r => setTimeout(r, 300)); dispatchEvent(new Event('x')); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })); await j; return { hidden: $('#vidModal').hidden, blob: vid.blob, on: vid.on }; }); assert.deepEqual(s, { hidden: true, blob: null, on: null }); assert.deepEqual(errs, []);
});

test('휴대폰 9:16 그림이 크고, 손으로 누르는 것은 44px이며, 표시 메뉴의 Esc는 메뉴만 닫는다', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(false, PHONE);
  const box = () => p.evaluate(() => { const r = $('#view').getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, b: r.bottom, r: r.right }; }); await p.evaluate(() => { if (pane) openPane(null); setMode('mon'); state.aspect = '9:16'; vsz = null; changed(true, true); }); await p.waitForTimeout(600);
  const a = await box(); assert.ok(a.w > 175 && a.x >= 0 && a.r <= 390, JSON.stringify(a)); await p.evaluate(() => openPane('cam')); await p.waitForTimeout(700); const b = await box(), top = await p.evaluate(() => $('#drawer').getBoundingClientRect().top); assert.ok(b.w > 125 && b.b <= top, JSON.stringify(b));
  await p.evaluate(() => { state.aspect = '16:9'; vsz = null; changed(true, true); openPane(null); }); await p.waitForTimeout(500); assert.ok((await box()).w > 380); assert.equal(await p.evaluate(() => $('#app').classList.contains('tallvf')), false);
  await p.evaluate(() => $('#aiBtn').click()); await p.waitForTimeout(700); assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#aiModal .airow .btn')].map(e => Math.round(e.getBoundingClientRect().height)).filter(h => h < 44)), []);
  const d = await begin(true); await d.p.evaluate(() => { openPane('cam'); setMode('mon'); }); await d.p.waitForTimeout(300); await d.p.evaluate(() => { $('#guideMenu').hidden = false; }); await d.p.keyboard.press('Escape'); assert.deepEqual(await d.p.evaluate(() => [$('#guideMenu').hidden, pane]), [true, 'cam']);
  assert.deepEqual([...errs, ...d.errs], []);
});
