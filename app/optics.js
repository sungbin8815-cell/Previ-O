// Optics: angle of view, depth of field, the focus ring, the cinematography engine (ENG) and where on a person the lens is focused.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- optics ---------- */
// image area used for the delivery aspect (desqueezed mm), cut from the sensor
function imageArea(sensor = SENSOR(), sq = state.squeeze || 1, asp = aspectV()) {
  let w = sensor.w,
    h = sensor.h;
  if (asp < 1) [w, h] = [h, w]; // vertical delivery = camera turned on its side
  const ew = w * sq,
    eh = h;
  return asp >= ew / eh ? { iw: ew, ih: ew / asp, w, h } : { iw: eh * asp, ih: eh, w, h };
}
function optics(s) {
  const S = SENSOR(),
    area = imageArea(),
    f = s.f,
    N = fNum(s.N);
  // the lens can't focus nearer than its minimum focus distance (measured from the sensor plane)
  const mod = kitMOD(KIT(), f),
    fdm = focusDist(s),
    smm = Math.max(fdm * 1000, mod * 1000, f * 1.05),
    tooClose = fdm < mod - 0.005;
  const v = state.breathing && breathOf(KIT()) === 'unit' ? (f * smm) / (smm - f) : f; // thin lens: 1/f = 1/s + 1/v
  const tanH = area.iw / 2 / v,
    tanV = area.ih / 2 / v;
  const diag = Math.hypot(S.w, S.h),
    coc = diag / 1500,
    crop = FF_DIAG / diag;
  const Hy = (f * f) / (N * coc) + f;
  const near = (smm * (Hy - f)) / (Hy + smm - 2 * f);
  const far = smm < Hy ? (smm * (Hy - f)) / (Hy - smm) : Infinity;
  // distortion: rectilinear r = v·tanθ·(1 + k·ρ²), ρ = tanθ / tan(half-diagonal); fisheye is equidistant r = v·θ
  const kt = KIT(),
    fish = !!kt.fish,
    dm = fish ? 'fisheye' : 'kit';
  const k = fish ? 0 : clamp(autoK(f * crop) * (KIT_DIST[kt.id] ?? 1) - (kt.sq > 1 ? 0.01 : 0), -0.25, 0.1);
  const tD = Math.hypot(area.iw, area.ih) / 2 / v;
  const { rc, slope, gN } = lensCurve(k);
  const R = th => (fish ? v * th : th >= Math.PI / 2 - 1e-4 ? 1e9 : v * tD * gN(Math.tan(th) / tD));
  const inv = r => {
    if (fish) return r / v;
    const t = r / v / tD;
    let p = t;
    for (let i = 0; i < 8; i++) {
      p -= (gN(p) - t) / slope(p);
      if (p < 0) p = 0;
    }
    return Math.atan(p * tD);
  };
  // a 180° fisheye: nothing beyond 90° off-axis reaches the sensor (outside the image circle)
  const thMax = fish ? 90 * DEG : Math.PI / 2,
    cov = r => Math.min(inv(r), thMax);
  const dirAt = (nx, ny) => {
    const X = (nx * area.iw) / 2,
      Y = (ny * area.ih) / 2,
      th = cov(Math.hypot(X, Y)),
      ph = Math.atan2(Y, X);
    return { x: Math.sin(th) * Math.cos(ph), y: Math.sin(th) * Math.sin(ph), z: Math.cos(th) };
  };
  return {
    ...area,
    f,
    N,
    v,
    tanH,
    tanV,
    hf: 2 * cov(area.iw / 2),
    vf: 2 * cov(area.ih / 2),
    df: 2 * cov(Math.hypot(area.iw, area.ih) / 2),
    crop,
    eq: f * crop,
    coc,
    fd: smm / 1000,
    want: fdm,
    mod,
    tooClose,
    smm,
    near: near / 1000,
    far: far / 1000,
    hyper: Hy / 1000,
    dm,
    fish,
    k,
    R,
    inv,
    dirAt,
    thMax,
    circle: fish ? v * thMax : Infinity,
  };
}
// the distortion curve in units of the half-diagonal: g(ρ) = ρ(1 + kρ²), straightened past where it would fold back
function lensCurve(k) {
  const rc = k < 0 ? Math.min(3, Math.sqrt(-1 / (3 * k)) * 0.97) : 3;
  const slope = p => (p <= rc ? 1 + 3 * k * p * p : Math.max(0.05, 1 + 3 * k * rc * rc));
  const gN = p => (p <= rc ? p * (1 + k * p * p) : rc * (1 + k * rc * rc) + (p - rc) * slope(rc));
  return { rc, slope, gN };
}
function autoK(eq) {
  const T = DIST_TABLE;
  if (eq <= T[0][0]) return T[0][1];
  for (let i = 1; i < T.length; i++)
    if (eq <= T[i][0]) {
      const t = Math.log(eq / T[i - 1][0]) / Math.log(T[i][0] / T[i - 1][0]);
      return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * t;
    }
  return T[T.length - 1][1];
}
// diameter of the blur disc on the sensor (mm) for something at depth d (m)
function blurMM(o, dm) {
  const d = dm * 1000;
  if (d <= 0) return 0;
  return (((o.f * o.f) / (o.N * (o.smm - o.f))) * Math.abs(d - o.smm)) / d;
}

