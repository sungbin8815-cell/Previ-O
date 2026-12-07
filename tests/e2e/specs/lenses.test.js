const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');

test('렌즈: rental-house sets sit under their brand; browsing keeps the lens until a set is picked', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ viewport: { width: 1280, height: 860 } }); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { $('#coach') && ($('#coach').hidden = true); openPane('cam'); }); await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => KITS.filter(k => k.id !== 'free' && lensInfo(k).facts.length < 4).length), 0, 'every set has its facts');
  // the catalogue: every set well formed, ids unique, every set on a brand shelf
  const r = await p.evaluate(() => ({ n: KITS.length, uniq: new Set(KITS.map(k => k.id)).size,
    bad: KITS.filter(k => k.id !== 'free' && (!(k.type === 'zoom' ? k.range[0] < k.range[1] : k.f.length) || !(k.circle > 0) || !(k.T.d > 0))).map(k => k.id),
    brands: [...$('#lensBrand').options].map(o => o.value) }));
  assert.ok(r.n > 250, 'hundreds of sets'); assert.equal(r.uniq, r.n); assert.deepEqual(r.bad, []);
  for (const want of ['ARRI', 'Cooke', 'ZEISS', 'Panavision', 'Angénieux', 'Canon', 'Leitz · Leica', 'Vantage · Hawk', 'LOMO', 'Nikon']) assert.ok(r.brands.includes(want), want);
  // discontinued and vintage glass is there, with the house's close focus as its source
  const sb = await p.evaluate(() => { const k = KITS.find(k => k.name === 'Super Baltar'); return lensSpec(k, k.f[0]); });
  assert.ok(sb.modKnown); assert.match(sb.src, /Keslow/);
  assert.ok(await p.evaluate(() => KITS.some(k => /Todd-AO/.test(k.name)) && KITS.some(k => /Lomo|LOMO/.test(k.name) && k.sq)));
  // browsing Panavision does not change the lens
  const k0 = await p.evaluate(() => state.kit);
  await p.evaluate(() => { const s = $('#lensBrand'); s.value = 'Panavision'; s.dispatchEvent(new Event('change')); }); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [state.kit, $('#kitSel').value]), [k0, '']);
  assert.ok(await p.evaluate(() => [...$('#kitSel').querySelectorAll('optgroup')].map(g => g.label).includes('아나모픽')));
  // picking an anamorphic set changes the lens and its squeeze
  const id = await p.evaluate(() => KITS.find(k => lensBrandOf(k) === 'Panavision' && k.sq === 2 && k.type === 'prime').id);
  await p.evaluate(id => { const s = $('#kitSel'); s.value = id; s.dispatchEvent(new Event('change')); }, id); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [state.kit, state.squeeze, $('#lensBrand').value, $('#kitSel').value]), [id, 2, 'Panavision', id]);
  assert.ok(await p.evaluate(() => state.shots.every(s => KIT().f.includes(s.f))), 'shots snap to the set');
  // a project that loads another lens shows it under its own brand
  await p.evaluate(() => { state.kit = 'masterp'; renderAll(); }); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [$('#lensBrand').value, $('#kitSel').value]), ['ARRI', 'masterp']);
  await p.screenshot({ path: path.join(OUT, 'lens-picker.png') }); assert.deepEqual(errs, []);
});

test('카메라 탭: one camera button and one lens button, each opening brands then models', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ viewport: { width: 1280, height: 860 } }); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { $('#coach') && ($('#coach').hidden = true); openPane('cam'); paneTab('cam', 'fmt'); }); await p.waitForTimeout(600);
  // the old two lists are not shown; the camera and lens buttons are, the lens under the camera
  assert.deepEqual(await p.evaluate(() => ['#camBrand', '#sensorSel', '#lensBrand', '#kitSel'].map(s => $(s).getClientRects().length)), [0, 0, 0, 0]);
  const y = await p.evaluate(() => [$('#camPick').getBoundingClientRect().top, $('#lensPick').getBoundingClientRect().top]);
  assert.ok(y[0] > 0 && y[1] > y[0], 'lens button sits under the camera button');
  // camera: brand, then model
  await p.click('#camPick'); assert.equal(await p.isVisible('#camPanel'), true);
  await p.click('#camPanel .pkb[data-b="Sony"]');
  assert.ok((await p.locator('#camPanel .pkgrp').allTextContents()).includes('시네마 라인'));
  await p.hover('#camPanel .pki[data-id="fx6"]'); await p.waitForTimeout(200);
  assert.match(await p.textContent('#pkTip'), /센서 영역 35\.6.*크롭/s);
  await p.click('#camPanel [data-tog]'); assert.match(await p.textContent('#camPanel .pki[data-id="fx6"] .pkd'), /크롭/);
  await p.click('#camPanel [data-tog]');
  await p.click('#camPanel .pki[data-id="fx6"]');
  assert.deepEqual(await p.evaluate(() => [SENSOR().id, $('#camPanel').hidden, $('#camPick b').textContent]), ['fx6', true, 'Sony FX6']);
  // the panel goes back to the brands
  await p.click('#camPick'); await p.click('#camPanel .pkb[data-b="RED"]'); await p.click('#camPanel [data-back]');
  assert.ok(await p.locator('#camPanel .pkb').count() > 20); await p.keyboard.press('Escape'); assert.equal(await p.evaluate(() => $('#camPanel').hidden), true);
  // lens: brand, then set
  await p.click('#lensPick'); await p.click('#lensPanel .pkb[data-b="Cooke"]');
  const id = await p.evaluate(() => KITS.find(k => lensBrandOf(k) === 'Cooke' && k.type === 'prime' && !k.sq).id);
  // what each set is like: on a mouse it shows beside the panel, and a switch writes it into the list
  await p.hover(`#lensPanel .pki[data-id="${id}"]`); await p.waitForTimeout(200);
  assert.equal(await p.isVisible('#pkTip'), true); assert.match(await p.textContent('#pkTip'), /커버.*최대 개방/s);
  await p.screenshot({ path: path.join(OUT, 'lens-tip.png') });
  await p.click('#lensPanel [data-tog]'); assert.ok(await p.locator('#lensPanel .pkd').count() > 3);
  assert.match(await p.textContent(`#lensPanel .pki[data-id="${id}"] .pkd`), /슈퍼35|풀프레임/);
  await p.screenshot({ path: path.join(OUT, 'lens-panel.png') });
  await p.click('#lensPanel [data-tog]'); assert.equal(await p.locator('#lensPanel .pkd').count(), 0);
  await p.click(`#lensPanel .pki[data-id="${id}"]`);
  assert.deepEqual(await p.evaluate(() => [state.kit, $('#lensPanel').hidden, $('#lensPick b').textContent === KIT().name]), [id, true, true]);
  await p.screenshot({ path: path.join(OUT, 'camera-tab.png') }); assert.deepEqual(errs, []);
});
