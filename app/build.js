/* 짓기: drawing the set by hand. Walls, openings, floors, shapes and paint in one panel tab (세트 › 짓기). A tap leaves a corner, a drag still turns the view;
   the last piece shows its size in numbers and a knob on every side that can be pushed or pulled. Walls whose ends meet stay joined: slide one and the others follow.
   Loaded after set.js and before main.js; it only declares things, and main.js calls buildInit(). */

/* ---------- joined walls ---------- */
const JOINT = 0.07; // metres: ends closer than this meet
const wallLen = o => {
  const d = propDims(o);
  return Math.max(0, d.w - d.d);
}; // corner to corner, along the middle of the wall
const crossOf = (A, B, a, b) => {
  const k = a.x * b.z - a.z * b.x;
  if (Math.abs(k) < 0.26) return null;
  const t = ((B.x - A.x) * b.z - (B.z - A.z) * b.x) / k;
  return { x: A.x + a.x * t, z: A.z + a.z * t };
}; // where two lines cross; null when they run (nearly) the same way
// the walls joined to this one. at: 0 | 1 = at that end of it, 't' = their end stands on its side; own: its own end stands on their side
function jointsOf(w) {
  const E = wallEnds(w),
    a = wallAxis(w),
    L = wallLen(w),
    t = propDims(w).d / 2 + JOINT,
    out = [],
    near = (p, q) => Math.hypot(p.x - q.x, p.z - q.z) < JOINT;
  for (const o of state.set.props) {
    if (o.type !== 'wall' || o.id === w.id || Math.abs(yOf(o) - yOf(w)) > 0.3) continue;
    const F = wallEnds(o),
      b = wallAxis(o),
      l = wallLen(o),
      T = propDims(o).d / 2 + JOINT;
    let n = out.length;
    for (const e of [0, 1]) {
      const at = near(F[e], E[0]) ? 0 : near(F[e], E[1]) ? 1 : null;
      if (at !== null) {
        out.push({ o, e, at });
        continue;
      }
      const u = (F[e].x - E[0].x) * a.x + (F[e].z - E[0].z) * a.z,
        v = Math.abs((F[e].x - E[0].x) * a.z - (F[e].z - E[0].z) * a.x);
      if (v < t && u > 0 && u < L) out.push({ o, e, at: 't' });
    }
    if (out.length === n)
      for (const e of [0, 1]) {
        const u = (E[e].x - F[0].x) * b.x + (E[e].z - F[0].z) * b.z,
          v = Math.abs((E[e].x - F[0].x) * b.z - (E[e].z - F[0].z) * b.x);
        if (v < T && u > 0 && u < l) out.push({ o, own: 1, at: e });
      }
  }
  return out;
}
// every wall that hangs together with this one
function wallGroup(w) {
  const seen = new Set([w.id]),
    out = [w];
  for (let i = 0; i < out.length; i++)
    for (const j of jointsOf(out[i]))
      if (!seen.has(j.o.id)) {
        seen.add(j.o.id);
        out.push(j.o);
      }
  return out;
}
// Floors, ceilings and roofs laid to walls go along when those move. For each side of one: where it lies, and the walls it was laid to: by a face or the middle of a wall along it
// (walls that run along at least half of it), or by the end of a wall that runs along the side next to it
const SLABS = new Set(['floor', 'ceil', 'roof']),
  laidOn = o => SLABS.has(o.type) && slabsOn().some(q => q.id === o.id),
  sideOn = (w, n, k) =>
    (k.end ? Math.max(...wallEnds(w).map(e => e.x * n.x + e.z * n.z)) : w.x * n.x + w.z * n.z) +
    (k.s * propDims(w).d) / 2;
function slabsOn() {
  const out = [],
    W = state.set.props.filter(p => p.type === 'wall'),
    dot = (p, n) => p.x * n.x + p.z * n.z;
  for (const o of state.set.props) {
    if (!SLABS.has(o.type)) continue;
    const dm = propDims(o),
      y = yOf(o),
      a = (o.yaw || 0) * DEG,
      r = { x: Math.cos(a), z: -Math.sin(a) },
      f = { x: Math.sin(a), z: Math.cos(a) },
      no = v => ({ x: -v.x, z: -v.z }),
      own = new Set(),
      near = W.filter(w => y > yOf(w) - 0.3 && y < yOf(w) + propDims(w).h + 0.3);
    const S = [
        [r, dm.w / 2, f, dm.d / 2],
        [no(r), dm.w / 2, f, dm.d / 2],
        [f, dm.d / 2, r, dm.w / 2],
        [no(f), dm.d / 2, r, dm.w / 2],
      ].map(([n, h, t, l]) => ({ n, t, l, c: dot(o, n) + h, on: [] })),
      lay = (s, w, end) => {
        for (const q of [1, 0, -1]) {
          const e = s.c - sideOn(w, s.n, { end, s: q });
          if (Math.abs(e) < 0.03) {
            s.on.push({ id: w.id, end, s: q, e });
            return true;
          }
        }
        return false;
      };
    for (const s of S) {
      const m = dot(o, s.t),
        L = [];
      let run = 0;
      for (const w of near) {
        if (Math.abs(dot(wallAxis(w), s.n)) > 0.01) continue;
        const u = wallEnds(w).map(e => dot(e, s.t) - m),
          over = Math.min(s.l, Math.max(...u)) - Math.max(-s.l, Math.min(...u));
        if (over > 0.05 && lay(s, w, false)) {
          run += over;
          L.push(w);
        }
      }
      if (run < s.l) s.on = [];
      else L.forEach(w => own.add(w));
    }
    for (const s of S) for (const w of own) if (Math.abs(dot(wallAxis(w), s.n)) > 0.9999) lay(s, w, true);
    if (own.size) out.push({ id: o.id, S });
  }
  return out;
}
// … and after it: each side goes as far out as the furthest of its walls
function slabsFit(L) {
  for (const { id, S } of L) {
    const o = findPiece(id);
    if (!o) continue;
    const [a, b, c, d] = S.map(s => {
        const P = s.on
          .map(k => [findPiece(k.id), k])
          .filter(([w]) => w)
          .map(([w, k]) => sideOn(w, s.n, k) + k.e);
        return P.length ? Math.max(...P) : s.c;
      }),
      r = S[0].n,
      f = S[2].n,
      u = (a - b) / 2,
      v = (c - d) / 2;
    if (a + b < 0.1 || c + d < 0.1) continue;
    for (const [k, q] of Object.entries({ x: r.x * u + f.x * v, z: r.z * u + f.z * v, sx: a + b, sd: c + d }))
      if (Math.abs(q - (o[k] ?? 0)) > 1e-4) o[k] = +q.toFixed(4);
  }
}
// a wall between two corners; its openings stay where they are, moved only as far as it takes to keep them inside it
function wallPut(w, p, q) {
  const dm = propDims(w),
    L = Math.hypot(q.x - p.x, q.z - p.z),
    a = wallAxis(w),
    set = state.set.props.filter(o => WALLED[o.type] && inWall(o, w)),
    on = state.set.props.filter(o => o.of === w.id && PROPS[o.type].on === 'wall');
  if ((q.x - p.x) * a.x + (q.z - p.z) * a.z < 0.9999 * L)
    w.yaw = +((((Math.atan2(-(q.z - p.z), q.x - p.x) / DEG) % 360) + 360) % 360).toFixed(2);
  w.x = +((p.x + q.x) / 2).toFixed(4);
  w.z = +((p.z + q.z) / 2).toFixed(4);
  w.sx = +(L + dm.d).toFixed(4);
  const b = wallAxis(w);
  for (const o of [...set, ...on]) {
    const W = (WALLED[o.type] ? holeOf(o).w : propDims(o).w) / 2,
      lim = Math.max(0, w.sx / 2 - W),
      u = (o.x - w.x) * b.x + (o.z - w.z) * b.z,
      c = clamp(u, -lim, lim);
    if (Math.abs(c - u) > 1e-4) {
      o.x = +(o.x + b.x * (c - u)).toFixed(4);
      o.z = +(o.z + b.z * (c - u)).toFixed(4);
    }
  }
}
// what a slide starts from: where every wall it moves stood, and what goes with the wall itself
const slideFrom = w => ({
  id: w.id,
  J: jointsOf(w).map(j => ({ ...j, id: j.o.id, o: undefined, E: wallEnds(j.o), ax: wallAxis(j.o) })),
  E: wallEnds(w),
  a: wallAxis(w),
  f: { x: Math.sin((w.yaw || 0) * DEG), z: Math.cos((w.yaw || 0) * DEG) },
  at: spotOf(w),
  R: ridersOf(w.id).map(r => ({ ...r })),
});
// slide a wall by d metres along the way it faces. Walls joined to it get longer or shorter, and keep their direction. false: one of them would vanish
function slideWall(S, d) {
  const w = findPiece(S.id);
  if (!w) return false;
  const P = { x: S.E[0].x + S.f.x * d, z: S.E[0].z + S.f.z * d },
    E = S.E.map(e => ({ x: e.x + S.f.x * d, z: e.z + S.f.z * d })),
    todo = new Map();
  for (const j of S.J) {
    const c = crossOf(P, j.E[0], S.a, j.ax);
    if (!c) continue;
    if (j.at !== 't') E[j.at] = c;
    if (!j.own) {
      const F = todo.get(j.id) || { E: [...j.E], ax: j.ax };
      F.E[j.e] = c;
      todo.set(j.id, F);
    }
  }
  const runs = (p, q, a) => (q.x - p.x) * a.x + (q.z - p.z) * a.z > 0.1;
  if (!runs(E[0], E[1], S.a) || [...todo.values()].some(F => !runs(F.E[0], F.E[1], F.ax))) return false;
  putAs(w, { ...S.at, y: S.at.y || undefined, of: w.of });
  for (const r of S.R) {
    const p = findPiece(r.id);
    if (p) putAs(p, r);
  }
  w.x = S.at.x + S.f.x * d;
  w.z = S.at.z + S.f.z * d;
  for (const r of S.R) {
    const p = findPiece(r.id);
    if (p) putAs(p, carried(r, S.at, spotOf(w)));
  }
  wallPut(w, E[0], E[1]);
  for (const [id, F] of todo) {
    const o = findPiece(id);
    if (o) wallPut(o, F.E[0], F.E[1]);
  }
  return true;
}
// a wall's length in numbers: its far end moves, and what is joined there moves along with it
function setLen(w, L) {
  const E = wallEnds(w),
    a = wallAxis(w),
    J = jointsOf(w),
    end = J.some(j => j.at === 1) && !J.some(j => j.at === 0) ? 0 : 1,
    d = L - wallLen(w),
    side = J.find(j => j.at === end && Math.abs(crossDir(a, wallAxis(j.o))) > 0.95),
    one = end ? 1 : -1;
  if (side) {
    const S = slideFrom(side.o);
    if (slideWall(S, (S.f.x * a.x + S.f.z * a.z) * d * one)) return;
  }
  const F = [...E];
  F[end] = { x: E[end].x + a.x * d * one, z: E[end].z + a.z * d * one };
  wallPut(w, F[0], F[1]);
}
const crossDir = (a, b) => a.x * b.z - a.z * b.x;

/* ---------- a piece in numbers ---------- */
// what can be typed for a piece: [key, word, metres, least, most]
function numsOf(o) {
  const dm = propDims(o),
    t = o.type;
  if (WALLED[t]) {
    const q = holeOf(o),
      win = OPENINGS[t].sill !== undefined;
    return [['w', '너비', q.w, 0.3, 6], ['h', '높이', q.h, 0.3, 5], ...(win ? [['sill', '창턱', q.y, 0, 3]] : [])];
  }
  if (t === 'wall')
    return [
      ['len', '길이', wallLen(o), 0.1, 60],
      ['h', '높이', dm.h, 0.2, 12],
      ['d', '두께', dm.d, 0.03, 1],
    ];
  if (t === 'rail')
    return [
      ['w', '길이', dm.w, 0.3, 60],
      ['h', '높이', dm.h, 0.3, 3],
    ];
  if (t === 'floor')
    return [
      ['w', '가로', dm.w, 0.1, 60],
      ['d', '세로', dm.d, 0.1, 60],
    ];
  if (t === 'ceil')
    return [
      ['w', '가로', dm.w, 0.2, 60],
      ['d', '세로', dm.d, 0.2, 60],
      ['y', '높이', yOf(o), 1.5, 12],
    ];
  return [
    ['w', '가로', dm.w, 0.05, 60],
    ['d', '세로', dm.d, 0.05, 60],
    ['h', '높이', dm.h, 0.03, 12],
  ];
}
function setNum(o, k, v) {
  const row = numsOf(o).find(r => r[0] === k);
  if (!row || !Number.isFinite(v)) return false;
  v = +clamp(v, row[3], row[4]).toFixed(3);
  const was = propDims(o),
    t = o.type,
    d = PROPS[t],
    laid = t === 'wall' ? slabsOn() : [];
  if (WALLED[t]) {
    const win = OPENINGS[t].sill !== undefined;
    o[{ w: win ? 'ww' : 'dw', h: win ? 'wh' : 'dh', sill: 'sill' }[k]] = v;
  } else if (k === 'len') setLen(o, v);
  else if (k === 'y') setY(o, v, o.of);
  else {
    const s = { w: 'sx', d: 'sd', h: 'sh' }[k];
    if (t === 'wall' && k === 'd') {
      const L = wallLen(o);
      o.sd = v;
      o.sx = +(L + v).toFixed(4);
    } else o[s] = d.free ? v : +(v / d[k]).toFixed(4);
    if (k === 'h') raise(o, was);
    else reseat(o, was);
  }
  slabsFit(laid);
  return true;
}
// what stands on a piece goes up or down with its top; what hangs on it stays
function raise(o, was) {
  const d = propDims(o).h - was.h;
  for (const p of state.set.props)
    if (p.of === o.id && PROPS[p.type].on !== 'wall' && p.type !== 'curtain') {
      const a = spotOf(p),
        R = ridersOf(p.id);
      setY(p, yOf(p) + d, o.id);
      for (const r of R) putAs(r, carried(r, a, spotOf(p)));
    }
}

