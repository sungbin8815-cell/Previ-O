const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');
const BIG = { viewport: { width: 1440, height: 900 } };
const start = async (pro = true, opts = BIG) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; }); await r.p.waitForTimeout(400); return r; };
// the section headers shown in the drawer, top to bottom
const secs = p => p.evaluate(() => [...document.querySelectorAll('#drawer .psh')].filter(h => h.getBoundingClientRect().height > 0).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top).map(h => h.textContent.trim())); // as seen, top to bottom
const shown = (p, s) => p.evaluate(s => { const e = document.querySelector(s); return !!e && e.getBoundingClientRect().width > 0; }, s);

test('each tool on the index has its own sections, no 샷 | 씬 tabs', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(true);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  assert.equal(await shown(p, '#inspTabs'), false); assert.equal(await shown(p, '#dTabs'), false);
  assert.equal(await p.evaluate(() => [...document.querySelectorAll('#drawer .ptabs')].some(e => e.getBoundingClientRect().height > 0)), false, 'no tabs inside tabs');
  assert.deepEqual(await secs(p), ['샷 크기 · 앵글', '촬영', '장비']);
  await p.screenshot({ path: path.join(OUT, 'insp2-shot.png') });
  await p.click('#rail [data-pane="shot"]'); await p.waitForTimeout(300); assert.deepEqual([await secs(p), await p.evaluate(() => moveOn)], [['샷 크기 · 앵글', '촬영', '장비'], true], 'no panel of its own'); await p.evaluate(() => moveMode(false));
  await p.click('#rail [data-pane="light"]'); await p.waitForTimeout(300); assert.deepEqual(await secs(p), ['놓은 조명', '조명 추가', '시간 · 날씨']);
  await p.click('#rail [data-pane="set"]'); await p.waitForTimeout(300); const set = await secs(p);
  for (const n of ['공간', '짓기', '소품 추가', '놓은 소품']) assert.ok(set.includes(n), set.join());
  await p.click('#rail [data-pane="person"]'); await p.waitForTimeout(300); assert.deepEqual(await secs(p), ['인물', '동작']);
  await p.screenshot({ path: path.join(OUT, 'insp2-scene.png') }); assert.deepEqual(errs, []);
});

test('one address: memo, order and tech are in the storyboard, the camera body in 카메라, the 180° line one switch (no windows)', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(true);
  assert.equal(await p.evaluate(() => !!document.querySelector('#infoPop, #axisPop, #bAxis')), false, 'no window and no page of its own');
  const at = () => p.evaluate(() => [axisOf().show, $('#palette [data-tool="axis"]').getAttribute('aria-pressed'), view]);
  const was = (await at())[0]; await p.locator('#palette [data-tool="axis"]').first().click(); await p.waitForTimeout(400); assert.deepEqual(await at(), [!was, String(!was), 'edit']);
  await p.evaluate(() => setView('board')); assert.equal(await shown(p, '#board textarea[data-bf="action"]'), true); await p.evaluate(() => setView('edit'));
  await p.setViewportSize({ width: 800, height: 400 }); await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => !!document.querySelector('.pane[data-pane="cam"] .csub[data-tab="fmt"]')), true);
  assert.deepEqual(errs, []);
});

test('simple mode keeps pro sections hidden', { timeout: 180_000 }, async () => {
  const { p } = await start(false);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  const s = await secs(p); assert.deepEqual(s, ['렌즈 · 화면비']); assert.equal(await shown(p, '#camVals'), false, 'no board of values'); assert.equal(await shown(p, '.ax-host[data-for="aspectSeg"] .ax-chips'), true);
});

test('phones keep the tabbed sheet', { timeout: 180_000 }, async () => {
  const { p } = await start(true, { device: 'iPhone 13' });
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => $('#app').classList.contains('inspx')), false);
  assert.equal(await p.evaluate(() => [...document.querySelectorAll('.pane[data-pane="cam"] .ptab')].filter(e => e.getBoundingClientRect().height > 0).length), 1);
});

