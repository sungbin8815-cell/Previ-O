// Runs the app: joins the buttons, fields and gestures to the functions of the other files, reads what was saved, and draws the first picture. The order of the lines matters here. Loaded last, before video.js.

try {
  uiMode = localStorage.getItem('framecontis.uimode');
} catch (e) {}
document.documentElement.classList.toggle('simple', uiMode === 'simple');
if (!state.set) state.set = blankSet();
if (!state.set.sun) state.set.sun = { on: false, month: 10, hour: 17.6, north: 0, wx: 'clear' };
state.set.lights = state.set.lights || [];
state.set.props = state.set.props || [];
if (state.lit === undefined) state.lit = true;
try {
  const g = localStorage.getItem('framecontis.guide');
  if (g) showThirds = g;
  guideFlip = +localStorage.getItem('framecontis.guideflip') || 0;
} catch (e) {}
try {
  LENS_CAL = JSON.parse(localStorage.getItem('previo.lenscal') || '{}');
} catch (e) {}
/* ---------- cinematography engine: pure maths shared by the calculators, the 3D view and the focus game ----------
   Every length carries its unit in the name (Mm = millimetres, M = metres). Physical results (lux, stops, DoF) are computed
   here and never read back from rendered pixels: the 3D view's brightness is a picture of these numbers, not a measurement.
   Lighting assumes an ideal point source (inverse square + Lambert cosine). Real fixtures differ near the source, with the
   beam pattern, size of the emitter, diffusion and reflections — measured values always win over this model. */
SENSORS.forEach(x => {
  if (x.res && !SENSOR_RES[x.id]) SENSOR_RES[x.id] = x.res;
});
const LAB_NAMES = COLOR_NAMES.map(([h, en, ko]) => {
  const n = parseInt(h.slice(1), 16);
  return { lab: labOf(n >> 16, (n >> 8) & 255, n & 255), en, ko };
});
// What is pressed while something plays is meant for the shot itself, not for the frame just being shown (a change to that would be thrown
// away): the play ends first. Only what changes no shot goes on with it: looking round in 3D, the full screen, folding the strip.
{
  const goesOn = e =>
    e.target.closest &&
    e.target.closest(
      '#playBtn,#seqBtn,#animStop,#fsBtn,#stripToggle,.ax-host:is([data-for="playBtn"],[data-for="seqBtn"],[data-for="fsBtn"])',
    );
  addEventListener(
    'pointerdown',
    e => {
      if (!play || goesOn(e)) return;
      if (e.target.id === 'view') {
        stopPlay();
        e.stopPropagation();
        return;
      }
      /* a tap on the picture only stops it */ if (e.target.id === 'world') {
        const p = wLocal(e);
        if (!placing && !build.on && !worldHandles.some(h => h.hit(p) < 98)) return;
      }
      stopPlay();
    },
    true,
  );
  addEventListener(
    'keydown',
    e => {
      if (!play) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        stopPlay();
        return;
      }
      /* and closes nothing */ if (
        !play.seq &&
        !goesOn(e) &&
        !['Shift', 'Alt', 'Control', 'Meta', 'Tab', ' '].includes(e.key)
      )
        stopPlay();
    },
    true,
  );
  addEventListener(
    'wheel',
    e => {
      if (play && e.target.closest && e.target.closest('#view,[role="slider"]')) stopPlay();
    },
    { capture: true, passive: true },
  );
}
try {
  guideCol = localStorage.getItem('framecontis.guidecol') || guideCol;
  guideStr = +(localStorage.getItem('framecontis.guidestr') ?? 1);
} catch (e) {}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && !gl && window.THREE) {
    glTry = 0;
    glBack();
  }
});
/* ---------- scenery made in Blender (assets/blender/build_sky.py, build_ground.py, build_scenery.py, build_facade.py): sky domes,
   ground and floor textures, trees / pines / peaks / hills, building facades. Loaded once, after the app is up; until they arrive —
   or if they cannot load, or with ?env=0 — the original procedural set is drawn exactly as before. ---------- */
const ENV_ON = !/[?&]env=0\b/.test(location.search),
  ENV_V = '?v=5';
// the backdrop itself: Blender trees, pines, peaks and hills (instanced, one draw per piece of each kind) and facade-textured buildings
{
  const bd0 = glBackdrop;
  glBackdrop = function (g) {
    if (!envA) return bd0.apply(this, arguments);
    const items = backdropItems(bgOf()),
      gone = bdGone(),
      byKind = {},
      rnd = hashRnd('env-' + bgOf());
    const dot = plainPic(),
      roofM = new THREE.MeshStandardMaterial({ map: dot, roughnessMap: dot, metalnessMap: dot, roughness: 0.9 });
    roofM.color.setRGB(0.18, 0.18, 0.19);
    const facM = envA.facade.map(
      F =>
        new THREE.MeshStandardMaterial({
          map: F.map,
          roughnessMap: F.rm,
          metalnessMap: F.rm,
          roughness: 1,
          metalness: 1,
        }),
    );
    // after dark some rooms are lit: one card per lit bay, cut out by the glass of its own facade (shown by glSync at night and in the blue hour)
    const lr = hashRnd('lit-' + bgOf()),
      bays = facM.map(() => ({ p: [], u: [], c: [] })),
      tone = [
        [1, 0.94, 0.86],
        [1, 0.8, 0.6],
        [1, 1.08, 1.2],
      ];
    const litBays = (it, q) => {
      const c = Math.cos(it.yaw),
        sn = Math.sin(it.yaw),
        W = it.w / 2 + 0.03,
        D = it.d / 2 + 0.03,
        rows = Math.max(1, Math.round(it.h / 3)),
        at = (x, z) => [it.x + x * c + z * sn, it.z - x * sn + z * c];
      for (const [wide, P] of [
        [it.w, t => at(it.w * (0.5 - t), -D)],
        [it.d, t => at(W, it.d * (0.5 - t))],
        [it.d, t => at(-W, it.d * (t - 0.5))],
      ]) {
        const n = Math.max(1, Math.round(wide / 3));
        for (let i = 0; i < n; i++)
          for (let j = 0; j < rows; j++) {
            if (lr() > (j ? 0.3 : 0.45)) continue;
            const a = P(i / n),
              b = P((i + 1) / n),
              y0 = (j * it.h) / rows,
              y1 = y0 + it.h / rows,
              v = 0.35 + lr() * 0.9,
              T = tone[(lr() * 3) | 0];
            for (const [s, y, U, V] of [
              [a, y0, 0, 0],
              [b, y0, 1, 0],
              [b, y1, 1, 1],
              [a, y0, 0, 0],
              [b, y1, 1, 1],
              [a, y1, 0, 1],
            ]) {
              q.p.push(s[0], y, s[1]);
              q.u.push(U, V);
              q.c.push(T[0] * v, T[1] * v, T[2] * v);
            }
          }
      }
    };
    for (const it of items) {
      // what steps aside still takes its turn at the dice, so that all the rest stays as it was
      if (it.k === 'bldg' && gone.has(it)) {
        litBays(it, { p: [], u: [], c: [] });
        continue;
      }
      if (it.k === 'bldg') {
        const geo = new THREE.BoxGeometry(it.w, it.h, it.d),
          uv = geo.attributes.uv;
        for (let f = 0; f < 6; f++) {
          const wide = f < 2 ? it.d : it.w;
          for (let v = 0; v < 4; v++) {
            const i = f * 4 + v;
            if (f === 2 || f === 3) uv.setXY(i, 0.5, 0.5);
            else
              uv.setXY(
                i,
                uv.getX(i) * Math.max(1, Math.round(wide / 3)),
                uv.getY(i) * Math.max(1, Math.round(it.h / 3)),
              );
          }
        }
        geo.clearGroups();
        [0, 1, 2, 3, 4, 5].forEach(f => geo.addGroup(f * 6, 6, f === 2 || f === 3 ? 1 : 0));
        const fm = facM[it.tint % facM.length];
        const m = new THREE.Mesh(geo, [fm, roofM]);
        m.position.set(it.x, it.h / 2, it.z);
        m.rotation.y = it.yaw;
        m.receiveShadow = true;
        g.add(m);
        litBays(it, bays[it.tint % facM.length]);
        continue;
      }
      if (it.k === 'land') {
        const sand = bgOf() === 'sea',
          G = envGround(sand ? 'ground_sand' : 'ground_grass'),
          mat = new THREE.MeshStandardMaterial({ roughness: 0.95 });
        if (G) {
          mat.map = G.map;
          mat.normalMap = G.nrm;
        } else mat.color.setRGB(...(sand ? [0.55, 0.45, 0.3] : [0.1, 0.17, 0.06]));
        const d = new THREE.Mesh(landGeo(), mat);
        d.rotation.x = -Math.PI / 2;
        d.position.y = roomInfo() ? -0.05 : -0.002;
        d.receiveShadow = true;
        g.add(d);
        if (gl.gp) gl.gp.visible = gl.gp.userData.on = false;
        if (G) {
          const n = 160 / G.m;
          G.map.repeat.set(n, n);
          G.nrm.repeat.set(n, n);
        }
        continue;
      }
      if (it.k === 'sea') {
        g.add(seaMesh(it.r0));
        continue;
      }
      const kind =
        it.k === 'tree'
          ? 'tree'
          : it.k === 'pine'
            ? 'pine'
            : it.k === 'peak'
              ? 'peak'
              : it.k === 'hill'
                ? 'hill'
                : null;
      if (!kind) continue;
      const key = `${kind}_${(it.tint ?? 0) % 3}`;
      if (!envA.scen[key]) continue;
      let sx,
        sy,
        y = 0;
      if (kind === 'tree') {
        sy = it.h * 0.5 + it.cr * 2.1;
        sx = Math.max(sy * 0.75, it.cr * 2.3);
      } else if (kind === 'pine') {
        sy = it.h * 1.05;
        sx = sy * 0.95;
      } else if (kind === 'peak') {
        sy = it.h;
        sx = it.rad;
        y = -0.5;
      } else {
        sy = it.h;
        sx = it.rad;
        y = -0.3;
      }
      const M = new THREE.Matrix4().compose(
        new THREE.Vector3(it.x, y, it.z),
        new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * Math.PI * 2),
        new THREE.Vector3(sx, sy, sx),
      );
      if (!gone.has(it)) (byKind[key] = byKind[key] || []).push(M);
    }
    gl.litWin = new THREE.Group();
    g.add(gl.litWin);
    bays.forEach((q, k) => {
      if (!q.p.length) return;
      const geo = new THREE.BufferGeometry();
      for (const [n, a, w] of [
        ['position', q.p, 3],
        ['uv', q.u, 2],
        ['color', q.c, 3],
      ])
        geo.setAttribute(n, new THREE.Float32BufferAttribute(a, w));
      gl.litWin.add(
        new THREE.Mesh(
          geo,
          new THREE.MeshBasicMaterial({ map: glassTex(k), vertexColors: true, alphaTest: 0.5, side: THREE.DoubleSide }),
        ),
      );
    });
    for (const [key, Ms] of Object.entries(byKind))
      for (const part of envA.scen[key]) {
        const im = new THREE.InstancedMesh(part.geo, part.mat, Ms.length);
        Ms.forEach((M, i) => im.setMatrixAt(i, M));
        im.instanceMatrix.needsUpdate = true;
        const near = key.startsWith('tree') && Ms.length <= 24;
        im.castShadow = near;
        /* street trees throw shadows; whole forests would double the work, so they don't */ im.receiveShadow = true;
        im.frustumCulled = false;
        g.add(im);
      }
  };
}
/* ---------- set pieces modelled in Blender (assets/blender/build_props.py): the everyday furniture, street furniture and the car,
   with bevelled edges, stuffed cushions and contact shading baked into the vertex colours. Each piece's file is fetched the first time a
   scene uses it; until it arrives — or if it cannot load, or with ?props=0 — the piece is drawn from its face list exactly as before.
   The catalogue thumbnails, the 2-D views and the lighting maths keep using the face lists and bounding boxes. ---------- */
const PROPS_ON = !/[?&]props=0\b/.test(location.search),
  PROP_V = '?v=5';
const ptrs = new Map(),
  coarse = matchMedia('(pointer: coarse)'),
  pad = () => (coarse.matches ? 1.8 : 1);
// phone = the phone layout (phones are used upright only; held sideways, a wall asks to turn back); small = the same, for lighter rendering
const phone = matchMedia('(max-width: 999px) and (orientation: portrait), (max-width: 519px)');
/* viewport layouts, as in a 3D package (C4D): on a computer the stage shows one view ('1', the old stage with its 3D · 모니터 · 탑 switch)
   or three panes ('3'): 3D on the left (largest), top view upper right, camera lower right. Each pane picks its own view and keeps its own
   viewpoint; the active 3D/top pane owns the interactive canvas (#world) and the global viewer, the others are drawn from their own
   saved viewpoints a moment later (drawPassive). Phones always show one view. A stored '2' (two panes, retired) opens as three. */
let vpLay = (() => {
    try {
      const v = localStorage.getItem('previo.vp');
      if (v === '3' || v === '1') return v;
    } catch (e) {}
    return innerWidth >= 1280 ? '3' : '1';
  })(),
  worldCv = null,
  w2sz = null,
  w2T = 0;
vpLoad();
const wide = matchMedia('(min-width: 1024px) and (min-height: 640px)'); // tablets and computers: docked inspector, timeline
fitApp();
addEventListener('resize', fitApp);
addEventListener('orientationchange', () => setTimeout(fitApp, 250));
addEventListener('pageshow', () => setTimeout(fitApp, 60));
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) setTimeout(fitApp, 60);
});
document.addEventListener('focusin', () => setTimeout(fitApp, 60));
document.addEventListener('focusout', () => setTimeout(fitApp, 320));
if (window.visualViewport) {
  visualViewport.addEventListener('resize', fitApp);
  visualViewport.addEventListener('scroll', () => {
    if (scrollY) scrollTo(0, 0);
  });
}
// iOS pinch on the page and double-tap zoom would shift the whole app; the 3D view handles its own pinch
['gesturestart', 'gesturechange', 'gestureend'].forEach(t =>
  document.addEventListener(t, e => e.preventDefault(), { passive: false }),
);
// two fingers anywhere (a key held + a drag on the picture) must never turn into a page zoom: that would cancel the drag
document.addEventListener(
  'touchmove',
  e => {
    if (e.touches.length > 1 && e.cancelable) e.preventDefault();
  },
  { passive: false },
);
// how the camera is moved in the 3D and top views: 'free' = grab it and drag it over the floor (height kept), 'axis' = along the arrows
let camMove = (() => {
  try {
    return localStorage.getItem('previo.cammove') || 'free';
  } catch (e) {
    return 'free';
  }
})();
$('#tapeBtn').onclick = () => {
  tape.on = !tape.on;
  tape.a = tape.b = null;
  $('#tapeBtn').setAttribute('aria-pressed', tape.on);
  renderWorld();
  if (tape.on) toast('줄자 켜짐');
};
buildInit();
planInit();
if (window.ResizeObserver) {
  const ro = new ResizeObserver(syncSheetCover);
  ['#drawer', '#stage', '#craneBar', '#placeBar'].forEach(q => $(q) && ro.observe($(q)));
}
new MutationObserver(syncSheetCover).observe($('#drawer'), {
  attributes: true,
  attributeFilter: ['hidden', 'class', 'style'],
});
new MutationObserver(syncSheetCover).observe($('#app'), { attributes: true, attributeFilter: ['class'] });
addEventListener('resize', syncSheetCover);
if (window.ResizeObserver) {
  const ro = new ResizeObserver(() => {
    placeCraneBar();
    tightBar();
  });
  ['#craneBar', '#pip', '#stage'].forEach(q => $(q) && ro.observe($(q)));
}
new MutationObserver(() => placeCraneBar()).observe($('#pip'), {
  attributes: true,
  attributeFilter: ['hidden', 'class', 'style'],
});
$('#craneBar').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const s = cur();
  if (b.id === 'crClose') return craneToggle(false);
  if (!craneTake(s)) return;
  const k = b.dataset.cr;
  craneMove(s, { [k]: s.crane[k] + +b.dataset.d });
  changed(true);
});
try {
  jointSw = localStorage.getItem('previo.joints') === '1';
} catch (e) {}
$('#poseBody').addEventListener('change', e => {
  if (!e.target.matches('[data-jsw]')) return;
  jointSw = e.target.checked;
  try {
    localStorage.setItem('previo.joints', jointSw ? '1' : '0');
  } catch (x) {}
  syncPose();
  renderWorld();
  const el = $('#poseBody [data-jsw]');
  if (el) el.focus({ preventScroll: true });
});
$('#poseBody').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const { o } = poseWho();
  if (b.dataset.pk) {
    pickPerson(b.dataset.pk);
    syncBars();
    renderAll();
    return;
  }
  if (b.dataset.part) {
    posePart = b.dataset.part;
    poseSig = '';
    syncPose();
    renderWorld();
    return;
  }
  if (b.dataset.ppose) {
    takePose(poseWho().k, o, b.dataset.ppose);
    changed(true, true);
    return;
  }
  if (b.dataset.pexpr) {
    if (b.dataset.pexpr === EXPR0) delete o.expr;
    else o.expr = b.dataset.pexpr;
    changed(true, true);
    return;
  }
  if ('pclear' in b.dataset) {
    poseClear(o, posePart);
    changed(true, true);
    return;
  }
  if ('pclearall' in b.dataset) {
    delete o.rig;
    changed(true, true);
  }
});
$('#poseBody').addEventListener('input', e => {
  const el = e.target.closest('input[data-jk]');
  if (!el) return;
  const { o } = poseWho();
  poseSet(o, posePart, +el.dataset.jk, Math.round(+el.value));
  el.nextElementSibling.textContent = `${Math.round(+el.value)}°`;
  changed(false);
});
$('#poseBody').addEventListener('change', e => {
  if (e.target.closest('input[data-jk]')) changed(true);
});
$('#pRotL').onclick = () => rotPlace(-90);
$('#pRotR').onclick = () => rotPlace(90);
$('#pOk').onclick = confirmPlace;
$('#pCancel').onclick = cancelPlace;
$('#oRotL').onclick = () => rotObj(-90);
$('#oRotR').onclick = () => rotObj(90);
$('#oMove').onclick = () => {
  const o = selObj && findObj(selObj.id);
  if (o) startPlace(o.type, o);
};
$('#oMore').onclick = () => {
  many.on = !many.on;
  syncBars();
  if (many.on && !phone.matches) toast('다중 선택 켜짐');
};
$('#oDup').onclick = () => {
  const o = selObj && findObj(selObj.id);
  if (o) startPlace(o.type, null, o);
};
$('#oEdit').onclick = () =>
  selObj && openPane(selObj.kind === 'prop' ? 'set' : selObj.kind === 'subj' ? 'person' : 'light');
