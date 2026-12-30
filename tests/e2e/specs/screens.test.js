// What stands where on the screen, and what a tap on it does: phone, upright tablet, computer.
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const { pic } = require('../lib/pic');
const PC = { viewport: { width: 1440, height: 900 } }, IPHONE = { device: 'iPhone 13' };
// a project on the screen, without the first guide
const go = async (o, pro, kind) => { const r = await open(o); after(() => r.b.close()); await blank(r.p, pro); if (kind) await r.p.evaluate(async k => { await newProject('시험', k); await new Promise(r => setTimeout(r, 1800)); }, kind);
  await r.p.evaluate(() => { startSt.off = true; startRender(); }); await r.p.waitForTimeout(400); return r; };
const box = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); if (!e || !e.getClientRects().length) return null; const b = e.getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom, w: b.width, h: b.height }; }, sel);
const over = (a, b) => { assert.ok(a && b, 'both stand on the screen'); return a.l < b.r - 1 && b.l < a.r - 1 && a.t < b.b - 1 && b.t < a.b - 1; };

test('휴대폰 프로: 값 판 바로 아래에 그 값의 다이얼이 온전히 있다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(IPHONE, true); await p.evaluate(() => { openPane('cam'); paneTab('cam', 'shoot'); }); await p.waitForTimeout(1500);
  for (const v of ['lens', 'iris', 'focus', 'sh', 'iso', 'nd', 'wb']) { await p.click(`#camVals [data-cv="${v}"]`); await p.waitForTimeout(700);
    const r = await p.evaluate(() => { const vis = e => e.getClientRects().length && e.getBoundingClientRect().height > 20, b = document.querySelector('#camVals').getBoundingClientRect().bottom, d = document.querySelector('#drawer').getBoundingClientRect().bottom;
      const c = [...document.querySelectorAll('.pane[data-pane="cam"] .csub:not([hidden]) :is(.ax-ring,.ax-chips,[role=slider])')].filter(vis).map(e => e.getBoundingClientRect()).sort((x, y) => x.top - y.top)[0]; return c && { gap: Math.round(c.top - b), whole: c.bottom <= Math.min(d, innerHeight) }; });
    assert.ok(r, `${v}: a control`); assert.ok(r.gap >= 0 && r.gap <= 40, `${v}: ${r.gap}px under the board`); assert.equal(r.whole, true, `${v}: whole`); } assert.deepEqual(errs, []);
});

test('간편의 렌즈 다이얼은 이름 붙은 여섯 눈금, 휴대폰 아래 탭의 무빙은 한 번에 열린다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(IPHONE, false); assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#rail .ax-host button')].filter(b => b.getClientRects().length).map(b => [b.getBoundingClientRect().left, b.innerText.trim()]).sort((x, y) => x[0] - y[0]).map(x => x[1])), ['카메라', '무빙', '인물', '장소', '빛']);
  await p.click('#rail [data-pane="shot"]'); await p.waitForTimeout(400); assert.deepEqual(await p.evaluate(() => [pane, !document.querySelector('.pane[data-pane="shot"] .ptab[data-tab="move"]').hidden]), ['shot', true]);
  await p.click('#rail [data-pane="cam"]'); await p.waitForFunction(() => { const d = document.querySelector('.pane[data-pane="cam"]'); return d && /초광각/.test(d.innerText); }, null, { timeout: 10_000 });
  const t = await p.evaluate(() => document.querySelector('.pane[data-pane="cam"]').innerText); for (const n of ['초광각', '광각', '표준', '눈과 비슷', '인물']) assert.ok(t.includes(n), n); assert.deepEqual(errs, []);
});

test('간편의 조명 판: 밝기를 내리면 그림이 어두워지고 노출은 따라 올라가지 않는다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(IPHONE, false, 'set:interrogation'); await p.click('#rail [data-pane="light"]'); await p.waitForTimeout(1200);
  const r = await p.evaluate(async () => { const s = cur(), a = faceLight(s).ev, was = [s.iso, s.N, s.nd]; const row = document.querySelector('.pane[data-pane="light"] input[type=range]'); if (!row) return 'no dimmer row'; row.value = +row.min + (row.max - row.min) * 0.25; row.dispatchEvent(new Event('input', { bubbles: true })); row.dispatchEvent(new Event('change', { bubbles: true })); await new Promise(r => setTimeout(r, 700)); return { d: faceLight(cur()).ev - a, same: JSON.stringify([cur().iso, cur().N, cur().nd]) === JSON.stringify(was) }; });
  assert.ok(r.d < -1, JSON.stringify(r)); assert.equal(r.same, true); assert.deepEqual(errs, []);
});

