const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

// buttons a person can see and tap that sit on the 3D picture
const onPicture = p => p.evaluate(() => { const a = $('#stage').getBoundingClientRect();
  return [...document.querySelectorAll('button,[role=button],input,select')].filter(e => { const b = e.getBoundingClientRect(); if (b.width < 2 || b.height < 2) return false;
    if (b.top < a.top || b.bottom > a.bottom || b.left < a.left || b.right > a.right) return false;
    const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return t && (e.contains(t) || t.contains(e)); }).map(e => e.id || e.getAttribute('aria-label') || e.textContent.trim().slice(0, 12)); });

test('휴대폰 간편 모드: 3D 화면 위에는 보기 전환 · 미리보기만, 보기 전환은 프로와 같은 세 칸 단추', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, false);
  await p.evaluate(() => { document.querySelectorAll('.toast').forEach(t => t.classList.remove('on')); }); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => document.documentElement.classList.contains('lite')));
  const on = await onPicture(p), views = ['3D', '모니터', '탑']; // the view switch counts as one control
  assert.ok(views.every(v => on.includes(v)) && on.filter(x => !views.includes(x)).length <= 2, 'few buttons on the picture: ' + on.join(', '));
  assert.ok(await p.evaluate(() => !$('#stageInfo').offsetParent && !$('#camBar').offsetParent), 'shot chips and floating camera tools step aside');
  assert.deepEqual(await p.evaluate(() => [!!$('#modeOpen'), !!$('.ov-tl .astryx-segmented-control') && !!$('.ov-tl .astryx-segmented-control').offsetParent]), [false, true], 'one switch for both modes');
  const seg = await p.evaluate(() => [...document.querySelectorAll('.ov-tl .astryx-segmented-control-item')].map(e => e.getBoundingClientRect().height));
  assert.ok(seg.length === 3 && seg.every(h => h >= 44), JSON.stringify(seg));
  await p.locator('.ov-tl .astryx-segmented-control-item').nth(2).click(); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => mode), 'top');
  // the start list sits under the switch, not over it
  assert.equal(await p.evaluate(() => { const a = $('.ov-tl .astryx-segmented-control').getBoundingClientRect(), c = $('#startList').getBoundingClientRect(); return !c.width || c.top >= a.bottom; }), true);
  await p.evaluate(() => setMode('3d')); await p.evaluate(() => openPane('cam')); await p.waitForTimeout(500);
  await p.locator('.ctools button', { hasText: 'A 보기' }).click(); // the camera tools are in the camera pane
  await p.evaluate(() => openPane(null));
  await p.evaluate(() => startLesson(lessons()[0].id)); // a lesson points at the full controls
  await p.waitForFunction(() => !document.documentElement.classList.contains('lite') && !!$('.ov-tl .astryx-segmented-control') && !!$('.ov-tl .astryx-segmented-control').offsetParent, null, { timeout: 8000 });
  assert.deepEqual(errs, []);
});