$('#poseBar').addEventListener('click', e => {
  const o = selObj && findObj(selObj.id);
  if (!o) return;
  if (e.target.closest('[data-rig]')) {
    poseK = selObj.k;
    openPane('person');
    paneTab('person', 'pose');
    return;
  }
  const x = e.target.closest('[data-expr]');
  if (x) {
    if (x.dataset.expr === EXPR0) delete o.expr;
    else o.expr = x.dataset.expr;
    changed(true, true);
    return;
  }
  const b = e.target.closest('[data-pose]');
  if (!b) return;
  takePose(selObj.k, o, b.dataset.pose);
  changed(true, true);
});
$('#oDel').onclick = () => {
  if (!selObj) return;
  if (selObj.kind === 'subj') {
    const k = selObj.k;
    selObj = null;
    toggleSub(k);
    syncBars();
    return;
  }
  if (selObj.id === 'SUN') state.set.sun.on = false;
  else if (selObj.kind === 'prop') {
    const n = removeChosen();
    changed(true, true);
    syncBars();
    if (n > 1) toast(`소품 ${n}개를 지웠어요`, { action: undo, label: '실행 취소' });
    return;
  } else {
    const arr = shotLights(),
      i = arr.findIndex(o => o.id === selObj.id);
    if (i >= 0) arr.splice(i, 1);
  }
  selObj = null;
  changed(true, true);
  syncBars();
};
$('#oPose').onclick = () => {
  litePose = !litePose;
  if (litePose) liteWalk = liteExpr = false;
  syncBars();
};
$('#oExpr').onclick = () => {
  liteExpr = !liteExpr;
  if (liteExpr) litePose = liteWalk = false;
  syncBars();
};
$('#oWalk').onclick = () => {
  liteWalk = !liteWalk;
  if (liteWalk) litePose = false;
  syncBars();
};
$('#oClose').onclick = () => {
  selObj = null;
  syncSet();
  syncBars();
  renderWorld();
};
if (window.ResizeObserver) {
  const ro = new ResizeObserver(() => {
    if (worldV && phone.matches && sunSeen().compass) renderWorld();
  });
  ['#objBar', '#placeBar', '#craneBar'].forEach(q => ro.observe($(q)));
} // their buttons are drawn a moment after they open
let twoMode = (() => {
  try {
    return localStorage.getItem('framecontis.two') || 'dolly';
  } catch (e) {
    return 'dolly';
  }
})();
wcv.addEventListener('contextmenu', e => e.preventDefault());
wcv.addEventListener('pointerdown', e => {
  capture(wcv, e.pointerId);
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptrs.size === 2) {
    const [a, b] = [...ptrs.values()],
      t = twoState(a, b);
    if (wDrag) dragOff(wDrag);
    if (planTop()) cancelAnimationFrame(tw);
    wDrag = {
      t: 'two',
      d0: t.d,
      c0: t.c,
      a0: a,
      b0: b,
      v0: { ...viewer },
      V: planTop() ? viewerBasis(wsz.W, wsz.H) : worldV,
      cam0: { ...cur().cam },
      lock: null,
    };
    return;
  }
  if (ptrs.size > 2) return;
  if (planTop() && e.button > 0) {
    const base = { x: e.clientX, y: e.clientY };
    cancelAnimationFrame(tw);
    wDrag = { t: 'pan', side: 1, base, down: base, v0: { ...viewer }, V: viewerBasis(wsz.W, wsz.H) };
    wcv.classList.add('grabbing');
    return;
  } // building: the right or the middle button slides the plan, whatever is in hand
  if (tape.on && mode === 'top') {
    const g = groundHit(wLocal(e), worldV);
    if (g) {
      tape.a = g;
      tape.b = g;
      wDrag = { t: 'tape' };
      renderWorld();
      return;
    }
  }
  const more = many.on || (e.shiftKey && chosen().length > 0); // pieces are being chosen together: a press looks for pieces, not for the knobs over them
  {
    const p = wLocal(e),
      k =
        !placing &&
        !more &&
        e.button === 0 &&
        worldHandles.filter(h => h.t === 'pull' && h.hit(p) < 98).sort((a, b) => a.near(p) - b.near(p))[0];
    if (k) {
      const base = { x: e.clientX, y: e.clientY };
      wDrag = { ...startPull(k, p, worldV, base), down: base, p };
      wcv.classList.add('grabbing');
      return;
    }
  } // a knob comes before everything under it
  if (build.on && e.button === 0 && !e.shiftKey) {
    const p = wLocal(e);
    build.hover = drawType() ? buildSnap(buildAt(p, worldV)) : null;
    wDrag = {
      t: 'build',
      p,
      base: { x: e.clientX, y: e.clientY },
      down: { x: e.clientX, y: e.clientY },
      v0: { ...viewer },
      V: worldV,
    };
    renderWorld();
    return;
  }
  if (placing && e.button !== 2 && !e.shiftKey) {
    placeRay(rayAt(wLocal(e), worldV));
    wDrag = { t: 'place', down: { x: e.clientX, y: e.clientY }, V: worldV };
    return;
  }
  const p = wLocal(e),
    s = cur();
  const H = more ? worldHandles.filter(h => h.t === 'obj' || (h.t === 'manyrot' && !e.shiftKey)) : worldHandles;
  let best = null,
    bd = 98;
  H.forEach(h => {
    const d = h.hit(p);
    if (d < bd) {
      bd = d;
      best = h;
    }
  });
  // bodies, the camera, props, lights and the facing knobs: the one nearest the press wins (the old ranking only breaks a dead heat),
  // so a knob lying over someone else's body no longer steals a press aimed at that body or at the camera
  if (best && best.near) {
    let bn = 9;
    H.forEach(h => {
      if (!h.near || h.hit(p) >= 98) return;
      const n = h.near(p) + h.hit(p) * 0.002;
      if (n < bn) {
        bn = n;
        best = h;
        bd = h.hit(p);
      }
    });
  }
  // the camera's own mark, and its arrows and rings while it is picked, are drawn over everything: a person, a light or a knob behind them never takes the press
  {
    const c = H.find(h => h.t === 'cam'),
      giz =
        camSel &&
        worldHandles
          .filter(h => h.t === 'axis' || h.t === 'ring' || h.t === 'camaim')
          .map(h => ({ h, d: h.hit(p) }))
          .filter(q => q.d < 98)
          .sort((a, b) => a.d - b.d)[0];
    if (best && (best.near || best.t === 'sun')) {
      if (c && c.dist(p) < c.core) {
        best = c;
        bd = 2;
      } else if (giz) {
        best = giz.h;
        bd = giz.d;
      }
    }
  }
  // top view: tapping another shot's numbered camera jumps to that shot (unless a handle of this shot is right there)
  if (mode === 'top' && (!best || bd > 12)) {
    const h = setupHits.find(q => Math.hypot(q.x - p.x, q.y - p.y) < 14 * pad());
    if (h) {
      select(state.shots.findIndex(x => x.id === h.id));
      return;
    }
  }
  if (flat() && best && ['light', 'aim', 'subj', 'face', 'obj'].includes(best.t)) camSel = false; // one thing in hand on the plan
  const V = worldV,
    base = { x: e.clientX, y: e.clientY },
    held =
      planTop() && !more && best && best.t === 'obj' && (best.sel || planLoose(best.id))
        ? planHeld(best.id, p, base, !best.sel)
        : null;
  if (held) wDrag = held;
  else if (best && best.t === 'axis') {
    const sa = { x: best.tp.x - best.o0.x, y: best.tp.y - best.o0.y },
      len = Math.hypot(sa.x, sa.y);
    if (len < 6) return;
    wDrag = {
      t: 'axis',
      id: best.id,
      v: best.v,
      base,
      unit: { x: sa.x / len, y: sa.y / len },
      ppm: len / best.Lm,
      cam0: { ...s.cam },
    };
  } else if (best && best.t === 'ring') {
    let bi = 0,
      bdd = 1e9;
    best.pts.forEach((q, i) => {
      if (q) {
        const d = Math.hypot(q.x - p.x, q.y - p.y);
        if (d < bdd) {
          bdd = d;
          bi = i;
        }
      }
    });
    const th = best.pts[bi].th,
      a = projW(V, best.pt(th)),
      b = projW(V, best.pt(th + 0.02)),
      tg = { x: (b.x - a.x) / 0.02, y: (b.y - a.y) / 0.02 };
    wDrag = { t: 'ring', id: best.id, base, tg, tl2: Math.max(400, tg.x * tg.x + tg.y * tg.y), cam0: { ...s.cam } };
  } else if (best && best.t === 'cring') {
    let bi = 0,
      bdd = 1e9;
    best.pts.forEach((q, i) => {
      if (q) {
        const d = Math.hypot(q.x - p.x, q.y - p.y);
        if (d < bdd) {
          bdd = d;
          bi = i;
        }
      }
    });
    const th = best.pts[bi].th,
      a = projW(V, best.pt(th)),
      b = projW(V, best.pt(th + 0.02)),
      tg = { x: (b.x - a.x) / 0.02, y: (b.y - a.y) / 0.02 };
    wDrag = { t: 'cring', id: best.id, base, tg, tl2: Math.max(400, tg.x * tg.x + tg.y * tg.y), cr0: { ...s.crane } };
  } else if (best && best.t === 'clen') {
    const sa = { x: best.tp.x - best.o0.x, y: best.tp.y - best.o0.y },
      len = Math.hypot(sa.x, sa.y);
    if (len < 6) return;
    wDrag = {
      t: 'clen',
      id: 'len',
      base,
      unit: { x: sa.x / len, y: sa.y / len },
      ppm: len / best.Lm,
      cr0: { ...s.crane },
    };
  } else if (best && best.t === 'arm') wDrag = { t: 'arm', base, v0: { ...viewer }, V };
  else if (best && best.t === 'cam' && best.free) {
    const h = planeHit(p, V, s.cam.y);
    const keepAim = aimHeld(s); // a camera that is filming someone keeps them where they are in the picture while it is carried
    wDrag = {
      t: 'camfree',
      base,
      V,
      y: s.cam.y,
      keepAim,
      off: h ? { x: s.cam.x - h.x, z: s.cam.z - h.z } : { x: 0, z: 0 },
    };
  } else if (best && best.t === 'cam') wDrag = { t: 'camtap', base, v0: { ...viewer }, V };
  else if (best && best.t === 'subj') {
    const sb = s[best.k],
      q = projW(V, { x: sb.x, y: footY(sb), z: sb.z });
    wDrag = { t: 'subj', k: best.k, V, held: heldAs(best.k, sb), off: { x: p.x - q.x, y: p.y - q.y } };
  } else if (best && best.t === 'face') wDrag = { t: 'face', k: best.k, V };
  else if (best && best.t === 'camaim') wDrag = { t: 'camaim', V, pan: s.cam.pan, a0: best.a0 };
  else if (best && best.t === 'aim') wDrag = { t: 'aim', id: best.id, V };
  else if (best && best.t === 'joint') {
    const sb = s[best.k],
      th = sb.face * DEG,
      a = projW(V, best.w),
      b = projW(V, { x: best.w.x + Math.cos(th) * 0.1, y: best.w.y, z: best.w.z - Math.sin(th) * 0.1 });
    posePart = best.part;
    poseSig = '';
    wDrag = {
      t: 'joint',
      k: best.k,
      part: best.part,
      j: best.j,
      w0: best.w,
      base,
      V,
      side: Math.sign(b.x - a.x) || 1,
      v0: poseVals(sb, best.part),
    };
    syncPose();
  } else if (best && best.t === 'obj' && !best.sel && !(planTop() && !more && planLoose(best.id)))
    wDrag = { t: mode === 'top' ? 'pan' : 'orbit', tap: best.id, base, v0: { ...viewer }, V }; // a tap chooses the piece; a drag that starts on it turns the view
  else if (best && best.t === 'light') {
    const o = findObj(best.id),
      g = groundHit(p, V);
    selObj = { id: best.id, kind: 'light' };
    syncSet();
    wDrag = { t: 'lightmove', id: best.id, V, off: g ? { x: o.x - g.x, z: o.z - g.z } : { x: 0, z: 0 } };
  } else if (best && best.t === 'obj') {
    const o = party(findPiece(best.id)).lead,
      q = projW(V, gripOf(o));
    wDrag = {
      t: 'objmove',
      id: o.id,
      hit: best.id,
      tap: best.sel ? null : best.id,
      V,
      off: { x: p.x - q.x, y: p.y - q.y },
    };
  } // the spot that was pressed stays under the pointer; of several one leads
  else if (best && best.t === 'manyrot') wDrag = { t: 'manyrot', turn: turning(), V };
  else if (best && best.t === 'objrot') wDrag = { t: 'objrot', id: best.id, V };
  else if (best && best.t === 'sun') {
    selObj = { id: 'SUN', kind: 'light' };
    syncSet();
    wDrag = { t: 'sun', base, V, off: { x: best.off.x - p.x, y: best.off.y - p.y } };
  } else wDrag = { t: e.button === 2 || e.shiftKey || mode === 'top' ? 'pan' : 'orbit', base, v0: { ...viewer }, V };
  wDrag.down = base;
  wcv.classList.add('grabbing');
  renderWorld();
});
wcv.addEventListener('pointermove', e => {
  if (!wDrag) {
    if (build.on && e.pointerType === 'mouse') {
      const p = wLocal(e),
        k = worldHandles.some(h => h.t === 'pull' && h.hit(p) < 98);
      wcv.style.cursor = k ? 'pointer' : 'crosshair';
      if (!drawType()) return;
      build.hover = k ? null : buildSnap(buildAt(p, worldV));
      syncBuild();
      renderWorld();
      return;
    }
    if (placing && e.pointerType === 'mouse') {
      placeRay(rayAt(wLocal(e), worldV));
      return;
    }
    if (e.pointerType === 'mouse') {
      const p = wLocal(e);
      wcv.style.cursor = worldHandles.some(h => h.hit(p) < 98) ? 'pointer' : mode === 'top' ? 'move' : 'grab';
    }
    return;
  }
  if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (wDrag.t === 'tape') {
    const g = groundHit(wLocal(e), worldV);
    if (g) {
      tape.b = g;
      renderWorld();
    }
    return;
  }
  const s = cur(),
    p = wLocal(e);
  if (wDrag.t === 'two') {
    if (ptrs.size < 2) return;
    const [a, b] = [...ptrs.values()],
      V = wDrag.V;
    if (planTop()) return planPinch(wDrag, a, b);
    const g = twoLock(wDrag, a, b, twoMode === 'pan');
    if (g.lock === 'pinch') {
      viewer.dist = clamp((wDrag.v0.dist * wDrag.d0) / Math.max(10, g.d), 1.2, 160);
      renderWorld();
    } else if (g.lock === 'pan') {
      const k = (viewer.dist * V.far) / V.fp;
      viewer.tx = wDrag.v0.tx - V.rh.x * g.dc.x * k + V.fh.x * g.dc.y * k;
      viewer.tz = wDrag.v0.tz - V.rh.z * g.dc.x * k + V.fh.z * g.dc.y * k;
      renderWorld();
    } else if (g.lock === 'dolly') {
      const s = cur();
      if (dollyFrom(s, wDrag.cam0, -g.dc.y) && !wDrag.stopped) {
        wDrag.stopped = true;
        toast('피사체 앞 30cm에서 멈췄어요');
      }
      wDrag.moved = true;
      changed(false);
    }
    return;
  }
  if (wDrag.down && Math.hypot(e.clientX - wDrag.down.x, e.clientY - wDrag.down.y) > 5) wDrag.moved = true;
  if (wDrag.t === 'place') {
    if (wDrag.moved) placeRay(rayAt(p, wDrag.V));
    return;
  }
  if (!wDrag.moved) return;
  if (wDrag.t === 'sun') {
    const h = sunHourAt(wDrag.V, { x: p.x + wDrag.off.x, y: p.y + wDrag.off.y }, state.set.sun);
    if (h !== null) {
      state.set.sun.hour = +h.toFixed(3);
      changed(false);
    }
    return;
  } // along its way
  const dx = wDrag.base ? e.clientX - wDrag.base.x : 0,
    dy = wDrag.base ? e.clientY - wDrag.base.y : 0;
  if (wDrag.t === 'build') {
    if (planTop() && drawType()) return planDrag(wDrag, p);
    wDrag.t = mode === 'top' ? 'pan' : 'orbit';
    build.hover = null;
  }
  if (wDrag.t === 'pull') {
    if (wDrag.tap) {
      chooseAll([wDrag.tap], false);
      wDrag.tap = null;
      syncSet();
      syncBars();
    }
    dragPull(wDrag, p);
    changed(false);
    return;
  }
  if (wDrag.t === 'arm' || wDrag.t === 'camtap') wDrag.t = 'orbit'; // dragging the arm turns the view; a tap takes the crane in hand
  if (wDrag.t === 'cring') {
    const dth = (dx * wDrag.tg.x + dy * wDrag.tg.y) / wDrag.tl2 / DEG;
    craneMove(s, { [wDrag.id]: wDrag.cr0[wDrag.id] + dth });
    changed(false);
    return;
  }
  if (wDrag.t === 'clen') {
    craneMove(s, { len: wDrag.cr0.len + (dx * wDrag.unit.x + dy * wDrag.unit.y) / wDrag.ppm });
    changed(false);
    return;
  }
  if (wDrag.t === 'orbit') {
    viewer.az = wDrag.v0.az - dx * 0.4;
    viewer.el = clamp(wDrag.v0.el + dy * 0.3, -8, 89);
    renderWorld();
    return;
  }
  if (wDrag.t === 'pan') {
    const V = wDrag.V,
      k = (viewer.dist * V.far) / V.fp;
    viewer.tx = wDrag.v0.tx - V.rh.x * dx * k + V.fh.x * dy * k;
    viewer.tz = wDrag.v0.tz - V.rh.z * dx * k + V.fh.z * dy * k;
    renderWorld();
    return;
  }
  if (wDrag.t === 'camfree') {
    const h = planeHit(p, wDrag.V, wDrag.y);
    if (h) {
      if (!camSel) {
        camSel = true;
        selObj = null;
      }
      s.cam.x = +(h.x + wDrag.off.x).toFixed(3);
      s.cam.z = +(h.z + wDrag.off.z).toFixed(3);
      if (wDrag.keepAim) {
        const k = wDrag.keepAim,
          la = lookAngles(s.cam, k);
        if (Math.hypot(k.x - s.cam.x, k.z - s.cam.z) > 0.3) {
          s.cam.pan = +wrap180(la.pan + k.off).toFixed(2);
          s.cam.tilt = +clamp(la.tilt, -90, 90).toFixed(2);
        }
      }
    }
  }
  if (wDrag.t === 'axis') {
    const m = (dx * wDrag.unit.x + dy * wDrag.unit.y) / wDrag.ppm,
      c0 = wDrag.cam0;
    s.cam.x = +(c0.x + wDrag.v.x * m).toFixed(3);
    s.cam.y = +clamp(c0.y + wDrag.v.y * m, 0.05, 40).toFixed(3);
    s.cam.z = +(c0.z + wDrag.v.z * m).toFixed(3);
  }
  if (wDrag.t === 'ring') {
    const dth = (dx * wDrag.tg.x + dy * wDrag.tg.y) / wDrag.tl2 / DEG;
    if (wDrag.id === 'pan') {
      let v = wrap180(wDrag.cam0.pan + dth);
      const n = Math.round(v / 45) * 45;
      if (Math.abs(v - n) < 2.5) v = n;
      s.cam.pan = +v.toFixed(2);
    } else if (wDrag.id === 'tilt') {
      let v = clamp(wDrag.cam0.tilt + dth, -90, 90);
      if (Math.abs(v) < 1.5) v = 0;
      s.cam.tilt = +v.toFixed(2);
    } else {
      let v = clamp(wDrag.cam0.roll + dth, -45, 45);
      if (Math.abs(v) < 1.5) v = 0;
      s.cam.roll = +v.toFixed(1);
    }
  }
  if (wDrag.t === 'lightmove') {
    const g = groundHit(p, wDrag.V),
      o = findObj(wDrag.id);
    if (g && o) {
      o.x = +(g.x + wDrag.off.x).toFixed(2);
      o.z = +(g.z + wDrag.off.z).toFixed(2);
    }
  }
  if (wDrag.t === 'objmove') {
    if (wDrag.tap) {
      chooseAll([wDrag.tap], false);
      wDrag.tap = null;
      syncSet();
      syncBars();
    }
    dragPiece(wDrag, p);
  }
  if (wDrag.t === 'manyrot') {
    const T = wDrag.turn,
      g = planeHit(p, wDrag.V, 0);
    if (g) turnTo(T, Math.round((Math.atan2(g.x - T.mid.x, g.z - T.mid.z) / DEG - T.yaw) / 15) * 15);
  }
  if (wDrag.t === 'objrot') {
    const o = findPiece(wDrag.id),
      g = o && planeHit(p, wDrag.V, yOf(o));
    if (g) {
      const y0 = o.yaw || 0,
        a = Math.atan2(g.x - o.x, g.z - o.z) / DEG,
        n = Math.round((Math.round(a / 15) * 15 + 360) % 360);
      if (n !== y0) {
        turnPiece(o, n - y0);
        if (placeCheck(o, o.id)) turnPiece(o, y0 - n);
      }
    }
  }
  if (wDrag.t === 'subj') {
    const g = landAt(rayAt({ x: p.x - wDrag.off.x, y: p.y - wDrag.off.y }, wDrag.V), false, () => false),
      sb = s[wDrag.k];
    if (g && !heldOver(s, wDrag.k, wDrag.held, g)) {
      sb.x = +g.x.toFixed(2);
      sb.z = +g.z.toFixed(2);
      delete sb.seat;
      const y = floorAt(sb.x, sb.z, g.y);
      if (y > 0.012) sb.y = +y.toFixed(3);
      else delete sb.y;
    }
  }
  if (wDrag.t === 'joint') {
    jointDrag(s, wDrag, p, e);
    changed(false);
    return;
  }
  if (wDrag.t === 'camaim') {
    const g = planeHit(p, wDrag.V, s.cam.y);
    if (g) {
      let v = wrap180(wDrag.pan + Math.atan2(g.x - s.cam.x, g.z - s.cam.z) / DEG - wDrag.a0);
      const n = Math.round(v / 45) * 45;
      if (Math.abs(v - n) < 2.5) v = n;
      s.cam.pan = +v.toFixed(2);
    }
  }
  if (wDrag.t === 'aim') {
    const g = groundHit(p, wDrag.V),
      o = findObj(wDrag.id);
    if (g && o) {
      o.pan = Math.round(Math.atan2(g.x - o.x, g.z - o.z) / DEG);
      o.track = null;
    }
  }
  if (wDrag.t === 'face') {
    const sb = s[wDrag.k],
      g = planeHit(p, wDrag.V, footY(sb));
    if (g) {
      let a = (Math.atan2(g.x - sb.x, g.z - sb.z) / DEG + 360) % 360;
      const n = Math.round(a / 45) * 45;
      if (Math.abs(a - n) < 5) a = n % 360;
      sb.face = Math.round(a);
    }
  }
  changed(false);
});
wcv.addEventListener('pointerup', endW);
wcv.addEventListener('pointercancel', endW);
wcv.addEventListener('mousedown', e => {
  if (e.button === 1) e.preventDefault();
}); // no scrolling by itself on Windows
wcv.addEventListener(
  'wheel',
  e => {
    e.preventDefault();
    if (flat()) return planWheel(e);
    viewer.dist = clamp(viewer.dist * Math.exp(e.deltaY * 0.0012), 1.2, 160);
    renderWorld();
  },
  { passive: false },
);
$('#movePad').addEventListener('pointerdown', e => {
  const b = e.target.closest('[data-mv]');
  if (!b) return;
  e.preventDefault();
  capture(b, e.pointerId);
  mvKeys.add(b.dataset.mv);
  b.classList.add('on');
  mvGo();
});
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => $('#movePad').addEventListener(ev, mvEnd));
$('#joy').addEventListener('pointerdown', e => {
  e.preventDefault();
  capture($('#joy'), e.pointerId);
  joy.on = true;
  $('#joy').classList.add('on');
  joySet(e);
  mvGo();
});
$('#joy').addEventListener('pointermove', e => {
  if (joy.on) joySet(e);
});
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev =>
  $('#joy').addEventListener(ev, () => {
    joy.on = false;
    joy.x = joy.y = 0;
    $('#joy').classList.remove('on');
    $('#joyThumb').style.transform = '';
  }),
);
document.addEventListener('keydown', e => {
  if (e.key === 'Shift') mvKeys.add('fast');
  if (e.key === 'Alt') mvKeys.add('slow');
  if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'p' && $('#startScreen').hidden) {
    e.preventDefault();
    if (!e.repeat) $('#printBtn').click();
    return;
  } // print = the storyboard
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'd' && $('#startScreen').hidden) {
    e.preventDefault();
    $('#dupBtn').click();
    return;
  }
  if (keysOff(e)) return;
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (!$('#keyHelp').hidden) {
    if (k === 'Escape' || k === '?') {
      keyHelp(false);
      e.preventDefault();
    }
    return;
  }
  if (seq) {
    if (k === ' ' || k === 'p') {
      e.preventDefault();
      stopSeq();
    }
    return;
  }
  if (k === '?' || (k === '/' && e.shiftKey)) {
    keyHelp(true);
    e.preventDefault();
    return;
  }
  if (placing) return;
  if (view !== 'edit') {
    if (k === 'b') $('#editBtn').click();
    return;
  }
  const canMove = monFocus() || !!mvSubj(),
    look = k.startsWith('Arrow');
  if (MV_KEY[k] && (look ? !mvSubj() && (mode !== 'top' || monFocus()) : canMove)) {
    e.preventDefault();
    if (!e.repeat) {
      moveKey(k, true);
      mvGo();
    }
    return;
  }
  if (e.repeat) return;
  if (k === '1' || k === '2' || k === '3') {
    setMode(['3d', 'mon', 'top'][+k - 1]);
    return;
  }
  if (k === 'v') {
    setMode(multi() ? (mode === '3d' ? 'top' : '3d') : { '3d': 'mon', mon: 'top', top: '3d' }[mode]);
    return;
  }
  if (k === 'b' && !monFocus()) {
    buildPress();
    return;
  }
  if (PANE_KEY[k] && (isPro() || k !== 'r')) {
    const on = k === 'r' ? pane === 'cam' && paneTabSel.cam === 'rig' : pane === PANE_KEY[k];
    openPane(on ? null : PANE_KEY[k]);
    return;
  }
  if (k === 'z' || k === 'x') {
    lensStep(k === 'x' ? 1 : -1);
    return;
  }
  if (k === 'g' && monFocus()) {
    guideMenu($('#guideMenu').hidden);
    return;
  }
  if (k === 'f' && monFocus() && isPro()) {
    $('#gFC').click();
    return;
  }
  if (k === 'j' && mode !== 'mon') {
    setCamMove(camMove === 'free' ? 'axis' : 'free');
    return;
  }
  if (k === 'u') {
    $('#aimA').click();
    return;
  }
  if (k === 'o') {
    $('#levelBtn').click();
    return;
  }
  if (k === '0') {
    frameViewer();
    return;
  }
  if (k === 'm' && cur().end) {
    setKf(kf === 'end' ? 'start' : 'end');
    renderAll();
    renderWorld();
    return;
  }
  if (k === ' ' && cur().end) {
    e.preventDefault();
    playShot();
    return;
  }
  if (k === 'p') {
    playSeq();
    return;
  }
  if (k === 'n') {
    addShot();
    return;
  }
  if (k === 'b') {
    $('#boardBtn').click();
    return;
  }
  if (k === '[' || k === ']' || (mode === 'top' && (k === 'ArrowLeft' || k === 'ArrowRight'))) {
    select(state.sel + (k === ']' || k === 'ArrowRight' ? 1 : -1));
    e.preventDefault();
    return;
  }
  if (k === ',' || k === '.') {
    $(k === '.' ? '#durP' : '#durM').click();
    return;
  }
  if ((k === 'Delete' || k === 'Backspace') && selObj && selObj.kind !== 'subj' && !$('#objBar').hidden) {
    e.preventDefault();
    $('#oDel').click();
    return;
  }
});
document.addEventListener('keyup', e => {
  if (e.key === 'Shift') mvKeys.delete('fast');
  if (e.key === 'Alt') mvKeys.delete('slow');
  moveKey(e.key.length === 1 ? e.key.toLowerCase() : e.key, false);
});
addEventListener('blur', () => {
  mvKeys.clear();
  document.querySelectorAll('#movePad .on').forEach(b => b.classList.remove('on'));
});
$('#keyHelpClose').onclick = () => keyHelp(false);
$('#khMore').onclick = e => {
  const o = $('#keyHelp').classList.toggle('all');
  e.currentTarget.setAttribute('aria-expanded', o);
};
$('#keyHelp').addEventListener('click', e => {
  if (e.target.id === 'keyHelp') keyHelp(false);
});
$('#keysBtn').onclick = () => {
  xMenu(false);
  keyHelp(true);
};
$('#keyHelpPrint').onclick = () => printDoc('print-keys');
addEventListener('gamepadconnected', () => {
  if (!gp.raf) gp.raf = requestAnimationFrame(gpPoll);
  toast('게임패드 연결됨');
});
addEventListener('gamepaddisconnected', () => {
  mvKeys.delete('pad');
  toast('게임패드 연결이 끊겼어요');
});
$('#modeSeg').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) {
    phoneViewKeep(b.dataset.mode);
    setMode(b.dataset.mode);
  }
});
$('#fitBtn').onclick = frameViewer;
$('#moveModeBtn').onclick = () => setCamMove(camMove === 'free' ? 'axis' : 'free');
$('#moveFree').onclick = () => setCamMove('free');
$('#moveAxis').onclick = () => setCamMove('axis');
syncCamMove();
$('#kfSeg').addEventListener('click', e => {
  const b = e.target.closest('[data-kf]');
  if (!b) return;
  setKf(b.dataset.kf);
  selObj = selObj && selObj.kind === 'subj' ? selObj : null;
  renderAll();
  if (mode !== 'mon') renderWorld();
  if (b.dataset.kf === 'end') toast('지금 옮기면 끝 위치가 바뀌어요');
});
$('#playBtn').onclick = () => playShot();
for (const [q, d] of [
  ['#mvTurnM', -15],
  ['#mvTurnP', 15],
])
  $(q).onclick = () => {
    const t = canon(() => arcTurn(cur())),
      n = d > 0 ? Math.floor((Math.abs(t) + 0.5) / 15) * 15 + 15 : Math.ceil((Math.abs(t) - 0.5) / 15) * 15 - 15;
    setTurn((t < 0 ? -1 : 1) * clamp(n, 15, 720));
  };