/* ---------- pushing and pulling: a knob on each side ---------- */
// k: which side ('x' along it, 'z' across, 'y' its top or its sill, 'n' the whole wall) · p: where the knob is · n: the way it goes
function pullsOf(o) {
  const d = PROPS[o.type],
    t = o.type;
  if (!(d.free || d.wall)) return [];
  const b = boxOf(o),
    a = (o.yaw || 0) * DEG,
    r = { x: Math.cos(a), y: 0, z: -Math.sin(a) },
    f = { x: Math.sin(a), y: 0, z: Math.cos(a) },
    y = b.y,
    mid = y + b.h / 2,
    out = [];
  const at = (u, h, v) => ({ x: b.x + r.x * u + f.x * v, y: h, z: b.z + r.z * u + f.z * v }),
    put = (k, s, p, n) => out.push({ k, s, p, n: { x: n.x * s, y: n.y * s, z: n.z * s } }),
    UPW = { x: 0, y: 1, z: 0 };
  if (WALLED[t]) {
    const q = holeOf(o),
      z = 0,
      y0 = yOf(o) + q.y;
    for (const s of [1, -1]) put('x', s, at((s * q.w) / 2, y0 + q.h / 2, z), r);
    put('y', 1, at(0, y0 + q.h, z), UPW);
    if (OPENINGS[t].sill !== undefined) put('y', -1, at(0, y0, z), UPW);
    return out;
  }
  if (t === 'wall') {
    const J = jointsOf(o),
      h = Math.min(mid, y + 1.2);
    for (const s of [1, -1]) if (!J.some(j => j.at === (s > 0 ? 1 : 0))) put('x', s, at((s * b.w) / 2, h, 0), r);
    if (J.length) for (const s of [1, -1]) put('n', s, at(0, h, (s * b.d) / 2), f);
    put('y', 1, at(0, y + b.h, 0), UPW);
    return out;
  }
  const flat = t === 'floor' || t === 'ceil',
    h = flat ? y + b.h : t === 'cyc' ? y + 0.02 : mid;
  for (const s of [1, -1]) put('x', s, at((s * b.w) / 2, h, 0), r);
  if (t !== 'rail' && t !== 'flat') for (const s of [1, -1]) put('z', s, at(0, h, (s * b.d) / 2), f);
  if (!flat) put('y', 1, at(0, y + b.h, t === 'cyc' ? -b.d / 2 : 0), UPW);
  return out;
}
// the knobs of a piece on the picture, those on sides that face the eye
function drawPulls(ctx, toC, scr, k, o) {
  const V = worldV,
    drag = wDrag && wDrag.t === 'pull' && wDrag.id === o.id ? wDrag : null,
    on = [],
    solid = PROPS[o.type].free && !['wall', 'rail', 'floor', 'ceil'].includes(o.type),
    hotOf = h => drag && drag.k === h.k && drag.s === h.s;
  // the height comes first, then the faces turned most to the eye; a small piece seen from afar shows only the knobs a finger can tell apart
  for (const [h, eye] of pullsOf(o)
    .map(h => [h, (V.P.x - h.p.x) * h.n.x + (V.P.y - h.p.y) * h.n.y + (V.P.z - h.p.z) * h.n.z])
    .sort((a, b) => !!hotOf(b[0]) - !!hotOf(a[0]) || (b[0].k === 'y') - (a[0].k === 'y') || b[1] - a[1])) {
    const q = toC(h.p),
      e = toC({ x: h.p.x + h.n.x * 0.5, y: h.p.y + h.n.y * 0.5, z: h.p.z + h.n.z * 0.5 }),
      hot = hotOf(h);
    if (q.z < 0.1 || e.z < 0.1) continue;
    const p = scr(q),
      g = scr(e),
      L = Math.hypot(g.x - p.x, g.y - p.y);
    if (
      !hot &&
      (L < 7 ||
        (eye < 0 && h.k !== 'y' && (solid || h.k === 'n')) ||
        on.some(c => Math.hypot(c.x - p.x, c.y - p.y) < 20 * k))
    )
      continue;
    on.push(p);
    const u = { x: (g.x - p.x) / (L || 1), y: (g.y - p.y) / (L || 1) };
    selStroke(
      ctx,
      () => {
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + u.x * 15, p.y + u.y * 15);
        ctx.moveTo(p.x + u.x * 15 - (u.x * 5 + u.y * 4), p.y + u.y * 15 - (u.y * 5 - u.x * 4));
        ctx.lineTo(p.x + u.x * 15, p.y + u.y * 15);
        ctx.lineTo(p.x + u.x * 15 - (u.x * 5 - u.y * 4), p.y + u.y * 15 - (u.y * 5 + u.x * 4));
      },
      1.5,
    );
    selKnob(ctx, p);
    // on the plan the middle of a small piece stays free to carry it by, a door under a finger above all
    const span = !planTop()
        ? 0
        : h.k === 'x'
          ? WALLED[o.type]
            ? holeOf(o).w
            : boxOf(o).w
          : h.k === 'z'
            ? boxOf(o).d
            : 0,
      deep = span ? span * L * 0.35 : 1e3,
      hit = m =>
        (p.x - m.x) * u.x + (p.y - m.y) * u.y > deep
          ? 99
          : Math.min(Math.hypot(m.x - p.x, m.y - p.y), Math.hypot(m.x - p.x - u.x * 10, m.y - p.y - u.y * 10));
    worldHandles.push({ t: 'pull', id: o.id, h, hit: m => (hit(m) < 13 * k ? 0 : 99), near: m => hit(m) / (13 * k) });
    if (hot) drag.at = { x: p.x + u.x * 34, y: p.y + u.y * 34 };
  }
  if (drag && drag.at) selTag(ctx, drag.at, drag.txt || '');
}
// how far along its way the pointer has carried a knob: the spot of that line nearest the ray through the pointer
function pullAlong(R, p, n) {
  const w = { x: R.P.x - p.x, y: R.P.y - p.y, z: R.P.z - p.z },
    b = R.D.x * n.x + R.D.y * n.y + R.D.z * n.z,
    d = R.D.x * w.x + R.D.y * w.y + R.D.z * w.z,
    e = n.x * w.x + n.y * w.y + n.z * w.z,
    k = 1 - b * b;
  return k < 0.004 ? null : (e - b * d) / k;
}
function startPull(h, p, V, base) {
  const o = findPiece(h.id),
    s0 = pullAlong(rayAt(p, V), h.h.p, h.h.n);
  return {
    t: 'pull',
    id: h.id,
    k: h.h.k,
    s: h.h.s,
    p0: h.h.p,
    n: h.h.n,
    V,
    base,
    s0: s0 || 0,
    o0: JSON.parse(JSON.stringify(o)),
    R0: ridersOf(o.id).map(r => ({ ...r })),
    S: h.h.k === 'n' ? slideFrom(o) : null,
    laid: o.type === 'wall' && h.h.k !== 'y' ? slabsOn() : [],
    lines: pullLines(o, h.h),
  };
}
// the faces that run the same way as the one being pulled: it stops flush with them
function pullLines(o, h) {
  if (h.k === 'y')
    return state.set.props
      .filter(p => p.id !== o.id && PROPS[p.type].free && !['floor', 'rail'].includes(p.type))
      .map(p => yOf(p) + propDims(p).h)
      .concat((roomInfo() || {}).h || []);
  const n = h.n,
    out = [];
  for (const W of wallFaces())
    if ((W.w || {}).id !== o.id && Math.abs(Math.abs(W.n.x * n.x + W.n.z * n.z) - 1) < 0.002)
      out.push(W.x * n.x + W.z * n.z);
  for (const p of state.set.props) {
    if (p.id === o.id || !PROPS[p.type].free || p.type === 'wall') continue;
    const b = boxOf(p),
      a = b.yaw * DEG;
    for (const [x, z, l] of [
      [Math.cos(a), -Math.sin(a), b.w / 2],
      [Math.sin(a), Math.cos(a), b.d / 2],
    ])
      if (Math.abs(Math.abs(x * n.x + z * n.z) - 1) < 0.002)
        for (const s of [1, -1]) out.push((b.x + x * l * s) * n.x + (b.z + z * l * s) * n.z);
  }
  return out;
}
function dragPull(d, p) {
  const o = findPiece(d.id),
    s1 = pullAlong(rayAt(p, d.V), d.p0, d.n);
  if (!o || s1 === null) return;
  const from = d.k === 'y' ? d.p0.y * d.n.y : d.p0.x * d.n.x + d.p0.z * d.n.z,
    tol = clamp((12 / d.V.fp) * Math.hypot(d.p0.x - d.V.P.x, d.p0.y - d.V.P.y, d.p0.z - d.V.P.z), 0.02, 0.25);
  let m = s1 - d.s0,
    best = tol,
    hit = null;
  for (const l of d.lines) {
    const e = (d.k === 'y' ? l * d.n.y : l) - from;
    if (Math.abs(e - m) < best) {
      best = Math.abs(e - m);
      hit = e;
    }
  }
  if (hit !== null) m = hit;
  const M = v => fmt(v, 2) + 'm',
    grid = v => (hit !== null ? +v.toFixed(3) : Math.round(v / 0.05) * 0.05),
    back = () => {
      for (const k of Object.keys(o)) delete o[k];
      Object.assign(o, JSON.parse(JSON.stringify(d.o0)));
      for (const r of d.R0) {
        const q = findPiece(r.id);
        if (q) putAs(q, r);
      }
    };
  if (d.k === 'n') {
    const g = hit !== null ? m : Math.round(m / 0.05) * 0.05;
    slideWall(d.S, g * d.s);
    slabsFit(d.laid);
    d.txt = (g < 0 ? '−' : '') + M(Math.abs(g));
    return;
  }
  back();
  const was = propDims(o),
    q = WALLED[o.type] && holeOf(o);
  if (d.k === 'y') {
    if (q) {
      if (d.s > 0) {
        const h = Math.max(0.3, grid(q.h + m));
        setNum(o, 'h', h);
        d.txt = M(h);
      } else {
        const top = q.y + q.h,
          y = clamp(grid(q.y - m), 0, top - 0.3);
        o.sill = +y.toFixed(3);
        o.wh = +(top - y).toFixed(3);
        d.txt = M(y);
      }
    } else {
      const h = Math.max(0.03, grid(was.h + m));
      setNum(o, 'h', h);
      d.txt = M(propDims(o).h);
    }
    return;
  }
  // one side moves, the other stays: the middle goes half as far
  const ax = d.k,
    w0 = q ? q.w : ax === 'x' ? was.w : was.d,
    w1 = Math.max(q ? 0.3 : 0.05, grid(w0 + m)),
    e = ((w1 - w0) / 2) * d.s,
    a = (o.yaw || 0) * DEG,
    n = ax === 'x' ? { x: Math.cos(a), z: -Math.sin(a) } : { x: Math.sin(a), z: Math.cos(a) };
  if (o.type === 'wall') {
    const E = wallEnds(o),
      A = wallAxis(o),
      L = Math.max(0.1, grid(wallLen(o) + m)),
      dl = L - wallLen(o),
      F = [...E];
    if (d.s > 0) F[1] = { x: E[1].x + A.x * dl, z: E[1].z + A.z * dl };
    else F[0] = { x: E[0].x - A.x * dl, z: E[0].z - A.z * dl };
    wallPut(o, F[0], F[1]);
    slabsFit(d.laid);
    d.txt = M(L);
    return;
  }
  if (q) {
    const win = OPENINGS[o.type].sill !== undefined;
    o[win ? 'ww' : 'dw'] = +w1.toFixed(3);
  } else
    o[ax === 'x' ? 'sx' : 'sd'] = +(PROPS[o.type].free ? w1 : w1 / PROPS[o.type][ax === 'x' ? 'w' : 'd']).toFixed(4);
  o.x = +(o.x + n.x * e).toFixed(4);
  o.z = +(o.z + n.z * e).toFixed(4);
  d.txt = M(w1);
}

/* ---------- drawing ---------- */
const B_LINE = new Set(['wall', 'rail']); // drawn from corner to corner; everything else between two opposite corners
const drawType = () =>
  build.tool === 'wall' ? 'wall' : build.tool === 'floor' ? 'floor' : build.tool === 'block' ? build.shape : null;
const buildSeen = () =>
  PLAN.on ||
  (pane === 'set' &&
    (inspX ? !inspFocus && openList(inspOpenK.set).includes('set:build') : paneTabSel.set === 'build'));
// where a press falls: on the floor or on top of what one can stand on; the next corners stay on that level
// where the next corner would stand. After a typed length nothing is shown until the pointer moves or the next number comes
const buildAim = () => (build.still && !build.typed ? null : build.hover);
function buildAt(p, V) {
  build.still = false;
  const R = rayAt(p, V),
    a = build.pts[0],
    q = a ? planeAt(R, a.y || 0) : landAt(R, false, () => false);
  return (
    q && {
      x: q.x,
      z: q.z,
      y: q.y > 0.012 ? +q.y.toFixed(3) : 0,
      of: q.of || null,
      tol: clamp(((coarse.matches ? 24 : 14) / V.fp) * (q.t || 6), 0.04, 0.35),
    }
  );
}
function buildEnds() {
  const out = [];
  for (const w of state.set.props) if (w.type === 'wall') out.push(...wallEnds(w));
  if (B_LINE.has(drawType()) && build.pts.length > 2) out.push(build.pts[0]);
  return out;
}
// pulled to a corner, a wall, a right angle, the line of another corner, then a 5 cm grid
function buildSnap(g) {
  if (!g) return null;
  if (buildFree)
    return { x: +g.x.toFixed(3), z: +g.z.toFixed(3), y: g.y || 0, of: (build.pts[0] || {}).of || null, snap: null };
  const tol = g.tol ?? 0.35,
    last = B_LINE.has(drawType()) && build.pts[build.pts.length - 1],
    at = (x, z, snap, ex) => ({ x: +x.toFixed(3), z: +z.toFixed(3), y: g.y || 0, of: g.of || null, snap, ...ex });
  const E = buildEnds();
  let best = null,
    bd = tol;
  for (const q of E) {
    const d = Math.hypot(q.x - g.x, q.z - g.z);
    if (d < bd) {
      bd = d;
      best = q;
    }
  }
  if (best) return at(best.x, best.z, 'end');
  if (last) {
    const dx = g.x - last.x,
      dz = g.z - last.z,
      L = Math.hypot(dx, dz),
      a = Math.atan2(dz, dx) / DEG,
      n = Math.round(a / 15) * 15;
    if (L > 0.05 && Math.abs(a - n) < 6) {
      const ux = Math.cos(n * DEG),
        uz = Math.sin(n * DEG),
        kind = n % 90 === 0 ? 'right' : 'angle';
      let l = Math.round((dx * ux + dz * uz) / 0.05) * 0.05,
        line = null,
        b2 = Math.min(tol, 0.25);
      for (const q of E.concat(build.pts.slice(0, -1))) {
        const t = (q.x - last.x) * ux + (q.z - last.z) * uz;
        if (t > 0.05 && Math.abs(t - (dx * ux + dz * uz)) < b2) {
          b2 = Math.abs(t - (dx * ux + dz * uz));
          l = t;
          line = q;
        }
      }
      return at(
        last.x + ux * l,
        last.z + uz * l,
        kind,
        line && Math.hypot(line.x - last.x - ux * l, line.z - last.z - uz * l) > 0.05 ? { line } : {},
      );
    }
  }
  // onto the side of a wall that is already there
  if (B_LINE.has(drawType()))
    for (const w of state.set.props) {
      if (w.type !== 'wall') continue;
      const [e] = wallEnds(w),
        a = wallAxis(w),
        u = (g.x - e.x) * a.x + (g.z - e.z) * a.z,
        v = (g.x - e.x) * a.z - (g.z - e.z) * a.x;
      if (u > 0 && u < wallLen(w) && Math.abs(v) < Math.max(tol * 0.7, propDims(w).d / 2)) {
        const l = Math.round(u / 0.05) * 0.05;
        return at(e.x + a.x * l, e.z + a.z * l, 'wall');
      }
    }
  return at(Math.round(g.x / 0.05) * 0.05, Math.round(g.z / 0.05) * 0.05, null);
}
function buildAdd(...L) {
  const why = L.map(o => placeCheck(o, null)).find(Boolean);
  if (why) {
    toast(why);
    if (navigator.vibrate) navigator.vibrate(30);
    return false;
  }
  let askew = false;
  build.laid = [];
  for (const o of L) {
    state.set.props.push(o);
    if (o.type !== 'wall') continue;
    const F = roomFloors(o);
    askew = askew || build.askew;
    state.set.props.push(...F);
    build.laid.push(...F);
  }
  build.askew = askew;
  build.id = L[L.length - 1].id;
  if (navigator.vibrate) navigator.vibrate(10);
  changed(true, true);
  planSee(L.flatMap(wallFlush));
  if (mode !== 'top') topShow(...L.flatMap(footprint));
  return true;
}
// what of a new wall is not there yet: the stretches of it that no wall on the same line covers. on: one that does
function freeRuns(a, p) {
  const L = Math.hypot(p.x - a.x, p.z - a.z),
    u = { x: (p.x - a.x) / L, z: (p.z - a.z) / L };
  let R = [[0, L]],
    on = null;
  for (const w of state.set.props) {
    if (w.type !== 'wall' || Math.abs(yOf(w) - (a.y || 0)) > 0.3) continue;
    const [e, f] = wallEnds(w),
      b = wallAxis(w);
    if (Math.abs(u.x * b.z - u.z * b.x) > 0.02 || Math.abs((e.x - a.x) * u.z - (e.z - a.z) * u.x) > JOINT) continue;
    const s = [e, f].map(q => (q.x - a.x) * u.x + (q.z - a.z) * u.z).sort((m, n) => m - n);
    if (s[1] <= 0.02 || s[0] >= L - 0.02) continue;
    on = w.id;
    R = R.flatMap(([m, n]) =>
      s[1] <= m + 0.02 || s[0] >= n - 0.02
        ? [[m, n]]
        : [
            [m, s[0]],
            [s[1], n],
          ].filter(([x, y]) => y - x > 0.1),
    );
  }
  return {
    on,
    runs: R.map(q => q.map(t => ({ ...a, x: +(a.x + u.x * t).toFixed(3), z: +(a.z + u.z * t).toFixed(3) }))),
  };
}
const sameWall = (a, p) => {
  const same = (u, v) => Math.hypot(u.x - v.x, u.z - v.z) < 0.05;
  return state.set.props.some(w => {
    if (w.type !== 'wall') return false;
    const [e0, e1] = wallEnds(w);
    return (same(e0, a) && same(e1, p)) || (same(e0, p) && same(e1, a));
  });
};
const lineOf = (type, a, p, more) => {
  const L = Math.hypot(p.x - a.x, p.z - a.z),
    t = type === 'wall' ? BUILD_T : 0;
  return {
    id: pieceId(),
    type,
    x: +((a.x + p.x) / 2).toFixed(3),
    z: +((a.z + p.z) / 2).toFixed(3),
    yaw: +((((Math.atan2(-(p.z - a.z), p.x - a.x) / DEG) % 360) + 360) % 360).toFixed(2),
    sx: +(L + t).toFixed(3),
    sh: build.h[type],
    ...(t ? { sd: t, fin: 'white', trim: 'a', trimB: 'a' } : { mat: build.mats[type] || MAT0[type] }),
    ...(a.y ? { y: a.y, of: a.of || undefined } : {}),
    ...more,
  };
};
// a shape between two opposite corners
function rectOf(type, a, p) {
  const dx = p.x - a.x,
    dz = p.z - a.z,
    W = Math.abs(dx),
    D = Math.abs(dz),
    o = {
      id: pieceId(),
      type,
      x: +((a.x + p.x) / 2).toFixed(3),
      z: +((a.z + p.z) / 2).toFixed(3),
      yaw: 0,
      sx: +W.toFixed(3),
      sd: +D.toFixed(3),
      mat: build.mats[type] || MAT0[type] || 'white',
    },
    turn = q => {
      o.yaw = q;
      if (q % 180) [o.sx, o.sd] = [o.sd, o.sx];
    };
  if (type !== 'floor') o.sh = type === 'ceil' ? 0.1 : build.h[type];
  if (a.y) {
    o.y = a.y;
    if (a.of) o.of = a.of;
  }
  if (type === 'steps' || type === 'ramp') turn(W > D ? (dx > 0 ? 270 : 90) : dz > 0 ? 180 : 0); // it climbs from the first corner to the second
  if (type === 'roof' && D > W) turn(90);
  if (type === 'roof' || type === 'ceil') {
    o.y = +wallsTop(o).toFixed(3);
    delete o.of;
  }
  if (type === 'cyc') {
    const c = cur().cam,
      x = o.x - c.x,
      z = o.z - c.z;
    turn(Math.abs(x) > Math.abs(z) ? (x > 0 ? 270 : 90) : z > 0 ? 180 : 0);
  } // its wall is the side away from the camera
  return o;
}
// how high the walls under a roof or a ceiling are
function wallsTop(o) {
  const f = footprint({ ...o, y: 0 }),
    T = state.set.props.filter(w => w.type === 'wall' && overlap(f, footprint(w))).map(w => yOf(w) + propDims(w).h);
  return T.length ? Math.max(...T) : build.h.wall;
}
function buildTap(g) {
  const type = drawType();
  if (!type) return;
  const p = buildSnap(g);
  if (!p) return;
  const pts = build.pts;
  build.typed = '';
  if (!pts.length) {
    pts.push(p);
    build.id = null;
    syncBuild();
    return;
  }
  const a = pts[pts.length - 1],
    dx = p.x - a.x,
    dz = p.z - a.z,
    L = Math.hypot(dx, dz);
  if (B_LINE.has(type)) {
    if (L < 0.1) return buildCut(); // the same spot again: this line is finished
    const { runs, on } = type === 'wall' ? freeRuns(a, p) : { runs: [[a, p]] };
    build.laid = [];
    if (runs.length && !buildAdd(...runs.map(([u, v]) => lineOf(type, u, v)))) {
      syncBuild();
      return;
    } // along a wall that stands only the gaps are built; where it stands all the way the line just goes on
    const closed = pts.length > 2 && Math.hypot(p.x - pts[0].x, p.z - pts[0].z) < 0.01,
      laid = build.laid.length;
    if (closed || laid) {
      build.pts = [];
      if (planTop()) build.id = null;
      if (!planTop())
        toast(
          laid
            ? build.askew
              ? '공간을 닫았어요 · 비스듬한 방이라 바닥은 네모로 깔았어요'
              : '공간을 닫고 바닥을 깔았어요'
            : '벽을 이어 공간을 닫았어요',
        );
      else if (laid && build.askew) toast('비스듬한 방이라 바닥은 네모로 깔았어요');
    } else pts.push({ ...p, id: runs.length ? build.id : on });
    if (PLAN.on) planFrame();
    syncBuild();
    return;
  }
  if (Math.abs(dx) < 0.1 || Math.abs(dz) < 0.1) {
    toast('10cm보다 얇아요');
    return;
  }
  build.pts = [];
  buildAdd(rectOf(type, a, p));
  syncBuild();
}
// the open line is left as it is. On the plan nothing stays marked after it
function buildCut() {
  build.pts = [];
  build.hover = null;
  build.typed = '';
  if (planTop()) build.id = null;
  syncBuild();
  renderWorld();
}
// a length typed while a line or a rectangle is open: 3.2, or 3.2x2.4 for a rectangle
function buildTyped() {
  const v = build.typed.split(/[x×*]/i).map(parseFloat),
    a = build.pts[build.pts.length - 1],
    hv = build.hover;
  build.typed = '';
  if (!a || !(v[0] > 0)) return syncBuild();
  const dx = hv ? hv.x - a.x : 1,
    dz = hv ? hv.z - a.z : 0,
    L = Math.hypot(dx, dz) || 1,
    y = a.y || 0;
  const p = B_LINE.has(drawType())
    ? { x: a.x + (dx / L) * v[0], z: a.z + (dz / L) * v[0], y }
    : { x: a.x + (dx < 0 ? -1 : 1) * v[0], z: a.z + (dz < 0 ? -1 : 1) * (v[1] > 0 ? v[1] : v[0]), y };
  buildFree = true;
  try {
    build.still = true;
    buildTap(p);
  } finally {
    buildFree = false;
  }
}
let buildFree = false; // a typed corner is taken as it is

