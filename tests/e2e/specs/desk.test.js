// 컴퓨터: 짓기를 누르면 짓는 데 쓰는 것만 남고, 도면에서 조명과 카메라를 바로 옮긴다. 휴대폰은 탭을 눌러도 보던 보기가 그대로다
const { test, after } = require('node:test'); const assert = require('node:assert/strict');
const { open } = require('../lib/harness'); const { blank } = require('../lib/start');
const PC = { viewport: { width: 1440, height: 900 } };
const now = p => p.evaluate(() => ({ plan: PLAN.on, pane, see: [...document.querySelectorAll('.vpframe')].filter(f => !f.hidden).map(f => f.dataset.view).sort().join(), side: ['#rail', '#palette'].filter(q => $(q).offsetParent).join() }));
const top = async (p, pn) => { await p.evaluate(pn => { setMode('top'); if (pn) openPane(pn); }, pn); await p.waitForTimeout(500); };

test('컴퓨터: 짓기를 누르면 도면과 3D와 짓기 패널만 남고, 완료하면 하던 화면으로 돌아온다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(PC); after(() => b.close()); await blank(p, true); const whole = { plan: false, pane: 'cam', see: '3d,cam,top', side: '#rail,#palette' };
  assert.deepEqual(await now(p), whole); await p.click('#rail [data-pane="set"]'); await p.waitForTimeout(300); if (await p.locator('.psh[data-sec="set:build"]').getAttribute('aria-expanded') === 'false') await p.click('.psh[data-sec="set:build"]'); await p.waitForTimeout(400); await p.evaluate(() => $('#bPaper').click()); await p.waitForTimeout(500);
  assert.deepEqual(await now(p), { plan: true, pane: 'set', see: '3d,top', side: '' }); await p.evaluate(() => $('#planDone').click()); await p.waitForTimeout(500);
  const back = await now(p); assert.deepEqual([back.plan, back.see, back.side], [false, whole.see, whole.side]);
  await p.keyboard.press('b'); await p.waitForTimeout(400); assert.equal((await now(p)).plan, true, 'B does the same'); await p.keyboard.press('b'); await p.waitForTimeout(400); assert.equal((await now(p)).plan, false);
  assert.deepEqual(errs, []);
});

test('컴퓨터: 같은 일을 하는 단추가 두 곳에 있지 않다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(PC); after(() => b.close()); await blank(p, true); const seen = q => p.evaluate(q => [...document.querySelectorAll(q)].filter(e => e.getBoundingClientRect().width > 0).length, q);
  assert.equal(await seen('#deskBar'), 0); for (const id of ['select', 'objMove', 'together', 'edit', 'path', 'build', 'rotL', 'rotR', 'dup', 'del']) assert.equal(await seen(`#palette [data-tool="${id}"]`), 0, id);
  for (const id of ['fov', 'beam', 'axis', 'grid']) assert.equal(await seen(`#palette [data-tool="${id}"]`), 1, id); assert.equal(await seen('.vpframe [data-pshow], .vpframe [data-vgrid], #planEye button'), 0, 'what the views show is switched on the left alone');
  const way = () => p.evaluate(() => [camMove, ...['camFree', 'camAxis'].map(k => $(`#palette [data-tool="${k}"]`).getAttribute('aria-pressed'))]); assert.deepEqual(await way(), ['free', 'true', 'false']);
  await p.click('#palette [data-tool="camAxis"]'); assert.deepEqual(await way(), ['axis', 'false', 'true']); await p.click('#palette [data-tool="camAxis"]'); assert.deepEqual(await way(), ['axis', 'false', 'true'], 'pressing it again keeps it');
  await p.click('#palette [data-tool="camFree"]'); assert.deepEqual(await way(), ['free', 'true', 'false']);
  await p.evaluate(() => { state.set.props.push({ id: 'zz1', type: 'sofa', x: 1.5, z: 0.5, yaw: 0 }); selObj = { kind: 'prop', id: 'zz1' }; changed(true, true); syncBars(); }); await p.waitForTimeout(500);
  assert.equal(await seen('#objBar'), 0, 'the bar over the picture says nothing new'); assert.ok(await seen('#propEdit [data-del]'), 'the open line has it');
  await p.evaluate(() => { selObj = null; syncBars(); setVp('1'); setMode('3d'); }); await p.waitForTimeout(400); assert.equal(await seen('#palette [data-tool="axis"]'), 1); await p.evaluate(() => setMode('top')); await p.waitForTimeout(400); assert.equal(await seen('#planEye button'), 0); assert.deepEqual(errs, []);
});

