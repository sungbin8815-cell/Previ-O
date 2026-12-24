const { test, after } = require('node:test'); const assert = require('node:assert/strict');
const { open } = require('../lib/harness'), { blank } = require('../lib/start');

test('phone: the folded shot strip is a line with the shot, + shot and play', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close());
  await blank(p, true); await p.evaluate(() => { addShot(); stripFold(true); });
  for (const lite of [false, true]) {
    await p.evaluate(l => { const on = document.documentElement.classList.contains('lite'); if (on !== l) setUiMode(l ? "simple" : "pro", true); if (!document.querySelector('.shots').classList.contains('folded')) stripFold(true); }, lite); await p.waitForTimeout(500);
    const r = await p.evaluate(() => { const box = id => { const h = document.querySelector(`.ax-host[data-for="${id}"] button`) || document.getElementById(id), q = h.getBoundingClientRect(); return { w: q.width, h: q.height, mid: q.top + q.height / 2, hit: h.contains(document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2)) }; };
      const more = !document.documentElement.classList.contains('lite'); return { t: document.getElementById('stripCur').textContent, b: ['stripToggle', 'seqBtn', 'addBtn', ...(more ? ['shotMore'] : [])].map(box), wide: document.documentElement.scrollWidth <= innerWidth }; });
    assert.match(r.t, lite ? /^S02 · 풀 샷 · 35mm$/ : /^S02 · \S+ · 35mm$/); assert.ok(r.wide);
    for (const x of r.b) { assert.ok(x.w >= 43.5 && x.h >= 43.5 && x.hit, JSON.stringify(r.b)); assert.ok(Math.abs(x.mid - r.b[0].mid) < 2, 'one line ' + JSON.stringify(r.b)); }
  }
  await p.evaluate(() => { cur().f = 50; renderAll(); updateCurrentCard(); }); assert.match(await p.textContent('#stripCur'), /50mm$/, 'follows the lens');
  await p.getByRole('button', { name: /전체 재생/ }).first().click(); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => !!seq), true); await p.evaluate(() => stopSeq());
  await p.click('#stripToggle'); assert.equal(await p.evaluate(() => document.querySelector('.shots').classList.contains('folded')), false);
  assert.deepEqual(errs, []);
});

for (const width of [720, 1000, 1280]) test(`the edit / storyboard switch stays in the top bar at ${width}px`, { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ viewport: { width, height: width < 1000 ? 640 : 800 } }); after(() => b.close()); // held upright, this width has the phone's layout
  await blank(p, true);
  const at = () => p.evaluate(() => { const bar = document.querySelector('.bar'), r = [...bar.querySelectorAll('[role="radio"]')].filter(x => /편집|보드/.test(x.textContent) || /편집|보드/.test(x.getAttribute('aria-label') || '')).map(x => x.getBoundingClientRect()), e = document.querySelector('.ax-host[data-for="exportBtn"] button').getBoundingClientRect(), s = document.querySelector('.scene').getBoundingClientRect(); return { n: r.length, x: Math.round(r[0].left), fits: bar.scrollWidth <= innerWidth && e.right <= innerWidth && s.width >= 80, clear: s.right <= r[0].left }; });
  const a = await at(); assert.equal(a.n, 2); assert.ok(a.fits && a.clear, JSON.stringify(a));
  await p.getByRole('radio', { name: '보드' }).click(); await p.waitForTimeout(500);
  assert.equal(await p.evaluate(() => view), 'board'); assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.shots')).display), 'none');
  assert.equal((await at()).x, a.x, 'it does not move');
  await p.getByRole('radio', { name: '편집' }).click(); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => view), 'edit');
  assert.deepEqual(errs, []);
});

// what the cards of the strip show: the spread of light in each picture (0: an empty one) and whether two of them are the same
const cards = p => p.evaluate(() => [...document.querySelectorAll('#strip .card[data-id]')].map(c => { const v = c.querySelector('canvas'), r = v.getBoundingClientRect(), d = v.getContext('2d').getImageData(0, 0, v.width, v.height).data; let a = 255, b = 0, n = 0; for (let i = 0; i < d.length; i += 4) { a = Math.min(a, d[i]); b = Math.max(b, d[i]); n = (n * 31 + d[i]) % 1e9; }
  return { id: c.dataset.id, no: c.querySelector('.no').textContent, m: c.querySelector('.m').innerText.replace(/\s+/g, ' ').trim(), w: Math.round(r.width), h: Math.round(r.height), spread: b - a, n, seen: r.left >= 0 && r.right <= innerWidth }; }));
