// ⑩ 전체 확인: the original PHASE 7 list, each item walked through the way a person would do it.
// The "existing project" is a real one: tests/e2e/fixtures was made with the app before the redesign (8e0fef0, 2026-11-23).
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');
const FIX = path.resolve(__dirname, '../fixtures');
const OLD_FILE = path.join(FIX, 'pre-redesign.previo'), OLD_STORE = JSON.parse(fs.readFileSync(path.join(FIX, 'pre-redesign-storage.json'), 'utf8'));
const BIG = { viewport: { width: 1440, height: 900 } };
const go = async (opts = BIG) => { const r = await open(opts); after(() => r.b.close()); return r; };
const hideCoach = p => p.evaluate(() => { const c = document.getElementById('coach'); if (c) c.hidden = true; });
const start = async (pro = true, opts = BIG) => { const r = await go(opts); await blank(r.p, pro); await hideCoach(r.p); await r.p.waitForTimeout(300); return r; };
// a slider moved with the keyboard, on the Astryx slider drawn in its place when there is one
const nudge = async (p, sel, key, n = 1) => { const h = await p.evaluateHandle(sel => { const el = document.querySelector(sel), reg = window.PREVIO_UI && PREVIO_UI.reg;
  return (reg && reg.has(el) && reg.get(el).host.querySelector('[role=slider], input')) || el; }, sel);
  await h.asElement().focus(); for (let i = 0; i < n; i++) await p.keyboard.press(key); await p.waitForTimeout(250); };
const shot = (p, i) => p.evaluate(i => JSON.parse(JSON.stringify(i == null ? cur() : state.shots[i])), i);
const noOverflow = p => p.evaluate(() => document.scrollingElement.scrollWidth <= innerWidth + 1);
const shown = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
  return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && r.right > 0 && r.bottom > 0 && r.left < innerWidth && r.top < innerHeight; }, sel);
// what the old project held when it was made (see the fixture script notes in fixtures/README.md)
const oldOk = async p => {
  const s = await p.evaluate(() => ({ title: state.title, n: state.shots.length, aspect: state.aspect, schema: state.schema, s1: state.shots[1], props: state.set.props.map(x => x.id), hour: state.set.sun.hour }));
  assert.equal(s.title, '옛 카페 씬'); assert.equal(s.n, 6); assert.equal(s.aspect, '2.39:1'); assert.equal(s.schema, await p.evaluate(() => SCHEMA));
  assert.equal(s.s1.f, 85); assert.equal(s.s1.N, 1.4); assert.equal(s.s1.afT, 'B'); assert.equal(s.s1.dialogue, '“안녕, 오랜만이야.”'); assert.equal(s.s1.action, '옛 버전에서 쓴 액션');
  assert.ok(s.s1.lights.some(l => l.id === 'Lx'), 'the light added in the old version'); assert.ok(s.props.includes('Px'), 'the table added in the old version'); assert.equal(s.hour, 18.2);
};

// ---- 1. 기존 프로젝트 불러오기 ----
test('1a. a project file from before the redesign opens with everything in it', { timeout: 240_000 }, async () => {
  const { p, errs } = await go();
  await p.setInputFiles('#fileIn', OLD_FILE); await p.waitForTimeout(2500); await hideCoach(p);
  await oldOk(p);
  await p.evaluate(() => select(1)); await p.waitForTimeout(500);
  assert.match(await p.evaluate(() => $('#fOut').textContent), /85/);
  await p.evaluate(() => $('#boardBtn').click()); await p.waitForTimeout(800);
  assert.equal(await p.evaluate(() => $('#board .brow[data-i="1"] textarea[data-bf="dialogue"]').value), '“안녕, 오랜만이야.”');
  await p.screenshot({ path: path.join(OUT, 'p7-old-file-board.png') });
  assert.deepEqual(errs, []);
});

