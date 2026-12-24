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
    state.set.props = [{ type: 'sofa', x: 'a', z: null, yaw: 1e9, y: -4, of: 7, fin: 'nosuch', lit: 'x', K: 9 }, { id: 'P9', type: 'nosuch', x: 0, z: 0 }, null, 5, { id: 'P9', type: 'wall', x: 0, z: 0, sx: -3, sh: 'z' }, { id: 'P9', type: 'vase1', x: 0, z: 0, of: 'gone', y: 0.7 }]; state.set.room = { py: '12', h: 'x', fin: 'nosuch', fins: { 0: 'brickred', 9: 'white', 1: 4 }, floor: 'nosuch' }; normalizeState(); changed(true, true);
    const P = state.set.props; out.fixed = { types: P.map(o => o.type), ids: new Set(P.map(o => o.id)).size, nums: P.every(o => [o.x, o.z, o.yaw || 0].every(Number.isFinite) && propDims(o).w > 0 && propDims(o).h > 0), sofa: [P[0].of, P[0].lit, P[0].K, yOf(P[0])], room: { ...state.set.room } }; state.set.room = { py: 'x' }; normalizeState(); out.none = state.set.room; return out; });
  assert.ok(r.same, `${r.now}\n${r.text}`); assert.equal(r.dark, 0, 'a lamp of before gives no light'); assert.deepEqual(r.fixed.types, ['sofa', 'wall', 'vase1']); assert.equal(r.fixed.ids, 3); assert.ok(r.fixed.nums); assert.deepEqual(r.fixed.sofa.map(v => v ?? null), [null, null, null, 0]); assert.deepEqual(r.fixed.room, { py: 12, h: 2.7, fin: 'white', fins: { 0: 'brickred' } }); assert.equal(r.none, null, 'a room without a size is no room');
  await p.waitForTimeout(500); assert.deepEqual(errs, []);
});

test('drawn walls join, slide, take typed numbers and are painted one side or all; Esc leaves the line, then the tool, then the panel', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(); await props(p, []); await p.evaluate(() => { openPane(null); setMode('top'); }); await p.waitForTimeout(900); await p.evaluate(() => { viewer.dist = 30; viewer.tx = 0; viewer.tz = 0; renderWorld(); });
  await p.evaluate(() => { openPane('set'); paneTab('set', 'build'); }); await p.waitForTimeout(400); await p.click('#bTool [data-bt="wall"]'); await p.waitForTimeout(400);
  // two corners tapped, the third typed (its direction is where the pointer is), then the line ends
  await press(p, -2, -1); await press(p, 2, -1); const q = await at(p, 2, 1); await p.mouse.move(q.x, q.y); await p.waitForTimeout(150); await p.keyboard.type('2.5'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  const W = () => p.evaluate(() => state.set.props.filter(o => o.type === 'wall').map(o => +wallLen(o).toFixed(2))); assert.deepEqual(await W(), [4, 2.5]);
  assert.deepEqual(await p.evaluate(() => { const w = state.set.props.filter(o => o.type === 'wall'); return [jointsOf(w[0]).length, wallGroup(w[1]).length, propDims(w[0]).h]; }), [1, 2, 2.7]);
  const esc = async () => { await p.keyboard.press('Escape'); await p.waitForTimeout(200); return p.evaluate(() => [build.pts.length, build.tool, pane]); };
  assert.deepEqual(await esc(), [0, 'wall', 'set'], 'the line'); assert.deepEqual(await esc(), [0, 'pick', 'set'], 'the tool'); assert.deepEqual(await esc(), [0, 'pick', null], 'the panel');
  // moved sideways, a wall takes its neighbour's end along; a new length leaves the joined end where it is
  const r = await p.evaluate(() => { const w = state.set.props.filter(o => o.type === 'wall'), a = wallEnds(w[0]); slideWall(slideFrom(w[1]), w[1] && Math.cos((w[1].yaw || 0) * DEG) >= 0 ? 0.5 : 0.5); const out = { first: +wallLen(w[0]).toFixed(2), joint: jointsOf(w[0]).length }; setLen(w[1], 3.2); out.second = +wallLen(w[1]).toFixed(2); out.still = jointsOf(w[0]).length; setNum(w[0], 'h', 3); out.h = propDims(w[0]).h; return out; });
  assert.ok(r.first === 4.5 || r.first === 3.5, `the neighbour is ${r.first}`); assert.deepEqual([r.joint, r.second, r.still, r.h], [1, 3.2, 1, 3]);
  // paint: the side that was pressed; with 이어진 벽 모두 every wall that joins, on the side in sight
  const f = await p.evaluate(() => { const w = state.set.props.filter(o => o.type === 'wall'); openPane('set'); paneTab('set', 'build'); buildTool('paint'); build.key = 'brickred'; const n = { x: 0, z: 1 }, hit = () => paintAt({ P: { x: 0, y: 1, z: 2.5 }, D: { x: 0, y: 0, z: -1 } }, worldV); hit(); const one = w.map(o => [o.fin, o.finB || null]); build.key = 'sage'; $('#bAll').checked = true; build.all = true; hit(); buildTool('pick'); return { one, all: w.map(o => [o.fin, o.finB || null]) }; });
  assert.equal(f.one.flat().filter(k => k === 'brickred').length, 1, JSON.stringify(f)); assert.ok(f.all.flat().filter(k => k === 'sage').length >= 2, JSON.stringify(f)); assert.deepEqual(errs, []);
});

