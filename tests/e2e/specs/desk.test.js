// 일마다 한 화면: 컴퓨터는 위의 스위치로 그 일에 쓰는 것만 남기고, 휴대폰은 탭마다 맞는 보기가 열린다
const { test, after } = require('node:test'); const assert = require('node:assert/strict');
const { open } = require('../lib/harness'); const { blank } = require('../lib/start');
const PC = { viewport: { width: 1440, height: 900 } };
const now = p => p.evaluate(() => ({ at: PLAN.on ? 'set' : DESK.at, pane, see: [...document.querySelectorAll('.vpframe')].filter(f => !f.hidden).map(f => f.dataset.view).sort().join(), side: ['#rail', '#palette'].filter(q => $(q).offsetParent).join() }));
const go = async (p, k) => { await p.click(`#deskBar [data-desk="${k}"]`); await p.waitForTimeout(500); return now(p); };

test('컴퓨터: 세트 · 인물 · 촬영 · 무빙은 그 일에 쓰는 화면 둘과 패널만 남긴다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(PC); after(() => b.close()); await blank(p, true);
  assert.deepEqual(await now(p), { at: 'all', pane: 'cam', see: '3d,cam,top', side: '#rail,#palette' }, 'the whole screen is as it was');
  assert.deepEqual(await go(p, 'cast'), { at: 'cast', pane: 'person', see: '3d,top', side: '' });
  assert.deepEqual(await go(p, 'shoot'), { at: 'shoot', pane: 'cam', see: 'cam,top', side: '' });
  await p.click('#deskTabs [data-dk="light"]'); assert.deepEqual(await now(p), { at: 'shoot', pane: 'light', see: 'cam,top', side: '' }, 'the lamps are one press away, over the same two views');
  assert.deepEqual(await go(p, 'move'), { at: 'move', pane: 'cam', see: 'cam,top', side: '' }); assert.ok(await p.evaluate(() => !!$('#tl').offsetParent && !$('#strip').offsetParent), 'moving has the timeline');
  assert.deepEqual(await go(p, 'set'), { at: 'set', pane: 'set', see: '3d,top', side: '' }); await p.evaluate(() => $('#planDone').click()); await p.waitForTimeout(400);
  assert.deepEqual(await now(p), { at: 'move', pane: 'cam', see: 'cam,top', side: '' }, '완료 leads back to where one was');
  await go(p, 'shoot'); assert.equal((await now(p)).pane, 'light', 'the tab is remembered');
  await p.evaluate(() => setView('board')); await p.evaluate(() => setView('edit')); assert.equal((await now(p)).pane, 'light', 'the panel is there after the board');
  await p.evaluate(() => openPane(null)); assert.equal((await now(p)).pane, 'light', 'and does not go away');
  await p.keyboard.press('1'); await p.waitForTimeout(400); assert.deepEqual([(await now(p)).at, await p.evaluate(() => mode)], ['all', '3d'], 'a view that is not on this screen opens the whole one');
  await go(p, 'shoot'); await p.evaluate(() => saveProject(true)); await p.reload(); await p.waitForFunction(() => typeof state !== 'undefined' && state && $('#app').classList.contains('deskon') && pane, null, { timeout: 30000 }); assert.equal((await now(p)).at, 'shoot', 'it opens as it was left');
  assert.deepEqual(errs, []);
});

test('촬영: 도면에서 고른 것의 설정이 열린다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(PC); after(() => b.close()); await blank(p, true); await go(p, 'shoot'); await p.waitForTimeout(500);
  const at = (x, z) => p.evaluate(([x, z]) => { const q = projW(viewerBasis(wsz.W, wsz.H), { x, y: 0, z }), w = $('#world').getBoundingClientRect(); return [w.left + q.x, w.top + q.y]; }, [x, z]);
  const tap = async q => { await p.mouse.click(...await at(...q)); await p.waitForTimeout(350); };
  await p.click('#deskTabs [data-dk="light"]'); await tap(await p.evaluate(() => [cur().cam.x, cur().cam.z])); assert.deepEqual([(await now(p)).at, (await now(p)).pane], ['shoot', 'cam'], 'the camera');
  await tap(await p.evaluate(() => [cur().A.x, cur().A.z])); assert.deepEqual([(await now(p)).at, (await now(p)).pane], ['shoot', 'person'], 'a person');
  await p.click('#deskTabs [data-dk="cam"]'); assert.equal((await now(p)).pane, 'cam'); assert.deepEqual(errs, []);
});

