const { test, after } = require('node:test'), assert = require('node:assert/strict'); const { open } = require('../lib/harness'); const { blank } = require('../lib/start');
const begin = async (o, pro) => { const r = await open(o); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { startSt.off = true; startSave(); startRender(); }); return r; };

test('무빙: 단추를 누르고 끝만 맞추면 이름이 정해진다', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin({ device: 'iPhone 13' }, true);
  const r = await p.evaluate(async () => { setMode('top'); const wait = () => new Promise(f => setTimeout(f, 40)), o = {}, was = JSON.stringify(cur()), one = async (n, f, prep) => { state.shots[0] = JSON.parse(was); renderAll(); const s = cur(); Object.assign(s.A, { x: 0, z: 0 }); s.B.on = true; Object.assign(s.B, { x: 1, z: 0 }); Object.assign(s.cam, { x: 0, y: 1.5, z: 4, pan: 180, tilt: 0, roll: 0 }); s.f = 35; s.afT = 'A'; if (prep) prep(s); changed(true, true); await wait();
      moveMode(true); await wait(); const at = [kf, cur().move]; f(cur()); changed(true, true); await wait(); o[n] = cur().move; o.at = at; moveMode(false); await wait(); };
    await one('in', s => { s.cam.z = 2.5; }); await one('out', s => { s.cam.z = 6; }); await one('side', s => { s.cam.x = 2; }); await one('up', s => { s.cam.y = 3; s.cam.tilt = -20; }); await one('down', s => { s.cam.y = 0.4; });
    await one('pan', s => { s.cam.pan = -160; }); await one('whip', s => { s.cam.pan = -90; }); await one('tilt', s => { s.cam.tilt = 20; }); await one('zoom', s => { s.f = 70; }); await one('wide', s => { s.f = 18; }); await one('rack', s => { s.afT = 'B'; });
    await one('round', s => { const a = 35 * Math.PI / 180; s.cam.x = Math.sin(a) * 4; s.cam.z = Math.cos(a) * 4; s.cam.pan = wrap180(180 + 35); });
    await one('none', () => {}); o.noEnd = cur().end;
    await one('people', s => { s.A.x = -2; }); o.walks = Math.round(cur().end.actors.A.x);
    // changed again: the name goes along; the way it is carried stays as it was picked, and so does the end set by hand
    await one('again', s => { s.cam.z = 2.5; }); moveMode(true); setKf('end'); cur().cam.z = 4; cur().cam.x = 2; changed(true, true); o.again2 = cur().move; cur().rig = 'hand'; changed(true, true); o.hand = [cur().move, shotRig(cur()).r.id]; o.said = promptVideo(canon(() => cur()), 0, 'en').split('\n').slice(0, 2).map(t => /handheld/i.test(t));
    $('#mvDel').click(); await wait(); o.gone = [cur().move, cur().end, moveOn]; undo(); await wait(); o.back = cur().move; return o; });
  assert.deepEqual(r, { at: ['end', 'static'], in: 'dollyin', out: 'dollyout', side: 'track', up: 'crane', down: 'craned', pan: 'pan', whip: 'whip', tilt: 'tilt', zoom: 'zoom', wide: 'zoomout', rack: 'rack', round: 'arc', none: 'static', noEnd: null, people: 'static', walks: -2,
    again: 'dollyin', again2: 'track', hand: ['track', 'hand'], said: [true, true], gone: ['static', null, true], back: 'track' }); assert.deepEqual(errs, []);
});

test('고른 무빙은 이름이 저절로 바뀌지 않고, 모두 고른 그대로다', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin({ device: 'iPhone 13' }, true);
  const r = await p.evaluate(async () => { setMode('top'); const bad = [], was = JSON.stringify(cur()); for (const m of MOVES) { state.shots[0] = JSON.parse(was); renderAll(); pickMove(m.k); await new Promise(f => setTimeout(f, 30)); cur().action = 'x'; changed(true, true); setF(50); changed(true, true); if (cur().move !== m.k) bad.push([m.k, cur().move]); } return bad; });
  assert.deepEqual(r, []); assert.deepEqual(errs, []);
});

test('휴대폰: 무빙은 패널 없이 그림 위 막대로, 눌리는 크기로, 아무것도 덮지 않고', { timeout: 180_000 }, async () => {
  for (const pro of [true, false]) { const { p, b, errs } = await begin({ device: 'iPhone 13' }, pro); await p.locator('#rail').getByRole('button', { name: '무빙', exact: true }).tap(); await p.waitForTimeout(500);
    for (const m of ['3d', 'mon', 'top']) { const r = await p.evaluate(async m => { setMode(m); await new Promise(f => setTimeout(f, 500)); const q = $('#kfBar').getBoundingClientRect(), hit = (a, b) => a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1;
        const small = [...document.querySelectorAll('#kfBar :is(button,select)')].filter(e => e.checkVisibility() && e.getBoundingClientRect().width > 1 && !e.matches('.ax-legacy')).filter(e => { const x = e.getBoundingClientRect(); return x.height < 43.5 || x.width < 40 || x.right > innerWidth + 0.5 || x.left < -0.5; }).map(e => e.textContent.trim().slice(0, 9));
        const over = ['#modeSeg', '.pip', '#planEye', '#viewBtns', '#stageInfo'].filter(s => { const e = document.querySelector(s); return e && e.checkVisibility() && e.getBoundingClientRect().height > 0 && hit(q, e.getBoundingClientRect()); }); return { pane, moveOn, kf, small, over }; }, m);
      assert.deepEqual(r, { pane: null, moveOn: true, kf: 'end', small: [], over: [] }, `${pro ? '프로' : '간편'} ${m}`); }
    assert.deepEqual(errs, []); await b.close(); }
});

