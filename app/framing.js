// Shot size and angle: read from the picture, or set by a press; two people in one picture; the 180-degree line.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- automatic labels ---------- */
// shot size from where the frame really cuts the person (the focus subject): the body is sampled from the soles to the crown and
// each point tested against the frame. Feet and crown both in → FS, or WS / EWS when the body is small in frame; otherwise the
// lowest visible point names the size. The thresholds live in SIZE_RULES (00-base) and nowhere else.
const HIP_AT = 0.53; // how high the hip of someone standing is, as a share of their height
const foldedLegs = sb => sb.pose === 'sit' || ['floor', 'kneel', 'squat', 'drive', 'ride'].includes(sb.pose);
function bodyInFrame(s, k, o = optics(s)) {
  const sb = s[k],
    sk = skeleton(k, sb),
    J = sk.J,
    f = sb.face * DEG,
    B = shotBasis(s),
    R = { x: Math.cos(f), z: -Math.sin(f) },
    F = { x: Math.sin(f), z: Math.cos(f) };
  const W = p => ({ x: sb.x + R.x * p[0] + F.x * p[2], y: p[1], z: sb.z + R.z * p[0] + F.z * p[2] });
  const foot = sk.dog ? [0, sk.y || 0, 0] : [(J.anL[0] + J.anR[0]) / 2, sk.y || 0, (J.anL[2] + J.anR[2]) / 2],
    top = [J.hd[0], sk.crown, J.hd[2]];
  const lo =
    sb.pose === 'lie' && J.anL
      ? [(J.anL[0] + J.anR[0]) / 2, (J.anL[1] + J.anR[1]) / 2, (J.anL[2] + J.anR[2]) / 2]
      : foot;
  let t0 = null,
    t1 = null,
    y0 = null,
    y1 = null;
  const N = 48;
  for (let i = 0; i <= N; i++) {
    const t = i / N,
      p = W(lo.map((v, a) => v + (top[a] - v) * t)),
      d = sub3(p, B.P),
      z = dot(d, B.f);
    if (z < 0.05) continue;
    const nx = dot(d, B.r) / z / o.tanH,
      ny = dot(d, B.u) / z / o.tanV;
    if (Math.abs(nx) > 1 || Math.abs(ny) > 1) continue;
    if (t0 === null) {
      t0 = t;
      y0 = ny;
    }
    t1 = t;
    y1 = ny;
  }
  // with the legs folded the head and chest take up more of the height: the cut is read as on someone standing, hip for hip
  if (t0 !== null && !sk.dog && foldedLegs(sb)) {
    const hip = clamp((J.pv[1] - lo[1]) / (top[1] - lo[1]), 0.05, HIP_AT),
      as = t => (t > hip ? HIP_AT + ((t - hip) / (1 - hip)) * (1 - HIP_AT) : (t / hip) * HIP_AT);
    t0 = as(t0);
    t1 = as(t1);
  }
  return t0 === null ? null : { t0, t1, span: Math.abs(y1 - y0) / 2, feetY: y0, topY: y1 };
}
function autoSize(s, o, k) {
  if (!k) {
    if (insertOf(s)) return 'INS';
    k = afKey(s);
  } // asked about one person (k): always by that person
  const v = bodyInFrame(s, k, o);
  if (!v) return null;
  const R = SIZE_RULES;
  if (v.t1 - v.t0 < R.ecuSpan) return 'ECU';
  if (v.t0 <= R.feet && v.t1 >= R.crown) {
    if (s.cam.tilt <= -60) return 2 * depthTo(s, s[k]) * o.tanH < R.birdWS ? 'WS' : 'EWS';
    return v.span < R.ews ? 'EWS' : v.span < R.ws ? 'WS' : 'FS';
  }
  return (R.cut.find(([, c]) => v.t0 <= c) || ['ECU'])[0];
}
// high / low are judged against the eye height of the person in focus (a tall actor's eye level is higher)
function autoAngle(s, k) {
  const it = !k && insertOf(s);
  k = k || afKey(s);
  const sb = it ? it.m : s[k],
    t = s.cam.tilt,
    eye = it ? it.m.y : headY(s, sb),
    h = it ? 1.6 : s.cam.y - (eye - 1.6); // a thing is looked at from its own height
  // up close the height difference is small but the angle to the eyes is steep: 25 cm under the eyes from 40 cm away is a low angle
  const el = Math.atan2(s.cam.y - eye, Math.max(0.01, Math.hypot(s.cam.x - sb.x, s.cam.z - sb.z))) / DEG;
  let a =
    t <= -60
      ? { k: 'BIRD', ko: '버즈아이' }
      : t >= 35 && (h < 0.8 || el <= -40)
        ? { k: 'WORM', ko: '웜즈아이' }
        : (h > 2.0 || el >= 15) && t < -4
          ? { k: 'HIGH', ko: '하이 (부감)' }
          : (h < 1.25 || el <= -15) && t > 3
            ? { k: 'LOW', ko: '로우 (앙각)' }
            : { k: 'EYE', ko: '아이 레벨' };
  return { ...a, dutch: Math.abs(s.cam.roll) >= 4 };
}

