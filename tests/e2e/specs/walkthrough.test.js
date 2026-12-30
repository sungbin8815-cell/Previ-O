// What came out of doing real work with the app from beginning to end (a cinematographer's five shots, an art director's room, a first film on a phone): the faults found then stay mended
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

const begin = async (pro, opts = {}) => { const o = await open(opts); after(() => o.b.close()); await blank(o.p, pro); return o; };
const place = (p, k) => p.evaluate(async k => { newProject(null, 'set:' + k); const t = Date.now(); while (Date.now() - t < 20000 && state.set.props.some(o => (propSrc[o.type] || {}).state === 'loading')) await new Promise(r => setTimeout(r, 100)); }, k);
const near = (a, b, d, m) => assert.ok(Math.abs(a - b) <= d, `${m}: ${a}, expected ${b} ± ${d}`);

test('one shot, one support: the board, the plan and the tech sheet name the same one for every move, and it does not change while the shot plays', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(true); await place(p, 'cafe');
  const r = await p.evaluate(() => { const names = s => { const ev = shotRig(s); return { id: ev.r.id, kind: ev.r.kind, kit: kitName(s, ev), sheet: techRows(s).find(q => q[0] === '장비')[1], board: specList(s).text.some(t => t.replace(' ✕', '') === kitName(s, ev)) }; }, out = { moves: [], own: [] };
    for (const m of MOVES) { const q = $('#tlMove'); q.value = m.k; q.dispatchEvent(new Event('change', { bubbles: true })); const s = cur(), ev = shotRig(s); out.moves.push({ m: m.k, ...names(s), way: ev.q.track, up: ev.q.rise, on: [...new Set([0, 0.25, 0.5, 0.75, 1].map(u => shotRig(shotAt(s, u)).r.id))] }); }
    { const q = $('#tlMove'); q.value = 'static'; q.dispatchEvent(new Event('change', { bubbles: true })); const s = cur(); for (const R of RIGS) { s.rig = R.id; out.own.push({ want: R.id, ...names(s) }); } s.rig = 'auto'; } return out; });
  for (const q of r.moves) { assert.equal(q.sheet, q.kit, q.m); assert.equal(q.board, true, q.m + ' on the board'); assert.deepEqual(q.on, [q.id], q.m + ' while it plays');
    if (q.way > 0.05 && !['hand', 'steadi'].includes(q.m)) assert.notEqual(q.kind, 'tripod', `${q.m}: a tripod does not travel`); if (/^dollyc?$/.test(q.id) && q.way > 0.05) assert.match(q.kit, /트랙/, q.m); }
  assert.ok(r.moves.some(q => q.way > 0.05) && r.own.length > 5); for (const q of r.own) { assert.equal(q.id, q.want); assert.equal(q.sheet, q.kit, q.want); } assert.deepEqual(errs, []);
});