test('1b. a project saved in this browser by the old version is on Home and opens', { timeout: 240_000 }, async () => {
  const { p, errs } = await go();
  // what the old app left in this browser: its IndexedDB records and its settings
  await p.evaluate(async st => { Object.entries(st.localStorage).forEach(([k, v]) => localStorage.setItem(k, v));
    const db = await new Promise(res => { const rq = indexedDB.open('frameconti', 1); rq.onupgradeneeded = () => rq.result.createObjectStore('kv'); rq.onsuccess = () => res(rq.result); });
    await new Promise(res => { const t = db.transaction('kv', 'readwrite'), o = t.objectStore('kv'); o.clear(); Object.entries(st.idb).forEach(([k, v]) => o.put(v, k)); t.oncomplete = res; }); db.close(); }, OLD_STORE);
  await p.reload(); await p.waitForTimeout(2500);
  assert.match(await p.evaluate(() => $('#mcRecent').textContent), /옛 카페 씬/);
  await p.screenshot({ path: path.join(OUT, 'p7-old-home.png') });
  await p.click('#mcRecent .hm-prow:first-child [data-open]'); await p.waitForTimeout(2500); await hideCoach(p);
  await oldOk(p);
  assert.equal(await p.evaluate(() => location.hash), '#/p/' + OLD_STORE.projId);
  assert.deepEqual(errs, []);
});

// ---- 2. 저장 및 재접속 ----
test('2. changes are saved and come back after closing and reopening', { timeout: 240_000 }, async () => {
  const { p, errs } = await start();
  await p.click('#addBtn'); await p.waitForTimeout(400);
  await p.evaluate(() => { cur().action = '저장 확인용 액션'; save(); }); // typed text goes through save() like every edit
  await nudge(p, '#fRange', 'PageUp', 2);
  const before = await p.evaluate(() => ({ id: projId, n: state.shots.length, f: cur().f, sel: state.sel }));
  await p.waitForTimeout(800); const hash = await p.evaluate(() => location.hash);
  assert.equal(hash, '#/p/' + before.id);
  await p.reload(); await p.waitForTimeout(2500); await hideCoach(p);
  assert.deepEqual(await p.evaluate(() => ({ id: projId, n: state.shots.length, f: state.shots[1].f })), { id: before.id, n: before.n, f: before.f });
  assert.equal(await p.evaluate(() => state.shots[1].action), '저장 확인용 액션');
  // from Home as well: the recent list opens the same project
  await p.goto(p.url().split('#')[0]); await p.waitForTimeout(2500);
  await p.click('#mcRecent .hm-prow:first-child [data-open]'); await p.waitForTimeout(2000);
  assert.equal(await p.evaluate(() => projId), before.id); assert.equal(await p.evaluate(() => state.shots.length), before.n);
  assert.deepEqual(errs, []);
});

