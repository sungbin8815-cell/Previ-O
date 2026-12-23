/* 짓기: drawing the set by hand. Walls, openings, floors, shapes and paint in one panel tab (세트 › 짓기). A tap leaves a corner, a drag still turns the view;
   the last piece shows its size in numbers and a knob on every side that can be pushed or pulled. Walls whose ends meet stay joined: slide one and the others follow.
   Loaded after set.js and before main.js; it only declares things, and main.js calls buildInit(). */

/* ---------- joined walls ---------- */
const JOINT = 0.07; // metres: ends closer than this meet
const wallLen = o => { const d = propDims(o); return Math.max(0, d.w - d.d); }; // corner to corner, along the middle of the wall
const crossOf = (A, B, a, b) => { const k = a.x * b.z - a.z * b.x; if (Math.abs(k) < 0.26) return null; const t = ((B.x - A.x) * b.z - (B.z - A.z) * b.x) / k; return { x: A.x + a.x * t, z: A.z + a.z * t }; }; // where two lines cross; null when they run (nearly) the same way
// the walls joined to this one. at: 0 | 1 = at that end of it, 't' = their end stands on its side; own: its own end stands on their side
function jointsOf(w) { const E = wallEnds(w), a = wallAxis(w), L = wallLen(w), t = propDims(w).d / 2 + JOINT, out = [], near = (p, q) => Math.hypot(p.x - q.x, p.z - q.z) < JOINT;
  for (const o of state.set.props) { if (o.type !== 'wall' || o.id === w.id || Math.abs(yOf(o) - yOf(w)) > 0.3) continue; const F = wallEnds(o), b = wallAxis(o), l = wallLen(o), T = propDims(o).d / 2 + JOINT; let n = out.length;
    for (const e of [0, 1]) { const at = near(F[e], E[0]) ? 0 : near(F[e], E[1]) ? 1 : null; if (at !== null) { out.push({ o, e, at }); continue; }
      const u = (F[e].x - E[0].x) * a.x + (F[e].z - E[0].z) * a.z, v = Math.abs((F[e].x - E[0].x) * a.z - (F[e].z - E[0].z) * a.x); if (v < t && u > 0 && u < L) out.push({ o, e, at: 't' }); }
    if (out.length === n) for (const e of [0, 1]) { const u = (E[e].x - F[0].x) * b.x + (E[e].z - F[0].z) * b.z, v = Math.abs((E[e].x - F[0].x) * b.z - (E[e].z - F[0].z) * b.x); if (v < T && u > 0 && u < l) out.push({ o, own: 1, at: e }); } }
  return out; }
// every wall that hangs together with this one
function wallGroup(w) { const seen = new Set([w.id]), out = [w]; for (let i = 0; i < out.length; i++) for (const j of jointsOf(out[i])) if (!seen.has(j.o.id)) { seen.add(j.o.id); out.push(j.o); } return out; }
// a wall between two corners; its openings stay where they are, moved only as far as it takes to keep them inside it
function wallPut(w, p, q) { const dm = propDims(w), L = Math.hypot(q.x - p.x, q.z - p.z), a = wallAxis(w), set = state.set.props.filter(o => WALLED[o.type] && inWall(o, w)), on = state.set.props.filter(o => o.of === w.id && PROPS[o.type].on === 'wall');
  if ((q.x - p.x) * a.x + (q.z - p.z) * a.z < 0.9999 * L) w.yaw = +(((Math.atan2(-(q.z - p.z), q.x - p.x) / DEG) % 360 + 360) % 360).toFixed(2); w.x = +((p.x + q.x) / 2).toFixed(4); w.z = +((p.z + q.z) / 2).toFixed(4); w.sx = +(L + dm.d).toFixed(4); const b = wallAxis(w);
  for (const o of [...set, ...on]) { const W = (WALLED[o.type] ? holeOf(o).w : propDims(o).w) / 2, lim = Math.max(0, w.sx / 2 - W), u = (o.x - w.x) * b.x + (o.z - w.z) * b.z, c = clamp(u, -lim, lim); if (Math.abs(c - u) > 1e-4) { o.x = +(o.x + b.x * (c - u)).toFixed(4); o.z = +(o.z + b.z * (c - u)).toFixed(4); } } }
// what a slide starts from: where every wall it moves stood, and what goes with the wall itself
const slideFrom = w => ({ id: w.id, J: jointsOf(w).map(j => ({ ...j, id: j.o.id, o: undefined, E: wallEnds(j.o), ax: wallAxis(j.o) })), E: wallEnds(w), a: wallAxis(w), f: { x: Math.sin((w.yaw || 0) * DEG), z: Math.cos((w.yaw || 0) * DEG) }, at: spotOf(w), R: ridersOf(w.id).map(r => ({ ...r })) });
// slide a wall by d metres along the way it faces. Walls joined to it get longer or shorter, and keep their direction. false: one of them would vanish
function slideWall(S, d) { const w = findPiece(S.id); if (!w) return false; const P = { x: S.E[0].x + S.f.x * d, z: S.E[0].z + S.f.z * d }, E = S.E.map(e => ({ x: e.x + S.f.x * d, z: e.z + S.f.z * d })), todo = new Map();
  for (const j of S.J) { const c = crossOf(P, j.E[0], S.a, j.ax); if (!c) continue; if (j.at !== 't') E[j.at] = c; if (!j.own) { const F = todo.get(j.id) || { E: [...j.E], ax: j.ax }; F.E[j.e] = c; todo.set(j.id, F); } }
  const runs = (p, q, a) => (q.x - p.x) * a.x + (q.z - p.z) * a.z > 0.1; if (!runs(E[0], E[1], S.a) || [...todo.values()].some(F => !runs(F.E[0], F.E[1], F.ax))) return false;
  putAs(w, { ...S.at, y: S.at.y || undefined, of: w.of }); for (const r of S.R) { const p = findPiece(r.id); if (p) putAs(p, r); } w.x = S.at.x + S.f.x * d; w.z = S.at.z + S.f.z * d; for (const r of S.R) { const p = findPiece(r.id); if (p) putAs(p, carried(r, S.at, spotOf(w))); }
  wallPut(w, E[0], E[1]); for (const [id, F] of todo) { const o = findPiece(id); if (o) wallPut(o, F.E[0], F.E[1]); } return true; }
// a wall's length in numbers: its far end moves, and what is joined there moves along with it
function setLen(w, L) { const E = wallEnds(w), a = wallAxis(w), J = jointsOf(w), end = J.some(j => j.at === 1) && !J.some(j => j.at === 0) ? 0 : 1, d = L - wallLen(w), side = J.find(j => j.at === end && Math.abs(crossDir(a, wallAxis(j.o))) > 0.95), one = end ? 1 : -1;
  if (side) { const S = slideFrom(side.o); if (slideWall(S, (S.f.x * a.x + S.f.z * a.z) * d * one)) return; }
  const F = [...E]; F[end] = { x: E[end].x + a.x * d * one, z: E[end].z + a.z * d * one }; wallPut(w, F[0], F[1]); }
const crossDir = (a, b) => a.x * b.z - a.z * b.x;

/* ---------- a piece in numbers ---------- */
// what can be typed for a piece: [key, word, metres, least, most]
function numsOf(o) { const dm = propDims(o), t = o.type; if (WALLED[t]) { const q = holeOf(o), win = OPENINGS[t].sill !== undefined; return [['w', '너비', q.w, 0.3, 6], ['h', '높이', q.h, 0.3, 5], ...(win ? [['sill', '창턱', q.y, 0, 3]] : [])]; }
  if (t === 'wall') return [['len', '길이', wallLen(o), 0.1, 60], ['h', '높이', dm.h, 0.2, 12], ['d', '두께', dm.d, 0.03, 1]]; if (t === 'rail') return [['w', '길이', dm.w, 0.3, 60], ['h', '높이', dm.h, 0.3, 3]];
  if (t === 'floor') return [['w', '가로', dm.w, 0.1, 60], ['d', '세로', dm.d, 0.1, 60]]; if (t === 'ceil') return [['w', '가로', dm.w, 0.2, 60], ['d', '세로', dm.d, 0.2, 60], ['y', '높이', yOf(o), 1.5, 12]];
  return [['w', '가로', dm.w, 0.05, 60], ['d', '세로', dm.d, 0.05, 60], ['h', '높이', dm.h, 0.03, 12]]; }
