// What makes the picture look photographed: the colour grade, the light furniture keeps from the floor, the surfaces of the models, and a sun that no wall lets through.
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
let S; const page = async () => { if (!S) { S = await open({ viewport: { width: 1440, height: 900 } }); await blank(S.p, true); } return S.p; };
after(async () => { if (S) await S.b.close(); });
// a corner of a shot's picture, 0 to 255
const shoot = () => { const k = document.createElement('canvas'); k.width = 480; k.height = 270; const x = k.getContext('2d', { willReadFrequently: true }); renderShot(x, 480, 270, cur(), { labels: false, lit: true, slot: 'still' }); return x.getImageData(0, 0, 480, 270).data; };

test('the colour grade: film to begin with, switched and dimmed in the camera panel, kept in the file; the standard look changes nothing', async () => {
  const p = await page(); assert.equal(await p.evaluate(() => lookNow().L.k), 'film'); assert.equal(await p.locator('#lookSeg button[aria-pressed="true"]').textContent(), '필름');
  const pics = {}; await p.addScriptTag({ content: `window.shoot = ${shoot}` });
  const spread = () => p.evaluate(() => { const d = shoot(); let c = 0, m = 0; for (let i = 0; i < d.length; i += 4) { c += Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]); m += d[i + 1]; } return [c * 4 / d.length, m * 4 / d.length]; });
  for (const k of ['mono', 'std', 'teal']) { await p.click(`#lookSeg [data-look="${k}"]`); assert.equal(await p.evaluate(() => state.look.k), k); pics[k] = await spread(); }
  assert.ok(pics.mono[0] < 2, `black and white has no colour: ${pics.mono}`); assert.ok(pics.std[0] > 5 && Math.abs(pics.teal[0] - pics.std[0]) > 1, JSON.stringify(pics));
  // half the grade lies between none and all of it
  await p.click('#lookSeg [data-look="mono"]'); await p.locator('#lookAmt').fill('50'); assert.equal(await p.textContent('#lookOut'), '50%'); const half = await spread(); assert.ok(half[0] > pics.mono[0] + 1 && half[0] < pics.std[0], `${half}`);
  assert.deepEqual(await p.evaluate(() => { fixProject(); return state.look; }), { k: 'mono', v: 0.5 });
  assert.equal(await p.evaluate(() => { state.look = { k: 'nope', v: 9 }; fixProject(); return state.look !== undefined; }), false);
});

test('a table keeps the window light from the floor under it, more on the side away from the window, and none from the open floor', async () => {
  const p = await page(); const r = await p.evaluate(async () => { newFromPreset(SET_PRESETS.find(q => q.k === 'living'), 'x'); const s = cur(); s.A.x = -30; s.B.on = false; state.set.props = [{ id: pieceId(), type: 'winbig', x: -2.95, z: 0, yaw: 90, fin: 'beige' }, { id: pieceId(), type: 'dresser', x: 0, z: 0, yaw: 90 }]; changed(true, true);
    for (let i = 0; i < 80 && !(propSrc.dresser && propSrc.dresser.state === 'ready'); i++) await new Promise(r => setTimeout(r, 150)); shoot();
    const rt = gl.rts.footB, n = rt.width, B = SKY_U.footBox.value, f = THREE.DataUtils.fromHalfFloat; return [[0, 0], [0.55, 0], [-0.55, 0], [0, 2.4]].map(([x, z]) => { const d = new Uint16Array(4); gl.R.readRenderTargetPixels(rt, Math.round(((x - B.x) / B.z * 0.5 + 0.5) * n), Math.round(((z - B.y) / B.z * 0.5 + 0.5) * n), 1, 1, d); return +f(d[1]).toFixed(2); }); });
  const [under, away, toward, free] = r; assert.ok(under < 0.7, `${r}`); assert.ok(away < 0.75 && away < toward - 0.15, `${r}`); assert.ok(free > 0.9, `${r}`);
});

test('the models wear photographed surfaces and keep their own colours', async () => {
  const p = await page(); const r = await p.evaluate(async () => { const T = await propTexLoad(); await Promise.all([...new Set(SURF_OF.map(q => q[1]).filter(Boolean))].map(k => surfLoad(T, k)));
    const mean = t => { const f = texelOf(t); let s = 0; for (let i = 0; i < 400; i++) s += f((i % 20) / 20 / t.repeat.x, Math.floor(i / 20) / 20 / t.repeat.y)[1]; return s / 400; }; const m = propSrc.dresser.parts.find(q => /^wood/.test(q.mat.name)).mat;
    return { means: Object.entries(T.s).filter(([k]) => k !== 'wear').map(([k, q]) => [k, +mean(q.got.d).toFixed(2)]), dresser: [!!m.map, !!m.normalMap], name: surfFor({ name: 'wood_white' }) }; });
  for (const [k, v] of r.means) assert.ok(Math.abs(v - 0.42) < 0.05, `${k}: ${v}`); assert.deepEqual(r.dresser, [true, true]); assert.equal(r.name, null);
});

test('indoors no speck of the sun comes through a wall, not even on what stands close to it and along its rays', async () => {
  const p = await page(); const n = await p.evaluate(async () => { state.look = { k: 'std', v: 1 }; state.set.sun = { on: true, month: 10, hour: 14, north: -30, wx: 'clear' }; state.set.props = [{ id: pieceId(), type: 'winbig', x: -2.95, z: 0, yaw: 90, fin: 'beige' }, { id: pieceId(), type: 'armchair', x: -1.9, z: 2.1, yaw: 180 }]; const s = cur(); Object.assign(s.cam, { x: 0.35, y: 1.75, z: -2.85, roll: 0 }); const a = lookAngles(s.cam, { x: -1.7, y: 0.5, z: 2 }); s.cam.pan = a.pan; s.cam.tilt = a.tilt; s.f = 60; s.focus = 'M'; s.fd = 5; s.N = 8; changed(true, true);
    for (let i = 0; i < 80 && !(propSrc.armchair && propSrc.armchair.state === 'ready'); i++) await new Promise(r => setTimeout(r, 150)); const d = shoot(); let k = 0; const g = (x, y) => d[(y * 480 + x) * 4 + 1]; for (let y = 2; y < 268; y++) for (let x = 2; x < 478; x++) { const c = g(x, y); if (c - Math.max(g(x - 2, y), g(x + 2, y), g(x, y - 2), g(x, y + 2)) > 40) k++; } return k; });
  assert.ok(n <= 3, `${n} specks`);
});
