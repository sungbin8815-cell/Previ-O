const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');
const BIG = { viewport: { width: 1440, height: 900 } };
const hideCoach = p => p.evaluate(() => { $('#coach').hidden = true; });
const rect = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); if (!e || e.hidden || !e.offsetParent && getComputedStyle(e).position !== 'fixed') return null; const r = e.getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; }, sel);
const inside = (a, b) => a && b && a.l >= b.l - 1 && a.t >= b.t - 1 && a.l + a.w <= b.l + b.w + 1 && a.t + a.h <= b.t + b.h + 1;

test('three views: 3D left at full height, top right, camera bottom right', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(BIG); after(() => b.close());
  await blank(p, true); await hideCoach(p); await p.waitForTimeout(400);
  const r = {};
  r.start = await p.evaluate(() => ({ vp: vpLay, vp3: $('#app').classList.contains('vp3') }));
  const st = await rect(p, '#stage'), f0 = await rect(p, '.vpframe[data-vpi="0"]'), f1 = await rect(p, '.vpframe[data-vpi="1"]'), f2 = await rect(p, '.vpframe[data-vpi="2"]');
  assert.equal(r.start.vp, '3'); assert.equal(r.start.vp3, true);
  assert.ok(f0.h > f1.h && f2.w > f0.w, '3D runs full height; the top and camera column is wider (the camera is looked at most)'); assert.equal(f0.l, st.l);
  assert.ok(f1.t < f2.t); assert.equal(f1.l, f2.l);
  assert.ok(inside(await rect(p, '#worldwrap'), f0), '3D in pane 0');
  assert.ok(inside(await rect(p, '#world2wrap'), f1), 'top in pane 1');
  assert.ok(inside(await rect(p, '#vf'), f2), 'camera in pane 2');
  assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.vpframe[data-vpi="0"]')).borderTopColor), 'rgb(255, 255, 255)', 'the view in hand has a white edge');
  assert.equal(await p.evaluate(() => document.querySelector('.vpframe[data-vpi="1"] .vphead button[data-vview="top"]').getAttribute('aria-pressed')), 'true');
  // full playback keeps the layout and lights the red frame only while it plays
  await p.evaluate(() => { $('#addBtn').click(); }); await p.waitForTimeout(300);
  await p.keyboard.press('p'); await p.waitForTimeout(500);
  const line = () => p.evaluate(() => { const c = getComputedStyle($('#view')); return c.outlineStyle === 'none' ? '' : c.outlineColor + ' ' + c.outlineWidth; });
  r.play = { ...await p.evaluate(() => ({ anim: $('#app').classList.contains('anim'), vp: vpLay })), border: await line() };
  await p.keyboard.press('p'); await p.waitForTimeout(400);
  r.after = { anim: await p.evaluate(() => $('#app').classList.contains('anim')), border: await line() };
  r.f6 = []; for (let i = 0; i < 4; i++) { await p.keyboard.press('F6'); r.f6.push(await p.evaluate(() => { const z = document.activeElement.closest('.bar, #stage, #drawer, .shots'); return z ? (z.id || z.className.split(' ')[0]) : ''; })); }
  assert.equal(r.play.anim, true); assert.equal(r.play.vp, '3'); assert.equal(r.play.border, 'rgb(229, 72, 58) 2px');
  assert.equal(r.after.anim, false); assert.equal(r.after.border, '', 'and only while it plays'); assert.ok(r.f6.includes('stage') && r.f6.includes('shots'), r.f6.join()); assert.deepEqual(errs, []);
  await p.screenshot({ path: path.join(OUT, 'vp-three.png') });
});

test('narrow computers start with one view', { timeout: 180_000 }, async () => {
  const { b, p } = await open({ viewport: { width: 1100, height: 800 } }); after(() => b.close());
  await blank(p, true);
  assert.equal(await p.evaluate(() => vpLay), '1');
  assert.equal(await p.evaluate(() => $('#app').classList.contains('vpm')), false);
});

test('shrinking below the computer size falls back to one view and comes back', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(BIG); after(() => b.close());
  await blank(p, true); await hideCoach(p);
  const views = () => p.evaluate(() => VP.panes.map(x => x.view).join());
  const v0 = await views();
  await p.setViewportSize({ width: 900, height: 700 }); await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => $('#app').classList.contains('vpm')), false);
  await p.setViewportSize({ width: 1440, height: 900 }); await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => $('#app').classList.contains('vp3')), true);
  assert.equal(await views(), v0); assert.deepEqual(errs, []);
});

