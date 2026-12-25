// 프로 간편화: short shot picker, one bottom row, one 「표시」 (PC and phone alike; 간편 unchanged)
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const PC = { viewport: { width: 1440, height: 900 } }, PHONE = { device: 'iPhone 13' };
const go = async (o, pro = true) => { const r = await open(o); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; }); await r.p.waitForTimeout(600); return r; };
const shown = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); return !!e && e.getBoundingClientRect().width > 0; }, sel);
const rows = (p, sel) => p.evaluate(s => new Set([...document.querySelectorAll(s)].filter(b => b.getBoundingClientRect().width > 0).map(b => Math.round(b.getBoundingClientRect().top))).size, sel);

test('프로 샷 크기 · 앵글: 약자 두 줄, 드문 앵글은 ⋯ 뒤에 (고른 앵글은 늘 보임)', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(PC); await p.evaluate(() => openPane('cam')); await p.waitForTimeout(400);
  assert.equal(await rows(p, '#shotPickP :is([data-ssize],[data-sangle],[data-smore])'), 2, 'one scale of sizes, one of angles');
  assert.equal(await rows(p, '#shotPickP [data-ssize]'), 1, 'eight sizes in one row');
  assert.equal(await p.getAttribute('#shotPickP [data-ssize="EWS"]', 'aria-label'), 'EWS 익스트림 와이드');
  assert.equal(await shown(p, '#shotPickP [data-sangle="BIRD"]'), false);
  await p.click('#shotPickP [data-ssize="WS"]'); await p.waitForTimeout(300); // 버즈아이 needs a wide size
  await p.click('#shotPickP [data-smore]'); await p.waitForTimeout(200);
  await p.click('#shotPickP [data-sangle="BIRD"]'); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => autoAngle(cur()).k), 'BIRD');
  await p.click('#shotPickP [data-smore]'); await p.waitForTimeout(200);
  assert.equal(await shown(p, '#shotPickP [data-sangle="BIRD"]'), true, "the shot's own angle stays in sight");
  await p.click('#shotPickP [data-sangle="EYE"]'); await p.waitForTimeout(300);
  assert.equal(await shown(p, '#shotPickP [data-sangle="BIRD"]'), false);
  assert.deepEqual(errs, []);
});

test('아래 줄: 타임라인 · 샷 · 「+ 샷」, 복제 · 삭제는 ⋯ 메뉴 (간편도 같고, 샷 길이는 간편 줄에만)', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(PC);
  for (const s of ['#tlHead', '#dupBtn', '#delBtn']) assert.equal(await p.evaluate(s => getComputedStyle(document.querySelector(s)).display, s), 'none', s);
  await p.getByRole('button', { name: '샷 메뉴' }).click(); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#shotMenu [role=menuitem]')].filter(b => b.offsetParent).map(b => b.textContent.trim())), ['이 샷 복제', '이 샷 삭제']); // 대본→컷 is on the row itself
  assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('#shotMenu [data-go="#delBtn"]')).color), 'rgb(229, 103, 92)', 'delete still reads as danger');
  await p.getByRole('menuitem', { name: '이 샷 복제' }).click(); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => state.shots.length), 2);
  assert.deepEqual(errs, []);
  const s = await go(PC, false);
  assert.deepEqual(await s.p.evaluate(() => ['#tlHead', '#dupBtn', '#delBtn'].map(q => getComputedStyle($(q)).display !== 'none')), [true, false, false]);
});

test('프로 「표시」: 그림 위 3분할 · 폴스 대신 카메라 칸 머리의 버튼 하나', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(PC); const head = '.vpframe:not([hidden]) [data-vshow]';
  for (const s of ['#gThirds', '#gFC', '#gShow']) assert.equal(await shown(p, s), false, s);
  assert.ok(await shown(p, head));
  await p.click(head); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(h => { const m = $('#guideMenu').getBoundingClientRect(), b = document.querySelector(h).getBoundingClientRect(); return [!$('#guideMenu').hidden, m.top >= b.bottom - 1]; }, head), [true, true], 'opens just under the title bar');
  await p.getByRole('menuitemradio', { name: '대각선' }).click(); await p.waitForTimeout(200); assert.equal(await p.evaluate(() => showThirds), 'diag');
  await p.click(head); await p.getByRole('menuitemcheckbox', { name: '폴스컬러 노출 표시' }).click(); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(h => [showFC, $('#guideMenu').hidden, document.querySelector(h).getAttribute('aria-pressed')], head), [true, true, 'true']);
  await p.click('#vpLay [data-vp="1"]'); await p.waitForTimeout(500); await p.evaluate(() => setMode('mon')); await p.waitForTimeout(600);
  assert.ok(await shown(p, '#gShow'), 'one view: on the picture edge, as before');
  assert.deepEqual(errs, []);
});

test('휴대폰 프로도 같게: 샷 크기 한 줄 · 「표시」 하나 (간편은 그대로)', { timeout: 180_000 }, async () => {
  const { p, errs } = await go(PHONE);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(400);
  await p.evaluate(() => document.querySelector('#drawer .psh[data-sec="cam:dist"], #drawer .ptabs [data-tab="dist"]').click()); await p.waitForTimeout(400);
  assert.equal(await rows(p, '#shotPickP [data-ssize]'), 1);
  await p.evaluate(() => { openPane(null); setMode('mon'); }); await p.waitForTimeout(700);
  assert.deepEqual([await shown(p, '#gShow'), await shown(p, '#gThirds'), await shown(p, '#gFC')], [true, false, false]);
  await p.click('#gShow'); await p.waitForTimeout(300);
  assert.ok(await p.getByRole('menuitemcheckbox', { name: '폴스컬러 노출 표시' }).isVisible());
  assert.deepEqual(errs, []);
  const s = await go(PHONE, false); await s.p.evaluate(() => setMode('mon')); await s.p.waitForTimeout(700);
  assert.equal(await shown(s.p, '#gShow'), false, '간편: no 표시');
});