test('paneTab opens and shows its section', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'expo'); }); await p.waitForTimeout(400);
  assert.ok((await p.evaluate(() => [...document.querySelectorAll('#drawer .psh[aria-expanded="true"]')].filter(h => h.getBoundingClientRect().height > 0).map(h => h.dataset.sec))).includes('cam:shoot')); assert.equal(await shown(p, '.csub[data-tab="expo"] .ax-ring'), true, 'the aperture ring');
  await p.evaluate(() => { openPane('person'); paneTab('person', 'pose'); }); await p.waitForTimeout(400);
  assert.ok((await p.evaluate(() => [...document.querySelectorAll('#drawer .psh[aria-expanded="true"]')].filter(h => h.getBoundingClientRect().height > 0).map(h => h.dataset.sec))).includes('person:pose'));
});

test('picking switches to the picked thing and back', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => { openPane('light'); paneTab('light', 'add'); }); await p.waitForTimeout(300);
  for (let i = 0; i < 3; i++) { const btn = await p.$('[data-pane="light"] button[data-fx]:not([data-fx="SUN"])'); if (!btn) { const up = await p.$('[data-pane="light"] [data-fam]'); if (up) await up.click(); await p.waitForTimeout(300); continue; } await btn.click(); break; }
  await p.waitForTimeout(400);
  await p.evaluate(() => { selObj = null; camSel = false; syncBars(); }); await p.waitForTimeout(200);
  await p.evaluate(() => { selObj = { id: shotLights()[0].id, kind: 'light' }; syncBars(); }); await p.waitForTimeout(300);
  assert.deepEqual([await secs(p), await shown(p, '#lightEdit'), await shown(p, '#lightList .lopen')], [['놓은 조명', '조명 추가', '시간 · 날씨'], true, true], 'the picked light is open in its place in the list');
  await p.click('#lightList .lopen .mixname'); await p.waitForTimeout(300); // pressed again it folds
  assert.deepEqual(await secs(p), ['놓은 조명', '조명 추가', '시간 · 날씨'], 'back to the whole 조명 panel'); assert.equal(await p.evaluate(() => selObj), null);
});

test('sections open and close on their own, and what is open is remembered', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(200);
  const open = () => p.evaluate(() => [...document.querySelectorAll('#drawer .psh[aria-expanded="true"]')].filter(h => h.getBoundingClientRect().height > 0).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top).map(h => h.dataset.sec));
  assert.deepEqual(await open(), ['cam:dist', 'cam:shoot'], 'shot size and the values start open, at the top');
  await p.click('#drawer .psh[data-sec="cam:rig"]'); await p.waitForTimeout(200);
  assert.deepEqual(await open(), ['cam:dist', 'cam:shoot', 'cam:rig'], 'opening 장비 keeps the others open');
  await p.click('#drawer .psh[data-sec="cam:shoot"]'); await p.waitForTimeout(200);
  assert.deepEqual(await open(), ['cam:dist', 'cam:rig'], 'pressing an open one closes only it');
  await p.reload(); await p.waitForTimeout(1500); await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  assert.deepEqual(await open(), ['cam:dist', 'cam:rig']);
  // what was remembered under the old sections opens the one they became
  await p.evaluate(() => localStorage.setItem('previo.inspopen4', JSON.stringify({ cam: ['cam:lens', 'cam:expo'] }))); await p.reload(); await p.waitForTimeout(1500); await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  assert.deepEqual(await open(), ['cam:shoot']);
});

// ---- review fixes ----
test('switching the mode with the drawer open keeps the right sections and their controls', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  await p.evaluate(() => setUiMode('simple', true)); await p.waitForTimeout(500);
  let s = await secs(p); assert.deepEqual(s, ['렌즈 · 화면비']);
  await p.evaluate(() => setUiMode('pro', true)); await p.waitForTimeout(600);
  s = await secs(p); assert.ok(s.includes('촬영') && s.includes('장비'), s.join());
  assert.ok(await p.evaluate(() => document.querySelectorAll('.pane[data-pane="cam"] .csub[data-tab="expo"] .ax-host').length) > 0, 'exposure controls drawn');
});