// ---- Task 2: input in every pane, own viewpoints, view menu ----
const three = async () => { const r = await open(BIG); after(() => r.b.close()); await blank(r.p, true); await hideCoach(r.p); await r.p.waitForTimeout(500); return r; };

test('dragging a person in the top pane moves it everywhere', { timeout: 180_000 }, async () => {
  const { p, errs } = await three();
  const f1 = await rect(p, '.vpframe[data-vpi="1"]');
  // a press on an empty corner of the top pane makes it the active one
  await p.mouse.click(f1.l + 20, f1.t + f1.h - 20); await p.waitForTimeout(400);
  const act = await p.evaluate(() => ({ act: VP.act, mode }));
  assert.deepEqual(act, { act: 1, mode: 'top' });
  assert.ok(inside(await rect(p, '#worldwrap'), f1), 'the interactive canvas now covers the top pane');
  // drag person A in it, starting from where A is drawn
  const at = await p.evaluate(() => { const s = cur(), q = projW(worldV, { x: s.A.x, y: 0.9, z: s.A.z }), r = $('#world').getBoundingClientRect(); return { x: r.left + q.x, y: r.top + q.y, x0: s.A.x, z0: s.A.z, d0: window.__vpDraws || 0 }; });
  await p.mouse.move(at.x, at.y); await p.mouse.down(); await p.mouse.move(at.x + 60, at.y + 30, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(500);
  const moved = await p.evaluate(() => ({ x: cur().A.x, z: cur().A.z, d: window.__vpDraws || 0 }));
  assert.ok(Math.abs(moved.x - at.x0) + Math.abs(moved.z - at.z0) > 0.05, 'person A moved');
  assert.ok(moved.d > at.d0, 'the other 3D pane was drawn again');
  assert.deepEqual(errs, []);
});

test('each pane keeps its own viewpoint', { timeout: 180_000 }, async () => {
  const { p } = await three();
  const f0 = await rect(p, '.vpframe[data-vpi="0"]'), f1 = await rect(p, '.vpframe[data-vpi="1"]');
  await p.mouse.move(f0.l + 40, f0.t + f0.h - 40); await p.mouse.down(); await p.mouse.move(f0.l + 160, f0.t + f0.h - 40, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(300);
  const a0 = await p.evaluate(() => viewer.az);
  await p.mouse.click(f1.l + 20, f1.t + f1.h - 20); await p.waitForTimeout(400);
  assert.notEqual(await p.evaluate(() => viewer.az), a0);
  await p.mouse.click(f0.l + 20, f0.t + f0.h - 20); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => VP.act), 0);
  assert.equal(await p.evaluate(() => viewer.az), a0);
});

test('the three panes are fixed: 3D, top, camera', { timeout: 180_000 }, async () => {
  const { p, errs } = await three();
  // each header names its own view only; there is nothing to switch
  const heads = await p.evaluate(() => [...document.querySelectorAll('.vpframe')].map(f => [...f.querySelectorAll('.vpviews button')].filter(b => b.getBoundingClientRect().width > 0).map(b => b.textContent).join()));
  assert.deepEqual(heads, ['3D', '탑', '카메라']);
  // a stored layout with other views still opens fixed
  await p.evaluate(() => localStorage.setItem('previo.vpstate', JSON.stringify({ panes: [{ view: 'cam' }, { view: '3d' }, { view: 'top' }] }))); await p.reload(); await p.waitForTimeout(1500);
  assert.equal(await p.evaluate(() => VP.panes.map(q => q.view).join()), '3d,top,cam');
  assert.deepEqual(errs, []);
});

test('view keys pick the pane instead of changing it', { timeout: 180_000 }, async () => {
  const { p } = await three();
  await p.evaluate(() => setMode('top')); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => ({ act: VP.act, mode, views: VP.panes.map(q => q.view).join() })), { act: 1, mode: 'top', views: '3d,top,cam' });
  await p.evaluate(() => setMode('mon')); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => ({ hot: VP.hot, views: VP.panes.map(q => q.view).join() })), { hot: 2, views: '3d,top,cam' });
  await p.evaluate(() => setMode('3d')); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => VP.act), 0);
});

