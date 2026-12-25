// The numbers the app teaches with, checked against what makers publish (read Dec 2026): base ISO, lens sets, light output, and that older projects keep their look.
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

let b, p, errs; after(() => b && b.close());
test('cameras: base ISO as the maker states it, nothing marked where it is not known', { timeout: 120_000 }, async () => {
  ({ b, p, errs } = await open({ viewport: { width: 1200, height: 800 } })); await blank(p, true);
  const iso = await p.evaluate(() => Object.fromEntries(SENSORS.map(x => [x.id, (CAMERA_ISO[x.iso] || { native: ['?'] }).native.join('/')])));
  for (const [id, want] of Object.entries({ alexa35: '800', alexa65: '800', venice2: '800/3200', venice: '500/2500', burano: '800/3200', fx9: '800/4000', fx6: '800/12800', fx: '800/12800', fx30: '800/2500', c80: '800/3200/12800', c70: '800', bm6k: '400/3200', bm4k: '400/3200',
    pyxis6k: '400/3200', ursacine: '800', komodo: '800', gemini: '800/3200', s5ii: '640/4000', eva1: '800/2500', varicam35: '800/5000', nikzr: '800/6400', d850: '', canr5: '' })) assert.equal(iso[id], want, id);
  // every camera names a profile, and a profile's base steps are among its ISO steps
  assert.deepEqual(await p.evaluate(() => SENSORS.filter(x => x.iso && !CAMERA_ISO[x.iso]).map(x => x.id)), []);
  assert.deepEqual(await p.evaluate(() => Object.entries(CAMERA_ISO).filter(([, v]) => v.native.some(n => !v.list.includes(n))).map(x => x[0])), []);
  assert.equal(await p.evaluate(() => SENSORS.filter(x => /^(\w+) \1\b/.test(x.name)).length), 0, 'no brand said twice'); });

test('lens sets: every lens has a sane T-stop and close focus, no set twice; old names of merged sets still open', async () => {
  const bad = await p.evaluate(() => KITS.filter(k => k.id !== 'free').flatMap(k => (k.f || []).map(f => [k.id, f, maxT(k, f), kitMOD(k, f)])).filter(([, f, t, m]) => !(t >= 0.7 && t <= 14) || !(m > 0.01) || m > Math.max(12, f / 50)).map(x => x.join(' ')));
  assert.deepEqual(bad, []);
  // a macro or probe lens never claims more than its maker's magnification (m = f / (u − f), u from the lens)
  assert.deepEqual(await p.evaluate(() => KITS.filter(k => k.id !== 'free').flatMap(k => (k.f || []).map(f => [k.id, f, kitMOD(k, f) * 1000])).filter(([, f, u]) => u <= f).map(x => x.join(' '))), []);
  assert.equal(await p.evaluate(() => new Set(KITS.map(k => k.name + '|' + (k.b || ''))).size === KITS.length), true);
  assert.deepEqual(await p.evaluate(() => { state.kit = 'k_laowaprobe'; state.schema = 10; normalizeState(); return [state.kit, KIT().id]; }), ['gecko', 'gecko']);
  assert.deepEqual(await p.evaluate(() => [maxT(KITS.find(k => k.id === 'sig'), 200), maxT(KITS.find(k => k.id === 'supreme'), 40), maxT(KITS.find(k => k.id === 'masterp'), 50)]), [2.5, 1.5, 1.3]); });

