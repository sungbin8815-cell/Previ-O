/* 탑: the set from above is always drawn as a plan on paper, in plain shapes, with the angle the camera sees and the way every lamp shines (both can be switched off).
   도면 (PLAN.on) is building on it: the 3D view stays live beside it (a phone shows the plan alone), a slim row of tools stands on the plan, and what a tool can put down opens beside it. It draws with the same tools, pieces and save data as 세트 › 짓기 (build.js); only the look and the shortcuts are its own.
   Loaded after build.js and before main.js; it only declares things, and main.js calls planInit(). */
const PLAN = {
  on: false,
  tool: 'pick',
  pop: false,
  many: true,
  what: '',
  mark: '',
  max: null,
  group: 0,
  q: '',
  wait: false,
  show: (() => {
    const d = { fov: true, beam: true };
    try {
      return { ...d, ...JSON.parse(localStorage.getItem('previo.planshow') || '{}') };
    } catch (e) {
      return d;
    }
  })(),
}; // show: 화각, 조명 방향
const PAPER = '#FFFFFF',
  PLAN_INK = '#1B1C1E',
  PLAN_HOT = '#E0402F';
const flat = () => mode === 'top',
  planTop = () => PLAN.on && flat();
const planFar = () => (flat() ? Math.max(1, Math.min(20, 380 / Math.max(1, viewer.dist))) : 1); // the eye goes this much further away, with a lens as much longer: next to no perspective

/* ---------- on and off ---------- */
function planStart(tool = 'wall') {
  if (moveOn) moveMode(false);
  if (PLAN.on) return;
  if (placing) cancelPlace();
  if (seq) stopSeq();
  else if (play) stopPlay();
  kfReset();
  PLAN.on = true;
  PLAN.pop = !small();
  PLAN.max = VP.max;
  VP.max = null;
  planDesk();
  camSel = false;
  selObj = null;
  craneOn = false;
  if (tape.on) $('#tapeBtn').click();
  if (multi() && !$('#app').classList.contains('vpm')) applyVp();
  if (mode !== 'top') setMode('top');
  wsz = null;
  planLay();
  buildTool(tool);
  topViewer();
  planFrame(true);
  renderAll();
}
// a computer has what a tool can put down in the panel; a phone gives the plan all of its screen
const planDesk = () => {
  if (small()) {
    if (pane) openPane(null);
  } else if ($('#drawer').hidden || pane !== 'set') openPane('set');
};
function planEnd(to3d) {
  if (!PLAN.on) return;
  PLAN.on = false;
  PLAN.pop = false;
  PLAN.tool = 'pick';
  PLAN.mark = '';
  VP.max = PLAN.max;
  selObj = null;
  if (placing) cancelPlace();
  buildTool('pick');
  wsz = null;
  planLay();
  if (!multi() && $('#app').classList.contains('vpm')) {
    if (to3d) VP.act = VP.hot = VP.panes.findIndex(q => q.view === '3d');
    applyVp();
  }
  if (to3d) setMode('3d');
  vpForget();
  renderAll();
  if (mode === 'top') topViewer();
}
function planLay() {
  const st = $('#stage');
  st.classList.toggle('planon', PLAN.on);
  st.classList.toggle('planph', PLAN.on && small());
  $('#app').classList.toggle('planfull', PLAN.on && !small());
  if (multi()) vpLayout();
  planSync();
}
// the 3D view (beside the plan, or the one that a phone goes back to) takes in all that is built. fresh: at first it looks from the side that lies below on the plan, so that left is left in both
function planFrame(fresh) {
  const P = state.set.props.filter(o => PROPS[o.type].free || PROPS[o.type].wall).flatMap(footprint),
    rm = roomInfo();
  if (rm) P.push({ x: rm.x0, z: rm.z0 }, { x: rm.x1, z: rm.z1 });
  if (!P.length) return stepBack(setMiddle());
  const x = P.map(p => p.x),
    z = P.map(p => p.z),
    x0 = Math.min(...x),
    x1 = Math.max(...x),
    z0 = Math.min(...z),
    z1 = Math.max(...z);
  const i = multi() ? VP.panes.findIndex(q => q.view === '3d') : -1,
    was = i >= 0 ? VP.panes[i].v['3d'] || view3d : view3d;
  if (mode === '3d') return;
  stepBack({ x: (x0 + x1) / 2, z: (z0 + z1) / 2 });
  const v = i >= 0 ? VP.panes[i].v['3d'] : view3d,
    r = i >= 0 ? vpRects()[i] : { w: $('#stage').clientWidth, h: $('#stage').clientHeight };
  if (!v || !r) return;
  if (fresh) v.az = 200;
  else if (was) v.az = was.az;
  v.el = clamp(v.el, 42, 60);
  v.ty = 0;
  v.dist = Math.hypot(x1 - x0, z1 - z0) * 1.5 + 8;
  const W = Math.max(50, r.w),
    H = Math.max(50, r.h),
    C = [x0, x1].flatMap(x => [z0, z1].flatMap(z => [0, 2.4].map(y => ({ x, y, z }))));
  for (let n = 0; n < 6; n++)
    planIn3d(v, W, H, V => {
      const Q = C.map(c => projW(V, c)),
        X = Q.map(q => q.x),
        Y = Q.map(q => q.y),
        a = Math.min(...X),
        b = Math.max(...X),
        c = Math.min(...Y),
        d = Math.max(...Y),
        k = v.dist / V.fp,
        dx = W / 2 - (a + b) / 2,
        dy = H / 2 - (c + d) / 2;
      v.tx += V.fh.x * dy * k - V.rh.x * dx * k;
      v.tz += V.fh.z * dy * k - V.rh.z * dx * k;
      v.dist = clamp(v.dist * Math.max((b - a) / (W * 0.88), (d - c) / (H * 0.84)), 6, 90);
    }); // the box round the set, whole and in the middle
  view3d = { ...v };
  if (i >= 0) drawPassive(true);
}

/* ---------- a floor for every room that is closed ---------- */
// the rooms (rings of wall middles) on either side of a wall, found by walking round from it, always taking the next wall on the same hand
function ringsAt(w) {
  const W = state.set.props
      .filter(o => o.type === 'wall' && Math.abs(yOf(o) - yOf(w)) < 0.3)
      .map(o => ({ o, E: wallEnds(o), a: wallAxis(o), L: wallLen(o), t: propDims(o).d / 2 + JOINT })),
    N = [],
    G = new Map(),
    mine = [];
  const node = p => {
      let i = N.findIndex(q => Math.hypot(q.x - p.x, q.z - p.z) < JOINT);
      if (i < 0) i = N.push(p) - 1;
      return i;
    },
    along = (s, p) => (p.x - s.E[0].x) * s.a.x + (p.z - s.E[0].z) * s.a.z,
    off = (s, p) => Math.abs((p.x - s.E[0].x) * s.a.z - (p.z - s.E[0].z) * s.a.x),
    on = (s, p) => {
      const u = along(s, p);
      return u > -s.t && u < s.L + s.t && off(s, p) < s.t;
    };
  for (const s of W) {
    const at = [0, s.L];
    for (const r of W) {
      if (r === s) continue;
      const c = crossOf(s.E[0], r.E[0], s.a, r.a);
      if (c) {
        if (on(s, c) && on(r, c)) at.push(clamp(along(s, c), 0, s.L));
      } else for (const e of r.E) if (on(s, e)) at.push(clamp(along(s, e), 0, s.L));
    }
    const I = at.sort((a, b) => a - b).map(u => node({ x: s.E[0].x + s.a.x * u, z: s.E[0].z + s.a.z * u }));
    for (let i = 1; i < I.length; i++) {
      const [a, b] = [I[i - 1], I[i]];
      if (a === b) continue;
      for (const [p, q] of [
        [a, b],
        [b, a],
      ]) {
        if (!G.has(p)) G.set(p, new Set());
        G.get(p).add(q);
        if (s.o === w) mine.push([p, q]);
      }
    }
  }
  const dir = (a, b) => Math.atan2(N[b].z - N[a].z, N[b].x - N[a].x),
    out = [],
    seen = new Set();
  for (const [a, b] of mine) {
    if (seen.has(a + '>' + b)) continue;
    const R = [a];
    let p = a,
      q = b,
      ok = false;
    for (let n = 0; n < 400; n++) {
      seen.add(p + '>' + q);
      const back = dir(q, p),
        nx = [...G.get(q)]
          .map(k => [k, k === p ? Math.PI * 2 : (back - dir(q, k) + Math.PI * 4) % (Math.PI * 2)])
          .sort((u, v) => u[1] - v[1])[0][0];
      if (q === a && nx === b) {
        ok = true;
        break;
      }
      R.push(q);
      p = q;
      q = nx;
    }
    if (!ok) continue;
    for (let i = 0; i < R.length && R.length > 2; i++) {
      const n = R.length;
      if (R[i] === R[(i + 2) % n]) {
        const cut = [(i + 1) % n, (i + 2) % n].sort((x, y) => y - x);
        cut.forEach(c => R.splice(c, 1));
        i = -1;
      }
    } // a wall that ends inside the room
    const P = R.map(i => N[i]),
      area =
        P.reduce((s, u, i) => {
          const v = P[(i + 1) % P.length];
          return s + u.x * v.z - v.x * u.z;
        }, 0) / 2;
    if (P.length > 2 && area > 0.4 && area < 3000) out.push(P);
  }
  return out;
}
// a ring of walls laid out in rectangles: straight cuts where its corners are. null when a wall runs askew
function ringRects(P) {
  const L = P.map((p, i) => {
      const q = P[(i + 1) % P.length];
      return [p, q, Math.hypot(q.x - p.x, q.z - p.z)];
    }).sort((a, b) => b[2] - a[2]),
    a = Math.atan2(-(L[0][1].z - L[0][0].z), L[0][1].x - L[0][0].x),
    c = Math.cos(a),
    s = Math.sin(a),
    uv = P.map(p => [p.x * c - p.z * s, p.x * s + p.z * c]);
  const yaw = +((((a / DEG) % 90) + 90) % 90).toFixed(2) % 90,
    straight = uv.every((p, i) => {
      const q = uv[(i + 1) % uv.length];
      return Math.min(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1])) < 0.02;
    }),
    line = k =>
      uv
        .map(p => p[k])
        .sort((x, y) => x - y)
        .filter((v, i, A) => !i || v - A[i - 1] > 0.02),
    inside = (u, v) => {
      let on = false;
      uv.forEach((p, i) => {
        const q = uv[(i + 1) % uv.length];
        if (p[1] > v !== q[1] > v && u < ((q[0] - p[0]) * (v - p[1])) / (q[1] - p[1]) + p[0]) on = !on;
      });
      return on;
    };
  const cut = k => {
    const A = line(k),
      B = line(1 - k),
      out = [];
    let open = [];
    for (let i = 1; i < A.length; i++) {
      const m = (A[i] + A[i - 1]) / 2,
        runs = [];
      for (let j = 1; j < B.length; j++) {
        const n = (B[j] + B[j - 1]) / 2;
        if (!inside(...(k ? [n, m] : [m, n]))) continue;
        const r = runs[runs.length - 1];
        if (r && r[1] === B[j - 1]) r[1] = B[j];
        else runs.push([B[j - 1], B[j]]);
      }
      open = runs.map(r => {
        const o = open.find(o => o.b[0] === r[0] && o.b[1] === r[1]);
        if (o) {
          o.a[1] = A[i];
          return o;
        }
        const n = { a: [A[i - 1], A[i]], b: r };
        out.push(n);
        return n;
      });
    }
    return out.map(({ a, b }) => (k ? [...b, ...a] : [...a, ...b]));
  };
  const all = straight
      ? [cut(0), cut(1)].sort((x, y) => x.length - y.length)[0]
      : [
          [
            Math.min(...uv.map(p => p[0])),
            Math.max(...uv.map(p => p[0])),
            Math.min(...uv.map(p => p[1])),
            Math.max(...uv.map(p => p[1])),
          ],
        ],
    turn = Math.round((a / DEG - yaw) / 90) % 2 !== 0;
  return {
    straight,
    L: all.map(([u0, u1, v0, v1]) => {
      const u = (u0 + u1) / 2,
        v = (v0 + v1) / 2,
        w = u1 - u0,
        d = v1 - v0;
      return {
        x: +(u * c + v * s).toFixed(3),
        z: +(-u * s + v * c).toFixed(3),
        yaw,
        sx: +(turn ? d : w).toFixed(3),
        sd: +(turn ? w : d).toFixed(3),
      };
    }),
  };
}
// the floors that a new wall closes a room for. A room that has one already keeps it
function roomFloors(w) {
  build.askew = false;
  if (roomInfo()) return [];
  const out = [],
    y = yOf(w),
    under = (o, p) => {
      const a = (o.yaw || 0) * DEG,
        dx = p.x - o.x,
        dz = p.z - o.z,
        d = propDims(o);
      return (
        Math.abs(dx * Math.cos(a) - dz * Math.sin(a)) < d.w / 2 &&
        Math.abs(dx * Math.sin(a) + dz * Math.cos(a)) < d.d / 2
      );
    };
  for (const P of ringsAt(w)) {
    const R = ringRects(P);
    if (!R.straight) build.askew = true;
    for (const r of R.L) {
      if (state.set.props.some(o => o.type === 'floor' && Math.abs(yOf(o) - y) < 0.3 && under(o, r))) continue;
      out.push({
        id: pieceId(),
        type: 'floor',
        ...r,
        mat: build.mats.floor || 'oak',
        ...(y > 0.01 ? { y, of: w.of } : {}),
      });
    }
  }
  return out;
}

/* ---------- the paper ---------- */
// thin lines and plain shapes only: a sofa, a bed, a chair, a plant … are told apart by a stroke or two
const PLAN_LINE = '#55565A',
  PLAN_WALL = '#141517';