test('the camera pane is worked in where it is', { timeout: 180_000 }, async () => {
  const { p } = await three();
  const f2 = await rect(p, '.vpframe[data-vpi="2"]'), v = await rect(p, '#view');
  assert.ok(inside(v, f2));
  const pan0 = await p.evaluate(() => cur().cam.pan);
  await p.mouse.move(v.l + v.w / 2, v.t + v.h / 2); await p.mouse.down(); await p.mouse.move(v.l + v.w / 2 + 60, v.t + v.h / 2, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(300);
  assert.notEqual(await p.evaluate(() => cur().cam.pan), pan0);
  assert.ok(inside(await rect(p, '#view'), f2), 'the camera picture did not move to another pane');
  assert.equal(await p.evaluate(() => VP.panes.map(q => q.view).join()), '3d,top,cam');
});

test('monitor drag still pans and 3D drag still orbits', { timeout: 180_000 }, async () => {
  const { p, errs } = await three();
  const v = await p.locator('#view').boundingBox(); const pan0 = await p.evaluate(() => cur().cam.pan);
  await p.mouse.move(v.x + v.width / 2, v.y + v.height / 2); await p.mouse.down(); await p.mouse.move(v.x + v.width / 2 + 80, v.y + v.height / 2, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(300);
  assert.notEqual(await p.evaluate(() => cur().cam.pan), pan0);
  const w = await p.locator('#world').boundingBox(); const az0 = await p.evaluate(() => viewer.az);
  await p.mouse.move(w.x + 40, w.y + w.height - 40); await p.mouse.down(); await p.mouse.move(w.x + 120, w.y + w.height - 40, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(300);
  assert.notEqual(await p.evaluate(() => viewer.az), az0); assert.deepEqual(errs, []);
});

// ---- Task 3: splitters, maximize, per-pane options ----
test('splitters stop at their limits and are remembered', { timeout: 180_000 }, async () => {
  const { p, errs } = await three();
  const st = await rect(p, '#stage'), drag = async (sel, x, y) => { const h = await rect(p, sel); await p.mouse.move(h.l + h.w / 2, h.t + h.h / 2); await p.mouse.down(); await p.mouse.move(x, y, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(300); };
  await drag('.vpsplit[data-axis="x"]', st.l + 5, st.t + 200); assert.equal(await p.evaluate(() => VP.split.x), 0.3);
  await drag('.vpsplit[data-axis="x"]', st.l + st.w - 5, st.t + 200); assert.equal(await p.evaluate(() => VP.split.x), 0.8);
  await drag('.vpsplit[data-axis="y"]', st.l + st.w - 60, st.t + 2); assert.equal(await p.evaluate(() => VP.split.y), 0.2);
  const f0 = await rect(p, '.vpframe[data-vpi="0"]'); assert.ok(f0.w > st.w * 0.7);
  await p.reload(); await p.waitForTimeout(800);
  assert.deepEqual(await p.evaluate(() => VP.split), { x: 0.8, y: 0.2 }); assert.deepEqual(errs, []);
});

test('double-click maximizes a pane and restores it', { timeout: 180_000 }, async () => {
  const { p, errs } = await three();
  const st = await rect(p, '#stage'), h1 = await rect(p, '.vpframe[data-vpi="1"] .vphead');
  await p.mouse.dblclick(h1.l + h1.w * 0.6, h1.t + h1.h / 2); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => VP.max), 1);
  assert.deepEqual(await rect(p, '.vpframe[data-vpi="1"]'), st);
  assert.equal(await rect(p, '.vpframe[data-vpi="0"]'), null);
  const h1b = await rect(p, '.vpframe[data-vpi="1"] .vphead');
  await p.mouse.dblclick(h1b.l + h1b.w * 0.6, h1b.t + h1b.h / 2); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => VP.max), null);
  assert.ok(await rect(p, '.vpframe[data-vpi="0"]'));
  // an empty spot of the active 3D canvas maximizes too
  const w = await rect(p, '#world'); await p.mouse.dblclick(w.l + 30, w.t + w.h - 30); await p.waitForTimeout(400);
  const act = await p.evaluate(() => VP.act); assert.equal(act, 1, 'the pane maximized last stays the active one');
  assert.equal(await p.evaluate(() => VP.max), act);
  await p.click(`.vpframe[data-vpi="${act}"] .vpmax`); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => VP.max), null);
  // the camera keeps its own double-click (aim at the focus target)
  const v = await rect(p, '#view'); await p.mouse.dblclick(v.l + v.w / 2, v.t + v.h / 2); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => VP.max), null); assert.deepEqual(errs, []);
});

