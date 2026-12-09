const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');

// a phone with a camera (a moving test picture), a GPS fix and a compass, all faked in the page
const fake = (p, lat, lon) => p.evaluate(([lat, lon]) => {
  const cv = document.createElement('canvas'); cv.width = 480; cv.height = 640; const c = cv.getContext('2d'); let n = 0;
  setInterval(() => { c.fillStyle = '#3a6'; c.fillRect(0, 0, 480, 640); c.fillStyle = '#fff'; c.fillRect((n++ * 7) % 480, 300, 40, 40); }, 50);
  navigator.mediaDevices.getUserMedia = async () => cv.captureStream(20);
  navigator.geolocation.getCurrentPosition = ok => setTimeout(() => ok({ coords: { latitude: lat, longitude: lon, accuracy: 12 } }), 50);
  window.faceTo = (yaw, pitch) => { // back camera toward a bearing and height: phone upright (beta 90 - pitch), turned by alpha = -yaw
    window.dispatchEvent(new DeviceOrientationEvent('deviceorientationabsolute', { alpha: (360 - yaw) % 360, beta: 90 + pitch, gamma: 0, absolute: true })); };
}, [lat, lon]);

test('현장 카메라: the sun of the place and time, drawn where it stands; the frame of the chosen camera and lens', { timeout: 240_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; });
  // the sun model agrees with the app's own Seoul sun (which the set uses), to within a degree or so
  const d = await p.evaluate(() => { const t = Date.UTC(2026, 9, 21, 6, 0), a = sunAt(LAT, LON, t), b = sunPos(10, 15); return [Math.abs(a.az - b.az), Math.abs(a.el - b.el)]; });
  assert.ok(d[0] < 1.5 && d[1] < 1.5, JSON.stringify(d));
  // a known day: Seoul, 21 June: sunrise about 5:11, sunset about 19:57 (KASI)
  const day = await p.evaluate(() => { const e = sunDay(37.5665, 126.978, Date.UTC(2026, 5, 20, 15)); return [e.rise, e.set, e.up[-6], e.up[-4], e.up[6], e.down[6], e.down[-4], e.down[-6]]; }); // midnight in Korea
  for (let i = 3; i < day.length; i++) assert.ok(day[i] > day[i - 1] || i === 5, 'blue, golden hours in order ' + JSON.stringify(day));
  assert.ok(day[3] < day[0] && day[0] < day[4] && day[5] < day[1] && day[1] < day[6], JSON.stringify(day));
  assert.ok(Math.abs(day[0] - (5 + 11 / 60)) < 0.07 && Math.abs(day[1] - (19 + 57 / 60)) < 0.07, JSON.stringify(day));
  await fake(p, 37.5665, 126.978);
  await p.evaluate(() => $('#navMore').click()); await p.waitForTimeout(200);
  await p.click('#msScout'); await p.waitForTimeout(1200);
  assert.equal(await p.evaluate(() => !$('#scout').hidden && sc.on), true);
  assert.match(await p.textContent('#scWhere'), /37\.56\d°N 126\.978°E/);
  assert.match(await p.textContent('#scDay'), /일출 \d+:\d\d · 일몰 \d+:\d\d/);
  // facing the sun of the chosen time puts it in the middle of the frame
  // (21 June in Korea, a morning moment with the sun low, whatever the test machine's time zone)
  await p.evaluate(() => { scSetDate(Date.now()); sc.t0 = Date.UTC(2026, 5, 20, 15); sc.hour = 5; while (sunAt(sc.lat, sc.lon, scTime()).el < 3) sc.hour += 1 / 60;
    const s = sunAt(sc.lat, sc.lon, scTime()); for (let i = 0; i < 30; i++) faceTo(s.az, s.el); }); await p.waitForTimeout(400);
  const at = await p.evaluate(() => ({ xy: sc.sunXY, c: [sc.L.cx, sc.L.cy], head: $('#scHead').textContent, look: scLook() }));
  assert.ok(at.xy && Math.hypot(at.xy.x - at.c[0], at.xy.y - at.c[1]) < 4, JSON.stringify(at));
  // turned 20° to the left, the sun sits right of the centre by tan(20°) in frame units
  const r = await p.evaluate(() => { const s = sunAt(sc.lat, sc.lon, scTime()); for (let i = 0; i < 40; i++) faceTo(s.az - 20, s.el); return new Promise(ok => setTimeout(() => ok({ xy: sc.sunXY, L: sc.L }), 300)); });
  assert.ok(r.xy && r.xy.x > r.L.cx && Math.abs((r.xy.x - r.L.cx) / r.L.px - Math.tan(20 * Math.PI / 180)) < 0.03, JSON.stringify([r.xy, r.L]));
  await p.screenshot({ path: path.join(OUT, 'scout.png') });
  // a longer lens: a narrower angle, the phone picture grows behind the same frame
  const w0 = await p.evaluate(() => sc.L.dw), f0 = await p.evaluate(() => sc.f);
  await p.click('#scFp'); await p.waitForTimeout(200);
  const g = await p.evaluate(() => ({ f: sc.f, dw: sc.L.dw, fov: $('#scFov').textContent }));
  assert.ok(g.f > f0 && g.dw > w0, JSON.stringify([f0, w0, g])); assert.match(g.fov, /^수평 \d+°/);
  // a very wide lens on a big sensor is wider than the phone: it says so
  await p.evaluate(() => { sc.f = 12; sc.L = null; }); await p.waitForTimeout(200);
  assert.match(await p.textContent('#scFov'), /폰보다 넓어요/);
  // the sun of this time and direction goes to the set; the camera and lens to the project
  await p.evaluate(() => { sc.hour = 16.5; const s = sunAt(sc.lat, sc.lon, scTime()); for (let i = 0; i < 30; i++) faceTo(s.az, 5); }); await p.waitForTimeout(300);
  await p.click('#scUseSun'); await p.waitForTimeout(300);
  const sn = await p.evaluate(() => { const sn = state.set.sun, e = sunEnv(sn); return { on: sn.on, hour: sn.hour, month: sn.month, sceneAz: e.az, pan: cur().cam.pan, realAz: sunAt(sc.lat, sc.lon, scTime()).az, setAz: sunPos(sn.month, sn.hour).az, look: scLook().yaw }; });
  assert.equal(sn.on, true); assert.equal(sn.hour, 16.5); assert.equal(sn.month, await p.evaluate(() => new Date(sc.t0).getMonth() + 1));
  // in the set, the sun stands as far from the camera's direction as it does from the phone's
  const off = x => ((x % 360) + 540) % 360 - 180;
  assert.ok(Math.abs(off((sn.sceneAz - sn.pan) - (sn.setAz - sn.look))) < 2, JSON.stringify(sn));
  await p.evaluate(() => { $('#scCam').value = SENSORS.find(x => x.id !== SENSOR().id).id; $('#scCam').dispatchEvent(new Event('change')); sc.f = scFocals()[0]; });
  const want = await p.evaluate(() => [sc.cam, sc.kit]);
  await p.click('#scUseCam'); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [SENSOR().id, KIT().id]), want);
  // closing stops the camera
  await p.click('#scClose'); await p.waitForTimeout(200);
  assert.deepEqual(await p.evaluate(() => [$('#scout').hidden, sc.on, sc.stream]), [true, false, null]);
  assert.deepEqual(errs, []);
});

test('현장 카메라: no camera or compass still shows the sun times; simple mode has no entry', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; navigator.mediaDevices.getUserMedia = async () => { throw new Error('denied'); }; navigator.geolocation.getCurrentPosition = (ok, no) => setTimeout(() => no({ code: 1 }), 20); });
  await p.evaluate(() => scOpen()); await p.waitForTimeout(800);
  assert.equal(await p.evaluate(() => $('#scMsg').hidden), false);
  assert.match(await p.textContent('#scWhere'), /서울 기준/); assert.match(await p.textContent('#scSun'), /나침반이 없어/); assert.match(await p.textContent('#scDay'), /일출/);
  await p.keyboard.press('Escape'); await p.waitForTimeout(200); assert.equal(await p.evaluate(() => $('#scout').hidden), true);
  await p.evaluate(() => setUiMode('simple')); await p.evaluate(() => $('#navMore').click()); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => $('#msScout').getBoundingClientRect().width), 0);
  assert.deepEqual(errs, []);
});
