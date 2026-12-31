// The picture itself: light, shadow, glass, sky and scenery drawn the way they behave on a set.
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const { pic } = require('../lib/pic');
const start = async (pro = true, o = { viewport: { width: 900, height: 640 } }) => { const r = await open(o); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { startSt.off = true; startRender(); }); await pic(r.p); await r.p.waitForTimeout(800); return r; };
const near = (a, b, d, m) => assert.ok(Math.abs(a - b) <= d, `${m || ''} ${a} ≈ ${b} ±${d}`);

test('a bulb over a table: the floor under the table is in its shadow, and so is what stands behind a person', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  const r = await p.evaluate(async () => { state.set.room = { py: 8, h: 2.6, fin: 'dark' }; state.set.bg = 'none'; state.set.sun.on = false; state.set.env = 'studio'; state.set.props = [{ id: 't1', type: 'table', x: 0, z: 0, yaw: 0, fin: 'white' }]; const s = cur(); s.A.x = 1.6; s.A.z = 1.6; s.B && (s.B.on = false);
    s.lights = [{ id: 'l1', fx: 'bulb100', x: 0, y: 2.2, z: 0, dim: 1 }]; propDirty(); changed(true); T.look({ x: 0, y: 0.35, z: -2.3 }, { x: 0, y: 0.05, z: 0 }, 24); fitExposure(s); renderAll(); await T.wait(900);
    const bulb = () => gl.lights.find(l => l.isPointLight), on = T.shot(), cast = bulb().castShadow; bulb().castShadow = false; gl.R.shadowMap.needsUpdate = true; const off = T.shot(); bulb().castShadow = true; gl.R.shadowMap.needsUpdate = true;
    const under = [0.42, 0.52, 0.58, 0.6]; return { cast, on: T.lum(on, ...under), off: T.lum(off, ...under), size: gl.R.capabilities.maxTextures }; });
  assert.equal(r.cast, true); assert.ok(r.on < r.off * 0.78, /* what the white ceiling just over the bulb hands back reaches a third of the way in here: a path-traced room gives .34 of the open floor's light, .61 to .75 on the screen */ `under the table ${r.on.toFixed(0)}, without its shadow ${r.off.toFixed(0)}`); assert.deepEqual(errs, []);
});

test('a large soft source from the side leaves no stripes on a paper backdrop', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  const r = await p.evaluate(async () => { newProject('광고', 'ad'); await T.wait(1500); const d = T.shot(state.shots[2], 960, 540), W = 960, row = y => Array.from({ length: 200 }, (_, i) => { const k = (y * W + 700 + i) * 4; return 0.3 * d.data[k] + 0.59 * d.data[k + 1] + 0.11 * d.data[k + 2]; });
    // what is left of a row after its own slow change: a stripe pattern would stay
    const rough = v => { let m = 0; for (let i = 8; i < v.length - 8; i++) { let a = 0; for (let j = -8; j <= 8; j++) a += v[i + j]; m += Math.abs(v[i] - a / 17); } return m / (v.length - 16); }; return [150, 200, 250].map(y => +rough(row(y)).toFixed(2)); });
  assert.ok(r.every(v => v < 0.8), r.join()); assert.deepEqual(errs, []);
});

test('shadows drawn on demand are the ones a fresh drawing gives, whatever moved', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  const r = await p.evaluate(async () => { newProject('카페', 'set:cafe'); await T.wait(2500); const o = {}, s = cur(), both = k => { const a = T.shot(), w = T.world(); gl.R.shadowMap.needsUpdate = true; const b = T.shot(); gl.R.shadowMap.needsUpdate = true; o[k] = T.diff(a, b) + T.diff(w, T.world()); };
    both('start'); s.A.x += 0.4; both('person'); const L = shotLights(s)[0]; L.x += 0.8; both('light'); L.dim = 0.4; both('dimmer'); state.set.props[0].x += 0.5; both('furniture'); setTod(state.set, 'golden'); both('sun'); s.cam.x += 0.5; both('camera'); return o; });
  assert.deepEqual(r, { start: 0, person: 0, light: 0, dimmer: 0, furniture: 0, sun: 0, camera: 0 }); assert.deepEqual(errs, []);
});