test('layout change clears maximize', { timeout: 180_000 }, async () => {
  const { p } = await three();
  await p.click('.vpframe[data-vpi="2"] .vpmax'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => VP.max), 2);
  await p.evaluate(() => setVp('1')); await p.waitForTimeout(300); await p.evaluate(() => setVp('3')); await p.waitForTimeout(500);
  assert.equal(await p.evaluate(() => VP.max), null);
  assert.ok(await rect(p, '.vpframe[data-vpi="0"]') && await rect(p, '.vpframe[data-vpi="2"]'));
});

test('grid option is per pane', { timeout: 180_000 }, async () => {
  const { p } = await three();
  const b = '.vpframe[data-vpi="1"] .vpopt button[data-vgrid]';
  assert.equal(await p.getAttribute(b, 'aria-pressed'), 'true');
  await p.click(b); await p.waitForTimeout(300);
  assert.equal(await p.getAttribute(b, 'aria-pressed'), 'false');
  assert.deepEqual(await p.evaluate(() => VP.panes.map(q => q.grid)), [true, false, true]);
  assert.equal(await p.evaluate(() => document.querySelector('.vpframe[data-vpi="2"] .vpopt button[data-vgrid]')), null, 'the camera pane has no grid button');
});

// ---- review fixes ----
const oneViewOk = p => p.evaluate(() => ({ vpm: $('#app').classList.contains('vpm'), seg: getComputedStyle(document.querySelector('.ov-tl')).display !== 'none', world: !$('#worldwrap').hidden && $('#worldwrap').getBoundingClientRect().width > 100, vf: $('#vf').hidden, pip: !$('#pip').hidden }));

test('the 1 button goes back to a working one view', { timeout: 180_000 }, async () => {
  const { p, errs } = await three();
  await p.evaluate(() => $('#vpLay [data-vp="1"]').click()); await p.waitForTimeout(500);
  assert.deepEqual(await oneViewOk(p), { vpm: false, seg: true, world: true, vf: true, pip: true }); assert.deepEqual(errs, []);
});

test('leaving three views with the camera pane maximized leaves a working one view', { timeout: 180_000 }, async () => {
  const { p } = await three();
  await p.evaluate(() => vpMax(2)); await p.waitForTimeout(300);
  await p.setViewportSize({ width: 900, height: 700 }); await p.waitForTimeout(600);
  const r = await oneViewOk(p); assert.equal(r.vpm, false); assert.equal(r.world, true); assert.equal(r.vf, true);
});

test('a passive redraw keeps the top pane\'s shot cameras tappable', { timeout: 180_000 }, async () => {
  const { p } = await three();
  await p.evaluate(() => { $('#addBtn').click(); $('#addBtn').click(); }); await p.waitForTimeout(500);
  const f1 = await rect(p, '.vpframe[data-vpi="1"]'); await p.mouse.click(f1.l + 20, f1.t + f1.h - 20); await p.waitForTimeout(400);
  const n = await p.evaluate(() => { renderAll(); return setupHits.length; });
  assert.ok(n > 0, 'setupHits survive the passive 3D draw');
});

test('camera keys work after pressing the camera pane', { timeout: 180_000 }, async () => {
  const { p } = await three();
  const v = await rect(p, '#view'); await p.mouse.click(v.l + v.w / 2, v.t + v.h / 2); await p.waitForTimeout(300);
  const c0 = await p.evaluate(() => JSON.stringify(cur().cam));
  await p.keyboard.down('w'); await p.waitForTimeout(500); await p.keyboard.up('w'); await p.waitForTimeout(300);
  assert.notEqual(await p.evaluate(() => JSON.stringify(cur().cam)), c0);
});

