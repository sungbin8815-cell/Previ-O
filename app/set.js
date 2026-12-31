/* The set: the room, its walls and what stands in them, shapes drawn to size, and the furniture. How big each piece is, where it may stand, what it is
   built of in the 3D view. Loaded after data.js and before main.js; the three share their globals, and this file only declares things at load. */

/* ---------- how big a piece is ---------- */
const yOf = o => o.y || 0; // how far a piece's foot is above the floor (left out for what stands on it)
// the hole a door or a window needs
function holeOf(o) {
  const d = OPENINGS[o.type];
  return d.sill === undefined
    ? { w: o.dw ?? d.w, h: o.dh ?? d.h, y: 0 }
    : { w: o.ww ?? d.w, h: o.wh ?? d.h, y: o.sill ?? d.sill };
}
const openOf = o => clamp((o.open ?? OPENINGS[o.type].open ?? 0) / 100, 0, 1);
// catalogue size × its own scale (sx · sd · sh); a shape holds its size in metres; a door or a window sizes its hole, and the flat that holds it grows to fit
function propDims(o) {
  const d = PROPS[o.type];
  if (d.free) return { w: o.sx ?? d.w, d: o.sd ?? d.d, h: o.sh ?? d.h };
  if (WALLED[o.type]) {
    const q = holeOf(o),
      win = OPENINGS[o.type].sill !== undefined;
    return {
      w: Math.max(d.w, q.w + (win ? 0.22 : 0.32)),
      d: d.d,
      h: Math.max(d.h, q.y + q.h + (win ? 0.2 : 0.25)),
      ...(win ? { ww: q.w, wh: q.h, sill: q.y } : { dw: q.w, dh: q.h }),
    };
  }
  return { w: d.w * (o.sx ?? 1), d: d.d * (o.sd ?? 1), h: d.h * (o.sh ?? 1) };
}
// the box a piece fills as it is seen: set into a wall, a door or a window is its hole through that wall
function boxOf(o) {
  const H = hostOf(o);
  if (!H) return { ...propDims(o), y: yOf(o), x: o.x, z: o.z, yaw: o.yaw || 0 };
  const q = holeOf(o),
    c = fp3(yawFrame({ x: o.x, y: 0, z: o.z }, o.yaw || 0), 0, 0, H.z);
  return {
    w: q.w + 0.12,
    d: H.t + 0.04,
    h: q.h + (q.y ? 0.12 : 0.06),
    y: yOf(o) + Math.max(0, q.y - 0.06),
    x: c.x,
    z: c.z,
    yaw: o.yaw || 0,
  };
}

/* ---------- walls and the holes in them ---------- */
// a drawn wall runs along its local x; it is drawn t/2 longer at each end so corners close
function wallAxis(o) {
  const c = Math.cos((o.yaw || 0) * DEG),
    sn = Math.sin((o.yaw || 0) * DEG);
  return { x: c, z: -sn };
}
function wallEnds(o) {
  const dm = propDims(o),
    a = wallAxis(o),
    h = Math.max(0, dm.w - dm.d) / 2;
  return [
    { x: o.x - a.x * h, z: o.z - a.z * h },
    { x: o.x + a.x * h, z: o.z + a.z * h },
  ];
}
// a door or a window lined up inside a drawn wall (parallel, on its centre line, within its length, on its floor) → its hole along that wall
function inWall(p, w) {
  const dw = propDims(w),
    q = holeOf(p),
    a = wallAxis(w),
    dx = p.x - w.x,
    dz = p.z - w.z,
    u = dx * a.x + dz * a.z,
    v = -dx * a.z + dz * a.x;
  const dy = Math.abs(((((p.yaw || 0) - (w.yaw || 0)) % 180) + 180) % 180);
  if (Math.min(dy, 180 - dy) > 3 || Math.abs(v) > dw.d / 2 + 0.06 || Math.abs(yOf(p) - yOf(w)) > 0.3) return null;
  return Math.abs(u) + q.w / 2 <= dw.w / 2 + 0.02
    ? { u, half: q.w / 2, y0: q.y, y1: Math.min(dw.h, q.y + q.h), id: p.id, see: seeOf(p), cas: casingOf(p) }
    : null;
}
// how far its frame lies over the wall on every side
const CASING = {
    door: 0.06,
    steel: 0.05,
    lift: 0.09,
    shutter: 0.06,
    win: 0.05,
    blind: 0.05,
    sash: 0.03,
    hanok: 0.05,
    round: 0.02,
  },
  casingOf = p => CASING[OPENINGS[p.type].k] || 0;
// how much of its area lets light through: a window its glass, a door as far as it is open
const seeOf = p => {
  const d = OPENINGS[p.type];
  return d.see !== undefined ? d.see : openOf(p) > 0.12 ? openOf(p) * 0.9 : 0;
};
// every door and window of the set, and every drawn wall, with those in hand where their ghosts are
const inHand = t => {
  const l = state.set.props.filter(p => t(p) && !placingAway(p.id));
  if (placing && !PLAN.wait) for (const p of [placing.o, ...(placing.riders || [])]) if (t(p)) l.push(p);
  return l;
};
const openings = () => inHand(p => WALLED[p.type]);
const freeWallOf = p => (WALLED[p.type] ? inHand(w => w.type === 'wall').find(w => inWall(p, w)) || null : null);
// a wall's face less its holes, as rectangles [x0, x1, y0, y1]: cut into columns at every hole's edge; columns that keep the same parts are one
function cutRects(lo, hi, H, holes) {
  if (!holes.length) return [[lo, hi, 0, H]];
  const X = [
      ...new Set(
        [lo, hi, ...holes.flatMap(h => [clamp(h.u - h.half, lo, hi), clamp(h.u + h.half, lo, hi)])].map(
          v => +v.toFixed(4),
        ),
      ),
    ].sort((a, b) => a - b),
    cols = [];
  for (let i = 0; i < X.length - 1; i++) {
    const a = X[i],
      b = X[i + 1];
    if (b - a < 0.005) continue;
    const m = (a + b) / 2;
    let seg = [[0, H]];
    for (const h of holes)
      if (Math.abs(m - h.u) < h.half)
        seg = seg.flatMap(([p, q]) =>
          [
            [p, Math.min(q, h.y0)],
            [Math.max(p, h.y1), q],
          ].filter(([s, t]) => t - s > 0.01),
        );
    const k = seg.join('|'),
      c = cols[cols.length - 1];
    if (c && c.k === k) c.b = b;
    else cols.push({ a, b, k, seg });
  }
  return cols.flatMap(c => c.seg.map(([y0, y1]) => [c.a, c.b, y0, y1]));
}
const wallHoles = o =>
  openings()
    .map(p => inWall(p, o))
    .filter(Boolean);
// the solid parts of a drawn wall, in its own frame
function wallPieces(o) {
  const dm = propDims(o);
  return cutRects(-dm.w / 2, dm.w / 2, dm.h, wallHoles(o));
}
// the room's walls (+z, −z, +x, −x) that a point outside looks in through. On a stage that wall is taken out for the shot (a wild wall), so the picture leaves it out too
const wildWalls = (P, rm) => (rm ? [P.z > rm.z1, P.z < rm.z0, P.x > rm.x1, P.x < rm.x0] : []);
// the wall of the room a window, a door or a curtain belongs to (−1: none), and how far in front of that wall's face it stands
const roomGaps = (o, rm) => [rm.z1 - o.z, o.z - rm.z0, rm.x1 - o.x, o.x - rm.x0];
function wallOfPiece(o, rm = roomInfo()) {
  if (rm && /^w[0-3]$/.test(o.of || '')) return +o.of[1];
  if (!rm || !(WALLED[o.type] || o.type === 'curtain')) return -1;
  const d = roomGaps(o, rm).map(Math.abs),
    i = d.indexOf(Math.min(...d));
  return d[i] < 0.45 ? i : -1;
}
function roomHole(p, rm) {
  const i = wallOfPiece(p, rm);
  if (i < 0) return null;
  const q = holeOf(p),
    u = i < 2 ? p.x : p.z,
    half = rm.side / 2;
  return u - q.w / 2 > -half && u + q.w / 2 < half && q.y + 0.3 < rm.h
    ? { i, u, id: p.id, half: q.w / 2, y0: q.y, y1: Math.min(q.y + q.h, rm.h - 0.04), see: seeOf(p), cas: casingOf(p) }
    : null;
}
const roomHoles = rm =>
  openings()
    .filter(p => !freeWallOf(p))
    .map(p => roomHole(p, rm))
    .filter(Boolean);
const roomWindows = rm => roomHoles(rm).filter(h => h.see > 0); // the holes daylight comes in by
// the wall an opening is set into: { w: the drawn wall } or { wi: the room's }, t = how thick it is, z = where its middle is in the opening's own frame. null: it stands by itself, a flat
const ROOM_T = 0.12,
  ROOM_OUT = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
  ];
function hostOf(p) {
  if (!WALLED[p.type]) return null;
  const w = freeWallOf(p),
    f = (p.yaw || 0) * DEG;
  if (w) {
    const a = wallAxis(w),
      v = -(p.x - w.x) * a.z + (p.z - w.z) * a.x,
      dy = Math.cos(((p.yaw || 0) - (w.yaw || 0)) * DEG);
    return { w, t: propDims(w).d, z: -v * Math.sign(dy) };
  }
  const rm = roomInfo(),
    h = rm && roomHole(p, rm);
  if (!h) return null;
  const o = ROOM_OUT[h.i];
  return { wi: h.i, t: ROOM_T, z: (roomGaps(p, rm)[h.i] + ROOM_T / 2) * (o[0] * Math.sin(f) + o[1] * Math.cos(f)) };
}

/* ---------- where drawn walls end ---------- */
// Walls that meet at a corner are cut to a mitre and one that ends at another's side stops at its face, as they are built: were they boxes to the outer corner, the end of
// one would show through the face of the other. Kept until a wall moves. For each wall, in its own frame, at its ends 0 and 1:
// x: where its front and its back stop · m: how much further a moulding goes per metre it stands out · c: the corner's middle, when several meet there · open: nothing covers the end · by: the wall and side its front and back meet
let wallMeet = { sig: '', m: new Map() };
function wallsMet() {
  const sig = state.set.props
    .filter(p => p.type === 'wall')
    .map(w => [w.id, w.x, w.z, w.yaw, w.y, w.sx, w.sd, w.sh].join())
    .join('|');
  if (wallMeet.sig !== sig) wallMeet = { sig, m: new Map() };
}
function wallCut(o) {
  const dm = propDims(o),
    D = dm.d / 2,
    W = dm.w / 2,
    h = Math.max(0, W - D),
    K = {
      x: [
        [-W, -W],
        [W, W],
      ],
      m: [
        [1, 1],
        [1, 1],
      ],
      c: [null, null],
      open: [true, true],
      by: [
        [null, null],
        [null, null],
      ],
    };
  if (lone(o.id) || findPiece(o.id) !== o) return K;
  const had = wallMeet.m.get(o.id);
  if (had) return had;
  const J = jointsOf(o),
    E = wallEnds(o),
    ax = wallAxis(o),
    top = w => yOf(w) + propDims(w).h,
    T = top(o),
    left = v => ({ x: -v.z, z: v.x }),
    away = (w, e) => {
      const a = wallAxis(w);
      return e ? { x: -a.x, z: -a.z } : a;
    };
  // how far from the corner, along d from C, the face p metres to its left meets a line through Q along q
  const hit = (C, d, p, Q, q) => {
    const n = left(d),
      k = d.x * q.z - d.z * q.x;
    return Math.abs(k) < 0.2 ? null : ((Q.x - C.x - n.x * p) * q.z - (Q.z - C.z - n.z * p) * q.x) / k;
  };
  for (const e of [0, 1]) {
    const C = E[e],
      d = away(o, e),
      at = J.filter(j => j.at === e),
      L = at.filter(j => !j.own),
      tall = [...at.filter(j => j.own), ...L]
        .filter(j => top(j.o) > T + (j.own ? -0.012 : 0.012))
        .sort((p, q) => top(q.o) - top(p.o))[0],
      same = L.filter(j => Math.abs(top(j.o) - T) <= 0.012 && Math.abs(yOf(j.o) - yOf(o)) <= 0.012),
      put = (g, t, m, by) => {
        const f = g > 0 === !e ? 0 : 1;
        K.x[e][f] = (e ? 1 : -1) * (h - t);
        K.m[e][f] = m;
        K.by[e][f] = by;
      };
    if (tall) {
      const B = tall.o,
        a = wallAxis(B),
        n = left(a),
        g = n.x * d.x + n.z * d.z > 0 ? 1 : -1,
        t = propDims(B).d / 2,
        Q = k => ({ x: B.x + n.x * g * (t + k), z: B.z + n.z * g * (t + k) }),
        s = Math.abs(d.x * a.z - d.z * a.x),
        r = [1, -1].map(q => [q, hit(C, d, q * D, Q(0), a), hit(C, d, q * (D + 0.1), Q(0.1), a)]);
      if (r.every(v => v[1] !== null)) {
        for (const [q, u, v] of r) put(q, u, (u - v) / 0.1, [B, g > 0 ? 0 : 1]);
        K.open[e] = false;
        K.sunk = K.sunk || [0, 0];
        K.sunk[e] = 0.003 / s;
      }
      continue;
    }
    if (!same.length) {
      if (at.some(j => j.own)) K.x[e] = K.x[e].map(x => x - (e ? 0.002 : -0.002));
      continue;
    }
    const N = same.map(j => ({ o: j.o, d: away(j.o, j.e), C: wallEnds(j.o)[j.e], D: propDims(j.o).d / 2, e: j.e })),
      turn = (u, v) => {
        const a = Math.atan2(u.x * v.z - u.z * v.x, u.x * v.x + u.z * v.z);
        return a < 0 ? a + 2 * Math.PI : a;
      };
    for (const g of [1, -1]) {
      const B = N.reduce((p, q) => ((g > 0 ? turn(d, q.d) < turn(d, p.d) : turn(d, q.d) > turn(d, p.d)) ? q : p)),
        n = left(B.d),
        Q = k => ({ x: B.C.x - n.x * g * (B.D + k), z: B.C.z - n.z * g * (B.D + k) }),
        u = hit(C, d, g * D, Q(0), B.d),
        v = hit(C, d, g * (D + 0.1), Q(0.1), B.d); // the next wall round the corner on this side
      put(g, clamp(u === null ? 0 : u, -0.8, h), u === null ? 0 : clamp((u - v) / 0.1, -4, 4), [
        B.o,
        g > 0 === !B.e ? 1 : 0,
      ]);
    }
    const M = [C, ...N.map(q => q.C)],
      c = { x: M.reduce((p, q) => p + q.x, 0) / M.length - o.x, z: M.reduce((p, q) => p + q.z, 0) / M.length - o.z };
    K.c[e] = [c.x * ax.x + c.z * ax.z, clamp(-c.x * ax.z + c.z * ax.x, -D * 0.9, D * 0.9)];
    K.open[e] = false;
  }
  if ([0, 1].some(f => K.x[1][f] - K.x[0][f] < 0.02)) {
    K.x = [
      [-W, -W],
      [W, W],
    ];
    K.c = [null, null];
    K.sunk = null;
  }
  wallMeet.m.set(o.id, K);
  return K;
}
// a stretch of a wall from above, between its cut ends or the sides of a hole
function wallRing([x0, x1], W, D, K) {
  const a = x0 < 1e-6 - W,
    b = x1 > W - 1e-6,
    s = K.sunk || [0, 0],
    X = (e, f) => (e ? (b ? Math.max(x0, K.x[1][f] + s[1]) : x1) : a ? Math.min(x1, K.x[0][f] - s[0]) : x0);
  return [
    [X(0, 0), D],
    [X(1, 0), D],
    ...(b && K.c[1] ? [K.c[1]] : []),
    [X(1, 1), -D],
    [X(0, 1), -D],
    ...(a && K.c[0] ? [K.c[0]] : []),
  ];
}
// a whole wall's outline on the floor; D: half its thickness, if other than its own
function wallFoot(p, D) {
  const q = propDims(p),
    c = Math.cos((p.yaw || 0) * DEG),
    s = Math.sin((p.yaw || 0) * DEG);
  return wallRing([-q.w / 2, q.w / 2], q.w / 2, D ?? q.d / 2, wallCut(p)).map(([u, v]) => ({
    x: p.x + u * c + v * s,
    z: p.z - u * s + v * c,
  }));
}
// one upright part of it: front (surface 0), back (1), top, foot and ends
function wallPart(out, [x0, x1, y0, y1], W, D, K) {
  const R = wallRing([x0, x1], W, D, K);
  const back = R.findIndex(q => q[1] === -D);
  R.forEach((p, i) => {
    const q = R[(i + 1) % R.length],
      dx = q[0] - p[0],
      dz = q[1] - p[1],
      l = Math.hypot(dx, dz);
    if (l < 1e-4) return;
    out.push({
      p: [
        [p[0], y0, p[1]],
        [q[0], y0, q[1]],
        [q[0], y1, q[1]],
        [p[0], y1, p[1]],
      ],
      n: [-dz / l, 0, dx / l],
      s: i === back ? 1 : 0,
    });
  });
  out.push(
    { p: R.map(([x, z]) => [x, y1, z]), n: [0, 1, 0], s: 0 },
    { p: R.map(([x, z]) => [x, y0, z]), n: [0, -1, 0], s: 0 },
  );
}

/* ---------- shapes drawn to size ---------- */
// their faces as flat polygons in the piece's own frame (foot at y 0): p = corners, n = which way it looks (vn: per corner), s = which surface it takes, uv = where its grain starts
const polyBox = (x0, y0, z0, x1, y1, z1, s = 0, front = s, back = s) => [
  {
    p: [
      [x1, y0, z1],
      [x1, y0, z0],
      [x1, y1, z0],
      [x1, y1, z1],
    ],
    n: [1, 0, 0],
    s,
  },
  {
    p: [
      [x0, y0, z0],
      [x0, y0, z1],
      [x0, y1, z1],
      [x0, y1, z0],
    ],
    n: [-1, 0, 0],
    s,
  },
  {
    p: [
      [x0, y1, z1],
      [x1, y1, z1],
      [x1, y1, z0],
      [x0, y1, z0],
    ],
    n: [0, 1, 0],
    s,
  },
  {
    p: [
      [x0, y0, z0],
      [x1, y0, z0],
      [x1, y0, z1],
      [x0, y0, z1],
    ],
    n: [0, -1, 0],
    s,
  },
  {
    p: [
      [x0, y0, z1],
      [x1, y0, z1],
      [x1, y1, z1],
      [x0, y1, z1],
    ],
    n: [0, 0, 1],
    s: front,
  },
  {
    p: [
      [x1, y0, z0],
      [x0, y0, z0],
      [x0, y1, z0],
      [x1, y1, z0],
    ],
    n: [0, 0, -1],
    s: back,
  },
];
const stepsN = o => Math.max(1, Math.round(propDims(o).h / 0.17)); // a step rises about 17 cm
// a horizon: floor, a curve and the wall behind in one skin; r = the curve's radius
const cycR = dm => Math.min(1.2, dm.d * 0.6, dm.h * 0.6);
function solidOf(o) {
  const dm = propDims(o),
    W = dm.w / 2,
    D = dm.d / 2,
    H = dm.h,
    out = [];
  switch (o.type) {
    case 'cyl': {
      const N = 40,
        C = i => {
          const a = (i / N) * Math.PI * 2;
          return [Math.cos(a), Math.sin(a)];
        },
        r = (W + D) / 2,
        ring = y =>
          Array.from({ length: N }, (_, i) => {
            const [c, s] = C(i);
            return [c * W, y, s * D];
          });
      for (let i = 0; i < N; i++) {
        const [c0, s0] = C(i),
          [c1, s1] = C(i + 1),
          u = v => (v / N) * Math.PI * 2 * r,
          nv = (c, s) => {
            const l = Math.hypot(c / W, s / D);
            return [c / W / l, 0, s / D / l];
          },
          m = C(i + 0.5);
        out.push({
          p: [
            [c0 * W, 0, s0 * D],
            [c1 * W, 0, s1 * D],
            [c1 * W, H, s1 * D],
            [c0 * W, H, s0 * D],
          ],
          n: nv(...m),
          vn: [nv(c0, s0), nv(c1, s1), nv(c1, s1), nv(c0, s0)],
          uv: [
            [u(i), 0],
            [u(i + 1), 0],
            [u(i + 1), H],
            [u(i), H],
          ],
          s: 0,
        });
      }
      out.push({ p: ring(H), n: [0, 1, 0], s: 0 }, { p: ring(0), n: [0, -1, 0], s: 0 });
      break;
    }
    case 'steps': {
      const n = stepsN(o),
        t = dm.d / n,
        r = H / n;
      for (let i = 0; i < n; i++) {
        const z1 = D - i * t,
          z0 = z1 - t,
          y = (i + 1) * r;
        out.push(
          {
            p: [
              [-W, y, z1],
              [W, y, z1],
              [W, y, z0],
              [-W, y, z0],
            ],
            n: [0, 1, 0],
            s: 0,
          },
          {
            p: [
              [-W, y - r, z1],
              [W, y - r, z1],
              [W, y, z1],
              [-W, y, z1],
            ],
            n: [0, 0, 1],
            s: 0,
          },
        );
        for (const x of [-1, 1])
          out.push({
            p: [
              [x * W, 0, z1],
              [x * W, 0, z0],
              [x * W, y, z0],
              [x * W, y, z1],
            ],
            n: [x, 0, 0],
            s: 0,
          });
      }
      out.push({
        p: [
          [-W, 0, -D],
          [W, 0, -D],
          [W, H, -D],
          [-W, H, -D],
        ],
        n: [0, 0, -1],
        s: 0,
      });
      break;
    }
    case 'ramp': {
      const l = Math.hypot(dm.d, H);
      out.push(
        {
          p: [
            [-W, 0, D],
            [W, 0, D],
            [W, H, -D],
            [-W, H, -D],
          ],
          n: [0, dm.d / l, H / l],
          s: 0,
        },
        {
          p: [
            [-W, 0, -D],
            [W, 0, -D],
            [W, H, -D],
            [-W, H, -D],
          ],
          n: [0, 0, -1],
          s: 0,
        },
      );
      for (const x of [-1, 1])
        out.push({
          p: [
            [x * W, 0, D],
            [x * W, 0, -D],
            [x * W, H, -D],
          ],
          n: [x, 0, 0],
          s: 0,
        });
      break;
    }
    case 'roof': {
      const t = 0.1,
        shed = o.form === 'shed',
        slab = (z0, y0, z1, y1) => {
          const l = Math.hypot(z1 - z0, y1 - y0),
            n = [0, Math.abs(z1 - z0) / l, (-(y1 - y0) / l) * Math.sign(z1 - z0)],
            a = [z0 + n[2] * t, y0 + n[1] * t],
            b = [z1 + n[2] * t, y1 + n[1] * t];
          const q = (p, m) => out.push({ p, n: m, s: 0 });
          q(
            [
              [-W, a[1], a[0]],
              [W, a[1], a[0]],
              [W, b[1], b[0]],
              [-W, b[1], b[0]],
            ],
            n,
          );
          out.push({
            p: [
              [-W, y0, z0],
              [W, y0, z0],
              [W, y1, z1],
              [-W, y1, z1],
            ],
            n: n.map(v => -v),
            s: 1,
          });
          q(
            [
              [-W, y0, z0],
              [W, y0, z0],
              [W, a[1], a[0]],
              [-W, a[1], a[0]],
            ],
            [0, 0, Math.sign(z0 - z1)],
          );
          q(
            [
              [-W, y1, z1],
              [W, y1, z1],
              [W, b[1], b[0]],
              [-W, b[1], b[0]],
            ],
            [0, 0, Math.sign(z1 - z0)],
          );
          for (const x of [-1, 1])
            q(
              [
                [x * W, y0, z0],
                [x * W, y1, z1],
                [x * W, b[1], b[0]],
                [x * W, a[1], a[0]],
              ],
              [x, 0, 0],
            );
        };
      if (shed) slab(D, 0, -D, H);
      else {
        slab(D, 0, 0, H);
        slab(-D, 0, 0, H);
      }
      // the walls under the slopes close the ends, set back by the eaves
      const e = Math.min(0.35, dm.w * 0.08),
        g = Math.min(0.35, dm.d * 0.08);
      for (const x of [-1, 1])
        for (const [xx, nx] of [
          [W - e, 1],
          [W - e - 0.1, -1],
        ]) {
          const top = z => (shed ? (H * (D - z)) / dm.d : H * (1 - Math.abs(z) / D)),
            Z = shed ? [D - g, -D + g] : [D - g, 0, -D + g];
          out.push({
            p: [...Z.map(z => [x * xx, top(z), z]), ...(shed ? [[x * xx, 0, -D + g]] : [])],
            n: [x * nx, 0, 0],
            s: 1,
          });
        }
      break;
    }
    case 'cyc': {
      const r = cycR(dm),
        N = 14,
        pts = [
          [D, 0.012, 0, 1],
          [-D + r, 0.012, 0, 1],
        ];
      for (let i = 1; i <= N; i++) {
        const a = ((i / N) * Math.PI) / 2;
        pts.push([-D + r - Math.sin(a) * r, 0.012 + r - Math.cos(a) * r, Math.sin(a), Math.cos(a)]);
      }
      pts.push([-D, H, 1, 0]);
      let l = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const [z0, y0, nz0, ny0] = pts[i],
          [z1, y1, nz1, ny1] = pts[i + 1],
          q = Math.hypot(z1 - z0, y1 - y0),
          n = [0, (ny0 + ny1) / 2, (nz0 + nz1) / 2],
          k = Math.hypot(n[1], n[2]);
        out.push({
          p: [
            [-W, y0, z0],
            [W, y0, z0],
            [W, y1, z1],
            [-W, y1, z1],
          ],
          n: n.map(v => v / k),
          vn: [
            [0, ny0, nz0],
            [0, ny0, nz0],
            [0, ny1, nz1],
            [0, ny1, nz1],
          ],
          uv: [
            [-W, l],
            [W, l],
            [W, l + q],
            [-W, l + q],
          ],
          s: 0,
        });
        l += q;
      }
      out.push(...polyBox(-W, 0, -D - 0.06, W, H, -D - 0.004));
      break;
    }
    case 'floor':
      out.push(...polyBox(-W, 0.008 - H, -D, W, 0.008, D));
      break; // it lies flush, so feet and furniture stand on it
    case 'wall': {
      const K = wallCut(o);
      for (const r of wallPieces(o)) wallPart(out, r, W, D, K);
      break;
    }
    default:
      out.push(...polyBox(-W, 0, -D, W, H, D));
  }
  return out;
}
// a horizontal pipe rail on posts, with thin uprights between
function railFaces(out, F, o, m) {
  const dm = propDims(o),
    W = dm.w / 2,
    H = dm.h,
    n = Math.max(1, Math.round(dm.w / 1.1)),
    k = Math.max(1, Math.round(dm.w / n / 0.12)),
    rod = (x0, y0, x1, y1, w) => mRod(out, fp3(F, x0, y0, 0), fp3(F, x1, y1, 0), w, m);
  for (let i = 0; i <= n; i++)
    rod(-W + 0.02 + (i * (dm.w - 0.04)) / n, 0, -W + 0.02 + (i * (dm.w - 0.04)) / n, H, 0.042);
  rod(-W, H, W, H, 0.05);
  rod(-W, 0.1, W, 0.1, 0.03);
  for (let i = 0; i < n * k; i++)
    if (i % k) {
      const x = -W + 0.02 + (i * (dm.w - 0.04)) / (n * k);
      rod(x, 0.1, x, H, 0.014);
    }
}
// how high its top is at a spot of the plan (null: not over it); people and furniture stand there
function platTop(o, x, z) {
  const dm = propDims(o),
    c = Math.cos((o.yaw || 0) * DEG),
    sn = Math.sin((o.yaw || 0) * DEG),
    dx = x - o.x,
    dz = z - o.z,
    lx = dx * c - dz * sn,
    lz = dx * sn + dz * c;
  if (Math.abs(lx) > dm.w / 2 || Math.abs(lz) > dm.d / 2) return null;
  const up = (dm.d / 2 - lz) / dm.d;
  if (o.type === 'cyl' && ((2 * lx) / dm.w) ** 2 + ((2 * lz) / dm.d) ** 2 > 1) return null;
  return (
    yOf(o) +
    (o.type === 'steps'
      ? (Math.min(stepsN(o), Math.floor(up * stepsN(o)) + 1) / stepsN(o)) * dm.h
      : o.type === 'ramp'
        ? up * dm.h
        : o.type === 'stairs'
          ? (Math.min(9, Math.floor(up * 9) + 1) / 9) * dm.h
          : o.type === 'floor'
            ? 0.008
            : dm.h)
  );
}
// the highest thing to stand on at a spot that is not more than a step above `y`
function floorAt(x, z, y = 0, skip) {
  let top = 0;
  for (const o of state.set.props) {
    if (o.id === skip || !(PROPS[o.type].plat || (o.type === 'floor' && yOf(o) > 0.02))) continue;
    const t = platTop(o, x, z);
    if (t !== null && t <= y + 0.31 && t > top) top = t;
  }
  return top;
}
// a person's feet: on the floor, or on what they were put on (y remembers the height; without anything there any more they are back on the floor)
const footY = sb => (sb.y ? floorAt(sb.x, sb.z, sb.y) : 0);
// someone who walked to a new spot: up a step, or down from the platform they left
const stepTo = sb => {
  const y = floorAt(sb.x, sb.z, sb.y || 0);
  if (y > 0.012) sb.y = +y.toFixed(3);
  else delete sb.y;
};