function setNum(o, k, v) { const row = numsOf(o).find(r => r[0] === k); if (!row || !Number.isFinite(v)) return false; v = +clamp(v, row[3], row[4]).toFixed(3); const was = propDims(o), t = o.type, d = PROPS[t];
  if (WALLED[t]) { const win = OPENINGS[t].sill !== undefined; o[{ w: win ? 'ww' : 'dw', h: win ? 'wh' : 'dh', sill: 'sill' }[k]] = v; }
  else if (k === 'len') setLen(o, v); else if (k === 'y') setY(o, v, o.of);
  else { const s = { w: 'sx', d: 'sd', h: 'sh' }[k]; if (t === 'wall' && k === 'd') { const L = wallLen(o); o.sd = v; o.sx = +(L + v).toFixed(4); } else o[s] = d.free ? v : +(v / d[k]).toFixed(4); if (k === 'h') raise(o, was); else reseat(o, was); }
  return true; }
// what stands on a piece goes up or down with its top; what hangs on it stays
function raise(o, was) { const d = propDims(o).h - was.h; for (const p of state.set.props) if (p.of === o.id && PROPS[p.type].on !== 'wall') { const a = spotOf(p), R = ridersOf(p.id); setY(p, yOf(p) + d, o.id); for (const r of R) putAs(r, carried(r, a, spotOf(p))); } }

/* ---------- pushing and pulling: a knob on each side ---------- */
// k: which side ('x' along it, 'z' across, 'y' its top or its sill, 'n' the whole wall) · p: where the knob is · n: the way it goes
function pullsOf(o) { const d = PROPS[o.type], t = o.type; if (!(d.free || d.wall)) return []; const b = boxOf(o), a = (o.yaw || 0) * DEG, r = { x: Math.cos(a), y: 0, z: -Math.sin(a) }, f = { x: Math.sin(a), y: 0, z: Math.cos(a) }, y = b.y, mid = y + b.h / 2, out = [];
  const at = (u, h, v) => ({ x: b.x + r.x * u + f.x * v, y: h, z: b.z + r.z * u + f.z * v }), put = (k, s, p, n) => out.push({ k, s, p, n: { x: n.x * s, y: n.y * s, z: n.z * s } }), UPW = { x: 0, y: 1, z: 0 };
  if (WALLED[t]) { const q = holeOf(o), z = 0, y0 = yOf(o) + q.y; for (const s of [1, -1]) put('x', s, at(s * q.w / 2, y0 + q.h / 2, z), r); put('y', 1, at(0, y0 + q.h, z), UPW); if (OPENINGS[t].sill !== undefined) put('y', -1, at(0, y0, z), UPW); return out; }
  if (t === 'wall') { const J = jointsOf(o), h = Math.min(mid, y + 1.2); for (const s of [1, -1]) if (!J.some(j => j.at === (s > 0 ? 1 : 0))) put('x', s, at(s * b.w / 2, h, 0), r); if (J.length) for (const s of [1, -1]) put('n', s, at(0, h, s * b.d / 2), f); put('y', 1, at(0, y + b.h, 0), UPW); return out; }
  const flat = t === 'floor' || t === 'ceil', h = flat ? y + b.h : t === 'cyc' ? y + 0.02 : mid; for (const s of [1, -1]) put('x', s, at(s * b.w / 2, h, 0), r);
  if (t !== 'rail' && t !== 'flat') for (const s of [1, -1]) put('z', s, at(0, h, s * b.d / 2), f); if (!flat) put('y', 1, at(0, y + b.h, t === 'cyc' ? -b.d / 2 : 0), UPW); return out; }
// the knobs of a piece on the picture, those on sides that face the eye
function drawPulls(ctx, toC, scr, k, o) { const V = worldV, drag = wDrag && wDrag.t === 'pull' && wDrag.id === o.id ? wDrag : null, on = [], solid = PROPS[o.type].free && !['wall', 'rail', 'floor', 'ceil'].includes(o.type), hotOf = h => drag && drag.k === h.k && drag.s === h.s;
  // the height comes first, then the faces turned most to the eye; a small piece seen from afar shows only the knobs a finger can tell apart
  for (const [h, eye] of pullsOf(o).map(h => [h, (V.P.x - h.p.x) * h.n.x + (V.P.y - h.p.y) * h.n.y + (V.P.z - h.p.z) * h.n.z]).sort((a, b) => !!hotOf(b[0]) - !!hotOf(a[0]) || (b[0].k === 'y') - (a[0].k === 'y') || b[1] - a[1])) {
    const q = toC(h.p), e = toC({ x: h.p.x + h.n.x * 0.5, y: h.p.y + h.n.y * 0.5, z: h.p.z + h.n.z * 0.5 }), hot = hotOf(h); if (q.z < 0.1 || e.z < 0.1) continue;
    const p = scr(q), g = scr(e), L = Math.hypot(g.x - p.x, g.y - p.y); if (!hot && (L < 7 || (eye < 0 && h.k !== 'y' && (solid || h.k === 'n')) || on.some(c => Math.hypot(c.x - p.x, c.y - p.y) < 20 * k))) continue; on.push(p);
    const u = { x: (g.x - p.x) / (L || 1), y: (g.y - p.y) / (L || 1) }; selStroke(ctx, () => { ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + u.x * 15, p.y + u.y * 15); ctx.moveTo(p.x + u.x * 15 - (u.x * 5 + u.y * 4), p.y + u.y * 15 - (u.y * 5 - u.x * 4)); ctx.lineTo(p.x + u.x * 15, p.y + u.y * 15); ctx.lineTo(p.x + u.x * 15 - (u.x * 5 - u.y * 4), p.y + u.y * 15 - (u.y * 5 + u.x * 4)); }, 1.5); selKnob(ctx, p);
    const hit = m => Math.min(Math.hypot(m.x - p.x, m.y - p.y), Math.hypot(m.x - p.x - u.x * 10, m.y - p.y - u.y * 10)); worldHandles.push({ t: 'pull', id: o.id, h, hit: m => hit(m) < 13 * k ? 0 : 99, near: m => hit(m) / (13 * k) }); if (hot) drag.at = { x: p.x + u.x * 34, y: p.y + u.y * 34 }; }
  if (drag && drag.at) selTag(ctx, drag.at, drag.txt || ''); }
// how far along its way the pointer has carried a knob: the spot of that line nearest the ray through the pointer
function pullAlong(R, p, n) { const w = { x: R.P.x - p.x, y: R.P.y - p.y, z: R.P.z - p.z }, b = R.D.x * n.x + R.D.y * n.y + R.D.z * n.z, d = R.D.x * w.x + R.D.y * w.y + R.D.z * w.z, e = n.x * w.x + n.y * w.y + n.z * w.z, k = 1 - b * b; return k < 0.004 ? null : (e - b * d) / k; }
function startPull(h, p, V, base) { const o = findPiece(h.id), s0 = pullAlong(rayAt(p, V), h.h.p, h.h.n); return { t: 'pull', id: h.id, k: h.h.k, s: h.h.s, p0: h.h.p, n: h.h.n, V, base, s0: s0 || 0, o0: JSON.parse(JSON.stringify(o)), R0: ridersOf(o.id).map(r => ({ ...r })), S: h.h.k === 'n' ? slideFrom(o) : null, lines: pullLines(o, h.h) }; }
// the faces that run the same way as the one being pulled: it stops flush with them
function pullLines(o, h) { if (h.k === 'y') return state.set.props.filter(p => p.id !== o.id && PROPS[p.type].free && !['floor', 'rail'].includes(p.type)).map(p => yOf(p) + propDims(p).h).concat((roomInfo() || {}).h || []);
  const n = h.n, out = []; for (const W of wallFaces()) if ((W.w || {}).id !== o.id && Math.abs(Math.abs(W.n.x * n.x + W.n.z * n.z) - 1) < 0.002) out.push(W.x * n.x + W.z * n.z);
  for (const p of state.set.props) { if (p.id === o.id || !PROPS[p.type].free || p.type === 'wall') continue; const b = boxOf(p), a = b.yaw * DEG; for (const [x, z, l] of [[Math.cos(a), -Math.sin(a), b.w / 2], [Math.sin(a), Math.cos(a), b.d / 2]]) if (Math.abs(Math.abs(x * n.x + z * n.z) - 1) < 0.002) for (const s of [1, -1]) out.push((b.x + x * l * s) * n.x + (b.z + z * l * s) * n.z); } return out; }
