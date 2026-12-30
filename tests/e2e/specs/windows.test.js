// Every window of the app: it opens inside the screen, a button that closes it can be seen, a press on that button meets it and closes the window.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const T = { timeout: 300_000 };
const WINDOWS = [
  ['이미지 프롬프트', () => openAi(), '#aiModal', '닫기'],
  ['콜시트', () => openCall(), '#callModal', '닫기'],
  ['대본→컷', () => $('#scriptBtn').click(), '#scriptModal', '닫기'],
  ['촬영 계산기', () => engOpen(), '#engModal', '닫기'],
  ['앱 정보', () => $('#infoBtn').click(), '#infoModal', '닫기'],
  ['튜토리얼', () => $('#tourBtn').click(), '#questCard', '닫기'],
  ['단축키', () => keyHelp(true), '#keyHelp', '닫기'],
  ['도구 검색', () => cmdOpen(), '#cmdk', '닫기'],
  ['사진 표시, 세로 사진', () => { const c = document.createElement('canvas'); c.width = 960; c.height = 1280; markOpen(c); }, '#photoMark', '취소'],
  ['사진 표시, 가로 사진', () => { const c = document.createElement('canvas'); c.width = 1280; c.height = 720; markOpen(c); }, '#photoMark', '취소'],
  ['포커스 연습', () => fpOpen(), '#fp', '포커스 연습 끝내기'],
];
// the button as a finger meets it: whole on the screen, nothing over its middle
const button = (p, sel, name) => p.locator(sel).getByRole('button', { name, exact: true }).first();
const met = loc => loc.evaluate(x => { const r = x.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return { on: r.width > 0 && r.left >= 0 && r.top >= 0 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5, free: !!t && (x === t || x.contains(t)), w: Math.round(r.width), h: Math.round(r.height), by: t && (t.id || t.className || t.tagName) }; });
const hidden = (p, sel) => p.evaluate(s => { const m = document.querySelector(s); return m.hidden || getComputedStyle(m).display === 'none'; }, sel);

async function walk(o, touch, pro) {
  const { b, p, errs } = await open(o); await blank(p, pro); await p.evaluate(() => { startSt.off = true; startSave(); startRender(); }); await p.waitForTimeout(300);
  for (const [name, show, sel, close] of WINDOWS) { await p.evaluate(show); await p.waitForTimeout(400); assert.equal(await hidden(p, sel), false, name + ' opens');
    const x = button(p, sel, close), m = await met(x); assert.ok(m.on && m.free, `${name}: 「${close}」 ${JSON.stringify(m)}`);
    if (touch) { assert.ok(m.h >= 43.5 && m.w >= 40, `${name}: 「${close}」 is big enough for a finger ${m.w}×${m.h}`); await x.tap(); } else await x.click();
    await p.waitForTimeout(300); assert.equal(await hidden(p, sel), true, name + ' is closed by its button'); }
  assert.deepEqual(errs, []); return { b, p, errs };
}

test('phone: every window opens inside the screen and is closed by a button that a finger meets', T, async () => {
  const { b, p, errs } = await walk({ device: 'iPhone 13' }, true, true);
  // the photo's window: words, picture and buttons all on the screen, one question at a time
  await p.evaluate(() => { const c = document.createElement('canvas'); c.width = 960; c.height = 1280; markOpen(c); }); await p.waitForTimeout(200);
  const see = () => p.evaluate(() => [...document.querySelectorAll('.pmbox :is(h3,p,canvas,.pmparts,.btn)')].filter(x => x.offsetWidth && getComputedStyle(x).visibility !== 'hidden').map(x => { const r = x.getBoundingClientRect(); return [x.id || x.className || x.tagName, r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth]; }));
  const a = await see(); assert.ok(a.every(q => q[1]), JSON.stringify(a)); assert.ok(!a.some(q => /pmparts|pmReset/.test(q[0])), 'nothing is asked before the points are there: ' + JSON.stringify(a));
  const r = await p.evaluate(() => { const c = $('#pmCanvas'), r = c.getBoundingClientRect(); return [r.left, r.top, r.width, r.height, c.width / c.height]; }); assert.ok(Math.abs(r[2] / r[3] - r[4]) < 0.01, 'the photo keeps its shape');
  await p.touchscreen.tap(r[0] + r[2] * 0.5, r[1] + r[3] * 0.2); await p.touchscreen.tap(r[0] + r[2] * 0.5, r[1] + r[3] * 0.9); await p.waitForTimeout(200);
  const c = await see(); assert.ok(c.every(q => q[1]) && c.some(q => q[0] === 'pmparts') && c.some(q => q[0] === 'pmReset'), JSON.stringify(c)); const q = await p.evaluate(() => pm.pts); assert.ok(Math.abs(q[0].y - 0.2) < 0.01 && Math.abs(q[1].y - 0.9) < 0.01, JSON.stringify(q));
  await p.tap('#pmCancel');
  // the guide speaks of fingers here
  await p.evaluate(() => keyHelp(true)); await p.waitForTimeout(200); assert.deepEqual(await p.evaluate(() => [$('.kh-touch').offsetWidth > 0, $('.kh-mouse').offsetWidth > 0]), [true, false]); await p.tap('#keyHelpClose');
  // the field camera, upright (it asks to be turned) and sideways, also with its tools put away
  await p.evaluate(() => { const cv = document.createElement('canvas'); cv.width = 640; cv.height = 480; const c = cv.getContext('2d'); setInterval(() => { c.fillStyle = '#777'; c.fillRect(0, 0, 640, 480); }, 60); navigator.mediaDevices.getUserMedia = async () => cv.captureStream(25); navigator.geolocation.getCurrentPosition = () => {}; });
  await p.route(/api\.open-meteo\.com/, rt => rt.abort()); await p.evaluate(() => scOpen()); await p.waitForTimeout(600); let m = await met(p.locator('#scTurnX')); assert.ok(m.on && m.free, JSON.stringify(m)); await p.tap('#scTurnX'); assert.equal(await hidden(p, '#scout'), true);
  await p.evaluate(() => scOpen()); await p.setViewportSize({ width: 844, height: 390 }); await p.evaluate(() => { sc.ang = 90; sc.L = null; }); await p.waitForTimeout(600); await p.tap('#scHide'); await p.waitForTimeout(200);
  m = await met(p.locator('#scSideOpen')); assert.ok(m.on && m.free, JSON.stringify(m)); await p.tap('#scSideOpen'); await p.waitForTimeout(200); m = await met(p.locator('#scClose')); assert.ok(m.on && m.free, JSON.stringify(m)); await p.tap('#scClose'); await p.waitForTimeout(200); assert.equal(await hidden(p, '#scout'), true);
  assert.deepEqual(errs, []); await b.close(); });

