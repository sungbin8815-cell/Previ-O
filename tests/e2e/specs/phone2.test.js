const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

const pane = (p, n, t) => p.evaluate(([n, t]) => { const c = $('#coach'); if (c) c.hidden = true; openPane(n); if (t) paneTab(n, t); }, [n, t]);

test('휴대폰 세로: 패널이 작은 모니터를 가리지 않고, 렌즈 "일반" 브랜드가 열린다, 선택 칩 터치 크기', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  await pane(p, 'rig'); await p.waitForTimeout(800);
  const cov = await p.evaluate(() => { const a = $('#pip').getBoundingClientRect(), d = $('#drawer').getBoundingClientRect(); return Math.max(0, a.bottom - d.top); });
  assert.equal(cov, 0, 'the sheet leaves the monitor clear');
  await pane(p, 'cam', 'fmt'); await p.waitForTimeout(500);
  await p.evaluate(() => $('#lensPick').click()); await p.waitForTimeout(200);
  await p.evaluate(() => document.querySelector('#lensPanel [data-b="일반"]').click()); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => $('#lensPanel').querySelectorAll('[data-id]').length > 0), 'the 일반 shelf lists its sets');
  await p.evaluate(() => document.querySelector('#lensPanel [data-id]').click()); await p.waitForTimeout(300);
  await pane(p, 'set', 'add'); // panel choices are chips; on touch each chip is 44 px tall and wide at least
  await p.waitForFunction(() => [...document.querySelectorAll('#drawer .ax-chips button')].some(e => e.getBoundingClientRect().width), null, { timeout: 8000 });
  assert.deepEqual(await p.evaluate(() => { const bs = [...document.querySelectorAll('#drawer .ax-chips button')].filter(e => e.getBoundingClientRect().width);
    return [bs.every(e => e.getBoundingClientRect().height >= 44), bs.every(e => e.getBoundingClientRect().width >= 44)]; }), [true, true], 'chips are 44 px touch targets');
  assert.deepEqual(errs, []);
});

test('휴대폰 모니터 모드: 아래 메뉴로 패널을 열어도 화면이 깨지지 않고 모니터가 패널 위에 보인다', { timeout: 180_000 }, async () => {
  const r = await open({ device: 'iPhone 13' }); after(() => r.b.close()); const p = r.p; await blank(p, true);
  await p.evaluate(() => setMode('mon')); await p.waitForTimeout(600);
  for (const k of ['cam', 'light', 'person']) {
    await p.click(`#rail [data-pane="${k}"]`); await p.waitForTimeout(500);
    assert.equal(await p.evaluate(() => mode), { cam: 'mon', light: 'top', person: '3d' }[k], k + ': its own view opens');
    await p.evaluate(() => document.querySelector('#modeSeg [data-mode="mon"]').click()); await p.waitForTimeout(700); // the monitor is asked for with the panel open
    const g = await p.evaluate(() => { const a = $('#app').getBoundingClientRect(), d = $('#drawer').getBoundingClientRect(), v = $('#view').getBoundingClientRect(), n = $('#rail').getBoundingClientRect();
      return { app: [Math.round(a.top), Math.round(a.height)], inner: innerHeight, view: v.height, above: v.bottom <= d.top + 1, navLow: n.top >= d.bottom - 1, pos: getComputedStyle($('#app')).position }; });
    assert.equal(g.pos !== 'fixed' || g.app[1] >= g.inner - 2, true, k + ': the app keeps the whole screen');
    assert.ok(g.view > 120, k + ': the monitor stays visible (' + g.view + ')'); assert.equal(g.above, true, k + ': the monitor sits above the panel'); assert.equal(g.navLow, true, k + ': the menu stays at the bottom');
    await p.evaluate(() => openPane(null)); await p.waitForTimeout(300); }
  assert.deepEqual(r.errs, []);
});