function dragPull(d, p) { const o = findPiece(d.id), s1 = pullAlong(rayAt(p, d.V), d.p0, d.n); if (!o || s1 === null) return; const from = d.k === 'y' ? d.p0.y * d.n.y : d.p0.x * d.n.x + d.p0.z * d.n.z, tol = clamp(12 / d.V.fp * Math.hypot(d.p0.x - d.V.P.x, d.p0.y - d.V.P.y, d.p0.z - d.V.P.z), 0.02, 0.25);
  let m = s1 - d.s0, best = tol, hit = null; for (const l of d.lines) { const e = (d.k === 'y' ? l * d.n.y : l) - from; if (Math.abs(e - m) < best) { best = Math.abs(e - m); hit = e; } } if (hit !== null) m = hit;
  const M = v => fmt(v, 2) + 'm', grid = v => hit !== null ? +v.toFixed(3) : Math.round(v / 0.05) * 0.05, back = () => { for (const k of Object.keys(o)) delete o[k]; Object.assign(o, JSON.parse(JSON.stringify(d.o0))); for (const r of d.R0) { const q = findPiece(r.id); if (q) putAs(q, r); } };
  if (d.k === 'n') { const g = hit !== null ? m : Math.round(m / 0.05) * 0.05; slideWall(d.S, g * d.s); d.txt = (g < 0 ? '−' : '') + M(Math.abs(g)); return; }
  back(); const was = propDims(o), q = WALLED[o.type] && holeOf(o);
  if (d.k === 'y') { if (q) { if (d.s > 0) { const h = Math.max(0.3, grid(q.h + m)); setNum(o, 'h', h); d.txt = M(h); } else { const top = q.y + q.h, y = clamp(grid(q.y - m), 0, top - 0.3); o.sill = +y.toFixed(3); o.wh = +(top - y).toFixed(3); d.txt = M(y); } } else { const h = Math.max(0.03, grid(was.h + m)); setNum(o, 'h', h); d.txt = M(propDims(o).h); } return; }
  // one side moves, the other stays: the middle goes half as far
  const ax = d.k, w0 = q ? q.w : ax === 'x' ? was.w : was.d, w1 = Math.max(q ? 0.3 : 0.05, grid(w0 + m)), e = (w1 - w0) / 2 * d.s, a = (o.yaw || 0) * DEG, n = ax === 'x' ? { x: Math.cos(a), z: -Math.sin(a) } : { x: Math.sin(a), z: Math.cos(a) };
  if (o.type === 'wall') { const E = wallEnds(o), A = wallAxis(o), L = Math.max(0.1, grid(wallLen(o) + m)), dl = L - wallLen(o), F = [...E]; if (d.s > 0) F[1] = { x: E[1].x + A.x * dl, z: E[1].z + A.z * dl }; else F[0] = { x: E[0].x - A.x * dl, z: E[0].z - A.z * dl }; wallPut(o, F[0], F[1]); d.txt = M(L); return; }
  if (q) { const win = OPENINGS[o.type].sill !== undefined; o[win ? 'ww' : 'dw'] = +w1.toFixed(3); } else o[ax === 'x' ? 'sx' : 'sd'] = +(PROPS[o.type].free ? w1 : w1 / PROPS[o.type][ax === 'x' ? 'w' : 'd']).toFixed(4);
  o.x = +(o.x + n.x * e).toFixed(4); o.z = +(o.z + n.z * e).toFixed(4); d.txt = M(w1); }

/* ---------- drawing ---------- */
const B_LINE = new Set(['wall', 'rail']); // drawn from corner to corner; everything else between two opposite corners
const drawType = () => build.tool === 'wall' ? 'wall' : build.tool === 'floor' ? 'floor' : build.tool === 'block' ? build.shape : null;
const buildSeen = () => pane === 'set' && (inspX ? !inspFocus && openList(inspOpenK.set).includes('set:build') : paneTabSel.set === 'build');
// where a press falls: on the floor or on top of what one can stand on; the next corners stay on that level
function buildAt(p, V) { const R = rayAt(p, V), a = build.pts[0], q = a ? planeAt(R, a.y || 0) : landAt(R, false, () => false); return q && { x: q.x, z: q.z, y: q.y > 0.012 ? +q.y.toFixed(3) : 0, of: q.of || null, tol: clamp((coarse.matches ? 24 : 14) / V.fp * (q.t || 6), 0.04, 0.35) }; }
function buildEnds() { const out = []; for (const w of state.set.props) if (w.type === 'wall') out.push(...wallEnds(w)); if (B_LINE.has(drawType()) && build.pts.length > 2) out.push(build.pts[0]); return out; }
// pulled to a corner, a wall, a right angle, the line of another corner, then a 5 cm grid
function buildSnap(g) { if (!g) return null; if (buildFree) return { x: +g.x.toFixed(3), z: +g.z.toFixed(3), y: g.y || 0, of: (build.pts[0] || {}).of || null, snap: null }; const tol = g.tol ?? 0.35, last = B_LINE.has(drawType()) && build.pts[build.pts.length - 1], at = (x, z, snap, ex) => ({ x: +x.toFixed(3), z: +z.toFixed(3), y: g.y || 0, of: g.of || null, snap, ...ex });
  const E = buildEnds(); let best = null, bd = tol; for (const q of E) { const d = Math.hypot(q.x - g.x, q.z - g.z); if (d < bd) { bd = d; best = q; } } if (best) return at(best.x, best.z, 'end');
  if (last) { const dx = g.x - last.x, dz = g.z - last.z, L = Math.hypot(dx, dz), a = Math.atan2(dz, dx) / DEG, n = Math.round(a / 15) * 15;
    if (L > 0.05 && Math.abs(a - n) < 6) { const ux = Math.cos(n * DEG), uz = Math.sin(n * DEG), kind = n % 90 === 0 ? 'right' : 'angle'; let l = Math.round((dx * ux + dz * uz) / 0.05) * 0.05, line = null, b2 = Math.min(tol, 0.25);
      for (const q of E.concat(build.pts.slice(0, -1))) { const t = (q.x - last.x) * ux + (q.z - last.z) * uz; if (t > 0.05 && Math.abs(t - (dx * ux + dz * uz)) < b2) { b2 = Math.abs(t - (dx * ux + dz * uz)); l = t; line = q; } } return at(last.x + ux * l, last.z + uz * l, kind, line && Math.hypot(line.x - last.x - ux * l, line.z - last.z - uz * l) > 0.05 ? { line } : {}); } }
  // onto the side of a wall that is already there
  if (B_LINE.has(drawType())) for (const w of state.set.props) { if (w.type !== 'wall') continue; const [e] = wallEnds(w), a = wallAxis(w), u = (g.x - e.x) * a.x + (g.z - e.z) * a.z, v = (g.x - e.x) * a.z - (g.z - e.z) * a.x; if (u > 0 && u < wallLen(w) && Math.abs(v) < Math.max(tol * 0.7, propDims(w).d / 2)) { const l = Math.round(u / 0.05) * 0.05; return at(e.x + a.x * l, e.z + a.z * l, 'wall'); } }
  return at(Math.round(g.x / 0.05) * 0.05, Math.round(g.z / 0.05) * 0.05, null); }