test('computer: the same at 1280 × 720, and Esc closes them too', T, async () => {
  const { b, p, errs } = await walk({ viewport: { width: 1280, height: 720 } }, false, true);
  for (const [name, show, sel] of WINDOWS) { await p.evaluate(show); await p.waitForTimeout(300); for (let i = 0; i < 2 && !(await hidden(p, sel)); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(200); } assert.equal(await hidden(p, sel), true, name + ': Esc'); }
  // the guide speaks of the mouse here, and of Ctrl on a keyboard that has no ⌘
  await p.evaluate(() => keyHelp(true)); await p.waitForTimeout(200); assert.deepEqual(await p.evaluate(() => [$('.kh-touch').offsetWidth > 0, $('.kh-mouse').offsetWidth > 0, $('#khKeys').textContent.includes('⌘') === /Mac/.test(navigator.platform)]), [false, true, true]); await p.click('#keyHelpClose');
  // the search line keeps its height whatever the list below it holds
  await p.evaluate(() => cmdOpen()); await p.waitForTimeout(200); const h = () => p.evaluate(() => $('#cmdInput').getBoundingClientRect().height), h0 = await h(); await p.fill('#cmdInput', 'ㅋㅋㅋㅋ'); await p.waitForTimeout(200); assert.equal(await h(), h0); assert.equal(h0, 48); await p.click('#cmdX');
  assert.deepEqual(errs, []); await b.close(); });

// What the panel shows: every visible leaf with its words, its value and whether it is pressed. A tab opened by a press must already show all that a full redraw gives it.
const SHOWN = () => { const q = document.querySelector('#drawer'); return q.hidden ? [] : [...q.querySelectorAll('*')].filter(e => !e.children.length && e.checkVisibility() && e.getBoundingClientRect().width > 1)
  .map(e => [e.id || e.tagName, e.tagName === 'INPUT' ? e.value : (e.textContent || '').trim().replace(/\u2212/g, '-'), (e.closest('[aria-pressed]') || e).getAttribute('aria-pressed')].join('|')); };
async function tabs(o, pro, least) {
  const { b, p, errs } = await open(o), pc = !!o.viewport, bad = []; let n = 0; await blank(p, pro); await p.evaluate(() => { startSt.off = true; startSave(); startRender(); });
  const calm = async () => { let a = '', k = 0; for (let i = 0; i < 30 && k < 2; i++) { await p.waitForTimeout(150); const c = JSON.stringify(await p.evaluate(SHOWN)); k = c === a ? k + 1 : 0; a = c; } return JSON.parse(a); };
  const same = async name => { n++; const a = await calm(); await p.evaluate(() => renderAll()); const c = await calm(); if (a.join() !== c.join()) bad.push(`${name}: + ${c.filter(x => !a.includes(x)).slice(0, 6)} − ${a.filter(x => !c.includes(x)).slice(0, 6)}`); };
  for (const pane of await p.evaluate(() => [...document.querySelectorAll('#rail button[data-pane]')].filter(x => isPro() || !x.hasAttribute('data-pro')).map(x => x.dataset.pane))) {
    await p.evaluate(x => { openPane(null); document.querySelector(`#rail button[data-pane="${x}"]`).click(); }, pane); await same(pane);
    const list = await p.evaluate(([x, pc]) => pc ? [...document.querySelectorAll('#drawer .psh')].filter(h => h.checkVisibility()).map(h => h.dataset.sec) : [...document.querySelectorAll(`.pane[data-pane="${x}"] .ptabs button[data-tab]`)].filter(t => isPro() || !t.hasAttribute('data-pro')).map(t => t.dataset.tab), [pane, pc]);
    for (const t of list) { if (pc) { const h = p.locator(`.psh[data-sec="${t}"]`); if (await h.getAttribute('aria-expanded') === 'true') { await h.click(); await p.waitForTimeout(150); } await h.click(); } // folded, then opened by a press
      else await p.evaluate(([x, t]) => document.querySelector(`.pane[data-pane="${x}"] .ptabs button[data-tab="${t}"]`).click(), [pane, t]); await same(`${pane} ${t}`); } }
  assert.ok(n >= least, 'tabs seen: ' + n); assert.deepEqual(bad, []); assert.deepEqual(errs, []); await b.close(); }
test('phone: every tab is whole the moment it opens', T, () => tabs({ device: 'iPhone 13' }, false, 14));
test('computer: every section is whole the moment it opens', T, () => tabs({ viewport: { width: 1440, height: 900 } }, true, 15));