test('asking for a section while something is picked shows it', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => { selObj = { id: 'A', kind: 'subj', k: 'A' }; syncBars(); }); await p.waitForTimeout(300);
  await p.evaluate(() => { openPane('set'); paneTab('set', 'room'); }); await p.waitForTimeout(400);
  const s = await secs(p); assert.ok(s.includes('공간') && s.length > 1, s.join());
});

test('the title follows the shot', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => openPane('cam')); await p.evaluate(() => $('#addBtn').click()); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => $('#drawerTitle').textContent.trim()), '카메라 · S02');
});

test('a lesson step that asks for a tab can be done on a computer', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => { openPane('set'); }); await p.waitForTimeout(300);
  // the lead shows the tool on the index, then the section's title, then the control itself
  const lead = () => p.evaluate(() => tutLead('set', 'room', '#roomSeg')());
  if (await lead() === '#roomSeg') { await p.click('#drawer .psh[data-sec="set:room"]'); await p.waitForTimeout(200); }
  assert.equal(await lead(), '.psh[data-sec="set:room"]');
  await p.click('#drawer .psh[data-sec="set:room"]'); await p.waitForTimeout(200); assert.equal(await lead(), '#roomSeg');
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(200); assert.equal(await lead(), '#rail [data-pane="set"]');
});

test('the focus planes show while the 초점 section is open', { timeout: 180_000 }, async () => {
  const { p } = await start(true);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => inspSecShown('cam', 'focus')), false, 'closed while 초점거리 has the control');
  await p.click('#camVals [data-cv="focus"]'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => inspSecShown('cam', 'focus')), true);
  await p.click('#camVals [data-cv="iris"]'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => inspSecShown('cam', 'focus')), false);
});

test('the shot picker belongs to the camera panel only', { timeout: 180_000 }, async () => {
  const { p } = await start(false);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => $('#shotPickS').getBoundingClientRect().height) > 0);
  await p.click('#rail [data-pane="set"]'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => $('#shotPickS').getBoundingClientRect().height), 0);
});

// ---- camera-menu look: a short choice shows all its options; a long one is a value with ‹ › and its list ----
test('a short choice, a catalogue\'s groups and a long list are all chips', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(true);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'fmt'); }); await p.waitForTimeout(400);
  const chips = '.ax-host[data-for="aspectSeg"] .ax-chips'; await p.waitForFunction(s => { const e = document.querySelector(s); return e && e.getBoundingClientRect().width > 0; }, chips, { timeout: 8000 }).catch(() => {}); // the first opening draws the pictures anew, which takes the test computer a while
  assert.equal(await shown(p, chips), true, '화면비 shows every option');
  await p.locator(`${chips} button`, { hasText: '4:3' }).click(); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => state.aspect), '4:3', 'one press picks it');
  await p.keyboard.press('Escape'); await p.evaluate(() => { openPane('set'); paneTab('set', 'add'); }); await p.waitForTimeout(600);
  // a catalogue's groups are chips however many there are: one press shows that group
  const gch = '#propAdd .ax-chips'; assert.equal(await shown(p, gch), true, '소품 분류 shows every group');
  await p.locator(`${gch} button`, { hasText: '카페 · 주방' }).click(); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => $('#propAdd').dataset.g), '카페 · 주방');
  // any other long list keeps ‹ value ›
  await p.evaluate(() => { const d = document.createElement('div'); d.className = 'seg'; d.setAttribute('aria-label', '긴 목록'); d.innerHTML = Array.from({ length: 12 }, (_, i) => `<button aria-pressed="${i === 0}">아주 긴 선택지 ${i + 1}</button>`).join('');
    d.addEventListener('click', e => { const b = e.target.closest('button'); if (b) d.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); }); $('#propAdd').prepend(d); }); await p.waitForTimeout(800);
  // a long list is chips too (nothing folds behind ‹ ›): every option is on screen and one press picks it
  const lc = '#propAdd .ax-host:has(+ .seg[aria-label="긴 목록"]) .ax-chips';
  assert.equal(await shown(p, lc), true, 'a long list shows every option as chips');
  assert.equal(await p.locator(`${lc} button`).count(), 12);
  await p.locator(`${lc} button`, { hasText: '아주 긴 선택지 5' }).click(); await p.waitForTimeout(300);
  assert.equal(await p.locator(`${lc} button[aria-pressed="true"]`).getAttribute('aria-label'), '아주 긴 선택지 5');
  assert.equal(await p.evaluate(() => document.querySelectorAll('#drawer .ax-step').length), 0, 'no ‹ value › stepper is left');
  await p.screenshot({ path: path.join(OUT, 'inspector-camera-menu.png') });
  assert.deepEqual(errs, []);
});