function buildAdd(o) { const why = placeCheck(o, null); if (why) { toast(`${why} · 다른 곳에 그려 주세요`); if (navigator.vibrate) navigator.vibrate(30); return false; }
  state.set.props.push(o); build.id = o.id; if (navigator.vibrate) navigator.vibrate(10); changed(true, true); return true; }
const sameWall = (a, p) => { const same = (u, v) => Math.hypot(u.x - v.x, u.z - v.z) < 0.05; return state.set.props.some(w => { if (w.type !== 'wall') return false; const [e0, e1] = wallEnds(w); return (same(e0, a) && same(e1, p)) || (same(e0, p) && same(e1, a)); }); };
const lineOf = (type, a, p, more) => { const L = Math.hypot(p.x - a.x, p.z - a.z), t = type === 'wall' ? BUILD_T : 0; return { id: pieceId(), type, x: +((a.x + p.x) / 2).toFixed(3), z: +((a.z + p.z) / 2).toFixed(3), yaw: +(((Math.atan2(-(p.z - a.z), p.x - a.x) / DEG) % 360 + 360) % 360).toFixed(2), sx: +(L + t).toFixed(3), sh: build.h[type], ...(t ? { sd: t, fin: 'white' } : { mat: build.mats[type] || MAT0[type] }), ...(a.y ? { y: a.y, of: a.of || undefined } : {}), ...more }; };
// a shape between two opposite corners
function rectOf(type, a, p) { const dx = p.x - a.x, dz = p.z - a.z, W = Math.abs(dx), D = Math.abs(dz), o = { id: pieceId(), type, x: +((a.x + p.x) / 2).toFixed(3), z: +((a.z + p.z) / 2).toFixed(3), yaw: 0, sx: +W.toFixed(3), sd: +D.toFixed(3), mat: build.mats[type] || MAT0[type] || 'white' }, turn = q => { o.yaw = q; if (q % 180) [o.sx, o.sd] = [o.sd, o.sx]; };
  if (type !== 'floor') o.sh = type === 'ceil' ? 0.1 : build.h[type]; if (a.y) { o.y = a.y; if (a.of) o.of = a.of; }
  if (type === 'steps' || type === 'ramp') turn(W > D ? (dx > 0 ? 270 : 90) : dz > 0 ? 180 : 0); // it climbs from the first corner to the second
  if (type === 'roof' && D > W) turn(90); if (type === 'roof' || type === 'ceil') { o.y = +wallsTop(o).toFixed(3); delete o.of; }
  if (type === 'cyc') { const c = cur().cam, x = o.x - c.x, z = o.z - c.z; turn(Math.abs(x) > Math.abs(z) ? (x > 0 ? 270 : 90) : z > 0 ? 180 : 0); } // its wall is the side away from the camera
  return o; }
// how high the walls under a roof or a ceiling are
function wallsTop(o) { const f = footprint({ ...o, y: 0 }), T = state.set.props.filter(w => w.type === 'wall' && overlap(f, footprint(w))).map(w => yOf(w) + propDims(w).h); return T.length ? Math.max(...T) : build.h.wall; }
function buildTap(g) { const type = drawType(); if (!type) return; const p = buildSnap(g); if (!p) return; const pts = build.pts; build.typed = '';
  if (!pts.length) { pts.push(p); build.id = null; syncBuild(); return; }
  const a = pts[pts.length - 1], dx = p.x - a.x, dz = p.z - a.z, L = Math.hypot(dx, dz);
  if (B_LINE.has(type)) { if (L < 0.1) { build.pts = []; syncBuild(); return; } // the same spot again: this line is finished
    if (type === 'wall' && sameWall(a, p)) { toast('여기엔 이미 벽이 있어요'); return; } const o = lineOf(type, a, p); if (!buildAdd(o)) { syncBuild(); return; }
    const closed = pts.length > 2 && Math.hypot(p.x - pts[0].x, p.z - pts[0].z) < 0.01; if (closed) { build.pts = []; toast('벽을 이어 공간을 닫았어요'); } else pts.push({ ...p, id: o.id }); syncBuild(); return; }
  if (Math.abs(dx) < 0.1 || Math.abs(dz) < 0.1) { toast('두 모서리를 10cm 넘게 떨어뜨려 눌러 주세요'); return; } build.pts = []; buildAdd(rectOf(type, a, p)); syncBuild(); }
// a length typed while a line or a rectangle is open: 3.2, or 3.2x2.4 for a rectangle
function buildTyped() { const v = build.typed.split(/[x×*]/i).map(parseFloat), a = build.pts[build.pts.length - 1], hv = build.hover; build.typed = ''; if (!a || !(v[0] > 0)) return syncBuild(); const dx = hv ? hv.x - a.x : 1, dz = hv ? hv.z - a.z : 0, L = Math.hypot(dx, dz) || 1, y = a.y || 0;
  const p = B_LINE.has(drawType()) ? { x: a.x + dx / L * v[0], z: a.z + dz / L * v[0], y } : { x: a.x + (dx < 0 ? -1 : 1) * v[0], z: a.z + (dz < 0 ? -1 : 1) * (v[1] > 0 ? v[1] : v[0]), y }; buildFree = true; try { buildTap(p); } finally { buildFree = false; } }
let buildFree = false; // a typed corner is taken as it is

/* ---------- raising a set at once ---------- */
// round the person in focus and square to the camera: b = away from the camera, r = to its right
const QUICK = { room: '방', ell: '두 벽', cee: '세 벽', hall: '복도', cyc: '호리존' };
function quickSet(kind) { const s = cur(), A = s[afKey(s)] || s.A, dx = A.x - s.cam.x, dz = A.z - s.cam.z, b = Math.abs(dx) > Math.abs(dz) ? { x: Math.sign(dx) || 1, z: 0 } : { x: 0, z: Math.sign(dz) || -1 }, r = { x: -b.z, z: b.x }, G = v => Math.round(v / 0.25) * 0.25, c = { x: G(A.x), z: G(A.z) }, P = (u, v) => ({ x: +(c.x + r.x * u + b.x * v).toFixed(3), z: +(c.z + r.z * u + b.z * v).toFixed(3) }), L = [];
  if (kind === 'cyc') { const n = P(0, -0.5), t = Math.abs(b.x) ? (b.x > 0 ? 270 : 90) : b.z > 0 ? 180 : 0; L.push({ id: pieceId(), type: 'cyc', x: n.x, z: n.z, yaw: t, sx: 6, sd: 5, sh: 3.6, mat: 'white' }); }
  else for (const line of { room: [[-2.5, 2], [2.5, 2], [2.5, -2.5], [-2.5, -2.5], [-2.5, 2]], ell: [[-2.5, -2], [-2.5, 2], [2.5, 2]], cee: [[-2.5, -2], [-2.5, 2], [2.5, 2], [2.5, -2]], hall: [[-0.9, -4], [-0.9, 4], null, [0.9, 4], [0.9, -4]] }[kind].reduce((o, q) => { if (q) o[o.length - 1].push(P(...q)); else o.push([]); return o; }, [[]])) for (let i = 1; i < line.length; i++) { if (sameWall(line[i - 1], line[i])) { toast('같은 자리에 이미 벽이 있어요'); return; } L.push(faceIn(lineOf('wall', line[i - 1], line[i]), c)); }
  if (kind !== 'cyc') { const X = L.flatMap(wallEnds), x0 = Math.min(...X.map(e => e.x)), x1 = Math.max(...X.map(e => e.x)), z0 = Math.min(...X.map(e => e.z)), z1 = Math.max(...X.map(e => e.z)), t = BUILD_T; L.push({ id: pieceId(), type: 'floor', x: +((x0 + x1) / 2).toFixed(3), z: +((z0 + z1) / 2).toFixed(3), yaw: 0, sx: +(x1 - x0 + t).toFixed(3), sd: +(z1 - z0 + t).toFixed(3), mat: 'oak' }); }
  build.pts = []; build.tool = 'pick'; build.on = false; build.id = null; state.set.props.push(...L); changed(true, true); syncBuild(); syncBars(); fitViewer(); stepBack(c); toast(kind === 'cyc' ? '호리존을 세웠어요' : '벽을 눌러 고르면 밀고 당길 수 있어요', { action: undo, label: '실행 취소' }); }
