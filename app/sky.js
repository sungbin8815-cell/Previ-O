/* Light inside a set that was built piece by piece. As soon as something covers it (a ceiling, a roof) the sky reaches its inside only by what is open, and
   what the lamps throw on its walls comes back from them. The sky's part is found with rays from a grid of points and spread over a fine map of the floor plan
   that no wall lets light through; the lamps' part from how much surface shuts them in. The picture (3D) and the meter (irr) read the same map.
   A ready-made room is reckoned as the walls, floor and ceiling it would be taken apart into (roomShell), and a set with nothing over it stands under the open sky as before.
   Loaded after build.js and before main.js; the scripts share their globals, and this file only declares things at load. */

const SKY = { dirs: 160, pass: 4, glass: 0.58, sun: 0.72, ground: 0.2, open: [0.6, 0, 0.4, 0], margin: 2.5, tex: 256, cells: 640, regions: 3 };
// glass: what a pane lets through of the sky's light, with its frame and the dust on it · sun: the same for the sun's rays, whose frame throws a shadow of its own (0.8 × 0.9) · ground: what the ground outside hands back · open: the light under a free sky, E(n) = 0.6 + 0.4 n.y of what falls on level ground
/* How a sky lights what does not lie level, from the same photographs that are shown (their full range, the sun's disc left out): [height of the sun, share of the level's light on an upright face, taken all round, how much more of it toward the sun (and less away from it)],
   red, green and blue. An overcast sky, and one without a photograph of its own, is even: .5 all round. E(n) = .1 − .1 n.y (the ground's own) + m + n.y / 2 + (.5 − m) n.y² + d (n · sun) */
const SKY_LEAN = { clear: [[1, [1.06, 0.83, 0.67], [0.60, 0.32, 0.20]], [6, [1.21, 0.99, 0.74], [0.95, 0.55, 0.21]], [18, [1.00, 0.89, 0.73], [0.84, 0.65, 0.42]], [50, [0.69, 0.65, 0.60], [0.34, 0.30, 0.25]]],
  partly: [[8, [0.68, 0.62, 0.56], [0.37, 0.24, 0.12]], [48, [0.49, 0.49, 0.49], [0.19, 0.20, 0.20]]], dusk: [-4, [0.86, 0.65, 0.56], [0.55, 0.26, 0.16]], duskc: [-4, [0.60, 0.53, 0.46], [0.31, 0.22, 0.12]] };
function skyLean(L) { const v = L.env, s = L.sunDir || (v.az === undefined ? null : dirFrom(v.az, 0)), up = L.sunDir && v.sun > 0, el = up ? Math.asin(clamp(L.sunDir.y, -1, 1)) / DEG : v.el, dusk = !up && s && el > -8 && v.wx !== 'overcast'; if (!s || !(v.sky > 0) || !(up || dusk)) return null;
  const T = dusk ? [v.wx === 'partly' ? SKY_LEAN.duskc : SKY_LEAN.dusk] : v.wx === 'partly' ? SKY_LEAN.partly : SKY_LEAN.clear, j = T.findIndex(q => q[0] > el), a = T[j < 0 ? T.length - 1 : Math.max(0, j - 1)], b = T[j < 0 ? T.length - 1 : j], t = a === b ? 0 : (el - a[0]) / (b[0] - a[0]), h = Math.hypot(s.x, s.z) || 1;
  const O = { m: [0, 1, 2].map(i => a[1][i] + (b[1][i] - a[1][i]) * t), d: [0, 1, 2].map(i => a[2][i] + (b[2][i] - a[2][i]) * t), x: s.x / h, z: s.z / h }; return O; }
// light of the free sky on a face, per channel, in parts of what falls on level ground
function skyFree(L, n) { const O = L.lean; if (!O) { const v = 0.6 + 0.4 * n.y; return [v, v, v]; } const k = n.x * O.x + n.z * O.z; return O.m.map((m, i) => Math.max(0.02, 0.1 - 0.1 * n.y + m + 0.5 * n.y + (0.5 - m) * n.y * n.y + O.d[i] * k)); }
// what the windows let in of it against an even sky: by the way each of them looks
function skyWindows(L, F) { if (!L.lean || !F) return [1, 1, 1]; let A = 0; const t = [0, 0, 0]; for (const h of F.holes) { if (!h.inn || !(h.see > 0)) continue; const a = h.q.w * h.q.h * h.see, E = skyFree(L, { x: -h.inn * h.f.x, y: 0, z: -h.inn * h.f.z }); A += a; for (let i = 0; i < 3; i++) t[i] += a * E[i]; } return A > 0 ? t.map(v => v / A / 0.6) : [1, 1, 1]; }
let skyF = null, skyBusy = false, skyT = 0; // the last map · someone is dragging · a redraw that waits for them to let go
const skyCover = p => p.type === 'ceil' || p.type === 'roof', skySolid = p => !!(PROPS[p.type].free || PROPS[p.type].wall || WALLED[p.type]);

// light on a surface that faces n, from [all round, and its lean along x, y, z]. Even light falls off in a straight line; light from one side is taken as a round window of the size that leans as much, which stops where the surface turns away from it
function skyE(c, i, nx, ny, nz) { const a = c[i], x = c[i + 1], y = c[i + 2], z = c[i + 3], lin = Math.max(0, a + x * nx + y * ny + z * nz), b = Math.sqrt(x * x + y * y + z * z), r = a > 1e-9 ? Math.min(1, b / (2 * a)) : 0; if (r <= 0.5) return lin;
  const q = (x * nx + y * ny + z * nz) / b, s = Math.max(0.05, 2 * Math.sqrt(r * (1 - r))), t = 2 * r - 1; return lin * (1 - t) + 2 * b * (q >= s ? q : q <= -s ? 0 : (q + s) * (q + s) / (4 * s)) * t; }
// the two parts of the map at a square: what comes straight in, and what the surfaces hand on
const skyEE = (M, i, nx, ny, nz) => skyE(M.c, i, nx, ny, nz) + skyE(M.b, i, nx, ny, nz);

// the map for the set as it stands; null when nothing covers it. While something is dragged a slow one waits until it is let go
function skyField() {
  if (!state.set) return null; if (state.set.room) return skyRoomField(); const S = inHand(skySolid); if (!S.some(skyCover)) return null;
  return skyKept(JSON.stringify(S.map(p => [p.type, p.x, p.z, p.y, p.yaw, p.sx, p.sd, p.sh, p.fin, p.finB, p.mat, p.form, p.open, p.ww, p.wh, p.dw, p.dh, p.sill])), () => skyMake(S)); }
function skyKept(key, make) { if (skyF && skyF.key === key) return skyF; if (skyF && skyBusy && skyF.ms > 14) { skyF.late = true; return skyF; }
  const t = performance.now(), F = make(); F.key = key; F.ms = performance.now() - t; return skyF = F; }
function skyRoomField() { const set = state.set, S = inHand(skySolid); return skyKept('room' + JSON.stringify([set.room, S.map(p => { const { id, ...o } = p; return o; })]), () => { const props = roomShell(S.map(p => ({ ...p }))); try { state.set = { ...set, room: null, props }; return skyMake(props.filter(skySolid)); } finally { state.set = set; } }); }
// a finger or the mouse is down: called by main.js
function skyHold(on) { skyBusy = on; if (!on && skyF && skyF.late) { clearTimeout(skyT); skyT = setTimeout(() => renderAll(), 0); } }