test('a cup filmed close is an insert: the size, the focus, the papers and both prompts are of the cup, and so is the size a lens change keeps; aimed at the person again it is a shot of the person', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(true); await place(p, 'cafe');
  const r = await p.evaluate(() => { const s = cur(), t = state.set.props.filter(q => TABLES.has(q.type)).sort((a, b) => Math.hypot(a.x - s.A.x, a.z - s.A.z) - Math.hypot(b.x - s.A.x, b.z - s.A.z))[0], top = yOf(t) + propDims(t).h, was = { ...s.cam }, f = s.f, ko = PROPS.teaset.name;
    const say = () => ({ size: autoSize(s, optics(s)), spec: specList(s).text[0], fd: optics(s).fd, ko: promptImage(s, 0, 'ko'), en: promptImage(s, 0, 'en'), video: promptVideo(s, 0, 'en') }); const person = say();
    state.set.props.push({ id: 'cup1', type: 'teaset', x: t.x, z: t.z, yaw: 0, y: +top.toFixed(3), of: t.id }); const A = { x: t.x, y: top + propDims(findPiece('cup1')).h / 2, z: t.z }, a = Math.atan2(s.cam.x - t.x, s.cam.z - t.z);
    s.cam = { x: t.x + Math.sin(a) * 0.62, y: top + 0.3, z: t.z + Math.cos(a) * 0.62, pan: 0, tilt: 0, roll: 0 }; const la = lookAngles(s.cam, A); s.cam.pan = la.pan; s.cam.tilt = la.tilt; s.f = 50; changed(true, true); const cup = { ...say(), d: Math.hypot(s.cam.x - A.x, s.cam.y - A.y, s.cam.z - A.z) };
    const row = k => (techRows(s).find(q => q[0] === k) || [])[1] || '', cam = { ...s.cam }, ha = lookAngles(cam, { x: s.A.x, y: headY(s, s.A), z: s.A.z }), keep = {}; cup.sheet = row('피사체까지'); cup.flat = Math.hypot(cam.x - A.x, cam.z - A.z);
    s.end = { cam: { ...cam, pan: ha.pan, tilt: ha.tilt }, f: s.f, afT: 'A', actors: {} }; cup.rack = [row('포커스 풀'), kfSummary(s), endCols(s)[2], promptVideo(s, 0, 'ko'), promptVideo(s, 0, 'en')]; s.end = null; // from the cup to the face
    { const wide = () => { const B = shotBasis(s); return optics(s).tanH * dot(sub3(A, B.P), B.f); }, on = state.keepSize; state.keepSize = true; keep.was = wide(); setF(85); keepDone(); keep.now = wide(); keep.f = s.f; state.keepSize = on; } cup.keep = keep;
    s.cam = was; s.f = f; changed(true, true); return { ko, person, cup, back: say() }; });
  assert.equal(r.cup.size, 'INS'); assert.match(r.cup.spec, new RegExp(`인서트 · ${r.ko.split(' ')[0]}`)); near(r.cup.fd, r.cup.d, 0.12, 'focused on the cup');
  assert.ok(r.cup.ko.includes('인서트') && r.cup.ko.includes(r.ko.split(' ')[0]), r.cup.ko); assert.match(r.cup.en, /insert shot/); assert.match(r.cup.en, /tea|cup/i); assert.match(r.cup.video, /tea|cup/i);
  assert.ok(r.cup.sheet.includes(r.ko), r.cup.sheet); near(parseFloat(r.cup.sheet), r.cup.flat, 0.1, 'the distance to the cup');
  for (const t of r.cup.rack.slice(0, 4)) { assert.ok(t.includes(r.ko) && /→ ?A/.test(t), t); assert.doesNotMatch(t, /auto/); } assert.match(r.cup.rack[4], /racking focus from the tea set to A/);
  assert.notEqual(r.cup.keep.f, 50); near(r.cup.keep.now, r.cup.keep.was, r.cup.keep.was * 0.02, 'the cup keeps its size when the lens changes');
  assert.notEqual(r.person.size, 'INS'); assert.equal(r.back.size, r.person.size); near(r.back.fd, r.person.fd, 0.01, 'the focus is on the person again'); assert.deepEqual(errs, []);
});

test('a cup on a table is what the shot is of and what the lens is on, off the middle too, with a plant in the corner behind it', { timeout: 120_000 }, async () => {
  const { p, errs } = await begin(true); await place(p, 'cafe');
  const r = await p.evaluate(() => { const s = cur(), t = state.set.props.filter(q => TABLES.has(q.type)).sort((a, b) => Math.hypot(a.x - s.A.x, a.z - s.A.z) - Math.hypot(b.x - s.A.x, b.z - s.A.z))[0], top = yOf(t) + propDims(t).h, out = [];
    state.set.props.push({ id: 'cup1', type: 'takeout', x: t.x + 0.05, z: t.z, yaw: 150, y: +top.toFixed(3), of: t.id }); const o = findPiece('cup1'), m = { x: o.x, y: top + propDims(o).h / 2, z: o.z }, pl = state.set.props.find(q => q.type === 'plant'); s.f = 65; s.N = 2.8;
    for (const D of [0.9, 1.1, 1.4]) for (const ox of [-0.33, 0, 0.33]) for (const oy of [-0.3, 0, 0.3]) { const a = -22 * DEG; s.cam = { x: m.x - Math.sin(a) * D, y: m.y + 0.3 * D, z: m.z - Math.cos(a) * D, pan: 0, tilt: 0, roll: 0 }; const la = lookAngles(s.cam, m), q = imageArea(); s.cam.pan = la.pan - Math.atan(ox * q.iw / 2 / s.f) / DEG; s.cam.tilt = la.tilt - Math.atan(oy * q.ih / 2 / s.f) / DEG;
      const it = insertOf(s), B = shotBasis(s), e = optics(s); out.push({ D, ox, oy, of: it && it.o.type, size: autoSize(s, e), z: dot(sub3(m, B.P), B.f), near: e.near, far: e.far }); } return { out, plant: !!pl }; });
  assert.ok(r.plant, 'the plant is there'); for (const q of r.out) { const at = `${q.D} m, ${q.ox}, ${q.oy}`; assert.equal(q.of, 'takeout', at); assert.equal(q.size, 'INS', at); assert.ok(q.near < q.z + 0.06 && q.far > q.z - 0.06, `${at}: focused ${q.near}–${q.far}, the cup at ${q.z}`); } assert.deepEqual(errs, []);
});

