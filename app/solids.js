// Shapes of furniture, stands, grips, lamps and camera gear, as faces.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

// m.front / m.back override the material of the +f / −f face (a glowing panel front, a monitor screen)
function mBox(out, F, x0, y0, z0, x1, y1, z1, m) {
  const c = [
    [x0, y0, z0],
    [x1, y0, z0],
    [x1, y1, z0],
    [x0, y1, z0],
    [x0, y0, z1],
    [x1, y0, z1],
    [x1, y1, z1],
    [x0, y1, z1],
  ].map(p => fp3(F, p[0], p[1], p[2]));
  const s = { F, box: [x0, y0, z0, x1, y1, z1], m };
  for (const [a, b, cc, d, nx, ny, nz] of BOXF)
    out.push({
      p: [c[a], c[b], c[cc], c[d]],
      n: fv3(F, nx, ny, nz),
      m: (nz > 0 && m.front) || (nz < 0 && m.back) || m,
      s,
    });
}
// cylinder or cone frustum from base centre c along local axis ax, radius r0 → r1 over length h; caps: 1 = start, 2 = end
function mCyl(out, F, ax, c, r0, r1, h, n, m, caps = 3) {
  const A = ax === 'x' ? [1, 0, 0] : ax === 'y' ? [0, 1, 0] : [0, 0, 1],
    U = ax === 'x' ? [0, 1, 0] : [1, 0, 0],
    W = ax === 'z' ? [0, 1, 0] : [0, 0, 1];
  const at = (t, rr, a) => {
    const cs = Math.cos(a) * rr,
      sn = Math.sin(a) * rr;
    return fp3(
      F,
      c[0] + A[0] * t + U[0] * cs + W[0] * sn,
      c[1] + A[1] * t + U[1] * cs + W[1] * sn,
      c[2] + A[2] * t + U[2] * cs + W[2] * sn,
    );
  };
  const s0 = [],
    s1 = [],
    sl = (r0 - r1) / h,
    s = n > 6 ? { F, cyl: [A, U, W, c, r0, r1, h], caps, m } : undefined; // six sides or fewer are meant to be flat
  for (let i = 0; i < n; i++) {
    const a = ((i + 0.5) / n) * Math.PI * 2;
    s0.push(at(0, r0, a));
    s1.push(at(h, r1, a));
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n,
      a = ((i + 1) / n) * Math.PI * 2,
      cs = Math.cos(a),
      sn = Math.sin(a);
    out.push({
      p: [s0[i], s0[j], s1[j], s1[i]],
      n: norm(
        fv3(F, U[0] * cs + W[0] * sn + A[0] * sl, U[1] * cs + W[1] * sn + A[1] * sl, U[2] * cs + W[2] * sn + A[2] * sl),
      ),
      m,
      s,
    });
  }
  if (caps & 1 && r0 > 0) out.push({ p: s0, n: fv3(F, -A[0], -A[1], -A[2]), m: m.cap0 || m, s });
  if (caps & 2 && r1 > 0) out.push({ p: s1, n: fv3(F, A[0], A[1], A[2]), m: m.cap1 || m, s });
}
// a rod: a square bar in the flat views, a round tube as a solid (timber stays square)
function mRod(out, a, b, w, m) {
  const d = sub3(b, a),
    L = Math.hypot(d.x, d.y, d.z);
  if (L < 1e-4) return;
  const F = dirFrame(a, d),
    i0 = out.length;
  mBox(out, F, -w / 2, -w / 2, 0, w / 2, w / 2, L, m);
  if (m.tex !== 'wood') {
    const s = { F, cyl: [[0, 0, 1], [1, 0, 0], [0, 1, 0], [0, 0, 0], w / 2, w / 2, L], caps: 3, m };
    for (let i = i0; i < out.length; i++) out[i].s = s;
  }
}
function mSphere(out, P, R, m, n = 7) {
  const F = yawFrame(P, 0),
    i0 = out.length,
    s = { P, R, m };
  for (let i = 0; i < n; i++) {
    const a0 = -Math.PI / 2 + (i / n) * Math.PI,
      a1 = a0 + Math.PI / n;
    mCyl(
      out,
      F,
      'y',
      [0, Math.sin(a0) * R, 0],
      Math.cos(a0) * R,
      Math.cos(a1) * R,
      (Math.sin(a1) - Math.sin(a0)) * R,
      16,
      m,
      0,
    );
  }
  for (let i = i0; i < out.length; i++) out[i].s = s;
}
function mQuad(out, pts, m) {
  out.push({ p: pts, n: norm(cross(sub3(pts[1], pts[0]), sub3(pts[3], pts[0]))), m: { ...m, two: true } });
}

// furniture and flats; the lighting still treats each piece as its bounding box
// a skin stretched over a row of outlines, each a ring of [x, y, z] in the piece's frame: hulls, basins, car bodies, cloth. Two equal outlines in a row make a crease;
// m may be a function (row, spot) → material; open: the outlines are strips, not rings (cloth); caps: 1 = first, 2 = last
function mLoft(out, F, R, m, { caps = 0, open = false } = {}) {
  const nr = R.length,
    n = R[0].length,
    P = R.map(r => r.map(p => fp3(F, p[0], p[1], p[2]))),
    M = typeof m === 'function' ? m : () => m,
    nx = (j, k) => (open ? clamp(j + k, 0, n - 1) : (j + k + n) % n);
  let N = P.map((r, i) =>
    r.map((p, j) => {
      for (const k of [0, 1, -1, 2, -2]) {
        const q = P[clamp(i + k, 0, nr - 1)],
          c = cross(sub3(q[nx(j, 1)], q[nx(j, -1)]), sub3(P[Math.min(nr - 1, i + 1)][j], P[Math.max(0, i - 1)][j])),
          l = axLen(c);
        if (l > 1e-9) return mul3(c, 1 / l);
      }
      return F.u;
    }),
  );
  if (!open) {
    const i = Math.min(1, nr - 1),
      c = P[i].reduce((a, p) => ({ x: a.x + p.x / n, y: a.y + p.y / n, z: a.z + p.z / n }), { x: 0, y: 0, z: 0 });
    if (P[i].reduce((a, p, j) => a + dot(sub3(p, c), N[i][j]), 0) < 0) N = N.map(r => r.map(v => mul3(v, -1)));
  } // outward, judged at the first full outline
  const al = [0];
  for (let i = 1; i < nr; i++) al.push(al[i - 1] + axLen(sub3(P[i][0], P[i - 1][0])));
  const ar = P[nr >> 1].reduce((a, p, j, r) => {
    a.push(j ? a[j - 1] + axLen(sub3(p, r[j - 1])) : 0);
    return a;
  }, []);
  for (let i = 0; i < nr - 1; i++)
    for (let j = 0; j < (open ? n - 1 : n); j++) {
      const k = nx(j, 1),
        Q = [P[i][j], P[i][k], P[i + 1][k], P[i + 1][j]],
        c = cross(sub3(Q[2], Q[0]), sub3(Q[3], Q[1])),
        l = axLen(c);
      if (l < 1e-9) continue;
      const V = [N[i][j], N[i][k], N[i + 1][k], N[i + 1][j]],
        av = V.reduce((a, v) => ({ x: a.x + v.x, y: a.y + v.y, z: a.z + v.z }), { x: 0, y: 0, z: 0 }),
        fn = mul3(c, (dot(c, av) < 0 ? -1 : 1) / l),
        ak = k ? ar[k] : ar[n - 1] + (ar[1] || 0);
      out.push({
        p: Q,
        n: fn,
        vn: V.map(v => (dot(v, fn) > 0.1 ? v : fn)),
        tc: [
          [al[i], ar[j]],
          [al[i], ak],
          [al[i + 1], ak],
          [al[i + 1], ar[j]],
        ],
        m: M(i, j),
      });
    }
  const end = (r, q) => {
    const c = r.reduce((a, p) => ({ x: a.x + p.x / n, y: a.y + p.y / n, z: a.z + p.z / n }), { x: 0, y: 0, z: 0 }),
      c2 = q.reduce((a, p) => ({ x: a.x + p.x / n, y: a.y + p.y / n, z: a.z + p.z / n }), { x: 0, y: 0, z: 0 });
    return norm(sub3(c, c2));
  };
  if (caps & 1) out.push({ p: P[0], n: end(P[0], P[1]), m: M(-1, 0) });
  if (caps & 2) out.push({ p: P[nr - 1], n: end(P[nr - 1], P[nr - 2]), m: M(nr - 1, 0) });
}
// outlines: lying flat at height y (e: 2 = oval, higher = squarer), or standing across z
const ringY = (y, rx, rz, cx = 0, cz = 0, e = 2, n = 24) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2,
      c = Math.cos(a),
      k = Math.sin(a);
    return [cx + rx * Math.sign(c) * Math.abs(c) ** (2 / e), y, cz + rz * Math.sign(k) * Math.abs(k) ** (2 / e)];
  });
const ringZ = (z, rx, ry, cx = 0, cy = 0, e = 2, n = 24) => ringY(z, rx, ry, cx, cy, e, n).map(p => [p[0], p[2], p[1]]);
// a tyre or a ring standing on its edge, turning about the x axis
function mTyre(out, F, c, R, r, m, n = 28, wide = 1) {
  const T = Array.from({ length: n + 1 }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return Array.from({ length: 10 }, (_, j) => {
      const b = (j / 10) * Math.PI * 2,
        q = R + Math.cos(b) * r;
      return [c[0] + Math.sin(b) * r * wide, c[1] + Math.cos(a) * q, c[2] + Math.sin(a) * q];
    });
  });
  mLoft(out, F, T, m);
}
// a car's skin along z from its sections [z, bottom, belt, top, half width, half width at the roof]; glass(i, side) says where the side windows are, front(i) where the windscreen is
function mCarSkin(out, F, S, paint, dark, side, front) {
  const sec = ([z, yb, yl, yt, w, wt]) => {
    const y3 = Math.max(yl + 0.012, yt - 0.1),
      h = [
        [w - 0.1, yb],
        [w - 0.01, yb + 0.07],
        [w, (yb + yl) / 2],
        [w, yl],
        [w - 0.004, yl + 0.004],
        [wt, y3],
        [wt - 0.004, y3 + 0.004],
        [wt - 0.07, yt - 0.018],
        [wt * 0.5, yt],
      ];
    return [
      ...h,
      ...h
        .slice()
        .reverse()
        .map(([x, y]) => [-x, y]),
    ].map(([x, y]) => [x, y, z]);
  };
  const glass = { rgb: [0.02, 0.026, 0.032], gloss: 1 },
    n = 18;
  mLoft(
    out,
    F,
    S.map(sec),
    (i, j) =>
      (j === 4 || j === n - 6) && side(i) ? glass : j > 5 && j < n - 7 && front(i) ? glass : j === n - 1 ? dark : paint,
    { caps: 3 },
  );
}
function mWheel(out, F, x, y, z, R, w, rim) {
  const sx = Math.sign(x) || 1;
  mTyre(out, F, [x, y, z], R * 0.8, R * 0.2, { rgb: [0.022, 0.022, 0.024] }, 28, w / (R * 0.4));
  mCyl(out, F, 'x', [x - w * 0.42, y, z], R * 0.66, R * 0.66, w * 0.84, 28, rim);
  mCyl(out, F, 'x', [x + (sx > 0 ? w * 0.42 : -w * 0.42 - 0.012), y, z], R * 0.2, R * 0.16, 0.012, 16, MAT.grey);
}

