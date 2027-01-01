// 도면 by hand: what a drag, a finger, the keys and the 3D view beside the plan do while a set is built on it
const test = require('node:test'), assert = require('node:assert/strict'), { open } = require('../lib/harness'), { after } = test;
const PC = { viewport: { width: 1440, height: 900 } }, PHONE = { device: 'iPhone 13' };
// a furnished room of 6 × 5 m: walls at x ±3 and z ±2.5, a door in the near wall, a sofa and a chair
const start = async (o, tool = 'pick') => { const q = await open(o); after(() => q.b.close()); await q.p.evaluate(tool => { startSt.off = true; startSave(); startRender(); newProject('t', 'empty'); const W = (a, b) => state.set.props.push(lineOf('wall', { x: a[0], z: a[1] }, { x: b[0], z: b[1] })); state.set.props = [];
  W([-3, -2.5], [3, -2.5]); W([3, -2.5], [3, 2.5]); W([3, 2.5], [-3, 2.5]); W([-3, 2.5], [-3, -2.5]); state.set.props.push(...roomFloors(state.set.props[0])); for (const [type, x, z] of [['sofa', -1.6, 0.6], ['chair', 1.6, -1.2], ['flatdoor', -1.5, 2.5]]) state.set.props.push({ id: pieceId(), type, x, z, yaw: 0 }); changed(true, true); planStart(tool); }, tool); await q.p.waitForTimeout(700); await rest(q.p); return q; };
const rest = p => p.waitForFunction(() => { const s = () => JSON.stringify(viewer), a = s(); return new Promise(r => setTimeout(() => r(s() === a), 350)); }, null, { timeout: 30_000 });
const at = (p, x, z) => p.evaluate(([x, z]) => { const q = projW(viewerBasis(wsz.W, wsz.H), { x, y: 0, z }), w = $('#world').getBoundingClientRect(); return [w.left + q.x, w.top + q.y]; }, [x, z]);
const click = async (p, x, z) => { const q = await at(p, x, z); await p.mouse.move(...q); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(160); };
// a press at a, over to c in steps; keep: the button stays down
const drag = async (p, a, c, keep) => { const [A, C] = [await at(p, ...a), await at(p, ...c)]; await p.mouse.move(...A); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(A[0] + (C[0] - A[0]) * i / 8, A[1] + (C[1] - A[1]) * i / 8); await p.waitForTimeout(25); } if (!keep) await p.mouse.up(); await p.waitForTimeout(200); };
const finger = async p => { const s = await p.context().newCDPSession(p); return (type, ...L) => s.send('Input.dispatchTouchEvent', { type, touchPoints: L.map(([x, y], id) => ({ x, y, id })) }); };
const swipe = async (p, touch, a, c) => { const [A, C] = [await at(p, ...a), await at(p, ...c)]; await touch('touchStart', A); for (let i = 1; i <= 8; i++) { await touch('touchMove', [A[0] + (C[0] - A[0]) * i / 8, A[1] + (C[1] - A[1]) * i / 8]); await p.waitForTimeout(25); } await touch('touchEnd'); await p.waitForTimeout(250); };
const piece = (p, type) => p.evaluate(t => { const o = state.set.props.find(o => o.type === t); return o && { x: +o.x.toFixed(2), z: +o.z.toFixed(2), yaw: Math.round(o.yaw || 0), dw: o.dw || 0, wall: WALLED[t] ? !!hostOf(o) : null }; }, type);
const walls = p => p.evaluate(() => state.set.props.filter(o => o.type === 'wall').map(o => [+o.x.toFixed(2), +o.z.toFixed(2), +wallLen(o).toFixed(2)]));
const near = (a, b, d, say) => assert.ok(Math.abs(a - b) <= d, `${say || ''} ${a} ≠ ${b}`), tool = p => p.evaluate(() => planTool()), steps = p => p.evaluate(() => undoS.length);

