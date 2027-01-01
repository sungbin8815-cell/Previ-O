const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

// buttons a person can see and tap that sit on the 3D picture
const onPicture = p => p.evaluate(() => { const a = $('#stage').getBoundingClientRect();
  return [...document.querySelectorAll('button,[role=button],input,select')].filter(e => { const b = e.getBoundingClientRect(); if (b.width < 2 || b.height < 2) return false;
    if (b.top < a.top || b.bottom > a.bottom || b.left < a.left || b.right > a.right) return false;
    const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return t && (e.contains(t) || t.contains(e)); }).map(e => e.id || e.getAttribute('aria-label') || e.textContent.trim().slice(0, 12)); });

test('휴대폰 간편 모드: 3D 화면 위에는 보기 전환 · 첫 안내 한 줄 · 미리보기 · 카메라 옮기기 · 맞춤만, 보기 전환은 프로와 같은 세 칸 단추', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, false);
  await p.evaluate(() => { document.querySelectorAll('.toast').forEach(t => t.classList.remove('on')); }); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => document.documentElement.classList.contains('lite')));
  const on = await onPicture(p), views = ['3D', '모니터', '탑']; // the view switch counts as one control
  assert.ok(views.every(v => on.includes(v)), on.join(', ')); assert.deepEqual(on.filter(x => !views.includes(x)).sort(), ['camMoveBtn', 'pip', 'startChip', 'startOff', 'vFit'], 'the guide with its ✕, the small monitor, 카메라 옮기기 and 맞춤');
  assert.ok(await p.evaluate(() => !$('#camBar').offsetParent), 'the bar of a chosen camera steps aside');
  assert.deepEqual(await p.evaluate(() => [!!$('#modeOpen'), !!$('.ov-tl .astryx-segmented-control') && !!$('.ov-tl .astryx-segmented-control').offsetParent]), [false, true], 'one switch for both modes');
  const seg = await p.evaluate(() => [...document.querySelectorAll('.ov-tl .astryx-segmented-control-item')].map(e => e.getBoundingClientRect().height));
  assert.ok(seg.length === 3 && seg.every(h => h >= 44), JSON.stringify(seg));
  await p.locator('.ov-tl .astryx-segmented-control-item').nth(2).click(); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => mode), 'top');
  // the first guide shares the switch's row, beside it and not over it
  assert.equal(await p.evaluate(() => { const a = $('.ov-tl .astryx-segmented-control').getBoundingClientRect(), c = $('#startList').getBoundingClientRect(); return c.left >= a.right - 1 && Math.abs(c.top - a.top) < 2 && c.right <= innerWidth; }), true);
  await p.evaluate(() => setMode('3d')); await p.evaluate(() => { openPane('cam'); paneTab('cam', 'dist'); }); await p.waitForTimeout(500);
  await p.locator('.pane[data-pane=cam]').getByRole('button', { name: 'A 보기', exact: true }).click(); // 바라보기 is in the camera pane
  await p.evaluate(() => openPane(null));
  await p.evaluate(() => startLesson(lessons()[0].id)); // a lesson of 간편 is about the 간편 screen: it stays
  await p.waitForFunction(() => !$('#coach').hidden, null, { timeout: 8000 }); assert.equal(await p.evaluate(() => document.documentElement.classList.contains('lite')), true);
  assert.deepEqual(errs, []);
});