/* ---------- the set as upright boxes, for light, reach and collisions ---------- */
// the leaves that close an opening, in its own frame: hinge x, z, width, bottom, top, thickness, angle and which way it runs from the hinge
function leavesOf(o, H) {
  const d = OPENINGS[o.type],
    q = holeOf(o),
    t = openOf(o),
    w = q.w / 2,
    y0 = q.y + 0.005,
    y1 = q.y + q.h - 0.03,
    zf = H.z + H.t / 2;
  if (d.k === 'door' || d.k === 'steel' || d.k === 'glass') {
    const a = t * 105,
      z = zf - 0.045,
      one = o.flip ? -1 : 1;
    return d.n === 2
      ? [
          { x: -w + 0.03, z, w: w - 0.032, y0, y1, a, s: 1 },
          { x: w - 0.03, z, w: w - 0.032, y0, y1, a, s: -1 },
        ]
      : [{ x: -one * (w - 0.03), z, w: q.w - 0.06, y0, y1, a, s: one }];
  }
  if (d.k === 'slide') {
    const one = o.flip ? -1 : 1;
    return [
      { x: -w - 0.04 + one * t * (q.w + 0.02), z: zf + 0.045, w: q.w + 0.08, y0, y1: q.y + q.h + 0.04, a: 0, s: 1 },
    ];
  }
  if (d.k === 'lift')
    return [-1, 1].map(s => ({ x: s > 0 ? t * w : -w - t * w, z: H.z - 0.01, w, y0, y1: q.y + q.h, a: 0, s: 1 }));
  if (d.k === 'shutter')
    return t > 0.97 ? [] : [{ x: -w, z: H.z, w: q.w, y0: q.y + t * q.h, y1: q.y + q.h, a: 0, s: 1 }];
  return [];
}
// a leaf's own frame: x along it from the hinge, z towards the front
function leafFrame(F, L) {
  const a = L.a * DEG * L.s,
    c = Math.cos(a),
    k = Math.sin(a),
    P = fp3(F, L.x, 0, L.z),
    r = fv3(F, c * L.s, 0, k * L.s),
    f = fv3(F, -k, 0, c);
  return frm(P, r, F.u, f);
}
const LEAF_T = 0.04;
function pieceBoxes(p) {
  const d = PROPS[p.type],
    dm = propDims(p),
    y = yOf(p),
    rgb = d.wall ? (surfOf(p.fin, true) || FINISH.white).rgb : d.free ? bmatOf(p).rgb : d.rgb;
  const main = {
      id: p.id,
      kind: d.wall ? 'flat' : 'prop',
      name: d.name,
      cx: p.x,
      cz: p.z,
      cy: y + dm.h / 2,
      hx: dm.w / 2,
      hy: dm.h / 2,
      hz: dm.d / 2,
      yaw: p.yaw || 0,
      rgb,
      obj: p,
    },
    out = [];
  // a part of it: [x0, x1, y0, y1] and, if it is not as deep as the piece, [z0, z1]
  const part = (x0, x1, y0, y1, z0 = -dm.d / 2, z1 = dm.d / 2) => {
    if (x1 - x0 < 0.005 || y1 - y0 < 0.005) return;
    const c = fromBox(main, { x: (x0 + x1) / 2, y: 0, z: (z0 + z1) / 2 });
    out.push({
      ...main,
      cx: c.x,
      cz: c.z,
      cy: y + (y0 + y1) / 2,
      hx: (x1 - x0) / 2,
      hy: (y1 - y0) / 2,
      hz: (z1 - z0) / 2,
      part: out.length,
    });
  };
  if (WALLED[p.type]) {
    const H = hostOf(p),
      q = holeOf(p),
      F = yawFrame({ x: p.x, y, z: p.z }, p.yaw || 0),
      W = dm.w / 2;
    if (!H) cutRects(-W, W, dm.h, [{ u: 0, half: q.w / 2, y0: q.y, y1: q.y + q.h }]).forEach(r => part(...r));
    if (OPENINGS[p.type].see === undefined)
      for (const L of leavesOf(p, H || { t: dm.d, z: 0 })) {
        const G = leafFrame(F, L),
          c = fp3(G, L.w / 2, (L.y0 + L.y1) / 2, -LEAF_T / 2);
        out.push({
          ...main,
          cx: c.x,
          cz: c.z,
          cy: c.y,
          hx: L.w / 2,
          hy: (L.y1 - L.y0) / 2,
          hz: LEAF_T / 2,
          yaw: (p.yaw || 0) - L.a * L.s,
          part: out.length,
        });
      }
    return out;
  }
  const W = dm.w / 2,
    D = dm.d / 2;
  switch (p.type) {
    case 'wall':
      wallPieces(p).forEach(r => part(...r));
      return out;
    case 'cyl':
      return [{ ...main, hx: W * 0.89, hz: D * 0.89 }];
    case 'steps':
    case 'ramp':
      for (let i = 0; i < 5; i++)
        part(-W, W, 0, (dm.h * (i + (p.type === 'steps' ? 1 : 0.5))) / 5, D - ((i + 1) * dm.d) / 5, D - (i * dm.d) / 5);
      return out;
    case 'roof': {
      const n = 6;
      for (let i = 0; i < n; i++) {
        const z0 = -D + (i * dm.d) / n,
          z1 = z0 + dm.d / n,
          m = (z0 + z1) / 2,
          h = p.form === 'shed' ? (dm.h * (D - m)) / dm.d : dm.h * (1 - Math.abs(m) / D),
          k = dm.h / n;
        part(-W, W, Math.max(0, h - k), h + 0.1, z0, z1);
      }
      return out;
    }
    case 'cyc':
      part(-W, W, 0, dm.h, -D - 0.06, -D + 0.02);
      return out;
    case 'rail':
      return [];
    case 'kitchen': {
      const k = p.sh ?? 1;
      part(-W, W, 0, dm.h);
      part(-W, W, 1.45 * k, 2.15 * k, -D, -D + 0.35 * (p.sd ?? 1));
      return out;
    } // the counter, and the cupboards on the wall over it
    case 'car':
    case 'taxi':
    case 'policecar': {
      const [kx, kh, kd] = [p.sx ?? 1, p.sh ?? 1, p.sd ?? 1];
      part(-W, W, 0.18 * kh, 0.93 * kh);
      part(-0.6 * kx, 0.6 * kx, 1.38 * kh, 1.45 * kh, -0.9 * kd, 0.35 * kd);
      return out;
    }
  } // light comes in through its windows
  return [main];
}
function setBoxes() {
  const out = [],
    set = state.set,
    rm = roomInfo();
  if (rm) {
    const t = ROOM_T,
      h = rm.h,
      holes = roomHoles(rm);
    [
      [0, rm.z1 + t / 2, rm.side / 2 + t, t / 2],
      [0, rm.z0 - t / 2, rm.side / 2 + t, t / 2],
      [rm.x1 + t / 2, 0, t / 2, rm.side / 2],
      [rm.x0 - t / 2, 0, t / 2, rm.side / 2],
    ].forEach(([x, z, hx, hz], i) => {
      const ax = i < 2,
        H = ax ? hx : hz,
        rgb = roomFin(rm, i).rgb;
      cutRects(
        -H,
        H,
        h,
        holes.filter(w => w.i === i),
      ).forEach(([u0, u1, y0, y1], k) => {
        const cu = (u0 + u1) / 2,
          hu = (u1 - u0) / 2;
        out.push({
          id: 'wall' + i + (k ? '_' + k : ''),
          wi: i,
          kind: 'wall',
          name: '벽',
          cx: ax ? cu : x,
          cz: ax ? z : cu,
          cy: (y0 + y1) / 2,
          hx: ax ? hu : hx,
          hy: (y1 - y0) / 2,
          hz: ax ? hz : hu,
          yaw: 0,
          rgb,
        });
      });
    });
  }
  set.props.forEach(p => {
    if (!placingAway(p.id)) out.push(...pieceBoxes(p));
  });
  return out;
}
const roomFin = (rm, i) => surfOf((rm.fins || {})[i] || rm.fin, true) || FINISH.white,
  roomFloor = rm => surfOf(rm.floor || 'oak') || BMATS.oak;
function toBox(b, p) {
  const dx = p.x - b.cx,
    dz = p.z - b.cz,
    c = Math.cos(b.yaw * DEG),
    sn = Math.sin(b.yaw * DEG);
  return { x: dx * c - dz * sn, y: p.y - b.cy, z: dx * sn + dz * c };
}
function fromBox(b, l) {
  const c = Math.cos(b.yaw * DEG),
    sn = Math.sin(b.yaw * DEG);
  return { x: b.cx + l.x * c + l.z * sn, y: b.cy + l.y, z: b.cz - l.x * sn + l.z * c };
}
// entry parameter t of segment a→e into box b (slab test), or null
function segBox(b, a, e) {
  const p = toBox(b, a),
    q = toBox(b, e);
  let t0 = 0,
    t1 = 1;
  for (const [k, h] of [
    ['x', b.hx],
    ['y', b.hy],
    ['z', b.hz],
  ]) {
    const d = q[k] - p[k];
    if (Math.abs(d) < 1e-9) {
      if (Math.abs(p[k]) > h) return null;
    } else {
      let u = (-h - p[k]) / d,
        v = (h - p[k]) / d;
      if (u > v) [u, v] = [v, u];
      t0 = Math.max(t0, u);
      t1 = Math.min(t1, v);
      if (t0 > t1) return null;
    }
  }
  return t0;
}
// faces of a box (no bottom), each with its world normal and corners
function boxFaces(b) {
  const P = (x, y, z) => fromBox(b, { x, y, z }),
    R = (x, z) => {
      const c = Math.cos(b.yaw * DEG),
        sn = Math.sin(b.yaw * DEG);
      return { x: x * c + z * sn, y: 0, z: -x * sn + z * c };
    };
  const { hx, hy, hz } = b;
  return [
    { n: R(0, 1), c: [P(-hx, -hy, hz), P(hx, -hy, hz), P(hx, hy, hz), P(-hx, hy, hz)], w: 2 * hx, h: 2 * hy },
    { n: R(0, -1), c: [P(hx, -hy, -hz), P(-hx, -hy, -hz), P(-hx, hy, -hz), P(hx, hy, -hz)], w: 2 * hx, h: 2 * hy },
    { n: R(1, 0), c: [P(hx, -hy, hz), P(hx, -hy, -hz), P(hx, hy, -hz), P(hx, hy, hz)], w: 2 * hz, h: 2 * hy },
    { n: R(-1, 0), c: [P(-hx, -hy, -hz), P(-hx, -hy, hz), P(-hx, hy, hz), P(-hx, hy, -hz)], w: 2 * hz, h: 2 * hy },
    { n: UP, c: [P(-hx, hy, hz), P(hx, hy, hz), P(hx, hy, -hz), P(-hx, hy, -hz)], w: 2 * hx, h: 2 * hz },
  ];
}
// how high the top of what stands at a spot is, below `y`: a lamp on a table stands on the table
function surfaceBelow(x, z, y) {
  let top = 0;
  for (const p of state.set.props) {
    if (PROPS[p.type].on || p.type === 'ceil' || p.type === 'roof') continue;
    const b = boxOf(p),
      l = toBox({ cx: b.x, cz: b.z, cy: 0, yaw: b.yaw }, { x, y: 0, z }),
      t = b.y + b.h;
    if (Math.abs(l.x) < b.w / 2 && Math.abs(l.z) < b.d / 2 && t < y) top = Math.max(top, t);
  }
  return top;
}

/* ---------- doors and windows: the frame, the leaf, the glass ---------- */
const OFFW = { rgb: [0.84, 0.835, 0.81] },
  IRON = { rgb: [0.045, 0.047, 0.052], gloss: 1 },
  DOORG = { rgb: [0.2, 0.215, 0.23] },
  PANE = { rgb: [0.55, 0.7, 0.85], alpha: 0.22 };