test('the trees of every backdrop keep their leaves, in front of a house too, and so do the ones set down by hand', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  const r = await p.evaluate(async () => { const o = {}; for (const [bg, least] of [['street', 0.08], ['city', 0.06], ['forest', 0.4], ['mountain', 0.25]]) { state.set.bg = bg; propDirty(); renderAll(); await T.wait(1500); const s = cur(); s.cam.y = 1.6; s.cam.tilt = 6; await T.scenery(); const d = T.shot(); let n = 0;
    for (let i = 0; i < d.data.length; i += 4) if (d.data[i + 1] > d.data[i] + 6 && d.data[i + 1] > d.data[i + 2] + 10) n++; n /= 320 * 180; if (n < least) o[bg] = +n.toFixed(3); }
    // a tree of one's own, on a plain stage: its crown is green, nothing of it is white
    state.set.bg = 'none'; state.set.sun.on = false; state.set.env = 'overcast'; for (const type of ['tree', 'pine', 'bush']) { state.set.props = [{ id: 'q1', type, x: 7, z: 6, yaw: 0 }]; propDirty(); changed(true, true); T.look({ x: 7, y: 1.6, z: 0 }, { x: 7, y: type === 'bush' ? 0.5 : 2.6, z: 6 }, type === 'bush' ? 50 : 24); fitExposure(cur()); renderAll(); await T.wait(900); await T.scenery();
      const bare = (() => { state.set.props = []; propDirty(); flushWorld(); return T.shot(); })(); state.set.props = [{ id: 'q1', type, x: 7, z: 6, yaw: 0 }]; propDirty(); flushWorld(); await T.wait(300); const d = T.shot(); let on = 0, green = 0, white = 0;
      for (let i = 0; i < d.data.length; i += 4) { const [r, g, b] = d.data.slice(i, i + 3); if (Math.abs(r - bare.data[i]) + Math.abs(g - bare.data[i + 1]) + Math.abs(b - bare.data[i + 2]) < 24) continue; const shade = Math.max(r, g, b) - Math.min(r, g, b) < 14 && g < bare.data[i + 1]; if (shade) continue; /* the floor, darker under it */ on++; if (g > r + 4 && g > b + 4) green++; if (Math.min(r, g, b) > 150 && Math.max(r, g, b) - Math.min(r, g, b) < 14) white++; }
      if (on < 900 || green / on < 0.5 || white / on > 0.05) o[type] = [on, +(green / on).toFixed(2), +(white / on).toFixed(2)]; } return o; });
  assert.deepEqual(r, {}, 'share of green in the picture'); assert.deepEqual(errs, []);
});

test('no sun in a room without a window; the wall taken away for the 3D view still blocks the light', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  const r = await p.evaluate(async () => { state.set.room = { py: 10, h: 2.6, fin: 'white' }; state.set.props = []; state.set.sun = { on: true, month: 6, hour: 15, north: 0, wx: 'clear' }; const s = cur(); s.lights = [{ id: 'l1', fx: 'china', x: 0, y: 2, z: 0.6, dim: 0.5 }]; s.A.x = 0; s.A.z = 0.5; T.look({ x: 0, y: 1.5, z: -2.2 }, { x: 0, y: 0.8, z: 1 }, 18); propDirty(); changed(true); fitExposure(s); setMode('3d'); renderAll(); await T.wait(700);
    const shot = () => T.shot(), day = shot(), wDay = T.world(); state.set.sun.on = false; const dark = shot(), wDark = T.world(); return { shot: T.diff(day, dark), rooms: Math.abs(T.lum(wDay, 0.4, 0.45, 0.6, 0.6) - T.lum(wDark, 0.4, 0.45, 0.6, 0.6)) }; });
  assert.ok(r.shot < 60, `${r.shot} pixels of a closed room change with the sun`); assert.ok(r.rooms < 6, `the opened room changes by ${r.rooms}`); assert.deepEqual(errs, []);
});