test('도면에서 고른 것의 설정이 열린다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(PC); after(() => b.close()); await blank(p, true); await top(p);
  const at = (x, z) => p.evaluate(([x, z]) => { const q = projW(viewerBasis(wsz.W, wsz.H), { x, y: 0, z }), w = $('#world').getBoundingClientRect(); return [w.left + q.x, w.top + q.y]; }, [x, z]);
  const tap = async q => { await p.mouse.click(...await at(...q)); await p.waitForTimeout(350); };
  await p.evaluate(() => openPane('light')); await tap(await p.evaluate(() => [cur().cam.x, cur().cam.z])); assert.deepEqual((await now(p)).pane, 'cam', 'the camera');
  await tap(await p.evaluate(() => [cur().A.x, cur().A.z])); assert.deepEqual((await now(p)).pane, 'person', 'a person');
  assert.deepEqual(errs, []);
});

test('좁은 컴퓨터 화면에서도 위의 막대에 제목과 단추가 다 들어간다', { timeout: 180_000 }, async () => {
  const { b, p } = await open({ viewport: { width: 1000, height: 720 } }); after(() => b.close()); await blank(p, true);
  for (const k of ['all', 'set']) { if (k === 'set') await p.keyboard.press('b'); await p.waitForTimeout(400); const r = await p.evaluate(() => { const B = s => document.querySelector(s).getBoundingClientRect(), x = [...document.querySelectorAll('.bar .astryx-button')].map(e => e.getBoundingClientRect().right); return { title: B('#title').width, gap: Math.min(...[...document.querySelectorAll('.bar .astryx-button')].map(e => e.getBoundingClientRect().left).filter(l => l > B('.scene').left)) - B('.scene').right, right: Math.max(...x) }; }); assert.ok(r.title >= 90 && r.gap > 0 && r.right <= 1000, k + JSON.stringify(r)); }
});

const RAIL = { cam: '카메라', light: '조명', set: '세트', person: '인물', shot: '무빙' };
test('휴대폰: 아래 탭을 누르거나 렌즈를 바꿔도 보던 보기가 그대로 있다', { timeout: 240_000 }, async () => {
  for (const pro of [true, false]) { const { b, p, errs } = await open({ device: 'iPhone 13' }), say = pro ? '프로' : '간편'; after(() => b.close()); await blank(p, pro);
    for (const view of ['3d', 'top', 'mon']) { await p.locator(`#modeSeg [data-mode="${view}"]`).evaluate(e => e.click()); await p.waitForTimeout(300);
      for (const k of ['cam', 'light', 'set', 'person', 'shot', 'cam']) { await p.locator('#rail').getByRole('button', { name: RAIL[k], exact: true }).tap(); await p.waitForTimeout(250); assert.deepEqual(await p.evaluate(() => [pane, moveOn, mode]), [k === 'shot' ? null : k, k === 'shot', view], `${say} ${view}: ${k}`); }
      await p.evaluate(() => { paneTab('cam', 'shoot'); if (isPro()) camValue('lens'); }); await p.waitForTimeout(250); const f = await p.evaluate(() => cur().f); await p.locator('.csub[data-tab="lens"] .ax-ring[role=slider]').focus(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300);
      assert.notEqual(await p.evaluate(() => cur().f), f); assert.equal(await p.evaluate(() => mode), view, `${say} ${view}: the lens`); if (view !== 'mon') assert.equal(await p.locator('#pip').isVisible(), true, 'the small monitor shows what the lens does'); await p.evaluate(() => openPane(null)); }
    assert.deepEqual(errs, []); await b.close(); }
});