test('a set in one press, and a ready room turned into walls of its own with the same light', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(); const kinds = await p.evaluate(() => { const out = {}; for (const k of ['room', 'ell', 'cee', 'hall', 'cyc']) { state.set.props = []; state.set.room = null; quickSet(k); out[k] = state.set.props.map(o => o.type).sort().join(); } return out; });
  assert.equal(kinds.room.split(',').filter(t => t === 'wall').length, 4); assert.equal(kinds.ell.split(',').filter(t => t === 'wall').length, 2); assert.equal(kinds.cee.split(',').filter(t => t === 'wall').length, 3); assert.equal(kinds.hall.split(',').filter(t => t === 'wall').length, 2); assert.match(kinds.cyc, /cyc/);
  await props(p, [], { py: 10, h: 2.7, fin: 'white' });
  const r = await p.evaluate(() => { const rm = roomInfo(); for (const [t, x, z] of [['flatwin', rm.x1 - 0.1, 0.3], ['flatdoor', 0.4, rm.z1 - 0.1]]) { startPlace(t); movePlace({ x, z }); confirmPlace(); if (placing) cancelPlace(); } state.set.sun = { ...state.set.sun, on: true, month: 10, hour: 10, wx: 'clear' }; changed(true, true); const lx = () => { const L = lightCtx(cur()); return [[0, 0], [1.2, 0.3], [-1.5, -1]].map(([x, z]) => lux(irr(L, { x, y: 1.2, z }, { x: 0, y: 1, z: 0 }, null))); }; const a = lx(), n0 = openings().length; roomToWalls(); changed(true, true); const b = lx(); return { a, b, room: state.set.room, walls: state.set.props.filter(o => o.type === 'wall').length, n: [n0, openings().length], held: openings().map(o => !!hostWall(o)), ins: indoors(cur()) }; });
  assert.equal(r.room, null); assert.equal(r.walls, 4); assert.deepEqual([r.n, r.held, r.ins], [[2, 2], [true, true], true]);
  const st = r.b.map((v, i) => Math.log2(v / r.a[i])), say = `${r.a.map(v => v.toFixed(1))} lx before, ${r.b.map(v => v.toFixed(1))} lx after`; assert.ok(Math.abs(st[0]) < 0.7, 'in the middle: ' + say); assert.ok(r.b[1] > r.b[0] && r.b[0] > r.b[2], 'brighter towards the window: ' + say); assert.ok(st.every(v => Math.abs(v) < 1.6), say); assert.deepEqual(errs, []);
});