const drawn = (p, n) => p.waitForFunction(n => state.shots.length === n && !thumbDue.size && !stripT, n, { timeout: 40_000 });

test('phone: the shots stand as pictures over the line as soon as there are two; a tap picks one, a swipe scrolls, a long press moves one', { timeout: 240_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, false);
  const at = () => p.evaluate(() => { const t = $('#stripToggle').getBoundingClientRect(); return { folded: $('.shots').classList.contains('folded'), top: Math.round(t.top), text: $('#stripCur').textContent, saved: localStorage.getItem('framecontis.strip'), stage: Math.round($('#stage').getBoundingClientRect().height) }; });
  const one = await at(); assert.equal(one.folded, true); assert.equal(one.text, 'S01 · 풀 샷 · 35mm');
  await p.getByRole('button', { name: '＋ 다음 컷' }).click(); await p.evaluate(() => { cur().f = 85; changed(true, true); }); await drawn(p, 2);
  const two = await at(); assert.deepEqual([two.folded, two.top, two.text, two.saved], [false, one.top, '2컷 · 0:06', null], 'it opens by itself, the line stays where it was'); assert.ok(one.stage - two.stage < 100, JSON.stringify([one.stage, two.stage]));
  let c = await cards(p); assert.deepEqual(c.map(x => [x.no, x.w, x.h, x.seen]), [['S01', 100, 56, true], ['S02', 100, 56, true]]); assert.ok(c.every(x => x.spread > 60) && c[0].n !== c[1].n, 'each shows its own shot ' + JSON.stringify(c)); assert.match(c[0].m, /^풀 샷 35mm$/);
  assert.deepEqual(await p.evaluate(() => ['#seqBtn', '#addBtn', '#shotMore'].map(q => { const e = $(q).previousElementSibling.firstElementChild.getBoundingClientRect(); return e.width >= 44 && e.height >= 44; })), [true, true, true]);
  // only what has changed is drawn again: another lens in one shot leaves the picture of the other alone, another wall colour changes both
  await p.evaluate(() => { window.__n = []; const f = drawThumb; drawThumb = (cv, s) => { __n.push(state.shots.indexOf(s)); f(cv, s); }; cur().f = 60; changed(true, true); }); await drawn(p, 2); assert.deepEqual(await p.evaluate(() => __n.splice(0)), [1]);
  await p.evaluate(() => { state.title = 'x'; changed(true, true); }); await drawn(p, 2); assert.deepEqual(await p.evaluate(() => __n.splice(0)), []);
  await p.evaluate(() => { state.timeOfDay = 'x'; changed(true, true); }); await drawn(p, 2); assert.deepEqual(await p.evaluate(() => __n.splice(0).sort()), [0, 1]);
  // under an open sheet nothing is drawn; it is made up for when the sheet closes
  await p.evaluate(() => { openPane('cam'); cur().f = 40; changed(true, true); }); await p.waitForTimeout(900); assert.deepEqual(await p.evaluate(() => __n.splice(0)), []); await p.evaluate(() => openPane(null)); await drawn(p, 2); assert.deepEqual(await p.evaluate(() => __n.splice(0)), [1]);
  await p.evaluate(() => { for (const f of [28, 50, 65, 100]) { addShot(); cur().f = f; changed(true, true); } }); await drawn(p, 6); c = await cards(p); assert.equal(c[5].seen, true, 'the new shot is in sight');
  const cdp = await p.context().newCDPSession(p), T = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }), box = i => p.evaluate(i => { const r = document.querySelectorAll('#strip .card[data-id]')[i].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + 30 }; }, i);
  const st = () => p.evaluate(() => ({ f: state.shots.map(s => Math.round(s.f)), sel: state.sel, x: Math.round($('#strip').scrollLeft) })); await p.evaluate(() => { $('#strip').scrollLeft = 0; }); await p.waitForTimeout(200);
  let q = await box(1); await p.touchscreen.tap(q.x, q.y); await p.waitForTimeout(500); assert.deepEqual(await st(), { f: [35, 40, 28, 50, 65, 100], sel: 1, x: 0 });
  q = await box(2); await T('touchStart', q.x, q.y); for (let i = 1; i <= 8; i++) { await T('touchMove', q.x - i * 18, q.y); await p.waitForTimeout(16); } await T('touchEnd'); await p.waitForTimeout(600); const sw = await st(); assert.ok(sw.x > 60 && sw.sel === 1 && sw.f[2] === 28, 'a swipe only scrolls ' + JSON.stringify(sw));
  await p.evaluate(() => { $('#strip').scrollLeft = 0; }); await p.waitForTimeout(200); q = await box(0); const r = await box(2); await T('touchStart', q.x, q.y); await p.waitForTimeout(500); for (let i = 1; i <= 14; i++) { await T('touchMove', q.x + (r.x + 20 - q.x) * i / 14, q.y); await p.waitForTimeout(40); } await T('touchEnd'); await p.waitForTimeout(900);
  assert.deepEqual((await st()).f, [40, 28, 35, 50, 65, 100], 'held and moved'); await p.evaluate(() => undo()); await p.waitForTimeout(500); assert.deepEqual((await st()).f, [35, 40, 28, 50, 65, 100]);
  // what the person chooses stays: folded by hand, another shot does not open it again; and one shot left folds it by itself only where nobody has chosen
  await p.click('#stripToggle'); await p.waitForTimeout(400); assert.deepEqual((({ folded, saved }) => [folded, saved])(await at()), [true, '0']); await p.evaluate(() => addShot()); await p.waitForTimeout(400); assert.equal((await at()).folded, true);
  await p.evaluate(() => { localStorage.removeItem('framecontis.strip'); state.shots.length = 1; state.sel = 0; changed(true, true); }); await p.waitForTimeout(300); assert.equal((await at()).folded, true); await p.evaluate(() => addShot()); assert.equal((await at()).folded, false);
  await p.evaluate(() => { state.aspect = '9:16'; changed(true, true); }); await drawn(p, 2); assert.deepEqual((await cards(p)).map(x => [x.w, x.h]), [[41, 72], [41, 72]], 'an upright picture is an upright card');
  assert.deepEqual(errs, []);
});