/* ---------- raising a set at once ---------- */
// round the person in focus and square to the camera: b = away from the camera, r = to its right
const QUICK = { room: '방', ell: '두 벽', cee: '세 벽', hall: '복도', cyc: '호리존' };
function quickSet(kind) {
  const s = cur(),
    A = s[afKey(s)] || s.A,
    dx = A.x - s.cam.x,
    dz = A.z - s.cam.z,
    b = Math.abs(dx) > Math.abs(dz) ? { x: Math.sign(dx) || 1, z: 0 } : { x: 0, z: Math.sign(dz) || -1 },
    r = { x: -b.z, z: b.x },
    G = v => Math.round(v / 0.25) * 0.25,
    c = { x: G(A.x), z: G(A.z) },
    P = (u, v) => ({ x: +(c.x + r.x * u + b.x * v).toFixed(3), z: +(c.z + r.z * u + b.z * v).toFixed(3) }),
    L = [];
  if (kind === 'cyc') {
    const n = P(0, -0.5),
      t = Math.abs(b.x) ? (b.x > 0 ? 270 : 90) : b.z > 0 ? 180 : 0;
    L.push({ id: pieceId(), type: 'cyc', x: n.x, z: n.z, yaw: t, sx: 6, sd: 5, sh: 3.6, mat: 'white' });
  } else
    for (const line of {
      room: [
        [-2.5, 2],
        [2.5, 2],
        [2.5, -2.5],
        [-2.5, -2.5],
        [-2.5, 2],
      ],
      ell: [
        [-2.5, -2],
        [-2.5, 2],
        [2.5, 2],
      ],
      cee: [
        [-2.5, -2],
        [-2.5, 2],
        [2.5, 2],
        [2.5, -2],
      ],
      hall: [[-0.9, -4], [-0.9, 4], null, [0.9, 4], [0.9, -4]],
    }[kind].reduce(
      (o, q) => {
        if (q) o[o.length - 1].push(P(...q));
        else o.push([]);
        return o;
      },
      [[]],
    ))
      for (let i = 1; i < line.length; i++) {
        if (sameWall(line[i - 1], line[i])) {
          toast('같은 자리에 이미 벽이 있어요');
          return;
        }
        const w = faceIn(lineOf('wall', line[i - 1], line[i]), c);
        delete w.trimB;
        L.push(w);
      } // the skirting on the inside
  if (kind !== 'cyc') {
    const X = L.flatMap(wallEnds),
      x0 = Math.min(...X.map(e => e.x)),
      x1 = Math.max(...X.map(e => e.x)),
      z0 = Math.min(...X.map(e => e.z)),
      z1 = Math.max(...X.map(e => e.z)),
      t = BUILD_T;
    L.push({
      id: pieceId(),
      type: 'floor',
      x: +((x0 + x1) / 2).toFixed(3),
      z: +((z0 + z1) / 2).toFixed(3),
      yaw: 0,
      sx: +(x1 - x0 + t).toFixed(3),
      sd: +(z1 - z0 + t).toFixed(3),
      mat: 'oak',
    });
  }
  build.pts = [];
  build.tool = 'pick';
  build.on = false;
  build.id = null;
  state.set.props.push(...L);
  changed(true, true);
  syncBuild();
  syncBars();
  vpForget();
  if (mode === 'top') topViewer();
  stepBack(c);
  if (!planTop()) toast(kind === 'cyc' ? '호리존을 세웠어요' : '벽을 세웠어요', { action: undo, label: '실행 취소' });
}
// the 3D view from far and high enough to see the whole of what is being built, round c; while another view is worked in, the one that waits beside it or behind it
function stepBack(c) {
  const far = v =>
    c || v.el < 34 || v.dist < 9
      ? { ...v, ...(c ? { tx: c.x, tz: c.z } : {}), el: Math.max(v.el, 42), dist: Math.max(v.dist, 10.5) }
      : v;
  if (mode === '3d') {
    const to = far(viewer);
    if (to !== viewer) tweenViewer(to);
    return;
  }
  const i = multi() ? VP.panes.findIndex(q => q.view === '3d') : -1,
    r = i >= 0 && vpRects()[i];
  view3d = far(view3d || fit3d(r ? { W: r.w, H: r.h } : wsz || sizeWorld()));
  if (i >= 0) {
    VP.panes[i].v['3d'] = { ...view3d };
    drawPassive(true);
  }
}
// its front looks towards a point
const faceIn = (w, c) => {
  const a = (w.yaw || 0) * DEG;
  if ((c.x - w.x) * Math.sin(a) + (c.z - w.z) * Math.cos(a) < 0) w.yaw = (w.yaw + 180) % 360;
  return w;
};
// the ready-made room as walls, a floor and a ceiling of its own, each free to change. What hung on it or was set into it stays in place
function roomShell(L) {
  const rm = roomInfo(),
    R = state.set.room,
    H = +(rm.side / 2 + ROOM_T / 2).toFixed(3),
    W = +(rm.side + 2 * ROOM_T).toFixed(3),
    ids = {},
    set = L.filter(p => (WALLED[p.type] && roomHole(p, rm) && !freeWallOf(p)) || (p.type === 'curtain' && !p.of))
      .map(p => [p, wallOfPiece(p, rm)])
      .filter(([, i]) => i >= 0);
  [
    [0, H, 180],
    [0, -H, 0],
    [H, 0, 270],
    [-H, 0, 90],
  ].forEach(([x, z, yaw], i) => {
    const w = {
      id: pieceId(),
      type: 'wall',
      x,
      z,
      yaw,
      sx: W,
      sd: ROOM_T,
      sh: rm.h,
      fin: (R.fins || {})[i] || rm.fin || 'white',
      trim: (R.trims || {})[i] ?? R.trim ?? 'a',
      ...(R.tmat ? { tmat: R.tmat } : {}),
    };
    if (!w.trim) delete w.trim;
    ids['w' + i] = w.id;
    L.push(w);
  });
  L.push(
    { id: pieceId(), type: 'floor', x: 0, z: 0, yaw: 0, sx: W, sd: W, mat: R.floor || 'oak' },
    { id: pieceId(), type: 'ceil', x: 0, z: 0, yaw: 0, sx: W, sd: W, sh: 0.1, y: rm.h, mat: 'white' },
  );
  for (const p of L) if (ids[p.of]) p.of = ids[p.of];
  for (const [p, i] of set) {
    p.of = ids['w' + i];
    if (WALLED[p.type]) {
      const o = ROOM_OUT[i];
      if (o[0]) p.x = o[0] * H;
      else p.z = o[1] * H;
    }
  } // windows and doors into the middle of their wall
  return L;
}
function roomToWalls() {
  if (!roomInfo()) return;
  roomShell(state.set.props);
  state.set.room = null;
  changed(true, true);
  stepBack();
  toast('방을 벽과 바닥, 천장으로 나눴어요', { action: undo, label: '실행 취소' });
}

/* ---------- painting ---------- */
// the surface under a ray: { o, s } a side of a piece, { wi } a wall of the room, { floor: 1 }. Walls that are cut away for the view are looked through
function surfaceAt(R, V) {
  const rm = roomInfo(),
    cut = cutsOf(V);
  let t = Infinity,
    hit = null;
  const see = (d, h) => {
    if (d < t) {
      t = d;
      hit = h;
    }
  };
  if (rm) {
    const f = planeAt(R, 0);
    if (f && inRoom({ ...f, y: 0 }, rm)) see(f.t, { floor: 1 });
    const w = wallHit(R, W => W.wi !== undefined && !cut.room[W.wi]);
    if (
      w &&
      !roomHoles(rm).some(
        h =>
          h.i === w.W.wi &&
          Math.abs((h.i < 2 ? along(R, w.t).x : along(R, w.t).z) - h.u) < h.half &&
          w.y > h.y0 &&
          w.y < h.y1,
      )
    )
      see(w.t, { wi: w.W.wi, y: w.y });
  }
  for (const o of state.set.props) {
    if (cut.ids[o.id]) continue;
    const d = PROPS[o.type],
      b = boxOf(o),
      T0 = rayBoxAt(R, { ...b, w: b.w + 0.02, h: b.h + 0.02, d: b.d + 0.02 });
    if (T0 >= t) continue;
    if (!d.free && !d.wall) {
      const h = hitPiece(R, o);
      if (h) see(h.t, { o, no: 1 });
      continue;
    }
    if (WALLED[o.type] && hostOf(o)) {
      see(T0, { o, s: 0 });
      continue;
    }
    if (o.type === 'rail') {
      see(T0, { o, s: 0 });
      continue;
    }
    const c = Math.cos((o.yaw || 0) * DEG),
      s = Math.sin((o.yaw || 0) * DEG),
      l = v => ({ x: v.x * c - v.z * s, y: v.y, z: v.x * s + v.z * c }),
      P = l({ x: R.P.x - o.x, y: R.P.y - yOf(o), z: R.P.z - o.z }),
      D = l(R.D);
    for (const q of setParts(o, yawFrame({ x: 0, y: 0, z: 0 }, 0)).polys) {
      const n = q.n,
        den = D.x * n[0] + D.y * n[1] + D.z * n[2],
        a = q.p[0];
      if (den > -1e-6) continue;
      const k = ((a[0] - P.x) * n[0] + (a[1] - P.y) * n[1] + (a[2] - P.z) * n[2]) / den;
      if (!(k > 0.02) || k >= t) continue;
      const x = [P.x + D.x * k, P.y + D.y * k, P.z + D.z * k];
      let ok = true,
        sg = 0;
      for (let i = 0; i < q.p.length && ok; i++) {
        const u = q.p[i],
          v = q.p[(i + 1) % q.p.length],
          e = [v[0] - u[0], v[1] - u[1], v[2] - u[2]],
          w = [x[0] - u[0], x[1] - u[1], x[2] - u[2]],
          z =
            (e[1] * w[2] - e[2] * w[1]) * n[0] +
            (e[2] * w[0] - e[0] * w[2]) * n[1] +
            (e[0] * w[1] - e[1] * w[0]) * n[2];
        if (Math.abs(z) < 1e-7) continue;
        if (!sg) sg = Math.sign(z);
        else if (Math.sign(z) !== sg) ok = false;
      }
      if (ok) see(k, { o, s: q.s, y: x[1] });
    }
  }
  return hit;
}
// every wall joined to one, each with the side that looks the same way in or out as side s of this one
function sidesOf(o, s) {
  const G = wallGroup(o),
    E = G.flatMap(wallEnds),
    c = { x: E.reduce((m, e) => m + e.x, 0) / E.length, z: E.reduce((m, e) => m + e.z, 0) / E.length },
    front = w => (c.x - w.x) * Math.sin((w.yaw || 0) * DEG) + (c.z - w.z) * Math.cos((w.yaw || 0) * DEG) > 0,
    inn = front(o) === (s === 0);
  return G.map(w => [w, front(w) === inn ? 0 : 1]);
}
// a wall's moulding on some of its sides. A side that loses it keeps an empty field, so that the walls of a room stay dressed on the inside only; the colour goes with the last one
function putTrim(w, sides, t) {
  for (const k of sides) if (t || w[k] !== undefined) w[k] = t;
  if (!w.trim && !w.trimB) delete w.tmat;
}
function paintAt(R, V) {
  const h = surfaceAt(R, V),
    key = build.key,
    S = state.set,
    bz = () => {
      if (navigator.vibrate) navigator.vibrate(10);
      changed(true, true);
      syncSet();
    },
    wall = h && h.o && h.o.type === 'wall' ? h.o : null,
    L = wall ? (build.all ? sidesOf(wall, h.s) : [[wall, h.s]]) : [];
  if (build.trim !== null) {
    const t = build.trim;
    if (!wall && !(h && h.wi !== undefined)) {
      toast('몰딩은 벽에만 붙여요');
      return;
    }
    if (wall) for (const [w, s] of L) putTrim(w, [s ? 'trimB' : 'trim'], t);
    else if (build.all) {
      S.room.trim = t;
      delete S.room.trims;
      if (!t) delete S.room.tmat;
    } else S.room.trims = { ...(S.room.trims || {}), [h.wi]: t };
    return bz();
  }
  if (h && h.y < RAIL_Y && surfOf(key)) {
    if (wall && trimLow(trimOf(h.s ? wall.trimB : wall.trim, wall.fin))) {
      for (const [w] of L) w.tmat = key;
      return bz();
    }
    const rm = h.wi !== undefined && roomInfo();
    if (rm && trimLow(roomTrim(rm, h.wi))) {
      S.room.tmat = key;
      return bz();
    }
  }
  const F = surfOf(key, true);
  if (!h || (h.no && !(TINT[h.o.type] && !F.m && !F.tex))) {
    toast(
      !h
        ? '여기에는 칠할 면이 없어요'
        : TINT[h.o.type]
          ? '소품은 페인트 색으로 칠할 수 있어요'
          : '이 소품은 칠할 수 없어요',
    );
    return;
  }
  if (h.no) h.o.tint = key;
  else if (h.floor) S.room.floor = key;
  else if (h.wi !== undefined) {
    if (build.all) {
      S.room.fin = key;
      delete S.room.fins;
    } else S.room.fins = { ...(S.room.fins || {}), [h.wi]: key };
  } else {
    const o = h.o,
      side = (w, s) => {
        const other = s ? w.fin || 'white' : w.finB || w.fin || 'white';
        w.fin = s ? other : key;
        w.finB = s ? key : other;
        if (w.finB === w.fin) delete w.finB;
      };
    if (o.type === 'wall') for (const [w, s] of L) side(w, s);
    else if (o.type === 'flat' || (WALLED[o.type] && !hostOf(o) && h.s !== undefined)) o.fin = key;
    else o.mat = key;
  }
  bz();
}