// the drawing of every piece, as seen from above. A line is "ids = outline | details": the details are thinner and are left out when the piece is tiny on the screen. No outline: a box; b.1: its corners are that round (m); o: an oval; -: nothing.
// Measures run from -1 to 1 over the width (left to right) and the depth (back to front). R u0 v0 u1 v1 [round, m]: box, O u v ru rv: oval, C u v r: circle (r in half the shorter side), L: line, P: closed shape, I m: the outline drawn again that far inside, N n [u0 v0 u1 v1]: cut into n side by side, M n: into n one behind the other,
// B: spines of books, S u v r n [r0]: rays, T u v r r0 n: star, W u v r n: wavy crown, Q u v r n: leaves. A letter after it fills it: g grey, k dark, n not at all; d: dashed
const PLAN_SYMS = `
table foldtable = b.03 | I .06
coffee cofmodern coflow lowtable indtable gothtable chtea lowdine sidetable = b.08 | I .05
meeting = b.2 | I .1; L -.5 0 .5 0
dining = b.06 | I .05; C -.55 -.55 .22; C 0 -.55 .22; C .55 -.55 .22; C -.55 .55 .22; C 0 .55 .22; C .55 .55 .22
outdoorset = - Rg -.5 -1 .5 -.52 .05; Rg -.5 .52 .5 1 .05; O 0 0 .95 .41 | O 0 0 .84 .36
picnic = - R -1 -1 1 -.62; R -1 .62 1 1; R -1 -.46 1 .46 | N 2 -1 -.46 1 .46; L -1 -.15 1 -.15; L -1 .15 1 .15
desk metaldesk = b.02 | L -.4 -1 -.4 1; Rg -.12 -.4 .62 .4 .02
schooldesk = b.04 | L -.75 -.7 .75 -.7; Rg -.35 -.3 .4 .55
seoan = b.02 | Rg -.45 -.6 -.02 .6; Rg .02 -.6 .45 .6
vanity makeup = b.03 | Rg -.75 -1 .75 -.8; Ck -.55 -.9 .07; Ck 0 -.9 .07; Ck .55 -.9 .07; C -.72 .1 .22; C .7 .2 .3; Rn -.3 .1 .3 .7 .02
console chconsole = b.02 | L -1 .65 1 .65; N 3 -1 .65 1 1
nightstand oldnight = b.03 | L -1 .68 1 .68; Ck 0 .84 .07
dresser drawers olddrawer gothcom bandaji = b.02 | L -1 .68 1 .68; L 0 .68 0 1; Ck -.5 .84 .06; Ck .5 .84 .06
cabinet shoecab = b.02 | L -1 .68 1 .68; N 4 -1 .68 1 1
vcabinet gothcab chcab locker filing safebox = b.01 | L -1 .7 1 .7; L 0 .7 0 1; L -1 -1 1 .7; L 1 -1 -1 .7
wardrobe = b.01 | L -1 .75 1 .75; L 0 .75 0 1; Lk -.95 -.12 .95 -.12; L -.75 -.65 -.7 .45; L -.55 -.65 -.5 .45; L -.3 -.65 -.35 .45; L -.08 -.65 -.1 .45; L .2 -.65 .15 .45; L .42 -.65 .47 .45; L .7 -.65 .66 .45
shelf steelshelf dispshelf oldshelf woodshelves = | B -.96 -.7 .96 .8; L -1 -.7 1 -.7
wallshelf = | L -1 -.5 1 -.5
storeshelf = | L -1 0 1 0; N 7 -1 -1 1 0; N 6 -1 0 1 1; Rg -.7 -.8 -.45 -.2; Rg .15 .2 .5 .8
shelfrack metalrack = | X -1 -1 1 1; Ck -.92 -.85 .1; Ck .92 -.85 .1; Ck -.92 .85 .1; Ck .92 .85 .1
counter = b.03 | Ln 0 0; L -1 .35 1 .35; Rn -.8 -.7 -.35 .05 .03; C .1 -.35 .3; C .5 -.35 .3
register = b.03 | Rg -.92 -.7 .1 .7 .02; N 6 -.92 -.7 .1 .7; Rk .4 -.45 .8 -.25; Rn .4 -.1 .8 .5
cashreg = b.03 | Rg -.75 -.7 .75 -.2; N 4 -.7 0 .7 .8; M 3 -.7 0 .7 .8
coffeebar coffeecart = b.03 | Rg -.85 -.75 -.05 .35 .03; Ck -.6 .1 .12; Ck -.3 .1 .12; C .3 -.3 .25; C .65 -.3 .25; C .48 .35 .25
showcase cooler kimchifr = b.02 | Rg -.9 -.35 .9 .85; L -.9 .85 .9 -.35; N 3 -.9 -.35 .9 .85
fridge = b.03 | L -1 .72 1 .72; Lk .6 .86 .85 .86; X -1 -1 1 .72
kitchen = | Rg -.72 -.62 -.12 .62 .06; Ck -.42 0 .08; Lk -.42 -.85 -.42 -.35; Rn .22 -.8 .88 .8 .03; C .4 -.38 .28; C .7 -.38 .28; C .4 .38 .28; C .7 .38 .28; Ck .4 -.38 .06; Ck .7 -.38 .06; Ck .4 .38 .06; Ck .7 .38 .06
stove = b.02 | L -1 .75 1 .75; C -.45 -.45 .3; C .45 -.45 .3; C -.45 .25 .3; C .45 .25 .3; Ck -.45 -.45 .08; Ck .45 -.45 .08; Ck -.45 .25 .08; Ck .45 .25 .08; Ck -.6 .88 .06; Ck 0 .88 .06; Ck .6 .88 .06
washer = b.04 | L -1 -.7 1 -.7; C 0 .15 .68; C 0 .15 .5; Ck .75 -.85 .06
microwave = b.03 | Rg -.88 -.7 .45 .8; Ck .72 -.3 .1; Ck .72 .25 .1
toilet = - R -1 -1 1 -.5 .05; O 0 .22 .95 .78 | O 0 .26 .66 .56; Ck 0 -.75 .1
bathtub = b.1 | I .07; Ck -.78 0 .1; Lk -1 0 -.88 0
sink = b.1 | Og 0 .12 .72 .66; Ck 0 .1 .08; Lk 0 -.95 0 -.35
showerbooth = | X -1 -1 1 1; Cg -.55 -.55 .28; Ck 0 0 .06; I .04
watercooler purifier = b.04 | Cg 0 -.15 .62; C 0 -.15 .3; Lk -.4 .85 .4 .85
tv = b.02 | Rk -.72 -.12 .72 .06; Rn -.3 -.3 .3 .25; L -1 .75 1 .75
walltv = Rk -1 -1 1 1
projscreen = - Rk -1 -.12 1 .12 | L 0 -1 0 1; L -.6 1 0 0 .6 1
crt crt2 = - P -.6 -1 .6 -1 1 .3 1 1 -1 1 -1 .3 | L -1 .3 1 .3; Rk -.8 .8 .8 1
desktoppc = - Rk -.6 -.6 .6 -.42; R -.7 .1 .4 .75 .02; R .58 .2 .8 .7 .04 | L 0 -.42 0 -.1; N 8 -.7 .1 .4 .75; M 3 -.7 .1 .4 .75
laptop oldlaptop = b.01 | Rk -.95 -1 .95 -.75; Rg -.8 -.5 .8 .3; Rn -.25 .5 .25 .9
monitorcart = b.03 | Rk -.8 -.5 .8 -.3; Rn -.6 .1 .6 .7; Ck -.9 -.9 .07; Ck .9 -.9 .07; Ck -.9 .9 .07; Ck .9 .9 .07
printer = b.04 | Rn -.75 -.75 .75 .1; Rg -.5 .35 .5 1; Rk .5 -.95 .9 -.8
piano = | L -1 .1 1 .1; N 15 -1 .1 1 1; Rk -.8 .1 -.75 .62; Rk -.66 .1 -.61 .62; Rk -.4 .1 -.35 .62; Rk -.27 .1 -.22 .62; Rk -.13 .1 -.08 .62; Rk .14 .1 .19 .62; Rk .27 .1 .32 .62; Rk .54 .1 .59 .62; Rk .67 .1 .72 .62; Rk .8 .1 .85 .62; Rg -.35 -.75 .35 -.45
synth = b.03 | L -.95 0 .95 0; N 15 -.95 0 .95 .95; Ck -.7 -.5 .12; Ck -.45 -.5 .12; Rg -.2 -.75 .3 -.25; Ck .55 -.5 .12; Ck .8 -.5 .12
djbooth = b.03 | C -.55 .1 .62; Ck -.55 .1 .1; C .55 .1 .62; Ck .55 .1 .1; Rg -.12 -.6 .12 .75
turntable = b.02 | C -.2 0 .8; C -.2 0 .3; Ck -.2 0 .06; Lk .8 -.7 .75 .2 .4 .5
drums = - C -.05 .15 .62; C -.62 -.05 .34; C .62 .12 .4; C -.3 -.52 .3; C .28 -.52 .3; C -.72 .68 .3; C .75 -.66 .34; C 0 -.86 .2 | C -.05 .15 .5; Ck .75 -.66 .05; Ck -.72 .68 .05
guitar = - O 0 .5 .85 .46; O 0 .02 .62 .34; R -.14 -1 .14 .2 | C 0 .3 .26; Lk -.4 .72 .4 .72
amp speaker = b.03 | C 0 .1 .62; C 0 .1 .25; L -1 .78 1 .78
micstand boomstand = - Ck 0 0 .1 | Sk 0 0 .9 3; Lk 0 0 0 1
rug = | I .08; I .14
crosswalk = - | Rn -1 -1 -.8 1; Rn -.6 -1 -.4 1; Rn -.2 -1 0 1; Rn .2 -1 .4 1; Rn .6 -1 .8 1
manhole = o | J .05; M 5 -.6 -.6 .6 .6; N 5 -.6 -.6 .6 .6
curtain medcurtain clothesline = - Z -1 0 1 0 12
fence giwadam = - Rg -1 -.3 1 .3; Rk -1 -1 -.94 1; Rk -.03 -1 .03 1; Rk .94 -1 1 1 | N 14 -1 -.3 1 .3
guardrail concbarrier barrier2 barricade cubicle policeline = b.02 | L -1 0 1 0; L -.8 1 -.5 -1; L -.35 1 -.05 -1; L .1 1 .4 -1; L .55 1 .85 -1
bike = - O 0 -.62 .12 .36; O 0 .62 .12 .36; Lk 0 -.62 0 .55; Lk -.9 .38 -.55 .3 .55 .3 .9 .38; O 0 -.3 .22 .12 | Lk -.35 -.12 .35 -.12
motorbike = - Og 0 -.7 .2 .3; Og 0 .72 .18 .28; P -.3 -.6 .3 -.6 .42 .1 .22 .45 -.22 .45 -.42 .1; Lk -.95 .3 -.5 .4 .5 .4 .95 .3 | Og 0 -.25 .28 .25; O 0 .18 .26 .14; Ck 0 .55 .12
kickboard = - R -.28 -.8 .28 .6 .06; Lk -.95 .72 .95 .72; Ck 0 .88 .14 | L -.12 -.7 -.12 .5; L .12 -.7 .12 .5
car taxi policecar coveredcar = - Rg -1.06 .2 -.9 .27 .04; Rg .9 .2 1.06 .27 .04; R -.94 -1 .94 1 .45 | Pg -.76 .36 .76 .36 .62 .1 -.62 .1; Pg -.72 -.72 .72 -.72 .6 -.48 -.6 -.48; Rn -.62 -.48 .62 .1 .12; L -.7 .42 -.6 .92; L .7 .42 .6 .92; L -.88 .8 -.62 .95; L .88 .8 .62 .95
van ambulance = - Rg -1.06 .5 -.92 .57 .04; Rg .92 .5 1.06 .57 .04; R -.95 -1 .95 1 .3 | Pg -.82 .74 .82 .74 .7 .52 -.7 .52; Rn -.75 -.92 .75 .52 .08; L 0 -1 0 -.92; L -.5 -.4 .5 -.4; L -.5 .1 .5 .1
bus = - Rg -1.06 .84 -.94 .9; Rg .94 .84 1.06 .9; R -.97 -1 .97 1 .25 | Rg -.85 .92 .85 .97; Rn -.35 .3 .35 .55 .05; Rn -.35 -.6 .35 -.35 .05; L -.9 -.95 -.9 .9; L .9 -.95 .9 .9
truck = - R -.88 .42 .88 1 .2; R -1 -1 1 .36 | Pg -.72 .86 .72 .86 .62 .68 -.62 .68; M 6 -1 -1 1 .36; I .06
boat = - P -.75 -1 .75 -1 1 -.1 .7 .6 0 1 -.7 .6 -1 -.1 | Pn -.6 -.9 .6 -.9 .78 -.1 .55 .5 0 .82 -.55 .5 -.78 -.1; Rg -.78 -.5 .78 -.36; Rg -.76 .1 .76 .24
wheelchair = - R -.7 -.6 .7 .4 .05; Rk -1 -.75 -.82 .3 .05; Rk .82 -.75 1 .3 .05; R -.6 .62 -.1 .95 .04; R .1 .62 .6 .95 .04 | Rg -.7 -.6 .7 -.42; L -.7 -.6 -.7 -.95; L .7 -.6 .7 -.95
cart = - P -.85 -.7 .85 -.7 .65 1 -.65 1 | N 5 -.65 -.6 .65 .9; M 6 -.72 -.6 .72 .9; Lk -.9 -.92 .9 -.92
handtruck storagecart toolcart rearcar = b.03 | Lk -1 -1 1 -1; I .06; Ck -.9 .85 .08; Ck .9 .85 .08; M 4
tent = - P -1 -1 1 -1 1 1 -1 1 | X -1 -1 1 1; Pg -.35 1 0 .1 .35 1
gazebo canopy = | X -1 -1 1 1; I .15; Ck -.94 -.94 .05; Ck .94 -.94 .05; Ck -.94 .94 .05; Ck .94 .94 .05
stall marketstall = | L -1 .35 1 .35; N 9 -1 -1 1 .35; Rg -.85 .5 .85 .9
busstop = | L -1 -.85 1 -.85; Rg -.6 -.7 .6 -.3 .03; Ck -.92 .8 .06; Ck .92 .8 .06
slide = - Rg -.8 -1 .8 -.5; R -.55 -.5 .55 1 .08 | M 5 -.8 -1 .8 -.5; L -.35 -.5 -.35 .95; L .35 -.5 .35 .95; L 0 -.1 0 .6 -.18 .45; L 0 .6 .18 .45
swing = - Lk -1 -1 -1 1; Lk 1 -1 1 1; Lk -1 0 1 0; Rg -.62 -.16 -.2 .16; Rg .2 -.16 .62 .16
seesaw = - R -.5 -1 .5 1 .04; Rg -1 -.05 1 .05 | L -1 -.72 1 -.72; L -1 .72 1 .72
fountain = o | J .15; J .55; Ck 0 0 .08; S 0 0 .4 8 .2
aquarium = b.02 | I .04; Og -.3 -.1 .16 .22; L -.46 -.1 -.56 -.35 -.56 .15 -.46 -.1; Og .4 .2 .13 .18; L .53 .2 .62 -.02 .62 .42 .53 .2
fireplace masonry = | Pk -.55 1 -.4 .1 .4 .1 .55 1; L -1 .6 -.5 .6; L 1 .6 .5 .6
heater radiator = b.02 | N 9
acunit = b.03 | C -.2 0 .78; Sn -.2 0 .7 6; Ck -.2 0 .1; N 3 .5 -.9 .95 .9
acstand acwall = b.05 | L -.85 .5 .85 .5; L -.85 .75 .85 .75
generator = b.05 | Rg -.75 -.6 .2 .6 .04; N 5 -.75 -.6 .2 .6; C .6 0 .35; Lk -1 -.85 1 -.85
vending atm phonebooth arcade clawmachine karaoke ticketgate gaspump = b.03 | L -1 .72 1 .72; Rg -.8 -.8 .45 .5; Ck .75 .1 .08; Rk -.6 .8 .3 .92
whiteboard chalkboard menuboard wetfloor = - Rk -1 -.14 1 .14; Lk -.8 -1 -.8 1; Lk .8 -1 .8 1
mirror = - R -1 -.35 1 .15 | L -.8 .15 -.35 -.35; L -.2 .15 .25 -.35; L .4 .15 .85 -.35; L 0 -.35 0 -1
backdrop greenscreen ledwall = - Rk -1 -.98 1 -.86 | Rg -.94 -.86 .94 1; L -.94 -.4 .94 -.4
easel = - Lk -.8 .7 0 -.9 .8 .7; Rk -.95 .15 .95 .35
podium = - P -1 -1 1 -1 .8 1 -.8 1 | Rg -.55 -.5 .55 .4; Lk 0 .4 0 .75
judgebench = | I .12; Rg -.2 -.75 .2 .1 .05; L -1 .5 1 .5
serverrack powerbox utilbox = | L -1 .8 1 .8; M 7 -.8 -.85 .8 .65
hanger = - Lk -1 0 1 0; Lk -1 -1 -1 1; Lk 1 -1 1 1 | L -.8 -.7 -.75 .7; L -.6 -.7 -.62 .7; L -.4 -.7 -.35 .7; L -.18 -.7 -.2 .7; L .05 -.7 .02 .7; L .28 -.7 .3 .7; L .5 -.7 .46 .7; L .74 -.7 .76 .7
mannequin = - O 0 0 1 .62; Cg 0 .05 .62
screenpanel byeongpung = - Y -1 0 1 0 6
grandclock mantelclock = b.02 | L -1 .6 1 .6; C 0 -.15 .5; L 0 -.5 0 -.15 .28 -.15
billboard shopsign banner = Rk -1 -.4 1 .4 | L -.9 -1 -.9 1; L .9 -1 .9 1
pillar = Rg -1 -1 1 1 | X -1 -1 1 1
riser = | I .05; L -1 -1 1 1
ladder woodladder = - Lk -1 -1 -1 1; Lk 1 -1 1 1; L -1 -.7 1 -.7; L -1 0 1 0; L -1 .7 1 .7
crate crate2 plasticcrate milcrate chest toolchest flightcase pallet = | I .04; M 4
apple cardboard cement sandbag = b.02 | L -1 0 1 0; L -.2 -1 -.2 1
carrier suitcase medbox backpack = b.06 | I .04; Lk -.3 -.6 .3 -.6; L -1 .35 1 .35
ottoman cushion pillows = b.12 | X -.88 -.88 .88 .88; Ck 0 0 .08
log deadtrunk = b.2 | O -.94 0 .05 .8; L -.8 -.3 .7 -.35; L -.6 .2 .9 .25
tyre lifebuoy = o | J .1
examtable = b.05 | L -1 -.55 1 -.55; Rg -.6 -.95 .6 -.65 .05
pooltable = b.1 | I .12; Ck -.93 -.88 .11; Ck 0 -.9 .1; Ck .93 -.88 .11; Ck -.93 .88 .11; Ck 0 .9 .1; Ck .93 .88 .11; Cg .4 0 .07; Cg .48 -.08 .07; Cg .48 .08 .07; Cg -.45 0 .07
pingpong = b.02 | L -1 0 1 0; Lk 0 -1.08 0 1.08
hoop = - Lk 0 -1 0 .1; Rk -1 .1 1 .18; C 0 .52 .32; Rg -.35 -1 .35 -.7
treadmill = b.06 | Rg -.68 -.95 .68 .55; Lk -.85 .75 .85 .75; M 5 -.68 -.95 .68 .55
benchpress = - Rg -.2 -.7 .2 1 .04; Lk -1 -.45 1 -.45; Rk -.86 -.8 -.78 -.1; Rk .78 -.8 .86 -.1
dumbbells = | N 6; Rk -.92 -.5 -.74 .5; Rk -.58 -.5 -.42 .5; Rk -.25 -.5 -.08 .5; Rk .08 -.5 .25 .5; Rk .42 -.5 .58 .5; Rk .74 -.5 .92 .5
chess = | I .05; N 8 -.8 -.8 .8 .8; M 8 -.8 -.8 .8 .8
spinwheel = - C 0 -.3 .95; R -.4 .1 .4 1 .03 | C 0 -.3 .2; S 0 -.3 .9 8
bin trashcan recycle trashbag basket = b.1 | O 0 0 .72 .72; L -.4 0 .4 0
mailbox payphone mailboxes = b.05 | L -.6 .5 .6 .5; Rk -.55 .75 .55 .9
firealarm extinguisher = o | Ck 0 0 .4
onggi = - C -.6 -.4 .58; C .05 -.45 .52; C .66 -.4 .5; C -.35 .45 .5; C .32 .45 .52 | C -.6 -.4 .3; C .05 -.45 .28; C .66 -.4 .25; C -.35 .45 .25; C .32 .45 .28
hansang tableset teaset = b.05 | C -.5 -.1 .35; C .05 -.2 .3; C .5 0 .35; C -.15 .5 .2; Lk .85 -.6 .85 .6
rails dollytrack = - Lk -.6 -1 -.6 1; Lk .6 -1 .6 1 | M 10 -.95 -1 .95 1
trussgate trussbar pipegrid = | Y -1 0 1 0 14
windmachine exhaustfan = b.1 | C 0 0 .9; S 0 0 .85 6; Ck 0 0 .12
fogger cablereel hose = b.08 | C 0 0 .72; C 0 0 .4; Ck 0 0 .12
parkbar = - Rg .82 -1 1 1 .04; Lk -1 0 .82 0
castledoor irongate = | N 8; L 0 -1 0 1
barber = - R -.9 -.75 .9 .35 .12; Rg -.4 .5 .4 1 .06; Rk -.35 -1 .35 -.82 .04 | Rn -.6 -.5 .6 .35 .06
cafe roundtable coffeeround roundwood sidetall drumtable soban = o | J .06
stool barchair metalstool plasticstool shopstool chstool foldstool stump = o | J .05; J .1
parasol umbrella = T 0 0 1 .93 8 | Sn 0 0 .95 8; Ck 0 0 .05
cone = Rg -1 -1 1 1 .03 | C 0 0 .7; C 0 0 .4; Ck 0 0 .15
hydrant bollard gardenlamp buoy = o | J .06; Ck 0 0 .25
floorlamp tablelamp hanjilamp walllamp pendant1 pendant2 paperlamp chand1 chand2 chand3 downlight surglamp chlamp cheongsa lantern oillamp roomlight stonelantern sconce sconce2 seclight woodlantern desklamp = o | J .05; X -.7 -.7 .7 .7
cstand ivstand coatstand antenna floodlight = - Ck 0 0 .16 | Sk 0 0 .95 3; C 0 0 .4
tubelamp caged ledbar neontext neonopen neonheart exitsign tracklight stringlights = | L -.9 0 .9 0
campfire candles candle stove2 coalstove = o | T 0 0 .72 .3 8; Ck 0 0 .12
barrel winebarrel watertank propane onggi1 pot bowl bucket kettle ricecooker = o | J .04; Cg 0 0 .35
fan ceilfan = - C 0 0 .98 | Qg 0 0 .85 4; Ck 0 0 .14
snowman = - C 0 0 1; C 0 0 .6 | Ck -.12 .3 .06; Ck .12 .3 .06; Lk 0 .3 0 .6
beanbag = W 0 0 1 7 | O 0 -.1 .55 .5
discoball basketball = o | L -1 0 1 0; L 0 -1 0 1; O 0 0 .5 .98
cake carrotcake = o | S 0 0 .9 8; J .02
statue bust = o | Cg 0 0 .5; X -.35 -.35 .35 .35
punchbag vase1 vase2 vase3 = o | J .04
rock boulder cliff = P -.9 -.35 -.45 -.95 .3 -1 .85 -.5 1 .2 .55 .9 -.2 1 -.8 .6 | L -.45 -.95 -.2 -.2 -.8 .6; L -.2 -.2 .45 -.05 1 .2; L .45 -.05 .55 .9
plant bigplant houseplant smallplant hangplant = - | Ce 0 0 .3; Qe 0 0 1 9
flowers = - | Qe 0 0 1 5; Ce 0 0 .22
tree = We 0 0 1 11 | Se 0 0 .72 7; Ce 0 0 .1
bush = We 0 0 1 9 | We -.25 -.1 .45 7; We .35 .15 .35 6
pine xmastree = Te 0 0 1 .72 14 | Te 0 0 .68 .46 12; Te 0 0 .36 .2 10
palm = - | Qe 0 0 1 8; Ce 0 0 .1
hedge flowerbed planter planterbox = b.06 | G
chair diningchair monobloc schoolchair rocking = b.08 | I .04; Rg -1 -1 1 -.72 .05
armchair modernarm greenchair chchair lounge throne = b.12 | Rg -1 -1 1 -.55 .1; Rg -1 -.55 -.7 .95 .06; Rg .7 -.55 1 .95 .06
officechair = - Sk 0 0 .98 5; R -.72 -.6 .72 .75 .12; Rg -.72 -.92 .72 -.62 .08 | L -.88 -.3 -.88 .35; L .88 -.3 .88 .35
director campchair = - Rg -.85 -1 .85 -.72; R -.72 -.72 .72 .9; Rk -1 -.8 -.8 .9; Rk .8 -.8 1 .9 | X -.72 -.72 .72 .9
bench paintedbench pew = b.02 | Rg -1 -1 1 -.7; L -1 -.3 1 -.3; L -1 .1 1 .1; L -1 .5 1 .5
books = - Rg -1 -1 1 1 | N 9
espresso = b.04 | L -1 -.3 1 -.3; Ck -.45 .2 .16; Ck .45 .2 .16; L -.8 .75 .8 .75
takeout wine soju goblets = - C -.5 0 .75; C .5 0 .75 | Ck -.5 0 .3; Ck .5 0 .3
jug = - O -.15 0 .8 .95; O .8 0 .2 .5 | O -.15 0 .55 .62
cutboard = b.03 | Cn .8 0 .14
blackboard = - Rk -1 -1 1 .1 | R -1 .1 1 1
boombox radio = b.02 | C -.62 .1 .6; C .62 .1 .6; Rg -.25 -.5 .25 .6
photocam camcorder beamer projector8 cctv = - R -1 -1 1 .35 .02; Rg -.4 .35 .4 1 .02 | C 0 -.3 .35
binder clipboard = b.01 | L -.7 -.5 .7 -.5; L -.7 -.1 .7 -.1; L -.7 .3 .7 .3
pens = - Lk -1 -.6 1 -.2; Lk -.9 .1 .9 .5; Lk -.8 .9 1 .3
boots = - R -.95 -1 -.1 1 .06; R .1 -1 .95 1 .06 | O -.52 -.5 .3 .35; O .52 -.5 .3 .35
megaphone = - P -.3 -.35 -.3 .35 -1 1 -1 -1; R -.3 -.35 1 .35
microscope drillpress = b.03 | C 0 .25 .5; Ck 0 .25 .15; Rg -.4 -1 .4 -.45
chemset = - C -.75 0 .7; C -.2 .2 .6; C .3 -.2 .7; C .78 .15 .6 | Ck -.75 0 .25; Ck -.2 .2 .2; Ck .3 -.2 .25; Ck .78 .15 .2
dryrack = - Lk -1 -1 -1 1; Lk 1 -1 1 1 | M 9
ecg = - Sk 0 .1 .95 5; Rk -.6 -.3 .6 0 .03
crutches broom = - Lk -.7 -1 -.7 1; Lk .7 -1 .7 1 | L -.95 -.8 -.45 -.8; L .45 -.8 .95 -.8
pyeongsang = b.02 | M 9; Ck -.9 -.85 .06; Ck .9 -.85 .06; Ck -.9 .85 .06; Ck .9 .85 .06
bbqduct = o | J .04; Ck 0 0 .2
gasmeter pipeswall duct = b.02 | L -1 -.4 1 -.4; L -1 .4 1 .4; N 5
fireescape = b.01 | N 12 -.6 -1 .6 1; L -.6 -1 -.6 1; L .6 -1 .6 1
slate = b.01 | L -1 -.2 1 -.2; N 6 -1 -1 1 -.2
console8 = b.02 | L -1 -.2 1 -.2; Ck -.5 .4 .15; Ck .5 .4 .15
lifejacket alarm croissant jerrycan = b.04 | L 0 -1 0 1
straps = - Lk -1 0 1 0 | Cn -.8 0 1; Cn -.4 0 1; Cn 0 0 1; Cn .4 0 1; Cn .8 0 1
vertsign = Rk -1 -1 1 1
welder = b.03 | C -.42 -.1 .5; C .42 -.1 .5; Lk -.8 .85 .8 .85
busseat planeseat subwayseat = b.05 | Rg -1 -1 1 -.62 .05; Vs
`;
const PLAN_KINDS = new Map(
    Object.entries({
      bed: 'bed hospitalbed bunkbed crib daybed ironbed gothbed bedding',
      sofa: 'sofa booth sofa2 sofa3 sofa4 chsofa',
      pole: 'lamp oldstreetlamp streetsign trafficlight utilpole arclamp',
    }).flatMap(([k, L]) => L.split(' ').map(t => [t, k])),
  ),
  planKind = t => PLAN_KINDS.get(t) || 'sym';