test('under a sky without sun the prompts say so too, and never speak of sunshine', { timeout: 120_000 }, async () => {
  const { p, errs } = await begin(true); await place(p, 'cafe');
  const r = await p.evaluate(() => { const s = cur(), o = {}; for (const env of ['shade', 'overcast', 'magic']) { state.set.env = env; state.set.sun.on = false; o[env] = { paper: todLabel(), ko: [promptImage(s, 0, 'ko'), promptVideo(s, 0, 'ko')].join('\n'), en: [promptImage(s, 0, 'en'), promptVideo(s, 0, 'en')].join('\n') }; }
    state.set.env = 'shade'; state.set.sun.on = true; state.set.sun.hour = 15; o.sun = { paper: todLabel(), ko: promptImage(s, 0, 'ko'), en: promptImage(s, 0, 'en') }; return o; });
  for (const k of ['shade', 'overcast', 'magic']) { assert.match(r[k].paper, /해 없음/); assert.match(r[k].ko, /직사광 없음/, k); assert.doesNotMatch(r[k].ko, /맑음|햇빛|햇살/, k); assert.match(r[k].en, /no direct sun/, k); assert.doesNotMatch(r[k].en, /sunlight|sunny|sunlit|clear sky/i, k); }
  assert.doesNotMatch(r.sun.ko, /직사광 없음/); assert.match(r.sun.en, /clear sky/); assert.deepEqual(errs, []);
});

test('floors go where their walls go: a length typed, a wall pushed or made thicker, and all of it put back', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(false);
  const r = await p.evaluate(() => { const out = [], W = () => state.set.props.filter(q => q.type === 'wall'), F = () => state.set.props.filter(q => q.type === 'floor'), box = L => { const Q = L.flatMap(q => footprint(q)); return [Math.min(...Q.map(q => q.x)), Math.max(...Q.map(q => q.x)), Math.min(...Q.map(q => q.z)), Math.max(...Q.map(q => q.z))]; };
    for (const kind of ['room', 'cee', 'ell']) { state.set.props = []; quickSet(kind); const off = box(W()).map((v, i) => box(F())[i] - v), f0 = JSON.stringify(F()), say = t => { const w = box(W()), f = box(F()); out.push([kind + ' ' + t, Math.max(...w.map((v, i) => Math.abs(f[i] - v - off[i])))]); };
      const w = W()[0], n = wallLen(w); setNum(w, 'len', n + 0.6); say('longer'); setNum(w, 'len', n); say('as long as before'); out.push([kind + ' the floor itself', JSON.stringify(F()) === f0 ? 0 : 1]);
      const l = slabsOn(), s = slideFrom(w); slideWall(s, 0.5); slabsFit(l); say('pushed'); slideWall(s, 0); slabsFit(l); say('back'); setNum(w, 'd', 0.3); say('thicker'); } return out; });
  for (const [t, d] of r) assert.ok(d < 0.012, `${t}: the floor is off by ${(d * 100).toFixed(1)} cm`); assert.ok(r.length >= 18); assert.deepEqual(errs, []);
});