test('a window: clear glass, darker outside than in at night, brighter than the room by day', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(false);
  const r = await p.evaluate(async () => { const o = {}; newProject('거실', 'set:living'); await T.wait(2200); const w = state.set.props.find(x => /win/.test(x.type)), s = cur(), n = { x: -Math.sin((w.yaw || 0) * DEG), z: Math.cos((w.yaw || 0) * DEG) }; // stand in the room and look at the window
    const c = { x: 0, z: 0 }, d = Math.hypot(w.x, w.z) || 1, at = { x: w.x * (1 - 1.8 / d), z: w.z * (1 - 1.8 / d) }; s.A.x = c.x + 2.0 * Math.sign(-w.x || 1); s.A.z = at.z; T.look({ ...at, y: 1.5 }, { x: w.x, y: 1.5, z: w.z }, 35);
    for (const t of ['noon', 'night']) { document.querySelector(`#todSeg [data-tod="${t}"]`).click(); await T.wait(900); const s2 = cur(), sh = T.shot(s2, 480, 270); o[t] = { pane: T.lum(sh, 0.44, 0.3, 0.48, 0.42), wall: T.lum(sh, 0.02, 0.2, 0.1, 0.5) }; }
    const g = gl.mats.glass; o.glass = !!g && g.transparent && g.opacity <= 0.3; return o; });
  assert.equal(r.glass, true); assert.ok(r.noon.pane > r.noon.wall + 10, `by day the window ${r.noon.pane.toFixed(0)}, the wall ${r.noon.wall.toFixed(0)}`); assert.ok(r.night.pane < r.night.wall - 20, `at night the window ${r.night.pane.toFixed(0)}, the wall ${r.night.wall.toFixed(0)}`); assert.deepEqual(errs, []);
});

test('outdoors after a room the sky is there again; the 3D view sets a room on a dark stage, the lens does not', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  const r = await p.evaluate(async () => { newProject('거실', 'set:living'); await T.wait(1500); setMode('3d'); viewer.dist *= 2.4; const room = T.lum(T.world(), 0.02, 0.02, 0.12, 0.12); /* from far enough to see past the room */ newProject('공원', 'set:park'); await T.wait(2000); const s = cur(); s.cam.tilt = 14; return { room, sky: T.lum(T.shot(s), 0.05, 0.02, 0.95, 0.12) }; });
  assert.ok(r.room < 40, `round a room ${r.room}`); assert.ok(r.sky > 60, `the sky through the lens ${r.sky}`); /* the deep blue across from the sun is about a stop darker than middle grey */ assert.deepEqual(errs, []);
});

test('간편: a night outdoors stays dark until a lamp stands there; a new time of day starts from a normal exposure and base ISO', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(false);
  const r = await p.evaluate(async () => { const o = {}, tod = async t => { document.querySelector(`#todSeg [data-tod="${t}"]`).click(); await T.wait(500); }, ev = () => +faceLight(cur()).ev.toFixed(2); newProject('공원', 'set:park'); await T.wait(1200); await tod('night'); o.night = ev(); o.wb = cur().wb;
    const s = cur(), k = afKey(s), l = { id: mkId(), fx: 'cob300', x: s[k].x + 1.6, y: 2.6, z: s[k].z - 1.8, dim: 1 }; aimLight(l, s, k); s.lights.push(l); changed(true, true); await T.wait(500); o.lamp = ev(); await tod('noon'); o.noon = ev(); o.iso = cur().iso; o.base = isoInfo().native[0] || 800; o.wbDay = cur().wb || 5600; return o; });
  near(r.night, -2.5, 0.4, 'night'); near(r.lamp, 0, 0.4, 'with a lamp'); near(r.noon, 0, 0.4, 'noon'); assert.equal(r.iso, r.base); assert.deepEqual([r.wb, r.wbDay], [3400, 5600]); assert.deepEqual(errs, []);
});