// the readouts never sit under the move keys or the view switch and full-screen buttons
test('휴대폰 모니터 모드: 정보 글자가 이동 키 · 보기 전환 · 전체 화면 버튼과 겹치지 않는다', { timeout: 240_000 }, async () => {
  const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  for (const device of ['iPhone 13']) { // phones are used upright only
    const { b, p, errs } = await open({ device }); after(() => b.close()); await p.waitForTimeout(600);
    await p.evaluate(() => { const h = document.getElementById('rotHint'); if (h) h.style.pointerEvents = 'none'; }); await blank(p, false);
    await p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; setMode('mon'); }); await p.waitForTimeout(800);
    const r = await p.evaluate(() => { const box = e => { const b = e.getBoundingClientRect(); return { left: b.left, right: b.right, top: b.top, bottom: b.bottom }; };
      const text = [...document.querySelectorAll('.vfbox .hud span, .vfbox .hud .mf')].filter(e => e.textContent.trim() && e.getBoundingClientRect().width).map(box);
      const keys = [...document.querySelectorAll('#movePad button, .ov-tl button, #fsBtn')].filter(e => e.offsetParent && e.getBoundingClientRect().width).map(box);
      return { text, keys }; });
    assert.ok(r.text.length > 3 && r.keys.length > 3, device);
    for (const t of r.text) for (const k of r.keys) assert.ok(!hit(t, k), `${device}: ${JSON.stringify(t)} over ${JSON.stringify(k)}`);
    assert.deepEqual(errs, []); }
});

test('a phone draws the picture coarser while it moves, a slow one more so, and whole at rest; a computer that keeps up sees no change', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, false); await p.evaluate(() => { startSt.off = true; startSave(); startRender(); openPane(null); setMode('3d'); }); await p.waitForTimeout(1500);
  // the rule itself, by the clock: 60 ms from redraw to redraw is slow, 16 ms is not; a rest in between is a new movement
  const r = await p.evaluate(() => { const o = {}; let t = 1e7; const run = (n, d) => { for (let i = 0; i < n; i++) { t += d; PACE.end = t - 10; paceTick('world', t); } clearTimeout(PACE.rest); return [PACE.k, PACE.rough]; }, rest = ms => { t += ms; paceTick('world', t); clearTimeout(PACE.rest); return [PACE.k, PACE.rough]; };
    Object.assign(PACE, { k: 1, gaps: [], last: -1e9, end: -1e9, up: 0, rough: false }); o.fast = [rest(5000), run(40, 16)]; o.pause = [run(3, 16), run(1, 300), run(3, 16)][2]; o.slow = [run(4, 60), run(4, 60)]; o.least = run(20, 60); o.still = rest(1000); o.again = run(1, 60); o.later = rest(20000); Object.assign(PACE, { k: 1, gaps: [], last: -1e9, end: -1e9, up: 0, rough: false }); return o; });
  assert.deepEqual(r.fast, [[0.65, false], [0.65, true]], 'a phone that keeps up'); assert.deepEqual(r.pause, [0.65, true], 'a finger that stops for a moment'); assert.equal(r.slow[0][0], 0.5); assert.equal(r.least[0], 0.5); assert.deepEqual(r.still, [0.5, false], 'after a rest the first picture is whole'); assert.deepEqual(r.again, [0.5, true]); assert.deepEqual(r.later, [0.65, false], 'later one step finer is tried');
  { const c = await open({ viewport: { width: 1440, height: 900 } }); try { await blank(c.p, true); assert.deepEqual(await c.p.evaluate(() => { let t = 1e7; const run = (n, d) => { for (let i = 0; i < n; i++) { t += d; PACE.end = t - 10; paceTick('world', t); } clearTimeout(PACE.rest); const v = [PACE.k, PACE.rough]; return v; }; Object.assign(PACE, { k: 1, gaps: [], last: -1e9, end: -1e9, up: 0, rough: false }); const v = [run(40, 16), run(4, 60)]; PACE.rough = false; PACE.k = 1; return v; }), [[1, false], [0.65, true]]); } finally { await c.b.close(); } }
  // for real: while it moves the picture is worked out with fewer points and the camera gear throws no shadow; when it rests it is the same to the last point as one drawn in peace
  const m = await p.evaluate(async () => { const D = glDraw, L = []; glDraw = (kind, ...a) => { L.push([kind, a[0], gl.camSh]); return D(kind, ...a); }; const c = $('#world'), pic = () => c.toDataURL(); PACE.k = 0.5; PACE.up = 1e12; const wait = ms => new Promise(r => setTimeout(r, ms));
    for (let i = 0; i < 4; i++) { cur().cam.x += 0.02; drawPip(); drawWorld(); } const moving = L.slice(-1)[0], pips = L.filter(q => q[0].startsWith('shotpip')).length; for (let i = 0; i < 80 && PACE.rough; i++) await wait(50); await wait(200); const rest = L.filter(q => q[0].startsWith('world')).slice(-1)[0], a = pic(); PACE.last = PACE.end = -1e9; drawWorld(); const same = a === pic(); glDraw = D; return { moving, rest, same, pip: L.filter(q => q[0].startsWith('shotpip')).length - pips === 1 && L.filter(q => q[0].startsWith('shotpip')).slice(-1)[0][0] === 'shotpip' }; });
  assert.equal(m.moving[0], 'world~'); assert.equal(m.rest[0], 'world'); assert.ok(m.moving[1] < m.rest[1] * 0.6, `${m.moving[1]} points, ${m.rest[1]} at rest`); assert.deepEqual([m.moving[2], m.rest[2], m.same, m.pip], [false, true, true, true]); assert.deepEqual(errs, []);
});

