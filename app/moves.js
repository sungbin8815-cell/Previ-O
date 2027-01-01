// Camera moves and people's moves between the start and the end of a shot, playing them, and the numbers the crew needs.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- camera moves and blocking: a shot can hold a start (its own fields) and an end (s.end) ---------- */
// s.end = { cam: {x, y, z, pan, tilt, roll}, f, afT, actors: { A: {x, z, face}, … } }; no end = nothing moves.
// While the end is being edited its values sit in the shot's own fields (so every editor, handle and renderer works as is) and the
// start waits in s.end; canon(fn) puts the stored layout back for saving, undo and exports. A preview swaps in an in-between copy.
let kf = 'start',
  kfId = null,
  play = null;
const kfTurned = new WeakSet(); // the shot whose start and end sit swapped at this moment: read from it, a way round runs backwards
function kfSwap(s) {
  const e = s.end;
  if (!e) return;
  kfTurned.has(s) ? kfTurned.delete(s) : kfTurned.add(s);
  [s.cam, e.cam] = [e.cam, s.cam];
  [s.f, e.f] = [e.f, s.f];
  [s.afT, e.afT] = [e.afT, s.afT];
  // the end also holds each person's pose (walk in, then sit); an end saved before that starts with the start's pose
  for (const k of Object.keys(e.actors || {})) {
    const a = e.actors[k];
    if (!s[k]) continue;
    if (a.pose === undefined) a.pose = s[k].pose || 'stand';
    for (const p of ['x', 'z', 'face']) [s[k][p], a[p]] = [a[p], s[k][p]];
    if ((s[k].pose || 'stand') !== a.pose) [s[k].pose, a.pose] = [a.pose, s[k].pose || 'stand']; // one that was never set stays so: looking at the end changes nothing
    for (const p of ['y', 'seat']) {
      const v = a[p];
      if (s[k][p]) a[p] = s[k][p];
      else delete a[p];
      if (v) s[k][p] = v;
      else delete s[k][p];
    }
  }
}
function canon(fn) {
  const s = kfShot(),
    p = play,
    at = p ? state.shots.indexOf(p.view) : -1;
  if (s) kfSwap(s);
  if (at >= 0) state.shots[at] = p.orig;
  try {
    return fn();
  } finally {
    if (at >= 0) state.shots[at] = p.view;
    if (s) kfSwap(s);
  }
}
function kfReset() {
  const s = kfShot();
  if (s) kfSwap(s);
  kf = 'start';
  kfId = null;
}
function setKf(which) {
  if (play) stopPlay();
  const s = cur();
  if (which === kf && (kf === 'start' || kfId === s.id)) return;
  kfReset();
  if (which === 'end') {
    if (!s.end) s.end = endFrom(s);
    kfSwap(s);
    kf = 'end';
    kfId = s.id;
  }
}
// an end that matches the start: the starting point for blocking a static shot, and what old shots migrate to
function endFrom(s) {
  const actors = {};
  for (const k of castKeys())
    if (s[k])
      actors[k] = {
        x: s[k].x,
        z: s[k].z,
        ...(s[k].y ? { y: s[k].y } : {}),
        ...(s[k].seat ? { seat: s[k].seat } : {}),
        face: s[k].face,
        pose: s[k].pose || 'stand',
      };
  return { cam: { ...s.cam }, f: s.f, afT: s.afT, actors };
}
// the default end of each move (the work order's table): dolly ±1 m (never closer than 30 % of the way to the subject), arc 30° round
// the subject, boom ±1.5 m re-aimed at the subject, zoom ×2 / ×0.5, rack focus to the other person, whip pan 90°, steadicam 2 m with the subject
function autoEnd(s, move) {
  if (!MOVING[move]) return null;
  const e = endFrom(s),
    c = e.cam,
    B = shotBasis(s),
    k = afKey(s),
    sb = s[k],
    T = { x: sb.x, y: headY(s, sb), z: sb.z },
    d = Math.hypot(c.x - sb.x, c.z - sb.z);
  const aim = () => {
      const la = lookAngles(c, T);
      c.pan = la.pan;
      c.tilt = la.tilt;
    },
    dolly = Math.min(1, d * 0.3);
  if (move === 'dollyin') {
    c.x += B.fh.x * dolly;
    c.z += B.fh.z * dolly;
  }
  if (move === 'dollyout') {
    c.x -= B.fh.x;
    c.z -= B.fh.z;
  }
  if (move === 'track') {
    c.x += B.rh.x * 2;
    c.z += B.rh.z * 2;
  }
  if (move === 'arc') {
    const a = 30 * DEG,
      dx = c.x - sb.x,
      dz = c.z - sb.z;
    c.x = sb.x + dx * Math.cos(a) + dz * Math.sin(a);
    c.z = sb.z - dx * Math.sin(a) + dz * Math.cos(a);
    aim();
  }
  if (move === 'crane') {
    c.y = Math.max(c.y, Math.min(c.y + 1.5, ceilOver(c.x, c.z) - 0.5));
    aim();
  } // indoors it stops half a metre under the ceiling
  if (move === 'craned') {
    c.y = Math.max(0.3, c.y - 1.5);
    aim();
  }
  if (move === 'zoom') e.f = roundF(kitF(s.f * 2));
  if (move === 'zoomout') e.f = roundF(kitF(s.f * 0.5));
  if (move === 'rack') {
    const other = subjKeys(s).find(x => x !== k);
    if (s.afT === 'auto') s.afT = k;
    e.afT = other || k;
  }
  if (move === 'pan') c.pan += 30;
  if (move === 'tilt') c.tilt = clamp(c.tilt + 15, -90, 90);
  if (move === 'whip') c.pan += 90;
  for (const p of ['x', 'y', 'z', 'pan', 'tilt']) c[p] = +c[p].toFixed(3);
  c.pan = wrap180(c.pan);
  for (const a of Object.values(e.actors)) {
    a.x = +a.x.toFixed(3);
    a.z = +a.z.toFixed(3);
  }
  return e;
}
// A move goes along with its start. What of the end was never set by hand is the start's own value ('same') or what the move makes of it ('auto'); when the start is changed afterwards it is set anew, so that a dolly stays
// that dolly under another lens and from another place, and whoever stands still in it is not pulled back to where they once stood. What was set by hand stays where it was put
const endTied = new WeakMap(); // shot → what of its end is tied to the start, and how the end looked then
const spotIs = (a, b) =>
    !!a && !!b && Math.hypot(a.x - b.x, a.z - b.z) < 0.004 && Math.abs((a.y || 0) - (b.y || 0)) < 0.004,
  turnIs = (a, b) => Math.abs(wrap180((a || 0) - (b || 0))) < 0.06;
