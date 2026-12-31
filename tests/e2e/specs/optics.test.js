// The light and the lens as things to plan by: colour that a wall hands on, the picture of the iris in the blur, a real place all round (HDRI), and the two qualities of the picture.
const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const { open } = require('../lib/harness');
const { blank } = require('../lib/start');
let S; const page = async () => { if (!S) { S = await open({ viewport: { width: 1440, height: 900 } }); await blank(S.p, true); } return S.p; };
after(async () => { if (S) await S.b.close(); });

test('a lit wall hands on its colour: red wall, blue floor, black against white, and the lamp in another place', async () => {
  const p = await page(); const r = await p.evaluate(async () => { const out = {}, s = cur(), wait = t => new Promise(r => setTimeout(r, t)); state.look = { k: 'neutral', v: 0 }; state.set.bg = 'none'; state.set.env = 'none'; state.set.sun = { on: false, month: 6, hour: 12, north: 0, wx: 'clear' };
    state.set.room = { py: 5, h: 2.6, fin: 'white' }; const shell = roomShell([]).map(q => ({ ...q, id: q.id || pieceId() })); state.set.room = null;
    Object.assign(s.A, { x: -0.9, z: 0, face: 180 }); s.B.on = false; Object.assign(s.cam, { x: -0.9, y: 1.3, z: -1.75, roll: 0 }); const a = lookAngles(s.cam, { x: -0.9, y: 1.2, z: 0 }); s.cam.pan = a.pan; s.cam.tilt = a.tilt; s.f = 24; s.N = 4; s.wb = 5600;
    // the lamp shines at the wall beside the person, never at the person
    const lamp = z => { const x = 1.2, l = { id: 'L1', fx: 'cob300', x, y: 2, z, pan: 0, tilt: 0, mod: 'open', dim: 0.5 }, D = norm({ x: -1.9 - x, y: -0.7, z: 0.6 - z }); l.pan = Math.atan2(D.x, D.z) / DEG; l.tilt = Math.asin(D.y) / DEG; return l; };
    const shot = async (name, wall, floor, L) => { state.set.props = shell.map(q => ({ ...q, ...(q.type === 'wall' ? { fin: wall, finB: wall } : {}), ...(q.type === 'floor' && floor ? { mat: floor, fin: floor } : {}) })); state.set.lights = s.lights = [L]; changed(true, true); await wait(300);
      const C = lightCtx(s), e = irr(C, { x: -0.9, y: 1.2, z: 0 }, { x: 0, y: -1, z: 0 }, null), cv = document.createElement('canvas'); cv.width = 320; cv.height = 180; if (name === 'white') fitExposure(s, 0); const cx = cv.getContext('2d', { willReadFrequently: true }); renderShot(cx, 320, 180, s, { labels: false, lit: true, slot: 'chk' });
      const d = cx.getImageData(150, 66, 20, 40).data, m = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) m[k] += Math.pow(d[i + k] / 255, 2.2) / (d.length / 4); out[name] = { rg: m[0] / m[1], bg: m[2] / m[1], y: m[1], e: [].concat(e) }; };
    await shot('white', '#f0f0f0', null, lamp(1.2)); await shot('red', '#c01010', null, lamp(1.2)); await shot('black', '#080808', null, lamp(1.2)); await shot('floor', '#f0f0f0', '#1020c0', lamp(1.2)); await shot('moved', '#f0f0f0', null, lamp(-1.2)); state.set.props = []; state.set.lights = s.lights = []; changed(true, true); return out; });
  const t = JSON.stringify(r); assert.ok(r.red.rg > r.white.rg * 1.15, 'red wall ' + t); assert.ok(r.floor.bg > r.white.bg * 1.03, 'blue floor ' + t); assert.ok(r.black.y < r.white.y * 0.6, 'black wall ' + t); assert.ok(Math.abs(r.moved.y / r.white.y - 1) > 0.03, 'lamp moved ' + t);
});

