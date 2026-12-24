// stage 5 of the redesign: the tools with a screen of their own (scout, calculator, focus practice, call sheet) use the same controls
const test = require('node:test'), assert = require('node:assert/strict');
const { open } = require('../lib/harness'), { blank } = require('../lib/start');
const T = { timeout: 180_000 };
const small = (p, root) => p.evaluate(root => [...document.querySelectorAll(root + ' :is(button,input,select,[role=slider],output[role=button])')].filter(e => e.offsetParent && !e.classList.contains('ax-legacy') && !e.closest('[hidden]')).map(e => { const r = e.getBoundingClientRect(), a = getComputedStyle(e, '::after'), w = Math.max(r.width, a.position === 'absolute' ? parseFloat(a.width) || 0 : 0), h = Math.max(r.height, a.position === 'absolute' ? parseFloat(a.height) || 0 : 0); return [e.id || e.className || e.textContent, Math.round(w), Math.round(h)]; }).filter(x => x[1] < 43 || x[2] < 43), root);
async function land() { const o = await open({ device: 'iPhone 13' }); await blank(o.p, true); await o.p.setViewportSize({ width: 844, height: 390 }); await o.p.evaluate(() => { scOpen(); }); await o.p.waitForTimeout(500); return o; }

test('scout: the two sliders are C1 rows: type, keys, ↺ with 실행 취소; the save format stays 0–1', T, async () => {
  const { b, p, errs } = await land();
  await p.evaluate(() => scTool('phone')); await p.waitForTimeout(400);
  assert.deepEqual(await small(p, '#scout .sc-tool[data-tool="phone"]'), []);
  await p.click('#scEqOut'); await p.keyboard.type('48'); await p.keyboard.press('Enter');
  assert.deepEqual(await p.evaluate(() => [scEq(), $('#scEqOut').textContent]), [48, '48mm']);
  // Esc leaves the typing only: the tool stays open
  await p.click('#scEqOut'); await p.keyboard.type('90'); await p.keyboard.press('Escape');
  assert.deepEqual(await p.evaluate(() => [scEq(), sc.tool]), [48, 'phone']);
  const s = p.locator('[data-c1="scEq"]'); await s.focus(); await p.keyboard.press('Shift+ArrowRight'); assert.equal(await p.evaluate(() => scEq()), 48.5);
  await p.keyboard.press('Home'); assert.equal(await p.evaluate(() => scEq()), 10);
  await p.locator('.sc-tool .ax-c1-reset:visible').click(); await p.waitForTimeout(100); assert.equal(await p.evaluate(() => scEq()), 26);
  assert.match(await p.evaluate(() => $('#toast') ? $('#toast').textContent : document.querySelector('.toast').textContent), /26/);
  await p.evaluate(() => { const l = $('#scLookMix'); l.disabled = false; l.value = 40; l.dispatchEvent(new Event('input', { bubbles: true })); });
  assert.deepEqual(await p.evaluate(() => [sc.opt.mix, JSON.parse(localStorage.getItem('previo.scout')).opt.mix, $('#scLookMixOut').textContent]), [0.4, 0.4, '40%']);
  assert.deepEqual(errs, []); await b.close(); });