function endTies(s) {
  const e = s.end,
    w = autoEnd({ ...s }, s.move),
    tie = (a, b) => (a ? 'auto' : b ? 'same' : ''),
    flat = c => c && { x: c.x, z: c.z },
    own = spotIs(flat(w && w.cam), flat(e.cam)),
    T = { sig: JSON.stringify(e), who: {}, pos: tie(own, spotIs(flat(s.cam), flat(e.cam))) };
  T.y = tie(own && Math.abs(w.cam.y - e.cam.y) < 0.004, Math.abs(s.cam.y - e.cam.y) < 0.004);
  for (const p of ['pan', 'tilt', 'roll']) T[p] = tie(own && turnIs(w.cam[p], e.cam[p]), turnIs(s.cam[p], e.cam[p]));
  T.f = tie(w && Math.abs(w.f - e.f) < 0.06, Math.abs(s.f - e.f) < 0.06);
  T.afT = tie(w && w.afT === e.afT, s.afT === e.afT);
  for (const [k, a] of Object.entries(e.actors || {})) {
    const b = s[k],
      v = w && w.actors[k];
    if (!b) continue;
    const here = spotIs(a, b),
      face = turnIs(a.face, b.face),
      pose = (a.pose || 'stand') === (b.pose || 'stand') && Math.abs((a.seat || 0) - (b.seat || 0)) < 0.004,
      pos = tie(spotIs(a, v), here);
    T.who[k] = { pos, face, pose: here && pose, hand: !(pos && face && pose) };
  }
  return T;
}
function endFollow(s) {
  const e = s.end,
    T = endTied.get(s);
  if (!e) return;
  if (!T || T.sig !== JSON.stringify(e)) {
    endTied.set(s, endTies(s));
    return;
  } // the end itself was changed: that stands
  const h = endFrom(s),
    w = autoEnd({ ...s }, s.move) || h,
    of = t => (t === 'auto' ? w : h);
  if (T.pos) {
    e.cam.x = of(T.pos).cam.x;
    e.cam.z = of(T.pos).cam.z;
  }
  for (const p of ['y', 'pan', 'tilt', 'roll']) if (T[p]) e.cam[p] = of(T[p]).cam[p];
  if (T.f) e.f = of(T.f).f;
  if (T.afT) e.afT = of(T.afT).afT;
  for (const [k, t] of Object.entries(T.who)) {
    const a = e.actors[k],
      b = s[k],
      v = t.pos && of(t.pos).actors[k];
    if (!a || !b) continue;
    if (v) {
      a.x = v.x;
      a.z = v.z;
      if (v.y) a.y = v.y;
      else delete a.y;
    }
    if (t.face) a.face = b.face;
    if (t.pose) {
      a.pose = b.pose || 'stand';
      if (b.seat) a.seat = b.seat;
      else delete a.seat;
    }
  }
  T.sig = JSON.stringify(e);
}
// every shot's focal lengths put on what the lens set has: `was` × k. An end that goes along with its start is left to changed()
const lensesOf = s => [s.f, s.end && (s.end.f || s.f)];
function fitLenses(was, k) {
  state.shots.forEach((s, i) => {
    const [f, g] = was[i] || lensesOf(s),
      T = endTied.get(s),
      fit = v => roundF(kitF(v * k));
    s.f = fit(f);
    s.N = Math.max(s.N, maxT(KIT(), s.f));
    if (s.end && g && (s === kfShot() || !(T && T.f))) s.end.f = fit(g);
  });
}
// looked at whenever the panels are drawn, so that it is known before the next change. Not while the end is being edited or the move is played: then the shot's own fields hold something else
function endsSeen() {
  if (play) return;
  kindsSeen();
  const c = cur(),
    k = kfShot();
  for (const s of state.shots)
    if (s.end && s !== k) {
      const T = endTied.get(s);
      if (!T || (s === c && T.sig !== JSON.stringify(s.end))) endTied.set(s, endTies(s));
    }
}
// how far round the subject the camera goes, start → end, in degrees (+ = to the right). Two places alone tell the short way only: more than half a turn is kept
// with the end (end.turn), and while the end is carried round, turnSeen counts along
const turnSeen = new WeakMap(),
  arcAt = (c, P) => Math.atan2(c.x - P.x, c.z - P.z) / DEG,
  wholeTurn = (short, was) => short + 360 * Math.round((was - short) / 360);