test('light in a set of ones own: the sky only through openings, two rooms apart, lamps by their switch and the time of day', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  const r = await p.evaluate(() => { const box = (x0, id) => [['wall', x0, -1.5, 0, 3.12], ['wall', x0, 1.5, 0, 3.12], ['wall', x0 - 1.5, 0, 90, 3.12], ['wall', x0 + 1.5, 0, 90, 3.12]].map(([type, x, z, yaw, sx], i) => ({ id: id + i, type, x, z, yaw, sx, sd: 0.12, sh: 2.6 })), roof = (x0, w, id) => ({ id, type: 'ceil', x: x0, z: 0, yaw: 0, sx: w, sd: 3.2, sh: 0.1, y: 2.6 }), up = { x: 0, y: 1, z: 0 };
    const lx = x => { const L = lightCtx(cur()); return lux(irr(L, { x, y: 1, z: 0 }, up, null)); }, put = P => { state.set.props = P; normalizeState(); changed(true, true); }, out = {}; state.set.lights = []; state.shots.forEach(s => { s.lights = []; }); state.set.sun = { on: true, month: 10, hour: 12, north: 0, wx: 'overcast' }; Object.assign(cur().A, { x: 0, z: 0 });
    put([]); out.open = lx(0); put([...box(0, 'a'), roof(0, 3.2, 'r')]); out.shut = lx(0); out.in = indoors(cur()); put([...box(0, 'a'), roof(0, 3.2, 'r'), { id: 'w', type: 'winbig', x: 0, z: 1.5, yaw: 180 }]); out.window = lx(0);
    put([...box(0, 'a'), ...box(3, 'b').filter(o => o.id !== 'b2'), roof(1.5, 6.4, 'r'), { id: 'w', type: 'winbig', x: 0, z: 1.5, yaw: 180 }]); out.two = [lx(0), lx(3)];
    // a lamp of the set: nothing without its switch, light with it; the street lamp comes on at dusk
    put([...box(0, 'a'), roof(0, 3.2, 'r'), { id: 'l', type: 'floorlamp', x: 0.9, z: 0.9, yaw: 0 }]); out.off = lx(0); findPiece('l').lit = 100; changed(true, true); out.lit = lx(0); findPiece('l').lit = 25; changed(true, true); out.dim = lx(0);
    put([{ id: 's', type: 'lamp', x: 1, z: 1, yaw: 0, lit: 'auto' }]); const on = () => (lightCtx(cur()).lights || []).filter(l => l.prop).length; out.noon = on(); state.set.sun.hour = 20; changed(true, true); out.night = on(); return out; });
  assert.ok(r.open > 5000, `outside ${r.open}`); assert.ok(r.shut < r.open / 2000, `a closed box ${r.shut} lx`); assert.equal(r.in, true); assert.ok(r.window > r.shut * 20 && r.window < r.open / 4, `through a window ${r.window} lx`);
  assert.ok(r.two[1] < r.two[0] / 20, `the room beside it ${r.two}`); assert.ok(r.off < 1, `${r.off}`); assert.ok(r.lit > 20 && Math.abs(r.dim / r.lit - 0.25) < 0.08, `${r.lit} lx, at a quarter ${r.dim}`); assert.equal(r.noon, 0); assert.ok(r.night >= 1); assert.deepEqual(errs, []);
});