$('#mvEase').onclick = () => {
  canon(() => {
    const s = cur();
    s.ease = (s.ease || 'ease') === 'ease' ? 'linear' : 'ease';
  });
  changed(true);
};
$('#mvDel').onclick = () => {
  kfReset();
  const s = cur();
  s.end = null;
  s.move = 'static';
  changed(true, true);
  toast('무빙을 삭제했어요', { action: undo, label: '실행 취소' });
};
$('#pip').onclick = () => setMode('mon');
$('#fpsSeg').innerHTML = FPS_LIST.map(v => `<button data-fps="${v}">${v}</button>`).join('');
$('#fpsSeg').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) {
    state.fps = +b.dataset.fps;
    changed(true, true);
  }
});
$('#stageInfo').addEventListener('click', e => {
  if (e.target.closest('[data-autoexp]')) {
    openPane('cam');
    paneTab('cam', 'expo');
  }
});
$('#pip').addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    setMode('mon');
  }
});
vcv.addEventListener('pointerdown', e => {
  const s = cur();
  capture(vcv, e.pointerId);
  vptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (vptrs.size === 2) {
    const [a, b] = [...vptrs.values()],
      t = twoState(a, b);
    vDrag = { t: 'two', d0: t.d, c0: t.c, a0: a, b0: b, cam0: { ...s.cam }, f0: s.f, lock: null };
    return;
  }
  vDrag = { t: 'look', x: e.clientX, y: e.clientY, pan: s.cam.pan, tilt: s.cam.tilt };
});
vcv.addEventListener('pointermove', e => {
  if (!vDrag) return;
  if (vptrs.has(e.pointerId)) vptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  const s = cur(),
    o = optics(s);
  if (vDrag.t === 'two') {
    if (vptrs.size < 2) return;
    const [a, b] = [...vptrs.values()],
      g = twoLock(vDrag, a, b, false);
    if (g.lock === 'dolly') {
      dollyFrom(s, vDrag.cam0, -g.dc.y);
      vDrag.moved = true;
      changed(false);
    }
    // pinch = zoom the lens, as a game's photo mode zooms its field of view (snaps to the kit's lenses; 간편 모드 and zooms run free)
    if (g.lock === 'pinch') {
      const want = clamp((vDrag.f0 * g.d) / Math.max(10, vDrag.d0), 6, 600),
        nf = roundF(kitF(want));
      if (Math.abs(nf - s.f) > 0.01) {
        setF(nf);
        vDrag.moved = vDrag.zoom = true;
        changed(false);
      }
    }
    return;
  }
  if (!vsz) return;
  s.cam.pan = +wrap180(vDrag.pan + (((e.clientX - vDrag.x) / vsz.W) * o.hf) / DEG).toFixed(2);
  s.cam.tilt = +clamp(vDrag.tilt - (((e.clientY - vDrag.y) / vsz.H) * o.vf) / DEG, -90, 90).toFixed(2);
  changed(false);
});
vcv.addEventListener('pointerup', endV);
vcv.addEventListener('pointercancel', endV);
vcv.addEventListener(
  'wheel',
  e => {
    e.preventDefault();
    const s = cur(),
      B = shotBasis(s),
      step = -e.deltaY * 0.002 * clamp(depthTo(s, s.A) * 0.4, 0.3, 5);
    s.cam.x = +(s.cam.x + B.fh.x * step).toFixed(3);
    s.cam.z = +(s.cam.z + B.fh.z * step).toFixed(3);
    changed(false);
    clearTimeout(wheelT);
    wheelT = setTimeout(() => changed(true), 300);
  },
  { passive: false },
);
vcv.addEventListener('dblclick', () => aimAt(afKey(cur())));
$('#gThirds').onclick = e => {
  e.stopPropagation();
  guideMenu($('#guideMenu').hidden, e.currentTarget);
};
$('#gShow').onclick = e => {
  e.stopPropagation();
  guideMenu($('#guideMenu').hidden, e.currentTarget);
};
$('#guideMenu').addEventListener('click', e => {
  e.stopPropagation();
  const g = e.target.closest('[data-guide]'),
    f = e.target.closest('[data-gflip]');
  const ql = e.target.closest('[data-gqual]');
  if (ql) qualSet(ql.dataset.gqual === '1', true);
  const c = e.target.closest('[data-gcol]'),
    w = e.target.closest('[data-gstr]');
  if (c) guideCol = c.dataset.gcol;
  if (w) guideStr = +w.dataset.gstr;
  if (g) {
    showThirds = g.dataset.guide;
    guideMenu(false);
  }
  if (f) guideFlip = (guideFlip + 1) % 4;
  if (e.target.closest('[data-gfc]')) {
    $('#gFC').click();
    guideMenu(false);
  }
  if (e.target.closest('[data-glens]')) {
    showLensGrid = !showLensGrid;
    vsz = null;
    guideMenu(false);
  }
  syncGuide();
  drawMonitor();
});
document.addEventListener('click', () => {
  if (!$('#guideMenu').hidden) guideMenu(false);
});
document.addEventListener(
  'keydown',
  e => {
    if (e.key !== 'Escape' || $('#guideMenu').hidden) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const b = document.querySelector('[aria-expanded="true"]:is(#gThirds,#gShow,[data-vshow])');
    guideMenu(false);
    if (b) b.focus();
  },
  true,
); // the menu alone, not the drawer behind it
syncGuide();
$('#gVcam').onclick = vcamToggle;
$('#heatBtn').onclick = () => {
  showHeat = !showHeat;
  syncHeatBtn();
  renderWorld();
  renderAll();
};
$('#aimA').onclick = () => aimAt('A');
$('#aimB').onclick = () => aimAt('B');
$('#levelBtn').onclick = () => {
  cur().cam.roll = 0;
  changed(true);
};
$('#fRange').addEventListener('input', e => {
  lensView();
  setF(roundF(r2f(+e.target.value)));
  changed(false);
});
$('#fRange').addEventListener('change', () => {
  keepDone();
  changed(true);
});
$('#ticks').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) {
    lensView();
    setF(+b.dataset.f);
    keepDone();
    changed(true);
  }
});
// 간편 모드: no lens kits, just a handful of views by name (full-frame focal lengths)
$('#keepSeg').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  state.keepSize = b.dataset.keep === '1';
  keepMsg = null;
  changed(true);
});
$('#lensBrand').innerHTML = LENS_BRANDS.map(
  b => `<option value="${escL(b)}">${escL(b)} (${KITS.filter(k => lensBrandOf(k) === b).length})</option>`,
).join('');
$('#lensBrand').addEventListener('change', e => {
  lensBrowse = e.target.value;
  syncKitSel();
});
syncKitSel();
$('#kitSel').addEventListener('change', e => {
  if (!KITS.some(k => k.id === e.target.value)) return;
  const prev = KIT();
  lensBrowse = null;
  state.kit = e.target.value;
  const k = KIT();
  if (k.sq) state.squeeze = k.sq;
  else if (prev.sq) state.squeeze = 1;
  fitLenses(state.shots.map(lensesOf), 1);
  buildTicks();
  vsz = null;
  changed(true, true);
  toast(
    k.id === 'free'
      ? '초점거리 자유 선택'
      : `${k.name} · 샷마다 가장 가까운 초점거리로 바꿨어요${k.sq ? ` · 아나모픽 ${k.sq}x 스퀴즈 적용` : ''}`,
  );
});
document.addEventListener(
  'input',
  e => {
    if (e.target.type === 'range') rangeFill(e.target);
  },
  true,
);
$('#nRuler').addEventListener('click', e => {
  const b = e.target.closest('[data-ni]');
  if (!b) return;
  const s = cur();
  s.N = stopsFor(s)[+b.dataset.ni];
  changed(true);
});
$('#stopSeg').addEventListener('click', e => {
  const b = e.target.closest('[data-stop]');
  if (!b) return;
  state.freeStop = b.dataset.stop;
  changed(true, true);
});
$('#nRange').addEventListener('input', e => {
  const s = cur();
  s.N = nAtThird(stopsFor(s), +e.target.value);
  changed(false);
});
$('#nRange').addEventListener('change', () => changed(true));
$('#focusSeg').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const s = cur();
  if (b.dataset.fo === 'M') s.fd = +optics(s).fd.toFixed(2);
  s.focus = b.dataset.fo;
  changed(true);
});
$('#afSeg').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const s = cur();
  s.focus = 'AF';
  s.afT = b.dataset.af;
  changed(true);
});
$('#fdRange').addEventListener('input', e => {
  const s = cur(),
    P = curProf();
  ringSet(s, P, (1 - +e.target.value / 1000) * P.throw);
  changed(false);
});
// a scroll over the slider turns the ring like a hand would: mechanical lenses by the angle, focus-by-wire by angle and speed
$('#fdRange').addEventListener(
  'wheel',
  e => {
    e.preventDefault();
    const s = cur(),
      P = curProf(),
      now = performance.now(),
      dt = Math.min(0.25, (now - (ringWheelT || 0)) / 1000);
    ringWheelT = now;
    ringSet(
      s,
      P,
      FOCUS_IN.move(
        P,
        RING.angle(P, optics(s).fd),
        (e.deltaY > 0 ? 1 : -1) * Math.min(10, Math.abs(e.deltaY) * 0.06) * (e.shiftKey ? 0.25 : 1),
        dt,
      ),
    );
    changed(false);
    clearTimeout(ringWheelC);
    ringWheelC = setTimeout(() => changed(true), 300);
  },
  { passive: false },
);
// a user's own measurements of this lens: "distance angle" per line
$('#lcalSave').onclick = () => {
  const s = cur(),
    k = KIT(),
    key = `${k.id}:${s.f}`,
    msg = $('#lcalMsg');
  const pts = $('#lcalTxt')
    .value.split(/\n+/)
    .map(l => l.trim())
    .filter(Boolean)
    .map(l => {
      const [a, b] = l.split(/[\s,]+/);
      return [/^(inf|∞)$/i.test(a) ? Infinity : parseFloat(a), parseFloat(b)];
    });
  if (pts.length < 2 || pts.some(([u, a]) => !(u > 0) || !isFinite(a))) {
    msg.textContent = '두 줄 이상, 각 줄에 거리와 각도를 숫자로 적어요';
    msg.classList.add('warn-t');
    return;
  }
  try {
    focusCurve(pts);
  } catch (e) {
    msg.textContent = '가까운 거리일수록 링 각도가 한쪽으로 커져야 해요 (순서가 뒤섞였어요)';
    msg.classList.add('warn-t');
    return;
  }
  LENS_CAL[key] = pts;
  saveLensCal();
  _profCache.clear();
  msg.classList.remove('warn-t');
  msg.textContent = `${k.name} ${s.f}mm에 적용했어요`;
  changed(true);
};
$('#lcalClear').onclick = () => {
  const s = cur(),
    key = `${KIT().id}:${s.f}`;
  delete LENS_CAL[key];
  saveLensCal();
  _profCache.clear();
  $('#lcalMsg').textContent = '모델 곡선으로 되돌렸어요';
  changed(true);
};
$('#fdRange').addEventListener('change', () => changed(true));

segFill('#shSeg', SHUTTERS, v => v + '°', 'sh');
segFill('#ndSeg', NDS, v => (v ? (v * 0.3).toFixed(1) : '없음'), 'nd');
segFill('#wbSeg', WBS, v => v + 'K', 'wb');
[
  ['#isoSeg', 'iso', 'iso'],
  ['#shSeg', 'sh', 'shutter'],
  ['#ndSeg', 'nd', 'nd'],
  ['#wbSeg', 'wb', 'wb'],
].forEach(([id, a, k]) =>
  $(id).addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) {
      cur()[k] = +b.dataset[a];
      changed(true);
    }
  }),
);

/* ---------- equipment · lights · set panel ---------- */
// time of day, weather and season: the one place the scene's daylight is set
$('#todSeg').innerHTML = Object.entries(TODS)
  .map(([k, v]) => `<button data-tod="${k}">${v}</button>`)
  .join('');
$('#wxSeg').innerHTML = Object.entries(WEATHER)
  .map(([k, v]) => `<button data-wx="${k}">${v}</button>`)
  .join('');
$('#seasonSeg').innerHTML = SEASONS.map(([, n, m]) => `<button data-m="${m}">${n}</button>`).join('');
$('#todSeg').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  setTod(state.set, b.dataset.tod);
  todDone(true);
});
$('#wxSeg').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  state.set.sun.wx = b.dataset.wx;
  todDone();
});
$('#seasonSeg').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const t = todOf();
  state.set.sun.month = +b.dataset.m;
  if (t !== 'night' && t !== 'studio') setTod(state.set, t);
  todDone();
});
const picIO =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        es =>
          es.forEach(e => {
            if (!e.isIntersecting) return;
            picIO.unobserve(e.target);
            requestAnimationFrame(() => paintPic(e.target));
          }),
        { rootMargin: '120px' },
      )
    : null;
new MutationObserver(R => {
  if (
    R.some(m =>
      m.type === 'attributes'
        ? m.oldValue !== m.target.getAttribute(m.attributeName)
        : [...m.addedNodes].some(n => n.nodeType === 1),
    )
  )
    radioSync();
}).observe(document.body, {
  subtree: true,
  childList: true,
  attributes: true,
  attributeOldValue: true,
  attributeFilter: ['aria-pressed', 'hidden'],
});
addEventListener(
  'keydown',
  e => {
    const b = e.target instanceof Element && e.target.closest('[role=radio]'),
      g = b && b.closest('[data-radio]');
    if (!g || e.altKey || e.metaKey || e.ctrlKey) return;
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, Home: 'first', End: 'last' }[e.key];
    if (!d) return;
    const it = radioItems(g),
      i = it.indexOf(b);
    if (!it.length) return;
    e.preventDefault();
    e.stopPropagation();
    const n =
      d === 'first' ? it[0] : d === 'last' ? it[it.length - 1] : it[(Math.max(i, 0) + d + it.length) % it.length];
    n.focus();
    if (n.getAttribute('aria-checked') !== 'true') n.click();
    // a group that draws its chips anew puts the keys back on the chip that is now checked
    requestAnimationFrame(() => {
      if (!g.isConnected || g.contains(document.activeElement)) return;
      const c = radioItems(g).find(x => x.getAttribute('aria-pressed') === 'true');
      if (c) c.focus({ preventScroll: true });
    });
  },
  true,
);
const fxHead = pkHead({ id: 'fxRes', noun: '조명', hint: '조명 찾기 · 600d, 프레넬' }),
  fxBody = document.createElement('div');
fxBody.className = 'fxbody';
$('#fxAdd').replaceChildren(fxHead, fxBody);
const fxNav = pkNav(fxHead.querySelector('.pkq'), {
  box: fxBody,
  head: fxHead,
  grid: () => true,
  more: () => {
    if (!fxQ.trim()) return false;
    const n = fxShow;
    fxShow += 80;
    renderFxAdd(true);
    return fxShow > n;
  },
});
renderFxAdd();
const fxBox = pkWire(fxHead, {
  box: fxBody,
  query: v => {
    fxQ = v;
    fxShow = 80;
    renderFxAdd();
  },
  focus: () => {
    pickSheet(true);
    fxNav.reset(fxNav.act);
  },
  close: () => {
    fxBox.input.blur();
    pickSheet(false);
  },
});
fxBody.addEventListener('click', e => {
  if (e.target.closest('[data-more]')) {
    fxShow += 80;
    renderFxAdd(true);
  }
});
$('#fxAdd').addEventListener('click', e => {
  const c = e.target.closest('[data-cat]');
  if (c) {
    fxCat = c.dataset.cat;
    fxFam = null;
    renderFxAdd();
    return;
  }
  const fm = e.target.closest('[data-fam]');
  if (fm) {
    fxFam = fm.dataset.fam;
    renderFxAdd();
    return;
  }
  if (e.target.closest('[data-up]')) {
    fxFam = null;
    renderFxAdd();
    return;
  }
  const b = e.target.closest('button[data-fx]');
  if (!b) return;
  fxBox.input.blur();
  pickSheet(false);
  fxPut(b.dataset.fx);
});
$('#fxSimple').innerHTML =
  `<div class="sechd" id="fxSimpleHd">조명 추가</div><div class="addgrid simple thumbs picrow" role="group" aria-labelledby="fxSimpleHd">${SIMPLE_LIGHTS.map(x => `<button data-lrole="${x.k}" aria-label="${x.name}: ${x.desc}">${x.fx ? `<i class="pthumb" data-lpic="${x.fx}" data-lmod="${x.mod || ''}" aria-hidden="true"></i>` : '<i class="pthumb sunpic" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 3v2.4M12 18.600v2.400M3 12h2.400M18.600 12H21M5.600 5.600l1.700 1.700M16.700 16.700l1.700 1.700M5.600 18.400l1.700-1.700M16.700 7.300l1.700-1.700"/></svg></i>'}<b>${x.name}</b></button>`).join('')}</div>`;
paintPics($('#fxSimple'));
$('#fxSimple').addEventListener('click', e => {
  const b = e.target.closest('[data-lrole]');
  if (!b) return;
  const x = SIMPLE_LIGHTS.find(v => v.k === b.dataset.lrole);
  if (x.k === 'SUN') {
    state.set.sun.on = true;
    selObj = { id: 'SUN', kind: 'light' };
    changed(true, true);
    toast('햇빛을 켰어요');
    return;
  }
  const s = cur(),
    k = afKey(s),
    sb = s[k],
    a = Math.atan2(s.cam.x - sb.x, s.cam.z - sb.z) + x.ang * DEG,
    fx = FIX(x.fx);
  const l = {
    id: 'L' + Date.now().toString(36),
    fx: fx.id,
    role: x.k,
    mod: x.mod || modsFor(fx)[0],
    x: +(sb.x + Math.sin(a) * x.dist).toFixed(2),
    y: x.y,
    z: +(sb.z + Math.cos(a) * x.dist).toFixed(2),
    track: null,
    dim: x.dim,
    pan: 0,
    tilt: -20,
  };
  if (!x.free) aimLight(l, s, k);
  if (x.free) {
    const la = lookAngles(l, { x: sb.x, y: 1.2, z: sb.z });
    l.pan = +la.pan.toFixed(1);
    l.tilt = +la.tilt.toFixed(1);
    if (x.k === 'bg') {
      l.pan = +wrap180(l.pan + 180).toFixed(1);
      l.tilt = 0;
    }
  }
  lightSpot(l, s, sb, k, x.k === 'bg' ? null : !x.free);
  shotLights().push(l);
  selObj = { id: l.id, kind: 'light' };
  if (flat()) camSel = false;
  changed(true, true);
  topShow(l);
  if (!lampHold(l) && !flat()) toast(`${josa(x.name, '을', '를')} 놓았어요 · ${x.desc}`);
});
// empty lists offer the way to add something
document.addEventListener('click', e => {
  const g = e.target.closest('[data-goadd]');
  if (g) paneTab(g.dataset.goadd, 'add');
});
$('#lightList').addEventListener('click', e => {
  const b = e.target.closest('button[data-id]');
  if (b && layFold(b)) return;
  if (b && b.dataset.id.startsWith('T:')) {
    const o = shineOf(b.dataset.id.slice(2))[0];
    if (o) {
      if (small()) openPane('set');
      selObj = { id: o.id, kind: 'prop' };
      syncSet();
      syncBars();
      renderWorld();
    }
  } else if (b) {
    selObj = { id: b.dataset.id, kind: 'light' };
    lightPage = b.dataset.id;
    syncSet();
    syncBars();
    renderWorld();
  }
});
$('#propList').addEventListener('click', e => {
  const b = e.target.closest('button:not([data-goadd])');
  if (b && 'lgroup' in b.dataset) {
    const open = b.getAttribute('aria-expanded') === 'true';
    layGroup = !open;
    const o = selObj && selObj.kind === 'prop' && findObj(selObj.id);
    if (open && o && layBuilt(o)) selObj = null;
    syncSet();
    syncBars();
    renderWorld();
    return;
  }
  if (b && layFold(b)) return;
  if (b) {
    if (chosen().length && (many.on || e.shiftKey)) chooseToo(b.dataset.id);
    else chooseAll([b.dataset.id], false);
    syncSet();
    syncBars();
    renderWorld();
  }
});
$('#roomSeg').innerHTML = [0, 3, 5, 10, 15, 20, 30]
  .map(v => `<button data-py="${v}" aria-label="${v ? v + '평' : '방 없음, 야외'}">${v || '야외'}</button>`)
  .join('');
$('#ceilSeg').innerHTML = [2.4, 2.7, 3.0, 3.6, 4.5].map(v => `<button data-h="${v}">${v}m</button>`).join('');
$('#roomSeg').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const had = !!state.set.room,
    ev0 = state.shots.map(s => faceLight(s).ev),
    n = roomResize(+b.dataset.py),
    lit = !had && state.set.room && roomLamp(ev0);
  if (had !== !!state.set.room)
    state.shots.forEach((s, i) => {
      if (Math.abs(faceLight(s).ev - ev0[i]) > 1) {
        fitExposure(s);
      }
    });
  changed(true, true);
  frameViewer(true);
  if (lit) toast('방 안이 어두워서 천장등을 달고 노출을 맞췄어요', { label: '되돌리기', action: undo });
  else if (n) toast('방이 작아져 카메라와 인물도 안으로 옮겼어요', { label: '되돌리기', action: undo });
});
$('#bgSeg').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) {
    state.set.bg = b.dataset.bg;
    changed(true, true);
  }
});
$('#ceilSeg').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b && state.set.room) {
    state.set.room.h = +b.dataset.h;
    hangAll();
    changed(true, true);
  }
});
surfWire($('#finSeg'), (attr, key) => {
  const R = state.set.room;
  if (!R) return;
  if (attr === 'fin') {
    R.fin = key;
    delete R.fins;
  } else if (attr === 'trim') {
    R.trim = key;
    delete R.trims;
    if (!key) delete R.tmat;
  } else if (attr === 'tmat' && !key) delete R.tmat;
  else R[attr] = key;
});
$('#propAdd').innerHTML =
  PROP_GROUPS.map(
    ([t, ids]) =>
      `<div class="cat">${t}</div><div class="addgrid thumbs" role="listbox" aria-label="${t}">${ids
        .map(k => {
          const v = PROPS[k];
          return `<button data-prop="${k}" role="option" tabindex="-1" aria-selected="false"><i class="pthumb" data-thumb="${k}" aria-hidden="true"></i><span><b><span class="nm">${v.name}</span></b><small>${propSize(v)}</small></span></button>`;
        })
        .join('')}</div>`,
  ).join('') +
  '<div class="addgrid thumbs pkresgrid" role="listbox" id="propRes" aria-label="찾은 소품" hidden></div><div class="pkresfoot"></div>';