test('lights: brightness on the axis within half a stop of the makers\' tables, at flood and focused', async () => {
  const M = [['tung650', 'barn', 30, 22752], ['tung650', 'barn', 54, 10746], ['tung1k', 'barn', 30, 35900], ['tung2k', 'barn', 60, 32500], ['tung5k', 'barn', 15.5, 373000], ['hmi800', 'barn', 15, 405000], ['hmi18', 'barn', 58, 110005], ['hmi4k', 'barn', 30, 661500], ['hmi12', 'barn', 30, 137781],
    ['hmi18k', 'barn', 50, 1282500], ['cob300', 'refl', 55, 31500], ['cob600', 'refl', 55, 76500], ['cob600', 'fresatt', 15, 263700], ['skypanel', 'open', 110, 13807], ['skypanel', 'grid', 50, 12615], ['s30', 'open', 110, 7038], ['s120', 'open', 110, 14000], ['s360', 'open', 110, 58000],
    ['panel', 'open', 105, 6528], ['kino', 'open', 110, 3100], ['dedo', 'barn', 5, 81900], ['leko', '', 26, 182301], ['red800', 'barn', 47, 26730], ['blonde2k', 'barn', 72, 25020]];
  const off = await p.evaluate(M => M.map(([fx, mod, beam, cd]) => [fx + ' ' + mod + ' ' + beam, +Math.log2(lightOut({ fx, mod, beam, dim: 1, x: 0, y: 2, z: 0 }).I0 / cd).toFixed(2)]).filter(x => Math.abs(x[1]) > 0.5), M);
  assert.deepEqual(off, []);
  // a grid narrows the light, it never makes it brighter ahead
  assert.deepEqual(await p.evaluate(() => FIXTURES.flatMap(f => modsFor(f).filter(m => MODS[m].keep).map(m => [f.id, m, lightOut({ fx: f.id, mod: m, dim: 1 }).I0 / lightOut({ fx: f.id, mod: m === 'domegrid' ? 'dome' : 'open', dim: 1 }).I0])).filter(x => x[2] > 1)), []);
  // the picker shows lux at 3 m (bulbs: lumens)
  assert.deepEqual(await p.evaluate(() => ['skypanel', 'tung650', 'bulb'].map(id => fixLux(FIX(id)))), ['3m 1,500 lx', '3m 970 lx', '800 lm']); });

test('an older project keeps the brightness its lights had', async () => {
  const r = await p.evaluate(() => { const mk = (fx, mod, dim, beam) => ({ id: fx, fx, mod, dim, beam, x: 1, y: 2, z: -1, pan: 0, tilt: 0, track: null });
    const L = [mk('panel', 'open', 0.55), mk('cob300', 'dome', 0.6), mk('tung1k', 'barn', 0.5, 40), mk('skypanel', 'grid', 0.05), mk('bulb', undefined, 1), mk('tube', 'open', 0.4)], was = L.map(l => lightWas(l) * l.dim);
    const st = JSON.parse(JSON.stringify(state)); st.schema = 10; st.shots = [{ ...st.shots[0], lights: L }]; state = st; normalizeState();
    const once = shotLights(state.shots[0]).map(l => l.dim); normalizeState(); // and only once
    return { off: shotLights(state.shots[0]).map((l, i) => +Math.log2(lightOut(l).I0 / was[i]).toFixed(2)), same: JSON.stringify(once) === JSON.stringify(shotLights(state.shots[0]).map(l => l.dim)), schema: state.schema }; });
  assert.ok(r.off.every(v => Math.abs(v) < 0.1), r.off.join()); assert.equal(r.same, true); assert.equal(r.schema, 11); });

test('a room stands on its own floor: the paving outside never shows through', async () => {
  await p.waitForTimeout(1500);
  for (const k of ['bedroom', 'store']) { const c = await p.evaluate(async k => { newProject('', 'set:' + k); await new Promise(r => setTimeout(r, 900));
      const shot = on => { gl.gp.visible = on; const cv = document.createElement('canvas'); cv.width = 240; cv.height = 135; const x = cv.getContext('2d'); renderShot(x, 240, 135, cur(), { lit: true, slot: 'floor', labels: false }); return x.getImageData(0, 0, 240, 135).data; };
      const a = shot(false), d = shot(true); let n = 0, N = 0; for (let i = 240 * 95 * 4; i < a.length; i += 4) { N++; if (Math.abs(a[i] - d[i]) + Math.abs(a[i + 1] - d[i + 1]) + Math.abs(a[i + 2] - d[i + 2]) > 30) n++; } return n / N; }, k);
    assert.ok(c < 0.02, `${k}: ${(c * 100).toFixed(1)}% of the floor is the ground outside`); }
  assert.deepEqual(errs, []); });
