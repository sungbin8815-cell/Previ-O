const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

// buttons a person can see and tap that sit on the 3D picture
const onPicture = p => p.evaluate(() => { const a = $('#stage').getBoundingClientRect();
  return [...document.querySelectorAll('button,[role=button],input,select')].filter(e => { const b = e.getBoundingClientRect(); if (b.width < 2 || b.height < 2) return false;
    if (b.top < a.top || b.bottom > a.bottom || b.left < a.left || b.right > a.right) return false;
    const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return t && (e.contains(t) || t.contains(e)); }).map(e => e.id || e.getAttribute('aria-label') || e.textContent.trim().slice(0, 12)); });

test('휴대폰 간편 모드: 3D 화면 위에는 보기 전환 · 전체 화면 · 미리보기만, 보기 전환은 이름 있는 목록으로 열린다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, false);
  await p.evaluate(() => { document.querySelectorAll('.toast').forEach(t => t.classList.remove('on')); }); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => document.documentElement.classList.contains('lite')));
  const on = await onPicture(p); assert.ok(on.length <= 4, 'few buttons on the picture: ' + on.join(', '));
  assert.ok(await p.evaluate(() => !$('#stageInfo').offsetParent && !$('#camBar').offsetParent), 'shot chips and floating camera tools step aside');
  await p.click('#modeOpen'); await p.waitForTimeout(200);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#modeMenu [data-go] b')].map(e => e.textContent)), ['3D', '모니터', '탑']);
  await p.click('#modeMenu [data-go="top"]'); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => [mode, $('.ov-tl').classList.contains('open'), $('#modeOpen .mo-t').textContent]), ['top', false, '탑']);
  await p.click('#modeOpen'); await p.mouse.click(200, 400); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => $('.ov-tl').classList.contains('open')), false, 'a tap elsewhere closes the list');
  await p.evaluate(() => setMode('3d')); await p.evaluate(() => openPane('cam')); await p.waitForTimeout(500);
  await p.locator('.ctools button', { hasText: 'A 보기' }).click(); // the camera tools are in the camera pane
  await p.evaluate(() => openPane(null));
  await p.evaluate(() => startLesson(lessons()[0].id)); // a lesson points at the full controls
  await p.waitForFunction(() => !document.documentElement.classList.contains('lite') && !!$('.ov-tl .astryx-segmented-control') && !!$('.ov-tl .astryx-segmented-control').offsetParent && !$('#modeOpen').offsetParent, null, { timeout: 8000 });
  assert.deepEqual(errs, []);
});

test('휴대폰 프로 모드와 PC 간편 모드는 그대로', { timeout: 120_000 }, async () => {
  for (const [o, pro] of [[{ device: 'iPhone 13' }, true], [{}, false]]) { const { b, p, errs } = await open(o); await blank(p, pro);
    assert.deepEqual(await p.evaluate(() => [document.documentElement.classList.contains('lite'), getComputedStyle($('#modeOpen')).display, getComputedStyle($('.ov-tl .astryx-segmented-control') || $('#modeSeg')).display !== 'none']), [false, 'none', true]);
    if (pro) assert.notEqual(await p.evaluate(() => getComputedStyle($('#stageInfo')).display), 'none', 'the phone in 프로 keeps its shot chips');
    assert.deepEqual(errs, []); await b.close(); }
});