const onWorld = (p, f) => p.evaluate(f => { const V = worldV, w = $('#world').getBoundingClientRect(), s = cur(), at = q => { const a = projW(V, q); return { x: w.left + a.x, y: w.top + a.y }; }; return new Function('at', 's', `return (${f})(at, s)`)(at, s); }, String(f));

test('the crane\'s buttons: all in sight and in reach on every screen, clear of the row at the top; on a phone taking the crane in hand makes the sheet leave and the picture move up', { timeout: 300_000 }, async () => {
  const names = ['스윙 왼쪽', '스윙 오른쪽', '붐 올리기', '붐 내리기', '크레인 암 0.25m 줄이기', '크레인 암 0.25m 늘리기', '크레인 조작 끝내기'];
  for (const o of [{ device: 'iPhone SE' }, { device: 'iPhone 13' }, { device: 'iPad Pro 11' }, { device: 'iPad Mini landscape' }, { viewport: { width: 1440, height: 900 } }]) {
    const { b, p, errs } = await open(o), say = o.device || 'computer'; after(() => b.close()); await blank(p, true); await p.evaluate(() => { startSt.off = true; startRender(); cur().rig = 'tc15'; delete cur().crane; changed(true, true); openPane('cam'); paneTab('cam', 'rig'); });
    await p.getByRole('button', { name: '크레인 움직이기' }).first().click(); await p.waitForTimeout(900);
    for (const m of ['3d', 'top']) { await p.evaluate(m => setMode(m), m); await p.waitForTimeout(900); if (await p.evaluate(() => phone.matches)) await p.waitForFunction(() => Math.round(viewCov) === Math.round($('#craneBar').offsetHeight), null, { timeout: 20_000 });
      const r = await p.evaluate(names => { const top = Math.max(...[...document.querySelectorAll('.ov-tl .astryx-segmented-control-item,#stageInfo')].filter(e => e.offsetParent && !$('#app').classList.contains('vpm')).map(e => e.getBoundingClientRect().bottom), 0);
        return { top, phone: phone.matches, touch: matchMedia('(pointer:coarse)').matches, sheet: !$('#drawer').hidden, cov: Math.round(viewCov), bar: Math.round($('#craneBar').offsetHeight), keys: names.map(n => { const e = document.querySelector(`#craneBar [aria-label="${n}"]`), q = e.getBoundingClientRect(), t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return { n, x0: q.left, x1: q.right, y0: q.top, w: q.width, h: q.height, hit: !!t && e.contains(t) || e.disabled }; }), W: innerWidth }; }, names);
      for (const k of r.keys) assert.ok(k.x0 >= 0 && k.x1 <= r.W && k.y0 > r.top && k.hit && (!r.touch || (k.w >= 40 && k.h >= 44)), `${say} ${m} ${JSON.stringify(k)} under ${r.top}`); if (r.phone) assert.deepEqual([r.sheet, r.cov], [false, r.bar], say); }
    const num = () => p.textContent('#craneName'), a = await num(); await p.locator('#craneBar [aria-label="붐 올리기"]').click(); await p.locator('#craneBar [aria-label="크레인 암 0.25m 늘리기"]').click(); assert.notEqual(await num(), a, say);
    await p.locator('#crClose').click(); await p.waitForFunction(() => $('#craneBar').hidden && (!phone.matches || !viewCov), null, { timeout: 20_000 }); assert.deepEqual(errs, []); await b.close(); }
});