test('with a mouse: a wall, a door and furniture are carried at once, and Escape in a drag puts them back', { timeout: 150_000 }, async () => {
  const { p, errs } = await start(PC);
  // the wall on the right, not chosen before: its neighbours and the floor follow it
  await drag(p, [3, 1.2], [3.6, 1.2]); let W = await walls(p); near(W[1][0], 3.6, 0.06, 'the wall'); near(W[0][2], 6.6, 0.06, 'the wall that it meets'); near(await p.evaluate(() => { const F = state.set.props.find(o => o.type === 'floor'); return F.sx; }), 6.6, 0.06, 'the floor');
  // a door never leaves the walls, however far into the room the pointer goes
  await drag(p, [-1.5, 2.5], [0.6, 0.9]); let d = await piece(p, 'flatdoor'); assert.ok(d.wall); near(d.z, 2.5, 0.12, 'on the same wall'); near(d.x, 0.6, 0.15, 'under the pointer');
  await drag(p, [d.x, 2.5], [3.4, 0.2]); d = await piece(p, 'flatdoor'); assert.ok(d.wall); near(d.x, W[1][0], 0.12, 'on the other wall'); assert.equal(d.yaw % 180, 90);
  // Escape while the sofa is carried: it stands where it stood, and there is nothing more to undo
  const s0 = await piece(p, 'sofa'), n0 = await steps(p); await drag(p, [s0.x, s0.z], [0.2, -0.4], true); assert.notDeepEqual(await piece(p, 'sofa'), s0); await p.keyboard.press('Escape'); await p.mouse.move(700, 300); await p.mouse.up(); await p.waitForTimeout(200); assert.deepEqual([await piece(p, 'sofa'), await steps(p), await p.evaluate(() => PLAN.on)], [s0, n0, true]);
  await drag(p, [s0.x, s0.z], [-0.4, -0.6]); const s1 = await piece(p, 'sofa'); near(s1.x, -0.4, 0.2); near(s1.z, -0.6, 0.2); await p.keyboard.press('Control+z'); await p.waitForTimeout(200); assert.deepEqual(await piece(p, 'sofa'), s0); assert.deepEqual(errs, []);
});

test('the keys on the plan: tools, turning, nudging as one step; no shot changes', { timeout: 150_000 }, async () => {
  const { p, errs } = await start(PC), shots = () => p.evaluate(() => JSON.stringify([state.sel, state.shots])), was = await shots();
  const got = []; for (const k of ['w', 'd', 'f', 's', 'g', 'v']) { await p.keyboard.press(k); await p.waitForTimeout(120); got.push(await tool(p)); } assert.deepEqual(got, ['wall', 'open', 'floor', 'block', 'prop', 'pick']);
  for (const k of ['1', '2', '3', 'c', 'l', 't', 'h', 'u', 'o', 'n', 'p', 'z', 'a', 'q', 'e', ' ', '[', ']', '.', '/', 'Home']) await p.keyboard.press(k); assert.equal(await shots(), was, 'the shots are as they were'); assert.deepEqual(await p.evaluate(() => [PLAN.on, view, planTool()]), [true, 'edit', 'pick']);
  const s0 = await piece(p, 'sofa'); await click(p, s0.x, s0.z); assert.equal(await p.evaluate(() => chosen().map(o => o.type).join()), 'sofa'); const n0 = await steps(p);
  await p.keyboard.down('ArrowRight'); for (let i = 0; i < 4; i++) await p.keyboard.down('ArrowRight'); await p.keyboard.up('ArrowRight'); await p.waitForTimeout(200); near((await piece(p, 'sofa')).x, s0.x + 0.25, 0.011, 'five steps of 5 cm'); assert.equal(await steps(p), n0 + 1, 'one step to undo');
  await p.keyboard.press('r'); await p.waitForTimeout(200); assert.equal((await piece(p, 'sofa')).yaw % 180, 90); await p.keyboard.press('Control+z'); await p.waitForTimeout(150); await p.keyboard.press('Control+z'); await p.waitForTimeout(200); assert.deepEqual(await piece(p, 'sofa'), s0);
  await click(p, s0.x, s0.z); await p.keyboard.press('Delete'); await p.waitForTimeout(200); assert.equal(await piece(p, 'sofa'), undefined); await p.keyboard.press('Control+z'); await p.waitForTimeout(200); assert.deepEqual(await piece(p, 'sofa'), s0); assert.deepEqual(errs, []);
});