function skyMake(S) {
  /* the plan, cut into small squares: what covers each, which are wall */
  const covers = S.filter(skyCover), cb = covers.flatMap(footprint), xs = cb.map(q => q.x), zs = cb.map(q => q.z), G = SKY.margin;
  const x0 = Math.min(...xs) - G, z0 = Math.min(...zs) - G, W = Math.max(...xs) + G - x0, D = Math.max(...zs) + G - z0, a = Math.max(0.05, Math.max(W, D) / SKY.tex), nx = Math.ceil(W / a), nz = Math.ceil(D / a), N = nx * nz;
  const walls = S.filter(p => p.type === 'wall' || p.type === 'flat' || (WALLED[p.type] && !hostOf(p))), base = walls.length ? Math.min(...walls.map(yOf)) : 0;
  const at = (x, z) => { const i = Math.floor((x - x0) / a), j = Math.floor((z - z0) / a); return i < 0 || j < 0 || i >= nx || j >= nz ? -1 : j * nx + i; };
  // every square whose middle lies in a turned rectangle, with where it lies in it
  const fill = (cx, cz, yaw, hx, hz, f) => { const c = Math.cos(yaw * DEG), s = Math.sin(yaw * DEG), ex = Math.abs(hx * c) + Math.abs(hz * s), ez = Math.abs(hx * s) + Math.abs(hz * c);
    for (let j = Math.max(0, Math.floor((cz - ez - z0) / a)); j <= Math.min(nz - 1, (cz + ez - z0) / a); j++) for (let i = Math.max(0, Math.floor((cx - ex - x0) / a)); i <= Math.min(nx - 1, (cx + ex - x0) / a); i++) {
      const dx = x0 + (i + 0.5) * a - cx, dz = z0 + (j + 0.5) * a - cz, u = dx * c - dz * s, v = dx * s + dz * c; if (Math.abs(u) <= hx && Math.abs(v) <= hz) f(j * nx + i, u, v); } };
  const top = new Float32Array(N), wall = new Int16Array(N), side = new Int8Array(N); // how high its cover is (0: none) · the wall that stands on it + 1 · which half of that wall
  for (const p of covers) { const d = propDims(p), y = yOf(p); fill(p.x, p.z, p.yaw || 0, d.w / 2, d.d / 2, (i, u, v) => { const h = p.type === 'ceil' ? d.h * 0.5 : p.form === 'shed' ? d.h * clamp((d.d / 2 - v) / d.d, 0, 1) : d.h * clamp(1 - Math.abs(v) / (d.d / 2), 0, 1); top[i] = Math.max(top[i], y + h + (p.type === 'roof' ? 0.05 : 0)); }); }
  walls.forEach((p, k) => { const d = propDims(p), ht = Math.max(d.d / 2, a * 0.72); fill(p.x, p.z, p.yaw || 0, d.w / 2 + 0.01, ht, (i, u, v) => { if (top[i] && yOf(p) + d.h < base + (top[i] - base) * 0.7) return; wall[i] = k + 1; side[i] = v < 0 ? -1 : 1; }); });
  /* what stands in the light's way, as boxes; a window or an open door on the outside is a pane of its own */
  const boxes = [], panes = [], add = (b, rho, pane) => { const c = Math.cos(b.yaw * DEG), s = Math.sin(b.yaw * DEG); boxes.push({ x: b.cx, y: b.cy, z: b.cz, hx: b.hx, hy: b.hy, hz: b.hz, c, s, rho, id: b.id, pane: !!pane }); };
  for (const p of S) { if (p.type === 'rail' || (p.type === 'floor' && yOf(p) < base + 0.3)) continue; for (const b of pieceBoxes(p)) add(b, clamp(lumRgb(b.rgb), 0.03, 0.9)); }
  const holes = S.filter(p => WALLED[p.type]).map(p => { const q = holeOf(p), H = hostOf(p), see = seeOf(p), F = yawFrame({ x: p.x, y: yOf(p), z: p.z }, p.yaw || 0), m = fp3(F, 0, q.y + q.h / 2, H ? H.z : 0), f = { x: Math.sin((p.yaw || 0) * DEG), z: Math.cos((p.yaw || 0) * DEG) }, cv = s => { const i = at(m.x + f.x * s * 0.4, m.z + f.z * s * 0.4); return i >= 0 && top[i] > 0; }, A = cv(1), B = cv(-1); return { p, q, see, m, f, t: H ? H.t : propDims(p).d, inn: A === B ? 0 : A ? 1 : -1 }; });
  for (const h of holes) if (h.inn && h.see > 0) { const nu = clamp(Math.ceil(h.q.w / 0.45), 1, 5), nv = clamp(Math.ceil(h.q.h / 0.45), 1, 5), glass = OPENINGS[h.p.type].see !== undefined, P = [];
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const u = ((i + 0.5) / nu - 0.5) * h.q.w; P.push([h.m.x + h.f.z * u, h.m.y + ((j + 0.5) / nv - 0.5) * h.q.h, h.m.z - h.f.x * u]); }
    panes.push({ id: h.p.id, P, dA: h.q.w * h.q.h / (nu * nv), n: [h.f.x * h.inn, h.f.z * h.inn], T: h.see * (glass ? SKY.glass : 1), see: h.see, glass, m: h.m, f: h.f, w: h.q.w, h: h.q.h }); add({ cx: h.m.x, cy: h.m.y, cz: h.m.z, hx: h.q.w / 2, hy: h.q.h / 2, hz: 0.02, yaw: h.p.yaw || 0, id: h.p.id }, 0, true); }
  // is there a box on the way from o along d (a unit vector), nearer than `far`? The panes and the boxes of one piece are left out
  const hit = (ox, oy, oz, dx, dy, dz, far, skip) => { for (const b of boxes) { if (b.pane || b.id === skip) continue; const X = ox - b.x, Y = oy - b.y, Z = oz - b.z; let lo = 1e-3, hi = far, p = Y, q = dy, h = b.hy;
      for (let k = 0; ; k++) { if (q > -1e-9 && q < 1e-9) { if (p > h || p < -h) { hi = -1; break; } } else { const u = (-h - p) / q, v = (h - p) / q; if (u < v) { if (u > lo) lo = u; if (v < hi) hi = v; } else { if (v > lo) lo = v; if (u < hi) hi = u; } if (lo > hi) break; } if (k === 2) break; if (k) { p = X * b.s + Z * b.c; q = dx * b.s + dz * b.c; h = b.hz; } else { p = X * b.c - Z * b.s; q = dx * b.c - dz * b.s; h = b.hx; } }
      if (lo <= hi) return true; } return false; };
  /* the points light is gathered at: a coarser grid, 1.2 m up. Each one reaches the squares round it that no wall cuts off */
  const g = Math.max(0.4, Math.sqrt(W * D / SKY.cells)), gx = Math.ceil(W / g), gz = Math.ceil(D / g), M = gx * gz, ok = new Uint8Array(M), own = new Int32Array(N).fill(-1), most = new Float32Array(N), sum = new Float32Array(N), lk = new Int32Array(N * 4).fill(-1), lw = new Float32Array(N * 4), O = new Float32Array(M * 3), R = Math.ceil(g / a), stamp = new Int32Array(N), Q = new Int32Array((2 * R + 1) ** 2 + 4);
  for (let j = 0; j < gz; j++) for (let i = 0; i < gx; i++) { const m = j * gx + i, x = x0 + (i + 0.5) * W / gx, z = z0 + (j + 0.5) * D / gz, s0 = at(x, z); if (s0 < 0 || wall[s0]) continue; const y = base + (top[s0] ? Math.min(1.2, (top[s0] - base) * 0.55) : 1.2);
    if (boxes.some(b => { const X = x - b.x, Z = z - b.z; return Math.abs(X * b.c - Z * b.s) < b.hx + 0.03 && Math.abs(y - b.y) < b.hy + 0.03 && Math.abs(X * b.s + Z * b.c) < b.hz + 0.03; })) continue;
    ok[m] = 1; O.set([x, y, z], m * 3); let n = 0, h = 0; Q[n++] = s0; stamp[s0] = m + 1;
    while (h < n) { const s = Q[h++], sx = s % nx, sz = (s - sx) / nx, wx = 1 - Math.abs(x0 + (sx + 0.5) * a - x) / (W / gx), wz = 1 - Math.abs(z0 + (sz + 0.5) * a - z) / (D / gz); if (wx <= 0 || wz <= 0) continue; const w = wx * wz; sum[s] += w; for (let k = s * 4; k < s * 4 + 4; k++) if (lk[k] < 0) { lk[k] = m; lw[k] = w; break; } if (w > most[s]) { most[s] = w; own[s] = m; }
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = sx + dx, Z = sz + dz, t = Z * nx + X; if (X < 0 || Z < 0 || X >= nx || Z >= nz || wall[t] || stamp[t] === m + 1 || n >= Q.length) continue; stamp[t] = m + 1; Q[n++] = t; } } }
  // squares no point reaches take after their neighbours; the inside of a wall after the side it is on, and after the covered side where only one is
  const from = new Int32Array(N); for (let i = 0; i < N; i++) from[i] = sum[i] > 1e-4 ? i : -1;
  const spread = (thru, roofed) => { let F = []; for (let i = 0; i < N; i++) if (from[i] >= 0 && (thru || !wall[i]) && (!roofed || top[i])) F.push(i); while (F.length) { const E = []; for (const s of F) { const sx = s % nx, sz = (s - sx) / nx; for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = sx + dx, Z = sz + dz, t = Z * nx + X; if (X < 0 || Z < 0 || X >= nx || Z >= nz || from[t] >= 0 || (!thru && wall[t]) || (roofed && !top[t])) continue; from[t] = from[s]; E.push(t); } } F = E; } };
  spread(false); walls.forEach((p, k) => { const d = propDims(p), ht = Math.max(d.d / 2, a * 0.72) + a * 0.8, c = Math.cos((p.yaw || 0) * DEG), s = Math.sin((p.yaw || 0) * DEG); fill(p.x, p.z, p.yaw || 0, d.w / 2 + 0.01, Math.max(d.d / 2, a * 0.72), (i, u, v) => { if (wall[i] !== k + 1) return; const look = q => at(p.x + u * c + q * ht * s, p.z - u * s + q * ht * c), A = look(1), B = look(-1), cA = A >= 0 && !wall[A] && from[A] >= 0, cB = B >= 0 && !wall[B] && from[B] >= 0; if (!cA && !cB) return; const iA = cA && top[A] > 0, iB = cB && top[B] > 0; if (top[i] && !iA && !iB) return; const pick = iA !== iB ? (iA ? A : B) : side[i] > 0 ? (cA ? A : B) : cB ? B : A; from[i] = from[pick]; }); }); spread(true, true); spread(true); // corners take after the walls that meet there
  /* rays: where each ends, and the sky it meets */
  const K = SKY.dirs, dir = new Float32Array(K * 3), w1 = 4 * Math.PI / K; for (let k = 0; k < K; k++) { const y = 1 - 2 * (k + 0.5) / K, r = Math.sqrt(1 - y * y), t = k * 2.399963229728653; dir.set([r * Math.cos(t), y, r * Math.sin(t)], k * 3); }
  const nb = boxes.length, ld = new Float32Array(nb * K * 3); boxes.forEach((b, q) => { for (let k = 0; k < K; k++) { const x = dir[k * 3], y = dir[k * 3 + 1], z = dir[k * 3 + 2], inv = v => 1 / (Math.abs(v) < 1e-7 ? (v < 0 ? -1e-7 : 1e-7) : v); ld.set([inv(x * b.c - z * b.s), inv(y), inv(x * b.s + z * b.c)], (q * K + k) * 3); } });
  const floors = S.filter(p => p.type === 'floor' && yOf(p) < base + 0.3).map(p => { const d = propDims(p); return { b: { cx: p.x, cz: p.z, cy: 0, yaw: p.yaw || 0 }, w: d.w / 2, d: d.d / 2, rho: rhoOf(bmatOf(p)) }; }).reverse(), rhoAt = (x, z) => { for (const f of floors) { const l = toBox(f.b, { x, y: 0, z }); if (Math.abs(l.x) < f.w && Math.abs(l.z) < f.d) return f.rho; } return 0.2; };
  const direct = new Float32Array(M * 4), hc = new Int32Array(M * K).fill(-1), hn = new Float32Array(M * K * 3), hr = new Float32Array(M * K), hd = new Float32Array(M * K), tn = new Float32Array(K), hb = new Int16Array(K), ha = new Int8Array(K);
  const put = (C, m, L, w, x, y, z) => { const i = m * 4, v = L * w; C[i] += v / 4; C[i + 1] += v * x / 2; C[i + 2] += v * y / 2; C[i + 3] += v * z / 2; };
  for (let m = 0; m < M; m++) { if (!ok[m]) continue; const ox = O[m * 3], oy = O[m * 3 + 1], oz = O[m * 3 + 2];
    for (let k = 0; k < K; k++) { const dy = dir[k * 3 + 1]; tn[k] = dy < 0 ? (base - oy) / dy : 1e9; hb[k] = dy < 0 ? -1 : -2; }
    for (let q = 0; q < nb; q++) { const b = boxes[q], X = ox - b.x, Y = oy - b.y, Z = oz - b.z, px = X * b.c - Z * b.s, pz = X * b.s + Z * b.c; let e = q * K * 3;
      for (let k = 0; k < K; k++, e += 3) { const ix = ld[e], iy = ld[e + 1], iz = ld[e + 2], ax = (ix > 0 ? -b.hx - px : b.hx - px) * ix, ay = (iy > 0 ? -b.hy - Y : b.hy - Y) * iy, az = (iz > 0 ? -b.hz - pz : b.hz - pz) * iz; let lo = ax, c = 0; if (ay > lo) { lo = ay; c = 1; } if (az > lo) { lo = az; c = 2; } if (lo <= 1e-4 || lo >= tn[k]) continue;
        if (lo > (ix > 0 ? b.hx - px : -b.hx - px) * ix || lo > (iy > 0 ? b.hy - Y : -b.hy - Y) * iy || lo > (iz > 0 ? b.hz - pz : -b.hz - pz) * iz) continue; tn[k] = lo; hb[k] = q; ha[k] = c; } }
    for (let k = 0; k < K; k++) { const dx = dir[k * 3], dy = dir[k * 3 + 1], dz = dir[k * 3 + 2]; if (hb[k] === -2) { put(direct, m, 1 / Math.PI, w1, dx, dy, dz); continue; } const b = hb[k] < 0 ? null : boxes[hb[k]]; if (b && b.pane) continue;
      const t = tn[k], hx = ox + dx * t, hz = oz + dz * t; let X = 0, Y = 1, Z = 0; if (b) { if (ha[k] === 1) Y = dy > 0 ? -1 : 1; else { Y = 0; const l = ha[k] ? [b.s, b.c] : [b.c, -b.s], sg = dx * l[0] + dz * l[1] > 0 ? -1 : 1; X = l[0] * sg; Z = l[1] * sg; } }
      const s = at(hx + X * g * 0.6, hz + Z * g * 0.6), r = m * K + k, cell = s < 0 || from[s] < 0 ? -1 : own[from[s]]; hd[r] = t; hr[r] = b ? b.rho : rhoAt(hx, hz); hn[r * 3] = X; hn[r * 3 + 1] = Y; hn[r * 3 + 2] = Z; hc[r] = cell; if (cell < 0) put(direct, m, hr[r] * (0.6 + 0.4 * Y) / Math.PI, w1, dx, dy, dz); } }
  // a pane sends in the sky, or the ground outside, from every part of it that a point can see
  for (const q of panes) for (const p of q.P) { const ground = 0.2 / Math.PI; for (let m = 0; m < M; m++) { if (!ok[m]) continue; const dx = p[0] - O[m * 3], dy = p[1] - O[m * 3 + 1], dz = p[2] - O[m * 3 + 2], n = -(dx * q.n[0] + dz * q.n[1]); if (n < 0.02) continue; const d = Math.sqrt(dx * dx + dy * dy + dz * dz), ux = dx / d, uy = dy / d, uz = dz / d, w = q.dA * (n / d) / (d * d + q.dA / Math.PI); if (w < 2e-5 || hit(O[m * 3], O[m * 3 + 1], O[m * 3 + 2], ux, uy, uz, d - 0.01, q.id)) continue;
      const L = hit(p[0], p[1], p[2], ux, uy, uz, 14, q.id) ? 0.15 / Math.PI : uy > 0 ? 1 / Math.PI : ground; put(direct, m, L * q.T, w, ux, uy, uz); } }
  /* what the surfaces hand on, a few times over */
  const handOn = D => { let B = new Float32Array(M * 4); for (let t = 0; t < SKY.pass; t++) { const E = new Float32Array(M * 4); for (let m = 0; m < M; m++) { if (!ok[m]) continue; for (let k = 0; k < K; k++) { const r = m * K + k, c = hc[r] * 4; if (c < 0 || !hr[r]) continue; const x = hn[r * 3], y = hn[r * 3 + 1], z = hn[r * 3 + 2], v = hr[r] * (skyE(D, c, x, y, z) + skyE(B, c, x, y, z)) / Math.PI; if (v > 0) put(E, m, v, w1, dir[k * 3], dir[k * 3 + 1], dir[k * 3 + 2]); } } B = E; } return B; };
  /* spread over the plan. Outside, the map gives way to the open sky towards its edge */
  const layOut = (C, open) => { const c = new Float32Array(N * 4), Z = new Float32Array(4); for (let i = 0; i < N; i++) { const s = from[i]; if (s < 0 || !(sum[s] > 0)) { c.set(open, i * 4); continue; } Z.fill(0); for (let k = 0; k < 4; k++) { const m = lk[s * 4 + k]; if (m < 0) break; for (let q = 0; q < 4; q++) Z[q] += C[m * 4 + q] * lw[s * 4 + k]; }
    const x = i % nx, z = (i - x) / nx, e = Math.min(x, z, nx - 1 - x, nz - 1 - z) * a / (G * 0.6), t = top[i] || e >= 1 ? 1 : e * e * (3 - 2 * e); for (let q = 0; q < 4; q++) c[i * 4 + q] = open[q] + (Z[q] / sum[s] - open[q]) * t; } return c; };
  const c = layOut(direct, SKY.open), b = layOut(handOn(direct), [0, 0, 0, 0]);
  const F = { x0, z0, a, nx, nz, W, D, base, c, b, top, wall, from, at, covers, holes, panes, v: ++skyMake.n }; F.rooms = skyRooms(F, walls, holes);
  for (const R of F.rooms) if (R) { let n = 0, v = 0; for (let i = 0; i < N; i += 3) if (F.lab[i] === R.id) { n++; v += c[i * 4] + b[i * 4]; } R.sky = n ? v / n : 0; } // how much of the sky's light is in it on the whole
  /* the sun's light that comes back from what it falls on, for a sun of 1 lux square to its rays: the patches it throws in through the panes, the sunlit ground seen through them, and what it reaches past walls and covers */
  F.sunBack = L => { const D = new Float32Array(M * 4), G = SKY.ground * L.y, inn = []; for (let m = 0; m < M; m++) if (ok[m]) inn.push(m);
    const shut = (x, y, z) => { if (hit(x, y, z, L.x, L.y, L.z, 60)) return true; for (const q of panes) { const k = L.x * q.f.x + L.z * q.f.z; if (Math.abs(k) < 1e-6) continue; const t = ((q.m.x - x) * q.f.x + (q.m.z - z) * q.f.z) / k; if (t > 0 && Math.abs(y + L.y * t - q.m.y) < q.h / 2 && Math.abs((x + L.x * t - q.m.x) * q.f.z - (z + L.z * t - q.m.z) * q.f.x) < q.w / 2) return true; } return false; };
    for (const m of inn) for (let k = 0; k < K; k++) { const r = m * K + k, cs = hn[r * 3] * L.x + hn[r * 3 + 1] * L.y + hn[r * 3 + 2] * L.z; if (!(hr[r] > 0) || cs <= 0) continue; const t = hd[r], x = O[m * 3] + dir[k * 3] * t + hn[r * 3] * 0.02, y = O[m * 3 + 1] + dir[k * 3 + 1] * t + hn[r * 3 + 1] * 0.02, z = O[m * 3 + 2] + dir[k * 3 + 2] * t + hn[r * 3 + 2] * 0.02; if (!shut(x, y, z)) put(D, m, hr[r] * cs / Math.PI, w1, dir[k * 3], dir[k * 3 + 1], dir[k * 3 + 2]); }
    let thru = 0, all = 0; for (const q of panes) {
      if (G > 0) for (const p of q.P) for (const m of inn) { const dx = p[0] - O[m * 3], dy = p[1] - O[m * 3 + 1], dz = p[2] - O[m * 3 + 2], n = -(dx * q.n[0] + dz * q.n[1]); if (n < 0.02 || dy >= 0) continue; const d = Math.sqrt(dx * dx + dy * dy + dz * dz), ux = dx / d, uy = dy / d, uz = dz / d, w = q.dA * (n / d) / (d * d + q.dA / Math.PI); if (w < 2e-5 || hit(O[m * 3], O[m * 3 + 1], O[m * 3 + 2], ux, uy, uz, d - 0.01, q.id) || hit(p[0], p[1], p[2], ux, uy, uz, 14, q.id)) continue; put(D, m, G / Math.PI * q.T, w, ux, uy, uz); }
      const cs = -(L.x * q.n[0] + L.z * q.n[1]); if (cs <= 0.01) continue; const T = q.see * (q.glass ? SKY.sun : 1), nu = clamp(Math.ceil(q.w / 0.2), 2, 14), nv = clamp(Math.ceil(q.h / 0.2), 2, 14), A = q.w * q.h / (nu * nv) * cs;
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const u = ((i + 0.5) / nu - 0.5) * q.w, px = q.m.x + q.f.z * u, py = q.m.y + ((j + 0.5) / nv - 0.5) * q.h, pz = q.m.z - q.f.x * u; if (hit(px, py, pz, L.x, L.y, L.z, 60, q.id)) continue; thru += A * T; all += A * q.see;
        // where this ray lands
        let far = L.y > 1e-3 ? (py - base) / L.y : 60, nx = 0, ny = 1, nz = 0, b = null; for (const e of boxes) { if (e.pane || e.id === q.id) continue; const X = px - e.x, Y = py - e.y, Z = pz - e.z, o = [X * e.c - Z * e.s, Y, X * e.s + Z * e.c], v = [-(L.x * e.c - L.z * e.s), -L.y, -(L.x * e.s + L.z * e.c)], h = [e.hx, e.hy, e.hz]; let lo = -1e9, hi = far, ax = 0;
          for (let k = 0; k < 3 && lo <= hi; k++) { if (Math.abs(v[k]) < 1e-9) { if (Math.abs(o[k]) > h[k]) hi = -1e9; continue; } const t0 = (-Math.sign(v[k]) * h[k] - o[k]) / v[k], t1 = (Math.sign(v[k]) * h[k] - o[k]) / v[k]; if (t0 > lo) { lo = t0; ax = k; } if (t1 < hi) hi = t1; }
          if (lo > 0.02 && lo <= hi && lo < far) { far = lo; b = e; const g = -Math.sign(v[ax]); if (ax === 1) { nx = nz = 0; ny = g; } else { ny = 0; nx = (ax ? e.s : e.c) * g; nz = (ax ? e.c : -e.s) * g; } } }
        const x = px - L.x * far, y = py - L.y * far, z = pz - L.z * far, on = nx * L.x + ny * L.y + nz * L.z, at0 = at(x + nx * 0.1, z + nz * 0.1); if (on <= 0 || at0 < 0 || !top[at0]) continue; const flux = A * T * (b ? b.rho : rhoAt(x, z)) / Math.PI, near = A / on / Math.PI;
        for (const m of inn) { const dx = x - O[m * 3], dy = y - O[m * 3 + 1], dz = z - O[m * 3 + 2], n = -(dx * nx + dy * ny + dz * nz); if (n <= 0) continue; const d2 = dx * dx + dy * dy + dz * dz, d = Math.sqrt(d2), w = n / d / (d2 + near); if (flux * w < 1e-7 || hit(O[m * 3], O[m * 3 + 1], O[m * 3 + 2], dx / d, dy / d, dz / d, d - 0.03)) continue; put(D, m, flux, w, dx / d, dy / d, dz / d); } } }
    const c = layOut(D, [G / 2, 0, -G / 2, 0]), b = layOut(handOn(D), [0, 0, 0, 0]), sky = F.rooms.map(R => { if (!R) return 0; let n = 0, v = 0; for (let i = 0; i < N; i += 3) if (F.lab[i] === R.id) { n++; v += c[i * 4] + b[i * 4]; } return n ? v / n : 0; });
    return { c, b, rooms: sky, pane: all > 0 ? thru / all : panes.some(q => q.glass) ? SKY.sun : 1 }; };
  return F; }
