const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const W = { viewport: { width: 1400, height: 900 } };
const setup = async () => { const r = await open(W); after(() => r.b.close()); await blank(r.p, true);
  await r.p.evaluate(() => { const c = document.getElementById('coach'); if (c) c.hidden = true; }); return r; };
const addLight = async p => {
  await p.evaluate(() => { openPane('light'); paneTab('light', 'add'); }); await p.waitForTimeout(500);
  for (let i = 0; i < 3; i++) { const btn = await p.$('[data-pane="light"] button[data-fx]:not([data-fx="SUN"])'); if (!btn) { const up = await p.$('[data-pane="light"] [data-fam]'); if (up) await up.click(); await p.waitForTimeout(400); continue; } await btn.click(); break; }
  await p.waitForTimeout(600); };

test('보안: a person\'s name cannot put markup into the light editor\'s "aim again" button', { timeout: 180_000 }, async () => {
  const { p, errs } = await setup();
  await p.evaluate(() => { window.__hits = []; window.__x = n => window.__hits.push(n); });
  await addLight(p);
  const PL = `"'><img src=x onerror=__x(1)><svg onload=__x(2)>`;
  const ok = await p.evaluate(PL => { const l = shotLights()[0]; if (!l) return false; const spot = FIXTURES.find(f => f.beam[0] < 360); if (!spot) return false;
    l.fx = spot.id; delete l.mod; state.cast.A.name = PL; selObj = { id: l.id, kind: 'light' }; openPane('light'); paneTab('light', 'placed'); syncBars(); renderAll(); return true; }, PL);
  assert.ok(ok, 'a spot light was placed'); await p.waitForTimeout(500);
  assert.equal(await p.evaluate(() => !!document.querySelector('#lightEdit [data-aim]')), true);
  assert.deepEqual(await p.evaluate(() => window.__hits), []);
  assert.equal(await p.evaluate(() => document.querySelectorAll('#lightEdit img[src="x"], #lightEdit svg[onload]').length), 0);
  assert.match(await p.evaluate(() => document.querySelector('#lightEdit [data-aim]').textContent), /<img src=x/);
  assert.deepEqual(errs, []);
});

test('deleting from the object bar when the picked thing is gone deletes nothing else', { timeout: 180_000 }, async () => {
  const { p, errs } = await setup();
  await addLight(p); await addLight(p);
  const r = await p.evaluate(() => { const ids = shotLights().map(l => l.id); selObj = { id: 'gone', kind: 'light' };
    $('#oDel').onclick(); const after1 = shotLights().map(l => l.id);
    selObj = null; $('#oDel').onclick(); $('#oMove').onclick(); $('#oDup').onclick(); $('#oEdit').onclick();
    return { ids, after1 }; });
  assert.ok(r.ids.length >= 2); assert.deepEqual(r.after1, r.ids);
  assert.deepEqual(errs, []);
});

test('script shots with new people: no copied location photo, older shots keep working', { timeout: 180_000 }, async () => {
  const { p, errs } = await setup();
  const r = await p.evaluate(() => { cur().ref = { img: 'data:image/jpeg;base64,AAAA', t: 1 }; const keys0 = castKeys();
    scriptShots(parseScript('가: 하나.\n나: 둘.\n다: 셋.\n라: 넷.\n마: 다섯.'), false);
    const added = castKeys().filter(k => !keys0.includes(k));
    const made = state.shots.filter(s => s.dialogue);
    const k = added[added.length - 1] || castKeys()[castKeys().length - 1];
    state.sel = 0; castK = k; openPane('person'); renderAll();
    return { added, made: made.length, refs: made.filter(s => s.ref).length, slots: state.shots.every(s => !!s[k]), first: !!state.shots[0].ref }; });
  assert.equal(r.made, 5); assert.equal(r.refs, 0); assert.ok(r.first, 'the shot that had the photo keeps it');
  assert.ok(r.added.length >= 1, 'a new person was added'); assert.ok(r.slots, 'every shot has a place for the new person');
  await p.waitForTimeout(400);
  assert.deepEqual(errs, []);
});

test('보안: a shared link cannot make a location photo load from the web', { timeout: 180_000 }, async () => {
  const { p, errs } = await setup();
  await p.evaluate(() => { const st = JSON.parse(JSON.stringify(state));
    st.shots[0].ref = { img: 'https://example.com/track.png', t: 1 };
    st.shots.push(JSON.parse(JSON.stringify(st.shots[0]))); st.shots[1].id += 'x'; st.shots[1].ref = { img: 'data:image/jpeg;base64,AAAA', t: 1 };
    location.hash = '#d=' + LZString.compressToEncodedURIComponent(JSON.stringify({ f: 'frameconti', v: SCHEMA, p: st })); });
  await p.waitForTimeout(2500);
  assert.deepEqual(await p.evaluate(() => [!!state.shots[0].ref, !!state.shots[1].ref]), [false, true]);
  assert.deepEqual(errs, []);
});
