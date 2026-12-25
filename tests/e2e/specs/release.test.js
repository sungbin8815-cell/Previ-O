// What has to hold before the app goes out: it stands on its own files, survives damaged data and a lost picture, and names its licences.
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const { open, cut } = require('../lib/harness');
const { blank } = require('../lib/start');
const ROOT = path.resolve(__dirname, '../../..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8'), has = f => fs.existsSync(path.join(ROOT, f));
// the brightness of a canvas of the page, 0 to 255
const mean = (p, sel) => p.evaluate(sel => { const c = document.querySelector(sel), x = document.createElement('canvas'); x.width = 80; x.height = 50; const g = x.getContext('2d', { willReadFrequently: true }); g.drawImage(c, 0, 0, 80, 50);
  const d = g.getImageData(0, 0, 80, 50).data; let m = 0; for (let i = 0; i < d.length; i += 4) m += d[i] + d[i + 1] + d[i + 2]; return m / d.length * 4 / 3; }, sel);

test('the files of an installable app are all there: icons, offline list, licences', () => {
  const man = JSON.parse(read('manifest.webmanifest')), png = f => { const b = fs.readFileSync(path.join(ROOT, f)); return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`; };
  assert.ok(man.icons.some(i => i.purpose === 'maskable')); for (const i of man.icons) assert.equal(png(i.src), i.sizes, i.src);
  for (const s of man.screenshots || []) assert.ok(has(s.src), s.src);
  const html = read('index.html'); for (const m of html.matchAll(/<(?:link|script)[^>]+(?:href|src)="([^"#]+)"/g)) { assert.doesNotMatch(m[1], /^(https?:)?\/\//, `${m[1]} comes from outside`); assert.ok(has(m[1].split('?')[0]), m[1]); }
  const sw = read('sw.js'), core = [...sw.match(/const CORE = \[([\s\S]*?)\];/)[1].matchAll(/'\.\/([^']*)'/g)].map(m => m[1]); assert.ok(core.length > 15);
  for (const f of core) assert.ok(!f || has(f.split('?')[0]), `offline list: ${f}`);
  for (const m of html.matchAll(/<script[^>]+src="(app\/[^"?]+)/g)) assert.ok(core.includes(m[1]), `${m[1]} is on the offline list`);
  // the worker's box of models goes with the version the app asks for
  const main = read('app/main.js'), v = main.match(/PROP_V = '\?v=(\d+)'/)[1]; assert.equal(main.match(/ENV_V = '\?v=(\d+)'/)[1], v); assert.equal(sw.match(/previo-models-(\d+)/)[1], v);
  for (const f of core.filter(f => f.includes('?v='))) assert.ok(f.endsWith('?v=' + v), f);
  const lic = read('vendor/licenses.txt'); for (const d of ['three', 'sortable', 'lz-string', 'es-module-shims']) assert.ok(has(`vendor/${d}/LICENSE`), d);
  assert.ok(has('vendor/fonts/OFL.txt')); for (const w of [/three\.js/i, /Sortable/i, /lz-string/i, /es-module-shims/i, /Pretendard/, /Archivo/, /MediaPipe/i, /Poly Haven/i, /React/]) assert.match(lic, w);
});

test('start, a ready-made set, the board and the info page ask nothing of an outside server', { timeout: 180_000 }, async () => {
  const { b, p, errs, outside } = await open({ device: 'iPhone 13' }); after(() => b.close());
  await p.click('#mcMenuBtn, .mc-menu, [aria-label="메뉴"]').catch(() => {}); await p.evaluate(() => document.querySelector('#mcInfo').click()); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => !document.querySelector('#infoModal').hidden && /OFL/.test(document.querySelector('#infoModal').innerText) && /CC0/.test(document.querySelector('#infoModal').innerText)), true);
  const link = await p.evaluate(() => [...document.querySelectorAll('#infoModal a[href]')].map(a => a.getAttribute('href')).find(h => /licenses/.test(h))); assert.ok(has(link), link);
  await p.keyboard.press('Escape'); assert.equal(await p.evaluate(() => document.querySelector('#infoModal').hidden), true);
  await p.click('[data-uimode="simple"]'); await p.evaluate(() => newProject('카페', 'set:cafe')); await p.waitForTimeout(3000);
  await p.evaluate(() => { setView('board'); }); await p.waitForTimeout(600); await p.evaluate(() => { setView('edit'); document.querySelector('#infoBtn').click(); }); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => document.querySelector('#infoModal').hidden), false);
  assert.equal(await p.evaluate(() => [...document.fonts].some(f => f.family.includes('Pretendard') && f.status === 'loaded')), true, 'the Korean font comes from the app');
  assert.deepEqual(outside, []); assert.deepEqual(errs, []);
});

test('damaged saved projects open without an error', { timeout: 300_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close());
  await p.click('[data-uimode="pro"]'); const n = await p.evaluate(async () => { await newProject('시험', 'set:cafe'); await saveProject(); return state.shots.length; });
  const cases = {
    'no camera in a shot': 's => { delete s.shots[0].cam; }',
    'words where numbers belong': 's => { s.shots[0].f = "abc"; s.shots[0].cam.x = null; s.set.room = 5; }',
    'nobody in the shot, no cast': 's => { delete s.shots[0].A; s.cast = null; }',
    'no set': 's => { delete s.set; }',
    'furniture and a light nobody knows': 's => { s.set.props.push({ id: "zz", type: "nope", x: 0, z: 1 }); s.shots[0].lights.push({ id: "l9", fx: "nope", x: 0, y: 2, z: 0 }); }' };
  const src = await p.evaluate(async () => JSON.stringify(await store.get(projId)));
  for (const [name, f] of Object.entries(cases)) {
    const r = await p.evaluate(async ([src, f]) => { const st = JSON.parse(src); (0, eval)(`(${f})`)(st); const row = store.list().find(r => r.id === projId); await store.put(projId, st, row); await openProject(projId); await new Promise(r => setTimeout(r, 700));
      renderAll(); const s = cur(); return { home: !document.querySelector('#startScreen').hidden, shots: state.shots.length, ok: [s.cam.x, s.cam.z, s.f, s.N, s.A.x, s.A.z].every(Number.isFinite), room: state.set.room ? Number.isFinite(state.set.room.py) : true }; }, [src, f]);
    assert.deepEqual(r, { home: false, shots: n, ok: true, room: true }, name); assert.deepEqual(errs, [], name); }
  // a file that holds no shots at all is refused with a message, the home stays
  const left = await p.evaluate(async src => { const st = JSON.parse(src); delete st.shots; const row = store.list().find(r => r.id === projId); const id = projId; await store.put(id, st, row); document.querySelector('#appHome').click(); await new Promise(r => setTimeout(r, 500)); await store.put(id, st, row); await openProject(id); await new Promise(r => setTimeout(r, 400)); return document.querySelector('#toast').innerText; }, src);
  assert.match(left, /프로젝트/); assert.deepEqual(errs, []);
});

test('settings that are garbage do not stop the app', { timeout: 120_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close()); await blank(p, true); await p.waitForTimeout(400);
  await p.evaluate(() => { window.save = () => {}; for (const k of Object.keys(localStorage)) localStorage.setItem(k, '{{garbage'); }); await p.reload(); await p.waitForTimeout(1500);
  assert.deepEqual(await p.evaluate(() => [document.querySelector('#startScreen').hidden, state.shots.length, projects().length]), [true, 1, 1], 'the project of the address is open'); assert.deepEqual(errs, []);
});

test('the picture comes back after the device takes the graphics away', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close()); await p.click('[data-uimode="pro"]'); await p.evaluate(() => newProject('카페', 'set:cafe')); await p.waitForTimeout(3500);
  const before = await mean(p, '#view'); assert.ok(before > 40, `the monitor shows the set (${before})`);
  await p.evaluate(() => { window.__old = gl; gl.R.getContext().getExtension('WEBGL_lose_context').loseContext(); }); await p.waitForTimeout(4500);
  assert.equal(await p.evaluate(() => !!gl && gl !== window.__old), true, 'a new engine stands'); const later = await mean(p, '#view'); assert.ok(Math.abs(later - before) < 6, `${before} → ${later}`);
  // a full storage says so and hands the work over as a file
  await p.evaluate(() => { store.fail({ name: 'QuotaExceededError' }); }); await p.waitForTimeout(300); assert.match(await p.evaluate(() => document.querySelector('#toast').innerText), /파일로 저장/); assert.deepEqual(errs, []);
});

test('only the sky and the ground in view are fetched', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close()); const got = []; p.on('request', r => { const m = r.url().match(/\/env\/([a-z_]+)[^/]*\.(jpg|webp|png|hdr)/); if (m) got.push(m[1]); });
  await p.click('[data-uimode="pro"]'); await p.evaluate(() => newProject('공원', 'set:park')); await p.waitForTimeout(3500);
  const skies = () => got.filter(x => /^sky_/.test(x)); assert.equal(new Set(skies()).size, 1, 'one sky: ' + skies()); const first = skies()[0];
  await p.evaluate(() => { setTod(state.set, 'night'); changed(true, true); }); await p.waitForTimeout(1500); assert.deepEqual([...new Set(skies())], [first, 'sky_night']); assert.deepEqual(errs, []);
});

test('the second visit works without a network', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ sw: true, viewport: { width: 390, height: 780 } }); after(() => { cut(false); return b.close(); });
  let last = Date.now(); p.on('request', () => { last = Date.now(); });
  await p.click('[data-uimode="simple"]'); await p.evaluate(() => newProject('거실', 'set:living')); await p.waitForFunction(() => !!envA, null, { timeout: 90000 }); const kept = re => p.evaluate(async re => { for (const k of await caches.keys()) for (const r of await (await caches.open(k)).keys()) if (new RegExp(re).test(r.url)) return true; return false; }, re);
  for (let i = 0; i < 80 && !((await kept('/env/sky_')) && (await kept('/env/ground_.*_n')) && Date.now() - last > 6000); i++) await p.waitForTimeout(400); // until the last picture of the set is here
  assert.equal(await p.evaluate(async () => !!(await caches.match('./app/main.js', { ignoreSearch: true }))), true);
  cut(true); const lost = []; p.on('requestfailed', r => lost.push(r.url().replace(/^.*?localhost:\d+/, ''))); await p.reload(); await p.waitForTimeout(3000);
  await p.waitForTimeout(3000); assert.deepEqual(await p.evaluate(() => [document.querySelector('#startScreen').hidden, state.title, !!gl]), [true, '거실', true], 'the project opens again'); assert.ok(await mean(p, '#world') > 12, 'the set is drawn');
  assert.deepEqual(lost.filter(u => !/\/(app|ui\/dist)\/|index\.html|^\/$/.test(u)), []); assert.deepEqual(errs, []);
});
