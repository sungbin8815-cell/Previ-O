const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');
const BIG = { viewport: { width: 1440, height: 900 } };
// n projects saved, then back on the home screen
const home = async (n = 2, opts = BIG) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, true);
  await r.p.evaluate(async n => { $('#coach').hidden = true; state.title = '첫 씬'; await saveProject(); for (let i = 1; i < n; i++) { newProject('씬 ' + (i + 1), Object.keys(TEMPLATES)[0]); await new Promise(r => setTimeout(r, 400)); } }, n);
  await r.p.waitForTimeout(500); await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; $('#homeBtn').click(); }); await r.p.waitForTimeout(900); return r; };
const top = (p, s) => p.evaluate(s => { const e = document.querySelector(s); if (!e || !e.getBoundingClientRect().height) return null; return Math.round(e.getBoundingClientRect().top); }, s);

test('first visit: one picture, one sentence, one button; 프로 is a quiet second way in', { timeout: 180_000 }, async () => {
  for (const [opts, mode] of [[BIG, 'simple'], [{ device: 'iPhone 13' }, 'simple'], [{ device: 'iPhone SE (3rd gen)' }, 'pro']]) {
    const { b, p, errs } = await open(opts); after(() => b.close());
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#mcModeP button')].map(x => x.textContent.trim())), ['시작하기', '프로 모드로 시작']);
    const r = await p.evaluate(() => { const m = $('#mcModeP'), im = m.querySelector('img'), k = [...m.querySelectorAll('h1,p,button')].map(e => e.getBoundingClientRect()); return { fit: k.every(x => x.top >= 0 && x.bottom <= innerHeight && x.left >= 0 && x.right <= innerWidth), pic: im.complete && im.naturalWidth > 600, tap: Math.min(...[...m.querySelectorAll('button')].map(x => x.getBoundingClientRect().height)) }; });
    assert.ok(r.fit, 'everything fits without scrolling'); assert.ok(r.pic, 'the picture is there'); assert.ok(r.tap >= 44);
    await p.click(`[data-uimode="${mode}"]`); await p.waitForTimeout(300);
    assert.deepEqual(await p.evaluate(() => [uiMode, $('#mcSetP').hidden]), [mode, false], 'straight on to choosing a place'); assert.deepEqual(errs, []); await b.close(); }
});

test('whoever starts before the storage is ready stays where they are', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open(BIG); after(() => b.close());
  // the storage answers late, as it may on a slow phone: here when the test says so
  await p.addInitScript(() => { const op = IDBFactory.prototype.open; IDBFactory.prototype.open = function (n, v) { const q = op.call(this, n, v); if (n !== 'frameconti') return q; return { get result() { return q.result; }, set onupgradeneeded(f) { q.onupgradeneeded = f; }, set onerror(f) { q.onerror = f; }, set onblocked(f) { q.onblocked = f; }, set onsuccess(f) { q.onsuccess = () => { window.dbAnswer = f; }; } }; }; });
  const ready = async () => { await p.waitForFunction(() => window.dbAnswer, null, { timeout: 60_000 }); await p.evaluate(() => { dbAnswer(); }); await p.waitForFunction(() => store.backend() === 'IndexedDB', null, { timeout: 60_000 }); await p.waitForTimeout(900); };
  await p.reload({ waitUntil: 'load' }); await p.evaluate(() => { setUiMode('pro', true); newProject('빨리 시작', 'empty'); planStart('wall'); state.set.props.push(lineOf('wall', { x: -2, z: 0 }, { x: 2, z: 0 })); changed(true, true); histCommit(); });
  assert.equal(await p.evaluate(() => store.backend()), 'localStorage', 'not ready yet'); await ready();
  assert.deepEqual(await p.evaluate(() => [PLAN.on, mode, $('#startScreen').hidden, state.title, state.set.props.length, undoS.length > 0, location.hash === '#/p/' + projId]), [true, 'top', true, '빨리 시작', 1, true, true]);
  // and it is kept: the same project stands in the list the next time, while a page of the start screen chosen before that stays in front
  await p.evaluate(() => saveNow()); await p.waitForTimeout(500); await p.evaluate(() => { location.hash = ''; }); await p.reload({ waitUntil: 'load' }); await p.evaluate(() => $('#mcNew').click()); assert.equal(await p.evaluate(() => $('#mcSetP').hidden), false); await ready();
  assert.deepEqual(await p.evaluate(() => [$('#startScreen').hidden, $('#mcSetP').hidden, projects().map(q => q.title).join()]), [false, false, '빨리 시작']); assert.deepEqual(errs, []);
});

