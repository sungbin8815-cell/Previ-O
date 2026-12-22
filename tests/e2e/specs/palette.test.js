const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const W = { viewport: { width: 1440, height: 900 } };
const setup = async (pro = true) => { const r = await open(W); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { const c = document.getElementById('coach'); if (c) c.hidden = true; }); return r; };
const tool = (p, id) => p.evaluate(id => { const b = document.querySelector(`#palette [data-group]:not([data-group="fav"]) [data-tool="${id}"]`); return b ? { disabled: b.getAttribute('aria-disabled') === 'true', shown: !!b.offsetParent, pressed: b.getAttribute('aria-pressed') } : null; }, id);

test('palette shows the tool groups in order', { timeout: 180_000 }, async () => {
  const { p, errs } = await setup();
  const g = await p.evaluate(() => [...document.querySelectorAll('#palette .pgroup')].filter(x => x.offsetParent).map(x => x.querySelector('.phead').textContent.trim()));
  assert.deepEqual(g, ['선택·이동', '회전', '카메라', '오브젝트', '짓기·측정']);
  // adding lives on the right index (조명 · 세트); the palette holds the 180° line
  assert.equal(await p.evaluate(() => document.querySelectorAll('#palette [data-group="add"]').length), 0);
  assert.equal(await p.evaluate(() => !!document.querySelector('#palette [data-group="measure"] [data-tool="axis"]')), true);
  // 짓기 (walls · floors · blocks) has its place on the palette again, first in its group
  assert.equal(await p.evaluate(() => document.querySelector('#palette [data-group="measure"] .ptool').dataset.tool), 'build');
  assert.equal(await p.evaluate(() => document.getElementById('camBar').offsetParent), null);
  assert.deepEqual(errs, []);
});

test('a palette tool runs the same action', { timeout: 180_000 }, async () => {
  const { p, errs } = await setup();
  await p.evaluate(() => { cur().cam.roll = 7; changed(true); });
  assert.equal(await p.evaluate(() => document.querySelector('#palette [data-group="rotate"] [data-tool="level"]').offsetParent), null, 'rarely used groups start folded');
  await p.click('#palette [data-group="rotate"] .phead'); await p.waitForTimeout(200);
  await p.click('#palette [data-group="rotate"] [data-tool="level"]'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => cur().cam.roll), 0);
  await p.click('#palette [data-group="measure"] [data-tool="axis"]'); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [pane, !!$('#axShow').closest('.ptab').getBoundingClientRect().height]), ['shot', true], 'the 180° line opens in 샷');
  assert.deepEqual(errs, []);
});

test('object tools are off until an object is picked', { timeout: 180_000 }, async () => {
  const { p } = await setup();
  assert.equal((await tool(p, 'dup')).disabled, true);
  await p.evaluate(() => { startPlace('chair'); movePlace({ x: 0, z: 1 }); confirmPlace(); const o = state.set.props[state.set.props.length - 1]; selObj = { id: o.id, kind: 'prop' }; syncSet(); syncBars(); }); await p.waitForTimeout(300);
  assert.equal((await tool(p, 'dup')).disabled, false);
});

test('tools that need the top view are off in 3D', { timeout: 180_000 }, async () => {
  const { p } = await setup();
  assert.equal((await tool(p, 'tape')).disabled, true);
  await p.evaluate(() => setMode('top')); await p.waitForTimeout(500);
  assert.equal((await tool(p, 'tape')).disabled, false);
});

test('simple mode hides pro-only tools', { timeout: 180_000 }, async () => {
  const { p } = await setup(false);
  const n = await p.evaluate(() => TOOLS.filter(t => t.pro).filter(t => document.querySelector(`#palette [data-tool="${t.id}"]`)?.offsetParent).length);
  assert.equal(n, 0);
});

test('favourite added by right-click appears and survives reload', { timeout: 180_000 }, async () => {
  const { p } = await setup();
  await p.click('#palette [data-group="rotate"] .phead'); await p.waitForTimeout(200);
  await p.click('#palette [data-group="rotate"] [data-tool="level"]', { button: 'right' }); await p.waitForTimeout(300);
  const favs = () => p.evaluate(() => [...document.querySelectorAll('#palette [data-group="fav"]:not([hidden]) [data-tool]')].map(b => b.dataset.tool));
  assert.deepEqual(await favs(), ['level']);
  await p.reload(); await p.waitForTimeout(1500);
  assert.deepEqual(await favs(), ['level']);
});

test('favourites follow the tool state', { timeout: 180_000 }, async () => {
  const { p } = await setup();
  await p.evaluate(() => paletteFav('dup')); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => document.querySelector('#palette [data-group="fav"] [data-tool="dup"]').getAttribute('aria-disabled')), 'true');
});

test('groups collapse; the palette itself always stays open', { timeout: 180_000 }, async () => {
  const { p } = await setup();
  await p.click('#palette [data-group="camera"] .phead'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => document.querySelector('#palette [data-group="camera"] [data-tool="fit"]').offsetParent), null);
  assert.equal(await p.evaluate(() => document.getElementById('paletteWidth')), null, 'no close / narrow button');
  assert.ok(await p.evaluate(() => document.getElementById('palette').getBoundingClientRect().width) <= 80, 'a narrow column');
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#palette .plabel')].filter(e => e.offsetParent && e.scrollWidth > e.clientWidth + 1).map(e => e.textContent)), [], 'every name fits');
});

// a tool that can't be used now is not taken away: it stays greyed in its place and says why when pressed
test('an unusable tool stays on the palette and tells why', { timeout: 180_000 }, async () => {
  const { p, errs } = await setup();
  const t = await tool(p, 'tape'); assert.equal(t.disabled, true); assert.equal(t.shown, true, 'still on the palette');
  assert.match(await p.evaluate(() => document.querySelector('#palette [data-group="measure"] [data-tool="tape"]').title), /탑 화면에서 쓸 수 있어요/);
  await p.click('#palette [data-group="measure"] [data-tool="tape"]', { force: true }); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => !!(tape && tape.on)), false, 'pressing it does nothing but explain');
  assert.match(await p.evaluate(() => $('#toast').textContent), /탑 화면에서 쓸 수 있어요/);
  await p.click('#palette [data-group="measure"] [data-tool="build"]'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => build.on), true, '짓기 starts from the palette');
  assert.deepEqual(errs, []);
});