test('pieces chosen together with Shift are carried, copied and deleted as one, and the plan shows all that is in hand', { timeout: 150_000 }, async () => {
  const { p, errs } = await start(PC); await p.evaluate(() => { state.set.props.push({ id: pieceId(), type: 'coffee', x: -1.6, z: -0.6, yaw: 0 }); changed(true, true); planTake('pick'); }); await p.waitForTimeout(200);
  const both = async (a, c) => { await click(p, ...a); await p.keyboard.down('Shift'); await click(p, ...c); await p.keyboard.up('Shift'); await p.waitForTimeout(150); }, n = () => p.evaluate(() => state.set.props.length), at2 = () => p.evaluate(() => ['sofa', 'coffee'].map(t => { const o = state.set.props.find(o => o.type === t); return [o.x, o.z]; }));
  const a0 = await at2(), n0 = await n(); await both(a0[0], a0[1]); assert.equal(await p.evaluate(() => chosen().length), 2); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(150); const a1 = await at2(); assert.ok(a1[0][0] > a0[0][0] && Math.abs((a1[0][0] - a0[0][0]) - (a1[1][0] - a0[1][0])) < 0.001, 'both go the same way');
  await p.keyboard.press('Control+d'); { const q = await at(p, 0.9, a1[0][1]); await p.mouse.move(...q, { steps: 3 }); await p.waitForTimeout(250); } const r = await p.evaluate(() => { const s = viewerBasis(wsz.W, wsz.H), c = $('#world'), x = c.getContext('2d'), d = devicePixelRatio || 1; return [placing.o, ...placing.riders].map(o => { const q = projW(s, { x: o.x + 0.1, y: 0, z: o.z + 0.1 }), m = x.getImageData(Math.round(q.x * d), Math.round(q.y * d), 1, 1).data; return m[0] - m[1]; }); });
  assert.equal(r.length, 2); r.forEach((v, i) => assert.ok(v > 8, `piece ${i} in hand is drawn on the plan (${v})`)); await p.keyboard.press('Enter'); await p.waitForTimeout(200); assert.equal(await n(), n0 + 2); await p.keyboard.press('Control+z'); await p.waitForTimeout(200); assert.equal(await n(), n0);
  await both(...await at2()); await p.keyboard.press('Delete'); await p.waitForTimeout(200); assert.equal(await n(), n0 - 2); assert.deepEqual(errs, []);
});

test('what lies under the panel of the plan cannot be reached; the values of a chosen piece can', { timeout: 150_000 }, async () => {
  const { p, errs } = await start(PC), open = () => p.evaluate(() => [...$('#drawer').querySelectorAll('button,input,select,[tabindex]')].filter(e => !e.closest('#planPop,.dh,[inert]') && e.getClientRects().length && e.tabIndex >= 0 && getComputedStyle(e).visibility !== 'hidden').length);
  for (const t of ['pick', 'wall', 'open', 'floor', 'block', 'prop']) { await p.evaluate(t => planTake(t), t); await p.waitForTimeout(150); assert.equal(await open(), 0, t); } await p.evaluate(() => planTake('pick')); await click(p, -1.6, 0.6); await p.waitForTimeout(300); assert.ok(await open() > 5, 'the sofa'); assert.ok(await p.evaluate(() => $('#planPop').hidden));
  await p.evaluate(() => planEnd(true)); await p.evaluate(() => { openPane('set'); paneTab('set', 'build'); }); await p.waitForTimeout(400); assert.ok(await open() > 5, 'after building'); assert.deepEqual(errs, []);
});