skyMake.n = 0;
// the same for the sun where it stands now, kept until it or the set moves
function skySun(F, L) { const key = [L.x, L.y, L.z].map(v => v.toFixed(3)).join(); if (!F.S || F.S.key !== key) { const old = F.S; F.S = { ...F.sunBack(L), key, v: (old ? old.v : 0) + 1 }; } return F.S; }

// the covered spaces walls keep apart, each with how much surface shuts it in and how much of the light that surface hands back: { area, all, rho, open, h, x, z }
function skyRooms(F, walls, holes) { const { nx, nz, a, top, wall, at, base } = F, N = nx * nz, lab = F.lab = new Uint8Array(N), out = [null];
  for (let i = 0; i < N; i++) { if (lab[i] || !top[i] || wall[i]) continue; const id = out.length; if (id > 250) break; const q = [i]; lab[i] = id; let edge = 0, h = 0, sx = 0, sz = 0; for (let k = 0; k < q.length; k++) { const s = q[k], x = s % nx, z = (s - x) / nx; h += top[s] - base; sx += x; sz += z;
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Z = z + dz, t = Z * nx + X; if (X < 0 || Z < 0 || X >= nx || Z >= nz) continue; if (wall[t]) continue; if (!top[t]) { edge++; continue; } if (!lab[t]) { lab[t] = id; q.push(t); } } }
    out.push({ id, area: q.length * a * a, h: h / q.length, x: F.x0 + (sx / q.length + 0.5) * a, z: F.z0 + (sz / q.length + 0.5) * a, free: edge * a, walls: 0, sum: 0, open: 0, wins: 0, fins: {}, fin: 'white' }); }
  // walls, side by side: what is behind them does not matter, only what they face
  walls.forEach(p => { const d = propDims(p), c = Math.cos((p.yaw || 0) * DEG), s = Math.sin((p.yaw || 0) * DEG), ht = Math.max(d.d / 2, a * 0.72) + a * 0.8, n = Math.max(1, Math.round(d.w / 0.1)); for (const g of [1, -1]) { const rho = rhoOf(surfOf(g < 0 && p.finB || p.fin, true) || FINISH.white); for (let k = 0; k < n; k++) { const u = ((k + 0.5) / n - 0.5) * d.w, i = at(p.x + u * c + g * ht * s, p.z - u * s + g * ht * c), R = i >= 0 && out[lab[i]]; if (!R) continue; const H = Math.max(0, top[i] - base), h = Math.min(H, d.h), L = d.w / n; R.walls += L * H; R.sum += L * h * rho; R.open += L * (H - h); const fk = (g < 0 && p.finB) || p.fin || 'white'; R.fins[fk] = (R.fins[fk] || 0) + L; } } });
  for (const h of holes) if (h.see > 0) for (const g of [1, -1]) { const i = at(h.m.x + h.f.x * g * 0.4, h.m.z + h.f.z * g * 0.4), R = i >= 0 && out[lab[i]]; if (!R) continue; const A = h.q.w * h.q.h * Math.min(1, h.see); R.sum -= A * 0.5; R.open += A; if (OPENINGS[h.p.type].sill !== undefined) R.wins++; }
  for (const R of out) if (R) { for (const k in R.fins) if (R.fins[k] > (R.fins[R.fin] || 0)) R.fin = k; const side = R.free * R.h * 0.8, fl = skyRho(R, F); R.open += side; R.all = 2 * R.area + R.walls + side; R.rho = clamp((Math.max(0, R.sum) + R.area * (fl.floor + fl.ceil)) / R.all, 0, 0.92); }
  return out; }