test('computer: the cards of 간편 name the size in words, a new shot comes into sight, and the strip stays where it was scrolled to', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close()); await blank(p, false);
  await p.evaluate(() => { for (const f of [85, 50, 28, 65, 100, 40]) { addShot(); cur().f = f; changed(true, true); } }); await drawn(p, 7);
  const c = await cards(p); assert.ok(c.every(x => x.spread > 60 && !/\b(MLS|MS|MCU|CU|FS|WS)\b/.test(x.m)), JSON.stringify(c.map(x => x.m))); assert.ok(c.some(x => /풀 샷|니 샷|미디엄|클로즈업/.test(x.m)));
  const seen = () => p.evaluate(() => { const s = $('#strip').getBoundingClientRect(), r = $('#strip .card[aria-current="true"]').getBoundingClientRect(); return r.left >= s.left - 1 && r.right <= s.right + 1; }); assert.equal(await seen(), true);
  await p.evaluate(() => { $('#strip').scrollLeft = 0; cur().f = 45; changed(true, false); }); await p.waitForTimeout(700); assert.equal(await p.evaluate(() => $('#strip').scrollLeft), 0, 'a change to the shot does not pull the strip away');
  assert.deepEqual(errs, []);
});

// ---- playing: the play button of the row is the stop button, and nothing pressed meanwhile is lost ----
const playing = p => p.evaluate(() => { const t = $('#seqBtn').previousElementSibling.querySelector('button').getBoundingClientRect(), v = $('#view').getBoundingClientRect(); return { on: !!seq, btn: [t.left, t.top, t.width, t.height].map(Math.round), line: $('#stripCur').getClientRects().length ? $('#stripCur').textContent : $('#sum').textContent, w: Math.round(v.width), mid: Math.round(v.top + v.height / 2), hud: $('#animHud').getClientRects().length, guide: $('#startList').hidden ? '' : getComputedStyle($('#startList')).visibility, pane, mode, sel: state.sel }; });
const three = (p, dur) => p.evaluate(dur => { addShot(); cur().f = 85; addShot(); cur().f = 28; state.shots.forEach(s => s.dur = dur); state.sel = 1; changed(true, true); }, dur);

