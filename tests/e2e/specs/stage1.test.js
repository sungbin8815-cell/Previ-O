const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

// 단계 1 of docs/ux-redesign-plan.md: one address for each feature, the same five panels on a phone and a computer
const start = async (o, pro) => { const r = await open(o); after(() => r.b.close()); await r.p.waitForTimeout(400);
  await r.p.evaluate(() => { const h = document.getElementById('rotHint'); if (h) h.style.pointerEvents = 'none'; }); await blank(r.p, pro);
  await r.p.evaluate(() => { const c = $('#coach'); if (c) c.hidden = true; }); await r.p.waitForTimeout(300); return r; };
const DESK = { viewport: { width: 1440, height: 900 } }, PHONE = { device: 'iPhone 13' };
const seen = (p, s) => p.evaluate(s => { const e = document.querySelector(s); return !!e && e.getBoundingClientRect().width > 0; }, s);

test('computer: five panels on the rail, no top-bar window, 장비 inside 카메라, 대본→컷 on the shot row', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#rail > button[data-pane]')].map(b => b.dataset.pane)), ['cam', 'light', 'set', 'person', 'shot']);
  assert.equal(await p.evaluate(() => !!document.querySelector('#infoPop, #axisPop, #navMore, #moreSheet, #modeOpen')), false);
  await p.keyboard.press('r'); await p.waitForTimeout(400); // the old 장비 key opens the camera's 장비 section
  assert.deepEqual(await p.evaluate(() => [pane, inspSecShown('cam', 'rig'), !!$('#rigList').getBoundingClientRect().height]), ['cam', true, true]);
  assert.equal(await seen(p, '.ax-host[data-for="scriptBtn"] button'), true, '대본→컷 on the shot row');
  await p.locator('.ax-host[data-for="scriptBtn"] button').click(); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => $('#scriptModal').hidden), false);
  assert.deepEqual(errs, []);
});

test('the menus split by what they do: ☰ the app, 내보내기 only results', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  await p.locator('.ax-host[data-for="exportBtn"] button').click(); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#xMenu button')].filter(x => x.getBoundingClientRect().width).map(x => x.id)),
    ['aiBtn', 'printBtn', 'vidBtn', 'techMenuBtn', 'shareLinkBtn', 'callBtn', 'mapBtn', 'setPlanBtn', 'copyBtn', 'csvBtn', 'expFileBtn', 'shareFileBtn'], 'what is used most stands first');
  await p.keyboard.press('Escape'); await p.mouse.click(700, 450); await p.waitForTimeout(200);
  await p.locator('.ax-host[data-for="appMenuBtn"] button').click(); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#appMenu button')].filter(x => x.getBoundingClientRect().width).map(x => x.id || x.textContent.trim().slice(0, 5))),
    ['appHome', 'appScout', '촬영 계산', 'fpMenuBtn', 'tourBtn', 'uiModeBtn', 'appFull', 'impFileBtn', 'keysBtn', 'updBtn', 'infoBtn', 'resetBtn']);
  assert.match(await p.evaluate(() => $('#appMenu .ver').textContent), /버전/);
  assert.deepEqual(errs, []);
});

test('phone: five tabs, 보드 on the top bar, the scout opens from 카메라 and comes back upright to where it was', { timeout: 240_000 }, async () => {
  const { p, errs } = await start(PHONE, true);
  const tabs = await p.evaluate(() => [...document.querySelectorAll('#rail .ax-host button')].filter(e => e.getBoundingClientRect().width > 0).map(e => e.innerText.trim().replace(/\s*[A-Z]$/, '')));
  assert.deepEqual(tabs, ['카메라', '조명', '세트', '인물', '무빙']);
  assert.equal(await seen(p, '.ax-host[data-for="topBoard"] button'), true, '보드 is always on the top bar');
  await p.locator('.ax-host[data-for="topBoard"] button').click(); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => view), 'board');
  await p.locator('.ax-host[data-for="topBoard"] button').click(); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => view), 'edit');
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'fmt'); }); await p.locator('.ax-host[data-for="scoutOpen"] button').waitFor({ state: 'visible', timeout: 8000 });
  await p.locator('.ax-host[data-for="scoutOpen"] button').click(); await p.waitForTimeout(900);
  assert.equal(await p.evaluate(() => sc.on), true);
  await p.evaluate(() => scClose()); await p.waitForTimeout(500);
  assert.deepEqual(await p.evaluate(() => [sc.on, pane, paneTabSel.cam, document.documentElement.classList.contains('scouting')]), [false, 'cam', 'fmt', false]);
  assert.deepEqual(errs.filter(e => !/camera|getUserMedia|NotAllowed|NotFound|Permission/i.test(e)), []);
});

test('two switches that had no button: the floor light heatmap and the lens distortion grid', { timeout: 180_000 }, async () => {
  const { p, errs } = await start(DESK, true);
  await p.evaluate(() => { openPane('light'); paneTab('light', 'placed'); }); await p.waitForTimeout(400); await p.locator('.luxfold > summary').click(); await p.waitForTimeout(200);
  await p.locator('.ax-host[data-for="heatBtn"] button').click(); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => [showHeat, $('#heatBtn').getAttribute('aria-pressed')]), [true, 'true']);
  await p.locator('.ax-host[data-for="heatBtn"] button').click(); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => showHeat), false);
  await p.locator('.vpopt [data-vshow]').first().click(); await p.waitForTimeout(300); // 표시, on the camera view's title bar
  await p.locator('#guideMenu [data-glens]').click(); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => showLensGrid), true);
  await p.locator('.vpopt [data-vshow]').first().click(); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => $('#guideMenu [data-glens]').getAttribute('aria-checked')), 'true');
  assert.deepEqual(errs, []);
});

test('간편: the same heatmap and grid stay out of sight, 장비 too', { timeout: 180_000 }, async () => {
  const { p } = await start(DESK, false);
  await p.evaluate(() => { openPane('light'); }); await p.waitForTimeout(300);
  assert.equal(await seen(p, '.ax-host[data-for="heatBtn"] button'), false);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => inspSecShown('cam', 'rig')), false);
});