test('a tap on a light or a person turns the open panel to it; a new light far out widens the top view', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(true);
  await p.evaluate(() => { const s = cur(); s.A.x = 0; s.A.z = 0; shotLights().push({ id: 'Ltest', fx: shotLights()[0] ? shotLights()[0].fx : FIXTURES[0].id, x: 1.2, y: 2, z: 0.6, track: null, dim: 50, pan: 0, tilt: -20 }); setMode('top'); changed(true, true); openPane('cam'); });
  await p.waitForTimeout(900);
  const at = (t, id) => p.evaluate(([t, id]) => { const r = $('#world').getBoundingClientRect(); const hs = worldHandles.filter(h => h.t === t && (h.id === id || h.k === id));
    for (let y = 4; y < r.height; y += 4) for (let x = 4; x < r.width; x += 4) if (hs.some(h => h.hit({ x, y }) < 98) && !worldHandles.some(h => h.t !== t && h.hit({ x, y }) < 98)) return { x: x + r.left, y: y + r.top }; return null; }, [t, id]);
  const lp = await at('light', 'Ltest'); assert.ok(lp, 'light handle found'); await p.mouse.click(lp.x, lp.y); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => pane), 'light', 'tapping a light opens the light panel');
  const ap = await at('subj', 'A'); assert.ok(ap, 'person handle found'); await p.mouse.click(ap.x, ap.y); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => pane), 'person', 'tapping a person opens the person panel');
  const r = await p.evaluate(() => { const d0 = viewer.dist; const l = { id: 'Lfar', fx: shotLights()[0].fx, x: 9, y: 2, z: 7, track: null, dim: 50, pan: 0, tilt: -20 }; shotLights().push(l); topShow(l); return { d0 }; });
  // the view flies out; frames are slow in a headless browser, so wait for it to land
  await p.waitForFunction(() => { const sz = wsz || sizeWorld(), k = Math.min(sz.W, sz.H) / Math.max(sz.W, sz.H * 0.8) * Math.tan(viewer.fov * DEG); return Math.max(Math.abs(9 - viewer.tx), Math.abs(7 - viewer.tz)) < viewer.dist * k; }, null, { timeout: 30_000 }).catch(() => {});
  const after = await p.evaluate(() => { const sz = wsz || sizeWorld(), k = Math.min(sz.W, sz.H) / Math.max(sz.W, sz.H * 0.8) * Math.tan(viewer.fov * DEG); return { d: viewer.dist, inside: Math.max(Math.abs(9 - viewer.tx), Math.abs(7 - viewer.tz)) < viewer.dist * k }; });
  assert.ok(after.d > r.d0, 'the top view widens'); assert.equal(after.inside, true, 'the new light is in view');
  assert.deepEqual(errs, []);
});

