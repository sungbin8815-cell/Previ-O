// Camera moves: what the end of a move does when the start is changed after the move was chosen.
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const start = async (opts = { viewport: { width: 1280, height: 860 } }, pro = true) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, pro);
  await r.p.evaluate(() => { startSt.off = true; startRender(); glDraw = () => {}; // the numbers are looked at here, not the pictures
    window.t_ = { pick: m => document.querySelector(`#moves [data-move="${m}"]`).click(), change: f => { f(cur()); changed(true, true); }, wait: () => new Promise(r => setTimeout(r, 60)),
      // what of the end is not what the move itself gives for the start as it is now
      odd: () => { const s = cur(), w = autoEnd({ ...s }, s.move) || endFrom(s), e = s.end, out = []; if (!e) return ['no end']; for (const q of ['x', 'y', 'z', 'pan', 'tilt', 'roll']) if (Math.abs(wrap180((w.cam[q] || 0) - (e.cam[q] || 0))) > 0.01) out.push(q); if (Math.abs(w.f - e.f) > 0.05) out.push('f'); if (w.afT !== e.afT) out.push('focus');
        for (const k of Object.keys(w.actors)) for (const q of ['x', 'y', 'z', 'face', 'seat', 'pose']) if ((w.actors[k][q] || 0) !== (e.actors[k][q] || 0) && !(Math.abs((w.actors[k][q] || 0) - (e.actors[k][q] || 0)) < 0.005)) out.push(k + '.' + q); return out; },
      end: () => { const e = cur().end; return { x: e.cam.x, z: e.cam.z, y: e.cam.y, f: e.f, a: [e.actors.A.x, e.actors.A.z, e.actors.A.face, e.actors.A.pose] }; } }; }); return r; };
const near = (a, b, d, m) => assert.ok(Math.abs(a - b) <= d, `${m || ''} ${a} should be ${b} ± ${d}`);

test('a move goes along with its start: people, camera and lens changed after it was chosen', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  const r = await p.evaluate(async () => { const out = {}, T = t_, kit0 = state.kit; if (!cur().B.on) toggleSub('B'); const s0 = JSON.stringify(cur()), { id } = cur(); for (const m of ['dollyin', 'dollyout', 'track', 'arc', 'crane', 'craned', 'zoom', 'zoomout', 'rack', 'pan', 'tilt', 'whip', 'steadi']) { state.kit = kit0; state.shots[state.sel] = { ...JSON.parse(s0), id }; changed(true, true); T.pick(m); await T.wait(); const o = [];
      const step = async (n, f, commit = true) => { f(cur()); commit ? changed(true, true) : changed(false); await T.wait(); const bad = T.odd(); if (bad.length) o.push(n + ': ' + bad.join(' ')); };
      await step('chosen', () => {}); await step('person dragged', s => { s.A.x += 1; s.A.z += 0.4; }, false); await step('posed', s => { s.B.pose = 'phone'; s.B.face = 200; }); await step('camera', s => { s.cam.x += 0.7; s.cam.z -= 0.5; s.cam.y = 1.2; s.cam.pan += 12; s.cam.tilt = -4; }); await step('lens', () => setF(85));
      await step('lens set', () => { state.kit = KITS.find(q => q.type === 'prime' && !q.f.includes(85) && q.f.length > 5).id; fitLenses(state.shots.map(lensesOf), 1); }); undo(); await T.wait(); await step('undone', () => {}); await step('and again', s => { s.A.x -= 0.6; }); out[m] = o; } return out; });
  for (const [m, o] of Object.entries(r)) assert.deepEqual(o, [], m);
  // played: who stands still in the move stands still, and a dolly under another lens does not zoom
  const q = await p.evaluate(async () => { newProject('무빙', 'blank'); renderAll(); t_.pick('dollyin'); await t_.wait(); t_.change(s => { s.A.x += 1; s.A.pose = 'sit'; setF(50); }); const s = cur(), b = shotAt(s, 1); return { a: [s.A.x, s.A.z, s.A.pose], b: [b.A.x, b.A.z, b.A.pose], f: [s.f, b.f], cam: Math.hypot(b.cam.x - s.cam.x, b.cam.z - s.cam.z) }; });
  near(q.a[0], q.b[0], 1e-6); near(q.a[1], q.b[1], 1e-6); assert.equal(q.b[2], 'sit'); near(q.f[0], q.f[1], 1e-6); assert.ok(q.cam > 0.3 && q.cam <= 1.001, String(q.cam)); assert.deepEqual(errs, []);
});

