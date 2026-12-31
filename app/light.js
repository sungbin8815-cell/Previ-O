// Light: fixtures and what comes out of them, time of day, light on a point, and exposure set by one tap.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

function roomInfo() {
  const r = state.set && state.set.room;
  if (!r) return null;
  const side = Math.sqrt(r.py * PY);
  return { ...r, side, area: side * side, x0: -side / 2, x1: side / 2, z0: -side / 2, z1: side / 2 };
}
let bdCache = null;
function backdropItems(kind = 'street') {
  if (kind !== 'street') return bdCaches[kind] || (bdCaches[kind] = backdropExtra(kind));
  if (bdCache) return bdCache;
  const r = hashRnd('backdrop'),
    out = [];
  for (let i = 0; i < 18; i++) {
    const a = (i * 20 + r() * 8) * DEG,
      rad = BD_BLDG + r() * 7,
      w = 7 + r() * 5,
      d = 6 + r() * 4,
      h = 6 + Math.pow(r(), 1.6) * 16;
    out.push({
      k: 'bldg',
      x: Math.sin(a) * (rad + d / 2),
      z: Math.cos(a) * (rad + d / 2),
      w,
      d,
      h,
      yaw: a,
      tint: i % 4,
    });
  }
  for (let i = 0; i < 22; i++) {
    const a = ((i * 360) / 22 + r() * 9) * DEG,
      rad = BD_TREE + r() * 5;
    out.push({
      k: 'tree',
      x: Math.sin(a) * rad,
      z: Math.cos(a) * rad,
      h: 4 + r() * 3,
      cr: 1.3 + r() * 0.8,
      tint: i % 3,
    });
  }
  return (bdCache = out);
}
// the other backdrops: virtual scenery only (seeded, the same every time)
function backdropExtra(kind) {
  const r = hashRnd('backdrop-' + kind),
    out = [],
    ring = (n, r0, r1, f) => {
      for (let i = 0; i < n; i++) {
        const a = ((i * 360) / n + (r() * 300) / n) * DEG,
          rad = r0 + r() * (r1 - r0);
        f(Math.sin(a) * rad, Math.cos(a) * rad, a, i);
      }
    };
  const tree = (x, z, i) => out.push({ k: 'tree', x, z, h: 4 + r() * 3, cr: 1.3 + r() * 0.8, tint: i % 3 }),
    pine = (x, z, i) => out.push({ k: 'pine', x, z, h: 6 + r() * 6, tint: i % 3 });
  if (kind === 'city') {
    ring(16, 24, 30, (x, z, a, i) => {
      const w = 8 + r() * 6,
        d = 7 + r() * 4;
      out.push({
        k: 'bldg',
        x: x + (Math.sin(a) * d) / 2,
        z: z + (Math.cos(a) * d) / 2,
        w,
        d,
        h: 12 + r() * 22,
        yaw: a,
        tint: i % 4,
      });
    });
    ring(14, 44, 62, (x, z, a, i) =>
      out.push({
        k: 'bldg',
        x,
        z,
        w: 10 + r() * 8,
        d: 10 + r() * 6,
        h: 35 + Math.pow(r(), 1.4) * 55,
        yaw: a,
        tint: (i + 2) % 4,
      }),
    );
    ring(10, 11, 15, (x, z, a, i) => tree(x, z, i));
  } else if (kind === 'forest') {
    ring(26, 10, 16, (x, z, a, i) => (i % 3 ? pine : tree)(x, z, i));
    ring(34, 17, 28, (x, z, a, i) => (i % 2 ? pine : tree)(x, z, i));
    ring(30, 30, 46, (x, z, a, i) => pine(x, z, i));
    out.push({ k: 'land', rgb: [0.13, 0.2, 0.09] });
  } else if (kind === 'mountain') {
    ring(11, 95, 130, (x, z, a, i) =>
      out.push({ k: 'peak', x, z, h: 28 + r() * 34, rad: 38 + r() * 22, snow: r() > 0.35, tint: i % 3 }),
    );
    ring(8, 60, 80, (x, z, a, i) => out.push({ k: 'hill', x, z, h: 7 + r() * 8, rad: 22 + r() * 14, tint: i % 3 }));
    ring(26, 14, 44, (x, z, a, i) => pine(x, z, i));
    out.push({ k: 'land', rgb: [0.2, 0.26, 0.13] });
  } else if (kind === 'sea') {
    out.push({ k: 'sea', r0: 17 }, { k: 'land', rgb: [0.62, 0.56, 0.42] });
    ring(3, 150, 210, (x, z, a, i) => out.push({ k: 'hill', x, z, h: 8 + r() * 10, rad: 26 + r() * 20, tint: i % 3 }));
  } else if (kind === 'field') {
    out.push({ k: 'land', rgb: [0.27, 0.36, 0.14] });
    ring(12, 70, 110, (x, z, a, i) => out.push({ k: 'hill', x, z, h: 4 + r() * 7, rad: 30 + r() * 22, tint: i % 3 }));
    ring(9, 16, 55, (x, z, a, i) => tree(x, z, i));
  }
  return out;
}
// what of the scenery stands where something is built: no tree grows through a room or a car, no house stands in a set
function bdGone() {
  const L = backdropOn()
      ? backdropItems(bgOf()).filter(it => it.k === 'bldg' || it.k === 'tree' || it.k === 'pine')
      : [],
    out = new Set();
  if (!L.length) return out;
  for (const o of state.set.props) {
    const d = PROPS[o.type];
    if (!d || d.on || WALLED[o.type]) continue;
    const b = boxOf(o),
      a = (b.yaw || 0) * DEG,
      c = Math.cos(a),
      s = Math.sin(a),
      m = d.free || d.wall ? 1.5 : 0.3,
      r = Math.hypot(b.w, b.d) / 2;
    for (const it of L) {
      const x = it.x - b.x,
        z = it.z - b.z,
        house = it.k === 'bldg';
      if (Math.hypot(x, z) > r + (house ? Math.hypot(it.w, it.d) / 2 : m * 1.5) || out.has(it)) continue;
      if (
        house
          ? overlap(cornersOf(b), cornersOf({ x: it.x, z: it.z, w: it.w, d: it.d, yaw: it.yaw / DEG }))
          : Math.abs(x * c - z * s) < b.w / 2 + m && Math.abs(x * s + z * c) < b.d / 2 + m
      )
        out.add(it);
    }
  }
  return out;
}
// distance from the subject to the building line along the camera heading (the background the long lens squeezes)
function backdropDistance(s, sb) {
  if (!backdropOn()) return Infinity;
  const h = shotBasis(s).fh,
    b = sb.x * h.x + sb.z * h.z,
    R = BD_FAR[bgOf()],
    c = sb.x * sb.x + sb.z * sb.z - R * R;
  if (!isFinite(R)) return Infinity;
  return -b + Math.sqrt(Math.max(0, b * b - c));
}

