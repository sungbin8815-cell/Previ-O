// 휴대폰 패널은 내리지 않는다(사용자 결정): 값 판에서 누른 값 하나만 그 아래에서 조절한다 (app/deck.js)
const { test, after } = require('node:test'), assert = require('node:assert/strict');
const { open } = require('../lib/harness.js'), { blank } = require('../lib/start.js');
const begin = async (o, pro) => { const r = await open(o); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { startSt.off = true; startRender(); newProject('t', 'set:cafe'); }); await r.p.waitForTimeout(1200); return r; };
const TABS = { cam: ['dist', 'shoot', 'rig'], light: ['placed', 'sky'], set: ['room', 'build'], person: ['cast', 'pose'] };

for (const pro of [true, false]) test(`${pro ? '프로' : '간편'}: 어느 탭도, 어느 값도 내려야 보이지 않는다`, { timeout: 240_000 }, async () => {
  const { p, errs } = await begin({ device: 'iPhone 13' }, pro), long = [];
  const look = async name => { await p.waitForTimeout(250); const [v, a] = await p.evaluate(() => { const d = $('#drawer .db'); return [d.clientHeight, d.scrollHeight]; }); if (a > v + 1) long.push(`${name} ${a}/${v}`); };
  const each = async name => { const n = await p.locator('.deck button:visible').count(); for (let i = 0; i < n; i++) { const b = p.locator('.deck button:visible').nth(i), t = await b.textContent(); await b.tap(); await look(`${name} › ${t}`); } return n; };
  for (const [k, T] of Object.entries(TABS)) for (const t of T) { if (t === 'rig' && !pro) continue; await p.evaluate(([k, t]) => { openPane(k); paneTab(k, t); }, [k, t]); await look(`${k}/${t}`); await each(`${k}/${t}`); }
  if (pro) { await p.evaluate(() => { openPane('cam'); paneTab('cam', 'shoot'); }); for (const v of ['lens', 'iris', 'focus', 'sh', 'iso', 'nd', 'wb', 'fmt']) { await p.evaluate(v => camValue(v), v); await look('cam/' + v); } assert.ok(await each('cam/fmt') >= 5); }
  await p.evaluate(() => { openPane('light'); paneTab('light', 'placed'); }); await p.waitForTimeout(300); await p.locator('#lightList .mixname:visible, #lightList .ax-host:visible button').last().tap(); await look('light'); assert.ok(await each('light') >= 3);
  await p.evaluate(() => { const o = state.set.props[0]; selObj = { id: o.id, kind: 'prop' }; openPane('set'); renderAll(); syncBars(); }); await look('prop'); assert.ok(await each('prop') >= 4);
  assert.deepEqual(long, []); assert.deepEqual(errs, []);
});

test('값을 누르면 그 줄만 보이고, 값 판은 바뀐 값을 바로 적는다', { timeout: 150_000 }, async () => {
  const { p, errs } = await begin({ device: 'iPhone 13' }, true);
  await p.evaluate(() => { openPane('set'); paneTab('set', 'room'); }); await p.waitForTimeout(400);
  const val = k => p.locator(`.deck:visible [data-dkb="${k}"] b`).textContent(), seen = () => p.evaluate(() => ['#roomSeg', '#ceilSeg', '[data-surf="fin"]', '[data-surf="floor"]'].filter(q => $(q).closest('.surf, .lh').getClientRects().length));
  assert.deepEqual(await seen(), ['#roomSeg']); await p.locator('[data-dkb="벽"]').tap(); assert.deepEqual(await seen(), ['[data-surf="fin"]']);
  const was = await val('벽'); await p.locator('[data-surf="fin"] [data-fin]:visible, [data-surf="fin"] button[aria-pressed="false"]:visible').last().tap(); await p.waitForTimeout(300);
  await p.locator('[data-dkb="천장"]').tap(); await p.evaluate(() => $('#ceilSeg [data-h="2.4"]').click()); await p.waitForTimeout(300); assert.equal(await val('천장'), '2.4m'); assert.ok(was);
  await p.evaluate(() => { openPane('person'); paneTab('person', 'pose'); }); await p.waitForTimeout(400); await p.locator('[data-dkb="관절"]').tap(); assert.equal(await p.locator('#poseBody .bodymap').isVisible(), true); assert.equal(await p.locator('#poseBody .poserow').isVisible(), false);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'shoot'); camValue('fmt'); }); await p.waitForTimeout(300); await p.locator('#camSetup').tap(); await p.waitForTimeout(300); assert.equal(await p.locator('#camVals').isVisible(), true, 'the way back');
  await p.evaluate(() => camValue('lens')); await p.waitForTimeout(300); await p.locator('.csub[data-tab="lens"] > details > summary').tap(); await p.waitForTimeout(300); // ⋯: a page in the same place
  assert.equal(await p.locator('#camVals').isVisible(), false); assert.ok(await p.evaluate(() => { const d = $('#drawer .db'); return d.scrollHeight <= d.clientHeight + 1 && $('.cmpfold').getClientRects().length > 0; }));
  assert.deepEqual(errs, []);
});