// how blurred the background reads in the picture, from the computed depth of field (optics itself is untouched):
// the background inside the depth of field, or blurred by no more than two circles of confusion → deep;
// otherwise by its blur disc as a share of the image height (over 1.2 % shallow, over 3 % very shallow)
function dofClass(o, bgDepth) {
  if (!isFinite(o.far) ? bgDepth >= o.near : bgDepth <= o.far) return 'deep';
  const b = blurMM(o, bgDepth),
    r = b / o.ih;
  return b <= 2 * o.coc ? 'deep' : r > 0.03 ? 'very shallow' : r > 0.012 ? 'shallow' : 'moderate';
}
/* ---------- focus optics: pure functions, every length in millimetres unless the name says otherwise ----------
   Sources, kept apart from our own modelling choices:
   · Thin-lens / paraxial geometry (textbook): 1/f = 1/u + 1/v, m = −v/u, A = f/N, H = f²/(Nc) + f, Airy d = 2.44·λ·N, FOV = 2·atan(S/2f).
   · Blur-circle diameter, Herrmann et al., "Learning to Autofocus" (CVPR 2020) eq. 4: c = L·f/(1 − f/g) · |1/g − 1/Z|
     (L aperture diameter, g focus distance, Z object distance). Blur is linear in inverse distance (dioptres), and its
     absolute value is why blur alone cannot tell front-focus from back-focus (their §7.4) — dual-pixel disparity is signed.
   · Breathing, Goodsell, Blahnik & Rolland, Optics Express 30(11) 2022, eq. 1: B = (θ_finite − θ∞)/θ∞. Their "Simple" curve is a
     lens focused by moving the whole lens; ARRI/ZEISS Master Primes (two moving groups) "showed no breathing".
   · Seeing blur, Petrella, Labute, Langer & Kry, i-Perception 2017: viewers judge defocus as an angle on the screen (arcmin);
     sustained blur near 1 arcmin is noticeable (the dipper they cite sits near 1 arcmin in the fovea) and momentary blur needs
     more to be seen the shorter it lasts (their Fig. 4). Our duration curve below follows that trend; its constants are ours.
   Not modelled: real multi-group lens prescriptions, aberrations / spatially varying PSF, cat-eye vignetting, measured focus-scale cams. */
/* ---------- focus: optical sensitivity (dioptres) kept apart from the ring's mechanical sensitivity ----------
   Optical: D = 1/u (u in metres, ∞ → 0 D) and dD/du = −1/u². The same 0.1 m step changes D far more up close (0.5 m: 0.33 D,
   10 m: 0.001 D) — this is what the picture's sharpness responds to (blur is linear in |1/g − 1/Z|, Herrmann et al. eq. 4).
   Mechanical: how far the focus ring turns per distance. That is a property of each lens's focus mechanism and has to be measured
   or engraved (Lerner, Beal & Sisson, "Automatic Follow Focus", UCSD: objects at known distances, motor steps counted per lens;
   their curve needed two separate fits). So the ring is described per lens by calibration points [distance, ring angle]. */
