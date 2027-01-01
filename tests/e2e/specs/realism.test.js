// What makes the picture look photographed: the colour grade, the light furniture keeps from the floor, the surfaces of the models, and a sun that no wall lets through.
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
let S; const page = async () => { if (!S) { S = await open({ viewport: { width: 1440, height: 900 } }); await blank(S.p, true); } return S.p; };
after(async () => { if (S) await S.b.close(); });
// a corner of a shot's picture, 0 to 255
const shoot = () => { const k = document.createElement('canvas'); k.width = 480; k.height = 270; const x = k.getContext('2d', { willReadFrequently: true }); renderShot(x, 480, 270, cur(), { labels: false, lit: true, slot: 'still' }); return x.getImageData(0, 0, 480, 270).data; };

test('the colour grade finishes every picture and lays no colour over it: deeper darks, the middle where it was, colours no stronger; nothing to choose, and the filters of an older file are dropped', async () => {
  const p = await page(); await p.addScriptTag({ content: `window.shoot = ${shoot}` });
  const r = await p.evaluate(async () => { newFromPreset(SET_PRESETS.find(q => q.k === 'living'), 'x'); await new Promise(r => setTimeout(r, 2500));
    const of = g => { GRADE0.grading = g; const d = shoot(), l = []; let c = 0; for (let i = 0; i < d.length; i += 4) { l.push(0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]); c += Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]); } l.sort((a, b) => a - b); const q = f => l[Math.floor(f * (l.length - 1))]; return { dark: q(0.03), mid: q(0.5), c: c / l.length }; };
    const off = of(0), on = of(1); state.look = { k: 'mono', v: 1 }; const old = of(1); fixProject(); return { off, on, old, look: 'look' in state, box: document.querySelectorAll('#lookSeg, #lookAmt').length }; });
  assert.ok(r.on.dark < r.off.dark - 6, JSON.stringify(r)); assert.ok(Math.abs(r.on.mid - r.off.mid) < 8, JSON.stringify(r)); assert.ok(Math.abs(r.on.c - r.off.c) < r.off.c * 0.12, JSON.stringify(r));
  assert.ok(Math.abs(r.old.c - r.on.c) < 1, 'an old filter still shows'); assert.equal(r.look, false); assert.equal(r.box, 0);
});

test('a grey studio stays grey through the grade', async () => {
  const p = await page(); const tint = await p.evaluate(async () => { newProject('광고', 'ad'); await new Promise(r => setTimeout(r, 2500)); const of = g => { GRADE0.grading = g; const d = shoot(), i = (40 * 480 + 320) * 4; return [d[i] - d[i + 1], d[i + 2] - d[i + 1]]; }; const a = of(0), b = of(1); return [b[0] - a[0], b[1] - a[1]]; });
  assert.ok(tint.every(v => Math.abs(v) <= 3), `${tint}`);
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
  const p = await page(); const n = await p.evaluate(async () => { GRADE0.grading = 0; state.set.sun = { on: true, month: 10, hour: 14, north: -30, wx: 'clear' }; state.set.props = [{ id: pieceId(), type: 'winbig', x: -2.95, z: 0, yaw: 90, fin: 'beige' }, { id: pieceId(), type: 'armchair', x: -1.9, z: 2.1, yaw: 180 }]; const s = cur(); Object.assign(s.cam, { x: 0.35, y: 1.75, z: -2.85, roll: 0 }); const a = lookAngles(s.cam, { x: -1.7, y: 0.5, z: 2 }); s.cam.pan = a.pan; s.cam.tilt = a.tilt; s.f = 60; s.focus = 'M'; s.fd = 5; s.N = 8; changed(true, true);
    for (let i = 0; i < 80 && !(propSrc.armchair && propSrc.armchair.state === 'ready'); i++) await new Promise(r => setTimeout(r, 150)); const d = shoot(); let k = 0; const g = (x, y) => d[(y * 480 + x) * 4 + 1]; for (let y = 2; y < 268; y++) for (let x = 2; x < 478; x++) { const c = g(x, y); if (c - Math.max(g(x - 2, y), g(x + 2, y), g(x, y - 2), g(x, y + 2)) > 40) k++; } return k; });
  assert.ok(n <= 3, `${n} specks`);
});