test('the stick that walks a person: beside the person, not on them, and above the tools; with a mouse in an upright window it comes when it is asked for', { timeout: 300_000 }, async () => {
  for (const o of [{ device: 'iPhone SE' }, { device: 'iPhone 13' }, { device: 'iPad Pro 11' }, { device: 'iPad Mini landscape' }, { viewport: { width: 820, height: 1100 } }]) {
    const { b, p, errs } = await open(o), say = o.device || 'an upright window'; after(() => b.close()); await blank(p, true); await p.evaluate(() => { startSt.off = true; startRender(); selObj = { id: 'SUBJ_A', kind: 'subj', k: 'A' }; syncBars(); renderAll(); }); await p.waitForTimeout(600);
    if (await p.evaluate(() => small())) { assert.equal(await p.evaluate(() => $('#joy').getBoundingClientRect().width), 0, say + ': only when asked for'); await p.locator('#objBar').getByRole('button', { name: '움직이기' }).click(); await p.waitForTimeout(600); }
    const j = await p.evaluate(() => { const q = $('#joy').getBoundingClientRect(), o = $('#objBar').getBoundingClientRect(), t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return { x: q.left + q.width / 2, y: q.top + q.height / 2, r: q.width / 2, low: q.bottom, bar: o.top, hit: t && t.closest('#joy') ? 'joy' : t && t.id }; });
    assert.ok(j.r >= 50 && j.hit === 'joy' && j.low <= j.bar, say + ' ' + JSON.stringify(j)); const P = await onWorld(p, (at, s) => [headY(s, s.A), 1, 0.05].map(y => at({ x: s.A.x, y, z: s.A.z }))); for (const q of P) assert.ok(Math.hypot(q.x - j.x, q.y - j.y) > j.r + 6, `${say}: the stick at ${JSON.stringify(j)} hides the person at ${JSON.stringify(q)}`);
    const z = await p.evaluate(() => [cur().A.x, cur().A.z]); await p.evaluate(([x, y]) => { const J = $('#joy'), f = (t, dy) => J.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 5, clientX: x, clientY: y + dy })); f('pointerdown', 0); f('pointermove', -40); }, [j.x, j.y]); await p.waitForFunction(z => Math.hypot(cur().A.x - z[0], cur().A.z - z[1]) > 0.15, z, { timeout: 20_000 }).catch(() => assert.fail(say + ': the person does not walk')); await p.evaluate(() => $('#joy').dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 5 }))); await p.waitForTimeout(300);
    assert.deepEqual(errs, []); await b.close(); }
});