test('휴대폰 프로 모드와 PC 간편 모드는 휴대폰 간편 모양을 쓰지 않는다', { timeout: 120_000 }, async () => {
  for (const [o, pro] of [[{ device: 'iPhone 13' }, true], [{}, false]]) { const { b, p, errs } = await open(o); await blank(p, pro);
    if (!pro) { // copy and delete of a shot are one menu on the row (⋯), what stands on the row is not said twice
      assert.deepEqual(await p.evaluate(() => ['#dupBtn', '#delBtn'].map(q => getComputedStyle($(q)).display)), ['none', 'none']);
      await p.click('#shotMore'); await p.waitForTimeout(200); assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#shotMenu button')].filter(x => x.getBoundingClientRect().width).map(x => x.textContent.trim())), ['이 샷 복제', '이 샷 삭제']); await p.keyboard.press('Escape'); }
    assert.deepEqual(await p.evaluate(() => [document.documentElement.classList.contains('lite'), getComputedStyle($('.ov-tl .astryx-segmented-control') || $('#modeSeg')).display !== 'none']), [false, true]);
    if (pro) { const at = () => p.evaluate(() => ['#stageInfo', '#startOff', '#fsBtn'].map((q, i) => { const r = $(q).getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return r.width > 0 && (!i || $(q).contains(t)); })); // the chips are only read, the buttons are pressed
      assert.deepEqual(await at(), [false, true, false], 'while the first guide stands, its row is its own and the ✕ can be pressed');
      await p.click('#startOff'); await p.waitForTimeout(300); assert.deepEqual(await at(), [true, false, true], 'the phone in 프로 keeps its shot chips and the full-screen button'); }
    assert.deepEqual(errs, []); await b.close(); }
});

const pickA = p => p.evaluate(() => { selObj = { id: 'SUBJ_A', kind: 'subj', k: 'A' }; poseK = 'A'; syncBars(); renderAll(); });
const overlap = (p, a, b) => p.evaluate(([a, b]) => { const r = $(a).getBoundingClientRect(), s = $(b).getBoundingClientRect(); return r.width > 0 && s.width > 0 && r.bottom > s.top && r.top < s.bottom && r.right > s.left && r.left < s.right; }, [a, b]);

test('휴대폰 간편 모드: 고른 인물 · 가구는 이름 붙은 도구 줄 하나, 자세와 조이스틱은 눌렀을 때만', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, false);
  await pickA(p); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => [$('#poseBar').hidden, $('#movePad').hidden]), [true, true], 'only the bar at first');
  const bar = p.locator('#objBar');
  for (const n of ['자세', '방향', '표정', '닫기']) assert.ok(await bar.getByRole('button', { name: n }).isVisible(), n);
  assert.equal(await bar.getByRole('button').count(), 4, 'only what a person can do (A stays in the scene)');
  await bar.getByRole('button', { name: '자세' }).click(); await p.waitForTimeout(300);
  await p.locator('#poseBar [data-pose=sit]').click(); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => findObj('SUBJ_A').pose), 'sit');
  assert.equal(await p.locator('#poseBar [data-expr]').count(), 0, 'faces have their own button');
  await bar.getByRole('button', { name: '표정' }).click(); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [$('#poseBar').hidden, document.querySelectorAll('#poseBar [data-pose]').length]), [false, 0], 'one at a time');
  await p.locator('#poseBar [data-expr=sad], #poseBar [data-expr]:nth-child(3)').first().click(); await p.waitForTimeout(200); assert.ok(await p.evaluate(() => findObj('SUBJ_A').expr));
  const f0 = await p.evaluate(() => findObj('SUBJ_A').face); await bar.getByRole('button', { name: '방향' }).click(); await p.waitForTimeout(200); assert.notEqual(await p.evaluate(() => findObj('SUBJ_A').face), f0);
  await bar.getByRole('button', { name: '닫기' }).click(); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => selObj), null);
  await p.evaluate(() => { startPlace(Object.keys(PROPS).find(t => /sofa|chair|table/.test(t)) || Object.keys(PROPS)[0]); confirmPlace(); const o = state.set.props[state.set.props.length - 1]; selObj = { id: o.id, kind: 'prop' }; syncBars(); renderAll(); });
  await p.waitForTimeout(400);
  for (const n of ['돌리기', '옮기기', '크기', '복제', '삭제', '닫기']) assert.ok(await bar.getByRole('button', { name: n }).isVisible(), n);
  assert.ok(await p.evaluate(() => { const t = $('#objBar .toolbar'); return t.scrollWidth <= t.clientWidth + 1 && t.getBoundingClientRect().height < 125; }), 'a name and one row that fits');
  assert.deepEqual(errs, []);
});