test('조명: 고르면 손에 들려 도면에 놓이고, 손잡이로 방향을 돌리고, 목록에서 밝기를 맞춘다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(PC); after(() => b.close()); await blank(p, true); await top(p, 'light');
  const at = (x, z, y = 0) => p.evaluate(([x, z, y]) => { const q = projW(viewerBasis(wsz.W, wsz.H), { x, y, z }), w = $('#world').getBoundingClientRect(); return [w.left + q.x, w.top + q.y]; }, [x, z, y]);
  const lamp = () => p.evaluate(() => { const l = shotLights(cur()).at(-1); return l && { x: l.x, z: l.z, pan: l.pan, dim: l.dim, n: shotLights(cur()).length, hand: !!LAMP.id, sel: selObj && selObj.kind }; });
  const steps = await p.evaluate(() => undoS.length); await p.evaluate(() => fxPut('tung300')); assert.equal((await lamp()).hand, true); await p.waitForTimeout(700);
  const to = await p.evaluate(() => [cur().A.x + 1.2, cur().A.z - 1]), q = await at(...to); await p.mouse.move(...q, { steps: 4 }); const over = await lamp(); assert.ok(Math.hypot(over.x - to[0], over.z - to[1]) < 0.1 && over.hand, 'it follows the pointer ' + JSON.stringify([over, to]));
  await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(250); const put = await lamp(); assert.deepEqual([put.hand, put.sel, put.n, put.x, put.z], [false, 'light', 1, over.x, over.z]); assert.equal(await p.evaluate(() => undoS.length), steps + 1, 'one step back');
  await p.mouse.move(q[0] + 60, q[1] + 60); assert.equal((await lamp()).x, put.x, 'and it stays');
  const k = await p.evaluate(() => { const h = worldHandles.find(h => h.t === 'aim'), w = $('#world').getBoundingClientRect(); for (let y = 0; y < w.height; y += 4) for (let x = 0; x < w.width; x += 4) if (h.near({ x, y }) < 0.35) return [w.left + x, w.top + y]; }), goal = await at(put.x, put.z + 2); await p.mouse.move(...k); await p.mouse.down(); await p.mouse.move(...goal, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(250);
  const turned = await lamp(); assert.ok(Math.abs(turned.pan) < 6, 'the knob turns it to where it is pulled: ' + turned.pan); assert.deepEqual([turned.x, turned.z], [put.x, put.z]);
  await p.evaluate(() => { selObj = null; openPane('light'); syncBars(); }); await p.waitForTimeout(300); await p.locator('#lightList [data-ldim]').first().evaluate(e => { e.value = 80; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }); assert.equal((await lamp()).dim, 0.8);
  await p.evaluate(() => fxPut('tung650')); const auto = await lamp(); await p.mouse.move(...await at(to[0] - 2.6, to[1]), { steps: 3 }); await p.keyboard.press('Escape'); const back = await lamp(); assert.deepEqual([back.x, back.z, back.hand, back.n], [auto.x, auto.z, false, 2], 'Esc leaves it where it first stood'); assert.deepEqual(errs, []);
});

test('도면에서 카메라를 옮기고 손잡이로 돌린다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(PC); after(() => b.close()); await blank(p, true); await top(p);
  const find = t => p.evaluate(t => { const h = worldHandles.find(h => h.t === t), w = $('#world').getBoundingClientRect(); let s = null; if (h) for (let y = 0; y < w.height; y += 3) for (let x = 0; x < w.width; x += 3) if (h.hit({ x, y }) < 60) { s = s || [0, 0, 0]; s[0] += w.left + x; s[1] += w.top + y; s[2]++; } return s && [s[0] / s[2], s[1] / s[2]]; }, t);
  const cam = () => p.evaluate(() => ({ x: cur().cam.x, z: cur().cam.z, yaw: shotBasis(cur()).yaw })), pull = async (a, dx, dy) => { await p.mouse.move(...a); await p.mouse.down(); await p.mouse.move(a[0] + dx, a[1] + dy, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(300); };
  const c0 = await cam(); await pull(await find('cam'), 40, 0); const c1 = await cam(); assert.ok(Math.hypot(c1.x - c0.x, c1.z - c0.z) > 0.2, 'the camera goes along');
  assert.deepEqual(await p.evaluate(() => worldHandles.filter(h => h.t === 'ring').length), 0, 'no ring over the plan'); const k = await find('camaim'); await pull(k, 50, 0); const c2 = await cam();
  assert.ok(Math.abs(c2.yaw - c1.yaw) > 8, 'the knob turns it ' + JSON.stringify([c1, c2])); assert.deepEqual([c2.x, c2.z], [c1.x, c1.z]);
  await pull(await find('subj'), 30, 0); assert.equal(await p.evaluate(() => camSel), false, 'one thing in hand at a time'); assert.deepEqual(errs, []);
});

test('휴대폰: 조명을 고른 뒤 도면을 누르면 그 자리에 놓인다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true); await p.evaluate(() => { $('#modeSeg [data-mode="top"]').click(); $('#rail [data-pane="light"]').click(); }); await p.waitForTimeout(700);
  const at = (x, z) => p.evaluate(([x, z]) => { const q = projW(viewerBasis(wsz.W, wsz.H), { x, y: 0, z }), w = $('#world').getBoundingClientRect(); return [w.left + q.x, w.top + q.y]; }, [x, z]);
  const st = () => p.evaluate(() => { const l = shotLights(cur()).at(-1); return { x: l.x, z: l.z, n: shotLights(cur()).length, hand: LAMP.id, sel: selObj && selObj.id === l.id, pane, steps: undoS.length }; });
  assert.equal(await p.evaluate(() => mode), 'top'); const n0 = await p.evaluate(() => undoS.length); await p.evaluate(() => fxPut('tung300')); await p.waitForTimeout(700); const a = await st(); assert.ok(a.hand && a.sel);
  const to = await p.evaluate(() => [cur().A.x + 0.9, cur().A.z - 0.7]); await p.touchscreen.tap(...await at(...to)); await p.waitForTimeout(400); const c = await st();
  assert.ok(Math.hypot(c.x - to[0], c.z - to[1]) < 0.12, JSON.stringify([c, to])); assert.deepEqual([c.hand, c.sel, c.n, c.pane, c.steps], [null, true, 1, 'light', n0 + 1]);
  await p.touchscreen.tap(...await at(to[0] - 1.9, to[1])); await p.waitForTimeout(300); const d = await st(); assert.deepEqual([d.x, d.z], [c.x, c.z], 'only the first tap brings it');
  await p.evaluate(() => { openPane('light'); fxPut('tung300'); }); await p.waitForTimeout(500); const e = await st(); await p.touchscreen.tap(...await p.evaluate(() => { const r = $('#lightEdit h4').getBoundingClientRect(); return [r.right - 30, r.top + r.height / 2]; })); await p.waitForTimeout(200); assert.equal((await st()).hand, null, 'pressing the panel leaves it where it is'); assert.deepEqual([(await st()).x, (await st()).z], [e.x, e.z]); assert.deepEqual(errs, []);
});