test('좁은 컴퓨터 화면에서도 위의 막대에 제목과 단추가 다 들어간다', { timeout: 180_000 }, async () => {
  const { b, p } = await open({ viewport: { width: 1000, height: 720 } }); after(() => b.close()); await blank(p, true);
  for (const k of ['all', 'shoot', 'set']) { if (k !== 'all') await go(p, k); const r = await p.evaluate(() => { const B = s => document.querySelector(s).getBoundingClientRect(), x = [...document.querySelectorAll('.bar .astryx-button')].map(e => e.getBoundingClientRect().right); return { title: B('#title').width, gap: B('#deskBar').left - B('.scene').right, right: Math.max(...x) }; }); assert.ok(r.title >= 90 && r.gap > 0 && r.right <= 1000, k + JSON.stringify(r)); }
});

test('휴대폰: 탭마다 그 일에 맞는 보기가 열리고, 바꾼 보기는 그 탭이 기억한다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  const tab = async k => { await p.evaluate(k => $(`#rail [data-pane="${k}"]`).click(), k); await p.waitForTimeout(400); return p.evaluate(() => [pane, mode]); };
  assert.deepEqual(await tab('cam'), ['cam', 'mon']); assert.deepEqual(await tab('light'), ['light', 'top']); assert.ok(await p.evaluate(() => !!$('#pip').offsetParent), 'the picture stands on the plan while the lamps are set'); assert.deepEqual(await tab('person'), ['person', '3d']); assert.deepEqual(await tab('shot'), [null, 'mon']); assert.equal(await p.evaluate(() => moveOn), true);
  await tab('light'); await p.evaluate(() => $('#modeSeg [data-mode="3d"]').click()); await tab('cam'); assert.deepEqual(await tab('light'), ['light', '3d']); assert.deepEqual(errs, []);
});

test('조명: 고르면 손에 들려 도면에 놓이고, 손잡이로 방향을 돌리고, 목록에서 밝기를 맞춘다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(PC); after(() => b.close()); await blank(p, true); await go(p, 'shoot'); await p.click('#deskTabs [data-dk="light"]'); await p.waitForTimeout(400);
  const at = (x, z, y = 0) => p.evaluate(([x, z, y]) => { const q = projW(viewerBasis(wsz.W, wsz.H), { x, y, z }), w = $('#world').getBoundingClientRect(); return [w.left + q.x, w.top + q.y]; }, [x, z, y]);
  const lamp = () => p.evaluate(() => { const l = shotLights(cur()).at(-1); return l && { x: l.x, z: l.z, pan: l.pan, dim: l.dim, n: shotLights(cur()).length, hand: !!LAMP.id, sel: selObj && selObj.kind }; });
  const steps = await p.evaluate(() => undoS.length); await p.evaluate(() => fxPut('tung300')); assert.equal((await lamp()).hand, true); await p.waitForTimeout(700);
  const to = await p.evaluate(() => [cur().A.x + 1.2, cur().A.z - 1]), q = await at(...to); await p.mouse.move(...q, { steps: 4 }); const over = await lamp(); assert.ok(Math.hypot(over.x - to[0], over.z - to[1]) < 0.1 && over.hand, 'it follows the pointer ' + JSON.stringify([over, to]));
  await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(250); const put = await lamp(); assert.deepEqual([put.hand, put.sel, put.n, put.x, put.z], [false, 'light', 1, over.x, over.z]); assert.equal(await p.evaluate(() => undoS.length), steps + 1, 'one step back');
  await p.mouse.move(q[0] + 60, q[1] + 60); assert.equal((await lamp()).x, put.x, 'and it stays');
  const k = await p.evaluate(() => { const h = worldHandles.find(h => h.t === 'aim'), w = $('#world').getBoundingClientRect(); for (let y = 0; y < w.height; y += 4) for (let x = 0; x < w.width; x += 4) if (h.near({ x, y }) < 0.35) return [w.left + x, w.top + y]; }), goal = await at(put.x, put.z + 2); await p.mouse.move(...k); await p.mouse.down(); await p.mouse.move(...goal, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(250);
  const turned = await lamp(); assert.ok(Math.abs(turned.pan) < 6, 'the knob turns it to where it is pulled: ' + turned.pan); assert.deepEqual([turned.x, turned.z], [put.x, put.z]);
  await p.click('#deskTabs [data-dk="light"]'); await p.waitForTimeout(300); await p.locator('#lightList [data-ldim]').first().evaluate(e => { e.value = 80; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }); assert.equal((await lamp()).dim, 0.8);
  await p.evaluate(() => fxPut('tung650')); const auto = await lamp(); await p.mouse.move(...await at(to[0] - 2.6, to[1]), { steps: 3 }); await p.keyboard.press('Escape'); const back = await lamp(); assert.deepEqual([back.x, back.z, back.hand, back.n], [auto.x, auto.z, false, 2], 'Esc leaves it where it first stood'); assert.deepEqual(errs, []);
});