test('the plan holds every door that opens, inwards or outwards, and papering one side of the walls does not double the plywood', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(false);
  const r = await p.evaluate(async () => { const out = [], over = svg => { const d = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement; d.setAttribute('width', d.viewBox.baseVal.width); document.body.append(d); const V = d.viewBox.baseVal; let far = 0; for (const e of d.querySelectorAll('path,text,image')) { const q = e.getBBox(); if (q.width || q.height) far = Math.max(far, -q.x, -q.y, q.x + q.width - V.width, q.y + q.height - V.height); } d.remove(); return far; };
    state.set.props = []; quickSet('room'); const base = [...state.set.props]; for (const [i, w] of base.filter(q => q.type === 'wall').entries()) for (const back of [0, 1]) { const o = { id: 'door1', type: 'flatdoor', x: w.x, z: w.z, yaw: back ? (w.yaw + 180) % 360 : w.yaw, ...(back ? { back: 1 } : {}) }; state.set.props = [...base, o]; const v = planSvg(setWalls()); out.push([`wall ${i + 1}${back ? ' the other way' : ''}`, !!hostOf(o), over(typeof v === 'string' ? v : v.svg)]); }
    state.set.props = []; quickSet('cee'); const plain = setTotals(); for (const w of state.set.props.filter(q => q.type === 'wall')) { w.finB = w.fin; w.fin = 'hanji'; } const one = setTotals(); return { out, plain: [plain.boards, plain.area], one: [one.boards, one.area], wall: one.wall, back: one.back }; });
  assert.equal(r.out.length, 8); for (const [t, host, far] of r.out) { assert.equal(host, true, t); assert.ok(far < 1, `${t}: ${far.toFixed(0)} px over the edge of the sheet`); }
  assert.deepEqual(r.one, r.plain); assert.deepEqual(r.wall.map(q => q[0]), ['hanji']); assert.equal(r.back.length, 1, 'the finish on the back is a row of its own'); near(r.back[0][1], r.one[1], 0.01, 'as large as the walls'); assert.deepEqual(errs, []);
});

test('a curtain can be hung before a window: pointed at the wall or close before it, it hangs over the middle of the window and clear of its sill; further off it stands where it is pointed', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(false);
  const r = await p.evaluate(() => { const out = [], wall = 0.06, z0 = -2 + wall, wins = Object.keys(OPENINGS).filter(k => OPENINGS[k].sill !== undefined && PROPS[k]);
    for (const w of [...wins, null]) { state.set.props = [{ id: 'w1', type: 'wall', x: 0, z: -2, yaw: 0, sx: 5, sh: 2.7, fin: 'white' }]; if (w) state.set.props.push({ id: 'o1', type: w, x: 0.6, z: -2, yaw: 0 }); startPlace('curtain'); let bad = 0, off = 0, gap = [9, 0]; for (let d = 0.02; d < 0.9; d += 0.05) { movePlace({ x: 0.7, z: z0 + d }); const o = placing.o, g = o.z - propDims(o).d / 2 - z0; if (placing.why) bad++; if (d < 0.2) { gap = [Math.min(gap[0], g), Math.max(gap[1], g)]; if (w) off = Math.max(off, Math.abs(o.x - 0.6)); } else if (d > 0.3) off = Math.max(off, Math.abs(o.x - 0.7)); }
      out.push([w || 'a wall without a window', bad, off, gap, w && SILL[w] || 0]); cancelPlace(); } return out; });
  assert.ok(r.length >= 5); for (const [k, bad, off, gap, sill] of r) { assert.equal(bad, 0, `${k}: refused`); assert.ok(off < 0.02, `${k}: ${off.toFixed(2)} m beside where it belongs`); assert.ok(gap[0] > Math.max(sill, 0.02) && gap[1] < 0.13, `${k}: ${gap.map(g => (g * 100).toFixed(1)).join(' to ')} cm off the wall, its sill stands out ${(sill * 100).toFixed(1)} cm`); } assert.deepEqual(errs, []);
});

test('the shot-size buttons leave air over the head, with every lens, picture shape and height of the camera, and give the size that was pressed', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(false);
  const r = await p.evaluate(() => { const out = []; for (const pose of ['stand', 'sit']) for (const angle of ['EYE', 'HIGH', 'LOW']) for (const asp of ['16:9', '9:16', '2.39:1']) { state.aspect = asp; for (const f of [24, 35, 85]) for (const size of ['FS', 'MLS', 'MS', 'MCU', 'CU']) { const s = cur(); s.f = f; s.cam = { x: 0, y: 1.5, z: 6, pan: 180, tilt: 0, roll: 0 }; s.A = { ...s.A, x: 0, z: 0, face: 0, pose };
      if (shotPlace({ size, angle, commit: false }) === false) continue; const o = optics(s), v = bodyInFrame(s, 'A', o); out.push([[pose, angle, asp, f + 'mm', size].join(' '), size, v ? (1 - v.topY) / 2 : -1, autoSize(s, o, 'A')]); } } return out; });
  assert.ok(r.length > 200, String(r.length)); for (const [t, size, air, is] of r) { assert.ok(air > (size === 'CU' ? 0.045 : 0.075), `${t}: ${(air * 100).toFixed(1)} % over the head`); assert.equal(is, size, t); } assert.deepEqual(errs, []);
});

