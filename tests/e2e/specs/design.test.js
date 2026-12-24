const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

test('every Astryx control is drawn with the lens theme', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close());
  await blank(p, true); await p.waitForTimeout(600);
  const themes = await p.evaluate(() => [...document.querySelectorAll('.ax-host')].map(h => h.dataset.astryxTheme));
  const bg = id => p.evaluate(id => getComputedStyle(PREVIO_UI.reg.get(document.getElementById(id)).host.querySelector('button')).backgroundColor, id);
  assert.deepEqual([...new Set(themes)], ['lens']);
  assert.equal(await bg('addBtn'), 'rgb(201, 221, 79)', 'the main action of the edit view'); assert.equal(await bg('exportBtn'), 'rgba(255, 255, 255, 0.07)', 'the rest are quiet plates');
  assert.deepEqual(errs, []);
});

test('app surfaces and text use the lens tokens', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close());
  await blank(p, true);
  const s = await p.evaluate(() => { const bs = getComputedStyle(document.body); return { bg: bs.backgroundColor, ink: bs.color, font: bs.fontFamily, bar: getComputedStyle(document.querySelector('.bar')).backgroundColor }; });
  assert.equal(s.bg, 'rgb(13, 14, 15)'); assert.equal(s.bar, 'rgb(13, 14, 15)', 'the bar is one surface with the page'); assert.equal(s.ink, 'rgb(236, 237, 238)'); assert.match(s.font, /^"?Pretendard/);
  assert.deepEqual(errs, []);
});

test('canvas colours stay light on the dark stage', { timeout: 180_000 }, async () => {
  const { b, p } = await open(); after(() => b.close());
  await blank(p, true);
  assert.equal(await p.evaluate(() => C.ink.toUpperCase()), '#ECEDEE');
});

test('simple mode uses the same tokens', { timeout: 180_000 }, async () => {
  const { b, p } = await open(); after(() => b.close());
  await blank(p, false);
  assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.bar')).backgroundColor), 'rgb(13, 14, 15)');
});

test('phone bars are dark', { timeout: 180_000 }, async () => {
  const { b, p } = await open({ device: 'iPhone 13' }); after(() => b.close());
  await blank(p, true);
  // step 7: the camera tools moved into the camera sheet; the bars a phone shows are the tab row and the shot chips
  const bgs = await p.evaluate(() => ['#rail', '.shots'].map(q => getComputedStyle(document.querySelector(q)).backgroundColor));
  for (const c of bgs) assert.ok(['rgb(13, 14, 15)', 'rgb(21, 22, 24)'].includes(c), c);
});

test('floating panels are solid', { timeout: 180_000 }, async () => {
  const { b, p } = await open(); after(() => b.close());
  await blank(p, true); await p.evaluate(() => { const c = document.getElementById('coach'); if (c) c.hidden = true; });
  await p.getByRole('button', { name: '내보내기' }).click(); await p.waitForTimeout(300);
  const m = await p.evaluate(() => { const s = getComputedStyle(document.getElementById('xMenu')); return { bg: s.backgroundColor, bf: s.backdropFilter, sh: s.boxShadow }; });
  assert.equal(m.bg, 'rgb(28, 29, 32)'); assert.equal(m.bf, 'none'); assert.match(m.sh, /0px 8px 24px/);
});

test('focus ring is 2px ink', { timeout: 180_000 }, async () => {
  const { b, p } = await open(); after(() => b.close());
  await blank(p, true); await p.evaluate(() => { const c = document.getElementById('coach'); if (c) c.hidden = true; document.body.focus(); });
  // newer Chromium can spend the first Tab outside the page, so press until a control has focus
  for (let i = 0; i < 3; i++) { await p.keyboard.press('Tab'); await p.waitForTimeout(200); if (await p.evaluate(() => document.activeElement !== document.body)) break; }
  const f = await p.evaluate(() => { const s = getComputedStyle(document.activeElement); return { w: s.outlineWidth, c: s.outlineColor }; });
  assert.equal(f.w, '2px'); assert.equal(f.c, 'rgb(236, 237, 238)');
});

test('secondary buttons and fields are filled plates without a line, undo is a bare icon', { timeout: 180_000 }, async () => {
  const { b, p } = await open(); after(() => b.close());
  await blank(p, true);
  const s = await p.evaluate(() => { const clear = c => /, 0\)$/.test(c) || c === 'transparent', of = el => { const cs = getComputedStyle(el); return { bg: cs.backgroundColor, line: parseFloat(cs.borderTopWidth) > 0 && !clear(cs.borderTopColor) }; }, tw = id => PREVIO_UI.reg.get(document.getElementById(id)).host.querySelector('button');
    return { exp: of(tw('exportBtn')), undo: of(tw('undoBtn')), memo: of($('#tlNote')) }; });
  assert.deepEqual(s.exp, { bg: 'rgba(255, 255, 255, 0.07)', line: false }); assert.deepEqual(s.undo, { bg: 'rgba(0, 0, 0, 0)', line: false }); assert.equal(s.memo.line, false); assert.notEqual(s.memo.bg, 'rgba(0, 0, 0, 0)');
});

