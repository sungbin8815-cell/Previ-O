const { test, after } = require('node:test'); const assert = require('node:assert/strict');
const { open } = require('../lib/harness'), { blank } = require('../lib/start');
// turn the view until the camera's mark lies on the body of person A
const overlap = (p, dx) => p.evaluate(dx => { const hit = (t, q) => worldHandles.some(h => h.t === t && h.hit(q) < 98);
  const pn = cur().cam.pan, T = [0, 3, -3, 6, -6, 10, -10, 15, -15, 20, -20, 26, -26, 32, -32]; for (const [el0, az] of [8, 14, 4, 20].flatMap(e => [180, 0].flatMap(h => T.map(d => [e, pn + h + d])))) { viewer.az = az; viewer.el = el0; drawWorld(); if (!gizmoSpot) continue; const q = { x: gizmoSpot.x + dx, y: gizmoSpot.y }; const r = $('#world').getBoundingClientRect();
    const el = document.elementFromPoint(r.left + q.x, r.top + q.y); if (el === $('#world') && hit('subj', q)) return { x: r.left + q.x, y: r.top + q.y }; } return null; }, dx);
const where = p => p.evaluate(() => ({ cam: [cur().cam.x, cur().cam.z], A: [cur().A.x, cur().A.z] }));
const drag = async (p, q, dx, dy) => { await p.mouse.move(q.x, q.y); await p.mouse.down(); await p.mouse.move(q.x + dx / 2, q.y + dy / 2); await p.mouse.move(q.x + dx, q.y + dy, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(200); };

for (const [name, o] of [['computer', { viewport: { width: 1280, height: 800 } }], ['phone', { device: 'iPhone 13' }]]) test(`${name}: a camera in front of a person is what moves`, { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(o); after(() => b.close());
  await blank(p, true); await p.evaluate(() => { startSt.off = true; startRender(); setVp('1'); setMode('3d'); openPane(null); setCamMove('free'); selObj = null; camSel = false; }); await p.waitForTimeout(500);
  for (const dx of [0, 13]) { await p.evaluate(() => { camSel = false; selObj = null; syncBars(); renderWorld(); }); await p.waitForTimeout(200); const q = await overlap(p, dx); assert.ok(q, 'the two overlap'); const a = await where(p); await drag(p, q, 40, 10); const z = await where(p);
    assert.deepEqual(z.A, a.A, 'the person stays ' + dx); assert.notDeepEqual(z.cam, a.cam, 'the camera moves ' + dx); }
  // the arrows of the picked camera, where they lie over the person
  await p.evaluate(() => { setCamMove('axis'); camSel = true; selObj = null; syncBars(); }); await p.waitForTimeout(200);
  const q = await p.evaluate(() => { for (const el of [8, 3, 14, 22]) for (const az of [170, 190, 165, 195, 160, 200, 175, 185, 155, 205, 150, 210, 180, 145, 215, 10, 350, 20, 340].map(d => cur().cam.pan + d)) { viewer.az = az; viewer.el = el; drawWorld(); const r = $('#world').getBoundingClientRect(), sb = worldHandles.find(h => h.t === 'subj'); if (!sb) continue; for (const ax of worldHandles.filter(h => h.t === 'axis')) for (const f of [.4, .6, .8]) { const m = { x: ax.o0.x + (ax.tp.x - ax.o0.x) * f, y: ax.o0.y + (ax.tp.y - ax.o0.y) * f };
    if (Math.hypot(ax.tp.x - ax.o0.x, ax.tp.y - ax.o0.y) > 40 && sb.hit(m) < 98 && document.elementFromPoint(r.left + m.x, r.top + m.y) === $('#world')) return { x: r.left + m.x, y: r.top + m.y }; } } return null; });
  assert.ok(q, 'an arrow over the person'); const a = await where(p), y = await p.evaluate(() => cur().cam.y); await drag(p, q, 30, -30); const z = await where(p);
  assert.deepEqual(z.A, a.A); assert.ok(String(z.cam) !== String(a.cam) || await p.evaluate(() => cur().cam.y) !== y, 'the arrow moves the camera');
  // away from the camera the person can still be taken
  const m = await p.evaluate(() => { for (const az of [90, 110, 70, 270].map(d => cur().cam.pan + d)) { viewer.az = az; camSel = false; drawWorld(); const r = $('#world').getBoundingClientRect(); for (let y = 60; y < r.height; y += 10) for (let x = 20; x < r.width; x += 10) { const h = worldHandles.filter(h => h.hit({ x, y }) < 98); if (h.length === 1 && h[0].t === 'subj' && document.elementFromPoint(r.left + x, r.top + y) === $('#world')) return { x: r.left + x, y: r.top + y }; } } });
  const c = await where(p); await drag(p, m, 30, 0); const d = await where(p); assert.notDeepEqual(d.A, c.A, 'the person moves'); assert.deepEqual(d.cam, c.cam);
  assert.deepEqual(errs, []);
});

test('phone: the search box scrolls away with the list, and values carry no pencil', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  for (const [pn, id] of [['set', '#propFind'], ['light', '#fxAdd > .pkhead']]) { await p.evaluate(pn => { openPane(pn); paneTab(pn, 'add'); }, pn); await p.waitForTimeout(400);
    const r = await p.evaluate(id => { const h = document.querySelector(id); let e = h; while (e && !(e.scrollHeight > e.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; e.scrollTop = 0; const y0 = h.getBoundingClientRect().top; e.scrollTop = 160; return y0 - h.getBoundingClientRect().top; }, id); assert.ok(r > 100, pn + ' ' + r); }
  assert.equal(await p.evaluate(() => [...document.querySelectorAll('output[role=button]')].filter(o => getComputedStyle(o, '::after').maskImage !== 'none').length), 0);
  assert.deepEqual(errs, []);
});
