const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const start = async (opts, pro = true) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; glDraw = () => {}; /* places and joints are looked at here, not the picture */ }); return r; };
const near = (a, b, d, m) => assert.ok(Math.abs(a - b) <= d, `${m || ''} ${a} should be ${b} ± ${d}`);
// two people, some pieces, everything else away
const scene = (p, props, A, B) => p.evaluate(([props, A, B]) => { state.set.props = props.map((o, i) => ({ id: 'p' + i, yaw: 0, ...o })); const s = cur(); Object.assign(s.A, { face: 0, pose: 'stand' }, A); Object.assign(s.B, { on: !!B, face: 0, pose: 'stand' }, B || {}); changed(true, true); }, [props, A, B]);
const pose = async (p, k, v) => { await p.evaluate(k => { openPane('person'); paneTab('person', 'pose'); document.querySelector(`#poseBody [data-pk="${k}"]`)?.click(); }, k); await p.waitForTimeout(150); await p.evaluate(v => document.querySelector(`#poseBody [data-ppose="${v}"]`).click(), v); await p.waitForTimeout(200); };
const who = (p, k) => p.evaluate(k => { const q = cur()[k]; return { x: q.x, z: q.z, face: q.face, pose: q.pose, seat: q.seat, y: q.y }; }, k);

test('앉기 takes the nearest free seat, at its own height; dragging someone who sits finds seats too', { timeout: 180_000 }, async () => {
  const { p, errs } = await start({ viewport: { width: 1280, height: 860 } });
  // the table of seats: every piece exists and its seats lie on it
  assert.deepEqual(await p.evaluate(() => Object.keys(SITS).flatMap(t => { if (!PROPS[t]) return [t + ' missing']; const o = { id: 'x', type: t, x: 0, z: 0, yaw: 0 }, d = propDims(o); return seatsOf(o).filter(q => Math.abs(q.x) > d.w / 2 || Math.abs(q.z) > d.d / 2 || (!q.car && (q.h < 0.2 || q.h > d.h + 0.02))).map(q => t + q.i); })), []);
  await scene(p, [{ type: 'sofa', x: 0, z: 1, yaw: 180 }, { type: 'barchair', x: 3, z: 1 }], { x: 0.1, z: -0.2 }, { x: 0.4, z: -0.3 });
  await pose(p, 'A', 'sit'); const seats = await p.evaluate(() => seatsOf(findPiece('p0')).map(q => [+q.x.toFixed(2), +q.z.toFixed(2)]));
  let a = await who(p, 'A'); near(a.x, 0, 0.01, 'the middle seat'); near(a.z, seats[1][1], 0.01); assert.equal(a.face, 180, 'facing the way the sofa does'); near(a.seat, 0.49, 0.001, 'height');
  await pose(p, 'B', 'sit'); const b = await who(p, 'B'); near(b.x, 0.56, 0.01, 'the taken seat is passed over');
  // up again: a step in front of the sofa, no seat height left behind
  await pose(p, 'A', 'stand'); a = await who(p, 'A'); assert.equal(a.seat, undefined); assert.ok(a.z < seats[1][1] - 0.4, 'in front of it: ' + a.z);
  // far from any seat: sits where one stands, as before
  await p.evaluate(() => { cur().A.x = -4; cur().A.z = -3; changed(true, true); }); await pose(p, 'A', 'sit'); a = await who(p, 'A'); assert.deepEqual([a.x, a.z, a.seat], [-4, -3, undefined]);
  // dragged close to the bar chair in the top view
  await p.evaluate(() => { openPane(null); setMode('top'); cur().A.x = 1.6; cur().A.z = 0; changed(true, true); }); await p.waitForTimeout(900);
  const at = (x, z) => p.evaluate(([x, z]) => { const q = projW(worldV, { x, y: 0, z }), w = $('#world').getBoundingClientRect(); return [w.left + q.x, w.top + q.y]; }, [x, z]);
  const p0 = await at(1.6, 0), p1 = await at(2.85, 0.9); await p.mouse.move(...p0); await p.mouse.down(); for (let i = 1; i <= 8; i++) await p.mouse.move(p0[0] + (p1[0] - p0[0]) * i / 8, p0[1] + (p1[1] - p0[1]) * i / 8); await p.mouse.up(); await p.waitForTimeout(300);
  a = await who(p, 'A'); near(a.x, 3, 0.01, 'on the bar chair'); near(a.seat, 0.69, 0.001);
  const feet = await p.evaluate(() => skelOf('A', cur().A).J.anL[1]); assert.ok(feet > 0.15 && feet < 0.35, 'the feet rest above the floor: ' + feet);
  // saved and read again; nonsense is put right
  assert.deepEqual(await p.evaluate(() => { const was = cur().A.seat, back = JSON.parse(JSON.stringify(state)).shots[0].A.seat; cur().A.seat = 'x'; normalizeState(); return [was, back, cur().A.seat]; }), [0.69, 0.69, undefined]);
  assert.deepEqual(errs, []);
});

