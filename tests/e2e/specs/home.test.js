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

test('sections in order: actions, recent, templates, links', { timeout: 180_000 }, async () => {
  const { p, errs } = await home(2);
  const t = { act: await top(p, '#mcNew'), rec: await top(p, '#mcRecent'), tpl: await top(p, '#hmTpls'), tut: await top(p, '#mcTut') };
  assert.ok(t.act < t.rec && t.rec < t.tpl && t.tpl < t.tut, JSON.stringify(t));
  assert.equal(await top(p, '#mcFocus'), t.tut, 'tutorial and focus practice are links on one line');
  await p.screenshot({ path: path.join(OUT, 'home-desk.png') }); assert.deepEqual(errs, []);
});

test('recent is a grid of small tiles', { timeout: 180_000 }, async () => {
  const { p } = await home(3);
  const tiles = await p.evaluate(() => [...document.querySelectorAll('#mcRecent .hm-prow')].map(e => { const r = e.getBoundingClientRect(); return { t: Math.round(r.top), w: Math.round(r.width), img: !!e.querySelector('img,.hm-noth'), name: e.querySelector('.hm-pt b').textContent }; }));
  assert.equal(tiles.length, 3); assert.equal(tiles[0].t, tiles[1].t, 'tiles sit side by side'); assert.ok(tiles.every(x => x.w <= 260 && x.img));
  await p.click('#mcRecent .hm-prow:nth-child(2) [data-open]'); await p.waitForTimeout(900);
  assert.equal(await p.evaluate(() => $('#startScreen').hidden), true);
});

test('a template on the home starts a project', { timeout: 180_000 }, async () => {
  const { p } = await home(1);
  const n0 = await p.evaluate(() => projects().length), k = await p.evaluate(() => document.querySelector('#hmTpls [data-tpl]').dataset.tpl);
  assert.equal(await p.evaluate(() => document.querySelectorAll('#hmTpls [data-tpl]').length), await p.evaluate(() => Object.keys(TEMPLATES).length));
  await p.click(`#hmTpls [data-tpl="${k}"]`); await p.waitForTimeout(1200);
  assert.equal(await p.evaluate(() => $('#startScreen').hidden), true); assert.equal(await p.evaluate(() => projects().length), n0 + 1);
});

test('no projects shows templates right away', { timeout: 180_000 }, async () => {
  const { b, p } = await open(BIG); after(() => b.close());
  await p.getByText('프로', { exact: true }).click(); await p.waitForTimeout(600);
  assert.equal(await p.evaluate(() => $('#mcRecentS').hidden), true);
  assert.ok(await top(p, '#hmTpls') !== null && await top(p, '#hmTpls') < 400);
});

test('long names are cut, not widened', { timeout: 180_000 }, async () => {
  const { p } = await home(2);
  await p.evaluate(() => { const l = projects(); l[0].title = '아주 아주 긴 이름의 프로젝트 제목이 여기까지 계속 이어집니다 정말로'; try { localStorage.setItem('frameconti.projects', JSON.stringify(l)); } catch (e) {} mcRecent(); document.querySelector('#mcRecent .hm-pt b').textContent = l[0].title; });
  const r = await p.evaluate(() => { const a = document.querySelectorAll('#mcRecent .hm-prow'); return [a[0].getBoundingClientRect().width, a[1].getBoundingClientRect().width, getComputedStyle(a[0].querySelector('.hm-pt b')).textOverflow]; });
  assert.ok(Math.abs(r[0] - r[1]) < 2); assert.equal(r[2], 'ellipsis');
});

test('delete asks twice', { timeout: 180_000 }, async () => {
  const { p } = await home(2);
  await p.click('#mcRecent .hm-prow:first-child [data-pmenu]'); await p.click('#mcRecent [data-pdel]');
  assert.equal(await p.evaluate(() => document.querySelectorAll('#mcRecent .hm-prow').length), 2);
  await p.click('#mcRecent [data-pdel]'); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => document.querySelectorAll('#mcRecent .hm-prow').length), 1);
});

test('tutorial switch in the menu', { timeout: 180_000 }, async () => {
  const { p } = await home(1);
  await p.click('#mcMenuBtn'); const t0 = await p.textContent('#mcTutOff');
  await p.click('#mcTutOff'); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => localStorage.getItem('previo.tutoff')), '1');
  await p.click('#mcMenuBtn'); assert.notEqual(await p.textContent('#mcTutOff'), t0);
});

test('phone home has no sideways scroll', { timeout: 180_000 }, async () => {
  const { p } = await home(3, { device: 'iPhone 13 landscape' });
  assert.ok(await p.evaluate(() => { const m = $('#startScreen'); return m.scrollWidth <= m.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1; }));
  assert.ok(await p.evaluate(() => document.querySelector('#mcRecent .hm-prow').getBoundingClientRect().width <= 160), 'phone tiles stay small');
  await p.screenshot({ path: path.join(OUT, 'home-phone.png') });
});