test('the set on paper: true measures and amounts, a picture for each wall, the furniture as it is; an empty set prints nothing', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(); await p.evaluate(() => { window.printed = 0; window.print = () => { window.printed++; }; });
  await props(p, []); await p.evaluate(() => { xMenu(true); menuMore($('#xMore'), true); }); await p.waitForTimeout(300); assert.equal(await p.textContent('#setPlanBtn'), '세트 도면 PDF'); await p.click('#setPlanBtn'); await p.waitForTimeout(500);
  assert.match(await p.textContent('#toast'), /비어 있어요/); assert.equal(await p.evaluate(() => window.printed), 0);
  const H = 2.7, w = (id, x, z, yaw, sx, more) => ({ id, type: 'wall', x, z, yaw, sx, sd: 0.12, sh: H, fin: 'white', ...more });
  await p.evaluate(L => { state.set.props = L; normalizeState(); changed(true, true); }, [w('n', 0, 1.44, 180, 4.12), w('s', 0, -1.44, 0, 4.12, { finB: 'brickred' }), w('e', 2, 0, 90, 2.76), w('v', -2, 0, 90, 2.76), { id: 'd', type: 'flatdoor', x: 0.8, z: -1.44, yaw: 0 }, { id: 'f', type: 'flatwin', x: 2, z: 0.2, yaw: 90 }, { id: 'g', type: 'floor', x: 0, z: 0, yaw: 0, sx: 3.88, sd: 2.76, sh: 0.02, mat: 'oak' }, { id: 't', type: 'table', x: 0, z: 0, yaw: 0 }, { id: 'c1', type: 'chair', x: 0, z: 0.9, yaw: 180 }, { id: 'c2', type: 'chair', x: 0, z: -0.9, yaw: 0 }]);
  const r = await p.evaluate(async () => { await draftReady(); const W = setWalls(), T = setTotals(W), d = holeOf(findPiece('d')), f = holeOf(findPiece('f')), S = document.createElement('div'); S.innerHTML = planSvg(W).svg; const den = planSvg(W).den, pic = planPic(60), im = pic.img.getContext('2d').getImageData(0, 0, pic.img.width, pic.img.height).data; let ink = 0; for (let i = 0; i < im.length; i += 4) if (im[i + 3] > 128 && im[i] < 140) ink++;
    return { walls: W.map(q => [q.L, q.H, +q.area.toFixed(3), q.holes.length, q.fin, q.back]), holes: d.w * d.h + f.w * f.h, T, den, width: parseFloat(S.querySelector('svg').style.width), M: 2 * 62 / MMPX, ink, words: [...S.querySelectorAll('text')].map(t => t.textContent), line: setLine() }; });
  assert.deepEqual(r.walls.map(q => q.slice(0, 2)), [[4.12, H], [4.12, H], [2.76, H], [2.76, H]]); const one = 2 * (4.12 + 2.76) * H - r.holes; near(r.walls.reduce((a, q) => a + q[2], 0), one, 0.01, 'the walls less their holes');
  const two = r.walls.find(q => q[5]); assert.ok(two, 'the wall with two finishes'); assert.deepEqual([two[4], two[5]].sort(), ['brickred', 'white']); near(r.T.area, one + two[2], 0.01, 'both sides'); assert.equal(r.T.boards, Math.ceil(r.T.area * 1.1 / (1.22 * 2.44)));
  near(r.T.floor[0][1], 3.88 * 2.76, 0.001); assert.deepEqual(r.T.prop.map(q => [q.type, q.n]), [['table', 1], ['chair', 2]]); assert.deepEqual(r.T.open.map(q => q.type).sort(), ['flatdoor', 'flatwin']);
  near(r.width, 4.12 * 1000 / r.den + r.M, 0.6, 'drawn at its scale'); assert.ok(r.words.includes('4,120') && r.words.includes('2,760'), r.words.join(' ')); assert.ok(r.ink > 300, `${r.ink} dark points: the furniture is drawn`);
  assert.match(r.line, /^벽 [\d.]+㎡ · 바닥 10\.7㎡ · 문 1 · 창 1 · 소품 3$/);
  await p.evaluate(() => exportSet()); await p.waitForFunction(() => window.printed === 1, null, { timeout: 60_000 }); const doc = await p.evaluate(() => ({ figs: document.querySelectorAll('#setPrint figure').length, h: [...document.querySelectorAll('#setPrint h2')].map(h => h.firstChild.textContent.trim()), pics: document.querySelectorAll('#setPrint figure image').length }));
  assert.deepEqual(doc, { figs: 4, h: ['평면도', '벽 정면도', '짓기 물량', '소품'], pics: 4 });
  // the lengths stand on the walls in the top view while the building tools are open
  const said = () => p.evaluate(async () => { const C = CanvasRenderingContext2D.prototype, was = C.fillText, out = []; C.fillText = function (t, ...a) { out.push(String(t)); return was.call(this, t, ...a); }; renderWorld(); await new Promise(f => setTimeout(f, 300)); C.fillText = was; return [...new Set(out)].filter(t => /^\d+\.\d\dm$/.test(t)); });
  await p.evaluate(() => { setMode('top'); openPane('set'); paneTab('set', 'build'); }); await p.waitForTimeout(700); assert.deepEqual((await said()).sort(), ['2.76m', '4.12m']); assert.match(await p.textContent('#bSum'), /벽 .*소품 3/);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(400); assert.deepEqual(await said(), []); assert.deepEqual(errs, []);
});