test('컴퓨터에서는 값 판이 없고 줄이 모두 펼쳐져 있다', { timeout: 120_000 }, async () => {
  const { p, errs } = await begin({ viewport: { width: 1440, height: 900 } }, true);
  await p.evaluate(() => openPane('person')); await p.waitForTimeout(500);
  assert.equal(await p.locator('.deck:visible').count(), 0); assert.equal(await p.evaluate(() => $('.cmpfold').parentElement.dataset.tab), 'shoot', 'the long list of distances stands last');
  assert.ok(await p.evaluate(() => [...document.querySelectorAll('.castcard .dkrow')].every(e => e.getClientRects().length || getComputedStyle(e).display === 'contents'))); assert.deepEqual(errs, []);
});

test('휴대폰 튜토리얼은 눈에 보이는 단추를 가리킨다: ⋯ 안의 설정, 그다음 다시 링, 값 판의 방 크기', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin({ device: 'iPhone 13' }, true);
  const at = el => p.evaluate(s => { const l = lessons().find(l => l.id === s[0]), i = l.steps.findIndex(x => x.t === s[1]), st = l.steps[i], q = tutNow(st.el); if (s[2]) st.go(); return [q, !!tutSeen(q), tutNow(st.p)]; }, el);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'shoot'); camValue('lens'); }); await p.waitForTimeout(400);
  const [q, seen, say] = await at(['p2', '샷 크기 유지']); assert.match(q, /summary$/); assert.ok(seen, q); assert.match(say, /⋯/);
  await p.locator('.csub[data-tab="lens"] > details > summary').tap(); await p.waitForTimeout(300); assert.deepEqual((await at(['p2', '샷 크기 유지'])).slice(0, 2), ['#keepSeg', true]);
  await at(['p2', '망원 렌즈', true]); await p.waitForTimeout(300); const ring = await at(['p2', '망원 렌즈']); assert.ok(ring[1], 'the ring is back: ' + ring[0]);
  await p.evaluate(() => { openPane('set'); paneTab('set', 'room'); }); await p.waitForTimeout(300); await p.locator('[data-dkb="벽"]').tap(); await p.waitForTimeout(200);
  const room = await at(['p3', '방 크기']); assert.equal(room[0], '[data-dkb="방 크기"]'); assert.ok(room[1]); await p.locator(room[0]).tap(); await p.waitForTimeout(200); assert.deepEqual((await at(['p3', '방 크기'])).slice(0, 2), ['#roomSeg', true]);
  assert.deepEqual(errs, []);
});

test('휴대폰 패널은 내용만큼만 높고, 아이폰 아래쪽 안전 여백은 한 번만 들어간다', { timeout: 150_000 }, async () => {
  const { p, errs } = await begin({ device: 'iPhone 13' }, true);
  const c = await p.context().newCDPSession(p); await c.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 47, bottom: 34 } }); await p.waitForTimeout(300);
  const rail = await p.evaluate(() => { const a = $('#app').getBoundingClientRect(), L = [...$('#rail').querySelectorAll('button')].filter(b => b.getClientRects().length).map(b => b.getBoundingClientRect().bottom); return a.bottom - Math.max(...L); });
  assert.ok(rail >= 20 && rail <= 34, 'under the tabs: ' + rail);
  const high = () => p.evaluate(() => $('#drawer').offsetHeight), open = async (k, t) => { await p.evaluate(([k, t]) => { openPane(k); paneTab(k, t); }, [k, t]); await p.waitForTimeout(350); return high(); };
  const room = await open('set', 'room'), shoot = await open('cam', 'shoot'); assert.ok(room < shoot - 40, `${room} ${shoot}`); assert.ok(shoot <= 280, 'shoot ' + shoot);
  const grip = await p.evaluate(() => $('#sheetGrip span').getBoundingClientRect().top - $('#drawer').getBoundingClientRect().top); assert.ok(grip >= 2 && grip <= 12, 'the grip is seen: ' + grip);
  await open('person', 'pose'); let was = 0; for (const k of ['관절', '표정', '자세', '인물']) { await p.locator(`.deck:visible [data-dkb="${k}"]`).tap(); await p.waitForTimeout(200); const h = await high(); assert.ok(h >= was, `${k} ${h} < ${was}`); was = h; }
  assert.ok((await open('person', 'cast')) < was, 'another tab is its own height'); assert.deepEqual(errs, []);
});