test('a large source throws softer shadows than a small one', async () => {
  const p = await page(); const r = await p.evaluate(async () => { const s = cur(), out = {}; Object.assign(s.A, { x: 0, z: 0 }); state.set.sun.on = false;
    for (const mod of ['open', 'dome']) { const m = MODS[mod] ? mod : Object.keys(MODS).filter(k => MODS[k].size).sort((a, b) => MODS[b].size - MODS[a].size)[0]; state.set.lights = s.lights = [{ id: 'L1', fx: 'cob300', x: 2, y: 2.2, z: -1.6, pan: 308, tilt: -20, mod: m, dim: 1 }]; changed(true, true); await new Promise(r => setTimeout(r, 200)); drawMonitor(); let v = 0; gl.scene.traverse(o => { if (o.isLight && o.castShadow && o.intensity > 0 && !o.isDirectionalLight) v = Math.max(v, o.shadow.radius / o.shadow.mapSize.x * 2 * Math.tan(o.angle)); }); out[mod] = [m, v]; } state.set.lights = s.lights = []; changed(true, true); return out; });
  assert.ok(r.open[1] > 0 && r.dome[1] > r.open[1] * 2, JSON.stringify(r));
});

test('blur takes the shape of the iris: a hexagon at T4 with six blades, round wide open and with round blades; cut at the edge only when asked', async () => {
  const p = await page(); const r = await p.evaluate(async () => { const s = cur(), out = {}; state.set.props = []; state.set.bg = 'none'; setTod(state.set, 'studio'); state.kit = 'free'; const g = new THREE.Group(); gl.root.add(g); s.A.x = 6; s.f = 135; Object.assign(s.cam, { x: 0, y: 1.5, z: -3, pan: 0, tilt: 0, roll: 0 }); s.focus = 'M'; s.fd = 1.6; const B = shotBasis(s), o = optics(s);
    const at = (x, y, z) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.02, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(6e4, 6e4, 5e4) })), q = k => B.P[k] + B.r[k] * x + B.f[k] * z + B.u[k] * y; m.position.set(q('x'), q('y'), q('z')); g.add(m); };
    at(0, 0, 8); at(0.7 * o.tanH * 8, 0, 8);
    // how far the disc reaches from its middle, one way and another: how much that differs, how much of it comes six times round (a hexagon: about .05), and its area
    const disc = (d, cx) => { const v = (x, y) => d[(Math.round(y) * 640 + Math.round(x)) * 4]; let sx = 0, sy = 0, n = 0; for (let y = 0; y < 360; y++) for (let x = Math.max(0, cx - 96); x < Math.min(640, cx + 96); x++) if (v(x, y) > 60) { sx += x; sy += y; n++; } sx /= n; sy /= n; const R = []; for (let a = 0; a < 72; a++) { const c = Math.cos(a / 36 * Math.PI), e = Math.sin(a / 36 * Math.PI); let l = 0; while (l < 90 && v(sx + c * l, sy + e * l) > 60) l += 0.5; R.push(l); } let hc = 0, hs = 0, mean = 0; R.forEach((v, i) => { hc += v * Math.cos(i / 6 * Math.PI); hs += v * Math.sin(i / 6 * Math.PI); mean += v; }); return { n, R, six: 2 * Math.hypot(hc, hs) / mean, spread: Math.min(...R) / Math.max(...R), wide: R[0] + R[36], tall: R[18] + R[54] }; };
    const go = (N, iris) => { s.N = N; if (iris) state.iris = iris; else delete state.iris; const cv = document.createElement('canvas'); cv.width = 640; cv.height = 360; const x = cv.getContext('2d', { willReadFrequently: true }); let d; for (let i = 0, c = 6e4; i < 16; i++) { g.children.forEach(m => m.material.color.setRGB(c, c, c)); glShot(x, 640, 360, s, { blur: true, slot: 'chk' }); d = x.getImageData(0, 0, 640, 360).data; const v = d[(180 * 640 + 320) * 4]; if (v < 190) break; c /= 2; } return [disc(d, 320), disc(d, 544)]; }; // as bright as shows its rim, not its glare
    out.round = go(4, { n: 0 }); out.hex = go(4, { n: 6 }); out.open = go(1.4, { n: 6 }); out.cut = go(1.4, { n: 0, e: 2 }); out.whole = go(1.4, { n: 0 }); delete state.iris; gl.root.remove(g); return out; });
  const t = JSON.stringify(Object.entries(r).map(([k, v]) => [k, v.map(q => [q.n, +q.six.toFixed(4), +q.spread.toFixed(3), q.wide, q.tall])]));
  assert.ok(r.round[0].n > 150 && r.round[0].spread > 0.9, t); assert.ok(r.hex[0].six > 0.018 && r.hex[0].six > r.round[0].six * 3 && r.open[0].six < r.hex[0].six * 0.8, t); assert.ok(Math.abs(r.hex[0].n / r.round[0].n - 1) < 0.08, 'the same light ' + t);
  assert.ok(r.cut[1].wide / r.cut[1].tall < r.whole[1].wide / r.whole[1].tall * 0.93, t); assert.ok(Math.abs(r.cut[0].wide / r.whole[0].wide - 1) < 0.05, 'the middle stays whole ' + t);
});

