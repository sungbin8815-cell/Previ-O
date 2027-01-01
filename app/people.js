// People: colours, bodies, poses, heads and faces.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- colors ---------- */
let C = {};
function readColors() {
  const cs = getComputedStyle(document.getElementById('stage') || document.documentElement); // canvas colours come from the stage (the dark wells)
  [
    'ink',
    'muted',
    'accent',
    'pencil',
    'figA',
    'figB',
    'col',
    'cam',
    'sky',
    'ground',
    'grid',
    'shadow',
    'vf',
    'sheet',
    'paper',
    'wall',
    'prop',
    'warn',
  ].forEach(k => (C[k] = cs.getPropertyValue('--' + k).trim()));
}

function poseLimbs(J, P) {
  const v = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]),
    dir = d => [Math.sin(d * DEG), -Math.cos(d * DEG)]; // (z, y) of a limb d° forward of straight down
  const pv = J.pv,
    lean = (P.lean || 0) * DEG,
    up = ['n0', 'n1', 'hd', 'shL', 'shR', 'ch', 'elL', 'elR', 'haL', 'haR'];
  const arm = {};
  for (const sd of ['L', 'R']) arm[sd] = [v(J['sh' + sd], J['el' + sd]), v(J['el' + sd], J['ha' + sd])];
  for (const n of up) {
    const y = J[n][1] - pv[1],
      z = J[n][2] - pv[2];
    J[n] = [J[n][0], pv[1] + y * Math.cos(lean) - z * Math.sin(lean), pv[2] + y * Math.sin(lean) + z * Math.cos(lean)];
  }
  for (const sd of ['L', 'R']) {
    const hi = J['hi' + sd],
      th = v(hi, J['kn' + sd]),
      sh = v(J['kn' + sd], J['an' + sd]),
      toe = P.car ? [0, 0.02, 0.165] : P.heel ? [0, -0.05, -0.16] : J['to' + sd].map((x, i) => x - J['an' + sd][i]),
      [a, b0] = P.legs[sd];
    const d1 = dir(a),
      b = P.foot === undefined ? b0 : a - Math.acos(clamp((P.hip + d1[1] * th - P.foot - 0.09) / sh, 0, 1)) / DEG,
      d2 = dir(a - b); // in a car the shins reach for its floor
    J['kn' + sd] = [hi[0], hi[1] + d1[1] * th, hi[2] + d1[0] * th];
    const kn = J['kn' + sd];
    J['an' + sd] = [hi[0], kn[1] + d2[1] * sh, kn[2] + d2[0] * sh];
    J['to' + sd] = J['an' + sd].map((x, i) => x + toe[i]);
    const s0 = J['sh' + sd],
      [ua, eb, out] = P.arms[sd],
      sx = sd === 'L' ? -1 : 1,
      e1 = dir(ua + lean / DEG),
      e2 = dir(ua + eb + lean / DEG),
      [l1, l2] = arm[sd],
      o = Math.sin(out * DEG);
    J['el' + sd] = [s0[0] + sx * o * l1, s0[1] + e1[1] * l1 * Math.cos(out * DEG), s0[2] + e1[0] * l1];
    const el = J['el' + sd];
    J['ha' + sd] = [el[0] + sx * o * l2 * 0.5, el[1] + e2[1] * l2, el[2] + e2[0] * l2];
  }
  // stand on the ground: the lowest ankle sits at ankle height; someone who sits has the hips at the height of the seat
  const dy = P.hip !== undefined ? J.hiL[1] - P.hip : Math.min(J.anL[1], J.anR[1]) - 0.09;
  for (const n in J) J[n] = [J[n][0], J[n][1] - dy, J[n][2]];
  // legs folded across each other: the knees out and low, the shins crossing in the middle, the left one in front; the hands rest over the knees
  if (P.cross)
    for (const sd of ['L', 'R']) {
      const sx = sd === 'L' ? -1 : 1,
        hi = J['hi' + sd],
        th = v(hi, J['kn' + sd]),
        sh = v(J['kn' + sd], J['an' + sd]),
        kn = (J['kn' + sd] = [hi[0] + sx * th * 0.62, hi[1] + 0.015, hi[2] + th * 0.78]),
        dz = sd === 'L' ? 0.055 : -0.065,
        dy2 = kn[1] - 0.075;
      J['an' + sd] = [kn[0] - sx * Math.sqrt(Math.max(0.01, sh * sh - dz * dz - dy2 * dy2)), 0.075, kn[2] + dz];
      J['to' + sd] = [J['an' + sd][0] - sx * 0.13, 0.05, J['an' + sd][2] + 0.06];
    }
  // the hands go where they rest, the elbows hang down and a little out
  if (P.hands)
    for (const sd of ['L', 'R']) {
      const sx = sd === 'L' ? -1 : 1,
        S = J['sh' + sd],
        kn = J['kn' + sd],
        hi = J['hi' + sd],
        [l1, l2] = arm[sd];
      const T =
          P.hands === 'knees'
            ? [kn[0] * 0.94, kn[1] + 0.085, kn[2] - 0.05]
            : P.hands === 'wheel'
              ? [sx * 0.168, 0.815, 0.425]
              : hi.map((x, i) => x + (kn[i] - x) * 0.66 + [0, 0.1, 0][i]),
        t = T.map((x, i) => x - S[i]),
        q = Math.hypot(...t),
        u = t.map(x => x / q),
        D = Math.min(q, (l1 + l2) * 0.995),
        a = (l1 * l1 - l2 * l2 + D * D) / (2 * D);
      const o = [sx * 0.45, -1, -0.25],
        k = o[0] * u[0] + o[1] * u[1] + o[2] * u[2],
        p = o.map((x, i) => x - k * u[i]),
        m = Math.sqrt(Math.max(0, l1 * l1 - a * a)) / Math.hypot(...p);
      J['el' + sd] = S.map((x, i) => x + u[i] * a + p[i] * m);
      J['ha' + sd] = S.map((x, i) => x + u[i] * D);
    }
}
function rigLimbs(J, rig, pose) {
  const v = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]),
    lean = (POSES[pose] && POSES[pose].lean) || 0;
  // legs first (the figure is stood back on its lower foot), then arms, then the upper body carries the arms with it
  let legs = false;
  for (const sd of ['L', 'R']) {
    const l = rig['l' + sd];
    if (!l) continue;
    legs = true;
    const hi = J['hi' + sd],
      th = v(hi, J['kn' + sd]),
      sh = v(J['kn' + sd], J['an' + sd]),
      toe = J['to' + sd].map((x, i) => x - J['an' + sd][i]),
      sx = sd === 'L' ? -1 : 1;
    const d1 = limbDir(l[0], l[2], sx),
      d2 = limbDir(l[0] - l[1], l[2], sx);
    J['kn' + sd] = hi.map((x, i) => x + d1[i] * th);
    J['an' + sd] = J['kn' + sd].map((x, i) => x + d2[i] * sh);
    J['to' + sd] = J['an' + sd].map((x, i) => x + toe[i]);
  }
  if (legs && pose !== 'sit' && pose !== 'lie' && !(POSES[pose] && POSES[pose].hip !== undefined)) {
    const dy = Math.min(J.anL[1], J.anR[1]) - 0.09;
    for (const n in J) J[n] = [J[n][0], J[n][1] - dy, J[n][2]];
  }
  for (const sd of ['L', 'R']) {
    const a = rig['a' + sd];
    if (!a) continue;
    const s0 = J['sh' + sd],
      l1 = v(s0, J['el' + sd]),
      l2 = v(J['el' + sd], J['ha' + sd]),
      sx = sd === 'L' ? -1 : 1,
      co = Math.cos(a[2] * DEG),
      so = Math.sin(a[2] * DEG);
    const d = t => {
        const r = (t + lean) * DEG;
        return [sx * Math.cos(r) * so, -Math.cos(r) * co, Math.sin(r)];
      },
      e1 = d(a[0]),
      e2 = d(a[0] + a[1]);
    J['el' + sd] = s0.map((x, i) => x + e1[i] * l1);
    J['ha' + sd] = J['el' + sd].map((x, i) => x + e2[i] * l2);
  }
  rigTorso(J, rig);
}
// the upper body about the pelvis: turn, then bend forward, then lean sideways (positive: towards the figure's own left)
function rigTorso(J, rig, inv = false) {
  const pv = J.pv,
    ops = [];
  if (rig.tw) ops.push(['y', rig.tw]);
  if (rig.lb) ops.push(['x', rig.lb]);
  if (rig.sb) ops.push(['z', rig.sb]);
  if (inv) ops.reverse();
  for (const [ax, deg] of ops) {
    const a = (inv ? -deg : deg) * DEG,
      c = Math.cos(a),
      s = Math.sin(a);
    for (const n of RIG_UP) J[n] = rotAbout(J[n], pv, ax, c, s);
  }
}
// the angles that put a hand or an ankle at a point (table coordinates): a two-segment chain in the plane turned `out` from the body
function rigReach(J, pose, rig, limb, sd, T) {
  const arm = limb === 'a',
    root = (arm ? 'sh' : 'hi') + sd,
    mid = (arm ? 'el' : 'kn') + sd,
    end = (arm ? 'ha' : 'an') + sd,
    sx = sd === 'L' ? -1 : 1;
  // undo the upper-body turn for an arm, so the chain is solved where its angles live
  let t = T.slice();
  if (arm) {
    const q = {};
    for (const n in J) q[n] = J[n].slice();
    q.x = t;
    RIG_UP.push('x');
    try {
      rigTorso(q, rig, true);
    } finally {
      RIG_UP.pop();
    }
    J = q;
    t = q.x;
  }
  const S = J[root],
    l1 = Math.hypot(...J[mid].map((x, i) => x - S[i])),
    l2 = Math.hypot(...J[end].map((x, i) => x - J[mid][i]));
  const x = (t[0] - S[0]) * sx,
    y = t[1] - S[1],
    z = t[2] - S[2];
  let out = Math.atan2(x, -y) / DEG,
    a = Math.hypot(x, y);
  if (out > 90) {
    out -= 180;
    a = -a;
  } else if (out < -90) {
    out += 180;
    a = -a;
  }
  const D = clamp(Math.hypot(a, z), Math.abs(l1 - l2) + 1e-3, (l1 + l2) * 0.999),
    bend = Math.PI - Math.acos(clamp((l1 * l1 + l2 * l2 - D * D) / (2 * l1 * l2), -1, 1));
  const phi = Math.atan2(z, a),
    k = Math.atan2(l2 * Math.sin(bend), l1 + l2 * Math.cos(bend)),
    lean = (arm && POSES[pose] && POSES[pose].lean) || 0;
  // an arm bends its elbow forward; a knee bends backward
  return arm
    ? [Math.round((phi - k) / DEG - lean), Math.round(bend / DEG), Math.round(out)]
    : [Math.round((phi + k) / DEG), Math.round(bend / DEG), Math.round(out)];
}
// a new pose starts from its own arms: the arm adjustments go, the head and upper-body turn stay
function setPose(o, p) {
  o.pose = p;
  if (o.rig) {
    const { aL, aR, lL, lR, ...r } = o.rig;
    if (Object.keys(r).length) o.rig = r;
    else delete o.rig;
  }
}
// where a member steps in: B faces A at 1.1m; the rest fan out beside A, 0.7m further round each time
function castSlot(s, k) {
  const a = s.A,
    th = a.face * DEG;
  if (k === 'B')
    return {
      on: false,
      x: +(a.x + Math.sin(th) * 1.1).toFixed(2),
      z: +(a.z + Math.cos(th) * 1.1).toFixed(2),
      face: (a.face + 180) % 360,
    };
  const n = CAST_KEYS.indexOf(k) - 1,
    side = n % 2 ? -1 : 1,
    r = th + (side * Math.PI) / 2,
    d = 0.7 * Math.ceil(n / 2);
  return { on: false, x: +(a.x + Math.sin(r) * d).toFixed(2), z: +(a.z + Math.cos(r) * d).toFixed(2), face: a.face };
}
// (someone standing on a platform: the same figure raised by its height, sk.y)
function skeleton(k, sb) {
  const y = footY(sb),
    a = skelOf(k, sb);
  if (!y) return a;
  const m = a.up || (a.up = new Map());
  let q = m.get(y);
  if (!q) {
    if (m.size > 40) m.clear();
    m.set(
      y,
      (q = {
        ...a,
        y,
        up: null,
        J: Object.fromEntries(Object.entries(a.J).map(([n, v]) => [n, [v[0], v[1] + y, v[2]]])),
        top: a.top + y,
        crown: a.crown + y,
        eye: a.eye + y,
      }),
    );
  }
  return q;
}
function skelOf(k, sb) {
  const c = castOf(k),
    rig = c.who !== 'dog' && rigOf(sb),
    key = JSON.stringify([
      c.who,
      c.age,
      c.size,
      c.height,
      sb.pose || 'stand',
      rig || 0,
      (sb.pose === 'sit' && sb.seat) || 0,
    ]);
  let sk = skelCache.get(key);
  if (sk) return sk;
  if (skelCache.size > 600) skelCache.clear();
  const sit = sb.pose === 'sit';
  if (c.who === 'dog') {
    const sc = DOG_SC[c.size || 'm'],
      J0 = sit ? { ...DOG_J, ...DOG_SIT } : DOG_J,
      J = {};
    for (const n in J0) J[n] = J0[n].map(v => v * sc);
    sk = {
      dog: true,
      sc,
      J,
      segs: DOG_SEGS.map(([a, b, w]) => [a, b, w * sc]),
      headR: 0.1 * sc,
      top: J.hd[1] + 0.13 * sc,
      crown: J.hd[1] + 0.13 * sc,
      eye: J.hd[1] + 0.02 * sc,
      half: [0.15 * sc, 0.42 * sc],
    };
  } else {
    const f = c.who === 'f',
      age = c.age || 'adult',
      H = castHeight(k) / 100,
      ky = H / 1.75,
      child = age === 'child';
    const wsh = (f ? 0.87 : 1) * (child ? 0.78 : age === 'teen' ? 0.93 : 1),
      whp = (f ? 1.06 : 1) * (child ? 0.8 : age === 'teen' ? 0.94 : 1);
    const headR = HEAD_R * (child ? 0.9 : age === 'teen' ? 0.97 : 1) * (f ? 0.96 : 1),
      J = {};
    for (const n in J0H) {
      const [x, y, z] = J0H[n],
        wx = /^(sh|el|ha)/.test(n) ? wsh : /^(hi|kn|an|to)/.test(n) ? whp : 1;
      J[n] = [x * wx, y * ky, z * ky];
    }
    J.hd = [0, J.n1[1] + headR * 0.95, J.n1[2] + 0.005];
    if (age === 'senior') {
      J.hd[2] += 0.05;
      J.hd[1] -= 0.02;
      J.n1[2] += 0.03;
      J.n0[2] += 0.015;
      J.shL[2] += 0.02;
      J.shR[2] += 0.02;
    }
    // seated: the thighs rest on the seat (their middle a thigh's half thickness above it), eyes 0.77 m over the seat; toes reach for the floor when the seat is high for the legs (a child's hang).
    // On a low seat the knees come up; on a bar stool the thighs slope down and the feet rest on its ring
    if (sit) {
      const seat = sb.seat || 0.46,
        dy = J.hiL[1] - seat,
        thigh = J.hiL[1] - J.knL[1],
        shin = J.knL[1] - J.anL[1];
      for (const n of ['n0', 'n1', 'hd', 'shL', 'shR', 'ch', 'pv', 'elL', 'elR', 'haL', 'haR', 'hiL', 'hiR'])
        J[n] = [J[n][0], J[n][1] - dy + (/^(pv|hi)/.test(n) ? 0.06 : 0.03), J[n][2] - 0.04];
      for (const sd of ['L', 'R']) {
        const h = J['hi' + sd],
          hang = h[1] - 0.015 - shin - 0.09,
          dn = hang > 0.12 ? thigh * 0.3 : Math.max(-thigh * 0.85, 0.015 + Math.min(0, hang));
        J['kn' + sd] = [h[0], h[1] - dn, h[2] + Math.sqrt(thigh * thigh - dn * dn)];
        const n = J['kn' + sd],
          b = hang > 0.12 ? -0.24 : 0.03 / shin;
        J['an' + sd] = [h[0], n[1] - shin * Math.sqrt(1 - b * b), n[2] + shin * b];
        J['to' + sd] = [h[0], Math.max(0.035, J['an' + sd][1] - 0.09), J['an' + sd][2] + 0.17 * ky];
        J['ha' + sd] = [h[0] * 1.5, h[1] + (n[1] - h[1] + 0.015) * 0.62 + 0.1, h[2] + (n[2] - h[2]) * 0.62];
        J['el' + sd] = [J['sh' + sd][0] * 1.08, (J['sh' + sd][1] + J['ha' + sd][1]) / 2 - 0.02, J['ha' + sd][2] * 0.3];
      }
    }
    if (POSES[sb.pose] && POSES[sb.pose].legs) poseLimbs(J, POSES[sb.pose]);
    if (rig) rigLimbs(J, rig, sb.pose || 'stand');
    if (sb.pose === 'lie') for (const n in J) J[n] = [J[n][0], J[n][2] + 0.12, LIE_Z - J[n][1]];
    const half =
      sb.pose === 'lie'
        ? [0.24 * wsh, 0.95 * ky]
        : sb.pose === 'floor'
          ? [0.4 * ky, 0.34 * ky]
          : [
              0.21 * wsh,
              0.14 * ky +
                (sit
                  ? 0.2
                  : sb.pose === 'run' || sb.pose === 'walk' || sb.pose === 'squat'
                    ? 0.15
                    : sb.pose === 'kneel'
                      ? 0.14
                      : POSES[sb.pose] && POSES[sb.pose].car
                        ? 0.3
                        : 0),
            ];
    sk = {
      dog: false,
      f,
      age,
      child,
      J,
      wsh,
      whp,
      segs: SEGS.map(([a, b, w]) => [a, b, w * (child ? 0.82 : 1) * (f ? 0.93 : 1)]),
      headR,
      top: Math.max(...Object.values(J).map(v => v[1])) + headR * 1.15, // the highest of all: a raised hand counts
      crown: J.hd[1] + headR * 1.15, // the top of the head itself
      eye: J.hd[1] + 0.02,
      half,
    };
  }
  skelCache.set(key, sk);
  return sk;
}

