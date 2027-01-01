const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');
const BIG = { viewport: { width: 1440, height: 900 } };
const start = async (pro = false, opts = BIG) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; }); await r.p.waitForTimeout(400); return r; };

// ---- Task 1: prompts ----
test('prompts carry no photoreal words', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(true);
  const r = await p.evaluate(() => { const s = cur(), out = []; for (const lang of ['ko', 'en']) for (const f of [promptImage, promptVideo]) out.push(f(s, 0, lang)); return { out, lens: Math.round(optics(s).eq) + 'mm', menu: $('#aiBtn').textContent, title: $('#aiT').textContent }; });
  const banned = [/photoreal/i, /real photograph/i, /natural skin texture/i, /film grain/i, /not a 3D render/i, /not an illustration/i, /live-action/i, /실사/, /real people and real locations/i];
  for (const t of r.out) { for (const b of banned) assert.ok(!b.test(t), b + ' in\n' + t); assert.ok(t.includes(r.lens)); assert.ok(/no text|글자/i.test(t)); }
  assert.ok(!r.menu.includes('실사') && !r.title.includes('실사'), r.menu + ' / ' + r.title);
  assert.deepEqual(errs, []);
});

// ---- Task 2: shot size and angle by a press ----
const reading = p => p.evaluate(() => { const s = cur(); return { size: autoSize(s, optics(s)), angle: autoAngle(s).k, f: s.f, y: s.cam.y }; });
const camOpen = async p => { await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300); };

test('each size button gives that size', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(false); await camOpen(p);
  const f0 = (await reading(p)).f;
  for (const k of ['EWS', 'WS', 'FS', 'MLS', 'MS', 'MCU', 'CU', 'ECU']) { await p.click(`#shotPickS [data-ssize="${k}"]`); await p.waitForTimeout(150); const r = await reading(p); assert.equal(r.size, k); assert.equal(r.f, f0, 'lens unchanged'); }
  await p.screenshot({ path: path.join(OUT, 'simple-shotpick.png') }); assert.deepEqual(errs, []);
});

test('each angle button gives that angle', { timeout: 180_000 }, async () => {
  const { p } = await start(false); await camOpen(p);
  await p.click('#shotPickS [data-ssize="FS"]');
  for (const a of ['HIGH', 'LOW', 'EYE']) { await p.click(`#shotPickS [data-sangle="${a}"]`); await p.waitForTimeout(150); assert.equal((await reading(p)).angle, a, a); }
  // straight down a whole body reads as a wide shot (SIZE_RULES.birdWS), so bird's-eye goes with WS
  await p.click('#shotPickS [data-smore]'); await p.click('#shotPickS [data-ssize="WS"]'); await p.click('#shotPickS [data-sangle="BIRD"]'); await p.waitForTimeout(150); assert.equal((await reading(p)).angle, 'BIRD');
  await p.click('#shotPickS [data-ssize="MS"]'); await p.click('#shotPickS [data-sangle="WORM"]'); await p.waitForTimeout(150); assert.equal((await reading(p)).angle, 'WORM');
  await p.click('#shotPickS [data-sdutch]'); await p.waitForTimeout(150); assert.equal(await p.evaluate(() => autoAngle(cur()).dutch), true);
});

test('size keeps the angle and angle keeps the size', { timeout: 180_000 }, async () => {
  const { p } = await start(false); await camOpen(p);
  await p.click('#shotPickS [data-ssize="MS"]'); await p.click('#shotPickS [data-sangle="LOW"]'); await p.waitForTimeout(150);
  assert.deepEqual((({ size, angle }) => ({ size, angle }))(await reading(p)), { size: 'MS', angle: 'LOW' });
  await p.click('#shotPickS [data-ssize="CU"]'); await p.waitForTimeout(150);
  assert.deepEqual((({ size, angle }) => ({ size, angle }))(await reading(p)), { size: 'CU', angle: 'LOW' });
});

test('pressed state shows the current reading; undo restores the camera', { timeout: 180_000 }, async () => {
  const { p } = await start(false); await camOpen(p);
  const c0 = await p.evaluate(() => JSON.stringify(cur().cam));
  await p.click('#shotPickS [data-ssize="CU"]'); await p.waitForTimeout(300);
  assert.equal(await p.getAttribute('#shotPickS [data-ssize="CU"]', 'aria-pressed'), 'true');
  assert.equal(await p.getAttribute('#shotPickS [data-ssize="MS"]', 'aria-pressed'), 'false');
  await p.evaluate(() => $('#undoBtn').click()); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => JSON.stringify(cur().cam)), c0);
});

