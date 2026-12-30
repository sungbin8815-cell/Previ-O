// 탑: a plan in plain shapes, with the camera's angle and the lamps' directions to switch; 도면: building on it with the 3D view beside it
const test = require('node:test'), assert = require('node:assert/strict'), { open } = require('../lib/harness'), { after } = test;
const start = async o => { const q = await open(o); after(() => q.b.close()); await q.p.evaluate(() => { startSt.off = true; startSave(); startRender(); newProject('t', 'empty'); state.set.props = []; changed(true, true); }); await q.p.waitForTimeout(700); return q; };
const at = (p, x, z) => p.evaluate(([x, z]) => { const q = projW(viewerBasis(wsz.W, wsz.H), { x, y: 0, z }), w = $('#world').getBoundingClientRect(); return [w.left + q.x, w.top + q.y]; }, [x, z]);
const tap = async (p, touch, x, z) => { const q = await at(p, x, z); if (touch) await p.touchscreen.tap(...q); else { await p.mouse.move(...q); await p.mouse.click(...q); } await p.waitForTimeout(160); };
const rest = p => p.waitForFunction(() => { const s = () => JSON.stringify(viewer), a = s(); return new Promise(r => setTimeout(() => r(s() === a), 350)); }, null, { timeout: 30_000 });
const plan = async p => { await p.evaluate(() => { buildToggle(true); $('#bPaper').click(); }); await p.waitForTimeout(300); await rest(p); };
const kinds = p => p.evaluate(() => state.set.props.map(o => o.type).sort().join());

for (const [name, opt, touch] of [['a computer', { viewport: { width: 1440, height: 900 } }, false], ['a phone', { device: 'iPhone 13' }, true]]) test('building on the plan: ' + name, { timeout: 180_000 }, async () => {
  const { p, errs } = await start(opt); await plan(p); const go = (x, z) => tap(p, touch, x, z);
  assert.deepEqual(await p.evaluate(() => ({ on: PLAN.on, mode, tool: build.tool, bar: !$('#planBar').hidden })), { on: true, mode: 'top', tool: 'wall', bar: true });
  // on a computer the 3D view lives beside the plan; a phone shows the plan alone, nearly as large as the screen
  if (touch) assert.deepEqual(await p.evaluate(() => { const w = $('#world').getBoundingClientRect(); return [w.width === innerWidth, w.height > innerHeight * 0.75, $('#pip').offsetHeight, ['.ov-tr', '.ov-fs', '.rail', '.shots'].filter(q => $(q) && $(q).offsetHeight).join()]; }), [true, true, 0, '']);
  else { const live = await p.evaluate(() => { const w = $('#world').getBoundingClientRect(), d = VP.panes.find(q => q.view === '3d').el.getBoundingClientRect(); return { w: d.width, h: d.height, apart: d.left >= w.right - 1, wide: w.width > d.width }; }); assert.ok(live.w > 150 && live.h > 120 && live.apart && live.wide, JSON.stringify(live)); }
  for (const c of [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]]) await go(...c); assert.equal(await kinds(p), 'wall,wall,wall'); await go(-1.5, -1.5);
  assert.equal(await kinds(p), 'floor,wall,wall,wall,wall', 'the floor lays itself'); assert.deepEqual(await p.evaluate(() => { const f = state.set.props.find(o => o.type === 'floor'); return [f.x, f.z, f.sx, f.sd].map(v => +v.toFixed(2)); }), [0, 0, 3, 3]);
  await p.evaluate(() => undo()); assert.equal(await kinds(p), 'wall,wall,wall', 'one step back takes the wall and its floor'); await p.evaluate(() => redo()); assert.equal(await kinds(p), 'floor,wall,wall,wall,wall');
  // a door: one press on a wall; beside a wall it says so and nothing is put down. The tool stays in hand
  await p.evaluate(() => { planTake('open'); planHold('flatdoor'); }); await p.waitForTimeout(200); await go(0, 0.3); assert.equal(await kinds(p), 'floor,wall,wall,wall,wall'); await go(0, 1.5); assert.equal(await kinds(p), 'flatdoor,floor,wall,wall,wall,wall'); assert.ok(await p.evaluate(() => !!hostOf(state.set.props.find(o => o.type === 'flatdoor')) && !!placing && PLAN.wait));
  // furniture: the same, and with 여러 개 놓기 off the hand is empty after one
  await p.evaluate(() => { planTake('prop'); planHold('chair'); }); await go(0.9, 0.9); await go(-0.9, 0.9); assert.equal(await p.evaluate(() => state.set.props.filter(o => o.type === 'chair').length), 2);
  await p.evaluate(() => { PLAN.many = false; planHold('chair'); }); await go(-0.9, -0.9); assert.deepEqual(await p.evaluate(() => [state.set.props.filter(o => o.type === 'chair').length, placing, planTool()]), [3, null, 'pick']);
  // the list of furniture never lies over the plan on a computer, and stays open while pieces are put down
  if (!touch) assert.deepEqual(await p.evaluate(() => { planTake('prop'); planHold('chair'); const w = $('#world').getBoundingClientRect(), q = $('#planPop').getBoundingClientRect(); cancelPlace(); return [$('#planPop').hidden, q.left >= w.right || q.right <= w.left]; }), [false, true]);
  // while building, a computer shows the plan, the 3D view and what can be chosen; the rest steps aside and comes back after
  const others = () => p.evaluate(() => ['.palette', '.shots', '.rail', '#vf'].filter(q => { const e = $(q); return e.offsetWidth && e.offsetHeight; })); if (!touch) assert.deepEqual([await others(), await p.evaluate(() => $('#worldwrap').getBoundingClientRect().left < 4)], [[], true]);
  // every button can be hit with a finger
  await p.evaluate(() => planTake('prop')); await p.waitForTimeout(300); if (touch) assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#planBar button,#planLine button,#planEye button,#planFind')].map(b => [b.id || b.textContent.trim(), b.getBoundingClientRect()]).filter(([, r]) => r.width && (r.width < 43.5 || r.height < 43.5)).map(([n, r]) => `${n} ${r.width}×${r.height}`)), []);
  await p.click('#planDone'); await p.waitForTimeout(700); assert.deepEqual(await p.evaluate(() => ({ on: PLAN.on, mode, bar: $('#planBar').hidden, hand: placing, tool: build.tool, first: VP.panes[0].view })), { on: false, mode: '3d', bar: true, hand: null, tool: 'pick', first: '3d' }); if (!touch) assert.equal((await others()).length, 4); assert.deepEqual(errs, []);
});