const paintOf = (key, m) => {
  const S = surfOf(key);
  return S ? { rgb: S.rgb, ...(S.g === '나무' || S.tex === 'floor_oak' ? { tex: 'wood' } : {}) } : m;
};
// what the frame and the leaf of a door or window are made of as long as nobody paints them
function openOwn(k) {
  const fr =
    {
      door: OFFW,
      slide: MAT.wood,
      glass: IRON,
      steel: DOORG,
      shutter: DOORG,
      lift: MAT.metal,
      bars: DOORG,
      win: OFFW,
      big: IRON,
      grid: IRON,
      sash: OFFW,
      blind: OFFW,
      hanok: MAT.wood,
      round: OFFW,
    }[k] || OFFW;
  return { fr, leaf: k === 'door' || k === 'slide' ? MAT.wood : fr };
}
// H: the wall it is set in (t thick, its middle at z). The hole is q.w × q.h; everything here stays inside it but for the trim round it and what a sliding leaf hangs from
function openFaces(out, F, o, H) {
  const k = OPENINGS[o.type].k,
    q = holeOf(o),
    a = q.w / 2,
    y0 = q.y,
    y1 = q.y + q.h,
    zb = H.z - H.t / 2,
    zf = H.z + H.t / 2,
    B = (x0, b0, z0, x1, b1, z1, m) => mBox(out, F, x0, b0, z0, x1, b1, z1, m);
  const own = openOwn(k),
    fr = paintOf(o.mat, own.fr),
    leaf = paintOf(o.mat, own.leaf);
  const pane = (x0, b0, x1, b1, z) =>
    mQuad(out, [fp3(F, x0, b0, z), fp3(F, x1, b0, z), fp3(F, x1, b1, z), fp3(F, x0, b1, z)], PANE);
  // the lining through the wall (j thick) and the flat trim on both faces; foot: a sill or a threshold too
  const line = (j, trim, foot) => {
    const z0 = zb - 0.004,
      z1 = zf + 0.004;
    B(-a, y0, z0, -a + j, y1, z1, fr);
    B(a - j, y0, z0, a, y1, z1, fr);
    B(-a + j, y1 - j, z0, a - j, y1, z1, fr);
    if (foot) B(-a + j, y0, z0, a - j, y0 + j, z1, fr);
    if (trim)
      for (const [u, v] of [
        [zf, zf + 0.014],
        [zb - 0.014, zb],
      ]) {
        const f = foot ? trim : 0;
        B(-a - trim, y0 - f, u, -a + 0.006, y1 + trim, v, fr);
        B(a - 0.006, y0 - f, u, a + trim, y1 + trim, v, fr);
        B(-a + 0.006, y1 - 0.006, u, a - 0.006, y1 + trim, v, fr);
        if (foot) B(-a + 0.006, y0 - f, u, a - 0.006, y0 + 0.006, v, fr);
      }
  };
  // bars across an opening at even spacing, nx panes wide and ny high
  const bars = (x0, x1, b0, b1, nx, ny, w, d, z, m) => {
    for (let i = 1; i < nx; i++) {
      const x = x0 + ((x1 - x0) * i) / nx;
      B(x - w / 2, b0, z - d / 2, x + w / 2, b1, z + d / 2, m);
    }
    for (let i = 1; i < ny; i++) {
      const y = b0 + ((b1 - b0) * i) / ny;
      B(x0, y - w / 2, z - d / 2, x1, y + w / 2, z + d / 2, m);
    }
  };
  const ring = (x0, x1, b0, b1, w, d, z, m) => {
    B(x0, b0, z - d / 2, x0 + w, b1, z + d / 2, m);
    B(x1 - w, b0, z - d / 2, x1, b1, z + d / 2, m);
    B(x0 + w, b0, z - d / 2, x1 - w, b0 + w, z + d / 2, m);
    B(x0 + w, b1 - w, z - d / 2, x1 - w, b1, z + d / 2, m);
  };
  const leaves = f =>
    leavesOf(o, H).forEach((L, i) => {
      const G = leafFrame(F, L);
      f(G, L, (x0, b0, z0, x1, b1, z1, m) => mBox(out, G, x0, b0, z0, x1, b1, z1, m), i);
    });
  const lever = (G, x, y, s) => {
    for (const [z, f] of [
      [0, 1],
      [-LEAF_T, -1],
    ]) {
      mCyl(out, G, 'z', [x, y, f > 0 ? z : z - 0.01], 0.026, 0.026, 0.01, 16, MAT.metal);
      mRod(out, fp3(G, x, y, z), fp3(G, x, y, z + f * 0.05), 0.018, MAT.metal);
      mRod(out, fp3(G, x + s * 0.008, y, z + f * 0.05), fp3(G, x - s * 0.12, y, z + f * 0.05), 0.018, MAT.metal);
    }
  };
  switch (k) {
    case 'door':
      line(0.03, 0.06);
      leaves((G, L, LB) => {
        const h = L.y1 - L.y0,
          w = L.w;
        LB(0, L.y0, -LEAF_T, w, L.y1, 0, leaf);
        for (const [p, r] of [
          [0.07, 0.42],
          [0.48, 0.94],
        ])
          for (const z of [0, -LEAF_T]) {
            const s = z ? -1 : 1,
              x0 = Math.min(0.13, w * 0.2),
              x1 = w - x0,
              b0 = L.y0 + h * p,
              b1 = L.y0 + h * r;
            for (const [u0, v0, u1, v1] of [
              [x0, b0, x1, b0 + 0.018],
              [x0, b1 - 0.018, x1, b1],
              [x0, b0, x0 + 0.018, b1],
              [x1 - 0.018, b0, x1, b1],
            ])
              LB(u0, v0, Math.min(z, z + s * 0.008), u1, v1, Math.max(z, z + s * 0.008), leaf);
          }
        lever(G, w - 0.065, 1.0, 1);
      });
      break;
    case 'steel':
      line(0.035, 0.05);
      leaves((G, L, LB) => {
        const w = L.w;
        LB(0, L.y0, -LEAF_T, w, L.y1, 0, leaf);
        LB(w - 0.115, 1.06, 0, w - 0.045, 1.34, 0.03, IRON);
        LB(w - 0.115, 1.06, -LEAF_T - 0.03, w - 0.045, 1.34, -LEAF_T, IRON);
        LB(w - 0.1, 1.2, 0.03, w - 0.06, 1.3, 0.032, { rgb: [0.3, 0.36, 0.42], gloss: 1 });
        lever(G, w - 0.08, 0.98, 1);
        mCyl(out, G, 'z', [w / 2, 1.5, -LEAF_T - 0.006], 0.012, 0.012, LEAF_T + 0.012, 12, MAT.metal);
        for (const y of [0.25, L.y1 - 0.2]) LB(-0.012, y, -0.008, 0.012, y + 0.1, 0.008, MAT.metal);
      });
      break;
    case 'glass':
      line(0.03, 0);
      leaves((G, L, LB) => {
        const w = L.w,
          m = 0.05;
        LB(0, L.y0, -LEAF_T, m, L.y1, 0, fr);
        LB(w - m, L.y0, -LEAF_T, w, L.y1, 0, fr);
        LB(m, L.y0, -LEAF_T, w - m, L.y0 + 0.09, 0, fr);
        LB(m, L.y1 - m, -LEAF_T, w - m, L.y1, 0, fr);
        mQuad(
          out,
          [
            fp3(G, m, L.y0 + 0.09, -0.02),
            fp3(G, w - m, L.y0 + 0.09, -0.02),
            fp3(G, w - m, L.y1 - m, -0.02),
            fp3(G, m, L.y1 - m, -0.02),
          ],
          PANE,
        );
        for (const z of [0.05, -LEAF_T - 0.05]) {
          mRod(out, fp3(G, w - 0.09, 0.75, z), fp3(G, w - 0.09, 1.35, z), 0.026, MAT.metal);
          for (const y of [0.8, 1.3])
            mRod(out, fp3(G, w - 0.09, y, z), fp3(G, w - 0.09, y, z > 0 ? -0.005 : -LEAF_T + 0.005), 0.018, MAT.metal);
        }
      });
      break;
    case 'slide': {
      line(0.03, 0);
      const yr = y1 + 0.12,
        one = o.flip ? -1 : 1,
        x0 = one > 0 ? -a - 0.1 : -a - q.w - 0.12,
        x1 = one > 0 ? a + q.w + 0.12 : a + 0.1;
      B(x0, yr - 0.02, zf + 0.055, x1, yr + 0.02, zf + 0.065, IRON);
      for (let x = x0 + 0.12; x < x1; x += 0.45) mRod(out, fp3(F, x, yr, zf), fp3(F, x, yr, zf + 0.056), 0.02, IRON);
      leaves((G, L, LB) => {
        const n = Math.max(3, Math.round(L.w / 0.18));
        for (let i = 0; i < n; i++)
          LB((L.w * i) / n + 0.002, L.y0, -LEAF_T + 0.004, (L.w * (i + 1)) / n - 0.002, L.y1, -0.012, leaf);
        for (const y of [L.y0 + 0.08, (L.y0 + L.y1) / 2 - 0.06, L.y1 - 0.2]) LB(0, y, -0.012, L.w, y + 0.12, 0, leaf);
        for (const x of [0.16, L.w - 0.16]) {
          LB(x - 0.025, L.y1 - 0.12, 0, x + 0.025, yr + 0.05, 0.008, IRON);
          mCyl(out, G, 'z', [x, yr + 0.045, -0.02], 0.045, 0.045, 0.026, 18, IRON);
        }
        const hx = one > 0 ? L.w - 0.08 : 0.08;
        mRod(out, fp3(G, hx, 0.9, 0.04), fp3(G, hx, 1.2, 0.04), 0.02, IRON);
        for (const y of [0.93, 1.17]) mRod(out, fp3(G, hx, y, 0), fp3(G, hx, y, 0.04), 0.014, IRON);
      });
      break;
    }
    case 'shutter':
      for (const s of [-1, 1]) B(s > 0 ? a - 0.05 : -a, y0, H.z - 0.045, s > 0 ? a : -a + 0.05, y1, H.z + 0.045, fr);
      B(-a - 0.06, y1 - 0.02, zf, a + 0.06, y1 + 0.3, zf + 0.28, fr);
      leaves((G, L, LB) => {
        const p = 0.075,
          n = Math.max(1, Math.round((L.y1 - L.y0) / p)),
          h = (L.y1 - L.y0) / n;
        for (let i = 0; i < n; i++) {
          const y = L.y0 + i * h,
            z = -LEAF_T / 2;
          mQuad(
            out,
            [
              fp3(G, 0.04, y, z - 0.006),
              fp3(G, L.w - 0.04, y, z - 0.006),
              fp3(G, L.w - 0.04, y + h * 0.5, z + 0.012),
              fp3(G, 0.04, y + h * 0.5, z + 0.012),
            ],
            leaf,
          );
          mQuad(
            out,
            [
              fp3(G, 0.04, y + h * 0.5, z + 0.012),
              fp3(G, L.w - 0.04, y + h * 0.5, z + 0.012),
              fp3(G, L.w - 0.04, y + h, z - 0.006),
              fp3(G, 0.04, y + h, z - 0.006),
            ],
            leaf,
          );
        }
        LB(0.02, L.y0, -LEAF_T, L.w - 0.02, L.y0 + 0.07, 0.004, IRON);
      });
      break;
    case 'lift':
      line(0.04, 0.09);
      leaves((G, L, LB, i) => {
        LB(0.003, L.y0, -LEAF_T / 2, L.w - 0.003, L.y1 - 0.03, 0, leaf);
      });
      B(a + 0.17, 1.0, zf, a + 0.27, 1.22, zf + 0.012, MAT.metal);
      mCyl(out, F, 'z', [a + 0.22, 1.13, zf + 0.012], 0.021, 0.021, 0.006, 18, { emit: 3400, dim: 0.5 });
      mCyl(out, F, 'z', [a + 0.22, 1.07, zf + 0.012], 0.021, 0.021, 0.006, 18, IRON);
      B(-0.16, y1 + 0.13, zf, 0.16, y1 + 0.25, zf + 0.014, IRON);
      mQuad(
        out,
        [
          [-0.035, 0.16],
          [0.035, 0.16],
          [0.035, 0.22],
          [-0.035, 0.22],
        ].map(([x, y]) => fp3(F, x, y1 + y, zf + 0.0155)),
        { emit: 2000, col: [1, 0.2, 0.06], dim: 0.5 },
      );
      break;
    case 'bars': {
      line(0.05, 0);
      const n = Math.max(3, Math.round((q.w - 0.1) / 0.115));
      for (let i = 1; i < n; i++)
        mRod(
          out,
          fp3(F, -a + 0.05 + ((q.w - 0.1) * i) / n, y0, H.z),
          fp3(F, -a + 0.05 + ((q.w - 0.1) * i) / n, y1 - 0.05, H.z),
          0.024,
          fr,
        );
      for (const t of [0.04, 0.5, 0.93])
        B(-a + 0.05, y0 + q.h * t, H.z - 0.008, a - 0.05, y0 + q.h * t + 0.04, H.z + 0.008, fr);
      break;
    }
    case 'win':
    case 'blind': {
      line(0.035, 0.05, 1);
      B(-a - 0.07, y0 - 0.02, zf, a + 0.07, y0 + 0.012, zf + 0.07, fr);
      const zg = H.z - Math.min(0.02, H.t / 4),
        n = Math.max(2, Math.round(q.w / 0.6));
      ring(-a + 0.035, a - 0.035, y0 + 0.035, y1 - 0.035, 0.045, 0.05, zg, fr);
      bars(-a + 0.08, a - 0.08, y0 + 0.08, y1 - 0.08, n, q.h > 0.7 ? 2 : 1, 0.04, 0.04, zg, fr);
      pane(-a + 0.04, y0 + 0.04, a - 0.04, y1 - 0.04, zg);
      if (k === 'blind') {
        const z = zf + 0.035,
          t = openOf(o),
          g = (1 - t) * 78 * DEG,
          p = 0.044,
          b0 = y0 - 0.03,
          b1 = y1 + 0.03,
          n = Math.round((b1 - b0) / p),
          dz = Math.cos(g) * 0.025,
          dy = Math.sin(g) * 0.025,
          sl = { rgb: [0.8, 0.79, 0.75] };
        B(-a - 0.02, b1, zf + 0.004, a + 0.02, b1 + 0.045, zf + 0.06, sl);
        for (let i = 1; i < n; i++) {
          const y = b1 - i * p;
          mQuad(
            out,
            [
              fp3(F, -a - 0.015, y + dy, z - dz),
              fp3(F, a + 0.015, y + dy, z - dz),
              fp3(F, a + 0.015, y - dy, z + dz),
              fp3(F, -a - 0.015, y - dy, z + dz),
            ],
            sl,
          );
        }
        B(-a - 0.015, b0 - 0.01, z - 0.014, a + 0.015, b0 + 0.008, z + 0.014, sl);
        for (const x of [-a + 0.15, a - 0.15]) mRod(out, fp3(F, x, b0, z + 0.026), fp3(F, x, b1, z + 0.026), 0.003, sl);
      }
      break;
    }
    case 'big': {
      line(0.05, 0, 1);
      const n = Math.max(1, Math.round(q.w / 1.2));
      bars(-a + 0.05, a - 0.05, y0 + 0.05, y1 - 0.05, n, q.h > 2.5 ? 2 : 1, 0.05, 0.07, H.z, fr);
      pane(-a + 0.05, y0 + 0.05, a - 0.05, y1 - 0.05, H.z);
      break;
    }
    case 'grid':
      line(0.04, 0, 1);
      bars(
        -a + 0.04,
        a - 0.04,
        y0 + 0.04,
        y1 - 0.04,
        Math.max(2, Math.round(q.w / 0.33)),
        Math.max(2, Math.round(q.h / 0.38)),
        0.022,
        0.035,
        H.z,
        fr,
      );
      pane(-a + 0.04, y0 + 0.04, a - 0.04, y1 - 0.04, H.z);
      break;
    case 'sash': {
      line(0.05, 0.03, 1);
      const m = 0.055;
      for (const [x0, x1, z] of [
        [-a + 0.05, m / 2, H.z + 0.026],
        [-m / 2, a - 0.05, H.z - 0.026],
      ]) {
        ring(x0, x1, y0 + 0.05, y1 - 0.05, m, 0.04, z, fr);
        pane(x0 + m, y0 + 0.05 + m, x1 - m, y1 - 0.05 - m, z);
      }
      B(m / 2 - 0.04, (y0 + y1) / 2 - 0.06, H.z + 0.046, m / 2 - 0.015, (y0 + y1) / 2 + 0.06, H.z + 0.058, MAT.metal);
      break;
    }
    case 'hanok': {
      line(0.05, 0.05, 1);
      const z = H.z,
        m = 0.045;
      for (const [x0, x1] of [
        [-a + 0.05, 0],
        [0, a - 0.05],
      ]) {
        ring(x0, x1, y0 + 0.05, y1 - 0.05, m, 0.035, z, fr);
        const u0 = x0 + m,
          u1 = x1 - m,
          b0 = y0 + 0.05 + m,
          b1 = y1 - 0.05 - m,
          nx = Math.max(3, Math.round((u1 - u0) / 0.062));
        for (let i = 1; i < nx; i++) {
          const x = u0 + ((u1 - u0) * i) / nx;
          B(x - 0.0055, b0, z - 0.002, x + 0.0055, b1, z + 0.014, fr);
        }
        const g = 0.034;
        for (const c of [b0 + g * 2, (b0 + b1) / 2, b1 - g * 2])
          for (const j of [-1.5, -0.5, 0.5, 1.5])
            B(u0, c + j * g - 0.005, z - 0.002, u1, c + j * g + 0.005, z + 0.013, fr);
        mQuad(
          out,
          [fp3(F, u0, b0, z - 0.004), fp3(F, u1, b0, z - 0.004), fp3(F, u1, b1, z - 0.004), fp3(F, u0, b1, z - 0.004)],
          { rgb: [0.86, 0.83, 0.74], paper: 1 },
        );
      }
      break;
    }
    case 'round': {
      const cy = (y0 + y1) / 2,
        r = Math.min(a, q.h / 2),
        N = 40;
      mTorus(out, F, [0, cy, H.z], r - 0.02, 0.03, H.t / 2 + 0.012, fr, N);
      B(-r + 0.04, cy - 0.015, H.z - 0.02, r - 0.04, cy + 0.015, H.z + 0.02, fr);
      B(-0.015, cy - r + 0.04, H.z - 0.02, 0.015, cy + r - 0.04, H.z + 0.02, fr);
      out.push({
        p: Array.from({ length: N }, (_, i) => {
          const t = (i / N) * Math.PI * 2;
          return fp3(F, Math.cos(t) * (r - 0.03), cy + Math.sin(t) * (r - 0.03), H.z);
        }),
        n: F.f,
        m: { ...PANE, two: true },
      });
      break;
    }
  }
}
// a flat ring standing across z: outer radius R, w wide, d deep to each side
function mTorus(out, F, [x, y, z], R, w, d, m, n = 32) {
  const pt = (r, i, zz) =>
    fp3(F, x + Math.cos((i / n) * Math.PI * 2) * r, y + Math.sin((i / n) * Math.PI * 2) * r, z + zz);
  for (let i = 0; i < n; i++) {
    const c = Math.cos(((i + 0.5) / n) * Math.PI * 2),
      s = Math.sin(((i + 0.5) / n) * Math.PI * 2),
      r0 = R - w;
    out.push(
      { p: [pt(r0, i, d), pt(R, i, d), pt(R, i + 1, d), pt(r0, i + 1, d)], n: F.f, m },
      { p: [pt(r0, i, -d), pt(R, i, -d), pt(R, i + 1, -d), pt(r0, i + 1, -d)], n: mul3(F.f, -1), m },
      { p: [pt(r0, i, -d), pt(r0, i + 1, -d), pt(r0, i + 1, d), pt(r0, i, d)], n: fv3(F, -c, -s, 0), m },
      { p: [pt(R, i, -d), pt(R, i + 1, -d), pt(R, i + 1, d), pt(R, i, d)], n: fv3(F, c, s, 0), m },
    );
  }
}
// what fills the corners of the hole round an arch or a round window: polygons of the wall's own finish (s 0: its front, 1: its back)
function cornerPolys(o, H) {
  const k = OPENINGS[o.type].k,
    q = holeOf(o),
    a = q.w / 2,
    y0 = q.y,
    y1 = q.y + q.h,
    zb = H.z - H.t / 2,
    zf = H.z + H.t / 2,
    out = [],
    N = 14;
  if (k !== 'arch' && k !== 'round') return out;
  const quarter = (sx, sy, rx, ry, cy) => {
    const P = Array.from({ length: N + 1 }, (_, i) => {
        const t = ((i / N) * Math.PI) / 2;
        return [sx * Math.cos(t) * rx, cy + sy * Math.sin(t) * ry];
      }),
      c = [sx * a, sy > 0 ? y1 : y0];
    for (let i = 0; i < N; i++) {
      const [p, r] = [P[i], P[i + 1]];
      for (const [z, n, s] of [
        [zf, 1, 0],
        [zb, -1, 1],
      ])
        out.push({
          p: [
            [c[0], c[1], z],
            [p[0], p[1], z],
            [r[0], r[1], z],
          ],
          n: [0, 0, n],
          s,
        });
      const l = Math.hypot(r[0] - p[0], r[1] - p[1]) || 1;
      let n = [(r[1] - p[1]) / l, -(r[0] - p[0]) / l, 0];
      if (n[0] * sx + n[1] * sy > 0) n = n.map(v => -v);
      out.push({
        p: [
          [p[0], p[1], zb],
          [r[0], r[1], zb],
          [r[0], r[1], zf],
          [p[0], p[1], zf],
        ],
        n,
        s: 0,
      });
    }
  };
  if (k === 'arch') {
    const r = Math.min(a, q.h * 0.6);
    for (const s of [-1, 1]) quarter(s, 1, a, r, y1 - r);
  } else for (const s of [-1, 1]) for (const t of [-1, 1]) quarter(s, t, a, q.h / 2, (y0 + y1) / 2);
  return out;
}
/* ---------- mouldings along a wall ---------- */
// b a skirting · c a crown under the ceiling too · r a rail at hip height with another colour below it · w panels below that rail · f panels over the whole wall.
// 'a': a skirting where the wall is painted or papered, the way a ready-made room comes. A wall without the field has none
const TRIMS = {
  '': '몰딩 없음',
  b: '걸레받이',
  c: '천장 몰딩',
  r: '허리 몰딩',
  w: '웨인스코팅 · 아래쪽',
  f: '웨인스코팅 · 벽 전체',
};
const RAIL_Y = 0.9,
  SKIRT = [0.6, 0.58, 0.55],
  TRIM_W = [0.78, 0.77, 0.74];
// their profiles, in metres: [out from the wall, up], the rail's from its middle and the crown's from the top of the wall; a panel's frame: [in from its edge, out]
const TRIM_P = {
  base: [
    [0.016, 0],
    [0.016, 0.078],
    [0.013, 0.089],
    [0.006, 0.1],
    [0, 0.1],
  ],
  rail: [
    [0, -0.032],
    [0.008, -0.032],
    [0.013, -0.018],
    [0.014, -0.008],
    [0.023, 0.003],
    [0.024, 0.012],
    [0.02, 0.02],
    [0.009, 0.024],
    [0.006, 0.032],
    [0, 0.032],
  ],
  crown: [
    [0, -0.09],
    [0.008, -0.09],
    [0.011, -0.078],
    ...[1, 2, 3, 4]
      .map(i => (i * Math.PI) / 8)
      .map(a => [0.011 + 0.055 * (1 - Math.cos(a)), -0.078 + 0.062 * Math.sin(a)]),
    [0.071, -0.016],
    [0.071, 0],
  ],
  frame: [
    [0, 0],
    [0.007, 0.01],
    [0.015, 0.012],
    [0.022, 0.006],
    [0.028, 0],
  ],
  tone: {
    base: [1, 0.96, 0.92, 0.95],
    rail: [0.72, 0.82, 0.86, 0.8, 0.95, 1, 0.97, 0.88, 0.94],
    crown: [0.8, 0.86, 0.84, 0.88, 0.9, 0.9, 0.86, 0.9, 1],
  },
}; // tone: the hollows get a little less light
const trimOf = (t, key) =>
  t !== 'a' ? t || '' : /^(페인트|벽지)?$/.test((surfOf(key, true) || {}).g || '') ? 'b' : '';
const isTrim = t => t === 'a' || Object.keys(TRIMS).includes(t);
const trimLow = t => t === 'r' || t === 'w'; // below its rail the wall takes the colour of the mouldings
const trimRgb = (t, key) => {
  const S = surfOf(key, true);
  return t === 'b' ? SKIRT : t === 'f' && S && !S.m && !S.tex ? S.rgb : TRIM_W;
}; // the colour they come in
const roomTrim = (rm, i) => trimOf((rm.trims || {})[i] ?? rm.trim ?? 'a', (rm.fins || {})[i] || rm.fin);
// what one side of a wall takes, between lo and hi: runs [x0, x1] and rectangles [x0, x1, y0, y1], clear of the openings and their frames
function trimPlan({ lo, hi, H, holes, style }) {
  const out = { base: [], rail: [], crown: [], frame: [], field: [] };
  if (!style || hi - lo < 0.02) return out;
  const R = holes.map(h => ({ u: h.u, half: h.half + h.cas, y0: h.y0 > 0.02 ? h.y0 - h.cas : 0, y1: h.y1 + h.cas }));
  const free = (y0, y1) =>
      R.reduce(
        (S, h) =>
          h.y0 > y1 - 0.001 || h.y1 < y0 + 0.001
            ? S
            : S.flatMap(([a, b]) =>
                [
                  [a, Math.min(b, h.u - h.half)],
                  [Math.max(a, h.u + h.half), b],
                ].filter(([p, q]) => q - p > 0.015),
              ),
        [[lo, hi]],
      ),
    hip = 'rwf'.includes(style) && H > 1.3;
  if (H > 0.3) out.base = free(0, 0.1);
  if ('cf'.includes(style) && H > 1.6) out.crown = free(H - 0.09, H);
  if (!hip) return out;
  out.rail = free(RAIL_Y - 0.032, RAIL_Y + 0.032);
  if (trimLow(style))
    out.field = cutRects(lo, hi, RAIL_Y - 0.02, R)
      .map(([a, b, c, d]) => [a, b, Math.max(c, 0.09), d])
      .filter(([, , c, d]) => d - c > 0.02);
  const gap = 0.085,
    put = (z0, z1, w) => {
      for (const [a, b, c, d] of cutRects(lo, hi, H, R)) {
        const y0 = Math.max(z0, c > 0.02 ? c + 0.06 : 0),
          y1 = Math.min(z1, d < H - 0.02 ? d - 0.06 : H);
        if (y1 - y0 < 0.2 || b - a < 0.3) continue;
        const n = Math.max(1, Math.round((b - a - gap) / (w + gap))),
          W = (b - a - gap * (n + 1)) / n;
        for (let i = 0; i < n; i++) {
          const x = a + gap + i * (W + gap);
          out.frame.push([x, x + W, y0, y1]);
        }
      }
    };
  if (style !== 'r') put(0.18, RAIL_Y - 0.1, style === 'w' ? 0.56 : 0.7);
  if (style === 'f') put(RAIL_Y + 0.12, H - 0.21, 0.7);
  return out;
}
const trimHas = (style, kind) =>
  kind === 'base' ? !!style : kind === 'crown' ? 'cf'.includes(style || '-') : 'rwf'.includes(style || '-');
// one side's mouldings as faces, in the frame side.S (x along the wall, z out of it). At an end they are cut to a mitre where the same profile goes on round the corner, else square; m: their finish
function trimFaces(out, side, m) {
  const P = trimPlan(side),
    { S, lo, hi, H } = side,
    wood = m.tex === 'wood',
    d0 = P.field.length ? (wood && side.style === 'r' ? 0.012 : 0.006) : 0,
    tone = {},
    dim = k => (k >= 1 ? m : tone[k] || (tone[k] = { ...m, rgb: m.rgb.map(v => v * k) }));
  const mit = kind => [0, 1].map(e => (trimHas(side.n[e], kind) ? side.m[e] : 0)),
    face = (p, n, t, k = 1) => out.push({ p: p.map(v => fp3(S, ...v)), n: norm(fv3(S, ...n)), tc: t, m: dim(k) });
  const sweep = (kind, y, [x0, x1]) => {
    const prof = TRIM_P[kind],
      M = mit(kind),
      a = x0 === lo ? M[0] : 0,
      b = x1 === hi ? M[1] : 0;
    let l = 0;
    for (let i = 0; i < prof.length - 1; i++) {
      const [d, u] = prof[i],
        [e, v] = prof[i + 1],
        k = Math.hypot(e - d, v - u);
      if (k < 1e-5) continue;
      face(
        [
          [x0 - a * d, y + u, d],
          [x1 + b * d, y + u, d],
          [x1 + b * e, y + v, e],
          [x0 - a * e, y + v, e],
        ],
        [0, d - e, v - u],
        [
          [x0, l],
          [x1, l],
          [x1, l + k],
          [x0, l + k],
        ],
        TRIM_P.tone[kind][i] || 1,
      );
      l += k;
    }
    for (const [x, q, g] of [
      [x0, a, -1],
      [x1, b, 1],
    ])
      face([[x, y, 0], ...prof.map(([d, u]) => [x + g * q * d, y + u, d])], [g, 0, -q], [[0, 0], ...prof]);
  };
  for (const r of P.base) sweep('base', 0, r);
  for (const r of P.rail) sweep('rail', RAIL_Y, r);
  for (const r of P.crown) sweep('crown', H, r);
  const F0 = mit('rail');
  for (const [x0, x1, y0, y1] of P.field) {
    const a = x0 - (x0 === lo ? F0[0] * d0 : 0),
      b = x1 + (x1 === hi ? F0[1] * d0 : 0),
      n = !wood ? 1 : Math.max(1, Math.round((b - a) / (side.style === 'r' ? 0.12 : 0.6)));
    for (let i = 0; i < n; i++) mBox(out, S, a + ((b - a) * i) / n, y0, 0, a + ((b - a) * (i + 1)) / n, y1, d0, m);
  } // in wood: boards
  for (const [x0, x1, y0, y1] of P.frame)
    for (let i = 0; i < 4; i++) {
      const [s, h] = TRIM_P.frame[i],
        [t, g] = TRIM_P.frame[i + 1],
        z = d0 + h,
        w = d0 + g,
        c = h - g,
        k = t - s,
        q = [0.86, 0.97, 0.92, 0.84][i];
      face(
        [
          [x0 + s, y0 + s, z],
          [x1 - s, y0 + s, z],
          [x1 - t, y0 + t, w],
          [x0 + t, y0 + t, w],
        ],
        [0, c, k],
        [
          [x0, s],
          [x1, s],
          [x1, t],
          [x0, t],
        ],
        q,
      );
      face(
        [
          [x0 + s, y1 - s, z],
          [x1 - s, y1 - s, z],
          [x1 - t, y1 - t, w],
          [x0 + t, y1 - t, w],
        ],
        [0, -c, k],
        [
          [x0, s],
          [x1, s],
          [x1, t],
          [x0, t],
        ],
        q,
      );
      face(
        [
          [x0 + s, y0 + s, z],
          [x0 + s, y1 - s, z],
          [x0 + t, y1 - t, w],
          [x0 + t, y0 + t, w],
        ],
        [c, 0, k],
        [
          [y0, s],
          [y1, s],
          [y1, t],
          [y0, t],
        ],
        q,
      );
      face(
        [
          [x1 - s, y0 + s, z],
          [x1 - s, y1 - s, z],
          [x1 - t, y1 - t, w],
          [x1 - t, y0 + t, w],
        ],
        [-c, 0, k],
        [
          [y0, s],
          [y1, s],
          [y1, t],
          [y0, t],
        ],
        q,
      );
    }
}
const trimMat = (style, key, tmat) => (tmat ? paintOf(tmat, { rgb: TRIM_W }) : { rgb: trimRgb(style, key) });
// the sides of a drawn wall that carry any: { S: frame, style, key: the wall's finish there, lo, hi, holes, m: how its ends go on, n: the mouldings they meet }, its open ends too. F: the wall's own frame
function trimSides(o, F) {
  const sideOf = (w, f) => trimOf(f ? w.trimB : w.trim, (f && w.finB) || w.fin || 'white'),
    A = sideOf(o, 0),
    B = sideOf(o, 1);
  if (!A && !B) return [];
  const dm = propDims(o),
    W = dm.w / 2,
    D = dm.d / 2,
    H = dm.h,
    K = wallCut(o),
    holes = wallHoles(o),
    neg = v => mul3(v, -1),
    key = f => (f && o.finB) || o.fin || 'white',
    out = [],
    one = q => {
      if (q.style) out.push({ H, holes: [], ...q });
    };
  const met = (e, f) => (K.open[e] ? A || B : K.by[e][f] ? sideOf(...K.by[e][f]) : '');
  one({
    S: frm(fp3(F, 0, 0, D), F.r, F.u, F.f),
    style: A,
    key: key(0),
    lo: K.x[0][0],
    hi: K.x[1][0],
    m: [K.m[0][0], K.m[1][0]],
    n: [met(0, 0), met(1, 0)],
    holes,
    s: 0,
  });
  one({
    S: frm(fp3(F, 0, 0, -D), neg(F.r), F.u, neg(F.f)),
    style: B,
    key: key(1),
    lo: -K.x[1][1],
    hi: -K.x[0][1],
    m: [K.m[1][1], K.m[0][1]],
    n: [met(1, 1), met(0, 1)],
    holes: holes.map(h => ({ ...h, u: -h.u })),
    s: 1,
  });
  const end = { style: A || B, key: key(A ? 0 : 1), lo: -D, hi: D, m: [1, 1], s: 2 };
  if (K.open[1]) one({ ...end, S: frm(fp3(F, W, 0, 0), neg(F.f), F.u, F.r), n: [A, B] });
  if (K.open[0]) one({ ...end, S: frm(fp3(F, -W, 0, 0), F.f, F.u, neg(F.r)), n: [B, A] });
  return out;
}
// what most of the walls round a covered space carry on the side that faces it: { trim, tmat }
function trimRound(F, R) {
  const T = new Map();
  for (const p of state.set.props) {
    if (p.type !== 'wall') continue;
    const d = propDims(p),
      c = Math.cos((p.yaw || 0) * DEG),
      s = Math.sin((p.yaw || 0) * DEG);
    for (const g of [1, -1]) {
      const h = g * (d.d / 2 + 0.3),
        i = F.at(p.x + h * s, p.z + h * c);
      if (i < 0 || F.lab[i] !== R.id) continue;
      const k = trimOf(g > 0 ? p.trim : p.trimB, (g < 0 && p.finB) || p.fin || 'white') + '|' + (p.tmat || '');
      T.set(k, (T.get(k) || 0) + d.w);
    }
  }
  const [trim, tmat] = ([...T].sort((p, q) => q[1] - p[1])[0] || ['|'])[0].split('|');
  return { trim, tmat };
}
// one of the room's walls, in its own frame with the room on the +z side
const roomSide = (rm, i, holes, S) => ({
  S,
  style: roomTrim(rm, i),
  key: (rm.fins || {})[i] || rm.fin,
  H: rm.h,
  lo: -rm.side / 2,
  hi: rm.side / 2,
  m: [-1, -1],
  n: [
    [2, 3],
    [3, 2],
    [1, 0],
    [0, 1],
  ][i].map(j => roomTrim(rm, j)),
  holes: holes.map(h => ({ ...h, u: i === 1 || i === 2 ? h.u : -h.u })),
  s: 0,
});
// a flat's timber: a frame behind it, two braces and their sandbags
function flatBack(out, F, w, h, d) {
  const W = w / 2,
    D = d / 2,
    B = (x0, y0, z0, x1, y1, z1, m) => mBox(out, F, x0, y0, z0, x1, y1, z1, m);
  for (const [x0, x1, y0, y1] of [
    [-W, W, 0, 0.06],
    [-W, W, h - 0.06, h],
    [-W, -W + 0.06, 0, h],
    [W - 0.06, W, 0, h],
    [-W, W, h / 2 - 0.03, h / 2 + 0.03],
  ])
    B(x0, y0, -D - 0.02, x1, y1, -D, MAT.wood);
  for (const sx of [-0.35, 0.35]) {
    mRod(out, fp3(F, sx, 1.8, -D - 0.02), fp3(F, sx, 0.05, -D - 1.05), 0.035, MAT.wood);
    B(sx - 0.14, 0, -D - 1.25, sx + 0.14, 0.13, -D - 0.95, { rgb: [0.32, 0.29, 0.2] });
  }
}
// polygons of a shape → faces for the flat pictures, one colour to each surface
const polyFaces = (out, F, polys, ms) => {
  for (const q of polys)
    out.push({
      p: q.p.map(v => fp3(F, v[0], v[1], v[2])),
      n: norm(fv3(F, ...q.n)),
      ...(q.vn ? { vn: q.vn.map(v => norm(fv3(F, ...v))) } : {}),
      m: ms[q.s] || ms[0],
    });
};
const lone = id => /^(thumb|tri)_/.test(String(id || '')); // a piece drawn by itself, not in the set
// a drawn shape, a flat, a door or a window: its plain surfaces as polygons with the finish of each (keys[s]), and its made parts as faces in frame F
function setParts(o, F) {
  const d = PROPS[o.type],
    dm = propDims(o),
    faces = [],
    W = dm.w / 2,
    D = dm.d / 2;
  if (o.type === 'rail') {
    railFaces(faces, F, o, { rgb: bmatOf(o).rgb, gloss: 1 });
    return { polys: [], keys: [], faces };
  }
  if (d.free) {
    const wall = o.type === 'wall',
      a = wall ? o.fin || 'white' : o.mat || MAT0[o.type] || 'white';
    if (wall && !lone(o.id)) for (const q of trimSides(o, F)) trimFaces(faces, q, trimMat(q.style, q.key, o.tmat));
    return { polys: solidOf(o), keys: [a, (wall ? o.finB : o.type === 'roof' && 'white') || a], wall, faces };
  }
  const a = o.fin || 'white',
    H = lone(o.id) ? null : hostOf(o);
  if (o.type === 'flat') {
    flatBack(faces, F, dm.w, dm.h, dm.d);
    return { polys: polyBox(-W, 0, -D, W, dm.h, D), keys: [a, a], wall: 1, faces };
  }
  if (lone(o.id)) {
    const H1 = { t: 0.1, z: 0 },
      q = holeOf(o),
      k = OPENINGS[o.type].k,
      polys = [];
    openFaces(faces, F, o, H1); // nothing fills a plain hole or an arch: its picture shows a bit of the wall
    if (k === 'hole' || k === 'arch') {
      for (const [x0, x1, y0, y1] of cutRects(-q.w / 2 - 0.3, q.w / 2 + 0.3, q.y + q.h + 0.3, [
        { u: 0, half: q.w / 2, y0: q.y, y1: q.y + q.h },
      ]))
        polys.push(...polyBox(x0, y0, -0.05, x1, y1, 0.05));
      polys.push(...cornerPolys(o, H1));
    }
    return { polys, keys: [a, a], wall: 1, faces };
  }
  const G = H || { t: dm.d, z: 0 },
    polys = cornerPolys(o, G);
  if (!H) {
    const q = holeOf(o);
    for (const [x0, x1, y0, y1] of cutRects(-W, W, dm.h, [{ u: 0, half: q.w / 2, y0: q.y, y1: q.y + q.h }]))
      polys.push(...polyBox(x0, y0, -D, x1, y1, D));
    flatBack(faces, F, dm.w, dm.h, dm.d);
  }
  openFaces(faces, F, o, G);
  return { polys, keys: H ? hostFins(o, H) : [a, a], wall: 1, faces };
}
const keyRgb = (k, wall) => (surfOf(k, wall) || (wall ? FINISH.white : BMATS.white)).rgb;
// the same as faces, one flat colour to a surface: what propFaces hands on for these pieces
function setFaces(out, F, o) {
  const P = setParts(o, F);
  polyFaces(
    out,
    F,
    P.polys,
    P.keys.map(k => ({ rgb: keyRgb(k, P.wall) })),
  );
  for (const f of P.faces) out.push(f);
}
// the finishes on the front and the back of an opening: those of the wall it is set in
function hostFins(o, H) {
  if (H.w) {
    const f = Math.cos(((o.yaw || 0) - (H.w.yaw || 0)) * DEG) > 0,
      a = H.w.fin || 'white',
      b = H.w.finB || a;
    return f ? [a, b] : [b, a];
  }
  const rm = roomInfo(),
    k = (rm.fins || {})[H.wi] || rm.fin;
  return [k, k];
}