test('놓인 가구를 고르면 목록 대신 그 가구의 칸이 서고 「목록」으로 돌아온다', { timeout: 180_000 }, async () => {
  for (const o of [IPHONE, PC]) { const { p, errs } = await go(o, true, 'set:cafe'); await p.evaluate(() => { openPane('set'); selObj = { id: state.set.props[0].id, kind: 'prop' }; paneTab('set', 'furni'); syncBars(); syncSet(); }); await p.waitForTimeout(700);
    const see = () => p.evaluate(() => ({ edit: !!document.querySelector('.pane[data-pane="set"] .ptab.editing .edit h4 [data-back]'), sel: !!selObj })); assert.deepEqual(await see(), { edit: true, sel: true });
    await p.evaluate(() => document.querySelector('.pane[data-pane="set"] .ptab.editing .edit h4 [data-back]').click()); await p.waitForTimeout(400); assert.deepEqual(await see(), { edit: false, sel: false }); assert.deepEqual(errs, []); }
});

test('가구는 몸통을 눌러 고르고, 처음 끌기로는 움직이지 않는다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go({ viewport: { width: 1000, height: 760 } }, true); // one view, the 3D scene
  await p.evaluate(async () => { setVp('1'); setMode('3d'); state.set.props = [{ id: 'f1', type: 'table', x: 1.6, z: 0.4, yaw: 0 }]; cur().A.x = -1.6; propDirty(); changed(true); renderAll(); await new Promise(r => setTimeout(r, 1200)); });
  // where the table's body stands on the page now
  const body = () => p.evaluate(() => { renderWorld(); flushWorld(); const h = document.querySelector('#world').getBoundingClientRect(), v = worldHandles.find(x => x.t === 'obj' && x.id === 'f1'); return { x: h.left + v.x, y: h.top + v.y }; }), at = await body();
  const pos = () => p.evaluate(() => { const o = state.set.props[0]; return [o.x, o.z].map(v => +v.toFixed(2)).join(); }), p0 = await pos();
  await p.mouse.move(at.x, at.y); await p.mouse.down(); await p.mouse.move(at.x + 60, at.y + 10, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(300); assert.equal(await pos(), p0, 'a drag on something not picked turns the view');
  const at2 = await body(); assert.ok(Math.hypot(at2.x - at.x, at2.y - at.y) > 8, 'the view turned');
  await p.mouse.click(at2.x, at2.y); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => selObj && selObj.id), 'f1'); assert.deepEqual(errs, []);
});

test('방을 좁혀도 창은 벽에 붙고 카메라와 인물은 방 안에 있다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(IPHONE, false, 'set:living'); await p.click('#rail [data-pane="set"]'); await p.waitForTimeout(900);
  const r = await p.evaluate(async () => { const out = []; for (const py of [30, 5, 15]) { document.querySelector(`#roomSeg [data-py="${py}"]`).click(); await new Promise(r => setTimeout(r, 500)); const rm = roomInfo(), s = cur(), half = rm.side / 2, wins = state.set.props.filter(o => WALLED[o.type] && !/^(wall|floor)$/.test(o.type)).map(o => Math.min(Math.abs(Math.abs(o.x) - half), Math.abs(Math.abs(o.z) - half)));
    out.push({ py, cam: inRoom(s.cam, rm), A: Math.abs(s.A.x) < half && Math.abs(s.A.z) < half, off: Math.max(...wins, 0) < 0.35, n: wins.length > 0 }); } return out; });
  for (const o of r) assert.deepEqual(o, { py: o.py, cam: true, A: true, off: true, n: true }); assert.deepEqual(errs, []);
});

test('안내 문구는 놓기 막대와 물건 막대를 가리지 않고, 한 줄이 눌리지 않는다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(IPHONE, false, 'set:cafe');
  await p.evaluate(() => { selObj = { id: 'SUBJ_A', kind: 'subj', k: 'A' }; syncBars(); toast('짧은 안내'); }); await p.waitForTimeout(500); assert.ok(!over(await box(p, '#toast'), await box(p, '#objBar .toolbar')), 'the object bar');
  await p.evaluate(() => { selObj = null; startPlace('table'); toast('짧은 안내'); }); await p.waitForTimeout(500); const t = await box(p, '#toast'); assert.ok(!over(t, await box(p, '#placeBar .toolbar')), 'the placing bar'); assert.ok(t.h < 60 && t.w > 60, JSON.stringify(t)); assert.deepEqual(errs, []);
});

