// 세트 짓기: the pieces and their data, heights, openings, drawn walls, finishes, light in sets of one's own, lamps, drawings on paper, old and damaged projects
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const ROOT = path.resolve(__dirname, '../../..'), PC = { viewport: { width: 1280, height: 860 } };
const start = async (opts = PC, pro = true) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { startSt.off = true; startSave(); startRender(); }); return r; };
const near = (a, b, d, m) => assert.ok(Math.abs(a - b) <= d, `${m || ''} ${a} should be ${b} ± ${d}`);
// the set's pieces, put there as a project would hold them
const props = (p, list, room = null) => p.evaluate(([list, room]) => { state.set.props = list.map((o, i) => ({ id: 'p' + i, x: 0, z: 0, yaw: 0, ...o })); state.set.room = room; normalizeState(); changed(true, true); }, [list, room]);
const at = (p, x, z, y = 0) => p.evaluate(([x, y, z]) => { const q = projW(worldV, { x, y, z }), w = $('#world').getBoundingClientRect(); return { x: w.left + q.x, y: w.top + q.y }; }, [x, y, z]);
const press = async (p, x, z, y = 0) => { const q = await at(p, x, z, y); await p.mouse.move(q.x, q.y); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(150); };

test('every piece, finish and sky has its files, its name and one place in the catalogue', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  const d = await p.evaluate(() => ({ glb: [...PROP_GLB], types: Object.keys(PROPS).filter(k => !PROPS[k].free), groups: PROP_GROUPS.flatMap(g => g[1]), en: Object.keys(EN_PROP), surf: Object.entries(SURFS).filter(([, S]) => S.m).map(([k, S]) => [S.pic || k, k, !!S.gl]), sky: [...Object.values(ENV_SKY).flat().map(q => q[0]), 'e-4', 'e-4c', 'overcast', 'night'], lamps: Object.keys(PROPS).filter(k => PROPS[k].lamp && PROPS[k].lamp.lm) }));
  const has = f => fs.existsSync(path.join(ROOT, f)); assert.ok(d.types.length > 440, `${d.types.length} pieces`);
  assert.deepEqual(d.glb.filter(k => !has(`props/${k}.glb`)), [], 'models'); assert.deepEqual(d.types.filter(k => !has(`props/thumbs/${k}.webp`)), [], 'pictures'); assert.deepEqual(d.types.filter(k => !d.en.includes(k)), [], 'English names');
  assert.deepEqual(d.types.filter(k => d.groups.filter(q => q === k).length !== 1), [], 'each in one group');
  assert.deepEqual(d.surf.flatMap(([f, k, gl]) => [`surf/${f}.webp`, `surf/${f}_n.jpg`, `surf/t/${k}.webp`, ...(gl ? [`surf/${f}_r.jpg`] : [])]).filter(f => !has(f)), [], 'finishes');
  const sky = JSON.parse(fs.readFileSync(path.join(ROOT, 'env/sky.json'))); assert.deepEqual([...new Set(d.sky)].filter(k => !sky[k] || !has(`env/sky_${k}.jpg`)), [], 'skies'); assert.ok(d.lamps.length > 40, `${d.lamps.length} lamps`);
  assert.deepEqual(errs, []);
});