/* ---------- where a piece may stand: on the floor, on a platform, on other furniture, on a wall or under the ceiling ---------- */
const GRID = 0.05; // metres; the edges of walls and neighbours pull before it does
let placing = null; // { o: the piece in hand, src: the id it comes from when it is only being moved, riders: what goes with it, why: what is wrong with its spot, lines: what it lined up with }
const placingAway = id =>
  !!placing && (placing.src === id || (!!placing.src && (placing.riders || []).some(r => r.id === id)));
const landOf = t => (WALLED[t] ? 'open' : PROPS[t].on || (PROPS[t].top ? 'top' : 'floor'));
const LIES = t => t === 'rug' || !!PROPS[t].flat; // rugs, floors and road markings: things stand on them
// the ray through a point of the picture, and one straight down on a spot of the plan
const rayAt = (p, V) => {
  const D = norm(add(add(V.f, V.r, (p.x - V.W / 2) / V.fp), V.u, -(p.y - V.cy) / V.fp));
  return { P: V.P, D, V, m: p };
};
const downAt = g => ({ P: { x: g.x, y: 60, z: g.z }, D: { x: 0, y: -1, z: 0 } });
const along = (R, t) => ({ x: R.P.x + R.D.x * t, y: R.P.y + R.D.y * t, z: R.P.z + R.D.z * t });
const planeAt = (R, y) => {
  if (Math.abs(R.D.y) < 1e-4) return null;
  const t = (y - R.P.y) / R.D.y;
  return t > 0 && t < 400 ? { ...along(R, t), t } : null;
};
const steep = R => R.D.y < -0.985; // looking down on the plan: no wall faces the eye
// about 14 px at that distance, in metres
const tolAt = (R, t) => (R.V ? clamp((14 / R.V.fp) * t * Math.abs(dot(R.D, R.V.f)), 0.03, 0.35) : 0.12);
// every face something can be hung on or set into: the middle of its foot, the way it looks (n), its own right (r)
function wallFaces() {
  const out = [],
    rm = roomInfo(),
    put = (x, z, n, half, y0, h, of, extra) => out.push({ x, z, n, r: { x: n.z, z: -n.x }, half, y0, h, of, ...extra });
  if (rm)
    [
      [0, rm.z1, 0, -1],
      [0, rm.z0, 0, 1],
      [rm.x1, 0, -1, 0],
      [rm.x0, 0, 1, 0],
    ].forEach(([x, z, nx, nz], i) => put(x, z, { x: nx, z: nz }, rm.side / 2, 0, rm.h, 'w' + i, { wi: i }));
  for (const w of state.set.props) {
    if ((w.type !== 'wall' && w.type !== 'flat') || placingAway(w.id)) continue;
    const dm = propDims(w),
      a = (w.yaw || 0) * DEG,
      f = { x: Math.sin(a), z: Math.cos(a) };
    for (const s of [1, -1])
      put(
        w.x + (f.x * s * dm.d) / 2,
        w.z + (f.z * s * dm.d) / 2,
        { x: f.x * s, z: f.z * s },
        dm.w / 2,
        yOf(w),
        dm.h,
        w.id,
        { w },
      );
  }
  return out;
}
const uvOf = (W, x, z) => ({ u: (x - W.x) * W.r.x + (z - W.z) * W.r.z, v: (x - W.x) * W.n.x + (z - W.z) * W.n.z }),
  onWall = (W, u, v = 0) => ({ x: W.x + W.r.x * u + W.n.x * v, z: W.z + W.r.z * u + W.n.z * v });
// the wall face the ray meets first (a room's wall is looked through from behind, a drawn one while the 3D view leaves it out)
function wallHit(R, ok = () => true) {
  let best = null;
  if (steep(R)) return null;
  const cut = R.V ? (R.V.cut || cutsOf(R.V)).ids : {};
  for (const W of wallFaces()) {
    if (!ok(W) || (W.w && cut[W.w.id])) continue;
    const den = R.D.x * W.n.x + R.D.z * W.n.z;
    if (den > -0.02) continue;
    const t = ((W.x - R.P.x) * W.n.x + (W.z - R.P.z) * W.n.z) / den;
    if (!(t > 0.05) || (best && best.t < t)) continue;
    const q = along(R, t),
      { u } = uvOf(W, q.x, q.z);
    if (Math.abs(u) > W.half || q.y < W.y0 - 0.02 || q.y > W.y0 + W.h) continue;
    best = { W, t, u, y: q.y };
  }
  return best;
}
// the door or the window in a wall's face that takes in a spot u along it (and y above its foot)
const holeAt = (W, u, y) =>
  openings().find(p => {
    const q = holeOf(p),
      v = uvOf(W, p.x, p.z);
    return (
      Math.abs(v.v) < 0.45 &&
      Math.abs(v.u) < W.half &&
      Math.abs(u - v.u) < q.w / 2 &&
      (y === undefined || (y > q.y && y < q.y + q.h))
    );
  });
const walkIn = p =>
  ['hole', 'arch'].includes(OPENINGS[p.type].k) || (OPENINGS[p.type].sill === undefined && openOf(p) > 0.12); // one sees and walks through it
// the wall nearest to a spot of the plan, no farther than `far`
function wallNear(g, far, ok = () => true) {
  let best = null,
    bd = far;
  for (const W of wallFaces()) {
    if (!ok(W)) continue;
    const { u, v } = uvOf(W, g.x, g.z);
    if (v < (W.w ? -propDims(W.w).d / 2 - 0.001 : -far) || Math.abs(v) >= bd || Math.abs(u) > W.half + 0.3) continue;
    bd = Math.abs(v);
    best = { W, u, v };
  }
  return best;
}
// how high the ceiling is over a spot: the room's, or a drawn one's underside. Infinity under the open sky
function ceilOver(x, z) {
  const rm = roomInfo();
  let h = rm && inRoom({ x, y: 1, z }, rm) ? rm.h : Infinity;
  for (const o of state.set.props)
    if ((o.type === 'ceil' || o.type === 'roof') && yOf(o) > 1.2) {
      const l = toBox({ cx: o.x, cz: o.z, cy: 0, yaw: o.yaw || 0 }, { x, y: 0, z }),
        dm = propDims(o);
      if (Math.abs(l.x) <= dm.w / 2 && Math.abs(l.z) <= dm.d / 2)
        h = Math.min(
          h,
          yOf(o) +
            (o.type === 'ceil' ? 0 : dm.h * (o.form === 'shed' ? 0.5 - l.z / dm.d : 1 - (Math.abs(l.z) * 2) / dm.d)),
        );
    }
  return h;
}
const ceilAt = (x, z) => {
  const h = ceilOver(x, z);
  return h < 1e6 ? h : 2.6;
}; // a piece hung where there is no ceiling hangs from this height
const dropOf = o => o.drop ?? PROPS[o.type].drop ?? 0; // how long the cord of a hanging piece is
// a piece's surface as triangles in its own unscaled frame: the model when it is here, else its flat faces
const triSrc = new Map();
function trisOf(o) {
  const S = propSrc[o.type],
    ready = !!S && S.state === 'ready',
    k = o.type + (ready ? '' : '~');
  if (triSrc.has(k)) return triSrc.get(k);
  const t = [];
  if (ready)
    for (const p of S.parts) {
      const a = p.geo.attributes.position,
        ix = p.geo.index,
        n = ix ? ix.count : a.count;
      for (let i = 0; i < n; i++) {
        const j = ix ? ix.getX(i) : i;
        t.push(a.getX(j), a.getY(j), a.getZ(j));
      }
    }
  else
    for (const f of propFaces({ id: 'tri_' + o.type, type: o.type, x: 0, z: 0, yaw: 0 }))
      for (let i = 1; i < f.p.length - 1; i++) for (const q of [f.p[0], f.p[i], f.p[i + 1]]) t.push(q.x, q.y, q.z);
  const T = new Float32Array(t);
  triSrc.set(k, T);
  return T;
}
// where the ray first meets a piece: how far, and whether that spot is level enough to stand on
function hitPiece(R, o) {
  const b = boxOf(o),
    T0 = rayBoxAt(R, b);
  if (T0 === Infinity) return null;
  const d = PROPS[o.type],
    c = Math.cos((o.yaw || 0) * DEG),
    s = Math.sin((o.yaw || 0) * DEG),
    free = !!d.free,
    k = free ? [1, 1, 1] : [o.sx ?? 1, o.sh ?? 1, o.sd ?? 1];
  if (d.greens || (typeof GREENS !== 'undefined' && GREENS.has(o.type)) || WALLED[o.type]) return { t: T0, up: false };
  const L = v => [(v.x * c - v.z * s) / k[0], v.y / k[1], (v.x * s + v.z * c) / k[2]],
    O = L({ x: R.P.x - o.x, y: R.P.y - yOf(o), z: R.P.z - o.z }),
    D = L(R.D);
  let T;
  if (free && o.type !== 'rail') {
    T = [];
    for (const q of solidOf(o)) for (let i = 1; i < q.p.length - 1; i++) T.push(...q.p[0], ...q.p[i], ...q.p[i + 1]);
  } else if (free) return { t: T0, up: false };
  else T = trisOf(o);
  let best = Infinity,
    up = 0;
  for (let i = 0; i < T.length; i += 9) {
    const e1x = T[i + 3] - T[i],
      e1y = T[i + 4] - T[i + 1],
      e1z = T[i + 5] - T[i + 2],
      e2x = T[i + 6] - T[i],
      e2y = T[i + 7] - T[i + 1],
      e2z = T[i + 8] - T[i + 2],
      px = D[1] * e2z - D[2] * e2y,
      py = D[2] * e2x - D[0] * e2z,
      pz = D[0] * e2y - D[1] * e2x,
      det = e1x * px + e1y * py + e1z * pz;
    if (Math.abs(det) < 1e-12) continue;
    const tx = O[0] - T[i],
      ty = O[1] - T[i + 1],
      tz = O[2] - T[i + 2],
      u = (tx * px + ty * py + tz * pz) / det;
    if (u < 0 || u > 1) continue;
    const qx = ty * e1z - tz * e1y,
      qy = tz * e1x - tx * e1z,
      qz = tx * e1y - ty * e1x,
      v = (D[0] * qx + D[1] * qy + D[2] * qz) / det;
    if (v < 0 || u + v > 1) continue;
    const t = (e2x * qx + e2y * qy + e2z * qz) / det;
    if (t > 0.02 && t < best) {
      best = t;
      const nx = (e1y * e2z - e1z * e2y) / k[0],
        ny = (e1z * e2x - e1x * e2z) / k[1],
        nz = (e1x * e2y - e1y * e2x) / k[2];
      up = Math.abs(ny) / (Math.hypot(nx, ny, nz) || 1);
    }
  }
  return best < Infinity ? { t: best, up: up > 0.6 && R.D.y < 0 } : null;
}
// how far along the ray a box (x, z, y = its foot, w, d, h, yaw) is met
function rayBoxAt(R, b) {
  const c = Math.cos(b.yaw * DEG),
    sn = Math.sin(b.yaw * DEG),
    px = R.P.x - b.x,
    pz = R.P.z - b.z,
    r = R.D,
    O = [px * c - pz * sn, R.P.y - b.y, px * sn + pz * c],
    D = [r.x * c - r.z * sn, r.y, r.x * sn + r.z * c],
    B = [
      [-b.w / 2, b.w / 2],
      [0, b.h],
      [-b.d / 2, b.d / 2],
    ];
  let t0 = 0.05,
    t1 = 1e6;
  for (let i = 0; i < 3; i++) {
    if (Math.abs(D[i]) < 1e-9) {
      if (O[i] < B[i][0] || O[i] > B[i][1]) return Infinity;
      continue;
    }
    let p = (B[i][0] - O[i]) / D[i],
      q = (B[i][1] - O[i]) / D[i];
    if (p > q) [p, q] = [q, p];
    t0 = Math.max(t0, p);
    t1 = Math.min(t1, q);
    if (t0 > t1) return Infinity;
  }
  return t0;
}
// the first thing the ray lands on: { x, y, z, of }. small things stand on anything with a top, the rest on the floor and on platforms. A side that is met counts as the top above it
function landAt(R, small, skip) {
  let best = planeAt(R, 0),
    bt = best ? best.t : Infinity,
    of = null;
  if (best) best = { x: best.x, y: 0, z: best.z };
  for (const o of state.set.props) {
    if (skip(o)) continue;
    const d = PROPS[o.type];
    if (
      o.type === 'ceil' ||
      o.type === 'roof' ||
      d.on === 'ceil' ||
      (LIES(o.type) && !(yOf(o) > 0.02)) ||
      (small ? WALLED[o.type] || (d.wall && o.type !== 'wall' && o.type !== 'flat') : !(d.plat || o.type === 'floor'))
    )
      continue;
    if (rayBoxAt(R, boxOf(o)) >= bt) continue;
    const h = hitPiece(R, o);
    if (!h || h.t >= bt) continue;
    let q = along(R, h.t);
    if (!h.up) {
      const f = norm({ x: R.D.x, y: 0, z: R.D.z }),
        dm = propDims(o),
        g = { x: q.x + f.x * 0.06, z: q.z + f.z * 0.06 };
      if (PROPS[o.type].wall || (typeof GREENS !== 'undefined' && GREENS.has(o.type))) continue;
      const top = topOf(o, g.x, g.z);
      if (top === null || (dm.h > 1.7 && !small) || (R.V && top > R.P.y)) {
        bt = h.t;
        best = { x: q.x - f.x * 0.2, y: 0, z: q.z - f.z * 0.2 };
        of = null;
        continue;
      }
      q = { ...g, y: top };
    } // too tall to reach: at its foot instead
    best = q;
    bt = h.t;
    of = o.id;
  }
  return best && { ...best, of, t: bt };
}
// how high the top of a piece is at a spot (null: nothing of it there)
function topOf(o, x, z) {
  if (PROPS[o.type].plat || o.type === 'floor') return platTop(o, x, z);
  const h = hitPiece(downAt({ x, z }), o);
  return h ? 60 - h.t : null;
}

// how far a piece's box reaches from its middle towards a wall that looks along n. A curtain hangs a little off the wall behind it, clear of a window's frame
const OFF_WALL = 0.03,
  SILL = { flatwin: 0.07, winblind: 0.05, doorslide: 0.095 }; // SILL: how far a window's sill or a sliding door's rail stands out of the wall; a curtain hangs clear of it