test('dragged off a chair someone gets up, onto a chair they sit down; a pose chosen or made by hand stays', { timeout: 180_000 }, async () => {
  const { p, errs } = await start({ viewport: { width: 1280, height: 860 } });
  await scene(p, [{ type: 'chair', x: 0, z: 0, yaw: 180 }, { type: 'chair', x: 2, z: 0, yaw: 90 }], { x: -2, z: 1.5 }); await p.evaluate(() => { openPane(null); setMode('top'); viewer.dist = 22; viewer.tx = 0; viewer.tz = 0; renderWorld(); }); await p.waitForTimeout(900);
  const at = (x, z) => p.evaluate(([x, z]) => { const q = projW(worldV, { x, y: 0, z }), w = $('#world').getBoundingClientRect(); return [w.left + q.x, w.top + q.y]; }, [x, z]), put = v => p.evaluate(v => { const a = cur().A; delete a.seat; delete a.rig; Object.assign(a, { face: 0, pose: 'stand' }, v); changed(true, true); }, v);
  // from where someone is, over some places, let go at the last
  const drag = async (...L) => { const a = await who(p, 'A'); let q = await at(a.x, a.z); await p.mouse.move(...q); await p.mouse.down(); for (const g of L) { const r = await at(...g); for (let i = 1; i <= 6; i++) await p.mouse.move(q[0] + (r[0] - q[0]) * i / 6, q[1] + (r[1] - q[1]) * i / 6); q = r; await p.waitForTimeout(60); } const held = await who(p, 'A'); await p.mouse.up(); await p.waitForTimeout(200); return held; };
  let a = await drag([0.05, 0.05]); near(a.x, 0, 0.01, 'on the chair'); near(a.z, 0, 0.01); assert.deepEqual([a.pose, a.face], ['sit', 180]);
  a = await drag([1, 1.4]); assert.equal(a.pose, 'stand', 'up again'); assert.equal(a.seat, undefined); near(a.x, 1, 0.12); near(a.z, 1.4, 0.12); assert.equal(await p.evaluate(() => skelOf('A', cur().A).J.anL[1] < 0.2), true);
  await p.evaluate(() => undo()); await p.waitForTimeout(200); assert.equal((await who(p, 'A')).pose, 'sit', 'one step back'); await p.evaluate(() => undo()); assert.equal(await p.evaluate(() => state.set.props.length), 2);
  // over both chairs and on: as before, also the way they faced
  await put({ x: -2, z: 0, face: 30 }); a = await drag([0, 0], [2, 0], [2.9, 1.2]); assert.deepEqual([a.pose, a.face], ['stand', 30]);
  // a telephone call, arms set by hand, and someone set sitting where there is no seat
  await put({ x: -2, z: 0, pose: 'phone' }); a = await drag([0.04, 0]); assert.equal(a.pose, 'phone'); near(a.x, 0.04, 0.1); await put({ x: -2, z: 0, rig: { aL: [90, 0, 0] } }); a = await drag([0, 0]); assert.equal(a.pose, 'stand'); assert.deepEqual(await p.evaluate(() => cur().A.rig.aL), [90, 0, 0]);
  await put({ x: -2, z: 1.5, pose: 'sit' }); a = await drag([-1, 2]); assert.equal(a.pose, 'sit'); near(a.x, -1, 0.12); a = await drag([2, 0]); assert.deepEqual([a.pose, a.face], ['sit', 90]); near(a.x, 2, 0.01);
  // hands set by hand on a seat are there again on the next one
  await p.evaluate(() => { cur().A.rig = { aR: [60, 20, 5], hy: 10 }; changed(true, true); }); a = await drag([1, 1.2], [0, 0]); assert.equal(a.pose, 'sit'); near(a.x, 0, 0.01); assert.deepEqual(await p.evaluate(() => cur().A.rig), { aR: [60, 20, 5], hy: 10 });
  // let go anywhere on a sofa, a bed or an armchair: nobody stands in them, so its nearest free place is taken; a full one leaves them standing. In a bus shelter one can stand
  await p.evaluate(() => { state.set.props = [{ id: 'q0', type: 'armchair', x: 0, z: 0, yaw: 0 }, { id: 'q1', type: 'bed', x: 2.6, z: 0, yaw: 0 }, { id: 'q2', type: 'busstop', x: -2.6, z: 0, yaw: 0 }]; changed(true, true); });
  await put({ x: 0, z: 1.6 }); a = await drag([-0.33, -0.33]); assert.equal(a.pose, 'sit', 'the corner of the armchair'); near(a.x, 0, 0.01); near(a.z, 0.1, 0.01); a = await drag([2.75, -0.85]); assert.equal(a.pose, 'sit', 'the middle of the bed'); near(a.x, 3.1, 0.01); a = await drag([-2.6, 0.4]); assert.equal(a.pose, 'stand', 'waiting for the bus'); near(a.x, -2.6, 0.12);
  await p.evaluate(() => { const b = cur().B; Object.assign(b, { on: true, pose: 'sit' }); sitOn(b, seatsOf(findPiece('q0'))[0]); changed(true, true); }); a = await drag([-0.33, -0.33]); assert.equal(a.pose, 'stand', 'B sits there'); await p.evaluate(() => { cur().B.on = false; state.set.props = [{ id: 'p0', type: 'chair', x: 0, z: 0, yaw: 180 }, { id: 'p1', type: 'chair', x: 2, z: 0, yaw: 90 }]; changed(true, true); }); await put({ x: 2, z: 0, pose: 'sit', face: 90 });
  // walked off with the keys
  await p.evaluate(() => { setMode('3d'); selObj = { id: 'SUBJ_A', kind: 'subj', k: 'A' }; syncBars(); renderWorld(); }); await p.waitForTimeout(700); await p.keyboard.down('w'); await p.waitForTimeout(900); await p.keyboard.up('w'); await p.waitForTimeout(300); a = await who(p, 'A'); assert.equal(a.pose, 'stand'); assert.ok(Math.hypot(a.x, a.z) > 0.1, JSON.stringify(a)); assert.deepEqual(errs, []);
});

