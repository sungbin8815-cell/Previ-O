// Looks into the pictures of the app: window.T in the page renders a shot small and reads its pixels.
exports.pic = p => p.evaluate(() => { window.T = {
  wait: ms => new Promise(r => setTimeout(r, ms)),
  // the sky and the ground of a scene are fetched the first time it is drawn, and the former ones stay until then: wait for them, however slow the machine
  async scenery() { for (const end = performance.now() + 60000; ;) { T.shot(); if (envA && ![...Object.values(envA.sky), ...Object.values(envA.ground)].some(P => P.busy)) return; if (performance.now() > end) throw new Error('the scenery did not arrive'); await T.wait(50); } },
  shot(s, W = 320, H = 180) { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); renderShot(x, W, H, s || cur(), { labels: false, lit: true, slot: 'thumb' }); return x.getImageData(0, 0, W, H); },
  // always at its full size: two redraws close together are taken for a movement, which a slow machine draws coarser
  world(W = 320, H = 200) { clearTimeout(PACE.rest); Object.assign(PACE, { k: 1, gaps: [], last: -1e9, end: -1e9, rough: false }); renderWorld(); flushWorld(); const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(document.querySelector('#world'), 0, 0, W, H); return x.getImageData(0, 0, W, H); },
  // the mean colour of a part of a picture, its corners in fractions of the width and the height
  mean(d, a = 0, b = 0, c = 1, e = 1) { const m = [0, 0, 0]; let n = 0; for (let y = Math.floor(b * d.height); y < e * d.height; y++) for (let x = Math.floor(a * d.width); x < c * d.width; x++) { const i = (y * d.width + x) * 4; for (let k = 0; k < 3; k++) m[k] += d.data[i + k]; n++; } return m.map(v => v / n); },
  lum(...a) { const m = T.mean(...a); return 0.3 * m[0] + 0.59 * m[1] + 0.11 * m[2]; },
  // how many pixels differ by more than 3 levels
  diff(a, b) { let n = 0; for (let i = 0; i < a.data.length; i += 4) if (Math.max(Math.abs(a.data[i] - b.data[i]), Math.abs(a.data[i + 1] - b.data[i + 1]), Math.abs(a.data[i + 2] - b.data[i + 2])) > 3) n++; return n; },
  // a plain shot for a check: the camera looks from one point at another
  look(from, to, f = 24) { const s = cur(); Object.assign(s.cam, from, { roll: 0 }); const a = lookAngles(s.cam, to); s.cam.pan = a.pan; s.cam.tilt = a.tilt; s.f = f; s.focus = 'M'; s.fd = 3; s.N = 8; return s; } }; });