// monotone cubic Hermite through (xs, ys) (Fritsch–Carlson): passes through every point, never overshoots between them
function pchip(xs, ys) {
  const n = xs.length,
    h = [],
    d = [],
    m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) {
    h[i] = xs[i + 1] - xs[i];
    d[i] = (ys[i + 1] - ys[i]) / h[i];
  }
  if (n === 2) {
    m[0] = m[1] = d[0];
  } else {
    m[0] = d[0];
    m[n - 1] = d[n - 2];
    for (let i = 1; i < n - 1; i++) {
      if (d[i - 1] * d[i] <= 0) {
        m[i] = 0;
        continue;
      }
      const w1 = 2 * h[i] + h[i - 1],
        w2 = h[i] + 2 * h[i - 1];
      m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
    }
    for (const e of [0, n - 1]) {
      const j = e ? n - 2 : 0;
      if (m[e] * d[j] <= 0) m[e] = 0;
      else if (Math.abs(m[e]) > 3 * Math.abs(d[j])) m[e] = 3 * d[j];
    }
  }
  return x => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const t = (x - xs[i]) / h[i],
      t2 = t * t,
      t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * ys[i] +
      (t3 - 2 * t2 + t) * h[i] * m[i] +
      (-2 * t3 + 3 * t2) * ys[i + 1] +
      (t3 - t2) * h[i] * m[i + 1]
    );
  };
}
/* a focus curve from calibration points [distance m (Infinity allowed), ring angle deg], in the lens's own angle convention.
   Inside, the ring position t runs from 0 at the far stop (∞ if calibrated, else the farthest point) to `throw` at the close stop,
   and the curve is interpolated in dioptres, where ∞ is just 0 and focus mechanisms are smooth. */
function focusCurve(points) {
  const P = points.map(([u, a]) => [DIOPT.of(u), a]).sort((x, y) => x[0] - y[0]),
    far = P[0][1],
    near = P[P.length - 1][1],
    sgn = near >= far ? 1 : -1;
  const xs = P.map(p => p[0]),
    ys = P.map(p => (p[1] - far) * sgn);
  for (let i = 1; i < ys.length; i++)
    if (!(ys[i] > ys[i - 1]) || !(xs[i] > xs[i - 1]))
      throw new Error('calibration must be monotonic: a nearer distance needs more ring turn');
  const tOf = pchip(xs, ys),
    Dmin = xs[0],
    Dmax = xs[xs.length - 1],
    thr = ys[ys.length - 1];
  // ring position → dioptres: the curve is monotonic, so bisection finds the one D for any t
  const DOf = t => {
    t = clamp(t, 0, thr);
    let lo = Dmin,
      hi = Dmax;
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if (tOf(mid) < t) lo = mid;
      else hi = mid;
    }
    return (lo + hi) / 2;
  };
  return { tOf, DOf, Dmin, Dmax, throw: thr, far, sgn, points };
}
/* the model used when a lens has no calibration of its own: a helicoid moves the optics linearly with ring angle, and to focus at u
   they must move by the thin-lens extension f²/(u − f); so the angle ∝ that extension, 0° at ∞ and the full throw at close focus.
   Real cine lenses use cams that spread the marks more evenly; those curves are not published. Sampled at even dioptre steps. */
