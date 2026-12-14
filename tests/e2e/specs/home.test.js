const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');
const BIG = { viewport: { width: 1440, height: 900 } };
// n projects saved, then back on the home screen
const home = async (n = 2, opts = BIG) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, true);
  await r.p.evaluate(async n => { $('#coach').hidden = true; state.title = '첫 씬'; save(); for (let i = 1; i < n; i++) { newProject('씬 ' + (i + 1), Object.keys(TEMPLATES)[0]); await new Promise(r => setTimeout(r, 400)); } }, n);
  await r.p.waitForTimeout(500); await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; $('#homeBtn').click(); }); await r.p.waitForTimeout(900); return r; };
const top = (p, s) => p.evaluate(s => { const e = document.querySelector(s); if (!e || !e.getBoundingClientRect().height) return null; return Math.round(e.getBoundingClientRect().top); }, s);

test('computers: one window in the middle, new on the left, recent on the right, actions under them', { timeout: 180_000 }, async () => {
  const { p, errs } = await home(2);
  const box = s => p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom) }; }, s);
  const win = await box('#mcMain'), nw = await box('#mcFocus'), tut = await box('#mcTut'), rec = await box('#mcRecentS'), tpl = await box('#hmTplS');
  assert.ok(Math.abs((win.l + win.r) / 2 - 720) <= 2 && Math.abs((win.t + win.b) / 2 - 450) <= 2, 'the window sits in the middle ' + JSON.stringify(win));
  assert.ok(tpl.r <= rec.l + 1 && tpl.t === rec.t, 'templates beside recent');
  assert.ok(nw.t >= rec.b - 1 && tut.t > nw.t, 'start buttons, then learn links, under them');
  await p.screenshot({ path: path.join(OUT, 'home-desk.png') }); assert.deepEqual(errs, []);
});

test('recent is a list of rows', { timeout: 180_000 }, async () => {
  const { p } = await home(3);
  const tiles = await p.evaluate(() => [...document.querySelectorAll('#mcRecent .hm-prow')].map(e => { const r = e.getBoundingClientRect(); return { t: Math.round(r.top), w: Math.round(r.width), img: !!e.querySelector('img,.hm-noth'), name: e.querySelector('.hm-pt b').textContent }; }));
  assert.equal(tiles.length, 3); assert.ok(tiles[1].t > tiles[0].t && tiles[2].t > tiles[1].t, 'rows stack'); assert.ok(tiles.every(x => x.w === tiles[0].w));
  await p.click('#mcRecent .hm-prow:nth-child(2) [data-open]'); await p.waitForTimeout(900);
  assert.equal(await p.evaluate(() => $('#startScreen').hidden), true);
});

test('a template on the home starts a project', { timeout: 180_000 }, async () => {
  const { p } = await home(1);
  const n0 = await p.evaluate(() => projects().length), k = await p.evaluate(() => document.querySelector('#hmTpls [data-tpl]').dataset.tpl);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#hmTpls .hm-tchip')].map(b => b.textContent.trim())), ['빈 프로젝트', '세트 프리셋', '불러오기']);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('.hm-actions .hm-act')].filter(b => b.getBoundingClientRect().width).map(b => b.textContent.trim())), ['현장 카메라', '포커스 연습']);
  await p.click('#hmTpls [data-tsets]'); assert.equal(await p.evaluate(() => $('#mcSetP').hidden), false);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#mcSetTpls [data-tpl]')].map(b => b.dataset.tpl)), Object.keys(await p.evaluate(() => TEMPLATES)).filter(k => k !== 'blank'), 'the other templates sit in 세트 프리셋'); await p.evaluate(() => mcShow('mcMain'));
  await p.click('#hmTpls [data-tload]'); assert.equal(await p.evaluate(() => $('#mcLoadP').hidden), false); await p.evaluate(() => mcShow('mcMain'));
  await p.click(`#hmTpls [data-tpl="${k}"]`); await p.waitForTimeout(1200);
  assert.equal(await p.evaluate(() => $('#startScreen').hidden), true); assert.equal(await p.evaluate(() => projects().length), n0 + 1);
});

