const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');
const start = async opts => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, true); await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; }); await r.p.waitForTimeout(400); return r; };
const setup = p => p.evaluate(() => { const s = cur(); s.A.x = 0; s.A.z = 0; s.A.face = 0; s.B.on = true; s.B.x = 0.9; s.B.z = 0.2; s.B.face = 0; setMode('3d');
  viewer.az = 15; viewer.el = 6; viewer.dist = 4; viewer.tx = 0.4; viewer.tz = 0; viewer.ty = 1; renderAll(); });

test('인물 → 동작: the tool picks a person, a part and turns its joints on sliders', { timeout: 180_000 }, async () => {
  const { p, errs } = await start({ viewport: { width: 1280, height: 860 } });
  await setup(p); await p.click('#rail button[data-pane="person"]'); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#drawer .psh')].filter(h => h.getBoundingClientRect().height > 0).map(h => h.textContent.trim())), ['인물', '동작'], '인물 holds the cast and 동작');
  if (await p.evaluate(() => $('#drawer .psh[data-sec="person:pose"]').getAttribute('aria-expanded') !== 'true')) await p.click('#drawer .psh[data-sec="person:pose"]'); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => $('#poseBody').getBoundingClientRect().height > 100), '동작 opens');
  await p.evaluate(() => document.querySelector('#poseBody [data-pk="B"]').click()); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => pane), 'person', 'picking a person keeps the panel');
  assert.equal(await p.evaluate(() => document.querySelectorAll('#poseBody .jdot').length), 0, 'the joints are off until asked for'); await p.evaluate(() => $('[data-jsw]').click()); await p.waitForTimeout(200);
  // every part on the body map, then the left leg on its rings
  assert.equal(await p.evaluate(() => document.querySelectorAll('#poseBody .jdot').length), 6);
  await p.evaluate(() => document.querySelector('#poseBody .jdot[data-part="lR"]').click()); await p.waitForTimeout(200);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#poseBody input[data-jk]')].map(e => e.getAttribute('aria-label'))), ['왼다리 앞뒤로 들기', '왼다리 무릎 굽히기', '왼다리 옆으로 벌리기']);
  const y0 = await p.evaluate(() => skeleton('B', cur().B).J.knR[1]), was = await p.evaluate(() => limbNow(cur().B, 'lR')); // the slider starts from the leg as it stands: the joints that are not touched stay where they are
  await p.evaluate(() => { const el = document.querySelector('#poseBody input[data-jk="0"]'); el.value = 80; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); });
  await p.waitForTimeout(300);
  const lR = await p.evaluate(() => cur().B.rig.lR); assert.equal(lR[0], 80); assert.deepEqual(lR.slice(1), was.slice(1).map(Math.round), 'the other joints of the leg stay'); assert.ok(lR.slice(1).every(v => Math.abs(v) < 15), 'a leg that stands is nearly straight');
  assert.ok(await p.evaluate(() => skeleton('B', cur().B).J.knR[1]) > y0 + 0.2, 'the knee comes up');
  // the upper body bends and the head follows the rings too
  await p.evaluate(() => document.querySelector('#poseBody .jdot[data-part="torso"]').click()); await p.waitForTimeout(200);
  await p.evaluate(() => { const el = document.querySelector('#poseBody input[data-jk="1"]'); el.value = 40; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); });
  await p.waitForTimeout(300); assert.equal(await p.evaluate(() => cur().B.rig.lb), 40);
  // a new pose keeps the head and body but drops the limbs; 모든 관절 되돌리기 clears the rest
  await p.evaluate(() => { const b = document.querySelector('#poseBody [data-ppose="walk"]'); b.click(); }); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [cur().B.pose, cur().B.rig.lR, cur().B.rig.lb]), ['walk', undefined, 40]);
  await p.evaluate(() => document.querySelector('#poseBody [data-pexpr="sad"]').click()); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => cur().B.expr), 'sad');
  await p.evaluate(() => document.querySelector('#poseBody [data-pclearall]').click()); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => cur().B.rig), undefined);
  assert.equal(await p.evaluate(() => document.querySelectorAll('#poseBody .ax-ring').length), 0, 'plain sliders, not lens rings');
  await p.screenshot({ path: path.join(OUT, 'pose-panel.png') }); assert.deepEqual(errs, []);
});

test('인물 동작: dragging a hand dot in 3D pulls the hand to the pointer', { timeout: 180_000 }, async () => {
  const { p, errs } = await start({ viewport: { width: 1280, height: 860 } });
  await setup(p); await p.evaluate(() => { selObj = { id: 'SUBJ_B', kind: 'subj', k: 'B' }; openPane('person'); paneTab('person', 'pose'); $('[data-jsw]').click(); renderAll(); }); await p.waitForTimeout(500);
  const h = await p.evaluate(() => { const x = worldHandles.find(q => q.t === 'joint' && q.k === 'B' && q.part === 'aR'); const r = $('#world').getBoundingClientRect(); return x && { x: x.p.x + r.left, y: x.p.y + r.top }; });
  assert.ok(h, 'the hand has a dot');
  await p.mouse.move(h.x, h.y); await p.mouse.down(); for (let i = 1; i <= 10; i++) await p.mouse.move(h.x + i * 3, h.y - i * 12); await p.mouse.up(); await p.waitForTimeout(400);
  const r = await p.evaluate(() => cur().B.rig && cur().B.rig.aR);
  assert.ok(Array.isArray(r) && r[0] > 40, 'the arm is raised: ' + JSON.stringify(r));
  assert.equal(await p.evaluate(() => posePart), 'aR', 'the dragged part is the picked one');
  // the hand lands where the pointer let go
  const miss = await p.evaluate(([x, y]) => { const o = cur().B, w = jointWorld(o, skeleton('B', o).J.haR), q = projW(worldV, w), r = $('#world').getBoundingClientRect(); return Math.hypot(q.x + r.left - x, q.y + r.top - y); }, [h.x + 30, h.y - 120]);
  assert.ok(miss < 12, 'hand within 12px of the pointer: ' + miss.toFixed(1));
  assert.deepEqual(errs, []);
});

