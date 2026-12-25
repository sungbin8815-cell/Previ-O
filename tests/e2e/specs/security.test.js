const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

test('보안: a shared link or project file cannot put markup into the page', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ viewport: { width: 1400, height: 900 } }); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { window.__hits = []; window.__x = n => window.__hits.push(n); });
  const PL = `"'><img src=x onerror=__x(1)><svg onload=__x(2)>`;
  // every field a person writes, and the number fields drawn in the timeline and cards, carry markup; so does a made-up key
  await p.evaluate(PL => { const st = JSON.parse(JSON.stringify(state)); st.shots.push(JSON.parse(JSON.stringify(st.shots[0]))); st.shots[1].id += 'x';
    st.title = PL; st.fps = PL; st.meta = { sceneNo: PL, location: PL, ie: 'INT', dn: 'DAY' }; st.sensor = { id: 'mycam', name: PL, mode: PL, w: 30, h: 20 };
    Object.values(st.cast).forEach(c => c.name = PL); st.cast['<b>'] = { name: PL };
    st.shots.forEach(s => { s.action = PL; s.dialogue = PL; s.note = PL; s.dur = PL; s.takes = PL; s.order = PL; s.move = PL; });
    location.hash = '#d=' + LZString.compressToEncodedURIComponent(JSON.stringify({ f: 'frameconti', v: SCHEMA, p: st })); }, PL);
  await p.waitForTimeout(2500);
  for (const [pn, tb] of [['cam', 'lens'], ['cam', 'fmt'], ['light'], ['set'], ['person'], ['shot']]) { await p.evaluate(([pn, tb]) => { openPane(pn); if (tb) paneTab(pn, tb); }, [pn, tb]); await p.waitForTimeout(300); }
  for (const k of ['shot:memo', 'shot:order', 'shot:tech', 'shot:axis', 'cam:rig']) { await p.evaluate(k => { const [pn, tb] = k.split(':'); openPane(pn); paneTab(pn, tb); }, k); await p.waitForTimeout(300); }
  await p.evaluate(() => setView('board')); await p.waitForTimeout(1200); await p.evaluate(() => setView('edit')); await p.waitForTimeout(500);
  assert.deepEqual(await p.evaluate(() => window.__hits), []);
  assert.equal(await p.evaluate(() => document.querySelectorAll('img[src="x"], svg[onload]').length), 0);
  // what people wrote is kept as written; the rest lost only the characters that make markup
  assert.deepEqual(await p.evaluate(() => [state.title, state.shots[0].note, state.cast.A.name, SENSOR().name]), [PL, PL, PL, PL]);
  assert.equal(await p.evaluate(() => /[<>"']/.test(String(state.shots[0].dur)) || /[<>"']/.test(String(state.fps)) || '<b>' in state.cast), false);
  assert.deepEqual(errs, []);
});

test('보안: a link with fields of the wrong kind still opens, put back in shape', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ viewport: { width: 1400, height: 900 } }); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { const st = JSON.parse(JSON.stringify(state)); const s = st.shots[0];
    st.sensor = 'zz'; st.set.room = 'zz'; st.set.props = 'zz'; st.aspect = 'zz'; st.cast.A.age = 'zz'; st.cast.B = { name: {}, who: 'zz', outfit: 'zz' };
    s.A = null; s.cam = 'zz'; s.rig = 'zz'; s.move = 'zz'; s.lights = [null, 'zz', { fx: 'zz' }]; s.end = { cam: null }; s.f = 'zz';
    location.hash = '#d=' + LZString.compressToEncodedURIComponent(JSON.stringify({ f: 'frameconti', v: SCHEMA, p: st })); });
  await p.waitForTimeout(2500);
  for (const pn of ['cam', 'light', 'set', 'person', 'shot']) { await p.evaluate(pn => openPane(pn), pn); await p.waitForTimeout(300); }
  assert.deepEqual(await p.evaluate(() => [SENSOR().id, state.set.room, state.aspect, state.cast.A.age, typeof state.shots[0].A.x, state.shots[0].rig, state.shots[0].move, state.shots[0].lights.length]),
    ['ff', null, '16:9', 'adult', 'number', 'auto', 'static', 0]);
  assert.deepEqual(errs, []);
});

test('no script, style or font comes from an outside server, and the libraries load', { timeout: 120_000 }, async () => {
  const { open } = require('../lib/harness'); const { b, p, outside } = await open(); try {
    const r = await p.evaluate(() => [...document.querySelectorAll('script[src],link[href],img[src]')].map(e => e.src || e.href).concat(Object.values((JSON.parse((document.querySelector('script[type^="importmap"]') || {}).textContent || '{}')).imports || {})).filter(u => /^(https?:)?\/\//.test(u) && new URL(u, location.href).origin !== location.origin));
    assert.deepEqual([r, outside], [[], []]);
    assert.equal(await p.evaluate(() => !!window.Sortable && !!window.LZString), true);
  } finally { await b.close(); }
});