function reachOf(o, n) {
  const b = propDims(o),
    a = (o.yaw || 0) * DEG,
    u = Math.abs(n.x * Math.cos(a) - n.z * Math.sin(a)),
    v = Math.abs(n.x * Math.sin(a) + n.z * Math.cos(a));
  return (u * b.w) / 2 + (v * b.d) / 2 + (o.type === 'curtain' && v > 0.99 ? OFF_WALL : 0);
}
/* lining up: walls first, then the edges and middles of what stands beside it, then a 5 cm grid. lines: what it lined up with, for the drawing */
function lineUp(o, g, tol, { grid = GRID, walls = true, near = true, skip = () => false } = {}) {
  const b = propDims(o),
    a = (o.yaw || 0) * DEG,
    r = { x: Math.cos(a), z: -Math.sin(a) },
    f = { x: Math.sin(a), z: Math.cos(a) },
    y = yOf(o),
    lines = [],
    used = [];
  let x = g.x,
    z = g.z;
  const ext = n => reachOf(o, n);
  const pull = (n, d) => {
    if (used.length > 1) return false;
    if (used.length) {
      const m = used[0],
        t = { x: -m.z, z: m.x },
        k = n.x * t.x + n.z * t.z;
      if (Math.abs(k) < 0.25) return false;
      x += (t.x * d) / k;
      z += (t.z * d) / k;
    } else {
      x += n.x * d;
      z += n.z * d;
    }
    used.push(n);
    return true;
  };
  if (walls)
    for (const q of wallFaces()
      .map(W => {
        const { u, v } = uvOf(W, x, z);
        return { W, gap: v - ext(W.n), u };
      })
      .filter(
        ({ W, gap, u }) =>
          Math.abs(gap) < tol &&
          Math.abs(u) < W.half + ext(W.r) - 0.02 &&
          y < W.y0 + W.h &&
          y + b.h > W.y0 &&
          !skip(W.w || {}),
      )
      .sort((p, q) => Math.abs(p.gap) - Math.abs(q.gap)))
      pull(q.W.n, -(uvOf(q.W, x, z).v - ext(q.W.n)));
  if (near) {
    const N = [];
    for (const q of state.set.props) {
      if (
        skip(q) ||
        q.id === o.id ||
        LIES(q.type) ||
        PROPS[q.type].wall ||
        PROPS[q.type].on ||
        Math.abs(yOf(q) - y) > 0.03 ||
        q.type === 'ceil' ||
        q.type === 'roof' ||
        q.type === 'cyc'
      )
        continue;
      const dy = ((((q.yaw || 0) - (o.yaw || 0)) % 90) + 90) % 90;
      if (Math.min(dy, 90 - dy) > 1) continue;
      const e = propDims(q),
        turn = Math.round(((q.yaw || 0) - (o.yaw || 0)) / 90) % 2 !== 0,
        qw = (turn ? e.d : e.w) / 2,
        qd = (turn ? e.w : e.d) / 2,
        dx = q.x - x,
        dz = q.z - z,
        du = dx * r.x + dz * r.z,
        dv = dx * f.x + dz * f.z,
        bw = b.w / 2,
        bd = b.d / 2;
      for (const [n, c, h, hq, off, reach] of [
        [r, du, bw, qw, Math.abs(dv), bd + qd],
        [f, dv, bd, qd, Math.abs(du), bw + qw],
      ]) {
        if (off > reach + 0.8) continue;
        for (const [d, w] of [
          [c, 0],
          [c + hq - h, 0.01],
          [c - hq + h, 0.01],
          ...(off < reach + 0.05
            ? [
                [c - hq - h, 0.02],
                [c + hq + h, 0.02],
              ]
            : []),
        ])
          if (Math.abs(d) < tol) N.push({ n, d, k: Math.abs(d) + w, q });
      }
    }
    N.sort((p, q) => p.k - q.k);
    for (const c of N) {
      if (used.length > 1) break;
      if (used.some(m => Math.abs(m.x * c.n.x + m.z * c.n.z) > 0.9)) continue;
      if (pull(c.n, c.d))
        lines.push([
          { x, z },
          { x: c.q.x, z: c.q.z },
        ]);
    }
  }
  const G = v => Math.round(v / grid) * grid;
  if (!used.length) {
    x = G(x);
    z = G(z);
  } else if (used.length < 2) {
    const m = used[0],
      t = { x: -m.z, z: m.x },
      u = x * t.x + z * t.z,
      d = G(u) - u;
    x += t.x * d;
    z += t.z * d;
  }
  o.x = +x.toFixed(3);
  o.z = +z.toFixed(3);
  return lines;
}
const setY = (o, y, of) => {
  if (y > 0.012) o.y = +y.toFixed(3);
  else delete o.y;
  if (of) o.of = of;
  else delete o.of;
};
// put a piece where the ray lands. Returns what is wrong with that ('' = nothing) and what it lined up with
function landOn(o, R, { skip = () => false, turned = true, first = false, exact = false, hold = false } = {}) {
  // hold: carried on the plan, a door or a picture keeps to the wall that is nearest, however far
  const d = PROPS[o.type],
    dm = propDims(o),
    kind = landOf(o.type),
    G0 = planeAt(R, 0);
  if (kind === 'open') {
    const q = holeOf(o),
      fits = W => W.half * 2 >= q.w - 0.02 && !(W.w && (skip(W.w) || W.w.type === 'flat')),
      win = OPENINGS[o.type].sill !== undefined;
    let h = wallHit(R, fits);
    const aim = h && win ? h.y : null;
    if (!h && G0) h = wallNear(G0, hold ? 90 : exact ? 12 : 0.8, fits);
    if (!h) {
      if (!G0) return { why: '', lines: [] };
      delete o.y;
      delete o.of;
      const G = v => Math.round(v / GRID) * GRID;
      o.x = +G(G0.x).toFixed(3);
      o.z = +G(G0.z).toFixed(3);
      return { why: '', lines: [] };
    }
    const W = h.W,
      lim = Math.max(0, W.half - q.w / 2 - (W.wi === undefined ? 0 : 0.01)),
      tol = exact ? 0 : tolAt(R, h.t || 6),
      lines = [];
    let u = clamp(exact ? h.u : Math.round(h.u / GRID) * GRID, -lim, lim);
    // the middle of the wall, and the middles and edges of what is already in it
    const c = [[0, null]];
    for (const p of openings()) {
      if (p === o || p.id === o.id || skip(p)) continue;
      const v = uvOf(W, p.x, p.z),
        w = holeOf(p).w;
      if (Math.abs(v.v) < 0.45 && Math.abs(v.u) < W.half) c.push([-v.u, p]);
    }
    let bd = tol;
    for (const [v, p] of c) {
      const e = Math.abs(h.u - v);
      if (e < bd && Math.abs(v) <= lim) {
        bd = e;
        u = v;
        if (p) lines.push([onWall(W, v, 0.02), { x: p.x, z: p.z }]);
      }
    }
    if (aim !== null) {
      const s = OPENINGS[o.type].sill,
        at = aim - W.y0 - q.h / 2,
        others = openings()
          .filter(p => p.id !== o.id && OPENINGS[p.type].sill !== undefined && Math.abs(uvOf(W, p.x, p.z).v) < 0.45)
          .map(p => holeOf(p))
          .flatMap(h => [h.y, h.y + h.h - q.h]),
        near = [s, ...others].sort((a, b) => Math.abs(a - at) - Math.abs(b - at))[0],
        v = clamp(
          Math.abs(at - near) < 0.22 ? near : Math.round(at / 0.05) * 0.05,
          0.05,
          Math.max(0.05, W.h - q.h - 0.1),
        );
      if (Math.abs(v - s) < 0.001) delete o.sill;
      else o.sill = +v.toFixed(3);
    }
    const P = W.w ? onWall({ ...W, x: W.w.x, z: W.w.z }, u) : onWall(W, u, dm.d / 2);
    o.x = +P.x.toFixed(3);
    o.z = +P.z.toFixed(3);
    o.yaw = +((((Math.atan2(W.n.x, W.n.z) / DEG + (o.back ? 180 : 0)) % 360) + 360) % 360).toFixed(2);
    delete o.of;
    if (W.w && yOf(W.w)) o.y = yOf(W.w);
    else delete o.y;
    return { why: '', lines };
  }
  if (kind === 'wall') {
    let h = wallHit(R, W => !skip(W.w || {})),
      y = null;
    if (h) y = h.y - dm.h / 2;
    else if (G0) h = wallNear(G0, hold ? 90 : exact ? 12 : 2.5, W => !skip(W.w || {}));
    if (!h) {
      if (G0) {
        o.x = +G0.x.toFixed(2);
        o.z = +G0.z.toFixed(2);
      }
      o.y = o.y ?? d.hy ?? 1.2;
      delete o.of;
      return { why: '벽에 거는 물건이에요', lines: [] };
    }
    const W = h.W,
      lim = Math.max(0, W.half - dm.w / 2),
      tol = exact ? 0 : tolAt(R, h.t || 6),
      lines = [],
      top = Math.max(0, W.h - dm.h),
      base = y === null ? (o.y ?? d.hy ?? 1.2) - W.y0 : y - W.y0;
    let u = clamp(Math.round(h.u / 0.01) * 0.01, -lim, lim),
      v = clamp(Math.round(base / 0.01) * 0.01, 0, top),
      eu = tol,
      ev = tol;
    const on = state.set.props
      .filter(
        p =>
          p.id !== o.id &&
          !skip(p) &&
          PROPS[p.type].on === 'wall' &&
          Math.abs(uvOf(W, p.x, p.z).v) < 0.4 &&
          Math.abs(uvOf(W, p.x, p.z).u) < W.half,
      )
      .map(p => ({ p, u: uvOf(W, p.x, p.z).u, e: propDims(p), y: yOf(p) - W.y0 }));
    for (const [c, p] of [
      [0],
      ...on.flatMap(q => [
        [q.u, q.p],
        [q.u + (q.e.w + dm.w) / 2, null],
        [q.u - (q.e.w + dm.w) / 2, null],
      ]),
    ]) {
      const e = Math.abs(h.u - c);
      if (e < eu && Math.abs(c) <= lim) {
        eu = e;
        u = c;
        if (p) lines.push([onWall(W, c, 0.03), { x: p.x, z: p.z }]);
      }
    }
    if (y !== null)
      for (const c of [d.hy ?? 1.2, ...on.flatMap(q => [q.y + (q.e.h - dm.h) / 2, q.y, q.y + q.e.h - dm.h])]) {
        const e = Math.abs(base - c);
        if (e < ev && c >= 0 && c <= top) {
          ev = e;
          v = c;
        }
      }
    const P = onWall(W, u, dm.d / 2 + 0.002);
    Object.assign(o, {
      x: +P.x.toFixed(3),
      z: +P.z.toFixed(3),
      yaw: +((Math.atan2(W.n.x, W.n.z) / DEG + 360) % 360).toFixed(2),
      of: W.of,
    });
    o.y = +(W.y0 + v).toFixed(3);
    return { why: '', lines };
  }
  if (kind === 'ceil') {
    let h = ceilAt(o.x, o.z) - dropOf(o) - dm.h / 2,
      q = planeAt(R, Math.max(0.5, h));
    if (q && !steep(R)) {
      h = ceilAt(q.x, q.z) - dropOf(o) - dm.h / 2;
      q = planeAt(R, Math.max(0.5, h));
    } else if (!q) q = G0;
    if (!q) return { why: '', lines: [] };
    delete o.y;
    const lines = lineUp(o, q, tolAt(R, q.t || 6), { walls: false, near: false }),
      tol = 0.12;
    for (const p of state.set.props)
      if (PROPS[p.type].on === 'ceil' && p.id !== o.id && !skip(p)) {
        if (Math.abs(p.x - o.x) < tol) {
          o.x = p.x;
          lines.push([
            { x: o.x, z: o.z },
            { x: p.x, z: p.z },
          ]);
        }
        if (Math.abs(p.z - o.z) < tol) {
          o.z = p.z;
          lines.push([
            { x: o.x, z: o.z },
            { x: p.x, z: p.z },
          ]);
        }
      }
    hangUp(o);
    delete o.of;
    return { why: '', lines };
  }
  let q = landAt(R, kind === 'top', skip);
  const drape = o.type === 'curtain',
    at = R.V && !d.free && !d.wall && !LIES(o.type) ? wallHit(R, W => !skip(W.w || {})) : null,
    gate = at && holeAt(at.W, at.u, at.y - at.W.y0);
  // a wall that is pointed at is met before what lies behind it: the piece stands at its foot. Through an open door one points at the floor beyond
  if (at && (!q || at.t < q.t) && (drape || !gate || !walkIn(gate))) {
    const W = at.W;
    if (first && !turned && d.back) o.yaw = +((Math.atan2(W.n.x, W.n.z) / DEG + 360) % 360).toFixed(2);
    q = { ...onWall(W, at.u, reachOf(o, W.n)), y: W.y0, of: null, t: at.t };
  }
  if (!q) return { why: '', lines: [] };
  const host = q.of && findPiece(q.of),
    tol = tolAt(R, q.t);
  if (first && !turned && d.back) {
    const W = wallNear(q, dm.d / 2 + 0.6);
    if (W) o.yaw = +((Math.atan2(W.W.n.x, W.W.n.z) / DEG + 360) % 360).toFixed(2);
  } // a new piece with a back turns it to the wall it comes near
  if (kind === 'top' && host && !PROPS[host.type].plat) {
    setY(o, q.y, q.of);
    o.x = +q.x.toFixed(2);
    o.z = +q.z.toFixed(2);
    const t = topOf(host, o.x, o.z);
    if (t !== null && Math.abs(t - q.y) < 0.2) setY(o, t, q.of);
    return { why: '', lines: [] };
  }
  setY(o, q.y, q.of);
  const lines = lineUp(o, q, tol, { skip });
  if (host || q.y) {
    const y = floorAt(o.x, o.z, q.y, o.id),
      on = state.set.props.find(
        p => !skip(p) && p.id !== o.id && (PROPS[p.type].plat || p.type === 'floor') && platTop(p, o.x, o.z) === y,
      );
    setY(o, y, y > 0.012 && on ? on.id : null);
  }
  if (drape) drapeAt(o, q, lines);
  return { why: '', lines };
}
// a curtain close to a wall goes to the middle of the door or the window that is pointed at, and stays between the walls beside it
function drapeAt(o, q, lines) {
  const dm = propDims(o),
    a = (o.yaw || 0) * DEG,
    W = wallFaces().find(W => {
      const { u, v } = uvOf(W, o.x, o.z);
      return (
        Math.abs(Math.sin(a) * W.n.x + Math.cos(a) * W.n.z) > 0.99 &&
        Math.abs(v - dm.d / 2 - OFF_WALL) < 0.012 &&
        Math.abs(u) < W.half + dm.w / 2 &&
        Math.abs(yOf(o) - W.y0) < 0.3
      );
    });
  if (!W) return;
  const hit = uvOf(W, q.x, q.z).u,
    p = holeAt(W, hit),
    c = p ? uvOf(W, p.x, p.z).u : uvOf(W, o.x, o.z).u;
  let lo = -W.half,
    hi = W.half;
  if (p) lines.push([onWall(W, c, 0.02), { x: p.x, z: p.z }]);
  for (const S of wallFaces()) {
    const k = S.n.x * W.r.x + S.n.z * W.r.z,
      g = uvOf(W, S.x, S.z).u;
    if (Math.abs(k) < 0.99 || Math.abs(uvOf(S, o.x, o.z).u) > S.half) continue;
    if (k < 0 && g > c) hi = Math.min(hi, g);
    if (k > 0 && g < c) lo = Math.max(lo, g);
  }
  const u = hi - lo < dm.w ? (lo + hi) / 2 : clamp(c, lo + dm.w / 2, hi - dm.w / 2),
    P = onWall(W, u, dm.d / 2 + Math.max(OFF_WALL, p && SILL[p.type] ? SILL[p.type] + 0.01 : 0));
  o.x = +P.x.toFixed(3);
  o.z = +P.z.toFixed(3);
}
// the drawn wall a curtain hangs at: it is close behind it
const drapesOn = (o, w) => {
  const a = wallAxis(w),
    dx = o.x - w.x,
    dz = o.z - w.z,
    e = propDims(w),
    t = Math.abs(((((o.yaw || 0) - (w.yaw || 0)) % 180) + 180) % 180);
  return (
    Math.min(t, 180 - t) < 3 &&
    Math.abs(Math.abs(dx * a.z - dz * a.x) - (e.d + propDims(o).d) / 2 - 0.04) < 0.07 &&
    Math.abs(dx * a.x + dz * a.z) < e.w / 2 &&
    Math.abs(yOf(o) - yOf(w)) < 0.3
  );
};
// a hanging piece hangs from whatever ceiling is over it
function hangUp(o) {
  const h = ceilAt(o.x, o.z) - dropOf(o) - propDims(o).h;
  o.y = +Math.max(0.05, h).toFixed(3);
}
const hangAll = () =>
  state.set.props.forEach(p => {
    if (PROPS[p.type].on === 'ceil') hangUp(p);
  });
const findPiece = id => state.set.props.find(p => p.id === id) || null;

// the sliders for a door's or a window's hole
function openRows(o) {
  const d = OPENINGS[o.type],
    q = holeOf(o),
    M = v => fmt(v, 2) + 'm',
    win = d.sill !== undefined,
    w = win ? 'ww' : 'dw',
    h = win ? 'wh' : 'dh',
    name = win ? '창' : '문';
  return (
    rangeRow(w, name + ' 너비', win ? 0.4 : 0.6, win ? 6 : 5, 0.05, q.w, M(q.w)) +
    rangeRow(h, name + ' 높이', win ? 0.3 : 1.6, win ? 3 : 3.4, 0.05, q.h, M(q.h)) +
    (win ? rangeRow('sill', '창턱 높이', 0, 2, 0.05, q.y, M(q.y)) : '') +
    (d.open === undefined
      ? ''
      : rangeRow(
          'open',
          d.k === 'blind' ? '날개 각도' : '열림',
          0,
          100,
          5,
          Math.round(openOf(o) * 100),
          Math.round(openOf(o) * 100) + '%',
        )) +
    (d.k === 'slide' || (['door', 'steel', 'glass'].includes(d.k) && d.n !== 2)
      ? '<div class="row"><button class="btn sm" data-flip="1">여는 쪽 바꾸기</button></div>'
      : '')
  );
}

/* ---------- what is in the way ---------- */
const footprint = o => cornersOf(boxOf(o)),
  wallFlush = o => {
    const b = boxOf(o);
    return cornersOf(WALLED[o.type] && OPENINGS[o.type].sill !== undefined && hostOf(o) ? { ...b, d: b.d - 0.04 } : b);
  }; // wallFlush: a window without its frame, so that a wardrobe may stand right against the wall below or before it
function cornersOf(b) {
  const c = Math.cos(b.yaw * DEG),
    sn = Math.sin(b.yaw * DEG),
    hw = b.w / 2,
    hd = b.d / 2;
  return [
    [-hw, -hd],
    [hw, -hd],
    [hw, hd],
    [-hw, hd],
  ].map(([x, z]) => ({ x: b.x + x * c + z * sn, z: b.z - x * sn + z * c }));
}
// separating-axis test on two footprints; touching edges are allowed
function overlap(A, B) {
  for (const P of [A, B])
    for (let i = 0; i < 4; i++) {
      const a = P[i],
        b = P[(i + 1) % 4],
        nx = a.z - b.z,
        nz = b.x - a.x,
        L = Math.hypot(nx, nz) || 1;
      let a0 = 1e9,
        a1 = -1e9,
        b0 = 1e9,
        b1 = -1e9;
      for (const q of A) {
        const v = (q.x * nx + q.z * nz) / L;
        a0 = Math.min(a0, v);
        a1 = Math.max(a1, v);
      }
      for (const q of B) {
        const v = (q.x * nx + q.z * nz) / L;
        b0 = Math.min(b0, v);
        b1 = Math.max(b1, v);
      }
      if (a1 - 0.01 <= b0 || b1 - 0.01 <= a0) return false;
    }
  return true;
}
const pairs = (a, b, A, B) => (A.has(a) && B.has(b)) || (A.has(b) && B.has(a));
function placeCheck(o, except) {
  const rm = roomInfo(),
    d = PROPS[o.type],
    fp = wallFlush(o),
    out = q => q.x < rm.x0 - 0.01 || q.x > rm.x1 + 0.01 || q.z < rm.z0 - 0.01 || q.z > rm.z1 + 0.01;
  if (
    rm &&
    !(WALLED[o.type] && hostOf(o)) &&
    fp.some(out) &&
    !(
      o.type === 'cyc' &&
      !footprint({ ...o, sx: Math.max(0.2, propDims(o).w - 0.1), sd: Math.max(0.2, propDims(o).d - 0.1) }).some(out)
    )
  )
    return '방 밖으로 나가요';
  if (LIES(o.type) || d.free) return ''; // shapes may run into each other and into the furniture, like lines on a drawing
  const b = boxOf(o),
    gone = p =>
      (except instanceof Set ? except.has(p.id) : p.id === except) ||
      p.id === o.id ||
      p.id === o.of ||
      p.of === o.id ||
      placingAway(p.id);
  for (const q of state.set.props) {
    const e = PROPS[q.type];
    if (
      gone(q) ||
      LIES(q.type) ||
      q.type === 'ceil' ||
      q.type === 'roof' ||
      q.type === 'cyc' ||
      (d.wall && e.wall) ||
      (q.type === 'wall' && d.on) ||
      (WALLED[q.type] ? o : WALLED[o.type] ? q : {}).type === 'curtain'
    )
      continue; // a curtain is there to hang before a window
    if (d.top && !e.top && !e.on && !e.free && !e.wall) continue;
    if (e.top && !d.top && q.of) continue; // a small thing may stand anywhere on, in or under the larger one
    const c = boxOf(q);
    if (b.y + b.h <= c.y + 0.012 || c.y + c.h <= b.y + 0.012 || pairs(o.type, q.type, SEATS, TABLES)) continue;
    if (
      q.type === 'wall'
        ? pieceBoxes(q).some(
            p => b.y + b.h > p.cy - p.hy + 0.012 && b.y < p.cy + p.hy - 0.012 && overlap(fp, boxFoot(p)),
          )
        : overlap(fp, wallFlush(q))
    )
      return `${josa(e.name, '과', '와')} 겹쳐요`;
  }
  return '';
}
const boxFoot = b =>
  [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].map(([x, z]) => {
    const p = fromBox(b, { x: x * b.hx, y: 0, z: z * b.hz });
    return { x: p.x, z: p.z };
  });

/* ---------- what goes with a piece ---------- */
// everything that stands on it, hangs on it or is set into it, and what stands on that
function ridersOf(id) {
  const out = [],
    seen = new Set([id]),
    walk = i => {
      const w = findPiece(i);
      for (const p of state.set.props)
        if (
          !seen.has(p.id) &&
          (p.of === i ||
            (w &&
              w.type === 'wall' &&
              (WALLED[p.type] ? inWall(p, w) : p.type === 'curtain' && !p.of && drapesOn(p, w))))
        ) {
          seen.add(p.id);
          out.push(p);
          walk(p.id);
        }
    };
  walk(id);
  return out;
}
// the same riders after their piece went from a to b (turned, moved, raised)
function carried(p, a, b) {
  const t = ((b.yaw || 0) - (a.yaw || 0)) * DEG,
    c = Math.cos(t),
    s = Math.sin(t),
    dx = p.x - a.x,
    dz = p.z - a.z,
    q = { ...p, x: +(b.x + dx * c + dz * s).toFixed(3), z: +(b.z - dx * s + dz * c).toFixed(3) };
  if (t) q.yaw = +(((((p.yaw || 0) + (b.yaw || 0) - (a.yaw || 0)) % 360) + 360) % 360).toFixed(2);
  const y = yOf(p) + yOf(b) - yOf(a);
  if (y > 0.012) q.y = +y.toFixed(3);
  else delete q.y;
  return q;
}
const spotOf = o => ({ x: o.x, z: o.z, yaw: o.yaw || 0, y: yOf(o) });
const putAs = (p, q) => {
  for (const k of ['x', 'z', 'yaw', 'y', 'of', 'sill'])
    if (q[k] === undefined) delete p[k];
    else p[k] = q[k];
};
// take a piece out. What stood on it comes down to whatever is under it; what was in or on a wall goes with the wall
function removePiece(id) {
  const L = state.set.props,
    o = findPiece(id);
  if (!o) return 0;
  const R = ridersOf(id),
    wall = PROPS[o.type].wall,
    gone = wall ? R : R.filter(p => PROPS[p.type].on === 'wall' && p.of === id);
  unseat(o);
  for (const p of [o, ...gone]) {
    const i = L.indexOf(p);
    if (i >= 0) L.splice(i, 1);
  }
  for (const p of R) if (!gone.includes(p) && p.of === id) settle(p);
  return gone.length;
}
// down (or up) to what is under it now
function settle(p) {
  const top = landOf(p.type) === 'top',
    q = landAt(
      { P: { x: p.x, y: yOf(p) + 0.05, z: p.z }, D: { x: 0, y: -1, z: 0 } },
      top,
      w => w.id === p.id || w.of === p.id,
    );
  const a = spotOf(p),
    R = ridersOf(p.id);
  setY(p, q ? q.y : 0, q && q.y > 0.012 ? q.of : null);
  for (const r of R) putAs(r, carried(r, a, spotOf(p)));
}
// a piece put on another whose model is still on its way stands at the height of a plain box: it comes down as soon as the real shape is there
const onGuess = new Set();
function guessed(o) {
  const h = o.of && findPiece(o.of),
    S = h && propSrc[h.type];
  if (h && PROP_GLB.has(h.type) && !(S && S.state === 'ready')) onGuess.add(o.id);
  else onGuess.delete(o.id);
}
function modelCame(type) {
  let n = 0;
  for (const id of [...onGuess]) {
    const p = findPiece(id),
      h = p && p.of && findPiece(p.of);
    if (h && h.type !== type) continue;
    onGuess.delete(id);
    if (h) {
      settle(p);
      n++;
    }
  }
  if (n) save();
}
// a piece changed its size: what stands on it keeps its place in proportion
function reseat(o, was) {
  const d0 = PROPS[o.type],
    P =
      d0.free || !d0.w
        ? []
        : sittersOf({ ...o, sx: was.w / d0.w, sd: was.d / d0.d, sh: was.h / d0.h }).map(v => ({ ...v, o })),
    a = was,
    b = propDims(o),
    c = Math.cos((o.yaw || 0) * DEG),
    s = Math.sin((o.yaw || 0) * DEG);
  for (const p of state.set.props) {
    if (p.of !== o.id) continue;
    const dx = p.x - o.x,
      dz = p.z - o.z,
      lx = ((dx * c - dz * s) * b.w) / a.w,
      lz = ((dx * s + dz * c) * b.d) / a.d,
      q = spotOf(p),
      n = { x: +(o.x + lx * c + lz * s).toFixed(3), z: +(o.z - lx * s + lz * c).toFixed(3) },
      on = PROPS[p.type].on === 'wall',
      y = on ? yOf(p) : (topOf(o, n.x, n.z) ?? yOf(o) + ((yOf(p) - yOf(o)) * b.h) / a.h),
      R = ridersOf(p.id);
    Object.assign(p, n);
    if (!on) setY(p, y, o.id);
    for (const r of R) putAs(r, carried(r, q, spotOf(p)));
  }
  seatBack(P);
}

/* ---------- several pieces at once ---------- */
// `many.ids` go along with the chosen piece for as long as that one stays chosen. many.on: 「함께 고르기」 is pressed, so a tap adds a piece or takes it out
const many = { on: false, of: null, ids: [] };
function manySync() {
  const a = selObj && selObj.kind === 'prop' ? selObj.id : null;
  if (a !== many.of) Object.assign(many, { on: false, of: a, ids: [] });
  else if (many.ids.length) many.ids = many.ids.filter(findPiece);
}
// the chosen pieces, first the one that was chosen first
function chosen() {
  const o = selObj && selObj.kind === 'prop' && findPiece(selObj.id);
  return !o ? [] : many.of === o.id ? [o, ...many.ids.map(findPiece).filter(Boolean)] : [o];
}
function chooseAll(ids, on = many.on) {
  selObj = ids.length ? { id: ids[0], kind: 'prop' } : null;
  Object.assign(many, { on: on && ids.length > 0, of: ids[0] || null, ids: ids.slice(1) });
  camSel = false;
}
// one more, or one less; the last one stays
function chooseToo(id) {
  const L = chosen().map(o => o.id),
    i = L.indexOf(id);
  if (i < 0) L.push(id);
  else if (L.length > 1) L.splice(i, 1);
  chooseAll(L);
}
const stands = o => ['floor', 'top'].includes(landOf(o.type)); // on something, not in or on a wall or under a ceiling
// what is moved, turned or copied together. lead: the one the pointer carries, was: the others as they lie now, roots: those of them that stand or hang by themselves, with what rides on each,
// loose: what hangs on nothing, own: the ids of all, pick: the ids of the chosen ones
function party(from, L = chosen()) {
  if (!L.includes(from)) L = [from];
  const R = new Map(L.map(o => [o, ridersOf(o.id)])),
    ride = new Set([...R.values()].flat()),
    roots = L.filter(o => !ride.has(o)),
    mine = roots.find(o => o === from || R.get(o).includes(from)) || roots[0],
    lead = stands(mine) ? mine : roots.find(stands) || mine,
    all = [...new Set(L.flatMap(o => [o, ...R.get(o)]))].filter(o => o !== lead);
  return {
    lead: { ...lead },
    base: spotOf(lead),
    was: all.map(o => ({ ...o })),
    roots: roots.filter(o => o !== lead).map(o => [o.id, R.get(o).map(q => q.id)]),
    loose: new Set(
      roots
        .filter(o => (landOf(o.type) === 'open' ? !hostOf(o) : landOf(o.type) === 'wall' && !hostWall(o)))
        .map(o => o.id),
    ),
    own: new Set([lead, ...all].map(o => o.id)),
    pick: L.map(o => o.id),
  };
}
// the same again as new pieces
function partyCopy(P) {
  const ids = new Map([...P.own].map(k => [k, pieceId()])),
    N = k => ids.get(k),
    re = p => ({ ...p, id: N(p.id), ...(p.of && ids.has(p.of) ? { of: N(p.of) } : {}) });
  return {
    ...P,
    lead: re(P.lead),
    was: P.was.map(re),
    roots: P.roots.map(([k, R]) => [N(k), R.map(N)]),
    loose: new Set([...P.loose].map(N)),
    own: new Set(ids.values()),
    pick: P.pick.map(N),
  };
}
// one that was carried along comes to rest: what hangs goes to its wall or its ceiling, what stands goes to what is under it. p: as it lay before. Returns what is wrong with that
function restOne(q, p, P) {
  const k = landOf(q.type),
    skip = w => P.own.has(w.id),
    x = q.x,
    z = q.z,
    shape = PROPS[q.type].free;
  if (P.loose.has(q.id)) return '';
  if (k === 'ceil') {
    hangUp(q);
    return '';
  }
  if (k === 'wall' || k === 'open') {
    const w = landOn(q, downAt(q), { skip, exact: true }).why,
      a = (q.yaw || 0) * DEG;
    return w || (Math.abs((q.x - x) * Math.cos(a) - (q.z - z) * Math.sin(a)) > 0.06 ? '벽 끝을 벗어나요' : '');
  }
  if (!p.of && (shape || yOf(p))) {
    setY(q, yOf(p), null);
    return '';
  } // a shape, or a piece raised by hand, keeps its height
  const t = landAt(
    { P: { x, y: Math.max(yOf(p), yOf(q)) + (shape || k === 'top' ? 0.05 : 0.65), z }, D: { x: 0, y: -1, z: 0 } },
    k === 'top',
    skip,
  );
  setY(q, t ? t.y : 0, t && t.y > 0.012 ? t.of : null);
  return '';
}
// how all of them lie when the lead lies as `o`. why: what is wrong there ('' = nothing)
function partyAt(P, o) {
  const b = spotOf(o),
    list = P.was.map(p => carried(p, P.base, b));
  let why = '';
  for (const [id, R] of P.roots) {
    const i = P.was.findIndex(p => p.id === id),
      q = list[i],
      a = spotOf(q);
    why = restOne(q, P.was[i], P) || placeCheck(q, P.own) || why;
    for (const r of R) {
      const s = list.find(p => p.id === r);
      putAs(s, carried(s, a, spotOf(q)));
    }
  }
  return { list, why };
}
const seatsIn = P => [...P.own].map(findPiece).flatMap(sittersOf);
function lay(P, o, list, seats) {
  for (const p of [o, ...list]) putAs(findPiece(p.id), p);
  seatBack(seats);
  hangAll();
  for (const k of [o.id, ...P.roots.map(r => r[0])]) guessed(findPiece(k));
}
// the middle of pieces on the floor, and how far out they reach
function midOf(L) {
  const P = L.flatMap(footprint),
    X = P.map(q => q.x),
    Z = P.map(q => q.z),
    x = (Math.min(...X) + Math.max(...X)) / 2,
    z = (Math.min(...Z) + Math.max(...Z)) / 2;
  return { x, z, r: Math.max(...P.map(q => Math.hypot(q.x - x, q.z - z))) };
}
// the chosen ones turned about their middle by deg, counted from how they lay when `t` was made
function turning(L = chosen()) {
  const P = party(L[0], L),
    c = midOf(L),
    G = v => +(Math.round(v / GRID) * GRID).toFixed(3),
    m = many.mid;
  if (!m || Math.hypot(m.x - c.x, m.z - c.z) > 0.04) many.mid = { x: G(c.x), z: G(c.z) };
  return { P, mid: many.mid, yaw: L[0].yaw || 0, seats: seatsIn(P) };
}
function turnTo(t, deg) {
  const P = t.P,
    m = { x: t.mid.x, z: t.mid.z },
    o = carried(P.lead, { ...m, yaw: 0 }, { ...m, yaw: deg }),
    w = restOne(o, P.lead, P) || placeCheck(o, P.own),
    q = partyAt(P, o),
    why = w || q.why;
  if (!why) lay(P, o, q.list, t.seats);
  return why;
}
function removeChosen() {
  const L = chosen();
  for (const o of L) if (findPiece(o.id)) removePiece(o.id);
  hangAll();
  selObj = null;
  return L.length;
}
// the last copy once more, as far from it as that one is from the piece before (a row of chairs, a ring of lamps)
function sameAgain(T, pick, n) {
  const L = pick.map(findPiece).filter(Boolean);
  if (!L.length || placing) return;
  const G = partyCopy(party(L[0], L)),
    o = carried(G.lead, T.a, T.b),
    w = restOne(o, G.lead, G) || placeCheck(o, G.own),
    q = partyAt(G, o),
    why = w || q.why;
  if (why) {
    toast(`${why} · 더 놓지 않았어요`);
    return;
  }
  state.set.props.push(o, ...q.list);
  hangAll();
  [o.id, ...G.roots.map(r => r[0])].forEach(k => guessed(findPiece(k)));
  chooseAll(G.pick, false);
  changed(true, true);
  syncBars();
  offerAgain(T, G.pick, n + 1);
}
const offerAgain = (T, pick, n) =>
  toast(n > 1 ? `${n}개 복제했어요` : '복제했어요', { label: '같은 간격으로 더', action: () => sameAgain(T, pick, n) });