test('the tutorial keeps the three views, and the saved layout as it was', { timeout: 180_000 }, async () => {
  const { p } = await three();
  await p.evaluate(() => startCourse(true)); // opens the tutorial's own scene first, the lesson starts a moment later
  await p.waitForFunction(() => lessonCur && isTutScene() && !$('#coach').hidden, null, { timeout: 10000 }); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => $('#app').classList.contains('vp3')), true);
  await p.evaluate(() => tutStop()); await p.waitForTimeout(500);
  assert.equal(await p.evaluate(() => $('#app').classList.contains('vp3')), true);
  assert.equal(await p.evaluate(() => localStorage.getItem('previo.vp')), null, 'the lesson does not rewrite the saved layout');
});

test('passive panes reframe on another shot', { timeout: 180_000 }, async () => {
  const { p } = await three();
  await p.evaluate(() => $('#addBtn').click()); await p.waitForTimeout(400);
  await p.evaluate(() => { VP.panes[1].v.top = { tx: 50, ty: 0, tz: 50, el: 89.9, az: 180, fov: 18, dist: 3 }; select(0); }); await p.waitForTimeout(600);
  assert.notEqual(await p.evaluate(() => VP.panes[1].v.top && VP.panes[1].v.top.tx), 50);
});

// ---- no drawing for what is not on screen ----
test('turning the 3D pane does not redraw the other panes', { timeout: 180_000 }, async () => {
  const { p } = await three();
  const w = await rect(p, '#world'); await p.waitForTimeout(400); const d0 = await p.evaluate(() => window.__vpDraws || 0);
  await p.mouse.move(w.l + 40, w.t + w.h - 40); await p.mouse.down(); await p.mouse.move(w.l + 200, w.t + w.h - 60, { steps: 10 }); await p.mouse.up(); await p.waitForTimeout(400);
  await p.mouse.wheel(0, 200); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => window.__vpDraws || 0), d0);
});

test('what the open panel adds to the pictures comes and goes in the views beside the active one too: the sun, the focus planes, the wall lengths', { timeout: 180_000 }, async () => {
  const { p, errs } = await three();
  await p.evaluate(() => { startSt.off = true; startSave(); startRender(); state.set.props.push({ id: 91, type: 'wall', x: 1.1, z: -1.6, yaw: 0, w: 1.6, h: 2.7, d: 0.12, y: 0 }); changed(true, true); openPane('person'); });
  const pic = () => p.evaluate(() => { const c = VP.panes[1].el.querySelector('canvas'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7) | 0; return h; });
  const until = async (ok, say) => { for (let i = 0; i < 60; i++) { await p.waitForTimeout(200); if (ok(await pic())) return; } assert.fail(say); };
  let none = 0, k = 0; for (let i = 0; i < 60 && k < 5; i++) { await p.waitForTimeout(250); const h = await pic(); k = h === none ? k + 1 : 0; none = h; } // the wall and its shadow are there
  for (const act of ['3d', 'mon']) { await p.evaluate(m => setMode(m), act); await p.waitForTimeout(500);
    await p.evaluate(() => openPane('light')); await until(h => h !== none, `${act} in hand, light panel open: the sun stands in the top view`); await p.evaluate(() => openPane('person')); await until(h => h === none, `${act} in hand, light panel left: the sun is gone`);
    await p.evaluate(() => { openPane('cam'); camValue('focus'); }); await until(h => h !== none, `${act} in hand, focus open: its planes`); await p.evaluate(() => camValue('lens')); await until(h => h === none, `${act} in hand, focus left: no planes`);
    await p.evaluate(() => openPane('set')); const h = p.locator('.psh[data-sec="set:build"]'); if (await h.getAttribute('aria-expanded') === 'true') { await h.click(); await until(x => x === none, `${act} in hand, building folded: no lengths`); }
    await h.click(); await until(x => x !== none, `${act} in hand, building open: the wall tells its length`); await h.click(); await until(x => x === none, `${act} in hand, building folded again: no lengths`); }
  assert.deepEqual(errs, []);
});