test('walls are drawn by a drag too, a typed length stays in sight, and painting goes to the 3D view', { timeout: 150_000 }, async () => {
  const { p, errs } = await start(PC, 'wall'); await drag(p, [-1, -1], [1, -1]); let W = await walls(p); assert.equal(W.length, 5); near(W[4][2], 2, 0.06, 'its length'); assert.equal(await tool(p), 'wall');
  // Escape before the button is let go: nothing of it stays
  await p.keyboard.press('Escape'); await drag(p, [0, 0], [2, 0], true); await p.keyboard.press('Escape'); await p.mouse.up(); await p.waitForTimeout(150); assert.deepEqual([(await walls(p)).length, await p.evaluate(() => build.pts.length), await tool(p)], [5, 0, 'wall']);
  // two taps, then a number: nine metres to the right end outside the window at first
  await click(p, -2, 1.6); { const q = await at(p, 0, 1.6); await p.mouse.move(...q); } await p.waitForTimeout(150); await p.keyboard.type('9'); await p.keyboard.press('Enter'); await p.waitForTimeout(400); await rest(p); const end = await p.evaluate(() => { const o = state.set.props.filter(o => o.type === 'wall').pop(), E = wallEnds(o), V = viewerBasis(wsz.W, wsz.H); return { L: +wallLen(o).toFixed(2), aim: !!buildAim(), inside: E.every(e => { const q = projW(V, { x: e.x, y: 0, z: e.z }); return q.x > 10 && q.x < wsz.W - 10 && q.y > 10 && q.y < wsz.H - 10; }) }; });
  assert.deepEqual(end, { L: 9, aim: false, inside: true });
  // nothing chosen: 칠하기 leaves the plan, since paint is seen in the 3D view only
  await p.keyboard.press('Escape'); await p.keyboard.press('v'); await p.waitForTimeout(250); await p.locator('#planPopBody [data-paint]').click(); await p.waitForTimeout(700); assert.deepEqual(await p.evaluate(() => [PLAN.on, mode, build.tool]), [false, '3d', 'paint']); assert.deepEqual(errs, []);
});

test('under a finger: a drag across a wall slides the plan, a chosen door is carried and keeps its width, a second finger ends a drag', { timeout: 150_000 }, async () => {
  const { p, errs } = await start(PHONE), touch = await finger(p), tap = async (x, z) => { await p.touchscreen.tap(...await at(p, x, z)); await p.waitForTimeout(200); }, eye = () => p.evaluate(() => [viewer.tx, viewer.tz, viewer.dist].map(v => +v.toFixed(2)));
  const v0 = await eye(), w0 = await walls(p); await swipe(p, touch, [3, 1], [2, 1]); const v1 = await eye(); near(v1[0], v0[0] + 1, 0.25, 'the plan slid'); assert.deepEqual(await walls(p), w0); await p.evaluate(() => topViewer()); await rest(p);
  await tap(-1.5, 2.5); assert.equal(await p.evaluate(() => chosen().map(o => o.type).join()), 'flatdoor'); await swipe(p, touch, [-1.5, 2.5], [0.4, 2.5]); const d = await piece(p, 'flatdoor'); near(d.x, 0.4, 0.2, 'the door'); assert.deepEqual([d.dw, d.wall], [0, true]);
  // what can be done with what is chosen stands in a row over the tools, 완료 at the end of the row on top
  await tap(-1.6, 0.6); assert.deepEqual(await p.evaluate(() => [['#planSize', '#planTurn', '#planCopy', '#planDel'].every(q => $(q).offsetHeight >= 44), !!$('#planEye').querySelector('#planDone'), $('#planSay').textContent, chosen()[0].type]), [true, true, '소파', 'sofa']);
  // a wall by a drag; with a second finger down nothing is built and the plan is moved
  await p.locator('#planTools [data-pt="wall"]').tap(); await p.waitForTimeout(200); await swipe(p, touch, [-1, -1.4], [1, -1.4]); let W = await walls(p); assert.equal(W.length, 5); near(W[4][2], 2, 0.15, 'its length');
  await p.locator('#planCut').tap(); await p.waitForTimeout(150); const A = await at(p, -1, 1.6), C = await at(p, 1, 1.6), dist = (await eye())[2]; await touch('touchStart', A); await touch('touchMove', [A[0] + 40, A[1]]); await p.waitForTimeout(60); await touch('touchStart', [A[0] + 40, A[1]], [C[0], C[1] - 60]); await p.waitForTimeout(60); await touch('touchMove', [A[0], A[1]], [C[0] + 30, C[1] - 90]); await p.waitForTimeout(80); await touch('touchEnd'); await p.waitForTimeout(250);
  assert.deepEqual([(await walls(p)).length, await p.evaluate(() => build.pts.length)], [5, 0]); assert.ok((await eye())[2] < dist, 'two fingers apart make it larger'); assert.deepEqual(errs, []);
});