test('blades and edge are set in the lens box, kept in the file, and nonsense is dropped; the picture breathes only where it is known', async () => {
  const p = await page(); await p.click('#gearBar [data-gear="lens"]'); await p.click('#bladeSeg [data-blade="6"]'); await p.click('#edgeSeg [data-edge="1"]'); assert.deepEqual(await p.evaluate(() => state.iris), { n: 6, e: 1 }); await p.keyboard.press('Escape');
  const r = await p.evaluate(() => { fixProject(); const kept = JSON.stringify(state.iris); state.iris = { n: 99, e: 'x' }; fixProject(); const bad = JSON.stringify(state.iris); delete state.iris; const k = KITS.map(q => q.id).filter(q => q !== 'free'); return { kept, bad, some: k.filter(q => breathOf({ id: q })).length, all: k.length, free: !!breathOf({ id: 'free' }) }; });
  assert.equal(r.kept, '{"n":6,"e":1}'); assert.ok(!/99|x/.test(r.bad || ''), r.bad); assert.ok(r.some < 6, JSON.stringify(r));
});

const HDR = () => { // a small place all round: dim, with a bright window to one side
  const w = 128, h = 64, head = Buffer.from('#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y 64 +X 128\n'), px = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const on = x > 84 && x < 104 && y > 18 && y < 36, i = (y * w + x) * 4; px[i] = on ? 160 : 100; px[i + 1] = on ? 160 : 90; px[i + 2] = on ? 200 : 80; px[i + 3] = on ? 132 : 127; } return Buffer.concat([head, px]); };

test('HDRI: a real place lights the scene together with the lamps; an hour of the day takes it away again', async () => {
  const p = await page(); await p.evaluate(() => { document.querySelector('[data-pane="light"]:not(section)').click(); paneTab('light', 'sky'); }); await p.click('#hdriGrid [data-hd="cafe"]');
  await p.waitForFunction(() => hdriOf() && hdriPic(hdriOf())); const r = await p.evaluate(async () => { const s = cur(), P = { x: 0, y: 1.4, z: 0 }, n = { x: 0, y: 0, z: -1 }, e = () => { const v = [].concat(irr(lightCtx(s), P, n, null)); return v.reduce((a, b) => a + b) / v.length; }; state.set.lights = s.lights = []; const env = e(); state.set.lights = s.lights = [{ id: 'L1', fx: 'cob300', x: 0, y: 1.4, z: -3, pan: 0, tilt: 0, mod: 'open', dim: 0.05 }]; const both = e(); state.set.lights = []; s.lights = []; s.wb = 2850; fitExposure(s, 0);
    const k = document.createElement('canvas'); k.width = 320; k.height = 180; const x = k.getContext('2d', { willReadFrequently: true }), pic = () => { renderShot(x, 320, 180, s, { labels: false, lit: true, slot: 'chk' }); return x.getImageData(0, 0, 320, 180).data.slice(); }, a = pic(); state.set.hdri.rot = 90; const b = pic(); let d = 0, m = 0; for (let i = 0; i < a.length; i += 4) { d += Math.abs(a[i] - b[i]); m += a[i]; } fixProject(); return { env, both, turned: d * 4 / a.length, mean: m * 4 / a.length, sun: state.set.sun.on, kept: { ...state.set.hdri }, words: document.querySelector('#todSum').textContent }; });
  assert.ok(r.env > 0 && r.both > r.env * 1.1, JSON.stringify(r)); assert.ok(r.turned > 10 && r.mean > 40, JSON.stringify(r)); assert.equal(r.sun, false); assert.deepEqual(r.kept, { k: 'cafe', rot: 90, ev: 0 }); assert.match(r.words, /HDRI/);
  await p.locator('#hdriEv').fill('1'); assert.equal(await p.evaluate(() => state.set.hdri.ev), 1);
  await p.click('#todSeg [data-tod="noon"]'); assert.deepEqual(await p.evaluate(() => [!!state.set.hdri, state.set.sun.on]), [false, true]);
  await p.evaluate(() => undo()); assert.equal(await p.evaluate(() => state.set.hdri && state.set.hdri.k), 'cafe');
});

