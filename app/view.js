// The 3D view on the stage: panes, the viewer's place, and all that is drawn over it (grid, lights, crane, handles, marks).
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

let wsz = null,
  worldHandles = [],
  wDrag = null,
  worldV = null,
  view3d = null;
const multi = () => (vpLay === '3' || PLAN.on) && vpRoom(),
  vp3 = multi; // building always has the 3D view beside the plan
function vpLoad() {
  try {
    const o = JSON.parse(localStorage.getItem('previo.vpstate') || 'null');
    if (!o) return;
    if (Array.isArray(o.panes) && o.panes.length === 3)
      VP.panes.forEach(q => {
        q.grid = o.panes[0].grid !== false;
      }); // the views themselves are fixed: 3D, top, camera
    if (o.split) {
      VP.split.x = vpClamp(o.split.x, 0.3, 0.8, 0.45);
      VP.split.y = vpClamp(o.split.y, 0.2, 0.8, 0.5);
    }
  } catch (e) {}
  VP.act = VP.hot = Math.max(
    0,
    VP.panes.findIndex(q => q.view !== 'cam'),
  );
}
// one grid switch for every view
function gridShow() {
  const on = !VP.panes[0].grid;
  VP.panes.forEach(q => {
    q.grid = on;
  });
  showGrid = on;
  vpSave();
  vpLayout();
  renderAll();
}
function vpSave() {
  try {
    localStorage.setItem(
      'previo.vpstate',
      JSON.stringify({ panes: VP.panes.map(q => ({ view: q.view, grid: q.grid })), split: VP.split }),
    );
  } catch (e) {}
}
// pane rectangles inside the stage, in px: left column full height, right column split top / bottom; a maximized pane takes it all
function vpRects() {
  const st = $('#stage'),
    W = st.clientWidth,
    H = st.clientHeight;
  if (VP.max !== null) return VP.panes.map((q, i) => (i === VP.max ? { l: 0, t: 0, w: W, h: H } : null));
  if (PLAN.on) {
    const w = Math.round((W - VP_GAP) * Math.max(VP.split.x, 0.6)),
      a = VP.panes.findIndex(q => q.view === 'top'),
      b = VP.panes.findIndex((q, i) => i !== a && q.view === '3d');
    return VP.panes.map((q, i) =>
      i === a
        ? { l: 0, t: 0, w: b < 0 ? W : w, h: H }
        : i === b
          ? { l: w + VP_GAP, t: 0, w: W - VP_GAP - w, h: H }
          : null,
    );
  } // building: the plan and the 3D view beside it, nothing else
  const xw = Math.round((W - VP_GAP) * VP.split.x),
    rw = W - VP_GAP - xw,
    th = Math.round((H - VP_GAP) * VP.split.y);
  return [
    { l: 0, t: 0, w: xw, h: H },
    { l: xw + VP_GAP, t: 0, w: rw, h: th },
    { l: xw + VP_GAP, t: th + VP_GAP, w: rw, h: H - VP_GAP - th },
  ];
}
function vpPlace(el, r) {
  Object.assign(el.style, {
    left: r.l + 'px',
    top: r.t + 'px',
    width: r.w + 'px',
    height: r.h + 'px',
    right: 'auto',
    bottom: 'auto',
  });
}
function vpUnplace(el) {
  ['left', 'top', 'width', 'height', 'right', 'bottom'].forEach(k => (el.style[k] = ''));
}
// which element shows each pane: the camera pane the monitor, the active world pane the interactive canvas, others the passive canvases
function vpLayout() {
  const app = $('#app'),
    st = $('#stage'),
    fr = [...document.querySelectorAll('.vpframe')],
    ww = $('#worldwrap'),
    vf = $('#vf'),
    pw = [$('#world2wrap'), $('#world3wrap')];
  if (!st || !fr.length) return;
  const two = PLAN.on;
  const sp = [...document.querySelectorAll('.vpsplit')];
  if (!multi()) {
    fr.forEach(f => (f.hidden = true));
    sp.forEach(e => (e.hidden = true));
    [ww, vf, ...pw].forEach(vpUnplace);
    pw.forEach(e => (e.hidden = true));
    app.classList.remove('vpcam');
    VP.panes.forEach(q => (q.el = null));
    showGrid = !vpRoom() || PLAN.on || VP.panes[0].grid;
    ww.hidden = mode === 'mon';
    vf.hidden = mode !== 'mon';
    return;
  }
  const R = vpRects();
  let k = 0;
  pw.forEach(e => (e.hidden = true));
  sp.forEach(e => (e.hidden = VP.max !== null));
  if (VP.max === null) {
    const a0 = two ? R.find(r => r && !r.l) : R[0],
      a1 = R[1];
    vpPlace(sp[0], { l: a0.w - 2, t: 0, w: 8, h: a0.h });
    sp[1].hidden = two;
    if (!two) vpPlace(sp[1], { l: a1.l, t: a1.h - 2, w: a1.w, h: 8 });
    sp[0].setAttribute('aria-valuenow', Math.round(VP.split.x * 100));
    sp[1].setAttribute('aria-valuenow', Math.round(VP.split.y * 100));
  }
  VP.panes.forEach((q, i) => {
    const f = fr[i],
      r = R[i];
    f.hidden = !r;
    f.classList.toggle('act', i === VP.hot);
    f.dataset.view = q.view;
    f.querySelectorAll('[data-vview]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vview === q.view));
    const o = f.querySelector('.vpopt');
    const vk = q.view + (PLAN.on ? ' plan' : '');
    if (o.dataset.view !== vk) {
      o.dataset.view = vk;
      o.innerHTML =
        q.view === 'cam'
          ? '<button data-vshow aria-haspopup="menu" aria-expanded="false" aria-pressed="false" title="화면에 겹쳐 볼 선 고르기"><span data-pro>표시</span><span data-simple>구도선</span></button>'
          : PLAN.on && q.view === 'top'
            ? planShown('fov') + planShown('beam')
            : '';
      syncPlanShow();
      syncShowBtns();
    }
    const el = q.view === 'cam' ? vf : i === VP.act ? ww : pw[k++];
    q.el = el;
    if (r) vpPlace(f, r);
    if (!r) {
      if (el === ww || el === vf) el.hidden = true;
      return;
    }
    el.hidden = false;
    vpPlace(el, { l: r.l + 1, t: r.t + VP_HEAD, w: r.w - 2, h: r.h - VP_HEAD - 1 });
  });
  if (vpCamPane() < 0) vf.hidden = true;
  const ra = R[VP.act];
  if (!ra) ww.hidden = true;
  const a = ra || { l: 0, t: 0, w: st.clientWidth, h: st.clientHeight };
  st.style.setProperty('--aw-l', a.l + 'px');
  st.style.setProperty('--aw-t', a.t + VP_HEAD + 'px');
  st.style.setProperty('--aw-w', a.w + 'px');
  st.style.setProperty('--aw-h', a.h - VP_HEAD + 'px');
  // the picked thing's toolbar (and the pose bar on it): on the floor plan, a short pane, it would cover what is being dragged, so it
  // sits on the biggest world picture (the full-height 3D view) instead; its close button stays inside the stage
  const big = ra
      ? R.map((r, i) => ({ r, i }))
          .filter(o => o.r && VP.panes[o.i].view !== 'cam')
          .sort((x, y) => y.r.w * y.r.h - x.r.w * x.r.h)[0]
      : null,
    b = big ? big.r : a;
  st.style.setProperty('--ob-l', b.l + 'px');
  st.style.setProperty('--ob-t', b.t + VP_HEAD + 'px');
  st.style.setProperty('--ob-w', b.w + 'px');
  st.style.setProperty('--ob-h', b.h - VP_HEAD + 'px');
  app.classList.toggle('vpcam', vpCamPane() >= 0 && !!R[vpCamPane()]);
  if (vpPending && !ww.hidden) {
    vpPending = false;
    requestAnimationFrame(vpLoadActive);
  }
  $('#pip').hidden = mode === 'mon' || app.classList.contains('vpcam');
  placeKf();
}
function applyVp() {
  const app = $('#app');
  if (!app) return;
  if (vp3() && PLAN.on) VP.act = VP.hot = VP.panes.findIndex(q => q.view === 'top');
  const m3 = vp3(),
    changed =
      app.classList.contains('vpm') !== m3 || app.classList.contains('vp3') !== m3 || app.classList.contains('vp2');
  if (changed) {
    app.classList.remove('vp2');
    app.classList.toggle('vp3', m3);
    app.classList.toggle('vpm', m3);
    VP.max = null;
    document.querySelectorAll('#vpLay button').forEach(b => b.setAttribute('aria-pressed', b.dataset.vp === vpLay));
    if (m3) {
      const want = VP.panes[VP.act].view;
      showGrid = VP.panes[VP.act].grid;
      if (mode !== want) {
        if (mode === '3d') view3d = { ...viewer };
        vpModeBits(want);
        if (want === 'top')
          requestAnimationFrame(() => {
            wsz = null;
            topViewer();
          });
      }
      $('#worldwrap').hidden = false;
    }
    $('#vf').hidden = mode !== 'mon' && !m3;
    $('#pip').hidden = mode === 'mon' || m3;
  }
  vpLayout();
  if (changed && PLAN.on) planLay();
  if (changed || m3) {
    wsz = null;
    vsz = null;
    requestAnimationFrame(() => {
      wsz = null;
      vsz = null;
      renderAll();
    });
  }
}
// the global view mode of the interactive canvas, without the one-view switch's tweens (the pane brings its own viewpoint)
function vpModeBits(m) {
  mode = m;
  $('#stage').dataset.mode = m;
  document.querySelectorAll('#modeSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
  $('#tapeBtn').hidden = m !== 'top';
  if (m !== 'top' && tape.on) $('#tapeBtn').click();
  $('#buildBtn').hidden = false;
  $('#moveModeBtn').hidden = $('#moveFree').hidden = $('#moveAxis').hidden = false;
  $('#fitBtn').hidden = false;
  $('#worldwrap').hidden = false;
}
// keep the active pane's viewpoint before another pane takes the globals
function vpStash() {
  const q = VP.panes[VP.act];
  if (!q || vpPending || q.view === 'cam' || (mode !== '3d' && mode !== 'top')) return;
  q.v[mode] = { ...viewer };
  if (mode === '3d') view3d = { ...viewer };
}
// the active pane's viewpoint into the globals, drawn at once so hit-testing (worldV, handles) matches what is on screen
let vpPending = false; // the active pane is hidden (another pane maximized): its viewpoint is worked out once it is on screen again
function vpLoadActive() {
  const q = VP.panes[VP.act];
  cancelAnimationFrame(tw);
  vpModeBits(q.view);
  vpLayout();
  showGrid = q.grid;
  if ($('#worldwrap').hidden) {
    vpPending = true;
    if (q.v[q.view]) Object.assign(viewer, q.v[q.view]);
    syncBars();
    drawPassive(true);
    return;
  }
  vpPending = false;
  wsz = null;
  wsz = sizeWorld();
  if (!q.v[q.view]) q.v[q.view] = vpDefaultView(q.view, wsz);
  Object.assign(viewer, q.v[q.view]);
  syncBars();
  flushWorld();
  drawPassive(true);
}
// a press in a passive pane makes it the active one, then the same press goes on to the interactive canvas now under the pointer
function vpActivate(i, ev) {
  if (!multi() || !VP.panes[i] || VP.panes[i].view === 'cam') return;
  VP.hot = i;
  if (i !== VP.act) {
    vpStash();
    VP.act = i;
    vpLoadActive();
  } else vpLayout();
  if (ev) {
    const o = {
      bubbles: true,
      cancelable: true,
      clientX: ev.clientX,
      clientY: ev.clientY,
      screenX: ev.screenX,
      screenY: ev.screenY,
      button: ev.button,
      buttons: ev.buttons,
      shiftKey: ev.shiftKey,
      altKey: ev.altKey,
      ctrlKey: ev.ctrlKey,
      metaKey: ev.metaKey,
    };
    if (ev.type === 'wheel')
      wcv.dispatchEvent(
        new WheelEvent('wheel', { ...o, deltaX: ev.deltaX, deltaY: ev.deltaY, deltaMode: ev.deltaMode }),
      );
    else
      wcv.dispatchEvent(
        new PointerEvent('pointerdown', {
          ...o,
          pointerId: ev.pointerId,
          pointerType: ev.pointerType,
          isPrimary: ev.isPrimary,
          width: ev.width,
          height: ev.height,
          pressure: ev.pressure,
        }),
      );
  }
}
// the view menu of a pane: picking 카메라 swaps with the pane that has it (picture and viewpoints move together); 3D / 탑 change that pane
function vpSetView(i, view) {
  if (!multi()) return;
  const q = VP.panes[i];
  if (!q || q.view === view) return;
  vpStash();
  if (view === 'cam') {
    const c = vpCamPane();
    if (c >= 0) {
      VP.panes[i] = VP.panes[c];
      VP.panes[c] = q;
      if (VP.act === i) VP.act = c;
      else if (VP.act === c) VP.act = i;
      if (VP.hot === i) VP.hot = c;
      else if (VP.hot === c) VP.hot = i;
    } else {
      q.view = 'cam';
      if (VP.act === i)
        VP.act = Math.max(
          0,
          VP.panes.findIndex(x => x.view !== 'cam'),
        );
    }
  } else q.view = view;
  if (VP.panes[VP.act].view === 'cam')
    VP.act = Math.max(
      0,
      VP.panes.findIndex(x => x.view !== 'cam'),
    );
  vpSave();
  vpLoadActive();
  vsz = null;
  renderAll();
}
// maximize a pane or put it back; a 3D/top pane becomes the active one so it can be worked in while it fills the stage
function vpMax(i) {
  if (!multi() || !VP.panes[i] || (PLAN.on && VP.panes[i].view !== 'top')) return;
  const back = VP.max === i;
  VP.max = back ? null : i;
  VP.hot = i;
  if (!back && VP.panes[i].view !== 'cam' && i !== VP.act) {
    vpStash();
    VP.act = i;
    vpLoadActive();
  } else vpLayout();
  wsz = null;
  vsz = null;
  requestAnimationFrame(() => {
    wsz = null;
    vsz = null;
    renderAll();
  });
}
function setVp(l) {
  vpLay = l;
  try {
    localStorage.setItem('previo.vp', l);
  } catch (e) {}
  if (!vpRoom() && l !== '1') toast('화면 여러 개는 넓은 화면(컴퓨터)에서만 돼요');
  VP.max = null;
  applyVp();
  document.querySelectorAll('#vpLay button').forEach(b => b.setAttribute('aria-pressed', b.dataset.vp === vpLay));
}
// the app is exactly as tall as what is visible: follows the on-screen keyboard and browser bars, and never lets the page itself scroll
// an iPhone app from the home screen covers the whole glass, but iOS can go on giving the height it had with the keyboard or the status bar: with nobody typing it is the screen's
const typing = () => {
  const e = document.activeElement;
  return !!e && e.matches('input:not([type=range],[type=checkbox],[type=file]),textarea,[contenteditable]');
};
function appHeight(vv, inner, scr, home, w, typed) {
  const h = Math.round(vv || inner);
  if (typed) return h;
  const full =
    home && Math.min(scr.width, scr.height) < 500 && Math.abs(Math.min(scr.width, scr.height) - Math.min(w, inner)) < 2
      ? w < inner
        ? Math.max(scr.width, scr.height)
        : Math.min(scr.width, scr.height)
      : 0;
  return Math.max(h, Math.round(inner), full);
}
function fitApp() {
  const vv = window.visualViewport,
    h = appHeight(vv && vv.height, innerHeight, screen, navigator.standalone === true, innerWidth, typing());
  document.documentElement.style.setProperty('--app-h', h + 'px');
  // a phone keyboard is up (it takes more than 120 px of the window) while a search box has the focus: the picker folds its head
  const app = $('#app');
  if (app)
    app.classList.toggle(
      'kb',
      app.classList.contains('picking') &&
        innerHeight - h > 120 &&
        !!document.activeElement &&
        document.activeElement.matches('.pkq'),
    );
  if (scrollX || scrollY) scrollTo(0, 0);
}
let viewCov = 0; // px of the 3D view under the open sheet, eased toward the measured value (syncSheetCover)
// half the width that the lens of the 3D view spans, in px. On an upright phone the height counts up to 1.3 × the width: full screen shows more above and below, it does not come closer and cut the sides
const spanOf = (W, H) => Math.max(W, (phone.matches ? Math.min(H, W * 1.3) : H) * 0.8) / 2,
  halfMin = (W, H, fov) => (Math.min(W, H) / 2 / spanOf(W, H)) * Math.tan(fov * DEG); // halfMin: metres from the middle to the nearer edge, for each metre of distance
function viewerBasis(W, H) {
  const el = viewer.el * DEG,
    az = viewer.az * DEG,
    T = { x: viewer.tx, y: viewer.ty, z: viewer.tz };
  const far = planFar(),
    D = viewer.dist * far,
    P = {
      x: T.x + D * Math.cos(el) * Math.sin(az),
      y: T.y + D * Math.sin(el),
      z: T.z + D * Math.cos(el) * Math.cos(az),
    };
  const la = lookAngles(P, T),
    B = basis(P, la.pan, la.tilt, 0),
    tanH = Math.tan((viewer.fov || 30) * DEG);
  // cy: the middle of the part of the picture that can be seen. On a phone an open sheet covers the bottom of it, so what is being worked on stays above the sheet
  // The plan seen from above is drawn smaller to stay in sight whole, clear of the row of buttons at the top as well
  const cov = worldCv || planTop() ? 0 : clamp(viewCov, 0, H * 0.7),
    cy = (H - cov) / 2,
    plan = cov && mode === 'top' ? clamp((H - cov - 44) / Math.min(W, H - 44), 0.3, 1) : 1,
    fp = (spanOf(W, H) / tanH) * plan * far;
  return Object.assign(B, {
    tanH,
    fp,
    W,
    H,
    cy,
    far,
    proj: q => ({ x: W / 2 + (q.x / q.z) * fp, y: cy - (q.y / q.z) * fp }),
  });
}
function sizeWorld() {
  const cv = worldCv || $('#world'),
    st = cv.parentElement,
    dpr = devicePixelRatio || 1,
    W = Math.max(50, st.clientWidth),
    H = Math.max(50, st.clientHeight);
  cv.width = W * dpr;
  cv.height = H * dpr;
  cv.style.width = W + 'px';
  cv.style.height = H + 'px';
  return { W, H, dpr };
}
// drawn on demand: a burst of pointer events or edits in one frame draws the set once, on the next frame.
// The very first draw is immediate so hit-testing has a view to work with.
let worldRaf = 0;
// On a device that cannot keep up, the picture is drawn a little coarser (and the camera's gear without a shadow) while it moves, and whole again the moment it rests.
// What counts is the time from one redraw to the next, the middle one of the last five, so a finger that stops for a moment does not count; under 42 ms nothing changes at all.
// A phone draws coarser from the second picture of every movement on (its dots are too small to miss them), and coarser still over 24 ms.
const PACE = {
  k: 1,
  steps: [1, 0.65, 0.5],
  gaps: [],
  last: -1e9,
  end: -1e9,
  who: '',
  up: 0,
  rough: false,
  rest: 0,
  coarse: {},
}; // coarse: which pictures were last drawn coarse
function paceTick(who, t = performance.now()) {
  const ph = small() ? 1 : 0;
  if (PACE.steps.indexOf(PACE.k) < ph) PACE.k = PACE.steps[ph];
  const d = t - PACE.last,
    on = d < 400 || t - PACE.end < 250,
    g = PACE.gaps,
    i = PACE.steps.indexOf(PACE.k); // on: this redraw follows another one
  if (who === 'mon' && PACE.who === 'world' && on) return; // both drawn in one go: one redraw
  PACE.last = t;
  PACE.who = who;
  clearTimeout(PACE.rest);
  if (!on) {
    g.length = 0;
    if (i > ph && t > PACE.up) {
      PACE.k = PACE.steps[i - 1];
      PACE.up = t + 15000;
    }
  } // a new movement; now and then one step finer is tried again
  else {
    g.push(d);
    if (g.length > 5) g.shift();
    if (g.length > 2 && i < 2 && [...g].sort((a, b) => a - b)[g.length >> 1] > (ph ? 24 : 42)) {
      PACE.k = PACE.steps[i + 1];
      PACE.up = t + 15000;
      g.length = 0;
    }
  }
  PACE.rough = PACE.k < 1 && on && $('#fp').hidden; // focus practice is judged by eye: always whole
}
function paceEnd() {
  PACE.end = performance.now();
  clearTimeout(PACE.rest);
  if (PACE.rough) PACE.rest = setTimeout(paceRest, 160);
}
function paceRest() {
  const c = PACE.coarse;
  PACE.rough = false;
  PACE.last = PACE.end = -1e9;
  if (view !== 'edit') return;
  if (c.world) flushWorld();
  drawPassive();
  if (c.mon) drawMonitor();
  if (c.pip && !$('#pip').hidden) drawPip();
} // only what was drawn coarse is drawn again
// 실시간 / 고품질. The app always runs on 실시간 (user decision; main.js sets it once): fewer points, fewer looks through the lens, smaller shadow maps, a coarser map of the light that comes back from walls.
// 고품질: all of that whole, and once nothing has moved for a moment the camera view is drawn again as finely as the pictures that leave the app
const QUAL = { hi: true, fine: false, t: 0 };
function qualSet(hi, keep) {
  QUAL.hi = hi;
  Object.assign(SKY, SKY_AT[hi ? 'hi' : 'lo']);
  skyF = null;
  clearTimeout(QUAL.t);
  if (keep)
    try {
      localStorage.setItem('previo.quality', hi ? 'hi' : 'lo');
    } catch (e) {}
  if (!gl) return;
  const n = hi ? 2048 : 1024,
    M = gl.sunN.shadow;
  if (M.mapSize.x !== n) {
    M.mapSize.set(n, n);
    if (M.map) {
      M.map.dispose();
      M.map = null;
    }
  }
  gl.keys = {};
  gl.shK = '';
  if (keep) renderAll();
}
function qualRest() {
  clearTimeout(QUAL.t);
  if (!QUAL.hi || QUAL.fine || !gl) return;
  QUAL.t = setTimeout(() => {
    if (view !== 'edit' || wDrag || play || seq || PACE.rough || document.hidden || !$('#startScreen').hidden) return;
    QUAL.fine = true;
    try {
      drawMonitor();
    } finally {
      QUAL.fine = false;
    }
  }, 450);
}
const outK = sc => (QUAL.hi && !PACE.rough ? 1 : Math.min(1, sc)); // the lens's steps draw no more dots than the scene had: the page enlarges the picture
const paceK = (sc, dpr) => (PACE.rough ? Math.max(sc * PACE.k, Math.min(sc, 1 / dpr)) : sc); // never under one point of the screen's own measure
function renderWorld() {
  if (!worldV) return drawWorld();
  if (!worldRaf)
    worldRaf = requestAnimationFrame(() => {
      worldRaf = 0;
      drawWorld();
      w2Soon();
    });
}
function w2Soon() {
  if (!vp3() || w2T) return;
  w2T = setTimeout(() => {
    w2T = 0;
    drawPassive();
  }, 100);
}
// a pane's own viewpoint for a view it has not been given one for yet: 3D from the last 3D view, or framed on the shot; top as topViewer frames it
function vpDefaultView(view, sz) {
  return view === '3d' ? (view3d ? { ...view3d } : fit3d(sz)) : planView(sz);
}
// the panes that are not active, each from its own saved viewpoint, by borrowing the globals drawWorld uses for one draw
// what the open panel adds to the pictures: the lamps' cones, the sun and its way over the day, the focus planes, the lengths of the walls. When that changes they are drawn again
let marksDrawn = '';
const paneMarks = () =>
    [paneOn('light'), paneOn('light', 'sky'), focusOpen(), buildSeen(), PLAN.on && PLAN.mark].join(),
  marksCheck = () => {
    if (worldV && view === 'edit' && $('#startScreen').hidden && paneMarks() !== marksDrawn) renderWorld();
  };
function vpSceneKey() {
  try {
    return JSON.stringify([state.sel, cur(), state.set, kf, paneMarks(), play || seq ? performance.now() : 0]);
  } catch (e) {
    return String(Math.random());
  }
}
function drawPassive(force) {
  if (!vp3()) return;
  const sk = vpSceneKey();
  VP.panes.forEach((q, i) => {
    if (i === VP.act || q.view === 'cam' || !q.el || q.el.hidden) return;
    const cv = q.el.querySelector('canvas');
    if (!cv || !cv.parentElement.clientWidth) return;
    const pw = cv.parentElement.clientWidth,
      ph = cv.parentElement.clientHeight;
    if (!q.v[q.view]) q.v[q.view] = vpDefaultView(q.view, { W: pw, H: ph });
    else refit(q.v[q.view], q.view, pw, ph);
    const key = [sk, q.view, JSON.stringify(q.v[q.view]), pw, ph, q.grid, devicePixelRatio].join('|');
    if (!force && q.key === key && (PACE.rough || !q.coarse)) return;
    q.key = key;
    q.coarse = PACE.rough;
    const save = {
      v: { ...viewer },
      wsz,
      worldV,
      worldHandles,
      gizmoSpot,
      gridInfo,
      mode,
      camSel,
      selObj,
      grid: showGrid,
      hits: setupHits,
    };
    window.__vpDraws = (window.__vpDraws || 0) + 1;
    try {
      worldCv = cv;
      w2sz = sizeWorld();
      wsz = w2sz;
      mode = q.view;
      camSel = false;
      selObj = null;
      showGrid = q.grid;
      Object.assign(viewer, q.v[q.view]);
      drawWorld();
    } catch (e) {
      console.warn(e);
    } finally {
      worldCv = null;
      Object.assign(viewer, save.v);
      wsz = save.wsz;
      worldV = save.worldV;
      worldHandles = save.worldHandles;
      gizmoSpot = save.gizmoSpot;
      gridInfo = save.gridInfo;
      mode = save.mode;
      camSel = save.camSel;
      selObj = save.selObj;
      showGrid = save.grid;
      setupHits = save.hits;
    }
  });
}
function flushWorld() {
  if (worldRaf) {
    cancelAnimationFrame(worldRaf);
    worldRaf = 0;
  }
  drawWorld();
}
function drawWorld() {
  if (mode === 'mon') return;
  if (!worldCv && multi() && $('#worldwrap').hidden) return; // three views with another pane maximized: nothing on screen to draw
  if (!worldCv) {
    paceTick('world');
    PACE.coarse.world = PACE.rough;
    marksDrawn = paneMarks();
  }
  if (!wsz) wsz = sizeWorld();
  if (!worldCv) refit(viewer, mode, wsz.W, wsz.H);
  const { W, H, dpr } = wsz,
    ctx = (worldCv || $('#world')).getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const s = cur(),
    o = optics(s),
    V = viewerBasis(W, H),
    SB = shotBasis(s),
    LC = lightCtx(s),
    names = [];
  worldV = V; // names: where the people's names stand in the picture
  if (flat()) return planDraw(ctx, W, H, V, s, SB, LC); // from above: a plan on paper
  const opts = {
    gridC: { x: viewer.tx, z: viewer.tz },
    gridR: clamp(viewer.dist * 2, 10, 60),
    world: true,
    LC,
    heat: showHeat ? LC : null,
    extra: push => {
      push(rigFaces(s));
      push(camFaces(s));
    },
    after: (ctx, toC, scr) => {
      const P = SB.P;
      const seg = (a, b) => {
        const q1 = toC(a),
          q2 = toC(b);
        if (q1.z < 0.05 || q2.z < 0.05) return;
        const p1 = scr(q1),
          p2 = scr(q2);
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
      };
      // lens height marker, only while the camera is picked
      if (camSel) {
        ctx.strokeStyle = C.muted;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        seg(P, { x: P.x, y: 0, z: P.z });
        ctx.stroke();
        ctx.setLineDash([]);
        const g = toC({ x: P.x, y: 0, z: P.z });
        if (g.z > 0.1) {
          const gp = scr(g);
          ctx.fillStyle = C.ink;
          ctx.font = '500 12px "Pretendard Variable", sans-serif';
          const t = `${fmt(P.y, 2)}m`,
            w = ctx.measureText(t).width;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(t, gp.x + 8 + w > W - 4 ? gp.x - 8 - w : gp.x + 8, gp.y);
        }
      }
      // frustum through the real (distorted) image edges, out to the focus plane
      const L = clamp(o.fd, 0.4, 60),
        Lx = L * 1.25;
      const corner = (sx, sy, d) => {
        const q = o.dirAt(sx, sy),
          w = add(add({ x: SB.r.x * q.x, y: SB.r.y * q.x, z: SB.r.z * q.x }, SB.u, q.y), SB.f, q.z);
        return add(P, w, q.z > 0.15 ? d / q.z : d);
      };
      const cs = [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ];
      const border = [];
      cs.forEach(([a, b], i) => {
        const [c2, d2] = cs[(i + 1) % 4];
        for (let j = 0; j < 12; j++) {
          const t = j / 12;
          border.push(corner(a + (c2 - a) * t, b + (d2 - b) * t, L));
        }
      });
      ctx.strokeStyle = C.accent;
      ctx.lineWidth = 1;
      ctx.globalAlpha = camSel ? 0.6 : 0.26;
      ctx.beginPath();
      cs.forEach(([a, b]) => seg(P, corner(a, b, Lx)));
      border.forEach((p, i) => seg(p, border[(i + 1) % border.length]));
      ctx.stroke();
      const fq = border.map(toC);
      if (camSel && fq.every(q => q.z > 0.05)) {
        ctx.globalAlpha = 0.05;
        ctx.fillStyle = C.accent;
        ctx.beginPath();
        fq.map(scr).forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.fill();
        // its name stands on the upper edge: at the corner, or where the edge comes into the picture, and beside the people's names
        ctx.globalAlpha = 1;
        ctx.fillStyle = C.accent;
        ctx.font = '500 12px "Pretendard Variable", sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        const t = `초점면 ${fmtM(o.fd)}`,
          w = ctx.measureText(t).width,
          a = scr(toC(corner(-1, 1, L))),
          b = scr(toC(corner(1, 1, L)));
        const along = x => clamp(Math.abs(b.x - a.x) > 1 ? (x - a.x) / (b.x - a.x) : 0, 0, 1),
          yAt = x => a.y + along(x) * (b.y - a.y) - 2;
        let x = clamp(a.x + 2, 8, W - 8 - w);
        for (const [x0, y0, x1, y1] of names)
          if (x < x1 + 6 && x + w > x0 - 6 && yAt(x) > y0 - 2 && yAt(x) - 14 < y1 + 2) x = x1 + 8;
        if (x + w < W - 4 && x > Math.min(a.x, b.x) - 1 && x < Math.max(a.x, b.x) + 1) ctx.fillText(t, x, yAt(x));
      }
      ctx.globalAlpha = 1;
      drawLights(ctx, toC, scr, s, LC);
      if (placing && !PLAN.wait) drawPlaceGrid(ctx, toC, scr, placing.o, !!placing.why, placing.lines);
      else if (wDrag && wDrag.t === 'objmove' && wDrag.ghost)
        drawPlaceGrid(ctx, toC, scr, wDrag.ghost, !!wDrag.why, wDrag.lines);
      if (showHeat) drawHeatLegend(ctx);
      if (axisOf().show) drawAxis(ctx, toC, scr, s);
      drawPaths(ctx, toC, scr);
      drawSetups(ctx, toC, scr);
      drawMarks(ctx, toC, scr);
      drawTape(ctx, toC, scr);
      drawHandles(ctx, toC, scr, s, SB);
    },
  };
  if (!gl) return renderScene(ctx, W, H, V, s, opts);
  glWorld(ctx, W, H, s, V);
  const toC = p => {
      const d = sub3(p, V.P);
      return { x: dot(d, V.r), y: dot(d, V.u), z: dot(d, V.f) };
    },
    scr = V.proj;
  ctx.font = '600 12px "Pretendard Variable", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  subjKeys(s).forEach(k => {
    const sb = s[k];
    const q = toC({ x: sb.x, y: skeleton(k, sb).top + 0.25, z: sb.z });
    if (q.z < 0.2) return;
    const p = scr(q);
    if (p.y > 0) p.y = Math.max(p.y, topRow() + 20);
    const t = castName(k) === k ? k : `${k} ${castName(k)}`,
      w = Math.max(18, ctx.measureText(t).width + 10),
      c = compassAt();
    if (sunSeen().compass && Math.abs(p.y - 9 - c.y) < c.r + 8 && Math.abs(p.x - c.x) < c.r + w / 2)
      p.x = c.x + c.r + w / 2; // beside the compass, not under it
    ctx.fillStyle = CAST_COL[k];
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(p.x - w / 2, p.y - 17, w, 16, 5) : ctx.rect(p.x - w / 2, p.y - 17, w, 16);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillText(t, p.x, p.y - 3);
    names.push([p.x - w / 2, p.y - 17, p.x + w / 2, p.y - 1]);
  });
  if (showGrid && wDrag && wDrag.moved && !['orbit', 'pan', 'two'].includes(wDrag.t))
    drawGridLabels(ctx, toC, scr, W, H);
  opts.after(ctx, toC, scr);
}
let showHeat = false,
  showLensGrid = false,
  selObj = null,
  craneOn = false,
  camSel = false;