test('the quick shot row under the camera picture: who, size, lens, angle in one row, never on the picture', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(true);
  await p.evaluate(() => { const s = cur(); s.B.on = true; s.B.x = 1; s.B.z = 0.5; changed(true, true); }); await p.waitForTimeout(800);
  if (await p.evaluate(() => pane === 'cam')) { assert.equal(await p.evaluate(() => $('#quickBar').hidden), true, 'with the camera panel open its full picker is the one shown'); await p.evaluate(() => openPane(null)); await p.waitForTimeout(500); }
  const box = () => p.evaluate(() => { const b = $('#quickBar').getBoundingClientRect(), v = $('#view').getBoundingClientRect(), f = $('#vf').getBoundingClientRect(); return { shown: !$('#quickBar').hidden && b.height > 0, h: b.height, below: b.top >= v.bottom - 1, inside: b.left >= f.left && b.right <= f.right && b.bottom <= f.bottom }; });
  let b = await box(); assert.equal(b.shown, true); assert.ok(b.h < 40, 'one row: ' + b.h); assert.equal(b.below, true, 'under the picture'); assert.equal(b.inside, true);
  await p.click('#quickBar [data-qaim="B"]'); await p.waitForTimeout(700); assert.equal(await p.evaluate(() => cur().afT), 'B', 'B is aimed at and in focus');
  await p.click('#quickBar [data-qsize="CU"]'); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => { const s = cur(); return autoSize(s, optics(s)); }), 'CU');
  await p.click('#quickBar [data-qangle="LOW"]'); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => autoAngle(cur()).k), 'LOW');
  await p.click('#quickBar [data-qf="50"]'); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => cur().f), 50);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#quickBar [aria-pressed="true"]')].map(x => x.textContent)).then(a => a.includes('B') && a.includes('로우')), true, 'the row shows the shot');
  await p.click('#vpLay [data-vp="1"]'); await p.waitForTimeout(400); await p.evaluate(() => setMode('mon')); await p.waitForTimeout(800);
  b = await box(); assert.equal(b.shown, true, 'one view: the monitor has it too'); assert.equal(b.below, true);
  await p.evaluate(() => setMode('3d')); await p.waitForTimeout(500); assert.equal((await box()).shown, false, 'not over the 3D view');
  assert.deepEqual(errs, []);
});

test('the quick shot row fits one line: 간편 has five sizes in words and no angles, 프로 the short names, and no angles without room for them', { timeout: 180_000 }, async () => {
  for (const [w, three] of [[1280, false], [1440, true]]) { const { p, errs } = await start(false, { viewport: { width: w, height: 860 } }); await p.evaluate(() => { cur().B.on = true; changed(true, true); openPane('light'); }); await p.waitForTimeout(700);
    const row = () => p.evaluate(() => { const g = [...document.querySelectorAll('#quickBar .qg')].filter(x => x.offsetWidth); return { groups: g.map(x => [...x.children].map(b => b.textContent).join(' ')), h: $('#quickBar').offsetHeight, out: g.flatMap(x => [...x.children]).some(b => { const r = b.getBoundingClientRect(), v = $('#vf').getBoundingClientRect(); return r.left < v.left || r.right > v.right; }) }; });
    let r = await row(); assert.deepEqual(r.groups.slice(0, 2), ['A B', '와이드 풀 샷 니 샷 미디엄 클로즈업'], w + ' 간편'); assert.equal(r.groups.length, 3); assert.ok(r.h < 40 && !r.out, w + ' 간편: ' + JSON.stringify(r));
    await p.click('#quickBar [data-qsize="CU"]'); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => autoSize(cur(), optics(cur()))), 'CU');
    await p.evaluate(() => $('#uiModeBtn').click()); await p.waitForTimeout(900); r = await row(); assert.equal(r.groups[1], 'WS FS MLS MS MCU CU', w + ' 프로'); assert.equal(r.groups.length, three ? 4 : 3, w + ' 프로: ' + r.groups); assert.ok(r.h < 40 && !r.out, w + ' 프로: ' + JSON.stringify(r)); assert.deepEqual(errs, []); }
});

test('in three views the picked thing\'s bar sits on the tall 3D view, not on the short floor plan being worked in', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(true);
  await p.evaluate(() => { setMode('top'); selObj = { id: 'SUBJ_A', kind: 'subj', k: 'A' }; syncBars(); renderAll(); }); await p.waitForTimeout(800);
  const r = await p.evaluate(() => { const b = $('#objBar').getBoundingClientRect(), f = i => document.querySelector(`.vpframe[data-vpi="${i}"]`).getBoundingClientRect(), in_ = (b, f) => b.left >= f.left && b.right <= f.right && b.top >= f.top && b.bottom <= f.bottom;
    return { shown: !$('#objBar').hidden && b.height > 0, on3d: in_(b, f(0)), onTop: in_(b, f(1)), act: VP.panes[VP.act].view }; });
  assert.equal(r.act, 'top'); assert.equal(r.shown, true); assert.equal(r.on3d, true, 'on the 3D view'); assert.equal(r.onTop, false);
  assert.deepEqual(errs, []);
});

