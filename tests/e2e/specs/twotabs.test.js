// The same work open in two tabs of one browser: neither wipes out what the other has saved
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

const saved = (p, id) => p.evaluate(async id => { await store.fresh(); const s = await store.get(id); return s && { title: s.title, shots: s.shots.length, note: s.shots[0].note || '', sel: s.sel }; }, id);
const list = p => p.evaluate(async () => { await store.fresh(); return projects().map(q => q.title).sort(); });
const said = p => p.evaluate(() => $('#toast').innerText.trim());
// out of sight, as behind another tab: it does not read along until it is looked at again
const hide = (p, on) => p.evaluate(on => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => on }); document.dispatchEvent(new Event('visibilitychange')); }, on);
async function two() { const { b, p: A, errs } = await open(); after(() => b.close()); await blank(A, true); const id = await A.evaluate(async () => { state.title = '원본'; changed(true, true); await saveProject(); return projId; });
  const B = await A.context().newPage(); B.on('pageerror', e => errs.push('둘째 탭: ' + e.message)); await B.goto(A.url().split('#')[0] + '#/p/' + id, { waitUntil: 'load' });
  await B.waitForFunction(id => typeof projId !== 'undefined' && projId === id && state.title === '원본' && $('#startScreen').hidden, id, { timeout: 60_000 }); await B.waitForTimeout(1500); return { A, B, id, errs }; }

test('what is changed in one tab shows in the other, whichever saves last; it can be taken back there; looking at another shot is no change', { timeout: 240_000 }, async () => {
  const { A, B, id, errs } = await two();
  await A.evaluate(() => { addShot(); addShot(); addShot(); }); await B.waitForFunction(() => state.shots.length === 4, null, { timeout: 30_000 }); assert.match(await said(B), /다른 탭에서 고친 내용을 불러왔어요/);
  await B.evaluate(() => { state.title = '둘째 탭에서 지은 제목'; changed(true, true); }); await A.waitForFunction(() => $('#title').value === '둘째 탭에서 지은 제목', null, { timeout: 30_000 });
  const now = await saved(A, id); assert.deepEqual([now.title, now.shots], ['둘째 탭에서 지은 제목', 4]);
  await A.evaluate(() => undo()); await B.waitForFunction(() => state.title === '원본' && state.shots.length === 4, null, { timeout: 30_000 });
  // another shot is looked at in one tab: the other stays on its own and says nothing, and its next change goes into the same work
  await B.evaluate(() => { toastClear(); select(1); }); await B.waitForTimeout(900); await A.evaluate(() => select(3)); await A.waitForFunction(async id => (await store.get(id)).sel === 3, id, { timeout: 30_000 }); await B.waitForTimeout(700);
  assert.deepEqual([await B.evaluate(() => state.sel), await said(B)], [1, '']);
  await B.evaluate(() => addShot()); await A.waitForFunction(() => state.shots.length === 5, null, { timeout: 30_000 }); assert.deepEqual(await list(A), ['원본']);
  // two tabs that only stand there do not send saves to and fro
  await A.waitForTimeout(600); const at = () => A.evaluate(async id => { await store.fresh(); return store.at(id); }, id), t = await at(); await A.waitForTimeout(1500); assert.equal(await at(), t); assert.deepEqual(errs, []);
});

test('both tabs change the same work without knowing of each other: both are kept, the later one as a copy', { timeout: 240_000 }, async () => {
  const { A, B, id, errs } = await two(); await hide(B, true);
  await A.evaluate(() => { cur().note = '첫 탭의 글'; addShot(); }); await A.waitForFunction(async id => (await store.get(id)).shots.length === 2, id, { timeout: 30_000 });
  await B.evaluate(() => { cur().note = '둘째 탭의 글'; changed(true, true); }); await B.waitForFunction(id => projId !== id, id, { timeout: 30_000 }); const nid = await B.evaluate(() => projId); await B.waitForFunction(async n => !!(await store.get(n)), nid, { timeout: 30_000 });
  const a = await saved(A, id), c = await saved(A, nid); assert.deepEqual([a.title, a.shots, a.note], ['원본', 2, '첫 탭의 글']); assert.deepEqual([c.title, c.shots, c.note], ['원본 (사본)', 1, '둘째 탭의 글']);
  assert.match(await said(B), /다른 탭에서도 고쳤어요.*「원본 \(사본\)」/); assert.deepEqual(await B.evaluate(() => [location.hash === '#/p/' + projId, $('#title').value]), [true, '원본 (사본)']); assert.equal(await A.evaluate(() => projId), id);
  await B.evaluate(() => undo()); assert.deepEqual(await B.evaluate(() => [state.title, state.shots[0].note || '']), ['원본 (사본)', ''], 'a step back keeps the name of the copy');
  // several saves on their way at once make one copy, not one each
  await B.evaluate(id => openProject(id), id); await hide(B, true); await A.evaluate(() => addShot()); await A.waitForFunction(async id => (await store.get(id)).shots.length === 3, id, { timeout: 30_000 });
  await B.evaluate(async () => { const q = []; for (const t of ['가', '나', '다']) { state.shots[0].note = t; q.push(saveProject()); } await Promise.all(q); }); await B.waitForTimeout(900);
  assert.deepEqual(await list(A), ['원본', '원본 (사본)', '원본 (사본)']); assert.equal((await saved(A, await B.evaluate(() => projId))).note, '다'); assert.equal((await saved(A, id)).shots, 3); assert.deepEqual(errs, []);
});

test('a work made in another tab stays in the list, one deleted there goes from the start screen, and what is changed just before the page is left is saved', { timeout: 240_000 }, async () => {
  const { A, B, id, errs } = await two(); await hide(B, true);
  await A.evaluate(async () => { newProject('새 작업', 'blank'); await saveProject(); }); await B.evaluate(async () => { cur().note = 'x'; changed(true, true); await saveProject(); }); assert.deepEqual(await list(A), ['새 작업', '원본'], 'a tab that knew nothing of it has saved since');
  await hide(B, false); await B.evaluate(() => showStart()); await B.waitForFunction(() => /새 작업/.test($('#startScreen').innerText), null, { timeout: 30_000 });
  await A.evaluate(async () => { const n = projId; showStart(); await store.del(n); }); await B.waitForFunction(() => !/새 작업/.test($('#startScreen').innerText), null, { timeout: 30_000 });
  await B.evaluate(id => openProject(id), id); await B.waitForTimeout(900); await B.evaluate(() => { state.title = '바로 떠남'; save(); }); await B.goto('about:blank'); await A.waitForTimeout(500);
  assert.equal((await saved(A, id)).title, '바로 떠남'); assert.deepEqual(await list(A), ['바로 떠남']); assert.deepEqual(errs, []);
});