test('카메라 이동 속도는 화면이 느리게 그려져도 같다; 패드와 높이 레버가 카메라를 움직인다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(IPHONE, true); await p.evaluate(() => setMode('mon')); await p.waitForTimeout(500);
  const hold = (k, slow, ms = 900) => p.evaluate(async ([k, slow, ms]) => { const s = cur(), a = { ...s.cam }, b = document.querySelector(`#movePad [data-mv="${k}"]`), o = { bubbles: true, cancelable: true, pointerId: 7, isPrimary: true, pointerType: 'touch', button: 0 }; const f = drawMonitor; if (slow) drawMonitor = function () { const t = performance.now(); while (performance.now() - t < 120); return f.apply(this, arguments); };
    const t0 = performance.now(); b.dispatchEvent(new PointerEvent('pointerdown', o)); await new Promise(r => setTimeout(r, ms)); for (let i = 0; i < 4; i++) await new Promise(requestAnimationFrame); /* a busy machine: at least a few steps */ const t1 = performance.now(); b.dispatchEvent(new PointerEvent('pointerup', o)); await new Promise(r => setTimeout(r, 250)); drawMonitor = f; const c = cur().cam; return { v: Math.hypot(c.x - a.x, c.y - a.y, c.z - a.z) / ((t1 - t0) / 1000), up: c.y - a.y }; }, [k, slow, ms]);
  const fast = await hold('b', false), slow = await hold('b', true); assert.ok(fast.v > 0.1, `moves ${fast.v}`); assert.ok(slow.v > fast.v * 0.55 && slow.v < fast.v * 1.8, `m/s ${fast.v.toFixed(2)} drawn fast, ${slow.v.toFixed(2)} drawn slowly`);
  assert.ok((await hold('u', false, 500)).up > 0.05); assert.ok((await hold('d', false, 500)).up < -0.05); assert.deepEqual(errs, []);
});

test('자세는 그림으로 고르고 관절은 접혀 있다 (간편); 프로는 관절이 펼쳐져 있다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(IPHONE, false); await p.evaluate(() => { openPane('person'); paneTab('person', 'pose'); }); await p.waitForFunction(() => [...document.querySelectorAll('.pane[data-pane="person"] i.pthumb[data-pic]')].filter(e => e.getClientRects().length).length >= 6, null, { timeout: 15_000 });
  const r = await p.evaluate(() => { const v = e => e && e.getClientRects().length > 0, d = document.querySelector('.pane[data-pane="person"]'); return { pics: [...d.querySelectorAll('i.pthumb[data-pic]')].filter(e => v(e) && /url/.test(getComputedStyle(e).backgroundImage)).length, sliders: [...d.querySelectorAll('input[type=range]')].filter(e => { const h = e.closest('details'); return v(e) && (!h || h.open); }).length }; });
  assert.ok(r.pics >= 6, `${r.pics} pose pictures`); assert.ok(r.sliders <= 1, `${r.sliders} joint sliders open`); assert.deepEqual(errs, []);
});

test('찾기: 일상말로 가구와 조명을 찾아 바로 놓는다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(PC, false);
  const find = async q => { await p.keyboard.press('Control+k'); await p.fill('#cmdInput', q); await p.waitForTimeout(300); const id = await p.evaluate(() => document.querySelector('#cmdList .cmdrow').dataset.cmd); await p.keyboard.press('Enter'); await p.waitForTimeout(400); return id; };
  assert.equal(await find('의자'), 'prop:chair'); assert.equal(await p.evaluate(() => { const t = placing && placing.o.type; confirmPlace(); return t + state.set.props.length; }), 'chair1');
  const n = await p.evaluate(() => cur().lights.length); assert.match(await find('프레넬'), /^fx:/); assert.equal(await p.evaluate(() => cur().lights.length), n + 1); assert.deepEqual(errs, []);
});

test('놓는 동안 실제 모양이 보이고, 놓을 수 없는 자리는 빨갛다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(PC, false, 'set:living');
  const r = await p.evaluate(async () => { startPlace('table'); await new Promise(r => setTimeout(r, 500)); const ghost = () => { let n = 0, bad = 0; const g = gl.parts.ghost || gl.ghost; if (!g) return null; g.traverse(m => { if (m.isMesh) { n++; if (m.material === gl.mats.ghostBad) bad++; } }); return { n: n > 0, bad: bad > 0 }; }; renderWorld(); flushWorld(); const a = ghost(), whyA = !!placing.why; const f = state.set.props.find(o => /sofa/.test(o.type)); movePlace({ x: f.x, z: f.z }); renderWorld(); flushWorld(); const b = ghost(), whyB = !!placing.why; cancelPlace(); return { a, whyA, b, whyB }; });
  assert.deepEqual(r.a, { n: true, bad: r.whyA }); assert.equal(r.whyB, true); assert.deepEqual(r.b, { n: true, bad: true }); assert.deepEqual(errs, []);
});