test('the camera view names the rig and opens 장비 in the camera panel', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(true);
  const tag = '.vpframe .vpopt [data-vrig]'; await p.waitForTimeout(500);
  assert.equal(await shown(p, tag), true); assert.match(await p.locator(tag).textContent(), /^장비 · /);
  await p.click(tag); await p.waitForTimeout(400); assert.deepEqual(await p.evaluate(() => [pane, paneTabSel.cam]), ['cam', 'rig']);
  assert.deepEqual(errs, []);
});

test('촬영 순서: one line a shot, the current one marked, a press picks the shot, ↑ and ↓ on its handle move it', { timeout: 180_000 }, async () => {
  const { p, errs } = await start();
  await p.evaluate(() => { startSt.off = true; startSave(); startRender(); addShot(); addShot(); boardTab('order'); }); await p.waitForTimeout(500);
  const rows = () => p.evaluate(() => [...document.querySelectorAll('#orderList .orow')].map(r => [r.querySelector('.onum').textContent, r.querySelector('.ogo > span').textContent, r.classList.contains('on'), r.querySelector('.ogo').getAttribute('aria-current')]));
  assert.deepEqual(await rows(), [['1', 'S01', false, null], ['2', 'S02', false, null], ['3', 'S03', true, 'true']]);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#orderList .orow')].map(r => [getComputedStyle(r).borderLeftWidth, getComputedStyle(r.querySelector('.otag')).borderTopWidth])), [['0px', '0px'], ['0px', '0px'], ['0px', '0px']], 'no boxes');
  await p.locator('#orderList .ogo').nth(0).click(); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => state.shots.indexOf(cur())), 0); assert.deepEqual((await rows()).map(r => r[2]), [true, false, false]);
  await p.locator('#orderList .ogrip').nth(0).focus(); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(300);
  assert.deepEqual((await rows()).map(r => r[1]), ['S02', 'S01', 'S03']); assert.equal(await p.evaluate(() => document.activeElement.className + ' ' + document.activeElement.closest('.orow').dataset.id === 'ogrip ' + state.shots[0].id), true, 'the handle stays in hand');
  await p.keyboard.press('ArrowDown'); await p.waitForTimeout(300); assert.deepEqual((await rows()).map(r => r[1]), ['S02', 'S03', 'S01']);
  assert.equal(await p.evaluate(() => state.shots.indexOf(cur())), 0, 'the shot in hand is still the same');
  await p.evaluate(() => undo()); await p.waitForTimeout(300); assert.deepEqual((await rows()).map(r => r[1]), ['S02', 'S01', 'S03']);
  assert.deepEqual(errs, []);
});

test('numbers end at the right edge of their panel; the line of the depth of field has a thin mark at the focus and leaves its numbers free', { timeout: 180_000 }, async () => {
  for (const opts of [BIG, { device: 'iPhone 13' }]) {
    const { p, errs } = await start(true, opts);
    await p.evaluate(() => { startSt.off = true; startSave(); startRender(); openPane('cam'); paneTab('cam', 'shoot'); }); await p.waitForTimeout(700);
    const ends = sel => p.evaluate(sel => { const o = document.querySelector(sel).getBoundingClientRect(), c = document.querySelector(sel).closest('.csub').getBoundingClientRect(); return Math.round(c.right - o.right); }, sel);
    assert.ok(Math.abs(await ends('#fOut')) <= 1, 'the lens'); await p.evaluate(() => camValue('focus')); await p.waitForTimeout(500); assert.ok(Math.abs(await ends('#fdOut')) <= 1, 'the focus');
    const d = await p.evaluate(() => { const r = e => e.getBoundingClientRect(), b = document.querySelector('#dofbar'), f = r(b.querySelector('.fp')); return { w: f.width, over: [...b.querySelectorAll('.lab')].filter(l => { const q = document.createRange(); q.selectNodeContents(l); const t = q.getBoundingClientRect(); return t.left < f.right && t.right > f.left && t.top < f.bottom && t.bottom > f.top; }).length }; });
    assert.equal(d.w, 2); assert.equal(d.over, 0); assert.deepEqual(errs, []); }
});