test('HDRI: one\'s own .hdr file is measured, stays on the device after a reload, and can be thrown away; another file is refused', async () => {
  const p = await page(); await p.setInputFiles('#hdriFile', { name: '내 거실.hdr', mimeType: 'application/octet-stream', buffer: HDR() }); await p.waitForFunction(() => state.set.hdri && /^own/.test(state.set.hdri.k));
  const id = await p.evaluate(() => state.set.hdri.k), m = await p.evaluate(() => { const H = hdriOf(); return { name: H.name, az: hdriMine.get(state.set.hdri.k).az, E: hdriMine.get(state.set.hdri.k).E }; }); assert.equal(m.name, '내 거실'); assert.ok(m.az > 60 && m.az < 115, `the window is at the right: ${JSON.stringify(m)}`);
  await p.setInputFiles('#hdriFile', { name: 'x.hdr', mimeType: 'application/octet-stream', buffer: Buffer.from('nothing') }); await p.waitForFunction(() => /읽을 수 없는/.test(document.body.textContent)); assert.equal(await p.evaluate(() => state.set.hdri.k), id);
  await p.waitForTimeout(900); await p.reload(); await p.waitForFunction(id => hdriMine.has(id), id);
  await p.evaluate(id => hdriDrop(id), id); await p.reload(); await p.waitForTimeout(1200); assert.equal(await p.evaluate(id => hdriMine.has(id), id), false);
});

test('two qualities: the switch is in the picture\'s menu, is kept, and changes the live picture only', async () => {
  const { b, p } = await open({ viewport: { width: 1440, height: 900 } }); try { await blank(p, true); assert.equal(await p.evaluate(() => QUAL.hi), true); const pic = () => p.evaluate(() => { drawMonitor(); const a = gl.rts.shotmon.width, k = document.createElement('canvas'); k.width = 320; k.height = 180; renderShot(k.getContext('2d'), 320, 180, cur(), { lit: true, slot: 'chk' }); return [a, gl.rts.shotchk.width, SKY.dirs]; }); const hi = await pic();
    await p.evaluate(() => guideMenu(true)); await p.click('#guideMenu [data-gqual="0"]'); assert.equal(await p.evaluate(() => QUAL.hi), false); const lo = await pic(); assert.ok(lo[0] < hi[0] * 0.8 && lo[1] === hi[1] && lo[2] < hi[2], JSON.stringify([hi, lo]));
    await p.reload(); await p.waitForTimeout(800); assert.equal(await p.evaluate(() => QUAL.hi), false); } finally { await b.close(); }
  const q = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }); try { assert.equal(await q.p.evaluate(() => QUAL.hi), false, 'a phone starts with the quick one'); await blank(q.p, true); await q.p.evaluate(() => setMode('mon')); await q.p.waitForTimeout(500); await q.p.evaluate(() => document.querySelector('#gShow').click()); const m = await q.p.locator('#guideMenu').boundingBox(); assert.ok(m.x >= 0 && m.x + m.width <= 390, JSON.stringify(m)); } finally { await q.b.close(); }
});
