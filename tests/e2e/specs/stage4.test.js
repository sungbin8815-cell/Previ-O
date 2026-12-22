// Stage 4: one first-visit checklist in all four cases, old records carried over, search on the phone, other words, one-tap empty states
const { test, after } = require('node:test'), assert = require('node:assert/strict'), { open } = require('../lib/harness'), { blank } = require('../lib/start');
const begin = async (p, pro) => { await p.getByText(pro ? '프로' : '간편 모드', { exact: true }).click(); await p.waitForTimeout(600); await p.getByRole('button', { name: /^빈 프로젝트/ }).click(); };
const T = { timeout: 180_000 };

for (const [name, opt] of [['PC', {}], ['휴대폰', { device: 'iPhone 13' }]]) for (const pro of [false, true])
  test(`첫 방문 (${name} · ${pro ? '프로' : '간편'}): 체크리스트 하나만 뜨고 네 가지를 하면 튜토리얼로 이어진다`, T, async () => {
    const { b, p, errs } = await open(opt); after(() => b.close()); await begin(p, pro);
    await p.waitForFunction(() => !$('#startCard').hidden, null, { timeout: 8000 });
    assert.deepEqual(await p.evaluate(() => [$('#coach').hidden, [...document.querySelectorAll('#startItems b')].map(e => e.textContent), $('#startN').textContent]), [true, ['인물 옮기기', '모니터 보기', '샷 추가', '보드 보기'], '0/4']);
    assert.equal(await p.evaluate(() => { const r = $('#startCard').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; }), true, 'the card fits the screen');
    assert.equal(await p.evaluate(() => { if (innerWidth >= 1000) setVp('1'); const r = $('#startOff').getBoundingClientRect(), hit = x => !!document.elementFromPoint(x, r.top + r.height / 2)?.closest('#startOff'); const ok = hit(r.left + 8) && hit(r.right - 8); if (innerWidth >= 1000) setVp('3'); return ok; }), true, 'nothing covers the close button');
    const n = t => p.waitForFunction(t => $('#startN').textContent === t, t, { timeout: 5000 });
    await p.keyboard.press('Escape'); await p.evaluate(() => { cur().A.x += 1; changed(true, true); }); await n('1/4');
    await p.evaluate(() => { if (multi()) { cur().cam.pan += 15; changed(true, true); } else setMode('mon'); }); await n('2/4');
    await p.evaluate(() => $('#addBtn').click()); await n('3/4');
    await p.evaluate(() => setView('board')); await p.waitForFunction(() => startAll(), null, { timeout: 5000 });
    await p.evaluate(() => setView('edit')); await p.waitForFunction(() => !$('#startList').hidden && !$('#startFin').hidden, null, { timeout: 5000 });
    await p.evaluate(() => { if ($('#startCard').hidden) $('#startChip').click(); }); await p.locator('#startTut').click();
    await p.waitForFunction(() => isTutScene() && !$('#coach').hidden, null, { timeout: 10000 });
    assert.equal(await p.evaluate(() => $('#startList').hidden), true); assert.deepEqual(errs, []); });

test('이미 안내를 본 사람(기록 3가지 중 하나라도)에게는 다시 뜨지 않는다', T, async () => {
  for (const [k, v] of [['previo.guide1', '1'], ['previo.start3', '{"done":["subj"],"off":false}'], ['framecontis.tour2', '1']]) {
    const { b, p, errs } = await open({}); await p.evaluate(([k, v]) => localStorage.setItem(k, v), [k, v]); await begin(p, false); await p.waitForTimeout(2500);
    assert.deepEqual(await p.evaluate(() => [$('#startList').hidden, $('#coach').hidden]), [true, true], k); assert.deepEqual(errs, []); await b.close(); } });

test('휴대폰: ☰ 맨 위의 기능 검색으로 비슷한 말을 찾아 바로 간다', T, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => appMenu(true)); await p.getByRole('menuitem', { name: '기능 검색' }).click();
  await p.waitForFunction(() => !$('#cmdk').hidden && document.activeElement.id === 'cmdInput');
  const first = q => p.evaluate(q => cmdSearch(q).map(x => x.name), q);
  assert.match((await first('180도')).join(), /가상선/); assert.match((await first('LUT')).join(), /현장 카메라/); assert.match((await first('사진')).join(), /사진으로 구도/); assert.match((await first('엑셀')).join(), /CSV/);
  await p.locator('#cmdInput').fill('180도'); assert.ok(await p.evaluate(() => document.querySelector('.cmdrow').getBoundingClientRect().height >= 44));
  await p.locator('.cmdrow', { hasText: '가상선' }).first().click(); await p.waitForTimeout(400);
  assert.equal(await p.evaluate(() => $('#cmdk').hidden && $('#axPair').closest('.ptab').getClientRects().length > 0), true); assert.deepEqual(errs, []); });

test('가상선 빈 화면: 단추 한 번으로 두 번째 인물이 들어온다', T, async () => {
  const { b, p, errs } = await open({}); after(() => b.close()); await blank(p, true);
  await p.evaluate(() => { state.shots.forEach(s => castKeys().forEach(k => { if (k !== 'A' && s[k]) s[k].on = false; })); changed(true, true); openPane('shot'); paneTab('shot', 'axis'); syncAxis(); });
  assert.deepEqual(await p.evaluate(() => [$('#axEmpty').hidden, $('#axPair').getClientRects().length, $('#axShow').getClientRects().length > 0]), [false, 0, true]); await p.getByRole('button', { name: '＋ 인물 추가' }).click(); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => [$('#axEmpty').hidden, $('#axPair button').textContent]), [true, 'A–B']); assert.deepEqual(errs, []); });