// ---- 3–7. 카메라 · 렌즈 · 초점 · 조명 · 세트 ----
test('3. the camera moves by dragging the camera pane, by a palette tool, and undo puts it back', { timeout: 240_000 }, async () => {
  const { p, errs } = await start();
  const s0 = await shot(p), c0 = s0.cam, v = await p.locator('#view').boundingBox();
  await p.mouse.move(v.x + v.width / 2, v.y + v.height / 2); await p.mouse.down(); await p.mouse.move(v.x + v.width / 2 + 70, v.y + v.height / 2 - 30, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(400);
  const c1 = (await shot(p)).cam; assert.ok(c1.pan !== c0.pan || c1.tilt !== c0.tilt, 'dragging the camera picture turns the camera');
  await p.click('#palette [data-group="camera"] [data-tool="wider"]'); await p.waitForTimeout(400);
  assert.ok((await shot(p)).f < s0.f, 'the palette wider tool takes a wider lens');
  await p.keyboard.press('Control+z'); await p.waitForTimeout(300); await p.keyboard.press('Control+z'); await p.waitForTimeout(400);
  assert.equal((await shot(p)).f, s0.f);
  const c3 = (await shot(p)).cam; assert.ok(Math.abs(c3.pan - c0.pan) < 1e-6 && Math.abs(c3.x - c0.x) < 1e-6 && Math.abs(c3.z - c0.z) < 1e-6, JSON.stringify({ c0, c3 }));
  assert.deepEqual(errs, []);
});

test('4. the lens changes from the panel and the picture follows', { timeout: 240_000 }, async () => {
  const { p, errs } = await start();
  const f0 = (await shot(p)).f, fov0 = await p.evaluate(() => optics(cur()).hfov);
  await nudge(p, '#fRange', 'PageUp', 3); const f1 = (await shot(p)).f;
  assert.ok(f1 > f0, `${f0} → ${f1}`);
  assert.ok(await p.evaluate(() => optics(cur()).hfov) < fov0, 'a longer lens sees less');
  assert.match(await p.evaluate(() => $('#fOut').textContent), new RegExp(String(Math.round(f1))));
  // the simple-mode presets too
  await p.evaluate(() => setUiMode('simple')); await p.waitForTimeout(500);
  const pre = await p.evaluate(() => [...document.querySelectorAll('#fPresets button')].map(b => b.textContent));
  assert.ok(pre.length >= 3, pre.join());
  await p.click('#fPresets button:first-child'); await p.waitForTimeout(400);
  assert.ok((await shot(p)).f < f1); assert.deepEqual(errs, []);
});

test('5. focus: target, manual ring, and the distance in the panel', { timeout: 240_000 }, async () => {
  const { p, errs } = await start();
  await p.click('#drawer .psh[data-sec="cam:focus"]').catch(() => {}); await p.waitForTimeout(300);
  await p.evaluate(() => { const h = document.querySelector('#drawer .psh[data-sec="cam:focus"]'); if (h && h.getAttribute('aria-expanded') === 'false') h.click(); }); await p.waitForTimeout(300);
  await p.click('#focusSeg [data-fo="M"]'); await p.waitForTimeout(300);
  assert.equal((await shot(p)).focus, 'M');
  const d0 = await p.evaluate(() => focusDist(cur())); await nudge(p, '#fdRange', 'PageUp', 3);
  const d1 = await p.evaluate(() => focusDist(cur())); assert.notEqual(d1, d0);
  assert.match(await p.evaluate(() => $('#fdOut').textContent), /\d/);
  await p.click('#focusSeg [data-fo="AF"]'); await p.waitForTimeout(300); await p.click('#afSeg [data-af="A"]'); await p.waitForTimeout(300);
  const s = await shot(p); assert.equal(s.focus, 'AF'); assert.equal(s.afT, 'A');
  await p.screenshot({ path: path.join(OUT, 'p7-focus.png') }); assert.deepEqual(errs, []);
});

test('6. lights: add one from the palette, dim it, change the time of day', { timeout: 240_000 }, async () => {
  const { p, errs } = await start();
  const n0 = (await shot(p)).lights.length;
  await p.click('#palette [data-group="add"] [data-tool="lightAdd"]'); await p.waitForTimeout(500);
  const btn = await p.evaluate(() => { const b = [...document.querySelectorAll('#fxAdd button, #fxSimple button')].find(x => x.offsetParent || x.closest('.ax-host') || true); return b ? null : 'none'; });
  assert.equal(btn, null, 'the add list has fixtures');
  await p.evaluate(() => { const b = document.querySelector('#fxAdd [data-fx], #fxAdd button'); b.click(); }); await p.waitForTimeout(600);
  // placing: the next click in the 3D pane sets it down; if the app placed it at once this click just selects
  const w = await p.locator('#world').boundingBox(); await p.mouse.click(w.x + w.width * 0.4, w.y + w.height * 0.6); await p.waitForTimeout(600);
  const s1 = await shot(p); assert.equal(s1.lights.length, n0 + 1, 'one light more');
  const id = s1.lights[s1.lights.length - 1].id;
  await p.evaluate(id => { selObj = { kind: 'light', id }; openPane('light'); paneTab('light', 'placed'); if (typeof editLight === 'function') editLight(id); renderAll(); }, id).catch(() => {});
  await p.waitForTimeout(500);
  const dimSel = '#lightEdit [data-k="dim"]';
  if (await p.evaluate(s => !!document.querySelector(s), dimSel)) {
    const dm0 = (await shot(p)).lights.find(l => l.id === id).dim; await nudge(p, dimSel, 'ArrowLeft', 5);
    assert.notEqual((await shot(p)).lights.find(l => l.id === id).dim, dm0, 'dimmer moves');
  }
  const h0 = await p.evaluate(() => state.set.sun.hour);
  await p.evaluate(() => { openPane('light'); paneTab('light', 'sky'); }); await p.waitForTimeout(300);
  const tods = await p.evaluate(() => [...document.querySelectorAll('#todSeg [data-tod]')].map(b => b.dataset.tod));
  const pick = tods.find(k => k !== tods[0]) || tods[0]; await p.click(`#todSeg [data-tod="${pick}"]`); await p.waitForTimeout(400);
  const t2 = await p.evaluate(() => ({ hour: state.set.sun.hour, on: state.set.sun.on, env: state.set.env }));
  assert.ok(t2.hour !== h0 || t2.on, JSON.stringify(t2));
  await p.screenshot({ path: path.join(OUT, 'p7-light.png') }); assert.deepEqual(errs, []);
});

test('7. the set: room size, background and a piece of furniture', { timeout: 240_000 }, async () => {
  const { p, errs } = await start();
  await p.click('#inspTabs [data-insp="scene"]'); await p.waitForTimeout(400);
  await p.evaluate(() => { const h = document.querySelector('#drawer .psh[data-sec="set:room"]'); if (h && h.getAttribute('aria-expanded') === 'false') h.click(); }); await p.waitForTimeout(300);
  await p.click('#roomSeg [data-py="10"]'); await p.waitForTimeout(600);
  const room = await p.evaluate(() => state.set.room); assert.ok(room && room.w > 0 && room.d > 0, JSON.stringify(room));
  await p.click('#roomSeg [data-py="0"]'); await p.waitForTimeout(400); await p.click('#bgSeg [data-bg="forest"]'); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => state.set.bg), 'forest');
  const n0 = await p.evaluate(() => state.set.props.length);
  await p.evaluate(() => { openPane('set'); paneTab('set', 'add'); }); await p.waitForTimeout(300);
  await p.evaluate(() => { const b = document.querySelector('.pane[data-pane="set"] .ptab[data-tab="add"] [data-prop], .pane[data-pane="set"] .ptab[data-tab="add"] button'); b.click(); }); await p.waitForTimeout(500);
  const w = await p.locator('#world').boundingBox(); await p.mouse.click(w.x + w.width * 0.55, w.y + w.height * 0.65); await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => state.set.props.length), n0 + 1, 'one piece more');
  await p.screenshot({ path: path.join(OUT, 'p7-set.png') }); assert.deepEqual(errs, []);
});