test('phone: while the scene plays the row has the stop button and the time, nothing lies over the view switch; at the end the shot and the view come back', { timeout: 240_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, false); await p.evaluate(() => { startSt.off = false; startBaseline(); startRender(); }); await three(p, 3); await drawn(p, 3);
  const was = await playing(p); assert.deepEqual([was.mode, was.sel, was.line, was.guide], ['3d', 1, '3컷 · 0:09', 'visible']);
  await p.getByRole('button', { name: /전체 재생/ }).first().tap(); await p.waitForFunction(() => play && $('#stripCur').textContent.includes('/')); await p.waitForTimeout(300); const on = await playing(p);
  assert.match(on.line, /^S0[1-3] · 0:0\d \/ 0:09$/); assert.deepEqual([on.mode, on.btn, on.hud, on.guide, on.w], ['mon', was.btn, 0, 'hidden', 390], 'the same button in the same place, no bar over the view switch, the picture as wide as the screen');
  assert.ok(await p.getByRole('button', { name: /정지/ }).first().isVisible()); assert.equal(await p.evaluate(() => startSt.done.includes('mon')), false, 'what plays does not tick off the guide');
  await p.waitForFunction(() => !seq, null, { timeout: 90_000 }); await p.waitForTimeout(400); const end = await playing(p); assert.deepEqual([end.mode, end.sel, end.line, end.guide, end.btn], ['3d', 1, '3컷 · 0:09', 'visible', was.btn]); assert.ok(await p.getByRole('button', { name: /전체 재생/ }).first().isVisible());
  // stopped by a tap on the picture: it stays where it stopped, and the tap does nothing else
  await p.evaluate(() => { state.shots.forEach(s => s.dur = 30); changed(true, true); }); await p.getByRole('button', { name: /전체 재생/ }).first().tap(); await p.waitForFunction(() => !!play); await p.waitForTimeout(500);
  const cam = await p.evaluate(() => JSON.stringify(cur().cam)), v = await p.locator('#view').boundingBox(); await p.touchscreen.tap(v.x + v.width / 2, v.y + v.height / 2); await p.waitForTimeout(500);
  assert.deepEqual(await p.evaluate(() => [!!seq, mode, state.sel, JSON.stringify(cur().cam)]), [false, 'mon', 0, cam]); assert.deepEqual(errs, []);
});

test('computer: the panel stays beside a playing scene, full screen has its own bar, and the panel comes back with the views', { timeout: 240_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close()); await blank(p, true); await three(p, 30); await p.evaluate(() => openPane('cam')); await p.waitForTimeout(600);
  const was = await playing(p); await p.keyboard.press('p'); await p.waitForFunction(() => !!play); await p.waitForTimeout(500); const on = await playing(p);
  assert.match(on.line, /^0:0\d \/ 1:30$/); assert.deepEqual([on.on, on.pane, on.btn, on.w, on.hud], [true, 'cam', was.btn, was.w, 0]);
  await p.evaluate(() => setFull(true)); await p.waitForTimeout(500); const full = await p.evaluate(() => { const h = $('#animHud').getBoundingClientRect(); return [!!seq, h.width > 0 && h.left >= 0 && h.bottom <= innerHeight, $('#animT').textContent]; }); assert.deepEqual(full.slice(0, 2), [true, true]); assert.match(full[2], /^S01 · 0:\d\d \/ 1:30$/);
  await p.click('#animStop'); assert.equal(await p.evaluate(() => !!seq), false); await p.evaluate(() => setFull(false)); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => pane), 'cam'); assert.deepEqual(errs, []);
});