// the 3D view from far and high enough to see the whole of what is being built
function stepBack(c) { if (mode === '3d' && (viewer.el < 34 || viewer.dist < 9)) tweenViewer({ ...viewer, ...(c ? { tx: c.x, tz: c.z } : {}), el: Math.max(viewer.el, 42), dist: Math.max(viewer.dist, 10.5) }); }
// its front looks towards a point
const faceIn = (w, c) => { const a = (w.yaw || 0) * DEG; if ((c.x - w.x) * Math.sin(a) + (c.z - w.z) * Math.cos(a) < 0) w.yaw = (w.yaw + 180) % 360; return w; };
// the ready-made room as walls, a floor and a ceiling of its own, each free to change. What hung on it or was set into it stays in place
function roomToWalls() { const rm = roomInfo(), R = state.set.room; if (!rm) return; const H = +(rm.side / 2 + ROOM_T / 2).toFixed(3), L = state.set.props, W = +(rm.side + 2 * ROOM_T).toFixed(3), ids = {}, set = L.filter(p => (WALLED[p.type] && roomHole(p, rm) && !freeWallOf(p)) || (p.type === 'curtain' && !p.of)).map(p => [p, wallOfPiece(p, rm)]).filter(([, i]) => i >= 0);
  [[0, H, 180], [0, -H, 0], [H, 0, 270], [-H, 0, 90]].forEach(([x, z, yaw], i) => { const w = { id: pieceId(), type: 'wall', x, z, yaw, sx: W, sd: ROOM_T, sh: rm.h, fin: (R.fins || {})[i] || rm.fin || 'white' }; ids['w' + i] = w.id; L.push(w); });
  L.push({ id: pieceId(), type: 'floor', x: 0, z: 0, yaw: 0, sx: W, sd: W, mat: R.floor || 'oak' }, { id: pieceId(), type: 'ceil', x: 0, z: 0, yaw: 0, sx: W, sd: W, sh: 0.1, y: rm.h, mat: 'white' }); for (const p of L) if (ids[p.of]) p.of = ids[p.of];
  for (const [p, i] of set) { p.of = ids['w' + i]; if (WALLED[p.type]) { const o = ROOM_OUT[i]; if (o[0]) p.x = o[0] * H; else p.z = o[1] * H; } } // windows and doors into the middle of their wall
  state.set.room = null; changed(true, true); stepBack(); toast('방을 벽과 바닥, 천장으로 나눴어요', { action: undo, label: '실행 취소' }); }

/* ---------- painting ---------- */
// the surface under a ray: { o, s } a side of a piece, { wi } a wall of the room, { floor: 1 }. Walls that are cut away for the view are looked through
function surfaceAt(R, V) { const rm = roomInfo(), cut = cutsOf(V); let t = Infinity, hit = null; const see = (d, h) => { if (d < t) { t = d; hit = h; } };
  if (rm) { const f = planeAt(R, 0); if (f && inRoom({ ...f, y: 0 }, rm)) see(f.t, { floor: 1 }); const w = wallHit(R, W => W.wi !== undefined && !cut.room[W.wi]); if (w && !roomHoles(rm).some(h => h.i === w.W.wi && Math.abs((h.i < 2 ? along(R, w.t).x : along(R, w.t).z) - h.u) < h.half && w.y > h.y0 && w.y < h.y1)) see(w.t, { wi: w.W.wi }); }
  for (const o of state.set.props) { if (cut.ids[o.id]) continue; const d = PROPS[o.type], b = boxOf(o), T0 = rayBoxAt(R, { ...b, w: b.w + 0.02, h: b.h + 0.02, d: b.d + 0.02 }); if (T0 >= t) continue; if (!d.free && !d.wall) { const h = hitPiece(R, o); if (h) see(h.t, { o, no: 1 }); continue; }
    if (WALLED[o.type] && hostOf(o)) { see(T0, { o, s: 0 }); continue; } if (o.type === 'rail') { see(T0, { o, s: 0 }); continue; }
    const c = Math.cos((o.yaw || 0) * DEG), s = Math.sin((o.yaw || 0) * DEG), l = v => ({ x: v.x * c - v.z * s, y: v.y, z: v.x * s + v.z * c }), P = l({ x: R.P.x - o.x, y: R.P.y - yOf(o), z: R.P.z - o.z }), D = l(R.D);
    for (const q of setParts(o, yawFrame({ x: 0, y: 0, z: 0 }, 0)).polys) { const n = q.n, den = D.x * n[0] + D.y * n[1] + D.z * n[2], a = q.p[0]; if (den > -1e-6) continue; const k = ((a[0] - P.x) * n[0] + (a[1] - P.y) * n[1] + (a[2] - P.z) * n[2]) / den; if (!(k > 0.02) || k >= t) continue; const x = [P.x + D.x * k, P.y + D.y * k, P.z + D.z * k]; let ok = true, sg = 0;
      for (let i = 0; i < q.p.length && ok; i++) { const u = q.p[i], v = q.p[(i + 1) % q.p.length], e = [v[0] - u[0], v[1] - u[1], v[2] - u[2]], w = [x[0] - u[0], x[1] - u[1], x[2] - u[2]], z = (e[1] * w[2] - e[2] * w[1]) * n[0] + (e[2] * w[0] - e[0] * w[2]) * n[1] + (e[0] * w[1] - e[1] * w[0]) * n[2]; if (Math.abs(z) < 1e-7) continue; if (!sg) sg = Math.sign(z); else if (Math.sign(z) !== sg) ok = false; } if (ok) see(k, { o, s: q.s }); } }
  return hit; }
function paintAt(R, V) { const h = surfaceAt(R, V), key = build.key, S = state.set; if (!h || h.no) { toast(h ? '벽, 바닥, 블록, 문과 창을 칠할 수 있어요' : '칠할 면을 눌러 주세요'); return; }
  if (h.floor) S.room.floor = key; else if (h.wi !== undefined) { if (build.all) { S.room.fin = key; delete S.room.fins; } else S.room.fins = { ...(S.room.fins || {}), [h.wi]: key }; }
  else { const o = h.o, side = (w, s) => { const other = s ? w.fin || 'white' : w.finB || w.fin || 'white'; w.fin = s ? other : key; w.finB = s ? key : other; if (w.finB === w.fin) delete w.finB; };
    if (o.type === 'wall') { if (!build.all) side(o, h.s); else { const G = wallGroup(o), E = G.flatMap(wallEnds), c = { x: E.reduce((m, e) => m + e.x, 0) / E.length, z: E.reduce((m, e) => m + e.z, 0) / E.length }, front = w => (c.x - w.x) * Math.sin((w.yaw || 0) * DEG) + (c.z - w.z) * Math.cos((w.yaw || 0) * DEG) > 0, inn = front(o) === (h.s === 0); for (const w of G) side(w, front(w) === inn ? 0 : 1); } }
    else if (o.type === 'flat' || (WALLED[o.type] && !hostOf(o) && h.s !== undefined)) o.fin = key; else o.mat = key; }
  if (navigator.vibrate) navigator.vibrate(10); changed(true, true); syncSet(); }