// the air over the head of person k, as a share of the picture's height (below 0: the crown is cut off)
function airOver(s, k, o) {
  const sb = s[k],
    sk = skeleton(k, sb),
    f = sb.face * DEG,
    [x, , z] = sk.J.hd,
    B = shotBasis(s),
    q = sub3(
      { x: sb.x + Math.cos(f) * x + Math.sin(f) * z, y: sk.crown, z: sb.z - Math.sin(f) * x + Math.cos(f) * z },
      B.P,
    ),
    d = dot(q, B.f);
  return d > 0.05 ? (1 - dot(q, B.u) / d / o.tanV) / 2 : -1;
}

/* ---------- shot size / angle by a press: the camera is placed for the person in focus so that the automatic reading gives exactly the
   size and angle pressed. The camera stays on its side of the person; the distance is found by scanning, and the middle of the range
   that reads right is used (the most robust spot). The lens never changes. ---------- */
function shotPlace(want = {}) {
  const s = cur(),
    k = afKey(s),
    sb = s[k],
    hd = headAt(s, k),
    eye = hd.y,
    fy = footY(sb),
    commit = () => {
      if (want.commit !== false) changed(true);
    };
  let o = optics(s);
  if (want.dutch !== undefined) {
    s.cam.roll = want.dutch ? 10 : 0;
    commit();
    return true;
  }
  const size = want.size || autoSize(s, o, k) || 'MS',
    ang = want.angle || autoAngle(s, k).k,
    roll = s.cam.roll;
  let dx = s.cam.x - sb.x,
    dz = s.cam.z - sb.z,
    L = Math.hypot(dx, dz);
  if (L < 0.05) {
    const f = sb.face * DEG;
    dx = Math.sin(f);
    dz = Math.cos(f);
    L = 1;
  }
  dx /= L;
  dz /= L;
  // over the middle of the body for a wide shot, over the face from the waist up: bent, crouched or at the wheel, the head is not over the feet
  const aimY = k => fy + Math.max(0.1, (eye - fy) * k),
    aim0 = SIZE_AIM[size],
    toHead = clamp((aim0 - 0.5) / 0.3 + 0.5, 0, 1),
    T = { x: sb.x + (hd.x - sb.x) * toHead, y: aimY(aim0), z: sb.z + (hd.z - sb.z) * toHead },
    keep = { ...s.cam };
  const place = (d, a, phiDeg) => {
    const phi = phiDeg * DEG,
      y = a === 'EYE' ? Math.max(0.12, eye - 0.05) : Math.max(0.12, T.y + d * Math.sin(phi)),
      h = a === 'EYE' ? d : Math.max(0.05, d * Math.cos(phi));
    s.cam.x = +(T.x + dx * h).toFixed(3);
    s.cam.z = +(T.z + dz * h).toFixed(3);
    s.cam.y = +y.toFixed(3);
    const la = lookAngles(s.cam, T);
    s.cam.pan = +la.pan.toFixed(2);
    s.cam.tilt = +la.tilt.toFixed(2);
    s.cam.roll = roll;
  };
  const ds = [];
  for (let d = 0.25; d < 150; d *= 1.035) ds.push(d);
  // a size only counts with the head whole in the picture and the eyes in its upper half (ECU: the eyes in the picture), and inside the room; when the room is too
  // small the camera may stand behind a wall taken out for the shot, as long as both edges of the frame still look into the set
  const rm = roomInfo(),
    wild = !!rm && (want.wild || wildWalls(s.cam, rm).some(Boolean)),
    E = hd;
  let room = rm;
  const intoSet = B =>
    [-1, 1].every(e => {
      let t0 = 0,
        t1 = 1e9;
      for (const [p, v, a, b] of [
        [B.P.x, B.f.x + B.r.x * o.tanH * e, rm.x0, rm.x1],
        [B.P.z, B.f.z + B.r.z * o.tanH * e, rm.z0, rm.z1],
      ]) {
        if (Math.abs(v) < 1e-6) {
          if (p < a || p > b) return false;
          continue;
        }
        const u = (a - p) / v,
          w = (b - p) / v;
        t0 = Math.max(t0, Math.min(u, w));
        t1 = Math.min(t1, Math.max(u, w));
      }
      return t0 < t1;
    });
  const framed = () => {
    if (
      room &&
      (s.cam.x < room.x0 + 0.2 || s.cam.x > room.x1 - 0.2 || s.cam.z < room.z0 + 0.2 || s.cam.z > room.z1 - 0.2)
    )
      return false;
    if (
      subjKeys(s).some(
        j => j !== k && Math.hypot(s.cam.x - s[j].x, s.cam.z - s[j].z) < 0.42 && s.cam.y < headY(s, s[j]) + 0.25,
      )
    )
      return false; // never inside another person
    const B = shotBasis(s),
      q = sub3(E, B.P),
      z = dot(q, B.f);
    if (z <= 0.05) return false;
    const ey = 0.5 - dot(q, B.u) / z / o.tanV / 2,
      ex = 0.5 + dot(q, B.r) / z / o.tanH / 2;
    if (ex < 0.05 || ex > 0.95 || (rm && !room && !intoSet(B))) return false;
    if (size === 'ECU') return ey > 0.1 && ey < 0.9;
    const v = bodyInFrame(s, k, o);
    return !!v && v.t1 >= SIZE_RULES.crown && ey > 0.06 && ey < 0.52;
  };
  // the run of distances that read right: a quarter of the way in from the near end keeps wide shots close to the set
  const pick = (a, phiDeg, test) => {
    let best = null,
      run = [];
    const flush = () => {
      if (run.length && (!best || run.length > best.length)) best = run.slice();
      run = [];
    };
    ds.forEach(d => {
      place(d, a, phiDeg);
      if (test() && framed()) run.push(d);
      else flush();
    });
    flush();
    return best && best[Math.floor((best.length - 1) * 0.25)];
  };
  // the pressed angle at its usual steepness, then steeper / flatter; if no distance reads both, the size wins at eye level
  // looking down shows more below the aim point (and up, more above): the aim height is tried a little higher and lower too
  let at = null;
  const find = () => {
    for (const ph of ANG_PHI[ang])
      for (const da of [0, 0.08, -0.08, 0.16, -0.16]) {
        T.y = aimY(Math.min(1.02, aim0 + da));
        const d = pick(ang, ph, () => autoSize(s, o, k) === size && autoAngle(s, k).k === ang);
        if (d != null) {
          place(d, ang, ph);
          at = [d, ang, ph];
          if (autoSize(s, o, k) === size && autoAngle(s, k).k === ang) return 'both';
        }
      }
    T.y = aimY(aim0);
    const d = pick('EYE', 0, () => autoSize(s, o, k) === size);
    if (d == null) return null;
    place(d, 'EYE', 0);
    at = [d, 'EYE', 0];
    return 'size';
  };
  // then the lens tips up until there is air over the head. It stays as close as it was, or goes back a little where the size would read otherwise
  const tip = air => {
    const [d, a, ph] = at,
      y0 = T.y,
      go = (D, y) => {
        T.y = y;
        place(D, a, ph);
        o = optics(s);
        return airOver(s, k, o);
      }; // focused where it stands now: close up a lens takes in a little less
    for (let n = 0; n < 7; n++) {
      const D = d * 1.035 ** n,
        step = 0.1 * D * o.tanV;
      let y = y0;
      if (go(D, y) < air) {
        while (go(D, (y += step)) < air && y < y0 + 8 * step);
        let lo = y - step;
        for (let i = 0; i < 6; i++) {
          const m = (lo + y) / 2;
          if (go(D, m) < air) lo = m;
          else y = m;
        }
        go(D, y);
      }
      if (
        airOver(s, k, o) >= air - 0.002 &&
        autoSize(s, o, k) === size &&
        framed() &&
        (got !== 'both' || autoAngle(s, k).k === ang)
      )
        return true;
    }
    go(d, y0);
    return false;
  };
  let got = find();
  if (!got && rm) {
    room = null;
    got = find();
    if (got && !wild) {
      Object.assign(s.cam, keep);
      toast('방이 좁아 이 렌즈로는 그 크기가 안 나와요', {
        label: '벽 떼고 찍기',
        action: () => {
          syncHud.told = true;
          shotPlace({ ...want, wild: true });
          syncShotPick();
        },
      });
      return false;
    }
  }
  if (!got) {
    Object.assign(s.cam, keep);
    toast(
      sb.pose === 'lie'
        ? '누운 자세로는 그 크기를 만들 수 없어요'
        : rm
          ? '방이 좁아 이 렌즈로는 그 크기가 안 나와요 · 더 넓은 렌즈로 바꿔 보세요'
          : '이 렌즈로는 그 크기를 만들 수 없어요',
    );
    return false;
  }
  if (AIR[size] && sb.pose !== 'lie' && !['BIRD', 'WORM'].includes(at[1])) tip(AIR[size]) || tip(AIR[size] / 2);
  if (want.commit !== false) camFollow();
  if (got === 'both') {
    commit();
    return true;
  }
  if (want.angle || ang !== 'EYE')
    toast(`${SIZES[size].ko}에서는 ${SHOT_ANGLES.find(x => x[0] === ang)[1]} 앵글을 만들 수 없어 크기만 맞췄어요`);
  commit();
  return false;
}
/* ---------- two people in one picture: 투샷 from the side, 어깨 너머 from behind the one onto the other. The camera stays on the side of the line between them it is on (180° rule) and keeps its lens ---------- */
const PAIR_KO = { two: '투샷', ots: '어깨 너머' };
const pairOf = s => {
  const L = subjKeys(s);
  if (L.length < 2) return null;
  const a = L.includes(afKey(s)) ? afKey(s) : L[0],
    d = k => Math.hypot(s[k].x - s[a].x, s[k].z - s[a].z),
    b = L.filter(k => k !== a).sort((x, y) => d(x) - d(y))[0];
  return [a, b].sort();
};
function pairShot(kind, on, want = {}) {
  const s = cur(),
    P = pairOf(s);
  if (!P) {
    toast('인물이 두 명일 때 쓸 수 있어요', {
      label: '인물 더하기',
      action: () => {
        openPane('person');
        paneTab('person', 'cast');
      },
    });
    return false;
  }
  const b = on && P.includes(on) ? on : P[1],
    a = P.find(k => k !== b),
    A = headAt(s, a),
    T = headAt(s, b),
    keep = { ...s.cam },
    af0 = s.afT,
    dx = T.x - A.x,
    dz = T.z - A.z,
    D = Math.hypot(dx, dz);
  if (D < 0.25) {
    toast('두 인물이 너무 붙어 있어요');
    return false;
  }
  const u = { x: dx / D, z: dz / D },
    n = { x: u.z, z: -u.x },
    side = Math.sign((s.cam.x - A.x) * n.x + (s.cam.z - A.z) * n.z) || 1,
    rm = roomInfo(),
    o = optics(s),
    { tanH: tH, tanV: tV } = o;
  s.cam.roll = 0;
  const at = p => {
    const B = shotBasis(s),
      d = sub3(p, B.P),
      z = dot(d, B.f);
    return { x: dot(d, B.r) / z / tH, y: dot(d, B.u) / z / tV, z };
  };
  const put = (x, y, z) => {
      s.cam.x = +x.toFixed(3);
      s.cam.y = +Math.max(0.12, y).toFixed(3);
      s.cam.z = +z.toFixed(3);
    },
    look = (p, ox, oy) => {
      const la = lookAngles(s.cam, p);
      s.cam.pan = +wrap180(la.pan - Math.atan(ox * tH) / DEG).toFixed(2);
      s.cam.tilt = +(la.tilt - Math.atan(oy * tV) / DEG).toFixed(2);
    };
  const inside = () =>
      !rm ||
      want.wild ||
      (s.cam.x > rm.x0 + 0.2 && s.cam.x < rm.x1 - 0.2 && s.cam.z > rm.z0 + 0.2 && s.cam.z < rm.z1 - 0.2),
    clear = p =>
      !state.set.props.some(
        w =>
          PROPS[w.type] &&
          (!want.wild || !PROPS[w.type].wall) &&
          pieceBoxes(w).some(q => {
            const t = segBox(q, { ...s.cam }, p);
            return t !== null && t < 0.96;
          }),
      );
  const others = subjKeys(s).filter(k => k !== a && k !== b),
    free = () => others.every(k => Math.hypot(s.cam.x - s[k].x, s.cam.z - s[k].z) > 0.45);
  let best = null;
  const score = v => {
    if (!best || v < best.v) best = { v, cam: { ...s.cam } };
  };
  if (kind === 'two') {
    const M = { x: (A.x + T.x) / 2, y: (A.y + T.y) / 2, z: (A.z + T.z) / 2 },
      low = Math.min(A.y, T.y) - 0.42,
      top = Math.max(skeleton(a, s[a]).crown, skeleton(b, s[b]).crown);
    for (const turn of [0, 12, -12, 25, -25, 40, -40])
      for (let d = 0.8; d < 14; d *= 1.05) {
        const c = Math.cos(turn * DEG),
          q = Math.sin(turn * DEG);
        put(M.x + (n.x * side * c + u.x * q) * d, M.y, M.z + (n.z * side * c + u.z * q) * d);
        if (!inside() || !free()) continue;
        look({ x: M.x, y: M.y, z: M.z }, 0, 0);
        const L = [at(A), at(T)];
        if (L.some(p => p.z < 0.4)) continue;
        const wide = Math.max(...L.map(p => Math.abs(p.x) + 0.13 / p.z / tH));
        if (wide > 0.86) continue; // both heads whole, with air beside them
        look(M, 0, 0.36);
        let H = [at({ ...A, y: top }), at({ ...T, y: top })];
        const over = Math.max(...H.map(p => p.y));
        if (over > 0.88) {
          look(M, 0, 0.36 - (over - 0.88));
        }
        if (Math.max(at({ ...A, y: low }).y, at({ ...T, y: low }).y) < -1.02) continue; // down to the chest at the least
        score(d * 0.6 + Math.abs(turn) * 0.012 + (clear(A) && clear(T) ? 0 : 3));
        break;
      }
  } else
    for (let back = 0.42; back < 1.9; back += 0.08)
      for (let lat = 0.12; lat < 1.3; lat += 0.06) {
        put(
          A.x - u.x * back + n.x * side * lat,
          A.y + (T.y > A.y + 0.25 ? -0.02 : 0.08),
          A.z - u.z * back + n.z * side * lat,
        );
        if (!inside() || !free()) continue; // behind the one, just off the shoulder
        // the person faced stands a little to the free side, eyes above the middle; the near one fills the edge
        const s0 = (() => {
          look(T, 0, 0.3);
          return Math.sign(at(A).x) || 1;
        })();
        look(T, -s0 * 0.26, 0.3);
        const p = at(A),
          q = at(T);
        if (p.z < 0.3 || q.z < 0.3) continue;
        const r = 0.1 / p.z / tH,
          gap = Math.abs(p.x - q.x) - r - 0.1 / q.z / tH,
          crown = at({ ...T, y: skeleton(b, s[b]).crown }).y;
        if (gap < 0.06 || crown > 0.94) continue;
        const seen = clamp((1 - (Math.abs(p.x) - r)) / (2 * r), 0, 1);
        if (seen < 0.3 || Math.abs(p.y) > 1) continue;
        const h = 2 * q.z * tV; // how much of the near head is in the picture · how high the picture is at the far one
        score(Math.abs(seen - 0.75) * 0.8 + Math.abs(Math.log(h / 0.85)) + r * 0.5 + (clear(T) ? 0 : 3));
      }
  Object.assign(s.cam, best ? best.cam : keep);
  if (!best) {
    if (rm && !want.wild)
      toast('방이 좁아 이 렌즈로는 두 사람을 담을 자리가 없어요', {
        label: '벽 떼고 찍기',
        action: () => {
          pairShot(kind, on, { wild: true });
          syncShotPick();
        },
      });
    else toast('이 렌즈로는 두 사람을 담기 어려워요 · 다른 렌즈로 바꿔 보세요');
    return false;
  }
  s.afT = kind === 'ots' ? b : af0;
  camFollow();
  changed(true);
  return true;
}
// which of them the picture is now: 'two', the key of the person seen over the other's shoulder, or null
function pairNow(s) {
  const P = pairOf(s);
  if (!P) return null;
  const o = optics(s),
    B = shotBasis(s),
    [p, q] = P.map(k => {
      const d = sub3(headAt(s, k), B.P),
        z = dot(d, B.f),
        sb = s[k];
      return { k, z, x: dot(d, B.r) / z / o.tanH, y: dot(d, B.u) / z / o.tanV, r: 0.1 / z / o.tanH };
    });
  if (
    p.z < 0.1 ||
    q.z < 0.1 ||
    Math.abs(p.x) > 1 + p.r ||
    Math.abs(q.x) > 1 + q.r ||
    Math.abs(p.y) > 1 ||
    Math.abs(q.y) > 1
  )
    return null;
  const [n, f] = p.z < q.z ? [p, q] : [q, p],
    N = s[n.k],
    F = s[f.k],
    v = [F.x - N.x, F.z - N.z],
    w = [F.x - B.P.x, F.z - B.P.z],
    along = (v[0] * w[0] + v[1] * w[1]) / Math.max(1e-6, Math.hypot(...v) * Math.hypot(...w)); // seen along the line between them, or across it
  return along > 0.78
    ? n.z < 2.4 && Math.abs(n.x) > Math.abs(f.x)
      ? f.k
      : null
    : p.x * q.x < 0 && 2 * f.z * o.tanV < 2.6
      ? 'two'
      : null;
}
var spMore = false; // the rare angles (버즈아이 · 웜즈아이 · 더치) wait behind ⋯
function shotPickHtml(pro) {
  const sizes = SIZE_ORDER; // every size in both modes (user: 간편 모드에도 익스트림 와이드)
  const row = (name, sel, btns, cls = '') =>
    `<div class="sprow ${cls}"${cls === 'sprare' ? ' hidden' : ''}><span class="spname" aria-hidden="true">${name}</span>${cls === 'spsize' ? '<b class="spval" aria-hidden="true"></b>' : ''}<div class="spscale" ${sel ? `data-radio="${sel}"` : 'role="group"'} aria-label="${cls === 'sprare' ? '다른 앵글' : name}">${btns}</div>${cls === 'spsize' ? '<span class="spends" aria-hidden="true"><i>멀리</i><i>가까이</i></span>' : ''}</div>`;
  const size = k =>
      `<button type="button" data-ssize="${k}" aria-pressed="false" title="${SIZES[k].ko}" aria-label="${pro ? k + ' ' : ''}${SIZES[k].ko}">${pro ? k : SIZES[k].ko}</button>`,
    ang = ([k, n]) =>
      `<button type="button" data-sangle="${k}" aria-pressed="false" title="${n}" aria-label="${n}">${n.replace(/ 레벨$/, '')}</button>`;
  const dutch = '<button type="button" data-sdutch aria-pressed="false">더치</button>',
    rare = ['BIRD', 'WORM'];
  const photo = `<div class="spphoto"><button type="button" class="btn sm" data-sphoto><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/></svg>사진으로 구도</button><button type="button" class="btn sm" data-sref aria-pressed="false" hidden>사진 겹치기</button></div>`;
  // 프로: the sizes by their codes, and the frames of two people. 간편: every size by its name
  return `<div class="shotpick${pro ? ' compact' : ''}" role="group" aria-label="샷 크기와 앵글">${row('샷 크기', '[data-ssize]', sizes.map(size).join(''), 'spsize')}
    ${row(
      '앵글',
      '',
      SHOT_ANGLES.filter(([k]) => !rare.includes(k))
        .map(ang)
        .join('') +
        '<button type="button" class="spmore" data-smore aria-expanded="false" title="다른 앵글" aria-label="다른 앵글: 버즈아이 · 웜즈아이 · 더치">⋯</button>',
    )}
    ${row(
      '',
      '',
      SHOT_ANGLES.filter(([k]) => rare.includes(k))
        .map(ang)
        .join('') + dutch,
      'sprare',
    )}
    ${pro ? '<div class="sppair" role="group" aria-label="두 사람"><span class="spname" aria-hidden="true">두 사람</span><div class="btns3"><button type="button" class="btn sm" data-pair="two" aria-pressed="false">투샷</button><button type="button" class="btn sm" data-pair="0" aria-pressed="false">A 너머 B</button><button type="button" class="btn sm" data-pair="1" aria-pressed="false">B 너머 A</button></div></div>' : ''}
    <div class="sppair aim" role="group" aria-label="바라보기"><span class="spname" aria-hidden="true">바라보기</span><div class="btns3"><button type="button" class="btn sm ghost" data-press="#aimA">A 보기</button><button type="button" class="btn sm ghost" data-press="#aimB">B 보기</button><button type="button" class="btn sm ghost" data-press="#levelBtn">수평</button></div></div>
    ${photo}</div>`;
}
function syncShotPick() {
  const s = cur();
  if (!s) return;
  let sz = null,
    an = null;
  try {
    sz = autoSize(s, optics(s));
    an = autoAngle(s);
  } catch (e) {}
  syncGear();
  document.querySelectorAll('[data-ssize]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ssize === sz));
  document.querySelectorAll('.spval').forEach(b => (b.textContent = sz ? SIZES[sz].ko : ''));
  document
    .querySelectorAll('[data-sangle]')
    .forEach(b => b.setAttribute('aria-pressed', !!an && b.dataset.sangle === an.k));
  {
    const P = pairOf(s),
      now = P && pairNow(s);
    document.querySelectorAll('[data-pair]').forEach(b => {
      const i = b.dataset.pair,
        to = P && i !== 'two' ? P[i === '0' ? 1 : 0] : null,
        from = to && P.find(k => k !== to);
      b.setAttribute('aria-disabled', String(!P));
      b.setAttribute('aria-pressed', String(!!P && now === (to || 'two')));
      if (to) {
        b.textContent = `${from} 너머 ${to}`;
        b.title = `${castName(from)}의 어깨 너머로 ${castName(to)}`;
      }
    });
  }
  document.querySelectorAll('[data-sdutch]').forEach(b => b.setAttribute('aria-pressed', !!an && an.dutch));
  if (!mvRaf)
    document.querySelectorAll('.spscale').forEach(n => {
      const b = n.scrollWidth > n.clientWidth + 1 && n.querySelector('[aria-pressed="true"]');
      if (!b) return;
      const x = b.offsetLeft - n.offsetLeft,
        on = x + '/' + n.clientWidth;
      if (n.dataset.at === on) return;
      n.dataset.at = on;
      n.scrollLeft = x + b.offsetWidth / 2 - n.clientWidth / 2;
    });
  document.querySelectorAll('.shotpick .sprare').forEach(r => {
    const act = !!r.querySelector('[aria-pressed="true"]'),
      m = r.closest('.shotpick').querySelector('[data-smore]');
    r.hidden = !(spMore || act); // the shot's own angle always shows
    if (m) {
      m.setAttribute('aria-expanded', String(!r.hidden));
      m.classList.toggle('on', act);
    }
  });
}

// computers: 카메라 · 렌즈 · 장비 stand in the top bar with what is chosen; pressing one opens its list in a box in the middle.
// The lists are the ones of the phone's camera sheet: gearHome() puts them into the box on a computer and back into the sheet on a phone.
var gearK = null;
const GEAR = { cam: '카메라', lens: '렌즈', rig: '장비' },
  gearPk = {};
function syncGear() {
  const set = (k, t, bad) => {
    const b = $(`#gearBar [data-gear="${k}"]`),
      n = b.querySelector('b');
    if (n.textContent !== t) {
      n.textContent = t;
      b.title = `${GEAR[k]} · ${t}`;
    }
    b.classList.toggle('bad', !!bad);
  };
  set('cam', SENSOR().name.replace(/\s*\(.*\)$/, ''));
  set('lens', KIT().id === 'free' ? '자유 렌즈' : KIT().name);
  const s = cur();
  if (s) {
    const ev = shotRig(s);
    set('rig', ev.r.name + (!s.rig || s.rig === 'auto' ? ' · 자동' : ''), !ev.ok);
  }
}
function gearHome(on) {
  {
    const box = $('#gearFmt'),
      sub = $('.csub[data-tab="fmt"]'),
      rows = [
        $('#aspectSeg').closest('.lh'),
        $('#fpsSeg').closest('.lh'),
        document.querySelector(':is(.csub[data-tab="fmt"],#gearFmt) .engopen'),
      ],
      host = rows[2].previousElementSibling,
      eng = host && host.matches('.ax-host') ? [host, rows[2]] : [rows[2]]; // 프로: the picture shape and the frame rate are the camera's settings
    if (on && isPro()) box.append(rows[0], rows[1], ...eng);
    else {
      $('#keepSlot').before(rows[0], rows[1]);
      sub.append(...eng);
    }
  }
  {
    const m = $('#expMeter').closest('.meter');
    if (on && isPro()) {
      $('#camVals').after(m);
      m.hidden = false;
    } else document.querySelector('.csub[data-tab="expo"] > details.fold').before(m);
  } // 프로 on a computer: the meter and 자동 노출 always stand under the values
  {
    const r = ['#bladeSeg', '#edgeSeg'].map(q => $(q).closest('.lh'));
    if (on && isPro()) $('#gearLens').append(...r);
    else
      $('#aspectSeg')
        .closest('.lh')
        .before(...r);
  }
  const box = k => $(`#gearModal [data-g="${k}"]`);
  if (!on) gearBox(null);
  if (on) {
    box('cam').append($('#camPanel'));
    box('lens').append($('#lensPanel'));
    box('rig').append($('#rigStat'), $('#rigList'));
  } else {
    $('#camPick').after($('#camPanel'));
    $('#lensPick').after($('#lensPanel'));
    $('.ptab[data-tab="rig"]').append($('#rigStat'), $('#rigList'));
  }
}
function gearBox(k) {
  const m = $('#gearModal'),
    was = gearK;
  if (k === was) {
    if (!k) return;
    k = null;
  }
  gearK = null;
  if (was && gearPk[was]) gearPk[was].close(); // its own close calls back here with nothing open
  gearK = k;
  m.hidden = !k;
  m.querySelectorAll('.gearin').forEach(x => (x.hidden = x.dataset.g !== k));
  document.querySelectorAll('#gearBar [data-gear]').forEach(b => b.setAttribute('aria-expanded', b.dataset.gear === k));
  if (!k) {
    const b = $(`#gearBar [data-gear="${was}"]`);
    if (b && b.offsetWidth) b.focus({ preventScroll: true });
    return;
  }
  $('#gearT').textContent = GEAR[k];
  m.dataset.k = k;
  if (gearPk[k]) gearPk[k].open();
  else {
    syncSet();
    const on = $('#rigList [aria-pressed="true"][data-rig]');
    (on && on.offsetParent ? on : $('#gearClose')).focus();
  }
}
function labOf(r, g, b) {
  const lin = c => {
      c /= 255;
      return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    },
    R = lin(r),
    G = lin(g),
    Bb = lin(b);
  const X = (0.4124 * R + 0.3576 * G + 0.1805 * Bb) / 0.95047,
    Y = 0.2126 * R + 0.7152 * G + 0.0722 * Bb,
    Z = (0.0193 * R + 0.1192 * G + 0.9505 * Bb) / 1.08883,
    f = t => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))];
}
function colorName(albedo, lang = 'en') {
  const L = labOf(...albedo.map(v => srgb8(v * 1.25)));
  let best = LAB_NAMES[0],
    bd = 1e9;
  for (const c of LAB_NAMES) {
    const d = (L[0] - c.lab[0]) ** 2 + (L[1] - c.lab[1]) ** 2 + (L[2] - c.lab[2]) ** 2;
    if (d < bd) {
      bd = d;
      best = c;
    }
  }
  return best[lang];
}
// skin tone in words by lightness, so it never contradicts the swatch