test('휴대폰 프로 모드: 자세 줄 · 조이스틱은 누를 때만 열리고, 서로 · 도구 줄을 덮지 않는다', { timeout: 120_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  await pickA(p); await p.waitForTimeout(400);
  assert.deepEqual(await p.evaluate(() => [$('#poseBar').hidden, $('#movePad').hidden, $('#camBar').hidden]), [true, true, true], 'a chosen person shows one bar');
  await p.getByRole('button', { name: '자세', exact: true }).click(); await p.waitForTimeout(300);
  assert.equal(await p.evaluate(() => $('#poseBar').hidden), false);
  assert.equal(await overlap(p, '#poseBar', '#objBar .toolbar'), false);
  await p.getByRole('button', { name: '움직이기', exact: true }).click(); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [$('#poseBar').hidden, $('#movePad').hidden]), [true, false]);
  assert.equal(await overlap(p, '#joy', '#objBar .toolbar'), false);
  // the same phone: 무빙 is a bottom tab, 스토리보드 (보드) is on the top bar, the shot ⋯ menu holds the shot actions
  for (const n of ['무빙', '스토리보드']) assert.equal(await p.getByRole('button', { name: n, exact: true }).isVisible(), true, n);
  assert.ok(await p.getByRole('button', { name: '샷 메뉴' }).isVisible());
  assert.deepEqual(errs, []);
});

test('휴대폰 간편 모드: 위쪽 줄과 샷 줄이 짧아지고, 숨긴 기능은 ☰와 샷 메뉴에서 쓴다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, false);
  const vis = n => p.getByRole('button', { name: n, exact: true }).isVisible();
  for (const n of ['현재 샷 복제', '현재 샷 삭제']) assert.equal(await vis(n), false, n + ' is folded away');
  for (const n of ['앱 메뉴', '스토리보드', '실행 취소', '다시 실행', '내보내기 · 공유', '＋ 샷', '샷 메뉴', '카메라', '조명', '세트', '인물', '무빙']) assert.ok(await vis(n), n);
  const tabs = await p.evaluate(() => [...document.querySelectorAll('#rail .ax-rail button')].filter(x => x.offsetParent).sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left).map(x => x.querySelector('.ax-rail-t').textContent.trim())); assert.deepEqual(tabs, ['카메라', '조명', '세트', '인물', '무빙'], 'the tabs of 프로, in its order');
  await p.click('#stripToggle'); await p.waitForTimeout(300); // the line opens to the shots and their menu
  const menu = async item => { await p.getByRole('button', { name: '샷 메뉴' }).click(); await p.getByRole('menuitem', { name: item }).click(); await p.waitForTimeout(300); };
  await menu('이 샷 복제'); assert.equal(await p.evaluate(() => state.shots.length), 2);
  assert.equal(await p.evaluate(() => $('#shotMenu').hidden), true, 'the menu closes after a choice');
  await menu('이 샷 삭제'); assert.equal(await p.evaluate(() => state.shots.length), 1);
  await p.getByRole('button', { name: '실행 취소', exact: true }).click(); await p.waitForTimeout(300);
  assert.ok(await vis('다시 실행'), 'redo shows once there is something to redo');
  await p.getByRole('button', { name: '스토리보드', exact: true }).click(); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => view), 'board');
  assert.ok(await p.evaluate(() => { const e = document.querySelector('.ax-host[data-for="exportBtn"] button').getBoundingClientRect(); return e.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth; }), 'the bar still fits');
  await p.getByRole('button', { name: '편집', exact: true }).click(); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => view), 'edit');
  await p.getByRole('button', { name: '앱 메뉴' }).click(); await p.getByRole('menuitem', { name: '더 보기' }).click(); await p.getByRole('menuitem', { name: '전체 화면', exact: true }).click(); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => $('#app').classList.contains('fullscr')), true);
  await p.getByRole('button', { name: '전체 화면 끝내기' }).click(); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => $('#app').classList.contains('fullscr')), false);
  await p.getByRole('button', { name: '무빙', exact: true }).click(); await p.waitForTimeout(300); assert.deepEqual(await p.evaluate(() => [pane, moveOn, kf]), [null, true, 'end'], 'no panel: the bar, at the end'); await p.evaluate(() => moveMode(false)); await p.waitForTimeout(300);
  await p.getByRole('button', { name: '샷 메뉴' }).click(); await p.mouse.click(200, 300); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => $('#shotMenu').hidden), true, 'a tap elsewhere closes it');
  assert.deepEqual(errs, []);
});