// thumbnails are drawn as their buttons come into view (a few per frame), so opening the catalogue stays instant
const thumbIO =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        es =>
          es.forEach(e => {
            if (!e.isIntersecting) return;
            thumbIO.unobserve(e.target);
            requestAnimationFrame(() => {
              thumbInto(e.target, e.target.dataset.thumb);
            });
          }),
        { rootMargin: '120px' },
      )
    : null;
paintThumbs($('#propAdd'));
groupTabs($('#propAdd'));
const propHead = pkHead({ id: 'propRes', noun: '소품', hint: '소품 찾기 · 소파, desk' });
propHead.id = 'propFind';
$('#propAdd').before(propHead);
propHead
  .querySelector('.pkfind')
  .insertAdjacentHTML(
    'afterend',
    '<button type="button" class="pkside phonly" id="propPlaced" hidden>놓은 소품 <b></b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 7l5 5-5 5"/></svg></button>',
  );
$('#propPlaced').onclick = () => {
  selObj = null;
  paneTab('set', 'props');
  syncSet();
  syncBars();
  renderWorld();
};
document.querySelector('[data-toadd]').onclick = () => paneTab('set', 'add');
const propNav = pkNav(propHead.querySelector('.pkq'), {
  box: $('#propAdd'),
  head: propHead,
  grid: () => true,
  more: () => {
    if (!propQ.trim()) return false;
    const n = propShow;
    propShow += 80;
    propFind(true);
    return propShow > n;
  },
});
const propBox = pkWire(propHead, {
  box: $('#propAdd'),
  query: v => {
    propQ = v;
    propShow = 80;
    propFind();
  },
  focus: () => {
    pickSheet(true);
    propNav.reset(propNav.act);
  },
  close: () => {
    propBox.input.blur();
    pickSheet(false);
  },
});
$('#propAdd').addEventListener('click', e => {
  if (e.target.closest('[data-more]')) {
    propShow += 80;
    propFind(true);
  } else if (e.target.closest('.gtabs [data-g], .ax-host')) setTimeout(() => propFind(), 0);
});
propFind();
$('#propAdd').addEventListener('click', e => {
  const b = e.target.closest('button[data-prop]');
  if (!b) return;
  propBox.input.blur();
  pickSheet(false);
  startPlace(b.dataset.prop);
});
$('#propAdd').addEventListener('pointerdown', e => {
  if (e.pointerType === 'touch' || e.button !== 0) return;
  const b = e.target.closest('button[data-prop]');
  if (b) dragProp = { type: b.dataset.prop, x: e.clientX, y: e.clientY, on: false };
});
addEventListener('pointermove', e => {
  if (!dragProp) return;
  if (!dragProp.on) {
    if (Math.hypot(e.clientX - dragProp.x, e.clientY - dragProp.y) < 10) return;
    dragProp.on = true;
    if (mode === 'mon') setMode('3d');
    startPlace(dragProp.type);
    document.body.classList.add('dragging-prop');
  }
  const w = $('#world').getBoundingClientRect(),
    over = e.clientX > w.left && e.clientX < w.right && e.clientY > w.top && e.clientY < w.bottom;
  dragProp.over = over;
  if (over && placing) placeRay(rayAt({ x: e.clientX - w.left, y: e.clientY - w.top }, worldV));
});
addEventListener('pointerup', () => {
  const d = dragProp;
  dragProp = null;
  if (!d || !d.on) return;
  document.body.classList.remove('dragging-prop');
  if (d.over && placing && !placing.why) confirmPlace();
  else if (placing) {
    cancelPlace();
    toast(d.over ? '여기엔 놓을 수 없어요' : '3D 화면 위에 놓아 주세요');
  }
  const sw = ev => ev.stopPropagation();
  addEventListener('click', sw, true);
  setTimeout(() => removeEventListener('click', sw, true), 60);
}); // the release must not also count as a click
['#lightEdit', '#propEdit'].forEach(id => {
  $(id).addEventListener('input', e => {
    const el = e.target.closest('[data-k]');
    if (!el || !selObj) return;
    const o = findObj(selObj.id);
    if (!o) return;
    const k = el.dataset.k,
      v = +el.value,
      pct = ['dim', 'sx', 'sd', 'sh'].includes(k),
      MK = { mx: o.type === 'wall' ? 'len' : 'w', md: 'd', mh: 'h', my: 'y' }[k];
    editLock = id;
    const piece = selObj.kind === 'prop',
      was = piece && propDims(o),
      a = piece && spotOf(o),
      R = piece && k === 'yaw' ? ridersOf(o.id).map(r => ({ ...r })) : null,
      P = R ? sittersOf(o) : null;
    if (MK) {
      setNum(o, MK, v);
      el.nextElementSibling.textContent = fmt(v, 2) + 'm';
      changed(false);
      return;
    }
    if (k === 'cx' || k === 'cd' || k === 'ch') {
      const d = PROPS[o.type];
      o['s' + k[1]] = +(v / 100 / d[k === 'cx' ? 'w' : k[1]]).toFixed(4);
      reseat(o, was);
      el.nextElementSibling.textContent = v + 'cm';
      changed(false);
      return;
    }
    if (k === 'sz') {
      o.sx = o.sd = o.sh = v / 100;
      reseat(o, was);
      el.nextElementSibling.textContent = v + '%';
      changed(false);
      return;
    }
    o[k] = pct ? v / 100 : v;
    if (R) {
      R.forEach(r => putAs(findPiece(r.id), carried(r, a, spotOf(o))));
      seatBack(P);
    } else if (piece && pct) reseat(o, was);
    if (k === 'drop') hangUp(o);
    el.nextElementSibling.textContent =
      k === 'lit' && !v
        ? '꺼짐'
        : k === 'hour'
          ? hhmm(v)
          : k === 'month'
            ? v + '월'
            : v +
              ({
                dim: '%',
                lit: '%',
                sx: '%',
                sd: '%',
                sh: '%',
                y: 'm',
                K: 'K',
                ww: 'm',
                wh: 'm',
                sat: '%',
                sill: 'm',
                dw: 'm',
                dh: 'm',
                open: '%',
                drop: 'm',
              }[k] || '°');
    changed(false);
  });
  $(id).addEventListener('change', e => {
    const el = e.target.closest('[data-k]');
    if (el) {
      editLock = null;
      if (['dim', 'lit'].includes(el.dataset.k)) dimmed = true;
      changed(true);
    }
  });
  $(id).addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || !selObj) return;
    if (b.hasAttribute('data-back')) {
      selObj = null;
      lightPage = '';
      syncSet();
      syncBars();
      renderWorld();
      return;
    }
    const o = findObj(selObj.id);
    if (!o) return;
    const d = b.dataset;
    if (d.del && selObj.id === 'SUN') {
      state.set.sun.on = false;
      selObj = null;
      changed(true, true);
      return;
    }
    if (d.season) o.month = +d.season;
    if (d.wx) o.wx = d.wx;
    if (d.tod) setTod(state.set, { rise: 'dawn' }[d.tod] || d.tod);
    if (d.size) {
      const was = propDims(o);
      o.sx = o.sd = o.sh = +d.size;
      if (selObj.kind === 'prop') reseat(o, was);
    }
    if (d.del) {
      const lt = selObj.kind === 'light';
      let n = 1;
      if (lt) {
        const arr = shotLights();
        arr.splice(arr.indexOf(o), 1);
      } else n = removeChosen();
      selObj = null;
      changed(true, true);
      if (n > 1) toast(`소품 ${n}개를 지웠어요`, { action: undo, label: '실행 취소' });
      if (lt) toast(isGrip(o) ? '그립을 삭제했어요' : '조명을 삭제했어요', { action: undo, label: '실행 취소' });
      return;
    }
    if (d.diff) o.diff = d.diff;
    if (d.gobo) o.gobo = d.gobo;
    if (d.gel) o.gel = d.gel;
    if (d.gripfit) gripPlace(o);
    if (d.cmode) o.cmode = d.cmode;
    if (d.aim) aimLight(o, cur());
    if (d.track !== undefined) {
      o.track = d.track || null;
      if (!o.track) {
        const L = lightCtx(cur()),
          li = L.lights.find(x => x.l === o);
        if (li) {
          o.pan = +(Math.atan2(li.D.x, li.D.z) / DEG).toFixed(1);
          o.tilt = +(Math.asin(li.D.y) / DEG).toFixed(1);
        }
      }
    }
    if (d.surfg || d.fin || d.mat) return;
    /* the finishes have their own handler (surfWire) */ if (d.dup) {
      startPlace(o.type, null, o);
      return;
    }
    if (d.wild) return wildTurn([o], !wildOut(o));
    if (d.whole) {
      const ids = wholeSet(o);
      chooseAll(ids, false);
      if (small()) openPane(null);
      syncSet();
      syncBars();
      renderWorld();
      toast(`${ids.length}개를 함께 골랐어요`);
      return;
    }
    if (d.oneside) {
      const T = surfTab.fin === '몰딩' ? trimOf(o.trim, o.fin || 'white') || 'b' : null;
      build.key = o.fin || 'white';
      selObj = null;
      syncSet();
      build.trim = T;
      surfTab.paint = T === null ? '' : '몰딩';
      buildToggle(true);
      buildTool('paint');
      return;
    }
    if (d.rot) turnPiece(o, 90);
    if (d.flip) {
      if (o.flip) delete o.flip;
      else o.flip = 1;
    }
    if (d.form !== undefined) {
      if (d.form) o.form = d.form;
      else delete o.form;
    }
    if (d.snap) landOn(o, downAt(o), { skip: p => p.id === o.id });
    changed(true, true);
  });
});
$('#drawer').addEventListener('toggle', keepFold, true);
$('#board').addEventListener('toggle', keepFold, true);
$('#lightList').addEventListener('input', e => {
  const el = e.target.closest('[data-ldim]');
  if (el && el.dataset.ldim.startsWith('T:')) {
    shineOf(el.dataset.ldim.slice(2)).forEach(o => {
      o.lit = +el.value;
    });
    el.nextElementSibling.textContent = +el.value ? el.value + '%' : '꺼짐';
    changed(false);
    return;
  }
  const l = el && shotLights().find(x => x.id === el.dataset.ldim);
  if (!l) return;
  l.dim = +el.value / 100;
  el.nextElementSibling.textContent = el.value + '%';
  changed(false);
});
$('#lightList').addEventListener('change', e => {
  if (e.target.closest('[data-ldim]')) {
    dimmed = true;
    changed(true);
  }
});
$('#rigList').addEventListener('click', e => {
  const b = e.target.closest('button[data-rig]');
  if (b) {
    cur().rig = b.dataset.rig;
    changed(true);
    const ev = shotRig(cur());
    if (gearK === 'rig' && ev.ok && !isCrane(ev.r)) gearBox(null);
  }
}); // the box stays for what is still to do: a height that does not fit, a crane to move
$('#rigStat').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const s = cur();
  if (b.id === 'rigCrane') return craneToggle();
  if (b.id === 'rigAuto') {
    s.rig = 'auto';
    craneOn = false;
    changed(true);
    syncBars();
  }
  if (b.id === 'rigFit') {
    const rg = rigRange(RIG(s.rig));
    s.cam.y = +clamp(s.cam.y, rg.min, rg.max).toFixed(2);
    changed(true);
  }
});
$('#gFC').onclick = () => {
  showFC = !showFC;
  $('#gFC').setAttribute('aria-pressed', showFC);
  $('#fcLegend').hidden = !showFC;
  vsz = null;
  drawMonitor();
  syncShowBtns();
};

/* ---------- moves / fields ---------- */
$('#lookSeg').innerHTML = LOOKS.map(l => `<button data-look="${l.k}">${l.name}</button>`).join('');
$('#lookSeg').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  state.look = { k: b.dataset.look, v: lookNow().v };
  changed(true, true);
});
{
  const r = $('#lookAmt'),
    set = done => {
      state.look = { k: lookNow().L.k, v: r.value / 100 };
      changed(done, done);
    };
  r.addEventListener('input', () => set(false));
  r.addEventListener('change', () => set(true));
}
$('#bladeSeg').innerHTML =
  '<button data-blade="auto">자동</button>' +
  BLADES.map(n => `<button data-blade="${n}">${n || '원형'}</button>`).join('');
$('#edgeSeg').innerHTML = ['끔', '약하게', '강하게'].map((t, i) => `<button data-edge="${i}">${t}</button>`).join('');
{
  const put = o => {
    const q = { ...irisSet(), ...o };
    for (const k in q) if (q[k] === undefined || (k === 'e' && !q.e)) delete q[k];
    if (Object.keys(q).length) state.iris = q;
    else delete state.iris;
    changed(true, true);
  };
  $('#bladeSeg').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) put({ n: b.dataset.blade === 'auto' ? undefined : +b.dataset.blade });
  });
  $('#edgeSeg').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) put({ e: +b.dataset.edge });
  });
}
$('#aspectSeg').innerHTML = ASPECTS.map(a => `<button data-aspect="${a.k}">${a.k}</button>`).join('');
$('#aspectSeg').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  state.aspect = b.dataset.aspect;
  vsz = null;
  changed(true, true);
});
$('#lightEdit').addEventListener('change', e => {
  const m = e.target.closest('select[data-mod]'),
    o = m && selObj && findObj(selObj.id);
  if (!o) return;
  o.mod = m.value;
  delete o.diff;
  delete o.beam;
  changed(true, true);
});
$('#castList').addEventListener('input', e => {
  const t = e.target;
  if (!t.classList.contains('cname')) return;
  const k = t.closest('.castcard').dataset.k;
  (state.cast[k] = state.cast[k] || { ...CAST0[k] }).name = t.value;
  save();
  syncHud();
  syncBars();
  renderWorld();
  updateSum();
});
$('#castList').addEventListener('change', e => {
  if (e.target.classList.contains('cname')) {
    e.target.blur();
    changed(true, true);
  }
});
$('#castList').addEventListener('click', e => {
  const b = e.target.closest('button'),
    card = e.target.closest('.castcard');
  if (b && b.dataset.ck) {
    const k = b.dataset.ck;
    if (subjKeys(cur()).includes(k)) pickPerson(k);
    else {
      castK = k;
      selObj = null;
    }
    syncBars();
    renderAll();
    return;
  }
  if (b && b.dataset.addcast) return addCast();
  if (b && b.dataset.rmcast) return removeCast(card.dataset.k);
  if (!b || !card) return;
  const k = card.dataset.k,
    s = cur(),
    d = b.dataset,
    c = (state.cast[k] = state.cast[k] || { ...CAST0[k] });
  if (d.on) {
    toggleSub(k);
    return;
  }
  if (d.who) {
    if (c.who !== d.who) {
      c.outfit = 0;
      delete c.height;
    }
    c.who = d.who;
  }
  if (d.age) {
    c.age = d.age;
    delete c.height;
  }
  if (d.dsize) c.size = d.dsize;
  if (d.hd) {
    if (b.getAttribute('aria-disabled') === 'true') return;
    c.height = clamp(castHeight(k) + +d.hd, 90, 220);
  }
  if (d.build) c.build = d.build;
  if (d.hrs) {
    delete c.height;
    changed(true, true);
    toast(`키를 기본값 ${castHeight(k)}cm로 되돌렸어요`, {
      action: undo,
      label: '실행 취소',
      name: '키 되돌리기 취소',
    });
    return;
  }
  if (d.outfit) c.outfit = +d.outfit;
  if (d.pose) takePose(k, s[k], d.pose);
  changed(true, true);
});
$('#title').addEventListener('input', e => {
  state.title = e.target.value;
  save();
});
$('#durM').onclick = () => {
  const s = cur();
  if (s.dur <= 1) return;
  s.dur = Math.max(1, s.dur - 1);
  changed(true);
};
$('#durP').onclick = () => {
  const s = cur();
  if (s.dur >= 120) return;
  s.dur = Math.min(120, s.dur + 1);
  changed(true);
};
$('#durRs').onclick = () => {
  const s = cur();
  s.dur = 3;
  changed(true);
  toast('샷 길이를 기본값 3초로 되돌렸어요', { action: undo, label: '실행 취소', name: '샷 길이 되돌리기 취소' });
  $('#durP').focus();
};
{
  let rep = null;
  const stop = () => {
    if (!rep) return;
    clearTimeout(rep.t);
    rep = null;
    holdOn = false;
    if (holdHist === 2) {
      holdHist = 0;
      histCommit();
      updateCurrentCard();
    }
    holdHist = 0;
  };
  // the panel may rebuild its row on each step (the actor card does): find the same button again by what it is
  const selOf = b =>
    b.id
      ? '#' + b.id
      : b.dataset.hd && b.closest('.castcard')
        ? `.castcard[data-k="${b.closest('.castcard').dataset.k}"] [data-hd="${b.dataset.hd}"]`
        : null;
  document.addEventListener(
    'pointerdown',
    e => {
      const b = e.target.closest('.dur button, .hstep button, #tlDurM, #tlDurP, #crIn, #crOut');
      if (!b || e.button > 0 || b.classList.contains('c2rs')) return;
      stop();
      const r = (rep = { b, sel: selOf(b), x: e.clientX, y: e.clientY, t0: performance.now(), n: 0 });
      holdOn = true;
      const tick = () => {
        if (rep !== r) return;
        if (!r.b.isConnected) r.b = r.sel && document.querySelector(r.sel);
        if (!r.b || r.b.disabled || r.b.getAttribute('aria-disabled') === 'true') return stop();
        holdHist = holdHist || 1;
        r.n++;
        r.b.click();
        r.t = setTimeout(tick, performance.now() - r.t0 > 1500 ? 50 : 100);
      };
      r.t = setTimeout(tick, 400);
    },
    true,
  );
  document.addEventListener(
    'pointermove',
    e => {
      if (rep && Math.hypot(e.clientX - rep.x, e.clientY - rep.y) > 10) stop();
    },
    true,
  );
  for (const ev of ['pointerup', 'pointercancel', 'blur'])
    addEventListener(
      ev,
      e => {
        if (ev === 'blur' && e.target !== window) return;
        if (rep && rep.n) {
          const n = rep;
          setTimeout(() => {
            if (n === held) held = null;
          }, 0);
          held = n;
        }
        stop();
      },
      true,
    );
  let held = null;
  document.addEventListener(
    'click',
    e => {
      const t = e.target.closest('button');
      if (held && e.isTrusted && t && (t === held.b || (held.sel && t.matches(held.sel)))) {
        e.stopImmediatePropagation();
        e.preventDefault();
        held = null;
      }
    },
    true,
  );
}
$('#tl').addEventListener('click', e => {
  const b = e.target.closest('.tl-seg');
  if (b) select(+b.dataset.i);
});
wide.addEventListener('change', () => syncTimeline());
$('#strip').addEventListener('click', e => {
  const c = e.target.closest('.card[data-id]');
  if (c) select(state.shots.findIndex(s => s.id === c.dataset.id));
});
$('#strip').addEventListener('keydown', e => {
  const c = e.target.closest('.card[data-id]');
  if (c && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    c.click();
  }
});
// a shot is moved by its grip; on a phone, which has no room for one, by a long press on its picture (the board has buttons for the same)
if (window.Sortable) {
  const so = Sortable.create($('#strip'), {
    animation: 150,
    handle: '.grip',
    filter: '.add',
    draggable: '.card[data-id]',
    ghostClass: 'sortable-ghost',
    delay: 280,
    delayOnTouchOnly: true,
    touchStartThreshold: 6,
    onStart(e) {
      stopPlay();
      const a = Sortable.ghost && Sortable.ghost.querySelector('canvas'),
        c = e.item.querySelector('canvas');
      if (a && c) a.getContext('2d').drawImage(c, 0, 0);
    }, // the card under the finger is a copy: its picture goes with it
    onEnd() {
      const id = cur().id,
        order = [...$('#strip').querySelectorAll('.card[data-id]')].map(el => el.dataset.id);
      state.shots.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
      state.sel = state.shots.findIndex(s => s.id === id);
      save();
      histCommit();
      buildStrip();
      renderAll();
    },
  });
  const by = () => so.option('handle', phone.matches ? '' : '.grip');
  by();
  phone.addEventListener('change', by);
}
$('#dupBtn').onclick = () => {
  stopPlay();
  kfReset();
  const s = JSON.parse(JSON.stringify(cur()));
  s.id = mkId();
  s.order = nextOrder();
  state.shots.splice(state.sel + 1, 0, s);
  state.sel++;
  save();
  buildStrip();
  renderAll();
  updateBoardIfOpen();
  toast('복제됨');
};
$('#delBtn').onclick = () => {
  stopPlay();
  kfReset();
  if (state.shots.length === 1) state.shots[0] = newShot({ f: cur().f });
  else {
    state.shots.splice(state.sel, 1);
    state.sel = Math.min(state.sel, state.shots.length - 1);
  }
  save();
  histCommit();
  buildStrip();
  renderAll();
  updateBoardIfOpen();
  toast('샷 삭제됨', { label: '되돌리기', action: undo, ms: 5000 });
};
$('#bTabs').onclick = e => {
  const b = e.target.closest('[data-bt]');
  if (b) boardTab(b.dataset.bt);
};
addEventListener('beforeprint', () => {
  if (/print-/.test(document.body.className)) return;
  if (view !== 'board' || boardNow() !== 'shots') {
    boardAt = 'shots';
    $('#boardView').hidden = false;
    buildBoard();
  }
  boardDrawAll();
}); // the browser's own print menu gives the storyboard from any screen
addEventListener('afterprint', () => {
  $('#boardView').hidden = view !== 'board';
});
$('#boardBtn').onclick = () => setView('board');
$('#editBtn').onclick = () => setView('edit');
$('#board').addEventListener('click', e => {
  const row = e.target.closest('.brow'),
    i = boardIdx(row);
  if (e.target.closest('#bAdd')) {
    select(state.shots.length - 1);
    $('#addBtn').click();
    if (view === 'board') {
      buildBoard();
      const t = $(`#board .brow[data-i="${state.shots.length - 1}"] textarea[data-bf="action"]`);
      if (t) t.focus();
    }
    return;
  } // the button sits under the last row: the new shot goes at the end
  if (i < 0) return;
  if (e.target.closest('.bxref')) {
    delete state.shots[i].ref;
    changed(true);
    buildBoard();
    return;
  }
  if (e.target.closest('.bpic, .bno')) return boardOpen(i);
  const mv = e.target.closest('.bmv');
  if (mv) return boardMove(i, i + +mv.dataset.mv);
  if (e.target.closest('.bcopy')) {
    const t = row.querySelector('.bptext').textContent,
      n = `S${String(i + 1).padStart(2, '0')}`;
    const fail = () => {
      const pre = row.querySelector('.bptext'),
        r = document.createRange();
      r.selectNodeContents(pre);
      const sl = getSelection();
      sl.removeAllRanges();
      sl.addRange(r);
      toast('복사가 막혔어요. 선택된 글을 복사해 주세요');
    };
    try {
      navigator.clipboard.writeText(t).then(() => toast(`${n} ${boardKind()}를 복사했어요`), fail);
    } catch (er) {
      fail();
    }
  }
});
$('#board').addEventListener('input', e => {
  const t = e.target.closest('textarea[data-bf]');
  if (!t) return;
  const row = t.closest('.brow'),
    i = boardIdx(row),
    s = state.shots[i];
  if (!s) return;
  s[t.dataset.bf] = t.value;
  save();
  boardFit(t);
  row.querySelector('.bptext').textContent = boardPrompt(i);
  row.querySelector('.bprint').innerHTML = boardPrintHtml(s, specList(s));
});
$('#bKind').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  aiKind = b.dataset.k === 'vid' ? 'vid' : 'img';
  boardPrompts();
});
if (window.Sortable)
  Sortable.create($('#board'), {
    animation: 150,
    handle: '.bgrip',
    draggable: '.brow',
    ghostClass: 'sortable-ghost',
    onEnd(ev) {
      if (ev.oldIndex === ev.newIndex) return;
      const order = [...$('#board').querySelectorAll('.brow')].map(el => el.dataset.id),
        id = cur().id;
      state.shots.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
      state.sel = state.shots.findIndex(x => x.id === id);
      save();
      histCommit();
      buildStrip();
      buildBoard();
    },
  });
