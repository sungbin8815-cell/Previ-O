// What carries the camera: tripod, dolly, crane and the rest, how far each reaches and what stands in its way.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

function rigRange(r) {
  if (r.kind === 'jib' || r.kind === 'tele') {
    const L = r.kind === 'jib' ? r.arm * 0.75 : r.armMax,
      sn = Math.sin(ARM_MAX[r.kind]);
    return { min: Math.max(0.1, r.pivot - L * sn - HEAD_DROP), max: r.pivot + L * sn - HEAD_DROP, reach: L };
  }
  return { min: r.min, max: r.max, reach: 0 };
}
// does a footprint / arm fit the room and miss the furniture? returns '' or the reason
function fitCheck(base, rad, pts, topY) {
  const rm = roomInfo();
  if (rm) {
    if (base.x - rad < rm.x0 || base.x + rad > rm.x1 || base.z - rad < rm.z0 || base.z + rad > rm.z1)
      return '베이스가 벽에 걸려요';
    if (pts.some(p => p.x < rm.x0 + 0.05 || p.x > rm.x1 - 0.05 || p.z < rm.z0 + 0.05 || p.z > rm.z1 - 0.05))
      return '암이나 카운터웨이트가 벽에 걸려요';
  }
  const up = ceilOver(base.x, base.z);
  if (topY > up) return `천장 높이 부족 (필요 ${fmt(topY, 2)}m, 천장 ${fmt(up, 1)}m)`;
  // a rug, a floor piece or a painted crossing is something to stand on, not something in the way
  for (const b of setBoxes().filter(b => (b.kind === 'prop' || b.kind === 'flat') && b.cy + b.hy > 0.08)) {
    const p = toBox(b, { x: base.x, y: 0.5, z: base.z });
    if (b.cy - b.hy < 1.2 && Math.abs(p.x) < b.hx + rad && Math.abs(p.z) < b.hz + rad)
      return `베이스가 ${josa(b.name, '과', '와')} 겹쳐요`;
    if (
      pts.some(q => {
        const l = toBox(b, q);
        return Math.abs(l.x) < b.hx && Math.abs(l.z) < b.hz && Math.abs(l.y) < b.hy;
      })
    )
      return `암이 ${b.name}에 닿아요`;
  }
  return '';
}
function craneGeo(r, cr) {
  const a = cr.swing * DEG,
    ph = cr.boom * DEG,
    d = { x: Math.sin(a), z: Math.cos(a) },
    L = cr.len,
    back = r.kind === 'jib' ? r.arm * 0.25 + 0.4 : 1.6;
  const pivot = { x: cr.bx, y: r.pivot, z: cr.bz },
    at = (k, y) => ({
      x: cr.bx + d.x * k * Math.cos(ph),
      y: r.pivot + y * Math.sin(ph),
      z: cr.bz + d.z * k * Math.cos(ph),
    });
  return { base: { x: cr.bx, z: cr.bz }, pivot, tip: at(L, L), tail: at(-back, -back), L, phi: ph, off: 0, hand: true };
}
// the hand-set crane counts only while it still holds the camera: moving the camera any other way hands placement back to the automatic search
function craneLive(s, r) {
  const cr = s.crane;
  if (!cr || cr.rig !== r.id) return null;
  const g = craneGeo(r, cr);
  return Math.hypot(g.tip.x - s.cam.x, g.tip.y - HEAD_DROP - s.cam.y, g.tip.z - s.cam.z) < 0.02 ? g : null;
}
// the arm from a base that stays where it is to the camera (tip): a jib is a little longer or shorter than it is built when the path is not the arc its arm draws
function armGeo(r, base, tip) {
  const back = r.kind === 'jib' ? r.arm * 0.25 + 0.4 : 1.6,
    rh = Math.hypot(tip.x - base.x, tip.z - base.z) || 0.01,
    d = { x: (tip.x - base.x) / rh, z: (tip.z - base.z) / rh },
    phi = Math.atan2(tip.y - r.pivot, rh);
  return {
    base,
    pivot: { x: base.x, y: r.pivot, z: base.z },
    tip,
    tail: {
      x: base.x - d.x * back * Math.cos(phi),
      y: r.pivot - back * Math.sin(phi),
      z: base.z - d.z * back * Math.cos(phi),
    },
    L: Math.hypot(rh, tip.y - r.pivot),
    off: 0,
    phi,
  };
}
function rigEval(r, s, stand) {
  const rg = rigRange(r),
    c = s.cam,
    why = [],
    up = ceilOver(c.x, c.z),
    rm = roomInfo() || up < 1e6;
  if (c.y < rg.min - 0.005) why.push(`렌즈 높이 ${fmt(c.y, 2)}m가 최저 ${fmt(rg.min, 2)}m보다 낮아요`);
  if (c.y > rg.max + 0.005) why.push(`렌즈 높이 ${fmt(c.y, 2)}m가 최고 ${fmt(rg.max, 2)}m보다 높아요`);
  let geo = null;
  const live = (r.kind === 'jib' || r.kind === 'tele') && craneLive(s, r);
  if (live) {
    const f = fitCheck(
      live.base,
      r.foot / 2,
      [
        live.tail,
        live.tip,
        { x: (live.tip.x + live.pivot.x) / 2, y: (live.tip.y + live.pivot.y) / 2, z: (live.tip.z + live.pivot.z) / 2 },
      ],
      Math.max(live.tip.y, live.tail.y, r.pivot) + 0.15,
    );
    if (f) why.push(f);
    geo = live;
  } else if (stand && isCrane(r)) {
    const g = (geo = armGeo(r, stand, { x: c.x, y: c.y + HEAD_DROP, z: c.z })),
      [l0, l1] = r.kind === 'jib' ? [r.arm * 0.75 * 0.75, r.arm * 0.75 * 1.25] : craneLen(r);
    const f =
      g.L < l0 || g.L > l1 + 0.05 || Math.abs(g.phi) > ARM_MAX[r.kind] + 0.02
        ? '이 암으로는 한자리에서 시작과 끝을 다 잡을 수 없어요'
        : fitCheck(
            g.base,
            r.foot / 2,
            [
              g.tail,
              g.tip,
              { x: (g.tip.x + g.pivot.x) / 2, y: (g.tip.y + g.pivot.y) / 2, z: (g.tip.z + g.pivot.z) / 2 },
            ],
            Math.max(g.tip.y, g.tail.y, r.pivot) + 0.15,
          );
    if (f) why.push(f);
  } else if (r.kind === 'jib' || r.kind === 'tele') {
    const need = c.y + HEAD_DROP - r.pivot,
      smax = Math.sin(ARM_MAX[r.kind]);
    const L = r.kind === 'jib' ? r.arm * 0.75 : clamp(Math.abs(need) / smax + 0.05, r.armMin, r.armMax);
    const back = r.kind === 'jib' ? r.arm * 0.25 + 0.4 : 1.6,
      phi = Math.asin(clamp(need / L, -smax, smax)),
      rh = L * Math.cos(phi);
    const head = Math.atan2(shotBasis(s).fh.x, shotBasis(s).fh.z);
    let fail = '',
      first = null;
    // the arm normally reaches toward the action with the base behind the camera; try other swings if that spot is blocked
    for (const off of [0, 30, -30, 60, -60, 90, -90, 135, -135, 180]) {
      const a = head + off * DEG,
        d = { x: Math.sin(a), z: Math.cos(a) };
      const base = { x: c.x - d.x * rh, z: c.z - d.z * rh },
        pivot = { x: base.x, y: r.pivot, z: base.z };
      const tail = {
        x: base.x - d.x * back * Math.cos(phi),
        y: r.pivot - back * Math.sin(phi),
        z: base.z - d.z * back * Math.cos(phi),
      };
      const tip = { x: c.x, y: c.y + HEAD_DROP, z: c.z };
      const f = fitCheck(
        base,
        r.foot / 2,
        [tail, tip, { x: (tip.x + pivot.x) / 2, y: (tip.y + pivot.y) / 2, z: (tip.z + pivot.z) / 2 }],
        Math.max(tip.y, tail.y, r.pivot) + 0.15,
      );
      if (!f) {
        geo = { base, pivot, tail, tip, L, off, phi };
        break;
      }
      fail = fail || f;
      if (!off) first = { base, pivot, tail, tip, L, off, phi };
    }
    if (!geo) {
      why.push(fail);
      geo = first;
    } // still drawn where it would stand, in red
  } else if ((r.kind === 'arm' || r.kind === 'cable') && rm)
    why.push(r.kind === 'arm' ? '실내에서는 카메라카를 쓸 수 없어요' : '케이블캠은 야외에서만 설치할 수 있어요');
  else if (r.kind === 'tripod' || r.kind === 'dolly' || r.kind === 'slider' || r.kind === 'steadi') {
    const f = fitCheck({ x: c.x, z: c.z }, r.foot / 2, [], c.y + 0.3);
    if (f) why.push(f);
    geo = { base: { x: c.x, z: c.z } };
  } else if (r.kind === 'drone' && rm) why.push('실내라 일반 드론은 어렵고 소형 FPV만 가능해요');
  else if (c.y + 0.2 > up) why.push('천장에 닿아요');
  return { r, rg, ok: why.length === 0, why, geo };
}
// How the camera travels in a shot: metres along the floor and up or down between its two ends, whichever of them is being edited and however far it has played
function rigPath(s) {
  const b = s.whole || s,
    e = b.end;
  if (!e) return { b, v: null, track: 0, rise: 0 };
  return { b, v: shotAt(b, 1), track: wayOf(b), rise: Math.abs(e.cam.y - b.cam.y) };
}
const rigStand = (r, q) =>
  q.v && isCrane(r) && !craneLive(q.b, r) && (q.track > 0.05 || q.rise > 0.05)
    ? (rigEval(r, shotAt(q.b, 0.5)).geo || {}).base
    : null; // a crane stands in one place through the move: where it reaches the middle of the path