function rgbMode(wb, hue, sat) {
  const t = hueLin(hue).map(v => 1 - sat + sat * v),
    c = wb.map((v, i) => v * t[i]),
    Y = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  return c.map(v => v / Math.max(Y, 0.3)); // luminance back to the white level, but never more than about 3× gain
}
// an RGB fixture's gel mode mixes the gel's colour itself, so like HSI it loses far less light than a real gel
function ledGel(wb, t) {
  const c = wb.map((v, i) => v * t[i]),
    Y = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  return c.map(v => v / Math.max(Y, 0.3));
}
// a grip frame as an oriented thin box (its face looks along pan/tilt), for shadow and silk tests
function gripBox(g) {
  const G = GRIPS[g.fx],
    t = (g.tilt || 0) * DEG,
    hy = (G.h / 2) * Math.abs(Math.cos(t)) + 0.01,
    hz = 0.02 + (G.h / 2) * Math.abs(Math.sin(t));
  return { id: g.id, kind: 'grip', cx: g.x, cy: g.y, cz: g.z, hx: G.w / 2, hy, hz, yaw: g.pan || 0 };
}
// the modifier on a light; older projects stored diff: none / diff / box
function modOf(l, fx = FIX(l.fx)) {
  const set = modsFor(fx);
  if (!set.length) return null;
  if (set.includes(l.mod)) return { id: l.mod, ...MODS[l.mod] };
  const old =
      { fresnel: { diff: 'fdiff', box: 'chimera' }, cob: { diff: 'dome', box: 'dome' }, panel: { box: 'pbox' } }[
        fixKind(fx.id)
      ] || {},
    id = old[l.diff] || set[0];
  return { id, ...MODS[id] };
}
// beam (full angle) and whether it can be adjusted, for this light with its modifier
function beamOf(l, fx = FIX(l.fx)) {
  const md = modOf(l, fx);
  if (fx.beam[0] >= 360 || (md && md.omni)) return { beam: 360 };
  const r = md && md.range ? md.range : (!md || md.spot) && fx.beam[0] < fx.beam[1] ? fx.beam : null;
  if (r)
    return {
      beam: clamp(l.beam ?? r[1], r[0], r[1]) + ((md && md.beamAdd) || 0),
      range: r,
      v: clamp(l.beam ?? r[1], r[0], r[1]),
    };
  return { beam: md && md.beam ? md.beam : fx.beam[1] };
}
// what leaves a light: its flux and its intensity on the axis, with the dimmer, the modifier and how tight it is focused
function lightOut(l, fx = FIX(l.fx), md = modOf(l, fx), bm = beamOf(l, fx), cut = 1) {
  const beam = bm.beam >= 360 ? 360 : clamp(bm.beam, 5, 170),
    max = bm.range ? bm.range[1] : fx.beam[1];
  const lm = fx.lm * (l.dim ?? 1) * cut * (md ? md.trans : 1) * focusEff((md && md.foc) || fx.foc, bm.v ?? max, max);
  if (md && md.keep) {
    const I0 = ENG.cdOfCone(lm, md.of || fx.beam[1]) * md.keep;
    return { I0, flux: I0 * ENG.srOfCone(beam) };
  }
  return { I0: ENG.cdOfCone(lm, beam), flux: lm };
}
// how bright a light made before schema 11 was, per unit of its dimmer: the output and modifier values of that time
function lightWas(l) {
  const fx = FIX(l.fx),
    md = modOf(l, fx),
    t = md ? ({ grid: 0.7, domegrid: 0.38, hyper: 0.95, fresatt: 0.7 }[md.id] ?? md.trans) : 1;
  return ENG.cdOfCone((LM_WAS[fx.id] ?? fx.lm) * t, beamOf(l, fx).beam);
}
// a black body at K kelvins as CIE X, Y, Z with Y = 1: Planck's law under the 1931 observer (Wyman, Sloan and Shirley's fits)
const bbMemo = new Map();
function bbXYZ(K) {
  let v = bbMemo.get(K);
  if (v) return v;
  const g = (l, m, a, b) => Math.exp(-0.5 * ((l - m) / (l < m ? a : b)) ** 2);
  let X = 0,
    Y = 0,
    Z = 0;
  for (let l = 380; l <= 780; l += 5) {
    const B = (l / 560) ** -5 / (Math.exp(1.4387769e7 / (l * K)) - 1);
    X += B * (1.056 * g(l, 599.8, 37.9, 31) + 0.362 * g(l, 442, 16, 26.7) - 0.065 * g(l, 501.1, 20.4, 26.2));
    Y += B * (0.821 * g(l, 568.8, 46.9, 40.5) + 0.286 * g(l, 530.9, 16.3, 31.1));
    Z += B * (1.217 * g(l, 437, 11.8, 36) + 0.681 * g(l, 459, 26, 13.8));
  }
  v = [X / Y, 1, Z / Y];
  if (bbMemo.size > 400) bbMemo.clear();
  bbMemo.set(K, v);
  return v;
}
const mat3 = (m, v) => [0, 3, 6].map(i => m[i] * v[0] + m[i + 1] * v[1] + m[i + 2] * v[2]);
// linear sRGB of X, Y, Z at a luminance of 1; what lies outside the screen's colours is cut off
const xyzRGB = v => {
  const c = mat3([3.2406, -1.5372, -0.4986, -0.9689, 1.8758, 0.0415, 0.0557, -0.204, 1.057], v).map(x =>
      Math.max(0, x),
    ),
    Y = lumRgb(c);
  return c.map(x => x / Y);
};
const kelvinRGB = K => xyzRGB(bbXYZ(K));
// how light of K kelvins looks to a camera balanced for WB: the Bradford adaptation, as cameras and raw converters do it
const BRAD = [0.8951, 0.2664, -0.1614, -0.7502, 1.7135, 0.0367, 0.0389, -0.0685, 1.0296],
  BRAD_I = [0.9869929, -0.1470543, 0.1599627, 0.4323053, 0.5183603, 0.0492912, -0.0085287, 0.0400428, 0.9684867];