test('도면에서 카메라를 옮기고 손잡이로 돌린다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(PC); after(() => b.close()); await blank(p, true); await go(p, 'shoot'); await p.waitForTimeout(400);
  const find = t => p.evaluate(t => { const h = worldHandles.find(h => h.t === t), w = $('#world').getBoundingClientRect(); let s = null; if (h) for (let y = 0; y < w.height; y += 3) for (let x = 0; x < w.width; x += 3) if (h.hit({ x, y }) < 60) { s = s || [0, 0, 0]; s[0] += w.left + x; s[1] += w.top + y; s[2]++; } return s && [s[0] / s[2], s[1] / s[2]]; }, t);
  const cam = () => p.evaluate(() => ({ x: cur().cam.x, z: cur().cam.z, yaw: shotBasis(cur()).yaw })), pull = async (a, dx, dy) => { await p.mouse.move(...a); await p.mouse.down(); await p.mouse.move(a[0] + dx, a[1] + dy, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(300); };
  const c0 = await cam(); await pull(await find('cam'), 40, 0); const c1 = await cam(); assert.ok(Math.hypot(c1.x - c0.x, c1.z - c0.z) > 0.2, 'the camera goes along');
  assert.deepEqual(await p.evaluate(() => worldHandles.filter(h => h.t === 'ring').length), 0, 'no ring over the plan'); const k = await find('camaim'); await pull(k, 50, 0); const c2 = await cam();
  assert.ok(Math.abs(c2.yaw - c1.yaw) > 8, 'the knob turns it ' + JSON.stringify([c1, c2])); assert.deepEqual([c2.x, c2.z], [c1.x, c1.z]);
  await pull(await find('subj'), 30, 0); assert.equal(await p.evaluate(() => camSel), false, 'one thing in hand at a time'); assert.deepEqual(errs, []);
});

test('휴대폰: 조명을 고른 뒤 도면을 누르면 그 자리에 놓인다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true); await p.evaluate(() => $('#rail [data-pane="light"]').click()); await p.waitForTimeout(700);
  const at = (x, z) => p.evaluate(([x, z]) => { const q = projW(viewerBasis(wsz.W, wsz.H), { x, y: 0, z }), w = $('#world').getBoundingClientRect(); return [w.left + q.x, w.top + q.y]; }, [x, z]);
  const st = () => p.evaluate(() => { const l = shotLights(cur()).at(-1); return { x: l.x, z: l.z, n: shotLights(cur()).length, hand: LAMP.id, sel: selObj && selObj.id === l.id, pane, steps: undoS.length }; });
  assert.equal(await p.evaluate(() => mode), 'top'); const n0 = await p.evaluate(() => undoS.length); await p.evaluate(() => fxPut('tung300')); await p.waitForTimeout(700); const a = await st(); assert.ok(a.hand && a.sel);
  const to = await p.evaluate(() => [cur().A.x + 0.9, cur().A.z - 0.7]); await p.touchscreen.tap(...await at(...to)); await p.waitForTimeout(400); const c = await st();
  assert.ok(Math.hypot(c.x - to[0], c.z - to[1]) < 0.12, JSON.stringify([c, to])); assert.deepEqual([c.hand, c.sel, c.n, c.pane, c.steps], [null, true, 1, 'light', n0 + 1]);
  await p.touchscreen.tap(...await at(to[0] - 1.9, to[1])); await p.waitForTimeout(300); const d = await st(); assert.deepEqual([d.x, d.z], [c.x, c.z], 'only the first tap brings it');
  await p.evaluate(() => { openPane('light'); fxPut('tung300'); }); await p.waitForTimeout(500); const e = await st(); await p.touchscreen.tap(...await p.evaluate(() => { const r = $('#lightEdit h4').getBoundingClientRect(); return [r.right - 30, r.top + r.height / 2]; })); await p.waitForTimeout(200); assert.equal((await st()).hand, null, 'pressing the panel leaves it where it is'); assert.deepEqual([(await st()).x, (await st()).z], [e.x, e.z]); assert.deepEqual(errs, []);
});