test('휴대폰 프로 모드와 PC 간편 모드는 그대로', { timeout: 120_000 }, async () => {
  for (const [o, pro] of [[{ device: 'iPhone 13' }, true], [{}, false]]) { const { b, p, errs } = await open(o); await blank(p, pro);
    if (!pro) assert.ok(await p.evaluate(() => !$('#shotMore').offsetParent && getComputedStyle($('#dupBtn')).display !== 'none'), 'shot strip as before');
    assert.deepEqual(await p.evaluate(() => [document.documentElement.classList.contains('lite'), getComputedStyle($('.ov-tl .astryx-segmented-control') || $('#modeSeg')).display !== 'none']), [false, true]);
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
  // the same phone: 샷 is a bottom tab, 스토리보드 (보드) is on the top bar, the shot ⋯ menu holds the shot actions
  for (const n of ['샷', '스토리보드']) assert.equal(await p.getByRole('button', { name: n, exact: true }).isVisible(), true, n);
  assert.ok(await p.getByRole('button', { name: '샷 메뉴' }).isVisible());
  assert.deepEqual(errs, []);
});

test('휴대폰 간편 모드: 위쪽 줄과 샷 줄이 짧아지고, 숨긴 기능은 ☰와 샷 메뉴에서 쓴다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, false);
  const vis = n => p.getByRole('button', { name: n, exact: true }).isVisible();
  for (const n of ['다시 실행', '스토리보드', '샷 메뉴', '샷', '현재 샷 복제', '현재 샷 삭제']) assert.equal(await vis(n), false, n + ' is folded away');
  for (const n of ['앱 메뉴', '실행 취소', '내보내기', '＋ 다음 컷', '카메라', '인물', '장소', '빛']) assert.ok(await vis(n), n);
  const tabs = await p.evaluate(() => [...document.querySelectorAll('#rail .ax-rail button')].filter(x => x.offsetParent).sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left).map(x => x.querySelector('.ax-rail-t').textContent.trim())); assert.deepEqual(tabs, ['카메라', '인물', '장소', '빛']);
  await p.click('#stripToggle'); await p.waitForTimeout(300); // the line opens to the shots and their menu
  const menu = async item => { await p.getByRole('button', { name: '샷 메뉴' }).click(); await p.getByRole('menuitem', { name: item }).click(); await p.waitForTimeout(300); };
  await menu('이 샷 복제'); assert.equal(await p.evaluate(() => state.shots.length), 2);
  assert.equal(await p.evaluate(() => $('#shotMenu').hidden), true, 'the menu closes after a choice');
  await menu('이 샷 삭제'); assert.equal(await p.evaluate(() => state.shots.length), 1);
  await p.getByRole('button', { name: '실행 취소', exact: true }).click(); await p.waitForTimeout(300);
  assert.ok(await vis('다시 실행'), 'redo shows once there is something to redo');
  const app = async item => { await p.getByRole('button', { name: '앱 메뉴' }).click(); await p.getByRole('menuitem', { name: item, exact: true }).click(); await p.waitForTimeout(400); };
  await app('스토리보드'); assert.equal(await p.evaluate(() => view), 'board');
  assert.ok(await p.evaluate(() => { const e = document.querySelector('.ax-host[data-for="exportBtn"] button').getBoundingClientRect(); return e.right <= innerWidth && document.documentElement.scrollWidth <= innerWidth; }), 'the bar still fits');
  await p.getByRole('button', { name: '편집', exact: true }).click(); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => view), 'edit');
  await app('전체 화면'); assert.equal(await p.evaluate(() => $('#app').classList.contains('fullscr')), true);
  await p.getByRole('button', { name: '전체 화면 끝내기' }).click(); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => $('#app').classList.contains('fullscr')), false);
  await menu(/샷 설정/); assert.equal(await p.evaluate(() => pane), 'shot'); await p.evaluate(() => openPane(null));
  await p.getByRole('button', { name: '샷 메뉴' }).click(); await p.mouse.click(200, 300); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => $('#shotMenu').hidden), true, 'a tap elsewhere closes it');
  assert.deepEqual(errs, []);
});

test('「처음 시작하기」는 닫을 수 있고, 닫은 기록이 남는다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close());
  await p.getByText('간편 모드', { exact: true }).click(); await p.waitForTimeout(600); await p.getByRole('button', { name: /^빈 프로젝트/ }).click();
  await p.waitForFunction(() => !$('#startCard').hidden, null, { timeout: 8000 });
  await p.mouse.click(200, 520); await p.waitForTimeout(200); assert.equal(await p.evaluate(() => $('#startCard').hidden), true, 'a tap on the picture folds it to the chip');
  await p.locator('#startChip').click(); await p.getByRole('button', { name: '다 알아요 · 닫기' }).click(); await p.waitForTimeout(200);
  assert.deepEqual(await p.evaluate(() => [$('#startList').hidden, JSON.parse(localStorage.getItem('previo.start4')).off]), [true, true]); assert.deepEqual(errs, []);
});