function wbf(K, WB) {
  const a = mat3(BRAD, bbXYZ(K)),
    b = mat3(BRAD, bbXYZ(WB)),
    d = mat3(BRAD, [0.95047, 1, 1.08883]);
  return xyzRGB(
    mat3(
      BRAD_I,
      a.map((x, i) => (x / b[i]) * d[i]),
    ),
  );
}
// exposure from the reflected-light meter equation N²/t = L·S/K (K = 12.5): luminance Lmg renders as 18% grey
function expo(s) {
  const t = (s.shutter ?? 180) / 360 / fpsNow(),
    S = s.iso ?? 800,
    nd = Math.pow(2, -(s.nd ?? 0));
  const T = tNum(s.N);
  return { t, S, nd, Lmg: (12.5 * T * T) / (t * S), Eneed: (((Math.PI * 12.5) / 0.18) * T * T) / (t * S) / nd };
}
function falseColor(y) {
  // ARRI-style bands, approximate
  const st = Math.log2(Math.max(1e-7, y) / 0.18);
  if (st < -6) return '#6b2c91';
  if (st < -4.5) return '#2f5fd0';
  if (st > 5.3) return '#e53935';
  if (st > 4.5) return '#f2d33a';
  if (st > 0.7 && st < 1.5) return '#ec79b8';
  if (Math.abs(st) < 0.35) return '#3fae5a';
  const g = enc(tone(y));
  return `rgb(${g},${g},${g})`;
}
function sunPos(month, hour) {
  const n = dayOf(month),
    dec = 23.44 * Math.sin((2 * Math.PI * (284 + n)) / 365) * DEG,
    B = (2 * Math.PI * (n - 81)) / 364;
  const eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B),
    solar = hour + (4 * (LON - 135) + eot) / 60;
  const H = (solar - 12) * 15 * DEG,
    phi = LAT * DEG,
    el = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi)) + Math.PI; // from north, clockwise
  const c0 = (Math.sin(-0.833 * DEG) - Math.sin(phi) * Math.sin(dec)) / (Math.cos(phi) * Math.cos(dec)),
    H0 = Math.acos(clamp(c0, -1, 1)) / DEG / 15,
    noon = 12 - (4 * (LON - 135) + eot) / 60;
  return { el: el / DEG, az: (az / DEG + 360) % 360, rise: noon - H0, set: noon + H0, noon };
}
// daylight (IES Lighting Handbook): the sun behind the air it crosses (Kasten–Young air mass), the sky on level ground by the sun's height; twilight fades about tenfold every 2.4°
function sunEnv(sn) {
  const p = sunPos(sn.month, sn.hour),
    e = p.el,
    up = Math.sin(Math.max(0, e) * DEG),
    wx = sn.wx || 'clear',
    [A, B, C] = wx === 'overcast' ? [300, 21000, 1] : [800, 15500, 0.5];
  let dn = e > 0 ? 127500 * Math.exp(-0.21 / (up + 0.50572 * Math.pow(e + 6.07995, -1.6364))) : 0,
    sky = e > 0 ? A + B * Math.pow(up, C) : A * Math.pow(10, e / 2.4);
  if (wx === 'partly') {
    dn *= 0.5;
    sky *= 1.3;
  }
  if (wx === 'overcast') dn = 0;
  sky = Math.max(0.3, sky); // what the town sends up is left when the twilight has gone (sun about eight degrees down)
  const sunK = lerpK(
    [
      [0, 2200],
      [3, 2800],
      [8, 3600],
      [15, 4300],
      [25, 5000],
      [40, 5600],
    ],
    e,
  );
  const skyK =
    sn.wx === 'overcast'
      ? lerpK(
          [
            [-8, 10500],
            [0, 6800],
          ],
          e,
        )
      : e < 0
        ? lerpK(
            [
              [-8, 12000],
              [0, 9000],
            ],
            e,
          )
        : lerpK(
            [
              [0, 6500],
              [10, 7500],
              [30, 8000],
            ],
            e,
          );
  return {
    name: `햇빛 ${sn.month}월 ${hhmm(sn.hour)} · ${WEATHER[sn.wx || 'clear']}`,
    sky,
    sun: dn,
    K: skyK,
    sunK,
    wx: sn.wx || 'clear',
    az: (sn.north || 0) + p.az,
    el: e,
    pos: p,
  };
}
/* ---------- time of day: ONE field per project that sets the sun (height, direction, colour), the sky and the ambient light,
   and is the only thing the AI prompt's time line is written from ---------- */