// ---- 8. 스토리보드 및 샷 관리 ----
test('8. shots: add, duplicate, delete with undo, reorder on the board, open from the board', { timeout: 240_000 }, async () => {
  const { p, errs } = await start();
  await p.click('#addBtn'); await p.waitForTimeout(300); await p.click('#addBtn'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => state.shots.length), 3);
  await p.click('#dupBtn'); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => state.shots.length), 4);
  const ids = await p.evaluate(() => state.shots.map(s => s.id));
  await p.click('#delBtn'); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => state.shots.length), 3);
  await p.keyboard.press('Control+z'); await p.waitForTimeout(400); assert.deepEqual(await p.evaluate(() => state.shots.map(s => s.id)), ids);
  await p.click('#boardBtn'); await p.waitForTimeout(800);
  assert.equal(await p.evaluate(() => document.querySelectorAll('#board .brow').length), 4);
  await p.click('#board .brow[data-i="1"] .bmv[data-mv="-1"]'); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => state.shots[0].id), ids[1]);
  await p.click('#board .brow[data-i="0"] textarea[data-bf="action"]'); await p.keyboard.type('보드에서 쓴 액션'); await p.waitForTimeout(400);
  await p.click('#bAdd'); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => document.querySelectorAll('#board .brow').length), 5);
  await p.screenshot({ path: path.join(OUT, 'p7-board.png') });
  await p.click('#board .brow[data-i="0"] .bpic'); await p.waitForTimeout(600);
  assert.deepEqual(await p.evaluate(() => ({ view, sel: state.sel, act: state.shots[0].action })), { view: 'edit', sel: 0, act: '보드에서 쓴 액션' });
  assert.deepEqual(errs, []);
});