test('인물 동작 on an upright phone: a tab in the bottom bar and the small panel', { timeout: 180_000 }, async () => {
  const { p, errs } = await start({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await setup(p); await p.evaluate(() => { openPane('person'); paneTab('person', 'pose'); }); await p.waitForTimeout(500);
  const bar = await p.evaluate(() => { const b = document.querySelector('#rail button[data-pane="person"]').getBoundingClientRect(); return { y: b.top, w: b.width, vis: b.width > 0 && b.bottom <= innerHeight }; });
  assert.ok(bar.vis && bar.y > 700, 'the tab sits in the bottom bar: ' + JSON.stringify(bar));
  await p.locator('[data-dkb="관절"]').click(); await p.waitForTimeout(300); // one value at a time on a phone (app/deck.js)
  const d = await p.evaluate(() => { const r = $('#drawer').getBoundingClientRect(); return { top: r.top, w: r.width, sw: $('#drawer').scrollWidth > $('#drawer').clientWidth + 1 }; });
  assert.ok(d.top > 844 / 3, 'the panel leaves the picture on screen: ' + d.top);
  assert.equal(await p.evaluate(() => [...document.querySelectorAll('#drawer *')].some(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX === 'auto' && e.closest('.jgrid'))), false, 'no sideways scroll in the joints');
  assert.ok(await p.evaluate(() => { const m = document.querySelector('#poseBody .bodymap').getBoundingClientRect(); return m.width > 60 && m.right <= innerWidth; }), 'the body map fits');
  await p.screenshot({ path: path.join(OUT, 'pose-phone.png') }); assert.deepEqual(errs, []);
});

test('upright phone: the bottom bar is the five panels, 보드 is on the top bar, the shot menu keeps the shot actions', { timeout: 180_000 }, async () => {
  const { p, errs } = await start({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const vis = sel => p.evaluate(sel => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 0 ? Math.round(r.top) : null; }, sel);
  // the shot ⋯ menu holds what is done to a shot (대본→컷 among them); 샷 settings are the bottom tab, 보드 the top bar
  await p.evaluate(() => $('#shotMore').click()); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#shotMenu button')].filter(x => x.getClientRects().length).map(x => x.textContent.trim())), ['이 샷 복제', '대본으로 컷 만들기', '이 샷 삭제']); assert.ok(await p.getByRole('button', { name: /전체 재생/ }).first().isVisible(), 'playing stands on the row itself');
  await p.keyboard.press('Escape'); await p.evaluate(() => openPane(null)); await p.waitForTimeout(300);
  const bottom = await p.evaluate(() => [...document.querySelectorAll('#rail .ax-host, #rail > button')].filter(e => e.getBoundingClientRect().width > 0).map(e => e.textContent.trim().replace(/\s+/g, '')));
  const tabs = await p.evaluate(() => [...document.querySelectorAll('#rail .ax-host button')].filter(e => e.getBoundingClientRect().width > 0).map(e => e.innerText.trim().replace(/\s*[A-Z]$/, '')));
  assert.deepEqual(tabs, ['카메라', '조명', '세트', '인물', '무빙'], bottom.join());
  await p.locator('#rail .ax-host:has(+ [data-pane="shot"]) button').click(); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => moveOn), true);
  assert.ok(await vis('.ax-host[data-for="topBoard"] button') !== null, '보드 on the top bar');
  await p.evaluate(() => $('#topBoard').click()); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => view), 'board');
  await p.screenshot({ path: path.join(OUT, 'phone-topbar.png') }); assert.deepEqual(errs, []);
});

test('a move ends in a pose, and ＋샷 picks up where the last shot ended', { timeout: 180_000 }, async () => {
  const { p, errs } = await start({ viewport: { width: 1280, height: 860 } });
  await setup(p);
  const r = await p.evaluate(() => { const s = cur(); s.A.pose = 'stand'; s.end = endFrom(s); Object.assign(s.end.actors.A, { x: 2, z: 1, face: 90, pose: 'sit' }); s.end.cam.x += 1; changed(true);
    const mid = shotAt(s, 0.5).A.pose, last = shotAt(s, 1).A.pose, moves = endDiffers(s); addShot(); const n = cur();
    return { mid, last, moves, a: [n.A.x, n.A.z, n.A.face, n.A.pose], cam: n.cam.x === s.end.cam.x, end: n.end, prev: state.shots[state.sel - 1].A.pose }; });
  assert.equal(r.mid, 'walk', 'walks in between'); assert.equal(r.last, 'sit', 'ends sitting'); assert.equal(r.moves, true);
  assert.deepEqual(r.a, [2, 1, 90, 'sit'], 'the new shot starts where A ended'); assert.equal(r.cam, true); assert.equal(r.end, null); assert.equal(r.prev, 'stand', 'the last shot keeps its start');
  assert.deepEqual(errs, []);
});