function skyRho(R, F) { let n = 0, f = 0, c = 0; const fl = state.set.props.filter(p => p.type === 'floor'), pick = (L, x, z) => { let v = null; for (const p of L) { const d = propDims(p), l = toBox({ cx: p.x, cz: p.z, cy: 0, yaw: p.yaw || 0 }, { x, y: 0, z }); if (Math.abs(l.x) < d.w / 2 && Math.abs(l.z) < d.d / 2) v = p; } return v; };
  for (let i = 0; i < F.lab.length; i += 37) { if (F.lab[i] !== R.id) continue; const x = F.x0 + (i % F.nx + 0.5) * F.a, z = F.z0 + (Math.floor(i / F.nx) + 0.5) * F.a, p = pick(fl, x, z), q = pick(F.covers, x, z); n++; f += p ? rhoOf(bmatOf(p)) : 0.2; c += q ? rhoOf(q.type === 'roof' ? BMATS.white : bmatOf(q)) : 0.8; } return n ? { floor: f / n, ceil: c / n } : { floor: 0.3, ceil: 0.8 }; }

// the square a point stands on, given what it faces; −1 where the open sky counts (beside the map, or above the cover)
function skyIdx(F, P, n) { const i = F.at(P.x + (n ? n.x : 0) * F.a, P.z + (n ? n.z : 0) * F.a); return i < 0 || (F.top[i] && P.y > F.top[i]) ? -1 : i; }
// where a person stands: { i: the square, R: the covered space (null: the open), k: how much of the open sky's light is about them, shut: indoors, as good as in a room }
function skyIns(F, P) { const i = skyIdx(F, P), R = i < 0 ? null : skyRoomAt(F, P), k = i < 0 ? SKY.open[0] : F.c[i * 4] + F.b[i * 4]; return { i, R, k, shut: !!R && k < 0.1 }; }
// is the person in focus indoors: in a ready-made room, or in a set of one's own that shuts out the sky
function indoors(s) { if (state.set.room) return true; const F = skyField(), sb = F && (s[afKey(s)] || s.A); return !!F && skyIns(F, { x: sb.x, y: footY(sb) + 1.2, z: sb.z }).shut; }
const skyRoomAt = (F, P) => { const i = skyIdx(F, P); if (i < 0) return null; return F.rooms[F.lab[i]] || F.rooms[F.lab[F.from[i]]] || null; };
// the lamps' bounce in the covered spaces that hold the brightest of them: E = Φ·ρ / (A·(1 − ρ)), and how it fades out through an open side
function skyLamps(F, lights) { const T = new Map(); for (const x of lights) { const R = skyRoomAt(F, x.P); if (!R || !(x.flux > 0)) continue; const k = R.rho / (R.all * (1 - R.rho)), e = T.get(R.id) || T.set(R.id, [0, 0, 0]).get(R.id); for (let i = 0; i < 3; i++) e[i] += x.flux * k * x.col[i]; }
  const L = [...T].sort((p, q) => lumRgb(q[1]) - lumRgb(p[1])).slice(0, SKY.regions); if (!L.length) return null; const ids = L.map(q => q[0]).join(); if (F.ids !== ids) { F.ids = ids; F.wv = (F.wv || 0) + 1; F.w = L.map(q => skySpill(F, q[0])); } return L.map(q => q[1]); }