test('태블릿 세로: 휴대폰과 같은 배치, 시트는 화면 폭을 다 쓰고 창은 가운데에 선다; 휴대폰에서는 창이 화면을 채운다', { timeout: 240_000 }, async () => {
  for (const [W, H, tab] of [[768, 1024, true], [834, 1194, true], [430, 932, false]]) { const { p, errs } = await go({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true }, true); await p.evaluate(() => openPane('set')); await p.waitForTimeout(900);
    const d = await box(p, '#drawer'), rail = await box(p, '#rail'), st = await box(p, '#stage'); assert.ok(d.w >= W - 1, `${W}: the sheet is ${d.w} wide`); assert.ok(rail.b >= H - 40 && rail.w >= W - 1, `${W}: tabs along the bottom`); assert.ok(st.w >= W - 1 && d.h < H * 0.5, `${W}: the picture keeps its room`);
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true); await p.evaluate(() => { openPane(null); openCall(); }); await p.waitForTimeout(500); const m = await box(p, '#callModal > .msheet');
    if (tab) assert.ok(m.t > 20 && m.b < H - 20 && Math.abs(m.t - (H - m.b)) < 4, `${W}: a window in the middle ${JSON.stringify(m)}`); else assert.deepEqual([m.l, m.t, m.w, m.h].map(Math.round), [0, 0, W, H]);
    for (const id of ['questCard', 'infoModal']) if (!tab) assert.deepEqual(await p.evaluate(id => { const e = document.getElementById(id); e.hidden = false; const q = e.querySelector('.msheet').getBoundingClientRect(); e.hidden = true; return [q.left, q.width].map(Math.round); }, id), [0, W], id);
    assert.deepEqual(errs, []); }
});

test('컴퓨터: 연 도구가 오른쪽 목록에 표시되고, 작은 모니터는 위쪽 막대를 덮지 않으며, 물건 막대는 한 줄이다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go({ viewport: { width: 1280, height: 800 } }, false, 'set:cafe'); await p.evaluate(() => { setVp('1'); setMode('3d'); }); await p.waitForTimeout(700);
  const lit = await p.evaluate(() => { const b = [...document.querySelectorAll('#rail .ax-host')].find(h => h.dataset.for && document.getElementById(h.dataset.for)?.dataset.pane === pane) || [...document.querySelectorAll('#rail [data-pane]')].find(b => b.dataset.pane === pane); return pane && b ? document.querySelector(`#rail [data-pane="${pane}"]`).getAttribute('aria-pressed') : 'no panel'; }); assert.equal(lit, 'true');
  const pip = await box(p, '#pip'); for (const s of ['.ov-tr', '.ov-tl', '#modeSeg']) assert.ok(!over(pip, await box(p, s)), s);
  await p.evaluate(() => { selObj = { id: 'SUBJ_A', kind: 'subj', k: 'A' }; syncBars(); }); await p.waitForTimeout(400); const o = await box(p, '#objBar .toolbar'); assert.ok(o.h <= 56, `one row, ${o.h}px`); assert.ok(!over(o, await box(p, '#pip'))); assert.deepEqual(errs, []);
});

test('직접 지은 벽의 닫힌 문이 인물을 가리면 벽과 함께 떼고, 열린 문과 창으로는 들여다본다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(PC, true, 'empty'); const seen = o => p.evaluate(o => { state.set.props = []; const W = (a, b) => state.set.props.push(lineOf('wall', { x: a[0], z: a[1] }, { x: b[0], z: b[1] })), s = cur(); W([-2, -1.5], [2, -1.5]); W([-2, 1.5], [2, 1.5]); if (o) state.set.props.push({ id: pieceId(), yaw: 0, z: -1.5, ...o }); Object.assign(s.A, { x: 0, z: 0 }); Object.assign(s.cam, { x: 0, y: 1.5, z: -3.6, pan: 0, tilt: 0 }); s.walls = {}; changed(true, true);
    const near = state.set.props[0].id; renderShot(document.createElement('canvas').getContext('2d'), 160, 90, s, { labels: false, lit: true, slot: 'thumb' }); const door = o && gl.set.pcs.get(state.set.props[2].id); return [Object.keys(wildFree(s)).join() === near, wildAny(s), door ? !!door.off : null]; }, o);
  assert.deepEqual(await seen(null), [true, true, null], 'a wall alone'); for (const type of ['flatdoor', 'door2', 'doorslide', 'doorsteel', 'winhanok']) assert.deepEqual(await seen({ type, x: 0, ...(type === 'winhanok' ? { sill: 0.6 } : {}) }), [true, true, true], type);
  assert.deepEqual(await seen({ type: 'flatdoor', x: 1.2 }), [true, true, true], 'a door beside the line goes with its wall'); for (const o of [{ type: 'flatdoor', open: 90 }, { type: 'doorglass' }, { type: 'opening' }, { type: 'winbig' }]) assert.deepEqual(await seen({ x: 0, ...o }), [false, false, false], JSON.stringify(o)); assert.deepEqual(errs, []);
});

