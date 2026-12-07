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
  for (const k of ['shot:memo', 'shot:order', 'shot:tech', 'cam:fmt']) { await p.evaluate(k => infoOpen(k), k); await p.waitForTimeout(300); }
  await p.evaluate(() => { infoOpen(false); setView('board'); }); await p.waitForTimeout(1200); await p.evaluate(() => setView('edit')); await p.waitForTimeout(500);
  assert.deepEqual(await p.evaluate(() => window.__hits), []);
  assert.equal(await p.evaluate(() => document.querySelectorAll('img[src="x"], svg[onload]').length), 0);
  // what people wrote is kept as written; the rest lost only the characters that make markup
  assert.deepEqual(await p.evaluate(() => [state.title, state.shots[0].note, state.cast.A.name, SENSOR().name]), [PL, PL, PL, PL]);
  assert.equal(await p.evaluate(() => /[<>"']/.test(String(state.shots[0].dur)) || /[<>"']/.test(String(state.fps)) || '<b>' in state.cast), false);
  assert.deepEqual(errs, []);
});