// 1 inside a space, fading over about a metre where it is open to the outside
function skySpill(F, id) { const { nx, nz, a, lab, wall, top, from } = F, N = nx * nz, w = new Float32Array(N), step = Math.exp(-a / 0.9); let q = []; for (let i = 0; i < N; i++) if (lab[i] === id) { w[i] = 1; q.push(i); }
  for (let v = 1; q.length && v > 0.02; v *= step) { const e = []; for (const s of q) { const x = s % nx, z = (s - x) / nx; for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Z = z + dz, t = Z * nx + X; if (X < 0 || Z < 0 || X >= nx || Z >= nz || w[t] || wall[t] || lab[t]) continue; w[t] = v * step; e.push(t); } } q = e; }
  for (let i = 0; i < N; i++) if (wall[i] && from[i] >= 0) w[i] = w[from[i]]; return w; }
// sky and bounce at a point: { k: share of the open sky, w: the squares' weights } · null under the open sky
function skyAt(L, P, n) { const F = L.F; if (!F) return null; const i = skyIdx(F, P, n); return i < 0 ? null : { k: skyEE(F, i * 4, n.x, n.y, n.z), sun: L.sunBack ? skyEE(L.sunBack, i * 4, n.x, n.y, n.z) : 0, i }; }

/* ---------- the same map for the 3D picture ---------- */
// every lit material reads it: added once to the engine's own shader, switched on by skyOn. A material with changes of its own calls skyShade first
const CABS = 4; // cars whose inside is reckoned at once
const SKY_U = { cabN: { value: 0 }, cabA: { value: null }, cabB: { value: null }, skyOn: { value: 0 }, skyDark: { value: 0 }, skyMap: { value: null }, skyBox: { value: null }, skyA: { value: 0.05 }, skyIn: { value: null }, skyOut: { value: null }, skyLit: { value: null }, sunIn: { value: null }, sunOut: { value: null }, sunBox: { value: null }, sunPane: { value: 1 }, leanM: { value: null }, leanD: { value: null }, leanS: { value: null }, openSky: { value: null }, openOn: { value: 0 }, envK: { value: 0 }, roomA: { value: null }, roomB: { value: null }, roomP: { value: null }, roomK: { value: 1 } };
const SKY_GLSL = `uniform float cabN, cabK; uniform vec4 cabA[ ${CABS} ], cabB[ ${CABS} ]; uniform float skyOn, skyA, skyDark; uniform sampler2D skyMap; uniform vec4 skyBox; uniform vec3 skyIn, skyOut, skyLit[ 3 ], sunIn, sunOut, sunBox; uniform float sunPane, openOn, envK, roomK; uniform vec3 leanM, leanD, openSky, roomA, roomB, roomP; uniform vec2 leanS; float skyMir = 1.;
vec3 skyFree( vec3 n ) { return max( vec3( .02 ), .1 - .1 * n.y + leanM + .5 * n.y + ( .5 - leanM ) * n.y * n.y + leanD * dot( n.xz, leanS ) ); } // the sky as it was photographed: brighter and warmer toward the sun
float skyFace( vec4 c, vec3 n ) { float li = max( 0., c.x + dot( c.yzw, n ) ), b = length( c.yzw ), r = c.x > 1e-6 ? min( 1., b / ( 2. * c.x ) ) : 0.; if ( r <= .5 ) return li;
  float q = dot( c.yzw, n ) / b, s = max( .05, 2. * sqrt( r * ( 1. - r ) ) ); return mix( li, 2. * b * ( q >= s ? q : q <= - s ? 0. : ( q + s ) * ( q + s ) / ( 4. * s ) ), 2. * r - 1. ); }
float skyTwo( vec2 l, float k, vec3 n ) { return skyFace( texture2D( skyMap, vec2( l.x, ( k + l.y ) / 5. ) ), n ) + skyFace( texture2D( skyMap, vec2( l.x, ( k + 1. + l.y ) / 5. ) ), n ); }
vec4 skySq( vec2 q ) { vec2 tx = skyA * skyBox.zw, s = ( floor( q / tx ) + .5 ) * tx; return q.x > 0. && q.y > 0. && q.x < 1. && q.y < 1. ? texture2D( skyMap, vec2( s.x, ( 4. + s.y ) / 5. ) ) : vec4( 0. ); }
// the sun's rays indoors have come through a pane
#define SUN_PANE
float sunThru( vec3 vp, vec3 gn ) { if ( sunPane > .999 ) return 1.; vec3 p = ( vec4( vp, 0. ) * viewMatrix ).xyz + cameraPosition, n = ( vec4( gn, 0. ) * viewMatrix ).xyz; p.x = - p.x; n.x = - n.x;
  if ( sunBox.x > 0. ) return max( abs( p.x ), abs( p.z ) ) < sunBox.x && p.y < sunBox.y ? sunPane : 1.;
  if ( skyOn < .5 ) return 1.; vec2 tx = skyA * skyBox.zw; float h = skySq( ( p.xz - skyBox.xy ) * skyBox.zw + n.xz * tx * 2. ).a; return h > 0. && p.y < h ? sunPane : 1.; }`; // the square a point of the plan lies in