test('the 3D view beside the plan turns, takes what is in hand and chooses; it is there with one view on the screen too', { timeout: 150_000 }, async () => {
  const { p, errs } = await start(PC), pane = () => p.evaluate(() => { const q = VP.panes.find(q => q.view === '3d'), r = q.el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, az: q.v['3d'].az, dist: q.v['3d'].dist, plan: [viewer.tx, viewer.tz, viewer.dist], on: PLAN.on, mode }; }), a = await pane();
  const mid = [a.x + a.w / 2, a.y + a.h / 2]; await p.mouse.move(...mid); await p.mouse.down(); await p.mouse.move(mid[0] + 80, mid[1], { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(300); let b = await pane(); assert.ok(Math.abs(b.az - a.az) > 10); assert.deepEqual([b.plan, b.on, b.mode], [a.plan, true, 'top']);
  await p.mouse.wheel(0, -300); await p.waitForTimeout(300); const c = await pane(); assert.ok(c.dist < b.dist); assert.deepEqual(c.plan, a.plan);
  // a chair in hand: pressed on the floor of that view it stands there; a press on it later chooses it
  await p.evaluate(() => { PLAN.many = false; planTake('prop'); planHold('stool'); }); await p.waitForTimeout(200); await p.mouse.click(...mid); await p.waitForTimeout(400); const s = await piece(p, 'stool'); assert.ok(s, 'it was put down'); assert.ok(Math.abs(s.x) < 3 && Math.abs(s.z) < 2.5, JSON.stringify(s));
  await p.keyboard.press('Escape'); await p.waitForTimeout(150); assert.equal(await p.evaluate(() => chosen().length), 0); const q = await p.evaluate(() => { const o = state.set.props.find(o => o.type === 'stool'), P = VP.panes.find(q => q.view === '3d'), r = P.el.getBoundingClientRect(), s = planIn3d(P.v['3d'], P.el.clientWidth, P.el.clientHeight, V => projW(V, { x: o.x, y: 0.7, z: o.z })); return [r.left + s.x, r.top + s.y]; }); await p.mouse.click(...q); await p.waitForTimeout(300); assert.deepEqual(await p.evaluate(() => [chosen().map(o => o.type).join(), PLAN.on, mode]), ['stool', true, 'top']);
  // 화면 하나: building still shows both, and afterwards there is one view again, the 3D one
  await p.evaluate(() => { planEnd(true); document.querySelector('#vpLay [data-vp="1"]').click(); }); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => $('#app').classList.contains('vpm')), false); await p.evaluate(() => planStart('pick')); await p.waitForTimeout(700); const one = await pane(); assert.ok(one.w > 150 && one.h > 120 && one.on, JSON.stringify(one)); await p.evaluate(() => planEnd(true)); await p.waitForTimeout(500); assert.deepEqual(await p.evaluate(() => [$('#app').classList.contains('vpm'), mode]), [false, '3d']); assert.deepEqual(errs, []);
});

