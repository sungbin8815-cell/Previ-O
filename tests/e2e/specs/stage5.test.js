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
  await p.evaluate(() => { fpDiff = 'easy'; $('#fpList [data-fpl]').click(); }); await p.waitForTimeout(400);
  await p.focus('#fpWheel'); const r0 = await p.evaluate(() => fp.ring); await p.keyboard.press('ArrowUp'); const r1 = await p.evaluate(() => fp.ring); assert.ok(r1 > r0);
  // the practice scene is not the project: the first-use checklist counts nothing in it
  await p.waitForTimeout(700); assert.deepEqual(await p.evaluate(() => startSt.done), []);
  await p.keyboard.press('PageUp'); assert.ok(await p.evaluate(() => fp.ring) > r1 + 3);
  assert.equal(await p.evaluate(() => +$('#fpWheel').getAttribute('aria-valuenow') === Math.round(fp.ring)), true);
  assert.deepEqual(errs, []); await b.close(); });