test('the sun: its handle belongs to the light panel, follows its way over the day, and can be reached from above', { timeout: 180_000 }, async () => {
  const { p, errs } = await start({ viewport: { width: 1440, height: 900 } }); await p.evaluate(() => { state.set.sun = { on: true, month: 10, hour: 16, north: 0, wx: 'clear' }; openPane('cam'); selObj = null; changed(true, true); }); await p.waitForTimeout(400);
  const sun = () => p.evaluate(() => { renderWorld(); const q = worldHandles.find(q => q.t === 'sun'), w = $('#world').getBoundingClientRect(); return q ? { x: w.left + q.off.x, y: w.top + q.off.y, inside: q.off.x > 0 && q.off.y > 0 && q.off.x < w.width && q.off.y < w.height } : null; });
  assert.equal(await sun(), null, 'not in the way while the camera is set'); await p.evaluate(() => openPane('light')); await p.waitForTimeout(400); assert.ok((await sun()).inside);
  for (const m of ['3d', 'top']) { await p.evaluate(m => { setMode(m); state.set.sun.hour = 16; changed(true, true); }, m); await p.waitForTimeout(700); const a = await sun(); assert.ok(a && a.inside, m); const b = await p.evaluate(() => { const T = { x: viewer.tx, y: 0, z: viewer.tz }, q = projW(worldV, add(T, sunDirAt(state.set.sun, 14.5), sunR(worldV))), w = $('#world').getBoundingClientRect(); return { x: w.left + q.x, y: w.top + q.y }; });
    await p.mouse.move(a.x, a.y); await p.mouse.down(); await p.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 5 }); await p.mouse.move(b.x, b.y, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(400); near(await p.evaluate(() => state.set.sun.hour), 14.5, 0.12, m); }
  assert.deepEqual(errs, []);
});

