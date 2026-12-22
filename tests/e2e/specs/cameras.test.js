const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');

test('카메라: brands first, then the model and mode; browsing a brand keeps the camera until a model is picked', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ viewport: { width: 1280, height: 860 } }); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { $('#coach') && ($('#coach').hidden = true); openPane('cam'); paneTab('cam', 'fmt'); }); await p.waitForTimeout(600);
  // every brand asked for is a shelf, and every camera sits on one
  const brands = await p.evaluate(() => [...$('#camBrand').options].map(o => o.value));
  for (const want of ['ARRI', 'Blackmagic Design', 'Canon', 'Digital Bolex', 'DJI', '필름', 'Freefly', 'Fujifilm', 'Hasselblad', 'Kinefinity', 'Leica', 'Mamiya',
    'Nikon', 'OM System · Olympus', 'Panasonic', 'Pentax', 'Phantom', 'Phase One', 'RED', 'Sigma', 'Sony', 'Z CAM']) assert.ok(brands.includes(want), want);
  assert.equal(await p.evaluate(() => SENSORS.filter(x => !CAM_BRANDS.includes(x.b)).length), 0);
  assert.equal(await p.evaluate(() => new Set(SENSORS.map(x => x.id)).size === SENSORS.length), true, 'ids are unique');
  assert.equal(await p.evaluate(() => SENSORS[0].id), 'ff', 'a new project starts on 36×24');
  // the tab is called 카메라 now
  assert.equal(await p.evaluate(() => document.querySelector('.pane[data-pane="cam"] .ptabs [data-tab="shoot"] [data-pro]').textContent), '촬영');
  // browsing Sony shows its shelves and does not change the camera
  await p.evaluate(() => { const s = $('#camBrand'); s.value = 'Sony'; s.dispatchEvent(new Event('change')); }); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => [SENSOR().id, $('#sensorSel').value, [...$('#sensorSel').querySelectorAll('optgroup')].map(g => g.label)]), ['ff', '', ['시네마 라인', '알파 풀프레임', '알파 APS-C']]);
  // picking the FX6 changes the camera, its ISO steps and the frame
  const w0 = await p.evaluate(() => optics(cur()).hf);
  await p.evaluate(() => { const s = $('#sensorSel'); s.value = 'fx6'; s.dispatchEvent(new Event('change')); }); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => [SENSOR().name, SENSOR().w, isoInfo().native.join()]), ['Sony FX6', 35.6, '640,12800']);
  assert.ok(Math.abs(await p.evaluate(() => optics(cur()).hf) - w0) < 0.02, 'FX6 frames almost like 36 mm');
  // an older project's camera id still loads and shows under its brand
  await p.evaluate(() => { state.sensor = { id: 'fx', name: 'Sony FX3 · FX6 · A7S III', mode: 'FF', w: 35.6, h: 23.8 }; renderAll(); syncSensorSel(); }); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [$('#camBrand').value, $('#sensorSel').value]), ['Sony', 'fx']);
  // a Super 35 camera narrows the view by its crop
  await p.evaluate(() => { const s = $('#camBrand'); s.value = 'RED'; s.dispatchEvent(new Event('change')); const c = $('#sensorSel'); c.value = 'komodox'; c.dispatchEvent(new Event('change')); }); await p.waitForTimeout(400);
  assert.ok(await p.evaluate(() => optics(cur()).hf) < w0 * 0.8, 'S35 is tighter');
  assert.match(await p.evaluate(() => $('#sensorSum').textContent), /27\.03×14\.26mm/);
  await p.screenshot({ path: path.join(OUT, 'camera-picker.png') }); assert.deepEqual(errs, []);
});