test('첫 안내는 한 줄이고, 누르면 목록이 열리며, ✕로 닫은 기록이 남는다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close());
  await p.getByRole('button', { name: '시작하기', exact: true }).click(); await p.waitForTimeout(600); await p.getByRole('button', { name: /^빈 프로젝트/ }).click();
  await p.waitForFunction(() => !$('#startList').hidden, null, { timeout: 30_000 });
  assert.deepEqual(await p.evaluate(() => [$('#startCard').hidden, $('#startNow').textContent, $('#startN').textContent.trim()]), [true, '인물을 끌어 옮겨 보세요', '0/4'], 'one line, nothing over the picture');
  await p.locator('#startChip').click(); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => $('#startCard').hidden), false, 'the line opens the four steps');
  await p.mouse.click(200, 520); await p.waitForTimeout(200); assert.equal(await p.evaluate(() => $('#startCard').hidden), true, 'a tap on the picture folds them again');
  await p.locator('#startOff').click(); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [$('#startList').hidden, JSON.parse(localStorage.getItem('previo.start4')).off]), [true, true]);
  await p.evaluate(() => newProject('s', 'blank')); await p.waitForTimeout(800); assert.equal(await p.evaluate(() => $('#startList').hidden), true, 'it does not come back with the next project');
  assert.deepEqual(errs, []);
});

