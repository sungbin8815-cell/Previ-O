const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');

// a phone with a camera (a flat test picture), a GPS fix and a compass, all faked in the page; the weather service answers from here
const WX = { hourly: { time: Array.from({ length: 24 }, (_, h) => `2026-06-21T${String(h).padStart(2, '0')}:00`), temperature_2m: Array(24).fill(21.4), cloud_cover: Array.from({ length: 24 }, (_, h) => h < 12 ? 10 : 90), precipitation_probability: Array(24).fill(5), weather_code: Array.from({ length: 24 }, (_, h) => h < 12 ? 1 : 3) } };
async function phone(o = {}) {
  const r = await open({ device: 'iPhone 13' }); after(() => r.b.close()); const p = r.p;
  let wxAsked = 0; await p.route(/api\.open-meteo\.com/, rt => { wxAsked++; rt.fulfill({ contentType: 'application/json', body: JSON.stringify(WX), headers: { 'access-control-allow-origin': '*' } }); });
  await blank(p, true); await p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; });
  await p.evaluate(([grey, noCam]) => {
    const cv = document.createElement('canvas'); cv.width = 640; cv.height = 480; const c = cv.getContext('2d');
    setInterval(() => { c.fillStyle = `rgb(${grey},${grey},${grey})`; c.fillRect(0, 0, 640, 480); }, 40);
    navigator.mediaDevices.getUserMedia = async q => { if (noCam) throw new Error('denied'); if (q.audio && !q.video) throw new Error('no mic'); return cv.captureStream(25); };
    navigator.geolocation.getCurrentPosition = (ok, no) => setTimeout(() => noCam ? no({ code: 1 }) : ok({ coords: { latitude: 37.5665, longitude: 126.978, accuracy: 12 } }), 30);
    // held sideways (screen turned 90°), back camera toward a bearing and height
    window.faceTo = (yaw, pitch) => window.dispatchEvent(new DeviceOrientationEvent('deviceorientationabsolute', { alpha: ((90 - yaw) % 360 + 360) % 360, beta: 0, gamma: -90 - pitch, absolute: true }));
  }, [o.grey == null ? 120 : o.grey, !!o.noCam]);
  return { ...r, wx: () => wxAsked };
}
const toLandscape = async p => { await p.setViewportSize({ width: 844, height: 390 }); await p.evaluate(() => { sc.ang = 90; sc.L = null; }); await p.waitForTimeout(400); };