test('things stand at their own height: on tables, walls, ceilings and platforms; what carries them takes them along', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(); await props(p, [{ type: 'table', x: 0, z: 2 }, { type: 'riser', x: 2.6, z: 2 }], { py: 20, h: 2.7, fin: 'white' });
  const r = await p.evaluate(() => { const T = findPiece('p0'), R = findPiece('p1'), out = {}; const put = (type, x, z) => { startPlace(type); movePlace({ x, z }); const why = placing.why, o = placing.o; confirmPlace(); if (placing) cancelPlace(); const q = state.set.props.find(q => q.id === o.id) || o; return { id: q.id, y: +yOf(q).toFixed(3), of: q.of, x: q.x, z: q.z, yaw: q.yaw, why }; };
    out.table = [propDims(T).h, platTop(R, R.x, R.z)]; out.vase = put('vase1', 0.1, 2); out.lamp = put('pendant2', -1, 0); out.box = put('crate', 2.6, 2);
    out.wall = (() => { const rm = roomInfo(); startPlace('wallclock'); placeRay({ P: { x: 0.4, y: 1.5, z: 0 }, D: { x: 0, y: 0.05, z: 1 } }); const o = placing.o, w = { why: placing.why, z: o.z, y: yOf(o), of: o.of, yaw: ((o.yaw % 360) + 360) % 360, z1: rm.z1 }; cancelPlace(); return w; })();
    T.x = 1; const was = out.vase.x; T.x = 0; const before = findPiece(out.vase.id).x; startUndo = null; const spot = ridersOf('p0'); out.riders = spot.map(q => q.id); return out; }).catch(e => ({ e: String(e) }));
  assert.equal(r.e, undefined); near(r.vase.y, r.table[0], 0.002, 'the vase stands on the table'); assert.equal(r.vase.of, 'p0'); near(r.box.y, r.table[1], 0.002, 'the crate on the platform'); assert.deepEqual(r.riders, [r.vase.id]);
  const lamp = await p.evaluate(id => { const o = findPiece(id), d = propDims(o); return { top: yOf(o) + d.h + dropOf(o), h: roomInfo().h }; }, r.lamp.id); near(lamp.top, lamp.h, 0.02, 'the lamp hangs from the ceiling');
  assert.equal(r.wall.of, 'w0'); near(r.wall.y, 1.5, 0.35, 'the clock at the height it was put'); near(r.wall.yaw, 180, 0.5, 'its face into the room');
  // the table moves: the vase goes along; it goes away: the vase stands on the floor; undo brings both back
  const m = await p.evaluate(id => { const T = findPiece('p0'), v = findPiece(id), dx = v.x - T.x; setMode('top'); selObj = { kind: 'prop', id: 'p0' }; const d = spotOf(T); T.x += 0; turnPiece(T, 90); const a = { x: +(v.x - T.x).toFixed(2), z: +(v.z - T.z).toFixed(2), dx: +dx.toFixed(2) }; removePiece('p0'); changed(true, true); const b = yOf(findPiece(id)), n = state.set.props.length; undo(); return { a, b, n, back: yOf(findPiece(id)), m: state.set.props.length }; }, r.vase.id);
  near(m.a.x, 0, 0.02, 'turned with the table'); near(Math.abs(m.a.z), Math.abs(m.a.dx), 0.02); assert.equal(m.b, 0, 'down on the floor'); near(m.back, r.table[0], 0.002); assert.equal(m.m, m.n + 1);
  // a person walks onto the platform
  await p.evaluate(() => { selObj = null; openPane(null); setMode('top'); Object.assign(cur().A, { x: 1, z: 0.2 }); cur().B.on = false; removePiece(state.set.props.find(q => q.type === 'crate').id); viewer.dist = 14; viewer.tx = 1; viewer.tz = 1; changed(true, true); }); await p.waitForTimeout(700);
  const a = await at(p, 1, 0.2), b = await at(p, 2.6, 2); await p.mouse.move(a.x, a.y); await p.mouse.down(); for (let i = 1; i <= 8; i++) await p.mouse.move(a.x + (b.x - a.x) * i / 8, a.y + (b.y - a.y) * i / 8); await p.mouse.up(); await p.waitForTimeout(300);
  const f = await p.evaluate(() => [footY(cur().A), cur().A.x, cur().A.z]); near(f[1], 2.6, 0.3); near(f[0], r.table[1], 0.002, 'feet on the platform'); assert.deepEqual(errs, []);
});

