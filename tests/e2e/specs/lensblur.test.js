// The picture against a real lens: how large what is out of focus blurs, that it blurs evenly, and that a short lens close by bulges as much as it should, no more and no less
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
const { pic } = require('../lib/pic');

const begin = async (opts = {}) => { const o = await open(opts); after(() => o.b.close()); await blank(o.p, true); await pic(o.p); return o; };

test('a point of light out of focus becomes a disc of the size the lens formula gives, evenly bright from middle to rim, behind the focus and before it', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin();
  const r = await p.evaluate(() => { const out = [], s = cur(), W = 960, H = 540, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const cx = cv.getContext('2d', { willReadFrequently: true }); state.aspect = '16:9'; state.set.props = []; state.set.lights = []; state.set.env = 'none'; state.set.sun.on = false; s.nd = 0; s.ndA = 0; s.iso = 6400; changed(true, true);
    GRADE0.grading = 0; // the lens alone: the grade moves the half-bright edge of a disc by a point or two
    const ball = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.MeshBasicMaterial({ color: 0 })); gl.root.add(ball);
    for (const [f, N, S, D] of [[50, 1.4, 1.2, 4], [50, 2.8, 1.2, 4], [85, 1.4, 1.2, 6], [85, 1.4, 2, 1], [35, 2, 1, 5], [135, 2, 2, 12]]) { s.f = f; s.N = N; s.cam = { x: 0, y: 30, z: 0, pan: 20, tilt: 8, roll: 0 }; s.focus = 'M'; s.fd = S; const o = optics(s), B = shotBasis(s), px = H / o.ih, R = 1.5 * D * 1000 / o.v / px / 1000; // 3 px across when it is sharp
      ball.position.set(B.P.x + B.f.x * D, B.P.y + B.f.y * D, B.P.z + B.f.z * D); ball.scale.setScalar(R); const c = o.f * o.f / (o.N * (o.smm - o.f)) * Math.abs(D * 1000 - o.smm) / (D * 1000) * px; // the disc of a real lens, px
      const L = glSync(s, false); ball.material.color.setRGB(0, 1, 0).multiplyScalar(Math.min(6e4, 0.5 / (0.18 * L.X.nd / L.X.Lmg) * c * c / 9)); // bright enough for its disc to read half grey
      glShot(cx, W, H, s, { blur: true, slot: 'chk' }); const d = cx.getImageData(0, 0, W, H).data, g = (x, y) => { const i = (y * W + x) * 4; return d[i + 1] - Math.max(d[i], d[i + 2]); }; let top = 0; for (let x = W / 2 - 5; x < W / 2 + 5; x++) top = Math.max(top, g(x, H / 2)); let w0 = 1e9, w1 = -1, h0 = 1e9, h1 = -1;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (g(x, y) > top * 0.45) { w0 = Math.min(w0, x); w1 = Math.max(w1, x); h0 = Math.min(h0, y); h1 = Math.max(h1, y); }
      const L2 = [], r0 = c * 0.38; for (let y = Math.ceil(H / 2 - r0); y < H / 2 + r0; y++) for (let x = Math.ceil(W / 2 - r0); x < W / 2 + r0; x++) if (Math.hypot(x - W / 2, y - H / 2) < r0) L2.push(g(x, y)); const m = L2.reduce((a, b) => a + b, 0) / L2.length;
      out.push({ t: `${f}mm f/${N}, focus ${S} m, light at ${D} m`, before: D < S, real: c, w: w1 - w0 + 1, h: h1 - h0 + 1, uneven: Math.sqrt(L2.reduce((a, b) => a + (b - m) ** 2, 0) / L2.length) / m, least: Math.min(...L2) / m }); }
    gl.root.remove(ball); return out; });
  for (const q of r) { for (const v of [q.w, q.h]) assert.ok(v > q.real - 2 && v < q.real * 1.05 + 6, `${q.t}: ${v} px, a real lens ${q.real.toFixed(1)}`); if (!q.before) { assert.ok(q.uneven < 0.16, `${q.t}: uneven by ${(q.uneven * 100).toFixed(0)} %`); assert.ok(q.least > 0.5, `${q.t}: a hole in it, ${(q.least * 100).toFixed(0)} % of its brightness`); } }
  assert.ok(Math.max(...r.map(q => q.real)) > 100, 'one of them is large'); assert.deepEqual(errs, []);
});