test('no projects shows templates right away', { timeout: 180_000 }, async () => {
  const { b, p } = await open(BIG); after(() => b.close());
  await p.getByText('프로', { exact: true }).click(); await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => $('#mcRecentS').hidden), true);
  assert.ok(await top(p, '#hmTpls') !== null && await top(p, '#hmTpls') < 500);
});

test('long names are cut, not widened', { timeout: 180_000 }, async () => {
  for (const opts of [BIG, { device: 'iPhone 13' }]) {
    const { p } = await home(1, opts);
    await p.evaluate(async () => { newProject('아주 아주 긴 이름의 프로젝트 제목이 여기까지 계속 이어집니다 정말로 길어요', Object.keys(TEMPLATES)[0]); await new Promise(r => setTimeout(r, 500)); $('#homeBtn').click(); }); await p.waitForTimeout(800);
    const r = await p.evaluate(() => { const a = document.querySelectorAll('#mcRecent .hm-prow'), b = a[0].querySelector('.hm-pt b'); return { cut: b.scrollWidth > b.clientWidth, w0: Math.round(a[0].getBoundingClientRect().width), w1: Math.round(a[1].getBoundingClientRect().width) }; });
    assert.ok(r.cut, 'the long name is cut'); assert.ok(Math.abs(r.w0 - r.w1) <= 1, JSON.stringify(r));
  }
});

test('delete asks twice', { timeout: 180_000 }, async () => {
  const { p } = await home(2);
  const n0 = await p.evaluate(() => projects().length);
  await p.click('#mcRecent .hm-prow:first-child [data-pmenu]'); await p.click('#mcRecent [data-pdel]');
  assert.equal(await p.evaluate(() => projects().length), n0);
  await p.click('#mcRecent [data-pdel]'); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => projects().length), n0 - 1);
  assert.equal(await p.evaluate(() => document.querySelectorAll('#mcRecent .hm-prow').length), n0 - 1);
});

test('tutorial switch in the menu follows changes made elsewhere and is kept', { timeout: 180_000 }, async () => {
  const { p } = await home(1);
  await p.click('#mcMenuBtn'); await p.click('#mcTutOff'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => localStorage.getItem('previo.tutoff')), '1');
  await p.click('#mcMenuBtn'); assert.equal(await p.textContent('#mcTutOff'), '튜토리얼 켜기');
  await p.evaluate(() => { mcMenu(false); setTut(true); }); // turned back on from the tutorial card
  await p.click('#mcMenuBtn'); assert.equal(await p.textContent('#mcTutOff'), '튜토리얼 끄기');
  await p.evaluate(() => mcMenu(false)); await p.click('#mcMenuBtn'); await p.click('#mcTutOff');
  await p.reload(); await p.waitForTimeout(1200); await p.evaluate(() => { if ($('#startScreen').hidden) $('#homeBtn').click(); }); await p.waitForTimeout(600);
  await p.click('#mcMenuBtn'); assert.equal(await p.textContent('#mcTutOff'), '튜토리얼 켜기');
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
  assert.ok(await p.evaluate(() => { const r = $('#mcMain').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; }), 'the window fits on the screen');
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
  assert.equal(await p.evaluate(() => gal.list.length), 1);
  assert.equal(await p.evaluate(() => projects().some(r => r.thumb && !r.thumb.startsWith('data:image/'))), false);
  await p.evaluate(() => showStart()); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => window.__bad), undefined);
  await p.setInputFiles('#fileIn', { name: 'b.previo', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(o)) }); await p.waitForTimeout(1500);
  assert.equal(await p.evaluate(() => projects().length), 2, 'restoring twice adds nothing');
});