test('what was set by hand at the end stays where it was put', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  const r = await p.evaluate(async () => { const o = {}, T = t_, end = async f => { setKf('end'); renderAll(); await T.wait(); T.change(f); await T.wait(); setKf('start'); renderAll(); await T.wait(); };
    newProject('무빙', 'blank'); renderAll(); T.pick('dollyin'); await T.wait(); await end(s => { s.cam.x += 0.5; s.A.x = 2; s.A.z = 1; s.A.pose = 'kneel'; }); o.set = T.end();
    T.change(s => { s.A.x -= 1; s.cam.z -= 1; s.cam.y = 1.1; setF(85); }); await T.wait(); o.after = T.end();
    // the start taken right over the marks of the end does not stick to them
    T.change(s => { s.A.x = 2; s.A.z = 1; s.cam.x = o.set.x; s.cam.z = o.set.z; }); await T.wait(); T.change(s => { s.A.x = 0; s.A.z = 0; s.cam.x -= 1; }); await T.wait(); o.over = T.end();
    // another move keeps the walk and gives the camera a path of its own
    T.pick('track'); await T.wait(); o.track = [T.end().a, T.odd().filter(k => !k.startsWith('A.'))]; T.pick('static'); await T.wait(); o.still = [T.end().a, T.odd().filter(k => !k.startsWith('A.'))];
    // the two metres a steadicam's person walks by itself are not carried into the next move
    newProject('무빙', 'blank'); renderAll(); T.pick('steadi'); await T.wait(); o.walk = Math.hypot(T.end().a[0] - cur().A.x, T.end().a[1] - cur().A.z); T.pick('dollyin'); await T.wait(); o.then = T.odd(); T.pick('steadi'); await T.wait(); T.pick('static'); await T.wait(); o.none = cur().end;
    // turned round only: the place goes along, the turn stays
    document.querySelector('#kfAdd').click(); await T.wait(); T.change(s => { s.A.face = 90; }); await T.wait(); setKf('start'); renderAll(); await T.wait(); T.change(s => { s.A.x += 1; s.A.face = 10; }); await T.wait(); o.turned = [T.end().a, [cur().A.x, cur().A.z]]; return o; });
  near(r.after.x, r.set.x, 1e-6); near(r.after.z, r.set.z, 1e-6); assert.deepEqual(r.after.a, r.set.a); assert.equal(r.after.y, 1.1, 'no boom was asked for'); assert.equal(r.after.f, 85, 'nor a zoom'); assert.deepEqual([r.over.x, r.over.z, r.over.a], [r.set.x, r.set.z, r.set.a]);
  assert.deepEqual(r.track, [r.set.a, []]); assert.deepEqual(r.still, [r.set.a, []]); near(r.walk, 2, 0.01); assert.deepEqual(r.then, []); assert.equal(r.none, null); assert.deepEqual([r.turned[0][0], r.turned[0][1]], r.turned[1]); assert.equal(r.turned[0][2], 90); assert.deepEqual(errs, []);
});

test('a zoom set by hand is put on the lens set too, and pictures drawn for the list leave the end being edited alone', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  const r = await p.evaluate(async () => { const o = {}, T = t_; newProject('무빙', 'blank'); renderAll(); state.kit = 'free'; setF(33); T.pick('dollyin'); await T.wait(); setKf('end'); renderAll(); await T.wait(); T.change(() => setF(61)); await T.wait(); o.hand = [cur().end.f, cur().f];
    const k = KITS.find(q => q.type === 'prime' && !q.f.includes(33) && !q.f.includes(61) && q.f.length > 5); state.kit = k.id; fitLenses(state.shots.map(lensesOf), 1); changed(true, true); await T.wait(); o.fits = [cur().end.f, cur().f].map(f => k.f.includes(f)); o.apart = cur().f > cur().end.f;
    // an older project without a picture stands in the list
    const was = JSON.stringify([kf, cur().cam, cur().f, cur().end]), old = JSON.parse(canon(() => JSON.stringify(state))); await store.put('old_1', old, { id: 'old_1', title: '옛 장면', t: Date.now(), n: 1 }); document.querySelector('#startScreen').hidden = false; await fillThumbs(); document.querySelector('#startScreen').hidden = true;
    o.same = JSON.stringify([kf, cur().cam, cur().f, cur().end]) === was; o.drawn = !!(projects().find(q => q.id === 'old_1') || {}).thumb; return o; });
  near(r.hand[0], 33, 0.1); near(r.hand[1], 61, 0.1); assert.deepEqual(r.fits, [true, true]); assert.equal(r.apart, true, 'still a zoom in'); assert.equal(r.drawn, true); assert.equal(r.same, true); assert.deepEqual(errs, []);
});

test('the far end of a move is named in words, the one where nobody stands now', { timeout: 120_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close());
  await blank(p);
  const said = await p.evaluate(() => { glDraw = () => {}; startSt.off = true; startSave(); startRender(); const was = CanvasRenderingContext2D.prototype.fillText; let L = []; CanvasRenderingContext2D.prototype.fillText = function (t, ...a) { L.push(String(t)); return was.call(this, t, ...a); };
    const s = cur(), look = () => { L = []; renderWorld(); flushWorld(); return L.filter(t => ['시작', '끝', 'S', 'E'].includes(t)); }, out = {};
    s.move = 'dollyout'; s.end = autoEnd(s, 'dollyout'); changed(true, true); out.start = look(); setKf('end'); out.end = look(); setKf('start'); out.again = look(); CanvasRenderingContext2D.prototype.fillText = was; return out; });
  assert.deepEqual(said, { start: ['끝'], end: ['시작'], again: ['끝'] }); assert.deepEqual(errs, []);
});