// What the 3D picture carries besides the set: the camera and its frame (lime), what is chosen (white), and what the open panel is about.
// Everything else stays a clean picture. paneOn: that panel (and tab) is the one being worked in.
const paneOn = (p, t) => pane === p && view === 'edit' && (!t || (inspX ? inspSecShown(p, t) : paneTabSel[p] === t));
const SEL = '#FFFFFF',
  SEL_BACK = 'rgba(0,0,0,.5)';
// a white line with a dark edge under it, so it reads on a bright floor as well as in the dark
function selStroke(ctx, draw, w = 1.5) {
  ctx.save();
  ctx.lineJoin = 'round';
  if (flat()) {
    ctx.strokeStyle = PLAN_HOT;
    ctx.lineWidth = w;
    ctx.beginPath();
    draw();
    ctx.stroke();
    ctx.restore();
    return;
  }
  ctx.strokeStyle = SEL_BACK;
  ctx.lineWidth = w + 2;
  ctx.beginPath();
  draw();
  ctx.stroke();
  ctx.strokeStyle = SEL;
  ctx.lineWidth = w;
  ctx.beginPath();
  draw();
  ctx.stroke();
  ctx.restore();
}
// a round grab point
function selKnob(ctx, p, r = 6) {
  ctx.beginPath();
  ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
  ctx.fillStyle = SEL;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = SEL_BACK;
  ctx.stroke();
}
let showGrid = true;
let gridInfo = null,
  gizmoSpot = null;