test('two people keep the target; worm\'s-eye stays above the floor; impossible pairs fall back to the size', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(false); await camOpen(p);
  await p.evaluate(() => { const s = cur(); s.B = { ...s.A, on: true, x: s.A.x + 1.2, z: s.A.z + 0.3 }; s.afT = 'auto'; changed(true); }); await p.waitForTimeout(300);
  const k0 = await p.evaluate(() => afKey(cur()));
  await p.click('#shotPickS [data-ssize="CU"]'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => afKey(cur())), k0); assert.equal((await reading(p)).size, 'CU');
  await p.click('#shotPickS [data-smore]'); await p.click('#shotPickS [data-sangle="WORM"]'); await p.waitForTimeout(200); assert.ok((await reading(p)).y >= 0.12);
  await p.click('#shotPickS [data-ssize="ECU"]'); await p.click('#shotPickS [data-sangle="BIRD"]'); await p.waitForTimeout(200);
  assert.equal((await reading(p)).size, 'ECU'); assert.match(await p.evaluate(() => $('#toast').textContent), /크기만 맞췄어요/); assert.deepEqual(errs, []);
});

test('pro mode has the buttons in the distance tab with EWS', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'dist'); }); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => document.querySelector('#shotPickP [data-ssize="EWS"]').getBoundingClientRect().width > 0));
  assert.equal(await p.evaluate(() => document.querySelector('#shotPickS').getBoundingClientRect().width), 0);
  await p.click('#shotPickP [data-ssize="EWS"]'); await p.waitForTimeout(200); assert.equal((await reading(p)).size, 'EWS');
});

// ---- Task 3: composition from a photo ----
// a standing person in a photo as pose landmarks (normalised 0..1): crown y, ankle y, centre x; turn: nose offset from the shoulder middle
const person = ({ crown = 0.1, ankle = 0.95, x = 0.5, cut = null, turn = 0, sw = 0.12 } = {}) => { const H = ankle - crown, L = new Array(33).fill(0).map(() => ({ x, y: 0.5, visibility: 0 }));
  const put = (i, dx, f) => { const y = crown + H * f; L[i] = { x: x + dx, y, visibility: cut !== null && y > cut ? 0 : 0.99 }; };
  put(0, turn * sw, 0.06); put(2, -0.01 + turn * sw, 0.05); put(5, 0.01 + turn * sw, 0.05); put(11, -sw / 2, 0.18); put(12, sw / 2, 0.18); put(23, -sw / 3, 0.5); put(24, sw / 3, 0.5); put(25, -sw / 3, 0.72); put(26, sw / 3, 0.72); put(27, -sw / 3, 0.97); put(28, sw / 3, 0.97); return L; };

test('poseToShot reads size, position and turn', { timeout: 180_000 }, async () => {
  const { p } = await start(false);
  const r = await p.evaluate(cases => cases.map(c => poseToShot(c)), [person(), person({ crown: 0.2, ankle: 0.5 }), person({ crown: 0.05, ankle: 1.9, cut: 1 }), person({ crown: 0.02, ankle: 4.5, cut: 1, x: 0.7 }), person({ turn: 0.9, sw: 0.03 })]);
  assert.equal(r[0].size, 'FS'); assert.equal(r[1].size, 'WS'); assert.equal(r[2].size, 'MS'); assert.ok(['MCU', 'CU'].includes(r[3].size), r[3].size);
  assert.ok(r[3].eye.x > 0.6, 'head to the right'); assert.ok(Math.abs(r[4].turn) >= 60, 'profile ' + r[4].turn);
});