// hour of each preset for a month, from that day's sunrise and sunset in Seoul
function todHour(tod, month) {
  const p = sunPos(month, 12);
  return {
    dawn: p.rise - 0.3,
    morning: p.rise + 2.5,
    noon: p.noon,
    afternoon: p.set - 3,
    golden: p.set - 0.6,
    blue: p.set + 0.45,
  }[tod];
}
// the preset a set is at: night / studio when there is no sun, otherwise the preset nearest its hour
function todOf(set = state.set) {
  const sn = set.sun;
  if (!sn || !sn.on)
    return set.env === 'night' || set.env === 'blue'
      ? 'night'
      : set.env === 'magic'
        ? 'golden'
        : set.env === 'shade' || set.env === 'overcast'
          ? 'afternoon'
          : 'studio';
  let best = 'noon',
    bd = 1e9;
  for (const k of ['dawn', 'morning', 'noon', 'afternoon', 'golden', 'blue']) {
    const d = Math.abs(todHour(k, sn.month) - sn.hour);
    if (d < bd) {
      bd = d;
      best = k;
    }
  }
  return best;
}
function skyOnly(set, tod) {
  const sn = set.sun || (set.sun = { on: false, month: 10, hour: 12, north: 0, wx: 'clear' });
  if (tod) setTod(set, tod);
  if (sn.on) {
    sn.on = false;
    set.env =
      tod === 'golden' || tod === 'dawn' || (!tod && sn.hour > 16.5) ? 'magic' : tod === 'blue' ? 'blue' : 'shade';
  }
  return set;
}
// a new scene outdoors has its sun; a room starts with the soft sky alone, for the sun through a window burns out what it falls on
function daylight(set, tod) {
  if (set.room) return skyOnly(set, tod);
  if (tod) setTod(set, tod);
  return set;
}
function setTod(set, tod) {
  const sn = set.sun || (set.sun = { on: true, month: 10, hour: 12, north: 0, wx: 'clear' });
  if (tod === 'night' || tod === 'studio') {
    sn.on = false;
    set.env = tod === 'night' ? 'night' : 'studio';
  }
  if (tod !== 'night' && tod !== 'studio') {
    sn.on = true;
    sn.hour = +clamp(todHour(tod, sn.month), 4, 21).toFixed(3);
  }
}
function lightCtx(s) {
  const set = state.set,
    rm = roomInfo(),
    WB = s.wb || 5600,
    env0 = envNow();
  const grips = shotLights(s).filter(isGrip),
    cuts = grips.filter(g => GRIPS[g.fx].kind !== 'flag').map(g => ({ b: gripBox(g), G: GRIPS[g.fx] })),
    solid = grips.filter(g => GRIPS[g.fx].kind === 'flag').map(gripBox);
  const lights = shotLights(s)
    .filter(l => !isGrip(l))
    .map(l => {
      const fx = FIX(l.fx),
        md = modOf(l, fx),
        df = { size: md ? md.size : 0 },
        bm = beamOf(l, fx),
        omni = bm.beam >= 360,
        P = { x: l.x, y: l.y, z: l.z };
      const beam = omni ? 360 : clamp(bm.beam, 5, 170);
      const D = l.track
        ? norm(sub3({ x: subjOf(s, l.track).x, y: headY(s, subjOf(s, l.track)) - 0.1, z: subjOf(s, l.track).z }, P))
        : dirFrom(l.pan || 0, l.tilt || 0);
      // silks and nets between the light and the subject it lights: a silk cuts about a stop and the source grows to the silk's size;
      // a net only cuts (single ½ stop, double 1 stop)
      const tgt = subjOf(s, l.track || 'A'),
        hit = cuts.filter(c => {
          const t = segBox(c.b, P, { x: tgt.x, y: headY(s, tgt), z: tgt.z });
          return t !== null && t > 0 && t < 1;
        });
      const sk = hit.find(c => c.G.kind === 'silk'),
        cut = hit.reduce((m, c) => m * (c.G.kind === 'silk' ? 0.5 : c.G.t), 1);
      // flux (lm) and luminous intensity (cd) on the beam axis: flux spread over the cone's solid angle
      const { flux, I0 } = lightOut(l, fx, md, bm, cut),
        fld = Math.min((beam / 2) * DEG * 1.35, SPOT_MAX),
        a = Math.min((beam / 2) * DEG, fld * 0.74);
      const size = Math.max(fx.size, df.size, sk ? sk.b.hx * 2 : 0),
        K = Array.isArray(fx.K) ? (l.K ?? 5600) : fx.K,
        samples = [];
      if (size > 0.25) {
        const ax = norm(cross(D, Math.abs(D.y) > 0.95 ? { x: 1, y: 0, z: 0 } : UP)),
          ay = cross(ax, D);
        for (let i = 0; i < 4; i++) {
          const t = (i / 4) * Math.PI * 2 + 0.4;
          samples.push(add(add(P, ax, Math.cos(t) * size * 0.35), ay, Math.sin(t) * size * 0.35));
        }
      } else samples.push(P);
      const wb = wbf(K, WB),
        gel = GELS[l.gel] && GELS[l.gel].t,
        cm = fx.rgb ? l.cmode || 'cct' : 'cct';
      const col =
        cm === 'rgb'
          ? rgbMode(wb, l.hue ?? 0, (l.sat ?? 100) / 100)
          : cm === 'gel' && gel
            ? ledGel(wb, gel)
            : !fx.rgb && gel
              ? wb.map((v, i) => v * gel[i])
              : wb;
      return {
        l,
        P,
        D,
        I0,
        a,
        fld,
        omni,
        flux,
        K,
        col,
        samples,
        size,
        cuts: hit.map(c => c.b.id),
        cut,
        inRoom: inRoom(P, rm),
      };
    });
  // the lamps, signs and screens among the pieces: the strongest light the scene like the fixtures do, all of them add to the bounce
  const ceil = rm
      ? [
          {
            id: 'ceil',
            kind: 'ceil',
            cx: 0,
            cz: 0,
            cy: rm.h + 0.06,
            hx: rm.side / 2 + 0.12,
            hy: 0.06,
            hz: rm.side / 2 + 0.12,
            yaw: 0,
          },
        ]
      : [],
    boxes = setBoxes().concat(figBoxes(s), ceil, solid),
    lamps = propLamps(s, rm, WB, boxes),
    every = lights.concat(lamps);
  let Eind = 0,
    indCol = [1, 1, 1],
    rho = 0,
    Atot = 0;
  if (rm) {
    const Aw = 4 * rm.side * rm.h,
      Af = rm.area;
    Atot = Aw + 2 * Af;
    rho =
      ((Aw / 4) * [0, 1, 2, 3].reduce((m, i) => m + rhoOf(roomFin(rm, i)), 0) + Af * rhoOf(roomFloor(rm)) + Af * 0.8) /
      Atot;
  }
  // daylight in a room comes only through its windows.
  // sun: a ray test where walls, window frames and the ceiling block it, so a sunlit patch falls through each opening.
  const wins = rm ? roomWindows(rm) : [],
    nWin = wins.length,
    envCol = wbf(env0.K, WB);
  const env = rm && !nWin ? { ...env0, sky: 0, sun: 0 } : env0;
  // the room's daylight factor on the whole: DF = T·Aw·θ / (A·(1 − ρ̄²))
  let DF = 0,
    Eday = 0;
  if (rm && nWin) {
    DF = (0.8 * wins.reduce((m, w) => m + 2 * w.half * (w.y1 - w.y0) * w.see, 0) * 65) / (Atot * (1 - rho * rho));
    Eday = (env0.sky * DF) / 100;
  }
  const sunDir = env.sun ? dirFrom(env0.az, env0.el) : null,
    sunCol = wbf(env0.sunK || env0.K, WB);
  const lean = skyLean({ env, sunDir });
  // under a ceiling: the sky, the sun and the lamps' bounce by the map in sky.js. Eind: the soft light on level ground where the person in focus stands
  const F = skyField(),
    sunBack = F && sunDir ? skySun(F, sunDir) : null,
    sf = s[afKey(s)] || s.A,
    ins = F && skyIns(F, { x: sf.x, y: footY(sf) + 1.2, z: sf.z });
  const kIn = skyWindows({ lean }, F),
    envIn = envCol.map((v, i) => v * kIn[i]),
    skyE3 = envIn.map(v => v * env.sky),
    ind =
      F &&
      skyIndirect(
        F,
        every,
        envCol.map(v => v * env.sky),
        skyE3,
        sunDir ? sunCol.map(v => v * env.sun) : [0, 0, 0],
        sunDir,
      );
  if (ins && ins.R) {
    const q = skyE(F.c, ins.i * 4, 0, 1, 0),
      b = skyIndE({ F, ind }, ins.i, UP),
      e = b.map((v, i) => v + q * skyE3[i]);
    Eind = lumRgb(e);
    if (Eind > 0) indCol = e.map(v => v / Eind);
  }
  // what a mirror in there shows on the whole (lux per channel): the light of the room, or of the covered space the person stands in
  const mir = F && ((ins && ins.R && ins) || skyIns(F, { x: s.cam.x, y: s.cam.y, z: s.cam.z })),
    inside = mir && mir.R; // or the camera, when nobody stands in one
  const refl = inside ? skyMean({ F, ind }, inside, skyE3) : null;
  return {
    WB,
    F,
    ind,
    ins,
    inside,
    refl,
    lean,
    envIn,
    sunBack,
    pane: sunBack ? sunBack.pane : 1,
    lights: lights.concat(lamps.filter(x => x.flux >= LAMP_FAINT).slice(0, lampMost())),
    grips,
    boxes,
    rm,
    env,
    envCol,
    sunCol,
    sunDir,
    Eind,
    indCol,
    rho,
    Atot,
    nWin,
    DF,
    Eday,
    X: expo(s),
    fc: false,
  };
}
function blocked(boxes, a, b, ex) {
  for (const bx of boxes) {
    if (bx.id === ex) continue;
    const t = segBox(bx, a, b);
    if (t !== null && t > 0.0005 && t < 0.999) return true;
  }
  return false;
}
// irradiance (lux per colour channel, white-balanced) at P with surface normal n: inverse-square + Lambert cosine + shadows
const SPOT_MAX = 1.4; // the widest half cone a lamp is drawn with (80°): past it its shadow map would be spread too thin to hold a shape
function irr(L, P, n, ex, skipL) {
  const out = [0, 0, 0],
    Po = add(P, n, 0.03);
  for (const li of L.lights) {
    if (skipL && li.l.id === skipL) continue;
    const dv = sub3(li.P, P),
      d2 = Math.max(0.09, dot(dv, dv)),
      d = Math.sqrt(d2),
      l = { x: dv.x / d, y: dv.y / d, z: dv.z / d },
      cosI = dot(n, l);
    if (cosI <= 0) continue;
    let fall = 1;
    if (!li.omni) {
      const c = -dot(l, li.D),
        lo = Math.cos(li.fld),
        hi = Math.cos(li.a);
      if (c <= lo) continue;
      if (c < hi) {
        const t = (c - lo) / (hi - lo);
        fall = t * t * (3 - 2 * t);
      }
    } // the cone's edge as the 3-D picture draws it
    let vis = 0;
    for (const sp of li.samples) if (!blocked(li.boxes || L.boxes, Po, sp, ex)) vis++;
    if (!vis) continue;
    const E = (((li.I0 * fall * cosI) / d2) * vis) / li.samples.length;
    for (let i = 0; i < 3; i++) out[i] += E * li.col[i];
  }
  const ev = L.env,
    q = skyAt(L, P, n);
  if (ev.sun && L.sunDir) {
    const c = dot(n, L.sunDir);
    if (c > 0 && !blocked(L.boxes, Po, add(P, L.sunDir, 80), ex)) {
      const E = ev.sun * c * (q && L.F.top[q.i] > P.y ? L.pane : 1);
      for (let i = 0; i < 3; i++) out[i] += E * L.sunCol[i];
    }
  }
  const cab = cabAt(P, n); // in a covered set of one's own; in a car
  if (ev.sky) {
    const under = q && L.F.top[q.i] > P.y,
      k = under ? null : skyFree(L, n),
      E = ev.sky * cab * (q ? q.k : 1),
      f = q ? 0.6 + 0.4 * n.y : 1;
    for (let i = 0; i < 3; i++) out[i] += under ? E * L.envIn[i] : (E * L.envCol[i] * k[i]) / f;
  }
  if (!q && ev.sun && L.sunDir) {
    const E = ev.sun * cab * SKY.ground * L.sunDir.y * (0.5 - 0.5 * n.y);
    for (let i = 0; i < 3; i++) out[i] += E * L.sunCol[i];
  } // what the sunlit ground hands back
  if (q && L.ind) {
    const e = skyIndE(L, q.i, n, P.y);
    for (let i = 0; i < 3; i++) out[i] += e[i] * cab;
  } // and what every surface of the set hands on, in its colour
  return out;
}
// irradiance → pixel: luminance L = E·ρ/π, scaled so the metered luminance lands on 18 % grey
function shadeCol(L, E, alb) {
  const X = L.X,
    lin = [0, 1, 2].map(i => (0.18 * ((E[i] * alb[i]) / Math.PI) * X.nd) / X.Lmg);
  if (L.fc) return falseColor(0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]);
  return `rgb(${enc(tone(lin[0]))},${enc(tone(lin[1]))},${enc(tone(lin[2]))})`;
}
// floor illuminance map (cached while nothing that affects light changes)
let cellCache = { key: '', cells: null };
function floorCells(L, s) {
  const key = JSON.stringify([
    state.set,
    shotLights(s),
    subjKeys(s).map(k => s[k]),
    s.wb,
    L.rm ? 1 : [Math.round(s.A.x), Math.round(s.A.z)],
  ]);
  if (cellCache.key === key) return cellCache.cells;
  const rm = L.rm;
  let x0, x1, z0, z1, cs;
  if (rm) {
    x0 = rm.x0;
    x1 = rm.x1;
    z0 = rm.z0;
    z1 = rm.z1;
    cs = clamp(rm.side / 14, 0.3, 0.6);
  } else {
    const R = 9,
      cx = Math.round(s.A.x),
      cz = Math.round(s.A.z);
    x0 = cx - R;
    x1 = cx + R;
    z0 = cz - R;
    z1 = cz + R;
    cs = 0.75;
  }
  const nx = Math.ceil((x1 - x0) / cs),
    nz = Math.ceil((z1 - z0) / cs),
    cells = [];
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < nz; j++) {
      const a = x0 + ((x1 - x0) * i) / nx,
        b = x0 + ((x1 - x0) * (i + 1)) / nx,
        c = z0 + ((z1 - z0) * j) / nz,
        d = z0 + ((z1 - z0) * (j + 1)) / nz;
      cells.push({ a, b, c, d, E: irr(L, { x: (a + b) / 2, y: 0, z: (c + d) / 2 }, UP, null) });
    }
  cellCache = { key, cells };
  return cells;
}
// a light is aimed at a person once, when it is set down (head height, a little below); after that it keeps that direction (no tracking)
function aimLight(l, s, k) {
  const sb = subjOf(s, k || afKey(s));
  if (!sb) return;
  const D = norm(sub3({ x: sb.x, y: headY(s, sb) - 0.1, z: sb.z }, { x: l.x, y: l.y, z: l.z }));
  l.pan = +(Math.atan2(D.x, D.z) / DEG).toFixed(1);
  l.tilt = +(Math.asin(clamp(D.y, -1, 1)) / DEG).toFixed(1);
  l.track = null;
}