// ---- 9. Single / Three View ----
test('9. one view and three views switch both ways and keep working', { timeout: 240_000 }, async () => {
  const { p, errs } = await start();
  const vis = () => p.evaluate(() => [...document.querySelectorAll('.vpframe')].filter(f => f.getBoundingClientRect().width > 0 && getComputedStyle(f).display !== 'none').length);
  assert.equal(await p.evaluate(() => vpLay), '3'); assert.equal(await p.evaluate(() => VP.panes.map(q => q.view).join()), '3d,top,cam');
  await p.screenshot({ path: path.join(OUT, 'p7-three.png') });
  await p.click('#vpLay [data-vp="1"]'); await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => vpLay), '1'); assert.ok(await vis() <= 1);
  assert.ok(await shown(p, '#world') || await shown(p, '#view'), 'one picture on screen');
  for (const k of ['c', 't', '3']) { await p.mouse.click(700, 400); await p.keyboard.press(k); await p.waitForTimeout(300); }
  await p.screenshot({ path: path.join(OUT, 'p7-one.png') });
  await p.click('#vpLay [data-vp="3"]'); await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => vpLay), '3'); assert.equal(await vis(), 3); assert.equal(await p.evaluate(() => VP.panes.map(q => q.view).join()), '3d,top,cam');
  assert.ok(await shown(p, '#view') && await shown(p, '#world'));
  await p.reload(); await p.waitForTimeout(2500); assert.equal(await p.evaluate(() => vpLay), '3', 'the choice is remembered');
  assert.deepEqual(errs, []);
});

// ---- 10. PC / 모바일 반응형 ----
const SIZES = [
  ['pc-1920', { viewport: { width: 1920, height: 1080 } }], ['pc-1440', BIG], ['pc-1280', { viewport: { width: 1280, height: 720 } }],
  ['tablet-land', { viewport: { width: 1024, height: 768 }, hasTouch: true }], ['tablet-port', { viewport: { width: 820, height: 1180 }, isMobile: true, hasTouch: true }],
  ['phone-small', { viewport: { width: 375, height: 667 }, isMobile: true, hasTouch: true }], ['phone-port', { device: 'iPhone 13' }], ['phone-land', { device: 'iPhone 13 landscape' }],
  ['phone-large', { viewport: { width: 430, height: 932 }, isMobile: true, hasTouch: true }]];
for (const [name, opts] of SIZES) test(`10. ${name}: home and editor fit the screen and work`, { timeout: 240_000 }, async () => {
  const { p, errs } = await go(opts);
  // phones held upright first ask to turn; the 'use it upright' answer is remembered, as a person would press it once
  if ((opts.viewport || {}).height > (opts.viewport || {}).width || opts.device === 'iPhone 13') { await p.evaluate(() => localStorage.setItem('framecontis.portok', '1')); await p.reload(); await p.waitForTimeout(2000); }
  assert.ok(await noOverflow(p), 'home: no sideways scroll'); await p.screenshot({ path: path.join(OUT, `p7-${name}-home.png`) });
  await blank(p, true); await hideCoach(p); await p.waitForTimeout(600);
  assert.ok(await noOverflow(p), 'editor: no sideways scroll');
  assert.ok(await shown(p, '#stage'), 'the stage is on screen');
  assert.ok(await shown(p, '#view') || await shown(p, '#world'), 'a picture is on screen');
  // a shot can be added and the picture still draws
  const n0 = await p.evaluate(() => state.shots.length);
  await p.evaluate(() => $('#addBtn').click()); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => state.shots.length), n0 + 1);
  await p.screenshot({ path: path.join(OUT, `p7-${name}-edit.png`) });
  // the storyboard fits too
  await p.evaluate(() => $('#boardBtn').click()); await p.waitForTimeout(800);
  assert.ok(await noOverflow(p), 'board: no sideways scroll'); assert.ok(await shown(p, '#board .brow'), 'a board row is on screen');
  await p.screenshot({ path: path.join(OUT, `p7-${name}-board.png`) });
  assert.deepEqual(errs, []);
});