// a wood fire: tongues of flame, brightest at the foot, each with a yellow heart
function fireFaces(out, F, k = 1) {
  const T = [
      [0, 0, 0.12, 0.52, 0.3],
      [0.1, 0.05, 0.08, 0.36, 1.7],
      [-0.1, 0.06, 0.085, 0.4, 3.1],
      [0.03, -0.1, 0.08, 0.33, 4.4],
      [-0.05, 0.12, 0.06, 0.26, 5.6],
    ],
    S = [
      [0, 0.5],
      [0.08, 0.85],
      [0.2, 1],
      [0.36, 0.86],
      [0.54, 0.6],
      [0.72, 0.36],
      [0.88, 0.15],
      [1, 0.01],
    ];
  for (const [x, z, r, h, p] of T)
    for (const [q, ht, dim] of [
      [1, 1, 0.16],
      [0.6, 0.62, 0.5],
    ])
      mLoft(
        out,
        F,
        S.map(([t, w]) =>
          ringY(
            (0.04 + t * h * ht) * k,
            r * w * q * k,
            r * w * q * 0.8 * k,
            (x * (1 - t * 0.5) + 0.05 * t * Math.sin(p + t * 4.4)) * k,
            (z * (1 - t * 0.5) + 0.04 * t * Math.cos(p * 1.7 + t * 3.8)) * k,
            2,
            14,
          ),
        ),
        i => ({ emit: 1900, col: q < 1 ? [1, 0.62, 0.2] : [1, 0.36, 0.05], dim: dim * (1 - i * 0.09), alpha: true }),
      );
}
// what the code-made pieces are made of, for the 3-D picture: wood grain, a weave, or a gloss coat (lacquer, enamel, plastic, vinyl)
const PROP_TEX = Object.fromEntries(
  Object.entries({
    wood: 'picnic fence log bunkbed podium boat gazebo easel director mirror coffeebar pallet table desk chair shelf coffee dresser cafe counter crate',
    fab: 'tent beanbag curtain parasol campchair cubicle amp sofa armchair stall',
    gloss:
      'bathtub toilet sink vending cooler van bus truck motorbike bike mailbox phonebooth slide seesaw stove atm printer piano drums streetsign trafficlight register watertank fridge car hydrant booth antenna crib vanity',
  }).flatMap(([k, v]) => v.split(' ').map(n => [n, k === 'gloss' ? { gloss: 1 } : { tex: k }])),
);
function propFaces(o) {
  const d = PROPS[o.type],
    F0 = yawFrame({ x: o.x, y: yOf(o), z: o.z }, o.yaw || 0);
  if (d.free || d.wall) {
    const f = [];
    setFaces(f, F0, o);
    return f;
  } // drawn shapes, flats, doors and windows
  const k = [o.sx ?? 1, o.sd ?? 1, o.sh ?? 1];
  const scaled = k.some(v => Math.abs(v - 1) > 1e-3),
    F = frm(F0.P, mul3(F0.r, k[0]), mul3(F0.u, k[2]), mul3(F0.f, k[1])),
    out = [];
  const W = d.w / 2,
    D = d.d / 2;
  const tx = PROP_TEX[o.type],
    base = { rgb: d.rgb, ...tx },
    lite = { ...tx, rgb: base.rgb.map(v => Math.min(0.9, v * 1.4)) },
    dark = { ...tx, rgb: base.rgb.map(v => v * 0.55) },
    soft = r => ({ ...base, rnd: r }),
    linen = { rgb: [0.88, 0.88, 0.86], tex: 'fab', rnd: 0.05 };
  const B = (x0, y0, z0, x1, y1, z1, m) => mBox(out, F, x0, y0, z0, x1, y1, z1, m);
  const legs = (ix, iz, w, h, m) => {
    for (const [sx, sz] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ])
      B(sx * (W - ix) - w / 2, 0, sz * (D - iz) - w / 2, sx * (W - ix) + w / 2, h, sz * (D - iz) + w / 2, m);
  };
  switch (o.type) {
    case 'sofa': {
      legs(0.1, 0.08, 0.05, 0.1, MAT.wood);
      B(-W, 0.1, -D, W, 0.4, D, base);
      B(-W, 0.4, -D, W, d.h, -D + 0.2, base);
      B(-W, 0.4, -D + 0.2, -W + 0.17, 0.63, D, base);
      B(W - 0.17, 0.4, -D + 0.2, W, 0.63, D, base);
      const cw = (2 * W - 0.34) / 2;
      for (let i = 0; i < 2; i++) {
        const x0 = -W + 0.17 + i * cw;
        B(x0 + 0.01, 0.4, -D + 0.2, x0 + cw - 0.01, 0.52, D - 0.01, lite);
        B(x0 + 0.02, 0.52, -D + 0.2, x0 + cw - 0.02, 0.8, -D + 0.34, lite);
      }
      break;
    }
    case 'table':
      B(-W, 0.71, -D, W, 0.75, D, base);
      legs(0.07, 0.07, 0.06, 0.71, dark);
      B(-W + 0.08, 0.62, -D + 0.08, W - 0.08, 0.71, -D + 0.1, dark);
      B(-W + 0.08, 0.62, D - 0.1, W - 0.08, 0.71, D - 0.08, dark);
      break;
    case 'cafe':
      mCyl(out, F, 'y', [0, 0.71, 0], W, W, 0.03, 20, base);
      mCyl(out, F, 'y', [0, 0.03, 0], 0.03, 0.03, 0.68, 8, MAT.black, 0);
      mCyl(out, F, 'y', [0, 0, 0], 0.24, 0.2, 0.03, 16, MAT.black);
      break;
    case 'chair':
      legs(0.03, 0.03, 0.035, 0.44, dark);
      B(-W, 0.44, -D, W, 0.48, D, base);
      B(-W + 0.01, 0.48, -D, -W + 0.045, d.h, -D + 0.035, dark);
      B(W - 0.045, 0.48, -D, W - 0.01, d.h, -D + 0.035, dark);
      B(-W, 0.64, -D, W, d.h, -D + 0.03, base);
      break;
    case 'desk':
      B(-W, 0.72, -D, W, 0.75, D, base);
      B(-W + 0.02, 0, -D + 0.02, -W + 0.44, 0.72, D - 0.02, lite);
      for (let i = 0; i < 3; i++) B(-W + 0.05, 0.05 + i * 0.22, D - 0.02, -W + 0.41, 0.23 + i * 0.22, D - 0.008, dark);
      B(W - 0.07, 0, -D + 0.03, W - 0.03, 0.72, -D + 0.07, dark);
      B(W - 0.07, 0, D - 0.07, W - 0.03, 0.72, D - 0.03, dark);
      B(-W + 0.44, 0.38, -D + 0.04, W - 0.07, 0.72, -D + 0.06, lite);
      break;
    case 'bed': {
      const wd = MAT.wood,
        linen = { rgb: [0.9, 0.9, 0.88] };
      legs(0.06, 0.06, 0.07, 0.12, wd);
      B(-W, 0, -D, W, 1.0, -D + 0.07, wd);
      B(-W, 0.12, -D + 0.07, W, 0.32, D, wd);
      B(-W + 0.03, 0.32, -D + 0.08, W - 0.03, 0.52, D - 0.02, base);
      B(-W + 0.01, 0.42, -D + 0.75, W - 0.01, 0.56, D - 0.005, { rgb: [0.3, 0.38, 0.52] });
      B(-W + 0.1, 0.52, -D + 0.12, -0.04, 0.64, -D + 0.5, linen);
      B(0.04, 0.52, -D + 0.12, W - 0.1, 0.64, -D + 0.5, linen);
      break;
    }
    case 'shelf': {
      const t = 0.02,
        rnd = hashRnd(o.id),
        pal = [
          [0.55, 0.12, 0.1],
          [0.12, 0.25, 0.45],
          [0.75, 0.68, 0.5],
          [0.2, 0.35, 0.22],
          [0.1, 0.1, 0.1],
          [0.65, 0.5, 0.2],
        ];
      B(-W, 0, -D, -W + t, d.h, D, base);
      B(W - t, 0, -D, W, d.h, D, base);
      B(-W + t, 0, -D, W - t, d.h, -D + 0.01, dark);
      const lv = [0.04, 0.42, 0.8, 1.18, 1.56, 1.98];
      lv.forEach(y => B(-W + t, y - t, -D + 0.01, W - t, y, D, base));
      lv.slice(0, 5).forEach(y => {
        let x = -W + t + 0.01;
        while (x < W - 0.12) {
          const bw = 0.05 + rnd() * 0.12,
            bh = Math.min(0.34, 0.2 + rnd() * 0.15);
          if (rnd() < 0.18) {
            x += bw * 0.6;
            continue;
          }
          B(x, y, -D + 0.03, Math.min(W - t - 0.01, x + bw), y + bh, D - 0.03 - rnd() * 0.05, {
            rgb: pal[Math.floor(rnd() * pal.length)],
          });
          x += bw + 0.004;
        }
      });
      break;
    }
    case 'armchair':
      legs(0.08, 0.08, 0.05, 0.12, MAT.wood);
      B(-W, 0.12, -D, W, 0.42, D, base);
      B(-W, 0.42, -D, W, d.h, -D + 0.18, base);
      B(-W, 0.42, -D + 0.18, -W + 0.15, 0.62, D, base);
      B(W - 0.15, 0.42, -D + 0.18, W, 0.62, D, base);
      B(-W + 0.16, 0.42, -D + 0.19, W - 0.16, 0.53, D - 0.02, lite);
      break;
    case 'counter': {
      const stone = { rgb: [0.72, 0.71, 0.68] };
      B(-W + 0.04, 0, -D + 0.04, W - 0.04, 1.0, D - 0.08, base);
      for (let x = -W + 0.15; x < W - 0.1; x += 0.3) B(x, 0.08, D - 0.08, x + 0.02, 0.95, D - 0.06, dark);
      B(-W, 1.0, -D, W, 1.05, D + 0.05, stone);
      mCyl(out, F, 'x', [-W + 0.1, 0.22, D + 0.06], 0.018, 0.018, 2 * W - 0.2, 8, MAT.metal);
      break;
    }
    case 'stool':
      mCyl(out, F, 'y', [0, 0.71, 0], 0.19, 0.19, 0.04, 18, base);
      mCyl(out, F, 'y', [0, 0.03, 0], 0.025, 0.025, 0.68, 8, MAT.metal, 0);
      mCyl(out, F, 'y', [0, 0.28, 0], 0.16, 0.16, 0.018, 18, MAT.metal);
      mCyl(out, F, 'y', [0, 0, 0], 0.2, 0.18, 0.03, 16, MAT.black);
      break;
    case 'kitchen': {
      const stone = { rgb: [0.2, 0.2, 0.21] };
      B(-W, 0.1, -D, W, 0.86, D - 0.02, base);
      B(-W + 0.02, 0, -D, W - 0.02, 0.1, D - 0.07, MAT.black);
      for (let x = -W; x < W - 0.05; x += 0.6) B(x + 0.01, 0.14, D - 0.02, x + 0.59, 0.82, D - 0.01, lite);
      B(-W, 0.86, -D, W, 0.9, D + 0.02, stone);
      B(0.1, 0.84, -D + 0.12, 0.7, 0.905, D - 0.12, MAT.metal);
      mRod(out, fp3(F, 0.4, 0.9, -D + 0.07), fp3(F, 0.4, 1.15, -D + 0.07), 0.025, MAT.metal);
      mRod(out, fp3(F, 0.4, 1.15, -D + 0.07), fp3(F, 0.4, 1.12, -D + 0.25), 0.02, MAT.metal);
      B(-W, 1.45, -D, W, 2.15, -D + 0.35, base);
      for (let x = -W; x < W - 0.05; x += 0.6) B(x + 0.01, 1.47, -D + 0.35, x + 0.59, 2.13, -D + 0.36, lite);
      break;
    }
    case 'fridge':
      B(-W, 0.02, -D, W, d.h, D - 0.04, base);
      B(-W + 0.005, 0.02, D - 0.04, W - 0.005, 1.12, D, lite);
      B(-W + 0.005, 1.14, D - 0.04, W - 0.005, d.h - 0.01, D, lite);
      mRod(out, fp3(F, W - 0.07, 0.6, D + 0.04), fp3(F, W - 0.07, 1.05, D + 0.04), 0.022, MAT.metal);
      mRod(out, fp3(F, W - 0.07, 1.22, D + 0.04), fp3(F, W - 0.07, 1.6, D + 0.04), 0.022, MAT.metal);
      break;
    case 'tv':
      B(-W, 0.05, -D, W, 0.45, D, base);
      legs(0.06, 0.06, 0.04, 0.05, MAT.black);
      B(-0.12, 0.45, -0.1, 0.12, 0.47, 0.1, MAT.black);
      mRod(out, fp3(F, 0, 0.47, 0), fp3(F, 0, 0.56, 0), 0.04, MAT.black);
      B(-0.72, 0.56, -0.03, 0.72, 1.18, 0.02, { ...MAT.black, front: { rgb: [0.012, 0.014, 0.018] } });
      break;
    case 'plant': {
      const rnd = hashRnd(o.id),
        leaf = [{ rgb: [0.14, 0.3, 0.1] }, { rgb: [0.2, 0.38, 0.14] }, { rgb: [0.1, 0.24, 0.08] }];
      mCyl(out, F, 'y', [0, 0, 0], 0.17, 0.22, 0.4, 16, { rgb: [0.48, 0.24, 0.13] });
      mCyl(out, F, 'y', [0, 0.38, 0], 0.2, 0.2, 0.01, 16, { rgb: [0.12, 0.08, 0.05] });
      for (let i = 0; i < 16; i++) {
        const a = rnd() * Math.PI * 2,
          up = 0.55 + rnd() * 0.5,
          base0 = fp3(F, Math.cos(a) * 0.04, 0.4, Math.sin(a) * 0.04),
          tip = fp3(F, Math.cos(a) * (0.12 + rnd() * 0.18), 0.4 + up * 0.75, Math.sin(a) * (0.12 + rnd() * 0.18));
        mRod(out, base0, tip, 0.012, leaf[2]);
        const lf = dirFrame(tip, sub3(fp3(F, Math.cos(a) * 0.5, 0.4 + up * 1.05, Math.sin(a) * 0.5), tip));
        mBox(out, lf, -0.07, -0.004, 0, 0.07, 0.004, 0.32, leaf[i % 2]);
      }
      break;
    }
    case 'rug':
      B(-W, 0, -D, W, 0.006, D, base);
      B(-W + 0.1, 0.006, -D + 0.1, W - 0.1, 0.012, D - 0.1, { rgb: [0.62, 0.5, 0.36] });
      B(-W + 0.25, 0.012, -D + 0.25, W - 0.25, 0.014, D - 0.25, base);
      break;
    case 'car': {
      const glass = { rgb: [0.015, 0.02, 0.025] },
        trim = { rgb: [0.03, 0.03, 0.035] };
      B(-W, 0.3, -D, W, 0.82, D, base);
      B(-W + 0.02, 0.15, -D - 0.04, W - 0.02, 0.42, -D + 0.1, trim);
      B(-W + 0.02, 0.15, D - 0.1, W - 0.02, 0.42, D + 0.04, trim);
      B(-W + 0.1, 0.82, -D + 1.15, W - 0.1, 1.38, D - 1.25, glass);
      B(-W + 0.14, 1.38, -D + 1.3, W - 0.14, 1.45, D - 1.45, base);
      B(-W + 0.12, 0.6, D - 0.005, -W + 0.42, 0.72, D + 0.01, { rgb: [0.85, 0.85, 0.8] });
      B(W - 0.42, 0.6, D - 0.005, W - 0.12, 0.72, D + 0.01, { rgb: [0.85, 0.85, 0.8] });
      B(-W + 0.1, 0.62, -D - 0.01, -W + 0.4, 0.72, -D + 0.005, { css: '#E5483A' });
      B(W - 0.4, 0.62, -D - 0.01, W - 0.1, 0.72, -D + 0.005, { css: '#E5483A' });
      for (const [sx, sz] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ])
        mCyl(out, F, 'x', [sx > 0 ? W - 0.2 : -W - 0.02, 0.33, sz * (D - 0.8)], 0.33, 0.33, 0.22, 16, {
          ...MAT.black,
          cap0: MAT.grey,
          cap1: MAT.grey,
        });
      break;
    }
    // outdoor
    case 'tree': {
      const rnd = hashRnd(o.id),
        bark = { rgb: [0.24, 0.17, 0.11] },
        leaf = [base, { rgb: [0.2, 0.36, 0.13] }, { rgb: [0.12, 0.24, 0.08] }];
      mCyl(out, F, 'y', [0, 0, 0], 0.2, 0.13, 2.6, 10, bark, 0);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + rnd(),
          r = i ? 0.55 + rnd() * 0.3 : 0;
        mSphere(
          out,
          fp3(F, Math.cos(a) * r, 3.4 + rnd() * 0.9 + (i ? 0 : 0.5), Math.sin(a) * r),
          0.8 + rnd() * 0.35,
          leaf[i % 3],
          7,
        );
      }
      break;
    }
    case 'bush': {
      const rnd = hashRnd(o.id);
      for (let i = 0; i < 4; i++)
        mSphere(
          out,
          fp3(F, (i - 1.5) * 0.3, 0.38 + rnd() * 0.1, (rnd() - 0.5) * 0.25),
          0.36 + rnd() * 0.12,
          i % 2 ? base : { rgb: [0.2, 0.36, 0.13] },
          6,
        );
      break;
    }
    case 'rock':
      mSphere(out, fp3(F, -0.12, 0.12, 0), 0.42, base, 5);
      mSphere(out, fp3(F, 0.25, 0.05, 0.1), 0.3, dark, 5);
      break;
    case 'fence':
      for (const x of [-W + 0.05, 0, W - 0.05]) B(x - 0.05, 0, -D, x + 0.05, d.h, D, dark);
      for (const y of [0.25, 0.65, 0.95]) B(-W, y, -0.03, W, y + 0.1, 0.03, base);
      break;
    case 'parasol': {
      mCyl(out, F, 'y', [0, 0, 0], 0.02, 0.02, 2.36, 10, MAT.metal, 0);
      mCyl(out, F, 'y', [0, 0, 0], 0.27, 0.25, 0.07, 20, MAT.black);
      const n = 48,
        R = [
          [1, 1.98],
          [1, 2.05],
          [0.66, 2.24],
          [0.33, 2.36],
          [0.03, 2.42],
        ].map(([k, y]) =>
          Array.from({ length: n }, (_, i) => {
            const a = (i / n) * Math.PI * 2,
              sag = Math.abs(Math.sin(a * 4));
            return [
              Math.cos(a) * W * k * (1 - 0.055 * sag),
              y - 0.035 * sag * k,
              Math.sin(a) * W * k * (1 - 0.055 * sag),
            ];
          }),
        );
      mLoft(out, F, R, { ...base, two: true });
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        mRod(out, fp3(F, 0, 2.37, 0), fp3(F, Math.cos(a) * W * 0.98, 2.03, Math.sin(a) * W * 0.98), 0.014, MAT.metal);
        mRod(out, fp3(F, 0, 1.85, 0), fp3(F, Math.cos(a) * W * 0.55, 2.22, Math.sin(a) * W * 0.55), 0.01, MAT.metal);
      }
      break;
    }
    case 'picnic': {
      const wd = base;
      B(-W, 0.72, -0.4, W, 0.76, 0.4, wd);
      for (const sz of [-1, 1]) B(-W, 0.42, sz * 0.62 - 0.14, W, 0.46, sz * 0.62 + 0.14, wd);
      for (const sx of [-1, 1]) {
        const x = sx * (W - 0.25);
        B(x - 0.04, 0, -0.1, x + 0.04, 0.72, 0.1, dark);
        B(x - 0.04, 0.38, -D, x + 0.04, 0.42, D, dark);
        for (const sz of [-1, 1]) mRod(out, fp3(F, x, 0, sz * 0.7), fp3(F, x, 0.72, sz * 0.1), 0.06, dark);
      }
      break;
    }
    case 'bench': {
      const iron = { rgb: [0.08, 0.08, 0.09] };
      for (const sx of [-1, 1]) {
        B(sx * (W - 0.12) - 0.03, 0, -D, sx * (W - 0.12) + 0.03, 0.45, D - 0.1, iron);
        B(sx * (W - 0.12) - 0.03, 0.45, -D, sx * (W - 0.12) + 0.03, d.h, -D + 0.06, iron);
      }
      for (let i = 0; i < 4; i++) B(-W, 0.42, -D + 0.08 + i * 0.12, W, 0.46, -D + 0.17 + i * 0.12, base);
      for (let i = 0; i < 3; i++) B(-W, 0.55 + i * 0.1, -D, W, 0.62 + i * 0.1, -D + 0.04, base);
      break;
    }
    case 'lamp':
      mCyl(out, F, 'y', [0, 0, 0], 0.12, 0.09, 0.4, 12, base);
      mCyl(out, F, 'y', [0, 0.4, 0], 0.06, 0.045, 3.75, 10, base, 0);
      mRod(out, fp3(F, 0, 4.1, 0), fp3(F, 0, 4.12, 0.55), 0.05, base);
      B(-0.14, 3.98, 0.45, 0.14, 4.1, 0.75, base);
      B(-0.12, 3.96, 0.48, 0.12, 3.98, 0.72, { rgb: [0.9, 0.88, 0.78] });
      break;
    case 'bike': {
      const V = (y, z, x = 0) => fp3(F, x, y, z),
        tyre = { rgb: [0.025, 0.025, 0.027] },
        bb = [0.29, -0.02],
        R = 0.335,
        hub = [
          [0.34, -0.53],
          [0.34, 0.53],
        ],
        pt = { ...base, gloss: 1 };
      for (const [y, z] of hub) {
        mTyre(out, F, [0, y, z], R - 0.014, 0.018, tyre, 40);
        mTyre(out, F, [0, y, z], R - 0.04, 0.009, MAT.metal, 40);
        mCyl(out, F, 'x', [-0.045, y, z], 0.02, 0.02, 0.09, 12, MAT.metal);
        for (let i = 0; i < 14; i++) {
          const a = (i / 14) * Math.PI * 2;
          mRod(
            out,
            V(y, z, i % 2 ? 0.03 : -0.03),
            V(y + Math.cos(a) * (R - 0.045), z + Math.sin(a) * (R - 0.045)),
            0.003,
            MAT.metal,
          );
        }
      }
      for (const [a, b, w] of [
        [[0.29, -0.02], [0.8, -0.19], 0.032],
        [[0.29, -0.02], [0.72, 0.36], 0.038],
        [[0.74, -0.17], [0.8, 0.345], 0.034],
      ])
        mRod(out, V(...a), V(...b), w, pt);
      for (const x of [-1, 1]) {
        mRod(out, V(0.29, -0.03, x * 0.03), V(0.34, -0.53, x * 0.055), 0.018, pt);
        mRod(out, V(0.74, -0.175, x * 0.02), V(0.34, -0.53, x * 0.055), 0.016, pt);
        mRod(out, V(0.7, 0.37, x * 0.045), V(0.34, 0.53, x * 0.05), 0.022, pt);
        mRod(out, V(1.02, 0.38, x * 0.02), V(1.03, 0.33, x * 0.27), 0.022, MAT.metal);
        mRod(out, V(1.03, 0.335, x * 0.18), V(1.03, 0.32, x * 0.3), 0.034, tyre);
        mRod(out, V(0.29, -0.02, x * 0.075), V(0.29 - x * 0.12, -0.02 + x * 0.12, x * 0.085), 0.018, MAT.metal);
        B(x * 0.13 - 0.045, 0.28 - x * 0.12, -0.05 + x * 0.12, x * 0.13 + 0.045, 0.3 - x * 0.12, 0.02 + x * 0.12, tyre);
      }
      mRod(out, V(0.68, 0.375), V(1.02, 0.325), 0.034, pt);
      mRod(out, V(1.02, 0.325), V(1.02, 0.385), 0.03, MAT.black);
      mRod(out, V(0.78, -0.183), V(0.93, -0.235), 0.026, MAT.metal);
      mCyl(out, F, 'x', [0.045, bb[0], bb[1]], 0.09, 0.09, 0.006, 28, MAT.grey);
      mCyl(out, F, 'x', [0.04, 0.34, -0.53], 0.035, 0.035, 0.02, 18, MAT.grey);
      for (const y of [0.085, -0.085])
        mRod(out, V(0.29 + y, -0.02, 0.048), V(0.34 + y * 0.4, -0.53, 0.048), 0.006, MAT.black);
      mLoft(
        out,
        F,
        [
          [-0.36, 0.05, 0.02],
          [-0.34, 0.075, 0.03],
          [-0.25, 0.07, 0.03],
          [-0.16, 0.03, 0.022],
          [-0.09, 0.022, 0.016],
          [-0.08, 0.008, 0.008],
        ].map(([z, rx, ry]) => ringZ(z, rx, ry, 0, 0.945, 2.4, 14)),
        { rgb: [0.03, 0.03, 0.032] },
        { caps: 3 },
      );
      break;
    }
    case 'cone':
      B(-W, 0, -D, W, 0.03, D, base);
      mCyl(out, F, 'y', [0, 0.03, 0], 0.14, 0.025, 0.69, 14, base, 2);
      mCyl(out, F, 'y', [0, 0.32, 0], 0.085, 0.07, 0.1, 14, { rgb: [0.9, 0.9, 0.88] }, 0);
      break;
    case 'bin':
      mCyl(out, F, 'y', [0, 0, 0], 0.22, 0.25, 0.88, 16, base);
      mCyl(out, F, 'y', [0, 0.88, 0], 0.26, 0.24, 0.07, 16, dark);
      break;
    case 'hydrant':
      mCyl(out, F, 'y', [0, 0, 0], 0.17, 0.17, 0.05, 12, base);
      mCyl(out, F, 'y', [0, 0.05, 0], 0.11, 0.11, 0.6, 12, base);
      mCyl(out, F, 'y', [0, 0.65, 0], 0.13, 0.05, 0.15, 12, base);
      for (const sx of [-1, 1]) mCyl(out, F, 'x', [sx > 0 ? 0.1 : -0.2, 0.45, 0], 0.045, 0.045, 0.1, 10, dark);
      break;
    case 'apple':
      B(-W, 0, -D, W, d.h, D, base);
      for (const sx of [-1, 1]) B(sx * W - 0.004, 0.12, -0.08, sx * W + 0.004, 0.16, 0.08, MAT.black);
      break;
    // ---- living · bedroom
    case 'coffee':
      B(-W, 0.38, -D, W, 0.42, D, base);
      legs(0.05, 0.05, 0.05, 0.38, dark);
      B(-W + 0.06, 0.1, -D + 0.06, W - 0.06, 0.13, D - 0.06, dark);
      break;
    case 'nightstand':
      B(-W, 0.06, -D, W, d.h, D, base);
      legs(0.03, 0.03, 0.04, 0.06, dark);
      B(-W + 0.03, 0.32, D, W - 0.03, 0.5, D + 0.01, lite);
      B(-0.05, 0.4, D + 0.01, 0.05, 0.42, D + 0.03, MAT.metal);
      break;
    case 'wardrobe':
      B(-W, 0.05, -D, W, d.h, D - 0.02, base);
      B(-W, 0, -D, W, 0.05, D - 0.05, dark);
      for (const sx of [-1, 1]) {
        B(sx < 0 ? -W + 0.01 : 0.005, 0.07, D - 0.02, sx < 0 ? -0.005 : W - 0.01, d.h - 0.02, D, lite);
        mRod(out, fp3(F, sx * 0.06, 0.9, D + 0.03), fp3(F, sx * 0.06, 1.25, D + 0.03), 0.02, MAT.metal);
      }
      break;
    case 'dresser':
      B(-W, 0.08, -D, W, d.h, D - 0.02, base);
      legs(0.04, 0.04, 0.05, 0.08, dark);
      for (let i = 0; i < 4; i++) {
        const y = 0.1 + i * 0.185;
        B(-W + 0.03, y, D - 0.02, W - 0.03, y + 0.17, D, lite);
        B(-0.08, y + 0.075, D, 0.08, y + 0.095, D + 0.02, MAT.metal);
      }
      break;
    case 'floorlamp':
      mCyl(out, F, 'y', [0, 0, 0], 0.17, 0.17, 0.03, 16, base);
      mCyl(out, F, 'y', [0, 0.03, 0], 0.015, 0.015, 1.32, 8, MAT.metal, 0);
      mCyl(out, F, 'y', [0, 1.33, 0], 0.2, 0.13, 0.3, 16, { rgb: [0.92, 0.88, 0.76], two: true }, 0);
      break;
    case 'mirror':
      B(-W, 0.05, -0.025, W, d.h, 0.012, { ...base, rnd: 0.012 });
      for (const [x0, x1, y0, y1] of [
        [-W, W, 0.05, 0.095],
        [-W, W, d.h - 0.045, d.h],
        [-W, -W + 0.045, 0.05, d.h],
        [W - 0.045, W, 0.05, d.h],
      ])
        B(x0, y0, 0, x1, y1, 0.032, base);
      mQuad(
        out,
        [
          fp3(F, -W + 0.04, 0.09, 0.016),
          fp3(F, W - 0.04, 0.09, 0.016),
          fp3(F, W - 0.04, d.h - 0.04, 0.016),
          fp3(F, -W + 0.04, d.h - 0.04, 0.016),
        ],
        { rgb: [0.62, 0.68, 0.72], gloss: 1 },
      );
      for (const sx of [-1, 1])
        mRod(out, fp3(F, sx * (W - 0.06), 1.1, -0.02), fp3(F, sx * (W - 0.06), 0, -D), 0.025, base);
      break;
    case 'piano': {
      const ivory = { rgb: [0.92, 0.91, 0.88] };
      B(-W, 0, -D, W, d.h, -D + 0.34, base);
      B(-W, 0.68, -D + 0.34, W, 0.74, D - 0.06, base);
      B(-W + 0.06, 0.74, -D + 0.36, W - 0.06, 0.765, -D + 0.52, ivory);
      for (let x = -W + 0.1; x < W - 0.1; x += 0.035) B(x, 0.765, -D + 0.36, x + 0.014, 0.78, -D + 0.45, MAT.black);
      for (const sx of [-1, 1]) B(sx * (W - 0.05) - 0.04, 0, D - 0.1, sx * (W - 0.05) + 0.04, 0.68, D - 0.04, base);
      break;
    }
    case 'curtain': {
      mCyl(out, F, 'x', [-W - 0.05, d.h - 0.05, 0], 0.015, 0.015, 2 * W + 0.1, 12, MAT.metal);
      for (const sx of [-1, 1]) mSphere(out, fp3(F, sx * (W + 0.06), d.h - 0.05, 0), 0.028, MAT.metal, 5);
      const n = Math.round(W * 60),
        row = (y, a) =>
          Array.from({ length: n + 1 }, (_, i) => {
            const x = -W + (2 * W * i) / n;
            return [x, y, a * Math.sin(x * 34) + 0.012 * Math.sin(x * 11 + y)];
          });
      mLoft(
        out,
        F,
        [row(0.02, 0.05), row(0.8, 0.046), row(1.6, 0.04), row(d.h - 0.09, 0.03), row(d.h - 0.03, 0.022)],
        { ...base, two: true },
        { open: true },
      );
      break;
    }
    // ---- office · school
    case 'officechair': {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        mRod(out, fp3(F, 0, 0.08, 0), fp3(F, Math.sin(a) * 0.3, 0.06, Math.cos(a) * 0.3), 0.04, MAT.black);
        mSphere(out, fp3(F, Math.sin(a) * 0.3, 0.03, Math.cos(a) * 0.3), 0.03, MAT.black, 5);
      }
      mCyl(out, F, 'y', [0, 0.08, 0], 0.03, 0.03, 0.36, 8, MAT.metal, 0);
      B(-0.25, 0.44, -0.24, 0.25, 0.52, 0.25, base);
      B(-0.23, 0.6, -0.3, 0.23, d.h, -0.24, base);
      mRod(out, fp3(F, 0, 0.5, -0.24), fp3(F, 0, 0.62, -0.28), 0.04, MAT.black);
      for (const sx of [-1, 1]) {
        mRod(out, fp3(F, sx * 0.26, 0.5, 0), fp3(F, sx * 0.26, 0.68, 0), 0.03, MAT.black);
        B(sx * 0.26 - 0.03, 0.68, -0.12, sx * 0.26 + 0.03, 0.7, 0.14, MAT.black);
      }
      break;
    }
    case 'schooldesk': {
      const steel = { rgb: [0.25, 0.3, 0.32] };
      B(-W, 0.72, -D, W, 0.76, D, base);
      legs(0.04, 0.04, 0.03, 0.72, steel);
      B(-W + 0.05, 0.58, -D + 0.05, W - 0.05, 0.6, D - 0.05, steel);
      break;
    }
    case 'whiteboard': {
      const steel = { rgb: [0.6, 0.62, 0.64] };
      B(-W, 0.8, -0.015, W, d.h, 0.015, base);
      for (const [x0, x1, y0, y1] of [
        [-W, W, 0.78, 0.82],
        [-W, W, d.h - 0.03, d.h],
        [-W, -W + 0.03, 0.8, d.h],
        [W - 0.03, W, 0.8, d.h],
      ])
        B(x0, y0, -0.02, x1, y1, 0.02, steel);
      for (const sx of [-1, 1]) {
        mRod(out, fp3(F, sx * (W - 0.1), 0.05, 0), fp3(F, sx * (W - 0.1), 1.4, 0), 0.04, steel);
        B(sx * (W - 0.1) - 0.03, 0, -D, sx * (W - 0.1) + 0.03, 0.05, D, steel);
      }
      break;
    }
    case 'locker':
      B(-W, 0, -D, W, d.h, D - 0.015, base);
      for (let i = 0; i < 3; i++) {
        const x0 = -W + (i * 2 * W) / 3 + 0.01,
          x1 = x0 + (2 * W) / 3 - 0.02;
        B(x0, 0.05, D - 0.015, x1, d.h - 0.03, D, lite);
        for (let k = 0; k < 4; k++)
          B(x0 + 0.06, d.h - 0.2 - k * 0.04, D, x1 - 0.06, d.h - 0.19 - k * 0.04, D + 0.005, dark);
        B(x1 - 0.06, 0.9, D, x1 - 0.03, 1.0, D + 0.02, MAT.metal);
      }
      break;
    case 'filing':
      B(-W, 0, -D, W, d.h, D - 0.015, base);
      for (let i = 0; i < 4; i++) {
        const y = 0.04 + i * 0.315;
        B(-W + 0.02, y, D - 0.015, W - 0.02, y + 0.3, D, lite);
        B(-0.08, y + 0.2, D, 0.08, y + 0.22, D + 0.03, MAT.metal);
      }
      break;
    case 'podium':
      B(-W, 0, -D, W, 0.06, D, dark);
      B(-W + 0.06, 0.06, -D + 0.06, W - 0.06, 1.0, D - 0.06, base);
      B(-W, 1.0, -D, W, d.h, D, lite);
      mRod(out, fp3(F, 0.15, d.h, D - 0.08), fp3(F, 0.1, d.h + 0.3, D + 0.05), 0.012, MAT.black);
      mSphere(out, fp3(F, 0.1, d.h + 0.3, D + 0.05), 0.02, MAT.black, 5);
      break;
    // ---- shop · restaurant
    case 'booth': {
      const vin = { ...base, gloss: 1, rnd: 0.045 },
        n = Math.max(3, Math.round((2 * W) / 0.24)),
        cw = (2 * W) / n;
      for (const sz of [-1, 1]) {
        const z1 = sz * D,
          zs = sz * (D - 0.55),
          bk = sz * (D - 0.13),
          Z = (a, b) => [Math.min(a, b), Math.max(a, b)],
          [za, zb] = Z(z1 - sz * 0.01, zs + sz * 0.04),
          [sa, sb] = Z(bk, zs),
          [ba, bb] = Z(z1 - sz * 0.03, bk - sz * 0.02),
          [ca, cb] = Z(z1, z1 - sz * 0.04);
        B(-W + 0.02, 0, za, W - 0.02, 0.3, zb, MAT.black);
        B(-W, 0.3, sa, W, 0.47, sb, vin);
        B(-W, 0, ca, W, d.h, cb, { rgb: [0.26, 0.17, 0.11], tex: 'wood' });
        for (let i = 0; i < n; i++) B(-W + i * cw + 0.002, 0.46, ba, -W + (i + 1) * cw - 0.002, d.h - 0.02, bb, vin);
      }
      B(-W + 0.1, 0.72, -0.3, W - 0.1, 0.755, 0.3, { rgb: [0.3, 0.2, 0.13], tex: 'wood' });
      mCyl(out, F, 'y', [0, 0.02, 0], 0.04, 0.04, 0.7, 14, MAT.metal, 0);
      mCyl(out, F, 'y', [0, 0, 0], 0.25, 0.23, 0.025, 24, MAT.metal);
      break;
    }
    case 'vending': {
      const z = D - 0.03,
        x0 = -W + 0.07,
        x1 = W - 0.07,
        y0 = 0.72,
        y1 = d.h - 0.12,
        blk = { ...MAT.black, gloss: 1 },
        frame = { ...base, rgb: base.rgb };
      B(-W, 0.04, -D, W, d.h, D - 0.2, frame);
      B(-W + 0.04, 0, -D + 0.04, W - 0.04, 0.04, D - 0.08, MAT.black);
      B(-W, 0.04, D - 0.2, W, y0, z, frame);
      B(-W, y1, D - 0.2, W, d.h, z, frame);
      B(-W, y0, D - 0.2, x0, y1, z, frame);
      B(x1, y0, D - 0.2, W, y1, z, frame);
      B(x0, y0, D - 0.2, x1, y1, D - 0.195, { emit: 6000, dim: 0.07 });
      const n0 = Math.floor(hashRnd(o.id)() * 12);
      for (let r = 0; r < 3; r++) {
        const y = y0 + 0.03 + r * 0.33,
          kind = r === 2 ? 'can' : 'bottle',
          L = DRINKS[kind].split(' ');
        B(x0, y - 0.03, D - 0.19, x1, y, D - 0.06, { rgb: [0.8, 0.81, 0.82] });
        for (let c = 0; c < 9; c++) {
          const x = x0 + 0.055 + (c * (x1 - x0 - 0.11)) / 8,
            h = r === 2 ? 0.135 : 0.225;
          goodsPut(out, F, kind, L[(n0 + r * 5 + (c >> 1)) % L.length], x, y, D - 0.06, 1, { w: 0.068, h, q: 0.026 });
          B(
            x - 0.022,
            y - 0.024,
            D - 0.06,
            x + 0.022,
            y - 0.008,
            D - 0.056,
            c % 4 === 1
              ? { emit: 4000, col: [1, 0.12, 0.06], dim: 0.05 }
              : { emit: 5600, col: [0.2, 0.55, 1], dim: 0.05 },
          );
        }
      }
      mQuad(
        out,
        [fp3(F, x0, y0, D - 0.035), fp3(F, x1, y0, D - 0.035), fp3(F, x1, y1, D - 0.035), fp3(F, x0, y1, D - 0.035)],
        { rgb: [0.6, 0.75, 0.85], alpha: 0.12 },
      );
      B(-W + 0.1, 0.2, z - 0.005, W - 0.34, 0.42, D, blk);
      B(-W + 0.13, 0.23, D - 0.001, W - 0.37, 0.39, D + 0.004, { ...MAT.grey, gloss: 1 });
      B(W - 0.27, 0.36, z - 0.005, W - 0.08, 0.66, D, { ...MAT.grey, gloss: 1 });
      B(W - 0.25, 0.59, D, W - 0.1, 0.635, D + 0.003, { emit: 4000, col: [0.1, 1, 0.4], dim: 0.03 });
      B(W - 0.235, 0.52, D, W - 0.165, 0.535, D + 0.003, MAT.black);
      mCyl(out, F, 'z', [W - 0.125, 0.53, D], 0.014, 0.012, 0.012, 14, MAT.metal);
      B(W - 0.22, 0.4, D - 0.004, W - 0.13, 0.46, D + 0.003, MAT.black);
      break;
    }
    case 'storeshelf': {
      const rnd = hashRnd(o.id),
        lv = [0.15, 0.52, 0.88, 1.23],
        rail = { rgb: [0.3, 0.31, 0.33] },
        S = D - 0.012,
        pick = L => L[Math.floor(rnd() * L.length)]; // each side is one department, from its foot up
      const dept = [
        ['pack', 'bag', 'bag', 'bag'],
        ['pack', 'cup', 'cup', 'bag'],
        ['bottle', 'can', 'can', 'pack'],
        ['pack', 'bottle', 'pack', 'pack'],
        ['pack', 'pack', 'bag', 'cup'],
      ];
      B(-W + 0.02, 0.08, -0.012, W - 0.02, d.h, 0.012, base);
      B(-W + 0.03, 0, -D + 0.05, W - 0.03, 0.1, D - 0.05, MAT.grey);
      for (const sx of [-1, 1]) B(sx * W - (sx > 0 ? 0.024 : 0), 0, -D, sx * W + (sx > 0 ? 0 : 0.024), d.h, D, base);
      for (const sz of [-1, 1]) {
        const Q = pick(dept);
        lv.forEach((y, i) => {
          B(-W + 0.024, y - 0.02, sz > 0 ? 0.012 : -S, W - 0.024, y, sz > 0 ? S : -0.012, base);
          B(-W + 0.024, y - 0.036, sz > 0 ? S : -S - 0.003, W - 0.024, y - 0.001, sz > 0 ? S + 0.003 : -S, rail);
          goodsRow(out, F, {
            x0: -W + 0.035,
            x1: W - 0.035,
            y,
            z: sz * (S + 0.003),
            dir: sz,
            dep: S - 0.012,
            room: (lv[i + 1] || d.h + 0.02) - y - 0.02,
            kinds: i ? [Q[i], Q[i], Q[i], 'pack'] : [Q[0]],
            rnd,
            big: !i,
            tags: true,
          });
        });
      }
      break;
    }
    case 'register': {
      const top = d.h - 0.02,
        belt = { rgb: [0.03, 0.03, 0.032] };
      B(-W, 0.06, -D, W, 0.86, D, base);
      B(-W + 0.03, 0, -D + 0.03, W - 0.03, 0.06, D - 0.04, MAT.black);
      B(-W - 0.015, 0.86, -D - 0.01, W + 0.015, 0.92, D + 0.015, { ...lite, rgb: [0.62, 0.63, 0.64] });
      B(-W, 0.62, D, W, 0.7, D + 0.006, { rgb: [0.62, 0.08, 0.06], gloss: 1 });
      B(-W + 0.05, 0.92, -D + 0.09, 0.1, 0.945, D - 0.09, belt);
      for (const x of [-W + 0.05, 0.1])
        mCyl(out, F, 'z', [x, 0.93, -D + 0.09], 0.016, 0.016, 2 * D - 0.18, 14, MAT.metal);
      B(0.16, 0.92, -0.12, 0.38, 0.93, 0.12, { rgb: [0.05, 0.06, 0.07], gloss: 1 });
      B(0.2, 0.93, -0.012, 0.34, 0.932, 0.012, { emit: 3000, col: [1, 0.05, 0.03], dim: 0.05 });
      mCyl(out, F, 'y', [0.5, 0.92, -0.16], 0.08, 0.075, 0.015, 22, MAT.black);
      mRod(out, fp3(F, 0.5, 0.93, -0.16), fp3(F, 0.5, 1.12, -0.16), 0.03, MAT.black);
      {
        const Fm = dirFrame(fp3(F, 0.5, 1.2, -0.15), fv3(F, 0, 0.22, -1));
        mBox(out, Fm, -0.17, -0.12, -0.015, 0.17, 0.12, 0.015, {
          ...MAT.black,
          rnd: 0.008,
          front: { emit: 6000, col: [0.35, 0.6, 1], dim: 0.05 },
        });
      }
      B(0.52, 0.92, 0.1, 0.6, 0.945, 0.24, { ...MAT.black, rnd: 0.008 });
      B(0.53, 0.945, 0.12, 0.59, 0.948, 0.17, { emit: 5600, dim: 0.03 });
      break;
    }
    // ---- bathroom
    case 'bathtub': {
      const e = 4.5,
        n = 40;
      mLoft(
        out,
        F,
        [
          [0, W * 0.88, D * 0.76],
          [0.05, W * 0.9, D * 0.8],
          [0.4, W * 0.97, D * 0.95],
          [d.h - 0.03, W, D],
          [d.h - 0.03, W, D],
          [d.h, W - 0.004, D - 0.004],
          [d.h, W - 0.004, D - 0.004],
          [d.h, W - 0.06, D - 0.06],
          [d.h - 0.012, W - 0.072, D - 0.072],
          [0.3, W * 0.86, D * 0.74],
          [0.16, W * 0.78, D * 0.62],
          [0.12, W * 0.6, D * 0.42],
          [0.115, 0.02, 0.02],
        ].map(([y, a, b]) => ringY(y, a, b, 0, 0, e, n)),
        base,
      );
      mCyl(out, F, 'y', [W * 0.45, 0.118, 0], 0.025, 0.025, 0.004, 16, MAT.metal);
      mRod(out, fp3(F, -W + 0.05, d.h, 0), fp3(F, -W + 0.05, d.h + 0.16, 0), 0.028, MAT.metal);
      mRod(out, fp3(F, -W + 0.04, d.h + 0.155, 0), fp3(F, -W + 0.21, d.h + 0.135, 0), 0.026, MAT.metal);
      for (const z of [-0.09, 0.09]) mCyl(out, F, 'y', [-W + 0.05, d.h, z], 0.022, 0.018, 0.045, 14, MAT.metal);
      break;
    }
    case 'toilet': {
      const w2 = { ...base, rnd: 0.025 },
        c = 0.07;
      mLoft(
        out,
        F,
        [
          [0, 0.105, 0.2, 0],
          [0.03, 0.105, 0.2, 0],
          [0.16, 0.1, 0.19, 0.01],
          [0.28, 0.14, 0.23, 0.05],
          [0.36, 0.178, 0.262, c],
          [0.395, 0.182, 0.267, c],
          [0.395, 0.182, 0.267, c],
          [0.402, 0.175, 0.26, c],
          [0.4, 0.13, 0.2, c],
          [0.37, 0.122, 0.19, c],
          [0.28, 0.1, 0.15, c],
          [0.22, 0.05, 0.07, c],
          [0.215, 0.004, 0.004, c],
        ].map(([y, a, b, z]) => ringY(y, a, b, 0, z, 2.3, 32)),
        base,
      );
      mLoft(
        out,
        F,
        [
          [0.404, 0.12, 0.185],
          [0.404, 0.186, 0.27],
          [0.416, 0.19, 0.274],
          [0.427, 0.18, 0.264],
          [0.427, 0.13, 0.196],
          [0.416, 0.12, 0.185],
        ].map(([y, a, b]) => ringY(y, a, b, 0, c, 2.3, 32)),
        { ...base, gloss: 1 },
      );
      B(-0.16, 0.3, -D + 0.02, 0.16, 0.4, -0.12, w2);
      B(-W, 0.4, -D, W, d.h - 0.035, -D + 0.19, w2);
      B(-W - 0.008, d.h - 0.035, -D - 0.004, W + 0.008, d.h, -D + 0.198, { ...base, rnd: 0.014 });
      mCyl(out, F, 'y', [0, d.h, -D + 0.095], 0.022, 0.022, 0.008, 16, MAT.metal);
      B(-0.172, 0.43, -D + 0.195, 0.172, 0.76, -D + 0.222, { ...base, rnd: 0.012, gloss: 1 });
      break;
    }
    case 'sink': {
      mLoft(
        out,
        F,
        [
          [0, 0.115, 0.1],
          [0.04, 0.11, 0.095],
          [0.3, 0.075, 0.07],
          [0.6, 0.09, 0.08],
          [0.74, 0.13, 0.11],
        ].map(([y, a, b]) => ringY(y, a, b, 0, -0.03, 2.4, 24)),
        base,
      );
      mLoft(
        out,
        F,
        [
          [0.7, W * 0.42, D * 0.42],
          [0.74, W * 0.72, D * 0.74],
          [0.82, W * 0.97, D * 0.96],
          [d.h - 0.012, W, D],
          [d.h - 0.012, W, D],
          [d.h, W - 0.008, D - 0.008],
          [d.h, W - 0.008, D - 0.008],
        ]
          .map(([y, a, b]) => ringY(y, a, b, 0, 0, 4, 36))
          .concat(
            [
              [d.h, W - 0.055, D * 0.66],
              [d.h - 0.015, W - 0.065, D * 0.63],
              [0.78, W * 0.62, D * 0.48],
              [0.745, W * 0.3, D * 0.22],
              [0.74, 0.004, 0.004],
            ].map(([y, a, b]) => ringY(y, a, b, 0, 0.045, 3, 36)),
          ),
        base,
      );
      mCyl(out, F, 'y', [0, 0.746, 0.045], 0.02, 0.02, 0.004, 14, MAT.metal);
      mCyl(out, F, 'y', [0, d.h, -D + 0.06], 0.026, 0.02, 0.03, 16, MAT.metal);
      mRod(out, fp3(F, 0, d.h, -D + 0.06), fp3(F, 0, d.h + 0.14, -D + 0.06), 0.028, MAT.metal);
      mRod(out, fp3(F, 0, d.h + 0.132, -D + 0.05), fp3(F, 0, d.h + 0.1, -D + 0.19), 0.024, MAT.metal);
      mRod(out, fp3(F, 0, d.h + 0.14, -D + 0.06), fp3(F, 0.055, d.h + 0.165, -D + 0.05), 0.012, MAT.metal);
      break;
    }
    // ---- set pieces · film set
    case 'stairs': {
      const n = 9,
        run = (2 * D) / n,
        rise = d.h / n;
      for (let i = 0; i < n; i++) B(-W, 0, -D + i * run, W, (n - i) * rise, -D + (i + 1) * run, i % 2 ? base : lite);
      break;
    }
    case 'riser':
      B(-W, 0.02, -D, W, d.h, D, base);
      B(-W + 0.03, 0, -D + 0.03, W - 0.03, 0.02, D - 0.03, MAT.black);
      B(-W, d.h - 0.02, -D, W, d.h, D, { rgb: [0.25, 0.25, 0.26] });
      break;
    case 'pillar':
      B(-W, 0, -D, W, d.h, D, base);
      B(-W - 0.03, 0, -D - 0.03, W + 0.03, 0.12, D + 0.03, lite);
      B(-W - 0.03, d.h - 0.1, -D - 0.03, W + 0.03, d.h, D + 0.03, lite);
      break;
    case 'backdrop': {
      const steel = MAT.black;
      for (const sx of [-1, 1]) {
        mRod(out, fp3(F, sx * (W - 0.05), 0, -D + 0.1), fp3(F, sx * (W - 0.05), d.h, -D + 0.1), 0.035, steel);
        for (const a of [-1, 1])
          mRod(
            out,
            fp3(F, sx * (W - 0.05), 0.6, -D + 0.1),
            fp3(F, sx * (W - 0.05) + a * 0.3, 0, -D + 0.1 + (a > 0 ? 0.3 : -0.05)),
            0.025,
            steel,
          );
      }
      mCyl(out, F, 'x', [-W, d.h - 0.06, -D + 0.12], 0.05, 0.05, 2 * W, 12, steel); // one sheet of paper: down from its roll, round the bend and out over the floor, so a figure stands on it with no line behind
      const R = 0.5,
        z0 = -D + 0.17,
        prof = [
          [d.h - 0.1, z0],
          [1.6, z0],
          [R, z0],
          ...Array.from({ length: 10 }, (_, i) => {
            const a = (((i + 1) / 10) * Math.PI) / 2;
            return [0.012 + (R - 0.012) * (1 - Math.sin(a)), z0 + R * (1 - Math.cos(a))];
          }),
          [0.012, D + 0.6],
          [0.012, D + 1.25],
        ];
      mLoft(
        out,
        F,
        prof.map(([y, z]) => [1, 0.33, -0.33, -1].map(x => [x * (W - 0.1), y, z])),
        { ...base, two: true },
        { open: true },
      );
      break;
    }
    case 'director': {
      const wd = { rgb: [0.35, 0.25, 0.16] };
      for (const sz of [-1, 1]) {
        mRod(out, fp3(F, -W + 0.03, 0, sz * (D - 0.03)), fp3(F, W - 0.03, 0.48, -sz * (D - 0.03)), 0.03, wd);
        mRod(out, fp3(F, W - 0.03, 0, sz * (D - 0.03)), fp3(F, -W + 0.03, 0.48, -sz * (D - 0.03)), 0.03, wd);
      }
      B(-W + 0.03, 0.46, -D + 0.03, W - 0.03, 0.5, D - 0.03, base);
      for (const sx of [-1, 1]) {
        mRod(out, fp3(F, sx * (W - 0.03), 0.48, -D + 0.04), fp3(F, sx * (W - 0.03), d.h, -D + 0.04), 0.03, wd);
        B(sx * (W - 0.03) - 0.03, 0.68, -D + 0.04, sx * (W - 0.03) + 0.03, 0.71, D - 0.04, wd);
      }
      B(-W + 0.03, 0.85, -D + 0.03, W - 0.03, d.h - 0.02, -D + 0.05, base);
      break;
    }
    case 'monitorcart': {
      const steel = MAT.grey;
      B(-W, 0.15, -D, W, 0.18, D, steel);
      B(-W, 0.8, -D, W, 0.83, D, steel);
      for (const [sx, sz] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ]) {
        mRod(
          out,
          fp3(F, sx * (W - 0.03), 0.08, sz * (D - 0.03)),
          fp3(F, sx * (W - 0.03), 0.95, sz * (D - 0.03)),
          0.03,
          steel,
        );
        mSphere(out, fp3(F, sx * (W - 0.03), 0.05, sz * (D - 0.03)), 0.05, MAT.black, 5);
      }
      mRod(out, fp3(F, 0, 0.83, 0), fp3(F, 0, 1.02, 0), 0.04, MAT.black);
      B(-0.33, 1.02, -0.06, 0.33, d.h, 0.0, { ...MAT.black, front: { rgb: [0.18, 0.28, 0.4] } });
      B(-0.2, 0.83, 0.05, 0.2, 0.95, 0.25, MAT.black);
      break;
    }
    case 'cstand': {
      const st = { ...MAT.metal, rgb: MAT.metal.rgb },
        V = (x, y, z) => fp3(F, x, y, z),
        blk = MAT.black; // turtle base with its three legs at three heights, a column of three risers, grip head and arm
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2,
          s = Math.sin(a),
          c = Math.cos(a),
          y = 0.17 + i * 0.055,
          L = [
            [0.02, y],
            [0.15, y],
            [0.19, y - 0.015],
            [0.27, 0.035],
            [0.3, 0.014],
            [0.345, 0.012],
          ];
        for (let k = 0; k < 5; k++)
          mRod(out, V(s * L[k][0], L[k][1], c * L[k][0]), V(s * L[k + 1][0], L[k + 1][1], c * L[k + 1][0]), 0.024, st);
        for (let k = 1; k < 5; k++) mSphere(out, V(s * L[k][0], L[k][1], c * L[k][0]), 0.012, st, 5);
        mSphere(out, V(s * 0.345, 0.013, c * 0.345), 0.014, blk, 5);
        mCyl(out, F, 'y', [0, y - 0.022, 0], 0.028, 0.028, 0.044, 18, st);
      }
      for (const [y0, y1, r] of [
        [0.13, 1.0, 0.0175],
        [1.0, 1.52, 0.015],
        [1.52, d.h, 0.0127],
      ])
        mCyl(out, F, 'y', [0, y0, 0], r, r, y1 - y0, 16, st);
      const knob = (x, y, z) => {
        mRod(out, V(x, y, z), V(x + 0.05, y, z), 0.012, st);
        mRod(out, V(x + 0.05, y - 0.028, z), V(x + 0.05, y + 0.028, z), 0.011, blk);
      };
      for (const y of [0.985, 1.505]) {
        mCyl(out, F, 'y', [0, y - 0.03, 0], 0.024, 0.024, 0.055, 18, blk);
        knob(0.02, y - 0.004, 0);
      }
      const head = z => {
        mCyl(out, F, 'x', [-0.024, 1.95, z], 0.032, 0.032, 0.02, 24, st);
        mCyl(out, F, 'x', [0.004, 1.95, z], 0.032, 0.032, 0.02, 24, st);
        mCyl(out, F, 'x', [-0.005, 1.95, z], 0.024, 0.024, 0.01, 18, blk);
        knob(0.024, 1.95, z);
      };
      head(0);
      mCyl(out, F, 'z', [0.014, 1.972, -0.1], 0.008, 0.008, 1.0, 12, st);
      head(0.89);
      break;
    }
    // ---- outdoor · nature
    case 'pine': {
      const bark = { rgb: [0.27, 0.18, 0.11] };
      mCyl(out, F, 'y', [0, 0, 0], 0.16, 0.1, 2.2, 10, bark, 0);
      [
        [1.6, 1.1, 1.8],
        [2.9, 0.85, 1.6],
        [4.1, 0.6, 1.5],
        [5.1, 0.35, 1.0],
      ].forEach(([y, r, h], i) => mCyl(out, F, 'y', [0, y - 0.6, 0], r * 1.0, 0.02, h, 9, i % 2 ? base : dark));
      break;
    }
    case 'hedge': {
      const rnd = hashRnd(o.id);
      B(-W, 0, -D, W, d.h - 0.15, D, base);
      for (let x = -W + 0.2; x < W; x += 0.35)
        mSphere(out, fp3(F, x, d.h - 0.2, (rnd() - 0.5) * 0.1), 0.28, x % 0.7 < 0.35 ? base : dark, 5);
      break;
    }
    case 'flowerbed': {
      const rnd = hashRnd(o.id),
        soil = { rgb: [0.18, 0.12, 0.08] },
        pal = [
          [0.85, 0.15, 0.25],
          [0.95, 0.85, 0.2],
          [0.9, 0.5, 0.7],
          [0.9, 0.9, 0.9],
          [0.55, 0.3, 0.75],
        ];
      B(-W, 0, -D, W, 0.3, -D + 0.08, base);
      B(-W, 0, D - 0.08, W, 0.3, D, base);
      B(-W, 0, -D, -W + 0.08, 0.3, D, base);
      B(W - 0.08, 0, -D, W, 0.3, D, base);
      B(-W + 0.08, 0, -D + 0.08, W - 0.08, 0.26, D - 0.08, soil);
      if (!o.bare)
        for (let i = 0; i < 18; i++) {
          const x = -W + 0.15 + rnd() * (2 * W - 0.3),
            z = -D + 0.15 + rnd() * (2 * D - 0.3);
          mSphere(out, fp3(F, x, 0.33, z), 0.07, { rgb: [0.15, 0.35, 0.12] }, 4);
          mSphere(out, fp3(F, x, 0.4, z), 0.045, { rgb: pal[i % pal.length] }, 4);
        }
      break;
    }
    case 'log': {
      const cut = { rgb: [0.62, 0.47, 0.3], tex: 'wood' },
        rnd = hashRnd(o.id),
        b = Array.from({ length: 22 }, () => 0.94 + rnd() * 0.12),
        R = [];
      for (let i = 0; i <= 10; i++) {
        const x = -W + (i / 10) * 2 * W,
          r = 0.215 - i * 0.0015 + 0.006 * Math.sin(i * 2.1);
        R.push(
          Array.from({ length: 22 }, (_, j) => {
            const a = (j / 22) * Math.PI * 2;
            return [x, 0.218 + Math.sin(a) * r * b[j], Math.cos(a) * r * b[j]];
          }),
        );
      }
      mLoft(out, F, R, i => (i < 0 || i >= 10 ? cut : base), { caps: 3 });
      mCyl(out, F, 'y', [W * 0.3, 0.36, 0.02], 0.045, 0.035, 0.13, 12, { ...base, cap1: cut }, 2);
      break;
    }
    case 'tent': {
      const n = 36,
        K = [
          [0, 1],
          [0.12, 0.985],
          [0.32, 0.92],
          [0.54, 0.8],
          [0.72, 0.63],
          [0.86, 0.43],
          [0.95, 0.24],
          [1, 0.02],
        ],
        door = { ...dark, two: true },
        fly = { ...base, two: true };
      mLoft(
        out,
        F,
        K.map(([t, k]) => ringY(t * d.h * 0.97, W * k, D * k, 0, 0, 5.5 - 3 * t, n)),
        (i, j) => (i < 5 && j >= 7 && j <= 10 ? door : fly),
      );
      for (const [sx, sz] of [
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1],
      ]) {
        let p = null;
        for (const [t, k] of K) {
          const c = Math.SQRT1_2 ** (2 / (5.5 - 3 * t)) * 1.012,
            q = fp3(F, sx * W * k * c, t * d.h * 0.97 + 0.012, sz * D * k * c);
          if (p) mRod(out, p, q, 0.018, MAT.grey);
          p = q;
        }
      } // the poles run up the four corners
      B(-W + 0.02, 0, -D + 0.02, W - 0.02, 0.012, D - 0.02, MAT.black);
      break;
    }
    case 'campfire': {
      const rnd = hashRnd(o.id);
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2;
        mSphere(out, fp3(F, Math.sin(a) * 0.5, 0.08, Math.cos(a) * 0.5), 0.13 + rnd() * 0.03, i % 2 ? base : dark, 5);
      }
      fireFaces(out, F);
      break;
    }
    // ---- outdoor · street
    case 'busstop': {
      const glass = { rgb: [0.55, 0.68, 0.78], alpha: 0.25 };
      for (const sx of [-1, 1])
        for (const sz of [-1, 1])
          mRod(
            out,
            fp3(F, sx * (W - 0.05), 0, sz * (D - 0.05)),
            fp3(F, sx * (W - 0.05), d.h - 0.1, sz * (D - 0.05)),
            0.07,
            base,
          );
      B(-W, d.h - 0.12, -D, W, d.h, D, base);
      mQuad(
        out,
        [
          fp3(F, -W + 0.05, 0.15, -D + 0.05),
          fp3(F, W - 0.05, 0.15, -D + 0.05),
          fp3(F, W - 0.05, d.h - 0.15, -D + 0.05),
          fp3(F, -W + 0.05, d.h - 0.15, -D + 0.05),
        ],
        glass,
      );
      B(-W + 0.3, 0.42, -D + 0.08, W - 0.3, 0.46, -D + 0.45, MAT.metal);
      B(W - 0.05, 0.5, -D + 0.05, W + 0.01, 2.0, -D + 0.8, { css: '#2E6BD6' });
      break;
    }
    case 'trafficlight':
      mCyl(out, F, 'y', [0, 0, 0], 0.07, 0.06, 3.0, 10, base, 0);
      B(-0.16, 2.9, -0.13, 0.16, 3.6, 0.13, MAT.black);
      ['#E5483A', '#F2B22E', '#2FBF71'].forEach((c, i) =>
        mCyl(out, F, 'z', [0, 3.47 - i * 0.22, 0.13], 0.08, 0.08, 0.02, 12, { css: c, glow: i === 0 }),
      );
      break;
    case 'streetsign':
      mCyl(out, F, 'y', [0, 0, 0], 0.035, 0.035, 2.4, 8, MAT.metal, 0);
      B(-W, 1.7, 0.035, W, d.h, 0.06, base);
      B(-W + 0.04, 1.74, 0.06, W - 0.04, d.h - 0.04, 0.065, { rgb: [0.92, 0.92, 0.9] });
      break;
    case 'bollard':
      mCyl(out, F, 'y', [0, 0, 0], W, W * 0.9, d.h, 12, base);
      mCyl(out, F, 'y', [0, d.h * 0.7, 0], W * 0.93, W * 0.93, 0.08, 12, MAT.black, 0);
      break;
    case 'guardrail': {
      for (let x = -W + 0.1; x <= W; x += 1.4) {
        B(x - 0.05, 0, -0.05, x + 0.05, d.h, 0.0, dark);
        B(x - 0.05, d.h - 0.34, 0.0, x + 0.05, d.h - 0.06, 0.045, dark);
      }
      const prof = [
        [0.31, 0.055],
        [0.3, 0.045],
        [0.272, 0.05],
        [0.235, 0.115],
        [0.2, 0.125],
        [0.17, 0.1],
        [0.155, 0.062],
        [0.14, 0.1],
        [0.11, 0.125],
        [0.075, 0.115],
        [0.038, 0.05],
        [0.01, 0.045],
        [0, 0.055],
      ];
      mLoft(
        out,
        F,
        [-W, -W / 3, W / 3, W].map(x => prof.map(([y, z]) => [x, d.h - 0.355 + y, z])),
        { ...MAT.metal, rgb: MAT.metal.rgb, two: true },
        { open: true },
      );
      for (let x = -W + 0.1; x <= W; x += 1.4) mCyl(out, F, 'z', [x, d.h - 0.2, 0.062], 0.016, 0.014, 0.012, 10, dark);
      break;
    }
    case 'crosswalk':
      for (let i = 0, n = 8; i < n; i++) {
        const x0 = -W + (i * 2 * W) / n;
        B(x0, 0, -D, x0 + W / n, d.h, D, base);
      }
      break;
    case 'motorbike': {
      const V = (y, z, x = 0) => fp3(F, x, y, z),
        pt = { rgb: [0.42, 0.05, 0.05], gloss: 1 },
        seat = { rgb: [0.03, 0.03, 0.032], rnd: 0.035 },
        eng = { ...MAT.metal, rnd: 0.02 };
      for (const z of [-0.68, 0.69]) {
        mTyre(out, F, [0, 0.31, z], 0.245, 0.068, { rgb: [0.025, 0.025, 0.027] }, 36, 0.95);
        mTyre(out, F, [0, 0.31, z], 0.185, 0.016, MAT.metal, 32);
        mCyl(out, F, 'x', [-0.07, 0.31, z], 0.045, 0.045, 0.14, 18, MAT.metal);
        mCyl(out, F, 'x', [0.055, 0.31, z], 0.12, 0.12, 0.006, 28, MAT.grey);
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2;
          mRod(out, V(0.31, z), V(0.31 + Math.cos(a) * 0.18, z + Math.sin(a) * 0.18), 0.03, MAT.grey);
        }
      }
      B(-0.13, 0.24, -0.2, 0.13, 0.46, 0.24, eng);
      for (const [z, t] of [
        [0.1, 0.12],
        [-0.08, -0.1],
      ])
        for (let i = 0; i < 5; i++)
          mCyl(
            out,
            F,
            'y',
            [0, 0.46 + i * 0.035, z + t * i * 0.12],
            0.085,
            0.085,
            0.022,
            22,
            i % 2 ? MAT.grey : MAT.metal,
          );
      mLoft(
        out,
        F,
        [
          [-0.16, 0.05, 0.04, 0.76],
          [-0.13, 0.1, 0.075, 0.765],
          [0.02, 0.145, 0.105, 0.785],
          [0.2, 0.16, 0.12, 0.8],
          [0.34, 0.12, 0.1, 0.8],
          [0.4, 0.05, 0.05, 0.79],
        ].map(([z, a, b, y]) => ringZ(z, a, b, 0, y, 2.4, 24)),
        pt,
        { caps: 3 },
      );
      mCyl(out, F, 'y', [0, 0.91, 0.18], 0.035, 0.035, 0.012, 18, MAT.metal);
      B(-0.14, 0.7, -0.6, 0.14, 0.785, -0.1, seat);
      B(-0.12, 0.76, -0.62, 0.12, 0.83, -0.32, seat);
      B(-0.1, 0.62, -0.86, 0.1, 0.66, -0.4, { ...pt, rnd: 0.018 });
      B(-0.05, 0.66, -0.88, 0.05, 0.7, -0.84, { css: '#E5483A' });
      B(-0.115, 0.48, -0.42, 0.115, 0.68, -0.16, { ...pt, rnd: 0.03 });
      for (const x of [-1, 1]) {
        mRod(out, V(0.31, 0.69, x * 0.09), V(0.86, 0.5, x * 0.09), 0.042, MAT.metal);
        mRod(out, V(0.31, -0.68, x * 0.09), V(0.36, -0.15, x * 0.09), 0.04, MAT.black);
        mRod(out, V(0.33, -0.6, x * 0.11), V(0.66, -0.42, x * 0.11), 0.05, MAT.grey);
        mRod(out, V(0.98, 0.46, x * 0.03), V(1.05, 0.4, x * 0.22), 0.024, MAT.metal);
        mRod(out, V(1.05, 0.4, x * 0.22), V(1.03, 0.33, x * 0.36), 0.034, { rgb: [0.03, 0.03, 0.032] });
        mRod(out, V(1.05, 0.4, x * 0.2), V(1.14, 0.42, x * 0.27), 0.01, MAT.black);
        mCyl(out, F, 'z', [x * 0.29, 1.14, 0.42], 0.045, 0.04, 0.016, 18, MAT.black);
      }
      mLoft(
        out,
        F,
        [
          [0.3, 0.05],
          [0.42, 0.075],
          [0.6, 0.08],
          [0.78, 0.075],
          [0.9, 0.05],
        ].map(([z, w]) => {
          const a = Math.asin(clamp((z - 0.69) / 0.34, -1, 1));
          return [
            [-w, 0.31 + Math.cos(a) * 0.34 - 0.02, z],
            [0, 0.31 + Math.cos(a) * 0.34 + 0.012, z],
            [w, 0.31 + Math.cos(a) * 0.34 - 0.02, z],
          ];
        }),
        { ...pt, two: true },
        { open: true },
      );
      mCyl(out, F, 'z', [0, 0.88, 0.52], 0.075, 0.09, 0.1, 24, {
        ...MAT.black,
        cap1: { rgb: [0.85, 0.86, 0.84], gloss: 1 },
      });
      mRod(out, V(0.78, 0.46), V(0.99, 0.46), 0.05, MAT.black);
      mRod(out, V(0.5, 0.2, 0.12), V(0.24, 0.12, 0.14), 0.04, MAT.metal);
      mRod(out, V(0.24, 0.13, 0.14), V(0.28, -0.35, 0.15), 0.04, MAT.metal);
      mRod(out, V(0.28, -0.32, 0.15), V(0.36, -0.85, 0.16), 0.08, MAT.metal);
      break;
    }
    case 'van': {
      const pt = { ...base, gloss: 1 },
        trim = { rgb: [0.03, 0.03, 0.035] },
        t = d.h - 0.02,
        w = W,
        r = W - 0.12;
      const S = [
        [-D + 0.02, 0.42, 1.05, t - 0.14, w - 0.05, r - 0.05],
        [-D + 0.08, 0.36, 1.08, t - 0.05, w - 0.01, r],
        [-2.2, 0.34, 1.08, t, w, r],
        [-1.42, 0.34, 1.08, t, w, r],
        [-1.34, 0.34, 1.08, t, w, r],
        [-0.5, 0.34, 1.08, t, w, r],
        [-0.42, 0.34, 1.08, t, w, r],
        [0.45, 0.34, 1.07, t, w, r],
        [0.53, 0.34, 1.07, t, w, r],
        [1.02, 0.34, 1.05, t - 0.03, w, r - 0.01],
        [1.12, 0.34, 1.05, t - 0.09, w, r - 0.02],
        [1.88, 0.34, 1.0, 1.13, w - 0.01, w - 0.1],
        [2.3, 0.36, 0.86, 0.98, w - 0.05, w - 0.17],
        [2.47, 0.4, 0.72, 0.84, w - 0.12, w - 0.26],
        [D - 0.02, 0.44, 0.62, 0.72, w - 0.22, w - 0.36],
      ];
      mCarSkin(
        out,
        F,
        S,
        pt,
        trim,
        i => [2, 4, 6, 8].includes(i),
        i => i === 10,
      );
      B(-0.62, 1.12, -D + 0.0, 0.62, t - 0.28, -D + 0.075, { rgb: [0.02, 0.026, 0.032], gloss: 1, rnd: 0.02 });
      B(-W + 0.05, 0.28, -D - 0.03, W - 0.05, 0.5, -D + 0.12, { ...trim, rnd: 0.05 });
      B(-W + 0.12, 0.26, D - 0.2, W - 0.12, 0.5, D + 0.03, { ...trim, rnd: 0.06 });
      B(-0.42, 0.55, D - 0.06, 0.42, 0.66, D + 0.0, { ...MAT.black, rnd: 0.02 });
      for (const x of [-1, 1]) {
        B(x * 0.62 - 0.17, 0.62, D - 0.16, x * 0.62 + 0.17, 0.76, D - 0.035, {
          rgb: [0.85, 0.86, 0.84],
          gloss: 1,
          rnd: 0.04,
        });
        B(x * (W - 0.1) - 0.05, 0.75, -D - 0.005, x * (W - 0.1) + 0.05, 1.1, -D + 0.08, { css: '#E5483A' });
        B(x * (W + 0.06) - 0.06, 1.05, 1.25, x * (W + 0.06) + 0.06, 1.24, 1.36, { ...MAT.black, rnd: 0.035 });
        B(x * W - 0.004, 0.9, -0.3, x * W + 0.012, 0.93, -0.16, MAT.black);
        B(x * W - 0.004, 0.9, 0.58, x * W + 0.012, 0.93, 0.72, MAT.black);
        for (const z of [-D + 0.95, D - 0.92]) {
          mCyl(out, F, 'x', [x > 0 ? W - 0.24 : -W - 0.004, 0.35, z], 0.385, 0.385, 0.244, 32, {
            rgb: [0.015, 0.015, 0.017],
          });
          mWheel(out, F, x * (W - 0.08), 0.335, z, 0.335, 0.22, MAT.metal);
        }
      }
      break;
    }
    case 'stall': {
      const tarp = { ...base, tex: 'fab', two: true },
        wd = { rgb: [0.45, 0.32, 0.2], tex: 'wood' };
      for (const sx of [-1, 1])
        for (const sz of [-1, 1])
          mRod(
            out,
            fp3(F, sx * (W - 0.05), 0, sz * (D - 0.05)),
            fp3(F, sx * (W - 0.05), d.h - 0.2, sz * (D - 0.05)),
            0.05,
            MAT.metal,
          );
      const roof = Array.from({ length: 13 }, (_, i) => {
        const t = i / 12,
          z = -D - 0.12 + t * (2 * D + 0.24),
          y = d.h - 0.24 + 0.24 * Math.sin(t * Math.PI) ** 0.8;
        return Array.from({ length: 9 }, (_, j) => [
          -W - 0.1 + (j / 8) * (2 * W + 0.2),
          y - 0.012 * Math.sin((j / 8) * Math.PI * 4) ** 2,
          z,
        ]);
      });
      mLoft(out, F, roof, tarp, { open: true });
      for (const z of [-D - 0.12, D + 0.12])
        mLoft(
          out,
          F,
          [d.h - 0.24, d.h - 0.45].map((y, i) =>
            Array.from({ length: 49 }, (_, j) => [
              -W - 0.1 + (j / 48) * (2 * W + 0.2),
              y - (i ? 0.03 * Math.abs(Math.sin((j / 48) * Math.PI * 8)) : 0),
              z + (i ? 0.01 * Math.sign(z) : 0),
            ]),
          ),
          tarp,
          { open: true },
        );
      for (const x of [-W, W])
        mLoft(
          out,
          F,
          [d.h - 0.22, 1.6, 0.9].map((y, i) =>
            Array.from({ length: 25 }, (_, j) => [x + 0.012 * i * Math.sin(j * 0.9), y, -D + (j / 24) * 2 * D]),
          ),
          tarp,
          { open: true },
        );
      B(-W + 0.1, 0, D - 0.6, W - 0.1, 0.85, D - 0.1, wd);
      B(-W + 0.1, 0.85, D - 0.62, W - 0.1, 0.9, D - 0.05, { ...MAT.metal, rgb: [0.62, 0.62, 0.61] });
      break;
    }
    // ---- warehouse · construction
    case 'crate':
      B(-W, 0, -D, W, d.h, D, base);
      for (const y of [0.04, d.h / 2, d.h - 0.06])
        for (const sz of [-1, 1]) B(-W - 0.005, y, sz * D - 0.005, W + 0.005, y + 0.05, sz * D + 0.005, dark);
      break;
    case 'barrel':
      mCyl(out, F, 'y', [0, 0, 0], W, W, d.h, 16, { ...base, cap1: { rgb: base.rgb.map(v => v * 0.8) } });
      for (const y of [0.28, 0.6]) mCyl(out, F, 'y', [0, y, 0], W + 0.01, W + 0.01, 0.03, 16, dark, 0);
      break;
    case 'pallet':
      for (const y of [0, d.h - 0.025])
        for (let i = 0, n = y ? 7 : 3; i < n; i++) {
          const z0 = -D + (i * (2 * D - 0.1)) / (n - 1);
          B(-W, y, z0, W, y + 0.025, z0 + 0.1, base);
        }
      for (const sx of [-1, 0, 1]) B(sx * (W - 0.05) - 0.05, 0.025, -D, sx * (W - 0.05) + 0.05, d.h - 0.025, D, dark);
      break;
    case 'ladder': {
      for (const sz of [-1, 1]) {
        for (const sx of [-1, 1])
          mRod(out, fp3(F, sx * (W - 0.03), 0, sz * D), fp3(F, sx * (W - 0.06), d.h, sz * 0.05), 0.04, base);
        if (sz > 0)
          for (let i = 1; i < 6; i++) {
            const t = i / 6,
              z = D * (1 - t) + 0.05 * t;
            B(-W + 0.04 + t * 0.03, t * d.h - 0.015, z - 0.04, W - 0.04 - t * 0.03, t * d.h + 0.015, z + 0.04, base);
          }
      }
      B(-W, d.h - 0.04, -0.12, W, d.h, 0.12, { css: '#E8A317' });
      break;
    }
    // ---- music · performance
    case 'drums': {
      const shell = base,
        head = { rgb: [0.92, 0.91, 0.88] },
        brass = { rgb: [0.62, 0.47, 0.17] },
        hoop = (ax, c, r) => {
          const R = Array.from({ length: 29 }, (_, i) => {
            const a = (i / 28) * Math.PI * 2;
            return Array.from({ length: 6 }, (_, j) => {
              const b = (j / 6) * Math.PI * 2,
                q = r + Math.cos(b) * 0.008,
                u = Math.sin(b) * 0.012;
              return ax === 'z'
                ? [c[0] + Math.cos(a) * q, c[1] + Math.sin(a) * q, c[2] + u]
                : [c[0] + Math.cos(a) * q, c[1] + u, c[2] + Math.sin(a) * q];
            });
          });
          mLoft(out, F, R, MAT.metal);
        };
      hoop('z', [0, 0.28, 0.1], 0.285);
      hoop('z', [0, 0.28, 0.5], 0.285);
      for (const [x, y, z, r] of [
        [-0.18, 0.72, 0.2, 0.152],
        [0.18, 0.72, 0.2, 0.152],
        [0.55, 0.6, 0.05, 0.222],
        [-0.45, 0.67, -0.15, 0.172],
      ])
        hoop('y', [x, y - 0.012, z], r);
      for (let i = 0; i < 3; i++) {
        for (const [x, z, y, q] of [
          [0.55, 0.05, 0.4, 0.2],
          [-0.45, -0.15, 0.56, 0.16],
          [0, -0.45, 0.42, 0.18],
        ]) {
          const a = i * 2.094 + 0.5;
          mRod(
            out,
            fp3(F, x + Math.cos(a) * q * 0.3, y, z + Math.sin(a) * q * 0.3),
            fp3(F, x + Math.cos(a) * q, 0.01, z + Math.sin(a) * q),
            0.016,
            MAT.metal,
          );
        }
      }
      mRod(out, fp3(F, -0.18, 0.5, 0.2), fp3(F, 0.18, 0.5, 0.2), 0.02, MAT.metal);
      mRod(out, fp3(F, 0, 0.5, 0.2), fp3(F, 0, 0.55, 0.2), 0.03, MAT.metal);

      mCyl(out, F, 'z', [0, 0.28, 0.1], 0.28, 0.28, 0.4, 18, { ...shell, cap0: head, cap1: head });
      for (const [x, y, z, r] of [
        [-0.18, 0.72, 0.2, 0.15],
        [0.18, 0.72, 0.2, 0.15],
      ])
        mCyl(out, F, 'y', [x, y - 0.18, z], r, r, 0.18, 14, { ...shell, cap1: head });
      mCyl(out, F, 'y', [0.55, 0.35, 0.05], 0.22, 0.22, 0.25, 16, { ...shell, cap1: head });
      mCyl(out, F, 'y', [-0.45, 0.55, -0.15], 0.17, 0.17, 0.12, 14, { rgb: [0.7, 0.7, 0.72], cap1: head });
      for (const [x, z, h] of [
        [-0.7, 0.15, 1.05],
        [0.75, 0.35, 1.15],
        [-0.6, -0.3, 0.85],
      ]) {
        mRod(out, fp3(F, x, 0.25, z), fp3(F, x, h + 0.03, z), 0.02, MAT.metal);
        for (let i = 0; i < 3; i++) {
          const a = i * 2.094 + x;
          mRod(out, fp3(F, x, 0.28, z), fp3(F, x + Math.cos(a) * 0.2, 0.01, z + Math.sin(a) * 0.2), 0.014, MAT.metal);
        }
        mLoft(
          out,
          F,
          [
            [h - 0.016, 0.21],
            [h - 0.012, 0.215],
            [h + 0.004, 0.06],
            [h + 0.016, 0.035],
            [h + 0.018, 0.004],
          ].map(([y, r]) => ringY(y, r, r, x, z, 2, 32)),
          { ...brass, gloss: 1, two: true },
        );
      }
      mLoft(
        out,
        F,
        [
          [0.42, 0.15],
          [0.43, 0.165],
          [0.47, 0.17],
          [0.495, 0.16],
          [0.5, 0.13],
        ].map(([y, r]) => ringY(y, r, r, 0, -0.45, 2, 28)),
        MAT.black,
        { caps: 3 },
      );
      break;
    }
    case 'micstand':
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        mRod(out, fp3(F, 0, 0.12, 0), fp3(F, Math.sin(a) * 0.22, 0, Math.cos(a) * 0.22), 0.02, base);
      }
      mCyl(out, F, 'y', [0, 0.1, 0], 0.012, 0.012, 1.45, 8, base, 0);
      mRod(out, fp3(F, 0, d.h - 0.05, 0), fp3(F, 0, d.h - 0.02, 0.16), 0.03, MAT.black);
      mSphere(out, fp3(F, 0, d.h - 0.02, 0.18), 0.03, MAT.metal, 5);
      break;
    case 'amp':
      B(-W, 0.015, -D, W, d.h - 0.02, D - 0.02, { ...base, tex: 'fab', rnd: 0.016 });
      B(-W + 0.025, 0.05, D - 0.03, W - 0.025, d.h - 0.135, D, { rgb: [0.3, 0.27, 0.22], tex: 'fab', rnd: 0.008 });
      B(-W + 0.025, d.h - 0.12, D - 0.03, W - 0.025, d.h - 0.045, D - 0.002, { rgb: [0.62, 0.52, 0.3], gloss: 1 });
      for (let i = 0; i < 7; i++)
        mCyl(out, F, 'z', [-W + 0.1 + i * 0.062, d.h - 0.083, D - 0.002], 0.013, 0.011, 0.018, 16, MAT.black);
      mRod(out, fp3(F, -0.1, d.h - 0.022, 0), fp3(F, -0.1, d.h, 0), 0.02, MAT.black);
      mRod(out, fp3(F, 0.1, d.h - 0.022, 0), fp3(F, 0.1, d.h, 0), 0.02, MAT.black);
      mRod(out, fp3(F, -0.11, d.h, 0), fp3(F, 0.11, d.h, 0), 0.022, MAT.black);
      for (const sx of [-1, 1])
        for (const y of [0.015, d.h - 0.02])
          for (const z of [-D + 0.02, D - 0.04])
            mSphere(out, fp3(F, sx * (W - 0.018), y + (y < 0.1 ? 0.016 : -0.016), z), 0.024, MAT.metal, 5);
      for (const sx of [-1, 1])
        for (const z of [-D + 0.04, D - 0.06])
          mCyl(out, F, 'y', [sx * (W - 0.06), 0, z], 0.018, 0.018, 0.016, 12, MAT.black);
      break;
    case 'speaker': {
      B(-W, 0, -D, W, d.h, D - 0.02, { ...base, rnd: 0.02 });
      B(-W + 0.025, 0.03, D - 0.03, W - 0.025, d.h - 0.03, D, { rgb: [0.035, 0.035, 0.038], tex: 'fab', rnd: 0.02 });
      const cone = (y, r) => {
        mLoft(
          out,
          F,
          [
            [D, r],
            [D + 0.012, r],
            [D + 0.012, r],
            [D + 0.012, r * 0.9],
            [D + 0.002, r * 0.84],
            [D - 0.012, r * 0.35],
            [D - 0.002, r * 0.3],
            [D + 0.006, r * 0.16],
            [D + 0.009, 0.002],
          ].map(([z, q]) => ringZ(z, q, q, 0, y, 2, 32)),
          { rgb: [0.075, 0.075, 0.08] },
        );
      };
      cone(0.32, 0.19);
      cone(0.76, 0.09);
      B(-0.05, 0.53, D, 0.05, 0.56, D + 0.004, MAT.metal);
      for (const sx of [-1, 1]) B(sx * W - 0.012, 0.55, -0.09, sx * W + 0.004, 0.62, 0.09, MAT.grey);
      break;
    }
    case 'synth': {
      for (const sx of [-1, 1]) {
        mRod(out, fp3(F, sx * 0.35, 0, -0.2), fp3(F, -sx * 0.35, 0.82, 0.05), 0.035, MAT.metal);
        mRod(out, fp3(F, sx * 0.35, 0, 0.2), fp3(F, -sx * 0.35, 0.82, -0.05), 0.035, MAT.metal);
      }
      B(-W, 0.82, -D + 0.1, W, 0.9, D - 0.1, base);
      B(-W + 0.05, 0.9, -D + 0.2, W - 0.05, 0.92, D - 0.12, { rgb: [0.92, 0.91, 0.88] });
      for (let x = -W + 0.06; x < W - 0.06; x += 0.032) B(x, 0.92, -D + 0.2, x + 0.013, 0.935, -D + 0.32, MAT.black);
      break;
    }
    case 'cooler': {
      const glass = { rgb: [0.6, 0.75, 0.85], alpha: 0.12 },
        fr = { ...MAT.black, gloss: 1 },
        lit = { emit: 6000, dim: 0.16 },
        top = d.h - 0.22;
      B(-W, 0, -D, W, d.h, -D + 0.05, base);
      for (const x of [-1, 1])
        B(Math.min(x * W, x * (W - 0.05)), 0, -D + 0.05, Math.max(x * W, x * (W - 0.05)), d.h, D - 0.05, base);
      B(-W + 0.05, 0, -D + 0.05, W - 0.05, 0.13, D - 0.06, base);
      B(-W + 0.05, top, -D + 0.05, W - 0.05, d.h, D - 0.05, base);
      B(-W, top + 0.01, D - 0.05, W, d.h, D, { ...base, front: { rgb: [0.62, 0.06, 0.05] } });
      B(-W, 0, D - 0.06, W, 0.09, D - 0.02, MAT.grey);
      for (let i = 0; i < 9; i++)
        B(-W + 0.12, 0.018 + i * 0.007, D - 0.021, W - 0.12, 0.0205 + i * 0.007, D - 0.018, MAT.black);
      {
        const rnd = hashRnd(o.id);
        for (let r = 0; r < 5; r++) {
          const y = 0.14 + r * 0.325;
          if (r) B(-W + 0.05, y - 0.012, -D + 0.05, W - 0.05, y, D - 0.1, { rgb: [0.82, 0.83, 0.84] });
          for (const x0 of [-W + 0.07, 0.02])
            goodsRow(out, F, {
              x0,
              x1: x0 + W - 0.09,
              y,
              z: D - 0.105,
              dir: 1,
              dep: 0.3,
              room: 0.3,
              kinds: [r % 2 ? 'can' : 'bottle'],
              rnd,
              tags: r > 0,
            });
        }
      }
      for (const x of [-W + 0.055, W - 0.067, -0.006]) B(x, 0.14, D - 0.095, x + 0.012, top - 0.02, D - 0.085, lit);
      for (const x0 of [-W + 0.005, 0.004]) {
        const x1 = x0 + W - 0.009,
          y0 = 0.1,
          y1 = top;
        for (const [a, b, c, e] of [
          [x0, y0, x0 + 0.03, y1],
          [x1 - 0.03, y0, x1, y1],
          [x0 + 0.03, y0, x1 - 0.03, y0 + 0.035],
          [x0 + 0.03, y1 - 0.035, x1 - 0.03, y1],
        ])
          B(a, b, D - 0.055, c, e, D - 0.02, fr);
        mQuad(
          out,
          [
            fp3(F, x0 + 0.03, y0 + 0.035, D - 0.036),
            fp3(F, x1 - 0.03, y0 + 0.035, D - 0.036),
            fp3(F, x1 - 0.03, y1 - 0.035, D - 0.036),
            fp3(F, x0 + 0.03, y1 - 0.035, D - 0.036),
          ],
          glass,
        );
      }
      for (const x of [-0.035, 0.035])
        mRod(out, fp3(F, x, 0.85, D + 0.005), fp3(F, x, 1.25, D + 0.005), 0.018, MAT.metal);
      break;
    }
    case 'schoolchair': {
      const steel = { rgb: [0.25, 0.3, 0.32] };
      legs(0.03, 0.03, 0.025, 0.44, steel);
      B(-W, 0.44, -D, W, 0.47, D, base);
      B(-W + 0.02, 0.58, -D, W - 0.02, d.h, -D + 0.025, base);
      for (const sx of [-1, 1]) B(sx * (W - 0.03) - 0.012, 0.47, -D, sx * (W - 0.03) + 0.012, 0.6, -D + 0.025, steel);
      break;
    }
    case 'cubicle':
      B(-W, 0.02, -D, W, d.h, D, base);
      B(-W, d.h - 0.02, -D - 0.01, W, d.h + 0.004, D + 0.01, MAT.grey);
      B(-W, 0, -D - 0.01, W, 0.04, D + 0.01, MAT.grey);
      B(-W - 0.02, 0, -D - 0.01, -W, d.h, D + 0.01, MAT.grey);
      B(W, 0, -D - 0.01, W + 0.02, d.h, D + 0.01, MAT.grey);
      break;
    case 'watercooler': {
      B(-W, 0, -D, W, 0.95, D, { ...base, rnd: 0.025 });
      B(-W + 0.05, 0.52, D - 0.03, W - 0.05, 0.76, D + 0.006, { ...MAT.grey, rnd: 0.012 });
      B(-W + 0.05, 0.5, D - 0.02, W - 0.05, 0.525, D + 0.05, { ...MAT.grey, rnd: 0.008 });
      for (const [x, c] of [
        [-0.05, [0.75, 0.1, 0.08]],
        [0.05, [0.1, 0.25, 0.7]],
      ]) {
        B(x - 0.018, 0.68, D, x + 0.018, 0.71, D + 0.045, { rgb: [0.9, 0.9, 0.9] });
        B(x - 0.012, 0.71, D + 0.015, x + 0.012, 0.725, D + 0.045, { rgb: c });
      }
      mLoft(
        out,
        F,
        [
          [0.93, 0.05],
          [0.97, 0.055],
          [1.0, 0.12],
          [1.02, 0.133],
          [1.1, 0.135],
          [1.11, 0.128],
          [1.13, 0.128],
          [1.14, 0.135],
          [1.24, 0.135],
          [d.h - 0.015, 0.125],
          [d.h, 0.1],
        ].map(([y, r]) => ringY(y, r, r, 0, 0, 2, 32)),
        { rgb: [0.4, 0.62, 0.88], alpha: 0.5 },
        { caps: 2 },
      );
      break;
    }
    case 'printer':
      B(-W, 0, -D, W, 0.85, D, base);
      B(-W, 0.85, -D, W, 1.0, D - 0.15, lite);
      B(-W + 0.05, 1.0, -D + 0.05, W - 0.05, d.h, D - 0.2, MAT.grey);
      B(0.05, 0.88, D - 0.15, W - 0.04, 0.95, D, MAT.black);
      for (let i = 0; i < 3; i++) B(-W + 0.04, 0.1 + i * 0.24, D, W - 0.04, 0.3 + i * 0.24, D + 0.01, lite);
      break;
    case 'showerbooth': {
      const glass = { rgb: [0.75, 0.85, 0.9], alpha: 0.22 };
      B(-W, 0, -D, W, 0.1, D, base);
      for (const [a, b] of [
        [
          [-W, -D],
          [W, -D],
        ],
        [
          [W, -D],
          [W, D],
        ],
        [
          [-W, D],
          [W, D],
        ],
        [
          [-W, -D],
          [-W, D],
        ],
      ])
        mQuad(
          out,
          [fp3(F, a[0], 0.1, a[1]), fp3(F, b[0], 0.1, b[1]), fp3(F, b[0], d.h, b[1]), fp3(F, a[0], d.h, a[1])],
          glass,
        );
      for (const [x, z] of [
        [-W, -D],
        [W, -D],
        [W, D],
        [-W, D],
      ])
        B(x - 0.02, 0.1, z - 0.02, x + 0.02, d.h, z + 0.02, MAT.metal);
      mRod(out, fp3(F, 0, 1.9, -D + 0.05), fp3(F, 0, 1.9, -D + 0.25), 0.03, MAT.metal);
      break;
    }
    case 'hospitalbed': {
      const steel = MAT.metal,
        linen = { rgb: [0.85, 0.9, 0.95], tex: 'fab', rnd: 0.05 };
      for (const x of [-1, 1])
        for (const z of [-D + 0.12, D - 0.12]) {
          mRod(out, fp3(F, x * (W - 0.08), 0.1, z), fp3(F, x * (W - 0.08), 0.46, z), 0.04, steel);
          mTyre(out, F, [x * (W - 0.08), 0.055, z], 0.04, 0.015, MAT.black, 18);
          mCyl(out, F, 'x', [x * (W - 0.08) - 0.012, 0.055, z], 0.034, 0.034, 0.024, 16, MAT.grey);
        }
      B(-W, 0.45, -D, W, 0.6, D, steel);
      B(-W + 0.03, 0.6, -D + 0.05, W - 0.03, 0.75, D - 0.05, linen);
      B(-W + 0.03, 0.75, -D + 0.05, W - 0.03, 0.85, -D + 0.55, linen);
      B(-W, 0.5, -D, W, d.h, -D + 0.045, { ...base, rnd: 0.02 });
      B(-W, 0.5, D - 0.045, W, 0.85, D, { ...base, rnd: 0.02 });
      for (const sx of [-1, 1]) {
        for (const y of [0.66, 0.75, 0.84])
          mRod(out, fp3(F, sx * W, y, -D + 0.45), fp3(F, sx * W, y, D - 0.55), 0.022, steel);
        for (const z of [-D + 0.45, 0, D - 0.55])
          mRod(out, fp3(F, sx * W, 0.5, z), fp3(F, sx * W, 0.845, z), 0.024, steel);
      }
      break;
    }
    case 'ivstand':
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        mRod(out, fp3(F, 0, 0.08, 0), fp3(F, Math.sin(a) * 0.24, 0.02, Math.cos(a) * 0.24), 0.025, base);
      }
      mCyl(out, F, 'y', [0, 0.05, 0], 0.012, 0.012, 1.8, 8, base, 0);
      mRod(out, fp3(F, -0.12, 1.82, 0), fp3(F, 0.12, 1.82, 0), 0.02, base);
      B(0.06, 1.5, -0.04, 0.14, 1.78, 0.04, { rgb: [0.85, 0.92, 0.95], alpha: 0.6 });
      break;
    case 'fountain': {
      const water = { rgb: [0.3, 0.5, 0.62], alpha: 0.65 };
      mLoft(
        out,
        F,
        [
          [0, W - 0.04],
          [0.06, W],
          [0.06, W],
          [0.12, W - 0.06],
          [0.36, W - 0.06],
          [0.42, W],
          [0.45, W],
          [0.45, W],
          [0.455, W - 0.01],
          [0.455, W - 0.15],
          [0.455, W - 0.15],
          [0.12, W - 0.17],
          [0.12, 0.02],
        ].map(([y, r]) => ringY(y, r, r, 0, 0, 2, 44)),
        base,
      );
      mCyl(out, F, 'y', [0, 0.37, 0], W - 0.16, W - 0.16, 0.012, 40, water, 2);
      mLoft(
        out,
        F,
        [
          [0.12, 0.2],
          [0.2, 0.2],
          [0.26, 0.13],
          [0.5, 0.1],
          [0.72, 0.14],
          [0.8, 0.12],
          [0.86, 0.3],
          [0.95, 0.5],
          [1.0, 0.55],
          [1.02, 0.55],
          [1.02, 0.5],
          [0.94, 0.4],
          [0.92, 0.05],
          [1.0, 0.05],
          [1.12, 0.075],
          [1.18, 0.03],
          [1.19, 0.004],
        ].map(([y, r]) => ringY(y, r, r, 0, 0, 2, 32)),
        base,
      );
      mCyl(out, F, 'y', [0, 0.985, 0], 0.47, 0.47, 0.012, 32, water, 2);
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        for (let k = 0; k < 4; k++) {
          const f = t => fp3(F, Math.cos(a) * (0.54 + 0.13 * t), 1.0 - 0.62 * t * t, Math.sin(a) * (0.54 + 0.13 * t));
          mRod(out, f(k / 4), f((k + 1) / 4), 0.016, { rgb: [0.8, 0.87, 0.92], alpha: 0.4 });
        }
      }
      break;
    }
    case 'campchair': {
      const fr = MAT.black,
        cl = { ...base, two: true },
        rows = [
          [d.h, -D + 0.03],
          [d.h - 0.02, -D + 0.035],
          [0.7, -D + 0.075],
          [0.55, -D + 0.12],
          [0.44, -D + 0.17],
          [0.385, -0.04],
          [0.38, 0.06],
          [0.41, 0.17],
          [0.44, D - 0.05],
        ];
      mLoft(
        out,
        F,
        rows.map(([y, z], i) =>
          Array.from({ length: 11 }, (_, j) => {
            const t = (j / 10) * 2 - 1;
            return [t * (W - 0.045), y - (i > 2 ? 0.035 : 0) * (1 - t * t), z - (i < 5 ? 0.04 : 0) * (1 - t * t)];
          }),
        ),
        cl,
        { open: true },
      );
      for (const sx of [-1, 1]) {
        const x = sx * (W - 0.03),
          V = (a, y, z) => fp3(F, a, y, z);
        mRod(out, V(x, 0, -D + 0.03), V(x, d.h, -D + 0.03), 0.018, fr);
        mRod(out, V(x, 0, D - 0.03), V(x, 0.62, D - 0.05), 0.018, fr);
        mRod(out, V(x, 0.03, D - 0.03), V(-x, 0.44, D - 0.05), 0.016, fr);
        mRod(out, V(x, 0.03, -D + 0.03), V(-x, 0.44, -D + 0.05), 0.016, fr);
        mRod(out, V(x, 0.03, -D + 0.03), V(x, 0.44, D - 0.05), 0.016, fr);
        mRod(out, V(x, 0.03, D - 0.03), V(x, 0.44, -D + 0.05), 0.016, fr);
        B(x - 0.035, 0.6, -D + 0.03, x + 0.035, 0.625, D - 0.02, { ...base, rnd: 0.01 });
        for (const z of [-D + 0.03, D - 0.03]) mCyl(out, F, 'y', [x, 0, z], 0.022, 0.018, 0.02, 12, fr);
      }
      break;
    }
    case 'watertank':
      mCyl(out, F, 'y', [0, 0.3, 0], W - 0.05, W - 0.05, d.h - 0.4, 18, base);
      mCyl(out, F, 'y', [0, d.h - 0.1, 0], W - 0.05, 0.25, 0.1, 18, base);
      B(-W, 0, -W, W, 0.3, W, MAT.grey);
      break;
    case 'acunit':
      B(-W, 0.05, -D, W, d.h, D, base);
      mCyl(out, F, 'z', [-0.12, 0.33, D - 0.01], 0.22, 0.22, 0.02, 18, MAT.grey);
      for (let i = 0; i < 6; i++)
        B(-0.32 + i * 0.01, 0.12 + i * 0.07, D + 0.005, 0.1, 0.13 + i * 0.07, D + 0.012, MAT.grey);
      B(-W + 0.05, 0, -D + 0.05, -W + 0.12, 0.05, D - 0.05, MAT.black);
      B(W - 0.12, 0, -D + 0.05, W - 0.05, 0.05, D - 0.05, MAT.black);
      break;
    case 'slide': {
      const steel = { rgb: [0.12, 0.3, 0.6], gloss: 1 };
      for (const sx of [-1, 1]) {
        mRod(out, fp3(F, sx * (W - 0.05), 0, -D + 0.05), fp3(F, sx * (W - 0.05), 1.55, -D + 0.05), 0.06, steel);
        mRod(out, fp3(F, sx * (W - 0.05), 0, -D + 0.75), fp3(F, sx * (W - 0.05), 1.55, -D + 0.75), 0.06, steel);
      }
      B(-W, 1.45, -D, W, 1.55, -D + 0.8, steel);
      for (let i = 1; i < 6; i++) B(-W + 0.1, i * 0.27 - 0.02, -D - 0.02, W - 0.1, i * 0.27 + 0.02, -D + 0.04, steel);
      const sl = 12;
      for (let i = 0; i < sl; i++) {
        const t0 = i / sl,
          t1 = (i + 1) / sl,
          z0 = -D + 0.8 + t0 * (2 * D - 0.8),
          z1 = -D + 0.8 + t1 * (2 * D - 0.8),
          y0 = 1.5 * (1 - t0) + 0.15,
          y1 = 1.5 * (1 - t1) + 0.15;
        mQuad(
          out,
          [fp3(F, -W + 0.12, y0, z0), fp3(F, W - 0.12, y0, z0), fp3(F, W - 0.12, y1, z1), fp3(F, -W + 0.12, y1, z1)],
          base,
        );
        for (const sx of [-1, 1])
          mRod(out, fp3(F, sx * (W - 0.12), y0 + 0.12, z0), fp3(F, sx * (W - 0.12), y1 + 0.12, z1), 0.03, base);
      }
      break;
    }
    case 'swing': {
      const steel = { rgb: [0.12, 0.3, 0.6], gloss: 1 };
      for (const sx of [-1, 1])
        for (const sz of [-1, 1])
          mRod(out, fp3(F, sx * (W - 0.05), 0, sz * (D - 0.05)), fp3(F, sx * (W - 0.05), d.h, 0), 0.06, steel);
      mCyl(out, F, 'x', [-W, d.h, 0], 0.05, 0.05, 2 * W, 10, steel);
      for (const x of [-0.6, 0.6]) {
        for (const dx of [-0.2, 0.2]) mRod(out, fp3(F, x + dx, d.h, 0), fp3(F, x + dx, 0.45, 0), 0.015, MAT.metal);
        B(x - 0.23, 0.42, -0.1, x + 0.23, 0.46, 0.1, base);
      }
      break;
    }
    case 'dining':
      B(-W, 0.71, -D, W, 0.75, D, base);
      legs(0.08, 0.08, 0.07, 0.71, dark);
      B(-W + 0.1, 0.63, -D + 0.1, W - 0.1, 0.71, -D + 0.12, dark);
      B(-W + 0.1, 0.63, D - 0.12, W - 0.1, 0.71, D - 0.1, dark);
      break;
    case 'meeting':
      B(-W, 0.71, -D, W, 0.75, D, base);
      for (const sx of [-1, 1]) {
        const x = sx * (W - 0.55);
        B(x - 0.04, 0.04, -D + 0.3, x + 0.04, 0.71, D - 0.3, dark);
        B(x - 0.25, 0, -D + 0.2, x + 0.25, 0.04, D - 0.2, dark);
      }
      break;
    case 'bunkbed': {
      legs(0.035, 0.035, 0.07, d.h, base);
      for (const y of [0.3, 1.2]) {
        B(-W, y, -D, W, y + 0.1, D, base);
        B(-W + 0.04, y + 0.1, -D + 0.05, W - 0.04, y + 0.24, D - 0.05, linen);
        B(-W + 0.12, y + 0.225, -D + 0.1, W - 0.12, y + 0.33, -D + 0.5, linen);
        B(-W + 0.03, y + 0.14, -D + 0.62, W - 0.03, y + 0.27, D - 0.04, {
          rgb: [0.3, 0.38, 0.52],
          tex: 'fab',
          rnd: 0.045,
        });
      }
      B(-W, 1.3, -D, -W + 0.03, 1.62, D, base);
      B(W - 0.03, 1.3, -D, W, 1.62, D - 0.55, base);
      for (let i = 0; i < 4; i++) B(W - 0.02, 0.25 + i * 0.3, D - 0.5, W + 0.015, 0.29 + i * 0.3, D - 0.08, dark);
      break;
    }
    case 'crib': {
      legs(0.025, 0.025, 0.05, d.h, base);
      B(-W, 0.35, -D, W, 0.42, D, base);
      B(-W + 0.03, 0.42, -D + 0.03, W - 0.03, 0.5, D - 0.03, linen);
      for (const sx of [-1, 1]) {
        B(sx * W - 0.02, d.h - 0.04, -D, sx * W + 0.02, d.h, D, base);
        for (let z = -D + 0.1; z < D - 0.05; z += 0.11)
          B(sx * W - 0.012, 0.42, z - 0.012, sx * W + 0.012, d.h - 0.04, z + 0.012, lite);
      }
      for (const sz of [-1, 1]) {
        B(-W, d.h - 0.05, sz * D - 0.02, W, d.h, sz * D + 0.02, base);
        for (let x = -W + 0.09; x < W - 0.04; x += 0.1)
          B(x - 0.012, 0.42, sz * D - 0.012, x + 0.012, d.h - 0.05, sz * D + 0.012, lite);
      }
      break;
    }
    case 'vanity':
      B(-W, 0.72, -D, W, 0.76, D, base);
      legs(0.04, 0.04, 0.04, 0.72, dark);
      B(-W + 0.05, 0.6, -D + 0.03, W - 0.05, 0.72, D - 0.01, lite);
      B(-0.32, 0.76, -D, 0.32, d.h, -D + 0.03, base);
      mQuad(
        out,
        [
          fp3(F, -0.28, 0.8, -D + 0.035),
          fp3(F, 0.28, 0.8, -D + 0.035),
          fp3(F, 0.28, d.h - 0.04, -D + 0.035),
          fp3(F, -0.28, d.h - 0.04, -D + 0.035),
        ],
        { rgb: [0.62, 0.68, 0.72], mirror: 1 },
      );
      B(-W + 0.12, 0.76, -0.05, -W + 0.2, 0.9, 0.03, { rgb: [0.8, 0.4, 0.5] });
      B(W - 0.25, 0.76, -0.08, W - 0.1, 0.82, 0.06, { rgb: [0.85, 0.8, 0.7] });
      break;
    case 'fireplace':
      B(-W, 0, -D, -W + 0.3, 1.0, D, base);
      B(W - 0.3, 0, -D, W, 1.0, D, base);
      B(-W + 0.3, 0.7, -D, W - 0.3, 1.0, D, base);
      B(-W + 0.3, 0, -D, W - 0.3, 0.7, -D + 0.08, MAT.black);
      B(-W - 0.05, 1.0, -D, W + 0.05, 1.08, D + 0.06, MAT.wood);
      B(-W + 0.15, 1.08, -D, W - 0.15, d.h, D - 0.12, base);
      B(-W + 0.3, 0, -D + 0.08, W - 0.3, 0.03, D, MAT.grey);
      mCyl(out, F, 'x', [-0.26, 0.09, 0], 0.055, 0.055, 0.52, 8, MAT.wood);
      mCyl(out, F, 'x', [-0.2, 0.17, -0.05], 0.05, 0.05, 0.42, 8, MAT.wood);
      if (!o.bare) {
        mCyl(out, F, 'y', [-0.08, 0.2, -0.02], 0.09, 0, 0.3, 8, { rgb: [0.95, 0.5, 0.1] }, 0);
        mCyl(out, F, 'y', [0.1, 0.2, -0.04], 0.07, 0, 0.22, 8, { rgb: [0.98, 0.72, 0.15] }, 0);
      }
      break;
    case 'beanbag':
      mLoft(
        out,
        F,
        [
          [0, 0.3, 0],
          [0.012, 0.37, 0],
          [0.07, 0.435, 0],
          [0.17, W, 0],
          [0.28, 0.43, -0.01],
          [0.38, 0.375, -0.03],
          [0.48, 0.3, -0.06],
          [0.58, 0.2, -0.09],
          [0.65, 0.11, -0.11],
          [0.69, 0.05, -0.12],
          [d.h, 0.004, -0.12],
        ].map(([y, r, z], i) =>
          ringY(y, r, r * 0.97, 0, z, 2, 36).map(([x, yy, zz], j) => {
            const w = 1 + 0.02 * Math.sin((j / 36) * Math.PI * 12) * (i > 2 && i < 9 ? 1 : 0);
            return [x * w, yy - (i > 1 ? 0.012 * Math.cos((j / 36) * Math.PI * 4 + i) : 0), z + (zz - z) * w];
          }),
        ),
        base,
      );
      break;
    case 'fan':
      mCyl(out, F, 'y', [0, 0, 0], 0.19, 0.16, 0.04, 16, base);
      mCyl(out, F, 'y', [0, 0.04, 0], 0.016, 0.016, 0.9, 8, MAT.metal, 0);
      B(-0.05, 0.9, -0.14, 0.05, 1.04, -0.02, base);
      for (const [z, q] of [
        [0.075, 0],
        [0.066, 0.075],
        [0.046, 0.145],
        [0.01, 0.2],
        [-0.03, 0.2],
        [-0.066, 0.14],
      ])
        if (q) {
          const T = Array.from({ length: 33 }, (_, i) => {
            const a = (i / 32) * Math.PI * 2;
            return Array.from({ length: 5 }, (_, j) => {
              const b = (j / 5) * Math.PI * 2,
                r = q + Math.cos(b) * 0.004;
              return [Math.cos(a) * r, 0.98 + Math.sin(a) * r, z + Math.sin(b) * 0.004];
            });
          });
          mLoft(out, F, T, MAT.metal);
        }
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2,
          c = Math.cos(a),
          q = Math.sin(a),
          pt = [
            [0.03, 0.078],
            [0.12, 0.056],
            [0.19, 0.022],
            [0.2, -0.02],
            [0.14, -0.066],
            [0.04, -0.076],
          ];
        for (let j = 0; j < 5; j++)
          mRod(
            out,
            fp3(F, c * pt[j][0], 0.98 + q * pt[j][0], pt[j][1]),
            fp3(F, c * pt[j + 1][0], 0.98 + q * pt[j + 1][0], pt[j + 1][1]),
            0.0026,
            MAT.metal,
          );
      }
      mCyl(out, F, 'z', [0, 0.98, 0.07], 0.034, 0.03, 0.012, 20, { rgb: [0.3, 0.5, 0.75] });
      mCyl(out, F, 'z', [0, 0.98, 0], 0.04, 0.04, 0.05, 10, MAT.grey);
      for (let i = 0; i < 3; i++) {
        const a = i * 2.094 + 0.4;
        const c = Math.cos(a),
          q = Math.sin(a);
        mLoft(
          out,
          F,
          [0.03, 0.08, 0.13, 0.172, 0.18].map((r, i) => {
            const w = [0.02, 0.05, 0.062, 0.05, 0.03][i];
            return [-1, -0.4, 0.4, 1].map(t => [c * r - q * w * t, 0.98 + q * r + c * w * t, 0.02 + t * 0.018]);
          }),
          { rgb: [0.3, 0.5, 0.75], two: true },
          { open: true },
        );
      }
      break;
    case 'aquarium': {
      const rnd = hashRnd(o.id);
      B(-W, 0, -D, W, 0.7, D, base);
      B(-W + 0.01, 0.7, -D + 0.01, W - 0.01, 0.76, D - 0.01, { rgb: [0.75, 0.7, 0.55] });
      for (let i = 0; i < 4; i++) {
        const x = -W + 0.15 + rnd() * (2 * W - 0.3);
        const h = 0.14 + rnd() * 0.22,
          z = (rnd() - 0.5) * 0.2;
        for (let q = 0; q < 5; q++) {
          const a = q * 1.257 + i;
          mLoft(
            out,
            F,
            [0, 0.4, 0.75, 1].map(t =>
              [-1, 1].map(e => [
                x + Math.cos(a) * 0.05 * t * t + e * 0.009 * (1.05 - t) - 0.006 * Math.sin(t * 5 + q),
                0.755 + h * t * (0.75 + q * 0.06),
                z + Math.sin(a) * 0.05 * t * t,
              ]),
            ),
            { rgb: [0.05, 0.27, 0.07], two: true },
            { open: true },
          );
        }
      }
      for (let i = 0; i < 4; i++) {
        const x = -W + 0.15 + rnd() * (2 * W - 0.3),
          y = 0.85 + rnd() * 0.25;
        const s = i % 2 ? 1 : -1,
          z = (rnd() - 0.5) * 0.2,
          m = {
            rgb: [
              [0.85, 0.3, 0.03],
              [0.75, 0.06, 0.05],
              [0.9, 0.65, 0.06],
            ][i % 3],
            two: true,
          };
        mLoft(
          out,
          F,
          [
            [-0.045, 0.003, 0.002],
            [-0.03, 0.013, 0.007],
            [-0.005, 0.02, 0.01],
            [0.018, 0.013, 0.007],
            [0.034, 0.005, 0.003],
            [0.058, 0.02, 0.0015],
          ].map(([a, b, c]) => ringY(0, b, c, 0, 0, 2, 12).map(q => [x + s * a, y + q[0], z + q[2]])),
          m,
          { caps: 1 },
        );
      }
      B(-W + 0.005, 0.7, -D + 0.005, W - 0.005, 1.22, D - 0.005, { rgb: [0.3, 0.6, 0.78], alpha: 0.4 });
      B(-W, 1.22, -D, W, d.h, D, MAT.black);
      break;
    }
    case 'easel':
      for (const sx of [-1, 1]) mRod(out, fp3(F, sx * 0.28, 0, 0.2), fp3(F, sx * 0.04, d.h, 0), 0.035, base);
      mRod(out, fp3(F, 0, 0, -0.28), fp3(F, 0, d.h - 0.1, 0), 0.035, base);
      B(-0.3, 0.75, 0.06, 0.3, 0.78, 0.17, base);
      B(-0.27, 0.78, 0.1, 0.27, 1.45, 0.12, { rgb: [0.93, 0.92, 0.88] });
      B(-0.16, 0.95, 0.12, 0.1, 1.25, 0.124, { rgb: [0.3, 0.5, 0.7] });
      break;
    case 'coffeebar':
      B(-W, 0, -D, W, 0.9, D, base);
      B(-W - 0.02, 0.9, -D - 0.02, W + 0.02, 0.94, D + 0.02, dark);
      B(-0.5, 0.94, -0.2, 0.05, 1.36, 0.18, MAT.metal);
      B(-0.42, 1.1, 0.18, -0.03, 1.2, 0.25, MAT.black);
      B(-0.48, 0.94, 0.18, 0.03, 0.97, 0.27, MAT.grey);
      mCyl(out, F, 'y', [0.35, 0.94, 0], 0.08, 0.08, 0.25, 12, MAT.black);
      mCyl(out, F, 'y', [0.35, 1.19, 0], 0.06, 0.1, d.h - 1.19, 12, { rgb: [0.5, 0.35, 0.2], alpha: 0.6 });
      for (let i = 0; i < 3; i++)
        mCyl(out, F, 'y', [-0.4 + i * 0.12, 1.36, 0], 0.04, 0.045, 0.06, 10, { rgb: [0.93, 0.93, 0.9] });
      break;
    case 'showcase': {
      const glass = { rgb: [0.7, 0.82, 0.9], alpha: 0.25 },
        pal = [
          [0.95, 0.85, 0.7],
          [0.55, 0.3, 0.2],
          [0.95, 0.6, 0.7],
          [0.98, 0.9, 0.5],
        ];
      B(-W, 0, -D, W, 0.5, D, base);
      B(-W + 0.02, 0.86, -D + 0.02, W - 0.02, 0.88, D - 0.02, lite);
      for (let i = 0; i < 4; i++) {
        mCyl(out, F, 'y', [-W + 0.2 + (i * (2 * W - 0.4)) / 3, 0.5, 0.05], 0.1, 0.1, 0.09, 12, { rgb: pal[i] });
        mCyl(out, F, 'y', [-W + 0.2 + (i * (2 * W - 0.4)) / 3, 0.88, 0], 0.08, 0.08, 0.07, 12, {
          rgb: pal[(i + 2) % 4],
        });
      }
      B(-W, 0.5, -D, W, d.h, D, glass);
      B(-W, d.h - 0.03, -D, W, d.h, D, dark);
      break;
    }
    case 'stove':
      B(-W, 0, -D, W, 0.86, D, base);
      B(-W, 0.86, -D, W, 0.9, D, MAT.black);
      B(-W, 0.9, -D, W, d.h, -D + 0.04, base);
      B(-W + 0.08, 0.22, D, W - 0.08, 0.62, D + 0.008, MAT.black);
      mRod(out, fp3(F, -W + 0.1, 0.7, D + 0.03), fp3(F, W - 0.1, 0.7, D + 0.03), 0.02, MAT.metal);
      for (const sx of [-1, 1])
        for (const sz of [-1, 1]) {
          const x = sx * 0.14,
            z = sz * 0.13 + 0.01;
          mCyl(out, F, 'y', [x, 0.9, z], 0.045, 0.04, 0.014, 22, MAT.grey);
          mCyl(out, F, 'y', [x, 0.914, z], 0.03, 0.028, 0.006, 20, MAT.black);
          for (const [a, b] of [
            [1, 0],
            [0, 1],
          ])
            for (const e of [-1, 1])
              B(
                x + e * a * 0.055 - (a ? 0.045 : 0.005),
                0.918,
                z + e * b * 0.055 - (b ? 0.045 : 0.005),
                x + e * a * 0.055 + (a ? 0.045 : 0.005),
                0.93,
                z + e * b * 0.055 + (b ? 0.045 : 0.005),
                MAT.black,
              );
          for (const e of [-1, 1]) {
            B(x - 0.105, 0.904, z + e * 0.1 - 0.005, x + 0.105, 0.93, z + e * 0.1 + 0.005, MAT.black);
            B(x + e * 0.1 - 0.005, 0.904, z - 0.105, x + e * 0.1 + 0.005, 0.93, z + 0.105, MAT.black);
          }
        }
      for (let i = 0; i < 5; i++)
        mCyl(out, F, 'z', [-W + 0.1 + (i * (2 * W - 0.2)) / 4, 0.79, D], 0.021, 0.018, 0.024, 18, MAT.black);
      break;
    case 'menuboard': {
      const board = { rgb: [0.09, 0.1, 0.1] };
      for (const sz of [-1, 1]) {
        mQuad(
          out,
          [
            fp3(F, -W + 0.03, 0.08, sz * (D - 0.02)),
            fp3(F, W - 0.03, 0.08, sz * (D - 0.02)),
            fp3(F, W - 0.03, d.h - 0.03, sz * 0.03),
            fp3(F, -W + 0.03, d.h - 0.03, sz * 0.03),
          ],
          board,
        );
        for (const sx of [-1, 1])
          mRod(out, fp3(F, sx * (W - 0.02), 0, sz * D), fp3(F, sx * (W - 0.02), d.h, sz * 0.02), 0.035, base);
        for (let i = 0; i < 3; i++) {
          const t = 0.3 + i * 0.2,
            z = sz * (D - 0.02 - (D - 0.05) * t) + sz * 0.006;
          mRod(
            out,
            fp3(F, -W + 0.12, 0.08 + (d.h - 0.11) * t, z),
            fp3(F, W - 0.12 - i * 0.08, 0.08 + (d.h - 0.11) * t, z),
            0.012,
            { rgb: [0.9, 0.9, 0.86] },
          );
        }
      }
      break;
    }
    case 'projscreen':
      mCyl(out, F, 'y', [0, 0, -0.1], 0.02, 0.02, d.h, 8, MAT.black, 0);
      for (let i = 0; i < 3; i++) {
        const a = i * 2.094 + 1.57;
        mRod(out, fp3(F, 0, 0.45, -0.1), fp3(F, Math.cos(a) * 0.24, 0, -0.1 + Math.sin(a) * 0.14), 0.025, MAT.black);
      }
      B(-W, 0.85, -0.08, W, d.h - 0.06, -0.065, { rgb: [0.93, 0.93, 0.92] });
      B(-W - 0.03, d.h - 0.08, -0.11, W + 0.03, d.h, -0.03, MAT.black);
      B(-W, 0.83, -0.085, W, 0.86, -0.06, MAT.black);
      break;
    case 'serverrack':
      B(-W, 0, -D, W, d.h, D, base);
      B(-W + 0.04, 0.06, D, W - 0.04, d.h - 0.06, D + 0.006, MAT.black);
      for (let i = 0; i < 10; i++) {
        B(-W + 0.07, 0.14 + i * 0.18, D + 0.006, W - 0.07, 0.27 + i * 0.18, D + 0.01, MAT.grey);
        B(-W + 0.09, 0.19 + i * 0.18, D + 0.01, -W + 0.13, 0.21 + i * 0.18, D + 0.013, {
          rgb: i % 3 ? [0.2, 0.9, 0.4] : [0.95, 0.6, 0.1],
        });
      }
      break;
    case 'cart': {
      const y0 = 0.5,
        y1 = 0.95,
        wr = { ...MAT.metal },
        T = [
          [-W + 0.04, -D + 0.1],
          [W - 0.04, -D + 0.1],
          [W - 0.05, D - 0.02],
          [-W + 0.05, D - 0.02],
        ],
        L = [
          [-W + 0.09, -D + 0.16],
          [W - 0.09, -D + 0.16],
          [W - 0.1, D - 0.14],
          [-W + 0.1, D - 0.14],
        ],
        at = (Q, i, t, y) => {
          const a = Q[i],
            b = Q[(i + 1) % 4];
          return fp3(F, a[0] + (b[0] - a[0]) * t, y, a[1] + (b[1] - a[1]) * t);
        };
      for (let i = 0; i < 4; i++) {
        const n = i % 2 ? 13 : 8;
        for (let k = 0; k < n; k++) mRod(out, at(L, i, k / n, y0), at(T, i, k / n, y1), 0.005, wr);
        for (let q = 0; q <= 5; q++) {
          const t = q / 5,
            Q = L.map((l, j) => [l[0] + (T[j][0] - l[0]) * t, l[1] + (T[j][1] - l[1]) * t]);
          mRod(out, at(Q, i, 0, y0 + (y1 - y0) * t), at(Q, i, 1, y0 + (y1 - y0) * t), q % 5 ? 0.005 : 0.013, wr);
        }
      }
      for (let k = 1; k < 13; k++) mRod(out, at(L, 1, k / 13, y0), at(L, 3, 1 - k / 13, y0), 0.005, wr);
      mRod(out, fp3(F, -W + 0.04, 1.0, -D + 0.03), fp3(F, W - 0.04, 1.0, -D + 0.03), 0.03, base);
      for (const sx of [-1, 1]) {
        const x = sx * (W - 0.05);
        mRod(out, fp3(F, x, 0.12, -D + 0.17), fp3(F, x, 1.0, -D + 0.03), 0.022, wr);
        mRod(out, fp3(F, x, 0.12, -D + 0.17), fp3(F, x, 0.12, D - 0.1), 0.022, wr);
        mRod(out, fp3(F, x, 0.12, D - 0.1), fp3(F, sx * (W - 0.1), y0, 0.05), 0.02, wr);
        for (const z of [-D + 0.15, D - 0.12]) {
          mTyre(out, F, [x, 0.05, z], 0.037, 0.013, MAT.black, 18);
          mCyl(out, F, 'x', [x - 0.012, 0.05, z], 0.03, 0.03, 0.024, 14, MAT.grey);
          mRod(out, fp3(F, x, 0.05, z), fp3(F, x, 0.13, z), 0.02, wr);
        }
      }
      break;
    }
    case 'mannequin': {
      const pl = { ...base, gloss: 1 },
        O = L =>
          mLoft(
            out,
            F,
            L.map(([y, a, b, x = 0, z = 0]) => ringY(y, a, b, x, z, 2.2, 22)),
            pl,
            { caps: 3 },
          );
      mCyl(out, F, 'y', [0, 0, 0], 0.17, 0.165, 0.016, 32, MAT.metal);
      mRod(out, fp3(F, 0.02, 0.01, -0.03), fp3(F, 0.02, 0.3, -0.03), 0.02, MAT.metal);
      O([
        [0.8, 0.06, 0.07],
        [0.83, 0.14, 0.1],
        [0.92, 0.158, 0.108],
        [1.0, 0.14, 0.095],
        [1.08, 0.118, 0.082],
        [1.18, 0.132, 0.095],
        [1.28, 0.152, 0.11, 0, 0.006],
        [1.37, 0.165, 0.098],
        [1.43, 0.15, 0.075],
        [1.47, 0.08, 0.058],
        [1.5, 0.05, 0.052],
        [1.55, 0.048, 0.05],
      ]);
      O([
        [1.54, 0.035, 0.04, 0, 0.01],
        [1.565, 0.058, 0.072, 0, 0.018],
        [1.61, 0.072, 0.09, 0, 0.012],
        [1.67, 0.078, 0.1],
        [1.72, 0.07, 0.09],
        [1.755, 0.042, 0.055],
        [d.h, 0.006, 0.008],
      ]);
      for (const x of [-1, 1]) {
        O([
          [0.02, 0.042, 0.12, x * 0.09, 0.04],
          [0.05, 0.04, 0.1, x * 0.09, 0.03],
          [0.09, 0.036, 0.045, x * 0.09],
          [0.2, 0.04, 0.046, x * 0.088],
          [0.34, 0.054, 0.06, x * 0.086, -0.008],
          [0.46, 0.05, 0.054, x * 0.084],
          [0.52, 0.054, 0.058, x * 0.083, 0.006],
          [0.68, 0.072, 0.078, x * 0.08],
          [0.82, 0.08, 0.09, x * 0.078],
          [0.88, 0.05, 0.07, x * 0.07],
        ]);
        O([
          [0.74, 0.014, 0.03, x * 0.225, 0.03],
          [0.8, 0.022, 0.042, x * 0.224, 0.028],
          [0.86, 0.026, 0.03, x * 0.222, 0.02],
          [0.98, 0.034, 0.036, x * 0.216, 0.006],
          [1.1, 0.034, 0.037, x * 0.208],
          [1.24, 0.044, 0.048, x * 0.196],
          [1.36, 0.05, 0.054, x * 0.18],
          [1.42, 0.034, 0.04, x * 0.165],
        ]);
      }
      break;
    }
    case 'hanger': {
      const rnd = hashRnd(o.id),
        pal = [
          [0.85, 0.85, 0.82],
          [0.12, 0.14, 0.2],
          [0.6, 0.15, 0.15],
          [0.2, 0.35, 0.55],
          [0.75, 0.65, 0.45],
          [0.15, 0.3, 0.2],
        ];
      for (const sx of [-1, 1]) {
        const x = sx * (W - 0.03);
        mRod(out, fp3(F, x, 0.03, 0), fp3(F, x, d.h, 0), 0.028, MAT.metal);
        mRod(out, fp3(F, x, 0.03, -D), fp3(F, x, 0.03, D), 0.028, MAT.metal);
        for (const z of [-D, D]) mCyl(out, F, 'x', [x - 0.012, 0.025, z], 0.025, 0.025, 0.024, 14, MAT.black);
      }
      mRod(out, fp3(F, -W + 0.03, d.h - 0.02, 0), fp3(F, W - 0.03, d.h - 0.02, 0), 0.028, MAT.metal);
      mRod(out, fp3(F, -W + 0.03, 0.12, 0), fp3(F, W - 0.03, 0.12, 0), 0.022, MAT.metal);
      for (let x = -W + 0.14, i = 0; x < W - 0.1; x += 0.115, i++) {
        const top = d.h - 0.13,
          len = 0.6 + rnd() * 0.45,
          m = { rgb: pal[i % pal.length], tex: 'fab' },
          tw = (rnd() - 0.5) * 0.03;
        mRod(out, fp3(F, x, d.h - 0.01, 0), fp3(F, x, top, 0), 0.005, MAT.metal);
        mLoft(
          out,
          F,
          [
            [top + 0.005, 0.012, 0.05],
            [top - 0.02, 0.02, 0.11],
            [top - 0.07, 0.028, 0.2],
            [top - 0.1, 0.03, 0.215],
            [top - 0.3, 0.026, 0.19],
            [top - len * 0.8, 0.03, 0.2],
            [top - len, 0.034, 0.21],
          ].map(([y, a, b], k) => ringY(y, a, b, x + (tw * k) / 6, 0, 2.6, 20)),
          m,
          { caps: 3 },
        );
      }
      break;
    }
    case 'atm':
      B(-W, 0, -D, W, d.h, D, base);
      B(-W + 0.1, 1.05, D, W - 0.1, 1.4, D + 0.008, { rgb: [0.1, 0.25, 0.5] });
      B(-W + 0.08, 0.85, D, W - 0.08, 0.9, D + 0.18, MAT.grey);
      B(-W + 0.14, 0.9, D + 0.03, W - 0.14, 0.92, D + 0.15, MAT.black);
      B(-W, d.h - 0.2, D, W, d.h - 0.02, D + 0.02, { rgb: [0.15, 0.4, 0.8] });
      B(-W + 0.14, 0.62, D, W - 0.14, 0.66, D + 0.008, MAT.black);
      break;
    case 'wheelchair': {
      const fr = { ...MAT.metal, rgb: MAT.metal.rgb },
        V = (x, y, z) => fp3(F, x, y, z),
        rub = { rgb: [0.025, 0.025, 0.027] },
        cl = { ...base, tex: 'fab', two: true },
        T = (L, w, m) => {
          for (let i = 0; i < L.length - 1; i++) {
            mRod(out, V(...L[i]), V(...L[i + 1]), w, m);
            if (i) mSphere(out, V(...L[i]), w / 2, m, 5);
          }
        };
      const sag = (y, z, k) =>
        Array.from({ length: 11 }, (_, j) => {
          const t = (j / 10) * 2 - 1;
          return [t * 0.215, y - 0.018 * (1 - t * t) * k, z - 0.012 * (1 - t * t) * (1 - k)];
        });
      mLoft(out, F, [sag(0.5, 0.22, 1), sag(0.495, 0.05, 1), sag(0.49, -0.18, 1)], cl, { open: true });
      mLoft(out, F, [sag(0.52, -0.2, 0), sag(0.7, -0.215, 0), sag(0.9, -0.235, 0)], cl, { open: true });
      for (const s of [-1, 1]) {
        const x = s * 0.225,
          X = s * 0.285;
        mTyre(out, F, [X, 0.3, -0.14], 0.285, 0.014, rub, 40);
        mTyre(out, F, [X, 0.3, -0.14], 0.266, 0.008, fr, 40);
        mTyre(out, F, [X + s * 0.026, 0.3, -0.14], 0.238, 0.008, fr, 36);
        mCyl(out, F, 'x', [X - 0.03, 0.3, -0.14], 0.024, 0.024, 0.06, 16, fr);
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2;
          mRod(
            out,
            V(X + (i % 2 ? 0.018 : -0.018), 0.3, -0.14),
            V(X, 0.3 + Math.cos(a) * 0.262, -0.14 + Math.sin(a) * 0.262),
            0.003,
            fr,
          );
        }
        T(
          [
            [x, 0.16, -0.22],
            [x, 0.92, -0.235],
            [x, 0.94, -0.26],
            [x, 0.94, -0.33],
          ],
          0.022,
          fr,
        );
        mRod(out, V(x, 0.94, -0.31), V(x, 0.94, -0.42), 0.034, rub);
        T(
          [
            [x, 0.5, -0.22],
            [x, 0.5, 0.21],
            [x, 0.47, 0.25],
            [x * 0.9, 0.14, 0.36],
          ],
          0.022,
          fr,
        );
        T(
          [
            [x, 0.2, -0.22],
            [x, 0.2, 0.2],
            [x, 0.5, 0.2],
          ],
          0.02,
          fr,
        );
        T(
          [
            [x, 0.5, -0.16],
            [x, 0.69, -0.16],
            [x, 0.7, -0.14],
            [x, 0.7, 0.13],
            [x, 0.68, 0.15],
            [x, 0.5, 0.16],
          ],
          0.018,
          fr,
        );
        B(x - 0.028, 0.7, -0.15, x + 0.028, 0.732, 0.1, { rgb: [0.03, 0.03, 0.033], rnd: 0.012 });
        mRod(out, V(x, 0.2, -0.05), V(-x, 0.48, -0.05), 0.018, fr);
        mTyre(out, F, [x, 0.075, 0.26], 0.058, 0.016, rub, 24);
        mCyl(out, F, 'x', [x - 0.012, 0.075, 0.26], 0.05, 0.05, 0.024, 20, MAT.grey);
        mRod(out, V(x, 0.075, 0.26), V(x, 0.21, 0.19), 0.024, fr);
        B(x * 0.55 - 0.075, 0.1, 0.33, x * 0.55 + 0.075, 0.115, D, { ...MAT.black, rnd: 0.005 });
      }
      break;
    }
    case 'examtable':
      legs(0.06, 0.12, 0.05, 0.5, MAT.metal);
      B(-W, 0.5, -D, W, 0.6, D, { ...base, gloss: 1, rnd: 0.035 });
      B(-W + 0.02, 0.59, -D + 0.02, W - 0.02, d.h, -D + 0.45, { ...lite, gloss: 1, rnd: 0.04 });
      B(-W + 0.04, 0.6, -D + 0.5, W - 0.04, 0.604, D - 0.05, { rgb: [0.93, 0.93, 0.92] });
      break;
    case 'palm': {
      const rnd = hashRnd(o.id),
        bark = { rgb: [0.34, 0.27, 0.19] },
        top = d.h - 0.75,
        cx = t => 0.28 * t * t,
        R = [];
      for (let i = 0; i <= 30; i++) {
        const t = i / 30,
          r = 0.13 - 0.05 * t + (i < 2 ? 0.05 - i * 0.02 : 0);
        for (const q of [1.09, 0.95]) R.push(ringY(t * top + (q < 1 ? 0.06 : 0), r * q, r * q, cx(t), 0, 2, 14));
      }
      mLoft(out, F, R, bark);
      const px = cx(1);
      if (!o.bare)
        for (let i = 0; i < 16; i++) {
          const a = i * 2.4 + rnd() * 0.3,
            c = Math.cos(a),
            sn = Math.sin(a),
            L = Math.min(W, 1.3) * (0.95 + rnd() * 0.25),
            up = 0.75 - (i / 16) * 1.05,
            m = {
              rgb: [
                [0.13, 0.27, 0.07],
                [0.17, 0.33, 0.09],
                [0.1, 0.22, 0.06],
              ][i % 3],
              two: true,
            },
            at = t => [px + c * L * t, top + 0.05 + up * t - (0.55 + 0.35 * (1 - up)) * t * t, sn * L * t];
          let p0 = at(0);
          for (let q = 1; q <= 14; q++) {
            const t = q / 14,
              p1 = at(t),
              w = 0.34 * Math.sin(Math.min(1, t * 1.15 + 0.12) * Math.PI) ** 0.7 * 0.62;
            if (q % 2)
              mRod(out, fp3(F, ...at((q - 1) / 14)), fp3(F, ...at(Math.min(1, (q + 1) / 14))), 0.018 * (1.2 - t), m);
            for (const sd of [-1, 1]) {
              const tx2 = p1[0] + c * w * 0.55 - sn * sd * w,
                tz2 = p1[2] + sn * w * 0.55 + c * sd * w,
                ty = p1[1] - w * 0.5;
              mQuad(
                out,
                [
                  fp3(F, ...p0),
                  fp3(F, p0[0] + c * 0.045, p0[1], p0[2] + sn * 0.045),
                  fp3(F, tx2, ty, tz2),
                  fp3(F, tx2, ty, tz2),
                ]
                  .slice(0, 3)
                  .concat([fp3(F, (p0[0] + tx2) / 2, (p0[1] + ty) / 2 + 0.012, (p0[2] + tz2) / 2)]),
                m,
              );
            }
            p0 = p1;
          }
        }
      for (let i = 0; i < 4; i++)
        mSphere(
          out,
          fp3(F, px + Math.cos(i * 1.6) * 0.13, top - 0.04, Math.sin(i * 1.6) * 0.13),
          0.085,
          { rgb: [0.25, 0.17, 0.08] },
          6,
        );
      break;
    }
    case 'snowman':
      mSphere(out, fp3(F, 0, 0.32, 0), 0.34 * k[0], base, 12);
      mSphere(out, fp3(F, 0, 0.8, 0), 0.25 * k[0], base, 12);
      mSphere(out, fp3(F, 0, 1.13, 0), 0.17 * k[0], base, 12);
      mCyl(out, F, 'z', [0, 1.13, 0.15], 0.024, 0.002, 0.15, 12, { rgb: [0.95, 0.42, 0.08] }, 0);
      for (const sx of [-1, 1]) {
        mSphere(out, fp3(F, sx * 0.055, 1.18, 0.158), 0.013, MAT.black, 5);
        mRod(out, fp3(F, sx * 0.22, 0.85, 0), fp3(F, sx * 0.42, 1.05, 0.05), 0.02, { rgb: [0.25, 0.17, 0.1] });
        mRod(out, fp3(F, sx * 0.36, 0.99, 0.035), fp3(F, sx * 0.4, 0.93, 0.07), 0.01, { rgb: [0.25, 0.17, 0.1] });
      }
      for (const y of [0.74, 0.84, 0.93]) mSphere(out, fp3(F, 0, y, y > 0.9 ? 0.215 : 0.243), 0.014, MAT.black, 5);
      mCyl(out, F, 'y', [0, 1.265, 0], 0.17, 0.17, 0.014, 32, MAT.black);
      mCyl(out, F, 'y', [0, 1.278, 0], 0.1, 0.108, 0.15, 32, MAT.black);
      mCyl(out, F, 'y', [0, 1.28, 0], 0.103, 0.104, 0.03, 32, { rgb: [0.6, 0.1, 0.1] }, 0);
      mLoft(
        out,
        F,
        Array.from({ length: 29 }, (_, i) => {
          const a = (i / 28) * Math.PI * 2;
          return Array.from({ length: 10 }, (_, j) => {
            const b = (j / 10) * Math.PI * 2,
              q = 0.148 + Math.cos(b) * 0.026;
            return [Math.cos(a) * q, 0.99 + Math.sin(b) * 0.03, Math.sin(a) * q];
          });
        }),
        { rgb: [0.7, 0.1, 0.1], tex: 'fab' },
      );
      B(0.05, 0.76, 0.2, 0.11, 0.98, 0.225, { rgb: [0.7, 0.1, 0.1], tex: 'fab', rnd: 0.008 });
      break;
    case 'boat': {
      const S = [
          [-D, 0.78, 0],
          [-D + 0.02, 0.8, 0],
          [-1.2, 0.95, 0],
          [-0.4, 1, 0],
          [0.4, 0.97, 0.01],
          [1.0, 0.8, 0.04],
          [1.4, 0.52, 0.09],
          [1.66, 0.24, 0.14],
          [D, 0.03, 0.18],
        ],
        sec = ([z, k, up]) => {
          const w = W * k,
            h = d.h + up * 0.9,
            t = Math.min(0.035, w * 0.6),
            y0 = up;
          return [
            [-w, h],
            [-w * 0.97, h * 0.62 + y0 * 0.4],
            [-w * 0.78, 0.13 + y0],
            [-w * 0.4, 0.03 + y0],
            [0, y0],
            [w * 0.4, 0.03 + y0],
            [w * 0.78, 0.13 + y0],
            [w * 0.97, h * 0.62 + y0 * 0.4],
            [w, h],
            [w, h],
            [w - t, h],
            [w - t, h],
            [(w - t) * 0.95, h * 0.62 + y0 * 0.4],
            [(w - t) * 0.72, 0.17 + y0],
            [0, 0.07 + y0],
            [-(w - t) * 0.72, 0.17 + y0],
            [-(w - t) * 0.95, h * 0.62 + y0 * 0.4],
            [-(w - t), h],
            [-(w - t), h],
            [-w, h],
          ].map(([x, y]) => [x, y, z]);
        };
      mLoft(out, F, S.map(sec), (i, j) => (j > 10 && j < 17 ? lite : base));
      B(-W * 0.76, 0.08, -D - 0.004, W * 0.76, d.h - 0.004, -D + 0.03, base);
      for (const [z, kk] of [
        [-1.35, 0.88],
        [-0.35, 0.93],
        [0.75, 0.8],
      ])
        B(-W * kk, 0.36, z, W * kk, 0.395, z + 0.24, lite);
      for (const sx of [-1, 1]) {
        mRod(out, fp3(F, sx * 0.2, 0.42, -1.2), fp3(F, sx * 0.34, 0.47, 0.85), 0.034, { rgb: [0.55, 0.42, 0.28] });
        B(sx * 0.34 - 0.06, 0.46, 0.82, sx * 0.34 + 0.06, 0.48, 1.22, { rgb: [0.55, 0.42, 0.28], rnd: 0.008 });
      }
      break;
    }
    case 'seesaw': {
      B(-0.12, 0, -0.15, 0.12, 0.45, 0.15, MAT.metal);
      const a = fp3(F, 0, 0.18, -D),
        b = fp3(F, 0, 0.72, D),
        dv = sub3(b, a),
        L = Math.hypot(dv.x, dv.y, dv.z),
        Fp = dirFrame(a, dv);
      mBox(out, Fp, -0.13 * k[0], -0.025, 0, 0.13 * k[0], 0.025, L, base);
      for (const t of [0.14, 0.86])
        mBox(out, Fp, -0.13 * k[0], 0.025, L * t - 0.015, 0.13 * k[0], 0.2, L * t + 0.015, MAT.metal);
      break;
    }
    case 'gazebo': {
      const roof = { rgb: [0.25, 0.27, 0.3] };
      B(-W, 0, -D, W, 0.2, D, base);
      for (const [sx, sz] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ])
        B(
          sx * (W - 0.15) - 0.07,
          0.2,
          sz * (D - 0.15) - 0.07,
          sx * (W - 0.15) + 0.07,
          2.25,
          sz * (D - 0.15) + 0.07,
          dark,
        );
      B(-W - 0.1, 2.25, -D - 0.1, W + 0.1, 2.33, D + 0.1, dark);
      mCyl(out, F, 'y', [0, 2.33, 0], (W + 0.25) * 1.414, 0, d.h - 2.33, 4, roof, 0);
      B(-W + 0.2, 0.7, -D + 0.12, W - 0.2, 0.76, -D + 0.18, dark);
      for (const sx of [-1, 1]) B(sx * (W - 0.15) - 0.03, 0.7, -D + 0.2, sx * (W - 0.15) + 0.03, 0.76, D - 0.2, dark);
      B(-W + 0.25, 0.2, -D + 0.25, W - 0.25, 0.62, -D + 0.6, lite);
      break;
    }
    case 'bus': {
      const pt = { ...base, gloss: 1 },
        trim = { rgb: [0.03, 0.03, 0.035] },
        t = d.h,
        w = W,
        r = W - 0.06,
        z0 = -D + 0.55,
        step = (2 * D - 1.75) / 6,
        S = [
          [-D + 0.02, 0.5, 1.4, t - 0.16, w - 0.09, r - 0.1],
          [-D + 0.12, 0.42, 1.4, t - 0.05, w - 0.02, r - 0.02],
          [-D + 0.35, 0.38, 1.4, t, w, r],
        ],
        gl2 = [];
      for (let i = 0; i < 6; i++) {
        gl2.push(S.length);
        S.push([z0 + i * step, 0.38, 1.4, t, w, r], [z0 + (i + 1) * step - 0.07, 0.38, 1.4, t, w, r]);
      }
      S.push([D - 1.15, 0.38, 1.4, t, w, r], [D - 0.35, 0.38, 1.3, t, w, r]);
      gl2.push(S.length - 2);
      const fr = S.length - 1;
      S.push(
        [D - 0.2, 0.38, 1.25, t - 0.03, w - 0.01, r - 0.03],
        [D - 0.03, 0.42, 1.2, t - 0.12, w - 0.07, r - 0.12],
        [D, 0.5, 1.15, t - 0.24, w - 0.13, r - 0.2],
      );
      mCarSkin(
        out,
        F,
        S,
        pt,
        trim,
        i => gl2.includes(i),
        () => false,
      );
      const pane = { rgb: [0.02, 0.026, 0.032], gloss: 1, rnd: 0.05 };
      B(-W + 0.16, 1.2, D - 0.06, W - 0.16, 2.42, D + 0.025, pane);
      B(-W + 0.22, 2.5, D - 0.12, W - 0.22, 2.8, D + 0.012, { ...pane, rnd: 0.03 });
      B(-W + 0.4, 2.56, D + 0.012, W - 0.4, 2.74, D + 0.016, { rgb: [0.95, 0.55, 0.1] });
      B(-W + 0.22, 1.5, -D - 0.005, W - 0.22, 2.4, -D + 0.09, pane);
      B(-W + 0.05, 0.34, D - 0.16, W - 0.05, 0.62, D + 0.05, { ...trim, rnd: 0.06 });
      B(-W + 0.05, 0.34, -D - 0.04, W - 0.05, 0.62, -D + 0.16, { ...trim, rnd: 0.06 });
      for (const x of [-1, 1]) B(x * W - 0.006, 1.0, -D + 0.4, x * W + 0.006, 1.22, D - 1.75, lite);
      B(W - 0.02, 0.45, D - 1.62, W + 0.008, 2.5, D - 0.6, trim);
      for (const z of [D - 1.58, D - 1.09]) B(W, 0.55, z, W + 0.014, 2.42, z + 0.45, pane);
      for (const x of [-1, 1]) {
        B(x * (W - 0.32) - 0.2, 0.72, D - 0.06, x * (W - 0.32) + 0.2, 0.9, D + 0.02, {
          rgb: [0.9, 0.9, 0.84],
          gloss: 1,
          rnd: 0.05,
        });
        B(x * (W - 0.14) - 0.07, 0.8, -D - 0.005, x * (W - 0.14) + 0.07, 1.25, -D + 0.09, { css: '#E5483A' });
        B(x * (W + 0.1) - 0.08, 2.0, D - 0.02, x * (W + 0.1) + 0.08, 2.4, D + 0.1, { ...MAT.black, rnd: 0.04 });
        for (const z of [D - 2.45, -D + 2.6]) {
          mCyl(out, F, 'x', [x > 0 ? W - 0.4 : -W - 0.004, 0.52, z], 0.56, 0.56, 0.404, 36, {
            rgb: [0.015, 0.015, 0.017],
          });
          mWheel(out, F, x * (W - 0.1), 0.48, z, 0.48, 0.28, MAT.metal);
        }
      }
      break;
    }
    case 'truck': {
      const pt = { ...base, gloss: 1 },
        trim = { rgb: [0.03, 0.03, 0.035] },
        cz = D - 1.6,
        w = W - 0.02,
        r = W - 0.13,
        t = d.h,
        side = { ...pt, rnd: 0.012 };
      mCarSkin(
        out,
        F,
        [
          [cz, 0.5, 1.12, t - 0.12, w - 0.04, r - 0.03],
          [cz + 0.08, 0.46, 1.12, t - 0.03, w, r],
          [cz + 0.3, 0.46, 1.12, t, w, r],
          [cz + 0.38, 0.46, 1.12, t, w, r],
          [cz + 1.0, 0.46, 1.1, t - 0.02, w, r],
          [cz + 1.08, 0.46, 1.08, t - 0.08, w, r],
          [D - 0.14, 0.46, 1.02, 1.14, w - 0.02, w - 0.08],
          [D - 0.04, 0.48, 0.9, 1.02, w - 0.05, w - 0.14],
          [D - 0.005, 0.52, 0.8, 0.9, w - 0.1, w - 0.22],
        ],
        pt,
        trim,
        i => i === 3,
        i => i === 5,
      );
      B(-W + 0.35, 0.4, -D + 0.1, W - 0.35, 0.62, cz + 0.1, trim);
      B(-W, 0.74, -D, W, 0.82, cz - 0.06, MAT.grey);
      for (let i = 0; i < 6; i++) B(-W + 0.05, 0.66, -D + 0.25 + i * 0.52, W - 0.05, 0.74, -D + 0.31 + i * 0.52, trim);
      for (const x of [-1, 1]) {
        B(Math.min(x * W, x * (W - 0.035)), 0.82, -D, Math.max(x * W, x * (W - 0.035)), 1.2, cz - 0.06, side);
        for (const y of [0.93, 1.08])
          B(
            Math.min(x * (W - 0.004), x * (W + 0.008)),
            y - 0.012,
            -D + 0.05,
            Math.max(x * (W - 0.004), x * (W + 0.008)),
            y + 0.012,
            cz - 0.1,
            dark,
          );
      }
      B(-W, 0.82, -D, W, 1.2, -D + 0.035, side);
      for (const x of [-W + 0.03, -0.3, 0.3, W - 0.03])
        mRod(out, fp3(F, x, 0.82, cz - 0.08), fp3(F, x, 1.62, cz - 0.08), 0.04, MAT.metal);
      for (const y of [1.22, 1.62])
        mRod(out, fp3(F, -W + 0.03, y, cz - 0.08), fp3(F, W - 0.03, y, cz - 0.08), 0.04, MAT.metal);
      B(-W + 0.04, 0.36, D - 0.14, W - 0.04, 0.58, D + 0.03, { ...trim, rnd: 0.05 });
      B(-0.4, 0.66, D - 0.05, 0.4, 0.8, D + 0.004, { ...MAT.black, rnd: 0.02 });
      for (const x of [-1, 1]) {
        B(x * (W - 0.27) - 0.15, 0.66, D - 0.12, x * (W - 0.27) + 0.15, 0.82, D + 0.006, {
          rgb: [0.88, 0.89, 0.86],
          gloss: 1,
          rnd: 0.04,
        });
        B(x * (W + 0.07) - 0.06, 1.12, cz + 1.12, x * (W + 0.07) + 0.06, 1.4, cz + 1.2, { ...MAT.black, rnd: 0.03 });
        B(x * (W - 0.13) - 0.09, 0.62, -D - 0.012, x * (W - 0.13) + 0.09, 0.72, -D + 0.02, { css: '#E5483A' });
        B(x * W - 0.01, 0.92, cz + 0.36, x * W + 0.006, 0.95, cz + 0.5, MAT.black);
        for (const z of [D - 0.82, -D + 1.05]) {
          if (z > 0)
            mCyl(out, F, 'x', [x > 0 ? W - 0.26 : -W + 0.012, 0.34, z], 0.38, 0.38, 0.248, 32, {
              rgb: [0.015, 0.015, 0.017],
            });
          mWheel(out, F, x * (W - 0.07), 0.33, z, 0.33, 0.2, MAT.metal);
        }
      }
      break;
    }
    case 'phonebooth': {
      const glass = { rgb: [0.6, 0.75, 0.85], alpha: 0.25 };
      B(-W, 0, -D, W, 0.05, D, MAT.grey);
      legs(0.03, 0.03, 0.06, d.h - 0.2, base);
      B(-W, d.h - 0.2, -D, W, d.h, D, base);
      for (const [a, b] of [
        [
          [-W + 0.03, -D + 0.03],
          [W - 0.03, -D + 0.03],
        ],
        [
          [W - 0.03, -D + 0.03],
          [W - 0.03, D - 0.03],
        ],
        [
          [-W + 0.03, -D + 0.03],
          [-W + 0.03, D - 0.03],
        ],
      ])
        mQuad(
          out,
          [
            fp3(F, a[0], 0.05, a[1]),
            fp3(F, b[0], 0.05, b[1]),
            fp3(F, b[0], d.h - 0.2, b[1]),
            fp3(F, a[0], d.h - 0.2, a[1]),
          ],
          glass,
        );
      B(-0.16, 1.05, -D + 0.05, 0.16, 1.5, -D + 0.2, MAT.grey);
      B(-0.2, 0.95, -D + 0.05, 0.2, 0.98, -D + 0.3, MAT.metal);
      B(-0.13, 1.15, -D + 0.2, -0.07, 1.42, -D + 0.25, MAT.black);
      break;
    }
    case 'mailbox': {
      B(-0.06, 0, -0.06, 0.06, 0.55, 0.06, dark);
      B(-0.16, 0, -0.16, 0.16, 0.03, 0.16, dark);
      const pt = { ...base, gloss: 1 },
        sec = (x, k) =>
          [
            [-D * k, 0.55 + (1 - k)],
            [D * k, 0.55 + (1 - k)],
            ...Array.from({ length: 17 }, (_, i) => {
              const a = (i / 16) * Math.PI;
              return [Math.cos(a) * D * k, 1.08 + Math.sin(a) * D * k];
            }),
          ].map(([z, y]) => [x, y, z]);
      mLoft(
        out,
        F,
        [sec(-W, 0.95), sec(-W + 0.012, 1), sec(-W + 0.012, 1), sec(W - 0.012, 1), sec(W - 0.012, 1), sec(W, 0.95)],
        pt,
        { caps: 3 },
      );
      B(-W + 0.07, 1.0, D - 0.01, W - 0.07, 1.05, D + 0.022, { ...pt, rnd: 0.01 });
      B(-W + 0.08, 0.975, D - 0.01, W - 0.08, 0.998, D + 0.004, MAT.black);
      B(-W + 0.1, 0.65, D - 0.002, W - 0.1, 0.85, D + 0.005, { rgb: [0.93, 0.93, 0.9] });
      B(-W + 0.13, 0.78, D + 0.005, W - 0.13, 0.8, D + 0.007, base);
      B(-W + 0.13, 0.72, D + 0.005, 0.04, 0.735, D + 0.007, MAT.grey);
      break;
    }
    case 'barricade': {
      const wht = { rgb: [0.93, 0.93, 0.9] };
      for (const sx of [-1, 1])
        for (const sz of [-1, 1])
          mRod(out, fp3(F, sx * (W - 0.1), 0, sz * D), fp3(F, sx * (W - 0.1), d.h, 0), 0.05, MAT.metal);
      for (const [y0, y1] of [
        [0.72, 0.94],
        [0.3, 0.46],
      ])
        for (let i = 0; i < 8; i++)
          B(-W + (i * W) / 4, y0, -0.02, -W + ((i + 1) * W) / 4, y1, 0.02, i % 2 ? wht : base);
      break;
    }
    case 'billboard':
      for (const sx of [-1, 1]) B(sx * (W - 0.6) - 0.1, 0, -0.1, sx * (W - 0.6) + 0.1, 1.6, 0.1, MAT.metal);
      B(-W, 1.6, -D + 0.1, W, d.h, D - 0.1, dark);
      B(-W + 0.08, 1.68, D - 0.1, W - 0.08, d.h - 0.08, D - 0.09, { rgb: [0.93, 0.93, 0.9] });
      B(-W + 0.2, 2.3, D - 0.09, -0.1, d.h - 0.25, D - 0.084, base);
      B(0.1, 3.1, D - 0.09, W - 0.25, 3.3, D - 0.084, MAT.grey);
      B(0.1, 2.7, D - 0.09, W - 0.6, 2.85, D - 0.084, MAT.grey);
      break;
    case 'shelfrack': {
      const rnd = hashRnd(o.id),
        beam = { rgb: [0.9, 0.45, 0.1] },
        box = { rgb: [0.62, 0.48, 0.3] };
      legs(0.04, 0.04, 0.07, d.h, base);
      for (const y of [0.12, 0.95, 1.78]) {
        B(-W, y, -D, W, y + 0.08, -D + 0.05, beam);
        B(-W, y, D - 0.05, W, y + 0.08, D, beam);
        B(-W + 0.04, y + 0.08, -D + 0.02, W - 0.04, y + 0.1, D - 0.02, MAT.wood);
        let x = -W + 0.1;
        while (x < W - 0.5) {
          const bw = 0.4 + rnd() * 0.35,
            bh = 0.3 + rnd() * 0.35;
          if (rnd() > 0.2)
            B(x, y + 0.1, -D + 0.1, Math.min(W - 0.08, x + bw), y + 0.1 + bh, D - 0.1 - rnd() * 0.15, box);
          x += bw + 0.06;
        }
      }
      break;
    }
    case 'handtruck':
      for (const sx of [-1, 1]) {
        mCyl(out, F, 'x', [sx * 0.21 - 0.02, 0.12, -0.12], 0.12, 0.12, 0.04, 12, MAT.black);
        mRod(out, fp3(F, sx * 0.17, 0.04, -0.05), fp3(F, sx * 0.17, d.h, -0.2), 0.03, base);
      }
      B(-0.22, 0.02, -0.06, 0.22, 0.035, D, MAT.metal);
      for (const t of [0.3, 0.6, 1])
        mRod(
          out,
          fp3(F, -0.17, 0.04 + (d.h - 0.04) * t, -0.05 - 0.15 * t),
          fp3(F, 0.17, 0.04 + (d.h - 0.04) * t, -0.05 - 0.15 * t),
          0.03,
          base,
        );
      break;
    case 'antenna': {
      B(-0.25, 0, -0.25, 0.25, 0.05, 0.25, MAT.grey);
      mCyl(out, F, 'y', [0, 0.05, 0], 0.03, 0.03, 0.85, 14, MAT.metal, 0);
      const c = fp3(F, 0, 0.9, 0),
        dv = fv3(F, 0, 0.5, 0.85),
        Fd = dirFrame(c, dv),
        r = 0.42 * k[0],
        dish = { rgb: lite.rgb, gloss: 1 };
      mLoft(
        out,
        Fd,
        [
          [0.004, -0.012],
          [0.35, 0.012],
          [0.7, 0.075],
          [1, 0.16],
          [1, 0.16],
          [1.015, 0.17],
          [1, 0.176],
          [1, 0.176],
          [0.7, 0.09],
          [0.35, 0.026],
          [0.004, 0.004],
        ].map(([t, z]) => ringZ(z, r * t, r * t, 0, 0, 2, 40)),
        dish,
      );
      mBox(out, Fd, -0.05, -0.05, -0.1, 0.05, 0.05, -0.005, { ...MAT.grey, rnd: 0.012 });
      for (const [x, y] of [
        [0, -r],
        [-0.36 * k[0], 0.2 * k[0]],
        [0.36 * k[0], 0.2 * k[0]],
      ]) {
        const a = fp3(Fd, x, y, 0.17),
          b = fp3(Fd, 0, -0.03, 0.47);
        mRod(out, a, b, 0.012, MAT.metal);
      }
      mCyl(out, Fd, 'z', [0, -0.03, 0.42], 0.045, 0.035, 0.1, 18, MAT.grey);
      break;
    }
    case 'clothesline': {
      const rnd = hashRnd(o.id),
        pal = [
          [0.93, 0.93, 0.9],
          [0.3, 0.5, 0.75],
          [0.85, 0.35, 0.3],
          [0.95, 0.85, 0.4],
          [0.9, 0.9, 0.92],
          [0.4, 0.65, 0.5],
        ];
      for (const sx of [-1, 1]) {
        mCyl(out, F, 'y', [sx * (W - 0.05), 0, 0], 0.025, 0.025, d.h, 14, base, 2);
        mRod(out, fp3(F, sx * (W - 0.05), d.h - 0.03, -D), fp3(F, sx * (W - 0.05), d.h - 0.03, D), 0.03, base);
        mCyl(out, F, 'y', [sx * (W - 0.05), 0, 0], 0.17, 0.15, 0.06, 24, MAT.grey);
      }
      const ln = x => d.h - 0.03 - 0.05 * (1 - (x / (W - 0.05)) ** 2);
      for (const z of [-0.15, 0.15]) {
        for (let i = 0; i < 12; i++) {
          const x0 = -W + 0.05 + (i / 12) * (2 * W - 0.1),
            x1 = x0 + (2 * W - 0.1) / 12;
          mRod(out, fp3(F, x0, ln(x0), z), fp3(F, x1, ln(x1), z), 0.007, MAT.grey);
        }
        let x = -W + 0.2,
          i = z > 0 ? 3 : 0;
        while (x < W - 0.5) {
          const w = 0.3 + rnd() * 0.3,
            len = 0.4 + rnd() * 0.45,
            ph = rnd() * 6,
            m = { rgb: pal[i++ % pal.length], tex: 'fab', two: true };
          mLoft(
            out,
            F,
            [0, 0.25, 0.6, 1].map(t =>
              Array.from({ length: 15 }, (_, j) => {
                const xx = x + (j / 14) * w;
                return [xx, ln(xx) - 0.004 - len * t, z + 0.035 * t * Math.sin(j * 0.75 + ph) + 0.02 * t * t];
              }),
            ),
            m,
            { open: true },
          );
          for (const xx of [x + 0.03, x + w - 0.03])
            B(xx - 0.006, ln(xx) - 0.045, z - 0.01, xx + 0.006, ln(xx) + 0.02, z + 0.01, { rgb: [0.62, 0.45, 0.25] });
          x += w + 0.08 + rnd() * 0.2;
        }
      }
      break;
    }
    case 'guitar': {
      const y0 = 0.17,
        spr = { ...base, gloss: 1, tex: undefined },
        line = Array.from({ length: 40 }, (_, i) => {
          const a = (i / 40) * Math.PI * 2,
            t = (1 - Math.cos(a)) / 2,
            w =
              t < 0.42
                ? 0.195 * Math.sin((Math.min(1, t / 0.24) * Math.PI) / 2) ** 0.6 -
                  0.07 * Math.max(0, (t - 0.24) / 0.18) ** 1.6
                : t < 0.6
                  ? 0.125
                  : 0.125 +
                    0.018 * Math.sin(((t - 0.6) / 0.22) * Math.PI) -
                    (t > 0.82 ? 0.125 * ((t - 0.82) / 0.18) ** 2.4 : 0);
          return [Math.sin(a) >= 0 ? w : -w, y0 + t * 0.49];
        });
      const slab = (z, k) => line.map(([x, y]) => [x * k, y0 + 0.245 + (y - y0 - 0.245) * k, z]);
      mLoft(
        out,
        F,
        [slab(-0.05, 0.97), slab(-0.046, 1), slab(-0.046, 1), slab(0.044, 1), slab(0.044, 1), slab(0.05, 0.97)],
        i => (i < 0 || i > 3 ? spr : dark),
        { caps: 3 },
      );
      mCyl(out, F, 'z', [0, y0 + 0.31, 0.049], 0.055, 0.055, 0.0025, 28, { rgb: [0.55, 0.42, 0.28] });
      mCyl(out, F, 'z', [0, y0 + 0.31, 0.05], 0.047, 0.047, 0.003, 28, { rgb: [0.015, 0.012, 0.01] });
      B(-0.075, y0 + 0.13, 0.049, 0.075, y0 + 0.155, 0.06, { rgb: [0.06, 0.04, 0.03], rnd: 0.004 });
      B(-0.026, 0.5, 0.044, 0.026, 0.985, 0.058, { rgb: [0.06, 0.04, 0.03], rnd: 0.004 });
      B(-0.024, 0.62, 0.012, 0.024, 0.99, 0.046, { ...dark, rnd: 0.012 });
      B(-0.036, 0.985, 0.018, 0.036, d.h, 0.036, { ...dark, rnd: 0.006 });
      for (let i = 0; i < 6; i++) {
        mRod(
          out,
          fp3(F, -0.018 + i * 0.0072, y0 + 0.145, 0.062),
          fp3(F, -0.016 + i * 0.0064, 0.99, 0.06),
          0.0014,
          MAT.metal,
        );
        const sx = i < 3 ? -1 : 1;
        mRod(
          out,
          fp3(F, sx * 0.036, 1.005 + (i % 3) * 0.026, 0.027),
          fp3(F, sx * 0.052, 1.005 + (i % 3) * 0.026, 0.027),
          0.01,
          MAT.metal,
        );
      }
      for (let i = 0; i < 11; i++)
        B(
          -0.026,
          0.54 + (0.44 * (1 - 2 ** (-i / 9))) / 0.57,
          0.0575,
          0.026,
          0.5418 + (0.44 * (1 - 2 ** (-i / 9))) / 0.57,
          0.0592,
          MAT.metal,
        );
      const V = (x, y, z) => fp3(F, x, y, z),
        st = MAT.black;
      mRod(out, V(0, 0.12, -0.09), V(0, 0.62, -0.09), 0.02, st);
      for (const a of [0.5, 2.64, -1.57])
        mRod(out, V(0, 0.18, -0.09), V(Math.cos(a) * 0.18, 0.012, -0.05 + Math.sin(a) * 0.12), 0.018, st);
      for (const sx of [-1, 1]) {
        mRod(out, V(0, 0.16, -0.085), V(sx * 0.11, 0.15, -0.06), 0.016, st);
        mRod(out, V(sx * 0.11, 0.15, -0.06), V(sx * 0.11, 0.155, 0.07), 0.018, st);
      }
      break;
    }
    case 'djbooth':
      B(-W, 0, -D, W, 0.95, D, base);
      B(-W - 0.02, 0.95, -D - 0.02, W + 0.02, 0.98, D + 0.02, MAT.grey);
      B(-W + 0.05, 0.4, D, W - 0.05, 0.46, D + 0.006, { rgb: [0.3, 0.5, 0.95] });
      B(-W + 0.05, 0.6, D, W - 0.05, 0.63, D + 0.006, { rgb: [0.9, 0.3, 0.7] });
      for (const sx of [-1, 1]) {
        B(sx * 0.5 - 0.2, 0.98, -0.2, sx * 0.5 + 0.2, 1.0, 0.2, MAT.black);
        mCyl(out, F, 'y', [sx * 0.5, 1.0, 0], 0.16, 0.16, 0.012, 16, MAT.grey);
        mCyl(out, F, 'y', [sx * 0.5, 1.012, 0], 0.05, 0.05, 0.004, 10, { rgb: [0.85, 0.3, 0.2] });
      }
      B(-0.16, 0.98, -0.2, 0.16, 1.0, 0.2, MAT.metal);
      for (let i = 0; i < 4; i++)
        B(-0.11 + i * 0.07, 1.0, -0.12, -0.09 + i * 0.07, 1.012, 0.02 + (i % 2) * 0.08, MAT.black);
      break;
    default:
      B(-W, 0, -D, W, d.h, D, base); // a plain box until a piece has its own shape
  }
  if (scaled)
    out.forEach(f => {
      f.n = norm(f.n);
      if (f.vn) f.vn = f.vn.map(norm);
    });
  return tintFaces(out, o);
}