test('물건을 찍은 컷은 그 물건을 가리는 벽만 떼고, 벽은 샷마다 손으로 떼고 세울 수 있다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(PC, true, 'empty'); const look = o => p.evaluate(o => { const s = cur(); if (o) { Object.assign(s.cam, o); const la = lookAngles(s.cam, { x: 0.4, y: 0.6, z: 0 }); s.cam.pan = la.pan; s.cam.tilt = la.tilt; s.f = 50; changed(true, true); renderAll(); } const it = insertOf(s); return { of: it && it.o.type, out: Object.keys(wildFree(s)).map(id => state.set.props.findIndex(w => w.id === id)).join(), hand: s.walls ? Object.values(s.walls).join() : null, told: /벽 뗌/.test($('.vfbox').innerText) }; }, o);
  await p.evaluate(() => { state.set.props = []; const W = (a, b) => state.set.props.push(lineOf('wall', { x: a[0], z: a[1] }, { x: b[0], z: b[1] })); W([0, -2.5], [0, 2.5]); W([3, -2.5], [3, 2.5]); state.set.props.push({ id: pieceId(), type: 'plant', x: 0.4, z: 0, yaw: 0 }); Object.assign(cur().A, { x: -1.5, z: 0 }); changed(true, true); });
  assert.deepEqual(await look({ x: 2.2, y: 1.1, z: 0 }), { of: 'plant', out: '', hand: null, told: false }, 'the wall behind the plant stays, though the person stands behind it');
  assert.deepEqual(await look({ x: 3.8, y: 1.1, z: 0 }), { of: 'plant', out: '1', hand: null, told: true }, 'the one before it goes');
  const press = async (i, out) => { await p.evaluate(i => { chooseAll([state.set.props[i].id], false); openPane('set'); syncSet(); }, i); await p.waitForTimeout(250); await p.locator('#propEdit button:visible').filter({ hasText: out ? '이 샷에 다시 넣기' : '이 샷에서 떼기' }).first().click(); await p.waitForTimeout(250); return look(); };
  assert.deepEqual(await press(1, true), { of: 'plant', out: '', hand: '0', told: false }, 'put back by hand'); assert.equal((await press(1)).hand, null, 'and left to the rule again'); assert.deepEqual(await press(0), { of: 'plant', out: '0,1', hand: '1', told: true }, 'taken out by hand');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(300); assert.deepEqual(await look(), { of: 'plant', out: '1', hand: null, told: true }, 'one step to undo'); assert.deepEqual(errs, []);
});

test('카메라가 방 밖에 서면 그 벽을 떼고 보여 주고, 벽이 가리면 떼고 찍을 수 있다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(PC, true, 'set:living');
  const r = await p.evaluate(async () => { const s = cur(), rm = roomInfo(), c = document.createElement('canvas'); c.width = 160; c.height = 90; const x = c.getContext('2d', { willReadFrequently: true }), look = () => { renderShot(x, 160, 90, s, { labels: false, lit: true, slot: 'thumb' }); const d = x.getImageData(0, 0, 160, 90).data, seen = new Set(); for (let i = 0; i < d.length; i += 16) seen.add((d[i] >> 4) + ',' + (d[i + 1] >> 4) + ',' + (d[i + 2] >> 4)); return seen.size; };
    s.A.x = 0; s.A.z = 0; const wall = rm.side / 2; Object.assign(s.cam, { x: 0, y: 1.4, z: -(wall + 1.5) }); const la = lookAngles(s.cam, { x: 0, y: 1.2, z: 0 }); s.cam.pan = la.pan; s.cam.tilt = la.tilt; s.f = 24; changed(true); renderAll(); await new Promise(r => setTimeout(r, 600)); return { off: wildWalls(s.cam, rm).filter(Boolean).length, colours: look(), txt: document.querySelector('.vfbox').innerText }; });
  assert.equal(r.off, 1); assert.ok(r.colours > 25, `${r.colours} colours: more than a grey wall`); assert.match(r.txt, /벽 뗌/); assert.deepEqual(errs, []);
});

test('깊은 칸에 초점이 가도 앱 전체가 밀려 올라가지 않는다; 카메라 한 걸음은 목록을 다시 만들지 않는다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(IPHONE, true, 'set:cafe'); await p.evaluate(() => { openPane('light'); paneTab('light', 'add'); }); await p.waitForTimeout(900);
  assert.equal(await p.evaluate(() => { const f = [...document.querySelectorAll('#drawer input, #drawer select, #drawer button')].filter(e => !e.disabled).pop(); f.focus(); return [document.querySelector('#app').scrollTop, scrollY].join(); }), '0,0');
  await p.evaluate(() => { openPane('set'); paneTab('set', 'props'); }); await p.waitForTimeout(700);
  assert.equal(await p.evaluate(async () => { let n = 0; const o = new MutationObserver(l => { n += l.filter(m => m.type === 'childList' && m.addedNodes.length > 2).length; }); o.observe(document.querySelector('.pane[data-pane="set"]'), { childList: true, subtree: true }); for (let i = 0; i < 12; i++) { cur().cam.x += 0.02; changed(false); renderAll(); await new Promise(r => setTimeout(r, 30)); } await new Promise(r => setTimeout(r, 500)); o.disconnect(); return n; }), 0); assert.deepEqual(errs, []);
});