test('building begins with all of the set in the plan and in the 3D view, the same way round in both', { timeout: 150_000 }, async () => {
  for (const o of [PC, PHONE]) { const { p, errs } = await start(o); for (const [what, R] of [['a long house', [-10, -3, 10, 3]], ['a house away from the shot', [5, 5, 19, 15]]]) {
    await p.evaluate(R => { planEnd(true); newProject('t', 'empty'); const W = (a, b) => state.set.props.push(lineOf('wall', { x: a[0], z: a[1] }, { x: b[0], z: b[1] })), [x0, z0, x1, z1] = R; state.set.props = []; W([x0, z0], [x1, z0]); W([x1, z0], [x1, z1]); W([x1, z1], [x0, z1]); W([x0, z1], [x0, z0]); changed(true, true); planStart('pick'); }, R); await p.waitForTimeout(400); await rest(p);
    const r = await p.evaluate(([x0, z0, x1, z1]) => { const V = viewerBasis(wsz.W, wsz.H), C = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], L = C.map(([x, z]) => projW(V, { x, y: 0, z })), left = small() ? 0 : 56, plan = Math.min(...L.map(q => Math.min(q.x - left, wsz.W - q.x, q.y, wsz.H - q.y))), P = VP.panes.find(q => q.view === '3d'), out = { plan }; if (small()) return out;
      const [w, h] = [P.el.clientWidth, P.el.clientHeight], S = planIn3d(P.v['3d'], w, h, V => C.flatMap(([x, z]) => [0, 2.4].map(y => projW(V, { x, y, z })))); out.side = Math.min(...S.map(q => Math.min(q.x, w - q.x, q.y, h - q.y))); out.same = [[0, 1], [3, 2]].every(([a, b]) => Math.sign(L[a].x - L[b].x) === Math.sign(S[a * 2].x - S[b * 2].x)) && [[0, 3], [1, 2]].every(([a, b]) => Math.sign(L[a].y - L[b].y) === Math.sign(S[a * 2].y - S[b * 2].y)); return out; }, R);
    assert.ok(r.plan >= 25, `${what}: ${JSON.stringify(r)}`); if (o === PC) assert.ok(r.side > 4 && r.same, `${what}: ${JSON.stringify(r)}`); } assert.deepEqual(errs, []); }
});

test('no tree or house of the scenery stands in what is built, and beside the plan the set stands alone', { timeout: 150_000 }, async () => {
  const { p, errs } = await start(PC); await p.waitForFunction(() => !!envA, null, { timeout: 60_000 }); const R = [[5, 5, 19, 15], [-10, -3, 10, 3], [-24, -22, -8, -8]];
  const seen = bg => p.evaluate(([bg, R]) => { planEnd(true); const count = () => { glBuildStatic(); let n = 0, inside = 0; const M = new THREE.Matrix4(), v = new THREE.Vector3(), look = () => { n++; if (R.some(([a, b, c, d]) => v.x > a && v.x < c && v.z > b && v.z < d)) inside++; }; gl.back.updateMatrixWorld(true);
      gl.back.traverse(m => { if (m.isInstancedMesh) for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, M); v.setFromMatrixPosition(M); look(); } else if (m.isMesh && m.geometry.type === 'BoxGeometry') { v.copy(m.position); look(); } }); return [n, inside]; };
    newProject('t', 'empty'); state.set.bg = bg; state.set.props = []; const free = count(); const W = (a, b) => state.set.props.push(lineOf('wall', { x: a[0], z: a[1] }, { x: b[0], z: b[1] })); for (const [x0, z0, x1, z1] of R) { W([x0, z0], [x1, z0]); W([x1, z0], [x1, z1]); W([x1, z1], [x0, z1]); W([x0, z1], [x0, z0]); state.set.props.push(...roomFloors(state.set.props.at(-4))); }
    const built = count(); state.set.props = []; const again = count(); return { free, built, again, floors: 3 }; }, [bg, R]);
  for (const bg of ['street', 'city', 'forest', 'mountain', 'field']) { const r = await seen(bg); assert.ok(r.free[1] > 0, `${bg}: something stands there before ${JSON.stringify(r)}`); assert.equal(r.built[1], 0, `${bg}: ${JSON.stringify(r)}`); assert.ok(r.built[0] > r.free[0] / 3, `${bg}: the rest stays ${JSON.stringify(r)}`); assert.deepEqual(r.again, r.free, `${bg}: and it comes back`); }
  // the top of the 3D view: the dark stage while building, the sky before and after
  const top = () => p.evaluate(() => { const q = VP.panes.find(q => q.view === '3d'), c = VP.panes[VP.act] === q ? $('#world') : q.el.querySelector('canvas'), d = c.getContext('2d').getImageData(c.width * 0.4 | 0, c.height * 0.12 | 0, c.width * 0.2 | 0, 8).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += (d[i] + d[i + 1] + d[i + 2]) / 3; return Math.round(s / (d.length / 4)); });
  await p.evaluate(() => { newProject('t', 'empty'); state.set.bg = 'street'; changed(true, true); Object.assign(viewer, { pitch: 8 }); renderWorld(); }); await p.waitForTimeout(900); const sky = await top(); await p.evaluate(() => planStart('pick')); await p.waitForTimeout(900); const stage = await top(); await p.evaluate(() => { planEnd(true); Object.assign(viewer, { pitch: 8 }); renderWorld(); }); await p.waitForTimeout(900); const back = await top();
  assert.ok(sky > 70 && stage < 40 && back > 70, JSON.stringify({ sky, stage, back })); assert.deepEqual(errs, []);
});

