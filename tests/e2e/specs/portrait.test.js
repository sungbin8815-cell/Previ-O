const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

// phones are used upright only: the stylesheet keeps no layout for a phone held sideways, only the wall that asks to turn back
test('no sideways phone layout is left: only the turn-back wall answers a phone held sideways', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  const r = await p.evaluate(() => {
    const side = [];
    for (const sh of document.styleSheets) { let rules; try { rules = sh.cssRules; } catch (e) { continue; }
      const walk = list => { for (const x of list) { if (x.media && /orientation:\s*landscape\)\s*and\s*\(max-height/.test(x.media.mediaText)) side.push([...x.cssRules].map(c => c.selectorText).join(',')); if (x.cssRules) walk(x.cssRules); } };
      walk(rules); }
    return { side, shortH: typeof shortH };
  });
  assert.deepEqual(r, { side: ['.rothint'], shortH: 'undefined' });
  // the editor no longer asks the screen to turn sideways when a project opens
  const locks = []; await p.evaluate(() => { window.__locks = []; if (screen.orientation) screen.orientation.lock = o => { window.__locks.push(o); return Promise.resolve(); }; showStart(); hideStart(); });
  assert.deepEqual(await p.evaluate(() => window.__locks.filter(o => o === 'landscape')), locks);
  assert.deepEqual(errs, []);
});

// the tutorial ring pointing into the open sheet is drawn over it and stays whole on screen, even for a target at the screen edge
test('tutorial ring over the open sheet stays on top and inside the screen', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { openPane('cam'); }); await p.waitForTimeout(700);
  await p.evaluate(() => { TOUR = [{ t: 't', p: 'p', el: '#drawer .db button', test: () => false }]; tour(0); }); await p.waitForTimeout(600);
  const r = await p.evaluate(() => { const g = $('#tourRing'), b = g.getBoundingClientRect(), d = $('#drawer').getBoundingClientRect();
    return { shown: !g.hidden, inDrawer: b.bottom > d.top, inside: b.left >= 0 && b.top >= 0 && b.right <= innerWidth && b.bottom <= innerHeight,
      above: +getComputedStyle(g).zIndex > +getComputedStyle($('#drawer')).zIndex }; });
  assert.deepEqual(r, { shown: true, inDrawer: true, inside: true, above: true });
  await p.evaluate(() => tutStop());
  assert.deepEqual(errs, []);
});