test('computers: the last project is large, new and open stand beside it, the recent ones under it', { timeout: 180_000 }, async () => {
  const { p, errs } = await home(3);
  const box = s => p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom) }; }, s);
  const last = await box('#mcResume'), nw = await box('#mcNew'), rec = await box('#mcRecentS'), tut = await box('#mcTut');
  assert.ok(nw.r <= last.l && tut.r <= last.l, 'a column of actions beside the picture'); assert.ok(rec.t >= last.b - 1 && rec.b <= 900, 'recent ones under it, on the same screen');
  assert.ok((last.r - last.l) * (last.b - last.t) > 0.4 * 1440 * 900, 'the picture is the largest thing');
  assert.equal(await p.evaluate(() => $('#mcResumeT').textContent), '씬 3'); assert.equal(await p.evaluate(() => $('#mcResumeI').src.startsWith('data:image/')), true, 'its own picture');
  assert.equal(await p.evaluate(() => [...document.querySelectorAll('#mcMain button')].filter(b => b.getBoundingClientRect().width && getComputedStyle(b).backgroundColor === getComputedStyle($('#mcNew')).backgroundColor).length), 1, 'one button in the accent colour');
  await p.screenshot({ path: path.join(OUT, 'home-desk.png') });
  await p.click('#mcResume'); await p.waitForTimeout(900); assert.deepEqual(await p.evaluate(() => [$('#startScreen').hidden, state.title]), [true, '씬 3']); assert.deepEqual(errs, []);
});

test('recent is a list of rows', { timeout: 180_000 }, async () => {
  const { p } = await home(4, { device: 'iPhone 13' });
  const tiles = await p.evaluate(() => [...document.querySelectorAll('#mcRecent .hm-prow')].map(e => { const r = e.getBoundingClientRect(); return { t: Math.round(r.top), w: Math.round(r.width), img: !!e.querySelector('img,.hm-noth'), name: e.querySelector('.hm-pt b').textContent }; }));
  assert.deepEqual(tiles.map(x => x.name), ['씬 3', '씬 2', '첫 씬'], 'the last one stands above them'); assert.ok(tiles[1].t > tiles[0].t && tiles[2].t > tiles[1].t, 'rows stack'); assert.ok(tiles.every(x => x.w === tiles[0].w && x.img));
  await p.click('#mcRecent .hm-prow:nth-child(2) [data-open]'); await p.waitForTimeout(900);
  assert.deepEqual(await p.evaluate(() => [$('#startScreen').hidden, state.title]), [true, '씬 2']);
});