// every element that carries the lime by its own surface or its own words; the index of a ring and the drawn camera are not elements of this kind, nor is the swatch of a yellow paint
const limes = p => p.evaluate(() => { const lime = c => { const m = c.match(/[\d.]+/g); if (!m) return false; const [r, g, b, a = 1] = m.map(Number); return a > 0.5 && r > 160 && g > 180 && b < 130; };
  const seen = e => { const r = e.getBoundingClientRect(); if (r.width < 6 || r.height < 6 || r.right < 2 || r.bottom < 2 || r.left > innerWidth - 2 || r.top > innerHeight - 2) return false; const t = document.elementFromPoint(Math.min(innerWidth - 2, Math.max(1, r.left + r.width / 2)), Math.min(innerHeight - 2, Math.max(1, r.top + r.height / 2))); return !!t && (e.contains(t) || t.contains(e)); };
  return [...document.querySelectorAll('body *')].filter(e => !e.closest('.ax-ring, svg, .fdisc, [data-fin], [data-floor], [data-mat], [data-bmat], [data-paint], [data-tint]') && (lime(getComputedStyle(e).backgroundColor) || ([...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && lime(getComputedStyle(e).color))) && seen(e)).map(e => (e.closest('button') || e).textContent.trim().slice(0, 20) || e.id || String(e.className)); });
for (const [name, opts, pro] of [['computer, 프로', { viewport: { width: 1440, height: 900 } }, true], ['computer, 간편', { viewport: { width: 1440, height: 900 } }, false], ['phone, 프로', { device: 'iPhone 13' }, true], ['phone, 간편', { device: 'iPhone 13' }, false]])
  test(`${name}: lime marks one main action at most, what is chosen is white`, { timeout: 240_000 }, async () => {
    const { b, p, errs } = await open(opts); after(() => b.close()); await blank(p, pro); await p.evaluate(() => { startSt.off = true; startRender(); newProject('카페', 'set:cafe'); }); await p.waitForTimeout(2500); await p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; });
    for (const [pn, tab] of [['cam', 'shoot'], ['light', 'placed'], ['light', 'sky'], ['set', 'room'], ['set', 'placed'], ['person', 'cast'], ['person', 'pose'], ['shot', 'move']]) { await p.evaluate(([pn, tab]) => { openPane(pn); paneTab(pn, tab); }, [pn, tab]); await p.waitForTimeout(450);
      const l = [...new Set(await limes(p))]; assert.ok(l.length <= 1, `${pn}:${tab} ${l.join(' | ')}`); }
    assert.deepEqual(errs, []);
  });

test('shot thumbnails have 4px corners', { timeout: 180_000 }, async () => {
  const { b, p } = await open(); after(() => b.close());
  await blank(p, true);
  assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.card canvas')).borderTopLeftRadius), '4px');
});

test('plain buttons keep their size on hover', { timeout: 180_000 }, async () => {
  const { b, p } = await open(); after(() => b.close());
  await blank(p, true);
  await p.evaluate(() => { const x = document.createElement('button'); x.className = 'btn sm'; x.id = 'hoverProbe'; x.textContent = '건너뛰기'; x.style.cssText = 'position:fixed;left:20px;top:200px;z-index:999'; document.body.append(x); });
  const w = () => p.evaluate(() => document.getElementById('hoverProbe').getBoundingClientRect().width);
  await p.mouse.move(5, 5); const w0 = await w(); await p.hover('#hoverProbe'); const w1 = await w();
  assert.equal(w1, w0);
});

test('disabled text in Astryx parts reads at 3:1 or more', { timeout: 180_000 }, async () => {
  const { b, p } = await open(); after(() => b.close());
  await blank(p, true);
  const c = await p.evaluate(() => { const host = document.querySelector('.ax-host'), probe = document.createElement('i'); probe.style.color = 'var(--color-text-disabled)'; host.append(probe); const v = getComputedStyle(probe).color; probe.remove(); return v; });
  assert.equal(c, 'rgb(139, 142, 148)'); // #8B8E94 on #151618 ≈ 5.7:1
});

test('a button in a panel looks like one: no plate goes missing on any tab, the empty lists included', { timeout: 180_000 }, async () => {
  for (const o of [{ device: 'iPhone 13' }, { viewport: { width: 1440, height: 900 } }]) { const { b, p, errs } = await open(o); after(() => b.close()); await blank(p, true);
    const r = await p.evaluate(async () => { glDraw = () => {}; const bad = [], n = []; for (const t of document.querySelectorAll('#drawer .pane .ptab[data-tab]')) { const a = t.closest('.pane').dataset.pane || t.closest('.pane').id.replace('pane-', ''); openPane(a); paneTab(a, t.dataset.tab); await new Promise(r => setTimeout(r, 130));
      document.querySelectorAll('#drawer .astryx-button').forEach(e => { if (!/primary|secondary/.test(e.dataset.variant || '') || !e.checkVisibility() || e.getBoundingClientRect().width < 3) return; n.push(1); const c = getComputedStyle(e); if (/^rgba\(0, 0, 0, 0\)$/.test(c.backgroundColor) && c.backgroundImage === 'none') bad.push([a, t.dataset.tab, e.textContent.trim() || e.getAttribute('aria-label')].join(' ')); }); } return { bad: [...new Set(bad)], n: n.length, empty: !!document.querySelector('#propList .empty') }; });
    assert.deepEqual(r.bad, []); assert.ok(r.n > 4, 'buttons were looked at: ' + r.n); assert.ok(r.empty, 'the empty list was among them'); assert.deepEqual(errs, []); await b.close(); }
});