test('a blurred background leaves the sharp face as it is, makes no black points and no second outline of it', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin();
  for (const k of ['living', 'cafe']) { const r = await p.evaluate(async k => { newProject(null, 'set:' + k); const t = Date.now(); while (Date.now() - t < 20000 && state.set.props.some(o => (propSrc[o.type] || {}).state === 'loading')) await T.wait(100); await T.wait(400);
      const s = cur(), W = 960, H = 540, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const cx = cv.getContext('2d', { willReadFrequently: true }), draw = blur => { glShot(cx, W, H, s, { blur, slot: 'chk' }); return cx.getImageData(0, 0, W, H).data; }, lum = (d, x, y) => { const i = (y * W + x) * 4; return 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]; };
      state.aspect = '16:9'; s.f = 85; s.N = 1.4; shotPlace({ size: 'CU', angle: 'EYE', commit: false }); const o = optics(s), B = shotBasis(s), e = headAt(s, 'A'), v = sub3(e, B.P), z = dot(v, B.f), hx = (dot(v, B.r) / z / o.tanH * 0.5 + 0.5) * W, hy = (0.5 - dot(v, B.u) / z / o.tanV * 0.5) * H, hr = 0.05 / z / o.tanV * 0.5 * H; const a = draw(false), c = draw(true);
      let black = 0; for (let y = 4; y < H - 4; y += 1) for (let x = 4; x < W - 4; x += 1) if (lum(c, x, y) < 4) { let lo = 255; for (let j = -4; j <= 4; j += 2) for (let i = -4; i <= 4; i += 2) lo = Math.min(lo, lum(a, x + i, y + j)); if (lo > 25) black++; }
      let n = 0, off = 0; for (let y = Math.round(hy - hr); y < hy + hr; y++) for (let x = Math.round(hx - hr); x < hx + hr; x++) if (Math.hypot(x - hx, y - hy) < hr) { n++; off += Math.abs(lum(a, x, y) - lum(c, x, y)); }
      return { black, face: off / n, n, at: [hx / W, hy / H] }; }, k);
    assert.ok(r.n > 400 && r.at.every(v => v > 0.1 && v < 0.9), JSON.stringify(r)); assert.equal(r.black, 0, `${k}: black points`); assert.ok(r.face < 4, `${k}: the sharp face changed by ${r.face.toFixed(1)} levels`); } assert.deepEqual(errs, []);
});

test('a close-up with a short lens bulges exactly as with a real one: what is nearer is larger by the lens formula, in the middle of the picture and off it', { timeout: 180_000 }, async () => {
  const { p, errs } = await begin();
  const r = await p.evaluate(() => { const out = [], s = cur(), W = 1600; state.aspect = '16:9'; state.breathing = true; state.set.props = []; state.set.lights = [];
    const ball = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(0, 5e4, 0) })); gl.root.add(ball);
    for (const [f, D] of [[24, 0.4], [35, 0.5], [85, 1.0]]) { s.f = f; s.N = 22; s.cam = { x: 0, y: 3, z: 40, pan: 20, tilt: -8, roll: 0 }; s.focus = 'M'; s.fd = D; const o = optics(s), B = shotBasis(s), H = Math.round(W / aspectV()), cv = document.createElement('canvas'); cv.width = W; cv.height = H; const cx = cv.getContext('2d', { willReadFrequently: true });
      const see = (x, z, R) => { ball.position.set(B.P.x + B.r.x * x + B.f.x * z, B.P.y + B.r.y * x + B.f.y * z, B.P.z + B.r.z * x + B.f.z * z); ball.scale.setScalar(R); glShot(cx, W, H, s, { blur: false, slot: 'chk' }); const d = cx.getImageData(0, 0, W, H).data; let n = 0, sx = 0, y0 = 1e9, y1 = -1; for (let i = 0; i < W * H; i++) if (d[i * 4 + 1] > 82 && d[i * 4] < d[i * 4 + 1] * 0.45 && d[i * 4 + 2] < d[i * 4 + 1] * 0.45) { const Y = (i / W) | 0; n++; sx += i % W; y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); } return n ? { x: sx / n + 0.5 - W / 2, h: y1 - y0 + 1 } : { x: NaN, h: NaN }; };
      const v = f * D * 1000 / (D * 1000 - f), px = W / o.iw, real = (R, z) => 2 * Math.tan(Math.asin(R / z)) * v * px; // 1/f = 1/s + 1/v; a ball is seen as a cone
      const nose = see(0, D - 0.06, 0.02), ear = see(0, D + 0.12, 0.02), X = 0.6 * o.tanH * D, side = see(X, D, 0.006), rho = X / D / (Math.hypot(o.iw, o.ih) / 2 / v);
      out.push({ t: `${f}mm at ${D} m`, v: [o.v, v], nose: [nose.h, real(0.02, D - 0.06)], ear: [ear.h, real(0.02, D + 0.12)], side: [side.x, X / D * v * px * (1 + o.k * rho * rho)] }); }
    gl.root.remove(ball); return out; });
  for (const q of r) { assert.ok(Math.abs(q.v[0] - q.v[1]) < 0.02 * q.v[1], `${q.t}: ${q.v}`); for (const k of ['nose', 'ear', 'side']) assert.ok(Math.abs(q[k][0] - q[k][1]) < 2.5, `${q.t}, ${k}: ${q[k].map(v => v.toFixed(1)).join(' px, a real lens ')}`); assert.ok(q.nose[0] > q.ear[0] * 1.05, 'what is nearer is larger'); } assert.deepEqual(errs, []);
});