function arcTurn(s, was = (s.end.turn ?? turnSeen.get(s)) * (kfTurned.has(s) ? -1 : 1)) {
  const P = s[afKey(s)],
    short = wrap180(arcAt(s.end.cam, P) - arcAt(s.cam, P));
  return Number.isFinite(was) ? wholeTurn(short, was) : short;
}
const arcLen = s => {
    const P = s[afKey(s)],
      r = c => Math.hypot(c.x - P.x, c.z - P.z);
    return (Math.abs(arcTurn(s)) * DEG * (r(s.cam) + r(s.end.cam))) / 2;
  },
  wayOf = s => (s.move === 'arc' ? arcLen(s) : Math.hypot(s.end.cam.x - s.cam.x, s.end.cam.z - s.cam.z));
// the shot at time t (0 → 1 already eased): camera along a line (round the subject for an arc), angles the short way round, focal length
// geometric, focus target switching halfway, people walking (or running, when fast) between their marks
function shotAt(s, t) {
  const e = s.end;
  if (!e) return s;
  const v = { ...s, cam: { ...s.cam } };
  Object.defineProperty(v, 'whole', { value: s.whole || s });
  /* the shot this is a moment of */ const L = (a, b) => a + (b - a) * t,
    LA = (a, b) => a + wrap180(b - a) * t;
  const T = s.move === 'arc' ? arcTurn(s) : 0,
    dp = wrap180(e.cam.pan - s.cam.pan - T) + T; // on an arc the camera turns as far as it goes round
  if (s.move === 'arc') {
    const P = s[afKey(s)],
      r = L(Math.hypot(s.cam.x - P.x, s.cam.z - P.z), Math.hypot(e.cam.x - P.x, e.cam.z - P.z)),
      a = (arcAt(s.cam, P) + T * t) * DEG;
    v.cam.x = P.x + Math.sin(a) * r;
    v.cam.z = P.z + Math.cos(a) * r;
  } else {
    v.cam.x = L(s.cam.x, e.cam.x);
    v.cam.z = L(s.cam.z, e.cam.z);
  }
  v.cam.y = L(s.cam.y, e.cam.y);
  v.cam.pan = s.cam.pan + (s.move === 'arc' ? dp : wrap180(e.cam.pan - s.cam.pan)) * t;
  v.cam.tilt = L(s.cam.tilt, e.cam.tilt);
  v.cam.roll = L(s.cam.roll || 0, e.cam.roll || 0);
  v.f = s.f * Math.pow((e.f || s.f) / s.f, t);
  v.afT = t < 0.5 ? s.afT : e.afT;
  for (const k of Object.keys(e.actors || {})) {
    const a = e.actors[k];
    if (!s[k]) continue;
    const dist = Math.hypot(a.x - s[k].x, a.z - s[k].z);
    v[k] = { ...s[k], x: L(s[k].x, a.x), z: L(s[k].z, a.z), face: LA(s[k].face, a.face) };
    if (s[k].y || a.y) v[k].y = L(s[k].y || 0, a.y || 0);
    if (dist > 0.3 && t > 0.02 && t < 0.98 && (s[k].pose || 'stand') === 'stand')
      v[k].pose = dist / (s.dur || 3) > 2.5 ? 'run' : 'walk';
    if (t >= 0.98 && a.pose) {
      v[k].pose = a.pose;
      if (a.seat) v[k].seat = a.seat;
      else delete v[k].seat;
    }
  }
  // of a thing at one end or at both: the focus is pulled from the one to the other over the whole move, and what the camera passes on its way does not catch it
  const z = endView(s),
    i0 = insertOf(s),
    i1 = insertOf(z),
    l0 = !i0 && limbAt(s),
    l1 = !i1 && limbAt(z);
  Object.defineProperty(v, 'ins', { value: t < 0.5 ? i0 : i1 });
  if ((i0 || i1 || l0 || l1) && s.focus !== 'M') {
    const B = shotBasis(v),
      far = (it, u, l) => {
        if (l) {
          const a = u[l.k],
            b = v[l.k],
            p = B.f,
            d = l.z + (b.x - a.x) * p.x + ((b.y || 0) - (a.y || 0)) * p.y + (b.z - a.z) * p.z,
            C = shotBasis(u),
            w = dot(sub3(l.p, C.P), C.f);
          return Math.max(0.05, d - w + dot(sub3(l.p, B.P), p));
        }
        if (!it || (u.afT || 'auto') !== 'auto') return eyeDepth(v, afKey(u));
        const d = dot(sub3(it.m, B.P), B.f) - it.z + it.d;
        return d > 0.05 ? d : it.d;
      };
    Object.defineProperty(v, 'fdAt', {
      value: far(i0, s, l0) + (far(i1, z, l1) - far(i0, s, l0)) * t * t * (3 - 2 * t),
    });
  }
  return v;
}
// the shot as it stands at its end
const endView = s => {
  const e = s.end,
    v = { ...s, cam: e.cam, f: e.f || s.f, afT: e.afT };
  for (const k of Object.keys(e.actors || {})) if (s[k]) v[k] = { ...s[k], ...e.actors[k] };
  return v;
};
// which way a move really goes, read from its start and end (pan + = right, as everywhere): also while the end is being edited,
// when the two sit swapped. null for a shot without an end.
// (while playing, read from the real start, not the moving copy)
function moveDir(s) {
  if (play && s === play.view) s = play.orig;
  const e = s.end;
  if (!e) return null;
  const sw = kf === 'end' && kfId === s.id;
  const a = sw ? { cam: e.cam, f: e.f || s.f } : { cam: s.cam, f: s.f },
    b = sw ? { cam: s.cam, f: s.f } : { cam: e.cam, f: e.f || s.f };
  const B = shotBasis({ ...s, cam: a.cam }),
    dx = b.cam.x - a.cam.x,
    dz = b.cam.z - a.cam.z;
  const turn =
    s.move === 'arc' ? arcTurn({ ...s, cam: a.cam, end: { ...e, cam: b.cam } }, e.turn ?? turnSeen.get(s)) : 0;
  return {
    turn,
    pan: wrap180(b.cam.pan - a.cam.pan),
    tilt: b.cam.tilt - a.cam.tilt,
    fw: dx * B.fh.x + dz * B.fh.z,
    rt: dx * B.rh.x + dz * B.rh.z,
    up: b.cam.y - a.cam.y,
    zoom: Math.log(b.f / a.f),
  };
}
// the move's name with its real direction: 좌팬 / 우팬, 틸트 업 / 다운, … (en for the frame label)
function moveName(s, lang = 'ko') {
  const m = MOVES.find(x => x.k === s.move) || MOVES[0],
    d = moveDir(s),
    ko = lang === 'ko';
  if (!d) return ko ? m.ko : m.en;
  const lr = (v, t = 0.5) => (Math.abs(v) < t ? null : v > 0),
    side = (v, t) => {
      const r = lr(v, t);
      return r == null ? '' : ko ? (r ? '우' : '좌') : r ? ' RIGHT' : ' LEFT';
    };
  const ud = (v, t) => (Math.abs(v) < t ? '' : ko ? (v > 0 ? ' 업' : ' 다운') : v > 0 ? ' UP' : ' DOWN');
  if (s.move === 'pan') return ko ? (side(d.pan) ? side(d.pan) + '팬' : m.ko) : m.en + side(d.pan);
  if (s.move === 'whip') return ko ? m.ko + (side(d.pan) ? ' ' + side(d.pan) : '') : m.en + side(d.pan);
  if (s.move === 'tilt') return (ko ? m.ko : m.en) + ud(d.tilt, 0.5);
  if (s.move === 'arc')
    return (
      (ko ? (side(d.turn, 1) ? side(d.turn, 1) + ' ' : '') + m.ko : m.en + side(d.turn, 1)) +
      ` ${Math.round(Math.abs(d.turn))}°`
    );
  if (s.move === 'track') return ko ? (side(d.rt, 0.05) ? side(d.rt, 0.05) + ' ' : '') + m.ko : m.en + side(d.rt, 0.05);
  return ko ? m.ko : m.en;
}
// which of the moves lies between the start and the end: travel first (up or sideways, whichever is more), then the lens, the turn, the focus. A turn round
// somebody who stays where they are, at the same distance and with the camera kept on them, is an arc
function moveKind(s) {
  const e = s.end;
  if (!e) return 'static';
  const c = s.cam,
    d = e.cam,
    B = shotBasis(s),
    dx = d.x - c.x,
    dz = d.z - c.z,
    way = Math.hypot(dx, dz),
    up = d.y - c.y,
    pan = wrap180(d.pan - c.pan),
    tilt = d.tilt - c.tilt;
  {
    const k = afKey(s),
      P = s[k],
      Q = P && { ...P, ...(e.actors || {})[k] };
    if (P && Math.hypot(Q.x - P.x, Q.z - P.z) < 0.3) {
      const r0 = Math.hypot(P.x - c.x, P.z - c.z),
        r1 = Math.hypot(P.x - d.x, P.z - d.z),
        turn = arcTurn(s),
        big = Math.abs(turn),
        off = v => Math.abs(wrap180(arcAt(P, v) - v.pan));
      // the further round, the less even the way by hand may be; the camera stays on them: turned as far as it went, or, on a long way, with them still in the picture at both ends
      if (
        big >= 12 &&
        r0 > 0.2 &&
        Math.max(r1 / r0, r0 / r1) < 1.2 + Math.max(0, big - 30) / 360 &&
        (big * DEG * (r0 + r1)) / 2 > Math.abs(up) &&
        (Math.abs(wrap180(turn - pan)) < 10 || (big >= 60 && Math.max(off(c), off(d)) < 25))
      )
        return 'arc';
    }
  }
  if (way > 0.1 || Math.abs(up) > 0.1) {
    if (Math.abs(up) > way) return up > 0 ? 'crane' : 'craned';
    const fw = dx * B.fh.x + dz * B.fh.z,
      rt = dx * B.rh.x + dz * B.rh.z;
    return Math.abs(rt) > Math.abs(fw) ? 'track' : fw > 0 ? 'dollyin' : 'dollyout';
  }
  const z = Math.log((e.f || s.f) / s.f);
  if (Math.abs(z) > 0.05) return z > 0 ? 'zoom' : 'zoomout';
  if (Math.max(Math.abs(pan), Math.abs(tilt)) > 1)
    return Math.abs(tilt) > Math.abs(pan)
      ? 'tilt'
      : Math.abs(pan) >= 60 && Math.abs(pan) / Math.max(1, s.dur || 3) >= 25
        ? 'whip'
        : 'pan';
  return e.afT !== s.afT ? 'rack' : 'static';
}
// counts the way round while the end is carried: small steps add up, a jump (a new place at once) starts again. Let go almost where it began, a whole turn is made exact
function countTurn(s, commit) {
  const e = s.end;
  if (!e || !s[afKey(s)]) {
    turnSeen.delete(s);
    return;
  }
  const was = e.turn ?? turnSeen.get(s);
  let t = arcTurn(s, was);
  if (was !== undefined && Math.abs(t - was) > 60) {
    t = arcTurn(s, null);
    delete e.turn;
  }
  if (commit && kf === 'end' && Math.abs(t) > 340) {
    const n = 360 * Math.round(t / 360),
      P = s[afKey(s)],
      r = c => Math.hypot(c.x - P.x, c.z - P.z);
    if (n && Math.abs(t - n) < 12 && Math.abs(r(e.cam) / r(s.cam) - 1) < 0.15) {
      Object.assign(e.cam, {
        x: s.cam.x,
        z: s.cam.z,
        pan: s.cam.pan,
        ...(Math.abs(e.cam.y - s.cam.y) < 0.02 ? { tilt: s.cam.tilt } : {}),
      });
      t = n;
      e.turn = n;
    }
  }
  t = clamp(t, -720, 720);
  turnSeen.set(s, t);
  if (e.turn !== undefined) e.turn = t;
}
// the way round as a number: the end goes to that place on its circle, the camera as much on them as it was
function setTurn(v) {
  canon(() => {
    const s = cur(),
      e = s.end,
      P = s[afKey(s)],
      was = arcTurn(s),
      t = clamp(v, -720, 720),
      r = Math.hypot(e.cam.x - P.x, e.cam.z - P.z),
      a = (arcAt(s.cam, P) + t) * DEG;
    e.cam.x = +(P.x + Math.sin(a) * r).toFixed(3);
    e.cam.z = +(P.z + Math.cos(a) * r).toFixed(3);
    e.cam.pan = +wrap180(e.cam.pan + t - was).toFixed(2);
    s.move = 'arc';
    turnSeen.set(s, t);
    if (Math.abs(t) > 180) e.turn = t;
    else delete e.turn;
    kindSeen.set(s, moveKind(s));
  });
  changed(true);
  if (mode !== 'mon') renderWorld();
}
// the name changes when what lies between the two changes, so that a move picked by name, or read from a file, keeps its own until then
const kindSeen = new WeakMap(),
  wasCarried = new WeakSet();