$('#exportBtn').onclick = e => {
  e.stopPropagation();
  xMenu();
};
$('#xMenu').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b && b.id === 'xMore') menuMore(b);
  else if (b)
    setTimeout(() => {
      if ($('#copyFallback').hidden) xMenu(false);
    }, 0);
});
document.addEventListener('pointerdown', e => {
  if (!$('#xMenu').hidden && !e.target.closest('#xMenu,#exportBtn')) xMenu(false);
});
$('#appMenuBtn').onclick = () => appMenu();
$('#appMenu').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b && b.id === 'appMore') menuMore(b);
  else if (b && b.id !== 'resetBtn') setTimeout(() => appMenu(false), 0);
});
$('#appHome').onclick = () => $('#homeBtn').click();
document.addEventListener('pointerdown', e => {
  if (!$('#appMenu').hidden && !e.target.closest('#appMenu,#appMenuBtn')) appMenu(false);
});
document.addEventListener(
  'keydown',
  e => {
    if (e.key === 'Escape' && !$('#appMenu').hidden) {
      e.stopPropagation();
      appMenu(false);
      $('#appMenuBtn').focus();
    }
  },
  true,
);
document.addEventListener(
  'keydown',
  e => {
    if (e.key === 'Escape' && !$('#xMenu').hidden) {
      e.stopPropagation();
      xMenu(false);
      $('#exportBtn').focus();
    }
  },
  true,
); // Esc closes the export menu before the panel
$('#csvBtn').onclick = () => saveCsv();
$('#printBtn').onclick = async () => {
  if (view !== 'board' || boardNow() !== 'shots') boardTab('shots');
  openPane(null);
  await draftReady();
  const pics = [...document.querySelectorAll('#board .bpic')];
  for (const b of pics) {
    const im = b.querySelector('img') || b.appendChild(new Image());
    im.alt = '';
    im.src = paperPic(state.shots[boardIdx(b.closest('.brow'))]);
    await im.decode().catch(() => {});
  } // one at a time, so a long board does not freeze the screen
  setTimeout(() => window.print(), 100);
};
$('#copyBtn').onclick = copyShotList;
$('#snav').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) select(state.sel + +b.dataset.nav);
});
$('#stripToggle').onclick = () => stripFold(!$('.shots').classList.contains('folded'));
try {
  if (localStorage.getItem('framecontis.strip') === '0') {
    $('.shots').classList.add('folded');
    $('#stripToggle').setAttribute('aria-expanded', 'false');
  }
} catch (e) {}
$('#resetBtn').onclick = () => {
  const b = $('#resetBtn');
  if (!resetArm) {
    b.textContent = '모두 지울까요? 한 번 더';
    b.classList.add('warn');
    resetArm = setTimeout(() => {
      resetArm = null;
      b.textContent = '처음부터 새로 시작';
      b.classList.remove('warn');
    }, 3500);
    return;
  }
  clearTimeout(resetArm);
  resetArm = null;
  b.textContent = '처음부터 새로 시작';
  b.classList.remove('warn');
  xMenu(false);
  appMenu(false);
  state.shots = [newShot({ f: roundF((35 * imageArea().iw) / 36) })];
  state.sel = 0;
  state.title = '새 씬';
  save();
  buildStrip();
  renderAll();
  updateBoardIfOpen();
  frameViewer(true);
  toast('빈 콘티로 시작합니다');
};
$('#aiBtn').onclick = openAi;
$('#aiClose').onclick = () => {
  $('#aiModal').hidden = true;
};
$('#aiModal').addEventListener('click', e => {
  if (e.target.id === 'aiModal') $('#aiModal').hidden = true;
});
$('#aiKind').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) {
    aiKind = b.dataset.k;
    syncAi();
  }
});
$('#aiLang').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) {
    aiLang = b.dataset.l;
    syncAi();
  }
});
$('#aiShots').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) {
    aiSel = +b.dataset.i;
    syncAi();
  }
});
$('#aiCopy').onclick = () => aiCopy($('#aiText').value);
$('#aiAll').onclick = () =>
  aiCopy(state.shots.map((s, i) => (aiKind === 'img' ? promptImage : promptVideo)(s, i)).join('\n\n---\n\n'));
$('#aiImg').onclick = aiFrame;
// the same without dragging: ↑ and ↓ on the handle
$('#orderList').addEventListener('keydown', e => {
  const r = e.target.closest('.ogrip') && e.target.closest('.orow'),
    up = e.key === 'ArrowUp';
  if (!r || (!up && e.key !== 'ArrowDown')) return;
  e.preventDefault();
  e.stopPropagation();
  const to = up ? r.previousElementSibling : r.nextElementSibling;
  if (!to) return;
  const id = r.dataset.id;
  if (up) to.before(r);
  else to.after(r);
  orderKeep();
  const g = $(`#orderList .orow[data-id="${CSS.escape(id)}"] .ogrip`);
  if (g) g.focus();
});
$('#orderList').addEventListener('click', e => {
  const r = e.target.closest('.orow');
  if (r && !e.target.closest('.ogrip')) {
    select(state.shots.findIndex(s => s.id === r.dataset.id));
    syncOrder();
  }
});
$('#orderAuto').onclick = () => {
  suggestOrder();
  changed(true, true);
  toast('방향이 같은 샷끼리 묶어 촬영 순서를 정했어요');
};
$('#orderMap').onclick = () => exportSetupMap();
$('#mapBtn').onclick = () => {
  xMenu(false);
  exportSetupMap();
};
$('#techPrintBtn').onclick = exportTech;
$('#techMenuBtn').onclick = () => {
  xMenu(false);
  exportTech();
};
$('#camBrand').innerHTML = CAM_BRANDS.map(
  b => `<option value="${esc(b)}">${esc(b)} (${SENSORS.filter(x => x.b === b).length})</option>`,
).join('');
$('#camBrand').addEventListener('change', e => {
  camBrowse = e.target.value;
  syncSensorSel();
});
// changing the camera keeps each shot's focal length (the view gets wider or tighter); the toast offers to convert for the same view instead
$('#sensorSel').addEventListener('change', e => {
  const nx = SENSORS.find(x => x.id === e.target.value);
  if (!nx) return;
  camBrowse = null;
  const oldIw = imageArea().iw,
    before = state.shots.map(lensesOf);
  state.sensor = { ...nx };
  state.shots.forEach(sh => {
    sh.iso = isoNear(sh.iso || 800);
  });
  fitLenses(before, 1);
  buildTicks();
  vsz = null;
  changed(true, true);
  toast(`카메라: ${nx.name} · ${nx.mode}`, {
    label: '같은 화각으로 환산',
    ms: 6000,
    action: () => {
      const k = imageArea().iw / oldIw;
      fitLenses(before, k);
      buildTicks();
      changed(true, true);
    },
  });
});
gearPk.cam = picker($('#camPick'), $('#camPanel'), {
  ...PK_CAM,
  closed: () => {
    if (gearK === 'cam') gearBox(null);
  },
  cur: () => SENSOR().id,
  desc: id => {
    const x = SENSORS.find(c => c.id === id);
    return x ? `<b>${esc(x.name)}</b> ${camInfo(x).map(esc).join(' · ')}` : '';
  },
  pick: (b, id) => {
    setSel($('#camBrand'), b);
    setSel($('#sensorSel'), id);
  },
});
gearPk.lens = picker($('#lensPick'), $('#lensPanel'), {
  ...PK_LENS,
  closed: () => {
    if (gearK === 'lens') gearBox(null);
  },
  cur: () => KIT().id,
  desc: id => {
    const k = KITS.find(x => x.id === id);
    if (!k) return '';
    const i = lensInfo(k);
    return `<b>${esc(k.name)}</b> ${i.facts.map(esc).join(' · ')}`;
  },
  pick: (b, id) => {
    setSel($('#lensBrand'), b);
    setSel($('#kitSel'), id);
  },
});
{
  const ro = new ResizeObserver(() => {
    const t = $('#toast');
    if (t.classList.contains('on')) toastPlace(t);
  });
  ['#objBar', '#placeBar', '#drawer', '#movePad', '.shots'].forEach(q => ro.observe($(q)));
} // a bar that is drawn after the message lifts it
{
  const t = $('#toast'),
    hold = () => {
      if (!t.classList.contains('act') || !t.classList.contains('on') || tLeft) return;
      tHold = true;
      clearTimeout(tt);
      tLeft = Math.max(1200, tEnd - Date.now());
    },
    go = () => {
      tHold = t.matches(':hover') || t.contains(document.activeElement);
      if (tHold || !tLeft) return;
      tt = setTimeout(toastClear, tLeft);
      tEnd = Date.now() + tLeft;
      tLeft = 0;
    };
  t.addEventListener('mouseenter', hold);
  t.addEventListener('focusin', hold);
  t.addEventListener('mouseleave', () => setTimeout(go));
  t.addEventListener('focusout', () => setTimeout(go));
}
$('#camVals').addEventListener('click', e => {
  const b = e.target.closest('[data-cv]');
  if (b) camValue(b.dataset.cv);
});
$('#camSetup').onclick = () => {
  camValue(camCv === 'fmt' ? camCvLast : 'fmt');
  if (inspX) inspScrollTo(document.querySelector('.psh[data-sec="cam:shoot"]'));
  else $('#drawer .db').scrollTop = 0;
}; // what opens or comes back starts at its top
document.querySelectorAll('.ptabs').forEach(tb =>
  tb.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    paneTab(tb.closest('.pane').dataset.pane, b.dataset.tab);
  }),
);
document.querySelectorAll('.pane').forEach(x => paneTab(x.dataset.pane));
$('#gearBar').addEventListener('click', e => {
  const b = e.target.closest('[data-gear]');
  if (b) gearBox(b.dataset.gear);
});
$('#gearClose').onclick = () => gearBox(null);
$('#gearModal').addEventListener('click', e => {
  if (e.target === e.currentTarget) gearBox(null);
  else if (e.target.closest('#rigCrane, .engopen')) setTimeout(() => gearBox(null));
});
$('#gearModal').addEventListener('keydown', e => {
  e.stopPropagation(); // the app's keys wait; the lists of cameras and lenses take Esc themselves (it empties their search first)
  if (e.key === 'Escape') {
    e.preventDefault();
    return gearBox(null);
  }
  if (e.key !== 'Tab') return;
  const all = [...e.currentTarget.querySelectorAll('button, input, [tabindex="0"]')].filter(
      x => x.offsetWidth && !x.disabled && x.tabIndex >= 0,
    ),
    a = all[0],
    z = all[all.length - 1];
  if (e.shiftKey ? document.activeElement === a : document.activeElement === z) {
    e.preventDefault();
    (e.shiftKey ? z : a).focus();
  }
});
// ---- the computer's inspector: views made of the existing panel sections (nothing moves in the page; only what shows changes)
const deskQ = matchMedia('(min-width: 1000px) and (min-height: 560px)'),
  inspOn = () => deskQ.matches && !phone.matches;