function helicoidPoints(fMm, modM, throwDeg) {
  const pts = [[Infinity, 0]],
    eMax = RING.ext(fMm, modM * 1000),
    n = 24;
  for (let i = 1; i <= n; i++) {
    const u = i === n ? modM : 1 / (i / n / modM);
    pts.push([u, (throwDeg * RING.ext(fMm, u * 1000)) / eMax]);
  }
  return pts;
}
// calibrations entered by the user (measured on their own lens), kept on this device: key "kit:focal" → points
let LENS_CAL = {};
function lensFocus(k, f) {
  const key = `${k.id}:${f}`,
    cal = calPoints(key),
    spec = lensSpec(k, f),
    mod = k.id === 'free' ? Math.max(0.15, (f * 12.1) / 1000) : spec.mod;
  const ck = key + JSON.stringify(cal || '') + mod;
  if (_profCache.has(ck)) return _profCache.get(ck);
  const fbw = k.stop === 'f'; // photo lenses for mirrorless bodies focus by wire (an encoder ring) — most of them; the rest are mechanical
  let curve, cSrc;
  try {
    curve = cal && cal.length >= 2 ? focusCurve(cal) : null;
  } catch (e) {
    curve = null;
  }
  if (curve) cSrc = '직접 입력한 측정값';
  else {
    curve = focusCurve(helicoidPoints(f, mod, spec.throw));
    cSrc = '헬리코이드 모델 (실제 눈금 곡선 미공개)';
  }
  const near = curve.Dmax > 0 ? 1 / curve.Dmax : mod;
  const prof = {
    name: `${k.name} ${f}mm`,
    f,
    mod: near,
    inf: curve.Dmin === 0,
    throw: curve.throw,
    throwKnown: !!cal || spec.throwKnown,
    curve,
    cSrc,
    modSrc: spec.src,
    input: fbw ? 'fbw' : 'mech',
    fbw: fbw ? { ...FBW_MODEL, linear: false } : null,
    speed: fbw,
    breath: spec.breath,
    throwSrc: cal ? '측정값' : spec.throwKnown ? '제조사 · 판매처 표기' : '공개 수치 없음 · 기본값',
  };
  _profCache.set(ck, prof);
  return prof;
}
function basis(P, yawD, pitchD, rollD = 0) {
  const y = yawD * DEG,
    p = pitchD * DEG,
    cp = Math.cos(p);
  const f = { x: cp * Math.sin(y), y: Math.sin(p), z: cp * Math.cos(y) };
  let r = { x: Math.cos(y), y: 0, z: -Math.sin(y) },
    u = cross(f, r);
  if (rollD) {
    const a = rollD * DEG,
      ca = Math.cos(a),
      sa = Math.sin(a);
    const r2 = add({ x: r.x * ca, y: r.y * ca, z: r.z * ca }, u, sa);
    u = add({ x: u.x * ca, y: u.y * ca, z: u.z * ca }, r, -sa);
    r = r2;
  }
  return {
    P,
    f,
    r,
    u,
    yaw: yawD,
    pitch: pitchD,
    fh: { x: Math.sin(y), y: 0, z: Math.cos(y) },
    rh: { x: Math.cos(y), y: 0, z: -Math.sin(y) },
  };
}
function lookAngles(from, to) {
  const d = sub3(to, from);
  return { pan: Math.atan2(d.x, d.z) / DEG, tilt: Math.atan2(d.y, Math.hypot(d.x, d.z)) / DEG };
}
// AF follows its target (A, B, C, or "auto" = the subject nearest the frame centre); MF holds a set distance
function afKey(s) {
  const t = s.afT || 'auto';
  if (t !== 'auto' && (t === 'A' || (s[t] && s[t].on))) return t;
  const l = limbAt(s);
  if (l) return l.k; // no head in the picture: whose hand or foot it is of
  const B = shotBasis(s);
  let best = 'A',
    bd = 1e9;
  for (const k of subjKeys(s)) {
    const sb = s[k],
      d = sub3({ x: sb.x, y: headY(s, sb), z: sb.z }, B.P),
      z = dot(d, B.f);
    if (z <= 0.1) continue;
    const off = Math.hypot(dot(d, B.r), dot(d, B.u)) / z;
    if (off < bd) {
      bd = off;
      best = k;
    }
  }
  return best;
}
function focusDist(s) {
  if (s.focus === 'M') return s.fd;
  if (s.fdAt) return s.fdAt; // fdAt: between the two ends of a move (shotAt)
  const it = (s.afT || 'auto') === 'auto' && insertOf(s);
  if (it) return it.d;
  const l = limbAt(s);
  return l ? l.z : eyeDepth(s, afKey(s));
}
/* ---------- where on a person the lens is focused: the nearer eye of the face as it is drawn (glCharacter), sliding to the near side of the head as the face turns away;
   with no head in the picture, the hand, foot or part of the body in the middle of it ---------- */