test('a hidden 3D pane is not drawn and gets its framing at its real size', { timeout: 180_000 }, async () => {
  const { p } = await three();
  const w0 = await p.evaluate(() => $('#world').width);
  await p.evaluate(() => { vpForget(); vpMax(2); }); await p.waitForTimeout(300);
  await p.evaluate(() => { setMode('top'); renderAll(); }); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => $('#world').width), w0, 'the hidden canvas was not resized to draw it');
  assert.equal(await p.evaluate(() => VP.panes[1].v.top || null), null, 'no framing worked out while hidden');
  await p.evaluate(() => vpMax(2)); await p.waitForTimeout(600);
  const r = await p.evaluate(() => { const want = vpDefaultView('top', sizeWorld()); return { got: viewer.dist, want: want.dist }; });
  assert.ok(Math.abs(r.got - r.want) / r.want < 0.05, JSON.stringify(r));
});

test('the hidden PiP is not drawn while a camera pane is on screen', { timeout: 180_000 }, async () => {
  const { p } = await three();
  const n = await p.evaluate(async () => { const cv = $('#pip'); cv.width = 7; cv.height = 7; renderAll(); await new Promise(r => setTimeout(r, 400)); return cv.width; });
  assert.equal(n, 7);
});

test('the compass: under the view switch on a computer; on a phone in the lower left corner of what is seen, off the face and under no button, with a sheet or without', { timeout: 180_000 }, async () => {
  const c = await open({ viewport: { width: 1280, height: 800 } }); after(() => c.b.close()); await blank(c.p, true); await hideCoach(c.p); await c.p.evaluate(() => { if (vpRoom()) setVp('1'); }); await c.p.waitForTimeout(500);
  const r = await c.p.evaluate(() => ({ sw: Math.max(...[...document.querySelectorAll('.ov-tl .astryx-segmented-control-item')].map(e => e.getBoundingClientRect().bottom)) - $('#world').getBoundingClientRect().top, n: compassAt().y - 27 - 6 }));
  assert.ok(r.sw > 20 && r.n >= r.sw + 2, JSON.stringify(r)); assert.deepEqual(c.errs, []);
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true); await p.evaluate(() => { startSt.off = true; startSave(); startRender(); });
  const see = async (name, f, mode = '3d') => { await p.evaluate(f); await p.waitForTimeout(700); // the sheet has come to rest and the picture with it
    await p.waitForFunction(() => { const d = $('#drawer'), w = $('#world').getBoundingClientRect(), e = d.hidden ? w.bottom : Math.min(w.bottom, d.getBoundingClientRect().top); return Math.abs(worldV.cy * 2 - (e - w.top)) < 2; }, null, { timeout: 30_000 }); await p.waitForTimeout(700);
    const q = await p.evaluate(() => { renderWorld(); const w = $('#world').getBoundingClientRect(), k = compassAt(), s = cur(), pt = (x, y, z) => { const a = projW(worldV, { x, y, z }); return [Math.round(a.x), Math.round(a.y)]; }, t = document.elementFromPoint(w.left + k.x, w.top + k.y); return { k, W: worldV.W, low: worldV.cy * 2, on: sunSeen().compass, by: t && (t.id || t.className), head: pt(s.A.x, headY(s, s.A), s.A.z), cam: pt(s.cam.x, s.cam.y, s.cam.z), man: pt(s.A.x, 0, s.A.z) }; });
    const say = name + ' ' + JSON.stringify(q); assert.ok(q.on, say); assert.equal(q.by, 'world', say); assert.ok(q.k.x === 34 && q.k.y - 33 > q.low / 2 && q.k.y + 33 <= q.low, say); if (mode === '3d') assert.ok(Math.hypot(q.head[0] - q.k.x, q.head[1] - q.k.y) > 45, say);
    else for (const a of [q.cam, q.man]) assert.ok(a[0] > 20 && a[0] < q.W - 20 && a[1] > 48 && a[1] < q.low - 16, say); };
  await see('no sheet', () => openPane(null)); await see('light', () => openPane('light')); await see('focus', () => { openPane('cam'); camValue('focus'); });
  await see('a person in hand', () => { openPane(null); selObj = { id: 'SUBJ_A', kind: 'subj', k: 'A' }; syncBars(); renderAll(); }); await p.evaluate(() => { selObj = null; syncBars(); });
  // the plan from above: the camera and the person stand in what is seen, below the row of buttons, also over a sheet that opens later
  await see('from above', () => setMode('top'), 'top'); await see('from above, light', () => openPane('light'), 'top'); await see('from above, set', () => openPane('set'), 'top'); assert.deepEqual(errs, []);
});