test('a phone\'s full screen shows more above and below; it does not come closer and cut the people off at the sides', { timeout: 180_000 }, async () => {
  for (const device of ['iPhone 13', 'Pixel 7']) { const { b, p, errs } = await open({ device }); after(() => b.close()); await blank(p, true); await p.evaluate(() => { startSt.off = true; startRender(); fitViewer(true); }); await p.waitForTimeout(600);
    const look = () => onWorld(p, (at, s) => ({ man: at({ x: s.A.x, y: 1, z: s.A.z }).x, cam: at(s.cam).x, tall: worldV.H })), a = await look(); assert.ok(a.man > 24 && a.cam < 390, JSON.stringify(a));
    await p.evaluate(() => $('#fsBtn').click()); await p.waitForFunction(h => worldV.H > h + 60, a.tall, { timeout: 20_000 }); await p.waitForTimeout(400); const z = await look(); assert.ok(Math.abs(z.man - a.man) < 12 && Math.abs(z.cam - a.cam) < 12, device + ' ' + JSON.stringify([a, z])); assert.deepEqual(errs, []); await b.close(); }
});

// what is in a bar: its words and buttons with their places
const inBar = (p, id) => p.evaluate(id => [...$(id).querySelectorAll('button,.pname b,#placeName,#placeStat')].filter(e => e.getBoundingClientRect().width > 6 && getComputedStyle(e).visibility !== 'hidden').map(e => { const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return { n: e.getAttribute('aria-label') || e.textContent.trim(), in: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight, cut: [e, ...e.querySelectorAll('span')].some(x => x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).overflowX !== 'visible' && x.clientWidth > 2), hit: !!t && (e === t || e.contains(t)), h: Math.round(r.height), key: e.tagName === 'BUTTON' }; }), id);

test('the bars of what is in hand fit the narrowest phone in both modes: nothing cut, nothing outside; a taken place says so and the lime goes out', { timeout: 300_000 }, async () => {
  for (const pro of [false, true]) { const { b, p, errs } = await open({ device: 'iPhone SE' }), say = pro ? '프로' : '간편'; after(() => b.close()); await blank(p, pro); await p.evaluate(() => { startSt.off = true; startRender(); openPane(null); }); await p.waitForTimeout(500);
    const ok = (L, names) => { for (const q of L) assert.ok(q.in && !q.cut && q.hit && (!q.key || q.h >= 44), `${say} ${JSON.stringify(q)}`); for (const n of names) assert.ok(L.some(q => q.n === n), `${say}: ${n} in ${L.map(q => q.n)}`); };
    // the longest name there is
    const name = await p.evaluate(() => { const k = Object.keys(PROPS).filter(k => landOf(k) === 'floor').sort((a, b) => PROPS[b].name.length - PROPS[a].name.length)[0]; startPlace(k); return PROPS[k].name; }); await p.waitForFunction(() => Math.abs(viewCov - $('#placeBar').offsetHeight) < 2, null, { timeout: 20_000 }); await p.waitForTimeout(300); ok(await inBar(p, '#placeBar'), [name, '돌리기', '놓기', '취소']); assert.ok(await p.evaluate(() => $('#placeStat').hidden), 'no words on how to use it');
    assert.ok(await p.evaluate(() => inSight(placing.o)), say + ': the picture has moved up by the bar, and the piece is in it');
    await p.locator('#placeBar').getByRole('button', { name: '취소' }).click(); await p.waitForFunction(() => !viewCov, null, { timeout: 20_000 }); assert.deepEqual(await p.evaluate(() => [placing, $('#placeBar').hidden, Math.round(viewCov)]), [null, true, 0]);
    // two chairs on one spot
    await p.evaluate(() => { startPlace('chair'); confirmPlace(); const o = state.set.props[0]; startPlace('chair'); putAt(downAt({ x: o.x, z: o.z })); syncBars(); }); await p.waitForTimeout(700);
    const no = await p.evaluate(() => { const css = v => { const i = document.createElement('i'); i.style.color = `var(${v})`; document.body.append(i); const c = getComputedStyle(i).color; i.remove(); return c; }, k = document.querySelector('#placeBar .ax-host[data-for="pOk"] button'); return [$('#placeStat').textContent, getComputedStyle($('#placeStat')).color === css('--warn'), k.disabled || k.getAttribute('aria-disabled') === 'true', getComputedStyle(k).backgroundColor === css('--accent')]; }); assert.deepEqual(no, ['의자와 겹쳐요', true, true, false], say);
    await p.evaluate(() => { cancelPlace(); chooseAll([state.set.props[0].id], false); syncBars(); renderAll(); }); await p.waitForTimeout(700); ok(await inBar(p, '#objBar'), ['의자', '돌리기', '옮기기', '크기', '다중 선택', '복제', '삭제', '닫기']);
    // the board's row at the top: the way back, undo and export all inside
    await p.evaluate(() => { selObj = null; syncBars(); setView('board'); }); await p.waitForTimeout(700); const top = await p.evaluate(() => [...document.querySelectorAll('.bar button')].filter(e => e.getBoundingClientRect().width > 6 && getComputedStyle(e).visibility !== 'hidden').map(e => [e.getAttribute('aria-label') || e.textContent.trim(), Math.round(innerWidth - e.getBoundingClientRect().right)]));
    assert.ok(top.length >= 4 && top.every(q => q[1] >= 2), `${say} ${JSON.stringify(top)}`); assert.deepEqual(errs, []); await b.close(); }
});