const onBody = (sb, q, y = 0) => {
  const c = Math.cos(sb.face * DEG),
    n = Math.sin(sb.face * DEG);
  return { x: sb.x + c * q[0] + n * q[2], y: q[1] + y, z: sb.z - n * q[0] + c * q[2] };
};
// the two eyes (p) with the way each looks (n), the middle of the head (c) and its half depth (r), in the figure's own space
function eyesOf(k, sb) {
  const lie = sb.pose === 'lie' && castOf(k).who !== 'dog',
    o = lie ? { ...sb, pose: 'stand' } : sb,
    sk = skelOf(k, o);
  if (sk.eyes && !lie) return sk.eyes;
  const hd = sk.J.hd;
  let E;
  if (sk.dog)
    E = {
      c: hd,
      r: 0.1 * sk.sc,
      L: [-1, 1].map(x => ({
        p: [hd[0] + x * 0.045 * sk.sc, hd[1] + 0.03 * sk.sc, hd[2] + 0.1 * sk.sc],
        n: [x * 0.45, 0.2, 0.87],
      })),
    };
  else {
    const g = rigOf(o) || {},
      hs = (sk.child ? 0.97 : 1) * (sk.f ? 0.95 : 1),
      t = Math.sin(FACE_EYE),
      q = eggR(t),
      hc = 0.02 - 0.116 * hs * t,
      R = [
        [(g.hr || 0) - (g.sb || 0), 0, 1],
        [-(g.hp || 0) + (g.lb || 0), 1, 2],
        [(g.hy || 0) + (g.tw || 0), 2, 0],
      ]; // about z, then x, then y
    const turn = v => {
        v = v.slice();
        for (const [a, i, j] of R) {
          const c = Math.cos(a * DEG),
            n = Math.sin(a * DEG),
            x = v[i],
            y = v[j];
          v[i] = x * c - y * n;
          v[j] = x * n + y * c;
        }
        return v;
      },
      at = v => turn(v).map((x, i) => x + hd[i]);
    E = {
      c: at([0, hc, 0]),
      r: 0.087 * hs,
      L: [-1, 1].map(x => ({
        p: at([x * 0.08 * hs * q * Math.sin(0.36), hc + 0.116 * hs * t, 0.094 * hs * q * Math.cos(0.36)]),
        n: turn([x * 0.35, 0.12, 0.93]),
      })),
    };
  }
  if (lie) {
    const m = v => [v[0], v[2] + 0.12, LIE_Z - v[1]],
      d = v => [v[0], v[2], -v[1]];
    return { c: m(E.c), r: E.r, L: E.L.map(e => ({ p: m(e.p), n: d(e.n) })) };
  }
  return (sk.eyes = E);
}
function eyeDepth(s, k) {
  const sb = s[k],
    B = shotBasis(s),
    y = footY(sb),
    E = eyesOf(k, sb),
    z = p => dot(sub3(onBody(sb, p, y), B.P), B.f),
    head = z(E.c) - E.r;
  const [f, e] = E.L.map(e => {
      const v = sub3(B.P, onBody(sb, e.p, y));
      return [dot(onBody({ x: 0, z: 0, face: sb.face }, e.n), v) / Math.max(1e-6, Math.hypot(v.x, v.y, v.z)), e];
    }).sort((a, b) => b[0] - a[0])[0],
    w = clamp((f + 0.1) / 0.25, 0, 1),
    d = z(e.p) * w + head * (1 - w); // the eye that looks more this way
  return d > 0.05 ? d : depthTo(s, sb);
}
// half thicknesses of the parts between the joints; the hand goes on past the wrist
const LIMBS = [
  ['n0', 'n1', 0.045],
  ['ch', 'pv', 0.1],
  ['hiL', 'hiR', 0.095],
  ...['L', 'R'].flatMap(d => [
    ['sh' + d, 'el' + d, 0.04],
    ['el' + d, 'ha' + d, 0.031],
    ['ha' + d, 0, 0.024],
    ['hi' + d, 'kn' + d, 0.061],
    ['kn' + d, 'an' + d, 0.04],
    ['an' + d, 'to' + d, 0.034],
  ]),
];
// → { k: whose, p: the point, z: how far along the lens axis its near side is, off: how far from the middle (in half pictures) } or null
function limbAt(s) {
  if (s.whole || KIT().fish) return null; // a moment of a moving shot goes by its two ends (shotAt)
  const B = shotBasis(s),
    area = imageArea(),
    tH = area.iw / 2 / s.f,
    tV = area.ih / 2 / s.f,
    t = s.afT || 'auto',
    cam = p => {
      const d = sub3(p, B.P);
      return [dot(d, B.r), dot(d, B.u), dot(d, B.f)];
    };
  const who = subjKeys(s).filter(k => t === 'auto' || k === t || !subjKeys(s).includes(t));
  if (
    who.some(k => {
      const q = cam(headAt(s, k));
      return q[2] > 0.05 && Math.abs(q[0]) < q[2] * tH && Math.abs(q[1]) < q[2] * tV;
    })
  )
    return null;
  const L = [];
  for (const k of who) {
    const sb = s[k],
      sk = skeleton(k, sb),
      J = sk.J;
    for (const [a, b, r] of [
      ['hd', 'hd', sk.dog ? 0.1 * sk.sc : 0.09],
      ...(sk.dog ? sk.segs.map(([a, b, w]) => [a, b, w * 0.45]) : LIMBS),
    ]) {
      const A = J[a];
      let E = J[b];
      if (!E) {
        const e = J['el' + a[2]],
          l = Math.hypot(...A.map((v, i) => v - e[i])) || 1;
        E = A.map((v, i) => v + ((v - e[i]) / l) * 0.12);
      }
      const P = onBody(sb, A),
        Q = onBody(sb, E),
        p = cam(P),
        q = cam(Q),
        dx = q[0] - p[0],
        dy = q[1] - p[1],
        m = dx * dx + dy * dy,
        u = m > 1e-5 ? clamp(-(p[0] * dx + p[1] * dy) / m, 0, 1) : p[2] < q[2] ? 0 : 1,
        x = p[0] + dx * u,
        y = p[1] + dy * u,
        z = p[2] + (q[2] - p[2]) * u,
        h = Math.hypot(x, y);
      if (z < 0.1) continue;
      const off = h < r ? 0 : Math.hypot(x / z / tH, y / z / tV) * (1 - r / h);
      if (off < 0.6)
        L.push({
          k,
          off,
          head: a === 'hd',
          z: z - Math.sqrt(Math.max(0, r * r - h * h)),
          p: { x: P.x + (Q.x - P.x) * u, y: P.y + (Q.y - P.y) * u, z: P.z + (Q.z - P.z) * u },
        });
    }
  }
  L.sort((a, b) => a.off - b.off || a.z - b.z);
  const l =
    L.find(
      l =>
        !state.set.props.some(
          w =>
            PROPS[w.type] &&
            Math.hypot(w.x - B.P.x, w.z - B.P.z) < l.z + 4 &&
            pieceBoxes(w).some(b => {
              const t = segBox(b, B.P, l.p);
              return t !== null && t > 0 && t < 1 - 0.12 / Math.max(0.2, l.z);
            }),
        ),
    ) || null;
  if (l && l.head) return null;
  return l;
}
/* ---------- a shot of a thing (인서트): nobody's head is in the picture and it is aimed at a thing. With the focus set by hand on the thing, a head the lens leaves soft
   does not count. Walls, floors and drawn shapes are the place, not a thing; so is what the picture shows from afar, and a body standing before the thing makes it a shot of the person.
   → { o: the piece, b: its box, m: the point of it the picture is aimed at, z: how far along the lens axis that is, d: where the lens is focused on it, close } or null ---------- */
