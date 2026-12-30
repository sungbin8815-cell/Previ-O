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
    await one('again', s => { s.cam.z = 2.5; }); moveMode(true); setKf('end'); cur().cam.z = 4; cur().cam.x = 2; changed(true, true); o.again2 = cur().move; pickMove('hand'); await wait(); o.hand = [cur().move, canon(() => cur().end.cam.x), kf]; cur().cam.x = 3; changed(true, true); o.hand2 = cur().move;
    $('#mvDel').click(); await wait(); o.gone = [cur().move, cur().end, moveOn]; undo(); await wait(); o.back = cur().move; return o; });
  assert.deepEqual(r, { at: ['end', 'static'], in: 'dollyin', out: 'dollyout', side: 'track', up: 'crane', down: 'craned', pan: 'pan', whip: 'whip', tilt: 'tilt', zoom: 'zoom', wide: 'zoomout', rack: 'rack', round: 'arc', none: 'static', noEnd: null, people: 'static', walks: -2,
    again: 'dollyin', again2: 'track', hand: ['hand', 2, 'end'], hand2: 'hand', gone: ['static', null, true], back: 'hand' }); assert.deepEqual(errs, []);
});

test('고른 무빙은 이름이 저절로 바뀌지 않고, 15가지 모두 고른 그대로다', { timeout: 180_000 }, async () => {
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