test('who sits goes along when the piece is moved, turned, made larger or taken away, in every shot', { timeout: 180_000 }, async () => {
  const { p, errs } = await start({ viewport: { width: 1280, height: 860 } });
  await scene(p, [{ type: 'car', x: 1, z: 3 }, { type: 'chair', x: -2, z: 0 }], { x: 0.5, z: 0.5 }, { x: 0, z: 0.2 });
  await pose(p, 'A', 'drive'); let a = await who(p, 'A'); assert.equal(a.pose, 'drive'); near(a.x, 0.63, 0.01, 'behind the wheel'); near(a.z, 3.02, 0.01); assert.equal(a.face, 0);
  await pose(p, 'B', 'ride'); let b = await who(p, 'B'); near(b.x, 1.37, 0.01, 'beside the driver');
  // a second shot with the same people, whose end has the driver turned to the other seat
  await p.evaluate(() => { addShot(); state.sel = 0; const s = cur(); s.end = endFrom(s); changed(true, true); }); await p.waitForTimeout(200);
  const all = () => p.evaluate(() => state.shots.map(s => [s.A.x, s.A.z, s.A.face]).concat(state.shots.filter(s => s.end).map(s => [s.end.actors.A.x, s.end.actors.A.z, s.end.actors.A.face])));
  assert.equal(new Set((await all()).map(String)).size, 1, 'the same place in both shots and at the end');
  // moved by hand in the top view
  await p.evaluate(() => { openPane(null); setMode('top'); viewer.dist = 26; viewer.tx = 1; viewer.tz = 2; renderWorld(); }); await p.waitForTimeout(700);
  const at = (x, z) => p.evaluate(([x, z]) => { const q = projW(worldV, { x, y: 0, z }), w = $('#world').getBoundingClientRect(); return [w.left + q.x, w.top + q.y]; }, [x, z]);
  await p.mouse.click(...await at(1, 4.6)); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => selObj && selObj.id), 'p0', 'the car is picked'); const p0 = await at(1, 4.6), p1 = await at(3, 4.6); await p.mouse.move(...p0); await p.mouse.down(); for (let i = 1; i <= 8; i++) await p.mouse.move(p0[0] + (p1[0] - p0[0]) * i / 8, p0[1]); await p.mouse.up(); await p.waitForTimeout(300);
  const c = await p.evaluate(() => { const o = findPiece('p0'); return [o.x, o.z]; }); near(c[0], 3, 0.2, 'the car has moved'); for (const q of await all()) { near(q[0], c[0] - 0.37, 0.011, 'the driver went along'); near(q[1], c[1] + 0.02, 0.011); }
  // turned on its page
  await p.evaluate(() => { const o = findPiece('p0'), L = sittersOf(o); o.yaw = 90; seatBack(L); changed(true, true); }); for (const q of await all()) { assert.equal(q[2], 90); near(q[1], c[1] + 0.37, 0.011); }
  // out: beside the door, clear of the car
  await pose(p, 'B', 'stand'); b = await who(p, 'B'); assert.ok(await p.evaluate(() => { const o = findPiece('p0'), d = propDims(o), a = o.yaw * Math.PI / 180, x = cur().B.x - o.x, z = cur().B.z - o.z; return Math.abs(x * Math.cos(a) - z * Math.sin(a)) > d.w / 2 || Math.abs(x * Math.sin(a) + z * Math.cos(a)) > d.d / 2; }), 'clear of the car ' + JSON.stringify(b));
  // the car goes: the driver stands there; undo brings both back
  await p.evaluate(() => { removePiece('p0'); changed(true, true); }); a = await who(p, 'A'); assert.equal(a.pose, 'stand'); assert.equal(await p.evaluate(() => state.shots[1].A.pose), 'stand');
  await p.evaluate(() => undo()); await p.waitForTimeout(300); assert.equal((await who(p, 'A')).pose, 'drive'); assert.ok(await p.evaluate(() => !!findPiece('p0')));
  assert.deepEqual(errs, []);
});

test('someone in a car gets the light that comes through its windows, someone beside it all of the sky', { timeout: 180_000 }, async () => {
  const { p, errs } = await start({ viewport: { width: 1000, height: 700 } });
  await scene(p, [{ type: 'car', x: 0, z: 3 }], { x: 0, z: 0 });
  const r = await p.evaluate(() => { setTod(state.set, 'afternoon'); state.set.sun.wx = 'overcast'; changed(true, true); const out = faceLight(cur()).E; takePose('A', cur().A, 'drive'); changed(true, true); return faceLight(cur()).E / out; });
  assert.ok(r > 0.36 && r < 0.48, 'about 1.3 stops less: ×' + r.toFixed(3));
  // without a car near by the pose is taken where one stands, with a word about it
  await p.evaluate(() => { removePiece('p0'); changed(true, true); }); await pose(p, 'A', 'drive'); assert.match(await p.evaluate(() => $('#toast').textContent), /가까이에 차가 없어요/);
  assert.deepEqual(errs, []);
});
