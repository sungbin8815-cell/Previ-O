const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');
const BIG = { viewport: { width: 1440, height: 900 } };
const start = async (pro = false, opts = BIG) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; }); await r.p.waitForTimeout(400); return r; };

// ---- Task 1: prompts ----
test('prompts carry no photoreal words', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(true);
  const r = await p.evaluate(() => { const s = cur(), out = []; for (const lang of ['ko', 'en']) for (const f of [promptImage, promptVideo]) out.push(f(s, 0, lang)); return { out, lens: Math.round(optics(s).eq) + 'mm', menu: $('#aiBtn').textContent, title: $('#aiT').textContent }; });
  const banned = [/photoreal/i, /real photograph/i, /natural skin texture/i, /film grain/i, /not a 3D render/i, /not an illustration/i, /live-action/i, /실사/, /real people and real locations/i];
  for (const t of r.out) { for (const b of banned) assert.ok(!b.test(t), b + ' in\n' + t); assert.ok(t.includes(r.lens)); assert.ok(/no text|글자/i.test(t)); }
  assert.ok(!r.menu.includes('실사') && !r.title.includes('실사'), r.menu + ' / ' + r.title);
  assert.deepEqual(errs, []);
});

// ---- Task 2: shot size and angle by a press ----
const reading = p => p.evaluate(() => { const s = cur(); return { size: autoSize(s, optics(s)), angle: autoAngle(s).k, f: s.f, y: s.cam.y }; });
const camOpen = async p => { await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300); };

test('each size button gives that size', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(false); await camOpen(p);
  const f0 = (await reading(p)).f;
  for (const k of ['WS', 'FS', 'MLS', 'MS', 'MCU', 'CU', 'ECU']) { await p.click(`#shotPickS [data-ssize="${k}"]`); await p.waitForTimeout(150); const r = await reading(p); assert.equal(r.size, k); assert.equal(r.f, f0, 'lens unchanged'); }
  await p.screenshot({ path: path.join(OUT, 'simple-shotpick.png') }); assert.deepEqual(errs, []);
});

test('each angle button gives that angle', { timeout: 180_000 }, async () => {
  const { p } = await start(false); await camOpen(p);
  await p.click('#shotPickS [data-ssize="FS"]');
  for (const a of ['HIGH', 'LOW', 'EYE']) { await p.click(`#shotPickS [data-sangle="${a}"]`); await p.waitForTimeout(150); assert.equal((await reading(p)).angle, a, a); }
  // straight down a whole body reads as a wide shot (SIZE_RULES.birdWS), so bird's-eye goes with WS
  await p.click('#shotPickS [data-ssize="WS"]'); await p.click('#shotPickS [data-sangle="BIRD"]'); await p.waitForTimeout(150); assert.equal((await reading(p)).angle, 'BIRD');
  await p.click('#shotPickS [data-ssize="MS"]'); await p.click('#shotPickS [data-sangle="WORM"]'); await p.waitForTimeout(150); assert.equal((await reading(p)).angle, 'WORM');
  await p.click('#shotPickS [data-sdutch]'); await p.waitForTimeout(150); assert.equal(await p.evaluate(() => autoAngle(cur()).dutch), true);
});

test('size keeps the angle and angle keeps the size', { timeout: 180_000 }, async () => {
  const { p } = await start(false); await camOpen(p);
  await p.click('#shotPickS [data-ssize="MS"]'); await p.click('#shotPickS [data-sangle="LOW"]'); await p.waitForTimeout(150);
  assert.deepEqual((({ size, angle }) => ({ size, angle }))(await reading(p)), { size: 'MS', angle: 'LOW' });
  await p.click('#shotPickS [data-ssize="CU"]'); await p.waitForTimeout(150);
  assert.deepEqual((({ size, angle }) => ({ size, angle }))(await reading(p)), { size: 'CU', angle: 'LOW' });
});

test('pressed state shows the current reading; undo restores the camera', { timeout: 180_000 }, async () => {
  const { p } = await start(false); await camOpen(p);
  const c0 = await p.evaluate(() => JSON.stringify(cur().cam));
  await p.click('#shotPickS [data-ssize="CU"]'); await p.waitForTimeout(300);
  assert.equal(await p.getAttribute('#shotPickS [data-ssize="CU"]', 'aria-pressed'), 'true');
  assert.equal(await p.getAttribute('#shotPickS [data-ssize="MS"]', 'aria-pressed'), 'false');
  await p.evaluate(() => $('#undoBtn').click()); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => JSON.stringify(cur().cam)), c0);
});

test('two people keep the target; worm\'s-eye stays above the floor; impossible pairs fall back to the size', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(false); await camOpen(p);
  await p.evaluate(() => { const s = cur(); s.B = { ...s.A, on: true, x: s.A.x + 1.2, z: s.A.z + 0.3 }; s.afT = 'auto'; changed(true); }); await p.waitForTimeout(300);
  const k0 = await p.evaluate(() => afKey(cur()));
  await p.click('#shotPickS [data-ssize="CU"]'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => afKey(cur())), k0); assert.equal((await reading(p)).size, 'CU');
  await p.click('#shotPickS [data-sangle="WORM"]'); await p.waitForTimeout(200); assert.ok((await reading(p)).y >= 0.12);
  await p.click('#shotPickS [data-ssize="ECU"]'); await p.click('#shotPickS [data-sangle="BIRD"]'); await p.waitForTimeout(200);
  assert.equal((await reading(p)).size, 'ECU'); assert.match(await p.evaluate(() => $('#toast').textContent), /크기만 맞췄어요/); assert.deepEqual(errs, []);
});

test('pro mode has the buttons in the distance tab with EWS', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'dist'); }); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => document.querySelector('#shotPickP [data-ssize="EWS"]').getBoundingClientRect().width > 0));
  assert.equal(await p.evaluate(() => document.querySelector('#shotPickS').getBoundingClientRect().width), 0);
  await p.click('#shotPickP [data-ssize="EWS"]'); await p.waitForTimeout(200); assert.equal((await reading(p)).size, 'EWS');
});