test('doors and windows sit in the wall they stand at, cut it, and stay in it when the room changes size', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(); await props(p, [], { py: 10, h: 2.7, fin: 'white' });
  const r = await p.evaluate(() => { const rm = roomInfo(), put = (type, x, z) => { startPlace(type); movePlace({ x, z }); const id = placing.o.id; confirmPlace(); if (placing) cancelPlace(); return findPiece(id) || state.set.props[state.set.props.length - 1]; }; const d = put('flatdoor', 0.4, rm.z1 - 0.1), w = put('flatwin', rm.x1 - 0.1, 0.3), H = o => { const h = hostOf(o); return h && [h.wi, h.t]; };
    const a = { door: H(d), win: H(w), holes: roomHoles(rm).length, sky: roomWindows(rm).length, face: d.yaw }; turnPiece(d, 90); a.turned = [H(d), !!d.back]; roomResize(20); const r2 = roomInfo(); a.after = [H(d), H(w), +(r2.z1 - d.z).toFixed(2), +(r2.x1 - w.x).toFixed(2)]; a.was = [+(rm.z1 - d.z).toFixed(2)]; roomResize(5); a.small = [H(d), H(w)]; return a; });
  assert.deepEqual([r.door, r.win, r.holes, r.sky], [[0, 0.12], [2, 0.12], 2, 1]); assert.deepEqual(r.turned, [[0, 0.12], true], 'turning a door puts it on the other side'); assert.deepEqual(r.after.slice(0, 2), [[0, 0.12], [2, 0.12]]); assert.deepEqual(r.small, [[0, 0.12], [2, 0.12]]);
  // in a drawn wall: cut out of its face, its box and the light; the wall takes its opening along
  await props(p, [{ type: 'wall', z: 2, sx: 5.12, sd: 0.12, sh: 2.7 }, { type: 'doorglass', x: 1, z: 2 }, { type: 'winbig', x: -1.2, z: 2 }]);
  const q = await p.evaluate(() => { const w = findPiece('p0'), n = wallHoles(w).length, parts = wallPieces(w).length, boxes = setBoxes().filter(b => b.obj === w).length, hit = segBox ? blocked(setBoxes(), { x: 1, y: 1, z: 0 }, { x: 1, y: 1, z: 4 }) : 0; return { n, parts, boxes, host: [1, 2].map(i => hostWall(findPiece('p' + i)).id) }; });
  assert.deepEqual([q.n, q.host], [2, ['p0', 'p0']]); assert.ok(q.parts >= 5, `${q.parts} parts of the wall`); assert.deepEqual(errs, []);
});

test('projects of before open unchanged; a damaged one is put right', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  const r = await p.evaluate(() => { const old = JSON.parse(JSON.stringify(state)); old.set.props = [{ id: 'P1', type: 'sofa', x: 1, z: 2, yaw: 90, fin: 'white' }, { id: 'P2', type: 'wall', x: 0, z: 3, yaw: 0, fin: 'dark', sx: 4, sd: 0.12, sh: 2.6 }, { id: 'P3', type: 'floorlamp', x: -1, z: 1, yaw: 0, fin: 'white' }, { id: 'P4', type: 'flatwin', x: 0, z: 3, yaw: 180, fin: 'white', ww: 1.4, wh: 1, sill: 0.8 }]; old.set.room = null; const text = JSON.stringify(old.set.props); state = JSON.parse(JSON.stringify(old)); normalizeState(); const same = JSON.stringify(state.set.props) === text, L = lightCtx(cur()); const out = { same, now: JSON.stringify(state.set.props), text, dark: (L.lights || []).filter(l => l.prop).length };
    state.set.props = [{ type: 'sofa', x: 'a', z: null, yaw: 1e9, y: -4, of: 7, fin: 'nosuch', lit: 'x', K: 9 }, { id: 'P9', type: 'nosuch', x: 0, z: 0 }, null, 5, { id: 'P9', type: 'wall', x: 0, z: 0, sx: -3, sh: 'z' }, { id: 'P9', type: 'vase1', x: 0, z: 0, of: 'gone', y: 0.7 }]; state.set.room = { py: 'x', fin: 'nosuch', fins: { 0: 'brickred', 9: 'white', 1: 4 }, floor: 'nosuch' }; normalizeState(); changed(true, true);
    const P = state.set.props; out.fixed = { types: P.map(o => o.type), ids: new Set(P.map(o => o.id)).size, nums: P.every(o => [o.x, o.z, o.yaw || 0].every(Number.isFinite) && propDims(o).w > 0 && propDims(o).h > 0), sofa: [P[0].of, P[0].lit, P[0].K, yOf(P[0])], room: state.set.room }; return out; });
  assert.ok(r.same, `${r.now}\n${r.text}`); assert.equal(r.dark, 0, 'a lamp of before gives no light'); assert.deepEqual(r.fixed.types, ['sofa', 'wall', 'vase1']); assert.equal(r.fixed.ids, 3); assert.ok(r.fixed.nums); assert.deepEqual(r.fixed.sofa.map(v => v ?? null), [null, null, null, 0]); assert.deepEqual([r.fixed.room.fin, r.fixed.room.fins, r.fixed.room.floor], ['white', { 0: 'brickred' }, undefined]); assert.ok(r.fixed.room.py > 0);
  await p.waitForTimeout(500); assert.deepEqual(errs, []);
});