/* ---------- the surfaces to choose from ---------- */
const SURF_G = ['페인트', '벽지', '벽돌 · 타일', '나무', '콘크리트 · 돌', '금속', '천', '바닥', '카펫', '야외', '천장'];
const SURF_WALL = SURF_G.slice(0, 7), SURF_FLOOR = ['바닥', '카펫', '야외', '콘크리트 · 돌', '나무', '페인트'], SURF_CEIL = ['천장', '페인트', '나무', '콘크리트 · 돌', '금속'];
const BMAT_G = { white: '페인트', dark: '페인트', oak: '바닥', tile: '바닥', concrete: '바닥', carpet: '카펫', asphalt: '야외', grass: '야외', sand: '야외' };
let surfAll = null, surfTab = {}; // surfTab: the group a picker was turned to by hand
const surfList = () => surfAll || (surfAll = [...Object.entries(FINISH).map(([k, S]) => [k, { g: '페인트', ...S }]), ...Object.entries(SURFS), ...Object.entries(BMATS).filter(([k]) => !FINISH[k]).map(([k, S]) => [k, { g: BMAT_G[k], ...S }])]);
const surfName = k => (surfOf(k, true) || { name: '' }).name, ownCol = k => /^#/.test(k || '');
const surfCss = (k, S) => `background:${linCss(S.rgb)}${S.m || S.tex ? ` url(surf/t/${k}.webp${ENV_V}) center/cover` : ''}`;
// a strip of finishes: a picture each, the name of the chosen one stands in the row above it. The last one is a colour of one's own
const surfStrip = (attr, list, key) => `<div class="sws" role="group">${list.map(([k, S]) => `<button type="button" data-${attr}="${k}" aria-label="${S.name}" title="${S.name}" aria-pressed="${k === key}"><i style="${surfCss(k, S)}"></i></button>`).join('')}<span class="own" title="색 직접 고르기"><i></i><input type="color" data-own="${attr}" value="#8c7a6b" aria-label="색 직접 고르기"></span></div>`;
// pickers in a box, one for each [attribute, chosen key, name, groups]. They are built when a group changes; else only the marks move, so a strip pulled sideways stays where it is
function surfBox(box, specs) { const at = specs.map(([attr, key, label, groups]) => { const G = groups.filter(g => surfList().some(([, S]) => S.g === g)), own = (surfList().find(([k]) => k === key) || [0, {}])[1].g, g = G.includes(surfTab[attr]) ? surfTab[attr] : G.includes(own) ? own : G[0]; return { attr, key, label, G, g, L: surfList().filter(([, S]) => S.g === g) }; }), sig = at.map(q => q.attr + q.label + q.g).join('|');
  const fresh = box._sig !== sig || !box.firstElementChild; if (fresh) { box._sig = sig; box._put = undefined; box.innerHTML = at.map(q => `<div class="surf" data-surf="${q.attr}">${q.label ? `<div class="lh"><span class="mini">${q.label}</span><b class="swn"></b></div>` : ''}${q.G.length > 1 ? `<div class="seg kr gtabs" aria-label="${q.label || '재질'} 종류">${q.G.map(n => `<button type="button" data-surfg="${n}" aria-pressed="${n === q.g}">${n}</button>`).join('')}</div>` : ''}${surfStrip(q.attr, q.L, q.key)}</div>`).join(''); }
  for (const q of at) { const el = box.querySelector(`[data-surf="${q.attr}"]`), n = el.querySelector('.swn'), own = el.querySelector('.own'), O = ownCol(q.key); if (n && n.textContent !== surfName(q.key)) n.textContent = surfName(q.key);
    el.querySelectorAll('.sws button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset[q.attr] === q.key))); own.classList.toggle('on', O); own.firstChild.style.background = O ? q.key : ''; if (O) own.querySelector('input').value = q.key; if (fresh) { const b = el.querySelector('.sws [aria-pressed="true"]'), w = b && b.parentElement; if (b && b.offsetLeft + b.offsetWidth > w.clientWidth) w.scrollLeft = b.offsetLeft - w.clientWidth / 2; } } }
// a press on a picker: set(attribute, key) writes it down; one step to undo for each choice
function surfWire(box, set) { box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const w = b.closest('.surf'); if (!w) return; const a = w.dataset.surf; if (b.dataset.surfg) { surfTab[a] = b.dataset.surfg; syncSet(); return; } if (b.dataset[a]) { set(a, b.dataset[a]); changed(true, true); } });
  box.addEventListener('input', e => { const a = e.target.dataset.own; if (a) { set(a, e.target.value); changed(false); } }); box.addEventListener('change', e => { if (e.target.dataset.own) changed(true, true); }); }

/* ---------- the page of one piece ---------- */
const pieceMat = o => { const d = PROPS[o.type]; return o.type === 'wall' || o.type === 'flat' ? 'fin' : d.free || WALLED[o.type] ? 'mat' : ''; };
const pieceSurf = o => { const a = pieceMat(o), t = o.type; return !a ? [] : [[a, a === 'fin' ? o.fin || 'white' : o.mat || (WALLED[t] ? '' : MAT0[t] || 'white'), WALLED[t] ? '색' : '마감', a === 'fin' ? SURF_WALL : WALLED[t] ? ['페인트'] : t === 'floor' ? SURF_FLOOR : t === 'ceil' ? SURF_CEIL : SURF_G]]; };
// a lamp's dimmer and its white
function lampRows(o) { const k = litOf(o), q = lampOf(o), K = lampK(o); if (!q || !q.lm) return ''; const v = Math.round((k || 0) * 100); return rangeRow('lit', '밝기', 0, 100, 1, v, v ? v + '%' : '꺼짐', 100) + (K ? '<div data-pro>' + rangeRow('K', '색온도', 1800, 7500, 100, K, K + 'K', q.K) + '</div>' : ''); }
// how high a piece hangs on its wall, or how long its cord from the ceiling is
function hangRow(o, rm) { const l = landOf(o.type), h = propDims(o).h, M = v => fmt(v, 2) + 'm'; if (l === 'ceil') return rangeRow('drop', '줄 길이', 0, 3, 0.05, +dropOf(o).toFixed(2), M(dropOf(o)), PROPS[o.type].drop || 0);
  if (l !== 'wall') return ''; const w = hostWall(o), H = !w ? 4 : w.wi !== undefined ? rm ? rm.h : 4 : propDims(findPiece(w.id)).h; return rangeRow('y', '걸린 높이', 0, +Math.max(0, H - h).toFixed(2), 0.05, +yOf(o).toFixed(2), M(yOf(o)), PROPS[o.type].hy ?? 1.2); }
function piecePage(o, rm) { const t = o.type, d = PROPS[t], dm = propDims(o), M = v => fmt(v, 2) + 'm', P = k => Math.round((o[k] ?? 1) * 100), pc = (k, lab) => rangeRow(k, lab, 50, 200, 5, P(k), P(k) + '%', 100), land = landOf(t), held = land === 'wall' || (land === 'open' && hostOf(o));
  const three = pc('sx', '폭') + pc('sd', '깊이') + pc('sh', '높이'), one = [P('sx'), P('sd'), P('sh')], KEY = { len: 'mx', w: 'mx', d: 'md', h: 'mh', y: 'my' };
  const size = WALLED[t] ? openRows(o) : d.free ? numsOf(o).map(([k, n, v, lo, hi]) => rangeRow(KEY[k], n, lo, k === 'd' && t === 'wall' ? 0.6 : Math.min(hi, k === 'h' || k === 'y' ? 6 : 30), k === 'd' && t === 'wall' ? 0.01 : 0.05, +v.toFixed(2), M(v))).join('')
    : isPro() ? three : rangeRow('sz', '크기', 50, 200, 5, Math.round((one[0] + one[1] + one[2]) / 3), Math.round((one[0] + one[1] + one[2]) / 3) + '%', 100) + `<details class="fold" data-keep="psize"${foldOpen.has('psize') ? ' open' : ''}><summary>폭 · 깊이 · 높이 따로</summary>${three}</details>`;
  return `<div class="edit"><h4>${BACK_BTN}${d.name}${d.free || WALLED[t] ? '' : ` <span class="hint">${fmt(dm.w, 2)}×${fmt(dm.d, 2)}×${fmt(dm.h, 2)}m</span>`}</h4>
      ${lampRows(o)}${size}${hangRow(o, rm)}${held ? '' : rangeRow('yaw', '방향', 0, 345, 15, Math.round(o.yaw || 0), Math.round(o.yaw || 0) + '°')}
      ${pieceMat(o) ? '<div class="surfbox"></div>' : ''}
      <div class="row"><button class="btn sm" data-dup="1">복제</button>${t === 'wall' ? '<button class="btn sm" data-oneside="1">한쪽만 칠하기</button>' : ''}${t === 'flat' && rm ? '<button class="btn sm" data-snap="1">가까운 벽에 붙이기</button>' : ''}<button class="btn sm warn" data-del="1">삭제</button></div></div>`; }

/* ---------- the panel ---------- */
const B_ICON = { pick: '<path d="M5 3l13 8-6 1.5L9.5 19z"/>', wall: '<path d="M3.5 6h17v12.5h-17zM3.5 12.2h17M12 6v6.2M7.8 12.2v6.3M16.2 12.2v6.3"/>', open: '<path d="M5 20.5V4h9v16.5M3 20.5h18M14 6h4.5v14.5"/><circle cx="11.2" cy="12.5" r=".6"/>', floor: '<path d="M3 15l9-5 9 5-9 5zM7.500 12.500l9 5M16.500 12.500l-9 5"/>', block: '<path d="M12 3.500l7.500 4v9l-7.500 4-7.500-4v-9zM4.500 7.500l7.500 4 7.500-4M12 11.500v9"/>', paint: '<path d="M5 4h12v5H5zM17 6.500h2.500v5H12V14M10.500 14h3v6.500h-3z"/>' };
const SHAPES = { block: ['상자', '<path d="M12 3.500l7.500 4v9l-7.500 4-7.500-4v-9zM4.500 7.500l7.500 4 7.500-4M12 11.500v9"/>'], cyl: ['원기둥', '<ellipse cx="12" cy="6" rx="6" ry="2.500"/><path d="M6 6v12c0 1.400 2.700 2.500 6 2.500s6-1.100 6-2.500V6"/>'], steps: ['계단', '<path d="M3 19.500h18V6h-4.500v4.500H12V15H7.500v4.500"/>'], ramp: ['경사로', '<path d="M3 19h18V8z"/>'], rail: ['난간', '<path d="M3 7h18M3 17.500h18M4.500 7v13M19.500 7v13M8.300 7v10.500M12 7v10.500M15.700 7v10.500"/>'], ceil: ['천장', '<path d="M2.500 7.500l9.500-4 9.500 4-9.500 4z"/><path d="M4.500 11v8.500M19.500 11v8.500M12 14.500v6" stroke-dasharray="1.500 2.500"/>'], roof: ['지붕', '<path d="M2.500 13L12 5l9.500 8M5 11.500V19h14v-7.500"/>'] };
const Q_ICON = { room: '<path d="M4.500 4.500h15v15h-15z"/>', ell: '<path d="M4.500 19.500v-15h15"/>', cee: '<path d="M4.500 19.500v-15h15v15"/>', hall: '<path d="M7.500 3.500v17M16.500 3.500v17"/>', cyc: '<path d="M3.500 4v9c0 4 2 6.500 6 6.500h11M3.500 4H8v8c0 2.500 1 3.500 3.500 3.500h9v4"/>' };
const icoBtn = (attr, k, name, d, on) => `<button type="button" data-${attr}="${k}"${on === undefined ? '' : ` aria-pressed="${on}"`}><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg><span>${name}</span></button>`;
// what a tool lets one choose, under the row of tools. With no tool in hand: a set raised at once, or the ready-made room taken apart
function buildOpts() { const t = build.tool;
  if (t === 'pick') return roomInfo() ? '<div class="row"><button type="button" class="btn sm" data-unroom="1">지금 방을 벽으로 나누기</button></div>' : `<div class="bquick" role="group" aria-label="바로 세우기">${Object.entries(QUICK).map(([k, n]) => icoBtn('quick', k, n, Q_ICON[k])).join('')}</div>`;
  if (t === 'open') return `<div class="addgrid thumbs picrow">${Object.keys(OPENINGS).map(k => `<button type="button" data-open="${k}" aria-pressed="${!!placing && placing.o.type === k}"><i class="pthumb" data-thumb="${k}" aria-hidden="true"></i><b>${PROPS[k].name}</b></button>`).join('')}</div>`;
  if (t === 'block') return `<div class="bquick">${Object.entries(SHAPES).map(([k, [n, d]]) => icoBtn('shape', k, n, d, build.shape === k)).join('')}</div>`; return ''; }
const B_SAY = { wall: ['시작점을 누르세요', '다음 모서리를 누르세요'], rail: ['난간이 시작될 곳을 누르세요', '난간이 끝날 곳을 누르세요'], steps: ['계단 아래쪽 모서리를 누르세요', '올라간 쪽 모서리를 누르세요'], ramp: ['경사로 아래쪽 모서리를 누르세요', '올라간 쪽 모서리를 누르세요'] };
function buildSay() { const t = build.tool, n = build.pts.length, hv = build.hover, a = build.pts[n - 1], type = drawType(), w = B_SAY[type] || ['첫 모서리를 누르세요', '반대쪽 모서리를 누르세요'];
  if (t === 'pick') return state.set.props.some(o => PROPS[o.type].free) ? '벽이나 물건을 누르면 고칠 수 있어요' : roomInfo() ? '방을 나누면 벽마다 고칠 수 있어요' : '한 번에 세우거나, 도구를 골라 그리세요'; if (t === 'open') return placing ? placing.why || (landOf(placing.o.type) === 'open' && !hostOf(placing.o) ? '달 벽을 누르세요' : '누른 자리에 달려요') : '달고 싶은 것을 고르세요'; if (t === 'paint') return `${surfName(build.key)} · 칠할 면을 누르세요`;
  if (build.typed) return build.typed + 'm'; if (!n) return w[0]; if (!hv || !a) return w[1]; if (!B_LINE.has(type)) return `${fmt(Math.abs(hv.x - a.x), 2)} × ${fmt(Math.abs(hv.z - a.z), 2)}m`;
  const L = Math.hypot(hv.x - a.x, hv.z - a.z); return L ? `${fmt(L, 2)}m${{ end: ' · 끝점', wall: ' · 벽에 붙음', right: ' · 직각', angle: ' · 15° 단위' }[hv.snap] || ''}` : w[1]; }
function syncBuild() { const bar = $('#buildBar'); if (!bar || !$('#bTool').firstElementChild) return; const t = build.tool, o = !build.pts.length && !placing && ['wall', 'floor', 'block', 'open'].includes(t) && build.id ? findPiece(build.id) : null, type = drawType(), H = BUILD_H[type], opt = $('#bOpt'), info = $('#bInfo');
  bar.dataset.tool = t; document.querySelectorAll('#bTool button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bt === t)));
  // how high it gets; the row makes room for the numbers of the piece just drawn
  const seg = (attr, list, on) => list.map(([v, n]) => `<button type="button" data-${attr}="${v}" aria-pressed="${String(on) === String(v)}">${n}</button>`).join('');
  putHTML($('#bSize'), H ? seg('bh', H, build.h[type]) : ''); $('#bSizeRow').hidden = !H || !!o;
  if (t === 'floor') surfBox(opt, [['bmat', build.mats.floor || 'oak', '', SURF_FLOOR]]); else if (t === 'paint') surfBox(opt, [['paint', build.key, '', SURF_G]]); else { opt._sig = ''; if (putHTML(opt, buildOpts())) paintThumbs(opt); } opt.hidden = !opt.firstElementChild;
  info.hidden = !o; if (o && !info.contains(document.activeElement)) putHTML(info, numsOf(o).map(([k, n, v]) => `<label class="bn"><span>${n}</span><input type="text" inputmode="decimal" data-bn="${k}" value="${fmt(v, 2)}" aria-label="${n} (m)" autocomplete="off"><i>m</i></label>`).join(''));
  const say = buildSay(); if ($('#buildStat').textContent !== say) $('#buildStat').textContent = say; $('#bAll').hidden = t !== 'paint'; $('#bAll').setAttribute('aria-pressed', String(!!build.all));
  const cut = placing || !(B_LINE.has(type) && build.pts.length > 1) ? '취소' : '여기서 끊기'; $('#bCut').hidden = !(build.pts.length || (placing && t === 'open')); if ($('#bCut').textContent !== cut) $('#bCut').textContent = cut; $('#bDone').hidden = t === 'pick'; }
// the drawing tools stop when their panel goes away
const buildCheck = () => { if ((build.on || build.tool !== 'pick') && !buildSeen()) { build.on = false; build.tool = 'pick'; build.pts = []; build.hover = null; build.id = null; $('#buildBtn').setAttribute('aria-pressed', 'false'); syncBuild(); } };
function buildTool(t) { if (placing) cancelPlace(); build.tool = t; build.on = !!drawType() || t === 'paint'; build.pts = []; build.hover = null; build.typed = ''; build.id = null; if (t !== 'pick' && mode === 'mon') setMode('3d'); if (t !== 'pick' && t !== 'open') { selObj = null; camSel = false; craneOn = false; } $('#buildBtn').setAttribute('aria-pressed', String(build.on)); syncSet(); syncBuild(); syncBars(); renderWorld(); if (drawType()) stepBack(); }
// 짓기 on: its tab opens with a tool in hand. Off: the tools are put down (and on a phone the sheet closes)
function buildToggle(on = !build.on) { if (on) { if (placing) cancelPlace(); if (pane !== 'set') openPane('set'); paneTab('set', 'build'); buildTool(['pick', 'open'].includes(build.tool) ? 'wall' : build.tool); } else { buildTool('pick'); if (small() && pane === 'set') openPane(null); } }

/* ---------- on the picture ---------- */
function drawBuild(ctx, toC, scr, k) { const o = !build.pts.length && build.id && buildSeen() ? findPiece(build.id) : null; if (o && !placing) { drawSelBox(ctx, toC, scr, o); drawPulls(ctx, toC, scr, k, o); } if (!build.on || build.tool === 'paint') return; const type = drawType(), pts = build.pts, hv = build.hover, last = pts[pts.length - 1], lv = (last || hv || {}).y || 0, at = (q, y = 0.02) => { const c = toC({ x: q.x, y: lv + y, z: q.z }); return c.z > 0.05 ? scr(c) : null; };
  ctx.save(); ctx.lineWidth = 1.5; for (const q of buildEnds()) { const s = at(q); if (s) { ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(s.x, s.y, 3.5, 0, Math.PI * 2); ctx.stroke(); } }
  const quad = cs => { const ss = cs.map(q => at(q, q.y)); if (ss.some(v => !v)) return; ctx.beginPath(); ss.forEach((v, i) => i ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y)); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.stroke(); }, label = (a, b, t, up = 14) => { const p = at(a), q = at(b); if (p && q) selTag(ctx, { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 - up }, t); };
  if (last && hv && hv.line) { const p = at(hv), q = at(hv.line); if (p && q) { ctx.setLineDash([5, 4]); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); ctx.setLineDash([]); } }
  if (last && hv && B_LINE.has(type)) { const H = build.h[type], L = Math.hypot(hv.x - last.x, hv.z - last.z); quad([{ ...last, y: 0 }, { ...hv, y: 0 }, { ...hv, y: H }, { ...last, y: H }]); if (L > 0.05) label(last, hv, build.typed ? build.typed + 'm' : `${fmt(L, 2)}m`); }
  else if (last && hv) { const y = type === 'floor' ? 0.02 : type === 'ceil' || type === 'roof' ? wallsTop({ x: (last.x + hv.x) / 2, z: (last.z + hv.z) / 2, yaw: 0, type: 'ceil', sx: Math.max(0.1, Math.abs(hv.x - last.x)), sd: Math.max(0.1, Math.abs(hv.z - last.z)) }) : build.h[type], c = [[last.x, last.z], [hv.x, last.z], [hv.x, hv.z], [last.x, hv.z]].map(([x, z]) => ({ x, z, y })); quad(c); if (y > 0.05) { ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); c.forEach(q => { const a = at(q, 0), b = at(q, y); if (a && b) { ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); } }); ctx.stroke(); }
    label({ x: last.x, z: last.z }, { x: hv.x, z: last.z }, `${fmt(Math.abs(hv.x - last.x), 2)}m`, 0); label({ x: hv.x, z: last.z }, { x: hv.x, z: hv.z }, `${fmt(Math.abs(hv.z - last.z), 2)}m`, 0); }
  for (const q of pts) { const s = at(q); if (s) selKnob(ctx, s); } if (hv) { const s = at(hv); if (s) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(s.x, s.y, hv.snap === 'end' || hv.snap === 'wall' ? 9 : 6, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2); ctx.fill(); } }
  ctx.restore(); }