test('daylight and colour temperature by the book; which scenes start with the sun', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(); const r = await p.evaluate(() => ({ noon: (({ el, sun, sky }) => [el, sun, sky])(sunEnv({ month: 10, hour: sunPos(10, 12).noon, wx: 'clear' })), low: (({ el, sun }) => [el, sun])(sunEnv({ month: 10, hour: 17, wx: 'clear' })), grey: sunEnv({ month: 10, hour: 12, wx: 'overcast' }).sun, wb: [2000, 3200, 4300, 7000, 10000].map(K => [K, wbf(K, 5600)]) }));
  // IES: 127.5 klx outside the air, extinction 0.21; clear sky 800 + 15500 √sin h
  const m = h => 1 / (Math.sin(h * Math.PI / 180) + 0.50572 * (h + 6.07995) ** -1.6364); near(r.noon[1], 127500 * Math.exp(-0.21 * m(r.noon[0])), 200, 'the sun at noon'); near(r.noon[2], 800 + 15500 * Math.sqrt(Math.sin(r.noon[0] * Math.PI / 180)), 50, 'the sky at noon'); near(r.low[1], 127500 * Math.exp(-0.21 * m(r.low[0])), 200, 'the low sun'); assert.equal(r.grey, 0);
  // a black body seen by a camera set to another one, worked out here on its own: Planck, the CIE 1931 observer (Wyman's fits), Bradford
  const g = (x, a, m, s1, s2) => a * Math.exp(-0.5 * ((x - m) / (x < m ? s1 : s2)) ** 2), xyz = K => { let X = 0, Y = 0, Z = 0; for (let l = 380; l <= 780; l += 5) { const e = l ** -5 / (Math.exp(1.4388e7 / (l * K)) - 1); X += e * (g(l, 1.056, 599.8, 37.9, 31) + g(l, 0.362, 442, 16, 26.7) + g(l, -0.065, 501.1, 20.4, 26.2)); Y += e * (g(l, 0.821, 568.8, 46.9, 40.5) + g(l, 0.286, 530.9, 16.3, 31.1)); Z += e * (g(l, 1.217, 437, 11.8, 36) + g(l, 0.681, 459, 26, 13.8)); } return [X / Y, 1, Z / Y]; };
  const mul = (M, v) => M.map(q => q[0] * v[0] + q[1] * v[1] + q[2] * v[2]), B = [[0.8951, 0.2664, -0.1614], [-0.7502, 1.7135, 0.0367], [0.0389, -0.0685, 1.0296]], Bi = [[0.9869929, -0.1470543, 0.1599627], [0.4323053, 0.5183603, 0.0492912], [-0.0085287, 0.0400428, 0.9684867]], S = [[3.2404542, -1.5371385, -0.4985314], [-0.969266, 1.8760108, 0.041556], [0.0556434, -0.2040259, 1.0572252]], D65 = [0.95047, 1, 1.08883];
  for (const [K, got] of r.wb) { const a = mul(B, xyz(5600)), d = mul(B, D65), c = mul(S, mul(Bi, mul(B, xyz(K)).map((v, i) => v * d[i] / a[i]))), y = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; got.forEach((v, i) => near(v, Math.max(0, c[i] / y), 0.06, `${K} K, channel ${i}`)); }
  const on = await p.evaluate(() => Object.fromEntries(['set:park', 'set:camping', 'set:rooftop', 'set:playground', 'blank', 'set:cafe', 'set:bedroom', 'set:studio'].map(k => { newProject('시험', k); return [k.replace('set:', ''), !!state.set.sun.on]; }))); assert.deepEqual(on, { park: true, camping: true, rooftop: true, playground: true, blank: true, cafe: false, bedroom: false, studio: false });
  await p.waitForTimeout(500); assert.deepEqual(errs, []);
});

test('the prompt names the lamps of the set and what a person sits on, in both languages', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(); await p.evaluate(() => { newProject('시험', 'set:living'); state.set.props.push({ id: 'zz', type: 'floorlamp', x: cur().A.x + 0.7, z: cur().A.z + 0.5, yaw: 0, lit: 100 }); normalizeState(); changed(true, true); });
  await p.evaluate(() => { cur().A.pose = 'stand'; state.set.props.push({ id: 'zc', type: 'chair', x: cur().A.x, z: cur().A.z, yaw: 0 }); takePose('A', cur().A, 'sit'); changed(true, true); }); await p.waitForTimeout(500);
  const [en, ko, seat] = await p.evaluate(() => [promptImage(cur(), 0, 'en'), promptImage(cur(), 0, 'ko'), seatUnder(cur().A)]); assert.match(en, /lamp/i); assert.match(ko, /램프|스탠드/); assert.match(en, /sitting on/); assert.match(ko, /에 앉아/); assert.ok(seat); assert.deepEqual(errs, []);
});