/* ---------- the surfaces to choose from ---------- */
const SURF_G = ['페인트', '벽지', '벽돌 · 타일', '나무', '콘크리트 · 돌', '금속', '천', '바닥', '카펫', '야외', '천장'];
const SURF_WALL = SURF_G.slice(0, 7),
  SURF_FLOOR = ['바닥', '카펫', '야외', '콘크리트 · 돌', '나무', '페인트'],
  SURF_CEIL = ['천장', '페인트', '나무', '콘크리트 · 돌', '금속'];
const BMAT_G = {
  white: '페인트',
  dark: '페인트',
  oak: '바닥',
  tile: '바닥',
  concrete: '바닥',
  carpet: '카펫',
  asphalt: '야외',
  grass: '야외',
  sand: '야외',
};
let surfAll = null,
  surfTab = {}; // surfTab: the group a picker was turned to by hand
const surfList = () =>
  surfAll ||
  (surfAll = [
    ...Object.entries(FINISH).map(([k, S]) => [k, { g: '페인트', ...S }]),
    ...Object.entries(SURFS),
    ...Object.entries(BMATS)
      .filter(([k]) => !FINISH[k])
      .map(([k, S]) => [k, { g: BMAT_G[k], ...S }]),
  ]);
const surfName = k => (surfOf(k, true) || { name: '' }).name,
  ownCol = k => /^#/.test(k || '');
const surfCss = (k, S) =>
  `background:${linCss(S.rgb)}${S.m || S.tex ? ` url(surf/t/${k}.webp${ENV_V}) center/cover` : ''}`;
// a strip of finishes: a picture each, the name of the chosen one stands in the row above it. The last one is a colour of one's own; with `born` (the colour a piece comes in) the first one gives that back
const surfStrip = (attr, list, key, born) =>
  `<div class="sws" role="group">${born ? `<button type="button" class="born" data-${attr}="" aria-label="원래 색" title="원래 색" aria-pressed="${!key}"><i style="background:${linCss(born)}"></i></button>` : ''}${list.map(([k, S]) => `<button type="button" data-${attr}="${k}" aria-label="${S.name}" title="${S.name}" aria-pressed="${k === key}"><i style="${surfCss(k, S)}"></i></button>`).join('')}<span class="own" title="색 직접 고르기"><i></i><input type="color" data-own="${attr}" value="#8c7a6b" aria-label="색 직접 고르기"></span></div>`;
// mouldings to choose from, each drawn as a piece of wall seen from the front
const TRIM_PIC = (() => {
  const r = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`,
    W = '#7E7B75',
    D = '#A5A299',
    L = '#DAD7CF',
    S = '#4F4D49',
    wall = r(0, 0, 44, 39, W),
    floor = r(0, 39, 44, 5, '#3B3835'),
    skirt = r(0, 35, 44, 4, L) + r(0, 34.4, 44, 0.6, S),
    crown = r(0, 0, 44, 4, L) + r(0, 4, 44, 1, S),
    rail = r(0, 22, 44, 2, L) + r(0, 24, 44, 0.7, S),
    low = r(0, 24, 44, 11, D),
    box = (x, y, w, h) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${S}" stroke-width="2"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${L}" stroke-width="1.2"/>`;
  const P = {
    '': wall + floor,
    b: wall + skirt + floor,
    c: wall + crown + skirt + floor,
    r: wall + low + rail + skirt + floor,
    w: wall + low + rail + box(3.5, 27, 10.5, 5) + box(16.8, 27, 10.5, 5) + box(30, 27, 10.5, 5) + skirt + floor,
    f:
      wall +
      crown +
      rail +
      box(3.5, 8, 10.5, 11) +
      box(16.8, 8, 10.5, 11) +
      box(30, 8, 10.5, 11) +
      box(3.5, 27, 10.5, 5) +
      box(16.8, 27, 10.5, 5) +
      box(30, 27, 10.5, 5) +
      skirt +
      floor,
  };
  return Object.fromEntries(
    Object.entries(P).map(([k, v]) => [k, `<svg viewBox="0 0 44 44" aria-hidden="true">${v}</svg>`]),
  );
})();
const trimStrip = on =>
  `<div class="sws" role="group" aria-label="몰딩">${Object.entries(TRIMS)
    .map(
      ([k, n]) =>
        `<button type="button" data-trim="${k}" aria-label="${n}" title="${n}" aria-pressed="${k === on}"><i>${TRIM_PIC[k]}</i></button>`,
    )
    .join('')}</div>`;
// the colour of the mouldings, offered while their group is open: [the group's picker, the style on it, their finish, the colour they come in]
const trimCol = (attr, style, tmat, key) =>
  surfTab[attr] === '몰딩' && style ? [['tmat', tmat || '', '몰딩 색', ['페인트', '나무'], trimRgb(style, key)]] : [];
// pickers in a box, one for each [attribute, chosen key, name, groups, the colour it comes in, the mouldings chosen]. They are built when a group changes; else only the marks move, so a strip pulled sideways stays where it is
// on a computer each of several pickers is one line, its colour and its name, that opens when it is pressed
const surfOpen = new Set();
// a plain colour on a computer: its square and its code in one line, the panel (shade · hue · RGB) under it when the square is pressed. The code typed on another piece gives the same colour
const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i,
  hexOf = rgb =>
    '#' +
    rgb
      .map(v =>
        Math.round(clamp(enc(clamp(v, 0, 1)), 0, 255))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
      .toUpperCase(),
  rgbHex = c =>
    '#' +
    c
      .map(v => Math.round(v).toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase(),
  hexRgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hsvRgb = ([h, s, v]) =>
    [5, 3, 1].map(n => {
      const k = (n + h / 60) % 6;
      return 255 * v * (1 - s * Math.max(0, Math.min(k, 4 - k, 1)));
    }),
  rgbHsv = ([r, g, b]) => {
    const M = Math.max(r, g, b),
      d = M - Math.min(r, g, b),
      h = !d ? 0 : M === r ? (g - b) / d : M === g ? 2 + (b - r) / d : 4 + (r - g) / d;
    return [(h * 60 + 360) % 360, M ? d / M : 0, M / 255];
  };
let colOpen = false;
const colRow = q =>
  `<div class="surf cfree" data-surf="${q.attr}" data-ax-skip><div class="crow"><span class="mini">${q.label}</span><button type="button" class="creset" data-creset aria-label="원래 색으로" title="원래 색으로"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/></svg></button><button type="button" class="cchip" data-cpick aria-label="색 고르기" title="색 고르기" aria-expanded="${colOpen}"></button><input class="chex" type="text" maxlength="7" spellcheck="false" autocomplete="off" aria-label="색 코드"></div><div class="cpan"${colOpen ? '' : ' hidden'}><div class="csv" tabindex="0" role="application" aria-label="밝기와 진하기, 화살표로 조절"><i></i></div><input class="chue" type="range" min="0" max="359" step="1" aria-label="색상"><div class="crgb">${['R', 'G', 'B'].map((n, i) => `<label>${n}<input type="number" min="0" max="255" step="1" data-rgb="${i}" aria-label="${n}"></label>`).join('')}</div></div></div>`;
// the colour a piece has now, as a code
const colNow = q => {
  if (q.key === 'mixed') return '';
  if (ownCol(q.key)) return q.key.toUpperCase();
  const S = q.key && surfOf(q.key, true);
  return hexOf(S ? S.rgb : q.born || [1, 1, 1]);
};
function colSync(el, q) {
  const h = colNow(q),
    put = (e, v) => {
      if (e !== document.activeElement && e.value !== v) e.value = v;
    };
  if (!el._hsv || rgbHex(hsvRgb(el._hsv)) !== h) el._hsv = rgbHsv(hexRgb(h || '#808080'));
  const [H, S, V] = el._hsv,
    sv = el.querySelector('.csv');
  el.querySelector('.cchip').style.background = h || 'none';
  el.querySelector('.chex').placeholder = h ? '' : '여러 색';
  put(el.querySelector('.chex'), h);
  el.querySelector('.creset').hidden = !q.key;
  sv.style.setProperty('--h', H);
  sv.firstChild.style.cssText = `left:${S * 100}%;top:${(1 - V) * 100}%;background:${h || 'none'}`;
  const hu = el.querySelector('.chue');
  if (+hu.value !== Math.round(H)) hu.value = Math.round(H);
  const c = h ? hexRgb(h) : ['', '', ''];
  el.querySelectorAll('[data-rgb]').forEach((e, i) => put(e, String(c[i])));
}
function colWire(box, set) {
  const at = e => e.target.closest && e.target.closest('.cfree'),
    go = (el, hsv, end) => {
      el._hsv = hsv;
      set(el.dataset.surf, rgbHex(hsvRgb(hsv)).toLowerCase());
      changed(!!end, !!end);
      syncSet();
    };
  box.addEventListener('click', e => {
    const el = at(e);
    if (!el) return;
    if (e.target.closest('[data-cpick]')) {
      colOpen = !colOpen;
      el.querySelector('.cpan').hidden = !colOpen;
      el.querySelector('.cchip').setAttribute('aria-expanded', colOpen);
    } else if (e.target.closest('[data-creset]')) {
      set(el.dataset.surf, '');
      changed(true, true);
    }
  });
  box.addEventListener('focusin', e => {
    if (e.target.matches('.chex')) e.target.select();
  });
  const drag = (e, end) => {
    const sv = box._csv,
      el = sv.closest('.cfree'),
      r = sv.getBoundingClientRect();
    go(
      el,
      [el._hsv[0], clamp((e.clientX - r.left) / r.width, 0, 1), 1 - clamp((e.clientY - r.top) / r.height, 0, 1)],
      end,
    );
  };
  box.addEventListener('pointerdown', e => {
    const sv = e.target.closest('.csv');
    if (!sv || e.button) return;
    box._csv = sv;
    sv.setPointerCapture(e.pointerId);
    drag(e);
  });
  box.addEventListener('pointermove', e => {
    if (box._csv) drag(e);
  });
  for (const t of ['pointerup', 'pointercancel'])
    box.addEventListener(t, e => {
      if (box._csv) {
        drag(e, true);
        box._csv = null;
      }
    });
  box.addEventListener('keydown', e => {
    const el = at(e);
    if (!el) return;
    if (e.target.matches('.chex') && e.key === 'Enter') {
      e.target.blur();
      return;
    }
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (!d || !e.target.matches('.csv')) return;
    e.preventDefault();
    e.stopPropagation();
    const [h, s, v] = el._hsv,
      k = e.shiftKey ? 0.1 : 0.02;
    go(el, [h, clamp(s + d[0] * k, 0, 1), clamp(v + d[1] * k, 0, 1)], true);
  });
  const typed = (e, end) => {
    const el = at(e);
    if (!el) return;
    const t = e.target,
      [, s, v] = el._hsv;
    if (t.matches('.chex') && /^#[0-9a-f]{6}$/i.test(t.value)) {
      set(el.dataset.surf, t.value.toLowerCase());
      changed(false);
      syncSet();
      return;
    }
    if (t.matches('.chue')) go(el, [+t.value, s, v], end);
    else if (t.dataset.rgb && t.value !== '')
      go(el, rgbHsv([...el.querySelectorAll('[data-rgb]')].map(i => clamp(Math.round(+i.value) || 0, 0, 255))), end);
  };
  box.addEventListener('input', e => typed(e));
  box.addEventListener('change', e => {
    const el = at(e);
    if (!el || putting) return;
    if (!e.target.matches('.chex')) return typed(e, true);
    const m = HEX.exec(e.target.value.trim());
    if (m) {
      const x = (m[1].length === 3 ? [...m[1]].map(c => c + c).join('') : m[1]).toLowerCase();
      set(el.dataset.surf, '#' + x);
      changed(true, true);
    } else toast('색 코드는 #8C7A6B처럼 여섯 자리예요');
    e.target.value = '';
    syncSet();
  });
}
function surfBox(box, specs) {
  const fold = inspOn() && specs.length > 1;
  const at = specs.map(([attr, key, label, groups, born, trim]) => {
      const G = [...groups.filter(g => surfList().some(([, S]) => S.g === g)), ...(trim === undefined ? [] : ['몰딩'])],
        own = (surfList().find(([k]) => k === key) || [0, {}])[1].g,
        g = G.includes(surfTab[attr]) ? surfTab[attr] : G.includes(own) ? own : G[0];
      return {
        attr,
        key,
        label,
        G,
        g,
        born,
        trim,
        free: inspOn() && groups.length === 1 && groups[0] === '페인트',
        L: surfList().filter(([, S]) => S.g === g),
      };
    }),
    sig = at.map(q => q.attr + q.label + q.g + (q.born || '')).join('|') + fold + at.map(q => q.free);
  const fresh = box._sig !== sig || !box.firstElementChild;
  if (fresh) {
    box._sig = sig;
    box._put = undefined;
    box.innerHTML = at
      .map(q =>
        q.free
          ? colRow(q)
          : `<div class="surf${fold ? ' sfold' + (surfOpen.has(q.attr) ? ' sopen' : '') : ''}" data-surf="${q.attr}">${fold ? `<button type="button" class="shead" data-sfold aria-expanded="${surfOpen.has(q.attr)}"><span class="mini">${q.label}</span><i class="swp"></i><b class="swn"></b>${LAY_CHEV}</button>` : q.label ? `<div class="lh"><span class="mini">${q.label}</span><b class="swn"></b></div>` : ''}${q.G.length > 1 ? `<div class="seg kr gtabs" aria-label="${q.label || '재질'} 종류">${q.G.map(n => `<button type="button" data-surfg="${n}" aria-pressed="${n === q.g}">${n}</button>`).join('')}</div>` : ''}${q.g === '몰딩' ? trimStrip(q.trim) : surfStrip(q.attr, q.L, q.key, q.born)}</div>`,
      )
      .join('');
  }
  for (const q of at) {
    const el = box.querySelector(`[data-surf="${q.attr}"]`);
    if (q.free) {
      colSync(el, q);
      continue;
    }
    const n = el.querySelector('.swn'),
      own = el.querySelector('.own'),
      O = ownCol(q.key),
      say =
        q.g === '몰딩'
          ? TRIMS[q.trim] || ''
          : q.key === 'mixed'
            ? '여러 색'
            : q.key || !q.born
              ? surfName(q.key)
              : '원래 색';
    if (n && n.textContent !== say) n.textContent = say;
    {
      const i = el.querySelector('.swp'),
        S = i && surfList().find(([k]) => k === q.key);
      if (i) {
        i.style.cssText = S
          ? surfCss(q.key, S[1])
          : O
            ? 'background:' + q.key
            : !q.key && q.born
              ? `background:${linCss(q.born)}`
              : '';
        i.hidden = !i.style.cssText;
      }
    }
    el.querySelectorAll('.sws button').forEach(b =>
      b.setAttribute(
        'aria-pressed',
        String(b.dataset.trim !== undefined ? b.dataset.trim === q.trim : b.dataset[q.attr] === q.key),
      ),
    );
    if (own) (own.classList.toggle('on', O), (own.firstChild.style.background = O ? q.key : ''));
    if (own && O) own.querySelector('input').value = q.key;
    if (fresh) {
      const b = el.querySelector('.sws [aria-pressed="true"]'),
        w = b && b.parentElement;
      if (b && b.offsetLeft + b.offsetWidth > w.clientWidth) w.scrollLeft = b.offsetLeft - w.clientWidth / 2;
    }
  }
}
// a press on a picker: set(attribute, key) writes it down; one step to undo for each choice
function surfWire(box, set) {
  colWire(box, set);
  box.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const w = b.closest('.surf');
    if (!w) return;
    const a = w.dataset.surf;
    if ('sfold' in b.dataset) {
      const on = !surfOpen.has(a);
      surfOpen[on ? 'add' : 'delete'](a);
      w.classList.toggle('sopen', on);
      b.setAttribute('aria-expanded', on);
      return;
    }
    if (b.dataset.surfg) {
      surfTab[a] = b.dataset.surfg;
      syncSet();
      return;
    }
    const k = b.dataset.trim !== undefined ? 'trim' : a;
    if (b.dataset[k] !== undefined) {
      set(k, b.dataset[k]);
      changed(true, true);
    }
  });
  box.addEventListener('input', e => {
    const a = e.target.dataset.own;
    if (a) {
      set(a, e.target.value);
      changed(false);
    }
  });
  box.addEventListener('change', e => {
    if (e.target.dataset.own) changed(true, true);
  });
}

