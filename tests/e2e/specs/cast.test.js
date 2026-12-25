const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');

test('every age and gender renders without errors', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close());
  await blank(p);
  for (const [who, age] of [['f', 'child'], ['m', 'teen'], ['f', 'senior'], ['m', 'mid']]) { await p.evaluate(([who, age]) => { const c = castOf('A'); c.who = who; c.age = age; changed(true, true); setMode('3d'); }, [who, age]); await p.waitForTimeout(2500); }
  assert.deepEqual(errs, []);
});

test('C starts as a person; any person can be turned into a dog and back from 종류', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close());
  await blank(p);
  assert.deepEqual(await p.evaluate(() => [castOf('C').who, castType('C')]), ['m', '성인 남성']);
  await p.evaluate(() => { cur().C.on = true; castK = 'C'; openPane('person'); changed(true, true); syncCast(); }); await p.waitForTimeout(400);
  await p.click('#castList [data-who="dog"]'); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [castOf('C').who, !!document.querySelector('#castList [data-dsize]')]), ['dog', true]);
  await p.click('#castList [data-who="f"]'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => castOf('C').who), 'f');
  assert.deepEqual(errs, []);
});

test('who joins the shot stands beside A in the picture, clear of the furniture, and is the one chosen on both tabs and in the 3D', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close());
  await blank(p); await p.evaluate(() => { glDraw = () => {}; startSt.off = true; startSave(); startRender(); });
  // in rooms of every size and with the camera at every side of A: in the frame, not before or behind A, with floor under the feet
  for (const key of ['set:living', 'set:bedroom', 'set:hospital', 'set:bathroom', 'set:office', 'set:stage', 'blank', 'mv']) {
    const r = await p.evaluate(key => { newProject('t', key); const s = cur(); for (const k of ['B', 'C']) if (s[k] && s[k].on) toggleSub(k); toggleSub('B'); toggleSub('C');
      const V = shotBasis(s), hf = optics(s).hf / 2, see = q => { const x = q.x - s.cam.x, z = q.z - s.cam.z; return Math.atan2(x * V.rh.x + z * V.rh.z, x * V.fh.x + z * V.fh.z); }, wide = q => Math.atan2(0.2, Math.hypot(q.x - s.cam.x, q.z - s.cam.z));
      const L = ['A', 'B', 'C'].map(k => s[k]), rm = roomInfo(), pairs = [[0, 1], [0, 2], [1, 2]];
      return { seen: L.every(q => Math.abs(see(q)) < hf), apart: pairs.every(([i, j]) => Math.hypot(L[i].x - L[j].x, L[i].z - L[j].z) > 0.55 && Math.abs(see(L[i]) - see(L[j])) > wide(L[i]) + wide(L[j])),
        free: L.slice(1).every(q => (!rm || (q.x > rm.x0 + 0.25 && q.x < rm.x1 - 0.25 && q.z > rm.z0 + 0.25 && q.z < rm.z1 - 0.25)) && !setBoxes().some(o => { if (o.cy + o.hy < (q.y || 0) + 0.12 || o.cy - o.hy > (q.y || 0) + 1.6) return false; const l = toBox(o, q); return Math.abs(l.x) < o.hx + 0.15 && Math.abs(l.z) < o.hz + 0.15; })),
        facing: Math.abs(wrap180(Math.atan2(s.A.x - s.B.x, s.A.z - s.B.z) / DEG - s.B.face)) < 1, now: [selObj && selObj.k, castK, poseK] }; }, key);
    assert.deepEqual(r, { seen: true, apart: true, free: true, facing: true, now: ['C', 'C', 'C'] }, key); }
  // the tabs and the 3D speak of the same person
  await p.evaluate(() => { newProject('t', 'set:cafe'); openPane('person'); paneTab('person', 'cast'); }); await p.waitForTimeout(400);
  const now = () => p.evaluate(() => [selObj && selObj.k, document.querySelector('#castList [aria-pressed="true"][data-ck]').dataset.ck, (document.querySelector('#poseBody [aria-pressed="true"][data-pk]') || { dataset: {} }).dataset.pk]);
  await p.evaluate(() => document.querySelector('#castList [data-ck="B"]').click()); await p.waitForTimeout(200); assert.deepEqual(await now(), ['B', 'B', 'B']);
  await p.evaluate(() => { paneTab('person', 'pose'); document.querySelector('#poseBody [data-pk="A"]').click(); }); await p.waitForTimeout(200); assert.deepEqual(await now(), ['A', 'A', 'A']);
  await p.evaluate(() => { paneTab('person', 'cast'); document.querySelector('#castList [data-ck="C"]').click(); }); await p.waitForTimeout(200); assert.deepEqual((await now()).slice(0, 2), [null, 'C'], 'C is not in the shot: nobody is picked in the 3D');
  // B leaves the chair and comes back to it; when somebody took the chair, B stands beside
  const was = await p.evaluate(() => ({ x: cur().B.x, z: cur().B.z, pose: cur().B.pose })); assert.equal(was.pose, 'sit');
  await p.evaluate(() => { toggleSub('B'); toggleSub('B'); }); assert.deepEqual(await p.evaluate(() => ({ x: cur().B.x, z: cur().B.z, pose: cur().B.pose })), was);
  assert.deepEqual(await p.evaluate(() => { toggleSub('B'); toggleSub('C'); const s = cur(); setPose(s.C, 'sit'); sitOn(s.C, seatFor(s, 'C', 'sit', s.B.x, s.B.z, 0.3)); toggleSub('B'); return [s.B.pose || 'stand', Math.hypot(s.B.x - s.C.x, s.B.z - s.C.z) > 0.55, s.B.seat === undefined]; }), ['stand', true, true]);
  assert.deepEqual(errs, []);
});