test('the floor of a room follows its walls: an L, a room against another, a wall across, a slanted room', { timeout: 120_000 }, async () => {
  const { p, errs } = await start({ viewport: { width: 1440, height: 900 } });
  const lay = P => p.evaluate(P => { buildTool('wall'); buildFree = true; try { for (const [x, z] of P) buildTap({ x, z, y: 0 }); } finally { buildFree = false; } buildTool('pick'); const F = state.set.props.filter(o => o.type === 'floor'); return { n: F.length, area: +F.reduce((a, f) => a + f.sx * f.sd, 0).toFixed(2) }; }, P);
  assert.deepEqual(await lay([[0, 0], [5, 0], [5, 2], [2, 2], [2, 5], [0, 5], [0, 0]]), { n: 2, area: 16 }, 'an L in two pieces that do not overlap');
  assert.deepEqual(await lay([[5, 0], [8, 0], [8, 2], [5, 2]]), { n: 3, area: 22 }, 'begun and closed on the walls of the first');
  assert.deepEqual(await lay([[0, 3], [2, 3]]), { n: 3, area: 22 }, 'a wall across a room that has its floor adds none');
  assert.equal((await lay([[-4, 0], [-1, 0], [-1, 4]])).n, 3, 'open: none'); assert.equal((await lay([[-1, 4], [-4, 0]])).n, 4, 'slanted: one that covers it'); assert.deepEqual(errs, []);
});