/* ---------- one-tap exposure: ND first (keeps the stop), then the stop, then ISO ---------- */
// ND in 0.3 steps first, so the chosen stop stays; the iris trims what is left in thirds; ISO moves only when the two together cannot do it
// (a camera is never pushed above its set ISO while a filter is taking light away). Changes the shot in place
// how dark an outdoor shot is meant to be when only the sky lights the face: a night exterior is exposed two and a half stops under, the blue
// hour one. As lamps take over the face, the face comes back up to normal and the rest falls into the dark
const UNDER = { night: -2.5, blue: -1.2, dawn: -0.7 };
function darkAim(s) {
  const u = roomInfo() ? 0 : UNDER[todOf()];
  if (!u) return 0;
  const k = afKey(s),
    sb = s[k],
    L = lightCtx(s),
    P = { x: sb.x, y: headY(s, sb), z: sb.z },
    n = norm(sub3({ x: s.cam.x, y: s.cam.y, z: s.cam.z }, P));
  if (L.ins && L.ins.shut) return 0;
  const at = l => lux(irr(l, add(P, n, HEAD_R), n, 'fig' + k)),
    all = at(L);
  return u * (1 - clamp(at({ ...L, env: { ...L.env, sky: 0, sun: 0 } }) / Math.max(1e-6, all), 0, 1));
}
const aimOf = s => (evAim.get(s.id) || 0) + darkAim(s);
// the colour a camera is set to for a night outdoors: under city light a 5600 K picture goes yellow, at 3400 K the night reads blue and lamps stay warm
const NIGHT_WB = 3400;
function fitAll(fresh) {
  const nite = !roomInfo() && todOf() === 'night';
  state.shots.forEach(s => {
    const wb = nite && !indoors(s) ? NIGHT_WB : 0;
    if (wb && (s.wb || 5600) === 5600) s.wb = wb;
    else if (!wb && s.wb === NIGHT_WB) s.wb = 5600;
    if (fresh) {
      evAim.set(s.id, 0);
      s.iso = isoInfo().native[0] || 800;
    }
    fitExposure(s, aimOf(s));
  });
}
function fitExposure(s, aim = 0) {
  if (!isPro()) {
    const b0 = isoInfo().native[0] || 800,
      ov = faceLight(s).ev + (s.nd || 0) - aim;
    if (s.iso > b0 && ov > 0.7) s.iso = isoNear(Math.max(b0, s.iso / Math.pow(2, ov)));
  } // an ISO raised for the dark goes back down before any ND is put in
  const over = faceLight(s).ev + (s.nd || 0) - aim,
    st = stopsFor(s),
    all = Array.from({ length: (st.length - 1) * 3 + 1 }, (_, i) => nAtThird(st, i));
  const pick = r => {
      const want = s.N * Math.pow(2, r / 2);
      return all.reduce((b, x) => (Math.abs(Math.log(x / want)) < Math.abs(Math.log(b / want)) ? x : b), all[0]);
    },
    left = (nd, N) => over - nd - 2 * Math.log2(N / s.N);
  let nd = clamp(Math.round(over), 0, 7),
    N = pick(over - nd);
  if (left(nd, N) < -0.2 && nd > 0) N = pick(over - --nd);
  // in the dark: open to T2, then raise the ISO, and only then open the lens all the way
  const lo = Math.min(s.N, 2),
    iso0 = s.iso || 800;
  if (N < lo - 0.01) {
    N = all.reduce((b, x) => (Math.abs(x - lo) < Math.abs(b - lo) ? x : b), all[0]);
    const iso = isoNear(iso0 / Math.pow(2, left(nd, N))),
      rest = left(nd, N) + Math.log2(iso / iso0);
    if (rest < -0.4) N = pick(over - nd + Math.log2(iso / iso0));
    s.iso = iso;
    s.nd = nd;
    s.N = N;
    return;
  }
  const r = left(nd, N);
  s.nd = nd;
  s.N = N;
  if (Math.abs(r) > 0.4) s.iso = isoNear(iso0 / Math.pow(2, r));
}
function autoExpose(s = cur()) {
  fitExposure(s);
  changed(true);
  toast(`${stopTxt(s.N)} · ISO ${s.iso} · ND${(s.nd * 0.3).toFixed(1)}로 맞췄어요`);
}

// installed app: look for a new version on every launch and whenever the app comes back to the front; when one takes over, offer a reload
let swReg = null;