/* ---------- 180° rule: the line through two people, and which side of it each shot's camera stands on ---------- */
// +1 / −1 for the two sides of the line A→B (on the floor), 0 within `dead` metres of it (on the line: neither side)
function lineSide(A, B, P, dead = 0.25) {
  const dx = B.x - A.x,
    dz = B.z - A.z,
    L = Math.hypot(dx, dz);
  if (L < 0.05) return 0;
  const c = (dx * (P.z - A.z) - dz * (P.x - A.x)) / L;
  return Math.abs(c) < dead ? 0 : Math.sign(c);
}
// the reference (master) shot sets the allowed side; every shot is judged with the people where they stand in that shot
function axisCheck(s) {
  const ax = axisOf(),
    ms = state.shots.find(x => x.id === ax.master) || state.shots[0],
    on = (sh, k) => k === 'A' || (sh[k] && sh[k].on);
  if (!ms || !on(s, ax.a) || !on(s, ax.b) || !on(ms, ax.a) || !on(ms, ax.b)) return { state: 'none' };
  const st = sh =>
    typeof kf !== 'undefined' && kf === 'end' && sh.id === kfId && sh.end
      ? { a: sh.end.actors[ax.a] || sh[ax.a], b: sh.end.actors[ax.b] || sh[ax.b], cam: sh.end.cam }
      : { a: sh[ax.a], b: sh[ax.b], cam: sh.cam };
  const M = st(ms),
    S = st(s),
    want = lineSide(M.a, M.b, M.cam),
    side = lineSide(S.a, S.b, S.cam);
  if (!want) return { state: 'none', want, side };
  if (!side) return { state: 'online', want, side };
  return { state: side === want ? 'ok' : s.cross ? 'intent' : 'cross', want, side, master: ms === s };
}

function setupGroups(shots = state.shots) {
  const groups = [],
    of = {};
  shots.forEach(s => {
    let g = groups.find(g => Math.abs(wrap180(s.cam.pan - g.pan)) <= SETUP_DEG);
    if (!g) {
      g = { pan: s.cam.pan, ids: [], n: groups.length };
      groups.push(g);
    }
    g.ids.push(s.id);
    of[s.id] = g.n;
  });
  return { groups, of };
}
// where a phone's back camera points, from its orientation angles (alpha, beta, gamma in degrees): heading (clockwise from the start) and pitch
function phoneLook(e) {
  const a = (e.alpha || 0) * DEG,
    b = (e.beta || 0) * DEG,
    g = (e.gamma || 0) * DEG;
  const fx = -Math.sin(g) * Math.cos(a) - Math.cos(g) * Math.sin(b) * Math.sin(a),
    fy = -Math.sin(g) * Math.sin(a) + Math.cos(g) * Math.sin(b) * Math.cos(a),
    fz = -Math.cos(g) * Math.cos(b);
  return { yaw: Math.atan2(fx, fy) / DEG, pitch: Math.asin(clamp(fz, -1, 1)) / DEG };
}