const skyMain = land => `#if defined( RE_IndirectDiffuse )
  if ( openOn > .5 && skyOn < .5 ) { vec3 sn = ( vec4( geometryNormal, 0. ) * viewMatrix ).xyz; sn.x = - sn.x; irradiance += openSky * ( skyFree( sn ) - .6 - .4 * sn.y ); }
  if ( skyOn > .5 ) { vec3 sp = ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz + cameraPosition, sn = ( vec4( geometryNormal, 0. ) * viewMatrix ).xyz; sp.x = - sp.x; sn.x = - sn.x;
    vec2 q = ( sp.xz + sn.xz * skyA - skyBox.xy ) * skyBox.zw, tx = skyA * skyBox.zw; vec3 e0 = skyOut * skyFree( sn ) + sunOut * ( .5 - .5 * sn.y ), e = e0; bool under = false;
    if ( q.x > 0. && q.y > 0. && q.x < 1. && q.y < 1. ) { vec2 s = ( floor( q / tx ) + .5 ) * tx; vec4 w = skySq( q );
      float ht = abs( w.a ); under = ht > 0. && sp.y + .08 * max( sn.y, 0. ) < ht; if ( ht <= 0. || under ) { vec2 l = w.a < 0. ? s : clamp( q, tx * .5, 1. - tx * .5 ); e = ( ht > 0. ? skyIn : skyOut * skyFree( sn ) / ( .6 + .4 * sn.y ) ) * skyTwo( l, 0., sn ) + ( ht > 0. || skyDark < .5 ? sunIn * skyTwo( l, 2., sn ) : vec3( 0. ) ) + skyLit[ 0 ] * w.r + skyLit[ 1 ] * w.g + skyLit[ 2 ] * w.b; } }
    skyMir = dot( under ? e : skyOut, vec3( 1. ) ) / max( 1e-9, dot( skyIn, vec3( 1. ) ) ); // what is mirrored here is as bright as the light that gets here
    if ( skyDark > .5 && under ) { ${land ? 'vec2 r = tx * 1.6; under = skySq( q + vec2( r.x, 0. ) ).a != 0. && skySq( q - vec2( r.x, 0. ) ).a != 0. && skySq( q + vec2( 0., r.y ) ).a != 0. && skySq( q - vec2( 0., r.y ) ).a != 0.;' : 'under = skySq( q + sn.xz * tx * 2. ).a != 0.;'} if ( ! under ) e = e0; } // the outer faces and ends of the walls
    irradiance = e; if ( skyDark > .5 && ! under ) { ${land ? 'discard;' : 'reflectedLight.directDiffuse *= 0.; reflectedLight.directSpecular *= 0.;'} }
    #if NUM_HEMI_LIGHTS > 1
      irradiance += getHemisphereLightIrradiance( hemisphereLights[ 1 ], geometryNormal );
    #endif
  }
#endif`;
/* ---------- inside a car: the soft light comes through its windows only ----------
   About a quarter of what an open field gets falls on a face there (the windscreen and the side windows fill some 25 % of what it looks at, cosine and glass reckoned in),
   less on the lap under the roof and next to nothing from below: E / E_sky = .25 + .06 n.y − .14 n.y² against .6 + .4 n.y outside. The car's own inside has half of this shade in its model already. */
const CAB = [0.76, 0.2, 1.46, -1.5, 0.95]; // half its width, floor, roof, back, front (m)
const cabins = () => state.set.props.filter(o => o.type === 'car' || PROPS[o.type].base === 'car');
function cabAt(P, n) { for (const o of cabins()) { const c = Math.cos((o.yaw || 0) * DEG), s = Math.sin((o.yaw || 0) * DEG), dx = P.x - o.x, dz = P.z - o.z, x = (dx * c - dz * s) / (o.sx ?? 1), y = (P.y - yOf(o)) / (o.sh ?? 1), z = (dx * s + dz * c) / (o.sd ?? 1);
  if (Math.abs(x) < CAB[0] && y > CAB[1] && y < CAB[2] && z > CAB[3] && z < CAB[4]) return (0.25 + 0.06 * n.y - 0.14 * n.y * n.y) / (0.6 + 0.4 * n.y); } return 1; }
function cabSet() { const U = SKY_U, L = cabins().slice(0, CABS); U.cabN.value = L.length;
  L.forEach((o, i) => { const a = (o.yaw || 0) * DEG; U.cabA.value[i].set(o.x, yOf(o), o.z, o.sh ?? 1); U.cabB.value[i].set(Math.cos(a), Math.sin(a), o.sx ?? 1, o.sd ?? 1); }); }