// what the support cannot do of the move
function rigStuck(r, q) {
  const out = [];
  if (!q.v || (q.track <= 0.05 && q.rise <= 0.05)) return out;
  if (r.kind === 'tripod') out.push('삼각대로는 찍는 동안 카메라를 옮길 수 없어요');
  if (r.kind === 'slider' && q.track > SLIDE_MAX + 0.02)
    out.push(`슬라이더는 ${SLIDE_MAX}m까지만 움직여요 (지금 ${fmt(q.track, 1)}m)`);
  if (r.kind === 'slider' && q.rise > 0.05) out.push('슬라이더로는 높이를 바꿀 수 없어요');
  return out;
}
// the support of a shot. Left to 자동, the move decides first (a camera that only turns stands on a head, one that travels rolls, one that climbs hangs from an arm), then the first that reaches both
// ends of the move and fits where it has to stand; when none fits (a camera set into a wall, say), the one a crew would bring for that height, with what is in its way
function autoRig(q) {
  if (play && play.orig === q.b && play.rig) return play.rig;
  const s = q.b,
    ids = (q.rise > 0.4 ? RISE_RIGS : q.track > 0.05 || q.rise > 0.05 ? ROLL_RIGS : AUTO_RIGS).map(RIG);
  const fits = r => {
      if (rigStuck(r, q).length) return false;
      const at = rigStand(r, q);
      return rigEval(r, s, at).ok && (!q.v || rigEval(r, q.v, at).ok);
    },
    tall = r => {
      const g = rigRange(r);
      return [s, q.v || s].every(v => v.cam.y >= g.min - 0.005 && v.cam.y <= g.max + 0.005);
    };
  const r = ids.find(fits) || ids.find(tall) || RIG('tc50');
  if (play && play.orig === q.b) play.rig = r;
  return r;
}
function shotRig(s) {
  const q = rigPath(s),
    r = !s.rig || s.rig === 'auto' ? autoRig(q) : RIG(s.rig),
    at = rigStand(r, q),
    ev = rigEval(r, s, at),
    add = w => {
      if (!ev.why.includes(w)) ev.why.push(w);
    };
  rigStuck(r, q).forEach(add);
  if (q.v && s === q.b)
    rigEval(r, q.v, at).why.forEach(w => {
      if (!ev.why.includes(w)) add((kf === 'end' && s === kfShot() ? '시작에서 ' : '끝에서 ') + w);
    });
  ev.ok = !ev.why.length;
  ev.q = q;
  return ev;
}
// the same words for it on every paper: a dolly that travels needs its track
const kitName = (s, ev = shotRig(s)) =>
  ev.r.name +
  (/^dollyc?$/.test(ev.r.id) && ev.q.track > 0.05 ? (s.move === 'arc' ? ' + 커브 트랙' : ' + 직선 트랙') : '');