const PLAN_SYM = (() => {
  const M = new Map(),
    marks = t =>
      t
        .split(';')
        .map(q => q.trim())
        .filter(Boolean)
        .map(q => {
          const [h, ...n] = q.split(/\s+/);
          return { m: h[0], f: h.slice(1), n: n.map(Number) };
        });
  for (const l of PLAN_SYMS.trim().split('\n')) {
    const [ids, body] = l.split(' = ');
    if (!body) continue;
    let [out, more = ''] = body.includes('|') ? body.split('|') : [body, ''];
    out = out.trim();
    const b = /^(b[\d.]+|o|-)\s*/.exec(out),
      v = { base: b ? b[1] : out ? '-' : 'b.015', out: marks(b ? out.slice(b[0].length) : out), more: marks(more) };
    for (const t of ids.trim().split(' ')) M.set(t, v);
  }
  return M;
})();
const PLAN_FILL = { g: '#ECECE9', k: '#6A6B70', e: '#EAF1EA' },
  PLAN_THIN = '#A3A4A8',
  PLAN_LEAF = '#7C9C84';
// a pole: where its foot stands and how thick it is, and from where to where its arm or its board goes (m, from the middle)
const PLAN_POLES = {
  lamp: [0, 0, 0.13, 0, 0, 0, 0.7],
  oldstreetlamp: [0, 0, 0.15],
  streetsign: [0, 0, 0.06, -0.3, 0, 0.3, 0],
  trafficlight: [0, -0.13, 0.13, 0, -0.13, 0, 0.26],
  utilpole: [0, -0.2, 0.19, -0.9, -0.2, 0.9, -0.2],
  arclamp: [0, -0.65, 0.17, 0, -0.65, 0, 0.65],
};
function planPiece(ctx, X, Y, k, o) {
  const b = boxOf(o),
    a = (b.yaw || 0) * DEG,
    w = b.w,
    d = b.d,
    P = (u, v) => [X(b.x + u * Math.cos(a) + v * Math.sin(a)), Y(b.z - u * Math.sin(a) + v * Math.cos(a))],
    kind = planKind(o.type),
    small = Math.min(w, d),
    big = small * k > 9 || (small * k > 5 && Math.max(w, d) * k > 40),
    path = (Q, shut) => {
      ctx.beginPath();
      Q.forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q)));
      if (shut) ctx.closePath();
    },
    ln = (...L) => {
      path(L.map(q => P(...q)));
      ctx.stroke();
    },
    shape = Q => {
      path(Q, true);
      ctx.fill();
      ctx.stroke();
    };
  const box = (u0, v0, u1, v1, r = 0) => {
      const R = Math.max(0, Math.min(r, (u1 - u0) / 2, (v1 - v0) / 2)),
        C = [
          [u1 - R, v1 - R, 0],
          [u0 + R, v1 - R, 1],
          [u0 + R, v0 + R, 2],
          [u1 - R, v0 + R, 3],
        ],
        n = clamp(Math.ceil(Math.sqrt(R * k) * 1.6), 4, 24),
        Q = [];
      for (const [cu, cv, q] of C)
        for (let i = 0; i <= (R ? n : 0); i++) {
          const g = ((q + i / n) * Math.PI) / 2;
          Q.push(P(cu + Math.cos(g) * R, cv + Math.sin(g) * R));
        }
      shape(Q);
    },
    oval = (cu, cv, ru, rv) => {
      if (ru <= 0 || rv <= 0) return;
      const c = P(cu, cv),
        e = P(cu + 1, cv);
      ctx.beginPath();
      ctx.ellipse(...c, ru * k, rv * k, Math.atan2(e[1] - c[1], e[0] - c[0]), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    };
  ctx.lineWidth = 1;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = PLAN_LINE;
  ctx.fillStyle = '#fff';
  const low = b.h < 0.05,
    S = PLAN_SYM.get(o.type);
  if (o.type === 'rail') return ln([-w / 2, 0], [w / 2, 0]);
  if (o.type === 'cyl') return oval(0, 0, w / 2, d / 2);
  if (['steps', 'stairs', 'ramp'].includes(o.type)) {
    box(-w / 2, -d / 2, w / 2, d / 2);
    const n = o.type === 'steps' ? stepsN(o) : o.type === 'stairs' ? 9 : 0,
      e = Math.min(w, d) * 0.12;
    for (let i = 1; i < n && (d * k) / n > 3; i++) ln([-w / 2, d / 2 - (d * i) / n], [w / 2, d / 2 - (d * i) / n]);
    ln([0, d * 0.36], [0, -d * 0.36]);
    return ln([-e, -d * 0.36 + e], [0, -d * 0.36], [e, -d * 0.36 + e]);
  } // the arrow goes up
  if (kind === 'pole') {
    const s = d / PROPS[o.type].d,
      [u, v, r, ...q] = PLAN_POLES[o.type].map(n => n * s);
    if (q.length) ln([q[0], q[1]], [q[2], q[3]]);
    return oval(u, v, r, r);
  }
  if (kind === 'sofa') {
    const r = 0.09,
      q = clamp(d * 0.26, 0.12, 0.26),
      s = clamp(w * 0.1, 0.1, 0.22),
      n = Math.max(1, Math.round((w - 2 * s) / 0.72)),
      c = (w - 2 * s) / n;
    if (!big) return box(-w / 2, -d / 2, w / 2, d / 2, r);
    ctx.fillStyle = PLAN_FILL.g;
    ctx.strokeStyle = PLAN_THIN;
    box(-w / 2, -d / 2, w / 2, -d / 2 + q, r);
    for (const u of [-w / 2, w / 2 - s]) box(u, -d / 2 + q * 0.7, u + s, d / 2, r);
    ctx.fillStyle = '#fff';
    for (let i = 0; i < n; i++) box(-w / 2 + s + c * i, -d / 2 + q, -w / 2 + s + c * (i + 1), d / 2 - 0.02, 0.06);
    ctx.strokeStyle = PLAN_LINE;
    ctx.fillStyle = 'transparent';
    return box(-w / 2, -d / 2, w / 2, d / 2, r);
  } // a back, two arms and a cushion for everyone
  if (kind === 'bed') {
    if (!big) return box(-w / 2, -d / 2, w / 2, d / 2, 0.05);
    const long = d >= w,
      n = (long ? w : d) > 1.25 ? 2 : 1,
      A = long ? w : d,
      B = long ? d : w,
      p = (u, v) => (long ? [u, v] : [v, u]),
      m = 0.09,
      v = -B / 2 + Math.min(0.6, B * 0.34),
      c = Math.min(A, B) * 0.32;
    ctx.strokeStyle = PLAN_THIN;
    ctx.fillStyle = PLAN_FILL.g;
    shape(
      [
        [-A / 2, v],
        [A / 2, v],
        [A / 2, B / 2],
        [-A / 2, B / 2],
      ].map(q => P(...p(...q))),
    );
    ctx.fillStyle = '#fff';
    shape(
      [
        [A / 2 - c, v],
        [A / 2, v],
        [A / 2, v + c],
      ].map(q => P(...p(...q))),
    );
    shape(
      [
        [A / 2 - c, v],
        [A / 2 - c, v + c * 0.9],
        [A / 2, v + c],
      ].map(q => P(...p(...q))),
    ); // the blanket, a corner of it turned back
    for (let i = 0; i < n; i++) {
      const u0 = -A / 2 + (A * i) / n + m,
        u1 = -A / 2 + (A * (i + 1)) / n - m,
        v0 = -B / 2 + 0.1,
        v1 = v0 + Math.min(0.36, B * 0.2);
      box(...p(u0, v0), ...p(u1, v1), 0.08);
    }
    ctx.strokeStyle = PLAN_LINE;
    ctx.fillStyle = 'transparent';
    return box(-w / 2, -d / 2, w / 2, d / 2, 0.05);
  }
  const U = w / 2,
    V = d / 2,
    m0 = Math.min(U, V),
    p = (u, v) => P(u * U, v * V),
    base = S ? S.base : 'b.015',
    plain = low ? '#CFCDC6' : PLAN_LINE,
    ring = (u, v, n, at) =>
      Array.from({ length: n }, (_, i) => {
        const g = ((i + 0.5) / n) * Math.PI * 2,
          r = at(i, g);
        return p(u + Math.sin(g) * r, v - Math.cos(g) * r);
      });
  const mark = ({ m, f, n }, line) => {
    const fill = f.replace(/[^gkne]/g, '')[0];
    ctx.strokeStyle = fill === 'e' ? PLAN_LEAF : fill === 'k' ? PLAN_FILL.k : line;
    ctx.fillStyle = fill === 'n' ? 'transparent' : PLAN_FILL[fill] || '#fff';
    const cut = (a, along) => {
      const [c, u0 = -1, v0 = -1, u1 = 1, v1 = 1] = a;
      if (((along ? (u1 - u0) * U : (v1 - v0) * V) * k) / c < 3) return;
      for (let i = 1; i < c; i++) {
        const t = i / c,
          u = u0 + (u1 - u0) * t,
          v = v0 + (v1 - v0) * t;
        path(along ? [p(u, v0), p(u, v1)] : [p(u0, v), p(u1, v)]);
        ctx.stroke();
      }
    };
    const pairs = q => q.reduce((A, x, i) => (i % 2 ? A[A.length - 1].push(x) : A.push([x]), A), []);
    if (m === 'R') box(n[0] * U, n[1] * V, n[2] * U, n[3] * V, n[4] || 0);
    else if (m === 'O') oval(n[0] * U, n[1] * V, n[2] * U, n[3] * V);
    else if (m === 'C') oval(n[0] * U, n[1] * V, n[2] * m0, n[2] * m0);
    else if (m === 'L') {
      path(pairs(n).map(q => p(...q)));
      ctx.stroke();
    } else if (m === 'P') shape(pairs(n).map(q => p(...q)));
    else if (m === 'X') {
      path([p(n[0], n[1]), p(n[2], n[3])]);
      ctx.stroke();
      path([p(n[2], n[1]), p(n[0], n[3])]);
      ctx.stroke();
    } else if (m === 'N') cut(n, true);
    else if (m === 'M') cut(n, false);
    else if (m === 'I') {
      const i = Math.min(n[0], m0 * 0.4);
      ctx.fillStyle = 'transparent';
      box(-U + i, -V + i, U - i, V - i, Math.max(0, parseFloat(base.slice(1)) - i) || 0);
    } else if (m === 'J') {
      const i = Math.min(n[0], m0 * 0.7);
      ctx.fillStyle = 'transparent';
      oval(0, 0, U - i, V - i);
    } else if (m === 'B') {
      const [u0, v0, u1, v1] = n;
      let u = u0,
        i = 0;
      const T = [0.05, 0.035, 0.06, 0.04, 0.03, 0.055, 0.045];
      if (0.045 * k < 3) return cut([Math.max(2, Math.round(w / 0.16)), ...n], true);
      while (u < u1) {
        const t = T[i % 7] / U,
          e = Math.min(u1, u + t),
          h = [0, 0.18, 0.06, 0.26, 0.1][i % 5];
        if (i % 9 !== 8) {
          ctx.fillStyle = i % 4 ? '#fff' : PLAN_FILL.g;
          box(u * U, v0 * V, e * U, (v1 - h) * V);
        }
        u = e;
        i++;
      }
    } else if (m === 'S') {
      const [u, v, r, c, r0 = 0] = n;
      for (let i = 0; i < c; i++) {
        const g = (i / c) * Math.PI * 2,
          q = r => P(u * U + Math.sin(g) * r * m0, v * V + Math.cos(g) * r * m0);
        path([q(r0), q(r)]);
        ctx.stroke();
      }
    } else if (m === 'T') shape(ring(n[0], n[1], n[4] * 2, i => (i % 2 ? n[3] : n[2])));
    else if (m === 'W') {
      const [u, v, r, c] = n;
      shape(ring(u, v, c * 8, (i, g) => r * (0.9 + 0.1 * Math.abs(Math.sin((g * c) / 2)) * 1)));
    } // a crown of round leaves
    else if (m === 'Q') {
      const [u, v, r, c] = n;
      for (let i = 0; i < c; i++) {
        const g = (i * Math.PI * 2) / c,
          L = r * (i % 2 ? 0.82 : 1) * m0,
          W = Math.min(0.24, 0.9 / c) * r * m0 * 1.6,
          q = (s, t) => P(u * U + Math.sin(g) * s + Math.cos(g) * t, v * V + Math.cos(g) * s - Math.sin(g) * t);
        ctx.beginPath();
        ctx.moveTo(...q(0, 0));
        ctx.quadraticCurveTo(...q(L * 0.55, W), ...q(L, 0));
        ctx.quadraticCurveTo(...q(L * 0.55, -W), ...q(0, 0));
        ctx.fill();
        ctx.stroke();
        if (L * k > 14) {
          path([q(0, 0), q(L * 0.8, 0)]);
          ctx.stroke();
        }
      }
    } else if (m === 'Z') {
      const [u0, , u1, , c] = n,
        t = Math.max(8, Math.round(w / 0.16)) * 6,
        Q = [];
      for (let i = 0; i <= t; i++) Q.push(p(u0 + ((u1 - u0) * i) / t, Math.sin((i / 6) * Math.PI) * 0.9));
      path(Q);
      ctx.stroke();
    } else if (m === 'Y') {
      const c = Math.max(n[4], 2),
        Q = [];
      for (let i = 0; i <= c; i++) Q.push(p(-1 + (2 * i) / c, i % 2 ? 1 : -1));
      path(Q);
      ctx.stroke();
    } else if (m === 'G') {
      const c = Math.max(1, Math.round(w / d)),
        r = (Math.min(w / c, d) * 0.42) / m0;
      ctx.strokeStyle = PLAN_LEAF;
      ctx.fillStyle = PLAN_FILL.e;
      for (let i = 0; i < c; i++) mark({ m: 'Q', f: 'e', n: [-1 + (2 * i + 1) / c, 0, r, 6] }, line);
    } else if (m === 'V') {
      const c = Math.max(1, Math.round(w / 0.5));
      cut([c], true);
    }
  };
  if (base === 'o') oval(0, 0, U, V);
  else if (base[0] === 'b') {
    if (low) ctx.fillStyle = 'rgba(255,255,255,.55)';
    ctx.strokeStyle = plain;
    box(-U, -V, U, V, parseFloat(base.slice(1)));
  }
  if (!S) return;
  if (base === '-' && !S.out.length && !big) return oval(0, 0, U, V);
  for (const q of S.out) mark(q, plain);
  if (big) for (const q of S.more) mark(q, low ? '#DAD8D2' : PLAN_THIN);
  ctx.lineWidth = 1;
}
// a wall is one solid black line, however thick it is built; a door is a gap in it with its leaf and swing, a window a slim box of two panes
// the middle line of every wall, each end carried to the line of the wall it meets so that corners close
function wallLines() {
  const S = state.set.props
    .filter(p => p.type === 'wall' || p.type === 'flat')
    .map(p => {
      const q = propDims(p),
        a = (p.yaw || 0) * DEG;
      return {
        x: p.x,
        z: p.z,
        ux: Math.cos(a),
        uz: -Math.sin(a),
        h: q.w / 2,
        d: p.type === 'wall' ? q.d : 0.05,
        c: p.type === 'wall' ? q.d / 2 : 0,
        id: p.id,
      };
    });
  return S.map(w =>
    Object.assign(
      [-1, 1].map(e => {
        let best = null;
        for (const o of S) {
          const det = w.ux * o.uz - w.uz * o.ux;
          if (o === w || Math.abs(det) < 0.05) continue;
          const dx = o.x - w.x,
            dz = o.z - w.z,
            t = (dx * o.uz - dz * o.ux) / det,
            v = (dx * w.uz - dz * w.ux) / det,
            off = Math.abs(t - e * w.h);
          if (off < 0.75 * (w.d + o.d) && Math.abs(v) < o.h + o.d && (!best || off < best.off)) best = { t, off };
        }
        const t = best ? best.t : e * (w.h - w.c);
        return { x: w.x + w.ux * t, z: w.z + w.uz * t };
      }),
      { id: w.id },
    ),
  );
}
const planMarked = () => !build.pts.length && !placing && !!build.id && buildSeen(),
  planHot = () => [...new Set([...chosen().map(o => o.id), ...(planMarked() ? [build.id] : [])])]; // the piece just drawn is marked like a chosen one
