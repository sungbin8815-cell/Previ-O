const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');

test('every age and gender renders without errors', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close());
  await blank(p);
  for (const [who, age] of [['f', 'child'], ['m', 'teen'], ['f', 'senior'], ['m', 'mid']]) { await p.evaluate(([who, age]) => { const c = castOf('A'); c.who = who; c.age = age; changed(true, true); setMode('3d'); }, [who, age]); await p.waitForTimeout(2500); }
  assert.deepEqual(errs, []);
});

test('C starts as a person; any person can be turned into a dog and back from 종류', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close());
  await blank(p);
  assert.deepEqual(await p.evaluate(() => [castOf('C').who, castType('C')]), ['m', '성인 남성']);
  await p.evaluate(() => { cur().C.on = true; castK = 'C'; openPane('person'); changed(true, true); syncCast(); }); await p.waitForTimeout(400);
  await p.click('#castList [data-who="dog"]'); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [castOf('C').who, !!document.querySelector('#castList [data-dsize]')]), ['dog', true]);
  await p.click('#castList [data-who="f"]'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => castOf('C').who), 'f');
  assert.deepEqual(errs, []);
});