function standFaces(out, x, z, top) {
  if (top < 0.25) return;
  const j = Math.min(0.5, top * 0.45),
    mid = Math.min(top, j + 0.95);
  if (typeof gearSink === 'function' && gearSink('stand', null, { x, z, top, j, mid })) return; // the Blender-made stand (3-D view)
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    mRod(out, { x, y: j, z }, { x: x + Math.sin(a) * 0.5, y: 0.01, z: z + Math.cos(a) * 0.5 }, 0.022, MAT.metal);
  }
  mRod(out, { x, y: j - 0.06, z }, { x, y: mid, z }, 0.034, MAT.metal);
  mRod(out, { x, y: mid, z }, { x, y: top, z }, 0.024, MAT.metal);
  mBox(out, yawFrame({ x, y: 0, z }, 0), -0.025, mid - 0.04, -0.025, 0.025, mid, 0.025, MAT.black);
}
// a grip frame on a C-stand: the cloth (silk: white translucent; flag and black: solid black), a metal frame, an arm down to the stand
function gripFaces(g) {
  const G = GRIPS[g.fx],
    out = [],
    F = dirFrame({ x: g.x, y: g.y, z: g.z }, dirFrom(g.pan || 0, g.tilt || 0)),
    w = G.w / 2,
    h = G.h / 2,
    Q = (x, y) => fp3(F, x, y, 0);
  const cloth =
    G.kind === 'silk'
      ? { rgb: [0.92, 0.92, 0.9], alpha: true, two: true }
      : G.kind === 'net'
        ? { rgb: [0.06, 0.06, 0.07], alpha: true, two: true }
        : { rgb: [0.02, 0.02, 0.025], two: true };
  mQuad(out, [Q(-w, -h), Q(w, -h), Q(w, h), Q(-w, h)], cloth);
  for (const [a, b] of [
    [
      [-w, -h],
      [w, -h],
    ],
    [
      [w, -h],
      [w, h],
    ],
    [
      [w, h],
      [-w, h],
    ],
    [
      [-w, h],
      [-w, -h],
    ],
  ])
    mRod(out, Q(a[0], a[1]), Q(b[0], b[1]), G.w > 1.5 ? 0.025 : 0.012, MAT.metal);
  const bot = Q(0, -h);
  if (bot.y > 0.3) {
    mRod(out, bot, { x: bot.x, y: Math.max(0.3, bot.y - 0.15), z: bot.z }, 0.012, MAT.metal);
    standFaces(out, bot.x, bot.z, Math.max(0.3, bot.y - 0.15));
  }
  return out;
}
function fixtureFaces(li) {
  const l = li.l,
    fx = FIX(l.fx),
    kind = fixKind(fx.id),
    P = li.P,
    out = [],
    em = { emit: li.K, col: li.col },
    md = modOf(l, fx),
    mid = md ? md.id : '',
    up = ceilOver(P.x, P.z),
    roof = up < 1e6 && P.y < up;
  // how the front looks: barn doors / reflector bare, a diffusion frame, or a box; a lantern is a glowing ball
  const df = /^(chimera|dome|domegrid|pbox)$/.test(mid)
    ? 'box'
    : mid === 'fdiff'
      ? 'diff'
      : mid === 'lantern'
        ? 'lantern'
        : 'none';
  if (kind === 'bulb') {
    // a practical lamp: bulb under a shade, stem down to the table or floor it stands on
    if (
      state.set.props.some(
        p => /^(campfire|fireplace)$/.test(p.type) && Math.hypot(p.x - P.x, p.z - P.z) < 0.6 && P.y < 1,
      )
    )
      return out; // the glow of a fire: the flames are its body
    const F0 = yawFrame({ x: P.x, y: 0, z: P.z }, 0),
      surf = surfaceBelow(P.x, P.z, P.y - 0.1);
    mCyl(out, F0, 'y', [0, P.y - 0.035, 0], 0.035, 0.035, 0.07, 10, em);
    mCyl(out, F0, 'y', [0, P.y - 0.1, 0], 0.15, 0.085, 0.2, 18, { emit: li.K, col: li.col, dim: 0.35, two: true }, 0);
    if (roof && P.y > 1.7)
      mCyl(out, F0, 'y', [0, P.y + 0.1, 0], 0.005, 0.005, Math.max(0.01, up - P.y - 0.1), 6, MAT.black, 0); // up there it is a pendant on its cord
    else if (P.y - 0.1 - surf > 0.05) {
      mCyl(out, F0, 'y', [0, surf, 0], 0.085, 0.07, 0.025, 14, MAT.black);
      mCyl(out, F0, 'y', [0, surf + 0.025, 0], 0.009, 0.009, P.y - 0.135 - surf, 6, MAT.metal, 0);
    }
    return out;
  }
  if (kind === 'china' || kind === 'balloon') {
    const Rr = kind === 'china' ? 0.3 : 0.8,
      hang = roof;
    mSphere(out, P, Rr, { emit: li.K, col: li.col, dim: kind === 'china' ? 0.55 : 0.4 }, kind === 'china' ? 8 : 10);
    if (kind === 'china') {
      const top = { x: P.x, y: P.y + Rr + 0.35, z: P.z };
      mRod(out, { x: P.x, y: P.y + Rr, z: P.z }, top, 0.008, MAT.black);
      if (hang && up - top.y < 0.5) mRod(out, top, { x: P.x, y: up, z: P.z }, 0.008, MAT.black);
      else {
        const sx = P.x + 1.6,
          mt = { x: sx, y: top.y, z: P.z };
        mRod(out, top, mt, 0.025, MAT.metal);
        standFaces(out, sx, P.z, top.y);
      }
    } else {
      mRod(out, { x: P.x, y: 0.5, z: P.z }, { x: P.x, y: P.y - Rr, z: P.z }, 0.06, MAT.metal);
      standFaces(out, P.x, P.z, 0.55);
    }
    return out;
  }
  if (kind === 'tube') {
    const F0 = yawFrame({ x: P.x, y: 0, z: P.z }, l.pan || 0),
      h = fx.size / 2;
    mCyl(out, F0, 'y', [0, P.y - h, 0], 0.02, 0.02, fx.size, 8, em, 0);
    mCyl(out, F0, 'y', [0, P.y - h - 0.03, 0], 0.024, 0.024, 0.03, 8, MAT.black);
    mCyl(out, F0, 'y', [0, P.y + h, 0], 0.024, 0.024, 0.03, 8, MAT.black);
    standFaces(out, P.x, P.z, P.y - h - 0.03);
    return out;
  }
  if (kind === 'street') {
    // on a lamp post of the set only the light under its head; elsewhere it brings its own post
    const post = state.set.props.find(p => {
      const a = (p.yaw || 0) * DEG;
      return p.type === 'lamp' && Math.hypot(p.x + Math.sin(a) * 0.6 - P.x, p.z + Math.cos(a) * 0.6 - P.z) < 0.5;
    });
    const F0 = post
        ? yawFrame({ x: post.x, y: 0, z: post.z }, post.yaw || 0)
        : yawFrame(
            { x: P.x - Math.sin((l.pan || 0) * DEG) * 0.6, y: 0, z: P.z - Math.cos((l.pan || 0) * DEG) * 0.6 },
            l.pan || 0,
          ),
      y = post ? 3.96 : P.y + 0.05;
    mBox(out, F0, -0.12, y - 0.015, 0.48, 0.12, y, 0.72, em);
    if (post) return out;
    mBox(out, F0, -0.14, y, 0.45, 0.14, y + 0.11, 0.75, MAT.grey);
    mRod(out, fp3(F0, 0, y + 0.09, 0), fp3(F0, 0, y + 0.09, 0.5), 0.05, MAT.grey);
    mCyl(out, F0, 'y', [0, 0, 0], 0.06, 0.045, y + 0.12, 12, MAT.grey);
    mCyl(out, F0, 'y', [0, 0, 0], 0.12, 0.09, Math.min(0.4, y * 0.3), 12, MAT.grey);
    return out;
  }
  const F = dirFrame(P, li.D),
    yf = yawFrame(P, Math.atan2(li.D.x, li.D.z) / DEG);
  const B = (x0, y0, z0, x1, y1, z1, m) => mBox(out, F, x0, y0, z0, x1, y1, z1, m),
    G = (k, F2, o) => typeof gearSink === 'function' && gearSink(k, F2, o);
  let R = 0.12,
    front = 0.12;
  if (kind === 'fresnel') {
    R =
      {
        tung100: 0.05,
        tung200: 0.06,
        tung300: 0.07,
        dedo100: 0.045,
        dedo: 0.05,
        tung650: 0.09,
        tung1k: 0.12,
        tung5k: 0.21,
        tung10k: 0.27,
        hmi200: 0.08,
        hmi575: 0.1,
        hmi800: 0.11,
        hmi12: 0.13,
        hmi25: 0.17,
        hmi4k: 0.2,
        hmi6k: 0.25,
        hmi12k: 0.3,
        hmi18k: 0.33,
        red800: 0.11,
        blonde2k: 0.15,
      }[fx.id] || 0.15;
    const body = { rgb: /^hmi/.test(fx.id) ? [0.3, 0.31, 0.32] : [0.08, 0.15, 0.3] };
    const gm = G(/^hmi/.test(fx.id) ? 'f_frh' : 'f_frt', F, { s: [R / 0.15, R / 0.15, 1] });
    if (!gm) mCyl(out, F, 'z', [0, 0, -0.17], R, R, 0.29, 18, { ...body, cap1: MAT.black });
    mCyl(out, F, 'z', [0, 0, 0.12], R * 0.82, R * 0.82, 0.006, 18, { ...MAT.black, cap1: em }, 2); // fresnel lens
    if (!gm) {
      B(-R * 0.55, R - 0.01, -0.15, R * 0.55, R + 0.05, 0.06, MAT.black);
      B(-R * 0.25, -R - 0.03, -0.1, R * 0.25, -R + 0.01, 0, MAT.black);
    } // vent hood, spot / flood knob
    const kb = R / 0.15;
    if (df === 'none' && !G('f_barn', F, { t: [0, 0, 0.13 * (1 - kb)], s: [kb, kb, kb] })) {
      // barn doors opened about 35°
      const z0 = front + 0.01,
        c = Math.cos(35 * DEG),
        sn = Math.sin(35 * DEG);
      for (const [sx, sy, Ll] of [
        [0, 1, R * 1.25],
        [0, -1, R * 1.25],
        [1, 0, R * 0.9],
        [-1, 0, R * 0.9],
      ]) {
        const tx = -sy,
          ty = sx;
        const e1 = [sx * R + tx * R, sy * R + ty * R],
          e2 = [sx * R - tx * R, sy * R - ty * R],
          o = [sx * Ll * sn, sy * Ll * sn, Ll * c];
        mQuad(
          out,
          [
            fp3(F, e1[0], e1[1], z0),
            fp3(F, e2[0], e2[1], z0),
            fp3(F, e2[0] + o[0], e2[1] + o[1], z0 + o[2]),
            fp3(F, e1[0] + o[0], e1[1] + o[1], z0 + o[2]),
          ],
          MAT.black,
        );
      }
    }
  } else if (kind === 'leko' && G('f_leko', F)) {
    R = 0.1;
    front = 0.18;
    mCyl(out, F, 'z', [0, 0, 0.174], 0.07, 0.07, 0.004, 14, { ...MAT.black, cap1: em }, 2);
  } else if (kind === 'leko') {
    R = 0.1; // ellipsoidal: reflector housing, a gate with shutter handles, a long lens barrel
    mCyl(out, F, 'z', [0, 0, -0.26], 0.1, 0.12, 0.2, 16, { rgb: [0.07, 0.07, 0.08], cap1: MAT.black });
    for (const [sx, sy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ])
      B(
        sx * 0.12 - 0.012,
        sy * 0.12 - 0.012,
        -0.08,
        sx * 0.12 + 0.012 + sx * 0.04,
        sy * 0.12 + 0.012 + sy * 0.04,
        -0.05,
        MAT.metal,
      );
    mCyl(out, F, 'z', [0, 0, -0.06], 0.075, 0.075, 0.24, 14, { rgb: [0.07, 0.07, 0.08], cap1: em }, 2);
    front = 0.18;
  } else if (kind === 'cob') {
    R = 0.12;
    const big =
      { cob1200: 1.4, cob120: 0.75, cob60: 0.6, cob200: 0.85, led30: 0.5, led5: 0.3, led10: 0.38 }[fx.id] || 1;
    R *= big;
    if (!G('f_cob', F, { s: [big, big, 1] })) {
      B(-0.11 * big, -0.12 * big, -0.2, 0.11 * big, 0.12 * big, 0.03, MAT.grey);
      for (let i = 0; i < 4; i++) B(-0.1, -0.11 + i * 0.065, -0.24, 0.1, -0.09 + i * 0.065, -0.2, MAT.black);
    } // cooling fins
    mCyl(out, F, 'z', [0, 0, 0.03], 0.045, 0.045, 0.004, 14, { ...MAT.black, cap1: em }, 2); // COB chip
    front = 0.03;
    if (df === 'none') {
      if (!G('f_refl', F))
        mCyl(out, F, 'z', [0, 0, 0.03], 0.06, 0.17, 0.15, 16, { rgb: [0.62, 0.63, 0.65], two: true }, 0);
      front = 0.18;
    }
  } else {
    const [pw, ph] = {
      skypanel: [0.36, 0.19],
      s30: [0.3, 0.16],
      s120: [0.62, 0.19],
      s360: [0.9, 0.4],
      kino: [0.63, 0.25],
      kino2: [0.32, 0.13],
      panel1x1: [0.16, 0.16],
      panel2x1: [0.32, 0.16],
      led5: [0.06, 0.04],
      led10: [0.08, 0.05],
      panel: [0.62, 0.16],
    }[fx.id] || [0.32, 0.32];
    R = Math.max(pw, ph) + 0.01;
    if (G('f_panel', F, { s: [pw, ph, 1] })) {
      if (!/^kino/.test(fx.id))
        mQuad(
          out,
          [
            fp3(F, -pw + 0.012, -ph + 0.012, 0.001),
            fp3(F, pw - 0.012, -ph + 0.012, 0.001),
            fp3(F, pw - 0.012, ph - 0.012, 0.001),
            fp3(F, -pw + 0.012, ph - 0.012, 0.001),
          ],
          em,
        );
    } else B(-pw, -ph, -0.05, pw, ph, 0, /^kino/.test(fx.id) ? MAT.black : { ...MAT.black, front: em });
    if (!G('f_pback', F)) B(-0.1, -0.1, -0.08, 0.1, 0.1, -0.05, MAT.grey);
    front = 0;
    if (fx.id === 'kino' || fx.id === 'kino2')
      for (let i = 0, n = fx.id === 'kino' ? 4 : 2; i < n; i++)
        mCyl(out, F, 'x', [-pw + 0.04, -ph + ((i + 0.5) * 2 * ph) / n, 0.025], 0.016, 0.016, 2 * pw - 0.08, 8, em, 0);
    if (/^(skypanel|s30|s120|s360)$/.test(fx.id)) B(-pw, ph, -0.05, pw, ph + 0.03, -0.01, MAT.grey);
  }
  // light modifiers
  if (df === 'lantern') mSphere(out, fp3(F, 0, 0, front + 0.45), 0.45, { emit: li.K, col: li.col, dim: 0.5 }, 9);
  else if (df === 'box')
    mCyl(
      out,
      F,
      'z',
      [0, 0, front],
      kind === 'panel' ? 0.42 : 0.1,
      kind === 'panel' ? 0.5 : 0.45,
      kind === 'panel' ? 0.22 : 0.5,
      8,
      { ...MAT.black, two: true, cap1: { ...em, dim: 0.6 } },
      2,
    );
  else if (df === 'diff') {
    const z = front + 0.3,
      h = 0.32,
      Q = (x, y) => fp3(F, x, y, z);
    mQuad(out, [Q(-h, -h), Q(h, -h), Q(h, h), Q(-h, h)], { emit: li.K, col: li.col, dim: 0.5, alpha: 0.85 });
    for (const [a, b] of [
      [
        [-h, -h],
        [h, -h],
      ],
      [
        [h, -h],
        [h, h],
      ],
      [
        [h, h],
        [-h, h],
      ],
      [
        [-h, h],
        [-h, -h],
      ],
    ])
      mRod(out, Q(a[0], a[1]), Q(b[0], b[1]), 0.02, MAT.black);
  }
  // yoke, then a stand from the floor or a pipe from the ceiling
  const hang = roof && up - P.y < 0.7,
    sg = hang ? 1 : -1,
    arm = R + 0.08,
    side = R + 0.03;
  for (const sx of [-side, side]) mRod(out, fp3(yf, sx, 0, 0), fp3(yf, sx, sg * arm, 0), 0.025, MAT.black);
  mRod(out, fp3(yf, -side, sg * arm, 0), fp3(yf, side, sg * arm, 0), 0.03, MAT.black);
  const yy = P.y + sg * arm;
  if (hang) {
    mRod(out, { x: P.x, y: yy, z: P.z }, { x: P.x, y: up, z: P.z }, 0.03, MAT.metal);
    mBox(out, yawFrame({ x: P.x, y: 0, z: P.z }, 0), -0.04, up - 0.06, -0.04, 0.04, up, 0.04, MAT.black);
  } else standFaces(out, P.x, P.z, yy);
  if (
    ((/^hmi/.test(fx.id) && fx.w >= 1200) || fx.id === 'cob1200') &&
    !hang &&
    !G('f_ballast', yawFrame({ x: P.x + 0.55, y: 0, z: P.z + 0.2 }, 20))
  )
    mBox(out, yawFrame({ x: P.x + 0.55, y: 0, z: P.z + 0.2 }, 20), -0.17, 0, -0.12, 0.17, 0.22, 0.12, MAT.grey); // ballast
  return out;
}