test('컴퓨터: 놓은 소품과 조명은 레이어처럼 한 줄씩이고, 누르면 그 줄 아래에 설정이 펴진다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(PC); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { [['sofa', 1.5, 0.5], ['chair', -1, 1], ['chair', -1.6, 1]].forEach(([type, x, z], i) => state.set.props.push({ id: 'z' + i, type, x, z, yaw: 0 })); quickSet('ell'); selObj = null; changed(true, true); syncBars(); openPane('set'); }); await p.waitForTimeout(600);
  const rows = () => p.evaluate(() => [...document.querySelectorAll('#propList .lrow')].map(e => e.querySelector('.nm').textContent)), row = id => p.locator(`#propList [data-id="${id}"]`), y = q => p.evaluate(q => { const e = $(q); const r = e && e.getBoundingClientRect(); return r && r.height ? [Math.round(r.top), Math.round(r.bottom)] : null; }, q);
  assert.deepEqual(await rows(), ['소파', '의자 1', '의자 2', '벽 · 구조물'], 'what is built lies in one group');
  await row('z1').click(); await p.waitForTimeout(500); const a = await y('#propList [data-id="z1"]'), e = await y('#propEdit'), c = await y('#propList [data-id="z2"]'); assert.ok(e && a[1] <= e[0] + 1 && e[1] <= c[0] + 1, JSON.stringify([a, e, c])); assert.equal(await p.evaluate(() => selObj.id), 'z1');
  await row('z2').click(); await p.waitForTimeout(500); assert.deepEqual([await row('z1').getAttribute('aria-expanded'), await row('z2').getAttribute('aria-expanded')], ['false', 'true'], 'one is open at a time');
  await row('z2').click(); await p.waitForTimeout(400); assert.deepEqual([await y('#propEdit'), await p.evaluate(() => selObj)], [null, null], 'pressed again it folds');
  await row('z0').click(); await row('z1').click({ modifiers: ['Shift'] }); await p.waitForTimeout(300); assert.deepEqual(await p.evaluate(() => [chosen().length, !!$('#objBar .toolbar').offsetParent]), [2, true], 'Shift takes more, and what is done to them together stands over the picture');
  await p.evaluate(() => { selObj = null; syncSet(); syncBars(); }); await p.click('#propList [data-lgroup]'); assert.equal((await rows()).length, 7, 'two walls and a floor'); await p.click('#propList [data-lgroup]'); assert.equal((await rows()).length, 4);
  await p.evaluate(() => { const w = state.set.props.find(o => o.type === 'wall'); selObj = { kind: 'prop', id: w.id }; syncSet(); syncBars(); }); await p.waitForTimeout(500); assert.ok(await y('#propList .lopen') && await y('#propEdit'), 'a wall picked in the picture opens its group');
  await p.evaluate(() => { fxPut('tung300'); fxPut('tung650'); LAMP.id = null; selObj = null; syncSet(); syncBars(); openPane('light'); }); await p.waitForTimeout(500); const L = p.locator('#lightList .mixname'), n = await L.count(); await L.nth(n - 2).click(); await p.waitForTimeout(500);
  const l = await y('#lightList .lopen'), le = await y('#lightEdit'), next = await p.evaluate(() => Math.round([...document.querySelectorAll('#lightList .mixrow')].at(-1).getBoundingClientRect().top)); assert.ok(l && le && l[1] <= le[0] + 1 && le[1] <= next + 1, JSON.stringify([l, le, next]));
  await L.nth(n - 2).click(); await p.waitForTimeout(300); assert.equal(await y('#lightEdit'), null); assert.deepEqual(errs, []);
});