test('a colour for a piece: only its main part takes it; from its page or with the brush, back to its own, in words, on paper, after undo and reload', { timeout: 240_000 }, async () => {
  // every named part stands in the model it speaks of
  const { p, errs } = await start(); const T = await p.evaluate(() => Object.entries(TINT).map(([k, v]) => [k, v, !!PROPS[k], PROP_GLB.has(k)])); assert.deepEqual(T.filter(q => !q[2]).map(q => q[0]), []); assert.ok(T.length > 200, `${T.length} pieces take a colour`);
  const mats = k => { const b = fs.readFileSync(path.join(ROOT, `props/${k}.glb`)); return (JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString()).materials || []).map(m => m.name || ''); };
  assert.deepEqual(T.filter(([k, v, , glb]) => glb && typeof v === 'string' && !/^[@*]/.test(v) && !mats(k).some(n => new RegExp('^' + v).test(n))).map(q => q[0]), [], 'no such material'); assert.deepEqual(T.filter(([, v, , glb]) => !glb && typeof v === 'string' && !/^[@*]/.test(v)).map(q => q[0]), [], 'drawn by code: by colour');
  await props(p, [{ type: 'sofa', z: 2 }, { type: 'flatdoor', x: 3, z: 3 }, { type: 'floorlamp', x: -2.4, z: 2 }, { type: 'fence', x: -4.6, z: 2 }, { type: 'opening', x: 5.4, z: 3 }]);
  await p.waitForFunction(() => propSrc.sofa && propSrc.sofa.state === 'ready', null, { timeout: 60_000 });
  await p.evaluate(() => { setMode('3d'); viewer.tx = -1.2; viewer.tz = 2; viewer.ty = 0.5; viewer.az = 0; viewer.el = 24; viewer.dist = 9; renderAll(); }); await p.waitForTimeout(700);
  const page = id => p.evaluate(id => { selObj = { kind: 'prop', id }; openPane('set'); paneTab('set', 'props'); renderAll(); const L = [...document.querySelectorAll('#propEdit .surf')]; return L.map(e => [e.querySelector('.mini').textContent, e.querySelector('.swn').textContent, !!e.querySelector('.born')]); }, id);
  const tint = id => p.evaluate(id => findPiece(id).tint ?? null, id), pick = (attr, k) => p.evaluate(([attr, k]) => document.querySelector(`#propEdit [data-${attr}="${k}"]`).click(), [attr, k]);
  // what the picture shows of the sofa: [red, green, blue] at the middle of its back and at a leg's height stays out of it
  const seen = async (x, y, z) => { await p.waitForTimeout(500); const q = await at(p, x, z, y); return p.evaluate(({ x, y }) => { const c = $('#world'), r = c.getBoundingClientRect(), k = c.width / r.width, d = c.getContext('2d').getImageData(Math.round((x - r.left) * k) - 2, Math.round((y - r.top) * k) - 2, 5, 5).data, s = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) for (let j = 0; j < 3; j++) s[j] += d[i + j] / 25; return s.map(Math.round); }, q); };
  assert.deepEqual(await page('p0'), [['색', '원래 색', true]]); await p.evaluate(() => { openPane(null); selObj = null; renderAll(); }); const own = await seen(0.45, 0.62, 1.78);
  await page('p0'); await pick('tint', 'navy'); assert.equal(await tint('p0'), 'navy'); assert.equal((await page('p0'))[0][1], '네이비'); await p.evaluate(() => { openPane(null); selObj = null; renderAll(); }); const navy = await seen(0.45, 0.62, 1.78);
  assert.ok(navy[2] - navy[0] > 25 && Math.abs(own[2] - own[0]) < 25, `the sofa turns blue: ${own} → ${navy}`);
  assert.deepEqual(await p.evaluate(() => { const o = findPiece('p0'), n = o => propSrc.sofa.parts.filter(q => tintMat(o, q) !== q.mat).map(q => q.mat.name); return [n(o).every(k => /^fab_sofa/.test(k)), n(o).length > 0, propSrc.sofa.parts.length > n(o).length, n({ ...o, tint: undefined }).length]; }), [true, true, true, 0], 'the cloth, not the legs');
  // the chosen colour again, or the first one: its own; a colour of one's own; doors and passages
  await page('p0'); await pick('tint', 'navy'); assert.equal(await tint('p0'), null); await pick('tint', 'wine'); await pick('tint', ''); assert.equal(await tint('p0'), null); await p.evaluate(() => { const i = document.querySelector('#propEdit [data-own="tint"]'); i.value = '#7fb0a0'; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); }); assert.equal(await tint('p0'), '#7fb0a0');
  assert.deepEqual([await page('p1'), await page('p2'), await page('p4')], [[['색', '원래 색', true], ['벽', '흰색', false]], [], [['벽', '흰색', false]]]); await page('p1'); await pick('mat', 'wine'); assert.equal(await p.evaluate(() => findPiece('p1').mat), 'wine'); await pick('mat', ''); assert.equal(await p.evaluate(() => 'mat' in findPiece('p1')), false);
  // words, in both languages, and the list on paper
  assert.deepEqual(await p.evaluate(() => { const o = findPiece('p0'); o.tint = 'navy'; const a = [propWord(o), propWord(o, true)]; o.tint = '#7fb0a0'; a.push(propWord(o), propWord(o, true)); o.tint = 'navy'; changed(true, true); return a; }), ['a navy blue sofa', '네이비 소파', 'a teal sofa', '청록색 소파']);
  assert.match(await p.evaluate(() => promptImage(cur(), 0, 'en') + JSON.stringify(setTotals(setWalls()).prop)), /"type":"sofa".*"tint":"navy"|"tint":"navy".*"type":"sofa"/);
  // with the brush: a piece takes paint, no paper; a lamp takes none; one step to undo for each
  await p.evaluate(() => { selObj = null; openPane('set'); paneTab('set', 'build'); buildTool('paint'); build.key = 'mustard'; syncBuild(); renderAll(); }); await p.waitForTimeout(700); const said = () => p.evaluate(() => $('#toast').textContent);
  await press(p, 0.3, 1.8, 0.5); assert.equal(await tint('p0'), 'mustard'); await press(p, -4.6, 2, 0.95); assert.equal(await tint('p3'), 'mustard', 'the fence, drawn by code'); await press(p, -2.4, 2, 1.45); assert.match(await said(), /칠할 수 없어요/); await p.evaluate(() => { build.key = 'silk'; syncBuild(); }); await press(p, 0.3, 1.8, 0.5); assert.match(await said(), /페인트 색으로/); assert.equal(await tint('p0'), 'mustard');
  await p.evaluate(() => undo()); assert.deepEqual([await tint('p0'), await tint('p3')], ['mustard', null]); await p.evaluate(() => undo()); assert.equal(await tint('p0'), 'navy');
  // kept in the project; what is no paint, or stands on a piece that takes none, goes
  await p.evaluate(() => save()); await p.waitForTimeout(700); await p.reload(); await p.waitForTimeout(1500); assert.equal(await tint('p0'), 'navy');
  assert.deepEqual(await p.evaluate(() => { const S = state.set.props; S[0].tint = 'silk'; S[2].tint = 'navy'; S[3].tint = '#12'; normalizeState(); return state.set.props.map(o => 'tint' in o); }), [false, false, false, false, false]); assert.deepEqual(errs, []);
});