/* ---------- the page of one piece ---------- */
function pieceSurf(o) {
  const t = o.type,
    wall = lab => ['fin', o.fin || 'white', lab, SURF_WALL];
  if (t === 'wall') {
    const s = trimOf(o.trim, o.fin || 'white') || trimOf(o.trimB, o.finB || o.fin || 'white');
    return [[...wall('마감'), undefined, s], ...trimCol('fin', s, o.tmat, o.fin || 'white')];
  }
  if (t === 'flat') return [wall('마감')];
  if (WALLED[t]) {
    const k = OPENINGS[t].k,
      L = k === 'hole' || k === 'arch' ? [] : [['mat', o.mat || '', '색', ['페인트'], openOwn(k).leaf.rgb]];
    return hostOf(o) ? L : [...L, wall('벽')];
  } // one that stands alone brings its piece of wall
  if (PROPS[t].free)
    return [
      ['mat', o.mat || MAT0[t] || 'white', '마감', t === 'floor' ? SURF_FLOOR : t === 'ceil' ? SURF_CEIL : SURF_G],
    ];
  return TINT[t] ? [['tint', o.tint || '', '색', ['페인트'], bornCol(t)]] : [];
}
// the colour a piece comes in: its model's once that is here
const bornCol = t => {
  const S = propSrc[t];
  if (!S || S.state !== 'ready') return PROPS[t].rgb;
  const T = toneOf(t),
    k = T.l / lumRgb(T.c);
  return T.c.map(v => +(v * k).toFixed(3));
};
// a lamp's dimmer and its white
function lampRows(o) {
  const k = litOf(o),
    q = lampOf(o),
    K = lampK(o);
  if (!q || !q.lm) return '';
  const v = Math.round((k || 0) * 100);
  return (
    rangeRow('lit', '밝기', 0, 100, 1, v, v ? v + '%' : '꺼짐', 100) +
    (K ? '<div data-pro>' + rangeRow('K', '색온도', 1800, 7500, 100, K, K + 'K', q.K) + '</div>' : '')
  );
}
// how high a piece hangs on its wall, or how long its cord from the ceiling is
function hangRow(o, rm) {
  const l = landOf(o.type),
    h = propDims(o).h,
    M = v => fmt(v, 2) + 'm';
  if (l === 'ceil')
    return rangeRow('drop', '줄 길이', 0, 3, 0.05, +dropOf(o).toFixed(2), M(dropOf(o)), PROPS[o.type].drop || 0);
  if (l !== 'wall') return '';
  const w = hostWall(o),
    H = !w ? 4 : w.wi !== undefined ? (rm ? rm.h : 4) : propDims(findPiece(w.id)).h;
  return rangeRow(
    'y',
    '걸린 높이',
    0,
    +Math.max(0, H - h).toFixed(2),
    0.05,
    +yOf(o).toFixed(2),
    M(yOf(o)),
    PROPS[o.type].hy ?? 1.2,
  );
}
function piecePage(o, rm) {
  const t = o.type,
    d = PROPS[t],
    dm = propDims(o),
    M = v => fmt(v, 2) + 'm',
    P = k => Math.round((o[k] ?? 1) * 100),
    pc = (k, lab) => {
      const w = d[k[1] === 'x' ? 'w' : k[1]] * 100,
        st = w < 30 ? 0.1 : 1,
        n = v => +(Math.round(v / st) * st).toFixed(1),
        v = n(w * (o[k] ?? 1));
      return rangeRow('c' + k[1], lab, Math.max(st, n(w * 0.25)), n(w * 3), st, v, v + 'cm', n(w));
    },
    land = landOf(t),
    held = land === 'wall' || (land === 'open' && hostOf(o));
  const three = pc('sx', '폭') + pc('sd', '깊이') + pc('sh', '높이'),
    one = [P('sx'), P('sd'), P('sh')],
    KEY = { len: 'mx', w: 'mx', d: 'md', h: 'mh', y: 'my' };
  const size = WALLED[t]
    ? openRows(o)
    : d.free
      ? numsOf(o)
          .map(([k, n, v, lo, hi]) =>
            rangeRow(
              KEY[k],
              n,
              lo,
              k === 'd' && t === 'wall' ? 0.6 : Math.min(hi, k === 'h' || k === 'y' ? 6 : 30),
              k === 'd' && t === 'wall' ? 0.01 : 0.05,
              +v.toFixed(2),
              M(v),
            ),
          )
          .join('')
      : isPro()
        ? three
        : rangeRow(
            'sz',
            '크기',
            50,
            200,
            5,
            Math.round((one[0] + one[1] + one[2]) / 3),
            Math.round((one[0] + one[1] + one[2]) / 3) + '%',
            100,
          ) +
          (deckOn()
            ? three
            : `<details class="fold" data-keep="psize"${foldOpen.has('psize') ? ' open' : ''}><summary>폭 · 깊이 · 높이 따로</summary>${three}</details>`);
  return `<div class="edit"><h4>${BACK_BTN}${d.name}${d.free || WALLED[t] ? '' : ` <span class="hint">${fmt(dm.w, 2)}×${fmt(dm.d, 2)}×${fmt(dm.h, 2)}m${d.full ? ` · ${d.fullKo} ${fmt(d.full * (o.sh ?? 1), 2)}m` : ''}</span>`}</h4>
      ${lampRows(o)}${
        t === 'roof'
          ? `<div class="lh"><span class="mini">모양</span><div class="seg kr" role="group" aria-label="지붕 모양">${[
              ['', '양쪽 경사'],
              ['shed', '한쪽 경사'],
            ]
              .map(([k, n]) => `<button data-form="${k}" aria-pressed="${(o.form || '') === k}">${n}</button>`)
              .join('')}</div></div>`
          : ''
      }${size}${hangRow(o, rm)}${held ? '' : rangeRow('yaw', '방향', 0, 345, 15, Math.round(o.yaw || 0), Math.round(o.yaw || 0) + '°')}
      ${pieceSurf(o).length ? '<div class="surfbox"></div>' : ''}
      <div class="row"><button class="btn sm" data-dup="1">복제</button>${t === 'wall' ? '<button class="btn sm" data-oneside="1">한쪽만 칠하기</button>' : ''}${canWild(t) && !PLAN.on ? `<button class="btn sm" data-wild="1">${wildOut(o) ? '이 샷에 다시 넣기' : '이 샷에서 떼기'}</button>` : ''}${t === 'wall' && jointsOf(o).length ? '<button class="btn sm" data-whole="1">세트 통째로 고르기</button>' : ''}${t === 'flat' && rm ? '<button class="btn sm" data-snap="1">가까운 벽에 붙이기</button>' : ''}<button class="btn sm warn" data-del="1">삭제</button></div></div>`;
}

// the page while several are chosen: what they are, one colour for those that take one, and what is done to all
function manyPage(L) {
  const n = new Map();
  L.forEach(o => n.set(o.type, (n.get(o.type) || 0) + 1));
  const S = [...n].map(([t, k]) => PROPS[t].name + (k > 1 ? ` ${k}` : ''));
  return `<div class="edit"><h4>${BACK_BTN}소품 ${L.length}개</h4><p class="hint">${S.slice(0, 8).join(' · ')}${S.length > 8 ? ` 외 ${S.length - 8}가지` : ''}</p>${manySurf(L).length ? '<div class="surfbox"></div>' : ''}<div class="row"><button class="btn sm" data-dup="1">복제</button><button class="btn sm warn" data-del="1">삭제</button></div></div>`;
}
function manySurf(L) {
  const T = L.filter(o => TINT[o.type]);
  return T.length
    ? [['tint', T.every(o => o.tint === T[0].tint) ? T[0].tint || '' : 'mixed', '색', ['페인트'], bornCol(T[0].type)]]
    : [];
}
// the whole set a wall belongs to: the walls joined to it, their floor and ceiling, and everything that stands or hangs between them
function wholeSet(w) {
  const W = wallGroup(w),
    a = (w.yaw || 0) * DEG,
    uv = q => [q.x * Math.cos(a) - q.z * Math.sin(a), q.x * Math.sin(a) + q.z * Math.cos(a)],
    P = W.flatMap(footprint).map(uv),
    lo = [0, 1].map(i => Math.min(...P.map(p => p[i])) - 0.02),
    hi = [0, 1].map(i => Math.max(...P.map(p => p[i])) + 0.02);
  return [
    w,
    ...state.set.props.filter(
      o => o !== w && (W.includes(o) || uv(boxOf(o)).every((v, i) => v >= lo[i] && v <= hi[i])),
    ),
  ].map(o => o.id);
}

/* ---------- the panel ---------- */
const B_ICON = {
  pick: '<path d="M5 3l13 8-6 1.5L9.5 19z"/>',
  wall: '<path d="M3.5 6h17v12.5h-17zM3.5 12.2h17M12 6v6.2M7.8 12.2v6.3M16.2 12.2v6.3"/>',
  open: '<path d="M5 20.5V4h9v16.5M3 20.5h18M14 6h4.5v14.5"/><circle cx="11.2" cy="12.5" r=".6"/>',
  floor: '<path d="M3 15l9-5 9 5-9 5zM7.500 12.500l9 5M16.500 12.500l-9 5"/>',
  block: '<path d="M12 3.500l7.500 4v9l-7.500 4-7.500-4v-9zM4.500 7.500l7.500 4 7.500-4M12 11.500v9"/>',
  paint: '<path d="M5 4h12v5H5zM17 6.500h2.500v5H12V14M10.500 14h3v6.500h-3z"/>',
};
const SHAPES = {
  block: ['상자', '<path d="M12 3.500l7.500 4v9l-7.500 4-7.500-4v-9zM4.500 7.500l7.500 4 7.500-4M12 11.500v9"/>'],
  cyl: [
    '원기둥',
    '<ellipse cx="12" cy="6" rx="6" ry="2.500"/><path d="M6 6v12c0 1.400 2.700 2.500 6 2.500s6-1.100 6-2.500V6"/>',
  ],
  steps: ['계단', '<path d="M3 19.500h18V6h-4.500v4.500H12V15H7.500v4.500"/>'],
  ramp: ['경사로', '<path d="M3 19h18V8z"/>'],
  rail: ['난간', '<path d="M3 7h18M3 17.500h18M4.500 7v13M19.500 7v13M8.300 7v10.500M12 7v10.500M15.700 7v10.500"/>'],
  ceil: [
    '천장',
    '<path d="M2.500 7.500l9.500-4 9.500 4-9.500 4z"/><path d="M4.500 11v8.500M19.500 11v8.500M12 14.500v6" stroke-dasharray="1.500 2.500"/>',
  ],
  roof: ['지붕', '<path d="M2.500 13L12 5l9.500 8M5 11.500V19h14v-7.500"/>'],
};
const Q_ICON = {
  room: '<path d="M4.500 4.500h15v15h-15z"/>',
  ell: '<path d="M4.500 19.500v-15h15"/>',
  cee: '<path d="M4.500 19.500v-15h15v15"/>',
  hall: '<path d="M7.500 3.500v17M16.500 3.500v17"/>',
  cyc: '<path d="M3.500 4v9c0 4 2 6.500 6 6.500h11M3.500 4H8v8c0 2.500 1 3.500 3.500 3.500h9v4"/>',
};
const icoBtn = (attr, k, name, d, on) =>
  `<button type="button" data-${attr}="${k}"${on === undefined ? '' : ` aria-pressed="${on}"`}><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg><span>${name}</span></button>`;
