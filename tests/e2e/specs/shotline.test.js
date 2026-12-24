const { test, after } = require('node:test'); const assert = require('node:assert/strict');
const { open } = require('../lib/harness'), { blank } = require('../lib/start');

test('phone: the folded shot strip is a line with the shot, + shot and play', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close());
  await blank(p, true); await p.evaluate(() => { addShot(); stripFold(true); });
  for (const lite of [false, true]) {
    await p.evaluate(l => { const on = document.documentElement.classList.contains('lite'); if (on !== l) setUiMode(l ? "simple" : "pro", true); if (!document.querySelector('.shots').classList.contains('folded')) stripFold(true); }, lite); await p.waitForTimeout(500);
    const r = await p.evaluate(() => { const box = id => { const h = document.querySelector(`.ax-host[data-for="${id}"] button`) || document.getElementById(id), q = h.getBoundingClientRect(); return { w: q.width, h: q.height, mid: q.top + q.height / 2, hit: h.contains(document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2)) }; };
      const more = !document.documentElement.classList.contains('lite'); return { t: document.getElementById('stripCur').textContent, b: ['stripToggle', 'seqBtn', 'addBtn', ...(more ? ['shotMore'] : [])].map(box), wide: document.documentElement.scrollWidth <= innerWidth }; });
    assert.match(r.t, lite ? /^S02 · 풀 샷 · 35mm$/ : /^S02 · \S+ · 35mm$/); assert.ok(r.wide);
    for (const x of r.b) { assert.ok(x.w >= 43.5 && x.h >= 43.5 && x.hit, JSON.stringify(r.b)); assert.ok(Math.abs(x.mid - r.b[0].mid) < 2, 'one line ' + JSON.stringify(r.b)); }
  }
  await p.evaluate(() => { cur().f = 50; renderAll(); updateCurrentCard(); }); assert.match(await p.textContent('#stripCur'), /50mm$/, 'follows the lens');
  await p.getByRole('button', { name: /전체 재생/ }).first().click(); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => !!seq), true); await p.evaluate(() => stopSeq());
  await p.click('#stripToggle'); assert.equal(await p.evaluate(() => document.querySelector('.shots').classList.contains('folded')), false);
  assert.deepEqual(errs, []);
});

for (const width of [720, 1000, 1280]) test(`the edit / storyboard switch stays in the top bar at ${width}px`, { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ viewport: { width, height: width < 1000 ? 640 : 800 } }); after(() => b.close()); // held upright, this width has the phone's layout
  await blank(p, true);
  const at = () => p.evaluate(() => { const bar = document.querySelector('.bar'), r = [...bar.querySelectorAll('[role="radio"]')].filter(x => /편집|보드/.test(x.textContent) || /편집|보드/.test(x.getAttribute('aria-label') || '')).map(x => x.getBoundingClientRect()), e = document.querySelector('.ax-host[data-for="exportBtn"] button').getBoundingClientRect(), s = document.querySelector('.scene').getBoundingClientRect(); return { n: r.length, x: Math.round(r[0].left), fits: bar.scrollWidth <= innerWidth && e.right <= innerWidth && s.width >= 80, clear: s.right <= r[0].left }; });
  const a = await at(); assert.equal(a.n, 2); assert.ok(a.fits && a.clear, JSON.stringify(a));
  await p.getByRole('radio', { name: '보드' }).click(); await p.waitForTimeout(500);
  assert.equal(await p.evaluate(() => view), 'board'); assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.shots')).display), 'none');
  assert.equal((await at()).x, a.x, 'it does not move');
  await p.getByRole('radio', { name: '편집' }).click(); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => view), 'edit');
  assert.deepEqual(errs, []);
});