test('a small tablet held sideways has the computer\'s layout under a finger: 44 px targets, no word cut in the bar of a chosen piece, and nothing lies on anything on the monitor', { timeout: 300_000 }, async () => {
  for (const pro of [false, true]) { const { b, p, errs } = await open({ device: 'iPad Mini landscape' }), say = pro ? '프로' : '간편'; after(() => b.close()); await blank(p, pro); await p.waitForFunction(() => !$('#startList').hidden, null, { timeout: 20_000 });
    await p.evaluate(() => { openPane('light'); setMode('mon'); }); await p.waitForTimeout(1500);
    const over = await p.evaluate(() => { const L = ['.ov-tl', '.ov-start', '#stageInfo', '.ov-fs', '.vfbox .hud.t', '.mp-pad', '.mp-lift', '.vf-tools'].map(q => [q, document.querySelector(q)]).filter(([, e]) => e && e.offsetParent && e.getBoundingClientRect().width).map(([q, e]) => [q, e.getBoundingClientRect()]), hit = [];
      L.forEach(([q, a], i) => L.slice(i + 1).forEach(([w, c]) => { if (Math.min(a.right, c.right) - Math.max(a.left, c.left) > 1 && Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > 1) hit.push(q + ' on ' + w); })); return { n: L.map(q => q[0]), hit }; });
    assert.ok(['.ov-start', '.mp-pad', '.vfbox .hud.t', '.vf-tools'].every(q => over.n.includes(q)), say + ' ' + over.n); assert.deepEqual(over.hit, [], say);
    await p.evaluate(() => { startSt.off = true; startRender(); setMode('3d'); startPlace('chair'); confirmPlace(); chooseAll([state.set.props[0].id], false); syncSet(); syncBars(); renderAll(); }); await p.waitForTimeout(1200);
    for (const q of await inBar(p, '#objBar')) assert.ok(q.in && !q.cut && q.hit && (!q.key || q.h >= 44), `${say} ${JSON.stringify(q)}`);
    await p.evaluate(() => { selObj = null; syncBars(); openPane('set'); paneTab('set', 'room'); }); await p.waitForTimeout(1200);
    const low = await p.evaluate(() => ['.ptool', '#drawer .psh', '.shots .stog', '#tlDurM', '.shots .ax-host[data-for="scriptBtn"] button', '#rail .ax-rail button', '#drawer .ax-chips button'].flatMap(q => [...document.querySelectorAll(q)].filter(e => e.offsetParent).map(e => [q, e.textContent.trim().slice(0, 12), Math.round(e.getBoundingClientRect().height)])).filter(q => q[2] < (q[0].includes('rail') ? 40 : 44))); assert.deepEqual(low, [], say);
    assert.deepEqual(errs, []); await b.close(); }
});

