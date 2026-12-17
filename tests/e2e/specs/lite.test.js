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
    assert.ok(await p.evaluate(() => !$('#shotMore').offsetParent && getComputedStyle($('#dupBtn')).display !== 'none'), 'shot strip as before');
    assert.deepEqual(await p.evaluate(() => [document.documentElement.classList.contains('lite'), getComputedStyle($('#modeOpen')).display, getComputedStyle($('.ov-tl .astryx-segmented-control') || $('#modeSeg')).display !== 'none']), [false, 'none', true]);
    if (pro) assert.notEqual(await p.evaluate(() => getComputedStyle($('#stageInfo')).display), 'none', 'the phone in 프로 keeps its shot chips');
    assert.deepEqual(errs, []); await b.close(); }
});

const pickA = p => p.evaluate(() => { selObj = { id: 'SUBJ_A', kind: 'subj', k: 'A' }; poseK = 'A'; syncBars(); renderAll(); });
const overlap = (p, a, b) => p.evaluate(([a, b]) => { const r = $(a).getBoundingClientRect(), s = $(b).getBoundingClientRect(); return r.width > 0 && s.width > 0 && r.bottom > s.top && r.top < s.bottom && r.right > s.left && r.left < s.right; }, [a, b]);

test('휴대폰 간편 모드: 고른 인물 · 가구는 이름 붙은 도구 줄 하나, 자세와 조이스틱은 눌렀을 때만', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, false);
  await pickA(p); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => [$('#poseBar').hidden, $('#movePad').hidden]), [true, true], 'only the bar at first');
  const bar = p.locator('#objBar');
  for (const n of ['자세', '움직이기', '돌리기', '닫기']) assert.ok(await bar.getByRole('button', { name: n }).isVisible(), n);
  await bar.getByRole('button', { name: '자세' }).click(); await p.waitForTimeout(300);
  await p.locator('#poseBar [data-pose=sit]').click(); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => findObj('SUBJ_A').pose), 'sit');
  await bar.getByRole('button', { name: '움직이기' }).click(); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [$('#poseBar').hidden, $('#movePad').hidden]), [true, false], 'one at a time');
  assert.equal(await overlap(p, '#joy', '#objBar .toolbar'), false, 'the joystick stays off the bar');
  await bar.getByRole('button', { name: '닫기' }).click(); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => selObj), null);
  await p.evaluate(() => { startPlace(Object.keys(PROPS).find(t => /sofa|chair|table/.test(t)) || Object.keys(PROPS)[0]); confirmPlace(); const o = state.set.props[state.set.props.length - 1]; selObj = { id: o.id, kind: 'prop' }; syncBars(); renderAll(); });
  await p.waitForTimeout(400);
  for (const n of ['돌리기', '옮기기', '크기', '복제', '삭제', '닫기']) assert.ok(await bar.getByRole('button', { name: n }).isVisible(), n);
  assert.ok(await p.evaluate(() => { const t = $('#objBar .toolbar'); return t.scrollWidth <= t.clientWidth + 1 && t.getBoundingClientRect().height < 90; }), 'one row that fits');
  assert.deepEqual(errs, []);
});

test('휴대폰 프로 모드: 인물 조이스틱이 자세 줄 · 도구 줄을 덮지 않는다', { timeout: 120_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  await pickA(p); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => [$('#poseBar').hidden, $('#movePad').hidden]), [false, false]);
  assert.equal(await overlap(p, '#joy', '#poseBar'), false); assert.equal(await overlap(p, '#joy', '#objBar .toolbar'), false);
  assert.deepEqual(errs, []);
});

