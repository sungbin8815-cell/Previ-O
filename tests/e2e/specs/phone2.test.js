const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');

const pane = (p, n, t) => p.evaluate(([n, t]) => { const c = $('#coach'); if (c) c.hidden = true; openPane(n); if (t) paneTab(n, t); }, [n, t]);

test('휴대폰 세로: 패널이 작은 모니터를 가리지 않고, 렌즈 "일반" 브랜드가 열린다, 값 화살표 터치 범위', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13' }); after(() => b.close()); await blank(p, true);
  await pane(p, 'rig'); await p.waitForTimeout(800);
  const cov = await p.evaluate(() => { const a = $('#pip').getBoundingClientRect(), d = $('#drawer').getBoundingClientRect(); return Math.max(0, a.bottom - d.top); });
  assert.equal(cov, 0, 'the sheet leaves the monitor clear');
  await pane(p, 'cam', 'fmt'); await p.waitForTimeout(500);
  await p.evaluate(() => $('#lensPick').click()); await p.waitForTimeout(200);
  await p.evaluate(() => document.querySelector('#lensPanel [data-b="일반"]').click()); await p.waitForTimeout(300);
  assert.ok(await p.evaluate(() => $('#lensPanel').querySelectorAll('[data-id]').length > 0), 'the 일반 shelf lists its sets');
  await p.evaluate(() => document.querySelector('#lensPanel [data-id]').click()); await p.waitForTimeout(300);
  await pane(p, 'cam', 'expo'); await p.waitForTimeout(800);
  assert.deepEqual(await p.evaluate(() => { const bt = [...document.querySelectorAll('#drawer .ax-step > button')].find(e => e.getBoundingClientRect().width); bt.scrollIntoView({ block: 'center' }); const r = bt.getBoundingClientRect();
    const hit = y => bt.contains(document.elementFromPoint(r.left + r.width / 2, y)); return [hit(r.top - 4), hit(r.bottom + 4)]; }), [true, true], 'arrows take taps just outside their edge');
  assert.deepEqual(errs, []);
});

test('휴대폰 가로: 카메라 도구 줄이 패널 안에 다 들어간다', { timeout: 180_000 }, async () => {
  const { b, p, errs } = await open({ device: 'iPhone 13 landscape' }); after(() => b.close()); await blank(p, true);
  await pane(p, 'cam', 'lens'); await p.waitForTimeout(800);
  const r = await p.evaluate(() => { const ct = [...document.querySelectorAll('.ctools')].find(e => e.getBoundingClientRect().width), d = $('#drawer').getBoundingClientRect();
    return { over: ct.scrollWidth - ct.clientWidth, out: [...ct.children].filter(k => { const q = k.getBoundingClientRect(); return q.width && (q.right > d.right || q.left < d.left); }).map(k => k.textContent.trim()) }; });
  assert.ok(r.over <= 1, `no hidden overflow (${r.over}px)`); assert.deepEqual(r.out, []);
  assert.deepEqual(errs, []);
});