test('이름표는 한 사람에 하나, 혼자 있으면 없다; 가상선은 스위치를 따른다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(PC, false, 'set:cafe');
  const r = await p.evaluate(async () => { const c = document.createElement('canvas'); c.width = 640; c.height = 360; const x = c.getContext('2d'); const f = nameTag, n = []; nameTag = function (ctx, k) { n.push(k); return f.apply(this, arguments); }; const s = cur(); renderShot(x, 640, 360, s, { labels: true, lit: true, slot: 'thumb' }); const two = [...n].sort().join(''); n.length = 0; s.B.on = false; if (s.B.x !== undefined) s.B.x = 400; const keep = JSON.stringify(s.cast || null); renderShot(x, 640, 360, s, { labels: true, lit: true, slot: 'thumb' }); nameTag = f; return { two, one: n.join('') }; });
  assert.equal(r.two, 'AB'); assert.ok(r.one.length <= 1, r.one);
  await pic(p); const line = await p.evaluate(async () => { cur().B.x = 1; await newProject('시험', 'set:cafe'); await T.wait(1800); setMode('3d'); const see = on => { state.axis = { ...axisOf(), show: on }; changed(true); return T.world(800, 500); }; let r; for (let n = 0; n < 8 && !(r && !r.off); n++) { await T.wait(1200); const off = see(false), on = see(true), off2 = see(false); r = { on: T.diff(off, on) > 100, off: T.diff(off, off2) }; } /* again when a model or a finish came in between */ return r; });
  assert.deepEqual(line, { on: true, off: 0 }); assert.deepEqual(errs, []);
});

test('종이 문서: 흰 바탕에 검은 글자, 콘티는 여섯 컷씩, Ctrl+P는 콘티', { timeout: 240_000 }, async () => {
  const { p, errs } = await go(PC, true, 'set:cafe'); await p.evaluate(() => { window.print = () => { window.printed = (window.printed || 0) + 1; window.bodyAt = document.body.className; }; for (let i = 0; i < 6; i++) document.querySelector('#addBtn').click(); }); await p.waitForTimeout(600);
  await p.keyboard.press('Control+p'); await p.waitForFunction(() => window.printed, null, { timeout: 30_000 }); await p.emulateMedia({ media: 'print' });
  const paper = sel => p.evaluate(sel => { const rgb = c => (c.match(/[\d.]+/g) || []).map(Number), out = { bg: rgb(getComputedStyle(document.body).backgroundColor).slice(0, 3).join(), light: [] }; for (const e of document.querySelectorAll(sel)) { const t = [...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim()); if (!t || !e.getClientRects().length) continue; const c = rgb(getComputedStyle(e)[e.ownerSVGElement ? 'fill' : 'color']); if (0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2] > 150) out.light.push(e.tagName + '.' + e.className + ':' + e.textContent.trim().slice(0, 20)); } return out; }, sel);
  let r = await paper('#board *'); assert.equal(r.bg, '255,255,255'); assert.deepEqual(r.light, [], 'storyboard'); assert.equal(await p.evaluate(() => { const y = [...document.querySelectorAll('#board .brow')].filter(e => e.getClientRects().length).map(e => Math.round(e.getBoundingClientRect().top)); return y.filter(v => v === y[0]).length; }), 3, 'three frames in a row');
  await p.emulateMedia({ media: null }); for (const [doc, cls, make] of [['#techPrint', 'print-tech', () => exportTech()], ['#callSheet', 'print-call', () => { openCall(); document.querySelector('#callPrintBtn').click(); document.querySelector('#callModal').hidden = true; }], ['#mapPrint', 'print-map', () => exportSetupMap()], ['#setPrint', 'print-set', () => exportSet()], ['#keyHelp', 'print-keys', () => { keyHelp(true); document.querySelector('#keyHelpPrint').click(); }]]) {
    await p.evaluate(() => { window.printed = 0; }); await p.evaluate(make); await p.waitForFunction(() => window.printed, null, { timeout: 30_000 }); assert.match(await p.evaluate(() => window.bodyAt), new RegExp(cls)); await p.evaluate(c => document.body.classList.add(c), cls); await p.emulateMedia({ media: 'print' });
    r = await paper(doc + ' *'); assert.equal(r.bg, '255,255,255', doc); assert.deepEqual(r.light, [], doc); assert.equal(await p.evaluate(d => document.querySelector(d).getClientRects().length > 0, doc), true, doc); await p.emulateMedia({ media: null }); await p.evaluate(c => { document.body.classList.remove(c); }, cls); }
  assert.deepEqual(errs, []);
});