try {
  inspCol = new Set(JSON.parse(localStorage.getItem('previo.inspcol') || '[]'));
} catch (e) {}
try {
  inspOpenK = { ...inspOpenK, ...JSON.parse(localStorage.getItem('previo.inspopen4') || '{}') };
} catch (e) {}
inspOpenK.cam = [...new Set(openList(inspOpenK.cam).map(k => 'cam:' + secOf('cam', k.slice(4))))]; // remembered before 렌즈 · 초점 · 노출 · 카메라 became one
// a folding header at the top of every section (and of the rig panel, which has no tabs)
document.querySelectorAll('.pane[data-pane]').forEach(sec => {
  const p = sec.dataset.pane,
    tabs = [...sec.querySelectorAll('.ptabs button[data-tab]')];
  const mk = (key, label, host) => {
    const h = document.createElement('button');
    h.type = 'button';
    h.className = 'psh';
    h.dataset.sec = key;
    h.textContent = label;
    const c = inspCol.has(key);
    h.setAttribute('aria-expanded', !c);
    host.classList.toggle('pcollapsed', c);
    host.prepend(h);
  };
  if (!tabs.length) mk(p + ':*', p === 'rig' ? '장비' : PANES[p], sec);
  tabs.forEach(b => {
    const el = sec.querySelector(`.ptab[data-tab="${b.dataset.tab}"]`);
    if (el) mk(`${p}:${b.dataset.tab}`, b.dataset.pcname || cmdLabel(b), el);
  });
});
$('#inspTabs').addEventListener('click', e => {
  const b = e.target.closest('[data-insp]');
  if (!b) return;
  inspFocus = null;
  inspFocusSel = false;
  openPane(b.dataset.insp === 'scene' ? 'set' : 'cam');
  inspRender();
  requestAnimationFrame(() => {
    const db = $('#drawer .db');
    if (db) db.scrollTop = 0;
  });
}); // a tab starts at its top
$('#drawer').addEventListener('click', e => {
  const h = e.target.closest('.psh');
  if (!h) return;
  const key = h.dataset.sec,
    wasOpen = h.getAttribute('aria-expanded') === 'true';
  if (inspFocus) inspFold(key);
  else {
    inspOpenSet(inspBase(), key, !wasOpen);
    inspRender();
    if (!wasOpen) requestAnimationFrame(() => inspScrollTo(h));
  }
  const [p, t] = key.split(':');
  if (t !== '*') paneTabSel[p] = t === 'shoot' ? camPartOf(camCv) : t;
  buildCheck();
  marksCheck();
});
deskQ.addEventListener('change', () => inspRender());
// installed on a phone: keep it upright (browsers that cannot lock just show the turn-back wall)
if (
  matchMedia('(pointer:coarse)').matches &&
  Math.min(screen.width, screen.height) < 520 &&
  matchMedia('(display-mode: standalone)').matches
)
  try {
    screen.orientation.lock('portrait').catch(() => {});
  } catch (e) {}
{
  const g = $('#sheetGrip');
  let d = null;
  g.addEventListener('pointerdown', e => {
    d = { x: e.clientX, y: e.clientY, moved: false };
    g.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  g.addEventListener('pointermove', e => {
    if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) d.moved = true;
  });
  g.addEventListener('pointerup', e => {
    if (!d) return;
    const moved = d.moved;
    d = null;
    if (!moved) {
      const ss = sheetSteps();
      return sheetStage(ss[(ss.indexOf(sheetStage()) + 1) % ss.length]);
    }
    const a = $('#app').getBoundingClientRect(),
      size = $('#rail').getBoundingClientRect().top - e.clientY,
      total = a.height;
    const want = phone.matches
      ? [
          Math.min(parseFloat(getComputedStyle($('#app')).getPropertyValue('--sheet-h')) || 284, total * 0.38),
          total * 0.58,
        ]
      : [total * 0.34, total * 0.55, total * 0.92];
    let bi = 0;
    want.forEach((w, i) => {
      if (Math.abs(w - size) < Math.abs(want[bi] - size)) bi = i;
    });
    sheetStage(SHEET_STEPS[bi]);
  });
  g.addEventListener('pointercancel', () => {
    d = null;
  });
  // a tap that moves the sheet must not also click whatever slides under the finger
  g.addEventListener('touchend', e => e.preventDefault(), { passive: false });
  g.addEventListener('click', e => {
    if (e.detail === 0) {
      const ss = sheetSteps();
      sheetStage(ss[(ss.indexOf(sheetStage()) + 1) % ss.length]);
    }
  });
} // Enter / Space
$('#rail').addEventListener('click', e => {
  const b = e.target.closest('button[data-pane]');
  if (b) {
    openPane(pane === b.dataset.pane ? null : b.dataset.pane);
    phoneView(pane || (moveOn && b.dataset.pane === 'shot' ? 'shot' : null));
  }
});
$('#drawerClose').onclick = () => openPane(null);
phone.addEventListener('change', () => {
  if (pane) openPane(pane);
  placeDrawer();
  buildStrip();
  if (PLAN.on) {
    wsz = null;
    planDesk();
    planLay();
    renderAll();
  }
}); // crossing the phone width swaps the quick bar and the phone panel
document.addEventListener(
  'pointerdown',
  () => {
    tabbed = false;
  },
  true,
);
document.addEventListener(
  'keydown',
  e => {
    if (e.key === 'Tab') tabbed = true;
  },
  true,
);
document.addEventListener('keydown', e => {
  const inField = e.target instanceof Element && !!e.target.closest('input,textarea,select');
  if ((build.on || build.tool === 'open') && !placing && !inField) {
    if (e.key === 'Escape') {
      if (build.pts.length) {
        build.pts = [];
        build.typed = '';
        syncBuild();
        renderWorld();
      } else buildToggle(false);
      return;
    }
    if (e.key === 'Enter' && !keyOn(e, 'button,summary,a')) {
      e.preventDefault();
      buildToggle(false);
      return;
    }
  }
  if (placing && !inField) {
    if (e.key === 'Escape') {
      cancelPlace();
      return;
    }
    if (e.key === 'r' || e.key === 'R') {
      rotPlace(e.shiftKey ? -90 : 90);
      return;
    }
    if (e.key === 'Enter' && !keyOn(e, '#placeBar')) {
      e.preventDefault();
      confirmPlace();
      return;
    }
  }
  if ((e.metaKey || e.ctrlKey) && !inField && $('#startScreen').hidden) {
    if (e.key.toLowerCase() === 'z') {
      e.preventDefault();
      e.shiftKey ? redo() : undo();
      return;
    }
    if (e.key.toLowerCase() === 'y') {
      e.preventDefault();
      redo();
      return;
    }
  }
  if (e.key === 'Escape' && pane && !e.defaultPrevented) {
    openPane(null);
    return;
  } // it closed something that lay over the panel
  if (inField) return;
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', reTheme);
new MutationObserver(reTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
{
  const el = $('#palette');
  let lp = null;
  el.addEventListener('click', e => {
    const b = e.target.closest('.ptool');
    if (!b) return;
    if (b.getAttribute('aria-disabled') === 'true') {
      const t = TOOLS.find(x => x.id === b.dataset.tool);
      if (t && t.why) toast(t.why);
      return;
    }
    const t = TOOLS.find(x => x.id === b.dataset.tool);
    if (t) {
      t.run();
      syncPalette();
    }
  });
  // a long press on touch toggles the favourite once: the contextmenu and click that some browsers send after it are swallowed
  let lpDone = false;
  el.addEventListener('contextmenu', e => {
    const b = e.target.closest('.ptool');
    if (!b) return;
    e.preventDefault();
    if (lpDone) return;
    paletteFav(b.dataset.tool);
  });
  el.addEventListener(
    'click',
    e => {
      if (lpDone) {
        lpDone = false;
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    },
    true,
  );
  el.addEventListener('pointerdown', e => {
    const b = e.target.closest('.ptool');
    lpDone = false;
    if (!b || e.pointerType === 'mouse') return;
    lp = setTimeout(() => {
      lp = null;
      lpDone = true;
      paletteFav(b.dataset.tool);
    }, 500);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(t =>
    el.addEventListener(t, () => {
      if (lp) {
        clearTimeout(lp);
        lp = null;
      }
    }),
  );
}
buildPalette();
// the names of the keys: ⌘ and ⇧ on Apple's keyboards, Ctrl and Shift on the others
try {
  if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) $('#cmdKey').textContent = '⌘K';
  else {
    document.querySelectorAll('#keyHelp kbd').forEach(k => {
      k.textContent = { '⌘': 'Ctrl', '⇧': 'Shift' }[k.textContent] || k.textContent;
    });
    ['#undoBtn', '#redoBtn'].forEach(q => {
      const b = $(q);
      b.title = b.title.replace('⌘⇧', 'Ctrl+Shift+').replace('⌘', 'Ctrl+');
    });
  }
} catch (e) {}
$('#cmdInput').addEventListener('input', cmdRender);
$('#cmdList').addEventListener('click', e => {
  const r = e.target.closest('.cmdrow');
  if (r && cmdShown[+r.dataset.i]) cmdRun(cmdShown[+r.dataset.i]);
});
$('#cmdList').addEventListener('pointerdown', e => e.preventDefault()); // keep typing in the input
$('#cmdList').addEventListener('mousemove', e => {
  const r = e.target.closest('.cmdrow');
  if (r && +r.dataset.i !== cmdI) cmdPick(+r.dataset.i);
});
$('#cmdk').addEventListener('pointerdown', e => {
  if (e.target === $('#cmdk')) cmdClose();
});
$('#cmdBtn').addEventListener('click', () => cmdOpen());
$('#cmdX').addEventListener('click', () => cmdClose());
$('#appSearch').addEventListener('click', () => {
  appMenu(false);
  cmdOpen();
  cmdPrev = document.querySelector('.ax-host[data-for="appMenuBtn"] button') || $('#appMenuBtn');
});
addEventListener(
  'keydown',
  e => {
    const k = e.key;
    if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && (k === 'k' || k === 'K' || e.code === 'KeyK')) {
      if (!cmdOk()) return;
      e.preventDefault();
      e.stopPropagation();
      if ($('#cmdk').hidden) cmdOpen();
      else cmdClose();
      return;
    }
    if ($('#cmdk').hidden) return;
    e.stopPropagation(); // the app's shortcuts never see keys typed here
    if (e.isComposing || e.keyCode === 229) return; // Korean input still being composed
    if (k === 'Escape') {
      e.preventDefault();
      cmdClose();
    } else if (k === 'ArrowDown' || k === 'ArrowUp') {
      e.preventDefault();
      cmdPick(cmdI + (k === 'ArrowDown' ? 1 : -1));
    } else if (k === 'Enter') {
      e.preventDefault();
      const it = cmdShown[cmdI];
      if (it) cmdRun(it);
    } else if (k === 'Tab' || k === 'F6' || ((e.metaKey || e.ctrlKey) && (k === 'd' || k === 'D'))) e.preventDefault();
  },
  true,
);
$('#tlDurM').onclick = () => $('#durM').click();
$('#tlDurP').onclick = () => $('#durP').click();
$('#tlNote').addEventListener('input', e => {
  cur().note = e.target.value;
  save();
});
// timeline height: drag the top edge (96–360 px), kept on the device
{
  const app = $('#app'),
    clampH = h => Math.max(96, Math.min(360, Math.round(innerHeight * 0.45), Math.round(h)));
  try {
    const v = +localStorage.getItem('previo.tlh');
    if (v) app.style.setProperty('--tlh', clampH(v) + 'px');
  } catch (e) {}
  let drag = null;
  const el = $('#tlResize'),
    setH = h => {
      app.style.setProperty('--tlh', clampH(h) + 'px');
      wsz = null;
      vsz = null;
    };
  el.addEventListener('pointerdown', e => {
    drag = { y: e.clientY, h: $('.shots').getBoundingClientRect().height };
    el.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  el.addEventListener('pointermove', e => {
    if (drag) setH(drag.h + drag.y - e.clientY);
  });
  el.addEventListener('pointerup', () => {
    if (!drag) return;
    drag = null;
    if (!app.style.getPropertyValue('--tlh')) return;
    try {
      localStorage.setItem('previo.tlh', parseInt(getComputedStyle(app).getPropertyValue('--tlh')));
    } catch (e) {}
    renderAll();
  });
  el.addEventListener('keydown', e => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    setH($('.shots').getBoundingClientRect().height + (e.key === 'ArrowUp' ? 16 : -16));
    try {
      localStorage.setItem('previo.tlh', parseInt(getComputedStyle(app).getPropertyValue('--tlh')));
    } catch (er) {}
    renderAll();
  });
}
document.querySelectorAll('#vpLay button').forEach(b => b.addEventListener('click', () => setVp(b.dataset.vp)));
// F6 / Shift+F6 move between the areas (header, stage, panel, shot strip), as in desktop apps (user decision)
document.addEventListener('keydown', e => {
  if (e.key !== 'F6') return;
  e.preventDefault();
  const zones = ['.bar', '#stage', '#drawer', '.shots']
    .map(q => $(q))
    .filter(z => z && !z.hidden && z.offsetParent !== null);
  const i = zones.findIndex(z => z.contains(document.activeElement)),
    z = zones[(i + (e.shiftKey ? -1 : 1) + zones.length) % zones.length];
  if (!z) return;
  const f = [...z.querySelectorAll('button, [tabindex="0"], input, select, textarea')].find(
    x => !x.disabled && !x.classList.contains('ax-legacy') && x.offsetParent !== null,
  );
  if (f) f.focus();
  else {
    z.tabIndex = -1;
    z.focus();
  }
});
// passive panes take input themselves (see vpActivate); the view menu and the camera pane's press mark the pane
['#world2wrap', '#world3wrap'].forEach(sel => {
  const w = $(sel);
  w.addEventListener(
    'pointerdown',
    e => {
      const i = VP.panes.findIndex(q => q.el === w);
      if (i < 0 || ptrs.size > 0) return;
      e.preventDefault();
      e.stopPropagation();
      vpActivate(i, e);
    },
    true,
  );
  w.addEventListener(
    'wheel',
    e => {
      const i = VP.panes.findIndex(q => q.el === w);
      if (i < 0) return;
      e.preventDefault();
      e.stopPropagation();
      vpActivate(i, e);
    },
    { capture: true, passive: false },
  );
});
$('#vf').addEventListener(
  'pointerdown',
  () => {
    const c = vpCamPane();
    if (multi() && c >= 0 && VP.hot !== c) {
      VP.hot = c;
      vpLayout();
    }
  },
  true,
);
$('#worldwrap').addEventListener(
  'pointerdown',
  () => {
    if (multi() && VP.hot !== VP.act) {
      VP.hot = VP.act;
      vpLayout();
    }
  },
  true,
);
document.querySelectorAll('.vpframe').forEach((f, i) => {
  const h = f.querySelector('.vphead');
  h.addEventListener('click', e => {
    if (e.target.closest('[data-vview]')) return; // the pane's name, not a switch: the three views are fixed
    if (e.target.closest('.vpmax')) return vpMax(i);
    const vs = e.target.closest('[data-vshow]');
    if (vs) {
      e.stopPropagation();
      guideMenu($('#guideMenu').hidden, vs);
      return;
    }
  });
  h.addEventListener('dblclick', e => {
    if (!e.target.closest('button')) vpMax(i);
  });
});
wcv.addEventListener('pointerdown', () => {
  vpEmptyDown = !!wDrag && (wDrag.t === 'orbit' || wDrag.t === 'pan');
});
wcv.addEventListener('dblclick', () => {
  if (multi() && vpEmptyDown && !PLAN.on) vpMax(VP.act);
});
// splitters between the panes: drag (or arrow keys) within 0.3–0.8 across and 0.2–0.8 down, kept on the device
document.querySelectorAll('.vpsplit').forEach(sp => {
  const ax = sp.dataset.axis;
  let on = false,
    raf = 0;
  const set = v => {
    VP.split[ax] = +(ax === 'x' ? vpClamp(v, 0.3, 0.8, 0.45) : vpClamp(v, 0.2, 0.8, 0.5)).toFixed(3);
    if (!raf)
      raf = requestAnimationFrame(() => {
        raf = 0;
        vpLayout();
        wsz = null;
        vsz = null;
        renderAll();
      });
  };
  sp.addEventListener('pointerdown', e => {
    on = true;
    sp.classList.add('on');
    sp.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  sp.addEventListener('pointermove', e => {
    if (!on) return;
    const r = $('#stage').getBoundingClientRect();
    set(
      ax === 'x'
        ? (e.clientX - r.left - VP_GAP / 2) / (r.width - VP_GAP)
        : (e.clientY - r.top - VP_GAP / 2) / (r.height - VP_GAP),
    );
  });
  const end = () => {
    if (!on) return;
    on = false;
    sp.classList.remove('on');
    vpSave();
  };
  sp.addEventListener('pointerup', end);
  sp.addEventListener('pointercancel', end);
  sp.addEventListener('keydown', e => {
    const d = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
    if (!d) return;
    e.preventDefault();
    set(VP.split[ax] + d * 0.02);
    vpSave();
  });
});
lampInit();
addEventListener('resize', applyVp);
applyVp();
// the stage also changes size without a window resize (timeline height, inspector, palette width): lay the panes out again
if (window.ResizeObserver) {
  let vpRo = 0;
  new ResizeObserver(() => {
    if (!multi() || vpRo) return;
    vpRo = requestAnimationFrame(() => {
      vpRo = 0;
      vpLayout();
      wsz = null;
      vsz = null;
      renderAll();
    });
  }).observe($('#stage'));
}
new ResizeObserver(() => {
  clearTimeout(rz);
  rz = setTimeout(() => {
    vsz = null;
    wsz = null;
    renderAll();
    if (view === 'board' && $('#boardView').clientWidth !== boardW) buildBoard();
  }, 60);
}).observe($('#stage'));
document.addEventListener(
  'click',
  e => {
    const b = e.target.closest && e.target.closest('[id]');
    if (b) tutHits.add(b.id);
  },
  true,
);
addEventListener('pointerdown', () => skyHold(true), true);
for (const t of ['pointerup', 'pointercancel', 'blur']) addEventListener(t, () => skyHold(false), true); // a light map that takes long waits until the drag is over (sky.js)
addEventListener('pointerdown', e => tutHeld.add(e.pointerId), true);
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, e => tutHeld.delete(e.pointerId), true);
// the scene it is done in: a plain room with a window and one light, so the monitor shows a lit picture from the first moment
const TUT_SET = {
  k: 'tut',
  name: '튜토리얼 씬',
  room: [12, 2.6, 'white'],
  tod: 'afternoon',
  ie: 'INT',
  props: [
    pP('flatwin', 0, 3.1, 180),
    pP('rug', 0, 0.8),
    pP('armchair', -1.7, 2.3, 140),
    pP('floorlamp', 1.7, 2.7),
    pP('plant', -2.7, 2.7),
  ],
  lights: [pL('bulb', 1.7, 1.45, 2.7, { dim: 1 }), pKEY(-1.8, -1.0)],
  shot: { size: 'FS', ff: 35, A: { x: 0, z: 0.8, face: 180 } },
};
try {
  lessonDone = new Set(JSON.parse(localStorage.getItem('previo.lessons') || '[]'));
  tutPause = JSON.parse(localStorage.getItem('previo.tutpause') || 'null');
} catch (e) {}
if (['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9'].every(k => lessonDone.has(k)))
  ['s1', 's2', 's3', 's4', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6'].forEach(k => lessonDone.add(k));
$('#coachEnd').onclick = () => {
  const half = lessonCur && tourI >= 0 && tourI < TOUR.length;
  tutStop();
  if (half) toast('메뉴의 튜토리얼에서 이어 할 수 있어요');
};
$('#coachSkip').onclick = () => {
  if (tourI >= 0) tour(tourI + 1);
};
$('#questBtn').onclick = e => {
  e.stopPropagation();
  questCard($('#questCard').hidden);
};
$('#questClose').onclick = () => questCard(false);
$('#questCard').addEventListener('click', e => {
  if (e.target.id === 'questCard') questCard(false);
});
$('#questGo').onclick = () => {
  questCard(false);
  startCourse(lessons().every(l => lessonDone.has(l.id)));
};
$('#tutRestart').onclick = () => {
  questCard(false);
  startCourse(true);
};
$('#questList').addEventListener('click', e => {
  const b = e.target.closest('[data-q]');
  if (!b) return;
  questCard(false);
  startLesson(b.dataset.q);
});
syncQuests();
$('#addBtn').onclick = addShot;
$('#seqBtn').onclick = () => playSeq();
$('#animStop').onclick = () => stopSeq();
$('#uiModeBtn').onclick = () => {
  xMenu(false);
  setUiMode(isPro() ? 'simple' : 'pro');
};
syncUiMode();
$('#tourBtn').onclick = () => {
  xMenu(false);
  questCard(true);
};

/* ---------- storage: IndexedDB (key 'index' + 'p.<id>'), copied once from localStorage; localStorage stays as the fallback and is never deleted ---------- */
const store = (() => {
  let db = null,
    idx = [],
    failed = false;
  const openDb = () =>
    new Promise(res => {
      if (!window.indexedDB) return res(null);
      let rq;
      try {
        rq = indexedDB.open('frameconti', 1);
      } catch (e) {
        return res(null);
      }
      rq.onupgradeneeded = () => rq.result.createObjectStore('kv');
      rq.onsuccess = () => res(rq.result);
      rq.onerror = () => res(null);
      rq.onblocked = () => res(null);
    });
  const tx = (mode, fn) =>
    new Promise((res, rej) => {
      let t;
      try {
        t = db.transaction('kv', mode);
      } catch (e) {
        return rej(e);
      }
      const r = fn(t.objectStore('kv'), t);
      t.oncomplete = () => res(r && r.result);
      t.onerror = () => rej(t.error);
      t.onabort = () => rej(t.error || new Error('abort'));
    });
  return {
    async init() {
      db = await openDb();
      if (db) {
        try {
          idx = await tx('readonly', s => s.get('index'));
        } catch (e) {
          db = null;
        }
      }
      if (!db) {
        idx = lsGet(IDX) || [];
        return;
      }
      if (!idx) idx = [];
      // every scene kept in localStorage (older versions, or saved while IndexedDB was unavailable) is copied in once if it is not
      // listed yet; the localStorage copies stay where they are as a backup. Work begun meanwhile may be saved between these steps: what
      // stands in the database by then is newer and stays, and its row is not listed twice
      const more = [];
      try {
        for (const p of lsGet(IDX) || []) {
          if (idx.some(q => q.id === p.id)) continue;
          const st = lsGet(PK(p.id));
          if (!st) continue;
          await tx('readwrite', s => {
            const q = s.get('p.' + p.id);
            q.onsuccess = () => {
              if (!q.result) s.put(st, 'p.' + p.id);
            };
          });
          more.push(p);
        }
        if (more.length || !(await tx('readonly', s => s.get('index'))))
          await tx('readwrite', s => {
            const q = s.get('index');
            q.onsuccess = () => {
              const l = q.result || [];
              for (const p of more) if (!l.some(q => q.id === p.id)) l.push(p);
              s.put((idx = l), 'index');
            };
          });
      } catch (e) {} // a failed copy leaves the scene in localStorage for next time
    },
    list: () => idx.filter((p, i) => idx.findIndex(q => q.id === p.id) === i).sort((a, b) => b.updated - a.updated),
    has: id => idx.some(p => p.id === id),
    // another tab may have changed the list since this one read it: it is read anew here, with every scene that is read, and inside every write
    async fresh() {
      idx = (db ? await tx('readonly', s => s.get('index')) : lsGet(IDX)) || idx;
    },
    at: id => (idx.find(p => p.id === id) || { updated: 0 }).updated,
    async get(id) {
      if (!db) {
        idx = lsGet(IDX) || idx;
        return lsGet(PK(id));
      }
      let r;
      idx =
        (await tx('readonly', s => {
          r = s.get('p.' + id);
          return s.get('index');
        })) || idx;
      return r.result;
    },
    // seen: the saves of this scene that the tab has read or made. If the last one is not among them another tab has saved since, and nothing is written (the error is `late`)
    async put(id, st, row, seen) {
      let late = false;
      const into = l => {
        const i = l.findIndex(p => p.id === id);
        if (i >= 0 && seen && !seen.has(l[i].updated)) late = true;
        else if (i < 0) l.push(row);
        else l[i] = row;
        return l;
      };
      const was = idx;
      idx = into(idx.slice());
      if (late) {
        idx = was;
        late = false;
      }
      try {
        if (db)
          await tx('readwrite', (s, t) => {
            s.put(st, 'p.' + id);
            const q = s.get('index');
            q.onsuccess = () => {
              idx = into(q.result || idx);
              if (late) t.abort();
              else s.put(idx, 'index');
            };
          });
        else {
          idx = into(lsGet(IDX) || idx);
          if (!late && (!lsSet(PK(id), st) || !lsSet(IDX, idx))) throw new Error('quota');
        }
      } catch (e) {
        if (!late) throw e;
      }
      if (late) throw Object.assign(new Error('late'), { late });
      failed = false;
      tabTell();
    },
    // the page is closing and cannot wait for an answer: written as this tab, the one that was just worked in, knows it
    last(id, st, row) {
      const i = idx.findIndex(p => p.id === id);
      if (i < 0) idx.push(row);
      else idx[i] = row;
      if (!db) {
        lsSet(PK(id), st);
        lsSet(IDX, idx);
        return;
      }
      const t = db.transaction('kv', 'readwrite'),
        s = t.objectStore('kv');
      s.put(st, 'p.' + id);
      s.put(idx, 'index');
      if (t.commit) t.commit();
    },
    async del(id) {
      idx = idx.filter(p => p.id !== id);
      if (db)
        await tx('readwrite', s => {
          s.delete('p.' + id);
          const q = s.get('index');
          q.onsuccess = () => {
            idx = (q.result || idx).filter(p => p.id !== id);
            s.put(idx, 'index');
          };
        });
      // the localStorage backup goes too, or init would copy the scene back in
      try {
        localStorage.removeItem(PK(id));
      } catch (e) {}
      const li = lsGet(IDX);
      if (!db || (li && li.some(p => p.id === id)))
        lsSet(
          IDX,
          (li || []).filter(p => p.id !== id),
        );
      tabTell();
    },
    fail(e) {
      if (failed) return;
      failed = true;
      const q = e && (e.name === 'QuotaExceededError' || /quota/i.test(e.message || ''));
      toast(q ? '저장 공간이 부족해 저장하지 못했어요' : '저장하지 못했어요', {
        action: exportFile,
        label: '파일로 저장',
        ms: 12000,
      });
    },
    backend: () => (db ? 'IndexedDB' : 'localStorage'),
  };
})();
try {
  tabLine = new BroadcastChannel('previo');
  tabLine.onmessage = () => {
    clearTimeout(tabT);
    tabT = setTimeout(tabRead, 60);
  };
} catch (e) {}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) saveNow();
  else tabRead();
});
addEventListener('pagehide', () => saveNow(true));
{
  const d = new Date(document.lastModified);
  if (!isNaN(d)) {
    const z = n => String(n).padStart(2, '0'),
      v = `버전 ${d.getFullYear()}.${z(d.getMonth() + 1)}.${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}`;
    appVer = v.replace(/^버전 /, '');
    document.querySelectorAll('.ver, .hm-ver').forEach(e => {
      e.textContent = v;
    });
  }
}
const SET_PRESETS = [
  {
    k: 'living',
    name: '거실',
    desc: '소파 · 창가 · 스탠드',
    room: [12, 2.6, 'beige'],
    tod: 'afternoon',
    ie: 'INT',
    props: [
      pP('sofa', 0, 2.6, 180),
      pP('rug', 0, 1.4),
      pP('coffee', 0, 1.5),
      pP('tv', -2.85, 0.6, 90),
      pP('armchair', 2.0, 1.4, 230),
      pP('floorlamp', -1.4, 2.8),
      pP('plant', 2.7, 2.7),
      pP('shelf', 2.95, -0.4, 270),
      pP('flatwin', 0, 3.1, 180, { fin: 'beige' }),
    ],
    lights: [pL('bulb', -1.4, 1.45, 2.8, { dim: 1 }), pKEY(-1.6, -1.2)],
    shot: { size: 'FS', ff: 24, A: { x: 0.4, z: 0.6, face: 180 } },
  },
  {
    k: 'bedroom',
    name: '침실',
    desc: '침대 · 협탁 · 옷장',
    room: [8, 2.5, 'white'],
    tod: 'morning',
    ie: 'INT',
    props: [
      pP('bed', 0, 1.42, 180),
      pP('nightstand', -1.15, 2.3, 180),
      pP('nightstand', 1.15, 2.3, 180),
      pP('wardrobe', -2.25, -0.4, 90),
      pP('dresser', 2.3, 0.2, 270),
      pP('rug', 0, -0.3),
      pP('flatwin', 2.5, 1.2, 270),
    ],
    lights: [pL('bulb40', -1.15, 0.85, 2.3, { dim: 1 }), pKEY(-1.4, -1.6, { dim: 0.17 })],
    shot: { size: 'MLS', ff: 24, A: { x: 0.5, z: -0.05, face: 200 } },
  },
  {
    k: 'kitchen',
    name: '주방 · 식탁',
    desc: '싱크대 · 냉장고 · 식탁',
    room: [10, 2.5, 'white'],
    tod: 'noon',
    ie: 'INT',
    props: [
      pP('kitchen', -0.4, 2.55, 180),
      pP('fridge', 1.75, 2.5, 180),
      pP('table', 0, 0.5),
      pP('chair', -0.8, 0.5, 90),
      pP('chair', 0.8, 0.5, 270),
      pP('chair', 0, 1.15, 180),
      pP('plant', -2.5, -2.4),
      pP('flatwin', -2.85, 0.6, 90),
    ],
    lights: [pTOP(0, 0.5, { fx: 'china', mod: undefined, dim: 0.57, y: 2.0 })],
    shot: { size: 'FS', ff: 18, A: { x: 0, z: -0.25, face: 180 } },
  },
  {
    k: 'cafe',
    name: '카페',
    desc: '카운터 · 테이블 · 창가 자리',
    room: [15, 3.0, 'beige'],
    tod: 'afternoon',
    ie: 'INT',
    B: { on: true, x: -1.62, z: 0.6, face: 270, pose: 'sit' },
    props: [
      pP('counter', 0, 2.95, 180),
      pP('stool', -0.6, 2.35),
      pP('stool', 0.6, 2.35),
      pP('cafe', -2.2, 0.6),
      pP('chair', -2.75, 0.6, 90),
      pP('chair', -1.65, 0.6, 270),
      pP('cafe', 2.2, -1.4),
      pP('chair', 1.65, -1.4, 90),
      pP('chair', 2.75, -1.4, 270),
      pP('plant', -3.1, 3.0),
      pP('plant', 3.1, 3.0),
      pP('flatwin', -3.45, -1.0, 90),
      pP('flatwin', -3.45, 1.4, 90),
    ],
    lights: [pL('bulb', -1.2, 2.4, 2.2, { dim: 1 }), pL('bulb', 1.2, 2.4, 2.2, { dim: 1 }), pKEY(-0.7, -1.7)],
    shot: { size: 'MS', ff: 35, aim: 'AB', az: 165, A: { x: -2.78, z: 0.6, face: 90, pose: 'sit' } },
  },
  {
    k: 'store',
    name: '편의점',
    desc: '진열대 · 음료 냉장고 · 계산대',
    room: [12, 2.7, 'white'],
    floor: 'tile',
    tod: 'night',
    ie: 'INT',
    props: [
      pP('storeshelf', -1.4, 1.0),
      pP('storeshelf', 1.4, 1.0),
      pP('storeshelf', -1.4, -0.7),
      pP('storeshelf', 1.4, -0.7),
      pP('cooler', -1.3, 2.75, 180),
      pP('cooler', 0, 2.75, 180),
      pP('cooler', 1.3, 2.75, 180),
      pP('register', 2.3, -2.4, 270),
    ],
    lights: [pTOP(-1.2, 0.2), pTOP(1.2, 0.2), pTOP(0, -2.0)],
    shot: { size: 'FS', ff: 24, A: { x: 0, z: 0.2, face: 180 } },
  },
  {
    k: 'office',
    name: '사무실',
    desc: '책상 4개 · 파티션 · 화이트보드',
    room: [15, 2.7, 'gray'],
    tod: 'afternoon',
    ie: 'INT',
    props: [
      pP('desk', -1.6, 1.3, 180),
      pP('desk', 1.6, 1.3, 180),
      pP('desk', -1.6, -0.9, 180),
      pP('desk', 1.6, -0.9, 180),
      pP('officechair', -1.6, 1.9, 180),
      pP('officechair', 1.6, 1.9, 180),
      pP('officechair', -1.6, -0.3, 180),
      pP('officechair', 1.6, -0.3, 180),
      pP('cubicle', -1.6, 0.55),
      pP('cubicle', 1.6, 0.55),
      pP('whiteboard', 0, 3.1, 180),
      pP('filing', 3.2, 2.9, 270),
      pP('printer', -3.1, 2.8, 90),
      pP('watercooler', 3.25, -1.5, 270),
      pP('plant', -3.1, -3.0),
      pP('flatwin', 3.45, 0.8, 270),
    ],
    lights: [pTOP(-1.6, 0.2), pTOP(1.6, 0.2)],
    shot: { size: 'MLS', ff: 24, A: { x: 0, z: 1.6, face: 180 } },
  },
  {
    k: 'classroom',
    name: '교실',
    desc: '책상 9개 · 칠판 · 교탁',
    room: [20, 3.0, 'beige'],
    tod: 'morning',
    ie: 'INT',
    props: [
      ...[-1.6, 0, 1.6].flatMap(x =>
        [1.3, 0.1, -1.1].flatMap(z => [pP('schooldesk', x, z), pP('schoolchair', x, z - 0.45)]),
      ),
      pP('whiteboard', 0, 3.75, 180),
      pP('podium', 1.6, 3.0, 180),
      pP('locker', -3.75, 2.4, 90),
      pP('flatwin', 4.0, 1.2, 270),
      pP('flatwin', 4.0, -1.4, 270),
    ],
    lights: [pTOP(-1.5, 1.0), pTOP(1.5, 1.0)],
    shot: { size: 'WS', ff: 24, A: { x: 0, z: 2.9, face: 180 } },
  },
  {
    k: 'hospital',
    name: '병실',
    desc: '병원 침대 · 링거대 · 커튼',
    room: [8, 2.6, 'white'],
    floor: 'tile',
    tod: 'afternoon',
    ie: 'INT',
    props: [
      pP('hospitalbed', 0.3, 1.4, 180),
      pP('ivstand', 1.15, 2.1),
      pP('chair', -0.8, 0.9, 90),
      pP('curtain', -1.75, 1.2, 90),
      pP('flatwin', 2.5, 0.4, 270),
    ],
    lights: [pTOP(0.3, 1.2, { dim: 0.14 }), pKEY(-1.3, -1.3, { dim: 0.12 })],
    shot: { size: 'MLS', ff: 28, A: { x: -0.55, z: 0.25, face: 160 } },
  },
  {
    k: 'bathroom',
    name: '욕실',
    desc: '욕조 · 세면대 · 샤워부스',
    room: [5, 2.4, 'white'],
    floor: 'tile',
    tod: 'night',
    ie: 'INT',
    props: [
      pP('bathtub', 0.75, 1.6, 180),
      pP('toilet', -1.4, 1.65, 180),
      pP('sink', -1.75, 0.1, 90),
      pP('showerbooth', 1.5, -1.4),
    ],
    lights: [pTOP(-0.45, 0.7, { dim: 0.25 })],
    shot: { size: 'MLS', ff: 18, A: { x: 0, z: 0.2, face: 180 } },
  },
  {
    k: 'interrogation',
    name: '취조실',
    desc: '테이블 · 의자 2개 · 매직미러',
    room: [6, 2.6, 'dark'],
    tod: 'night',
    ie: 'INT',
    B: { on: true, x: 0, z: -0.45, face: 0, pose: 'sit' },
    props: [
      pP('table', 0, 0.3, 90),
      pP('chair', 0, 1.05, 180),
      pP('chair', 0, -0.45),
      pP('flatwin', -2.2, 0.3, 90, { fin: 'dark' }),
      pP('filing', 2.0, 1.9, 270),
    ],
    lights: [pL('bulb100', 0, 1.95, 0.3, { dim: 1 })],
    shot: { size: 'MS', ff: 24, aim: 'AB', az: 90, A: { x: 0, z: 1.05, face: 180, pose: 'sit' } },
  },
  {
    k: 'street',
    name: '밤거리',
    desc: '가로등 · 버스 정류장 · 횡단보도',
    tod: 'night',
    ie: 'EXT',
    bg: 'street',
    props: [
      pP('busstop', 0.4, 4.0, 180),
      pP('lamp', -2.7, 0.8, 90),
      pP('lamp', 3.6, -1.0, 270),
      pP('crosswalk', 0, -3.6, 90),
      pP('car', 4.6, 1.8),
      pP('trafficlight', -3.0, -3.0),
      pP('bin', 2.3, 3.6),
      pP('hydrant', -1.9, 3.0),
      pP('bollard', -1.6, -2.0),
      pP('bollard', 1.6, -2.0),
      pP('streetsign', 3.0, 3.8, 180),
    ],
    lights: [
      pL('street50', -2.1, 3.9, 0.8, { dim: 1, K: 3000, pan: 0, tilt: -89 }),
      pL('street50', 3.0, 3.9, -1.0, { dim: 1, K: 3000, pan: 0, tilt: -89 }),
    ],
    shot: { size: 'FS', ff: 35, A: { x: -0.4, z: 1.7, face: 190 } },
  },
  {
    k: 'park',
    name: '공원',
    desc: '나무 · 벤치 · 분수대',
    tod: 'afternoon',
    ie: 'EXT',
    bg: 'field',
    props: [
      pP('floor', 0, 1.0, 0, { sx: 14, sd: 2.6, mat: 'concrete' }),
      pP('tree', -4.4, 5.6),
      pP('pine', 5.2, 6.4),
      pP('tree', 1.8, 8.5),
      pP('bench', 0, 2.75, 180),
      pP('fountain', -3.4, 4.6),
      pP('bush', 2.9, 3.2),
      pP('flowerbed', -1.6, 3.4),
      pP('lamp', 1.6, 2.9, 180),
      pP('picnic', 4.6, -2.0),
      pP('bin', -1.35, 2.7),
    ],
    lights: [],
    shot: { size: 'FS', ff: 35, A: { x: 0.2, z: 1.4, face: 180 } },
  },
  {
    k: 'playground',
    name: '놀이터',
    desc: '미끄럼틀 · 그네 · 벤치',
    tod: 'afternoon',
    ie: 'EXT',
    bg: 'field',
    props: [
      pP('floor', 0, 3.4, 0, { sx: 11, sd: 7, mat: 'sand' }),
      pP('slide', -2.3, 4.2, 200),
      pP('swing', 2.4, 4.8, 180),
      pP('bench', 3.6, -1.8, 270),
      pP('tree', -5.6, 8.4),
      pP('tree', 4.8, 9.0),
      pP('bush', -4.9, 6.0),
      pP('fence', -4.8, 7.2),
      pP('fence', -2.4, 7.2),
      pP('fence', 0, 7.2),
      pP('fence', 2.4, 7.2),
      pP('fence', 4.8, 7.2),
    ],
    lights: [],
    shot: { size: 'FS', ff: 28, A: { x: 0, z: 1.6, face: 180 } },
  },
  {
    k: 'camping',
    name: '캠핑장',
    desc: '텐트 · 모닥불 · 캠핑 의자',
    tod: 'golden',
    ie: 'EXT',
    bg: 'forest',
    props: [
      pP('tent', 1.9, 2.6, 200),
      pP('campfire', 0, 0.6),
      pP('campchair', -1.35, 1.3, 130),
      pP('campchair', 1.35, 1.1, 235),
      pP('log', -1.7, -0.3, 60),
      pP('pine', -3.6, 3.9),
      pP('pine', 4.2, 1.4),
      pP('pine', -4.4, -1.4),
      pP('rock', 2.7, 0.3),
    ],
    lights: [pL('bulb150', 0, 0.45, 0.6, { dim: 1, gel: 'orange' })],
    shot: { size: 'FS', ff: 35, A: { x: 0, z: 1.9, face: 180 } },
  },
  {
    k: 'rooftop',
    name: '옥상',
    desc: '난간 · 물탱크 · 실외기',
    tod: 'golden',
    ie: 'EXT',
    bg: 'city',
    props: [
      pP('floor', 0, 0, 0, { sx: 13, sd: 11, mat: 'concrete' }),
      pP('wall', 0, 5.5, 0, { sx: 13, sh: 1.15, sd: 0.2 }),
      pP('wall', 0, -5.5, 0, { sx: 13, sh: 1.15, sd: 0.2 }),
      pP('wall', -6.5, 0, 90, { sx: 11, sh: 1.15, sd: 0.2 }),
      pP('wall', 6.5, 0, 90, { sx: 11, sh: 1.15, sd: 0.2 }),
      pP('watertank', -2.7, 4.2),
      pP('acunit', 2.3, 4.7, 180),
      pP('acunit', 3.4, 4.7, 180),
      pP('acunit', 4.5, 4.7, 180),
      pP('antenna', -4.6, 4.6),
      pP('bench', 2.1, 2.6, 200),
      pP('plant', 1.0, 4.9),
    ],
    lights: [],
    shot: { size: 'FS', ff: 35, A: { x: 0, z: 2.0, face: 180 } },
  },
  {
    k: 'studio',
    name: '촬영 스튜디오',
    desc: '배경지 · 3점 조명 · 모니터 카트',
    tod: 'studio',
    ie: 'INT',
    bg: 'none',
    props: [
      pP('backdrop', 0, 1.8, 180),
      pP('cstand', -2.2, 1.0),
      pP('cstand', 2.4, 1.2),
      pP('apple', 0.4, 0.6),
      pP('director', -2.6, -2.4, 30),
      pP('monitorcart', 2.4, -2.4, 330),
    ],
    lights: [
      pKEY(-2.0, -1.4, { fx: 'cob300', mod: 'dome', dim: 0.4 }),
      pKEY(2.2, -1.2, { fx: 'panel1x1', role: 'fill', dim: 0.45 }),
      pKEY(1.9, 1.5, { fx: 'cob120', mod: 'refl', role: 'back', y: 2.5, dim: 0.4 }),
    ],
    shot: { size: 'FS', ff: 35, A: { x: 0, z: 0.3, face: 180 } },
  },
  {
    k: 'stage',
    name: '공연 무대',
    desc: '드럼 · 앰프 · 스피커 · 컬러 조명',
    tod: 'studio',
    dn: 'NIGHT',
    ie: 'INT',
    bg: 'none',
    props: [
      pP('drums', 0, 2.6, 180),
      pP('micstand', 0.5, -0.35, 200),
      pP('amp', 1.7, 1.4, 200),
      pP('speaker', -2.6, 0.6, 150),
      pP('speaker', 2.6, 0.6, 210),
      pP('synth', -1.8, 1.6, 160),
    ],
    lights: [
      pL('skypanel', -2.3, 2.9, 1.5, { mod: 'grid', track: 'A', dim: 0.4, cmode: 'rgb', hue: 300, sat: 90 }),
      pL('skypanel', 2.3, 2.9, 1.5, { mod: 'grid', track: 'A', dim: 0.4, cmode: 'rgb', hue: 200, sat: 90 }),
      pKEY(-2.2, -2.6, { fx: 'leko', mod: undefined, gobo: 'none', dim: 0.1, y: 3.0 }),
    ],
    shot: { size: 'MS', ff: 35, A: { x: 0, z: 0, face: 180 } },
  },
];
$('#undoBtn').onclick = undo;
$('#redoBtn').onclick = redo;
// any tap or field change that edited the scene becomes one step (after its handler has run)
document.addEventListener(
  'click',
  e => {
    if (!e.target.closest('#undoBtn,#redoBtn,#startScreen')) setTimeout(histCommit, 0);
  },
  true,
);
document.addEventListener('change', () => setTimeout(histCommit, 0), true);
$('#fileIn').addEventListener('change', e => {
  const f = e.target.files && e.target.files[0];
  e.target.value = '';
  if (f) importFile(f);
});
$('#expFileBtn').onclick = exportFile;
$('#shareFileBtn').onclick = shareFile;
$('#impFileBtn').onclick = $('#mcImport').onclick = () => $('#fileIn').click();
$('#shareLinkBtn').onclick = shareLink;
$('#saveSharedBtn').onclick = async () => {
  projId = newId();
  sharedView = false;
  await saveProject();
  setHash('#/p/' + projId);
  syncShared();
  toast(`"${state.title}"을 내 프로젝트로 저장했어요`);
};
addEventListener('hashchange', route);
{
  const pic = k => `<img src="props/sets/${k}.webp" alt="" loading="lazy" decoding="async">`,
    sets = SET_ORDER.map(k => SET_PRESETS.find(p => p.k === k))
      .concat(SET_PRESETS.filter(p => !SET_ORDER.includes(p.k)))
      .filter(Boolean);
  const card = (at, img, name, desc) => `<button class="hm-card" ${at} title="${desc}">${img}<b>${name}</b></button>`;
  const cells = sets
    .map(p => card(`data-set="${p.k}"`, pic(p.k), p.name, p.desc))
    .concat(
      Object.entries(TEMPLATES)
        .filter(([k]) => k !== 'blank')
        .map(([k, t]) => card(`data-tpl="${k}"`, pic(k), t.name, t.desc)),
    );
  cells.splice(
    1,
    0,
    card(
      'data-tpl="blank"',
      '<span class="hm-blank" aria-hidden="true"></span>',
      TEMPLATES.blank.name,
      TEMPLATES.blank.desc,
    ),
  );
  $('#mcSets').innerHTML = cells.join('');
}
$('#mcSets').addEventListener('click', e => {
  const b = e.target.closest('[data-set],[data-tpl]');
  if (b) opening(b, () => newProject(null, b.dataset.tpl || 'set:' + b.dataset.set));
});
for (const box of [$('#mcRecent'), $('#mcList')]) {
  box.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !mcRowMenu) return;
    e.stopPropagation();
    const id = mcRowMenu;
    mcRowMenu = null;
    mcRecent();
    const b = box.querySelector(`[data-pmenu="${id}"]`);
    if (b) b.focus();
  });
  box.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'),
      m = e.target.closest('[data-pmenu]'),
      d = e.target.closest('[data-pdel]');
    if (o) return opening(o, () => openProject(o.dataset.open));
    if (m) {
      const id = m.dataset.pmenu;
      mcRowMenu = mcRowMenu === id ? null : id;
      clearTimeout(mcRowDel);
      mcRowDel = 0;
      mcRecent();
      const f = box.querySelector(mcRowMenu ? '.hm-rmenu button' : `[data-pmenu="${id}"]`);
      if (f) f.focus();
      return;
    }
    if (d) {
      if (!mcRowDel) {
        mcRowDel = setTimeout(() => {
          mcRowDel = 0;
          mcRecent();
        }, 3000);
        mcRecent();
        const f = box.querySelector('.hm-rmenu button');
        if (f) f.focus();
        return;
      }
      const gone = d.dataset.pdel;
      clearTimeout(mcRowDel);
      mcRowDel = 0;
      mcRowMenu = null;
      store
        .del(gone)
        .catch(err => store.fail(err))
        .then(() => {
          if (projId === gone) projId = null;
          mcSync();
        });
    }
  });
}
$('#mcAll').onclick = $('#mcLoad').onclick = () => {
  mcRowMenu = null;
  mcRecent();
  mcShow('mcLoadP');
};
$('#mcMenuBtn').onclick = e => {
  e.stopPropagation();
  mcMenu($('#mcMenu').hidden);
};
document.addEventListener('click', e => {
  if (!$('#mcMenu').hidden && !e.target.closest('#mcMenu')) mcMenu(false);
});
$('#mcHelp').onclick = () => keyHelp(true);
$('#mcInfo').onclick = () => {
  mcMenu(false);
  infoOpen(true);
};
$('#infoBtn').onclick = () => {
  xMenu(false);
  infoOpen(true);
};
$('#infoClose').onclick = () => infoOpen(false);
$('#infoModal').addEventListener('click', e => {
  if (e.target.id === 'infoModal') infoOpen(false);
});
$('#mcResume').onclick = () => {
  const b = $('#mcResume'),
    id = b.dataset.id;
  if (id) opening(b, () => openProject(id));
  else mcShow('mcSetP');
};
$('#mcNew').onclick = () => mcShow('mcSetP');
// the tutorial from Home: a practice room (reused if it is still there), then the lesson list
$('#mcTut').onclick = e => opening(e.currentTarget, () => startCourse());
$('#mcImport2').onclick = () => $('#fileIn').click();
$('#mcBackup').onclick = exportBackup;
// first visit: one button starts (간편) and goes straight to choosing a place; 프로 is a quiet second way in
document.querySelectorAll('[data-uimode]').forEach(
  b =>
    (b.onclick = () => {
      setUiMode(b.dataset.uimode, true);
      mcSync();
      mcShow(projects().length ? 'mcMain' : 'mcSetP');
    }),
);
$('#mcModeBtn').onclick = () => {
  setUiMode(isPro() ? 'simple' : 'pro', true);
  mcSync();
};
document.querySelectorAll('#startScreen [data-back]').forEach(
  b =>
    (b.onclick = () => {
      mcSync();
      mcShow('mcMain');
    }),
);
$('#mcAsk').onclick = () => {
  mcMail();
  mcShow('mcAskP');
};
$('#mcSubj').addEventListener('input', mcMail);
$('#mcBody').addEventListener('input', mcMail);
$('#mcCopy').onclick = () => {
  const done = () => {
    $('#mcCopy').textContent = '복사했어요';
    setTimeout(() => ($('#mcCopy').textContent = '주소 복사'), 1600);
  };
  try {
    navigator.clipboard.writeText(ASK_TO).then(done, () => {
      $('#mcAddr').select && $('#mcAddr').select();
    });
  } catch (e) {}
};
$('#homeBtn').onclick = () => {
  if (sharedView)
    toast('공유받은 프로젝트는 저장하지 않으면 사라져요', {
      label: '저장',
      action: () => $('#saveSharedBtn').click(),
      ms: 5000,
    });
  else saveProject();
  openPane(null);
  showStart();
};
$('#autoExpBtn').onclick = () => autoExpose();
if (
  'serviceWorker' in navigator &&
  document.querySelector('link[rel="manifest"]') &&
  (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))
) {
  const hadSW = !!navigator.serviceWorker.controller;
  addEventListener('load', () =>
    navigator.serviceWorker
      .register('sw.js', { updateViaCache: 'none' })
      .then(r => {
        swReg = r;
        r.update().catch(() => {});
      })
      .catch(() => {}),
  );
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && swReg) swReg.update().catch(() => {});
  });
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadSW) {
      const c = navigator.serviceWorker.controller;
      if (!c) return; // first visit: what the page has loaded without the worker, and what was still on its way when it came, works without a network next time
      const t = performance.now() + 200,
        name = L => {
          const keep = [
            ...new Set(
              L.filter(x => x.startTime <= t)
                .map(x => x.name.split('#')[0])
                .filter(u => u.startsWith(location.origin)),
            ),
          ];
          if (keep.length) c.postMessage({ keep });
        };
      name(performance.getEntriesByType('resource'));
      try {
        new PerformanceObserver(l => name(l.getEntries())).observe({ type: 'resource', buffered: true });
      } catch (e) {}
      return;
    }
    if (!$('#startScreen').hidden) location.reload();
    else toast('새 버전이 도착했어요', { action: () => location.reload(), label: '새로고침', ms: 15000 });
  });
}
$('#updBtn').onclick = () => {
  xMenu(false);
  if (!swReg) {
    location.reload();
    return;
  }
  toast('최신 버전을 확인하는 중…');
  swReg
    .update()
    .then(() => {
      if (!swReg.installing && !swReg.waiting)
        toast(appVer ? `지금이 최신 버전이에요 · ${appVer}` : '지금이 최신 버전이에요');
    })
    .catch(() => toast('인터넷 연결을 확인해 주세요'));
};
readColors();
// three.js is an ES module, so it lands after this script has run: start on the canvas renderer and switch when it arrives
{
  let q = '';
  try {
    q = localStorage.getItem('previo.quality') || '';
  } catch (e) {}
  qualSet(q ? q === 'hi' : !small());
}
gl = initGL();
if (!gl)
  addEventListener(
    'three-ready',
    () => {
      gl = initGL();
      if (!gl) return;
      wsz = null;
      vsz = null;
      buildStrip();
      renderAll();
    },
    { once: true },
  );