test('현장 카메라: the sun of the place and time, drawn where it stands, with the real weather', { timeout: 240_000 }, async () => {
  const { p, errs, wx } = await phone();
  // the sun model: the app's own Seoul sun (which the set uses) agrees; a known day's sunrise and sunset (KASI: 5:11, 19:57)
  const d = await p.evaluate(() => { const t = Date.UTC(2026, 9, 21, 6, 0), a = sunAt(LAT, LON, t), b = sunPos(10, 15); return [Math.abs(a.az - b.az), Math.abs(a.el - b.el)]; });
  assert.ok(d[0] < 1.5 && d[1] < 1.5, JSON.stringify(d));
  const day = await p.evaluate(() => { const e = sunDay(37.5665, 126.978, Date.UTC(2026, 5, 20, 15)); return [e.rise, e.set, e.up[-6], e.up[-4], e.up[6], e.down[6], e.down[-4], e.down[-6]]; });
  assert.ok(Math.abs(day[0] - (5 + 11 / 60)) < 0.07 && Math.abs(day[1] - (19 + 57 / 60)) < 0.07, JSON.stringify(day));
  assert.ok(day[2] < day[3] && day[3] < day[0] && day[0] < day[4] && day[5] < day[1] && day[1] < day[6] && day[6] < day[7], JSON.stringify(day));
  // opened from 더보기 while upright: it asks to turn the phone; sideways, the camera is there and the portrait wall is not
  await p.evaluate(() => showStart()); await p.waitForTimeout(300); await p.click('#msScout'); await p.waitForTimeout(900);
  assert.equal(await p.evaluate(() => getComputedStyle($('#scTurn')).display), 'flex');
  await toLandscape(p);
  assert.deepEqual(await p.evaluate(() => [getComputedStyle($('#scTurn')).display, getComputedStyle($('#rotHint')).display, sc.on, $('#scout').classList.contains('gl')]), ['none', 'none', true, true]);
  // the sun panel: a date, the weather of the chosen hour, the day line
  await p.click('#scMenu [data-tool="sun"]'); await p.waitForTimeout(200);
  await p.evaluate(() => { const n = new Date(); sc.t0 = Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()) - 9 * 36e5; sc.wxKey = ''; scDayTxt(); scWeather(); }); // today, from midnight in Korea await p.waitForTimeout(400);
  assert.ok(wx() >= 1, 'the weather was asked for');
  // facing the low morning sun puts it in the middle of the frame
  await p.evaluate(() => { let h = 5; while (sunAt(sc.lat, sc.lon, sc.t0 + h * 36e5).el < 3) h += 1 / 60; scSetHour(h); const s = sunAt(sc.lat, sc.lon, scTime()); for (let i = 0; i < 40; i++) faceTo(s.az, s.el); }); await p.waitForTimeout(400);
  assert.match(await p.textContent('#scWx'), /대체로 맑음 · 21° · 구름 10% · 비 올 확률 5%/);
  const at = await p.evaluate(() => ({ xy: sc.sunXY, c: [sc.L.cx, sc.L.cy], look: scLook() }));
  assert.ok(at.xy && Math.hypot(at.xy.x - at.c[0], at.xy.y - at.c[1]) < 4, JSON.stringify(at));
  // turned 20° to the left, the sun sits right of the centre where the lens puts a ray 20° off-axis
  const r = await p.evaluate(() => { const s = sunAt(sc.lat, sc.lon, scTime()); for (let i = 0; i < 40; i++) faceTo(s.az - 20, s.el); return new Promise(ok => setTimeout(() => ok({ xy: sc.sunXY, L: { cx: sc.L.cx }, want: sc.L.lens.rAt(Math.tan(20 * Math.PI / 180)) * sc.L.mm }), 300)); });
  assert.ok(r.xy && r.xy.x > r.L.cx && Math.abs((r.xy.x - r.L.cx) / r.want - 1) < 0.03, JSON.stringify(r));
  // the level: square to the horizon reads 0°
  assert.ok(Math.abs(await p.evaluate(() => scRoll())) < 0.5);
  // dragging the day line picks the time; the afternoon is cloudy in this forecast
  const tr = await p.evaluate(() => { const r = $('#scTrack').getBoundingClientRect(); return { x: r.left + 20, y0: r.top + 12, h: r.height - 24 }; });
  await p.mouse.move(tr.x, tr.y0 + tr.h * 0.25); await p.mouse.down(); await p.mouse.move(tr.x, tr.y0 + tr.h * (15 / 24), { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(200);
  assert.ok(Math.abs(await p.evaluate(() => sc.hour) - 15) < 0.1); assert.match(await p.textContent('#scWx'), /흐림 · 21° · 구름 90%/);
  await p.screenshot({ path: path.join(OUT, 'scout-sun.png') });
  // the sun of this time, direction and weather goes to the set
  await p.evaluate(() => { const s = sunAt(sc.lat, sc.lon, scTime()); for (let i = 0; i < 40; i++) faceTo(s.az, 5); }); await p.waitForTimeout(300);
  await p.click('#scUseSun'); await p.waitForTimeout(300);
  const sn = await p.evaluate(() => { const sn = state.set.sun, e = sunEnv(sn); return { on: sn.on, hour: sn.hour, month: sn.month, wx: sn.wx, sceneAz: e.az, pan: cur().cam.pan, setAz: sunPos(sn.month, sn.hour).az, look: scLook().yaw, m: new Date(sc.t0).getMonth() + 1 }; });
  assert.deepEqual([sn.on, sn.hour, sn.month, sn.wx], [true, 15, sn.m, 'overcast']);
  const off = x => ((x % 360) + 540) % 360 - 180; assert.ok(Math.abs(off((sn.sceneAz - sn.pan) - (sn.setAz - sn.look))) < 2, JSON.stringify(sn));
  assert.deepEqual(errs, []);
});

test('현장 카메라: camera, codec, lens and aspect; the frame against the phone; focal length live', { timeout: 240_000 }, async () => {
  const { p, errs } = await phone();
  await p.evaluate(() => scOpen()); await p.waitForTimeout(600); await toLandscape(p);
  await p.click('#scRigBtn'); await p.waitForTimeout(150);
  assert.equal(await p.evaluate(() => $('#scRig').hidden), false);
  // pick a camera, then its other recording mode, a zoom lens and an aspect
  const pick = await p.evaluate(() => { const multi = SENSORS.find(x => SENSORS.filter(y => y.b === x.b && y.name === x.name).length > 1);
    $('#scCam').value = multi.id; $('#scCam').dispatchEvent(new Event('change')); const modes = [...$('#scMode').options].map(o => o.value); $('#scMode').value = modes[1]; $('#scMode').dispatchEvent(new Event('change'));
    const z = KITS.find(k => k.type === 'zoom'); $('#scKit').value = z.id; $('#scKit').dispatchEvent(new Event('change')); $('#scAsp').value = '2.39:1'; $('#scAsp').dispatchEvent(new Event('change'));
    return { cam: modes[1], kit: z.id, n: modes.length, range: z.range }; });
  assert.ok(pick.n > 1);
  await p.waitForTimeout(200);
  const bar = await p.evaluate(() => [$('#scRig1').textContent, $('#scRig2').textContent, sc.f]);
  assert.match(bar[0], / · 2\.39:1$/); assert.ok(bar[2] >= pick.range[0] && bar[2] <= pick.range[1], 'focal kept inside the zoom ' + bar[2]);
  // the picker by taps: a brand, then its camera; the lens tab, a brand and a set; the aspect tab
  await p.click('#scRig [data-rt="cam"]'); await p.click('#scRig [data-rb="ARRI"]');
  const arri = await p.evaluate(() => $('#scRig [data-rc]').dataset.rc); await p.click(`#scRig [data-rc="${arri}"]`);
  assert.equal(await p.evaluate(() => scS().b), 'ARRI');
  await p.screenshot({ path: path.join(OUT, 'scout-picker-cam.png') });
  assert.ok(await p.evaluate(() => $('#scRBody .brands').children.length < 40 && $('#scRBody .sc-rcol:not(.brands)').children.length < 60), 'short lists');
  await p.click('#scRig [data-rt="lens"]'); await p.click('#scRig [data-rlb="Cooke"]'); const ck = await p.evaluate(() => $('#scRig [data-rk]').dataset.rk); await p.click(`#scRig [data-rk="${ck}"]`);
  await p.click('#scRig [data-rt="asp"]'); await p.click('#scRig [data-ra="1.85:1"]');
  assert.deepEqual(await p.evaluate(() => [sc.kit, sc.aspK, $('#scRtAsp').textContent]), [ck, '1.85:1', '1.85:1']);
  await p.screenshot({ path: path.join(OUT, 'scout-picker.png') });
  await p.evaluate(() => { $('#scKit').value = KITS.find(k => k.type === 'zoom').id; $('#scKit').dispatchEvent(new Event('change')); $('#scAsp').value = '2.39:1'; $('#scAsp').dispatchEvent(new Event('change')); });
  // ‹ › and dragging the number: a zoom moves anywhere in its range
  const f0 = await p.evaluate(() => sc.f); await p.click('#scFp'); const f1 = await p.evaluate(() => sc.f); assert.ok(f1 > f0 || f0 === pick.range[1]);
  const fb = await p.evaluate(() => { const r = $('#scF').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  await p.evaluate(() => scSetF(KIT().type && 0 || sc.f)); const g0 = await p.evaluate(() => sc.f);
  await p.mouse.move(fb[0], fb[1]); await p.mouse.down(); await p.mouse.move(fb[0] - 45, fb[1], { steps: 5 }); await p.mouse.up();
  const g1 = await p.evaluate(() => sc.f); assert.ok(g1 < g0 || g0 === pick.range[0], JSON.stringify([g0, g1]));
  // a narrower angle makes the phone picture larger behind the same frame
  await p.evaluate(() => scSetF(scFocals()[0])); await p.waitForTimeout(100); const w0 = await p.evaluate(() => { scLayout(); return sc.L.dw; });
  await p.evaluate(() => scSetF(scFocals().slice(-1)[0])); const w1 = await p.evaluate(() => { scLayout(); return sc.L.dw; }); assert.ok(w1 > w0);
  // 14mm on full frame (with its barrel distortion) is wider than a 26mm phone camera: no black, the phone's whole picture fills the frame
  await p.evaluate(() => { sc.cam = 'ff'; sc.kit = 'free'; scSetF(14); scLayout(); });
  const edge = await p.evaluate(() => { glFrame(false, true); const gl = sc.gl.gl, px = new Uint8Array(4); gl.readPixels(1, 1, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return [sc.L.wide, px[1]]; });
  assert.ok(edge[0] && edge[1] > 60, 'corner is picture, not black: ' + JSON.stringify(edge));
  await p.evaluate(() => { sc.eqs[sc.dev || 'main'] = 12; scLayout(); }); assert.equal(await p.evaluate(() => sc.L.wide), false);
  await p.evaluate(() => { delete sc.eqs[sc.dev || 'main']; });
  // the phone lens follows the frame by itself: ultra-wide for 14mm, the main camera for 50mm, the telephoto for 135mm
  const picks = await p.evaluate(async () => { const real = scStart, dev0 = sc.dev, out = [];
    sc.devs = [{ deviceId: 'w', label: '후면 카메라' }, { deviceId: 'u', label: '후면 울트라 와이드 카메라' }, { deviceId: 't', label: '후면 망원 카메라' }, { deviceId: 'x', label: '후면 트리플 카메라' }];
    sc.opt.lens = 'auto'; sc.dev = 'w'; scStart = async id => { out.push(id); sc.dev = id; };
    for (const f of [14, 50, 135]) { scSetF(f); scLayout(); await new Promise(r => setTimeout(r, 20)); }
    scStart = real; sc.devs = []; sc.dev = dev0; sc.L = null; return out; });
  assert.deepEqual(picks, ['u', 'w', 't']);
  // the combination goes to the shot
  await p.evaluate(() => { $('#scCam').value = SENSORS[3].id; $('#scCam').dispatchEvent(new Event('change')); sc.kit = KITS.find(k => k.type === 'prime').id; scSetF(scFocals()[0]); sc.aspK = '2.39:1'; sc.asp = 2.39; });
  const want = await p.evaluate(() => [sc.cam, sc.kit, sc.f, '2.39:1']);
  await p.click('#scUseCam'); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [SENSOR().id, KIT().id, cur().f, state.aspect]), want);
  await p.keyboard.press('Escape'); assert.equal(await p.evaluate(() => $('#scRig').hidden), true);
  await p.screenshot({ path: path.join(OUT, 'scout-rig.png') });
  assert.deepEqual(errs, []);
});

test('현장 카메라: guides, false colour, an imported look, photo and video', { timeout: 240_000 }, async () => {
  const { p, errs } = await phone({ grey: 5 }); // a nearly black picture
  await p.evaluate(() => { localStorage.removeItem('previo.scout'); indexedDB.deleteDatabase('previo-looks'); sc.opt = { sun: true, fc: false, g: {}, look: null, mix: 1 }; scOpen(); }); await p.waitForTimeout(800); await toLandscape(p);
  const px = () => p.evaluate(() => { const gl = sc.gl.gl, b = new Uint8Array(4); gl.readPixels(gl.drawingBufferWidth >> 1, gl.drawingBufferHeight >> 1, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, b); return [...b.slice(0, 3)]; });
  const p0 = await px(); assert.ok(p0.every(v => v < 20), JSON.stringify(p0));
  // guides
  await p.click('#scMenu [data-tool="guide"]'); await p.click('#scout [data-g="thirds"]'); await p.click('#scout [data-g="level"]');
  assert.deepEqual(await p.evaluate(() => [sc.opt.g.thirds, sc.opt.g.level, $('#scMenu [data-tool="guide"]').classList.contains('on')]), [true, true, true]);
  await p.click('#scout .sc-tool[data-tool="guide"] [data-back]');
  // false colour: crushed blacks turn purple on screen
  await p.click('#scMenu [data-tool="fc"]'); await p.click('#scout [data-on="fc"]'); await p.waitForTimeout(200);
  const p1 = await px(); assert.ok(p1[2] > 150 && p1[0] > 100 && p1[1] < 80, 'purple ' + JSON.stringify(p1));
  // ... but not in what is recorded
  await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 64; c.height = 36; const x = c.getContext('2d'); scGrab(x, 64, 36); window.grab = [...x.getImageData(32, 18, 1, 1).data.slice(0, 3)]; });
  assert.ok((await p.evaluate(() => grab)).every(v => v < 20), 'false colour stays off the recording');
  await p.click('#scout [data-on="fc"]'); await p.click('#scout .sc-tool[data-tool="fc"] [data-back]');
  // a look: an inverting 3D LUT from a .cube file turns black to white
  await p.click('#scMenu [data-tool="look"]');
  const cube = ['TITLE "invert"', 'LUT_3D_SIZE 2'];
  for (let b = 0; b < 2; b++) for (let g = 0; g < 2; g++) for (let r = 0; r < 2; r++) cube.push(`${1 - r} ${1 - g} ${1 - b}`);
  await p.setInputFiles('#scLookFile', { name: 'invert.cube', mimeType: 'text/plain', buffer: Buffer.from(cube.join('\n')) }); await p.waitForFunction(() => sc.looks.length === 1, null, { timeout: 8000 }); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [sc.looks.length, sc.looks[0].name, sc.opt.look === sc.looks[0].id]), [1, 'invert', true]);
  const p2 = await px(); assert.ok(p2.every(v => v > 230), 'inverted ' + JSON.stringify(p2));
  await p.setInputFiles('#scLookFile', { name: 'bad.cube', mimeType: 'text/plain', buffer: Buffer.from('LUT_3D_SIZE 3\n0 0 0\n') }); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => sc.looks.length), 1, 'a broken file is refused');
  // photo: the frame as recorded, with the look
  await p.evaluate(() => { navigator.canShare = () => false; sc.lastBlob = null; });
  await p.click('#scShot'); await p.waitForFunction(() => !!sc.lastBlob, null, { timeout: 15000 });
  const ph = await p.evaluate(async () => { const b = sc.lastBlob, im = await createImageBitmap(b), c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    return { type: b.type, w: im.width, h: im.height, mid: [...x.getImageData(im.width >> 1, im.height >> 2, 1, 1).data.slice(0, 3)], asp: sc.asp }; });
  assert.equal(ph.type, 'image/jpeg'); assert.ok(ph.mid.every(v => v > 220), JSON.stringify(ph));
  // the photo stays in the app's gallery; opening it shows the picture with the info bar under it, and that is what a download saves
  await p.waitForFunction(() => gal.list.length >= 1 && !$('#scGalTh').hidden, null, { timeout: 8000 });
  await p.click('#scGalBtn'); await p.waitForTimeout(200); await p.click('#scGalGrid [data-gid]'); await p.waitForFunction(() => $('#scGalImg').complete && $('#scGalImg').naturalWidth > 0, null, { timeout: 8000 });
  const ex = await p.evaluate(async () => { const b = await galExport(gal.list[0]), im = await createImageBitmap(b), c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const o = await createImageBitmap(gal.list[0].blob); return { w: im.width, h: im.height, ow: o.width, oh: o.height, bar: [...x.getImageData(4, im.height - 4, 1, 1).data.slice(0, 3)], f: gal.list[0].meta.f }; });
  assert.ok(ex.w === ex.ow && ex.h > ex.oh && ex.bar.every(v => v > 240) && /mm$/.test(ex.f), JSON.stringify(ex));
  await p.screenshot({ path: path.join(OUT, 'scout-gallery.png') });
  await p.evaluate(() => { sc.lastBlob = null; }); await p.click('#scGalSave'); await p.waitForFunction(() => !!sc.lastBlob, null, { timeout: 8000 });
  assert.equal(await p.evaluate(async () => (await createImageBitmap(sc.lastBlob)).height > (await createImageBitmap(gal.list[0].blob)).height), true);
  await p.click('#scGalBack'); await p.click('#scGalBack'); assert.equal(await p.evaluate(() => $('#scGal').hidden), true);
  // ... and onto the open shot, with the lens; the storyboard shows it and can drop it; a share link leaves it out
  const ref = await p.evaluate(() => { const r = cur().ref; return r && [r.img.slice(0, 15), r.lens, r.asp === sc.aspK]; });
  assert.ok(ref && ref[0] === 'data:image/jpeg' && ref[2], JSON.stringify(ref));
  assert.equal(await p.evaluate(() => { const h = boardRow(cur(), state.sel); return /class="bref"/.test(h); }), true);
  // other lenses of the set as frames; a tap on one's number switches to it
  await p.evaluate(() => { sc.kit = KITS.find(k => k.type === 'prime' && k.f.includes(35) && k.f.includes(50) && k.f.includes(25)).id; sc.f = 35; sc.L = null; sc.opt.g.lenses = true; scTool(null); }); await p.waitForTimeout(300);
  const mk = await p.evaluate(() => sc.marks.map(m => [m.f, Math.round(m.x + 4), Math.round(m.y + 10)]));
  assert.ok(mk.length >= 2 && mk.some(m => m[0] === 50) && mk.some(m => m[0] < 35), JSON.stringify(mk));
  const m50 = mk.find(m => m[0] === 50), vr = await p.evaluate(() => { const r = $('#scView').getBoundingClientRect(); return [r.left, r.top]; });
  await p.mouse.click(vr[0] + m50[1] + 6, vr[1] + m50[2]); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => sc.f), 50);
  await p.screenshot({ path: path.join(OUT, 'scout-lenses.png') });
  await p.evaluate(() => { sc.opt.g.lenses = false; scTool('look'); });
  // video: record, then stop
  await p.click('#scout [data-m="video"]'); await p.evaluate(() => { sc.lastBlob = null; }); await p.click('#scShot'); await p.waitForTimeout(1800);
  assert.equal(await p.evaluate(() => !$('#scRec').hidden && !!sc.rec), true);
  await p.click('#scShot'); await p.waitForFunction(() => !!sc.lastBlob, null, { timeout: 15000 });
  const vb = await p.evaluate(() => sc.lastBlob && [sc.lastBlob.type, sc.lastBlob.size]); assert.ok(vb && /^video\//.test(vb[0]) && vb[1] > 1000, JSON.stringify(vb));
  await p.screenshot({ path: path.join(OUT, 'scout-look.png') });
  // looks and tools are remembered; closing stops the camera and gives the portrait wall back
  await p.click('#scout .sc-tool[data-tool="look"] [data-back]'); await p.click('#scClose'); await p.waitForTimeout(200);
  assert.deepEqual(await p.evaluate(() => [$('#scout').hidden, sc.on, sc.stream, document.documentElement.classList.contains('scouting'), JSON.parse(localStorage.getItem('previo.scout')).opt.g.thirds]), [true, false, null, false, true]);
  assert.deepEqual(errs, []);
});