test('what is pressed while a shot or the scene plays changes the shot itself, and never another one', { timeout: 300_000 }, async () => {
  const { b, p, errs } = await open(); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { addShot(); addShot(); state.shots.forEach((s, i) => { s.f = [35, 50, 85][i]; s.dur = 30; }); const s = state.shots[1]; s.move = 'dollyin'; s.end = autoEnd(s, 'dollyin') || endFrom(s); state.sel = 1; openPane('cam'); changed(true, true); }); await p.waitForTimeout(800);
  const f = () => p.evaluate(() => [state.shots.map(s => Math.round(s.f)), !!play]), run = async () => { await p.evaluate(() => { select(1); playShot(); }); await p.waitForFunction(() => play && play.t > 0); await p.waitForTimeout(300); };
  await run(); await p.keyboard.press('x'); await p.waitForTimeout(500); assert.deepEqual(await f(), [[35, 65, 85], false], 'a lens key');
  await run(); const r = await p.locator('.pane[data-pane=cam] .ax-ring').first().boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + 30); await p.mouse.down(); await p.mouse.move(r.x + r.width / 2 + 60, r.y + 30, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(600); const a = await f(); assert.ok(a[0][1] < 62 && a[0][0] === 35 && a[0][2] === 85 && !a[1], 'the lens ring ' + JSON.stringify(a));
  await p.evaluate(() => { cur().f = 50; changed(true, true); });
  await run(); await p.getByRole('button', { name: /^＋ 샷/ }).first().click(); await p.waitForTimeout(500); assert.deepEqual(await p.evaluate(() => [state.shots.map(s => !!s.end), state.sel, !!play]), [[false, true, false, false], 2, false]); await p.evaluate(() => undo());
  await run(); await p.evaluate(() => $('#delBtn').click()); await p.waitForTimeout(500); assert.deepEqual(await f(), [[35, 85], false], 'only the shot in hand is deleted'); await p.evaluate(() => undo()); await p.waitForTimeout(300); assert.deepEqual((await f())[0], [35, 50, 85]);
  await run(); await p.keyboard.press('Escape'); await p.waitForTimeout(300); assert.deepEqual(await p.evaluate(() => [!!play, pane]), [false, 'cam'], 'Escape stops it and nothing else');
  // looking round in 3D goes on with it; a person taken hold of ends it and can be moved
  await p.evaluate(() => playSeq()); await p.waitForFunction(() => !!play); await p.waitForTimeout(400); const w = await p.locator('#world').boundingBox(), az = await p.evaluate(() => viewer.az);
  await p.mouse.move(w.x + 24, w.y + w.height - 24); await p.mouse.down(); await p.mouse.move(w.x + 90, w.y + w.height - 34, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(300); assert.deepEqual(await p.evaluate(az => [!!seq, viewer.az !== az], az), [true, true]);
  await p.evaluate(() => stopSeq()); assert.deepEqual(errs, []);
});

test('a copied shot takes over the picture that is there; words and length draw nothing, and the message about a new shot comes once', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, false); await p.evaluate(() => { startSt.off = true; startSave(); startRender(); addShot(); }); await drawn(p, 2); assert.match(await p.evaluate(() => $('#toast').textContent), /^S02을 더했어요/);
  await p.evaluate(() => { toastClear(); window.__n = 0; const f = drawThumb; drawThumb = (cv, s) => { __n++; f(cv, s); }; $('#dupBtn').click(); }); await drawn(p, 3); assert.equal(await p.evaluate(() => __n), 0, 'the same picture');
  await p.evaluate(() => { toastClear(); addShot(); }); await drawn(p, 4); assert.equal(await p.evaluate(() => __n), 0); assert.ok(!/더했어요/.test(await p.evaluate(() => $('#toast').textContent)), 'said once');
  await p.evaluate(() => { cur().action = '문을 연다'; cur().dur = 7; changed(true, true); }); await p.waitForTimeout(900); assert.equal(await p.evaluate(() => __n), 0);
  assert.ok(await p.evaluate(() => { const g = i => document.querySelectorAll('#strip .card canvas')[i].toDataURL(); return g(0) === g(2) && g(2) === g(3); }));
  await p.evaluate(() => { cur().f = 85; changed(true, true); }); await drawn(p, 4); assert.equal(await p.evaluate(() => __n), 1, 'only the shot that changed'); assert.deepEqual(errs, []);
});