test('휴대폰 간편 모드 점검 반영: 큰 버튼, 렌즈 먼저, 메뉴 하나(☰), 정리된 내보내기, 쉬운 말', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone SE (3rd gen)' }); after(() => b.close()); await blank(p, false);
  const size = id => p.evaluate(id => { const r = document.querySelector(`.ax-host[data-for="${id}"] .astryx-button`).getBoundingClientRect(); return Math.min(r.width, r.height) >= 44; }, id);
  for (const id of ['appMenuBtn', 'undoBtn', 'exportBtn', 'seqBtn', 'addBtn']) assert.ok(await size(id), id + ' is at least 44px');
  assert.equal(await p.evaluate(() => !!document.querySelector('#navMore, #moreSheet')), false, 'no 더보기: the app tools are in ☰');
  await p.locator('.bar .ax-host[data-for="appMenuBtn"] button').click(); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#appMenu button')].filter(x => x.getBoundingClientRect().width).map(x => x.textContent.trim())),
    ['기능 검색', '스토리보드', '전체 화면', '홈으로', '프로 모드로 바꾸기 (렌즈 · 노출 · 장비)', '파일 가져오기', '튜토리얼', '조작키 보기 (?)', '처음부터 새로 시작', '최신 버전 확인'], 'no 포커스 연습 in 간편; no 프로 tools');
  await p.locator('#resetBtn').click(); await p.waitForTimeout(100);
  assert.deepEqual(await p.evaluate(() => [$('#resetBtn').textContent, !$('#appMenu').hidden]), ['모두 지울까요? 한 번 더', true], 'wiping asks twice, in the menu');
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  await p.evaluate(() => openPane('cam')); await p.waitForTimeout(500);
  assert.ok(await p.evaluate(() => $('#fRange').getBoundingClientRect().top < $('.pane[data-pane=cam] .ctools').getBoundingClientRect().top), 'the lens comes before the tool row');
  assert.ok(await p.evaluate(() => { const bs = [...document.querySelectorAll('#fPresets :is(button,[role=radio])')].filter(x => x.getBoundingClientRect().width); return bs.length === 6 && bs.every(x => x.getBoundingClientRect().height >= 44 && x.getBoundingClientRect().bottom <= $('#rail').getBoundingClientRect().top); }), 'the lens shortcuts are 44px tall and clear of the tabs');
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('.ctools button')].filter(x => x.getBoundingClientRect().width).map(x => x.innerText.replace(/\s+/g, ' ').trim())), ['이동 방식', '수평', 'A 보기', '맞춤', '벽 세우기'], 'plain words, no dead B 보기');
  await p.evaluate(() => $('#drawerClose').click()); await p.evaluate(() => $('#modeSeg [data-mode=mon]').click()); await p.waitForTimeout(700);
  assert.deepEqual(await p.evaluate(() => [$('#monInfo').textContent, $('#hudB').textContent, $('.mp-u').innerText.replace(/\s/g, ''), $('.mp-d').innerText.replace(/\s/g, '')]), ['', '', '↑위', '↓아래']);
  await p.evaluate(() => $('#modeSeg [data-mode="3d"]').click()); await p.waitForTimeout(300);
  await p.getByRole('button', { name: '내보내기', exact: true }).click(); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#xMenu button')].filter(x => x.getBoundingClientRect().width).map(x => x.id)), ['aiBtn', 'copyBtn', 'csvBtn', 'printBtn', 'callBtn', 'shareLinkBtn', 'expFileBtn', 'shareFileBtn']);
  await p.keyboard.press('Escape'); await p.mouse.click(200, 400); await p.waitForTimeout(200);
  await p.click('#stripToggle'); await p.waitForTimeout(300); assert.ok(await size('shotMore')); await p.getByRole('button', { name: '샷 메뉴' }).click(); await p.waitForTimeout(300);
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