test('휴대폰 간편 모드: 위쪽 줄과 샷 줄이 짧아지고, 숨긴 기능은 샷 메뉴에서 쓴다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, false);
  const vis = n => p.getByRole('button', { name: n, exact: true }).isVisible();
  for (const n of ['샷', '스토리보드', '다시 실행', '전체 재생 (P)', '현재 샷 복제', '현재 샷 삭제']) assert.equal(await vis(n), false, n + ' is folded away');
  for (const n of ['앱 메뉴', '실행 취소', '＋ 샷', '샷 메뉴']) assert.ok(await vis(n), n);
  const menu = async item => { await p.getByRole('button', { name: '샷 메뉴' }).click(); await p.getByRole('menuitem', { name: item }).click(); await p.waitForTimeout(300); };
  await menu('이 샷 복제'); assert.equal(await p.evaluate(() => state.shots.length), 2);
  assert.equal(await p.evaluate(() => $('#shotMenu').hidden), true, 'the menu closes after a choice');
  await menu('이 샷 삭제'); assert.equal(await p.evaluate(() => state.shots.length), 1);
  await p.getByRole('button', { name: '실행 취소', exact: true }).click(); await p.waitForTimeout(300);
  assert.ok(await vis('다시 실행'), 'redo shows once there is something to redo');
  await menu('스토리보드로 보기'); assert.equal(await p.evaluate(() => view), 'board');
  await p.getByRole('button', { name: '스토리보드', exact: true }).click(); await p.waitForTimeout(300); // and back
  assert.equal(await p.evaluate(() => view), 'edit');
  await p.getByRole('button', { name: '샷 메뉴' }).click(); await p.mouse.click(200, 300); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => $('#shotMenu').hidden), true, 'a tap elsewhere closes it');
  assert.deepEqual(errs, []);
});

test('휴대폰 간편 모드 첫 실행: 안내 투어 대신 「처음 할 일」 3가지, 하면 저절로 체크된다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close());
  await p.getByText('간편 모드', { exact: true }).click(); await p.waitForTimeout(600); await p.getByRole('button', { name: /^빈 프로젝트/ }).click();
  await p.waitForFunction(() => !$('#startCard').hidden, null, { timeout: 8000 });
  assert.deepEqual(await p.evaluate(() => [$('#coach').hidden, [...document.querySelectorAll('#startItems b')].map(e => e.textContent), $('#startN').textContent]), [true, ['인물 놓기', '카메라 각도 잡기', '다음 컷 만들기'], '0/3']);
  await p.mouse.click(200, 380); await p.waitForTimeout(200); assert.equal(await p.evaluate(() => $('#startCard').hidden), true, 'a tap on the picture folds it to the chip');
  await p.evaluate(() => { cur().A.x += 1; changed(true, true); }); await p.waitForFunction(() => $('#startN').textContent === '1/3', null, { timeout: 4000 });
  await p.evaluate(() => { cur().cam.pan += 15; changed(true, true); }); await p.waitForFunction(() => $('#startN').textContent === '2/3', null, { timeout: 4000 });
  await p.getByRole('button', { name: '＋ 샷' }).click(); await p.waitForFunction(() => $('#startList').hidden, null, { timeout: 4000 });
  assert.deepEqual(await p.evaluate(() => JSON.parse(localStorage.getItem('previo.start3')).done), ['subj', 'cam', 'shot']);
  assert.deepEqual(errs, []);
});

test('「처음 할 일」은 닫을 수 있고, PC에서는 기존 안내 투어가 나온다', { timeout: 180_000 }, async () => {
  { const { b, p, errs } = await open({ device: 'iPhone 13' });
    await p.getByText('간편 모드', { exact: true }).click(); await p.waitForTimeout(600); await p.getByRole('button', { name: /^빈 프로젝트/ }).click();
    await p.waitForFunction(() => !$('#startCard').hidden, null, { timeout: 8000 }); await p.getByRole('button', { name: '다 알아요 · 닫기' }).click(); await p.waitForTimeout(200);
    assert.deepEqual(await p.evaluate(() => [$('#startList').hidden, JSON.parse(localStorage.getItem('previo.start3')).off]), [true, true]); assert.deepEqual(errs, []); await b.close(); }
  { const { b, p, errs } = await open({});
    await p.getByText('간편 모드', { exact: true }).click(); await p.waitForTimeout(600); await p.getByRole('button', { name: /^빈 프로젝트/ }).click();
    await p.waitForFunction(() => !$('#coach').hidden, null, { timeout: 8000 }); assert.equal(await p.evaluate(() => $('#startList').hidden), true); assert.deepEqual(errs, []); await b.close(); }
});