// one set: ND / T / ISO / the face in stops / does the chosen support hold the shot
const OPEN_SET = `async k => { newProject(null, 'set:' + k); await T.wait(350); const s = cur(), e = shotRig(s); return [s.nd, s.N, s.iso, +faceLight(s).ev.toFixed(1), !!(e && e.ok)].join('/'); }`;
for (const part of [0, 1, 2]) test(`every ready-made set opens with a support that can hold the shot and the face exposed (${part + 1} of 3)`, { timeout: 180_000 }, async () => {
  const { p, errs } = await start(false, { viewport: { width: 390, height: 664 } });
  const r = await p.evaluate(`(async () => { const one = ${OPEN_SET}, o = {}; for (const [i, x] of SET_PRESETS.entries()) if (i % 3 === ${part}) o[x.k] = await one(x.k); return o; })()`);
  assert.ok(Object.keys(r).length >= 5, JSON.stringify(r)); for (const [k, v] of Object.entries(r)) { const [, , , ev, ok] = v.split('/'); assert.equal(ok, 'true', `${k}: no support fits`); near(+ev, 0, 0.35, k); } assert.deepEqual(errs, []);
});

test('a set opens the same whatever was open before it', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(false, { viewport: { width: 390, height: 664 } });
  const r = await p.evaluate(`(async () => { const one = ${OPEN_SET}, ks = ['living', 'street', 'studio', 'stage', 'rooftop'], a = {}, z = {}; for (const k of ks) a[k] = await one(k); for (const k of [...ks].reverse()) z[k] = await one(k); return ks.filter(k => a[k] !== z[k]).map(k => k + ' ' + a[k] + ' → ' + z[k]); })()`);
  assert.deepEqual(r, []); assert.deepEqual(errs, []);
});

test('people take and throw shadows with every part of their body', { timeout: 120_000 }, async () => {
  const { p } = await start();
  const r = await p.evaluate(() => { const o = { n: 0, take: 0, cast: 0 }; gl.parts.figs.traverse(m => { if (!m.isMesh) return; m.geometry.computeBoundingSphere(); if (m.geometry.boundingSphere.radius < 0.06) return; o.n++; if (m.receiveShadow) o.take++; if (m.castShadow) o.cast++; }); return o; });
  assert.ok(r.n > 0); assert.equal(r.take, r.n); assert.equal(r.cast, r.n);
});

test('the ready-made scenes: every shot of the advert and the music video shows its face within half a stop, on a dark stage too', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(true);
  const r = await p.evaluate(async () => { const o = {}; for (const k of ['ad', 'mv']) { newProject(null, k); await T.wait(1200); o[k] = state.shots.map(s => +faceLight(s).ev.toFixed(2)); } return o; });
  for (const [k, v] of Object.entries(r)) { assert.ok(v.length >= 3, k); v.forEach((ev, i) => near(ev, 0, 0.5, `${k} ${i + 1}`)); } assert.deepEqual(errs, []);
});