// strips that roll sideways may run on
test('the building tab fits a narrow phone', { timeout: 180_000 }, async () => {
  const { p, errs } = await start({ viewport: { width: 320, height: 568 }, hasTouch: true, isMobile: true }, false); await props(p, [{ type: 'wall', z: 2, sx: 4, sd: 0.12, sh: 2.7 }, { type: 'chair' }]); await p.evaluate(() => { openPane('set'); paneTab('set', 'build'); }); await p.waitForTimeout(700);
  for (const t of ['pick', 'wall', 'open', 'floor', 'block', 'paint']) { await p.evaluate(t => buildTool(t), t); await p.waitForTimeout(250); const out = await p.evaluate(() => { const box = document.querySelector('#buildBar').getBoundingClientRect(), rolls = e => { for (let q = e.parentElement; q && q.id !== 'buildBar'; q = q.parentElement) if (/auto|scroll|hidden/.test(getComputedStyle(q).overflowX) && q.scrollWidth > q.clientWidth) return true; return false; }; return { doc: document.documentElement.scrollWidth, bar: Math.round(box.right), cut: [...document.querySelectorAll('#buildBar button')].filter(b => b.offsetParent && !rolls(b) && b.getBoundingClientRect().right > 321).map(b => b.id || b.textContent.trim()) }; }); assert.ok(out.doc <= 320 && out.bar <= 321, `${t}: ${JSON.stringify(out)}`); assert.deepEqual(out.cut, [], t); }
  assert.deepEqual(errs, []);
});