test('scout: focal length by keys, typing and a ring-like drag; the sun bar takes the shared keys', T, async () => {
  const { b, p, errs } = await land();
  assert.deepEqual(await small(p, '#scout .sc-bar'), []);
  await p.evaluate(() => { sc.kit = 'free'; scSetF(35); }); await p.waitForTimeout(150);
  await p.click('#scF'); await p.waitForTimeout(80); await p.keyboard.type('61'); await p.keyboard.press('Enter'); await p.waitForTimeout(100);
  assert.equal(await p.evaluate(() => sc.f), 61);
  await p.focus('#scF'); await p.keyboard.press('Shift+ArrowLeft'); assert.equal(await p.evaluate(() => sc.f), 60);
  await p.keyboard.press('Home'); await p.waitForTimeout(100); assert.ok(await p.evaluate(() => sc.f === scFocals()[0] && $('#scF').getAttribute('aria-valuemin') === String(sc.f)));
  await p.keyboard.press('PageUp'); assert.equal(await p.evaluate(() => sc.f === scFocals()[3]), true);
  // the scale is dragged: finger right → a smaller number, no typing field after a drag
  await p.evaluate(() => scSetF(50)); const q = await p.evaluate(() => { const r = $('#scF').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  await p.mouse.move(...q); await p.mouse.down(); await p.mouse.move(q[0] + 90, q[1], { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(100);
  assert.deepEqual(await p.evaluate(() => [sc.f, !!$('.sc-bar .numedit')]), [25, false]);
  await p.evaluate(() => { scTool('sun'); scSetHour(12); }); await p.focus('#scTrack'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('PageUp');
  assert.ok(Math.abs(await p.evaluate(() => sc.hour) - 13.0833) < 0.01);
  assert.deepEqual(errs, []); await b.close(); });

test('scout: camera and lens are found in the C5 list; typing survives, Esc empties then closes', T, async () => {
  const { b, p, errs } = await land();
  await p.click('#scRigBtn'); await p.waitForTimeout(200);
  await p.fill('#scCamPk .pkq', '알렉사'); await p.waitForTimeout(200);
  assert.ok(await p.evaluate(() => [...document.querySelectorAll('#scCamPk .pki')].length > 0 && /ALEXA/.test($('#scCamPk .pki .pkt').textContent)));
  await p.evaluate(() => scSetF(50)); await p.waitForTimeout(200); assert.equal(await p.inputValue('#scCamPk .pkq'), '알렉사');
  const id = await p.evaluate(() => $('#scCamPk .pki').dataset.id); await p.click(`#scCamPk [data-id="${id}"]`); await p.waitForTimeout(150);
  assert.deepEqual(await p.evaluate(() => [sc.cam, $('#scMode').value, $('#scRig').hidden]), [id, id, false]);
  await p.focus('#scCamPk .pkq'); await p.keyboard.press('Escape'); assert.deepEqual(await p.evaluate(() => [$('#scCamPk .pkq').value, $('#scRig').hidden]), ['', false]);
  assert.deepEqual(await small(p, '#scRig'), []);
  await p.keyboard.press('Escape'); assert.equal(await p.evaluate(() => $('#scRig').hidden), true);
  assert.deepEqual(errs, []); await b.close(); });

test('calculator: camera, lens and light open the C5 list; the project does not change; Esc closes the list first', T, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); await blank(p, true);
  const was = await p.evaluate(() => { engOpen('cam'); return SENSOR().id; });
  await p.click('[aria-controls="pkf-camB"]'); await p.fill('#pkf-camB .pkq', 'fx3'); await p.waitForTimeout(200); await p.click('#pkf-camB .pki'); await p.waitForTimeout(150);
  assert.deepEqual(await p.evaluate(() => [/FX3/.test(engSensor(eng.camB).name), $('#engBody select[data-ek="camB"]').value === eng.camB, SENSOR().id, !!$('#engOut .ekey.k1')]), [true, true, was, true]);
  await p.click('[aria-controls="pkf-camB"]'); await p.click('#pkf-camB [data-id=""]'); assert.equal(await p.evaluate(() => eng.camB), '');
  await p.click('[aria-controls="pkf-camA"]'); assert.deepEqual(await small(p, '#engBody .pickpanel'), []);
  await p.keyboard.press('Escape'); assert.deepEqual(await p.evaluate(() => [$('#pkf-camA').hidden, $('#engModal').hidden]), [true, false]);
  // a tab change with an open list leaves nothing behind that would eat the next Esc
  await p.click('[aria-controls="pkf-camA"]'); await p.click('[data-etab="light"]'); await p.click('[aria-controls="pkf-fx"]'); await p.click('#pkf-fx [data-back]'); await p.click('#pkf-fx [data-id="cob600"]');
  assert.equal(await p.evaluate(() => eng.fx), 'cob600');
  await p.click('[data-etab="lens"]'); await p.click('[aria-controls="pkf-kit"]'); await p.fill('#pkf-kit .pkq', '쿡'); await p.waitForTimeout(200); await p.click('#pkf-kit .pki');
  assert.equal(await p.evaluate(() => lensBrandOf(engKit())), 'Cooke');
  await p.keyboard.press('Escape'); assert.equal(await p.evaluate(() => $('#engModal').hidden), true);
  assert.deepEqual(errs, []); await b.close(); });

test('call sheet: minutes step, repeat while held, are typed, go back with ↺ and 실행 취소', T, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); await blank(p, true); await p.evaluate(() => openCall()); await p.waitForTimeout(200);
  assert.deepEqual((await small(p, '.cform')).filter(x => !/^c(Date|Time|Place|Contact)$/.test(x[0])), []);
  await p.click('#cPrepP'); assert.deepEqual(await p.evaluate(() => [state.call.prep, $('#cPrep').value, $('#cPrepOut').textContent]), [25, '25', '25분']);
  await p.click('#cPerOut'); await p.keyboard.type('500'); await p.keyboard.press('Enter'); assert.equal(await p.evaluate(() => state.call.per), 120);
  await p.click('#cPerOut'); await p.keyboard.type('7'); await p.keyboard.press('Escape'); assert.deepEqual(await p.evaluate(() => [state.call.per, $('#callModal').hidden]), [120, false]);
  await p.click('[data-c2rs="cPer"]'); assert.equal(await p.evaluate(() => state.call.per), 10);
  await p.locator('.toast button').click(); assert.equal(await p.evaluate(() => state.call.per), 120);
  const q = await p.evaluate(() => { const r = $('#cPerM').getBoundingClientRect(); return [r.left + 20, r.top + 20]; });
  await p.mouse.move(...q); await p.mouse.down(); await p.waitForTimeout(900); await p.mouse.up(); const v = await p.evaluate(() => state.call.per); assert.ok(v <= 117 && v >= 105, 'held: ' + v);
  assert.deepEqual(errs, []); await b.close(); });

test('focus practice: the lens list is C5 and the wheel is a slider with the shared keys', T, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); await blank(p, true); await p.evaluate(() => { startSt = { done: [], off: false }; startBaseline(); startRender(); fpOpen(); }); await p.waitForTimeout(500);
  await p.click('[aria-controls="pkf-fpKit"]'); await p.fill('#pkf-fpKit .pkq', 'master'); await p.waitForTimeout(200);
  await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); assert.deepEqual(await p.evaluate(() => [$('#pkf-fpKit').hidden, !!fp]), [true, true]);
  await p.click('[aria-controls="pkf-fpKit"]'); await p.fill('#pkf-fpKit .pkq', 'master'); await p.waitForTimeout(200); await p.click('#pkf-fpKit .pki');
  assert.ok(await p.evaluate(() => fpLens && $('#fpKit').value === fpLens.kit && !!$('#fpF')));
  await p.evaluate(() => { fpDiff = 'easy'; $('#fpList [data-fpl]').click(); }); await p.waitForTimeout(400); await p.evaluate(() => fpSync(fp.lens.throw / 2)); // this round starts with the ring anywhere, also at its end
  await p.focus('#fpWheel'); const r0 = await p.evaluate(() => fp.ring); await p.keyboard.press('ArrowUp'); const r1 = await p.evaluate(() => fp.ring); assert.ok(r1 > r0);
  // the practice scene is not the project: the first-use checklist counts nothing in it
  await p.waitForTimeout(700); assert.deepEqual(await p.evaluate(() => startSt.done), []);
  await p.keyboard.press('PageUp'); assert.ok(await p.evaluate(() => fp.ring) > r1 + 3);
  assert.equal(await p.evaluate(() => +$('#fpWheel').getAttribute('aria-valuenow') === Math.round(fp.ring)), true);
  assert.deepEqual(errs, []); await b.close(); });