test('opening a set asks for all the shaders of a picture before anything of it is drawn, and models share theirs with the app\'s own pieces', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(false, { device: 'iPhone 13' });
  const r = await p.evaluate(async () => { const C = gl.R.getContext(), log = [], own = ['linkProgram', 'drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced'], D = glDraw, seen = [];
    for (const k of own) { const f = C[k]; C[k] = function (...a) { log.push(k === 'linkProgram' ? 'L' : 'd'); return f.apply(this, a); }; }
    glDraw = (kind, ...a) => { log.length = 0; const v = D(kind, ...a), s = log.join(''), n = s.split('L').length - 1; if (n) seen.push({ kind, n, late: s.slice(s.indexOf('d')).split('L').length - 1 }); return v; };
    newProject('카페', 'set:cafe'); setMode('3d'); renderAll(); for (let i = 0; i < 80 && (state.set.props.some(o => (propSrc[o.type] || {}).state === 'loading') || lateT); i++) await T.wait(250); await T.wait(1500);
    glDraw = D; for (const k of own) delete C[k]; const four = new Set(); gl.scene.traverse(o => { const c = o.geometry && o.geometry.attributes.color; if (c && c.itemSize === 4) for (const m of [].concat(o.material)) if (m.name) four.add(m.name); }); return { seen, four: [...four] }; });
  const all = r.seen.reduce((v, q) => v + q.n, 0); assert.ok(all && all <= 14, JSON.stringify(r.seen)); for (const q of r.seen) assert.ok(q.late <= 1, JSON.stringify(r.seen)); // only the shadows' own one comes as they are drawn
  assert.deepEqual(r.four, []); assert.deepEqual(errs, []);
});
test('behind the start screens nothing is drawn at its real size, but the shaders of a scene with lamps are ready; the first lamp of an empty scene makes none of them anew', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await p.waitForFunction(() => typeof gl === 'object' && gl && gl.R && gl.R.info.programs.length > 8 && envA, null, { timeout: 60_000 }); await p.waitForTimeout(1200);
  const a = await p.evaluate(() => ({ home: !$('#startScreen').hidden, drawn: Object.keys(gl.rts).filter(k => k !== 'warm'), keys: gl.R.info.programs.map(q => q.cacheKey), lamps: gl.parts.fix.children.filter(c => c.isLight).length })); assert.equal(a.home, true); assert.deepEqual(a.drawn, []); assert.equal(a.lamps, 20);
  await blank(p, false); await p.evaluate(() => { startSt.off = true; startRender(); }); await p.waitForTimeout(1500);
  const r = await p.evaluate(() => { const C = gl.R.getContext(), link = C.linkProgram, drawn = Object.keys(gl.rts), before = gl.R.info.programs.map(q => q.cacheKey), lit = shotLights().length; let n = 0; C.linkProgram = function (q) { n++; return link.call(this, q); };
    shotLights().push({ id: 'w1', fx: FIXTURES.find(f => !f.gobo && f.beam && f.beam[0] < 60).id, x: 1, y: 2.2, z: 1, track: null, dim: 60, pan: 0, tilt: -20 }); changed(true); renderAll(); flushWorld(); delete C.linkProgram; return { lit, drawn, before, now: gl.R.info.programs.map(q => q.cacheKey), n }; });
  assert.ok(r.drawn.includes('world') && r.drawn.includes('shotpip'), r.drawn.join()); assert.equal(r.lit, 0); const kept = a.keys.filter(k => r.before.includes(k)).length; assert.ok(kept >= a.keys.length - 3, `${kept} of ${a.keys.length} made behind the start screen are used`);
  assert.ok(r.n <= 5, `${r.n} new for the lamp itself`); assert.deepEqual(r.before.filter(k => !r.now.includes(k)), []); assert.deepEqual(errs, []);
});
test('a place chosen on the first visit: the lit shaders of a furnished room are there already', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await p.waitForFunction(() => typeof gl === 'object' && gl && gl.R && gl.R.info.programs.length > 8 && envA && gl.mats.glass.envMap, null, { timeout: 60_000 }); await pic(p); await p.waitForTimeout(1500);
  const r = await p.evaluate(async () => { const lit = () => gl.R.info.programs.map(q => q.cacheKey).filter(k => k.startsWith('physical')), was = lit(); newProject('카페', 'set:cafe'); renderAll();
    for (let i = 0; i < 80 && (state.set.props.some(o => (propSrc[o.type] || {}).state === 'loading') || lateT); i++) await T.wait(250); await T.wait(1500); return { was: was.length, anew: lit().filter(k => !was.includes(k)).map(k => k.slice(-80)) }; });
  assert.ok(r.was >= 8, String(r.was)); assert.deepEqual(r.anew, []); assert.deepEqual(errs, []);
});
test('the sun switched on and off and lamps added, dimmed or taken away make no shader anew: the picture does not stop', { timeout: 240_000 }, async () => {
  const { p, errs } = await start(false, { device: 'iPhone 13' });
  const r = await p.evaluate(async () => { newProject('카페', 'set:cafe'); for (let i = 0; i < 80 && (state.set.props.some(o => (propSrc[o.type] || {}).state === 'loading') || lateT); i++) await T.wait(250); await T.wait(1500);
    const draw = () => { changed(true); renderAll(); flushWorld(); }, lamp = (id, fx, x) => shotLights().push({ id, fx, x, y: 2.2, z: 1, track: null, dim: 60, pan: 0, tilt: -20 }), spot = FIXTURES.find(f => !f.gobo && f.beam && f.beam[0] < 60).id, round = FIXTURES.find(f => f.beam && f.beam[0] >= 360).id;
    lamp('w1', spot, 1); lamp('w2', round, -1); draw(); // the housings themselves may bring a finish of their own the first time
    const C = gl.R.getContext(), link = C.linkProgram, o = {}; let n = 0; C.linkProgram = function (q) { n++; return link.call(this, q); }; const step = (k, f) => { n = 0; f(); draw(); o[k] = n; };
    step('sun', () => { state.set.sun.on = !state.set.sun.on; }); step('sun back', () => { state.set.sun.on = !state.set.sun.on; }); step('night', () => setTod(state.set, 'night')); step('spot', () => lamp('w3', spot, 1.4)); step('two more', () => { lamp('w4', spot, -1.6); lamp('w5', round, 0.4); }); step('dimmed out', () => { shotLights().find(l => l.id === 'w3').dim = 0; }); step('gone', () => { const L = shotLights(); while (L.length > 1) L.pop(); });
    // what is tried and put back does not stop it a second time either
    const S = state.set, room = S.room, props = S.props, back = {}, twice = (k, f, g) => { f(); propDirty(); draw(); step(k, () => { g(); propDirty(); }); back[k] = o[k]; delete o[k]; };
    twice('walls', () => { S.room = { ...room, fin: 'brickred' }; }, () => { S.room = room; }); twice('room', () => { S.room = null; }, () => { S.room = room; }); twice('pieces', () => { S.props = []; }, () => { S.props = props; });
    delete C.linkProgram; o.back = back; return { o, spots: gl.parts.fix.children.filter(c => c.isSpotLight).length, bulbs: gl.parts.fix.children.filter(c => c.isPointLight).length, dark: gl.parts.fix.children.filter(c => c.isLight && !c.intensity).length, lit: gl.lights.length }; });
  assert.deepEqual(r.o, { sun: 0, 'sun back': 0, night: 0, spot: 0, 'two more': 0, 'dimmed out': 0, gone: 0, back: { walls: 0, room: 0, pieces: 0 } }); assert.equal(r.spots, 11); assert.equal(r.bulbs, 9); assert.equal(r.dark + r.lit, 20); assert.deepEqual(errs, []);
});