if (!state.cast) state.cast = JSON.parse(JSON.stringify(CAST0));
if (!state.shots.length) {
  state.shots = firstShots();
  daylight(state.set, 'golden');
} // behind the start screen stands the scene a new project opens with, its sky and all: it is ready when it is asked for
state.shots.forEach(sh => {
  if (!sh.C) sh.C = { on: false, x: +(sh.A.x - 0.8).toFixed(2), z: +(sh.A.z + 0.4).toFixed(2), face: sh.A.face };
});
state.sel = clamp(state.sel | 0, 0, state.shots.length - 1);
buildTicks();
buildStrip();
wsz = sizeWorld();
fitViewer(true);
renderAll();
{
  const bootHash = location.hash; // showStart() clears the address, so keep the link we were opened with for route()
  showStart();
  store
    .init()
    .catch(() => {})
    .then(() => {
      const S = $('#startScreen');
      if (S.hidden || S.classList.contains('opening')) return; // whoever was quicker than the storage is at work already: nothing is opened over it
      if (bootHash) {
        setHash(bootHash);
        route();
      } else mcSync();
    });
} // the list alone: a page of the start screen that was chosen meanwhile stays
if (document.fonts)
  document.fonts.ready.then(() => {
    buildStrip();
    renderLate();
  });
/* ---------- 포커스 연습: a follow-focus game on the real optics (02b-focus.js) ----------
   A scene plays (people walking, stopping, two people trading lines); you turn a follow-focus wheel geared to the lens's focus ring.
   The ring runs from the infinity stop to the lens's close-focus stop over its rotation (RING model). Every frame the target's
   blur circle is computed from the lens, the stop, where focus sits and where the target's eyes are; it counts as sharp when it is
   within the acceptable circle for the chosen screen (1 arcmin to the viewer — Petrella et al. 2017). Short blur blips need more
   blur to be noticed than long ones (their Fig. 4), so each out-of-focus stretch is judged by its peak and length.
   Every attempt is generated afresh (distances, sides, speeds, timing), always outside the lens's close focus.
   The practice scene is not saved: the open project is put aside and restored on exit. */