function planWalls(ctx, X, Y, k) {
  const rm = roomInfo(),
    L = state.set.props,
    th = 7 / k,
    ring = Q => {
      Q.forEach((q, i) => (i ? ctx.lineTo(X(q.x), Y(q.z)) : ctx.moveTo(X(q.x), Y(q.z))));
      ctx.closePath();
    };
  ctx.fillStyle = ctx.strokeStyle = PLAN_WALL;
  ctx.lineJoin = 'miter';
  if (rm) {
    const t = ROOM_T / 2;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ring([
      { x: rm.x0 - t, z: rm.z0 - t },
      { x: rm.x1 + t, z: rm.z0 - t },
      { x: rm.x1 + t, z: rm.z1 + t },
      { x: rm.x0 - t, z: rm.z1 + t },
    ]);
    ctx.stroke();
  }
  ctx.lineWidth = 2.8;
  ctx.lineCap = 'square';
  const W = wallLines(),
    hot = new Set(planHot()),
    run = L => {
      ctx.beginPath();
      for (const [a, b] of L) {
        ctx.moveTo(X(a.x), Y(a.z));
        ctx.lineTo(X(b.x), Y(b.z));
      }
      ctx.stroke();
    };
  run(W);
  ctx.strokeStyle = PLAN_HOT;
  run(W.filter(l => hot.has(l.id)));
  ctx.lineCap = 'butt'; // a chosen wall is the same line in red
  ctx.lineWidth = 1;
  for (const p of L) {
    if (p.type === 'cyc') {
      ctx.strokeStyle = PLAN_WALL;
      ctx.beginPath();
      ring(footprint(p));
      ctx.stroke();
    } else if (hangs(p)) {
      ctx.strokeStyle = '#BDBDBD';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ring(footprint(p));
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  for (const p of L) {
    if (!WALLED[p.type]) continue;
    const d = OPENINGS[p.type],
      H = hostOf(p),
      q = holeOf(p),
      z = H ? H.z : 0,
      a = q.w / 2,
      r = (p.yaw || 0) * DEG,
      at = (u, v) => ({ x: p.x + u * Math.cos(r) + v * Math.sin(r), z: p.z - u * Math.sin(r) + v * Math.cos(r) }),
      ln = Q => {
        ctx.beginPath();
        Q.map(([u, v]) => at(u, v)).forEach((q, i) => (i ? ctx.lineTo(X(q.x), Y(q.z)) : ctx.moveTo(X(q.x), Y(q.z))));
        ctx.stroke();
      },
      box = () => {
        ctx.beginPath();
        ring([at(-a, z - t / 2), at(a, z - t / 2), at(a, z + t / 2), at(-a, z + t / 2)]);
      },
      t = d.sill !== undefined ? th : 3.8 / k; // a window is a slim box; a door only takes the wall's line away
    ctx.fillStyle = PAPER;
    box();
    ctx.fill();
    ctx.strokeStyle = PLAN_WALL;
    ctx.lineWidth = 1;
    if (d.sill !== undefined) {
      box();
      ctx.stroke();
      ln([
        [-a, z],
        [a, z],
      ]);
      continue;
    }
    if (!['door', 'glass', 'steel', 'hole', 'arch', 'slide'].includes(d.k)) {
      ctx.setLineDash([3, 2]);
      ln([
        [-a, z],
        [a, z],
      ]);
      ctx.setLineDash([]);
    }
    for (const l of leafLines(p, 0, z)) ln(l);
  }
}
// each lamp by its kind, in the plan's own hand: a plain white body in the same thin line as the furniture, and colour only where the light comes out (amber for warm light, blue for daylight). The wider and longer that edge, the bigger the source
const lampKind = l => {
  const id = l.fx,
    k = fixKind(id),
    fx = FIX(id),
    m = modOf(l, fx),
    mk = l.mod || '';
  if (m && (m.omni || mk === 'lantern')) return 'china';
  if (['dome', 'domegrid', 'chimera', 'pbox'].includes(mk) && m) return 'soft';
  if (k === 'bulb') return 'practical';
  if (/^kino/.test(id)) return 'flo';
  if (/^led(5|10)$/.test(id)) return 'led';
  if (['red800', 'blonde2k'].includes(id)) return 'open';
  if (k === 'fresnel') return fx.foc === 'par' ? 'par' : 'fresnel';
  return k;
};
function planLamp(ctx, x, y, li, k, sel) {
  const l = li.l,
    fx = FIX(l.fx),
    kind = lampKind(l),
    warm = li.K < 4300,
    up = ['practical', 'china', 'balloon'].includes(kind),
    rot = up || Math.hypot(li.D.x, li.D.z) < 0.02 ? 0 : Math.atan2(PLAN.sz * li.D.z, PLAN.sx * li.D.x) + Math.PI / 2,
    s = clamp(9 + 3.2 * Math.log10(Math.max(1, (fx.w || 100) / 100)), 8, 17) * clamp(k / 55, 0.85, 1.5),
    real = m => clamp((m * k) / 2, 8, 90);
  const ink = sel ? PLAN_HOT : PLAN_INK,
    glow = warm ? '#F0A02E' : '#4F93E6';
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.lineJoin = ctx.lineCap = 'round';
  const body = d => {
      d();
      ctx.fillStyle = '#fff';
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.lineWidth = sel ? 2 : 1;
      ctx.stroke();
    },
    lit = (d, w = 3) => {
      d();
      ctx.strokeStyle = glow;
      ctx.lineWidth = w;
      ctx.stroke();
    },
    disc = r => () => {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
    },
    box =
      (w, v0, v1, r = 2) =>
      () => {
        ctx.beginPath();
        ctx.roundRect(-w, v0, 2 * w, v1 - v0, r);
      },
    poly =
      (...Q) =>
      () => {
        ctx.beginPath();
        Q.forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q)));
      },
    front = (w, v) => poly([-w, v], [w, v]),
    closed =
      (...Q) =>
      () => {
        poly(...Q)();
        ctx.closePath();
      },
    bow = (w, v, h) => () => {
      ctx.beginPath();
      ctx.moveTo(-w, v);
      ctx.quadraticCurveTo(0, v - h, w, v);
    };
  // up the page = where the light goes
  if (kind === 'fresnel') {
    const w = s * 0.62;
    body(box(w, -w, w));
    lit(bow(w * 0.8, -w - 1, w * 0.7));
  } // the bulge of its lens
  else if (kind === 'par') {
    body(disc(s * 0.72));
    lit(() => {
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.72, -Math.PI * 0.82, -Math.PI * 0.18);
    });
  } // the bowl of its mirror
  else if (kind === 'open') {
    body(closed([-s * 0.8, -s * 0.55], [s * 0.8, -s * 0.55], [s * 0.4, s * 0.55], [-s * 0.4, s * 0.55]));
    lit(front(s * 0.8, -s * 0.55));
  } else if (kind === 'leko') {
    const w = s * 0.32;
    body(box(w, -s, s, w));
    lit(front(w * 0.6, -s));
    ctx.lineWidth = 1;
    ctx.strokeStyle = ink;
    front(w, 0)();
    ctx.stroke();
  } // long and slim, the gate in the middle
  else if (kind === 'soft') {
    const w = real((modOf(l, fx) || {}).size || 0.9),
      h = w * 0.7;
    body(closed([-w, -h / 2], [w, -h / 2], [w * 0.22, h / 2], [-w * 0.22, h / 2]));
    lit(front(w, -h / 2));
  } else if (kind === 'led') {
    body(box(5, -5, 5, 3));
    lit(front(3, -5));
  } else if (kind === 'panel') {
    const w = real(
        { panel1x1: 0.3, panel2x1: 0.6, panel: 1.2, s30: 0.36, skypanel: 0.65, s120: 1.27, s360: 1.7 }[l.fx] || 0.4,
      ),
      h = /^s/.test(l.fx) ? 9 : 5;
    body(box(w, -h / 2, h / 2, 1.5));
    lit(front(w - 1.5, -h / 2));
  } else if (kind === 'flo') {
    const n = l.fx === 'kino' ? 4 : 2,
      w = real(l.fx === 'kino' ? 1.25 : 0.6),
      h = 4 + n * 2;
    body(box(w, -h / 2, h / 2, 1.5));
    for (let i = 0; i < n; i++) {
      const u = -w + ((i + 0.5) * 2 * w) / n;
      lit(poly([u - w / n + 4, -h / 2], [u + w / n - 4, -h / 2]));
    }
  } // one dash for each tube
  else if (kind === 'tube') {
    const w = real(fx.size);
    lit(front(w - 2, 0), 4);
    for (const u of [-w, w]) {
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(u, 0, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'china') {
    const r = real((modOf(l, fx) || {}).size || fx.size);
    body(disc(r));
    lit(disc(r - 3), 2);
  } else if (kind === 'balloon') {
    const r = real(fx.size);
    body(disc(r));
    ctx.setLineDash([7, 6]);
    lit(disc(r - 4), 2);
    ctx.setLineDash([]);
  } else if (kind === 'practical') {
    body(disc(6));
    disc(3)();
    ctx.fillStyle = glow;
    ctx.fill();
  } else if (kind === 'street') {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1;
    poly([0, s * 1.1], [0, 0])();
    ctx.stroke();
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(0, s * 1.1, 2, 0, Math.PI * 2);
    ctx.fill();
    body(box(s * 0.32, -s * 0.8, 0, s * 0.3));
    lit(front(s * 0.1, -s * 0.8));
  } else {
    const w = s * 0.5;
    body(box(w, -w * 0.4, w * 1.6));
    lit(front(w * 1.3, -w * 0.4));
  } // a COB: its face is wider than its body
  ctx.restore();
}
// what stands in front of a lamp: a silk is a thin frame light goes through, a flag solid, a net dashed
function planGrip(ctx, X, Y, l) {
  const g = gripBox(l),
    a = (g.yaw || 0) * DEG,
    kind = GRIPS[l.fx].kind,
    A = [X(l.x - Math.cos(a) * g.hx), Y(l.z + Math.sin(a) * g.hx)],
    B = [X(l.x + Math.cos(a) * g.hx), Y(l.z - Math.sin(a) * g.hx)],
    line = (w, c) => {
      ctx.lineWidth = w;
      ctx.strokeStyle = c;
      ctx.beginPath();
      ctx.moveTo(...A);
      ctx.lineTo(...B);
      ctx.stroke();
    };
  if (kind === 'net') ctx.setLineDash([3, 3]);
  line(kind === 'silk' ? 4 : 3, PLAN_INK);
  ctx.setLineDash([]);
  if (kind === 'silk') line(2, '#fff');
}
function planDraw(ctx, W, H, V, s, SB, LC) {
  const O = projW(V, { x: 0, y: 0, z: 0 }),
    U = projW(V, { x: 1, y: 0, z: 1 }),
    k = Math.abs(U.x - O.x),
    sx = Math.sign(U.x - O.x),
    sz = Math.sign(U.y - O.y),
    X = x => O.x + x * k * sx,
    Y = z => O.y + z * k * sz,
    toC = p => {
      const d = sub3(p, V.P);
      return { x: dot(d, V.r), y: dot(d, V.u), z: dot(d, V.f) };
    },
    scr = V.proj;
  ctx.save();
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  const step = k > 9 ? 1 : 5;
  const lines = (d, col) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = 1;
    ctx.beginPath();
    const x0 = ((0 - O.x) / k) * sx,
      x1 = ((W - O.x) / k) * sx,
      z0 = ((0 - O.y) / k) * sz,
      z1 = ((H - O.y) / k) * sz;
    for (let x = Math.ceil(Math.min(x0, x1) / d) * d; x <= Math.max(x0, x1); x += d) {
      const q = Math.round(X(x)) + 0.5;
      ctx.moveTo(q, 0);
      ctx.lineTo(q, H);
    }
    for (let z = Math.ceil(Math.min(z0, z1) / d) * d; z <= Math.max(z0, z1); z += d) {
      const q = Math.round(Y(z)) + 0.5;
      ctx.moveTo(0, q);
      ctx.lineTo(W, q);
    }
    ctx.stroke();
  };
  gridInfo = null;
  const area = (P, f, l, w = 1) => {
    ctx.beginPath();
    P.forEach((p, i) => (i ? ctx.lineTo(X(p.x), Y(p.z)) : ctx.moveTo(X(p.x), Y(p.z))));
    ctx.closePath();
    if (f) {
      ctx.fillStyle = f;
      ctx.fill();
    }
    if (l) {
      ctx.strokeStyle = l;
      ctx.lineWidth = w;
      ctx.stroke();
    }
  };
  {
    const F = state.set.props.filter(o => o.type === 'floor').map(o => [footprint(o), surfOf(o.mat || 'oak', true)]);
    for (const [P] of F) area(P, null, '#DADADA', 3);
    for (const [P] of F) area(P, PAPER, PAPER);
    ctx.globalAlpha = 0.07;
    for (const [P, S] of F) area(P, linCss(S ? S.rgb : [0.5, 0.4, 0.3]));
    ctx.globalAlpha = 1;
  } // a line round all of them together, none where two meet
  if (showGrid) lines(step, 'rgba(27,28,30,.065)');
  if (showHeat) {
    ctx.globalAlpha = 0.55;
    for (const q of floorCells(LC, s)) {
      ctx.fillStyle = heatCol(lux(q.E));
      ctx.fillRect(
        Math.min(X(q.a), X(q.b)),
        Math.min(Y(q.c), Y(q.d)),
        Math.abs(q.b - q.a) * k + 0.5,
        Math.abs(q.d - q.c) * k + 0.5,
      );
    }
    ctx.globalAlpha = 1;
  }
  const rm = roomInfo();
  ctx.save();
  if (rm) {
    ctx.beginPath();
    ctx.rect(Math.min(X(rm.x0), X(rm.x1)), Math.min(Y(rm.z0), Y(rm.z1)), (rm.x1 - rm.x0) * k, (rm.z1 - rm.z0) * k);
    ctx.clip();
  } // no further than the walls
  if (PLAN.show.fov) planFov(ctx, X, Y, s, LC);
  if (PLAN.show.beam) planBeams(ctx, X, Y, LC);
  ctx.restore(); // under the walls and the furniture
  {
    const ev = shotRig(s),
      g = ev.geo;
    if (isCrane(ev.r) && g && g.pivot) {
      ctx.strokeStyle = '#A9A69D';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(X(g.pivot.x), Y(g.pivot.z));
      ctx.lineTo(X(g.tip.x), Y(g.tip.z));
      ctx.stroke();
    }
  } // a crane's arm; of the other gear only the camera
  for (const o of state.set.props
    .filter(o => planned(o) && o.type !== 'floor')
    .sort((a, b) => {
      const h = o => (boxOf(o).h < 0.05 ? -1 : yOf(o));
      return h(a) - h(b);
    }))
    planPiece(ctx, X, Y, k, o);
  planWalls(ctx, X, Y, k);
  // who films and who is filmed, and what lights them
  {
    const c = s.cam,
      h = c.pan * DEG,
      r = Math.max(9, 0.17 * k),
      at = (u, v) => [
        X(c.x) + (u * Math.cos(h) * sx + v * Math.sin(h) * sx) * r,
        Y(c.z) + (-u * Math.sin(h) * sz + v * Math.cos(h) * sz) * r,
      ],
      ring = P => {
        ctx.beginPath();
        P.forEach((q, i) => (i ? ctx.lineTo(...at(...q)) : ctx.moveTo(...at(...q))));
        ctx.closePath();
        ctx.fill();
      };
    ctx.fillStyle = '#2B2D30';
    ring([
      [-0.62, 0.35],
      [0.62, 0.35],
      [0.62, -1.05],
      [-0.62, -1.05],
    ]);
    ring([
      [-0.3, 0.3],
      [0.3, 0.3],
      [0.62, 1],
      [-0.62, 1],
    ]);
  }
  PLAN.sx = sx;
  PLAN.sz = sz;
  for (const l of shotLights(s)) if (isGrip(l)) planGrip(ctx, X, Y, l);
  for (const li of LC.lights)
    if (!li.prop) {
      const x = X(li.P.x),
        y = Y(li.P.z),
        sel = selObj && selObj.id === li.l.id;
      planLamp(ctx, x, y, li, k, sel);
      if (sel && !small() && !paneOn('light')) {
        ctx.fillStyle = PLAN_INK;
        ctx.font = '500 12px "Pretendard Variable",sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.lineWidth = 3;
        ctx.strokeStyle = PAPER;
        ctx.strokeText(lightLabel(li.l), x, y + 20);
        ctx.fillText(lightLabel(li.l), x, y + 20);
      }
    }
  for (const key of subjKeys(s)) {
    const p = s[key],
      r = clamp(0.21 * k, 9, 13),
      h = p.face * DEG;
    ctx.fillStyle = CAST_COL[key];
    ctx.beginPath();
    ctx.arc(X(p.x), Y(p.z), r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = CAST_COL[key];
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(X(p.x), Y(p.z));
    ctx.lineTo(X(p.x) + Math.sin(h) * sx * r * 1.7, Y(p.z) + Math.cos(h) * sz * r * 1.7);
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '600 12px "Archivo Narrow","Pretendard Variable",sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(key, X(p.x), Y(p.z) + 0.5);
  }
  const hk = pad(),
    quiet = PLAN.on;
  if (!worldCv) {
    worldHandles = [];
    if (quiet) {
      setupHits = [];
      PLAN.mark = planHot().join(' ');
    }
  } // while building only the set answers: people, lamps and the camera stay where they are
  if (!PLAN.on) {
    if (showHeat) drawHeatLegend(ctx);
    if (axisOf().show) drawAxis(ctx, toC, scr, s);
    drawSetups(ctx, toC, scr);
    drawMarks(ctx, toC, scr);
  }
  if (!quiet) drawPaths(ctx, toC, scr);
  drawTape(ctx, toC, scr);
  if (quiet) {
    gizmoSpot = null;
    if (!placing) pieceHandles(ctx, toC, scr, hk);
    drawLengths(ctx, toC, scr);
  } else drawHandles(ctx, toC, scr, s, SB);
  if (planMarked()) {
    const o = findPiece(build.id);
    if (o) {
      if (o.type !== 'wall') area(footprint(o), 'rgba(224,64,47,.12)', PLAN_HOT, 1.5);
      if (!worldCv) drawPulls(ctx, toC, scr, hk, o);
    }
  }
  const L = placing ? placing.lines : wDrag && wDrag.t === 'objmove' && wDrag.lines;
  if (L && L.length && !PLAN.wait) {
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = PLAN_HOT;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const [a, b] of L) {
      ctx.moveTo(X(a.x), Y(a.z));
      ctx.lineTo(X(b.x), Y(b.z));
    }
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // what is in hand, and what goes with it: red where it cannot stand, as in the 3D view
  const bad = placing ? placing.why : wDrag && wDrag.why,
    hand = placing
      ? PLAN.wait
        ? []
        : [placing.o, ...(placing.riders || [])]
      : wDrag && wDrag.t === 'objmove' && wDrag.ghost
        ? [wDrag.ghost]
        : [];
  for (const ghost of hand) {
    if (WALLED[ghost.type]) {
      const H = hostOf(ghost),
        q = holeOf(ghost),
        t = 4 / k,
        zc = H ? H.z : 0,
        r = (ghost.yaw || 0) * DEG,
        P = (u, v) => ({
          x: ghost.x + u * Math.cos(r) + v * Math.sin(r),
          z: ghost.z - u * Math.sin(r) + v * Math.cos(r),
        }),
        a = q.w / 2;
      area(
        [P(-a, zc - t / 2), P(a, zc - t / 2), P(a, zc + t / 2), P(-a, zc + t / 2)],
        bad ? PLAN_HOT : PLAN_INK,
        bad ? PLAN_HOT : PLAN_INK,
        1,
      );
      if (!bad) {
        ctx.strokeStyle = PLAN_INK;
        ctx.lineWidth = 1;
        for (const l of leafLines(ghost, 0, zc)) {
          ctx.beginPath();
          l.map(([u, v]) => P(u, v)).forEach((p, i) => (i ? ctx.lineTo(X(p.x), Y(p.z)) : ctx.moveTo(X(p.x), Y(p.z))));
          ctx.stroke();
        }
      }
    } else {
      const B = footprint(ghost);
      area(B, bad ? 'rgba(224,64,47,.2)' : 'rgba(20,20,20,.1)', bad ? PLAN_HOT : PLAN_INK, 1.5);
      if (ghost !== hand[0]) continue;
      const b = boxOf(ghost),
        r = (b.yaw || 0) * DEG;
      ctx.strokeStyle = bad ? PLAN_HOT : PLAN_INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(X(b.x + (Math.sin(r) * b.d) / 2), Y(b.z + (Math.cos(r) * b.d) / 2));
      ctx.lineTo(X(b.x + Math.sin(r) * (b.d / 2 + 0.18)), Y(b.z + Math.cos(r) * (b.d / 2 + 0.18)));
      ctx.stroke();
    }
  } // the short line: its front
  if (!worldCv) planLine(ctx, { X, Y, k, area, W, H });
  ctx.restore();
}
// what the camera takes in, out past the focus plane, with the angle in figures
function planFov(ctx, X, Y, s, LC) {
  const o = optics(s),
    c = s.cam,
    h = c.pan * DEG,
    a = o.hf / 2,
    fd = Math.min(o.fd, 30),
    L = clamp(fd * 1.3, 1.5, 32),
    at = (q, r) => [X(c.x + Math.sin(h + q) * r), Y(c.z + Math.cos(h + q) * r)],
    arc = r => Array.from({ length: 17 }, (_, i) => at(-a + (a * i) / 8, r));
  ctx.fillStyle = 'rgba(122,138,24,.09)';
  ctx.beginPath();
  ctx.moveTo(X(c.x), Y(c.z));
  arc(L).forEach(q => ctx.lineTo(...q));
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8A9A35';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(...at(-a, L));
  ctx.lineTo(X(c.x), Y(c.z));
  ctx.lineTo(...at(a, L));
  ctx.stroke();
  const t = `화각 ${fmt(o.hf / DEG, 0)}°`,
    m = at(0, 1),
    n = Math.hypot(m[0] - X(c.x), m[1] - Y(c.z)) || 1,
    p = [X(c.x) - ((m[0] - X(c.x)) / n) * 34, Y(c.z) - ((m[1] - Y(c.z)) / n) * 27];
  const E = cur().end && kfShown(cur()) && cur().end.cam,
    near = () => {
      const u = X(c.x),
        v = Y(c.z),
        a = X(E.x) - u,
        b = Y(E.z) - v,
        L2 = a * a + b * b,
        t = L2 ? clamp(((p[0] - u) * a + (p[1] - v) * b) / L2, 0, 1) : 0;
      return L2 > 4 && Math.abs(u + a * t - p[0]) < 44 && Math.abs(v + b * t - p[1]) < 22;
    }; // the way of a move, and the name of its other end
  if (
    (E && near()) ||
    LC.lights.some(l => !l.prop && Math.abs(X(l.P.x) - p[0]) < 60 && Math.abs(Y(l.P.z) + 12 - p[1]) < 24)
  ) {
    const e = at(0, L);
    p[0] = e[0] + ((m[0] - X(c.x)) / n) * 26;
    p[1] = e[1] + ((m[1] - Y(c.z)) / n) * 12;
  }
  p[0] = clamp(p[0], 36, Math.max(36, ctx.canvas.clientWidth - 36));
  ctx.font = '600 12px "Archivo Narrow","Pretendard Variable",sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 3;
  ctx.strokeStyle = PAPER;
  ctx.strokeText(t, ...p);
  ctx.fillStyle = '#4F5B12';
  ctx.fillText(t, ...p);
}
// which way each lamp shines and how wide; a bare bulb shines all round, and one that points straight down makes a pool
function planBeams(ctx, X, Y, LC) {
  for (const li of LC.lights) {
    if (li.prop) continue;
    const x = X(li.P.x),
      y = Y(li.P.z),
      k = Math.abs(X(1) - X(0)),
      flatD = Math.hypot(li.D.x, li.D.z),
      round = li.omni || flatD < 0.2,
      R = (round ? 1.1 : clamp(1.2 + 2.4 * flatD, 1.6, 3.4)) * k,
      a = Math.min(li.a, 1.3),
      d = Math.atan2(li.D.z * (Y(1) - Y(0)), li.D.x * (X(1) - X(0)));
    const c = li.K < 4300 ? '244,176,40' : '110,170,235',
      g = ctx.createRadialGradient(x, y, 4, x, y, R);
    g.addColorStop(0, `rgba(${c},.28)`);
    g.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    if (round) ctx.arc(x, y, R, 0, Math.PI * 2);
    else {
      ctx.moveTo(x, y);
      ctx.arc(x, y, R, d - a, d + a);
      ctx.closePath();
    }
    ctx.fill();
  }
}
// the switches of what the views show: on a computer in the column on the left (palTools), else on the plan itself
const PLAN_SHOW = {
  fov: [
    '화각',
    '카메라가 찍는 범위 보이기',
    '<path d="M12 20L4 5M12 20l8-15M6.500 9.500c3.500-1.800 7.500-1.800 11 0"/><circle cx="12" cy="20" r="1.200"/>',
  ],
  beam: [
    '조명 방향',
    '조명이 비추는 방향 보이기',
    '<circle cx="6.500" cy="6.500" r="3"/><path d="M11 7l9 2M10.500 9.500l8.500 8.500M7 11l2 9"/>',
  ],
  axis: [
    '가상선',
    '가상선 · 시선 보이기',
    '<path d="M2.5 16h3.4M10.1 16h3.8M18.1 16h3.4M3.5 11.5a8.7 8.7 0 0 1 17 0"/><circle cx="8" cy="16" r="2.1"/><circle cx="16" cy="16" r="2.1"/>',
  ],
};
const planOn = k => (k === 'axis' ? axisOf().show : PLAN.show[k]);
const planShown = k =>
  `<button type="button" data-pshow="${k}" aria-pressed="${k !== 'axis' && PLAN.show[k]}" title="${PLAN_SHOW[k][1]}"><svg viewBox="0 0 24 24" aria-hidden="true">${PLAN_SHOW[k][2]}</svg><span>${PLAN_SHOW[k][0]}</span></button>`;
// the 180° line is one switch, saved with the project; it stands in every view that draws it
function planShow(k) {
  if (k === 'axis') {
    state.axis = { ...state.axis, show: !axisOf().show };
    changed(true, true);
    syncPlanShow();
    if (axisOf().show && !pairOf(cur())) toast('인물이 둘이면 가상선이 보여요');
    else if (small()) toast(`가상선을 ${axisOf().show ? '보여요' : '숨겼어요'}`);
    return;
  }
  PLAN.show[k] = !PLAN.show[k];
  try {
    localStorage.setItem('previo.planshow', JSON.stringify(PLAN.show));
  } catch (e) {}
  syncPlanShow();
  renderWorld();
  if (vp3()) drawPassive(true);
  if (small())
    toast(
      k === 'fov'
        ? `카메라 화각을 ${PLAN.show.fov ? '보여요' : '숨겼어요'}`
        : `조명 방향을 ${PLAN.show.beam ? '보여요' : '숨겼어요'}`,
    );
}
function syncPlanShow() {
  syncPalette();
  document.querySelectorAll('[data-pshow]').forEach(b => {
    b.setAttribute('aria-pressed', String(planOn(b.dataset.pshow)));
    if (b.dataset.pshow === 'axis') b.hidden = PLAN.on;
  });
}
// the wall or the rectangle being drawn
function planLine(ctx, { X, Y, k, area, W, H }) {
  const type = drawType();
  if (!type) return;
  const pts = build.pts,
    hv = buildAim(),
    last = pts[pts.length - 1],
    dot2 = (q, r, f, l, w = 1.5) => {
      ctx.beginPath();
      ctx.arc(X(q.x), Y(q.z), r, 0, Math.PI * 2);
      if (f) {
        ctx.fillStyle = f;
        ctx.fill();
      }
      if (l) {
        ctx.strokeStyle = l;
        ctx.lineWidth = w;
        ctx.stroke();
      }
    };
  if (B_LINE.has(type)) for (const q of buildEnds()) dot2(q, 3, '#fff', PLAN_INK, 1.2);
  if (pts.length > 2 && B_LINE.has(type)) {
    ctx.setLineDash([2, 3]);
    dot2(pts[0], 10, null, PLAN_HOT);
    ctx.setLineDash([]);
  } // back here and the room is closed
  if (last && hv && hv.line) {
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = '#8E8B84';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(X(hv.x), Y(hv.z));
    ctx.lineTo(X(hv.line.x), Y(hv.line.z));
    ctx.stroke();
    ctx.setLineDash([]);
  }
  const tag = (a, b, t, up) => {
    const x = (X(a.x) + X(b.x)) / 2,
      y = (Y(a.z) + Y(b.z)) / 2,
      flat = Math.abs(X(a.x) - X(b.x)) > Math.abs(Y(a.z) - Y(b.z));
    selTag(ctx, up ? (flat ? { x, y: y - 18 } : { x: x + 34, y }) : { x, y }, t);
  };
  if (last && hv && B_LINE.has(type)) {
    const L = Math.hypot(hv.x - last.x, hv.z - last.z);
    ctx.strokeStyle = PLAN_HOT;
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(X(last.x), Y(last.z));
    ctx.lineTo(X(hv.x), Y(hv.z));
    ctx.stroke();
    ctx.setLineDash([]);
    if (L > 0.05) tag(last, hv, build.typed ? build.typed + 'm' : fmt(L, 2) + 'm', true);
  } else if (last && hv) {
    area([last, { x: hv.x, z: last.z }, hv, { x: last.x, z: hv.z }], 'rgba(224,64,47,.12)', PLAN_HOT, 1.5);
    tag(last, { x: hv.x, z: last.z }, fmt(Math.abs(hv.x - last.x), 2) + 'm');
    tag({ x: hv.x, z: last.z }, hv, fmt(Math.abs(hv.z - last.z), 2) + 'm');
  }
  if (last) dot2(last, 9, null, PLAN_HOT);
  if (last) dot2(last, 3, '#fff', PLAN_HOT);
  if (!hv) return;
  if (pad() > 1 && wDrag && wDrag.line) {
    const x = Math.round(X(hv.x)) + 0.5,
      y = Math.round(Y(hv.z)) + 0.5;
    ctx.strokeStyle = 'rgba(224,64,47,.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  } // the corner lies under the finger: two thin lines show where it is
  dot2(hv, hv.snap === 'end' || hv.snap === 'wall' ? 9 : 5, null, PLAN_HOT);
  dot2(hv, 2, PLAN_HOT);
}

/* ---------- the pointer on the plan ---------- */
// a wall or a floor is drawn by a drag from one corner to the other as well as by two taps (in the 3D view a drag turns the view). After taps a drag aims the next corner; a wall dragged from elsewhere is a new line
function planDrag(d, p) {
  const type = drawType(),
    from = () => buildSnap(buildAt(d.p, d.V));
  if (!d.line) {
    d.line = true;
    const K = build.pts,
      last = K[K.length - 1];
    if (last && build.pulled) {
      build.pts = [];
      const a = from();
      if (a && Math.hypot(a.x - last.x, a.z - last.z) < 0.05) build.pts = K;
    }
    if (!build.pts.length) {
      const a = from();
      if (!a) {
        d.line = false;
        return;
      }
      build.pts = [a];
      build.id = null;
      d.fresh = true;
    }
  }
  d.at = p;
  build.hover = type && buildSnap(buildAt(p, worldV));
  syncBuild();
  renderWorld();
}
// let go: the corner stands there. Hardly moved from where it began: that was a tap, and the first corner stays open
function planDrop(d) {
  const a = build.pts[build.pts.length - 1],
    g = d.at && buildAt(d.at, worldV),
    p = g && buildSnap(g);
  if (!a || !p) return;
  const dx = Math.abs(p.x - a.x),
    dz = Math.abs(p.z - a.z);
  if (d.fresh && (B_LINE.has(drawType()) ? Math.hypot(dx, dz) : Math.min(dx, dz)) < 0.1) {
    build.pulled = false;
    return;
  }
  build.pulled = true;
  buildTap(g);
}
// a second finger, Escape or the device itself ends a drag: what it had begun goes again, and what was carried so far stays where it is
function dragOff(d) {
  if (d.t === 'build') {
    if (d.fresh) build.pts = [];
    build.hover = null;
    syncBuild();
  } else if (d.t === 'place') {
    if (PLAN.on) {
      PLAN.wait = true;
      planSync();
    }
  } else if (d.moved && !['orbit', 'pan', 'two', 'tape'].includes(d.t)) return changed(true, true);
  renderWorld();
}
// two fingers carry the plan along and make it larger, as on a map
function planPinch(d, a, b) {
  const r = wcv.getBoundingClientRect(),
    at = c => groundHit({ x: c.x - r.left, y: c.y - r.top }, d.V),
    t = twoState(a, b),
    g0 = d.g0 || (d.g0 = at(d.c0)),
    g1 = at(t.c);
  if (!g0 || !g1) return;
  const to = clamp((d.v0.dist * d.d0) / Math.max(10, t.d), 1.2, 160),
    k = to / d.v0.dist;
  Object.assign(viewer, { dist: to, tx: g0.x - (g1.x - d.v0.tx) * k, tz: g0.z - (g1.z - d.v0.tz) * k });
  renderWorld();
}
// the wheel (or a pinch on a trackpad) makes the plan larger round the pointer
function planWheel(e) {
  if (wDrag && wDrag.t !== 'build') return;
  cancelAnimationFrame(tw);
  const g = groundHit(wLocal(e), viewerBasis(wsz.W, wsz.H)),
    to = clamp(viewer.dist * Math.exp(e.deltaY * (e.ctrlKey ? 0.008 : 0.0012)), 1.2, 160),
    k = to / viewer.dist;
  if (g) {
    viewer.tx = g.x + (viewer.tx - g.x) * k;
    viewer.tz = g.z + (viewer.tz - g.z) * k;
  }
  viewer.dist = to;
  renderWorld();
}
// a drag that starts on furniture, a door or a window carries it at once, and with a mouse a wall too; floors, platforms and under a finger walls are chosen first, so that a drag across the room slides the plan
const planLoose = id => {
  const o = findPiece(id);
  return !!o && (!!WALLED[o.type] || (o.type === 'wall' ? pad() === 1 : !(propBack(o.type) || PROPS[o.type].free)));
};
// a drag on a piece: a wall that is joined to others is pushed and they follow, a floor that was laid to walls stays and the plan slides; null: it is carried like anything else
function planHeld(id, p, base, fresh) {
  const o = findPiece(id);
  if (!o || (!fresh && chosen().length > 1)) return null;
  if (o.type === 'wall' && jointsOf(o).length) {
    const h = pullsOf(o).find(q => q.k === 'n' && q.s > 0);
    return h ? { ...startPull({ id, h }, p, worldV, base), own: 1, p, tap: fresh ? id : null } : null;
  }
  return laidOn(o) ? { t: 'pan', base, v0: { ...viewer }, V: worldV } : null;
}
// a tap on a knob is meant for what lies under it
function planUnder(d) {
  if (d.own) {
    if (d.tap) {
      chooseAll([d.tap], false);
      syncSet();
      syncBars();
    }
  } else if (build.on) {
    build.pulled = false;
    buildTap(buildAt(d.p, worldV));
    syncBuild();
  } else {
    const h = worldHandles
      .filter(h => h.t === 'obj' && h.id !== d.id && h.near(d.p) < 4.5)
      .sort((a, b) => a.near(d.p) - b.near(d.p))[0];
    if (h) {
      chooseAll([h.id], false);
      syncSet();
      syncBars();
    }
  }
  renderWorld();
}
// how well a spot of the plan meets a piece, in px (0 … 9; Infinity: missed). On top comes what is smallest; a thin wall gives a finger some room, and a floor answers only where nothing else does
function planNear(o, m, V) {
  const F = footprint(o).map(q => projW(V, { x: q.x, y: 0, z: q.z })),
    t = o.type,
    n = F.length,
    hk = pad();
  let inn = false,
    d = Infinity;
  for (let i = 0; i < n; i++) {
    const a = F[i],
      b = F[(i + 1) % n];
    d = Math.min(d, distSeg(m, a, b));
    if (a.y > m.y !== b.y > m.y && m.x < ((b.x - a.x) * (m.y - a.y)) / (b.y - a.y) + a.x) inn = !inn;
  }
  const over = t === 'ceil' || t === 'roof',
    size =
      n > 1 ? Math.min(Math.hypot(F[1].x - F[0].x, F[1].y - F[0].y), Math.hypot(F[2].x - F[1].x, F[2].y - F[1].y)) : 0,
    room = Math.max(over ? 5 * hk : 2, 9 * hk - size / 2),
    k = V.fp / V.P.y,
    area =
      ((size / k) *
        (Math.hypot(F[1].x - F[0].x, F[1].y - F[0].y) + Math.hypot(F[2].x - F[1].x, F[2].y - F[1].y) - size)) /
      k;
  if (over) return d < room ? 3.6 : Infinity;
  if (t === 'floor' || LIES(t)) return inn ? (t === 'floor' ? 6 : 5) : Infinity;
  if (!inn && d > room) return Infinity;
  if (WALLED[t]) return inn ? 1.1 : 1.1 + (d / room) * 0.8;
  if (t === 'wall' || t === 'flat' || t === 'rail') return inn ? 1.4 : 2.6 + d / room;
  return inn ? 1.5 + (0.9 * area) / (area + 2) : 3 + d / room;
}

/* ---------- the 3D view beside the plan ---------- */
// one drawing or one look with the eye of that view, while the plan keeps its own
function planIn3d(v, W, H, fn) {
  const was = { ...viewer },
    m = mode,
    cv = worldCv;
  Object.assign(viewer, v);
  mode = '3d';
  worldCv = cv || wcv;
  try {
    return fn(viewerBasis(W, H));
  } finally {
    mode = m;
    worldCv = cv;
    Object.assign(viewer, was);
  }
}
// The plan stays the one that is worked in: a drag here only turns the 3D view, the right button, Shift or two fingers slide it, the wheel or two fingers make it larger, a tap chooses the piece on the plan, and what is in hand is put down where the view was pressed
function planSide(box, view, draw) {
  const P = new Map();
  let at = null,
    raf = 0;
  const soon = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          draw();
        });
    },
    W = () => [Math.max(50, box.clientWidth), Math.max(50, box.clientHeight)],
    xy = e => ({ x: e.clientX, y: e.clientY });
  const put = (side, moved) => {
      const v = view(),
        L = [...P.values()];
      at = v && L.length ? { v: { ...v }, L, side, moved } : null;
    },
    on = (t, f) =>
      box.addEventListener(
        t,
        e => {
          if (!PLAN.on || !view()) {
            if (P.size && /up|cancel/.test(t)) P.delete(e.pointerId);
            return;
          }
          e.stopImmediatePropagation();
          f(e);
        },
        { capture: true, passive: false },
      );
  on('pointerdown', e => {
    e.preventDefault();
    capture(box, e.pointerId);
    P.set(e.pointerId, xy(e));
    put(e.button > 0 || e.shiftKey, P.size > 1);
  });
  on('pointermove', e => {
    if (!P.has(e.pointerId) || !at) return;
    P.set(e.pointerId, xy(e));
    const L = [...P.values()],
      two = at.L.length > 1 && L.length > 1,
      mid = Q => (two ? { x: (Q[0].x + Q[1].x) / 2, y: (Q[0].y + Q[1].y) / 2 } : Q[0]),
      gap = Q => Math.max(10, Math.hypot(Q[0].x - Q[1].x, Q[0].y - Q[1].y)),
      a = mid(at.L),
      b = mid(L),
      dx = b.x - a.x,
      dy = b.y - a.y,
      v = view();
    if (!at.moved && Math.hypot(dx, dy) < 5) return;
    at.moved = true;
    if (two || at.side) {
      planIn3d(at.v, ...W(), V => {
        const k = at.v.dist / V.fp;
        v.tx = at.v.tx - V.rh.x * dx * k + V.fh.x * dy * k;
        v.tz = at.v.tz - V.rh.z * dx * k + V.fh.z * dy * k;
      });
      if (two) v.dist = clamp((at.v.dist * gap(at.L)) / gap(L), 1.2, 160);
    } else {
      v.az = at.v.az - dx * 0.4;
      v.el = clamp(at.v.el + dy * 0.3, 2, 89);
    }
    soon();
  });
  const up = e => {
    if (!P.has(e.pointerId)) return;
    const tap = e.type === 'pointerup' && P.size === 1 && at && !at.moved && !at.side,
      r = box.getBoundingClientRect();
    P.delete(e.pointerId);
    put(false, true);
    if (tap) planPick({ x: e.clientX - r.left, y: e.clientY - r.top }, view(), W());
  };
  on('pointerup', up);
  on('pointercancel', up);
  on('wheel', e => {
    e.preventDefault();
    const v = view();
    v.dist = clamp(v.dist * Math.exp(e.deltaY * (e.ctrlKey ? 0.008 : 0.0012)), 1.2, 160);
    soon();
  });
  on('dblclick', () => {});
}
function planPick(p, v, [W, H]) {
  if (build.pts.length) return;
  if (placing) {
    placeRay(
      planIn3d(v, W, H, V => {
        V.cut = V.cut || cutsOf(V);
        return rayAt(p, V);
      }),
    );
    return confirmPlace();
  }
  const h = planIn3d(v, W, H, V => surfaceAt(rayAt(p, V), V)),
    o = h && h.o;
  if (!o && planTool() !== 'pick') return;
  if (planTool() !== 'pick') planTake('pick');
  chooseAll(o ? [o.id] : [], false);
  syncSet();
  syncBars();
  renderWorld();
}