test('behind the start screens the first scene is got ready piece by piece: nothing is drawn at its real size, the page never stands still, and what opens first has been drawn before', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close());
  await p.waitForFunction(() => typeof gl !== 'undefined' && gl && gl.warm && gl.warm.whole && !gl.warm.sync && !gl.warm.list.size, null, { timeout: 120_000, polling: 250 });
  const a = await p.evaluate(() => ({ start: $('#startScreen').hidden, rts: Object.keys(gl.rts), kinds: gl.warm.done.size, tod: envNow().sky > 0 && state.set.sun.hour, layers: [gl.cam.layers.mask, ...(() => { let n = 0; gl.scene.traverse(o => { if (!o.isLight && o.layers.mask !== 1) n++; }); return [n]; })()], common: gl.common.every(o => !o.parent) }));
  assert.equal(a.start, false); assert.deepEqual(a.rts, ['warm'], 'only the picture of a few dots'); assert.ok(a.kinds > 8, a.kinds + ' kinds'); assert.deepEqual(a.layers, [1, 0], 'everything is on its own layer again'); assert.equal(a.common, true);
  // a new project opens with the very scene that stood there: every kind of thing in it has been drawn, its sky has come
  const r = await p.evaluate(async () => { const was = new Set(gl.warm.done), n = gl.R.info.programs.length, hour = state.set.sun.hour; newProject(null, 'blank'); await new Promise(r => setTimeout(r, 1500)); const left = new Set(); gl.scene.traverseVisible(o => { if (!o.material || o.isLight) return; const m = [].concat(o.material)[0], P = gl.R.properties.get(m).currentProgram; if (P && !was.has(drawKind(o, m, P))) left.add(o.type + ' ' + (m.name || m.type) + ' ' + drawKind(o, m, P)); }); return { left: [...left], more: gl.R.info.programs.length - n, same: hour === state.set.sun.hour, stopped: gl.warm.list.size }; });
  assert.deepEqual(r, { left: [], more: 0, same: true, stopped: 0 }); assert.deepEqual(errs, []);
});