function syncCamMove() {
  $('#moveModeBtn').setAttribute('aria-pressed', camMove === 'free');
  $('#moveModeT').textContent = camMove === 'free' ? '끌기' : '축';
  $('#moveFree').setAttribute('aria-pressed', camMove === 'free');
  $('#moveAxis').setAttribute('aria-pressed', camMove === 'axis');
}
function setCamMove(m) {
  camMove = m;
  try {
    localStorage.setItem('previo.cammove', m);
  } catch (e) {}
  syncCamMove();
  renderWorld();
  toast(
    vpRoom()
      ? m === 'free'
        ? '자유 이동'
        : '축 이동'
      : m === 'free'
        ? '이동 방식 · 자유 (높이 고정)'
        : '화살표 축을 따라 옮겨요 · 붐(높이)도 여기서',
  );
}
function glGrid(V, ex, dark) {
  const paint = build.on && build.tool === 'paint',
    moving = placing || (build.on && !paint) || (wDrag && wDrag.moved && !['orbit', 'pan', 'two'].includes(wDrag.t));
  const g = gl.parts.grid;
  g.visible = showGrid && !paint && (isPro() || !roomInfo() || mode === 'top' || !!moving);
  if (!g.visible) return null;
  const ppm = V.fp / Math.max(0.5, viewer.dist),
    [mi, ma] = GRID_STEPS.find(([m]) => m * ppm >= 18) || GRID_STEPS[GRID_STEPS.length - 1];
  const R = Math.min(clamp(viewer.dist * 1.8, 6, 160), mi * 180),
    cx = Math.round(viewer.tx / ma) * ma,
    cz = Math.round(viewer.tz / ma) * ma,
    y = state.set.props.some(p => p.type === 'floor' && yOf(p) < 0.05) ? 0.02 : 0.004; // over a floor of one's own
  const key = [mi, ma, Math.round(R), cx, cz, y].join();
  if (gl.keys.grid !== key) {
    gl.keys.grid = key;
    clearGroup(g);
    const P = [],
      Cc = [],
      Mn = [],
      K = 10;
    const line = (along, u) => {
      const w = Math.sqrt(Math.max(0, R * R - (u - (along ? cx : cz)) ** 2));
      if (w <= 0) return;
      const onMajor = Math.abs(u / ma - Math.round(u / ma)) < 1e-6,
        minor = onMajor || Math.abs(u) < 1e-6 ? 0 : 1,
        axis = Math.abs(u) < 1e-6,
        base = axis ? (along ? [0.25, 0.45, 1] : [1, 0.3, 0.28]) : onMajor ? [0.7, 0.72, 0.76] : [0.32, 0.33, 0.36];
      for (let k = 0; k < K; k++)
        for (const t of [k / K, (k + 1) / K]) {
          const v = -w + 2 * w * t,
            px = along ? u : cx + v,
            pz = along ? cz + v : u,
            d = Math.hypot(px - cx, pz - cz) / R,
            f = Math.max(0, 1 - d * d);
          P.push(px, y, pz);
          Cc.push(base[0] * f, base[1] * f, base[2] * f);
          Mn.push(minor);
        }
    };
    for (let u = cx - R; u <= cx + R + 1e-6; u += mi) line(true, +u.toFixed(4)); // lines of constant x (run along z)
    for (let u = cz - R; u <= cz + R + 1e-6; u += mi) line(false, +u.toFixed(4));
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(Cc, 3));
    geo.setAttribute('aMinor', new THREE.Float32BufferAttribute(Mn, 1));
    const ls = new THREE.LineSegments(geo, gl.mats.grid);
    ls.frustumCulled = false;
    ls.renderOrder = 2;
    g.add(ls);
  }
  gl.mats.grid.color.setScalar((PLAN.on ? 0.22 : Math.max(dark ? 0.7 : moving ? 5 : 1.6, 0.05 * ex)) / ex); // round a room the lines lie on the dark stage and need far less light; on a street in the sun they have to stand out from the paving while something is being set down
  // moiré: lines fade with view depth, and the fine lines go before they get closer than a few pixels apart
  const m = gl.mats.grid;
  if (!m.userData.fade) {
    const u = (m.userData.fade = { uNear: { value: 5 }, uFar: { value: 10 }, uMiFp: { value: 100 } });
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, u);
      sh.vertexShader =
        'attribute float aMinor;\nvarying float vMinor;\nvarying float vDepth;\n' +
        sh.vertexShader.replace(
          '#include <project_vertex>',
          '#include <project_vertex>\n  vDepth = -mvPosition.z; vMinor = aMinor;',
        );
      sh.fragmentShader =
        'uniform float uNear;\nuniform float uFar;\nuniform float uMiFp;\nvarying float vMinor;\nvarying float vDepth;\n' +
        sh.fragmentShader.replace(
          '#include <tonemapping_fragment>',
          'float fadeD = 1.0 - smoothstep(uNear, uFar, vDepth);\n  float fadeM = mix(1.0, smoothstep(5.0, 11.0, uMiFp / max(vDepth, 0.01)), vMinor);\n  gl_FragColor.rgb *= fadeD * fadeM;\n#include <tonemapping_fragment>',
        );
    };
    m.needsUpdate = true;
  }
  m.userData.fade.uNear.value = viewer.dist * 0.9;
  m.userData.fade.uFar.value = viewer.dist * 2.2;
  m.userData.fade.uMiFp.value = mi * V.fp;
  return { mi, ma, R, cx, cz, ppm };
}
// metre labels along the world axes (or the grid's centre lines when the axes are out of reach), plus the current spacing
// the distance tags only make sense next to what you are placing: the selected object, else the focus subject
function gridTarget() {
  const o = selObj && findObj(selObj.id);
  if (o && typeof o.x === 'number' && typeof o.z === 'number') return o;
  const s = cur(),
    k = s && afKey(s),
    sb = k && s[k];
  return sb && typeof sb.x === 'number' ? sb : null;
}
function drawGridLabels(ctx, toC, scr, W, H) {
  const gi = gridInfo;
  if (!gi) return;
  const step = gi.ma * gi.ppm < 46 ? gi.ma * 2 : gi.ma;
  const tg = gridTarget();
  if (!tg) return;
  const zRow = Math.round(tg.z / step) * step,
    xCol = Math.round(tg.x / step) * step,
    span = step * 2;
  ctx.save();
  ctx.font = '500 12px "Pretendard Variable", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const walls = wallsIn(worldV);
  let last = null;
  const tag = (w, t, col) => {
    const q = toC(w);
    if (q.z < 0.3 || blocked(walls, worldV.P, w)) return;
    const p = scr(q);
    if (p.x < 8 || p.x > W - 8 || p.y < 8 || p.y > H - 8) return;
    if (last && Math.hypot(p.x - last.x, p.y - last.y) < 40) return;
    last = p;
    const tw = ctx.measureText(t).width;
    ctx.fillStyle = 'rgba(7,9,12,.55)';
    ctx.fillRect(p.x - tw / 2 - 4, p.y - 8, tw + 8, 16);
    ctx.fillStyle = col;
    ctx.fillText(t, p.x, p.y);
  };
  for (let u = xCol - span; u <= xCol + span + 1e-6; u += step)
    tag({ x: u, y: 0.01, z: zRow }, fmtGrid(u), Math.abs(u) < 1e-6 ? '#fff' : '#FF9B8F');
  last = null;
  for (let u = zRow - span; u <= zRow + span + 1e-6; u += step)
    if (Math.abs(u - zRow) > 1e-6) tag({ x: xCol, y: 0.01, z: u }, fmtGrid(u), '#9DB8FF');
  const t = `격자 ${fmtGrid(gi.mi)} · 굵은 선 ${fmtGrid(gi.ma)}`;
  ctx.font = '600 12px "Pretendard Variable", sans-serif';
  const tw = ctx.measureText(t).width;
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(7,9,12,.6)';
  ctx.fillRect(12, 112, tw + 14, 20);
  ctx.fillStyle = '#fff';
  ctx.fillText(t, 19, 122);
  ctx.restore();
}
// the chosen light's beam edges, ring and name (all lights while the light panel is open, and on the plan); the model itself is drawn with the scene
// the height of the row that lies over the top of an upright phone's 3D view
const topRow = () => (phone.matches ? 44 : 0),
  ly0 = (p, rr) => p.y - rr * 0.7;