// the shot camera: cinema body, lens sized by focal length and kit, matte box, rods, follow focus, top handle, monitor and EVF
function camFaces(s) {
  const SB = shotBasis(s),
    F = frm(SB.P, SB.r, SB.u, SB.f),
    out = [],
    kt = KIT();
  const B = (x0, y0, z0, x1, y1, z1, m) => mBox(out, F, x0, y0, z0, x1, y1, z1, m);
  const zoom = kt.type === 'zoom',
    lr = zoom ? 0.06 : kt.sq ? 0.055 : 0.047;
  const ll = zoom ? 0.27 : clamp(0.085 + Math.log(Math.max(8, s.f) / 18) * 0.045, 0.08, 0.26) * (kt.sq ? 1.3 : 1),
    ring = { rgb: [0.2, 0.2, 0.21] };
  if (typeof gearSink === 'function' && gearSink('cam', F, { lr, ll, mz: ll + 0.015 })) return out; // the Blender-made camera (3-D view)
  B(-0.07, -0.085, -0.25, 0.07, 0.075, -0.035, MAT.body);
  B(0.07, -0.05, -0.21, 0.077, 0.045, -0.08, { rgb: [0.06, 0.065, 0.07] }); // side control panel
  B(-0.062, -0.075, -0.32, 0.062, 0.065, -0.25, { rgb: [0.07, 0.07, 0.075] }); // battery
  B(-0.065, -0.11, -0.27, 0.065, -0.085, -0.02, MAT.grey); // baseplate
  B(0.045, 0.05, -0.036, 0.06, 0.062, -0.03, { css: '#E5483A' }); // tally
  mCyl(out, F, 'z', [0, 0, -0.035], 0.058, 0.058, 0.035, 16, MAT.grey); // lens mount
  mCyl(out, F, 'z', [0, 0, 0], lr, lr, ll, 18, MAT.black, 0);
  mCyl(out, F, 'z', [0, 0, ll * 0.22], lr * 1.09, lr * 1.09, ll * 0.2, 18, ring); // focus gear
  mCyl(out, F, 'z', [0, 0, ll * 0.62], lr * 1.06, lr * 1.06, ll * 0.12, 18, ring); // iris gear
  mCyl(out, F, 'z', [0, 0, ll], lr * 1.12, lr * 1.12, 0.012, 18, { ...MAT.black, cap1: { css: C.accent } }); // front element
  const mz = ll + 0.015,
    md = 0.11,
    hw = 0.085,
    hh = 0.065,
    Q = (x, y, z) => fp3(F, x, y, z);
  mQuad(out, [Q(-hw, hh, mz), Q(hw, hh, mz), Q(hw, hh, mz + md), Q(-hw, hh, mz + md)], MAT.black); // matte box
  mQuad(out, [Q(-hw, -hh, mz), Q(hw, -hh, mz), Q(hw, -hh, mz + md), Q(-hw, -hh, mz + md)], MAT.black);
  mQuad(out, [Q(-hw, -hh, mz), Q(-hw, hh, mz), Q(-hw, hh, mz + md), Q(-hw, -hh, mz + md)], MAT.black);
  mQuad(out, [Q(hw, -hh, mz), Q(hw, hh, mz), Q(hw, hh, mz + md), Q(hw, -hh, mz + md)], MAT.black);
  mQuad(
    out,
    [Q(-hw, hh, mz + md), Q(hw, hh, mz + md), Q(hw, hh + 0.05, mz + md + 0.06), Q(-hw, hh + 0.05, mz + md + 0.06)],
    MAT.black,
  ); // top flag
  for (const sx of [-0.03, 0.03]) mCyl(out, F, 'z', [sx, -0.098, -0.22], 0.0075, 0.0075, 0.22 + mz, 8, MAT.metal, 0); // 15mm rods
  B(0.035, -0.105, ll * 0.32 - 0.03, 0.08, -0.03, ll * 0.32 + 0.02, MAT.grey); // follow focus
  B(-0.012, 0.075, -0.2, 0.012, 0.12, -0.18, MAT.black);
  B(-0.012, 0.075, -0.075, 0.012, 0.12, -0.055, MAT.black);
  B(-0.016, 0.12, -0.23, 0.016, 0.142, -0.02, MAT.black); // top handle
  B(-0.01, 0.142, -0.16, 0.01, 0.15, -0.14, MAT.black);
  B(-0.07, 0.15, -0.165, 0.05, 0.235, -0.15, { ...MAT.black, back: { css: '#2B5278' } }); // on-board monitor
  B(-0.115, 0.03, -0.12, -0.07, 0.05, -0.1, MAT.black);
  mCyl(out, F, 'z', [-0.13, 0.04, -0.34], 0.024, 0.026, 0.2, 12, { ...MAT.black, cap0: MAT.grey }); // EVF
  return out;
}