/* ---------- the tools on the plan ---------- */
const PLAN_TOOLS = [
  ['pick', '고르기', 'V'],
  ['wall', '벽', 'W'],
  ['open', '문·창', 'D'],
  ['floor', '바닥', 'F'],
  ['block', '블록', 'S'],
  ['prop', '가구', 'G'],
]; // the third: its key
const PLAN_SOFA =
  '<path d="M4 12V8.500A2.500 2.500 0 0 1 6.500 6h11A2.500 2.500 0 0 1 20 8.500V12M2.500 12.500a1.800 1.800 0 0 1 3.600 0V15h11.800v-2.500a1.800 1.800 0 0 1 3.600 0V18.500h-19zM5 18.500V20M19 18.500V20"/>';
const PLAN_FLOORS = ['oak', 'tile', 'concrete', 'carpet', 'grass', 'asphalt', 'sand', 'white'];
const planTool = () => (PLAN.tool === 'prop' ? 'prop' : build.tool),
  planTitle = () => (planTool() === 'pick' ? '세트' : PLAN_TOOLS.find(([k]) => k === planTool())[1]); // what the panel beside the plan is called
function planTake(t) {
  if (!small() && $('#drawer').hidden) openPane('set');
  const same = t === planTool();
  if (same && small() && !(t === 'pick' && (placing || selObj))) {
    PLAN.pop = !PLAN.pop;
    return planSync();
  }
  if (placing) cancelPlace();
  if (same || t !== 'pick') selObj = null;
  PLAN.tool = t;
  PLAN.what = '';
  PLAN.pop = t === 'open' || t === 'prop' || t === 'block' || !small();
  buildTool(t === 'prop' ? 'pick' : t);
  planSync();
}
// a door, a window or a piece of furniture taken in hand; it shows once the pointer is on the plan
function planHold(type) {
  PLAN.what = type;
  startPlace(type);
  PLAN.wait = true;
  if (small()) PLAN.pop = false;
  planSync();
  renderWorld();
}
// it stands: the next one of the same, or back to choosing
function planPut(type, yaw) {
  const again = PLAN.many,
    o = build.id && findPiece(build.id);
  if (o && WALLED[o.type]) {
    const H = hostOf(o),
      F = yawFrame({ x: o.x, y: 0, z: o.z }, o.yaw || 0);
    planSee(
      leafLines(o, H ? H.t : propDims(o).d, H ? H.z : 0)
        .flat()
        .map(([u, v]) => fp3(F, u, 0, v)),
    );
  }
  if (again) {
    planHold(type);
    if (placing && landOf(type) !== 'wall' && landOf(type) !== 'open') placing.o.yaw = yaw;
  } else {
    PLAN.what = '';
    if (PLAN.tool === 'prop') PLAN.tool = 'pick';
    else {
      const id = build.id;
      buildTool('pick');
      if (id) chooseAll([id], false);
    }
  }
  syncBars();
  planSync();
  renderWorld();
}
function planPopHtml() {
  const t = planTool(),
    many = `<button type="button" class="planmany" data-many aria-pressed="${PLAN.many}">여러 개 놓기</button>`,
    thumb = (k, n) =>
      `<button type="button" data-hold="${k}" aria-pressed="${PLAN.what === k}" title="${n}"><i class="pthumb" data-thumb="${k}" aria-hidden="true"></i><span>${n}</span></button>`,
    type = drawType(),
    high = BUILD_H[type]
      ? `<b>${type === 'wall' ? '벽 높이' : '높이'}</b><div class="planchips">${BUILD_H[type].map(([v, n]) => `<button type="button" data-ph="${v}" aria-pressed="${build.h[type] === v}">${n}</button>`).join('')}</div>`
      : '';
  const quick = `<b>바로 세우기</b><div class="planshapes">${Object.entries(QUICK)
    .map(([k, n]) => icoBtn('quick', k, n, Q_ICON[k]))
    .join('')}</div>`;
  if (t === 'wall')
    return high + (roomInfo() ? '<button type="button" data-unroom>지금 방을 벽으로 나누기</button>' : quick);
  if (t === 'floor')
    return `<div class="plansw">${PLAN_FLOORS.filter(k => surfOf(k, true))
      .map(
        k =>
          `<button type="button" data-pf="${k}" aria-pressed="${(build.mats.floor || 'oak') === k}"><i style="${surfCss(k, surfOf(k, true))}"></i><span>${surfName(k)}</span></button>`,
      )
      .join('')}</div>`;
  if (t === 'block')
    return (
      `<div class="planshapes four">${Object.entries(SHAPES)
        .map(([k, [n, d]]) => icoBtn('shape', k, n, d, build.shape === k))
        .join('')}</div>` + high
    );
  if (t === 'open')
    return (
      many +
      `<div class="plangrid">${Object.keys(OPENINGS)
        .map(k => thumb(k, PROPS[k].name))
        .join('')}</div>`
    );
  if (t === 'prop') {
    const L = PLAN.q
      ? pkSearch(PLAN.q, propItems, PK_ALIAS.prop)
          .slice(0, 30)
          .map(r => r.it.id)
      : PROP_GROUPS[PLAN.group][1];
    return (
      many +
      `<div class="planchips tabs">${PROP_GROUPS.map(([n], i) => `<button type="button" data-pg="${i}" aria-pressed="${!PLAN.q && PLAN.group === i}">${n}</button>`).join('')}</div><div class="plangrid">${
        L.filter(k => !WALLED[k])
          .map(k => thumb(k, PROPS[k].name))
          .join('') || '<p>찾는 가구가 없어요</p>'
      }</div>`
    );
  }
  if (selObj || placing) return '';
  const sum = setLine(); // nothing chosen: what the set amounts to, and what can be done with all of it
  return sum
    ? `<dl class="plansum">${sum
        .split(' · ')
        .map(v => {
          const i = v.indexOf(' ');
          return `<dt>${v.slice(0, i)}</dt><dd>${v.slice(i + 1)}</dd>`;
        })
        .join(
          '',
        )}</dl><div class="planacts"><button type="button" data-paint>칠하기</button><button type="button" data-paper>세트 도면</button></div>`
    : quick;
}
function planSync() {
  $('#planEye').hidden = !flat();
  syncPlanShow();
  const bar = $('#planBar'),
    on = planTop();
  bar.hidden = $('#planLine').hidden = !on;
  const pop = $('#planPop'),
    t = planTool(),
    home = small() ? $('#planBar') : $('#drawer');
  if (pop.parentElement !== home) home.append(pop);
  if (!small()) pop.style.top = $('#drawer .dh').offsetTop + $('#drawer .dh').offsetHeight + 'px';
  else pop.style.top = ''; // beside the plan, never over it: in the panel on a computer; on a phone it comes up from the tools and goes as soon as something is chosen
  const html = on && PLAN.pop ? planPopHtml() : '',
    done = $('#planDone'),
    place = small() ? $('#planEye') : $('#planLine');
  pop.hidden = !html;
  if (done.parentElement !== place) place.append(done);
  done.hidden = !on;
  if (!on) return; // 완료: at the right end of the row on top on a phone
  bar.querySelectorAll('[data-pt]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pt === t)));
  $('#planFind').hidden = t !== 'prop';
  const body = $('#planPopBody'),
    sig = html.replace(/aria-pressed="\w+"/g, ''); // the pictures stay while only the choice moves
  if (html && body._sig !== sig) {
    const g = body.querySelector('.plangrid'),
      y = g && body._t === t ? g.scrollTop : 0,
      x = body.querySelector('.tabs'),
      l = x ? x.scrollLeft : 0;
    body.innerHTML = html;
    body._sig = sig;
    body._t = t;
    paintThumbs(body);
    if (body.querySelector('.tabs')) body.querySelector('.tabs').scrollLeft = l;
    if (y && body._g === PLAN.group) body.querySelector('.plangrid').scrollTop = y;
    body._g = PLAN.group;
  } else if (html) {
    const d = document.createElement('div');
    d.innerHTML = html;
    const N = d.querySelectorAll('button');
    body
      .querySelectorAll('button')
      .forEach((b, i) => b.setAttribute('aria-pressed', N[i].getAttribute('aria-pressed')));
  }
  const C = chosen(),
    act = small() && !placing && t === 'pick' && C.length > 0,
    o = placing ? placing.o : C[0];
  const say = placing
      ? placing.why && !PLAN.wait
        ? placing.why
        : handName()
      : build.typed
        ? build.typed + 'm'
        : act
          ? C.length > 1
            ? `소품 ${C.length}개`
            : PROPS[o.type].name
          : '',
    el = $('#planSay'),
    row = $('#planLine');
  el.hidden = !say;
  el.classList.toggle('bad', !!(placing && placing.why && !PLAN.wait));
  if (el.textContent !== say) el.textContent = say; // the name of what is in hand (on a phone also of what is chosen), or why it cannot stand there
  $('#planCut').hidden = !build.pts.length;
  $('#planTurn').hidden = !(placing || act) || !planTurns();
  for (const q of ['#planSize', '#planCopy', '#planDel']) $(q).hidden = !act;
  if (C.length > 1) $('#planSize').hidden = true; // on a computer the panel has these
  row.hidden = small() && (!!html || !!pane || ![...row.children].some(b => !b.hidden));
  syncInspTarget();
}
// what is in hand or chosen can be turned: not what hangs in or on a wall (a door only changes the way it opens), nor a wall or a floor that is joined to walls
const planTurns = () => {
  const C = chosen(),
    o = placing ? placing.o : C[0];
  return (
    !!o &&
    landOf(o.type) !== 'wall' &&
    (placing
      ? landOf(o.type) !== 'open'
      : C.length > 1
        ? C.some(stands)
        : landOf(o.type) === 'open'
          ? !!hostOf(o)
          : !(o.type === 'wall' && jointsOf(o).length) && !laidOn(o))
  );
};
// the plan moves just as far as it takes to have these spots in sight, and goes further away where they would not fit
function planSee(L) {
  if (!planTop() || !L.length) return;
  const V = viewerBasis(wsz.W, wsz.H),
    Q = L.map(q => projW(V, { x: q.x, y: 0, z: q.z })),
    top = small() ? 76 : 32,
    low = small() ? 72 : 32,
    k = V.fp / V.P.y,
    X = Q.map(q => q.x),
    Y = Q.map(q => q.y),
    x0 = Math.min(...X),
    x1 = Math.max(...X),
    y0 = Math.min(...Y),
    y1 = Math.max(...Y),
    W = V.W - 64,
    H = V.H - top - low,
    f = Math.max(1, (x1 - x0) / W, (y1 - y0) / H);
  const to = (p, q, a, b) => (f > 1 ? (p + q - a - b) / 2 : p < a ? p - a : q > b ? q - b : 0),
    dx = to(x0, x1, 32, V.W - 32),
    dy = to(y0, y1, top, V.H - low);
  if (f > 1 || dx || dy)
    tweenViewer(
      {
        ...viewer,
        dist: Math.min(160, viewer.dist * f),
        tx: viewer.tx + (dx / k) * PLAN.sx,
        tz: viewer.tz + (dy / k) * PLAN.sz,
      },
      240,
    );
}

/* ---------- the keys on the plan ---------- */
// The tools, turning, copying, nudging. What belongs to the camera and the shots rests meanwhile, so that a stray letter changes no shot and ends nothing
const planBusy = () =>
  view !== 'edit' ||
  !!document.querySelector(
    '.modal:not([hidden]),.cmdk:not([hidden]),#keyHelp:not([hidden]),#startScreen:not([hidden]),#xMenu:not([hidden]),#appMenu:not([hidden]),#guideMenu:not([hidden])',
  ) ||
  pkFieldOpen();
// the chosen piece moved by so many metres on the plan, as far as it can stand there. A wall that is joined to others is pushed, and they follow
function planNudge(dx, dz, more) {
  const o = chosen()[0];
  if (!o || placing) return;
  const one = chosen().length === 1,
    put = () => {
      changed(false, true);
      PLAN.nudged = true;
      syncBars();
    }; // one step to undo, however long the key is held (planKeys)
  if (one && laidOn(o)) return;
  if (one && o.type === 'wall' && jointsOf(o).length) {
    const h = pullsOf(o).find(q => q.k === 'n' && q.s > 0),
      by = h ? h.n.x * dx + h.n.z * dz : 0;
    if (Math.abs(by) < 0.001) return;
    const d = startPull({ id: o.id, h }, { x: 0, y: 0 }, worldV, { x: 0, y: 0 });
    slideWall(d.S, by * d.s);
    slabsFit(d.laid);
    return put();
  }
  const P = party(o),
    seats = seatsIn(P);
  let no = '';
  for (const f of [1, 0.6, 0.3, 0.1]) {
    const c = { ...P.lead, x: +(P.lead.x + dx * f).toFixed(3), z: +(P.lead.z + dz * f).toFixed(3) },
      why = restOne(c, P.lead, P) || placeCheck(c, P.own),
      q = partyAt(P, c);
    if (!why && !q.why) {
      lay(P, c, q.list, seats);
      return put();
    }
    no = no || why || q.why;
  }
  if (!more) toast(no);
}
// Escape goes back one step at a time: the drag, the open line, what is carried, the tool, the choice, and last the building itself
function planBack() {
  const d = wDrag,
    t = planTool();
  if (d) {
    wDrag = null;
    if (!d.moved || ['pan', 'two', 'tape', 'build', 'place'].includes(d.t)) return dragOff(d);
    const L = chosen().map(o => o.id);
    showState(JSON.parse(lastSnap));
    chooseAll(L, false);
    syncSet();
    syncBars();
    save();
    return renderWorld();
  } // a piece goes back to where the drag took it from
  if (build.pts.length) return buildCut();
  if (placing && (placing.src || t === 'pick')) return cancelPlace();
  if (t !== 'pick') return planTake('pick');
  if (selObj || build.id) {
    selObj = null;
    build.id = null;
    syncSet();
    syncBars();
    return renderWorld();
  }
  planEnd(true);
}
function planKeys(e) {
  if (!planTop() || e.cancelBubble || e.isComposing || planBusy()) return;
  const t = e.target instanceof Element ? e.target : document.body,
    K = e.key,
    c = e.code,
    up = e.type === 'keyup',
    stop = () => {
      e.preventDefault();
      e.stopImmediatePropagation();
    };
  if (up) {
    if (PLAN.nudged && K.startsWith('Arrow')) {
      PLAN.nudged = false;
      changed(true, true);
    }
    return;
  }
  if (t.closest('input,textarea,select,[contenteditable]')) {
    if (K === 'Escape' && t.id === 'planFind') {
      t.blur();
      stop();
    }
    return;
  }
  if (e.ctrlKey || e.metaKey) {
    if (c !== 'KeyD') return;
    stop();
    if (chosen().length && !placing) $('#oDup').click();
    return;
  } // undo, search and the rest are the app's own
  if (
    ['Tab', 'Shift', 'Alt', 'Control', 'Meta', '?'].includes(K) ||
    /^F\d+$/.test(K) ||
    (t.closest('[role=separator],[role=slider],[role=radio]') && /^(Arrow|Home|End|Page)/.test(K)) ||
    ((K === 'Enter' || K === ' ') && keyOn(e, 'button,summary,a,output'))
  )
    return;
  stop();
  if (e.altKey) return;
  const to = PLAN_TOOLS.find(q => c === 'Key' + q[2]),
    mv = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[K];
  if (mv) return planNudge(...[mv[0] * PLAN.sx, mv[1] * PLAN.sz].map(v => v * (e.shiftKey ? 0.5 : 0.05)), e.repeat);
  if (e.repeat) return;
  if (K === 'Escape') return planBack();
  if (K === 'Enter') {
    if (build.pts.length) buildCut();
    else if (placing && !PLAN.wait) confirmPlace();
    return;
  }
  if (to) return to[0] === planTool() ? undefined : planTake(to[0]);
  if (c === 'KeyB') return planEnd(true);
  if (c === 'Digit0' || c === 'Numpad0') return topViewer();
  if (c === 'KeyR') {
    const d = e.shiftKey ? -90 : 90;
    if (planTurns()) {
      if (placing) rotPlace(d);
      else rotObj(d);
    }
    return;
  }
  if (K === 'Delete' || K === 'Backspace') {
    if (chosen().length) $('#oDel').click();
    else if (planMarked()) {
      removePiece(build.id);
      build.id = null;
      changed(true, true);
      syncBuild();
    }
  }
}
function planInit() {
  $('#planEye').innerHTML = planShown('fov') + planShown('beam') + planShown('axis');
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-pshow]');
    if (b) planShow(b.dataset.pshow);
  });
  $('#planTools').innerHTML = PLAN_TOOLS.map(
    ([k, n, c]) =>
      `<button type="button" data-pt="${k}" aria-pressed="false" title="${n} (${c})"><svg viewBox="0 0 24 24" aria-hidden="true">${k === 'prop' ? PLAN_SOFA : B_ICON[k]}</svg><span>${n}</span></button>`,
  ).join('');
  $('#planTools').onclick = e => {
    const b = e.target.closest('[data-pt]');
    if (b) planTake(b.dataset.pt);
  };
  $('#planCut').onclick = buildCut;
  $('#planTurn').onclick = () => (placing ? rotPlace(90) : rotObj(90));
  $('#planSize').onclick = () => {
    openPane('set');
    planSync();
  };
  $('#planCopy').onclick = () => $('#oDup').click();
  $('#planDel').onclick = () => $('#oDel').click();
  $('#planDone').onclick = () => planEnd(true);
  $('#bPaper').onclick = () => planStart('wall');
  $('#planPop').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.hold) return planHold(d.hold);
    if ('paper' in d) return exportSet();
    if ('paint' in d) {
      planEnd(true);
      openPane('set');
      paneTab('set', 'build');
      return buildTool('paint');
    }
    if (d.quick || 'unroom' in d) {
      if (d.quick) quickSet(d.quick);
      else roomToWalls();
      PLAN.tool = 'pick';
      if (small()) PLAN.pop = false;
      if (build.tool !== 'pick') buildTool('pick');
      planFrame();
      return planSync();
    }
    if ('many' in d) PLAN.many = !PLAN.many;
    else if (d.ph) build.h[drawType()] = +d.ph;
    else if (d.shape) {
      build.shape = d.shape;
      build.pts = [];
      build.id = null;
      renderWorld();
    } else if (d.pf) {
      build.mats.floor = d.pf;
      const o = build.id && findPiece(build.id);
      if (o && o.type === 'floor') {
        o.mat = d.pf;
        changed(true, true);
      }
    } else if (d.pg) {
      PLAN.group = +d.pg;
      PLAN.q = $('#planFind').value = '';
    }
    syncBuild();
    planSync();
  });
  $('#planFind').addEventListener('input', e => {
    PLAN.q = e.target.value.trim();
    planSync();
  });
  document.addEventListener('keydown', planKeys, true);
  document.addEventListener('keyup', planKeys, true);
  for (const q of ['#world2wrap', '#world3wrap'])
    planSide(
      $(q),
      () => {
        const p = VP.panes.find(p => p.el === $(q));
        return p && p.view === '3d' ? p.v['3d'] : null;
      },
      () => drawPassive(),
    );
}
