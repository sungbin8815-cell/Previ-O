// The picture drawn without WebGL, and the lines drawn over the monitor (guides, move arrows).
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

function renderScene(ctx, W, H, V, s, opt = {}) {
  const fp = V.fp,
    ow = Math.max(0.8, W / 460);
  const toC = p => {
    const dx = p.x - V.P.x,
      dy = p.y - V.P.y,
      dz = p.z - V.P.z;
    return {
      x: dx * V.r.x + dy * V.r.y + dz * V.r.z,
      y: dx * V.u.x + dy * V.u.y + dz * V.u.z,
      z: dx * V.f.x + dy * V.f.y + dz * V.f.z,
    };
  };
  const scr = V.proj || (q => ({ x: W / 2 + (q.x / q.z) * fp, y: H / 2 - (q.y / q.z) * fp }));
  const lerp3 = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t });
  const poly = (pts, fill, stroke, lw) => {
    const path = V.curved
      ? pts.flatMap((a, i) => {
          const b = pts[(i + 1) % pts.length];
          return Array.from({ length: 10 }, (_, j) => lerp3(a, b, j / 10));
        })
      : pts;
    const sp = path.map(scr);
    ctx.beginPath();
    sp.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
  };
  const L = opt.L,
    rmV = L && L.rm && inRoom(V.P, L.rm);
  let skyCol = C.sky,
    groundCol = C.ground;
  if (L) {
    const ev = L.env,
      eSky = ev.sky + (ev.sun && L.sunDir ? ev.sun * Math.max(0, L.sunDir.y) : 0);
    skyCol = rmV
      ? shadeCol(
          L,
          irr(L, { x: (L.rm.x0 + L.rm.x1) / 2, y: L.rm.h - 0.02, z: 0 }, { x: 0, y: -1, z: 0 }, null),
          [0.8, 0.8, 0.8],
        ) // ceiling
      : shadeCol(
          L,
          L.envCol.map(c => ev.sky * c),
          [1, 1, 1],
        );
    groundCol = shadeCol(
      L,
      L.envCol.map(c => eSky * c),
      FLOOR_ALB.out,
    );
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, W, H);
  ctx.clip();
  ctx.fillStyle = skyCol;
  ctx.fillRect(0, 0, W, H);
  // ground below horizon
  const BIG = 1e5;
  let h1, dx, dy;
  if (V.curved) {
    // distorted lens: scan columns for where rays cross the ground plane
    ctx.fillStyle = groundCol;
    const stp = Math.max(2, W / 180),
      n = 18;
    for (let x = 0; x < W; x += stp) {
      const cx = x + stp / 2;
      let py = 0,
        pg = V.rayY(cx, 0) < 0,
        y0 = pg ? 0 : null;
      for (let i = 1; i <= n; i++) {
        const y = (H * i) / n,
          g = V.rayY(cx, y) < 0;
        if (g !== pg) {
          let a = py,
            b = y;
          for (let j = 0; j < 7; j++) {
            const m = (a + b) / 2;
            if (V.rayY(cx, m) < 0 === pg) a = m;
            else b = m;
          }
          const yc = (a + b) / 2;
          if (g) y0 = yc;
          else {
            ctx.fillRect(x, y0, stp + 0.6, yc - y0);
            y0 = null;
          }
        }
        py = y;
        pg = g;
      }
      if (y0 !== null) ctx.fillRect(x, y0, stp + 0.6, H - y0);
    }
  } else {
    const dirScr = v => {
      const z = dot(v, V.f);
      return { x: W / 2 + (dot(v, V.r) / z) * fp, y: H / 2 - (dot(v, V.u) / z) * fp };
    };
    h1 = dirScr(add(V.fh, V.rh, -1));
    const h2 = dirScr(add(V.fh, V.rh, 1));
    dx = h2.x - h1.x;
    dy = h2.y - h1.y;
    const dl = Math.hypot(dx, dy) || 1;
    dx /= dl;
    dy /= dl;
    let nx = -dy,
      ny = dx;
    const down = { x: -V.r.y, y: V.u.y };
    if (nx * down.x + ny * down.y < 0) {
      nx = -nx;
      ny = -ny;
    }
    ctx.fillStyle = groundCol;
    ctx.beginPath();
    ctx.moveTo(h1.x - dx * BIG, h1.y - dy * BIG);
    ctx.lineTo(h1.x + dx * BIG, h1.y + dy * BIG);
    ctx.lineTo(h1.x + dx * BIG + nx * BIG, h1.y + dy * BIG + ny * BIG);
    ctx.lineTo(h1.x - dx * BIG + nx * BIG, h1.y - dy * BIG + ny * BIG);
    ctx.fill();
  }
  // lit floor (monitor) or illuminance heat map (3D set)
  const cellL = L || opt.heat;
  if (cellL) {
    const alb = cellL.rm ? FLOOR_ALB.room : FLOOR_ALB.out;
    for (const c of floorCells(cellL, s)) {
      const q = [
        { x: c.a, y: 0, z: c.c },
        { x: c.b, y: 0, z: c.c },
        { x: c.b, y: 0, z: c.d },
        { x: c.a, y: 0, z: c.d },
      ].map(toC);
      if (q.some(p => p.z < 0.06)) continue;
      const col = L ? shadeCol(L, c.E, alb) : heatCol(lux(c.E));
      poly(q, col, col, 0.6);
    }
  } else if (opt.world && roomInfo()) {
    const rm = roomInfo(),
      n = clamp(Math.ceil(rm.side), 2, 12),
      col = flatCol(
        FLOOR_ALB.room.map(v => v * 1.5),
        UP,
      );
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const a = rm.x0 + (rm.side * i) / n,
          b = rm.x0 + (rm.side * (i + 1)) / n,
          c = rm.z0 + (rm.side * j) / n,
          d = rm.z0 + (rm.side * (j + 1)) / n;
        const q = [
          { x: a, y: 0, z: c },
          { x: b, y: 0, z: c },
          { x: b, y: 0, z: d },
          { x: a, y: 0, z: d },
        ].map(toC);
        if (q.some(p => p.z < 0.06)) continue;
        poly(q, col, col, 0.6);
      }
  }
  // floor grid
  const gc = opt.gridC || { x: s.A.x, z: s.A.z };
  const R = opt.gridR || 14,
    step = R > 40 ? 5 : R > 20 ? 2 : 1;
  const gx = Math.round(gc.x / step) * step,
    gz = Math.round(gc.z / step) * step;
  const seg3 = (a, b) => {
    let q1 = toC(a),
      q2 = toC(b);
    const n = 0.1;
    if (q1.z < n && q2.z < n) return;
    if (q1.z < n) {
      const t = (n - q1.z) / (q2.z - q1.z);
      q1 = { x: q1.x + (q2.x - q1.x) * t, y: q1.y + (q2.y - q1.y) * t, z: n };
    }
    if (q2.z < n) {
      const t = (n - q2.z) / (q1.z - q2.z);
      q2 = { x: q2.x + (q1.x - q2.x) * t, y: q2.y + (q1.y - q2.y) * t, z: n };
    }
    if (V.curved) {
      const nn = 24;
      for (let i = 0; i <= nn; i++) {
        const p = scr(lerp3(q1, q2, i / nn));
        i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
      }
      return;
    }
    const p1 = scr(q1),
      p2 = scr(q2);
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
  };
  ctx.strokeStyle = C.grid;
  ctx.lineWidth = Math.max(0.7, W / 900);
  ctx.globalAlpha = L ? 0.25 : 1;
  ctx.beginPath();
  for (let i = -R; i <= R; i += step) {
    seg3({ x: gx + i, y: 0, z: gz - R }, { x: gx + i, y: 0, z: gz + R });
    seg3({ x: gx - R, y: 0, z: gz + i }, { x: gx + R, y: 0, z: gz + i });
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = C.pencil;
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = Math.max(1, W / 700);
  ctx.beginPath();
  if (V.curved) {
    let pen = false;
    for (let i = 0; i <= 360; i += 1.5) {
      const a = i * DEG,
        v = { x: Math.sin(a), y: 0, z: Math.cos(a) },
        q = { x: dot(v, V.r), y: dot(v, V.u), z: dot(v, V.f) };
      if (q.z < 0.02) {
        pen = false;
        continue;
      }
      const p = scr(q);
      pen ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
      pen = true;
    }
  } else {
    ctx.moveTo(h1.x - dx * BIG, h1.y - dy * BIG);
    ctx.lineTo(h1.x + dx * BIG, h1.y + dy * BIG);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;

  const parts = [],
    labels = [];
  // model faces: back faces culled; the lit monitor shades each face with the light model, the 3D set with a fixed key light
  const pushFaces = (faces, ex, skipL) => {
    for (const fc of faces) {
      const m = fc.m,
        pts = fc.p,
        k = pts.length;
      let cx = 0,
        cy = 0,
        cz = 0;
      for (const p of pts) {
        cx += p.x;
        cy += p.y;
        cz += p.z;
      }
      const ctr = { x: cx / k, y: cy / k, z: cz / k };
      let n = fc.n;
      if (dot(n, sub3(V.P, ctr)) <= 0) {
        if (!m.two) continue;
        n = { x: -n.x, y: -n.y, z: -n.z };
      }
      const q = pts.map(toC);
      if (q.some(p => p.z < 0.05)) continue;
      const z = q.reduce((a, p) => a + p.z, 0) / k;
      const col = m.emit
        ? emitCol(m, L)
        : m.css
          ? m.css
          : L
            ? shadeCol(L, irr(L, ctr, n, ex, skipL), m.rgb)
            : flatCol(m.rgb, n);
      parts.push({
        z,
        draw() {
          if (m.alpha) ctx.globalAlpha = m.alpha;
          poly(q, col, col, 0.6);
          ctx.globalAlpha = 1;
        },
      });
    }
  };
  // room walls as tiled boxes (tiles let light fall off across a wall and keep depth sorting sane); furniture as models
  const outline = L ? 'rgba(0,0,0,.28)' : C.ink,
    rmS = roomInfo();
  state.set.props.forEach(o => {
    if (!placingAway(o.id)) pushFaces(propFaces(o), o.id);
  });
  setBoxes().forEach(b => {
    if (b.kind !== 'wall') return;
    let bb = b;
    if (opt.world && b.kind === 'wall' && rmS) {
      // cutaway: a wall standing between the viewer and the room drops to a skirting
      const i = b.wi;
      if ([V.P.z > rmS.z1, V.P.z < rmS.z0, V.P.x > rmS.x1, V.P.x < rmS.x0][i]) bb = { ...b, cy: 0.06, hy: 0.06 };
    }
    boxFaces(bb).forEach(fc => {
      const ctr = fc.c.reduce((m, p) => ({ x: m.x + p.x / 4, y: m.y + p.y / 4, z: m.z + p.z / 4 }), {
        x: 0,
        y: 0,
        z: 0,
      });
      if (dot(fc.n, sub3(V.P, ctr)) <= 0) return;
      const step = L ? 0.55 : 1.2,
        nu = clamp(Math.ceil(fc.w / step), 1, 14),
        nv = clamp(Math.ceil(fc.h / step), 1, 10),
        flat = L ? null : flatCol(bb.rgb, fc.n);
      const [p0, p1, p2, p3] = fc.c,
        at = (u, v) => lerp3(lerp3(p0, p1, u), lerp3(p3, p2, u), v);
      for (let i = 0; i < nu; i++)
        for (let j = 0; j < nv; j++) {
          const q = [
            at(i / nu, j / nv),
            at((i + 1) / nu, j / nv),
            at((i + 1) / nu, (j + 1) / nv),
            at(i / nu, (j + 1) / nv),
          ].map(toC);
          if (q.some(p => p.z < 0.05)) continue;
          const z = q.reduce((m, p) => m + p.z, 0) / 4,
            col = L ? shadeCol(L, irr(L, at((i + 0.5) / nu, (j + 0.5) / nv), fc.n, b.id), bb.rgb) : flat;
          parts.push({ z, draw: () => poly(q, col, col, 0.6) });
        }
      if (!L) {
        const q = fc.c.map(toC);
        if (q.every(p => p.z > 0.05))
          parts.push({
            z: q.reduce((m, p) => m + p.z, 0) / 4 - 0.002,
            draw() {
              ctx.globalAlpha = 0.35;
              poly(q, null, C.pencil, ow);
              ctx.globalAlpha = 1;
            },
          });
      }
    });
  });
  // light fixtures and their stands (in frame on the monitor too, so a stand in shot shows up)
  if (opt.fixtures !== false)
    (opt.LC || L || lightCtx(s)).lights.forEach(li => {
      if (!li.prop) pushFaces(fixtureFaces(li), null, li.l.id);
    });
  const figure = (sb, fill, label, alb, fid) => {
    const sk = skeleton(keyOf(s, sb), sb),
      JJ = sk.J,
      HR = sk.headR;
    const th = sb.face * DEG,
      fw = { x: Math.sin(th), z: Math.cos(th) },
      rg = { x: Math.cos(th), z: -Math.sin(th) };
    const W3 = ([lx, ly, lz]) => ({ x: sb.x + rg.x * lx + fw.x * lz, y: ly, z: sb.z + rg.z * lx + fw.z * lz });
    const q = {};
    for (const k in JJ) q[k] = toC(W3(JJ[k]));
    // lit colour of a limb: normal perpendicular to the limb, on the side facing the camera
    const limbCol = (a, b) => {
      if (!L && !opt.world) return fill;
      const wa = W3(JJ[a]),
        wb = W3(JJ[b]),
        mid = lerp3(wa, wb, 0.5),
        ax = norm(sub3(wb, wa)),
        v = sub3(V.P, mid);
      const nn = norm(add(v, ax, -dot(v, ax)));
      return L ? shadeCol(L, irr(L, mid, nn, fid), alb) : flatCol(alb, nn);
    };
    const sh = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      sh.push(toC({ x: sb.x + Math.cos(a) * 0.34, y: 0.003, z: sb.z + Math.sin(a) * 0.34 }));
    }
    if (!L && sh.every(p => p.z > 0.05)) parts.push({ z: (q.pv || q.hp).z + 0.4, draw: () => poly(sh, C.shadow) });
    sk.segs.forEach(([a, b, w]) => {
      const q1 = q[a],
        q2 = q[b];
      if (q1.z < 0.08 || q2.z < 0.08) return;
      const col = limbCol(a, b);
      parts.push({
        z: (q1.z + q2.z) / 2,
        draw() {
          const p1 = scr(q1),
            p2 = scr(q2),
            lw = (w * fp) / ((q1.z + q2.z) / 2);
          ctx.lineCap = 'round';
          ctx.strokeStyle = outline;
          ctx.lineWidth = lw + ow * 2;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
          ctx.strokeStyle = col;
          ctx.lineWidth = lw;
          ctx.stroke();
        },
      });
    });
    if (!sk.dog && q.shL.z > 0.08 && q.shR.z > 0.08 && q.ch.z > 0.08)
      parts.push({
        z: (q.shL.z + q.shR.z + q.ch.z) / 3 - 0.001,
        draw() {
          const pts = [q.shL, q.shR, q.ch].map(scr),
            lw = (0.1 * fp) / q.ch.z,
            fill = limbCol('shL', 'shR');
          ctx.lineJoin = 'round';
          ctx.strokeStyle = outline;
          ctx.lineWidth = lw + ow * 2;
          ctx.fillStyle = fill;
          ctx.beginPath();
          pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
          ctx.closePath();
          ctx.stroke();
          ctx.strokeStyle = fill;
          ctx.lineWidth = lw;
          ctx.stroke();
          ctx.fill();
        },
      });
    const hq = q.hd,
      hw = W3(JJ.hd);
    if (hq.z > HR + 0.02)
      parts.push({
        z: hq.z,
        draw() {
          const c = scr(hq),
            rr = (HR * fp) / hq.z;
          ctx.fillStyle = fill;
          ctx.strokeStyle = outline;
          ctx.lineWidth = ow * 1.6;
          if (L) {
            // sample the head's lit side: normals fanned around the silhouette, brightest one sets the gradient
            const nc = norm(sub3(V.P, hw)),
              ring = [];
            for (let k = 0; k < 8; k++) {
              const a = (k / 8) * Math.PI * 2,
                n = norm(add(add({ x: nc.x * 0.6, y: nc.y * 0.6, z: nc.z * 0.6 }, V.r, Math.cos(a)), V.u, Math.sin(a)));
              const E = irr(L, add(hw, n, HR), n, fid);
              ring.push({ a, E, y: lux(E) });
            }
            const br = ring.reduce((m, r) => (r.y > m.y ? r : m), ring[0]),
              dk = ring[(ring.indexOf(br) + 4) % 8];
            const Ec = irr(L, add(hw, nc, HR), nc, fid),
              dx = Math.cos(br.a) * rr,
              dy = -Math.sin(br.a) * rr;
            const g = ctx.createLinearGradient(c.x + dx, c.y + dy, c.x - dx, c.y - dy);
            g.addColorStop(0, shadeCol(L, br.E, alb));
            g.addColorStop(0.5, shadeCol(L, Ec, alb));
            g.addColorStop(1, shadeCol(L, dk.E, alb));
            ctx.fillStyle = g;
          } else if (opt.world) {
            const kx = dot(KEYL, V.r),
              ky = -dot(KEYL, V.u),
              kl = Math.hypot(kx, ky) || 1,
              dx = (kx / kl) * rr,
              dy = (ky / kl) * rr;
            const g = ctx.createLinearGradient(c.x + dx, c.y + dy, c.x - dx, c.y - dy);
            g.addColorStop(0, flatCol(alb, KEYL));
            g.addColorStop(1, flatCol(alb, { x: -KEYL.x, y: -KEYL.y, z: -KEYL.z }));
            ctx.fillStyle = g;
          }
          ctx.beginPath();
          ctx.ellipse(c.x, c.y, rr * 0.7, rr * 0.98, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke(); // a real-size head (about 1/7.5 of the height)
          const sphere = d => ({ x: hw.x + d.x * HR * 0.72, y: hw.y + d.y * HR * 0.98, z: hw.z + d.z * HR * 0.86 });
          const vis = (d, pt) => d.x * (V.P.x - pt.x) + d.y * (V.P.y - pt.y) + d.z * (V.P.z - pt.z) > 0;
          // the face: two dots and a mouth (and brows) on the front of the head, from the same shapes as the 3D figure
          const dirOf = ([la, lo]) => {
            const cl = Math.cos(la);
            return {
              x: (rg.x * Math.sin(lo) + fw.x * Math.cos(lo)) * cl,
              y: Math.sin(la),
              z: (rg.z * Math.sin(lo) + fw.z * Math.cos(lo)) * cl,
            };
          };
          const at = q => {
            const d = dirOf(q),
              pt = sphere(d);
            if (!vis(d, pt)) return null;
            const qq = toC(pt);
            return qq.z < 0.05 ? null : scr(qq);
          };
          const fs = faceShape(sb.expr),
            px = fp / hq.z;
          ctx.strokeStyle = ctx.fillStyle = '#141416';
          ctx.globalAlpha = 1;
          ctx.lineWidth = Math.max(1, 0.008 * px);
          ctx.lineCap = 'round';
          for (const sd of [-1, 1]) {
            const p = at([FACE_EYE, sd * 0.36]);
            if (p) {
              ctx.beginPath();
              ctx.arc(p.x, p.y, Math.max(1, fs.eye * px), 0, Math.PI * 2);
              ctx.fill();
            }
          }
          for (const l of fs.lines) {
            ctx.beginPath();
            let pen = false;
            for (const q of l) {
              const p = at(q);
              if (!p) {
                pen = false;
                continue;
              }
              pen ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
              pen = true;
            }
            ctx.stroke();
          }
        },
      });
    if (opt.labels !== false) {
      const top = toC({ x: sb.x, y: sk.top + 0.2, z: sb.z });
      if (top.z > 0.2) labels.push({ p: scr(top), t: label });
    }
  };
  subjKeys(s).forEach(k => {
    const alb = subjCol(k, s);
    figure(s[k], flatCol(alb, KEYL), k, alb, 'fig' + k);
  });
  if (opt.extra) opt.extra(pushFaces);
  parts
    .sort((a, b) => b.z - a.z)
    .forEach(p => {
      const b = opt.blur ? opt.blur(p.z) : 0;
      if (b > 0.6) ctx.filter = `blur(${b.toFixed(1)}px)`;
      p.draw();
      if (b > 0.6) ctx.filter = 'none';
    });
  const fs = Math.max(9, Math.min(13, W / 48));
  ctx.font = `600 ${fs}px "Pretendard Variable", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  labels.forEach(l => {
    if (l.p.y < fs || l.p.y > H || l.p.x < 0 || l.p.x > W) return;
    ctx.fillStyle = C.sheet;
    ctx.globalAlpha = 0.85;
    ctx.fillRect(l.p.x - fs * 0.6, l.p.y - fs * 1.15, fs * 1.2, fs * 1.15);
    ctx.globalAlpha = 1;
    ctx.fillStyle = C.ink;
    ctx.fillText(l.t, l.p.x, l.p.y - 1);
  });
  if (opt.after) opt.after(ctx, toC, scr);
  if (opt.thirds) drawGuide(ctx, W, H, opt.thirds, opt.guideFlip);
  if (opt.move) drawMove(ctx, W, H, s.move, s);
  ctx.restore();
}
function renderMonitor(ctx, W, H, s, opt = {}) {
  const V = monitorView(s, W, H),
    o = V.o;
  const blur = opt.blur ? z => Math.min(W / 18, ((blurMM(o, z) * H) / o.ih) * 0.42) : null;
  const gR = clamp(Math.hypot(s.cam.x - s.A.x, s.cam.z - s.A.z) * 1.3 + 8, 10, 70);
  // lens chart: a straight grid in front of the lens, drawn through the lens' distortion
  const after = c => {
    if (o.fish && (o.circle * W) / o.iw < Math.hypot(W, H) / 2) {
      // black outside the fisheye's image circle
      c.fillStyle = '#000';
      c.beginPath();
      c.rect(0, 0, W, H);
      c.arc(W / 2, H / 2, (o.circle * W) / o.iw, 0, Math.PI * 2);
      c.fill('evenodd');
    }
    const kt = KIT(),
      sq = state.squeeze || 1;
    if (kt.circle && !o.fish && Math.hypot(o.iw / sq, o.ih) > kt.circle) {
      // sensor larger than the lens covers: dark corners
      const ry = ((kt.circle / 2) * W) / o.iw,
        rx = ry * sq;
      c.save();
      c.translate(W / 2, H / 2);
      c.scale(rx / ry, 1);
      const g = c.createRadialGradient(0, 0, ry * 0.9, 0, 0, ry * 1.06);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(0,0,0,1)');
      c.fillStyle = g;
      c.fillRect(-W * 2, -H * 2, W * 4, H * 4);
      c.restore();
    }
    if (!opt.lensGrid) return;
    const tH = o.tanH * 1.1,
      tV = o.tanV * 1.1,
      pr = q => (V.proj ? V.proj(q) : { x: W / 2 + q.x * V.fp, y: H / 2 - q.y * V.fp });
    c.strokeStyle = 'rgba(255,255,255,.5)';
    c.lineWidth = 1;
    c.beginPath();
    const line = fn => {
      for (let i = 0; i <= 32; i++) {
        const [a, b] = fn(i / 16 - 1),
          p = pr({ x: a, y: b, z: 1 });
        i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y);
      }
    };
    for (let i = -6; i <= 6; i++) {
      line(t => [(i / 6) * tH, t * tV]);
      line(t => [t * tH, (i / 6) * tV]);
    }
    c.stroke();
  };
  const L = opt.lit ? lightCtx(s) : null;
  if (L) L.fc = !!opt.fc;
  V.L = L;
  renderScene(ctx, W, H, V, s, {
    ...opt,
    L,
    blur,
    after,
    gridC: { x: (s.cam.x + s.A.x) / 2, z: (s.cam.z + s.A.z) / 2 },
    gridR: gR,
    move: opt.move !== false,
  });
  return V;
}

function arrow(ctx, x1, y1, x2, y2, hw) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - hw * Math.cos(a - 0.45), y2 - hw * Math.sin(a - 0.45));
  ctx.lineTo(x2 - hw * Math.cos(a + 0.45), y2 - hw * Math.sin(a + 0.45));
  ctx.closePath();
  ctx.fill();
}
let guideCol = '#FFFFFF',
  guideStr = 1;
function drawGuide(ctx, W, H, g, flip = 0) {
  if (g === true) g = 'thirds';
  if (!g || g === 'none') return;
  const [al, lw] = GUIDE_STR[guideStr] || GUIDE_STR[1],
    dark = guideCol === '#111111';
  ctx.save();
  ctx.strokeStyle = guideCol;
  ctx.globalAlpha = al;
  ctx.lineWidth = lw;
  ctx.shadowColor = dark ? 'rgba(255,255,255,.55)' : 'rgba(0,0,0,.6)';
  ctx.shadowBlur = 2.5; // a halo in the opposite tone keeps the line readable on any picture
  const L = (x0, y0, x1, y1) => {
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
    },
    fx = flip & 1,
    fy = flip & 2;
  const X = x => (fx ? W - x : x),
    Y = y => (fy ? H - y : y); // mirrored corners for the turned versions
  ctx.beginPath();
  if (g === 'thirds' || g === 'phi') {
    const a = g === 'phi' ? 1 / (PHI * PHI) : 1 / 3;
    for (const t of [a, 1 - a]) {
      L(W * t, 0, W * t, H);
      L(0, H * t, W, H * t);
    }
  }
  if (g === 'diag') {
    const r = (H * H) / W;
    L(0, 0, W, H);
    L(W, 0, 0, H);
    ctx.stroke();
    ctx.beginPath();
    ctx.setLineDash([5, 4]);
    L(W, 0, W - r, H);
    L(0, H, r, 0);
    L(0, 0, r, H);
    L(W, H, W - r, 0);
  }
  if (g === 'tri') {
    const A = { x: X(0), y: Y(H) },
      B = { x: X(W), y: Y(0) },
      foot = P => {
        const dx = B.x - A.x,
          dy = B.y - A.y,
          t = ((P.x - A.x) * dx + (P.y - A.y) * dy) / (dx * dx + dy * dy);
        return { x: A.x + dx * t, y: A.y + dy * t };
      };
    L(A.x, A.y, B.x, B.y);
    for (const P of [
      { x: X(0), y: Y(0) },
      { x: X(W), y: Y(H) },
    ]) {
      const q = foot(P);
      L(P.x, P.y, q.x, q.y);
    }
  }
  if (g === 'spiral') {
    // quarter arcs through ever smaller squares of a golden rectangle, stretched to the frame
    ctx.save();
    ctx.translate(fx ? W : 0, fy ? H : 0);
    ctx.scale(((fx ? -1 : 1) * W) / PHI, (fy ? -1 : 1) * H);
    let x = 0,
      y = 0,
      w = PHI,
      h = 1;
    const sq = [];
    for (let i = 0; i < 9; i++) {
      const d = i % 4;
      if (d === 0) {
        sq.push([x, y, h, h]);
        ctx.moveTo(x, y + h);
        ctx.arc(x + h, y + h, h, Math.PI, 1.5 * Math.PI);
        x += h;
        w -= h;
      } else if (d === 1) {
        sq.push([x, y, w, w]);
        ctx.arc(x, y + w, w, 1.5 * Math.PI, 2 * Math.PI);
        y += w;
        h -= w;
      } else if (d === 2) {
        sq.push([x + w - h, y, h, h]);
        ctx.arc(x + w - h, y, h, 0, 0.5 * Math.PI);
        w -= h;
      } else {
        sq.push([x, y + h - w, w, w]);
        ctx.arc(x + w, y + h - w, w, 0.5 * Math.PI, Math.PI);
        h -= w;
      }
    }
    ctx.restore();
    ctx.lineWidth = lw * 1.3;
    ctx.stroke();
    ctx.beginPath();
    ctx.lineWidth = lw * 0.8;
    ctx.globalAlpha = al * 0.4;
    ctx.save();
    ctx.translate(fx ? W : 0, fy ? H : 0);
    ctx.scale(((fx ? -1 : 1) * W) / PHI, (fy ? -1 : 1) * H);
    sq.slice(0, 6).forEach(([a, b, c, e]) => ctx.rect(a, b, c, e));
    ctx.restore();
  }
  if (g === 'center') {
    L(W / 2, 0, W / 2, H);
    L(0, H / 2, W, H / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.setLineDash([3, 5]);
    L(W / 4, 0, W / 4, H);
    L((W * 3) / 4, 0, (W * 3) / 4, H);
    ctx.moveTo(W / 2 + Math.min(W, H) * 0.06, H / 2);
    ctx.arc(W / 2, H / 2, Math.min(W, H) * 0.06, 0, Math.PI * 2);
  }
  if (g === 'safe') {
    for (const [k, d] of [
      [0.93, []],
      [0.9, [4, 4]],
    ]) {
      ctx.stroke();
      ctx.beginPath();
      ctx.setLineDash(d);
      ctx.rect((W * (1 - k)) / 2, (H * (1 - k)) / 2, W * k, H * k);
    }
    ctx.stroke();
    ctx.beginPath();
    ctx.setLineDash([]);
    const c = Math.min(W, H) * 0.03;
    L(W / 2 - c, H / 2, W / 2 + c, H / 2);
    L(W / 2, H / 2 - c, W / 2, H / 2 + c);
  }
  ctx.stroke();
  ctx.restore();
}
function drawMove(ctx, W, H, k, s) {
  if (k === 'static') return;
  const lw = Math.max(1.6, W / 200),
    hw = lw * 4.5,
    m = Math.min(W, H),
    d = s && moveDir(s);
  const R = !d || Math.abs(d.pan) < 0.5 || d.pan > 0,
    U = !d || Math.abs(d.tilt) < 0.5 || d.tilt > 0,
    TR = !d || (k === 'arc' ? d.turn >= 0 : Math.abs(d.rt) < 0.05 || d.rt > 0),
    BU = d ? d.up >= 0 : k !== 'craned';
  const IN = d ? (Math.abs(d.fw) < 0.05 ? k !== 'dollyout' : d.fw > 0) : k !== 'dollyout',
    ZI = d ? (Math.abs(d.zoom) < 0.01 ? k !== 'zoomout' : d.zoom > 0) : k !== 'zoomout';
  const hx = (x1, x2, y, right) =>
    right ? arrow(ctx, W * x1, y, W * x2, y, hw) : arrow(ctx, W * x2, y, W * x1, y, hw);
  ctx.save();
  ctx.strokeStyle = C.accent;
  ctx.fillStyle = C.accent;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(0,0,0,.35)';
  ctx.shadowBlur = lw * 2;
  if (k === 'pan') hx(0.3, 0.7, H * 0.9, R);
  if (k === 'whip') {
    hx(0.22, 0.78, H * 0.88, R);
    hx(0.3, 0.7, H * 0.88 + lw * 4, R);
  }
  if (k === 'tilt')
    U ? arrow(ctx, W * 0.93, H * 0.7, W * 0.93, H * 0.3, hw) : arrow(ctx, W * 0.93, H * 0.3, W * 0.93, H * 0.7, hw);
  if (k === 'track') {
    hx(0.25, 0.75, H * 0.9, TR);
    ctx.beginPath();
    ctx.moveTo(W * 0.25, H * 0.9 + lw * 2.5);
    ctx.lineTo(W * 0.75, H * 0.9 + lw * 2.5);
    ctx.stroke();
  }
  if (k === 'arc') {
    ctx.beginPath();
    ctx.ellipse(W * 0.5, H * 0.78, W * 0.22, H * 0.1, 0, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    const a = TR ? 0.15 * Math.PI : 0.85 * Math.PI,
      ex = W * 0.5 + W * 0.22 * Math.cos(a),
      ey = H * 0.78 + H * 0.1 * Math.sin(a);
    arrow(ctx, ex + (TR ? -W * 0.02 : W * 0.02), ey + H * 0.02, ex, ey, hw);
  }
  if (k === 'crane' || k === 'craned')
    BU
      ? arrow(ctx, W * 0.07, H * 0.85, W * 0.07, H * 0.45, hw)
      : arrow(ctx, W * 0.07, H * 0.45, W * 0.07, H * 0.85, hw);
  if (k === 'dollyin' || k === 'dollyout') {
    const o = m * 0.07,
      i = m * 0.22;
    [
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1],
    ].forEach(([sx, sy]) => {
      const ox = sx < 0 ? W - o : o,
        oy = sy < 0 ? H - o : o,
        ix = sx < 0 ? W - i * 1.4 : i * 1.4,
        iy = sy < 0 ? H - i : i;
      IN ? arrow(ctx, ox, oy, ix, iy, hw) : arrow(ctx, ix, iy, ox, oy, hw);
    });
  }
  if (k === 'zoom' || k === 'zoomout') {
    ctx.setLineDash([lw * 3, lw * 2]);
    ctx.strokeRect(W * 0.25, H * 0.25, W * 0.5, H * 0.5);
    ctx.setLineDash([]);
    if (ZI) {
      arrow(ctx, W * 0.08, H * 0.08, W * 0.23, H * 0.23, hw);
      arrow(ctx, W * 0.92, H * 0.92, W * 0.77, H * 0.77, hw);
    } else {
      arrow(ctx, W * 0.23, H * 0.23, W * 0.08, H * 0.08, hw);
      arrow(ctx, W * 0.77, H * 0.77, W * 0.92, H * 0.92, hw);
    }
  }
  const lang = isPro() ? 'en' : 'ko',
    label = s ? moveName(s, lang) : (MOVES.find(x => x.k === k) || {})[lang];
  ctx.shadowBlur = 0;
  const fs = Math.max(9, W / 45);
  ctx.font = `600 ${fs}px "Pretendard Variable", sans-serif`;
  const tw = ctx.measureText(label).width;
  ctx.fillStyle = 'rgba(16,17,19,.78)';
  ctx.fillRect(W - tw - fs * 1.4, H - fs * 2.1, tw + fs * 0.8, fs * 1.5);
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, W - tw - fs, H - fs * 1.35);
  ctx.restore();
}