test('two marked points compose the shot', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(false);
  await p.evaluate(() => { window.poseLoad = () => Promise.reject(new Error('no model in this test')); });
  await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 800; c.height = 450; const x = c.getContext('2d'); x.fillStyle = '#556'; x.fillRect(0, 0, 800, 450); return photoUse(c.toDataURL('image/png')); });
  await p.waitForSelector('#photoMark:not([hidden])', { timeout: 15000 });
  const box = await p.evaluate(() => { const r = $('#pmCanvas').getBoundingClientRect(); return { l: r.left, t: r.top, w: r.width, h: r.height }; });
  await p.mouse.click(box.l + box.w * 0.7, box.t + box.h * 0.15); await p.mouse.click(box.l + box.w * 0.7, box.t + box.h * 0.9);
  await p.click('#photoMark [data-pmpart="knee"]'); await p.click('#pmApply'); await p.waitForTimeout(500);
  const r = await p.evaluate(() => { const s = cur(), o = optics(s), k = afKey(s), sb = s[k], B = shotBasis(s), q = sub3({ x: sb.x, y: headY(s, sb), z: sb.z }, B.P), z = dot(q, B.f); return { size: autoSize(s, o), x: 0.5 + dot(q, B.r) / z / o.tanH / 2 }; });
  assert.equal(r.size, 'MLS'); assert.ok(Math.abs(r.x - 0.7) < 0.08, 'head near the marked spot ' + r.x);
  assert.equal(await p.evaluate(() => !$('#refOverlay').hidden), true); assert.deepEqual(errs, []);
});

test('a photo composes the shot or asks for two points', { timeout: 240_000 }, async () => {
  const { p, errs } = await start(false);
  await p.evaluate(() => { const s = cur(); setMode('mon'); }); await p.waitForTimeout(800);
  const url = await p.evaluate(() => $('#view').toDataURL('image/png'));
  await p.evaluate(u => photoUse(u), url);
  await p.waitForFunction(() => !$('#photoMark').hidden || /구도를 맞췄어요/.test($('#toast').textContent), null, { timeout: 120000 });
  await p.screenshot({ path: path.join(OUT, 'simple-photo.png') });
  assert.deepEqual(errs.filter(e => !/WebGL|GPU|gl_|XNNPACK|TensorFlow Lite/i.test(e)), []);
});

test('large photos are scaled down first; overlay toggles', { timeout: 180_000 }, async () => {
  const { p } = await start(false);
  const m = await p.evaluate(async () => { const c = document.createElement('canvas'); c.width = 4000; c.height = 3000; const img = new Image(); img.src = c.toDataURL('image/jpeg', 0.5); await img.decode(); const o = photoPrep(img); return Math.max(o.width, o.height); });
  assert.equal(m, 1280);
  await p.evaluate(() => { window.poseLoad = () => Promise.reject(new Error('x')); const c = document.createElement('canvas'); c.width = 400; c.height = 300; return photoUse(c.toDataURL()); });
  await p.waitForSelector('#photoMark:not([hidden])');
  await p.evaluate(() => { markApply({ top: { x: 0.5, y: 0.1 }, bottom: { x: 0.5, y: 0.9 }, part: 'feet' }); });
  await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => !$('#refOverlay').hidden), true);
  await p.evaluate(() => document.querySelector('[data-sref]').click()); assert.equal(await p.evaluate(() => $('#refOverlay').hidden), true);
});

// ---- review fixes ----
test('every size keeps the head whole in the picture, eyes in the upper half', { timeout: 180_000 }, async () => {
  const { p } = await start(false); await camOpen(p);
  for (const f of [35, 85]) { await p.evaluate(f => { cur().f = f; changed(true); }, f);
    for (const k of ['WS', 'FS', 'MLS', 'MS', 'MCU', 'CU']) { await p.click(`#shotPickS [data-ssize="${k}"]`); await p.waitForTimeout(100);
      const r = await p.evaluate(() => { const s = cur(), o = optics(s), k = afKey(s), v = bodyInFrame(s, k, o), sb = s[k], B = shotBasis(s), q = sub3({ x: sb.x, y: headY(s, sb), z: sb.z }, B.P), z = dot(q, B.f); return { size: autoSize(s, o), t1: v.t1, ey: 0.5 - dot(q, B.u) / z / o.tanV / 2 }; });
      assert.equal(r.size, k); assert.ok(r.t1 >= 0.97, `${f}mm ${k}: head cut (t1 ${r.t1})`); assert.ok(r.ey < 0.52, `${f}mm ${k}: eyes low (${r.ey})`); } }
});