test('building shows names and numbers only; no sentence explains how', { timeout: 150_000 }, async () => {
  for (const o of [PC, PHONE]) { const { p, errs } = await start(o); const said = await p.evaluate(async () => { const out = new Set(), wait = ms => new Promise(r => setTimeout(r, ms)), read = () => { for (const q of ['#planBar', '#planPop', '#planLine', '#planEye', '#drawer', '#toast']) { const e = $(q); if (!e) continue; const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const t = w.currentNode.textContent.trim(), h = w.currentNode.parentElement; if (t && h.getClientRects().length && /(누르|끌|밀|두드리|그으|찍|고르)(면|세요|어요|아요)|(해|어|아) 보세요|수 있어요/.test(t)) out.add(t); } } };
      for (const t of ['wall', 'open', 'floor', 'block', 'prop', 'pick']) { planTake(t); if (small()) { PLAN.pop = true; planSync(); } await wait(150); read(); } planTake('pick'); for (const t of ['sofa', 'wall', 'flatdoor', 'floor']) { chooseAll([state.set.props.find(o => o.type === t).id], false); syncSet(); syncBars(); await wait(150); read(); }
      planEnd(true); openPane('set'); paneTab('set', 'build'); for (const t of ['pick', 'wall', 'open', 'floor', 'block', 'paint']) { buildTool(t); await wait(120); read(); } return [...out]; }); assert.deepEqual(said, []); assert.deepEqual(errs, []); }
});

// an iPhone app from the home screen can be 59 px taller than what is seen of it: the room under the tools is what keeps them on the glass, as under the tabs
test('the tools under the plan keep clear of the bottom of an iPhone as the tabs do', { timeout: 90_000 }, async () => {
  const { p, errs } = await start(PHONE); const c = await p.context().newCDPSession(p); await p.setViewportSize({ width: 390, height: 844 }); await c.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 47, bottom: 34 } }); await p.waitForTimeout(500);
  const under = sel => p.evaluate(sel => innerHeight - Math.max(...[...document.querySelectorAll(sel)].filter(e => e.checkVisibility()).map(e => e.getBoundingClientRect().bottom)), sel);
  if (!await p.evaluate(() => PLAN.on)) await p.evaluate(() => planStart('wall')); await p.waitForTimeout(300); const tools = await under('#planTools button'); await p.evaluate(() => planEnd()); await p.waitForTimeout(400); const tabs = await under('.rail button');
  assert.ok(tools >= 59 && Math.abs(tools - tabs) <= 2, JSON.stringify({ tools, tabs })); assert.deepEqual(errs, []);
});