/* ---------- sitting down ---------- */
const inCar = pose => !!(POSES[pose] && POSES[pose].car),
  sitsDown = pose => pose === 'sit' || inCar(pose);
// the places to sit on a piece: { o, i, x, z, face, h = height of the seat, car }
function seatsOf(o) {
  const q = SITS[o.type] || SITS[PROPS[o.type].base];
  if (!q) return [];
  const list = Array.isArray(q),
    n = list ? q[2] || 1 : 0,
    at = list ? Array.from({ length: n }, (_, i) => [((i * 2 + 1 - n) / 2) * (q[3] || 0), q[1] || 0, 0]) : q.at,
    F = yawFrame({ x: o.x, y: 0, z: o.z }, o.yaw || 0);
  return at.map(([r, f, t], i) => {
    const p = fp3(F, r * (o.sx ?? 1), 0, f * (o.sd ?? 1));
    return {
      o,
      i,
      x: p.x,
      z: p.z,
      face: ((o.yaw || 0) + t + 360) % 360,
      h: q.car ? 0 : (list ? q[0] : q.h) * (o.sh ?? 1),
      car: !!q.car,
    };
  });
}
// the free place nearest to a spot, for a pose that sits: chairs, sofas and beds; behind the wheel; beside the driver and then the back of the nearest car (all, someone held over the spot: whichever seat is nearest, the driver's too; and
// over the furniture itself, where nobody can stand, its nearest one however far. In a bus shelter and under a swing one can stand)
const STAND_IN = ['busstop', 'swing'],
  overIt = (o, x, z) =>
    !STAND_IN.includes(o.type) &&
    !PROPS[o.type].plat &&
    pieceBoxes(o).some(b => {
      const l = toBox(b, { x, y: 0, z });
      return Math.abs(l.x) < b.hx && Math.abs(l.z) < b.hz;
    });
function seatFor(s, k, pose, x, z, reach, all) {
  if (!sitsDown(pose) || castOf(k).who === 'dog') return null;
  const car = inCar(pose),
    who = subjKeys(s)
      .filter(j => j !== k)
      .map(j => s[j]);
  let best = null,
    d = Infinity;
  for (const o of state.set.props) {
    const S = seatsOf(o),
      far = all && !car && S.length && !S[0].car && overIt(o, x, z) ? Infinity : reach;
    for (const q of S) {
      if (
        q.car !== car ||
        (car && !all && (pose === 'drive') !== !q.i) ||
        who.some(p => Math.hypot(p.x - q.x, p.z - q.z) < 0.3 && Math.abs((p.y || 0) - yOf(o)) < 0.5)
      )
        continue;
      const e = car && !all ? Math.hypot(o.x - x, o.z - z) + q.i * 0.001 : Math.hypot(q.x - x, q.z - z);
      if (e < far && e < d) {
        d = e;
        best = q;
      }
    }
  }
  return best;
}
function sitOn(p, q, turn = 0) {
  p.x = +q.x.toFixed(3);
  p.z = +q.z.toFixed(3);
  p.face = +((((q.face + turn) % 360) + 360) % 360).toFixed(1);
  if (q.h && Math.abs(q.h - 0.46) > 0.004) p.seat = +q.h.toFixed(3);
  else delete p.seat;
  const y = yOf(q.o);
  if (y > 0.012) p.y = +y.toFixed(3);
  else delete p.y;
}
// the seat someone is on now
function seatUnder(p) {
  if (!sitsDown(p.pose)) return null;
  const car = inCar(p.pose);
  for (const o of state.set.props)
    for (const q of seatsOf(o)) if (q.car === car && Math.hypot(q.x - p.x, q.z - p.z) < 0.15) return q;
  return null;
}
// someone taken hold of and dragged: onto a seat they sit down, off it they get up. Who was set sitting where there is no seat, or was posed by hand, keeps the pose
const heldAs = (k, p) =>
  castOf(k).who === 'dog'
    ? null
    : {
        pose: p.pose || 'stand',
        face: p.face,
        rig: p.rig && JSON.stringify(p.rig),
        on: !!seatUnder(p),
        up: (p.pose || 'stand') === 'stand' && !['aL', 'aR', 'lL', 'lR'].some(m => p.rig && p.rig[m]),
      };
function heldOver(s, k, h, g) {
  if (!h) return false;
  const p = s[k],
    q = seatFor(s, k, h.up ? 'sit' : h.pose, g.x, g.z, h.up ? 0.28 : 0.35, true),
    pose = q ? (h.up ? 'sit' : h.pose) : h.on ? 'stand' : h.pose;
  if (pose !== (p.pose || 'stand')) {
    setPose(p, pose);
    if (h.rig && pose === h.pose) p.rig = JSON.parse(h.rig);
  }
  if (q) sitOn(p, q);
  else p.face = h.face;
  return !!q;
}
// everyone, in every shot, who sits on a piece: they go along when it is moved, turned or made larger
function sittersOf(o) {
  const S = seatsOf(o),
    out = [];
  if (S.length)
    for (const s of state.shots)
      for (const k of CAST_KEYS) {
        const p = s[k],
          e = p && s.end && s.end.actors && s.end.actors[k];
        if (!p || castOf(k).who === 'dog') continue;
        for (const q of e ? [p, e] : [p]) {
          const pose = q.pose || p.pose;
          if (!sitsDown(pose)) continue;
          const v = S.find(v => v.car === inCar(pose) && Math.hypot(v.x - q.x, v.z - q.z) < 0.15);
          if (v) out.push({ o, p: q, i: v.i, turn: (q.face || 0) - v.face });
        }
      }
  return out;
}
function seatBack(L) {
  for (const v of L) {
    const q = seatsOf(v.o)[v.i];
    if (q) sitOn(v.p, q, v.turn);
  }
}
// the piece is taken away: who sat in the car stands there now
function unseat(o) {
  for (const v of sittersOf(o)) {
    delete v.p.seat;
    if (inCar(v.p.pose)) setPose(v.p, 'stand');
  }
}
// a pose is chosen: who sits down takes the nearest free seat, who gets up steps clear of it
function takePose(k, p, pose) {
  const s = cur(),
    was = castOf(k).who === 'dog' ? null : seatUnder(p);
  setPose(p, pose);
  if (castOf(k).who === 'dog') return;
  if (sitsDown(pose)) {
    if (was && was.car === inCar(pose) && !(pose === 'drive' && was.i)) return;
    const q =
      seatFor(s, k, pose, p.x, p.z, inCar(pose) ? 8 : 1.6) ||
      (pose === 'ride' && seatFor(s, k, pose, p.x, p.z, 8, true));
    delete p.seat;
    if (q) {
      sitOn(p, q);
      toast(`${PROPS[q.o.type].name}${pose === 'drive' ? ' 운전석' : ''}에 앉혔어요`);
    } else if (inCar(pose) && !(was && was.car))
      toast('가까이에 차가 없어요. 세트에서 승용차를 놓으면 그 안에 앉아요', { ms: 4200 });
    return;
  }
  delete p.seat;
  if (!was) return;
  const F = yawFrame({ x: p.x, y: 0, z: p.z }, was.face),
    c = was.car && propDims(was.o),
    go = was.car
      ? [
          [(was.i === 0 || was.i === 3 ? -1 : 1) * (c.w / 2 + 0.05), 0.25],
          [(was.i === 0 || was.i === 3 ? 1 : -1) * (c.w + 0.1), 0.25],
        ]
      : [
          [0, 0.5],
          [0.62, 0.1],
          [-0.62, 0.1],
        ];
  const B = setBoxes().filter(b => b.cy + b.hy > 0.12 && b.cy - b.hy < 1.6),
    rm = roomInfo();
  for (const [r, f] of go) {
    const q = fp3(F, r, 0, f);
    if (rm && !inRoom(q, rm)) continue;
    if (
      B.some(b => {
        const l = toBox(b, q);
        return Math.abs(l.x) < b.hx + 0.16 && Math.abs(l.z) < b.hz + 0.16;
      })
    )
      continue;
    p.x = +q.x.toFixed(2);
    p.z = +q.z.toFixed(2);
    break;
  }
}

// where someone stands who joins the shot: beside the others in the camera's picture, not in front of them, clear of the furniture. B turns to A (straight across when A is seen from the side, a step round when A looks into
// the lens or away from it), the rest look where A looks. Nowhere free: the plain spot next to A
function stepIn(s, k) {
  const base = castSlot(s, k),
    a = s.A,
    c = s.cam,
    V = shotBasis(s),
    hf = optics(s).hf / 2,
    rm = roomInfo(),
    L = subjKeys(s)
      .filter(j => j !== k)
      .map(j => s[j]),
    B = setBoxes(),
    two = k === 'B',
    r0 = two ? 1.1 : 0.7;
  const see = p => {
    const x = p.x - c.x,
      z = p.z - c.z,
      d = Math.hypot(x, z);
    return { a: Math.atan2(x * V.rh.x + z * V.rh.z, x * V.fh.x + z * V.fh.z), d, w: Math.atan2(0.3, Math.max(0.3, d)) };
  };
  const hits = (p, y, pad, tall) =>
    B.some(b => {
      if (b.cy + b.hy < y + 0.12 || b.cy - b.hy > y + 1.6 || (tall && b.hy < 0.75)) return false;
      const l = toBox(b, p);
      return Math.abs(l.x) < b.hx + pad && Math.abs(l.z) < b.hz + pad;
    });
  const va = see(a),
    shown = Math.abs(va.a) < hf,
    turn = Math.abs(wrap180(Math.atan2(c.x - a.x, c.z - a.z) / DEG - a.face)),
    want = !two ? 90 : turn < 60 ? 70 : turn > 120 ? 45 : 0;
  let best = base,
    low = Infinity;
  for (const r of two ? [1.1, 0.9, 1.3, 0.75] : [0.7, 0.9, 1.1, 1.4, 1.8])
    for (let g = -180; g < 180; g += 15) {
      const th = (a.face + g) * DEG,
        p = { x: +(a.x + Math.sin(th) * r).toFixed(2), z: +(a.z + Math.cos(th) * r).toFixed(2) },
        y = floorAt(p.x, p.z, a.y || 0),
        q = see(p);
      if (rm && (p.x < rm.x0 + 0.3 || p.x > rm.x1 - 0.3 || p.z < rm.z0 + 0.3 || p.z > rm.z1 - 0.3)) continue;
      if (
        hits(p, y, 0.2) ||
        [0.25, 0.5, 0.75].some(t => hits({ x: a.x + (p.x - a.x) * t, z: a.z + (p.z - a.z) * t }, y, 0.02, true))
      )
        continue;
      let v = Math.abs(Math.abs(g) - want) / 45 + Math.abs(r - r0) * 2;
      for (const o of L) {
        const w = see(o),
          over = q.w + w.w - Math.abs(q.a - w.a);
        if (Math.hypot(o.x - p.x, o.z - p.z) < 0.55) v += 50;
        if (over > 0) v += 6 + 20 * over;
      }
      if (shown) {
        if (Math.abs(q.a) + q.w * 0.7 > hf) v += 5;
        if (q.d < 0.9) v += 8;
        if (va.a * (q.a - va.a) > 0) v += (0.6 * Math.abs(va.a)) / hf;
      } // in the frame, not right before the lens, on the side with more room
      if (v < low - 1e-6) {
        low = v;
        best = {
          ...p,
          face: two ? Math.round((Math.atan2(a.x - p.x, a.z - p.z) / DEG + 360) % 360) : a.face,
          ...(y > 0.012 ? { y: +y.toFixed(3) } : {}),
        };
      }
    }
  return best;
}

/* ---------- the set in the 3D picture. The ground with its backdrop, the room and each piece are built once and kept; only what changed is built again,
   and a piece that is merely moved keeps its meshes ---------- */
