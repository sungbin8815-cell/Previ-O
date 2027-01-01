const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const start = async (opts, pro = true) => { const r = await open(opts); after(() => r.b.close()); await blank(r.p, pro); await r.p.evaluate(() => { $('#coach').hidden = true; openPane('cam'); paneTab('cam', 'lens'); }); await r.p.waitForTimeout(500); return r; };
const board = p => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('#camVals [data-cv]')].map(b => [b.dataset.cv, b.querySelector('b').textContent])));
// the rows of 촬영 that are on screen
const rows = p => p.evaluate(() => [...document.querySelectorAll('.csub')].filter(x => x.getBoundingClientRect().height > 0).map(x => x.dataset.tab + ([...x.querySelectorAll('.lh[data-v]:not(.meter,.stoprow)')].filter(r => r.getBoundingClientRect().height > 0 || getComputedStyle(r).display === 'contents').map(r => ':' + r.dataset.v).join(''))));

for (const [name, opts] of [['컴퓨터', { viewport: { width: 1440, height: 900 } }], ['휴대폰', { device: 'iPhone 13' }]])
  test(`${name}: 카메라 값은 한 판에 다 보이고, 누른 값만 조절 칸이 나온다`, { timeout: 180_000 }, async () => {
    const { p, errs } = await start(opts);
    assert.deepEqual(await rows(p), ['lens']); let v = await board(p);
    assert.equal(v.lens, '35mm'); assert.match(v.focus, /^AF [\d.]+m$/); assert.deepEqual([v.sh, v.iso, v.wb], ['1/48', '800', '5600K']);
    // the empty scene stands in the evening sun: a filter takes the light down until the iris is near T2.8
    const t0 = v.iris; assert.ok(+t0.slice(1) >= 2 && +t0.slice(1) <= 4, t0); assert.ok(+v.nd > 1, v.nd); assert.ok(Math.abs(await p.evaluate(() => faceLight(cur()).ev)) < 0.2);
    for (const [k, r] of [['iris', 'expo:iris'], ['focus', 'focus'], ['sh', 'expo:sh'], ['iso', 'expo:iso'], ['nd', 'expo:nd'], ['wb', 'expo:wb']]) { await p.click(`#camVals [data-cv="${k}"]`); await p.waitForTimeout(250);
      assert.deepEqual(await rows(p), [r]); assert.equal(await p.locator('#camVals [aria-pressed="true"]').count(), 1); }
    // the board follows the control under it
    await p.click('#camVals [data-cv="iso"]'); await p.locator('.csub .ax-host[data-for="isoSeg"] button', { hasText: '1600' }).click(); await p.waitForTimeout(300);
    assert.equal((await board(p)).iso, '1600'); assert.equal(await p.evaluate(() => cur().iso), 1600);
    await p.click('#camVals [data-cv="iris"]'); await p.locator('.csub .ax-ring[role=slider]:visible').focus(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300); assert.notEqual((await board(p)).iris, t0);
    assert.ok(await p.evaluate(() => [...document.querySelectorAll('#camVals button')].filter(b => b.getClientRects().length).every(b => b.scrollWidth <= b.clientWidth && b.getBoundingClientRect().height >= 44)), 'values fit and are easy to press');
    assert.deepEqual(errs, []);
  });

test('휴대폰: 시트를 열면 값 판과 다이얼이 스크롤 없이 보인다', { timeout: 180_000 }, async () => {
  const { p } = await start({ device: 'iPhone 13' }); await p.waitForSelector('.csub[data-tab="lens"] .ax-ring');
  assert.ok(await p.evaluate(() => { const d = $('#drawer').getBoundingClientRect(), r = document.querySelector('.csub[data-tab="lens"] .ax-ring').getBoundingClientRect(), b = $('#camVals').getBoundingClientRect(); return b.top >= d.top && r.bottom <= d.bottom && document.documentElement.scrollWidth <= innerWidth; }));
});

test('휴대폰: 카메라와 렌즈는 값 판의 「카메라」에서 열고, 이름 줄의 화살표로 돌아온다', { timeout: 180_000 }, async () => {
  const { p, errs } = await start({ device: 'iPhone 13' });
  const line = () => p.evaluate(() => $('#camSetup span').textContent);
  assert.equal(await line(), '풀프레임 · 자유 렌즈 · 16:9 · 24fps');
  await p.click('#camVals [data-cv="focus"]'); await p.click('#camVals [data-cv="fmt"]'); await p.waitForTimeout(400);
  assert.deepEqual(await rows(p), ['fmt']); assert.equal(await p.locator('#camSetup').getAttribute('aria-expanded'), 'true');
  assert.ok(await p.evaluate(() => $('#camSetup').getBoundingClientRect().top >= $('#drawer').getBoundingClientRect().top), 'it opens at its top');
  await p.click('[data-dkb="화면비"]'); await p.locator('.ax-host[data-for="aspectSeg"] button', { hasText: '4:3' }).click(); await p.waitForTimeout(300); assert.match(await line(), /4:3/);
  await p.click('#camSetup'); await p.waitForTimeout(300); assert.deepEqual(await rows(p), ['focus'], 'back to the value that was open');
  // a lens set: its own lenses are the shortcuts of 초점거리
  const kit = await p.evaluate(() => { const s = $('#kitSel'), o = [...s.querySelectorAll('option')].find(o => (typeof KITS !== 'undefined' ? KITS : []).some(k => k.id === o.value && k.type === 'prime')); return o ? o.value : null; });
  if (kit) { await p.evaluate(k => { state.kit = k; buildTicks(); changed(true, true); }, kit); await p.waitForTimeout(300); assert.ok(!(await line()).includes('자유 렌즈')); assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#ticks button')].map(b => +b.dataset.f)), await p.evaluate(() => KIT().f)); }
  assert.deepEqual(errs, []);
});

test('간편: 렌즈와 화면비가 한 화면에 있고 값 판은 없다', { timeout: 180_000 }, async () => {
  const { p } = await start({ device: 'iPhone 13' }, false);
  assert.deepEqual(await rows(p), ['lens', 'fmt']); assert.equal(await p.evaluate(() => $('#camVals').getBoundingClientRect().height + $('#camSetup').getBoundingClientRect().height), 0);
});