test('현장 카메라: no camera, place or compass still gives the sun times; simple mode has no entry', { timeout: 180_000 }, async () => {
  const { p, errs } = await phone({ noCam: true });
  await p.evaluate(() => scOpen()); await p.waitForTimeout(800); await toLandscape(p);
  assert.equal(await p.evaluate(() => $('#scMsg').hidden), false);
  assert.match(await p.textContent('#scSun'), /나침반이 없어/); assert.match(await p.textContent('#scDay'), /일출/);
  await p.keyboard.press('Escape'); await p.waitForTimeout(200); assert.equal(await p.evaluate(() => $('#scout').hidden), true);
  await p.setViewportSize({ width: 390, height: 844 });
  await p.evaluate(() => { setUiMode('simple'); showStart(); }); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => $('#msScout').getBoundingClientRect().width), 0);
  assert.deepEqual(errs, []);
});

test('현장 카메라: the picture fills the screen, the tool rail folds away', { timeout: 240_000 }, async () => {
  const { p, errs } = await phone({ grey: 118 });
  await p.evaluate(() => showStart()); await p.waitForTimeout(300); await p.click('#msScout'); await p.waitForTimeout(900); await toLandscape(p);
  // the frame fills the screen edge to edge in one direction; the bars float over it
  const L = await p.evaluate(() => { scLayout(); const L = sc.L; return [L.W, L.H, L.fw, L.fh]; });
  assert.ok(Math.abs(L[0] - L[2]) < 1 || Math.abs(L[1] - L[3]) < 1, JSON.stringify(L));
  assert.equal(L[1], 390, 'the view is the whole height');
  // the rail folds away and comes back, and remembers
  await p.click('#scHide'); await p.waitForTimeout(200);
  assert.deepEqual(await p.evaluate(() => [getComputedStyle($('#scSide')).display, getComputedStyle($('#scSideOpen')).display, sc.opt.side]), ['none', 'block', false]);
  await p.click('#scSideOpen'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => getComputedStyle($('#scSide')).display), 'flex');
  assert.equal(await p.evaluate(() => !!document.querySelector('#scHud, #scXPop')), false, 'no exposure strip');
  assert.deepEqual(errs, []);
});