const cabMain = `
#if defined( RE_IndirectDiffuse )
  if ( cabN > .5 ) { vec3 cp = ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz + cameraPosition, cn = ( vec4( geometryNormal, 0. ) * viewMatrix ).xyz; cp.x = - cp.x;
    for ( int i = 0; i < ${CABS}; i ++ ) { if ( float( i ) > cabN - .5 ) break; vec3 d = cp - cabA[ i ].xyz; vec2 r = cabB[ i ].xy; vec3 q = vec3( d.x * r.x - d.z * r.y, d.y, d.x * r.y + d.z * r.x ) / vec3( cabB[ i ].z, cabA[ i ].w, cabB[ i ].w );
      if ( abs( q.x ) < ${CAB[0]} && q.y > ${CAB[1]} && q.y < ${CAB[2]} && q.z > ${CAB[3]} && q.z < ${CAB[4]} ) irradiance *= pow( ( .25 + .06 * cn.y - .14 * cn.y * cn.y ) / ( .6 + .4 * cn.y ), cabK ); } }
#endif`;
// what is mirrored in a room was seen from its middle: each place looks for it where its own ray meets the walls
const roomRay = () => `bool inRoom() { vec3 p = ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz + cameraPosition; return all( greaterThan( p, roomA - .2 ) ) && all( lessThan( p, roomB + .2 ) ); }
vec3 roomRay( vec3 r ) { if ( roomA.x >= roomB.x || ! inRoom() ) return r; vec3 p = clamp( ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz + cameraPosition, roomA + .01, roomB - .01 ), t = max( ( roomA - p ) / r, ( roomB - p ) / r ); return p + r * min( t.x, min( t.y, t.z ) ) - roomP; }
` + THREE.ShaderChunk.envmap_physical_pars_fragment.replace('textureCubeUV( envMap, reflectVec, roughness )', 'textureCubeUV( envMap, normalize( roomRay( reflectVec ) ), roughness )');
function skyInstall() { const P = THREE.MeshStandardMaterial.prototype; if (P.skyShade) return; P.skyShade = true; for (const k of ['cabA', 'cabB']) SKY_U[k].value = Array.from({ length: CABS }, () => new THREE.Vector4()); P.onBeforeCompile = function (sh) { skyShade(sh, this); };
  // every name here is a shader of its own, made while the picture waits: only what changes its text belongs in it
  P.customProgramCacheKey = function () { return (this.userData.tint ? 'tint ' : '') + (this.userData.gloss && this.transparent ? clearGlass(this) ? 'clear ' : 'gloss ' : '') + (this.userData.out ? this.userData.land ? 'sky land ' : 'sky out ' : 'sky ') + (Object.prototype.hasOwnProperty.call(this, 'onBeforeCompile') ? this.onBeforeCompile.toString() : ''); }; }
// glass without a colour of its own shows no light of its own either, but for a little dust: a lamp on a windscreen does not make it milky (the colour of tinted glass stands for the light that comes through)
const clearGlass = m => !!m.transparent && m.metalness < 0.3 && !m.map && !m.vertexColors && Math.max(m.color.r, m.color.g, m.color.b) - Math.min(m.color.r, m.color.g, m.color.b) < 0.1;
// gloss: paint, glass, glaze: they mirror the surroundings; on clear glass the mirrored light lies over what is behind, whole
function skyShade(sh, m) { const out = !!(m && m.userData.out), gloss = !!(m && m.userData.gloss); Object.assign(sh.uniforms, SKY_U, out ? OUT_U : {}, { cabK: { value: { out: 0, in: 0.5 }[m && m.userData.car] ?? 1 } }); /* cabK: how much of the shade in a car a thing takes: all of it, its own seats half, its body none */ sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + SKY_GLSL + (out ? '\nuniform vec3 outHi, outLo; uniform float outOn;' : ''))
  .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n  float mk = roomA.x < roomB.x ? ( inRoom() ? 1. : skyMir * roomK ) : skyMir; radiance *= mk * envK; iblIrradiance *= 0.;\n#endif')
  .replace('#include <envmap_physical_pars_fragment>', roomRay())
  .replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;', '')) // what mirrors its surroundings still gets their soft light once: from the sky map or the hemisphere, like everything else
  .replace('#include <lights_fragment_begin>', '#include <lights_fragment_begin>\n' + skyMain(!!(m && m.userData.land)) + cabMain + (out ? '\n#if defined( RE_IndirectDiffuse ) && ( NUM_HEMI_LIGHTS > 0 )\n  if (outOn > .5) irradiance = mix(outLo, outHi, .5 * dot(geometryNormal, hemisphereLights[0].direction) + .5);\n#endif' : ''));
  const q = m && m.userData.tint; if (q) { Object.assign(sh.uniforms, { tintC: { value: new THREE.Vector3(...q.c) }, tintM: { value: new THREE.Vector4(...q.m) }, tintG: { value: new THREE.Vector2(q.g, q.key) } }); // another colour (props.js)
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + TINT_GLSL.head).replace('#include <color_fragment>', '#include <color_fragment>\n' + TINT_GLSL.col).replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + TINT_GLSL.metal); }
  sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\n  gl_FragColor.rgb = min( gl_FragColor.rgb, vec3( 6e4 ) );\n#ifdef OPAQUE\n  gl_FragColor.a = clamp( 1. - dot( reflectedLight.indirectDiffuse + reflectedLight.indirectSpecular, vec3( 1. ) ) / max( dot( outgoingLight, vec3( 1. ) ), 1e-6 ), 0., 1. ); // for the corners\' shade (FILM_FS)\n#endif'); // the sun in polished paint is brighter than the picture can hold
  if (gloss && m.transparent) sh.fragmentShader = sh.fragmentShader.replace('vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;', `vec3 outgoingLight = totalDiffuse${clearGlass(m) ? ' * .06' : ''} + totalSpecular / max( diffuseColor.a, .02 ) + totalEmissiveRadiance;`); }