// ---- the phone ----
const touch = async p => { const c = await p.context().newCDPSession(p), T = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  return async (x, y, dx, dy) => { await T('touchStart', x, y); for (let i = 1; i <= 10; i++) { await T('touchMove', x + dx * i / 10, y + dy * i / 10); await p.waitForTimeout(16); } await T('touchEnd'); await p.waitForTimeout(500); }; };

test('phone: a finger that pushes the sheet up or down changes no value on its way, on the brightness bar or the lens dial; along them it does', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin(false, { device: 'iPhone 13' }), swipe = await touch(p); await place(p, 'street');
  // [the pane, its value, the thing to put the finger on]
  for (const [pane, read, find] of [['light', () => JSON.stringify(shotLights(cur()).map(l => l.dim)), '#drawer .ax-c1-bar'], ['cam', () => String(cur().f), '#drawer .ax-ring']]) {
    await p.evaluate(n => openPane(n), pane); await p.waitForTimeout(900); const get = () => p.evaluate(`(${read})()`);
    const at = u => p.evaluate(([q, u]) => { const e = [...document.querySelectorAll(q)].find(e => { const r = e.getBoundingClientRect(); return r.width > 100 && r.height > 8; }); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.left + r.width * u, r.top + r.height / 2]; }, [find, u]);
    for (const u of [0.25, 0.5, 0.75]) { const q = await at(u), was = await get(); assert.ok(q, `${pane}: nothing to touch`); await swipe(q[0], q[1], 0, u === 0.5 ? 80 : -80); assert.equal(await get(), was, `${pane}: pushed ${u === 0.5 ? 'down' : 'up'} from ${u}`); }
    const q = await at(0.5), was = await get(); await swipe(q[0], q[1], -70, 4); assert.notEqual(await get(), was, `${pane}: drawn along`); } assert.deepEqual(errs, []);
});

test('phone: the row 시작 · 끝 · ▶ lies on no readout and not on the view buttons, in the monitor, the 3D and the top view, upright and wide pictures, still and playing', { timeout: 240_000 }, async () => {
  for (const pro of [false, true]) { const { b, p, errs } = await begin(pro, { device: 'iPhone 13' }); await place(p, 'street'); await p.evaluate(() => { const q = $('#tlMove'); q.value = 'dollyin'; q.dispatchEvent(new Event('change', { bubbles: true })); if (pane) openPane(null); cur().dur = 12; });
    for (const [m, asp, run] of [['mon', '16:9', 0], ['mon', '9:16', 0], ['mon', '16:9', 1], ['3d', '16:9', 0], ['top', '16:9', 1]]) { await p.evaluate(([m, a, run]) => { if (play) stopPlay(); state.aspect = a; setMode(m); changed(true, true); if (run) playShot(); }, [m, asp, run]); await p.waitForTimeout(900);
      const hit = await p.evaluate(() => { const R = e => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility !== 'hidden' ? r : null; }, B = R($('#kfBar .toolbar')); if (!B) return ['the row is not there']; const over = q => { const r = R(q); return r && r.left < B.right - 1 && B.left < r.right - 1 && r.top < B.bottom - 1 && B.top < r.bottom - 1; };
        return [...document.querySelectorAll('#hudTop > *'), $('.ov-tl'), $('.ov-fs'), $('#stageInfo')].filter(e => e && over(e)).map(e => (e.textContent || e.className).trim().slice(0, 30)); });
      assert.deepEqual(hit, [], `${pro ? '프로' : '간편'} ${m} ${asp}${run ? ' playing' : ''}`); }
    assert.deepEqual(errs, []); await b.close(); }
});