test('choosing a place: every place and template has its picture, and one tap starts it', { timeout: 180_000 }, async () => {
  const { p, errs } = await home(1);
  const n0 = await p.evaluate(() => projects().length);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('.hm-actions .hm-act')].filter(b => b.getBoundingClientRect().width).map(b => b.textContent.trim())), ['새 프로젝트', '불러오기']);
  await p.click('#mcNew'); assert.equal(await p.evaluate(() => $('#mcSetP').hidden), false);
  const c = await p.evaluate(async () => { const all = [...document.querySelectorAll('#mcSets .hm-card')], im = [...document.querySelectorAll('#mcSets img')]; im.forEach(i => { i.loading = 'eager'; }); await Promise.all(im.map(i => i.decode().catch(() => {})));
    return { keys: all.map(b => b.dataset.set || b.dataset.tpl), bad: im.filter(i => !i.naturalWidth).map(i => i.src), n: im.length, want: SET_PRESETS.map(x => x.k).concat(Object.keys(TEMPLATES)) }; });
  assert.deepEqual([...c.keys].sort(), [...c.want].sort(), 'all places and templates are offered once'); assert.deepEqual(c.bad, []); assert.equal(c.n, c.keys.length - 1, 'only the blank one has no picture');
  await p.click('#mcSetP [data-back]'); await p.click('#mcLoad'); assert.equal(await p.evaluate(() => $('#mcLoadP').hidden), false); await p.click('#mcLoadP [data-back]');
  await p.click('#mcNew'); await p.click('#mcSets [data-set="cafe"]'); await p.waitForTimeout(1200);
  assert.equal(await p.evaluate(() => $('#startScreen').hidden), true); assert.equal(await p.evaluate(() => projects().length), n0 + 1); assert.deepEqual(errs, []);
});

test('what is pressed says that it is being opened before the work starts; a second press does nothing', { timeout: 180_000 }, async () => {
  const { p, errs } = await home(2, { device: 'iPhone 13' }); const n0 = await p.evaluate(() => projects().length);
  // what a person sees in the frames before the set is built
  const press = (sel, twice) => p.evaluate(async ([sel, twice]) => { const b = document.querySelector(sel), S = $('#startScreen'); b.click(); if (twice) document.querySelector(twice).click(); const r = { wait: b.textContent.includes('여는 중'), on: b.classList.contains('on'), open: !S.hidden }; await new Promise(f => { const t = () => S.hidden ? f() : setTimeout(t, 60); t(); }); await new Promise(f => setTimeout(f, 300)); return { ...r, left: document.querySelectorAll('.hm-wait').length, cls: S.classList.contains('opening') }; }, [sel, twice]);
  const said = { wait: true, on: true, open: true, left: 0, cls: false };
  assert.deepEqual(await press('#mcResume'), said); await p.evaluate(() => $('#homeBtn').click()); await p.waitForTimeout(900); assert.deepEqual(await press('#mcRecent [data-open]'), said);
  await p.evaluate(() => { $('#homeBtn').click(); mcShow('mcSetP'); }); await p.waitForTimeout(600); assert.deepEqual(await press('#mcSets [data-set="cafe"]', '#mcSets [data-set="street"]'), said); assert.equal(await p.evaluate(() => state.title), '카페');
  await p.waitForFunction(n => projects().length === n, n0 + 1, { timeout: 20_000 }); assert.deepEqual(errs, []);
});

test('no projects: home offers a new one, with no empty lists', { timeout: 180_000 }, async () => {
  const { b, p } = await open(BIG); after(() => b.close());
  await p.click('[data-uimode="pro"]'); await p.waitForTimeout(400); await p.click('#mcSetP [data-back]');
  assert.equal(await p.evaluate(() => $('#mcRecentS').hidden), true); assert.ok(await top(p, '#mcNew') !== null && await top(p, '#mcNew') < 500);
  await p.click('#mcResume'); assert.equal(await p.evaluate(() => $('#mcSetP').hidden), false, 'the large picture leads to the places');
});

test('long names are cut, not widened', { timeout: 180_000 }, async () => {
  for (const opts of [BIG, { device: 'iPhone 13' }]) {
    const { p } = await home(2, opts);
    await p.evaluate(async () => { newProject('아주 아주 긴 이름의 프로젝트 제목이 여기까지 계속 이어집니다 정말로 길어요', Object.keys(TEMPLATES)[0]); await new Promise(r => setTimeout(r, 500)); newProject('짧은 이름', 'blank'); await new Promise(r => setTimeout(r, 500)); $('#homeBtn').click(); }); await p.waitForTimeout(800);
    const r = await p.evaluate(() => { const a = document.querySelectorAll('#mcRecent .hm-prow'), b = a[0].querySelector('.hm-pt b'); return { cut: b.scrollWidth > b.clientWidth, w0: Math.round(a[0].getBoundingClientRect().width), w1: Math.round(a[1].getBoundingClientRect().width) }; });
    assert.ok(r.cut, 'the long name is cut'); assert.ok(Math.abs(r.w0 - r.w1) <= 1, JSON.stringify(r));
  }
});