// take the crane in hand where it stands now; the shot is pinned to this crane so the automatic choice can't swap it mid-move
function craneTake(s) {
  const ev = shotRig(s),
    r = ev.r;
  if (!isCrane(r)) return null;
  s.rig = r.id;
  if (craneLive(s, r)) return s.crane;
  const g = ev.geo;
  if (!g || !g.pivot) return null;
  s.crane = {
    rig: r.id,
    bx: +g.base.x.toFixed(3),
    bz: +g.base.z.toFixed(3),
    swing: Math.atan2(g.tip.x - g.pivot.x, g.tip.z - g.pivot.z) / DEG,
    boom: g.phi / DEG,
    len: g.L,
  };
  return s.crane;
}
// move the crane: swing and boom in degrees, len in metres; the camera rides on the tip and turns with the arm
function craneMove(s, ch) {
  const r = RIG(s.rig),
    cr = s.crane;
  if (!isCrane(r) || !cr) return;
  const [l0, l1] = craneLen(r),
    mx = ARM_MAX[r.kind] / DEG,
    sw0 = cr.swing;
  if (ch.swing !== undefined) cr.swing = wrap180(ch.swing);
  if (ch.boom !== undefined) cr.boom = clamp(ch.boom, -mx, mx);
  if (ch.len !== undefined) cr.len = clamp(ch.len, l0, l1);
  const g = craneGeo(r, cr);
  s.cam.x = +g.tip.x.toFixed(4);
  s.cam.y = +(g.tip.y - HEAD_DROP).toFixed(4);
  s.cam.z = +g.tip.z.toFixed(4);
  s.cam.pan = +wrap180(s.cam.pan + wrap180(cr.swing - sw0)).toFixed(2);
}