// the map as one picture of five storeys: the sky straight in, the sky handed on, the sun's light handed on once and further, and the lamps' weights with the height of the cover (below zero: a wall stands there, which keeps its own value to its very edge)
function skyTexture(F, S) { const T = F.T, sv = S ? S.key : ''; if (T && T.v === F.v && T.wv === F.wv && T.sv === sv) return T.t; const n = F.nx * F.nz, half = THREE.DataUtils.toHalfFloat, old = T && T.v === F.v, d = old ? T.d : new Uint16Array(n * 20), put = (A, o) => { for (let i = 0; i < n * 4; i++) d[o * n * 4 + i] = half(A[i]); };
  if (!old) { put(F.c, 0); put(F.b, 1); } if (S && (!old || T.sv !== sv)) { put(S.c, 2); put(S.b, 3); }
  if (!old || T.wv !== F.wv) for (let i = 0; i < n; i++) { const o = (n * 4 + i) * 4; for (let k = 0; k < 3; k++) d[o + k] = F.ids && F.w[k] ? half(F.w[k][i]) : 0; d[o + 3] = half(F.wall[i] ? -F.top[i] : F.top[i]); }
  const t = old ? T.t : new THREE.DataTexture(d, F.nx, F.nz * 5, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true; F.T = { v: F.v, wv: F.wv, sv, d, t }; return t; }
// hand the map to the shaders for this shot. stage: in the 3D view of a closed set what lies outside it stays as dim as an unlit stage, and the ground shows under its covers only
function skyGL(L, stage) { const U = SKY_U, F = L.F, on = !!F && gl.R.capabilities.isWebGL2; U.skyOn.value = on ? 1 : 0; U.skyDark.value = on && stage ? 1 : 0; if (!U.skyBox.value) { U.skyBox.value = new THREE.Vector4(0, 0, 1, 1); for (const k of ['skyIn', 'skyOut']) U[k].value = new THREE.Color(0, 0, 0); U.skyLit.value = [0, 1, 2].map(() => new THREE.Color(0, 0, 0)); for (const k of ['sunIn', 'sunOut']) U[k].value = new THREE.Color(0, 0, 0); U.sunBox.value = new THREE.Vector3(); }
  if (!U.leanM.value) { for (const k of ['leanM', 'leanD', 'openSky', 'roomA', 'roomB', 'roomP']) U[k].value = new THREE.Vector3(); U.leanS.value = new THREE.Vector2(); } { const O = stage ? null : L.lean; U.leanM.value.set(...(O ? O.m : [0.5, 0.5, 0.5])); U.leanD.value.set(...(O ? O.d : [0, 0, 0])); U.leanS.value.set(O ? O.x : 0, O ? O.z : 0); }
  U.sunPane.value = L.pane || 1; if (L.rm && !on) U.sunBox.value.set(L.rm.side / 2 + 0.05, L.rm.h, 0); else U.sunBox.value.set(0, 0, 0); if (!on) return false;
  const tex = skyTexture(F, L.sunBack), sc = L.sunDir ? L.sunCol.map(v => v * L.env.sun) : [0, 0, 0]; U.sunIn.value.setRGB(...sc); U.sunOut.value.setRGB(...(stage ? [0, 0, 0] : sc.map(v => v * SKY.ground * (L.sunDir ? L.sunDir.y : 0)))); if (gl.skyT && gl.skyT !== tex) gl.skyT.dispose(); gl.skyT = tex; U.skyMap.value = tex; U.skyA.value = F.a; U.skyBox.value.set(F.x0, F.z0, 1 / (F.nx * F.a), 1 / (F.nz * F.a));
  const c = L.envCol.map(v => v * L.env.sky); U.skyIn.value.setRGB(...L.envIn.map(v => v * L.env.sky)); U.skyOut.value.setRGB(...(stage ? [stage, stage, stage] : c)); U.skyLit.value.forEach((v, i) => v.setRGB(...((L.ind && L.ind[i]) || [0, 0, 0]))); return true; }
/* ---------- the sky that is seen: a photograph of the whole sky for the sun's height and the weather (env/sky_*.jpg, docs/data-sources.md) ----------
   The pictures keep the brights round the sun folded into eight bits: x = t / (1.03 − max t). Their heights are stretched so that the photographed sun stands
   at the scene's; the sun itself (0.53° across) is added here, with the light its glare spreads in the lens, falling as 1/θ² (θ in degrees). */
const DOME_U = { domeEl: { value: null }, domeSd: { value: null }, domeCol: { value: null } };
const DOME_GLSL = `
#ifdef USE_MAP
  vec2 dq = vMapUv; float de = dq.y * 2. - 1.;
  if (de > 0.) { de = de < domeEl.x ? de * domeEl.y / domeEl.x : domeEl.y + (de - domeEl.x) * (1. - domeEl.y) / (1. - domeEl.x); dq.y = .5 + .5 * de; }
  else dq.y = .5 + .5 * min(.002, de + .08); // the ground ends some way off: down to there the haze of the horizon goes on
  de = dq.y * 2. - 1.; dq.y = de < 0. ? (1. - sqrt(- de)) / 9. : (1. + 8. * de) / 9.; // the picture holds the sky in eight ninths of its height, what is under the horizon in the rest
  vec3 dt = texture2D(map, dq).rgb; diffuseColor.rgb *= dt / (1.03 - max(dt.r, max(dt.g, dt.b)));
#endif
  if (domeCol.g > 0.) { float da = degrees(2. * asin(min(1., .5 * length(normalize(vDome) - domeSd)))); diffuseColor.rgb += domeCol * ((1. - smoothstep(.24, .3, da)) * 14000. + .8 / (da * da + .09)); }
  diffuseColor.rgb = min(diffuseColor.rgb, vec3(6e4));
`;
function domeMat(m) { DOME_U.domeEl.value = new THREE.Vector2(0.5, 0.5); DOME_U.domeSd.value = new THREE.Vector3(0, 1, 0); DOME_U.domeCol.value = new THREE.Color(0, 0, 0);
  m.onBeforeCompile = sh => { Object.assign(sh.uniforms, DOME_U); sh.vertexShader = 'varying vec3 vDome;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vDome = position;');
    sh.fragmentShader = 'varying vec3 vDome;\nuniform vec2 domeEl;\nuniform vec3 domeSd, domeCol;\n' + sh.fragmentShader.replace('#include <map_fragment>', DOME_GLSL); }; return m; }
const domeAt = (el, pic) => DOME_U.domeEl.value.set(clamp(el / 90, 0.002, 0.98), clamp(pic / 90, 0.002, 0.98)); // the scene's sun height and the picture's, in parts of a right angle
const domeSun = (d, c) => { if (d) DOME_U.domeSd.value.set(d.x, d.y, d.z); DOME_U.domeCol.value.setRGB(...c); };
/* ---------- the sea: dark water that mirrors the sky. Its waves are one picture of many small ones added up (14 m of sea, drawn once); toward the beach it
   gets clear over the sand, with a line of foam ---------- */
function seaMats() { if (gl.mats.sea) return gl.mats; const n = 256, r = hashRnd('sea'), W = Array.from({ length: 46 }, (_, i) => { const k = 2 + 22 * Math.pow(i / 45, 1.4), a = 0.5 + (r() - 0.5) * 2.2, x = Math.round(k * Math.cos(a)), y = Math.round(k * Math.sin(a)); return [x, y, r() * 6.283, 1 / Math.pow(Math.hypot(x, y) || 1, 0.55)]; });
  const S = new Float32Array(n * n * 2), d = new Uint8Array(n * n * 4); let m = 0; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { let u = 0, v = 0; for (const [x, y, f, a] of W) { const c = Math.cos((x * i + y * j) / n * 6.283185 + f) * a / Math.hypot(x, y); u += c * x; v += c * y; } S[(j * n + i) * 2] = u; S[(j * n + i) * 2 + 1] = v; m += u * u + v * v; }
  const q = 0.17 / Math.sqrt(m / (n * n)); for (let i = 0; i < n * n; i++) { const u = S[i * 2] * q, v = S[i * 2 + 1] * q, l = Math.hypot(u, v, 1); d[i * 4] = 127.5 - 127.5 * u / l; d[i * 4 + 1] = 127.5 - 127.5 * v / l; d[i * 4 + 2] = 127.5 + 127.5 / l; d[i * 4 + 3] = 255; } // slopes of a light breeze: 0.17 on average
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = Math.min(8, gl.R.capabilities.getMaxAnisotropy()); t._keep = true; t.needsUpdate = true;
  const mat = o => { const w = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.008, 0.034, 0.042), roughness: 0.16, metalness: 0, normalMap: t, ...o }); w.userData.shared = w.userData.gloss = true; propMetal.add(w); return w; };
  gl.mats.sea = mat({}); gl.mats.shore = mat({ transparent: true, vertexColors: true, depthWrite: false }); gl.mats.foam = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.75, 0.76, 0.76), roughness: 0.9, transparent: true, vertexColors: true, depthWrite: false }); gl.mats.foam.userData.shared = true; return gl.mats; }
// rings of water: each point [radius, height, how much one sees of it]
function seaRing(rs, N, mat, y) { const p = [], c = [], t = [], n = [], ix = []; for (let i = 0; i <= N; i++) { const a = i / N * 2 * Math.PI, R = rs(a, i % N); for (const [r, k] of R) { const x = r * Math.cos(a), z = r * Math.sin(a); p.push(x, y, z); n.push(0, 1, 0); t.push(x / 14, -z / 14); c.push(1, 1, 1, k); } }
  const M = p.length / 3 / (N + 1); for (let i = 0; i < N; i++) for (let j = 0; j < M - 1; j++) { const a = i * M + j, b = a + M; ix.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(t, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 4)); g.setIndex(ix); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; return m; }
function seaMesh(r0) { const M = seaMats(), G = new THREE.Group(), w = (a, k) => 0.5 * Math.sin(5 * a + k) + 0.3 * Math.sin(13 * a + 2.1 * k) + 0.2 * Math.sin(31 * a + 3.3 * k), e = a => r0 + 0.45 * w(a, 1);
  G.add(seaRing(() => [[r0 + 7, 1], [r0 + 14, 1], [r0 + 30, 1], [70, 1], [130, 1], [290, 1]], 144, M.sea, 0.02), seaRing(a => [[e(a), 0.1], [r0 + 1.6, 0.5], [r0 + 4, 0.86], [r0 + 7, 1]], 144, M.shore, 0.02));
  const f = (o, h, k, s) => { const m = seaRing(a => { const r = r0 + o + 0.45 * w(a, s), d = h * (0.75 + 0.45 * w(a, s + 4)); return [[r - d, 0], [r - d * 0.55, k * (0.75 + 0.3 * w(a, s + 7))], [r + d * 0.2, k * 0.7], [r + d, 0]]; }, 288, M.foam, 0.024); m.renderOrder = 1; return m; };
  G.add(f(0, 0.5, 0.95, 1), f(3.1, 0.35, 0.5, 2.6), f(6.4, 0.5, 0.32, 5.2)); return G; }