const INSERT = { mid: 0.6, least: 0.1, high: 3, close: 1.2 },
  NOT_THING = new Set(['rug', 'curtain', 'dollytrack']); // it lies this near the middle (in half pictures) · it takes this share of the picture or more · the picture is at most this high (m) at the thing, and a close-up of it below that
const boxAt = b => ({ cx: b.x, cy: b.y + b.h / 2, cz: b.z, hx: b.w / 2, hy: b.h / 2, hz: b.d / 2, yaw: b.yaw });
function insertOf(s) {
  if (s.ins !== undefined) return s.ins;
  if (KIT().fish) return null; // ins: a moment of a moving shot is what the nearer of its two ends is (shotAt)
  const B = shotBasis(s),
    P = B.P,
    area = imageArea(),
    tH = area.iw / 2 / s.f,
    tV = area.ih / 2 / s.f,
    hand = s.focus === 'M' ? optics(s) : null,
    L = [],
    share = (a, b) => Math.max(0, Math.min(b, 1) - Math.max(a, -1)) / Math.max(1e-6, b - a);
  let soft = false;
  const at = q => {
    const d = sub3(q, P),
      z = dot(d, B.f),
      n = Math.max(1e-6, Math.abs(z));
    return { x: dot(d, B.r) / n / tH, y: dot(d, B.u) / n / tV, z };
  };
  for (const k of subjKeys(s)) {
    const q = at(headAt(s, k));
    if (q.z < 0.05 || Math.abs(q.x) > 1 || Math.abs(q.y) > 1) continue;
    if (!hand || (q.z + 0.02 > hand.near && Math.min(q.z, eyeDepth(s, k)) - 0.02 < hand.far)) return null;
    soft = true;
  }
  for (const o of state.set.props) {
    const c = PROPS[o.type];
    if (!c || c.free || c.wall || c.flat || NOT_THING.has(o.type)) continue;
    const far = (o.x - P.x) * B.f.x + (yOf(o) - P.y) * B.f.y + (o.z - P.z) * B.f.z;
    if (far < -4 || (far - 4) * 2 * tV > INSERT.high) continue; // nowhere near: not worth measuring
    const b = boxOf(o),
      x = boxAt(b),
      e0 = toBox(x, P);
    if (Math.abs(e0.x) < x.hx && Math.abs(e0.y) < x.hy && Math.abs(e0.z) < x.hz) continue; // the camera is inside it (a car, under a tree)
    let x0 = 1e9,
      x1 = -1e9,
      y0 = 1e9,
      y1 = -1e9;
    for (let i = 0; i < 8; i++) {
      const e = at(fromBox(x, { x: i & 1 ? x.hx : -x.hx, y: i & 2 ? x.hy : -x.hy, z: i & 4 ? x.hz : -x.hz }));
      if (e.z < 0.05) continue;
      x0 = Math.min(x0, e.x);
      x1 = Math.max(x1, e.x);
      y0 = Math.min(y0, e.y);
      y1 = Math.max(y1, e.y);
    }
    if (Math.max(x1 - x0, y1 - y0) / 2 < INSERT.least) continue;
    // aimed at: the middle of its longest side (a lamp post by its pole, a bench by its seat), a table by its top. What only reaches into the middle with an edge or a branch is in the way
    const tall = x.hy > Math.max(x.hx, x.hz),
      wide = !tall && x.hx >= x.hz;
    let mid = 9,
      m = null,
      z = 0;
    for (let i = -4; i <= 4; i++) {
      const t = i / 4.5,
        w = fromBox(x, {
          x: wide ? t * x.hx : 0,
          y: tall ? t * x.hy : TABLES.has(o.type) ? x.hy : 0,
          z: tall || wide ? 0 : t * x.hz,
        }),
        e = at(w),
        r = Math.hypot(e.x, e.y);
      if (e.z > 0.05 && r < mid) {
        mid = r;
        m = w;
        z = e.z;
      }
    }
    if (
      mid > INSERT.mid &&
      WHEELS.has(o.type) &&
      x0 < -INSERT.mid &&
      x1 > INSERT.mid &&
      y0 < -INSERT.mid &&
      y1 > INSERT.mid
    ) {
      const t = segBox(x, P, fromBox(x, { x: 0, y: 0, z: 0 })),
        c = at(fromBox(x, { x: 0, y: 0, z: 0 }));
      if (c.z > 0.1 && t) {
        mid = INSERT.mid;
        z = c.z * t;
        m = add(P, B.f, z);
      }
    } // a car fills the picture: a detail of it
    if (soft ? mid < 0.95 && z + b.d / 2 > hand.near && z - b.d / 2 < hand.far : mid <= INSERT.mid)
      L.push({ o, b, m, z, mid, cut: 1 - share(x0, x1) * share(y0, y1) });
  } // before a soft face the focus says which one it is, wherever it lies
  if (!L.length) return null;
  // of several: the one nearest the middle, but whole rather than cut by the edge of the picture, before what lies behind it, and in the focus set by hand (a cup on a table and the plant in the corner behind it: the cup)
  const near = Math.min(...L.map(e => e.z)),
    rank = e =>
      e.mid +
      0.35 * e.cut +
      Math.min(0.6, 0.3 * Math.log2(e.z / near)) +
      (hand && (e.z + e.b.d / 2 < hand.near || e.z - e.b.d / 2 > hand.far) ? 0.5 : 0);
  const it = L.sort((a, b) => rank(a) - rank(b))[0],
    q = L.find(e => e !== it && standsOn(e.b, it.b, e.o, it.o)) || it,
    high = 2 * q.z * tV; // a table with a cup on it near the middle: the cup
  if (high > INSERT.high) return null;
  const lb = (q.mid > 0.12 || q.cut > 0.3) && limbAt(s);
  if (lb && !lb.off && lb.z < q.z + 0.1) return null; // aimed at a hand or a foot, with the thing beside or under it
  const l = Math.hypot(q.m.x - P.x, q.m.z - P.z) || 1e-6,
    ux = (q.m.x - P.x) / l,
    uz = (q.m.z - P.z) / l,
    A = headAt(s, afKey(s)),
    hit = (w, e) =>
      pieceBoxes(w).some(b => {
        const t = segBox(b, P, e);
        return t !== null && t < 0.98;
      }) || shutHole(w, [P, e]);
  if (
    subjKeys(s).some(k => {
      const dx = s[k].x - P.x,
        dz = s[k].z - P.z,
        t = dx * ux + dz * uz,
        y = P.y + ((q.m.y - P.y) * t) / l;
      return (
        t > 0.1 &&
        t < l - 0.1 &&
        Math.hypot(dx - ux * t, dz - uz * t) < 0.2 &&
        y > footY(s[k]) &&
        y < skeleton(k, s[k]).top
      );
    })
  )
    return null; // a body stands before it
  if (
    state.set.props.some(
      w => PROPS[w.type] && PROPS[w.type].wall && !(s.walls || {})[w.id] && hit(w, q.m) && !hit(w, A),
    )
  )
    return null; // a wall does (one that hides the person too is taken out of the picture: wildFree)
  const front = q.z * (segBox(boxAt(q.b), P, q.m) ?? 0);
  return { ...q, d: +(q.z - front <= 0.35 ? q.z : front + 0.15).toFixed(3), close: high <= INSERT.close }; // focused on its middle; on a deep thing (a sofa, a car) just behind its front
}
const headAt = (s, k) => {
  const sb = s[k],
    sk = skeleton(k, sb),
    h = sk.J.hd,
    c = Math.cos(sb.face * DEG),
    n = Math.sin(sb.face * DEG);
  return { x: sb.x + c * h[0] + n * h[2], y: sk.eye, z: sb.z - n * h[0] + c * h[2] };
};
// does the box a stand on, in or against the box b (o, q: their pieces)
const standsOn = (a, b, o, q) => {
  if (o.of) return o.of === q.id;
  if (a.y < b.y + 0.05 || a.y > b.y + b.h + 0.02) return false;
  const c = Math.cos(b.yaw * DEG),
    n = Math.sin(b.yaw * DEG),
    dx = a.x - b.x,
    dz = a.z - b.z;
  return Math.abs(dx * c - dz * n) < b.w / 2 + 0.02 && Math.abs(dx * n + dz * c) < b.d / 2 + 0.02;
};
// the thing of an insert in words, with what it stands on: 카페 테이블 위 찻잔 세트 / a tea set on a café table
const thingName = it => PROPS[it.o.type].name,
  thingThe = (it, ko) => (ko ? thingName(it) : (propWord(it.o, false) || 'the object').replace(/^(an?|some) /, 'the '));