test('inside a room the camera stays inside', { timeout: 180_000 }, async () => {
  const { p } = await start(false); await camOpen(p);
  await p.evaluate(() => { state.set.room = { py: 12, h: 2.7, fin: 'white' }; changed(true, true); }); await p.waitForTimeout(300);
  await p.click('#shotPickS [data-ssize="MS"]'); await p.waitForTimeout(200);
  const r = await p.evaluate(() => { const s = cur(), R = roomInfo(); return { x: s.cam.x, z: s.cam.z, R }; });
  assert.ok(r.x > r.R.x0 && r.x < r.R.x1 && r.z > r.R.z0 && r.z < r.R.z1, JSON.stringify(r));
  // a 6 m room has no spot for a wide shot at 35 mm: the camera stays put, the message says so and offers to take the wall away
  await p.click('#shotPickS [data-ssize="WS"]'); await p.waitForTimeout(200);
  const r2 = await p.evaluate(() => ({ x: cur().cam.x, z: cur().cam.z, t: $('#toast').textContent }));
  assert.deepEqual([r2.x, r2.z], [r.x, r.z]); assert.match(r2.t, /방이 좁아 .*안 나와요.*벽 떼고 찍기/);
});

test('a photo composes on A when focus is automatic', { timeout: 180_000 }, async () => {
  const { p } = await start(false);
  await p.evaluate(() => { const s = cur(); s.B = { ...s.A, on: true, x: s.A.x + 1.5 }; s.afT = 'auto'; changed(true); });
  await p.evaluate(() => photoApply({ size: 'MS', angle: 'EYE', eye: { x: 0.3, y: 0.3 }, turn: 0 })); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => afKey(cur())), 'A');
});

test('a portrait photo maps into the frame the way the overlay shows it', { timeout: 180_000 }, async () => {
  const { p } = await start(false);
  const r = await p.evaluate(() => { const a = aspectV(); return { mid: photoToFrame({ x: 0.5, y: 0.5 }, 0.75), top: photoToFrame({ x: 0.5, y: 0.5 - 0.5 * 0.75 / a }, 0.75), a }; });
  assert.ok(Math.abs(r.mid.y - 0.5) < 1e-6 && Math.abs(r.top.y) < 1e-6, JSON.stringify(r));
});

test('the marking dialog works from the keyboard and Esc closes only it', { timeout: 180_000 }, async () => {
  const { p } = await start(false); await camOpen(p);
  await p.evaluate(() => { window.poseLoad = () => Promise.reject(new Error('x')); const c = document.createElement('canvas'); c.width = 800; c.height = 450; return photoUse(c.toDataURL()); });
  await p.waitForSelector('#photoMark:not([hidden])');
  assert.equal(await p.evaluate(() => document.activeElement.id), 'pmCanvas');
  await p.keyboard.press('Enter'); await p.keyboard.press('Enter'); await p.waitForTimeout(100);
  assert.equal(await p.evaluate(() => $('#pmApply').disabled), false);
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => $('#photoMark').hidden), true); assert.equal(await p.evaluate(() => pane), 'cam', 'the panel stayed open');
});

test('the overlay belongs to its shot', { timeout: 180_000 }, async () => {
  const { p } = await start(false);
  await p.evaluate(() => { window.poseLoad = () => Promise.reject(new Error('x')); const c = document.createElement('canvas'); c.width = 400; c.height = 225; return photoUse(c.toDataURL()); });
  await p.waitForSelector('#photoMark:not([hidden])'); await p.evaluate(() => markApply({ top: { x: 0.5, y: 0.1 }, bottom: { x: 0.5, y: 0.9 }, part: 'feet' })); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => !$('#refOverlay').hidden), true);
  await p.evaluate(() => $('#addBtn').click()); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => $('#refOverlay').hidden), true);
});

test('low, high and worm angles work up close too (a close-up on a long lens, an extreme close-up)', { timeout: 180_000 }, async () => {
  const r = await open({ viewport: { width: 1440, height: 900 } }); after(() => r.b.close()); await blank(r.p, true);
  const res = await r.p.evaluate(() => { const out = []; for (const [f, sz, a] of [[50, 'ECU', 'LOW'], [50, 'ECU', 'HIGH'], [85, 'ECU', 'LOW'], [35, 'CU', 'HIGH'], [24, 'ECU', 'WORM']]) {
    const s = cur(); s.f = f; shotPlace({ size: sz, commit: false }); shotPlace({ size: sz, angle: a, commit: false }); out.push(`${f} ${autoSize(s, optics(s))} ${autoAngle(s).k}`); } return out; });
  assert.deepEqual(res, ['50 ECU LOW', '50 ECU HIGH', '85 ECU LOW', '35 CU HIGH', '24 ECU WORM']);
});