// what a finger on the middle of a button meets
const met = (p, sel) => p.evaluate(sel => { const x = document.querySelector(sel); if (!x || !x.offsetWidth) return 'not shown'; const r = x.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return e && x.contains(e) ? 'ok' : 'covered by ' + (e && (e.id || e.className)); }, sel);

test('focus practice: a way out on every page; hands off is 0 points, not a record; a ring that follows is an S', T, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); await blank(p, false); await p.evaluate(() => { startSt.off = true; startSave(); startRender(); fpOpen(); }); await p.waitForTimeout(500);
  assert.equal(await met(p, '#fpExit'), 'ok', 'the list'); assert.equal(await met(p, '#fpLevels'), 'not shown', 'the list leads nowhere else');
  await p.evaluate(() => { const S = fpScore; window.__hand = false; fpScore = (R, dt) => { if (window.__hand) { const s = cur(); fpSync(RING.angle(fp.lens, depthTo(s, s[fpCue(fp.v, R.t).k]))); } S(R, dt); }; });
  const take = async hand => { await p.evaluate(hand => { window.__hand = hand; fpPick(FP_LEVELS.find(l => !l.speed).id); }, hand); await p.waitForTimeout(400); for (const q of ['#fpExit', '#fpLevels', '#fpShoot']) assert.equal(await met(p, q), 'ok', 'an exercise: ' + q);
    await p.click('#fpShoot'); await p.waitForFunction(() => !$('#fpRes').hidden, null, { timeout: 120000 }); for (const q of ['#fpExit', '#fpLevels', '#fpAgain']) assert.equal(await met(p, q), 'ok', 'a result: ' + q);
    return p.evaluate(() => { const c = $('#fpGraph'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let red = 0, white = 0; for (let i = 0; i < d.length; i += 4) { if (d[i] > 180 && d[i + 1] < 150 && d[i + 2] < 130) red++; if (d[i] > 200 && d[i + 1] > 200 && d[i + 2] > 200) white++; }
      const t = $('#fpRes').innerText.replace(/\s+/g, ' '); return { grade: $('#fpRes .fp-grade').textContent, pts: +t.match(/(\d+)점/)[1], record: t.includes('최고 기록'), err: +t.match(/평균 오차 (\d+)cm/)[1], red, white, best: fpBest[fp.lv.id + ':' + fpDiff] || 0, z: cur().A.z }; }); };
  const off = await take(false); assert.deepEqual([off.grade, off.pts, off.record, off.best], ['F', 0, false, 0]); assert.ok(off.err > 0 && off.err <= 1200, 'no kilometres: ' + off.err); assert.ok(off.red > 100, 'the target\'s line is drawn: ' + off.red);
  const on = await take(true); assert.deepEqual([on.grade, on.record], ['S', true]); assert.ok(on.pts > 950 && on.best === on.pts, JSON.stringify(on)); assert.ok(on.err <= 2 && on.white > 100 && on.red === 0, JSON.stringify(on));
  await p.click('#fpExit'); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => $('#fp').hidden && !fp), true); assert.deepEqual(errs, []); await b.close(); });