function drawLights(ctx, toC, scr, s, L) {
  const all = paneOn('light') || mode === 'top';
  L.lights.forEach(li => {
    if (li.prop) return;
    const q = toC(li.P),
      sel = selObj && selObj.id === li.l.id;
    if (q.z < 0.1 || (!sel && !all)) return;
    const p = scr(q);
    ctx.save();
    if (!li.omni && (sel || isPro())) {
      const ax = norm(cross(li.D, Math.abs(li.D.y) > 0.95 ? { x: 1, y: 0, z: 0 } : UP)),
        ay = cross(ax, li.D),
        Lb = 1.6;
      ctx.strokeStyle = kelvinCss(li.K);
      ctx.globalAlpha = 0.7;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2,
          d = add(add(li.D, ax, Math.tan(li.a) * Math.cos(a)), ay, Math.tan(li.a) * Math.sin(a)),
          e = toC(add(li.P, norm(d), Lb));
        if (e.z > 0.05) {
          const ep = scr(e);
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(ep.x, ep.y);
        }
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }
    const rr = Math.max(12, (0.36 * worldV.fp) / q.z);
    if (sel) selStroke(ctx, () => ctx.arc(p.x, p.y, rr, 0, Math.PI * 2), 2);
    if (!sel && rr < 20) {
      ctx.restore();
      return;
    }
    if (ly0(p, rr) < topRow() + 10) {
      ctx.restore();
      return;
    }
    const t = lightLabel(li.l);
    ctx.font = '600 12px "Pretendard Variable", sans-serif';
    const tw = ctx.measureText(t).width,
      lx = p.x + rr * 0.7 + 4,
      ly = ly0(p, rr);
    ctx.fillStyle = C.sheet;
    ctx.globalAlpha = 0.85;
    ctx.fillRect(lx - 3, ly - 8, tw + 6, 16);
    ctx.globalAlpha = 1;
    ctx.fillStyle = sel ? SEL : C.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(t, lx, ly);
    ctx.restore();
  });
}
function drawHeatLegend(ctx) {
  const x = 70,
    { y } = compassAt();
  ctx.save();
  ctx.fillStyle = C.sheet;
  ctx.globalAlpha = 0.88;
  ctx.fillRect(x - 8, y - 16, 176, 40);
  ctx.globalAlpha = 1; // right of the compass
  for (let i = 0; i < 140; i++) {
    ctx.fillStyle = heatCol(Math.pow(10, (i / 140) * 4));
    ctx.fillRect(x + i, y, 1.2, 8);
  }
  ctx.fillStyle = C.ink;
  ctx.font = '500 12px "Pretendard Variable", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('바닥 조도 (lux)', x, y - 4);
  ctx.textBaseline = 'top';
  [
    [0, '1'],
    [35, '10'],
    [70, '100'],
    [105, '1k'],
    [136, '10k'],
  ].forEach(([o, t]) => ctx.fillText(t, x + o, y + 10));
  ctx.restore();
}
function distSeg(p, a, b) {
  const vx = b.x - a.x,
    vy = b.y - a.y,
    l2 = vx * vx + vy * vy || 1;
  const t = clamp(((p.x - a.x) * vx + (p.y - a.y) * vy) / l2, 0, 1);
  return Math.hypot(p.x - a.x - vx * t, p.y - a.y - vy * t);
}
// the 180° line on the floor, run out past both people, with the allowed half shaded (red when this shot's camera is on the wrong side),
// and each person's eyeline as an arrow from the head
function drawAxis(ctx, toC, scr, s) {
  const ax = axisOf(),
    on = k => k === 'A' || (s[k] && s[k].on),
    chk = axisCheck(s);
  const P = (p, y = 0.01) => {
    const q = toC({ x: p.x, y, z: p.z });
    return q.z > 0.05 ? scr(q) : null;
  };
  if (on(ax.a) && on(ax.b)) {
    const A = s[ax.a],
      B = s[ax.b],
      dx = B.x - A.x,
      dz = B.z - A.z,
      L = Math.hypot(dx, dz);
    if (L > 0.05) {
      const u = { x: dx / L, z: dz / L },
        n = { x: -u.z, z: u.x },
        M = { x: (A.x + B.x) / 2, z: (A.z + B.z) / 2 },
        R = Math.max(4.5, L * 2.5),
        bad = chk.state === 'cross';
      if (chk.want) {
        const pts = [];
        for (let i = 0; i <= 28; i++) {
          const t = (i / 28) * Math.PI;
          pts.push(
            P({
              x: M.x + u.x * R * Math.cos(t) + n.x * chk.want * R * Math.sin(t),
              z: M.z + u.z * R * Math.cos(t) + n.z * chk.want * R * Math.sin(t),
            }),
          );
        }
        if (pts.every(Boolean)) {
          ctx.fillStyle = bad ? C.warn : flat() ? PLAN_INK : SEL;
          ctx.globalAlpha = bad ? 0.16 : flat() ? 0 : 0.05;
          ctx.beginPath();
          pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
          ctx.closePath();
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
      ctx.strokeStyle = bad ? C.warn : flat() ? '#8A8A8A' : 'rgba(255,255,255,.75)';
      ctx.lineWidth = bad ? 2 : flat() ? 1 : 1.25;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      for (let t = -R; t < L + R; t += 0.25) {
        const p1 = P({ x: A.x + u.x * t, z: A.z + u.z * t }),
          p2 = P({ x: A.x + u.x * (t + 0.25), z: A.z + u.z * (t + 0.25) });
        if (p1 && p2) {
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
        }
      }
      ctx.stroke();
      ctx.setLineDash([]);
      const cw = ctx.canvas.clientWidth,
        ch = ctx.canvas.clientHeight - viewCov,
        keep = [
          scr(toC({ x: s.cam.x, y: s.cam.y, z: s.cam.z })),
          ...subjKeys(s).map(k => P(s[k], headY(s, s[k]))),
          ...subjKeys(s).map(k => P(s[k], 0.4)),
        ].filter(Boolean);
      let lp = null,
        far = 0;
      for (let t = -R; t <= L + R; t += 0.25) {
        const p = P({ x: A.x + u.x * t, z: A.z + u.z * t });
        if (!p || p.x < 48 || p.x > cw - 48 || p.y < 72 || p.y > ch - 28) continue;
        const d = Math.min(160, ...keep.map(k => Math.hypot(k.x - p.x, k.y - p.y))) - Math.abs(t - L - 1.5) * 4;
        if (d > far) {
          far = d;
          lp = p;
        }
      }
      if (lp && far > 40 && !focusOpen()) {
        ctx.font = '600 12px "Pretendard Variable", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillStyle = bad ? C.warn : flat() ? PLAN_INK : SEL;
        ctx.fillText(`180° ${ax.a}–${ax.b}${bad ? ' · 넘었어요' : ''}`, lp.x, lp.y - 4);
      }
    }
  }
  // eyelines: where each person looks, from eye height, 1.2 m out
  subjKeys(s).forEach(k => {
    const sb = s[k],
      y = headY(s, sb),
      f = sb.face * DEG,
      h = P({ x: sb.x + Math.sin(f) * 0.22, z: sb.z + Math.cos(f) * 0.22 }, y),
      e = P({ x: sb.x + Math.sin(f) * 1.3, z: sb.z + Math.cos(f) * 1.3 }, y);
    if (!h || !e) return;
    ctx.strokeStyle = CAST_COL[k];
    ctx.fillStyle = CAST_COL[k];
    ctx.lineWidth = 1.6;
    ctx.globalAlpha = 0.85;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(h.x, h.y);
    ctx.lineTo(e.x, e.y);
    ctx.stroke();
    ctx.setLineDash([]);
    const a = Math.atan2(e.y - h.y, e.x - h.x);
    ctx.beginPath();
    ctx.moveTo(e.x, e.y);
    ctx.lineTo(e.x - 7 * Math.cos(a - 0.45), e.y - 7 * Math.sin(a - 0.45));
    ctx.lineTo(e.x - 7 * Math.cos(a + 0.45), e.y - 7 * Math.sin(a + 0.45));
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
  });
}
// start → end paths: the camera along its move at lens height (blue, S → E), each person's walk on the floor (their colour, dashed)
function drawPaths(ctx, toC, scr) {
  const d = canon(() => {
    const s = cur();
    if (!s.end) return null;
    const cams = [],
      acts = {};
    for (let i = 0; i <= 72; i++) {
      const v = shotAt(s, i / 72);
      cams.push({ ...v.cam });
      for (const k of subjKeys(s)) (acts[k] = acts[k] || []).push({ x: v[k].x, y: 0.02, z: v[k].z });
    }
    return { cams, acts };
  });
  if (!d) return;
  const line = (pts, col, dash, w) => {
    const ps = pts.map(p => {
      const q = toC(p);
      return q.z > 0.05 ? scr(q) : null;
    });
    if (ps.filter(Boolean).length < 2) return null;
    const len = pts.reduce(
      (m, p, i) => (i ? m + Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y, p.z - pts[i - 1].z) : 0),
      0,
    );
    if (len < 0.05) return null;
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.lineWidth = w;
    ctx.setLineDash(dash);
    ctx.beginPath();
    let on = false;
    ps.forEach(p => {
      if (!p) {
        on = false;
        return;
      }
      on ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
      on = true;
    });
    ctx.stroke();
    ctx.setLineDash([]);
    const a = ps[ps.length - 1],
      b = ps[ps.length - 2];
    if (a && b) {
      const t = Math.atan2(a.y - b.y, a.x - b.x);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(a.x - 9 * Math.cos(t - 0.45), a.y - 9 * Math.sin(t - 0.45));
      ctx.lineTo(a.x - 9 * Math.cos(t + 0.45), a.y - 9 * Math.sin(t + 0.45));
      ctx.closePath();
      ctx.fill();
    }
    return ps;
  };
  const back = kf === 'end' && !play,
    tag = (ps, col) => {
      const p = ps[back ? 0 : ps.length - 1],
        txt = back ? '시작' : '끝';
      if (!p) return;
      ctx.font = '600 12px "Pretendard Variable", sans-serif';
      const w = ctx.measureText(txt).width + 10;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.roundRect(p.x - w / 2, p.y - 9, w, 18, 4);
      ctx.fill();
      ctx.fillStyle = '#0D0E0F';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, p.x, p.y + 0.5);
    }; // the other end is where the camera or the person stands now
  const cp = line(d.cams, flat() ? '#6B7A1E' : C.accent, [], 2.2);
  if (cp) tag(cp, SEL);
  for (const k of Object.keys(d.acts)) {
    const ap = line(d.acts[k], CAST_COL[k], [5, 4], 2);
    if (ap) tag(ap, CAST_COL[k]);
  }
}
// actor marks: a tape T on the floor where each person starts (and ends, when they walk) — toes on the bar, as the crew lays them. Top view.
function drawMarks(ctx, toC, scr) {
  if (mode !== 'top') return;
  const marks = canon(() => {
    const s = cur(),
      out = [];
    for (const k of subjKeys(s)) {
      out.push({ k, p: s[k], n: 1 });
      const e = s.end && s.end.actors && s.end.actors[k];
      if (e && Math.hypot(e.x - s[k].x, e.z - s[k].z) > 0.05) out.push({ k, p: e, n: 2 });
      else out.pop(); /* they stay where they stand */
    }
    return out;
  });
  const P = (x, z) => {
    const q = toC({ x, y: 0.015, z });
    return q.z > 0.05 ? scr(q) : null;
  };
  ctx.save();
  ctx.lineCap = 'round';
  for (const m of marks) {
    const f = m.p.face * DEG,
      fx = Math.sin(f),
      fz = Math.cos(f),
      rx = Math.cos(f),
      rz = -Math.sin(f),
      cx = m.p.x + fx * 0.2,
      cz = m.p.z + fz * 0.2;
    const a = P(cx - rx * 0.18, cz - rz * 0.18),
      b = P(cx + rx * 0.18, cz + rz * 0.18),
      c = P(cx, cz),
      d = P(cx - fx * 0.2, cz - fz * 0.2);
    if (!a || !b || !c || !d) continue;
    ctx.strokeStyle = CAST_COL[m.k];
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.moveTo(c.x, c.y);
    ctx.lineTo(d.x, d.y);
    ctx.stroke();
    ctx.fillStyle = CAST_COL[m.k];
    ctx.font = '700 12px "Pretendard Variable", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const e = a.x > b.x ? a : b;
    ctx.fillText(`${m.k}${m.n}`, e.x + 4, e.y);
  }
  ctx.restore();
}
function drawTape(ctx, toC, scr) {
  if (mode !== 'top' || !tape.on || !tape.a || !tape.b) return;
  const pa = toC({ ...tape.a, y: 0.02 }),
    pb = toC({ ...tape.b, y: 0.02 });
  if (pa.z < 0.05 || pb.z < 0.05) return;
  const a = scr(pa),
    b = scr(pb),
    L = Math.hypot(tape.b.x - tape.a.x, tape.b.z - tape.a.z);
  ctx.save();
  ctx.strokeStyle = '#F2B22E';
  ctx.fillStyle = '#F2B22E';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
  for (const p of [a, b]) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  const t = `${fmt(L, 2)}m`,
    mx = (a.x + b.x) / 2,
    my = (a.y + b.y) / 2;
  ctx.font = '700 12.5px "Pretendard Variable", sans-serif';
  const w = ctx.measureText(t).width;
  ctx.fillStyle = 'rgba(10,12,16,.85)';
  ctx.fillRect(mx - w / 2 - 6, my - 20, w + 12, 18);
  ctx.fillStyle = '#F2B22E';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, mx, my - 11);
  ctx.restore();
}
function drawCrane(ctx, toC, scr, s, r, g, k) {
  const cr = s.crane,
    P = g.pivot,
    a0 = cr.swing * DEG,
    rh = g.L * Math.cos(g.phi),
    mx = ARM_MAX[r.kind];
  const curves = [
    {
      id: 'swing',
      col: AX.pan,
      lab: '스윙',
      pt: th => ({ x: P.x + Math.sin(th) * rh, y: g.tip.y, z: P.z + Math.cos(th) * rh }),
      from: a0 - Math.PI,
      to: a0 + Math.PI,
      lt: a0 + 0.45,
    },
    {
      id: 'boom',
      col: AX.y,
      lab: '붐',
      pt: th => ({
        x: P.x + Math.sin(a0) * g.L * Math.cos(th),
        y: P.y + g.L * Math.sin(th),
        z: P.z + Math.cos(a0) * g.L * Math.cos(th),
      }),
      from: -mx,
      to: mx,
      lt: mx,
    },
  ];
  const active = id => wDrag && (wDrag.t === 'cring' || wDrag.t === 'clen') && wDrag.id === id;
  ctx.font = '600 12px "Pretendard Variable", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const tag = (q, t, col) => {
    if (q.z < 0.1) return;
    const p = scr(q),
      tw = ctx.measureText(t).width;
    ctx.fillStyle = C.sheet;
    ctx.globalAlpha = 0.85;
    ctx.fillRect(p.x - tw / 2 - 4, p.y - 8, tw + 8, 16);
    ctx.globalAlpha = 1;
    ctx.fillStyle = col;
    ctx.fillText(t, p.x, p.y);
  };
  curves.forEach(c => {
    const pts = [];
    for (let i = 0; i <= 72; i++) {
      const th = c.from + ((c.to - c.from) * i) / 72,
        q = toC(c.pt(th));
      pts.push(q.z > 0.05 ? { ...scr(q), th } : null);
    }
    ctx.beginPath();
    pts.forEach((p, i) => {
      if (!p) return;
      i && pts[i - 1] ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
    });
    ctx.strokeStyle = C.sheet;
    ctx.lineWidth = active(c.id) ? 6 : 4.5;
    ctx.stroke();
    ctx.strokeStyle = c.col;
    ctx.lineWidth = active(c.id) ? 3.5 : 2.2;
    ctx.stroke();
    tag(toC(c.pt(c.lt)), c.lab, c.col);
    worldHandles.push({
      t: 'cring',
      id: c.id,
      pt: c.pt,
      pts,
      hit: p => {
        let m = 99;
        for (let i = 1; i < pts.length; i++) if (pts[i] && pts[i - 1]) m = Math.min(m, distSeg(p, pts[i - 1], pts[i]));
        return m < 9 * k ? m + 1 : 99;
      },
    });
  });
  if (r.kind === 'tele') {
    const dir = { x: Math.sin(a0) * Math.cos(g.phi), y: Math.sin(g.phi), z: Math.cos(a0) * Math.cos(g.phi) },
      q0 = toC(g.tip),
      q1 = toC(add(g.tip, dir, 0.9));
    if (q0.z > 0.05 && q1.z > 0.05) {
      const o0 = scr(q0),
        tp = scr(q1);
      ctx.lineCap = 'round';
      ctx.strokeStyle = C.sheet;
      ctx.fillStyle = C.sheet;
      ctx.lineWidth = 6;
      arrow(ctx, o0.x, o0.y, tp.x, tp.y, 15);
      ctx.strokeStyle = AX.z;
      ctx.fillStyle = AX.z;
      ctx.lineWidth = active('len') ? 4 : 3;
      arrow(ctx, o0.x, o0.y, tp.x, tp.y, 12);
      tag(toC(add(g.tip, dir, 1.25)), '암 길이', AX.z);
      worldHandles.push({
        t: 'clen',
        id: 'len',
        o0,
        tp,
        Lm: 0.9,
        hit: p => {
          const d = distSeg(p, o0, tp);
          return d < 9 * k && Math.hypot(p.x - o0.x, p.y - o0.y) > 10 ? d : 99;
        },
      });
    }
  }
  // the base stays put: mark it on the floor
  const bq = toC({ x: g.base.x, y: 0.01, z: g.base.z });
  if (bq.z > 0.1) {
    const bp = scr(bq);
    ctx.strokeStyle = AX.pan;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bp.x, bp.y, 9, 0, Math.PI * 2);
    ctx.stroke();
  }
}
function drawJointDots(ctx, toC, scr, s, k) {
  const { k: key, o, c } = poseWho();
  if (c.who === 'dog' || !s[key] || mode === 'top') return;
  const sk = skeleton(key, o),
    lie = o.pose === 'lie';
  for (const [j, part] of JOINT_DOTS) {
    if (lie && part !== 'head' && part !== 'torso') continue;
    const w = jointWorld(o, sk.J[j]),
      q = toC(w);
    if (q.z < 0.15) continue;
    const p = scr(q),
      on = posePart === part,
      r = on ? 8 : 6;
    if (on) {
      selKnob(ctx, p, r - 1);
      selStroke(ctx, () => ctx.arc(p.x, p.y, r + 5, 0, Math.PI * 2));
    } else {
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = SEL;
      ctx.fillStyle = 'rgba(16,17,19,.7)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, r - 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    worldHandles.push({
      t: 'joint',
      k: key,
      part,
      j,
      w,
      p,
      hit: m => (Math.hypot(m.x - p.x, m.y - p.y) < 14 * k ? 0.1 : 99),
    });
  }
}
function drawHandles(ctx, toC, scr, s, SB) {
  worldHandles = [];
  const k = pad();
  // lights: grab the head to move it on the floor plan (height in the light panel)
  shotLights(s).forEach(l => {
    const q = toC(l);
    if (q.z < 0.1) return;
    const p = scr(q),
      rr = Math.max(13, (0.3 * worldV.fp) / q.z) * k;
    worldHandles.push({
      t: 'light',
      id: l.id,
      x: p.x,
      y: p.y,
      hit: m => (Math.hypot(m.x - p.x, m.y - p.y) < rr ? 1 : 99),
      near: m => Math.hypot(m.x - p.x, m.y - p.y) / rr,
    });
  });
  lampAim(ctx, toC, scr, s, k);
  pieceHandles(ctx, toC, scr, k);
  drawBuild(ctx, toC, scr, k); // furniture, walls, doors: the body itself is what is pressed (set.js); what is being drawn (build.js)
  // subjects: body + facing dot
  subjKeys(s).forEach(key => {
    const sb = s[key],
      skh = skeleton(key, sb);
    const fy = footY(sb),
      tall = skh.top - fy,
      bq = toC({ x: sb.x, y: fy + tall * 0.55, z: sb.z });
    if (bq.z < 0.2) return;
    const bp = scr(bq),
      rr = Math.max(14, ((skh.dog ? 0.3 : (0.32 * tall) / 1.7) * worldV.fp) / bq.z);
    worldHandles.push({
      t: 'subj',
      k: key,
      x: bp.x,
      y: bp.y,
      hit: p => (Math.hypot(p.x - bp.x, (p.y - bp.y) * 0.5) < rr ? 50 : 99),
      near: p => Math.hypot(p.x - bp.x, (p.y - bp.y) * 0.5) / rr,
    });
    // which way they face: a ring at the feet and a knob to turn them, for the chosen person (for everyone on the plan)
    const sel = selObj && selObj.kind === 'subj' && selObj.k === key;
    if (!sel && mode !== 'top') return;
    if (flat() && !sel) return;
    if (sel) {
      const ring = [];
      for (let i = 0; i <= 28; i++) {
        const t = (i / 28) * Math.PI * 2,
          q = toC({ x: sb.x + Math.cos(t) * 0.42, y: fy + 0.01, z: sb.z + Math.sin(t) * 0.42 });
        if (q.z < 0.1) return;
        ring.push(scr(q));
      }
      selStroke(ctx, () => ring.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))));
    }
    const th = sb.face * DEG,
      fq = toC({ x: sb.x + Math.sin(th) * 0.8, y: fy + 0.01, z: sb.z + Math.cos(th) * 0.8 }),
      gq = toC({ x: sb.x + Math.sin(th) * 0.42, y: fy + 0.01, z: sb.z + Math.cos(th) * 0.42 }); // from the ring, not through the body
    if (fq.z > 0.1 && gq.z > 0.1) {
      const a = scr(gq),
        b = scr(fq);
      selStroke(
        ctx,
        () => {
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        },
        1,
      );
      selKnob(ctx, b, sel ? 6 : 4.5);
      worldHandles.push({
        t: 'face',
        k: key,
        hit: p => (Math.hypot(p.x - b.x, p.y - b.y) < 13 * k ? 0 : 99),
        near: p => Math.hypot(p.x - b.x, p.y - b.y) / (13 * k),
      });
    }
  });
  // the joints only while 동작 is open: otherwise a press on a person moves the person
  if (paneOn('person', 'pose') && jointsOn()) drawJointDots(ctx, toC, scr, s, k);
  drawSunAndCompass(ctx, toC, scr);
  // crane: a tap on the arm takes it in hand; then the ring at the tip swings it, the arc booms it, the arrow runs a telescopic arm in and out
  const rev = shotRig(s),
    cg = isCrane(rev.r) && rev.geo && rev.geo.pivot ? rev.geo : null;
  if (cg) {
    const a = toC(cg.pivot),
      b = toC(cg.tip);
    if (a.z > 0.1 && b.z > 0.1) {
      const pa = scr(a),
        pb = scr(b);
      worldHandles.push({ t: 'arm', hit: p => (distSeg(p, pa, pb) < 10 * k ? 40 : 99) });
    }
  }
  const crane = craneOn && cg && cg.hand ? cg : null;
  if (craneOn && !crane) {
    craneOn = false;
    setTimeout(syncBars);
  }
  if (crane) drawCrane(ctx, toC, scr, s, rev.r, crane, k);
  // while focus is being set: the focus plane (solid) and the near / far limits of the depth of field (dashed) on the floor, across the picture's width
  if (focusOpen()) drawFocusPlanes(ctx, toC, scr, s, SB);
  // camera gizmo: arrows truck / boom / dolly along the camera's floor heading, rings pan / tilt / roll
  const P = SB.P,
    q0 = toC(P);
  if (q0.z < 0.2) return;
  const o0 = scr(q0),
    ppm = worldV.fp / q0.z,
    Lm = 78 / ppm,
    cw = ctx.canvas.clientWidth || 1e4,
    ch = ctx.canvas.clientHeight || 1e4;
  gizmoSpot = { x: o0.x, y: o0.y, r: 96 };
  // the camera itself is a tap target: tapping it shows the move arrows and turn rings, tapping empty floor hides them again
  const free = (camMove === 'free' || liteOn()) && !crane,
    top = mode === 'top';
  // its mark (or grab handle) is `core`; round it the drawn body can be pressed as well, as large as it looks (up to 60 px)
  const core = (free && camSel ? 24 : 16) * k,
    bodyR = Math.max(core, Math.min(60, 0.22 * ppm)),
    cd = p => Math.hypot(p.x - o0.x, p.y - o0.y);
  worldHandles.push({
    t: 'cam',
    free,
    core,
    dist: cd,
    hit: p => (cd(p) < core ? 2 : cd(p) < bodyR ? 45 : 99),
    near: p => cd(p) / bodyR,
  });
  if (!camSel) {
    if (flat()) return;
    ctx.strokeStyle = C.accent;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.arc(o0.x, o0.y, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = C.accent;
    ctx.beginPath();
    ctx.arc(o0.x, o0.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  if (flat() && free) return camAim(ctx, o0, s, SB, k);
  const axes = free
    ? []
    : [
        { id: 'x', v: SB.rh, lab: 'X 트럭' },
        { id: 'y', v: UP, lab: 'Y 붐' },
        { id: 'z', v: SB.fh, lab: 'Z 달리' },
      ].filter(a => !top || a.id !== 'y');
  const rings = [
    { id: 'pan', R: Lm * 0.95, a: { x: 0, y: 0, z: 1 }, b: { x: 1, y: 0, z: 0 }, th0: SB.yaw * DEG, lab: '팬' },
    { id: 'tilt', R: Lm * 0.72, a: SB.fh, b: UP, th0: SB.pitch * DEG, lab: '틸트' },
    { id: 'roll', R: Lm * 0.5, a: SB.r, b: SB.u, th0: Math.PI / 2, lab: '롤' },
  ];
  rings
    .filter(rg => !top || rg.id === 'pan')
    .forEach(rg => {
      const pt = th => add(add(P, rg.a, rg.R * Math.cos(th)), rg.b, rg.R * Math.sin(th));
      const pts = [];
      for (let i = 0; i <= 64; i++) {
        const th = (i / 64) * Math.PI * 2,
          q = toC(pt(th));
        pts.push(q.z > 0.05 ? { ...scr(q), th } : null);
      }
      const active = wDrag && wDrag.t === 'ring' && wDrag.id === rg.id;
      ctx.beginPath();
      pts.forEach((p, i) => {
        if (!p) return;
        i && pts[i - 1] ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
      });
      ctx.strokeStyle = C.sheet;
      ctx.lineWidth = active ? 6 : 4.5;
      ctx.stroke();
      ctx.strokeStyle = AX[rg.id];
      ctx.lineWidth = active ? 3.5 : 2.2;
      ctx.stroke();
      const kq = toC(pt(rg.th0));
      if (kq.z > 0.05) {
        const kp = scr(kq);
        ctx.fillStyle = AX[rg.id];
        ctx.beginPath();
        ctx.arc(kp.x, kp.y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '600 12px "Pretendard Variable", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(rg.lab, clamp(kp.x, 14, cw - 14), clamp(kp.y - 7, 18, ch - 4));
      }
      worldHandles.push({
        t: 'ring',
        id: rg.id,
        pt,
        pts,
        hit: p => {
          let m = 99;
          for (let i = 1; i < pts.length; i++)
            if (pts[i] && pts[i - 1]) m = Math.min(m, distSeg(p, pts[i - 1], pts[i]));
          return m < 8 * k ? m + 1 : 99;
        },
      });
    });
  if (!crane)
    axes.forEach(ax => {
      const tq = toC(add(P, ax.v, Lm));
      if (tq.z < 0.05) return;
      const tp = scr(tq);
      const active = wDrag && wDrag.t === 'axis' && wDrag.id === ax.id;
      ctx.lineCap = 'round';
      ctx.strokeStyle = C.sheet;
      ctx.fillStyle = C.sheet;
      ctx.lineWidth = active ? 7 : 6;
      arrow(ctx, o0.x, o0.y, tp.x, tp.y, 15);
      ctx.strokeStyle = AX[ax.id];
      ctx.fillStyle = AX[ax.id];
      ctx.lineWidth = active ? 4 : 3;
      arrow(ctx, o0.x, o0.y, tp.x, tp.y, 12);
      const dx = tp.x - o0.x,
        dy = tp.y - o0.y,
        l = Math.hypot(dx, dy) || 1;
      ctx.font = '600 12px "Pretendard Variable", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const tw = ctx.measureText(ax.lab).width,
        lx = clamp(tp.x + (dx / l) * 18, tw / 2 + 6, cw - tw / 2 - 6),
        ly = clamp(tp.y + (dy / l) * 14, 12, ch - 12);
      ctx.fillStyle = C.sheet;
      ctx.globalAlpha = 0.85;
      ctx.fillRect(lx - tw / 2 - 3, ly - 8, tw + 6, 16);
      ctx.globalAlpha = 1;
      ctx.fillStyle = AX[ax.id];
      ctx.fillText(ax.lab, lx, ly);
      worldHandles.push({
        t: 'axis',
        id: ax.id,
        v: ax.v,
        o0,
        tp,
        Lm,
        hit: p => {
          const d = distSeg(p, o0, tp);
          return d < 9 * k && Math.hypot(p.x - o0.x, p.y - o0.y) > 8 ? d : 99;
        },
      });
    });
  if (free) {
    // a grab handle on the camera: four arrows on the floor plane's directions, the camera height stays where it is
    const on = wDrag && wDrag.t === 'camfree' && wDrag.moved;
    ctx.globalAlpha = on ? 1 : 0.92;
    ctx.fillStyle = C.accent;
    ctx.beginPath();
    ctx.arc(o0.x, o0.y, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = C.sheet;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ].forEach(([a, b]) => {
      const tx = o0.x + a * 10,
        ty = o0.y + b * 10;
      ctx.moveTo(o0.x + a * 3, o0.y + b * 3);
      ctx.lineTo(tx, ty);
      ctx.moveTo(tx - a * 3.5 + b * 3.5, ty - b * 3.5 + a * 3.5);
      ctx.lineTo(tx, ty);
      ctx.lineTo(tx - a * 3.5 - b * 3.5, ty - b * 3.5 - a * 3.5);
    });
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.font = '600 12px "Pretendard Variable", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const lab = '끌어서 이동',
      tw = ctx.measureText(lab).width,
      lx = clamp(o0.x, tw / 2 + 6, cw - tw / 2 - 6),
      ly = clamp(o0.y + 20, 4, ch - 18);
    ctx.fillStyle = C.sheet;
    ctx.globalAlpha = 0.85;
    ctx.fillRect(lx - tw / 2 - 4, ly - 2, tw + 8, 16);
    ctx.globalAlpha = 1;
    ctx.fillStyle = C.accent;
    ctx.fillText(lab, lx, ly);
    return;
  }
  ctx.fillStyle = C.sheet;
  ctx.strokeStyle = C.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(o0.x, o0.y, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}
const focusOpen = () => (inspX ? inspSecShown('cam', 'focus') : pane === 'cam' && paneTabSel.cam === 'focus');
function drawFocusPlanes(ctx, toC, scr, s, SB) {
  const o = optics(s),
    g = { x: SB.P.x, y: 0.02, z: SB.P.z },
    cosT = Math.max(0.2, Math.cos(s.cam.tilt * DEG));
  const seg = (d, col, w, dash, lab) => {
      if (!(d > 0) || d > 60) return;
      const h = d / cosT,
        half = h * o.tanH,
        c = add(g, SB.fh, h),
        a = toC(add(c, SB.rh, -half)),
        b = toC(add(c, SB.rh, half));
      if (a.z < 0.1 || b.z < 0.1) return;
      const A = scr(a),
        B = scr(b);
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = w;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(B.x, B.y);
      ctx.stroke();
      ctx.setLineDash([]);
      if (lab) {
        ctx.font = '600 12px "Pretendard Variable", sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle'; // its name on a plate under the lower end of the line
        const tw = ctx.measureText(lab).width,
          e = A.y > B.y ? A : B,
          y = clamp(e.y + 18, topRow() + 14, ctx.canvas.clientHeight - viewCov - 16),
          c = compassAt(),
          x0 = sunSeen().compass && Math.abs(y - c.y) < c.r + 9 ? c.x + c.r + 8 : 10,
          pip = $('#pip'),
          x1 =
            !worldCv && pip.offsetWidth && y < pip.offsetTop + pip.offsetHeight + 12 && y > pip.offsetTop - 12
              ? pip.offsetLeft - 12
              : ctx.canvas.clientWidth - 10,
          x = clamp(e.x - tw / 2, x0, Math.max(x0, x1 - tw)); // beside the compass and the small picture
        ctx.fillStyle = C.sheet;
        ctx.globalAlpha = 0.85;
        ctx.fillRect(x - 5, y - 9, tw + 10, 18);
        ctx.globalAlpha = 1;
        ctx.fillStyle = flat() ? '#fff' : col;
        ctx.fillText(lab, x, y);
      }
      ctx.restore();
    },
    faint = flat() ? '#8E8B84' : 'rgba(255,255,255,.65)';
  const fd = o.fd >= 999 ? Infinity : o.fd;
  // the band between near and far, faint, so the plane and the depth of field read as different things
  if (isFinite(o.near) && o.near < 60) {
    const far = Math.min(isFinite(o.far) ? o.far : 60, 60),
      pts = [
        [o.near, -1],
        [o.near, 1],
        [far, 1],
        [far, -1],
      ].map(([d, sg]) => {
        const h = d / cosT;
        return toC(add(add(g, SB.fh, h), SB.rh, sg * h * o.tanH));
      });
    if (pts.every(q => q.z > 0.1)) {
      const Q = pts.map(scr);
      ctx.save();
      ctx.fillStyle = flat() ? 'rgba(27,28,30,.06)' : 'rgba(255,255,255,.06)';
      ctx.beginPath();
      Q.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
  seg(o.near, faint, 1.5, [5, 4]);
  if (isFinite(o.far)) seg(o.far, faint, 1.5, [5, 4]);
  if (isFinite(fd))
    seg(
      fd,
      flat() ? PLAN_INK : '#fff',
      2,
      [],
      `초점 ${fmtM(fd)} · 심도 ${fmtM(o.near)}–${isFinite(o.far) ? fmtM(o.far) : '∞'}`,
    );
}
function wLocal(e) {
  const r = $('#world').getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top };
}
function groundHit(p, V) {
  const d = add(add(V.f, V.r, (p.x - V.W / 2) / V.fp), V.u, -(p.y - V.cy) / V.fp);
  if (d.y > -1e-4) return null;
  const t = -V.P.y / d.y;
  return t > 0 && t < 400 ? add(V.P, d, t) : null;
}
function planeHit(p, V, y) {
  const d = add(add(V.f, V.r, (p.x - V.W / 2) / V.fp), V.u, -(p.y - V.cy) / V.fp);
  if (Math.abs(d.y) < 1e-4) return null;
  const t = (y - V.P.y) / d.y;
  return t > 0 && t < 400 ? add(V.P, d, t) : null;
}
function projW(V, w) {
  const d = sub3(w, V.P),
    z = dot(d, V.f);
  return { x: V.W / 2 + (dot(d, V.r) / z) * V.fp, y: V.cy - (dot(d, V.u) / z) * V.fp };
}
function craneToggle(on = !craneOn) {
  const s = cur();
  if (on && !craneTake(s)) {
    toast('지미집이나 크레인을 쓰는 샷에서만 움직일 수 있어요');
    return;
  }
  craneOn = on;
  if (on) {
    selObj = null;
    if (small() && pane) openPane(null);
  }
  changed(true);
  syncBars(); // a phone: the sheet makes room for the crane and its buttons
}