test('an open sheet turns to what is tapped in the picture, a closed one stays closed; the set\'s sheet comes back to the tab it was at', { timeout: 240_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p);
  await p.evaluate(() => { startSt.off = true; startSave(); startRender(); newProject('t', 'blank'); const s = cur(); Object.assign(s.A, { x: 0, z: 0 }); state.set.sun.on = false; state.set.props = [{ id: 'pc', type: 'chair', x: -1.6, z: 0.3, yaw: 0 }]; shotLights().length = 0; shotLights().push({ id: 'lp', fx: FIXTURES[0].id, x: 1.7, y: 1.9, z: 0.2, track: null, dim: 60, pan: 0, tilt: -20 }); changed(true, true); setMode('3d'); Object.assign(viewer, { tx: 0, ty: 0.9, tz: 0.2, az: 0, el: 14, dist: 7.5 }); renderAll(); }); await p.waitForTimeout(1500);
  const rest = () => p.waitForFunction(() => { const v = viewCov; return new Promise(r => setTimeout(() => r(Math.abs(viewCov - v) < 0.5), 150)); }, null, { timeout: 20_000 });
  const tap = async id => { await rest(); const at = await p.evaluate(id => { const cv = $('#world'), r = cv.getBoundingClientRect(), of = h => h.t === 'light' ? h.id : h.t === 'subj' ? h.k : '', free = (x, y) => document.elementFromPoint(x + r.left, y + r.top) === cv, o = state.set.props.find(o => o.id === id);
      if (o) { const V = viewerBasis(wsz.W, wsz.H), d = sub3({ x: o.x, y: 0.42, z: o.z }, V.P), q = V.proj({ x: dot(d, V.r), y: dot(d, V.u), z: dot(d, V.f) }); return free(q.x, q.y) ? { x: q.x + r.left, y: q.y + r.top } : null; }
      const hs = worldHandles.filter(h => of(h) === id), rest = worldHandles.filter(h => of(h) !== id); for (let y = 52; y < r.height - 4; y += 4) for (let x = 6; x < r.width - 6; x += 4) if (free(x, y) && hs.some(h => h.hit({ x, y }) < 98) && !rest.some(h => h.hit({ x, y }) < 98)) return { x: x + r.left, y: y + r.top }; return null; }, id); assert.ok(at, id + ' found in the picture'); await p.touchscreen.tap(at.x, at.y); await p.waitForTimeout(500); };
  const now = () => p.evaluate(() => [pane || '', pane ? paneTabSel[pane] || '' : '', selObj ? selObj.id : '']);
  await tap('A'); assert.deepEqual(await now(), ['', '', 'SUBJ_A'], 'no sheet opens by itself'); await tap('lp'); assert.deepEqual(await now(), ['', '', 'lp']);
  await p.evaluate(() => { selObj = null; openPane('set'); paneTab('set', 'add'); syncBars(); renderAll(); });
  await tap('lp'); assert.deepEqual(await now(), ['light', 'placed', 'lp']); assert.ok(await p.evaluate(() => { const e = $('#lightBody [data-back]') || document.querySelector('.pane[data-pane="light"] [data-back]'); return !!e && lightPage === 'lp'; }), 'the lamp\'s own page');
  await tap('pc'); assert.deepEqual(await now(), ['set', 'props', 'pc']);
  await tap('A'); assert.deepEqual(await now(), ['person', 'cast', 'SUBJ_A']); assert.equal(await p.evaluate(() => paneTabSel.set), 'add', 'the set is back at the list it was left at');
  assert.deepEqual(errs, []);
});

