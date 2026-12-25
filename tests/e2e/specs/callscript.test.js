const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { open, OUT } = require('../lib/harness');
const { blank } = require('../lib/start');
const BIG = { viewport: { width: 1440, height: 900 } };
const start = async (opts = BIG, pro = false) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; }); return r; };
const SCRIPT = 'S#1. 카페 - 낮\n지수가 창가에 앉아 커피를 마신다.\n지수: 늦었네.\n민호: (숨을 고르며) 미안, 길이 막혔어. 오는 길에 사고가 나서 한참을 서 있었거든, 정말이야.\n지수: 괜찮아.\n\nS#2. 거리 - 밤\n민호가 혼자 걷는다.';

test('script turns into shots: wide first, dialogue on the speaker, undo restores', { timeout: 240_000 }, async () => {
  const { p, errs } = await start();
  const n0 = await p.evaluate(() => state.shots.length);
  await p.locator('.ax-host[data-for="scriptBtn"] button').click(); await p.fill('#scriptText', SCRIPT); await p.waitForTimeout(200);
  const info = await p.textContent('#scriptInfo'); assert.match(info, /5컷 · 씬 2개 · 인물 지수, 민호/);
  await p.click('#scriptGo'); await p.waitForTimeout(500);
  const r = await p.evaluate(n0 => { const made = state.shots.slice(1, 6);
    return { n: state.shots.length - n0, names: [castName('A'), castName('B')], bOn: made.every(s => s.B.on),
      shots: made.map(s => ({ size: autoSize(s, optics(s), s.afT), af: s.afT, dl: s.dialogue, act: s.action, note: s.note, dur: s.dur })), hidden: $('#scriptModal').hidden }; }, n0);
  assert.equal(r.n, 5); assert.ok(r.hidden); assert.deepEqual(r.names, ['지수', '민호']); assert.ok(r.bOn);
  assert.equal(r.shots[0].size, 'WS'); assert.equal(r.shots[0].note, 'S#1. 카페 - 낮');
  assert.equal(r.shots[1].af, 'A'); assert.equal(r.shots[1].dl, '지수: 늦었네.'); assert.equal(r.shots[1].size, 'MCU');
  assert.equal(r.shots[2].af, 'B'); assert.equal(r.shots[2].act, '민호 (숨을 고르며)'); assert.equal(r.shots[2].size, 'CU'); assert.ok(r.shots[2].dur > r.shots[1].dur);
  assert.equal(r.shots[4].size, 'WS'); assert.equal(r.shots[4].af, 'B'); assert.equal(r.shots[4].note, 'S#2. 거리 - 밤');
  await p.screenshot({ path: path.join(OUT, 'script-shots.png') });
  await p.evaluate(() => undo()); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => state.shots.length), n0);
  assert.deepEqual(errs, []);
});

test('script parser: screenplay layout and replace', { timeout: 240_000 }, async () => {
  const { p, errs } = await start();
  const b = await p.evaluate(() => parseScript('INT. OFFICE - DAY\nJOHN\nWhere were you?\nMARY\n(quietly)\nOut.\n\nThe phone rings.'));
  assert.deepEqual(b.map(x => x.kind), ['scene', 'line', 'line', 'action']);
  assert.equal(b[2].who, 'MARY'); assert.equal(b[2].how, 'quietly'); assert.equal(b[2].say, 'Out.');
  await p.evaluate(() => $('#scriptBtn').click()); await p.fill('#scriptText', '지수: 안녕.\n민호: 응.'); await p.check('#scriptReplace'); await p.click('#scriptGo'); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => state.shots.map(s => s.dialogue)), ['지수: 안녕.', '민호: 응.']);
  assert.deepEqual(errs, []);
});

test('call sheet: fields save, times follow setups, prints', { timeout: 240_000 }, async () => {
  const { p, errs } = await start();
  await p.evaluate(() => { addShot(); addShot(); state.shots[2].cam.pan += 90; state.shots[2].takes = 3; renderAll(); });
  await p.evaluate(() => { xMenu(true); menuMore($('#xMore'), true); }); await p.click('#callBtn'); /* in 간편 it lies behind 더 보기 */ await p.waitForTimeout(200);
  await p.fill('#cDate', '2026-12-15'); await p.fill('#cTime', '07:30'); await p.fill('#cPlace', '성수동 카페'); await p.click('#cPrepOut'); await p.keyboard.type('30'); await p.keyboard.press('Enter'); await p.click('#cPerOut'); await p.keyboard.type('10'); await p.keyboard.press('Enter');
  const r = await p.evaluate(() => ({ call: state.call, prev: $('#callPrev').textContent, plan: callPlan().rows.map(x => hm(x.at)) }));
  assert.equal(r.call.location, '성수동 카페'); assert.equal(r.call.time, '07:30'); assert.equal(r.call.prep, 30);
  assert.deepEqual(r.plan, ['08:00', '08:10', '08:50']);
  assert.match(r.prev, /2026년 12월 15일 \(화\)/); assert.match(r.prev, /촬영 순서/); assert.match(r.prev, /셋업 B/);
  await p.screenshot({ path: path.join(OUT, 'callsheet.png') });
  await p.evaluate(() => { window.print = () => { window.__printed = document.body.classList.contains('print-call') && $('#callSheet').textContent.includes('콜시트'); }; });
  await p.click('#callPrintBtn'); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => window.__printed), true);
  assert.deepEqual(errs, []);
});

test('light and rig lists show a picture for each item', { timeout: 240_000 }, async () => {
  const { p, errs } = await start(BIG, true);
  await p.click('#rail [data-pane="light"]'); await p.waitForTimeout(300);
  if (await p.evaluate(() => $('#drawer .psh[data-sec="light:add"]').getAttribute('aria-expanded') !== 'true')) await p.click('#drawer .psh[data-sec="light:add"]'); await p.waitForTimeout(400);
  const pics = sel => p.evaluate(sel => [...document.querySelectorAll(sel)].map(e => /^url\("?(data:image\/png|[^"]*props\/thumbs\/)/.test(e.style.backgroundImage)), sel);
  const scrollAll = sel => p.evaluate(sel => document.querySelectorAll(sel).forEach(e => e.scrollIntoView()), sel);
  await scrollAll('#fxAdd [data-lpic]'); await p.waitForTimeout(600);
  let r = await pics('#fxAdd [data-lpic]'); assert.ok(r.length >= 3 && r.every(Boolean), JSON.stringify(r));
  for (const c of ['HMI', 'LED', '소프트', '실용등', '그립']) { await p.evaluate(c => { fxCat = c; fxFam = null; renderFxAdd(); }, c); await scrollAll('#fxAdd [data-lpic]'); await p.waitForTimeout(500);
    r = await pics('#fxAdd [data-lpic]'); assert.ok(r.length && r.every(Boolean), c + JSON.stringify(r)); }
  await p.evaluate(() => openPane('rig')); await p.waitForTimeout(400);
  for (let i = 0; i < 4; i++) { await p.evaluate(i => document.querySelectorAll('#rigList .gtabs button')[i].click(), i); await scrollAll('#rigList .riglist:not([hidden]) [data-rpic]'); await p.waitForTimeout(500); }
  r = await p.evaluate(() => RIG_GROUPS.flatMap(([, ids]) => ids).map(id => !!rigPic(id)));
  assert.ok(r.every(Boolean), JSON.stringify(r));
  await p.evaluate(() => document.querySelector('#rigList [data-rig="dolly"]').click()); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => cur().rig), 'dolly');
  assert.deepEqual(errs, []);
});
