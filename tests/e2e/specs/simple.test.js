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