test('현장 카메라: opened from the start screen; a photo from the phone\'s camera app is cut to the frame', { timeout: 240_000 }, async () => {
  const { p, errs } = await phone({ grey: 120 });
  await p.evaluate(() => showStart()); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => $('#msScout').textContent.trim()), '현장 카메라');
  await p.click('#msScout'); await p.waitForTimeout(900); await toLandscape(p);
  // a 4:3 photo as the camera app would hand it over; 26mm main lens, a 35mm frame is narrower, so it is cut, not padded
  await p.evaluate(() => { sc.lastBlob = null; sc.f = 35; sc.L = null; scLayout(); });
  const buf = await p.evaluate(async () => { const c = document.createElement('canvas'); c.width = 4032; c.height = 3024; const x = c.getContext('2d'); x.fillStyle = '#808080'; x.fillRect(0, 0, 4032, 3024); x.fillStyle = '#f00'; x.fillRect(0, 0, 300, 3024);
    const b = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.9)); await scNative(new File([b], 'IMG_0001.JPG', { type: 'image/jpeg' })); return true; });
  assert.ok(buf);
  await p.waitForFunction(() => sc.lastBlob, null, { timeout: 8000 });
  const r = await p.evaluate(async () => { const im = await createImageBitmap(sc.lastBlob), c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const px = x.getImageData(4, 4, 1, 1).data; return [im.width, im.height, px[0], px[1], sc.lastBlob.type]; });
  // the red strip at the photo's left edge lies outside a 35mm frame; the cut is about 26/35 of 4032 wide
  const want = await p.evaluate(() => 4032 * sc.L.nx / (34.62 / (2 * 26)));
  assert.ok(want < 3500 && Math.abs(r[0] - want) < 8, JSON.stringify([want, r]));
  assert.ok(r[2] < 200 && Math.abs(r[2] - r[3]) < 40, 'edge is grey, not the red strip: ' + JSON.stringify(r));
  assert.equal(r[4], 'image/jpeg');
  await p.evaluate(() => scClose()); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => document.activeElement.id), 'msScout', 'focus goes back to where it was opened');
  assert.deepEqual(errs, []);
});
