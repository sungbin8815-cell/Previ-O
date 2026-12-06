const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');

test('렌즈: rental-house sets sit under their brand; browsing keeps the lens until a set is picked', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ viewport: { width: 1280, height: 860 } }); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { $('#coach') && ($('#coach').hidden = true); openPane('cam'); }); await p.waitForTimeout(600);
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