test('예전에 핸드헬드·스테디캠으로 저장한 샷은 그 장비를 쓰는 샷으로 열린다', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin({ device: 'iPhone 13' }, true);
  const r = await p.evaluate(() => { setMode('top'); const a = JSON.parse(JSON.stringify(cur())), shot = (id, o, end) => { const s = { ...JSON.parse(JSON.stringify(a)), id, ...o }; s.end = end ? endFrom(s) : null; if (end) end(s.end.cam); return s; };
    state.shots = [shot('o1', { move: 'hand', rig: 'auto' }), shot('o2', { move: 'steadi', rig: 'auto' }, c => { c.x += 2; }), shot('o3', { move: 'hand', rig: 'shoulder' }), shot('o4', { move: 'pan', rig: 'auto' }, c => { c.pan += 30; })]; normalizeState(); renderAll();
    return { shots: state.shots.map(s => [s.move, s.rig]), list: MOVES.map(m => m.k).filter(v => /hand|steadi/.test(v)) }; });
  assert.deepEqual(r.shots.map(s => s[1]), ['hand', 'steadi', 'shoulder', 'auto']); assert.equal(r.shots[0][0], 'static'); assert.ok(['track', 'dollyin', 'dollyout'].includes(r.shots[1][0]), r.shots[1][0]); assert.equal(r.shots[3][0], 'pan'); assert.deepEqual(r.list, []); assert.deepEqual(errs, []);
});

test('아크: 끌고 돌아간 만큼 이어서 세어 180도를 넘고, 한 바퀴는 360도로 맞는다', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin({ device: 'iPhone 13' }, true);
  const r = await p.evaluate(async () => { setMode('top'); const o = {}, was = JSON.stringify(cur()), wait = () => new Promise(f => setTimeout(f, 40)), name = () => [$('#mvName').textContent, $('#mvTurn').hidden ? '' : $('#mvTurnOut').textContent];
    const round = async (deg, rad = () => 4) => { moveMode(false); state.shots[0] = JSON.parse(was); renderAll(); const s = cur(); Object.assign(s.A, { x: 1, z: 0.5 }); s.B.on = false; s.afT = 'A'; Object.assign(s.cam, { x: 1, y: 1.5, z: 4.5, pan: 180, tilt: 0, roll: 0 }); changed(true, true); await wait(); moveMode(true); await wait();
      const n = Math.ceil(Math.abs(deg) / 12); for (let i = 1; i <= n; i++) { const t = deg * i / n, a = t * Math.PI / 180, r = rad(t), c = cur().cam; c.x = 1 + Math.sin(a) * r; c.z = 0.5 + Math.cos(a) * r; c.pan = wrap180(180 + t); changed(false); } changed(true, true); await wait(); };
    const path = () => canon(() => { const s = cur(), P = s.A; let sum = 0, last = null, off = 0; for (let i = 0; i <= 90; i++) { const c = shotAt(s, i / 90).cam, a = Math.atan2(c.x - P.x, c.z - P.z) * 180 / Math.PI; if (last !== null) sum += wrap180(a - last); last = a; off = Math.max(off, Math.abs(wrap180(a + 180 - c.pan))); } return [Math.round(sum), off < 2]; });
    for (const d of [90, 180, 270, -270, 352]) { await round(d); o[d] = [cur().move, ...name(), ...path()]; }
    await round(200, t => 4 - t / 200); o.uneven = [cur().move, ...name()];
    // the numbers, saving and opening, one step back
    await round(90); $('#mvTurnP').click(); await wait(); o.step = name(); setTurn(360); await wait(); o.full = [...name(), ...path()]; kfReset(); const kept = JSON.stringify(state); state = JSON.parse(kept); normalizeState(); renderAll(); o.opened = [cur().move, ...path(), endDiffers(cur())]; changed(true, true); await wait(); o.still = [cur().move, ...path()];
    o.words = /360°/.test(promptVideo(cur(), 0, 'ko')) && /orbiting 360°/.test(promptVideo(cur(), 0, 'en')); o.plan = moveName(cur());
    // past half a turn and back again
    await round(200); const s = cur(); for (let t = 190; t >= 60; t -= 10) { const a = t * Math.PI / 180; s.cam.x = 1 + Math.sin(a) * 4; s.cam.z = 0.5 + Math.cos(a) * 4; s.cam.pan = wrap180(180 + t); changed(false); } changed(true, true); await wait(); o.back = [...name(), s.end.turn === undefined]; return o; });
  assert.deepEqual(r, { 90: ['arc', '우 아크', '90°', 90, true], 180: ['arc', '우 아크', '180°', 180, true], 270: ['arc', '우 아크', '270°', 270, true], '-270': ['arc', '좌 아크', '270°', -270, true], 352: ['arc', '우 아크', '360°', 360, true], uneven: ['arc', '우 아크', '200°'],
    step: ['우 아크', '105°'], full: ['우 아크', '360°', 360, true], opened: ['arc', 360, true, true], still: ['arc', 360, true], words: true, plan: '우 아크 360°', back: ['우 아크', '60°', true] });
  await p.evaluate(() => { if (!moveOn) moveMode(true); setTurn(90); }); await p.waitForTimeout(300);
  await p.evaluate(() => $('#mvTurnOut').click()); const box = p.locator('#mvTurn .c2edit'); await box.fill('300'); await box.press('Enter'); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => $('#mvTurnOut').textContent), '300°', 'the angle can be typed'); assert.deepEqual(errs, []);
});