const surfSrc = {}; // picture → { map, nrm, gl, m, ready }: the pictures of the surfaces, fetched when one is used. S.pic: several colours of one covering share a picture
function surfPic(key, S) {
  if (S.tex) {
    const T = envGround(S.tex);
    return T && { map: T.map, nrm: T.nrm, m: T.m };
  }
  if (!S.m || !PROPS_ON) return null;
  key = S.pic || key;
  const P = surfSrc[key];
  if (P && P.ready) return P;
  if (P && !(P.err && Date.now() - P.err > 8000)) return null;
  const Q = (surfSrc[key] = { m: S.m }),
    TL = new THREE.TextureLoader();
  const t = (f, srgb) =>
    new Promise((res, rej) =>
      TL.load(
        'surf/' + f + ENV_V,
        x => {
          x.wrapS = x.wrapT = THREE.RepeatWrapping;
          if ('colorSpace' in x) x.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          else x.encoding = srgb ? THREE.sRGBEncoding : THREE.LinearEncoding;
          x.anisotropy = Math.min(8, gl.R.capabilities.getMaxAnisotropy());
          x._keep = true;
          res(x);
        },
        undefined,
        rej,
      ),
    );
  Promise.all([t(key + '.webp', true), t(key + '_n.jpg', false), S.gl ? t(key + '_r.jpg', false) : null])
    .then(([map, nrm, ro]) => {
      Object.assign(Q, { map, nrm, ro, ready: 1 });
      surfSweep();
      renderLate(true);
    })
    .catch(() => {
      Q.err = Date.now();
    });
  return null;
}
// pictures tried out and left again are let go, so that a phone's memory is not filled by looking through the finishes
function surfSweep() {
  const R = state.set.room || {},
    on = new Set(
      [R.fin, R.floor, ...Object.values(R.fins || {}), ...state.set.props.flatMap(p => [p.fin, p.finB, p.mat])]
        .filter(Boolean)
        .map(k => (surfOf(k) || {}).pic || k),
    ),
    old = Object.keys(surfSrc).filter(k => surfSrc[k].ready && !on.has(k));
  if (old.length < 8) return;
  for (const k of old.slice(0, old.length - 4)) {
    for (const [n, m] of Object.entries(gl.freeM || {}))
      if (m.userData.pic === k) {
        for (const q of ['map', 'normalMap', 'roughnessMap']) if (m[q]) m[q].dispose();
        m.dispose();
        delete gl.freeM[n];
      }
    for (const q of ['map', 'nrm', 'ro']) if (surfSrc[k][q]) surfSrc[k][q].dispose();
    delete surfSrc[k];
  }
}
// a surface as a material whose picture lies in metres; plain in its own colour until the picture is here
function surfMat(key, wall) {
  const S = surfOf(key, wall) || (wall ? FINISH.white : BMATS.white),
    T = surfPic(key, S),
    k = (wall ? 'w_' : 'm_') + key + ((S.tex || S.m) && !T ? '~' : '');
  gl.freeM = gl.freeM || {};
  let m = gl.freeM[k];
  if (m) return m;
  m = gl.freeM[k] = new THREE.MeshStandardMaterial({ roughness: S.ro ?? (wall ? 0.92 : 0.85), metalness: S.met || 0 });
  m.userData.shared = true;
  if (T) {
    const cl = t => {
      const c = t.clone();
      c.repeat.set(1 / T.m, 1 / T.m);
      c.needsUpdate = true;
      c._keep = true;
      return c;
    };
    m.map = cl(T.map);
    m.normalMap = cl(T.nrm);
    m.normalScale = new THREE.Vector2(S.bump ?? 0.5, S.bump ?? 0.5);
    m.userData.pic = S.pic || key;
    if (T.ro) {
      m.roughnessMap = cl(T.ro);
      m.roughness = 1;
    }
    if (S.pic) m.color.setRGB(...S.rgb.map((v, i) => v / SURF_PIC[S.pic][i]));
  } else m.color.setRGB(...S.rgb);
  return m;
}
// polygons → one mesh's geometry, each corner with its spot on the surface in metres: across along the wall, up along the slope, the same all over a shape so a pattern runs on
function polyGeo(polys) {
  const p = [],
    n = [],
    t = [];
  for (const q of polys) {
    const N = q.n,
      flat = Math.abs(N[1]) > 0.98,
      l = flat ? 1 : Math.hypot(N[0], N[2]),
      r = flat ? [1, 0, 0] : [-N[2] / l, 0, N[0] / l],
      u = flat ? [0, 0, -1] : [N[1] * r[2] - 0, N[2] * r[0] - N[0] * r[2], 0 - N[1] * r[0]].map(v => -v);
    const uv = q.uv || q.p.map(v => [v[0] * r[0] + v[1] * r[1] + v[2] * r[2], v[0] * u[0] + v[1] * u[1] + v[2] * u[2]]);
    let nx = 0,
      ny = 0,
      nz = 0;
    for (let i = 0; i < q.p.length; i++) {
      const a = q.p[i],
        c = q.p[(i + 1) % q.p.length];
      nx += (a[1] - c[1]) * (a[2] + c[2]);
      ny += (a[2] - c[2]) * (a[0] + c[0]);
      nz += (a[0] - c[0]) * (a[1] + c[1]);
    }
    const ix = q.p.map((_, i) => i);
    if (nx * N[0] + ny * N[1] + nz * N[2] < 0) ix.reverse();
    for (let i = 1; i < ix.length - 1; i++)
      for (const j of [ix[0], ix[i], ix[i + 1]]) {
        p.push(...q.p[j]);
        n.push(...(q.vn ? q.vn[j] : N));
        t.push(uv[j][0], uv[j][1]);
      }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(t, 2));
  return g;
}
const CUTS = new Set(['wall', 'ceil', 'roof', 'cyc']); // shapes the 3D view cuts open when they stand before what one looks at
// a piece as meshes round its own foot, in group G. rec.cut: what is swapped when it is cut away (full: as it is, low: the stump that stays)
function pieceGL(o, G, rec = {}) {
  const d = PROPS[o.type],
    F = yawFrame({ x: 0, y: 0, z: 0 }, 0),
    add = (m, cast) => {
      m.castShadow = cast;
      m.receiveShadow = true;
      G.add(m);
      return m;
    };
  if (d.free || d.wall) {
    const P = setParts(o, F),
      cuts = CUTS.has(o.type),
      full = [];
    if (P.faces.length)
      glMeshes(P.faces, !cuts).forEach(m => {
        G.add(m);
        if (cuts) full.push(m);
      });
    for (const s of [0, 1]) {
      const Q = P.polys.filter(q => q.s === s);
      if (!Q.length) continue;
      const m = add(new THREE.Mesh(polyGeo(Q), surfMat(P.keys[s], P.wall)), !cuts && o.type !== 'floor');
      if (o.type === 'floor') m.position.y = floorLift(o);
      full.push(m);
    }
    if (cuts) {
      const core = m => {
          m.castShadow = true;
          G.add(m);
        },
        dm = propDims(o);
      let low = null; // the light is stopped by an unseen core, whether the shape is shown or not
      if (o.type === 'wall') {
        low = new THREE.Group();
        for (const [x0, x1, y0, y1] of wallPieces(o)) {
          const k = new THREE.Mesh(gl.geo.box, gl.mats.hid);
          k.scale.set(x1 - x0, y1 - y0, Math.min(0.04, dm.d * 0.4));
          k.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0);
          core(k);
          if (y0 < 0.01) {
            const l = new THREE.Mesh(gl.geo.box, gl.mats.cut);
            l.scale.set(x1 - x0, 0.12, dm.d);
            l.position.set((x0 + x1) / 2, 0.06, 0);
            low.add(l);
          }
        }
        low.visible = false;
        G.add(low);
      } else if (o.type === 'ceil') {
        const k = new THREE.Mesh(gl.geo.box, gl.mats.hid);
        k.scale.set(dm.w, Math.min(0.04, dm.h * 0.4), dm.d);
        k.position.y = dm.h / 2;
        core(k);
      } else for (const m of full) core(new THREE.Mesh(m.geometry, gl.mats.hid));
      rec.cut = { full, low };
    }
    return;
  }
  const L = { ...o, x: 0, z: 0, yaw: 0, y: 0 };
  if (!propGL(L, G, rec)) glMeshes(propFaces(L), true).forEach(m => G.add(m));
  if (d.on === 'ceil' && dropOf(o) > 0.01) {
    const q = [],
      h = propDims(o).h,
      c = dropOf(o);
    mCyl(q, F, 'y', [0, h, 0], 0.004, 0.004, c, 8, MAT.black, 0);
    mCyl(q, F, 'y', [0, h + c - 0.025, 0], 0.045, 0.05, 0.025, 20, MAT.black);
    glMeshes(q, true).forEach(m => G.add(m));
  }
} // its cord, up to the ceiling
// floors laid over each other: each a hair above the one before it, so neither flickers through
const floorLift = o => {
  let n = 0;
  for (const p of state.set.props) {
    if (p.id === o.id) break;
    if (p.type === 'floor' && Math.abs(yOf(p) - yOf(o)) < 0.01 && overlap(footprint(p), footprint(o))) n++;
  }
  return Math.min(n, 6) * 0.0015;
};
// what a piece's meshes depend on, beside where it stands
function pieceKey(o) {
  const { x, z, y, yaw, of, id, lit, K, ...own } = o,
    d = PROPS[o.type],
    S = propSrc[o.type],
    pic = k => {
      const T = surfOf(k, d.wall);
      return T && (T.tex || T.m) ? (surfPic(k, T) ? 1 : 0) : '';
    };
  let k =
    JSON.stringify(own) +
    (lit === undefined ? '' : '*') +
    (S ? S.state : '') +
    (gl.mats.wood ? 1 : 0) +
    (envA ? 1 : 0) +
    pic(o.fin) +
    pic(o.finB) +
    pic(o.mat || MAT0[o.type]);
  if (o.type === 'wall')
    k += JSON.stringify([
      wallHoles(o).map(h => [h.u, h.half, h.y0, h.y1, h.cas].map(v => +v.toFixed(3))),
      (K => [
        K.x,
        K.m,
        K.c,
        K.open,
        K.sunk,
        o.trim || o.trimB ? K.by.map(e => e.map(b => b && [b[0].trim, b[0].trimB, b[0].fin, b[0].finB, b[1]])) : 0,
      ])(wallCut(o)),
    ]);
  else if (o.type === 'floor') k += floorLift(o);
  else if (WALLED[o.type]) {
    const H = hostOf(o);
    k += H ? [H.t, H.z.toFixed(3), hostFins(o, H).map(f => f + pic(f))].join() : 'alone';
  }
  if (GREENS.has(o.type)) k += id;
  return k;
}
// the wall a piece is set in or hangs on, however many pieces between: { wi } a room's, { id } a drawn one
function hostWall(o, n = 0) {
  if (WALLED[o.type] || (o.type === 'curtain' && !o.of)) {
    const w = freeWallOf(o) || (o.type === 'curtain' && inHand(w => w.type === 'wall').find(w => drapesOn(o, w)));
    if (w) return { id: w.id };
    const i = wallOfPiece(o);
    return i < 0 ? null : { wi: i };
  }
  if (!o.of || n > 5) return null;
  if (/^w[0-3]$/.test(o.of)) return { wi: +o.of[1] };
  const p = findPiece(o.of);
  return !p ? null : p.type === 'wall' || p.type === 'flat' ? { id: p.id } : hostWall(p, n + 1);
}
const spotGL = (G, o) => {
  G.position.set(o.x, yOf(o), o.z);
  G.rotation.y = (o.yaw || 0) * DEG;
};
function glBuildStatic() {
  const rm = roomInfo();
  wallsMet();
  let S = gl.set;
  if (!S) {
    S = gl.set = { ground: new THREE.Group(), room: new THREE.Group(), all: new THREE.Group(), pcs: new Map() };
    gl.parts.stat.add(S.ground, S.room, S.all);
  }
  if (!envA) envLoad();
  const gone = bdGone(),
    kg = JSON.stringify([
      bgOf(),
      backdropOn(),
      gone.size ? backdropItems(bgOf()).flatMap((it, i) => (gone.has(it) ? [i] : [])) : 0,
      !!rm,
      !!envA,
      envA
        ? Object.values(envA.ground)
            .map(g => (g.ready ? 1 : 0))
            .join('')
        : '',
    ]);
  if (S.kg !== kg) {
    clearGroup(S.ground);
    glGround(S.ground, rm);
    S.kg = kg;
  }
  const kr = rm
    ? JSON.stringify([
        rm.side,
        rm.h,
        rm.fin,
        rm.fins,
        rm.floor,
        rm.trim,
        rm.trims,
        rm.tmat,
        rm.tmat && gl.mats.wood ? 1 : 0,
        roomHoles(rm),
        [rm.floor || 'oak', rm.fin, ...Object.values(rm.fins || {})].map((k, i) => {
          const T = surfOf(k, i > 0);
          return T && (T.tex || T.m) && surfPic(k, T) ? 1 : 0;
        }),
      ])
    : '';
  if (S.kr !== kr) {
    S.kr = kr;
    clearGroup(S.room);
    gl.walls = [];
    gl.ceiling = null;
    if (rm) glRoom(S.room, rm);
  }
  const live = new Set();
  for (const o of state.set.props) {
    if (placingAway(o.id) || !PROPS[o.type]) continue;
    live.add(o.id);
    const k = pieceKey(o);
    let r = S.pcs.get(o.id);
    if (!r || r.k !== k) {
      if (r) {
        clearGroup(r.G);
        S.all.remove(r.G);
      }
      r = { k, id: o.id, G: new THREE.Group() };
      pieceGL(o, r.G, r);
      S.pcs.set(o.id, r);
      S.all.add(r.G);
    }
    spotGL(r.G, o);
    r.host = hostWall(o);
  }
  for (const [id, r] of S.pcs)
    if (!live.has(id)) {
      clearGroup(r.G);
      S.all.remove(r.G);
      S.pcs.delete(id);
    }
}
// the ground, what it is covered with, and the backdrop
// the ground: a disc that reaches to the sky, so that the horizon is a straight line all round. Its triangles are small near the middle: across a large one the depth
// was off by more than the 3 mm between the ground and a floor on it, and the paving showed through indoors
function landGeo() {
  const R = [4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 48, 58, 72, 92, 124, 172, 290],
    N = 72,
    p = [],
    t = [],
    ix = [],
    n = [],
    put = (x, y) => {
      p.push(x, y, 0);
      n.push(0, 0, 1);
      t.push(x / 160 + 0.5, y / 160 + 0.5);
    };
  put(0.137, 0.211);
  /* not at 0: a camera standing exactly over a corner, looking level, broke the picture of the ground */ for (const r of R)
    for (let i = 0; i < N; i++) {
      const a = (i / N) * 2 * Math.PI;
      put(r * Math.cos(a), r * Math.sin(a));
    }
  for (let k = 0; k < R.length; k++)
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N,
        a = 1 + k * N + i,
        b = 1 + k * N + j;
      if (!k) ix.push(0, a, b);
      else ix.push(a - N, a, b, a - N, b, b - N);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(t, 2));
  g.setIndex(ix);
  return g;
}
function glGround(g, rm) {
  const m = new THREE.MeshStandardMaterial({ map: gl.ground, roughness: 0.95 }),
    G = envGround(ENV_GROUND[bgOf()] || 'floor_concrete');
  gl.ground.repeat.set(160, 160);
  gl.ground._keep = true;
  outMat(m);
  if (G) {
    m.map = G.map;
    m.normalMap = G.nrm;
    m.normalScale = new THREE.Vector2(0.6, 0.6);
    const n = 160 / G.m;
    G.map.repeat.set(n, n);
    G.nrm.repeat.set(n, n);
    if (bgOf() === 'city') m.roughness = 0.85;
  }
  const gp = (gl.gp = new THREE.Mesh(landGeo(), m));
  gp.rotation.x = -Math.PI / 2;
  gp.position.y = rm ? -0.05 : -0.002;
  gp.receiveShadow = true;
  g.add(gp);
  gl.litWin = null;
  m.userData.land = true;
  gl.back = null;
  if (backdropOn()) {
    const b = (gl.back = new THREE.Group());
    glBackdrop(b);
    b.traverse(q => [].concat(q.material || []).forEach(outMat));
    g.add(b);
  }
}
// the room: its floor, ceiling and four walls in their finishes
function glRoom(g, rm) {
  const box = (b, rgb, o = {}) => {
    const m = new THREE.MeshStandardMaterial({ roughness: 0.85, ...o });
    m.color.setRGB(...rgb);
    const q = new THREE.Mesh(gl.geo.box, m);
    q.scale.set(b.hx * 2, b.hy * 2, b.hz * 2);
    q.position.set(b.cx, b.cy, b.cz);
    q.receiveShadow = true;
    g.add(q);
    return q;
  };
  // Walls, ceiling and floor keep light out by a thin closed shell inside them: shadows from the visible faces let a line of sun in where two of them meet
  // (a shadow map is a few centimetres loose), and a wall cut open for the 3D view would let all of it in. The shell never shows
  const shell = (cx, cy, cz, hx, hy, hz) => {
    const m = new THREE.Mesh(gl.geo.box, gl.mats.hid);
    m.scale.set(hx * 2, hy * 2, hz * 2);
    m.position.set(cx, cy, cz);
    m.castShadow = true;
    g.add(m);
  };
  // a wall's part of it: the outer 7 cm, up past the ceiling, down past the floor and round the corners
  const wallShell = b => {
    const side = b.wi > 1,
      out = b.wi % 2 ? -0.025 : 0.025,
      y0 = b.cy - b.hy < 0.01 ? -0.05 : b.cy - b.hy,
      y1 = b.cy + b.hy > rm.h - 0.01 ? rm.h + 0.1 : b.cy + b.hy,
      y = (y0 + y1) / 2,
      hy = (y1 - y0) / 2;
    let lo = side ? b.cz - b.hz : b.cx - b.hx,
      hi = side ? b.cz + b.hz : b.cx + b.hx;
    if (side) {
      if (lo < rm.z0 + 0.01) lo -= 0.12;
      if (hi > rm.z1 - 0.01) hi += 0.12;
    }
    const c = (lo + hi) / 2,
      h = (hi - lo) / 2;
    if (side) shell(b.cx + out, y, c, 0.035, hy, h);
    else shell(c, y, b.cz + out, h, hy, 0.035);
  };
  const H = rm.side / 2,
    R = H + ROOM_T,
    fl = new THREE.Mesh(
      polyGeo([
        {
          p: [
            [-H, 0.001, H],
            [H, 0.001, H],
            [H, 0.001, -H],
            [-H, 0.001, -H],
          ],
          n: [0, 1, 0],
        },
      ]),
      surfMat(rm.floor || 'oak'),
    );
  fl.receiveShadow = true;
  g.add(fl);
  box({ cx: 0, cy: -0.027, cz: 0, hx: R, hy: 0.024, hz: R }, [0.42, 0.41, 0.4]); // the slab the room stands on, above the ground outside
  gl.ceiling = box({ cx: 0, cy: rm.h + 0.05, cz: 0, hx: R, hy: 0.05, hz: R }, [0.8, 0.8, 0.78]);
  shell(0, rm.h + 0.075, 0, R, 0.025, R);
  shell(0, -0.04, 0, R, 0.012, R);
  const holes = roomHoles(rm),
    yaw = [180, 0, 270, 90],
    mid = H + ROOM_T / 2;
  for (let i = 0; i < 4; i++) {
    const key = (rm.fins || {})[i] || rm.fin,
      sg = i === 1 || i === 2 ? 1 : -1,
      half = i < 2 ? R : H,
      G = new THREE.Group(),
      T = ROOM_T / 2,
      rects = cutRects(
        -half,
        half,
        rm.h,
        holes.filter(h => h.i === i),
      ).map(([a, b, c, d]) => (sg > 0 ? [a, b, c, d] : [-b, -a, c, d]));
    G.position.set(i < 2 ? 0 : i === 2 ? mid : -mid, 0, i > 1 ? 0 : i ? -mid : mid);
    G.rotation.y = yaw[i] * DEG;
    g.add(G);
    const full = new THREE.Mesh(
      polyGeo(rects.flatMap(([a, b, c, d]) => polyBox(a, c, -T, b, d, T))),
      surfMat(key, true),
    );
    full.receiveShadow = true;
    G.add(full);
    const foot = rects.filter(r => r[2] < 0.01),
      bar = (h, z0, z1, mat) => {
        const q = new THREE.Mesh(polyGeo(foot.flatMap(([a, b]) => polyBox(a, 0, z0, b, h, z1))), mat);
        q.receiveShadow = true;
        G.add(q);
        return q;
      },
      low = bar(0.12, -T, T, gl.mats.cut);
    low.visible = false;
    const q = roomSide(
        rm,
        i,
        holes.filter(h => h.i === i),
        yawFrame({ x: 0, y: 0, z: T }, 0),
      ),
      fs = [],
      tr = new THREE.Group();
    trimFaces(fs, q, trimMat(q.style, key, rm.tmat));
    glMeshes(fs, false).forEach(m => tr.add(m));
    G.add(tr);
    gl.walls.push({ wi: i, full, low, trim: tr });
  }
  setBoxes().forEach(b => {
    if (b.kind === 'wall') wallShell(b);
  });
}
// which walls are left out: `room` by number, `ids` drawn pieces by id. low: their stumps show (the 3D view), else nothing of them. What hangs on them goes too, though it still stops the light
function showCuts(room, ids, low, keep) {
  for (const w of gl.walls) {
    const c = !!room[w.wi];
    w.full.visible = !c;
    w.low.visible = c && low;
    w.trim.visible = !c;
  }
  for (const r of gl.set.pcs.values()) {
    if (r.cut) {
      const c = !!ids[r.id] && r.id !== keep;
      r.cut.full.forEach(m => {
        m.visible = !c;
      });
      if (r.cut.low) r.cut.low.visible = c && low;
    }
    const h = r.host,
      off = r.id !== keep && ((!!h && !!(h.wi === undefined ? ids[h.id] : room[h.wi])) || (!r.cut && !!ids[r.id]));
    if (off !== !!r.off) {
      r.off = off;
      r.G.traverse(m => {
        if (!m.isMesh) return;
        if (off) {
          if (m.material !== gl.mats.hid) {
            m.userData.seen = m.material;
            m.material = gl.mats.hid;
          }
        } else if (m.userData.seen) {
          m.material = m.userData.seen;
          m.userData.seen = null;
        }
      });
    }
  }
}
// 3D view: what stands between the eye and the point the view turns round drops to its foot, like in a building game
function cutView(V) {
  const c = (V.cut = cutsOf(V));
  showCuts(c.room, c.ids, true, selObj ? selObj.id : build.id);
}
// the walls that stand in this view and could hide what is drawn over it
const wallsIn = V => {
  const c = V.cut || { room: {}, ids: {} };
  return setBoxes().filter(b =>
    b.kind === 'wall' ? !c.room[b.wi] : b.obj && CUTS.has(b.obj.type) && !c.ids[b.obj.id],
  );
};
function cutsOf(V) {
  const rm = roomInfo(),
    ids = {},
    E = V.P,
    T = { x: viewer.tx, y: 1, z: viewer.tz },
    ex = T.x - E.x,
    ez = T.z - E.z;
  const rr = clamp(viewer.dist * 0.28, 0.6, 4),
    round = [
      [0, 0],
      ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => [Math.cos((i * Math.PI) / 4) * rr, Math.sin((i * Math.PI) / 4) * rr]),
    ]; // what stands before the ground round that point counts too
  for (const w of state.set.props) {
    if (!CUTS.has(w.type)) continue;
    if (w.type !== 'wall') {
      if (pieceBoxes(w).some(b => segBox(b, E, T) !== null) || (w.type === 'ceil' && E.y > yOf(w))) ids[w.id] = 1;
      continue;
    }
    if (Math.hypot(ex, ez) < 0.3) continue;
    const [a0, a1] = wallEnds(w),
      ax = wallAxis(w),
      k = 0.5,
      p = { x: a0.x - ax.x * k, z: a0.z - ax.z * k },
      q = { x: a1.x + ax.x * k, z: a1.z + ax.z * k },
      dx = q.x - p.x,
      dz = q.z - p.z,
      side = P => (P.x - p.x) * dz - (P.z - p.z) * dx,
      sE = side(E),
      sT = side(T),
      L = Math.hypot(dx, dz);
    if (sE * sT > 0 && Math.abs(sT) > 0.05 * Math.hypot(ex, ez) * L) continue; // it has to part the eye from that point
    if (
      round.some(([ox, oz]) => {
        const fx = ex + ox,
          fz = ez + oz,
          den = fx * dz - fz * dx;
        if (Math.abs(den) < 1e-9) return false;
        const t = ((p.x - E.x) * dz - (p.z - E.z) * dx) / den,
          u = ((p.x - E.x) * fz - (p.z - E.z) * fx) / den;
        return t > 0 && t < 1.05 && u >= 0 && u <= 1;
      })
    )
      ids[w.id] = 1;
  }
  return { room: wildWalls(E, rm), ids };
}
// the line passes the wall where a door stands that is shut (or a window of paper): it hides as much as the wall does
function shutHole(w, [p, q]) {
  if (w.type !== 'wall') return false;
  const a = wallAxis(w),
    at = P => [(P.x - w.x) * a.x + (P.z - w.z) * a.z, (P.z - w.z) * a.x - (P.x - w.x) * a.z],
    [u0, v0] = at(p),
    [u1, v1] = at(q);
  if (v0 * v1 >= 0) return false;
  const t = v0 / (v0 - v1),
    u = u0 + (u1 - u0) * t,
    y = p.y + (q.y - p.y) * t - yOf(w);
  return wallHoles(w).some(h => h.see < 0.45 && Math.abs(u - h.u) < h.half && y > h.y0 && y < h.y1);
}
// a drawn wall, ceiling or roof that stands between the camera and what the picture is of (the person in focus, or the thing of an insert), at the start and at the end of the shot, is left out of its picture
// like a wild wall on a stage. shot.walls holds what was decided by hand: 0 = it stays, 1 = it is out
function wildFree(s) {
  const src = play && s === play.view ? play.orig : s,
    hand = src.walls || {},
    ids = {},
    W = state.set.props.filter(w => CUTS.has(w.type) || w.type === 'flat');
  if (!W.length) return ids;
  const see = v => {
      const it = insertOf(v);
      if (it) return [v.cam, it.m];
      const sb = v[afKey(v)] || v.A,
        sk = skeleton(afKey(v), sb);
      return [v.cam, { x: sb.x, y: sk.eye, z: sb.z }];
    },
    A = see(src),
    B = src.end ? see(shotAt(src, 1)) : null;
  for (const w of W) {
    if (hand[w.id] !== undefined) {
      if (hand[w.id]) ids[w.id] = 1;
      continue;
    }
    const bx = pieceBoxes(w),
      hit = ([p, q]) => bx.some(b => segBox(b, p, q) !== null) || shutHole(w, [p, q]);
    if (hit(A) && (!B || hit(B))) ids[w.id] = 1;
  }
  return ids;
}
// taken out or put back by hand in the shot on screen; a choice that comes to the same as the rule is not written down
const wildOut = o => !!wildFree(cur())[o.id],
  canWild = t => CUTS.has(t) || t === 'flat';
function wildTurn(L, out) {
  const s = cur(),
    h = { ...s.walls };
  s.walls = h;
  for (const o of L) {
    delete h[o.id];
    if (wildOut(o) !== out) h[o.id] = out ? 1 : 0;
  }
  if (!Object.keys(h).length) delete s.walls;
  changed(true, true);
}
const wildAny = s => wildWalls(s.cam, roomInfo()).some(Boolean) || Object.keys(wildFree(s)).length > 0;
// the piece in hand and what goes with it, red where it cannot stay
function ghostGL() {
  const g = gl.parts.ghost,
    L = placing && !PLAN.wait ? [placing.o, ...(placing.riders || [])] : [],
    k = placing ? L.map(pieceKey).join('|') + !!placing.why : '';
  g.visible = !!placing;
  if (gl.keys.ghost !== k) {
    gl.keys.ghost = k;
    clearGroup(g);
    for (const o of L) {
      const G = new THREE.Group(),
        rec = {};
      pieceGL(o, G, rec);
      if (rec.lit || rec.flames) lampTint(o, rec, cur().wb || 5600);
      G.traverse(m => {
        if (!m.isMesh) return;
        m.castShadow = false;
        if (placing.why && m.material !== gl.mats.hid) {
          m.material = gl.mats.ghostBad;
          m.receiveShadow = false;
        }
      });
      g.add(G);
    }
  }
  L.forEach((o, i) => spotGL(g.children[i], o));
}

/* ---------- putting a piece down: catalogue → the piece in hand under the pointer → a tap leaves it there ---------- */
const pieceId = () => 'P' + Date.now().toString(36) + (pieceId.n = (pieceId.n || 0) + 1).toString(36);
// where on itself a piece is held: its foot, or its middle when it hangs or is set into a wall
const gripOf = o => {
  const k = landOf(o.type),
    b = boxOf(o);
  return k === 'floor' || k === 'top' ? { x: o.x, y: yOf(o), z: o.z } : { x: b.x, y: b.y + b.h / 2, z: b.z };
};
// the quarter turn that shows a piece's front to the lens
const frontYaw = s => {
  const f = shotBasis(s).fh;
  return (Math.round(Math.atan2(-f.x, -f.z) / DEG / 90) * 90 + 360) % 360;
};
// where a new piece starts: in the picture the shot takes, hiding nobody in it. What hangs on a wall or goes into one: a wall the lens sees; a small thing: a table near person A; a rug: under A; the rest beside A, a broad one behind.
// The spots in their order, the best one first; on: what it has to come to stand on
function firstSpots(s, o) {
  const c = s.cam,
    V = shotBasis(s),
    hf = Math.min(1.1, optics(s).hf / 2),
    f = V.fh,
    r = V.rh,
    A = s.A,
    d = PROPS[o.type],
    m = propDims(o),
    kind = landOf(o.type),
    down = (l, e, p = A) => downAt({ x: p.x + r.x * l + f.x * e, z: p.z + r.z * l + f.z * e });
  const see = p => {
      const x = p.x - c.x,
        z = p.z - c.z;
      return { a: Math.atan2(x * r.x + z * r.z, x * f.x + z * f.z), d: Math.hypot(x, z) };
    },
    half = (w, q) => Math.atan2(w, Math.max(0.3, q)),
    P = subjKeys(s).map(k => ({ ...s[k], ...see(s[k]) })),
    side = see(A).a > 0 ? -1 : 1;
  if (kind === 'wall' || kind === 'open') {
    const y = kind === 'wall' ? (d.hy ?? 1.2) + m.h / 2 : (OPENINGS[o.type].sill ?? 0) + holeOf(o).h / 2;
    const eye = mode === '3d' ? viewNow().P : null,
      W = [0.5, -0.5, 0.25, -0.25, 0.75, -0.75, 0]
        .map((u, i) => {
          const t = Math.tan(hf) * u * side,
            R = { P: { x: c.x, y, z: c.z }, D: norm({ x: f.x + r.x * t, y: 0, z: f.z + r.z * t }) },
            h = wallHit(R),
            n = h && h.W.n,
            q = h && along(R, h.t);
          return h && (!eye || (eye.x - q.x) * n.x + (eye.z - q.z) * n.z > 0)
            ? { R, on: 'wall', v: i / 10 + (n.x * f.x + n.z * f.z < -0.6 ? 0 : 1) }
            : null;
        })
        .filter(Boolean);
    if (kind === 'wall' || W.length) return W.sort((p, q) => p.v - q.v);
  } // one that faces the lens and the eye of the 3D view first
  const L = [];
  if (LIES(o.type)) L.push({ R: down(0, 0), v: -9 });
  if (o.type === 'curtain')
    for (const p of openings()) {
      const H = hostOf(p),
        F = yawFrame({ x: p.x, y: 0, z: p.z }, p.yaw || 0),
        l = (H && Math.sign(toBox({ cx: p.x, cy: 0, cz: p.z, yaw: p.yaw || 0 }, { x: A.x, y: 0, z: A.z }).z)) || 1,
        q = H && fp3(F, 0, 0, H.z + l * (H.t / 2 + 0.1));
      if (q) L.push({ R: downAt(q), v: -5 + Math.min(3, Math.abs(see(q).a)) });
    } // before a window, on the side of the people
  if (kind === 'top')
    for (const q of state.set.props) {
      if (!TABLES.has(q.type) || Math.hypot(q.x - A.x, q.z - A.z) > 3 || Math.abs(see(q).a) > hf || yOf(q) > 1.2)
        continue;
      const e = propDims(q),
        g = (Math.min(e.w, e.d) / 2 - 0.12) * 0.6;
      for (const [l, b, k] of [
        [0, -g, 0],
        [g, -g, 0.1],
        [-g, -g, 0.1],
        [0, 0, 0.2],
        [g, 0, 0.3],
        [-g, 0, 0.3],
      ])
        L.push({ R: down(l, b, q), on: q.id, v: Math.hypot(q.x - A.x, q.z - A.z) - 4 + k });
    }
  const w = m.w / 2,
    b = m.d / 2,
    gap = 0.55,
    put = (l, e, v) => {
      const p = { x: A.x + r.x * l + f.x * e, z: A.z + r.z * l + f.z * e },
        q = see(p),
        h = half(w, q.d);
      v += 4 * clamp((Math.abs(q.a) + h - hf) / (2 * h), 0, 1);
      if (kind !== 'ceil' && q.d - b < 0.9) v += 8;
      for (const n of P) {
        if (kind === 'ceil') break;
        const x = Math.abs((n.x - p.x) * r.x + (n.z - p.z) * r.z),
          z = Math.abs((n.x - p.x) * f.x + (n.z - p.z) * f.z),
          hw = half(0.28, n.d),
          over = h + hw - Math.abs(q.a - n.a);
        if (x < w + 0.28 && z < b + 0.28) return;
        if (over > 0) v += q.d < n.d + 0.2 ? 6 * Math.min(1, over / (2 * hw)) : 1.2 * Math.min(1, over / (2 * h));
      }
      L.push({ R: down(l, e), v });
    };
  for (const g of [0, 0.35, 0.8, 1.3])
    for (const k of [side, -side])
      for (const e of [0, 0.5, 1.1]) put(k * (w + gap + g), e, g + e * 0.3 + (k === side ? 0 : 0.2));
  for (const e of [0, 0.4, 0.9, 1.5])
    for (const l of [0, side * 0.6, -side * 0.6, side * 1.2, -side * 1.2])
      put(l, b + gap + e, e * 0.5 + Math.abs(l) * 0.2);
  return L.sort((p, q) => p.v - q.v);
}
function startPlace(type, src, copy) {
  const P = src || copy ? party(src || copy) : null,
    G = copy ? partyCopy(P) : P;
  const tab = build.tool === 'open' && !src && !copy && buildSeen();
  if (mode === 'mon') setMode('3d');
  if (!tab) {
    if (small()) openPane(null);
    if (build.on || build.tool !== 'pick') buildTool('pick');
  }
  const s = cur(),
    a = s.A.face * DEG,
    o = G
      ? { ...G.lead }
      : {
          id: pieceId(),
          type,
          x: s.A.x + Math.sin(a) * 1.6,
          z: s.A.z + Math.cos(a) * 1.6,
          yaw: frontYaw(s),
          ...(PROPS[type].wall ? { fin: 'white' } : {}),
          ...(litNew(type) === undefined ? {} : { lit: litNew(type) }),
        };
  placing = { o, src: src ? o.id : null, P: G || party(o, [o]), from: copy ? P.base : null, riders: [] };
  selObj = null;
  const at = (x, z) => putAt(downAt({ x, z })),
    x0 = o.x,
    z0 = o.z;
  let placed = false;
  if (src) {
    placing.riders = G.was;
    placing.why = placeCheck(o, G.own);
  } // it stays where it is until it is told where to go
  else {
    const yaw = o.yaw;
    if (!copy) {
      const L = firstSpots(s, o);
      for (const see of [true, false])
        for (const q of placed ? [] : L) {
          o.yaw = yaw;
          putAt(q.R);
          placed =
            !placing.why &&
            (!q.on || (q.on === 'wall' ? landOf(o.type) === 'wall' || !!hostOf(o) : o.of === q.on)) &&
            (!see || inSight(o));
          if (placed) break;
          o.x = x0;
          o.z = z0;
          delete o.y;
          delete o.of;
        }
    }
    const c = copy && propDims(o),
      g = copy && ['open', 'wall'].includes(landOf(o.type)) ? wallAxis(P.lead) : null;
    if (g) at(o.x + g.x * (c.w + 0.15), o.z + g.z * (c.w + 0.15));
    else if (!placed) {
      o.yaw = yaw;
      at(o.x + (copy ? 0.5 : 0), o.z + (copy ? 0.5 : 0));
    }
    for (let r = 0.5; r < 6 && placing.why; r += 0.5)
      for (let k = 0; k < 8 && placing.why; k++)
        at(s.A.x + Math.sin((k * Math.PI) / 4) * r, s.A.z + Math.cos((k * Math.PI) / 4) * r);
    if (!copy && !placing.why && !inSight(o)) startInSight(o);
  }
  syncSet();
  syncBars();
  renderWorld();
  if (!src && mode === '3d' && !placing.why && !inSight(o)) stepBackFor(o);
}
const viewNow = () => {
  const q = $('#world').parentElement;
  return viewerBasis(Math.max(50, q.clientWidth), Math.max(50, q.clientHeight));
}; // the view as it stands, also before its next drawing
function inSight(o) {
  const V = viewNow(),
    b = boxOf(o),
    w = { x: b.x, y: b.y + b.h / 2, z: b.z },
    q = projW(V, w);
  return (
    dot(sub3(w, V.P), V.f) > 0.3 && q.x > 24 && q.x < V.W - 24 && q.y > (phone.matches ? 60 : 24) && q.y < V.cy * 2 - 12
  );
}
// a new piece starts where it can be seen (a wall lamp would begin on the wall nearest to person A, behind the eye): the wall or the floor in the middle of the picture, else round it
function startInSight(o) {
  const was = { ...o },
    V = viewNow();
  for (const y of [0.5, 0.36, 0.64])
    for (const x of [0.5, 0.35, 0.65, 0.2, 0.8]) {
      putAt(rayAt({ x: V.W * x, y: V.cy * 2 * y }, V));
      if (!placing.why && inSight(o)) return;
    }
  for (const k of Object.keys(o)) delete o[k];
  Object.assign(o, was);
  putAt(downAt(was));
}
// what hangs under a ceiling is above the edge of the picture when one looks down at the people on a wide screen: the view goes back, and lower, only as far as the piece needs to be in it with them
function stepBackFor(o) {
  const b = boxOf(o),
    s = cur(),
    was = { ...viewer },
    { W, H } = viewNow(),
    foot = phone.matches ? $('#placeBar').offsetHeight : 0,
    P = [
      [b.y, b.x, b.z],
      [b.y + b.h, b.x, b.z],
      ...subjKeys(s).flatMap(k => [0.5, 1.5].map(y => [footY(s[k]) + y, s[k].x, s[k].z])),
    ];
  let to = null;
  for (const el of [was.el, (was.el + 6) / 2, 6])
    for (let d = was.dist, hit = false; !hit && d < Math.min(was.dist * 3, to ? to.dist : 1e9); d *= 1.05)
      for (const ty of [was.ty, was.ty + 0.4, was.ty + 0.8]) {
        Object.assign(viewer, was, { el, dist: d, ty });
        const V = viewNow();
        if (
          !hit &&
          P.every(([y, x, z]) => {
            const w = { x, y, z },
              q = projW(V, w);
            return dot(sub3(w, V.P), V.f) > 0.5 && q.x > 24 && q.x < W - 24 && q.y > 64 && q.y < H - foot - 24;
          })
        ) {
          to = { ...viewer };
          hit = true;
        }
      }
  Object.assign(viewer, was);
  if (to) tweenViewer(to);
}
function putAt(R) {
  const P = placing,
    r = landOn(P.o, R, { skip: p => placingAway(p.id), turned: !!P.src || !!P.turned || !!P.from, first: !P.src }),
    q = partyAt(P.P, P.o);
  P.riders = q.list;
  P.lines = r.lines;
  P.why = r.why || placeCheck(P.o, P.P.own) || q.why;
}
// g: a spot of the plan; placeRay: a ray from the eye through the pointer
function movePlace(g) {
  if (placing && g) placeRay(downAt(g));
}
function placeRay(R) {
  if (!placing || !R) return;
  PLAN.wait = false;
  putAt(R);
  if (planTop() && landOf(placing.o.type) === 'open' && !hostOf(placing.o)) placing.why = '벽이 아니에요';
  syncBars();
  renderWorld();
}
// a door or a window turns to the wall's other side; what hangs on a wall does not turn
function rotPlace(d) {
  if (!placing) return;
  const o = placing.o,
    k = landOf(o.type);
  if (k === 'wall') return;
  if (k === 'open' && hostOf(o)) {
    if (o.back) delete o.back;
    else o.back = 1;
    o.yaw = ((o.yaw || 0) + 180) % 360;
  } else o.yaw = ((o.yaw || 0) + d + 360) % 360;
  placing.turned = true;
  const q = partyAt(placing.P, o);
  placing.riders = q.list;
  placing.why = placeCheck(o, placing.P.own) || q.why;
  syncBars();
  renderWorld();
}
function confirmPlace() {
  if (!placing) return;
  if (placing.why) {
    if (!planTop()) toast(placing.why);
    if (navigator.vibrate) navigator.vibrate(30);
    return;
  }
  const { o, src, riders, P: G, from } = placing,
    L = state.set.props;
  placing = null;
  if (src)
    for (const p of [o, ...riders]) {
      const q = findPiece(p.id),
        P = q ? sittersOf(q) : [];
      if (q) {
        putAs(q, p);
        if (p.back) q.back = 1;
        else delete q.back;
      }
      seatBack(P);
    }
  else L.push(o, ...riders);
  hangAll();
  [o.id, ...G.roots.map(r => r[0])].forEach(k => guessed(findPiece(k)));
  if (build.tool === 'open') build.id = o.id;
  else chooseAll(G.pick, false);
  if (navigator.vibrate) navigator.vibrate(12);
  changed(true, true);
  syncBars();
  if (mode !== 'top') topShow(...[o, ...riders].map(p => findPiece(p.id)));
  if (from) offerAgain({ a: from, b: spotOf(o) }, G.pick, 1);
  if (planTop() && !src && !from && PLAN.what === o.type) planPut(o.type, o.yaw);
}
const handName = () => (placing.P.pick.length > 1 ? `소품 ${placing.P.pick.length}개` : PROPS[placing.o.type].name); // what is in hand
function cancelPlace() {
  placing = null;
  syncBars();
  changed(false, true);
}
// the chosen piece turned by d degrees, with what stands on it
function turnPiece(o, d) {
  const k = landOf(o.type),
    R = ridersOf(o.id),
    P = [o, ...R].flatMap(sittersOf),
    a = spotOf(o);
  if (k === 'wall') return false;
  if (k === 'open' && hostOf(o)) {
    if (o.back) delete o.back;
    else o.back = 1;
    o.yaw = ((o.yaw || 0) + 180) % 360;
    return true;
  }
  o.yaw = +(((((o.yaw || 0) + d) % 360) + 360) % 360).toFixed(1);
  for (const r of R) putAs(r, carried(r, a, spotOf(o)));
  seatBack(P);
  return true;
}