test('delete asks twice', { timeout: 180_000 }, async () => {
  const { p } = await home(3);
  const n0 = await p.evaluate(() => projects().length);
  await p.click('#mcRecent .hm-prow:first-child [data-pmenu]'); await p.click('#mcRecent [data-pdel]');
  assert.equal(await p.evaluate(() => projects().length), n0);
  await p.click('#mcRecent [data-pdel]'); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => projects().length), n0 - 1);
  assert.equal(await p.evaluate(() => document.querySelectorAll('#mcRecent .hm-prow').length), n0 - 2, 'the last project stands above the list');
  await p.click('#mcLoad'); assert.equal(await p.evaluate(() => document.querySelectorAll('#mcList .hm-prow').length), n0 - 1);
});

test('the tutorial: one row on the home starts it, ✕ puts it away, and it goes on where it stood', { timeout: 240_000 }, async () => {
  const { p, errs } = await home(1); const plate = () => p.evaluate(() => $('#coach').hidden ? null : $('#coachN').textContent.trim());
  await p.click('#mcTut'); await p.waitForFunction(() => !$('#coach').hidden, null, { timeout: 20_000 }); await p.waitForTimeout(300); const first = await plate(); assert.ok(first, 'the first step stands'); assert.equal(await p.evaluate(() => $('#startScreen').hidden), true);
  await p.click('#coachSkip'); await p.waitForTimeout(500); const second = await plate(); assert.notEqual(second, first, 'a step can be skipped');
  await p.click('#coachEnd'); await p.waitForTimeout(300); assert.equal(await plate(), null); assert.match(await p.evaluate(() => $('#toast').innerText), /이어 할 수 있어요/);
  assert.deepEqual(await p.evaluate(() => JSON.parse(localStorage.getItem('previo.tutpause')).i), 1);
  // kept over a reload; the app menu offers to go on
  await p.reload(); await p.waitForTimeout(1500); await p.evaluate(() => $('#tourBtn').click()); await p.waitForTimeout(400);
  assert.match(await p.textContent('#questGo'), /^이어 하기 · 1장 2단계$/); assert.equal(await p.evaluate(() => $('#tutRestart').hidden), false);
  await p.click('#questGo'); await p.waitForFunction(() => !$('#coach').hidden, null, { timeout: 20_000 }); await p.waitForTimeout(300); assert.equal(await plate(), second, 'the same step'); assert.equal(await p.evaluate(() => $('#questCard').hidden), true); assert.deepEqual(errs, []);
});

test('whoever finished the old nine chapters has finished the new ones', { timeout: 180_000 }, async () => {
  const { b, p } = await open(BIG); after(() => b.close());
  await p.evaluate(() => { localStorage.setItem('previo.lessons', JSON.stringify(['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9'])); }); await p.reload(); await p.waitForTimeout(1200); await blank(p, true); await p.evaluate(() => $('#tourBtn').click()); await p.waitForTimeout(400);
  assert.equal(await p.textContent('#questGo'), '처음부터 다시'); assert.equal(await p.evaluate(() => document.querySelectorAll('#questList .ok').length === document.querySelectorAll('#questList [data-q]').length), true);
});