// what a tool lets one choose, under the row of tools. With no tool in hand: a set raised at once, or the ready-made room taken apart
function buildOpts() {
  const t = build.tool;
  if (t === 'pick')
    return roomInfo()
      ? '<div class="row"><button type="button" class="btn sm" data-unroom="1">지금 방을 벽으로 나누기</button></div>'
      : `<div class="bquick" role="group" aria-label="바로 세우기">${Object.entries(QUICK)
          .map(([k, n]) => icoBtn('quick', k, n, Q_ICON[k]))
          .join('')}</div>`;
  if (t === 'open')
    return `<div class="addgrid thumbs picrow">${Object.keys(OPENINGS)
      .map(
        k =>
          `<button type="button" data-open="${k}" aria-pressed="${!!placing && placing.o.type === k}"><i class="pthumb" data-thumb="${k}" aria-hidden="true"></i><b>${PROPS[k].name}</b></button>`,
      )
      .join('')}</div>`;
  if (t === 'block')
    return `<div class="bquick">${Object.entries(SHAPES)
      .map(([k, [n, d]]) => icoBtn('shape', k, n, d, build.shape === k))
      .join('')}</div>`;
  return '';
}
// what is in hand, how long the line is, or why it cannot stand there. How a tool is used is not written out: the drawing shows it
function buildSay() {
  const t = build.tool,
    hv = build.hover,
    a = build.pts[build.pts.length - 1];
  if (t === 'open') return placing ? placing.why || PROPS[placing.o.type].name : '';
  if (t === 'paint') return build.trim !== null ? (build.trim ? TRIMS[build.trim] : '몰딩 떼기') : surfName(build.key);
  if (build.typed) return build.typed + 'm';
  if (!hv || !a) return '';
  if (!B_LINE.has(drawType())) return `${fmt(Math.abs(hv.x - a.x), 2)} × ${fmt(Math.abs(hv.z - a.z), 2)}m`;
  const L = Math.hypot(hv.x - a.x, hv.z - a.z);
  return L
    ? `${fmt(L, 2)}m${{ end: ' · 끝점', wall: ' · 벽에 붙음', right: ' · 직각', angle: ' · 15° 단위' }[hv.snap] || ''}`
    : '';
}
function syncBuild() {
  planSync();
  $('#bPaper').hidden = planTop();
  const bar = $('#buildBar');
  if (!bar || !$('#bTool').firstElementChild) return;
  const t = build.tool,
    o =
      !build.pts.length && !placing && ['wall', 'floor', 'block', 'open'].includes(t) && build.id
        ? findPiece(build.id)
        : null,
    type = drawType(),
    H = BUILD_H[type],
    opt = $('#bOpt'),
    info = $('#bInfo');
  if (t === 'paint') build.trim = surfTab.paint === '몰딩' ? (build.trim ?? 'b') : null; // the tab that is open says what is in hand: a finish or a moulding
  bar.dataset.tool = t;
  document.querySelectorAll('#bTool button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bt === t)));
  // how high it gets; the row makes room for the numbers of the piece just drawn
  const seg = (attr, list, on) =>
    list
      .map(
        ([v, n]) =>
          `<button type="button" data-${attr}="${v}" aria-pressed="${String(on) === String(v)}">${n}</button>`,
      )
      .join('');
  putHTML($('#bSize'), H ? seg('bh', H, build.h[type]) : '');
  $('#bSizeRow').hidden = !H || !!o;
  if (t === 'floor') surfBox(opt, [['bmat', build.mats.floor || 'oak', '', SURF_FLOOR]]);
  else if (t === 'paint') surfBox(opt, [['paint', build.key, '', SURF_G, undefined, build.trim]]);
  else {
    opt._sig = '';
    if (putHTML(opt, buildOpts())) paintThumbs(opt);
  }
  opt.hidden = !opt.firstElementChild;
  info.hidden = !o;
  if (o && !info.contains(document.activeElement))
    putHTML(
      info,
      numsOf(o)
        .map(
          ([k, n, v]) =>
            `<label class="bn"><span>${n}</span><input type="text" inputmode="decimal" data-bn="${k}" value="${fmt(v, 2)}" aria-label="${n} (m)" autocomplete="off"><i>m</i></label>`,
        )
        .join(''),
    );
  const say = buildSay();
  if ($('#buildStat').textContent !== say) $('#buildStat').textContent = say;
  $('#bAll').hidden = t !== 'paint';
  $('#bAll').setAttribute('aria-pressed', String(!!build.all));
  const cut = placing || !(B_LINE.has(type) && build.pts.length > 1) ? '취소' : '여기서 끊기';
  $('#bCut').hidden = !(build.pts.length || (placing && t === 'open'));
  if ($('#bCut').textContent !== cut) $('#bCut').textContent = cut;
  $('#bDone').hidden = t === 'pick';
  $('#buildStat').parentElement.hidden = t === 'pick' && !say;
  const sum = t === 'pick' ? setLine() : '';
  $('#bSum').hidden = !sum && !(t === 'pick' && small());
  $('#bPlan').hidden = !sum;
  if ($('#bSum b').textContent !== sum) $('#bSum b').textContent = sum;
}
// the tab is filled as it opens; the drawing tools stop when it goes away
const buildCheck = () => {
  if (buildSeen()) syncBuild();
  else if (build.on || build.tool !== 'pick') {
    build.on = false;
    build.tool = 'pick';
    build.pts = [];
    build.hover = null;
    build.id = null;
    $('#buildBtn').setAttribute('aria-pressed', 'false');
    syncBuild();
  }
};
function buildTool(t) {
  if (placing) cancelPlace();
  if (!PLAN.on && mode === 'top' && ['wall', 'open', 'floor'].includes(t)) return planStart(t);
  if (t === 'paint') {
    if (PLAN.on) planEnd(true);
    else if (mode === 'top') setMode('3d');
  }
  /* a plan has no colours */ if (t !== 'pick') PLAN.tool = t;
  build.tool = t;
  build.on = !!drawType() || t === 'paint';
  build.pts = [];
  build.hover = null;
  build.typed = '';
  build.id = null;
  if (t !== 'pick' && mode === 'mon') setMode('3d');
  if (t !== 'pick' && t !== 'open') {
    selObj = null;
    camSel = false;
    craneOn = false;
  }
  $('#buildBtn').setAttribute('aria-pressed', String(build.on));
  syncSet();
  syncBuild();
  syncBars();
  renderWorld();
  if (drawType()) stepBack();
}
// 짓기 on: its tab opens with a tool in hand. Off: the tools are put down (and on a phone the sheet closes)
// 짓기 (its button and B): a computer goes straight to the plan with only what building needs; the tools for the 3D view stay in the panel
function buildPress() {
  if (PLAN.on) return planEnd(true);
  if (build.on || !vpRoom()) return buildToggle();
  planStart(state.set.props.some(o => o.type === 'wall') ? 'pick' : 'wall');
}
function buildToggle(on = !build.on) {
  if (on) {
    if (placing) cancelPlace();
    if (pane !== 'set') openPane('set');
    paneTab('set', 'build');
    buildTool(['pick', 'open'].includes(build.tool) ? 'wall' : build.tool);
  } else if (PLAN.on) planEnd(true);
  else {
    buildTool('pick');
    if (small() && pane === 'set') openPane(null);
  }
}

/* ---------- on the picture ---------- */
function drawBuild(ctx, toC, scr, k) {
  if (worldCv && !flat()) {
    if (PLAN.on)
      for (const id of PLAN.mark.split(' ')) {
        const o = findPiece(id);
        if (o) drawSelBox(ctx, toC, scr, o);
      }
    return;
  } // beside the plan: the piece that is chosen on it
  drawLengths(ctx, toC, scr);
  if (flat()) return; // on the plan: planDraw
  const o = !build.pts.length && build.id && buildSeen() ? findPiece(build.id) : null;
  if (o && !placing) {
    drawSelBox(ctx, toC, scr, o);
    drawPulls(ctx, toC, scr, k, o);
  }
  if (!build.on || build.tool === 'paint') return;
  const type = drawType(),
    pts = build.pts,
    hv = buildAim(),
    last = pts[pts.length - 1],
    lv = (last || hv || {}).y || 0,
    at = (q, y = 0.02) => {
      const c = toC({ x: q.x, y: lv + y, z: q.z });
      return c.z > 0.05 ? scr(c) : null;
    };
  ctx.save();
  ctx.lineWidth = 1.5;
  for (const q of buildEnds()) {
    const s = at(q);
    if (s) {
      ctx.strokeStyle = 'rgba(255,255,255,.55)';
      ctx.beginPath();
      ctx.arc(s.x, s.y, 3.5, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  const quad = cs => {
      const ss = cs.map(q => at(q, q.y));
      if (ss.some(v => !v)) return;
      ctx.beginPath();
      ss.forEach((v, i) => (i ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y)));
      ctx.closePath();
      ctx.fillStyle = 'rgba(255,255,255,.16)';
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    },
    label = (a, b, t, up = 14) => {
      const p = at(a),
        q = at(b);
      if (p && q) selTag(ctx, { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 - up }, t);
    };
  if (last && hv && hv.line) {
    const p = at(hv),
      q = at(hv.line);
    if (p && q) {
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = 'rgba(255,255,255,.8)';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  if (last && hv && B_LINE.has(type)) {
    const H = build.h[type],
      L = Math.hypot(hv.x - last.x, hv.z - last.z);
    quad([
      { ...last, y: 0 },
      { ...hv, y: 0 },
      { ...hv, y: H },
      { ...last, y: H },
    ]);
    if (L > 0.05) label(last, hv, build.typed ? build.typed + 'm' : `${fmt(L, 2)}m`);
  } else if (last && hv) {
    const y =
        type === 'floor'
          ? 0.02
          : type === 'ceil' || type === 'roof'
            ? wallsTop({
                x: (last.x + hv.x) / 2,
                z: (last.z + hv.z) / 2,
                yaw: 0,
                type: 'ceil',
                sx: Math.max(0.1, Math.abs(hv.x - last.x)),
                sd: Math.max(0.1, Math.abs(hv.z - last.z)),
              })
            : build.h[type],
      c = [
        [last.x, last.z],
        [hv.x, last.z],
        [hv.x, hv.z],
        [last.x, hv.z],
      ].map(([x, z]) => ({ x, z, y }));
    quad(c);
    if (y > 0.05) {
      ctx.strokeStyle = 'rgba(255,255,255,.7)';
      ctx.beginPath();
      c.forEach(q => {
        const a = at(q, 0),
          b = at(q, y);
        if (a && b) {
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        }
      });
      ctx.stroke();
    }
    label({ x: last.x, z: last.z }, { x: hv.x, z: last.z }, `${fmt(Math.abs(hv.x - last.x), 2)}m`, 0);
    label({ x: hv.x, z: last.z }, { x: hv.x, z: hv.z }, `${fmt(Math.abs(hv.z - last.z), 2)}m`, 0);
  }
  for (const q of pts) {
    const s = at(q);
    if (s) selKnob(ctx, s);
  }
  if (hv) {
    const s = at(hv);
    if (s) {
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(s.x, s.y, hv.snap === 'end' || hv.snap === 'wall' ? 9 : 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/* ---------- the set on paper: the plan with its measures, every wall seen from the front, what has to be built and bought ----------
   Lengths on paper are whole millimetres and the drawings have a true scale, as the workshop is used to; on the screen they stay metres. */
const mm = v => Math.round(v * 1000).toLocaleString('en-US');
// where people and things stand: a wall is looked at from there
function setMiddle() {
  const s = cur(),
    P = [...subjKeys(s).map(k => s[k]), ...state.set.props.filter(p => !PROPS[p.type].free && !WALLED[p.type])],
    n = P.length || 1;
  return { x: P.reduce((a, p) => a + p.x, 0) / n, z: P.reduce((a, p) => a + p.z, 0) / n };
}
// every wall as it is built, from the outermost point of one end to that of the other: { L, H, t, c middle on the floor, r to the right as one looks at it, fin what is seen, back if the other side is painted too, holes [{ type, u from the middle to the right, w, h, y }], off: how far to the right of c its mouldings count from }
function setWalls() {
  wallsMet();
  const rm = roomInfo(),
    out = [],
    mid = setMiddle(),
    hole = (p, u) => {
      const q = holeOf(p);
      return { type: p.type, u, w: q.w, h: q.h, y: q.y };
    };
  if (rm)
    for (const i of [0, 2, 1, 3]) {
      const o = ROOM_OUT[i],
        r = { x: o[1], z: -o[0] };
      out.push({
        wi: i,
        L: rm.side,
        H: rm.h,
        t: ROOM_T,
        c: { x: (o[0] * rm.side) / 2, z: (o[1] * rm.side) / 2 },
        r,
        fin: (rm.fins || {})[i] || rm.fin,
        tmat: rm.tmat,
        sides: [
          roomSide(
            rm,
            i,
            roomHoles(rm).filter(h => h.i === i),
          ),
        ],
        holes: openings()
          .filter(p => {
            const h = hostOf(p);
            return h && h.wi === i;
          })
          .map(p => hole(p, p.x * r.x + p.z * r.z)),
      });
    }
  for (const p of state.set.props) {
    const flat = p.type === 'flat' || (WALLED[p.type] && !hostOf(p));
    if (p.type !== 'wall' && !flat) continue;
    const d = propDims(p),
      a = wallAxis(p),
      f = (p.yaw || 0) * DEG,
      front = p.type !== 'wall' || (mid.x - p.x) * Math.sin(f) + (mid.z - p.z) * Math.cos(f) >= 0,
      r = front ? { x: -a.x, z: -a.z } : a,
      k = [p.fin || 'white', p.finB],
      K = p.type === 'wall' ? wallCut(p).x : [[-d.w / 2], [d.w / 2]],
      lo = Math.min(...K[0]),
      hi = Math.max(...K[1]),
      m = (lo + hi) / 2,
      c = { x: p.x + a.x * m, z: p.z + a.z * m };
    out.push({
      id: p.id,
      L: hi - lo,
      H: d.h,
      t: d.d,
      c,
      off: front ? m : -m,
      r,
      fin: front || !k[1] ? k[0] : k[1],
      back: p.type === 'wall' && k[1] && k[1] !== k[0] ? (front ? k[1] : k[0]) : null,
      tmat: p.tmat,
      sides: p.type === 'wall' ? trimSides(p, yawFrame({ x: 0, y: 0, z: 0 }, 0)) : [],
      look: front ? 0 : 1,
      holes:
        p.type === 'wall'
          ? openings()
              .filter(q => {
                const h = hostOf(q);
                return h && h.w === p;
              })
              .map(q => hole(q, (q.x - c.x) * r.x + (q.z - c.z) * r.z))
          : p.type === 'flat'
            ? []
            : [hole(p, 0)],
    });
  }
  for (const w of out) {
    w.holes.sort((a, b) => a.u - b.u);
    w.area = Math.max(0, w.L * w.H - w.holes.reduce((s, h) => s + h.w * h.h, 0));
    const q = w.sides.find(q => q.s === (w.look || 0));
    w.trim = q ? q.style : '';
  }
  return out;
}
// wall and floor by finish (m²), boards of 4 × 8 feet, doors and windows by size, furniture by kind
const BOARD = 1.22 * 2.44;
function setTotals(W = setWalls()) {
  const add = (m, k, v) => m.set(k, (m.get(k) || 0) + v),
    wall = new Map(),
    floor = new Map(),
    ceil = new Map(),
    rm = roomInfo(),
    open = new Map(),
    prop = new Map(),
    back = new Map();
  const trim = new Map(),
    len = L => L.reduce((a, [p, q]) => a + q - p, 0);
  for (const w of W) {
    add(wall, w.fin, w.area);
    if (w.back) add(back, w.back, w.area);
    for (const q of w.sides) {
      const T = trimPlan(q),
        low = T.field.reduce((a, [x0, x1, y0, y1]) => a + (x1 - x0) * (y1 - y0), 0);
      for (const [k, v] of [
        ['걸레받이', len(T.base)],
        ['허리 몰딩', len(T.rail)],
        ['천장 몰딩', len(T.crown)],
        ['판 몰딩', T.frame.reduce((a, [x0, x1, y0, y1]) => a + 2 * (x1 - x0 + y1 - y0), 0)],
      ])
        if (v > 0.01) add(trim, k, v);
      if (low && q.s < 2) add(trim, '허리 아래 판', low);
    }
    for (const h of w.holes) add(open, [h.type, +h.w.toFixed(2), +h.h.toFixed(2), +h.y.toFixed(2)].join('|'), 1);
  }
  if (rm) {
    add(floor, rm.floor || 'oak', rm.area);
    add(ceil, 'white', rm.area);
  }
  for (const p of state.set.props) {
    const d = PROPS[p.type],
      q = propDims(p);
    if (p.type === 'floor') add(floor, p.mat || MAT0.floor || 'oak', q.w * q.d);
    else if (p.type === 'ceil' || p.type === 'roof') add(ceil, p.mat || MAT0[p.type] || 'white', q.w * q.d);
    else if (!WALLED[p.type] && !['wall', 'flat'].includes(p.type)) {
      const k = [p.type, q.w.toFixed(2), q.d.toFixed(2), q.h.toFixed(2), tintRgb(p) ? p.tint : ''].join('|');
      add(prop, k, 1);
    }
  }
  const area = W.reduce((a, w) => a + w.area, 0);
  return {
    wall: [...wall],
    back: [...back],
    trim: [...trim],
    area,
    boards: Math.ceil((area * 1.1) / BOARD),
    floor: [...floor],
    ceil: [...ceil],
    open: [...open].map(([k, n]) => {
      const [type, w, h, y] = k.split('|');
      return { type, w: +w, h: +h, y: +y, n };
    }),
    prop: [...prop].map(([k, n]) => {
      const [type, w, d, h, tint] = k.split('|');
      return { type, w: +w, d: +d, h: +h, tint, n };
    }),
  };
}
const finSay = (k, wall = true) =>
  ownCol(k) ? `직접 고른 색 ${k.toUpperCase()}` : (surfOf(k, wall) || FINISH.white).name;
// what draws on a canvas writes lines here: paths of an SVG, sharp at any size
function svgPen() {
  const out = [],
    n = v => +v.toFixed(2);
  let d = '',
    dash = '';
  const P = {
    out,
    fillStyle: '#000',
    strokeStyle: '#000',
    lineWidth: 1,
    beginPath() {
      d = '';
    },
    moveTo(x, y) {
      d += `M${n(x)} ${n(y)}`;
    },
    lineTo(x, y) {
      d += `${d ? 'L' : 'M'}${n(x)} ${n(y)}`;
    },
    closePath() {
      d += 'Z';
    },
    rect(x, y, w, h) {
      d += `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
    },
    setLineDash(a) {
      dash = a.join(' ');
    },
    fill(rule) {
      out.push(`<path d="${d}" fill="${P.fillStyle}"${rule === 'evenodd' ? ' fill-rule="evenodd"' : ''}/>`);
    },
    stroke() {
      out.push(
        `<path d="${d}" fill="none" stroke="${P.strokeStyle}" stroke-width="${P.lineWidth}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`,
      );
    },
    drawImage(cv, x, y, w, h) {
      out.push(
        `<image x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" preserveAspectRatio="none" href="${cv.toDataURL('image/png')}"/>`,
      );
    },
    text(t, x, y, { size = 9, turn = 0, col = '#111', at = 'middle', weight = 500 } = {}) {
      out.push(
        `<text x="${n(x)}" y="${n(y)}" font-size="${size}" font-weight="${weight}" fill="${col}" stroke="#fff" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke" text-anchor="${at}" dominant-baseline="central"${turn ? ` transform="rotate(${n(turn)} ${n(x)} ${n(y)})"` : ''}>${esc(String(t))}</text>`,
      );
    },
    // a measure: a thin line beside a–b, a short stroke across each end, the number on it
    dim(a, b, off, t) {
      const dx = b[0] - a[0],
        dy = b[1] - a[1],
        L = Math.hypot(dx, dy) || 1,
        ux = dx / L,
        uy = dy / L,
        nx = -uy * off,
        ny = ux * off,
        A = [a[0] + nx, a[1] + ny],
        B = [b[0] + nx, b[1] + ny],
        e = Math.sign(off),
        l = (p, q, w) => {
          P.beginPath();
          P.moveTo(...p);
          P.lineTo(...q);
          P.strokeStyle = '#111';
          P.lineWidth = w;
          P.stroke();
        };
      l(A, B, 0.5);
      for (const [p, q] of [
        [a, A],
        [b, B],
      ]) {
        l([p[0] - uy * e * 3, p[1] + ux * e * 3], [q[0] - uy * e * 3, q[1] + ux * e * 3], 0.35);
        l([q[0] - (ux - uy) * 2.6, q[1] - (uy + ux) * 2.6], [q[0] + (ux - uy) * 2.6, q[1] + (uy + ux) * 2.6], 1);
      }
      let r = Math.atan2(dy, dx) / DEG;
      if (r > 89.9) r -= 180;
      if (r < -90.1) r += 180;
      const c = Math.cos(r * DEG),
        s = Math.sin(r * DEG);
      P.text(t, (A[0] + B[0]) / 2 + s * 6, (A[1] + B[1]) / 2 - c * 6, { turn: r });
    },
  };
  return P;
}
// the set's own models on the drawing board: no perspective, no light, a thin line wherever one thing ends before another or an edge turns. G: groups in the
// app's axes; at: the middle of the picture on the nearest plane; r right, u up, n toward the one who looks; w × h metres, `deep` metres into the picture, px to a metre.
// colour: how much of the finishes' own colour is kept (0 = white models). → a canvas, or null while there are no graphics
const DRAFT_V =
  'uniform mat3 uvT; varying vec2 vU; varying vec3 vN; varying vec3 vC; varying float vZ; void main(){ vU = (uvT * vec3(uv, 1.)).xy; vN = normalMatrix * normal;\n#ifdef USE_COLOR\n vC = color.rgb;\n#else\n vC = vec3(1.);\n#endif\n gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); vZ = gl_Position.z * .5 + .5; }';
const DRAFT_F =
  'uniform float lines, cut; uniform vec3 c; uniform sampler2D map; varying vec2 vU; varying vec3 vN; varying vec3 vC; varying float vZ; void main(){ vec3 a = c * vC;\n#ifdef PIC\n vec4 t = texture2D(map, vU); if (t.a < cut) discard; a *= t.rgb;\n#endif\n vec3 N = normalize(vN); if (N.z < 0.) N = -N; float z = clamp(vZ, 0., 1.) * 255.; gl_FragColor = lines > .5 ? vec4(N.xy * .5 + .5, floor(z) / 255., fract(z)) : vec4(pow(min(a * 1.25, vec3(1.)), vec3(1. / 2.2)), 1.); }';
function draftPic({ G, at, r, u, n, w, h, deep, px, colour = 0 }) {
  if (!gl || !G.length) return null;
  const R = gl.R,
    W = Math.max(2, Math.round(w * px)),
    H = Math.max(2, Math.round(h * px)),
    sc = new THREE.Scene(),
    root = new THREE.Group(),
    V = a => new THREE.Vector3(-a.x, a.y, a.z),
    lines = { value: 0 },
    mats = new Map();
  root.scale.x = -1;
  sc.add(root);
  root.add(...G);
  const skin = m => {
    let q = mats.get(m);
    if (q) return q;
    const pic = m.map || null,
      glass = m.transparent && m.opacity < 0.6;
    if (pic && pic.matrixAutoUpdate) pic.updateMatrix(); // glass is drawn as a pale pane
    q = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      vertexColors: !!m.vertexColors,
      defines: pic && !glass ? { PIC: 1 } : {},
      vertexShader: DRAFT_V,
      fragmentShader: DRAFT_F,
      uniforms: {
        lines,
        cut: { value: pic ? m.alphaTest || (m.transparent ? 0.5 : 0) : 0 },
        c: { value: glass ? new THREE.Color(0.62, 0.68, 0.7) : m.color ? m.color.clone() : new THREE.Color(1, 1, 1) },
        map: { value: pic },
        uvT: { value: pic ? pic.matrix : new THREE.Matrix3() },
      },
    });
    mats.set(m, q);
    return q;
  };
  root.traverse(q => {
    if (q.isLight || q.isSprite || q.isPoints || q.isLine) q.visible = false;
    else if (q.isMesh) {
      if (q.material === gl.mats.hid || q.material === gl.mats.cut) q.visible = false;
      else q.material = Array.isArray(q.material) ? q.material.map(skin) : skin(q.material);
    }
  });
  const cam = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0, deep),
    rt = new THREE.WebGLRenderTarget(W, H, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }),
    col = new Uint8Array(W * H * 4),
    geo = new Uint8Array(W * H * 4),
    cc = R.getClearColor(new THREE.Color()),
    ca = R.getClearAlpha();
  cam.matrixAutoUpdate = false;
  cam.matrix.makeBasis(V(r), V(u), V(n)).setPosition(V(at));
  cam.updateMatrixWorld(true);
  try {
    for (const [i, buf, c, a] of [
      [0, col, [1, 1, 1], 0],
      [1, geo, [0.5, 0.5, 1], 1],
    ]) {
      lines.value = i;
      R.setClearColor(new THREE.Color(...c), a);
      R.setRenderTarget(rt);
      R.clear();
      R.render(sc, cam);
      R.readRenderTargetPixels(rt, 0, 0, W, H, buf);
    }
  } finally {
    R.setRenderTarget(null);
    R.setClearColor(cc, ca);
    rt.dispose();
    mats.forEach(m => m.dispose());
  }
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const cx = cv.getContext('2d'),
    im = cx.createImageData(W, H),
    D = im.data,
    ink = new Float32Array(W * H),
    z = i => ((geo[i * 4 + 2] + geo[i * 4 + 3] / 255) / 255) * deep,
    step = 1 / px;
  // a line stands on the nearer of two neighbours: dark where there is a drop behind it, light where a face only turns
  const pair = (i, j) => {
    const a = i * 4,
      b = j * 4,
      nx = (geo[a] - 127.5) / 127.5,
      ny = (geo[a + 1] - 127.5) / 127.5,
      mx = (geo[b] - 127.5) / 127.5,
      my = (geo[b + 1] - 127.5) / 127.5,
      nz = Math.sqrt(Math.max(0.0004, 1 - nx * nx - ny * ny)),
      mz = Math.sqrt(Math.max(0.0004, 1 - mx * mx - my * my)),
      za = z(i),
      zb = z(j),
      dz = Math.abs(za - zb),
      lean = Math.min(6, Math.max(Math.hypot(nx, ny) / nz, Math.hypot(mx, my) / mz)) * step * 2.2,
      k = dz > 0.0025 + lean ? (dz > 0.05 ? 0.85 : 0.6) : nx * mx + ny * my + nz * mz < 0.86 ? 0.34 : 0;
    if (!k) return;
    const q = za <= zb ? i : j;
    if (ink[q] < k) ink[q] = k;
    if (dz < 0.05) {
      const o = q === i ? j : i;
      if (ink[o] < k * 0.5) ink[o] = k * 0.5;
    }
  };
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (x + 1 < W) pair(i, i + 1);
      if (y + 1 < H) pair(i, i + W);
    }
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x,
        o = ((H - 1 - y) * W + x) * 4,
        a = i * 4;
      if (geo[a + 2] === 255 && geo[a + 3] === 255) continue;
      const nx = (geo[a] - 127.5) / 127.5,
        ny = (geo[a + 1] - 127.5) / 127.5,
        lit = 1 - (1 - Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny))) * 0.32,
        l = 1 - ink[i];
      for (let c = 0; c < 3; c++)
        D[o + c] = (255 - (255 - col[a + c]) * colour) * lit * l + (colour ? 24 : 58) * (1 - l);
      D[o + 3] = 255;
    }
  cx.putImageData(im, 0, 0);
  return cv;
}
// a copy of a piece as it stands, whole: walls and what hangs on them are drawn too while they are left out of the shot
function draftOf(p) {
  const q = gl && gl.set && gl.set.pcs.get(p.id);
  if (!q) return null;
  const hid = [],
    vis = [],
    show = (m, on) => {
      vis.push([m, m.visible]);
      m.visible = on;
    };
  if (q.off)
    q.G.traverse(m => {
      if (m.isMesh && m.userData.seen) {
        hid.push([m, m.userData.seen]);
        m.material = m.userData.seen;
        m.userData.seen = null;
      }
    });
  if (q.cut) {
    q.cut.full.forEach(m => show(m, true));
    if (q.cut.low) show(q.cut.low, false);
  }
  const g = q.G.clone();
  for (const [m, v] of vis) m.visible = v;
  for (const [m, s] of hid) {
    m.material = gl.mats.hid;
    m.userData.seen = s;
  }
  return g;
}
// the furniture from above, k px to a metre → { img, x0, x1, z0, z1 }: under the walls of a plan
function planPic(k) {
  if (!gl) return null;
  const G = state.set.props.filter(planned).map(draftOf).filter(Boolean);
  if (!G.length) return null;
  const B = new THREE.Box3();
  G.forEach(g => B.expandByObject(g));
  const { min: a, max: b } = B.expandByScalar(0.05),
    top = b.y + 0.1; // their true outlines: a tree's crown reaches over its box
  const img = draftPic({
    G,
    at: { x: (a.x + b.x) / 2, y: top, z: (a.z + b.z) / 2 },
    r: { x: 1, y: 0, z: 0 },
    u: { x: 0, y: 0, z: 1 },
    n: { x: 0, y: 1, z: 0 },
    w: b.x - a.x,
    h: b.z - a.z,
    deep: top - Math.min(0, a.y) + 0.05,
    px: Math.min(k, 4000 / Math.max(b.x - a.x, b.z - a.z)),
  });
  return img && { img, x0: a.x, x1: b.x, z0: a.z, z1: b.z };
}
// one wall from the front in its finish, with what is set into it and hung on it
function wallPic(q, k) {
  if (!gl) return null;
  const r = { x: q.r.x, y: 0, z: q.r.z },
    n = { x: q.r.z, y: 0, z: -q.r.x },
    own = q.id ? findPiece(q.id) : null,
    G = [],
    on = state.set.props.filter(p => {
      const h = p.id !== q.id && hostWall(p);
      return h && (q.id ? h.id === q.id : h.wi === q.wi);
    });
  let made = null;
  if (own && own.type !== 'wall') {
    const g = draftOf(own);
    if (g) G.push(g);
  } else {
    const g = new THREE.Group(),
      o = q.id ? 0 : q.t / 2;
    made = polyGeo(
      cutRects(
        -q.L / 2,
        q.L / 2,
        q.H,
        q.holes.map(h => ({ u: h.u, half: h.w / 2, y0: h.y, y1: h.y + h.h })),
      ).flatMap(([a, b, c, d]) => polyBox(a, c, -q.t / 2, b, d, q.t / 2)),
    );
    g.add(new THREE.Mesh(made, surfMat(q.fin, true)));
    const t = q.sides.find(v => v.s === (q.look || 0)),
      fs = [];
    if (t) {
      trimFaces(fs, { ...t, S: yawFrame({ x: q.off || 0, y: 0, z: -q.t / 2 }, 180) }, trimMat(t.style, t.key, q.tmat));
      glMeshes(fs, false).forEach(m => g.add(m));
    }
    g.position.set(q.c.x - n.x * o, 0, q.c.z - n.z * o);
    g.rotation.y = Math.atan2(-r.z, r.x);
    G.push(g);
  }
  const base = own ? yOf(own) : 0;
  if (made && base) G[0].position.y = base;
  for (const p of on) {
    const g = draftOf(p);
    if (g) G.push(g);
  }
  const img = draftPic({
    G,
    at: { x: q.c.x + n.x * 1.2, y: base + q.H / 2, z: q.c.z + n.z * 1.2 },
    r,
    u: { x: 0, y: 1, z: 0 },
    n,
    w: q.L,
    h: q.H,
    deep: 1.6 + q.t,
    px: Math.min(k, 4000 / Math.max(q.L, q.H)),
    colour: 0.86,
  });
  if (made) made.dispose();
  return img;
}
const MMPX = 96 / 25.4,
  scaleFor = (fits, list) => list.find(fits) || list[list.length - 1];