/* ---------- wiring, called once by main.js ---------- */
function buildInit() { const redraw = () => { syncBuild(); renderWorld(); };
  $('#bTool').innerHTML = Object.entries({ pick: '고르기', wall: '벽', open: '문 · 창', floor: '바닥', block: '블록', paint: '칠하기' }).map(([k, n]) => icoBtn('bt', k, n, B_ICON[k], k === 'pick')).join('');
  $('#buildBtn').onclick = () => buildToggle(); $('#bDone').onclick = () => buildToggle(false);
  $('#bTool').addEventListener('click', e => { const b = e.target.closest('[data-bt]'); if (b) buildTool(b.dataset.bt); });
  $('#bSize').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.bh) build.h[drawType()] = +d.bh; redraw(); });
  $('#bOpt').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.closest('.surf')) return; const d = b.dataset; if (d.quick) return quickSet(d.quick); if (d.unroom) { roomToWalls(); return buildTool('pick'); } if (d.open) { startPlace(d.open); return redraw(); } if (d.shape) { build.shape = d.shape; build.pts = []; build.id = null; redraw(); } });
  surfWire($('#bOpt'), (a, key) => { if (a === 'paint') { build.key = key; syncBuild(); return; } build.mats.floor = key; const o = build.id && findPiece(build.id); if (o && o.type === 'floor') o.mat = key; });
  surfWire($('#propEdit'), (a, key) => { const o = selObj && findPiece(selObj.id); if (!o) return; if (WALLED[o.type] && o[a] === key) delete o[a]; else o[a] = key; if (a === 'fin') delete o.finB; }); // the chosen colour of a door pressed again: back to its own
  $('#bAll').onclick = () => { build.all = !build.all; syncBuild(); };
  $('#bCut').onclick = () => { if (placing) cancelPlace(); build.pts = []; build.hover = null; build.typed = ''; redraw(); };
  const num = e => { const i = e.target.closest('[data-bn]'), o = i && findPiece(build.id); if (!o) return; if (setNum(o, i.dataset.bn, parseFloat(i.value.replace(',', '.')))) { if (i.dataset.bn === 'h' && build.h[o.type]) build.h[o.type] = propDims(o).h; changed(true, true); } i.blur(); $('#bInfo')._put = undefined; syncBuild(); };
  $('#bInfo').addEventListener('change', num); $('#bInfo').addEventListener('focusin', e => { if (e.target.matches('input')) e.target.select(); }); $('#bInfo').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });
  // numbers typed while a corner is open are its length; they come before the number keys that switch the view
  document.addEventListener('keydown', e => { if (!build.on || !build.pts.length || e.metaKey || e.ctrlKey || e.altKey || (e.target instanceof Element && e.target.closest('input,textarea,select'))) return; const k = e.key; if (/^[0-9.x×*]$/i.test(k)) build.typed = (build.typed + k).slice(0, 12); else if (k === 'Backspace' && build.typed) build.typed = build.typed.slice(0, -1); else if (k === 'Enter' && build.typed) buildTyped(); else if (k === 'Escape' && build.typed) build.typed = ''; else return; e.preventDefault(); e.stopImmediatePropagation(); redraw(); }, true); }