test('a group of props opens at its top and marks nothing; the first hit is marked only while the search box is typed in', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p); await p.evaluate(() => { startSt.off = true; startSave(); startRender(); openPane('set'); paneTab('set', 'add'); }); await p.waitForTimeout(1500);
  const look = () => p.evaluate(() => { const box = $('#propAdd'), sc = pkScroller(box), a = box.querySelector('.is-active'), first = [...box.querySelectorAll('[role="option"]')].find(e => e.offsetParent), r = first.getBoundingClientRect(), s = sc ? sc.getBoundingClientRect() : { top: 0, bottom: innerHeight }; return { top: sc ? sc.scrollTop : 0, mark: a ? getComputedStyle(a).boxShadow : 'none', seen: r.top >= s.top - 1 && r.top < s.bottom }; });
  const was = await look(); const chip = p.locator('#propAdd').getByText('카페 · 주방', { exact: true }).first(); await chip.tap(); await p.waitForTimeout(600); const now = await look();
  assert.equal(now.mark, 'none', 'nothing is marked'); assert.ok(now.top <= was.top + 1, `the list does not jump ${was.top} → ${now.top}`); assert.ok(now.seen, 'its first prop is in sight');
  await (await p.evaluateHandle(() => propHead.querySelector('.pkq'))).asElement().tap(); await p.keyboard.type('의자'); await p.waitForTimeout(600); assert.notEqual((await look()).mark, 'none', 'what Enter takes is marked while typing'); assert.deepEqual(errs, []);
});

test('the words drawn into the 3D picture stay on it and clear of the people\'s names, wherever the view is turned', { timeout: 240_000 }, async () => {
  for (const D of [{ device: 'iPhone 13' }, { viewport: { width: 1440, height: 900 } }]) { const { b, p, errs } = await open(D); after(() => b.close()); await blank(p);
    const r = await p.evaluate(async () => { glDraw = () => {}; newProject('t', 'set:park'); if (!cur().B.on) toggleSub('B'); selObj = null; camSel = true; syncBars(); await new Promise(r => setTimeout(r, 400));
      const was = CanvasRenderingContext2D.prototype.fillText; let L = []; CanvasRenderingContext2D.prototype.fillText = function (t, x, y) { const w = this.measureText(t).width, al = this.textAlign; L.push([String(t), al === 'center' ? x - w / 2 : al === 'right' ? x - w : x, y, w]); return was.apply(this, arguments); };
      const W0 = $('#world').getBoundingClientRect().width, bad = []; let plane = 0, high = 0;
      for (let az = 0; az < 360; az += 15) for (const d of [4, 7, 12]) { viewer.az = az; viewer.dist = d; L = []; renderWorld(); flushWorld(); const f = L.find(t => t[0].startsWith('초점면')), h = L.find(t => /^\d+\.\d+m$/.test(t[0])), tags = L.filter(t => /^[AB]( |$)/.test(t[0]));
        if (f) { plane++; if (f[1] < 2 || f[1] + f[3] > W0 - 2) bad.push([az, d, 'focus off']); for (const g of tags) if (f[1] < g[1] + g[3] + 5 && f[1] + f[3] > g[1] - 5 && f[2] > g[2] - 14 && f[2] - 12 < g[2] + 3) bad.push([az, d, 'over ' + g[0]]); }
        if (h) { high++; if (h[1] < 2 && h[1] + h[3] > 0 || h[1] + h[3] > W0 - 2 && h[1] < W0) bad.push([az, d, 'height cut']); } }
      CanvasRenderingContext2D.prototype.fillText = was; return { plane, high, bad }; });
    assert.ok(r.plane > 15 && r.high > 15, JSON.stringify(r)); assert.deepEqual(r.bad, []); assert.deepEqual(errs, []); await b.close(); }
});