let fpPart = (() => {
  try {
    const v = localStorage.getItem('previo.fppart');
    return FP_PARTS[v] ? v : 'body';
  } catch (e) {
    return 'body';
  }
})();
const fpBest = (() => {
  try {
    return JSON.parse(localStorage.getItem('previo.fpbest') || '{}');
  } catch (e) {
    return {};
  }
})();
let fpDiff = (() => {
  try {
    return localStorage.getItem('previo.fpdiff') || 'easy';
  } catch (e) {
    return 'easy';
  }
})();
// the lens the player chose for every shot, or null = each shot type's own lens
let fpLens = (() => {
  try {
    return JSON.parse(localStorage.getItem('previo.fplens') || 'null');
  } catch (e) {
    return null;
  }
})();
$('#fp').addEventListener('change', e => {
  const t = e.target;
  if (!fp) return;
  if (t.id === 'fpKit') {
    const k = KITS.find(x => x.id === t.value);
    fpLens = k ? { kit: k.id, f: kitF(50, k), N: maxT(k, kitF(50, k)) } : null;
  } else if (t.id === 'fpF' && fpLens) {
    const k = KITS.find(x => x.id === fpLens.kit);
    fpLens.f = +t.value;
    fpLens.N = Math.max(fpLens.N, maxT(k, fpLens.f));
  } else if (t.id === 'fpN' && fpLens) fpLens.N = +t.value;
  else return;
  fpStore('previo.fplens', fpLens ? fpLens : 'null');
  fpList();
});
{
  const w = $('#fpWheel');
  let g = null;
  // like a hand on a real focus knob: only movement ALONG the disc's rim turns it, by the arc it covers at the rim (arc ÷ rim radius),
  // so a finger near the centre or a stray sideways drag no longer spins the ring; the marks on the disc stay under the finger at the rim
  w.addEventListener('pointerdown', e => {
    e.preventDefault();
    try {
      w.setPointerCapture(e.pointerId);
    } catch (x) {}
    g = { x: e.clientX, y: e.clientY };
  });
  w.addEventListener('pointermove', e => {
    if (!g) return;
    const r = w.getBoundingClientRect(),
      cx = r.left + r.width / 2,
      cy = r.top + r.height / 2,
      R = Math.min(r.width, r.height) * 0.46;
    const rx = g.x - cx,
      ry = g.y - cy,
      rl = Math.hypot(rx, ry),
      mx = e.clientX - g.x,
      my = e.clientY - g.y;
    g.x = e.clientX;
    g.y = e.clientY;
    if (rl < R * 0.12 || !R) return; // too close to the hub to tell which way it turns
    const along = (rx * my - ry * mx) / rl; // px moved along the circle, clockwise positive
    // on a phone the drawn disc is far smaller than a real follow-focus disc (about 70 mm across): scale the turn so the finger travels about
    // as far as it would on the real one (1 CSS px ≈ 0.16 mm on phones — an estimate, screens differ)
    const k = e.pointerType === 'mouse' ? 1 : clamp((R * 0.16) / 35, 0.45, 1);
    fpTurn((-(along / R) / DEG) * k);
  }); // clockwise brings the farther marks to the index
  const up = () => {
    g = null;
  };
  w.addEventListener('pointerup', up);
  w.addEventListener('pointercancel', up);
}
$('#fp').addEventListener(
  'wheel',
  e => {
    if (!fp || !fp.lv || e.target.closest('#fpList,#fpRes')) return;
    e.preventDefault();
    fpTurn((e.deltaY > 0 ? 1 : -1) * Math.min(12, Math.abs(e.deltaY) * 0.08) * (e.shiftKey ? 0.25 : 1));
  },
  { passive: false },
);
document.addEventListener(
  'keydown',
  e => {
    if (!fp || pkFieldOpen()) return;
    const k = e.key;
    if (e.target.closest && e.target.closest('select')) return;
    e.stopImmediatePropagation();
    if (k === 'Escape') {
      if (fp.run || fpChal) {
        fpStop();
        fpChal = null;
        fpList();
      } else if (!$('#fpList').hidden || !fp.lv) fpClose();
      else fpList();
      return;
    }
    if (!fp.lv) return;
    const fine = e.shiftKey ? 0.25 : 1;
    if (k === 'ArrowUp' || k === 'ArrowRight' || k === 'w' || k === 'd') {
      e.preventDefault();
      fpTurn(3 * fine);
    } else if (k === 'ArrowDown' || k === 'ArrowLeft' || k === 's' || k === 'a') {
      e.preventDefault();
      fpTurn(-3 * fine);
    } else if (k === 'PageUp' || k === 'PageDown') {
      e.preventDefault();
      fpTurn(((k === 'PageUp' ? 1 : -1) * fp.lens.throw) / 10);
    } else if (k === 'Home' || k === 'End') {
      e.preventDefault();
      fpTurn((k === 'End' ? 1 : -1) * fp.lens.throw);
    } else if (k === ' ' || k === 'Enter') {
      e.preventDefault();
      if (!fp.run && !fpChal && $('#fpList').hidden) {
        if (!$('#fpRes').hidden) fpPick(fp.lv.id);
        fpStart();
      }
    }
  },
  true,
);
$('#fp').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || !fp) return;
  if (b.dataset.fpd) {
    fpDiff = b.dataset.fpd;
    fpStore('previo.fpdiff', fpDiff);
    fpList();
    return;
  }
  if (b.dataset.fpp) {
    fpPart = b.dataset.fpp;
    fpStore('previo.fppart', fpPart);
    fpList();
    return;
  }
  if (b.dataset.fpl) return fpPick(b.dataset.fpl);
  ({
    fpExit: fpClose,
    fpShoot: fpStart,
    fpReroll: () => fpPick(fp.lv.id),
    fpChalBtn: fpChalStart,
    fpChal2: fpChalStart,
    fpAgain: () => {
      fpPick(fp.lv.id);
      fpStart();
    },
    fpNext: () => fpPick(PICK(FP_LEVELS.filter(l => l !== fp.lv)).id),
    fpBack: fpList,
    fpLevels: fpList,
  })[b.id]?.();
});
addEventListener('resize', () => {
  if (fp && fp.lv) {
    vsz = null;
    fpDraw(true);
  }
});
$('#mcFocus').onclick = () => fpOpen();
$('#fpMenuBtn').onclick = () => {
  xMenu(false);
  fpOpen();
};
try {
  LIGHT_MEAS = JSON.parse(localStorage.getItem('previo.lightmeas') || '{}');
} catch (e) {}
addEventListener('popstate', () => engClose(true));
addEventListener('resize', () => {
  if (!$('#engModal').hidden) engFitLabels();
});
/* ---- events ---- */
$('#engModal').addEventListener('input', e => {
  const t = e.target,
    k = t.dataset && t.dataset.ek;
  if (!k || t.tagName === 'SELECT') return;
  const v = parseFloat(t.value);
  if (!isFinite(v)) return;
  eng[k] = v;
  if (k === 'E1' || k === 'd1') eng.src = 'user';
  if (k === 'beam') engFixRef();
  engOut();
});
$('#engModal').addEventListener('change', e => {
  const t = e.target,
    k = t.dataset && t.dataset.ek;
  if (!k || t.tagName !== 'SELECT') return;
  eng[k] = t.value;
  if (k === 'fx') {
    eng.beam = 0;
    engFixRef();
  }
  engRender();
});
$('#engModal').addEventListener('keydown', e => {
  const h = e.target.closest && e.target.closest('h4[data-fold]');
  if (h && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    h.click();
  }
});
$('#engModal').addEventListener('click', e => {
  const h = e.target.closest('h4[data-fold]');
  if (h) {
    const b = h.closest('.ebox'),
      open = b.classList.contains('shut');
    b.classList.toggle('shut', !open);
    h.setAttribute('aria-expanded', open);
    engFold[h.dataset.fold] = open;
    return;
  }
  if (e.target.id === 'engModal') return engClose();
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (b.id === 'engClose') return engClose();
  if (d.etab) {
    eng.tab = d.etab;
    engRender();
    $('#engBody').scrollTop = 0;
    return;
  }
  if (d.cmpf) {
    const f = +d.cmpf,
      i = eng.cmp.indexOf(f);
    if (i >= 0) {
      if (eng.cmp.length > 1) eng.cmp.splice(i, 1);
    } else {
      eng.cmp.push(f);
      if (eng.cmp.length > 3) eng.cmp.shift();
    }
    eng.cmp.sort((a, b) => a - b);
    return engOut();
  }
  const s = cur(),
    done = m => {
      toast(m, { label: '되돌리기', action: undo });
      engLoad();
      engRender();
    };
  ({
    applyCam: () => {
      const S = SENSORS.find(x => x.id === eng.camA);
      if (S) {
        setSel($('#camBrand'), S.b);
        setSel($('#sensorSel'), S.id);
      }
      engLoad();
      engRender();
    },
    applyF: () => {
      s.f = roundF(kitF(+eng.f));
      s.N = Math.max(s.N, maxT(KIT(), s.f));
      changed(true, true);
      done(`이 샷을 ${s.f}mm로 바꿨어요`);
    },
    applyAsp: () => {
      const a = ASPECTS.find(x => Math.abs(x.v - engAsp()) < 0.005);
      if (!a) return;
      state.aspect = a.k;
      vsz = null;
      changed(true, true);
      done(`화면비를 ${a.k}로 바꿨어요`);
    },
    applyPrep: () => {
      s.f = roundF(kitF(eng._prepF));
      s.N = Math.max(s.N, maxT(KIT(), s.f));
      changed(true, true);
      done(`이 샷을 ${s.f}mm로 바꿨어요`);
    },
    applyFocus: () => {
      s.f = roundF(kitF(+eng.f));
      s.N = Math.max(+eng.N, maxT(KIT(), s.f));
      s.focus = 'M';
      s.fd = +(+eng.fd).toFixed(2);
      changed(true, true);
      done(`${s.f}mm · ${stopTxt(s.N)} · 초점 ${s.fd}m로 맞췄어요`);
    },
    fromShot: () => {
      engLoad();
      engRender();
    },
    saveMeas: () => {
      LIGHT_MEAS[eng.fx] = { E: +eng.E1, d: +eng.d1 };
      try {
        localStorage.setItem('previo.lightmeas', JSON.stringify(LIGHT_MEAS));
      } catch (x) {}
      eng.src = 'meas';
      toast('이 조명의 측정값으로 저장했어요 (이 기기)');
      engRender();
    },
    clearMeas: () => {
      delete LIGHT_MEAS[eng.fx];
      try {
        localStorage.setItem('previo.lightmeas', JSON.stringify(LIGHT_MEAS));
      } catch (x) {}
      engFixRef();
      engRender();
    },
  })[d.eact]?.();
});
document.addEventListener(
  'keydown',
  e => {
    if (e.key === 'Escape' && !$('#engModal').hidden && !pkFieldOpen()) {
      e.stopPropagation();
      engClose();
    }
  },
  true,
);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-engtab]');
  if (!b) return;
  if (b.closest('#xMenu')) xMenu(false);
  engOpen(b.dataset.engtab);
});
/* ---------- app shell (2026-11-13 redesign): save status, phone navigation (five panel tabs; 보드 on the top bar), inspector tabs,
   full-screen viewport, resizable inspector. Everything here presses or wraps the app's existing controls; no feature
   logic lives here, so every route to a tool that existed before still works. ---------- */
{
  const put = store.put.bind(store);
  store.put = (...a) =>
    put(...a).then(
      r => {
        if (a[0] === projId) saveState('저장됨 ' + shellHM(new Date()), 'ok');
        return r;
      },
      e => {
        if (!e.late) saveState('저장 실패', 'bad');
        throw e;
      },
    );
}
{
  const save0 = save;
  save = function () {
    if (projId) saveState('저장 중…');
    return save0.apply(this, arguments);
  };
}
{
  const sync0 = syncShared;
  syncShared = function () {
    const r = sync0.apply(this, arguments);
    syncSaveState();
    return r;
  };
}
{
  const sv0 = setView;
  setView = function (v) {
    const r = sv0.apply(this, arguments);
    syncNav();
    return r;
  };
}
{
  const op0 = openPane;
  openPane = function (p) {
    const r = op0.apply(this, arguments);
    syncNav();
    return r;
  };
}
$('#navBoard').onclick = () => setView(view === 'board' ? 'edit' : 'board');
syncPhTop();
phone.addEventListener('change', syncPhTop);
$('#topShot').onclick = () => {
  if (view === 'board') setView('edit');
  moveMode();
};
$('#topBoard').onclick = () => $('#navBoard').click();
// a tool tab pressed while the storyboard is showing goes back to the set first
$('#rail').addEventListener(
  'click',
  e => {
    if (view === 'board' && e.target.closest('button[data-pane]')) setView('edit');
  },
  true,
);
$('#dTabs').addEventListener('click', e => {
  const b = e.target.closest('[data-dpane]');
  if (b && b.dataset.dpane !== pane) openPane(b.dataset.dpane);
});
document.querySelectorAll(VAL_ROOTS).forEach(root =>
  root.addEventListener('click', e => {
    const o = e.target.closest('output');
    if (o && numRange(o)) numEdit(o);
    else if (o && c2Of(o)) c2Edit(o);
  }),
);
// the same values are reached by keyboard: a value that can be typed is a focusable button-like output (Enter or Space opens the field).
// The panels redraw their rows often, so the marks are put back after every change in the drawer (once per frame).
{
  let q = 0;
  const mark = () => {
    q = 0;
    document.querySelectorAll('#drawer output, #kfBar .dur output, .cform output').forEach(o => {
      // a shown minus is the true minus sign (U+2212), as in −45°
      if (/^-\d/.test(o.textContent)) o.textContent = '\u2212' + o.textContent.slice(1);
      const ok = !!numRange(o),
        c2 = !ok && c2Of(o);
      if (c2) {
        if (o.tabIndex !== 0) {
          o.tabIndex = 0;
          o.setAttribute('role', 'button');
        }
        const n = `${c2.name} ${(o.textContent || '').trim()}, 눌러서 직접 입력`;
        if (o.getAttribute('aria-label') !== n) o.setAttribute('aria-label', n);
        return;
      }
      if (ok && o.tabIndex !== 0) {
        o.tabIndex = 0;
        o.setAttribute('role', 'button');
      }
      if (ok) {
        const r = numRange(o),
          n = `${r.getAttribute('aria-label') || '값'} ${(o.textContent || '').trim()}, 눌러서 직접 입력`;
        if (o.getAttribute('aria-label') !== n) o.setAttribute('aria-label', n);
      } else if (o.hasAttribute('tabindex')) {
        o.removeAttribute('tabindex');
        o.removeAttribute('role');
        o.removeAttribute('aria-label');
      }
    });
  };
  document.querySelectorAll(VAL_ROOTS).forEach(root => {
    new MutationObserver(() => {
      if (!q) q = requestAnimationFrame(mark);
    }).observe(root, { childList: true, subtree: true, characterData: true });
    root.addEventListener('keydown', e => {
      const o = e.target.closest && e.target.closest('output');
      if (!o || (e.key !== 'Enter' && e.key !== ' ')) return;
      if (numRange(o)) {
        e.preventDefault();
        numEdit(o);
      } else if (c2Of(o)) {
        e.preventDefault();
        c2Edit(o);
      }
    });
  });
  mark();
}
$('#shotPickS').innerHTML = shotPickHtml(false);
$('#shotPickP').innerHTML = shotPickHtml(true);
addEventListener('resize', () => refPlace());
$('#pmCanvas').addEventListener('pointerdown', e => {
  const r = e.currentTarget.getBoundingClientRect();
  if (pm.pts.length >= 2) pm.pts = [];
  pm.pts.push({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
  markDraw();
});
$('#photoMark').addEventListener('click', e => {
  const b = e.target.closest('[data-pmpart]');
  if (b) {
    pm.part = b.dataset.pmpart;
    document.querySelectorAll('[data-pmpart]').forEach(x => x.setAttribute('aria-pressed', x === b));
  }
});
$('#pmReset').onclick = () => {
  pm.pts = [];
  markDraw();
  $('#pmCanvas').focus();
};
$('#pmCancel').onclick = () => {
  markClose();
  if (refURL && refURL.startsWith('blob:')) URL.revokeObjectURL(refURL);
  refURL = null;
  refShow(false);
};
// keyboard: arrows move a crosshair on the photo (Shift: faster), Enter or Space puts the point there
$('#pmCanvas').addEventListener('keydown', e => {
  const st = e.shiftKey ? 0.05 : 0.01,
    mv = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key];
  if (mv) {
    e.preventDefault();
    pm.cx = clamp(pm.cx + mv[0], 0, 1);
    pm.cy = clamp(pm.cy + mv[1], 0, 1);
    markDraw();
    return;
  }
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    if (pm.pts.length >= 2) pm.pts = [];
    pm.pts.push({ x: pm.cx, y: pm.cy });
    if (pm.pts.length === 1) pm.cy = Math.min(1, pm.cy + 0.6);
    markDraw();
  }
});
$('#pmCanvas').addEventListener('focus', markDraw);
$('#pmCanvas').addEventListener('blur', markDraw);
document.addEventListener(
  'keydown',
  e => {
    if (e.key === 'Escape' && !$('#photoMark').hidden) {
      e.preventDefault();
      e.stopImmediatePropagation();
      $('#pmCancel').click();
    }
  },
  true,
);
$('#pmApply').onclick = () => {
  if (pm.pts.length >= 2) markApply({ top: pm.pts[0], bottom: pm.pts[1], part: pm.part });
};
$('#photoIn').addEventListener('change', e => {
  const f = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!f) return;
  const rd = new FileReader();
  rd.onload = () =>
    photoUse(rd.result).catch(er => {
      console.warn(er);
      toast('사진을 읽지 못했어요');
    });
  rd.readAsDataURL(f);
});
$('#drawer').addEventListener('click', e => {
  const b = e.target.closest('[data-ssize],[data-sangle],[data-sdutch]');
  if (!b) return;
  if (b.dataset.ssize) shotPlace({ size: b.dataset.ssize });
  else if (b.dataset.sangle) shotPlace({ angle: b.dataset.sangle });
  else shotPlace({ dutch: b.getAttribute('aria-pressed') !== 'true' });
  syncShotPick();
});
$('#drawer').addEventListener('click', e => {
  const b = e.target.closest('[data-pair]');
  if (!b) return;
  const P = pairOf(cur()),
    i = b.dataset.pair;
  pairShot(i === 'two' ? 'two' : 'ots', P && P[i === '0' ? 1 : 0]);
  syncShotPick();
});
$('#drawer').addEventListener('click', e => {
  if (e.target.closest('[data-smore]')) {
    spMore = !spMore;
    syncShotPick();
  }
});
$('#drawer').addEventListener('click', e => {
  if (e.target.closest('[data-sphoto]')) $('#photoIn').click();
  else if (e.target.closest('[data-sref]')) refShow($('#refOverlay').hidden);
});
// the camera sheet's tool row presses the camera tools themselves (phone)
// 바라보기 in the camera sheet of a phone, and what belongs to the view itself in its corner. They press the same buttons as the bar of a chosen camera
$('#drawer').addEventListener('click', e => {
  const b = e.target.closest('[data-press]');
  if (!b) return;
  $(b.dataset.press).click();
  syncViewBtns();
});
$('#vFit').onclick = () => $('#fitBtn').click();
$('#vTape').onclick = () => {
  if (tape.on) $('#tapeBtn').click();
  syncViewBtns();
};
$('#bTape').onclick = () => {
  openPane(null);
  if (mode !== 'top') setMode('top');
  if (!tape.on) $('#tapeBtn').click();
  syncViewBtns();
};
$('#fsBtn').onclick = () => setFull(!$('#app').classList.contains('fullscr'));
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && $('#app').classList.contains('fullscr')) setFull(false);
});
document.addEventListener('keydown', e => {
  const t = e.target;
  if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
  if (e.key === 'F' && e.shiftKey && !e.metaKey && !e.ctrlKey) {
    e.preventDefault();
    setFull(!$('#app').classList.contains('fullscr'));
  } else if (e.key === 'Escape' && $('#app').classList.contains('fullscr') && !document.fullscreenElement)
    setFull(false);
});
// inspector width on tablets and computers: drag its left edge; remembered on this device
{
  const KEY = 'previo.drawerW',
    app = $('#app'),
    dr = $('#drawer'),
    h = document.createElement('div');
  h.className = 'dresize';
  h.setAttribute('role', 'separator');
  h.setAttribute('aria-orientation', 'vertical');
  h.setAttribute('aria-label', '인스펙터 너비');
  h.tabIndex = 0;
  dr.prepend(h);
  const setW = w => {
    w = Math.round(clamp(w, 320, Math.min(680, innerWidth * 0.6)));
    app.style.setProperty('--drawer-w', w + 'px');
    return w;
  };
  try {
    const w = +localStorage.getItem(KEY);
    if (w) setW(w);
  } catch (e) {}
  let x0 = 0,
    w0 = 0;
  h.addEventListener('pointerdown', e => {
    x0 = e.clientX;
    w0 = dr.getBoundingClientRect().width;
    h.setPointerCapture(e.pointerId);
    h.classList.add('on');
  });
  h.addEventListener('pointermove', e => {
    if (h.classList.contains('on')) setW(w0 + x0 - e.clientX);
  });
  const end = () => {
    if (!h.classList.contains('on')) return;
    h.classList.remove('on');
    try {
      localStorage.setItem(KEY, Math.round(dr.getBoundingClientRect().width));
    } catch (e) {}
  };
  h.addEventListener('pointerup', end);
  h.addEventListener('pointercancel', end);
  h.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const w = setW(dr.getBoundingClientRect().width + (e.key === 'ArrowLeft' ? 24 : -24));
    try {
      localStorage.setItem(KEY, w);
    } catch (er) {}
  });
}
syncNav();
syncSaveState();
// a lesson asked for from anywhere opens the tutorial scene first, then starts there
{
  const sl0 = startLesson;
  startLesson = function (id, at) {
    if (PLAN.on) planEnd();
    if (moveOn) moveMode(false);
    if (isTutScene()) return sl0.call(this, id, at);
    const r = projects().find(p => p.title === TUT_SET.name);
    (r ? openProject(r.id) : Promise.resolve(false)).then(ok => {
      if (!ok) {
        newFromPreset(TUT_SET, TUT_SET.name);
        state.meta.tut = true;
        save();
      }
      setTimeout(() => sl0.call(this, id, at), 450);
    });
  };
}
// leaving the tutorial scene puts a running mission away (it picks up from the lesson list next time)
{
  const al0 = afterLoad;
  afterLoad = function () {
    if (lessonCur && !isTutScene()) tutStop();
    return al0.apply(this, arguments);
  };
}
$('.cform').addEventListener('click', e => {
  const b = e.target.closest('[data-c2]'),
    r = e.target.closest('[data-c2rs]');
  if (b) {
    const el = $('#' + b.dataset.c2),
      d = +b.dataset.d,
      s = Math.abs(d),
      v = +el.value;
    if (b.getAttribute('aria-disabled') === 'true') return;
    callSet(b.dataset.c2, d > 0 ? (Math.floor(v / s) + 1) * s : (Math.ceil(v / s) - 1) * s);
  }
  if (r) {
    const id = r.dataset.c2rs,
      was = +$('#' + id).value,
      c = CALL_C2[id + 'Out'],
      def = CALL0[CALL_IN[id]];
    callSet(id, def);
    toast(`${c.name} 시간을 기본값 ${def}분으로 되돌렸어요`, {
      action: () => callSet(id, was),
      label: '실행 취소',
      name: `${c.name} 되돌리기 취소`,
    });
    $(`#${id}P`).focus();
  }
});
for (const [id, k] of Object.entries(CALL_IN)) {
  const el = $('#' + id);
  el.addEventListener('input', () => {
    const c = callData();
    c[k] = el.type === 'number' ? clamp(+el.value || 0, 0, 240) : el.value;
    save();
    callC2();
    $('#callPrev').innerHTML = callHtml();
  });
  el.addEventListener('change', () => histCommit());
}
$('#callBtn').onclick = () => {
  xMenu(false);
  openCall();
};
$('#callClose').onclick = () => {
  $('#callModal').hidden = true;
};
$('#callPrintBtn').onclick = printCall;
$('#scriptBtn').onclick = () => {
  xMenu(false);
  $('#scriptModal').hidden = false;
  scriptInfo();
  $('#scriptText').focus();
};
$('#scriptClose').onclick = () => {
  $('#scriptModal').hidden = true;
};
$('#scriptText').addEventListener('input', scriptInfo);
$('#scriptGo').onclick = () => {
  const b = parseScript($('#scriptText').value);
  if (!b.some(x => x.kind !== 'scene')) return;
  const r = scriptShots(b, $('#scriptReplace').checked);
  $('#scriptModal').hidden = true;
  if (view === 'board') updateBoardIfOpen();
  toast(`대본으로 컷 ${r.n}개를 만들었어요${r.people ? ` · 인물 ${r.people}명` : ''}`, {
    label: '되돌리기',
    action: undo,
  });
};
document.addEventListener(
  'keydown',
  e => {
    if (e.key !== 'Escape' || (e.target.matches && e.target.matches('.numedit'))) return;
    for (const id of ['#infoModal', '#callModal', '#scriptModal', '#aiModal', '#questCard'])
      if (!$(id).hidden) {
        e.preventDefault();
        e.stopImmediatePropagation();
        $(id).hidden = true;
      }
  },
  true,
);
$('#appBoard').onclick = () => {
  appMenu(false);
  setView('board');
};
$('#appFull').onclick = () => {
  appMenu(false);
  if (view !== 'edit') setView('edit');
  setFull(true);
};
// the folded switch opens a short list with names (the icons alone mean little to someone new); each item presses the real one
phone.addEventListener('change', syncLite);
syncLite();
$('#shotMore').addEventListener('click', () => shotMenu($('#shotMenu').hidden));
$('#shotMenu').addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (!b) return;
  shotMenu(false);
  const t = $(b.dataset.go);
  if (t) t.click();
});
$('#shotMenu').addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    e.stopPropagation();
    shotMenu(false);
    $('#shotMore').focus();
  }
});
document.addEventListener(
  'pointerdown',
  e => {
    if (!$('#shotMenu').hidden && !e.target.closest('#shotMenu, #shotMore, [data-for="shotMore"]')) shotMenu(false);
  },
  true,
);
$('#startChip').addEventListener('click', () => {
  startRender();
  startOpen($('#startCard').hidden);
});
$('#startOff').addEventListener('click', () => {
  const fin = startAll();
  startSt.off = true;
  startSave();
  startRender();
  if (!fin) toast('튜토리얼은 ☰ 메뉴에 있어요');
});
$('#startTut').addEventListener('click', () => {
  startSt.off = true;
  startSave();
  startRender();
  startCourse();
});
$('#startCard').addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    e.stopPropagation();
    startOpen(false);
    $('#startChip').focus();
  }
});
document.addEventListener(
  'keydown',
  e => {
    if (e.key === 'Escape' && !$('#startCard').hidden) {
      e.preventDefault();
      e.stopImmediatePropagation();
      startOpen(false);
    }
  },
  true,
);
document.addEventListener(
  'pointerdown',
  e => {
    if (!$('#startCard').hidden && !e.target.closest('#startList')) startOpen(false);
  },
  true,
);
startLoad();
maybeTour = function () {
  startLoad();
  if (startAll() && !startSt.off) {
    startSt.off = true;
    startSave();
  }
  startBase = null;
  startRender(); // finished last time: the last line does not come back
  if (!startSt.off && !isTutScene() && !sharedView)
    setTimeout(() => {
      startBaseline();
      startRender();
    }, 700);
};
