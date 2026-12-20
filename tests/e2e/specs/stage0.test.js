const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

// 단계 0 of docs/ux-redesign-plan.md: a typed value is reached by keyboard, the secondary text colour is the lighter one,
// and on a phone held upright every target in the panels is at least 44 px
test('a value in the panel opens for typing from the keyboard and focus comes back to it', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ viewport: { width: 1440, height: 900 } }); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; openPane('cam'); paneTab('cam', 'lens'); }); await p.waitForTimeout(500);
  const o = await p.evaluate(() => { const e = $('#fOut'); return { tab: e.tabIndex, role: e.getAttribute('role'), label: e.getAttribute('aria-label') }; });
  assert.equal(o.tab, 0); assert.equal(o.role, 'button'); assert.match(o.label, /직접 입력/);
  await p.focus('#fOut'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => document.activeElement.classList.contains('numedit')), true, 'Enter opens the field');
  await p.keyboard.type('50'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  assert.ok(Math.abs(await p.evaluate(() => cur().f) - 50) <= 2);
  assert.equal(await p.evaluate(() => document.activeElement.id), 'fOut', 'focus is back on the value');
  assert.deepEqual(errs, []);
});

test('secondary text uses the lighter grey; the old grey is kept for things that cannot be used', { timeout: 180_000 }, async () => {
  const { b, p } = await open({ viewport: { width: 1440, height: 900 } }); after(() => b.close()); await blank(p, true);
  const v = await p.evaluate(() => { const cs = getComputedStyle(document.documentElement); return [cs.getPropertyValue('--muted').trim().toUpperCase(), cs.getPropertyValue('--dim').trim().toUpperCase()]; });
  assert.deepEqual(v, ['#A3A6AB', '#8B8E94']);
});

test('phone upright: the panels hold no target under 44 px', { timeout: 240_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; });
  const small = [];
  let seen = 0;
  const scan = where => p.evaluate(where => { const out = []; out.n = 0;
    for (const e of document.querySelectorAll('#drawer :is(button, [role=button], input:not([type=hidden]), select, summary)')) {
      if (e.closest('[hidden], [inert], .ax-legacy') || (e.matches('input') && e.closest('label'))) continue;
      const r = e.getBoundingClientRect(); if (!r.width || !r.height || r.bottom < 0 || r.top > innerHeight) continue;
      const h = document.elementFromPoint(Math.min(innerWidth - 1, r.left + r.width / 2), Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2))); if (!h || !(e === h || e.contains(h))) continue; out.n++;
      let w = r.width, hh = r.height; const a = getComputedStyle(e, '::after'); if (a.position === 'absolute' && a.content !== 'none') { w = Math.max(w, parseFloat(a.width) || 0); hh = Math.max(hh, parseFloat(a.height) || 0); }
      if (w < 43.5 || hh < 43.5) out.push(`${where} ${(e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 16)} ${Math.round(w)}x${Math.round(hh)}`); } return { out, n: out.n }; }, where).then(r => { seen += r.n; return r.out; });
  const panes = await p.evaluate(() => [...document.querySelectorAll('#rail button[data-pane]')].map(b => b.dataset.pane));
  for (const pn of panes) { await p.evaluate(pn => openPane(pn), pn); await p.waitForTimeout(300);
    const tabs = await p.evaluate(() => [...new Set([...document.querySelectorAll('#drawer .ptabs [data-tab]')].filter(b => !b.closest('[hidden]')).map(b => b.dataset.tab))]);
    for (const t of tabs.length ? tabs : [null]) { if (t) { await p.evaluate(([pn, t]) => paneTab(pn, t), [pn, t]); await p.waitForTimeout(250); }
      for (let i = 0; i < 3; i++) { small.push(...await scan(`${pn}:${t}`)); await p.evaluate(() => { const d = document.querySelector('#drawer .db'); if (d) d.scrollTop += d.clientHeight * 0.8; }); await p.waitForTimeout(100); } } }
  assert.ok(panes.length >= 5 && seen > 100, `measured ${seen} targets in ${panes.length} panes`);
  assert.deepEqual([...new Set(small)], []);
  assert.deepEqual(errs, []);
});