test('the tile menu stays inside the recent row on phones', { timeout: 180_000 }, async () => {
  for (const opts of [{ device: 'iPhone 13' }, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }]) {
    const { p } = await home(2, opts);
    await p.click('#mcRecent .hm-prow:first-child [data-pmenu]'); await p.waitForTimeout(200);
    const r = await p.evaluate(() => { const m = document.querySelector('#mcRecent .hm-rmenu').getBoundingClientRect(), row = $('#mcRecent').getBoundingClientRect(), d = document.querySelector('#mcRecent .hm-dots').getBoundingClientRect(); return { inside: m.left >= row.left - 1 && m.right <= row.right + 1 && m.top >= row.top - 1 && m.bottom <= row.bottom + 1, dots: Math.min(d.width, d.height), focus: document.activeElement.closest('.hm-rmenu') !== null }; });
    assert.ok(r.inside, 'menu inside the row'); assert.ok(r.dots >= 44); assert.ok(r.focus, 'focus moved into the menu');
  }
});

test('phone home has no sideways scroll', { timeout: 180_000 }, async () => {
  const { p } = await home(3, { device: 'iPhone 13' });
  assert.ok(await p.evaluate(() => { const m = $('#startScreen'); return m.scrollWidth <= m.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }));
  assert.ok(await p.evaluate(() => { const r = $('#mcTut').getBoundingClientRect(); return r.bottom <= innerHeight; }), 'home fits on one screen');
  await p.screenshot({ path: path.join(OUT, 'home-phone.png') });
});

test('the version follows the published date and saving asks the browser to keep the data', { timeout: 180_000 }, async () => {
  const { b, p } = await open(BIG); after(() => b.close());
  await p.evaluate(() => { window.__persist = 0; if (navigator.storage) navigator.storage.persist = () => { window.__persist++; return Promise.resolve(true); }; });
  const v = await p.evaluate(() => [...document.querySelectorAll('.ver, .hm-ver')].map(e => e.textContent));
  assert.ok(v.length >= 2 && v.every(t => /^버전 \d{4}\.\d\d\.\d\d \d\d:\d\d$/.test(t) && t === v[0]), JSON.stringify(v));
  await blank(p, true); await p.evaluate(() => save()); await p.waitForTimeout(800);
  assert.equal(await p.evaluate(() => window.__persist), 1);
});

test('a full backup brings back every project and photo, and only safe pictures', { timeout: 240_000 }, async () => {
  const { p } = await home(2);
  await p.evaluate(async () => { const c = document.createElement('canvas'); c.width = 64; c.height = 48; c.getContext('2d').fillRect(0, 0, 64, 48);
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg')); await galTx('readwrite', s => s.put({ id: 'p1', t: 1, blob, thumb: c.toDataURL('image/jpeg'), meta: { f: '35mm' } })); });
  await p.click('#mcAll'); assert.equal(await p.evaluate(() => !!$('#mcBackup') && !$('#mcLoadP').hidden), true);
  const text = await p.evaluate(async () => (await packBackup()).text), o = JSON.parse(text);
  assert.equal(o.format, 'previo-backup'); assert.equal(o.projects.length, 2); assert.equal(o.photos.length, 1);
  o.projects[0].row.thumb = 'x" onerror="window.__bad=1'; o.projects.push({ row: { id: 'a"b' }, state: o.projects[1].state });
  await p.evaluate(async () => { for (const r of projects()) await store.del(r.id); await galTx('readwrite', s => s.clear()); }); assert.equal(await p.evaluate(() => projects().length), 0);
  await p.setInputFiles('#fileIn', { name: 'b.previo', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(o)) }); await p.waitForTimeout(1500);
  assert.equal(await p.evaluate(() => projects().length), 2, 'the two good projects come back, the bad id does not');
  assert.equal(await p.evaluate(async () => (await galTx('readonly', s => s.getAllKeys())).length), 1);
  assert.equal(await p.evaluate(() => projects().some(r => r.thumb && !r.thumb.startsWith('data:image/'))), false);
  await p.evaluate(() => showStart()); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => window.__bad), undefined);
  await p.setInputFiles('#fileIn', { name: 'b.previo', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(o)) }); await p.waitForTimeout(1500);
  assert.equal(await p.evaluate(() => projects().length), 2, 'restoring twice adds nothing');
});