test('the top view is a plan on paper; the camera angle and the lamps can be switched off and stay so', { timeout: 120_000 }, async () => {
  const { p, errs } = await start({ device: 'iPhone 13' }); await p.evaluate(() => { newProject('t', 'set:cafe'); setMode('top'); }); await p.waitForTimeout(900); await rest(p); await p.waitForTimeout(1200);
  const look = () => p.evaluate(() => { flushWorld(); const c = $('#world'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let paper = 0, fov = 0, beam = 0, n = 0; for (let i = 0; i < d.length; i += 4) { const [r, g, b] = [d[i], d[i + 1], d[i + 2]]; n++; if (r > 235 && g > 232 && b > 225) paper++; if (g > r + 1 && r > b + 12) fov++; if (r > 225 && r > b + 40 && r > g + 8) beam++; } return { paper: paper / n, fov, beam }; });
  const on = await look(); assert.ok(on.paper > 0.6, JSON.stringify(on)); assert.ok(on.fov > 300 && on.beam > 2000, JSON.stringify(on));
  const press = async k => { await p.locator(`#planEye [data-pshow="${k}"]`).tap(); await p.waitForTimeout(250); return look(); }; const a = await press('beam'); assert.ok(a.beam < on.beam * 0.3, JSON.stringify([on, a])); const b = await press('fov'); assert.ok(b.fov < a.fov * 0.2, JSON.stringify([a, b]));
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#planEye [data-pshow]')].map(b => b.getAttribute('aria-pressed'))), ['false', 'false', 'true']); await p.reload(); await p.waitForTimeout(1200); assert.deepEqual(await p.evaluate(() => PLAN.show), { fov: false, beam: false }); assert.deepEqual(errs, []);
});

test('every fixture and grip in the catalogue has its own drawing on the plan, and every piece the one meant for it', { timeout: 120_000 }, async () => {
  const { p, errs } = await start({ viewport: { width: 1440, height: 900 } });
  // the drawings go by a piece's id: none is misspelt, each can be drawn, and what a word in the English name could mislead (a street lamp, a playground slide, a phone booth) is right
  assert.deepEqual(await p.evaluate(() => { const x = Object.assign(document.createElement('canvas'), { width: 60, height: 60 }).getContext('2d', { willReadFrequently: true }), blank = []; for (const type in PROPS) { if (PROPS[type].wall || PROPS[type].free) continue; x.clearRect(0, 0, 60, 60); const d = propDims({ type }), k = 40 / Math.max(d.w, d.d); planPiece(x, q => 30 + q * k, q => 30 + q * k, k, { id: 'a', type, x: 0, z: 0, yaw: 0 }); const D = x.getImageData(0, 0, 60, 60).data; let n = 0; for (let i = 3; i < D.length; i += 4) if (D[i]) n++; if (n < 8) blank.push(type); }
    return { unknown: [...PLAN_KINDS.keys(), ...PLAN_SYM.keys()].filter(t => !PROPS[t]), plain: Object.keys(PROPS).filter(t => !PROPS[t].wall && !PROPS[t].free && planKind(t) === 'sym' && !PLAN_SYM.has(t)).join(' '), blank, kinds: ['lamp', 'streetsign', 'slide', 'phonebooth', 'sofa', 'bed'].map(planKind) }; }), { unknown: [], plain: 'stairs photoframe frame3 frame4 frame2 frame1 mirror2 poster calendar wallclock corkboard xraybox dartboard', blank: [], kinds: ['pole', 'pole', 'sym', 'sym', 'sofa', 'bed'] });
  const r = await p.evaluate(() => { const c = document.createElement('canvas'); c.width = c.height = 200; const x = c.getContext('2d', { willReadFrequently: true }), blank = [], kinds = new Set(); PLAN.sx = PLAN.sz = 1; const ink = () => { const d = x.getImageData(0, 0, 200, 200).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; };
    for (const f of FIXTURES) { x.clearRect(0, 0, 200, 200); const l = { fx: f.id, x: 0, y: 2, z: 0 }; kinds.add(lampKind(l)); planLamp(x, 100, 100, { l, K: 5600, D: { x: 0, y: -0.3, z: -1 } }, 60, false); if (ink() < 40) blank.push(f.id); }
    for (const id in GRIPS) { x.clearRect(0, 0, 200, 200); planGrip(x, q => 100 + q * 40, q => 100 + q * 40, { fx: id, x: 0, y: 1.5, z: 0, yaw: 0, pan: 0 }); if (ink() < 20) blank.push(id); }
    return { blank, kinds: [...kinds].sort(), soft: lampKind({ fx: 'cob300', mod: 'dome' }), ball: lampKind({ fx: 'cob300', mod: 'lantern' }) }; });
  assert.deepEqual(r.blank, []); assert.deepEqual([r.soft, r.ball], ['soft', 'china']); assert.deepEqual(r.kinds, ['balloon', 'china', 'cob', 'flo', 'fresnel', 'led', 'leko', 'open', 'panel', 'par', 'practical', 'street', 'tube']); assert.deepEqual(errs, []);
});