test('휴대폰 간편 모드: 큰 버튼, 렌즈 먼저, 메뉴 하나(☰)와 더 보기, 짧은 내보내기, 쉬운 말', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone SE (3rd gen)' }); after(() => b.close()); await blank(p, false);
  const size = id => p.evaluate(id => { const r = (document.querySelector(`.ax-host[data-for="${id}"] .astryx-button`) || $('#' + id)).getBoundingClientRect(); return Math.min(r.width, r.height) >= 44; }, id);
  for (const id of ['appMenuBtn', 'undoBtn', 'exportBtn', 'seqBtn', 'addBtn']) assert.ok(await size(id), id + ' is at least 44px');
  assert.equal(await p.evaluate(() => !!document.querySelector('#navMore, #moreSheet')), false, 'no 더보기: the app tools are in ☰');
  await p.locator('.bar .ax-host[data-for="appMenuBtn"] button').click(); await p.waitForTimeout(300);
  const items = q => p.evaluate(q => [...document.querySelectorAll(q + ' button')].filter(x => x.getBoundingClientRect().width).map(x => x.textContent.trim()), q);
  assert.deepEqual(await items('#appMenu'), ['홈으로', '기능 검색', '튜토리얼', '프로 모드로 바꾸기', '더 보기'], 'five lines, the rest behind 더 보기; no 프로 tools');
  await p.getByRole('menuitem', { name: '더 보기' }).click(); await p.waitForTimeout(200);
  assert.deepEqual((await items('#appMenu')).slice(5), ['전체 화면', '파일 가져오기', '단축키', '최신 버전 확인', '앱 정보', '처음부터 새로 시작']);
  await p.locator('#resetBtn').click(); await p.waitForTimeout(100);
  assert.deepEqual(await p.evaluate(() => [$('#resetBtn').textContent, !$('#appMenu').hidden]), ['모두 지울까요? 한 번 더', true], 'wiping asks twice, in the menu');
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  await p.evaluate(() => { openPane('cam'); paneTab('cam', 'shoot'); }); await p.waitForFunction(() => document.querySelector('.pane[data-pane=cam] .ax-ring')); await p.waitForTimeout(400);
  const dial = await p.evaluate(() => { const r = $('.pane[data-pane=cam] .ax-ring').getBoundingClientRect(); return { h: r.height, clear: r.top > 0 && r.bottom <= $('#rail').getBoundingClientRect().top, one: !document.querySelector('#fPresets') || !$('#fPresets').offsetParent }; });
  assert.ok(dial.h >= 44 && dial.clear && dial.one, 'one lens dial, clear of the tabs: ' + JSON.stringify(dial));
  await p.evaluate(() => paneTab('cam', 'dist')); await p.waitForTimeout(200);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('.pane[data-pane=cam] .aim [data-press]')].filter(x => (x.previousElementSibling?.querySelector('button') || x).getBoundingClientRect().width).map(x => x.textContent.trim())), ['A 보기', 'B 보기', '수평'], 'only what turns the camera: moving it has its own button on the picture');
  await p.evaluate(() => $('#drawerClose').click()); await p.evaluate(() => $('#modeSeg [data-mode=mon]').click()); await p.waitForTimeout(700);
  assert.deepEqual(await p.evaluate(() => [$('#monInfo'), $('#hudB')].map(e => !!e && e.getBoundingClientRect().width > 0 && getComputedStyle(e).visibility !== 'hidden')), [false, false], 'no technical line over the picture');
  assert.match(await p.evaluate(() => $('#hudTop').innerText.replace(/\s+/g, ' ')), /^샷 크기 풀 샷 초점거리 35mm 앵글 아이 높이 1\.55m 길이 3초 S01$/); assert.deepEqual(await p.evaluate(() => $('#movePad').innerText.split(/\s+/).filter(Boolean)), ['이동', '높이'], 'a round pad and a height lever, named');
  await p.evaluate(() => $('#modeSeg [data-mode="3d"]').click()); await p.waitForTimeout(300);
  await p.getByRole('button', { name: '내보내기 · 공유', exact: true }).click(); await p.waitForTimeout(300);
  const outs = () => p.evaluate(() => [...document.querySelectorAll('#xMenu button')].filter(x => x.getBoundingClientRect().width).map(x => x.id));
  assert.deepEqual(await outs(), ['aiBtn', 'printBtn', 'vidBtn', 'shareLinkBtn', 'xMore']); await p.getByRole('menuitem', { name: '더 보기' }).click(); await p.waitForTimeout(200);
  assert.deepEqual((await outs()).slice(5), ['callBtn', 'mapBtn', 'setPlanBtn', 'copyBtn', 'csvBtn', 'expFileBtn', 'shareFileBtn']);
  await p.keyboard.press('Escape'); await p.mouse.click(200, 400); await p.waitForTimeout(200);
  await p.click('#stripToggle'); for (let i = 0; i < 20 && !(await size('shotMore')); i++) await p.waitForTimeout(250); assert.ok(await size('shotMore')); await p.getByRole('button', { name: '샷 메뉴' }).click(); await p.waitForTimeout(300);
  assert.ok(await p.locator('#shotMenu').getByRole('menuitem', { name: '대본으로 컷 만들기' }).isVisible());
  assert.deepEqual(errs, []);
});

test('휴대폰: 홈 화면에 추가 안내는 시작하자마자가 아니라 두 번째 샷을 만든 뒤에', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, false);
  const said = () => p.evaluate(() => [...document.querySelectorAll('.toast')].some(t => t.textContent.includes('홈 화면에 추가')));
  await p.waitForTimeout(4500); assert.equal(await said(), false, 'not in the first seconds');
  await p.evaluate(() => addShot()); await p.waitForFunction(() => [...document.querySelectorAll('.toast')].some(t => t.textContent.includes('홈 화면에 추가')), null, { timeout: 8000 });
  assert.deepEqual(errs, []);
});