// the track lies where the dolly goes: along the path between both ends of the move, 30 cm longer at each, and stays there while the shot plays
function dollyTrack(s, ev) {
  const q = ev.q;
  if (!q || !q.v || q.track <= 0.05 || !/^dollyc?$/.test(ev.r.id)) return null;
  const n = s.move === 'arc' ? Math.max(16, Math.ceil(q.track / 0.5)) : 1,
    P = [];
  for (let i = 0; i <= n; i++) {
    const c = shotAt(q.b, i / n).cam;
    P.push({ x: c.x, z: c.z });
  }
  const dir = (a, b) => {
      const l = Math.hypot(b.x - a.x, b.z - a.z) || 1;
      return { dx: (b.x - a.x) / l, dz: (b.z - a.z) / l };
    },
    d0 = dir(P[0], P[1]),
    d1 = dir(P[n - 1], P[n]);
  P.unshift({ x: P[0].x - d0.dx * 0.3, z: P[0].z - d0.dz * 0.3 });
  P.push({ x: P[n + 1].x + d1.dx * 0.3, z: P[n + 1].z + d1.dz * 0.3 });
  const pts = P.map((p, i) => ({ ...p, ...dir(P[Math.max(0, i - 1)], P[Math.min(P.length - 1, i + 1)]) })),
    ties = [];
  let left = 0.1;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1],
      b = pts[i],
      l = Math.hypot(b.x - a.x, b.z - a.z);
    let t = left;
    for (; t <= l; t += 0.6)
      ties.push({
        x: a.x + ((b.x - a.x) * t) / l,
        z: a.z + ((b.z - a.z) * t) / l,
        dx: a.dx + ((b.dx - a.dx) * t) / l,
        dz: a.dz + ((b.dz - a.dz) * t) / l,
      });
    left = t - l;
  }
  // where the camera is on it, and the way the track runs there; the push bar stays on the side behind the camera
  const h = pts.reduce(
      (m, p) => {
        const e = Math.hypot(p.x - s.cam.x, p.z - s.cam.z);
        return e < m.e ? { e, p } : m;
      },
      { e: 1e9 },
    ).p,
    f = shotBasis(s).fh,
    g = h.dx * f.x + h.dz * f.z < -0.01 ? -1 : 1;
  return { pts, ties, yaw: Math.atan2(h.dx * g, h.dz * g) / DEG };
}
// camera support for the shot: tripod legs, dolly with track, jib / crane arm with counterweight, drone
function rigFaces(s) {
  const ev = shotRig(s),
    r = ev.r,
    c = s.cam,
    g = ev.geo,
    SB = shotBasis(s),
    out = [],
    bad = !ev.ok;
  const mt = bad ? { rgb: [0.62, 0.16, 0.1] } : MAT.metal,
    bk = bad ? { rgb: [0.4, 0.08, 0.05] } : MAT.black,
    chassis = { rgb: bad ? [0.4, 0.1, 0.06] : [0.17, 0.18, 0.19] };
  const hf = yawFrame({ x: c.x, y: 0, z: c.z }, SB.yaw),
    top = c.y - 0.11,
    G = (k, F, o) => !bad && typeof gearSink === 'function' && gearSink(k, F, o);
  const at = y => yawFrame({ x: c.x, y, z: c.z }, SB.yaw),
    rhead = () => G('rhead', at(c.y));
  const head = () => {
    if (G('head', at(top))) return;
    mBox(out, hf, -0.065, top - 0.1, -0.09, 0.065, top, 0.07, bk);
    mCyl(out, hf, 'y', [0, top - 0.17, 0], 0.075, 0.07, 0.07, 14, bk);
    mRod(out, fp3(hf, 0.06, top - 0.05, -0.08), fp3(hf, 0.2, top - 0.22, -0.55), 0.022, bk);
  };
  const wheels = (F, hx, hz, rr, w) => {
    for (const [sx, sz] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ])
      mCyl(out, F, 'x', [sx > 0 ? hx : -hx - w, rr, sz * hz], rr, rr, w, 12, MAT.black);
  };
  if (r.kind === 'tripod') {
    head();
    const y = Math.max(0.06, top - 0.17),
      rad = r.foot / 2;
    if (!G('apex', at(y))) mBox(out, hf, -0.07, y - 0.03, -0.07, 0.07, y, 0.07, bk);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + SB.yaw * DEG + Math.PI / 3,
        f = { x: c.x + Math.sin(a) * rad, y: 0.01, z: c.z + Math.cos(a) * rad };
      const a0 = { x: c.x + Math.sin(a) * 0.05, y: y - 0.03, z: c.z + Math.cos(a) * 0.05 },
        d = sub3(f, a0);
      if (!G('leg', dirFrame(a0, d), { sz: Math.hypot(d.x, d.y, d.z) })) mRod(out, a0, f, 0.035, mt);
      mRod(out, f, { x: c.x, y: 0.02, z: c.z }, 0.015, bk);
    }
  } else if (r.kind === 'dolly') {
    const rail = dollyTrack(s, ev),
      df = rail ? yawFrame({ x: c.x, y: 0, z: c.z }, rail.yaw) : hf; // on its track the dolly stands the way the track runs, whichever way the camera looks
    if (!G('dolly', df)) {
      mBox(out, df, -0.33, 0.1, -0.55, 0.33, 0.3, 0.55, chassis);
      wheels(df, 0.33, 0.45, 0.08, 0.06);
      mRod(out, fp3(df, 0, 0.3, -0.55), fp3(df, 0, 1.0, -0.8), 0.03, mt);
      mRod(out, fp3(df, -0.2, 1.0, -0.8), fp3(df, 0.2, 1.0, -0.8), 0.03, mt);
    }
    if (!G('col', at(0.3), { sy: Math.max(0.05, top - 0.17 - 0.3) }))
      mCyl(out, hf, 'y', [0, 0.3, 0], 0.085, 0.085, Math.max(0.05, top - 0.17 - 0.3), 14, mt, 2);
    head();
    if (rail) {
      const at = (p, k, y) => ({ x: p.x + p.dz * k, y, z: p.z - p.dx * k });
      for (const k of [-0.31, 0.31])
        for (let i = 1; i < rail.pts.length; i++)
          mRod(out, at(rail.pts[i - 1], k, 0.03), at(rail.pts[i], k, 0.03), 0.04, MAT.metal);
      for (const p of rail.ties) mRod(out, at(p, -0.42, 0.008), at(p, 0.42, 0.008), 0.05, MAT.wood);
    }
  } else if ((r.kind === 'jib' || r.kind === 'tele') && g && g.pivot) {
    const bf = yawFrame({ x: g.base.x, y: 0, z: g.base.z }, Math.atan2(g.tip.x - g.pivot.x, g.tip.z - g.pivot.z) / DEG);
    if (r.kind === 'jib') {
      const ty = Math.min(g.pivot.y - 0.25, 1.1);
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.5;
        mRod(
          out,
          { x: g.base.x, y: ty, z: g.base.z },
          { x: g.base.x + (Math.sin(a) * r.foot) / 2, y: 0.01, z: g.base.z + (Math.cos(a) * r.foot) / 2 },
          0.045,
          mt,
        );
      }
      mRod(
        out,
        { x: g.base.x, y: Math.min(ty, 0.6), z: g.base.z },
        { x: g.base.x, y: g.pivot.y - 0.08, z: g.base.z },
        0.07,
        mt,
      );
    } else {
      if (!G('cbase', bf)) {
        mBox(out, bf, -0.7, 0.12, -0.9, 0.7, 0.55, 0.9, chassis);
        wheels(bf, 0.7, 0.7, 0.14, 0.12);
      }
      mRod(out, { x: g.base.x, y: 0.55, z: g.base.z }, { x: g.base.x, y: g.pivot.y - 0.1, z: g.base.z }, 0.2, mt);
    }
    mBox(out, bf, -0.12, g.pivot.y - 0.12, -0.12, 0.12, g.pivot.y + 0.08, 0.12, bk);
    mRod(out, g.pivot, g.tip, r.kind === 'tele' ? 0.13 : 0.07, mt);
    if (r.kind === 'jib') {
      const up = { x: 0, y: 0.14, z: 0 },
        n = clamp(Math.round(g.L / 0.6), 2, 20),
        lo = t => add(g.pivot, sub3(g.tip, g.pivot), t),
        hi = t => add(lo(t), up, 1 - t * 0.7);
      mRod(out, hi(0), hi(1), 0.03, mt);
      for (let i = 0; i < n; i++) mRod(out, lo(i / n), hi((i + 0.5) / n), 0.018, mt);
    }
    mRod(out, g.pivot, g.tail, 0.08, mt);
    mBox(out, dirFrame(g.tail, sub3(g.tail, g.pivot)), -0.16, -0.16, -0.25, 0.16, 0.16, 0.05, bk); // counterweight
    mRod(out, g.tip, { x: c.x, y: c.y + 0.17, z: c.z }, 0.05, bk); // remote head drop
    if (!rhead()) {
      mBox(out, hf, -0.13, c.y + 0.13, -0.12, 0.13, c.y + 0.19, 0.08, bk);
      mBox(out, hf, 0.11, c.y - 0.1, -0.12, 0.13, c.y + 0.13, 0.08, bk);
    }
  } else if (r.kind === 'slider') {
    const y = Math.max(0.2, top - 0.17),
      rh = SB.rh,
      end = k => ({ x: c.x + rh.x * k, y, z: c.z + rh.z * k });
    head();
    mRod(out, end(-0.65), end(0.65), 0.06, mt);
    mBox(out, hf, -0.08, y + 0.03, -0.07, 0.08, top - 0.17, 0.07, bk);
    for (const k of [-0.62, 0.62]) {
      const e = end(k);
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.3;
        mRod(out, e, { x: e.x + Math.sin(a) * 0.45, y: 0.01, z: e.z + Math.cos(a) * 0.45 }, 0.025, mt);
      }
    }
  } else if (r.kind === 'steadi') {
    const gy = top - 0.12,
      low = gy - 0.7,
      side = add(add({ x: c.x, y: 0, z: c.z }, SB.rh, -0.32), SB.fh, -0.3);
    mRod(out, { x: c.x, y: top, z: c.z }, { x: c.x, y: low, z: c.z }, 0.03, mt);
    mCyl(out, hf, 'y', [0, gy - 0.04, 0], 0.035, 0.035, 0.08, 12, bk);
    mBox(out, hf, -0.08, low - 0.02, -0.16, 0.08, low + 0.1, -0.12, { ...MAT.black, back: { css: '#2B5278' } });
    mBox(out, hf, -0.06, low - 0.08, -0.05, 0.06, low + 0.02, 0.07, bk);
    const elbow = { x: (c.x + side.x) / 2 + SB.rh.x * -0.1, y: gy - 0.2, z: (c.z + side.z) / 2 + SB.rh.z * -0.1 };
    mRod(out, { x: c.x, y: gy, z: c.z }, elbow, 0.04, mt);
    mRod(out, elbow, { x: side.x, y: gy - 0.1, z: side.z }, 0.04, mt);
    mBox(out, yawFrame({ x: side.x, y: 0, z: side.z }, SB.yaw), -0.16, gy - 0.35, -0.1, 0.16, gy + 0.15, 0.1, bk);
  } else if (r.kind === 'arm') {
    const base = add({ x: c.x, y: 0, z: c.z }, SB.fh, -2.8);
    if (!G('car', yawFrame({ x: base.x, y: 0, z: base.z }, SB.yaw)))
      propFaces({ id: 'rigcar', type: 'car', x: base.x, z: base.z, yaw: SB.yaw }).forEach(f => out.push(f));
    // on the roof: a plate, the turret, and the arm balanced on it, thick to the middle, with its weights behind
    const bf = yawFrame({ x: base.x, y: 0, z: base.z }, SB.yaw),
      col = { x: base.x, y: 1.95, z: base.z },
      tip = { x: c.x, y: c.y + 0.2, z: c.z },
      along = norm(sub3(tip, col)),
      on = d => add(col, along, d),
      wt = on(-1.05);
    mBox(out, bf, -0.52, 1.43, -0.4, 0.52, 1.49, 0.4, bk);
    mRod(out, { x: base.x, y: 1.48, z: base.z }, { x: base.x, y: 1.84, z: base.z }, 0.26, mt);
    mBox(out, bf, -0.17, 1.82, -0.2, 0.17, 2.08, 0.2, bk);
    mRod(out, on(-1.2), tip, 0.09, mt);
    mRod(out, on(-0.7), on(1.3), 0.15, mt);
    mBox(out, yawFrame({ x: wt.x, y: 0, z: wt.z }, SB.yaw), -0.19, wt.y - 0.17, -0.2, 0.19, wt.y + 0.17, 0.2, bk);
    mRod(out, tip, { x: c.x, y: c.y + 0.13, z: c.z }, 0.05, bk);
    if (!rhead()) {
      mBox(out, hf, -0.13, c.y + 0.13, -0.12, 0.13, c.y + 0.19, 0.08, bk);
      mBox(out, hf, 0.11, c.y - 0.1, -0.12, 0.13, c.y + 0.13, 0.08, bk);
    }
  } else if (r.kind === 'cable') {
    const ty = c.y + 4,
      car = { x: c.x, y: c.y + 0.25, z: c.z };
    for (const k of [-15, 15]) {
      const tw = add({ x: c.x, y: 0, z: c.z }, SB.rh, k),
        tt = { x: tw.x, y: ty, z: tw.z };
      mRod(out, { x: tw.x, y: 0, z: tw.z }, tt, 0.3, mt);
      for (const k2 of [-1, 1]) mRod(out, tt, add({ x: tw.x, y: 0.01, z: tw.z }, SB.fh, k2 * 4), 0.02, MAT.black);
      mRod(out, tt, car, 0.015, MAT.black);
    }
    mBox(out, hf, -0.18, c.y + 0.15, -0.18, 0.18, c.y + 0.35, 0.18, bk);
    mRod(out, { x: c.x, y: c.y + 0.15, z: c.z }, { x: c.x, y: c.y + 0.08, z: c.z }, 0.04, bk);
  } else if (r.kind === 'drone') {
    const F = yawFrame({ x: c.x, y: c.y + 0.17, z: c.z }, SB.yaw);
    if (G('drone', F)) {
      mRod(out, fp3(F, 0, -0.04, 0), { x: c.x, y: c.y + 0.08, z: c.z }, 0.03, MAT.black);
      return out;
    }
    mBox(out, F, -0.1, -0.04, -0.15, 0.1, 0.05, 0.15, MAT.grey);
    for (const [sx, sz] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      const e = fp3(F, sx * 0.32, 0.02, sz * 0.32);
      mRod(out, fp3(F, sx * 0.06, 0.02, sz * 0.08), e, 0.03, MAT.black);
      mCyl(out, yawFrame(e, 0), 'y', [0, 0, 0], 0.03, 0.03, 0.04, 10, MAT.black);
      mCyl(out, yawFrame(e, 0), 'y', [0, 0.045, 0], 0.17, 0.17, 0.006, 16, {
        rgb: [0.6, 0.6, 0.62],
        alpha: 0.35,
        two: true,
      });
    }
    mRod(out, fp3(F, 0, -0.04, 0), { x: c.x, y: c.y + 0.08, z: c.z }, 0.03, MAT.black);
  }
  return out;
}