// a rounded block: superellipse rings [height 0–1, half width, half depth, forward offset] closed at both ends, height −0.5 to 0.5
function blockGeo(name, rings) {
  gl.blocks = gl.blocks || {};
  if (gl.blocks[name]) return gl.blocks[name];
  const N = 36,
    p = 2.8,
    pos = [],
    idx = [],
    e = 2 / p,
    sg = v => Math.sign(v) * Math.pow(Math.abs(v), e);
  // Catmull-Rom between the given rings, so the sides curve evenly with no terraces
  const K = i => rings[Math.max(0, Math.min(rings.length - 1, i))],
    cr = (p0, p1, p2, p3, u) =>
      0.5 *
      (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u);
  const fine = [];
  for (let i = 0; i < rings.length - 1; i++)
    for (let j = 0; j < 6; j++) {
      const u = j / 6;
      fine.push(
        [0, 1, 2, 3].map(q =>
          q
            ? Math.max(0, cr(K(i - 1)[q], K(i)[q], K(i + 1)[q], K(i + 2)[q], u))
            : K(i)[0] + (K(i + 1)[0] - K(i)[0]) * u,
        ),
      );
    }
  fine.push(rings[rings.length - 1]);
  const last = fine[fine.length - 1];
  const all = [[fine[0][0], 0, 0, fine[0][3]], ...fine, [last[0], 0, 0, last[3]]];
  for (const [y, w, d, z] of all)
    for (let n = 0; n <= N; n++) {
      const a = (n / N) * Math.PI * 2;
      pos.push(sg(Math.sin(a)) * w, y - 0.5, sg(Math.cos(a)) * d + z);
    }
  for (let r = 0; r < all.length - 1; r++)
    for (let n = 0; n < N; n++) {
      const a = r * (N + 1) + n,
        b = a + N + 1;
      idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = g.attributes.normal,
    v = new THREE.Vector3(),
    w = new THREE.Vector3();
  for (let r = 0; r < all.length; r++) {
    const a = r * (N + 1),
      b = a + N;
    v.fromBufferAttribute(m, a).add(w.fromBufferAttribute(m, b)).normalize();
    m.setXYZ(a, v.x, v.y, v.z);
    m.setXYZ(b, v.x, v.y, v.z);
  } // no seam down the middle of the chest
  g.userData.shared = true;
  return (gl.blocks[name] = g);
}
function headEggGeo() {
  if (gl.egg) return gl.egg;
  const pts = [];
  for (let i = 0; i <= 32; i++) {
    const t = -Math.cos((i / 32) * Math.PI);
    pts.push(new THREE.Vector2(Math.max(1e-4, eggR(t)), t));
  }
  const g = new THREE.LatheGeometry(pts, 40);
  g.userData.shared = true;
  return (gl.egg = g);
}
function faceShape(expr) {
  const E = FACE_EYE,
    arc = (w, y0, bend, n = 12) =>
      Array.from({ length: n + 1 }, (_, i) => {
        const u = (i / n) * 2 - 1;
        return [y0 - bend * (1 - u * u), u * w];
      });
  const both = l => [l, l.map(([a, b]) => [a, -b])];
  switch (EXPRS[expr] ? expr : EXPR0) {
    case 'smile':
      return { eye: 0.012, lines: [arc(0.44, -0.2, 0.2, 16)] };
    case 'sad':
      return {
        eye: 0.012,
        lines: [
          arc(0.3, -0.46, -0.1),
          ...both([
            [E + 0.2, 0.5],
            [E + 0.27, 0.18],
          ]),
        ],
      };
    case 'wow':
      return {
        eye: 0.016,
        lines: [
          Array.from({ length: 17 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return [-0.4 + Math.sin(a) * 0.1, Math.cos(a) * 0.085];
          }),
        ],
      };
    case 'angry':
      return {
        eye: 0.012,
        lines: [
          arc(0.26, -0.42, -0.05),
          ...both([
            [E + 0.24, 0.52],
            [E + 0.15, 0.16],
          ]),
        ],
      };
    default:
      return { eye: 0.012, lines: [arc(0.26, -0.36, 0)] };
  }
}
// the face as meshes on an egg of radii rx, ry, rz: small flattened eyes and thin tubes, lifted off the surface
function faceGeo(expr, rx, ry, rz) {
  const key = [expr || EXPR0, rx, ry, rz].map(v => (typeof v === 'number' ? v.toFixed(4) : v)).join('/');
  gl.faces = gl.faces || {};
  if (gl.faces[key]) return gl.faces[key];
  const sh = faceShape(expr),
    on = ([la, lo], lift = 0.0022) => {
      const t = Math.sin(la),
        r = eggR(t),
        p = v3(rx * r * Math.sin(lo), ry * t, rz * r * Math.cos(lo));
      const n = v3(p.x / (rx * rx), p.y / (ry * ry), p.z / (rz * rz)).normalize();
      return { p: p.addScaledVector(n, lift), n };
    };
  const out = [],
    sc = rx / 0.08;
  for (const sd of [-1, 1]) {
    const { p, n } = on([FACE_EYE, sd * 0.36]),
      e = new THREE.SphereGeometry(1, 16, 12);
    e.scale(sh.eye * sc * 0.78, sh.eye * sc, 0.0035 * sc);
    e.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(v3(0, 0, 1), n));
    e.translate(p.x, p.y, p.z);
    e.userData.shared = true;
    out.push(e);
  }
  for (const l of sh.lines) {
    const tg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(l.map(q => on(q).p)), 32, 0.0032 * sc, 6, false);
    tg.userData.shared = true;
    out.push(tg);
    for (const q of [l[0], l[l.length - 1]]) {
      const c = on(q).p,
        s = new THREE.SphereGeometry(0.0032 * sc, 8, 6);
      s.translate(c.x, c.y, c.z);
      s.userData.shared = true;
      out.push(s);
    }
  }
  return (gl.faces[key] = out);
}
function glCharacter(s, k) {
  if (s[k].pose === 'lie' && castOf(k).who !== 'dog') {
    // built standing, then laid on its back: (x, y, z) → (x, z + 0.12, LIE_Z − y), as in skeleton()
    const sb = s[k],
      o = new THREE.Group(),
      inner = glCharacter({ ...s, [k]: { ...sb, pose: 'stand' } }, k);
    inner.rotation.x = -Math.PI / 2;
    inner.position.set(0, 0.12, LIE_Z);
    o.add(inner);
    return o;
  }
  const sb = s[k],
    c = castOf(k),
    sk = skelOf(k, sb),
    g = new THREE.Group(),
    Gs = gl.geo.sph,
    Y = v3(0, 1, 0); // where they stand and face is put on the group by glSync
  const mat = (rgb, rough = 0.8, extra) => {
    const key = 's' + rgb.map(v => v.toFixed(3)).join(',') + '/' + rough + (extra ? '/' + extra : '');
    let m = gl.charMats[key];
    if (!m) {
      m = new THREE.MeshStandardMaterial({ roughness: rough, metalness: 0 });
      m.color.setRGB(...rgb);
      m.userData.shared = true;
      gl.charMats[key] = m;
    }
    return m;
  };
  const P = n => (typeof n === 'string' ? v3(...sk.J[n]) : n.clone());
  let into = g;
  const put = o => {
    o.castShadow = o.receiveShadow = true;
    into.add(o);
    return o;
  };
  const sph = (p, sc, m, q) => {
    const o = new THREE.Mesh(Gs, m);
    o.position.copy(P(p));
    typeof sc === 'number' ? o.scale.setScalar(sc) : o.scale.set(...sc);
    if (q) o.quaternion.copy(q);
    return put(o);
  };
  const taperGeo = ratio => {
    const key = ratio.toFixed(2);
    let gg = gl.taper[key];
    if (!gg) {
      gg = new THREE.CylinderGeometry(+key, 1, 1, 20, 1, true);
      gg.userData.shared = true;
      gl.taper[key] = gg;
    }
    return gg;
  };
  const limb = (a, b, r0, r1, m, caps = 3) => {
    const A = P(a),
      B = P(b),
      d = B.clone().sub(A),
      l = d.length();
    if (l < 1e-4) return;
    const o = new THREE.Mesh(taperGeo(r1 / r0), m);
    o.position.copy(A).add(B).multiplyScalar(0.5);
    o.quaternion.setFromUnitVectors(Y, d.normalize());
    o.scale.set(r0, l, r0);
    put(o);
    if (caps & 1) sph(A, r0, m);
    if (caps & 2) sph(B, r1, m);
  };
  const along = (a, b, rx, rz, m, stretch = 1.05) => {
    const A = P(a),
      B = P(b),
      d = B.clone().sub(A),
      q = new THREE.Quaternion().setFromUnitVectors(Y, d.clone().normalize());
    return sph(A.clone().add(B).multiplyScalar(0.5), [rx, (d.length() / 2) * stretch, rz], m, q);
  };
  const off = (n, x, y, z) => P(n).add(v3(x, y, z));
  if (sk.dog) {
    const fur = FURS[c.outfit % FURS.length],
      m = mat(fur, 0.95),
      light = mat(
        fur.map(v => Math.min(0.95, v * 1.35 + 0.08)),
        0.95,
      ),
      dark = mat(
        fur.map(v => v * 0.55),
        0.95,
      ),
      S = sk.sc;
    along('ch', 'hp', 0.15 * S, 0.14 * S, m, 1.25);
    sph('ch', [0.14 * S, 0.15 * S, 0.14 * S], m);
    sph(off('ch', 0, -0.05 * S, 0.02 * S), [0.1 * S, 0.1 * S, 0.12 * S], light);
    limb('ch', 'nk', 0.075 * S, 0.06 * S, m, 0);
    sph('hd', [0.1 * S, 0.095 * S, 0.105 * S], m);
    limb('hd', 'sn', 0.06 * S, 0.042 * S, light, 2);
    sph(off('sn', 0, 0.012 * S, 0.035 * S), 0.022 * S, mat([0.02, 0.02, 0.02], 0.3));
    for (const sx of [-1, 1]) {
      sph(off('hd', sx * 0.045 * S, 0.03 * S, 0.085 * S), 0.016 * S, mat([0.02, 0.015, 0.01], 0.2));
      const ear = sph(off('hd', sx * 0.08 * S, 0.0, -0.005 * S), [0.028 * S, 0.075 * S, 0.05 * S], dark);
      ear.rotation.z = sx * 0.35;
    }
    for (const sd of ['L', 'R']) {
      limb('fl' + sd, 'fp' + sd, 0.045 * S, 0.034 * S, m, 0);
      sph(off('fp' + sd, 0, 0.0, 0.015 * S), [0.04 * S, 0.03 * S, 0.05 * S], light);
      limb('bl' + sd, 'bk' + sd, 0.062 * S, 0.045 * S, m, 1);
      limb('bk' + sd, 'bp' + sd, 0.045 * S, 0.034 * S, m, 0);
      sph(off('bp' + sd, 0, 0, 0.015 * S), [0.04 * S, 0.03 * S, 0.05 * S], light);
    }
    limb('t0', 't1', 0.032 * S, 0.014 * S, m, 2);
    const col = new THREE.Mesh(gl.geo.torus, mat(castRGB(k), 0.5)),
      nd = P('hd').sub(P('ch')).normalize();
    col.position.copy(P('nk').lerp(P('ch'), 0.2));
    col.quaternion.setFromUnitVectors(v3(0, 0, 1), nd);
    col.scale.setScalar(0.075 * S);
    put(col);
    return g;
  }
  // a wooden artist's mannequin in true human proportions: a chest block the shoulder balls sink into, a short waist, a pelvis
  // block, barrel limbs between ball joints, paddle hands and a short neck under an egg head with a drawn face (two dots and a
  // mouth), which shows where the figure looks and how it feels. One matte clay all over, so light and shade read on the whole
  // figure: head and hands about as bright as skin (exposure falls on them as it would on a person), the body a step darker so
  // the face reads first; the ball joints carry the cast member's colour. Body type from sex, age, height and build.
  const child = sk.child,
    f = sk.f,
    build = BUILDS[c.build] ? c.build : 'normal',
    bw = { slim: 0.88, normal: 1, fit: 1.04, muscle: 1.12, big: 1.2 }[build];
  const ws = sk.wsh * bw,
    wh = sk.whp * bw,
    dz = 0.5 + bw / 2,
    tint = castRGB(k);
  const satin = (rgb, rough, key = '') => {
    const id = 'mq' + key + rgb.map(v => v.toFixed(3)).join(',') + rough;
    let m = gl.charMats[id];
    if (!m) {
      m = new THREE.MeshStandardMaterial({ roughness: rough, metalness: 0 });
      m.color.setRGB(...rgb);
      m.userData.shared = true;
      gl.charMats[id] = m;
    }
    return m;
  };
  const clay = [0.46, 0.44, 0.415],
    skin = satin(clay, 0.6),
    shell = satin(
      clay.map(v => v * 0.62),
      0.6,
    ),
    joint = satin(
      tint.map(v => 0.03 + v * 0.8),
      0.45,
    ),
    ink = satin([0.018, 0.018, 0.02], 0.35, 'i');
  const L0 = P('n0').distanceTo(P('pv')),
    uc = P('n0').sub(P('pv')).normalize(),
    up = P('ch').sub(P('pv')).normalize();
  // a block along an axis, its right side towards the line from a to b; ring widths are metres for an average man
  const block = (name, rings, from, to, ax, a, b, sx) => {
    const A = P('pv').addScaledVector(ax, from * L0),
      B = P('pv').addScaledVector(ax, to * L0);
    const r = P(b).sub(P(a));
    r.addScaledVector(ax, -r.dot(ax));
    if (r.lengthSq() < 1e-6) r.set(1, 0, 0);
    r.normalize();
    const fw = new THREE.Vector3().crossVectors(r, ax),
      o = new THREE.Mesh(blockGeo(name, rings), shell);
    o.position.copy(A).add(B).multiplyScalar(0.5);
    o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(r, ax, fw));
    o.scale.set(sx, A.distanceTo(B), dz);
    return put(o);
  };
  // chest: widest across the shoulders, narrowing to the ribs; the shoulder balls sit half inside its top corners
  block(
    'chest',
    [
      [0, 0.075, 0.05, 0],
      [0.04, 0.118, 0.078, 0],
      [0.1, 0.13, 0.088, 0],
      [0.3, 0.145, 0.097, 0.004],
      [0.62, 0.172, 0.104, 0.01],
      [0.8, 0.186, 0.1, 0.006],
      [0.9, 0.176, 0.088, 0],
      [0.97, 0.13, 0.07, 0],
      [1, 0.07, 0.05, 0],
    ],
    0.5,
    1.17,
    uc,
    'shL',
    'shR',
    ws,
  );
  if (build === 'big')
    sph(
      P('pv')
        .addScaledVector(uc, 0.42 * L0)
        .add(v3(0, 0, 0.04)),
      [0.13 * ws, 0.1, 0.1],
      shell,
    );
  block(
    'waist',
    [
      [0, 0.088, 0.062, 0],
      [0.5, 0.084, 0.06, 0],
      [1, 0.088, 0.062, 0],
    ],
    0.12,
    0.6,
    uc,
    'hiL',
    'hiR',
    (ws + wh) / 2,
  );
  // pelvis: shaped like shorts, the legs leaving from under its sides
  block(
    'pelvis',
    [
      [0, 0.07, 0.05, 0],
      [0.07, 0.12, 0.08, 0],
      [0.22, 0.155, 0.095, 0],
      [0.5, 0.165, 0.1, 0],
      [0.8, 0.15, 0.094, 0],
      [0.93, 0.13, 0.085, 0],
      [1, 0.07, 0.05, 0],
    ],
    -0.43,
    0.2,
    up,
    'hiL',
    'hiR',
    wh,
  );
  // neck: short, from inside the chest top to under the jaw
  {
    const top = P('pv').addScaledVector(uc, 1.1 * L0);
    limb(top, P('hd').add(v3(0, -0.08, 0.004)), 0.045 * ws, 0.04 * ws, skin, 0);
  }
  for (const sd of ['L', 'R']) {
    // arms: barrel segments between ball joints, a paddle hand
    sph('sh' + sd, 0.052 * ws, joint);
    limb('sh' + sd, 'el' + sd, 0.042 * ws, 0.036 * ws, shell, 0);
    sph('el' + sd, 0.038 * ws, joint);
    limb('el' + sd, 'ha' + sd, 0.034 * ws, 0.026 * ws, shell, 0);
    sph('ha' + sd, 0.028 * ws, joint);
    {
      const H = P('ha' + sd),
        dir = H.clone()
          .sub(P('el' + sd))
          .normalize();
      sph(
        H.clone().addScaledVector(dir, 0.06),
        [0.034 * ws, 0.064, 0.016],
        skin,
        new THREE.Quaternion().setFromUnitVectors(Y, dir),
      );
    }
    // legs: thigh, knee, shin, ankle and a shoe-shaped foot
    sph('hi' + sd, 0.074 * wh, joint);
    limb('hi' + sd, 'kn' + sd, 0.072 * wh, 0.05 * wh, shell, 0);
    sph('kn' + sd, 0.052 * wh, joint);
    limb('kn' + sd, 'an' + sd, 0.048 * wh, 0.032 * wh, shell, 0);
    sph('an' + sd, 0.034 * wh, joint);
    along(P('an' + sd).add(v3(0, -0.04, -0.012)), P('to' + sd).add(v3(0, -0.014, 0)), 0.042 * wh, 0.028, shell, 1.22);
  }
  // the head: an egg a little wider at the crown, turned with the head rig, with the face on its front
  const hd = P('hd'),
    hg = new THREE.Group();
  hg.position.copy(hd);
  g.add(hg);
  into = hg;
  {
    const r = rigOf(sb);
    if (r) {
      hg.rotation.order = 'YXZ';
      hg.rotation.set(
        (-(r.hp || 0) + (r.lb || 0)) * DEG,
        ((r.hy || 0) + (r.tw || 0)) * DEG,
        ((r.hr || 0) - (r.sb || 0)) * DEG,
      );
    }
  }
  const hs = (child ? 0.97 : 1) * (f ? 0.95 : 1),
    RX = 0.08 * hs,
    RY = 0.116 * hs,
    RZ = 0.094 * hs,
    hc = (sk.eye - hd.y || 0.02) - RY * Math.sin(FACE_EYE);
  {
    const o = new THREE.Mesh(headEggGeo(), skin);
    o.scale.set(RX, RY, RZ);
    o.position.set(0, hc, 0);
    put(o);
  }
  {
    const fg = faceGeo(sb.expr, RX, RY, RZ);
    for (const m of fg) {
      const o = new THREE.Mesh(m, ink);
      o.position.set(0, hc, 0);
      put(o);
    }
  }
  return g;
}