test('휴대폰 간편 모드: 「카메라 옮기기」는 3D 위에 늘 있고, 누르면 이동 원판과 높이 막대로 카메라가 바로 움직인다', { timeout: 120_000 }, async () => {
  for (const width of [390, 360]) { const { b, p, errs } = await open({ device: 'iPhone 13', viewport: { width, height: 664 } }); await blank(p, false); await p.evaluate(() => { startSt.off = true; startRender(); });
    const at = () => p.evaluate(() => ({ x: cur().cam.x, y: cur().cam.y, z: cur().cam.z })), pad = () => p.evaluate(() => !$('#movePad').hidden);
    assert.equal(await pad(), false); await p.evaluate(() => openPane('cam')); await p.waitForTimeout(400);
    await p.getByRole('button', { name: '카메라 옮기기', exact: true }).tap(); await p.waitForTimeout(400);
    assert.deepEqual([await pad(), await p.evaluate(() => pane), await p.getAttribute('#camMoveBtn', 'aria-pressed')], [true, null, 'true'], 'the pad comes up and the sheet goes');
    const hit = await p.evaluate(() => { const R = ['#camMoveBtn', '#camMoveAim button:nth-child(1)', '#camMoveAim button:nth-child(2)', '#camMoveAim button:nth-child(3)', '.mp-pad', '.mp-lift'].map(q => document.querySelector(q)).filter(e => e.getBoundingClientRect().width).map(e => e.getBoundingClientRect()), out = [];
      R.forEach((a, i) => { if (Math.min(a.width, a.height) < 43.5) out.push('small ' + i); R.slice(i + 1).forEach((c, j) => { if (a.right > c.left && a.left < c.right && a.bottom > c.top && a.top < c.bottom) out.push(i + ' over ' + (i + 1 + j)); }); }); return out; });
    assert.deepEqual(hit, [], 'nothing overlaps at ' + width);
    const hold = async (q, dy) => { const r = await p.locator(q).boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + dy); await p.mouse.down(); await p.waitForTimeout(600); await p.mouse.up(); await p.waitForTimeout(150); };
    const a = await at(); await hold('.mp-f', 16); const c = await at(); assert.ok(Math.hypot(c.x - a.x, c.z - a.z) > 0.02, 'forward'); await hold('.mp-u', 20); assert.ok((await at()).y > c.y + 0.01, 'up');
    await p.evaluate(() => setMode('mon')); await p.waitForTimeout(300); await p.evaluate(() => setMode('3d')); await p.waitForTimeout(300); assert.equal(await pad(), true, 'it stays on over a look at the monitor');
    await pickA(p); await p.waitForTimeout(200); assert.equal(await p.locator('#camMoveBtn').isVisible(), false, 'a chosen person has the stick'); await p.evaluate(() => { selObj = null; renderAll(); }); await p.waitForTimeout(200); assert.equal(await pad(), true);
    await p.evaluate(() => openPane('set')); await p.waitForTimeout(300); assert.deepEqual([await pad(), await p.locator('#camMoveBtn').isVisible()], [false, true], 'a sheet puts the pad away, the button stays');
    await p.evaluate(() => { openPane(null); setUiMode('pro', true); }); await p.waitForTimeout(300); assert.equal(await p.locator('#camMoveBtn').isVisible(), false);
    assert.deepEqual(errs, []); await b.close(); }
});

test('간편에는 두 사람 구도가 없다: 패널에도, 검색에도', { timeout: 120_000 }, async () => {
  const { b, p } = await open({}); after(() => b.close()); await blank(p, false); await p.evaluate(() => openPane('cam')); await p.waitForTimeout(300);
  const n = () => p.evaluate(() => [[...document.querySelectorAll('[data-pair]')].filter(x => x.getClientRects().length).length > 0, cmdItems().some(x => x.id.startsWith('pair:'))]);
  assert.deepEqual(await n(), [false, false]); await p.evaluate(() => setUiMode('pro', true)); await p.waitForTimeout(400); assert.deepEqual(await n(), [true, true]);
});