const svgDoc = (P, W, H, say) =>
  `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${say}" viewBox="0 0 ${W.toFixed(1)} ${H.toFixed(1)}" style="width:${(W / MMPX).toFixed(2)}mm;height:${(H / MMPX).toFixed(2)}mm">${P.out.join('')}</svg>`;
function planSvg(W) {
  const rm = roomInfo(),
    foot = p => (p.type === 'wall' ? wallFoot(p) : footprint(p)),
    whole = state.set.props.filter(p => !WALLED[p.type] || !hostOf(p)),
    edges = L => [L.map(p => p.x), L.map(p => p.z)].flatMap(v => [Math.min(...v), Math.max(...v)]),
    M = 62; // px round it, for the measures
  const swing = state.set.props
      .filter(p => WALLED[p.type])
      .map(p => {
        const H = hostOf(p),
          F = yawFrame({ x: p.x, y: 0, z: p.z }, p.yaw || 0);
        return {
          H: H || {},
          pts: leafLines(p, H ? H.t : propDims(p).d, H ? H.z : 0)
            .flat()
            .map(([u, v]) => fp3(F, u, 0, v)),
        };
      }),
    built = whole.filter(p => PROPS[p.type].free || PROPS[p.type].wall).flatMap(foot);
  if (rm) built.push({ x: rm.x0 - ROOM_T, z: rm.z0 - ROOM_T }, { x: rm.x1 + ROOM_T, z: rm.z1 + ROOM_T });
  const [x0, x1, z0, z1] = edges([...whole.flatMap(foot), ...built, ...swing.flatMap(s => s.pts)]),
    [a0, a1, b0, b1] = edges(built.length ? built : whole.flatMap(foot)); // the sheet holds everything, over all is what is built
  const den = scaleFor(
      d => (((x1 - x0) * 1000) / d) * MMPX + 2 * M <= 1032 && (((z1 - z0) * 1000) / d) * MMPX + 2 * M <= 590,
      [20, 25, 30, 40, 50, 60, 75, 100, 125, 150, 200, 250, 300, 400, 500],
    ),
    k = (1000 / den) * MMPX,
    w = (x1 - x0) * k + 2 * M,
    h = (z1 - z0) * k + 2 * M + 22,
    X = x => M + (x - x0) * k,
    Y = z => M + (z1 - z) * k,
    P = svgPen();
  planSet(P, { X, Y, k, dark: '#26282B', pic: planPic(k * (small() ? 2 : 3)) });
  // furniture carries the number it has in the list; walls the number of their picture
  const kinds = [...new Set(setTotals(W).prop.map(p => p.type))];
  for (const p of state.set.props) {
    const i = kinds.indexOf(p.type);
    if (i < 0) continue;
    const b = boxOf(p),
      F = yawFrame({ x: b.x, y: 0, z: b.z }, b.yaw),
      u = b.w / 2 - Math.min(0.12, b.w / 4),
      v = b.d / 2 - Math.min(0.12, b.d / 4),
      clear = q =>
        !state.set.props.some(o => {
          if (o === p || !planned(o) || PROPS[o.type].flat) return false;
          const e = boxOf(o),
            c = toBox({ cx: e.x, cy: 0, cz: e.z, yaw: e.yaw }, q);
          return Math.abs(c.x) < 0.1 + e.w / 2 && Math.abs(c.z) < 0.1 + e.d / 2;
        }),
      f =
        (b.h < 0.05 &&
          [
            [-u, v],
            [u, v],
            [u, -v],
            [-u, -v],
          ]
            .map(([x, z]) => fp3(F, x, 0, z))
            .find(clear)) ||
        b;
    P.text(i + 1, X(f.x), Y(f.z), { size: 8, col: '#4A473F' });
  }
  const mid = setMiddle(),
    tag = (x, y, t) => {
      P.beginPath();
      for (let i = 0; i <= 24; i++) {
        const a = (i / 24) * 2 * Math.PI,
          q = [x + Math.cos(a) * 7, y + Math.sin(a) * 7];
        i ? P.lineTo(...q) : P.moveTo(...q);
      }
      P.closePath();
      P.fillStyle = '#fff';
      P.fill();
      P.strokeStyle = '#111';
      P.lineWidth = 0.8;
      P.stroke();
      P.text(t, x, y, { size: 8.5, weight: 700 });
    };
  W.forEach((q, i) => {
    const n = { x: q.r.z, z: -q.r.x },
      a = [X(q.c.x - (q.r.x * q.L) / 2), Y(q.c.z - (q.r.z * q.L) / 2)],
      b = [X(q.c.x + (q.r.x * q.L) / 2), Y(q.c.z + (q.r.z * q.L) / 2)]; // n: from the wall to the one who looks at it
    const out = Math.max(
      q.t / (q.id ? 2 : 1),
      ...swing
        .filter(s => (q.id ? s.H.w && s.H.w.id === q.id : s.H.wi === q.wi))
        .flatMap(s => s.pts.map(p => (q.c.x - p.x) * n.x + (q.c.z - p.z) * n.z)),
    );
    if (q.L * k > 26) P.dim(a, b, -(out * k + 13), mm(q.L)); // outside its thickness and the doors that open that way. Its number stands before its middle, or beside that where a door opens or another wall comes in
    const spot = u => [q.c.x + q.r.x * u + n.x * (q.t / 2 + 12 / k), q.c.z + q.r.z * u + n.z * (q.t / 2 + 12 / k)],
      free = u => {
        const [x, z] = spot(u);
        return (
          !q.holes.some(h => Math.abs(h.u - u) < h.w / 2 + 8 / k) &&
          !W.some(
            o =>
              o !== q &&
              Math.abs((x - o.c.x) * o.r.x + (z - o.c.z) * o.r.z) < o.L / 2 + 8 / k &&
              Math.abs((x - o.c.x) * o.r.z - (z - o.c.z) * o.r.x) < o.t / 2 + 8 / k,
          )
        );
      },
      [x, z] = spot([0, 0.25, -0.25, 0.38, -0.38].map(v => v * q.L).find(free) ?? 0);
    tag(X(x), Y(z), i + 1);
  });
  // over all, unless one wall's number says it already
  const all = (len, ax) => W.length > 1 && !W.some(q => Math.abs(q.r[ax]) < 0.02 && Math.abs(q.L - len) < 0.004);
  if (all(a1 - a0, 'z')) P.dim([X(a0), Y(b0)], [X(a1), Y(b0)], 40 + (b0 - z0) * k, mm(a1 - a0));
  if (all(b1 - b0, 'x')) P.dim([X(a0), Y(b0)], [X(a0), Y(b1)], -40 - (a0 - x0) * k, mm(b1 - b0));
  {
    const m = [10, 5, 2, 1].find(v => v * k < 190) || 1,
      x = 8,
      y = h - 10;
    P.beginPath();
    P.moveTo(x, y);
    P.lineTo(x + m * k, y);
    for (const v of [0, 1, m]) {
      P.moveTo(x + v * k, y - 4);
      P.lineTo(x + v * k, y);
    }
    P.strokeStyle = '#111';
    P.lineWidth = 0.8;
    P.stroke();
    for (const v of new Set([0, 1, m])) P.text(v ? v + 'm' : 0, x + v * k, y - 11, { size: 8.5 });
  }
  {
    const x = w - 20,
      y = 24,
      g = -(state.set.sun.north || 0) * DEG,
      R = (a, b) => [x + a * Math.cos(g) - b * Math.sin(g), y + a * Math.sin(g) + b * Math.cos(g)];
    P.beginPath();
    [
      [0, -11],
      [5, 6],
      [0, 3],
      [-5, 6],
    ].forEach((q, i) => (i ? P.lineTo(...R(...q)) : P.moveTo(...R(...q))));
    P.closePath();
    P.fillStyle = '#111';
    P.fill();
    P.text('N', ...R(0, -17), { size: 9, weight: 700 });
  }
  return { svg: svgDoc(P, w, h, '세트 평면도'), den, kinds, mid };
}
// one wall from the front: its holes with their sizes, how far they stand from its ends and above the floor
function wallSvg(q, den) {
  const k = (1000 / den) * MMPX,
    l = 30,
    t = 20,
    W = q.L * k + l + 8,
    H = q.H * k + t + (q.holes.length ? 34 : 10),
    X = u => l + (u + q.L / 2) * k,
    Y = y => t + (q.H - y) * k,
    P = svgPen(),
    box = (a, b, c, d, w, f) => {
      P.beginPath();
      P.rect(X(a), Y(d), (b - a) * k, (d - c) * k);
      if (f) {
        P.fillStyle = f;
        P.fill();
      }
      P.strokeStyle = '#111';
      P.lineWidth = w;
      P.stroke();
    };
  const pic = wallPic(q, k * (small() ? 2 : 3));
  if (pic) P.drawImage(pic, X(-q.L / 2), Y(q.H), q.L * k, q.H * k);
  box(-q.L / 2, q.L / 2, 0, q.H, 1.2);
  P.dim([X(-q.L / 2), Y(q.H)], [X(q.L / 2), Y(q.H)], -9, mm(q.L));
  P.dim([X(-q.L / 2), Y(0)], [X(-q.L / 2), Y(q.H)], -14, mm(q.H));
  for (const h of q.holes) {
    const d = OPENINGS[h.type],
      a = h.u - h.w / 2,
      b = h.u + h.w / 2,
      m = [X(h.u), Y(h.y + h.h * (d.sill === undefined ? 0.72 : 0.5))];
    if (!pic) box(a, b, h.y, h.y + h.h, 1, '#fff');
    if (!pic && d.sill !== undefined) {
      P.beginPath();
      P.moveTo(X(h.u), Y(h.y));
      P.lineTo(X(h.u), Y(h.y + h.h));
      P.moveTo(X(a), m[1]);
      P.lineTo(X(b), m[1]);
      P.strokeStyle = '#A9A69C';
      P.lineWidth = 0.6;
      P.stroke();
    }
    P.text(PROPS[h.type].name, m[0], m[1] - 6, { size: 8 });
    P.text(`${mm(h.w)}×${mm(h.h)}`, m[0], m[1] + 5, { size: 8 });
    if (h.y > 0.02) {
      P.beginPath();
      P.moveTo(m[0], Y(0));
      P.lineTo(m[0], Y(h.y));
      P.strokeStyle = '#111';
      P.lineWidth = 0.5;
      P.stroke();
      if (h.y * k > 12) P.text(mm(h.y), m[0] + 3, Y(h.y / 2), { size: 8, at: 'start' });
    }
  }
  if (q.holes.length) {
    const c = [-q.L / 2, ...q.holes.flatMap(h => [h.u - h.w / 2, h.u + h.w / 2]), q.L / 2];
    for (let i = 0; i < c.length - 1; i++)
      if (c[i + 1] - c[i] > 0.02)
        P.dim([X(c[i]), Y(0)], [X(c[i + 1]), Y(0)], 20, (c[i + 1] - c[i]) * k > 20 ? mm(c[i + 1] - c[i]) : '');
  }
  return svgDoc(P, W, H, '벽 정면도');
}
const setEmpty = () => !roomInfo() && !state.set.props.length;
// the pictures and models the set shows are here, or have failed; 4 s at most
async function draftReady() {
  for (let i = 0; gl && i < 40; i++) {
    glSync(cur(), false);
    const rm = roomInfo(),
      S = [
        ...(rm ? [rm.floor, rm.fin, ...Object.values(rm.fins || {})] : []),
        ...state.set.props.flatMap(p => [p.fin, p.finB, p.mat]),
      ]
        .filter(Boolean)
        .map(k => surfOf(k, true))
        .filter(T => T && T.m),
      wait =
        state.set.props.some(p => (propSrc[p.type] || {}).state === 'loading') ||
        Object.values(surfSrc).some(q => !q.ready && !q.err) ||
        (S.length && !Object.keys(surfSrc).length);
    if (!wait) return;
    await new Promise(f => setTimeout(f, 100));
  }
}
const TRIM_SAY = {
  '걸레받이': '높이 100',
  '허리 몰딩': '바닥에서 900',
  '천장 몰딩': '90×71',
  '판 몰딩': '폭 28 액자틀',
};
async function exportSet() {
  kfReset();
  if (play) stopPlay();
  if (setEmpty()) return toast('아직 세트가 비어 있어요');
  await draftReady();
  const W = setWalls(),
    T = setTotals(W),
    plan = planSvg(W),
    A = v => fmt(v, 1) + '㎡',
    long = Math.max(0, ...W.map(q => q.L)),
    high = Math.max(0, ...W.map(q => q.H)),
    den = scaleFor(d => (long * 1000) / d <= 125 && (high * 1000) / d <= 75, [25, 50, 75, 100, 150, 200]),
    row = (...c) => `<tr>${c.map((v, i) => (i ? `<td>${v}</td>` : `<th>${v}</th>`)).join('')}</tr>`;
  const made = [
    ...T.wall.map(([k, v]) => row('벽', esc(finSay(k)), A(v))),
    ...T.back.map(([k, v]) => row('벽 뒷면', esc(finSay(k)), A(v))),
    T.area ? row('합판 4×8자', '1,220×2,440 · 여유 10%', `약 ${T.boards}장`) : '',
    ...T.trim.map(([k, v]) =>
      row(k, k === '허리 아래 판' ? '벽 위에 덧대는 면' : TRIM_SAY[k], k === '허리 아래 판' ? A(v) : fmt(v, 1) + 'm'),
    ),
    ...T.floor.map(([k, v]) => row('바닥', esc(finSay(k, false)), A(v))),
    ...T.ceil.map(([k, v]) => row('천장', esc(finSay(k, false)), A(v))),
    ...T.open.map(o =>
      row(esc(PROPS[o.type].name), `${mm(o.w)}×${mm(o.h)}${o.y > 0.02 ? ` · 바닥에서 ${mm(o.y)}` : ''}`, o.n + '개'),
    ),
  ].join('');
  const box = $('#setPrint');
  box.innerHTML = `<header class="phead"><h1>${esc(state.title || 'PREVIO')}</h1><b>세트 도면</b><p>치수는 밀리미터 · A4에 실제 크기(100%)로 인쇄하면 축척이 맞아요</p></header><section class="splan"><h2>평면도 <small>1:${plan.den}</small></h2>${plan.svg}</section>
    ${W.length ? `<section><h2>벽 정면도 <small>1:${den} · 세트 안쪽에서 본 모습</small></h2><div class="selev">${W.map((q, i) => `<figure><figcaption><b>${i + 1}</b>${esc(finSay(q.fin))}${q.trim && q.trim !== 'b' ? ` · ${TRIMS[q.trim]}` : ''}${q.back ? ` · 뒷면 ${esc(finSay(q.back))}` : ''} · ${A(q.area)}</figcaption>${wallSvg(q, den)}</figure>`).join('')}</div></section>` : ''}
    <section class="slist">${made ? `<div><h2>짓기 물량</h2><table><tbody>${made}</tbody></table></div>` : ''}${
      T.prop.length
        ? `<div><h2>소품</h2><table><tbody>${T.prop
            .sort((a, b) => plan.kinds.indexOf(a.type) - plan.kinds.indexOf(b.type))
            .map(p =>
              row(
                plan.kinds.indexOf(p.type) + 1,
                esc(PROPS[p.type].name + (p.tint ? ` (${finSay(p.tint)})` : '')),
                [p.w, p.d, p.h]
                  .filter(v => v >= 0.0005)
                  .map(mm)
                  .join('×'),
                p.n + '개',
              ),
            )
            .join('')}</tbody></table></div>`
        : ''
    }</section>`;
  Promise.all(
    [...box.querySelectorAll('image')].map(q => {
      const i = new Image();
      i.src = q.getAttribute('href');
      return i.decode().catch(() => {});
    }),
  ).then(() => printDoc('print-set'));
}
// the same amounts in one line under the building tools
function setLine() {
  if (setEmpty()) return '';
  const T = setTotals(),
    n = t => T.open.filter(o => (OPENINGS[o.type].sill !== undefined) === t).reduce((a, o) => a + o.n, 0),
    fl = T.floor.reduce((a, [, v]) => a + v, 0),
    pr = T.prop.reduce((a, p) => a + p.n, 0);
  return [
    T.area && `벽 ${fmt(T.area, 1)}㎡`,
    fl && `바닥 ${fmt(fl, 1)}㎡`,
    n(false) && `문 ${n(false)}`,
    n(true) && `창 ${n(true)}`,
    pr && `소품 ${pr}`,
  ]
    .filter(Boolean)
    .join(' · ');
}
// from above, while the building tools are open, every wall tells its length
function drawLengths(ctx, toC, scr) {
  if (mode !== 'top' || !buildSeen() || build.pts.length) return;
  const at = (x, z) => {
    const c = toC({ x, y: 0.02, z });
    return c.z > 0.05 ? scr(c) : null;
  };
  ctx.save();
  ctx.font = '500 11.5px "Archivo Narrow","Pretendard Variable",sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  const s = cur(),
    marks = flat() ? [s.cam, ...subjKeys(s).map(k => s[k])].map(p => at(p.x, p.z)).filter(Boolean) : [],
    ends = flat() ? state.set.props.filter(o => o.type === 'wall').flatMap(wallEnds) : []; // on the plan a wall is as long as it was drawn or typed, from corner to corner; on paper as long as it is built
  for (const q of setWalls()) {
    if (q.id && q.id === build.id && !flat()) continue;
    const own = flat() && q.id && findPiece(q.id),
      t = `${fmt(own && own.type === 'wall' ? wallLen(own) : q.L, 2)}m`,
      a = at(q.c.x - (q.r.x * q.L) / 2, q.c.z - (q.r.z * q.L) / 2),
      b = at(q.c.x + (q.r.x * q.L) / 2, q.c.z + (q.r.z * q.L) / 2);
    if (!a || !b) continue;
    const L = Math.hypot(b.x - a.x, b.y - a.y);
    if (L < 40) continue;
    let r = Math.atan2(b.y - a.y, b.x - a.x);
    const out = { x: (b.y - a.y) / L, y: -(b.x - a.x) / L },
      spot = v => ({
        x: (a.x + b.x) / 2 + (b.x - a.x) * v + out.x * 13,
        y: (a.y + b.y) / 2 + (b.y - a.y) * v + out.y * 13,
      }),
      clear = v =>
        !marks.some(p => Math.hypot(p.x - spot(v).x, p.y - spot(v).y) < 32) &&
        !ends.some(p => {
          const dx = p.x - q.c.x,
            dz = p.z - q.c.z,
            u = dx * q.r.x + dz * q.r.z;
          return (
            Math.abs(dx * q.r.z - dz * q.r.x) < 0.2 &&
            Math.abs(u) < q.L / 2 - 0.2 &&
            (Math.abs(u - v * q.L) * L) / q.L < 26
          );
        }) &&
        !state.set.props.some(o => {
          if (!WALLED[o.type]) return false;
          const dx = o.x - q.c.x,
            dz = o.z - q.c.z;
          return (
            Math.abs(dx * q.r.z - dz * q.r.x) < 0.25 &&
            (Math.abs(dx * q.r.x + dz * q.r.z - v * q.L) * L) / q.L < ((holeOf(o).w / 2) * L) / q.L + 18
          );
        }),
      v = [0, 0.2, -0.2, 0.3, -0.3, 0.38, -0.38].find(clear) || 0,
      m = spot(v); // beside a door, a window, another wall's end or a person, not over it
    if (r > Math.PI / 2 - 0.01) r -= Math.PI;
    if (r < -Math.PI / 2 - 0.01) r += Math.PI;
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.rotate(r);
    ctx.lineWidth = 3;
    ctx.strokeStyle = flat() ? PAPER : 'rgba(17,18,20,.85)';
    ctx.strokeText(t, 0, 0);
    ctx.fillStyle = flat() ? '#5B5850' : '#fff';
    ctx.fillText(t, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

/* ---------- wiring, called once by main.js ---------- */
function buildInit() {
  const redraw = () => {
    syncBuild();
    renderWorld();
  };
  $('#bTool').innerHTML = Object.entries({
    pick: '고르기',
    wall: '벽',
    open: '문 · 창',
    floor: '바닥',
    block: '블록',
    paint: '칠하기',
  })
    .map(([k, n]) => icoBtn('bt', k, n, B_ICON[k], k === 'pick'))
    .join('');
  $('#buildBtn').onclick = buildPress;
  $('#bDone').onclick = () => buildToggle(false);
  $('#bTool').addEventListener('click', e => {
    const b = e.target.closest('[data-bt]');
    if (b) buildTool(b.dataset.bt);
  });
  $('#bSize').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.bh) build.h[drawType()] = +d.bh;
    redraw();
  });
  $('#bOpt').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || b.closest('.surf')) return;
    const d = b.dataset;
    if (d.quick) return quickSet(d.quick);
    if (d.unroom) {
      roomToWalls();
      return buildTool('pick');
    }
    if (d.open) {
      startPlace(d.open);
      return redraw();
    }
    if (d.shape) {
      build.shape = d.shape;
      build.pts = [];
      build.id = null;
      redraw();
    }
  });
  surfWire($('#bOpt'), (a, key) => {
    if (a === 'trim') {
      build.trim = key;
      syncBuild();
      return;
    }
    if (a === 'paint') {
      build.key = key;
      syncBuild();
      return;
    }
    build.mats.floor = key;
    const o = build.id && findPiece(build.id);
    if (o && o.type === 'floor') o.mat = key;
  });
  surfWire($('#propEdit'), (a, key) => {
    const C = chosen(),
      o = C[0];
    if (!o) return;
    const L = C.length > 1 ? C.filter(q => TINT[q.type]) : C;
    if (a === 'trim') {
      const S = ['trim', 'trimB'],
        had = S.filter(k => o[k] !== undefined);
      putTrim(o, had.length ? had : S, key);
      return;
    }
    const back =
      !key || (!ownCol(key) && (a === 'tint' || (a === 'mat' && WALLED[o.type])) && L.every(q => q[a] === key));
    for (const q of L) {
      if (back) delete q[a];
      else q[a] = key;
      if (a === 'fin') delete q.finB;
    }
  }); // the chosen colour of a door or a piece pressed again: back to its own
  $('#setPlanBtn').onclick = () => {
    xMenu(false);
    exportSet();
  };
  $('#bPlan').onclick = exportSet;
  $('#bAll').onclick = () => {
    build.all = !build.all;
    syncBuild();
  };
  $('#bCut').onclick = () => {
    if (placing) cancelPlace();
    buildCut();
  };
  const num = e => {
    const i = e.target.closest('[data-bn]'),
      o = i && findPiece(build.id);
    if (!o) return;
    if (setNum(o, i.dataset.bn, parseFloat(i.value.replace(',', '.')))) {
      if (i.dataset.bn === 'h' && build.h[o.type]) build.h[o.type] = propDims(o).h;
      changed(true, true);
    }
    i.blur();
    $('#bInfo')._put = undefined;
    syncBuild();
  };
  $('#bInfo').addEventListener('change', num);
  $('#bInfo').addEventListener('focusin', e => {
    if (e.target.matches('input')) e.target.select();
  });
  $('#bInfo').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      e.target.blur();
    }
  });
  // numbers typed while a corner is open are its length; they come before the number keys that switch the view
  document.addEventListener(
    'keydown',
    e => {
      if (
        !build.on ||
        !build.pts.length ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        (e.target instanceof Element && e.target.closest('input,textarea,select'))
      )
        return;
      const k = e.key;
      if (/^[0-9.x×*]$/i.test(k)) build.typed = (build.typed + k).slice(0, 12);
      else if (k === 'Backspace' && build.typed) build.typed = build.typed.slice(0, -1);
      else if (k === 'Enter' && build.typed) buildTyped();
      else if (k === 'Escape' && build.typed) build.typed = '';
      else return;
      e.preventDefault();
      e.stopImmediatePropagation();
      redraw();
    },
    true,
  );
}