test('세트를 열자마자 뽑아도 콘티 · 테크비즈 · 참고 프레임에는 가구의 본 모양이 나온다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(PC, true); await p.route('**/props/*.glb*', async rt => { await new Promise(f => setTimeout(f, 700)); await rt.continue().catch(() => {}); });
  const r = await p.evaluate(async () => { window.print = () => {}; const wait = ms => new Promise(f => setTimeout(f, ms)), late = () => state.set.props.filter(o => (propSrc[o.type] || {}).state === 'loading').length, seen = [], pic = paperPic, ren = renderShot, out = {};
    paperPic = function () { seen.push(late()); return pic.apply(this, arguments); }; renderShot = function (...a) { if ((a[4] || {}).slot === 'ref') seen.push(late()); return ren.apply(this, a); };
    for (const [name, set, go] of [['conti', 'set:cafe', () => document.querySelector('#printBtn').onclick()], ['tech', 'set:office', () => exportTech()], ['frame', 'set:living', () => aiFrame()]]) { setView('edit'); await newProject('시험', set); await wait(60); glSync(cur(), false); const before = late(); seen.length = 0; await go(); out[name] = [before > 0, seen.length > 0, Math.max(0, ...seen)]; await wait(300); }
    paperPic = pic; renderShot = ren; return out; });
  assert.deepEqual(r, { conti: [true, true, 0], tech: [true, true, 0], frame: [true, true, 0] }); assert.deepEqual(errs, []);
});

test('콘티 화면에서도 AI 프롬프트 창이 열리고, 사람의 편집은 인물 칸을 연다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(PC, false, 'set:cafe'); await p.evaluate(() => { selObj = { id: 'SUBJ_A', kind: 'subj', k: 'A' }; syncBars(); document.querySelector('#oEdit').click(); }); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => pane), 'person');
  await p.evaluate(() => setView('board')); await p.waitForTimeout(500); await p.evaluate(() => { xMenu(true); document.querySelector('#aiBtn').click(); }); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => !document.querySelector('#aiModal').hidden && /medium long shot|knees|니 샷|S01/.test(document.querySelector('#aiModal').innerText + [...document.querySelectorAll('#aiModal textarea')].map(t => t.value).join(' '))), true); assert.deepEqual(errs, []);
});

test('모든 물건 · 조명 · 장비 · 자세의 그림 파일이 있다; 포커스 연습 그림은 하얗게 날지 않는다', { timeout: 180_000 }, async () => {
  const fs = require('fs'), path = require('path'), ROOT = path.resolve(__dirname, '../../..'); const { p, errs } = await go(PC, true); await p.evaluate(() => { openPane('set'); paneTab('set', 'add'); }); await p.waitForTimeout(900);
  const ids = await p.evaluate(() => [...Object.keys(PROPS).filter(k => !['wall', 'floor', 'block'].includes(k)), ...Object.keys(POSES).map(k => 'p_' + k)]); const no = ids.filter(k => !fs.existsSync(path.join(ROOT, 'props/thumbs', k + '.webp'))); assert.deepEqual(no, []);
  await p.evaluate(async () => { document.querySelector('#fpMenuBtn').click(); await new Promise(r => setTimeout(r, 700)); fpPick(FP_LEVELS[0].id); await new Promise(r => setTimeout(r, 900)); }); const ev = await p.evaluate(() => faceLight(cur()).ev); assert.ok(Math.abs(ev) <= 0.6, `the practice picture is ${ev.toFixed(2)} stops off`);
  const w = await box(p, '#fpWheel'); assert.ok(Math.abs(w.w - w.h) < 2 || w.w > w.h, JSON.stringify(w)); assert.deepEqual(errs, []);
});

test('튜토리얼: 조명이 켜진 장면에서 시작하고, 고리는 보이는 단추에 서며, 안내 판이 그것을 가리지 않고, 단축키가 살아 있다', { timeout: 240_000 }, async () => {
  for (const [o, pro] of [[IPHONE, false], [PC, true]]) { const { p, errs } = await go(o, pro); await p.evaluate(() => startCourse(true)); await p.waitForFunction(() => !$('#coach').hidden, null, { timeout: 20_000 }); await p.waitForTimeout(1500);
    const n = await p.evaluate(() => +$('#coachN').textContent.split('/')[1]); assert.ok(n >= 3); assert.ok(await p.evaluate(() => faceLight(cur()).ev) > -1, 'the scene is lit');
    for (let i = 0; i < n - 1; i++) { const r = await p.evaluate(() => { const q = e => { if (!e || e.hidden || !e.getClientRects().length) return null; const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }; const ring = q($('#startDot')) || q($('#tourRing')), co = q($('#coach')); return { step: $('#coachN').textContent.trim(), ring, hit: ring && co && ring[0] < co[2] - 6 && co[0] < ring[2] - 6 && ring[1] < co[3] - 6 && co[1] < ring[3] - 6, inside: !ring || (ring[2] > 0 && ring[0] < innerWidth && ring[3] > 0 && ring[1] < innerHeight) }; });
      assert.ok(!r.hit, `${r.step}: the plate lies over what it points at`); assert.ok(r.inside, r.step); await p.click('#coachSkip'); await p.waitForTimeout(900); if (await p.evaluate(() => $('#coach').hidden)) break; }
    await p.evaluate(() => { if (!$('#coach').hidden) $('#coachEnd').click(); }); await p.waitForTimeout(300); if (o === PC) { const s = await p.evaluate(() => state.shots.length); await p.keyboard.press('n'); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => state.shots.length), s + 1, 'N adds a shot'); } assert.deepEqual(errs, []); }
});

test('현장 카메라: 촬영 틀은 도구 줄과 셔터 줄 사이에 있다', { timeout: 180_000 }, async () => {
  const { p } = await go(IPHONE, true); await p.evaluate(async () => { const cv = document.createElement('canvas'); cv.width = 1280; cv.height = 960; const c = cv.getContext('2d'); setInterval(() => { c.fillStyle = '#777'; c.fillRect(0, 0, 1280, 960); }, 60); navigator.mediaDevices.getUserMedia = async () => cv.captureStream(15); navigator.geolocation.getCurrentPosition = ok => ok({ coords: { latitude: 37.57, longitude: 126.98, accuracy: 12 } }); document.querySelector('#appScout').click(); }); await p.waitForTimeout(900);
  for (const [w, h] of [[844, 390], [667, 375], [1024, 768]]) { await p.setViewportSize({ width: w, height: h }); await p.evaluate(() => { sc.ang = 90; sc.L = null; scLayout(); }); await p.waitForTimeout(500);
    const r = await p.evaluate(() => { const q = e => e.getBoundingClientRect(), L = sc.L, side = q($('#scSide')), bar = q($('.sc-bar')), v = q($('#scView')); return { l: v.left + L.cx - L.fw / 2 - side.right, r: bar.left - (v.left + L.cx + L.fw / 2), t: L.cy - L.fh / 2, b: v.height - (L.cy + L.fh / 2) }; });
    assert.ok(r.l >= -2 && r.r >= -2 && r.t >= -2 && r.b >= -2, `${w}×${h} ${JSON.stringify(r)}`); }
});

test('가장 좁은 휴대폰에서도 위 막대의 버튼이 화면 안에 있고, 짓기의 완료 버튼은 잘리지 않는다', { timeout: 180_000 }, async () => {
  for (const pro of [true, false]) { const { p } = await go({ viewport: { width: 320, height: 568 }, hasTouch: true, isMobile: true }, pro);
    const out = await p.evaluate(() => [...document.querySelectorAll('.bar button')].filter(e => e.offsetWidth > 6 && !e.closest('.ax-legacy')).map(e => [(e.getAttribute('aria-label') || e.textContent).trim(), e.getBoundingClientRect()]).filter(([, r]) => r.width > 6 && (r.left < 0 || r.right > innerWidth)).map(([n, r]) => n + ' ' + Math.round(r.right)));
    assert.deepEqual(out, []); }
  for (const o of [IPHONE, { viewport: { width: 1280, height: 800 } }]) { const { p, errs } = await go(o, true); await p.evaluate(() => buildToggle(true));
    await p.waitForFunction(() => { const h = PREVIO_UI.reg.get($('#bDone')); return h && h.host && h.host.querySelector('button'); }, null, { timeout: 20000 }); await p.waitForTimeout(300);
    const r = await p.evaluate(() => { const b = PREVIO_UI.reg.get($('#bDone')).host.querySelector('button'), q = b.getBoundingClientRect(), s = $('.drawer').getBoundingClientRect(); return { w: Math.round(q.width), h: Math.round(q.height), in: q.left >= s.left && q.right <= s.right && q.bottom <= Math.min(s.bottom, innerHeight), text: b.textContent.trim(), cut: [...b.querySelectorAll('*')].some(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 0) }; });
    assert.equal(r.in, true, JSON.stringify(r)); assert.equal(r.cut, false, JSON.stringify(r)); assert.ok(r.w >= 44, JSON.stringify(r)); assert.deepEqual(errs, []); }
});

test('컴퓨터: 바로 연 묶음은 위쪽이 늦게 그려져도 패널 맨 위에 서고, 굴리면 놓아준다', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(PC, true, 'set:cafe'); const top = () => p.evaluate(() => Math.round(document.querySelector('.psh[data-sec="set:add"]').parentElement.getBoundingClientRect().top - document.querySelector('.drawer .db').getBoundingClientRect().top));
  await p.evaluate(() => { openPane('set'); paneTab('set', 'add'); }); await p.waitForTimeout(2200); assert.ok(Math.abs(await top()) <= 8, 'top ' + await top());
  await p.evaluate(() => { openPane('light'); }); await p.waitForTimeout(500); await p.evaluate(() => { openPane('set'); paneTab('set', 'add'); }); await p.waitForTimeout(500); await p.mouse.move(1300, 600); await p.mouse.wheel(0, 260); await p.waitForTimeout(1600); assert.ok(await top() < -150, 'the wheel wins'); assert.deepEqual(errs, []);
});