// what the picture is of: the thing of an insert, or the person the focus would take. p: where it stands · z: how far along the lens axis · name
const filmed = s => {
  const it = insertOf(s),
    k = afKey(s),
    sb = s[k];
  return it
    ? { p: { ...sb, x: it.m.x, z: it.m.z }, z: it.z, name: thingName(it) }
    : { p: sb, z: depthTo(s, sb), name: castName(k) };
};
// what the lens is focused on, by name: the thing the picture is of, or a person. rackOf: the two names when a move takes the focus from the one to the other (by hand it stays where it was set)
const focusName = (s, who = castName, what = thingName) => {
  const it = (s.afT || 'auto') === 'auto' && insertOf(s);
  return it ? what(it) : who(afKey(s));
};
function rackOf(s, who, what) {
  if (!s.end || s.focus === 'M') return null;
  const z = endView(s),
    a = focusName(s, who, what),
    b = focusName(z, who, what);
  return a !== b && (s.end.afT !== s.afT || insertOf(s) || insertOf(z)) ? [a, b] : null;
}
function thingWords(it, ko) {
  const w = propWord(it.o, ko) || (ko ? '물건' : 'an object'),
    on = state.set.props.find(
      q => q !== it.o && PROPS[q.type] && !PROPS[q.type].flat && yOf(it.o) > 0.05 && standsOn(it.b, boxOf(q), it.o, q),
    ),
    n = on && propWord(on, ko);
  if (/^w[0-3]$/.test(it.o.of || '') || (on && PROPS[on.type].wall)) return ko ? `벽의 ${w}` : `${w} on the wall`;
  if (!n || on.type === 'ceil') return w;
  const top = boxOf(on),
    up = it.b.y > top.y + top.h - 0.1;
  return ko ? `${n} ${up ? '위' : '안'} ${w}` : `${w} ${up ? 'on' : 'in'} ${n}`;
}
function depthTo(s, sub) {
  const B = shotBasis(s);
  const d = dot(sub3({ x: sub.x, y: headY(s, sub), z: sub.z }, B.P), B.f);
  return d > 0.05 ? d : s.fd;
}
function monitorView(s, W, H) {
  const o = optics(s),
    B = shotBasis(s),
    sc = W / o.iw,
    curved = o.fish || Math.abs(o.k) > 1e-4;
  const proj = q => {
    const hx = Math.hypot(q.x, q.y);
    if (hx < 1e-9) return { x: W / 2, y: H / 2 };
    const m = (o.R(Math.atan2(hx, q.z)) / hx) * sc;
    return { x: W / 2 + q.x * m, y: H / 2 - q.y * m };
  };
  // world-space height of the ray through a pixel; < 0 means it hits the ground
  const rayY = (px, py) => {
    const X = (px - W / 2) / sc,
      Y = -(py - H / 2) / sc,
      th = o.inv(Math.hypot(X, Y)),
      ph = Math.atan2(Y, X);
    return B.r.y * Math.sin(th) * Math.cos(ph) + B.u.y * Math.sin(th) * Math.sin(ph) + B.f.y * Math.cos(th);
  };
  return Object.assign(B, { tanH: o.tanH, fp: W / 2 / o.tanH, o, proj: curved ? proj : null, rayY, curved });
}