/* ---------- what is drawn over the picture for the piece in hand and the chosen one ---------- */
// how far along the view ray through a point of the picture a piece is met (Infinity: missed). Its own shape counts first; the box round it is a last resort for thin things
function rayBox(m, V, o) {
  const R = rayAt(m, V),
    b = boxOf(o),
    t = rayBoxAt(R, b);
  if (t === Infinity) return Infinity;
  if (b.w * b.h * b.d < 0.03 || PROPS[o.type].wall || PROPS[o.type].flat) return t;
  const h = hitPiece(R, o);
  return h ? h.t : t + 60;
}
function boxRings(o) {
  const b = boxOf(o),
    f = footprint(o);
  return [f.map(q => ({ ...q, y: b.y + 0.01 })), f.map(q => ({ ...q, y: b.y + Math.max(b.h, 0.02) })), b];
}
// the chosen piece's box: its outline at its foot, and lighter lines up its sides and round its top (a wall on the plan: the line itself, planWalls)
function drawSelBox(ctx, toC, scr, o) {
  if (flat() && o.type === 'wall') return;
  const [f0, f1, b] = boxRings(o),
    lo = f0.map(toC),
    hi = f1.map(toC);
  if ([...lo, ...hi].some(q => q.z < 0.05)) return;
  const L = lo.map(scr),
    H = hi.map(scr);
  const loop = R => {
    R.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.closePath();
  };
  if (b.h > 0.05) {
    ctx.save();
    ctx.globalAlpha = 0.55;
    selStroke(
      ctx,
      () => {
        loop(H);
        L.forEach((p, i) => {
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(H[i].x, H[i].y);
        });
      },
      1,
    );
    ctx.restore();
  }
  selStroke(ctx, () => loop(L));
}
// while a piece is carried: tiles on the level it stands on, what it lines up with, and for one that hangs how high it is
function drawPlaceGrid(ctx, toC, scr, o, bad, lines) {
  const y0 = yOf(o),
    hung = ['wall', 'ceil'].includes(PROPS[o.type].on),
    seg = (a, b) => {
      const q1 = toC(a),
        q2 = toC(b);
      if (q1.z < 0.05 || q2.z < 0.05) return;
      const p1 = scr(q1),
        p2 = scr(q2);
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
    };
  const cx = Math.round(o.x / 0.5) * 0.5,
    cz = Math.round(o.z / 0.5) * 0.5,
    R = 2,
    y = (hung ? 0 : y0) + 0.004;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = -R; i <= R + 1e-6; i += 0.5) {
    const w = Math.sqrt(Math.max(0, R * R - i * i));
    seg({ x: cx + i, y, z: cz - w }, { x: cx + i, y, z: cz + w });
    seg({ x: cx - w, y, z: cz + i }, { x: cx + w, y, z: cz + i });
  }
  ctx.stroke();
  if (lines && lines.length) {
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = 'rgba(255,255,255,.85)';
    ctx.beginPath();
    for (const [a, b] of lines) seg({ ...a, y: y0 + 0.02 }, { ...b, y: y0 + 0.02 });
    ctx.stroke();
    ctx.setLineDash([]);
  }
  const fp = boxRings(o)[hung ? 1 : 0].map(toC);
  if (bad && fp.every(q => q.z > 0.05)) {
    const pts = fp.map(scr);
    ctx.beginPath();
    pts.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)));
    ctx.closePath();
    ctx.fillStyle = 'rgba(229,72,58,.32)';
    ctx.fill();
    ctx.strokeStyle = '#E5483A';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();
  if (hung && !bad) {
    const b = boxOf(o),
      a = toC({ x: b.x, y: 0, z: b.z }),
      c = toC({ x: b.x, y: b.y, z: b.z });
    if (a.z > 0.1 && c.z > 0.1) {
      const p = scr(a),
        q = scr(c);
      selStroke(
        ctx,
        () => {
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
        },
        1,
      );
      selTag(ctx, { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }, `${fmt(b.y, 2)}m`);
    }
  }
  if (!bad) drawSelBox(ctx, toC, scr, o);
} // where it fits: the same white box as a chosen piece
// a measure on the picture: white on a dark plate
function selTag(ctx, p, t) {
  ctx.save();
  ctx.font = '600 12px "Archivo Narrow", "Pretendard Variable", sans-serif';
  const w = ctx.measureText(t).width + 10;
  ctx.fillStyle = 'rgba(16,17,19,.82)';
  ctx.fillRect(p.x - w / 2, p.y - 9, w, 18);
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, p.x, p.y + 0.5);
  ctx.restore();
}
// what a press on the picture can take hold of: the pieces themselves, and the turning knob in front of the chosen one.
// Walls, floors, rugs, windows and doors fill the picture, so they answer only while the set panel is open (or once chosen)
const propBack = t => t === 'rug' || !!PROPS[t].flat || !!PROPS[t].wall || CUTS.has(t);
function pieceHandles(ctx, toC, scr, k) {
  const C = chosen(),
    open = PLAN.on || paneOn('set') || (many.on && C.length && propBack(C[0].type)),
    V = worldV;
  if (build.on) return;
  state.set.props.forEach(o => {
    const sel = C.includes(o);
    if (!sel && !open && propBack(o.type)) return;
    const b = boxOf(o),
      q = toC({ x: b.x, y: b.y + b.h, z: b.z }),
      p = q.z > 0.1 ? scr(q) : null,
      at = m => (p && Math.hypot(m.x - p.x, m.y - p.y) < 14 * k ? 0.5 : rayBox(m, V, o));
    worldHandles.push(
      flat()
        ? {
            t: 'obj',
            id: o.id,
            sel,
            x: p ? p.x : -1,
            y: p ? p.y : -1,
            hit: m => (planNear(o, m, V) < 90 ? 2 : 99),
            near: m => planNear(o, m, V),
          }
        : {
            t: 'obj',
            id: o.id,
            sel,
            x: p ? p.x : -1,
            y: p ? p.y : -1,
            hit: m => (at(m) < 1e6 ? 2 : 99),
            near: m => 1.2 + Math.min(6, at(m) * 0.02),
          },
    );
    if (!sel) return;
    drawSelBox(ctx, toC, scr, o);
    if (C.length > 1) return;
    drawPulls(ctx, toC, scr, k, o);
    if (
      (['wall', 'open'].includes(landOf(o.type)) && (hostOf(o) || PROPS[o.type].on)) ||
      (o.type === 'wall' && jointsOf(o).length) ||
      laidOn(o)
    )
      return; // what hangs in a wall, a wall joined to others and a floor laid to walls do not turn by themselves
    const th = (o.yaw || 0) * DEG,
      y = b.y + 0.02,
      far = b.d / 2 + (PROPS[o.type].top ? 0.3 : 0.6),
      rq = toC({ x: o.x + Math.sin(th) * far, y, z: o.z + Math.cos(th) * far }),
      cq = toC({ x: o.x + (Math.sin(th) * b.d) / 2, y, z: o.z + (Math.cos(th) * b.d) / 2 });
    if (rq.z > 0.1 && cq.z > 0.1) {
      const rp = scr(rq),
        cp = scr(cq);
      selStroke(
        ctx,
        () => {
          ctx.moveTo(cp.x, cp.y);
          ctx.lineTo(rp.x, rp.y);
        },
        1,
      );
      selKnob(ctx, rp);
      worldHandles.push({
        t: 'objrot',
        id: o.id,
        hit: m => (Math.hypot(m.x - rp.x, m.y - rp.y) < 12 * k ? 0 : 99),
        near: m => Math.hypot(m.x - rp.x, m.y - rp.y) / (12 * k),
      });
    }
  });
  if (C.length > 1 && C.some(stands)) {
    const m = midOf(C),
      th = (C[0].yaw || 0) * DEG,
      R = m.r + 0.4,
      cq = toC({ x: m.x, y: 0.02, z: m.z }),
      rq = toC({ x: m.x + Math.sin(th) * R, y: 0.02, z: m.z + Math.cos(th) * R }); // one knob turns them all about their middle
    if (rq.z > 0.1 && cq.z > 0.1) {
      const rp = scr(rq),
        cp = scr(cq);
      selStroke(
        ctx,
        () => {
          ctx.moveTo(cp.x, cp.y);
          ctx.lineTo(rp.x, rp.y);
        },
        1,
      );
      selKnob(ctx, rp);
      worldHandles.push({
        t: 'manyrot',
        hit: m => (Math.hypot(m.x - rp.x, m.y - rp.y) < 12 * k ? 0 : 99),
        near: m => Math.hypot(m.x - rp.x, m.y - rp.y) / (12 * k),
      });
    }
  }
}
// carrying the chosen piece: d = the drag, p = the pointer. What goes with it is taken from how it lay when the drag began
function dragPiece(d, p) {
  const o = findPiece(d.id);
  if (!o) return;
  if (!d.P) {
    d.P = party(o);
    d.seats = seatsIn(d.P);
  }
  const c = { ...o },
    r = landOn(c, rayAt({ x: p.x - d.off.x, y: p.y - d.off.y }, d.V), {
      skip: q => d.P.own.has(q.id),
      hold: planTop(),
    }),
    q = partyAt(d.P, c);
  d.ghost = c;
  d.lines = r.lines;
  d.why = r.why || placeCheck(c, d.P.own) || q.why;
  if (!d.why) lay(d.P, c, q.list, d.seats);
}

/* ---------- the set on paper and in the file ---------- */
// a door on the plan, in its own frame, z = the middle of its wall, th = how thick that is: its leaf and the way it swings, or the leaf that slides along the wall
function leafLines(p, th, z = 0) {
  const d = OPENINGS[p.type],
    q = holeOf(p),
    a = q.w / 2,
    s = p.flip ? -1 : 1,
    v = z + th / 2;
  if (d.k === 'slide')
    return [
      [
        [-a, v + 0.05],
        [a, v + 0.05],
      ],
      [
        [s * a, v + 0.05],
        [s * (a + q.w), v + 0.05],
      ],
    ];
  return ['door', 'glass', 'steel'].includes(d.k)
    ? (d.n === 2
        ? [
            [-a, 1, a],
            [a, -1, a],
          ]
        : [[-s * a, s, q.w]]
      ).flatMap(([h, t, w]) => [
        [
          [h, v],
          [h, v + w],
        ],
        Array.from({ length: 33 }, (_, i) => {
          const b = ((i / 32) * Math.PI) / 2;
          return [h + t * Math.cos(b) * w, v + Math.sin(b) * w];
        }),
      ])
    : [];
}
// the set in the crew's plan: walls solid with their real openings (a window with its glass, a door with its leaf and swing), furniture, platforms, what hangs above dashed
const hangs = p => p.type === 'ceil' || p.type === 'roof' || PROPS[p.type].on === 'ceil',
  planned = p => !PROPS[p.type].wall && !hangs(p) && p.type !== 'cyc'; // over one's head: dashed on a plan
function planSet(ctx, { X, Y, k, dark, pic }) {
  wallsMet();
  const rm = roomInfo(),
    L = state.set.props; // pic: the furniture drawn from its models (planPic); without it, boxes
  const at = (b, u, v) => {
    const a = (b.yaw || 0) * DEG;
    return [X(b.x + u * Math.cos(a) + v * Math.sin(a)), Y(b.z - u * Math.sin(a) + v * Math.cos(a))];
  };
  const ring = pts => {
      pts.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
      ctx.closePath();
    },
    path = pts => {
      ctx.beginPath();
      ring(pts);
    },
    line = (...p) => {
      ctx.beginPath();
      p.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
      ctx.stroke();
    };
  const box = (b, w = b.w, d = b.d) =>
      path([at(b, -w / 2, -d / 2), at(b, w / 2, -d / 2), at(b, w / 2, d / 2), at(b, -w / 2, d / 2)]),
    oval = b => {
      ctx.beginPath();
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * Math.PI * 2,
          q = at(b, (Math.cos(a) * b.w) / 2, (Math.sin(a) * b.d) / 2);
        i ? ctx.lineTo(...q) : ctx.moveTo(...q);
      }
    };
  if (pic) ctx.drawImage(pic.img, X(pic.x0), Y(pic.z1), (pic.x1 - pic.x0) * k, (pic.z1 - pic.z0) * k);
  const low = p => boxOf(p).h < 0.05,
    order = p => (PROPS[p.type].flat ? 0 : PROPS[p.type].plat ? 1 : PROPS[p.type].top ? 3 : 2);
  for (const p of L.filter(planned).sort((a, b) => order(a) - order(b))) {
    const b = boxOf(p);
    ctx.strokeStyle = low(p) ? '#CFCDC6' : '#99958B';
    ctx.lineWidth = 1;
    if (!pic) {
      (p.type === 'cyl' ? oval : box)(b);
      if (!low(p)) {
        ctx.fillStyle = '#F1F0EC';
        ctx.fill();
      }
      ctx.stroke();
    }
    if (['steps', 'stairs', 'ramp'].includes(p.type)) {
      const n = pic ? 0 : p.type === 'steps' ? stepsN(p) : p.type === 'stairs' ? 9 : 0;
      for (let i = 1; i < n; i++) {
        const v = b.d / 2 - (b.d * i) / n;
        line(at(b, -b.w / 2, v), at(b, b.w / 2, v));
      }
      const e = Math.min(b.w, b.d) * 0.18;
      line(at(b, 0, b.d * 0.38), at(b, 0, -b.d * 0.38));
      line(at(b, -e, -b.d * 0.38 + e), at(b, 0, -b.d * 0.38), at(b, e, -b.d * 0.38 + e));
    }
  } // the arrow goes up
  ctx.fillStyle = dark;
  ctx.strokeStyle = dark;
  const thin = 2.5 / k;
  if (rm) {
    const t = ROOM_T;
    ctx.beginPath();
    ctx.rect(X(rm.x0 - t), Y(rm.z1 + t), (rm.x1 - rm.x0 + 2 * t) * k, (rm.z1 - rm.z0 + 2 * t) * k);
    ctx.rect(X(rm.x0), Y(rm.z1), (rm.x1 - rm.x0) * k, (rm.z1 - rm.z0) * k);
    ctx.fill('evenodd');
  }
  for (const p of L) {
    if (p.type === 'cyc') {
      const b = boxOf(p);
      box(b);
      ctx.strokeStyle = '#99958B';
      ctx.lineWidth = 1;
      ctx.stroke();
      path([
        at(b, -b.w / 2, -b.d / 2),
        at(b, b.w / 2, -b.d / 2),
        at(b, b.w / 2, -b.d / 2 - Math.max(0.06, thin)),
        at(b, -b.w / 2, -b.d / 2 - Math.max(0.06, thin)),
      ]);
      ctx.fill();
    } else if (p.type === 'flat') {
      const b = { ...propDims(p), x: p.x, z: p.z, yaw: p.yaw };
      box(b, b.w, Math.max(b.d, thin));
      ctx.fill();
    }
  }
  ctx.beginPath();
  for (const p of L)
    if (p.type === 'wall') ring(wallFoot(p, Math.max(propDims(p).d, thin) / 2).map(q => [X(q.x), Y(q.z)]));
  ctx.fill(); // in one go, so that no seam shows where two meet
  for (const p of L.filter(p => WALLED[p.type])) {
    const d = OPENINGS[p.type],
      H = hostOf(p),
      q = holeOf(p),
      F = { x: p.x, z: p.z, yaw: p.yaw },
      z = H ? H.z : 0,
      th = Math.max(H ? H.t : propDims(p).d, thin),
      a = q.w / 2;
    if (!H) {
      ctx.fillStyle = dark;
      box(F, propDims(p).w, th);
      ctx.fill();
    }
    path([at(F, -a, z - th * 0.58), at(F, a, z - th * 0.58), at(F, a, z + th * 0.58), at(F, -a, z + th * 0.58)]);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1;
    line(at(F, -a, z - th / 2), at(F, -a, z + th / 2));
    line(at(F, a, z - th / 2), at(F, a, z + th / 2));
    if (d.sill !== undefined) {
      line(at(F, -a, z - th / 2), at(F, a, z - th / 2));
      line(at(F, -a, z + th / 2), at(F, a, z + th / 2));
      line(at(F, -a, z), at(F, a, z));
    } else if (!['door', 'glass', 'steel', 'hole', 'arch'].includes(d.k)) {
      if (d.k === 'bars' || d.k === 'shutter') ctx.setLineDash([3, 2]);
      line(at(F, -a, z), at(F, a, z));
      ctx.setLineDash([]);
    }
    for (const l of leafLines(p, th, z)) line(...l.map(([u, v]) => at(F, u, v)));
  }
  if (!pic)
    for (const p of L.filter(p => p.type === 'rail')) {
      const b = boxOf(p);
      ctx.lineWidth = 1.5;
      line(at(b, -b.w / 2, 0), at(b, b.w / 2, 0));
    }
  ctx.setLineDash([4, 3]);
  ctx.strokeStyle = '#99958B';
  ctx.lineWidth = 1;
  for (const p of L.filter(hangs)) {
    box(boxOf(p));
    ctx.stroke();
  }
  ctx.setLineDash([]);
}
// a file from anywhere: every size and height is a number within reason, every finish one there is; what is not is left out, so the piece takes its usual one
const fixNum = (o, k, lo, hi) => {
  if (o[k] === undefined) return;
  const v = typeof o[k] === 'boolean' || o[k] === null || o[k] === '' ? NaN : +o[k];
  if (Number.isFinite(v)) o[k] = clamp(v, lo, hi);
  else delete o[k];
};
function fixPiece(p) {
  const d = PROPS[p.type];
  if (typeof p.id !== 'string' || !p.id) p.id = pieceId();
  fixNum(p, 'yaw', -3600, 3600);
  fixNum(p, 'y', 0, 30);
  fixNum(p, 'drop', 0, 20);
  fixNum(p, 'open', 0, 100);
  for (const k of ['sx', 'sd', 'sh']) fixNum(p, k, d.free ? 0.01 : 0.1, d.free ? 200 : 10);
  for (const k of ['ww', 'wh', 'dw', 'dh']) fixNum(p, k, 0.2, 20);
  fixNum(p, 'sill', 0, 20);
  for (const [k, wall] of [
    ['fin', true],
    ['finB', true],
    ['mat', false],
  ])
    if (p[k] !== undefined && !surfOf(p[k], wall)) delete p[k];
  if (p.of !== undefined && typeof p.of !== 'string') delete p.of;
  for (const k of ['flip', 'back'])
    if (p[k] !== undefined) {
      if (p[k]) p[k] = 1;
      else delete p[k];
    }
  if (p.form !== undefined && p.form !== 'shed') delete p.form;
  for (const k of ['trim', 'trimB']) if (p[k] !== undefined && !(p.type === 'wall' && isTrim(p[k]))) delete p[k];
  if (p.tmat !== undefined && !surfOf(p.tmat)) delete p.tmat;
  if (p.lit !== undefined && p.lit !== 'auto') {
    if (!d.lamp || p.lit === null || !isFinite(+p.lit)) delete p.lit;
    else p.lit = clamp(+p.lit, 0, 100);
  }
  if (d.lamp) fixNum(p, 'K', 1000, 20000);
  else delete p.K;
  if (p.tint !== undefined && !tintRgb(p)) delete p.tint;
}
function fixRoom(r) {
  if (!surfOf(r.fin, true)) r.fin = 'white';
  if (r.floor !== undefined && !surfOf(r.floor)) delete r.floor;
  if (r.fins !== undefined) {
    const f = {};
    if (plainObj(r.fins)) for (const i of [0, 1, 2, 3]) if (surfOf(r.fins[i], true)) f[i] = r.fins[i];
    if (Object.keys(f).length) r.fins = f;
    else delete r.fins;
  }
  if (r.trim !== undefined && !isTrim(r.trim)) delete r.trim;
  if (r.trims !== undefined) {
    const f = {};
    if (plainObj(r.trims)) for (const i of [0, 1, 2, 3]) if (isTrim(r.trims[i])) f[i] = r.trims[i];
    if (Object.keys(f).length) r.trims = f;
    else delete r.trims;
  }
  if (r.tmat !== undefined && !surfOf(r.tmat)) delete r.tmat;
  return r;
}
