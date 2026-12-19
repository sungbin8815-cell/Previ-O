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