// an end that is still what the move itself makes of the start: it only went along, and the move is what it was
const endAsMade = s => {
  const T = s.end && MOVING[s.move] && endTies(s);
  return !!T && ['pos', 'y', 'pan', 'tilt', 'f', 'afT'].every(p => T[p]);
};
function nameMove(commit) {
  if (play) return;
  canon(() => {
    const s = cur();
    countTurn(s, commit);
    const k = moveKind(s),
      w = kindSeen.get(s);
    if (w !== undefined && w !== k && (k === 'static' || !endAsMade(s))) s.move = k;
    kindSeen.set(s, k);
    if (s.end) {
      const t = s.move === 'arc' ? +arcTurn(s).toFixed(2) : 0;
      if (Math.abs(t) > 180) s.end.turn = t;
      else delete s.end.turn;
    }
  });
}
const kindsSeen = () => {
  if (!play)
    canon(() =>
      state.shots.forEach(s => {
        if (!kindSeen.has(s)) kindSeen.set(s, moveKind(s));
      }),
    );
};
// does the shot really move? a moving preset, an end that differs from the start (blocking), or the end being edited right now.
// Shots migrated from before keyframes carry an end equal to their start: they count as static.
function endDiffers(s) {
  const e = s.end;
  if (!e) return false;
  const c = s.cam,
    d = e.cam;
  if (Math.abs(e.turn) > 180) return true;
  if (
    Math.hypot(d.x - c.x, d.y - c.y, d.z - c.z) > 0.01 ||
    Math.abs(wrap180(d.pan - c.pan)) > 0.2 ||
    Math.abs(d.tilt - c.tilt) > 0.2 ||
    Math.abs((e.f || s.f) - s.f) > 0.1 ||
    e.afT !== s.afT
  )
    return true;
  return Object.keys(e.actors || {}).some(
    k =>
      s[k] &&
      (Math.hypot(e.actors[k].x - s[k].x, e.actors[k].z - s[k].z) > 0.01 ||
        Math.abs(wrap180(e.actors[k].face - s[k].face)) > 1 ||
        (e.actors[k].pose && e.actors[k].pose !== (s[k].pose || 'stand'))),
  );
}
/* ---------- techvis: the numbers the crew sets the shot up from (heights, distances, track, speeds, focus pulls), read from the shot ---------- */
// rows of [label, value, note]; note flags what needs a decision (a fast dolly, a jib, a big focus pull)
function techRows(s) {
  const o = optics(s),
    { p: sb, name } = filmed(s),
    d = Math.hypot(s.cam.x - sb.x, s.cam.z - sb.z),
    rows = [];
  rows.push(
    ['카메라 높이', `${fmt(s.cam.y, 2)}m (렌즈 중심)`, ''],
    ['피사체까지', `${fmt(d, 2)}m (${name}, 수평 거리)`, ''],
    [
      '방향',
      `팬 ${fmt(s.cam.pan, 0)}° · 틸트 ${fmt(s.cam.tilt, 0)}°${Math.abs(s.cam.roll || 0) >= 1 ? ` · 롤 ${fmt(s.cam.roll, 0)}°` : ''}`,
      '',
    ],
    ['렌즈', `${fmt(s.f, s.f < 20 ? 1 : 0)}mm (35mm 환산 ${Math.round(o.eq)}mm) · ${stopTxt(s.N)}`, ''],
    ['초점 · 심도', `${fmtM(o.fd)} · ${fmtM(o.near)}–${fmtM(o.far)}`, ''],
  );
  const e = s.end,
    len = Math.max(1, s.dur || 3);
  {
    const ev = shotRig(s);
    rows.push(['장비', kitName(s, ev), ev.why.join(' · ')]);
  }
  if (!e) return rows;
  const v1 = shotAt(s, 1),
    track = wayOf(s),
    rise = e.cam.y - s.cam.y,
    dir = moveDir(s),
    sp = track / len,
    rails = kitName(s).includes('트랙');
  if (track > 0.05)
    rows.push(
      rails
        ? [
            '이동 거리 · 트랙',
            `${fmt(track, 2)}m 이동 · 트랙 ${fmt(Math.ceil((track + 0.6) * 2) / 2, 1)}m 이상`,
            '양끝 여유 30cm씩',
          ]
        : ['이동 거리', `${fmt(track, 2)}m`, ''],
      [
        '이동 속도',
        `${fmt(sp, 2)}m/s (${len}초)`,
        sp > 1.5
          ? '아주 빠름 · 그립과 안전 확인'
          : sp > 0.8
            ? '빠른 편'
            : sp < 0.08
              ? '아주 느림 · 슬라이더나 모터 돌리 추천'
              : '',
      ],
    );
  if (Math.abs(rise) > 0.05) rows.push(['높이 변화', `${fmt(s.cam.y, 2)} → ${fmt(e.cam.y, 2)}m`, '']);
  if (dir && dir.turn)
    rows.push(['아크 각도', `${dir.turn > 0 ? '오른쪽' : '왼쪽'} ${Math.abs(Math.round(dir.turn))}°`, '']);
  else if (dir && Math.abs(dir.pan) > 1)
    rows.push([
      '팬',
      `${dir.pan > 0 ? '오른쪽' : '왼쪽'} ${Math.abs(Math.round(dir.pan))}° (${fmt(Math.abs(dir.pan) / len, 0)}°/초)`,
      Math.abs(dir.pan) / len > 60 ? '휘 팬 속도' : '',
    ]);
  if (Math.abs((e.f || s.f) - s.f) > 0.5) rows.push(['줌', `${Math.round(s.f)} → ${Math.round(e.f)}mm`, '']);
  const o1 = optics(v1),
    pull = Math.abs(o1.fd - o.fd),
    rack = rackOf(s);
  if (pull > 0.05 || rack)
    rows.push([
      '포커스 풀',
      `${fmtM(o.fd)} → ${fmtM(o1.fd)}${rack ? ` (${rack.join(' → ')})` : ''}`,
      pull > 1 && o.near > 0 && o.far - o.near < 0.6 ? '심도가 얕아 크게 당겨요 · 포커스 풀러 리허설' : '',
    ]);
  for (const a of Object.keys(e.actors || {})) {
    const p = s[a],
      q = e.actors[a];
    if (!p || (a !== 'A' && !p.on)) continue;
    const w = Math.hypot(q.x - p.x, q.z - p.z);
    if (w < 0.05) continue;
    const ws = w / len;
    rows.push([
      `${castName(a)} 동선`,
      `${fmt(w, 1)}m · ${fmt(ws, 1)}m/s (${ws > 2.5 ? '뛰기' : ws > 1.6 ? '빠른 걸음' : '걷기'})`,
      '시작 · 끝 마크에 테이프',
    ]);
  }
  return rows;
}
// when people enter or leave the frame during the shot, sampled through its length (any part of the body in frame counts as in)
function frameEvents(s) {
  const out = [],
    keys = subjKeys(s);
  let prev = null;
  for (let i = 0; i <= 60; i++) {
    const t = i / 60,
      v = shotAt(s, ease(s, t)),
      o = optics(v),
      now = Object.fromEntries(keys.map(k => [k, !!bodyInFrame(v, k, o)]));
    if (prev)
      keys.forEach(k => {
        if (prev[k] !== now[k]) out.push({ k, t: t * (s.dur || 3), out: !now[k] });
      });
    prev = now;
  }
  return out;
}
// play the shot through its length: camera and people on one timeline; the HUD shows the size change and who leaves the frame
function playShot() {
  if (PLAN.on) planEnd(true);
  if (play) return stopPlay();
  kfReset();
  const i = state.sel,
    orig = cur();
  if (!orig.end) return toast('움직임이 없는 샷이에요');
  const dur = Math.max(1, orig.dur || 3) * 1000,
    sz0 = autoSize(shotAt(orig, 0), optics(shotAt(orig, 0))),
    sz1 = autoSize(shotAt(orig, 1), optics(shotAt(orig, 1)));
  play = {
    i,
    orig,
    view: orig,
    t0: performance.now(),
    dur,
    ev: frameEvents(orig),
    sizes: sz0 && sz1 && sz0 !== sz1 ? `${sz0} → ${sz1}` : sz0 || '',
  };
  const step = now => {
    if (!play) return;
    if (state.shots[i] !== play.view) return stopPlay();
    const t = clamp((now - play.t0) / dur, 0, 1);
    play.view = shotAt(orig, ease(orig, t));
    state.shots[i] = play.view;
    play.t = t;
    if (mode === 'mon') drawMonitor();
    else renderWorld();
    pipSoon();
    syncKfBar();
    {
      const tot = state.shots.reduce((a, x, j) => a + Math.max(1, (j === i ? orig : x).dur || 3), 0),
        before = state.shots.slice(0, i).reduce((a, x) => a + Math.max(1, x.dur || 3), 0);
      tlHead((before + (t * dur) / 1000) / tot);
    }
    if (t < 1) play.raf = requestAnimationFrame(step);
    else play.raf = setTimeout(stopPlay, 700);
  };
  play.raf = requestAnimationFrame(step);
  syncKfBar();
}
// the animatic: every shot in story order for its own length, moves and blocking playing, cut to cut — the walk-through of the sequence.
// It reuses `play` one shot at a time (seq marks it), so anything that stops a play (an edit, a tap on the picture) stops the animatic.
// While it runs the play button of the shot row is the stop button, in the same place, and the row says where it is; the bar over the
// picture is only for the full screen, which has no row. When it has run to its end, the shot and the view it was started from come back.
let seq = null;
function playSeq(from = 0) {
  if (seq) return stopSeq();
  if (play) stopPlay();
  if (PLAN.on) planEnd(true);
  kfReset();
  const back = { id: cur().id, mode };
  if (!inspOn()) openPane(null);
  /* beside the views it may stay */ if (mode !== 'mon' && !multi()) setMode('mon');
  const len = s => Math.max(1, s.dur || 3);
  seq = {
    i: from,
    total: state.shots.reduce((a, s) => a + len(s), 0),
    done: state.shots.slice(0, from).reduce((a, s) => a + len(s), 0),
    back,
    line: '',
  };
  seqFace();
  seqShot(from);
}
function seqFace() {
  const b = $('#seqBtn'),
    on = !!seq;
  $('#app').classList.toggle('anim', on);
  $('#animHud').hidden = !on;
  b.title = on ? '정지 (P)' : '전체 재생 (P)';
  vsz = null;
  b.innerHTML = `<svg class="i" viewBox="0 0 24 24">${on ? '<rect x="7" y="7" width="10" height="10" rx="1" fill="currentColor"/>' : '<path d="M4 6.5v11l8-5.5zM15.5 7H21M15.5 12H21M15.5 17H21"/>'}</svg><span class="lab">${on ? '정지' : '전체 재생'}</span>`;
}
function seqSay(t) {
  const d = play.dur / 1000,
    at = seq.done + t * d,
    line = `${mmss(at)} / ${mmss(seq.total)}`;
  tlHead(at / seq.total);
  $('#animT').textContent = `S${String(seq.i + 1).padStart(2, '0')} · ${line}`;
  if (line !== seq.line) {
    seq.line = line;
    $('#sum').textContent = line;
    syncStripCur();
  }
}
function seqShot(i) {
  if (!seq) return;
  if (i >= state.shots.length) return stopSeq(true);
  select(i);
  const orig = cur(),
    dur = Math.max(1, orig.dur || 3) * 1000;
  seq.i = i;
  play = { i, orig, view: orig, t0: performance.now(), dur, ev: [], sizes: '', seq: true };
  seqSay(0);
  const step = now => {
    if (!play || !seq) return;
    if (state.shots[i] !== play.view) return stopSeq();
    const t = clamp((now - play.t0) / dur, 0, 1);
    seqSay(t);
    if (orig.end) {
      play.view = shotAt(orig, ease(orig, t));
      state.shots[i] = play.view;
    }
    drawMonitor();
    if (t < 1) play.raf = requestAnimationFrame(step);
    else {
      state.shots[i] = orig;
      play = null;
      seq.done += dur / 1000;
      seqShot(i + 1);
    }
  };
  play.raf = requestAnimationFrame(step);
}
function stopSeq(end) {
  if (!seq) return;
  const { id, mode: m } = seq.back,
    i = end ? state.shots.findIndex(s => s.id === id) : -1;
  seq = null;
  unplay();
  seqFace();
  if (i >= 0) {
    if (i !== state.sel) select(i);
    if (m !== mode && !multi()) setMode(m);
  }
  updateSum();
  renderAll();
}
function stopPlay() {
  if (play && play.seq) return stopSeq();
  if (!play) return;
  clearTimeout(play.raf);
  unplay();
  renderAll();
}
function unplay() {
  if (!play) return;
  cancelAnimationFrame(play.raf);
  const i = state.shots.findIndex(s => s === play.view || s.id === play.orig.id);
  if (i >= 0) state.shots[i] = play.orig;
  play = null;
}
