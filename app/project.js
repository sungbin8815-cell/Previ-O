// Projects: storage, two tabs, reading and mending old files, undo, sharing, the start screens and ready-made sets.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

let projId = null,
  sharedView = false;
/* ---------- the same work in two tabs: each hears when the other has saved, and reads it — at once if it is in sight, else when it is looked at again ---------- */
let tabLine = null,
  tabT = 0,
  tabBusy = false,
  tabAgain = false,
  savedSnap = null; // savedSnap: what the open work held when it was last read or saved
function tabTell() {
  try {
    if (tabLine) tabLine.postMessage(1);
  } catch (e) {}
}
const savesSeen = new Map(),
  savesOf = id => {
    if (!savesSeen.has(id)) savesSeen.set(id, new Set());
    return savesSeen.get(id);
  };
async function tabRead() {
  if (document.hidden) return;
  if (tabBusy) {
    tabAgain = true;
    return;
  }
  tabBusy = true;
  try {
    const list = () => JSON.stringify(store.list().map(p => [p.id, p.updated])),
      was = list();
    await store.fresh();
    const id = projId;
    if (!$('#startScreen').hidden) {
      if (!$('#startScreen').classList.contains('opening') && list() !== was) mcSync();
      return;
    }
    if (!id || !store.has(id) || savesOf(id).has(store.at(id)) || saveT) return; // a change made here is on its way: its save finds out, and nothing is lost
    const st = await store.get(id),
      at = store.at(id);
    if (projId !== id || saveT || !st || !Array.isArray(st.shots)) return;
    histCommit();
    const mine = state,
      end = [kf, kfId];
    state = st;
    normalizeState();
    const now = snapOf();
    savesOf(id).add(at);
    state = mine;
    [kf, kfId] = end;
    savedSnap = now;
    if (now === lastSnap) return; // only another shot was looked at there
    if (seq) stopSeq();
    undoS.push(lastSnap);
    if (undoS.length > 50) undoS.shift();
    redoS = [];
    showState(st, cur().id);
    lastSnap = snapOf();
    syncUndo();
    toast('다른 탭에서 고친 내용을 불러왔어요');
  } catch (e) {
  } finally {
    tabBusy = false;
    if (tabAgain) {
      tabAgain = false;
      tabRead();
    }
  }
}
// both tabs changed the same work before either had read the other's: what this tab holds goes on as a work of its own, so that neither is lost
async function tabApart(id, st, row) {
  if (projId !== id && st === state) return; // an earlier save of the same change has done it
  const nid = newId(),
    title = `${st.title || '제목 없는 씬'} (사본)`,
    name = j => JSON.stringify({ ...JSON.parse(j), title }); // its steps back keep the new name too
  if (projId === id) {
    histCommit();
    projId = nid;
    state.title = title;
    undoS = undoS.map(name);
    redoS = redoS.map(name);
    lastSnap = snapOf();
    setHash('#/p/' + nid);
    renderAll();
    await canon(saveProject);
  } else {
    st.title = title;
    await store.put(nid, st, { ...row, id: nid, title }).catch(e => store.fail(e));
  }
  toast(`같은 작업을 다른 탭에서도 고쳤어요. 이 탭의 것은 「${title}」으로 따로 저장했어요`, { ms: 8000 });
}
// a small picture of the first shot for the Home screen's project cards (redrawn at most every 20 s while working)
let thumbT = 0,
  thumbURL = null,
  thumbId = null;
// older projects saved before cards had pictures get one drawn in the background; only the list row changes, the scene itself is written back as it was
async function fillThumbs() {
  // the scene is swapped only inside one synchronous step and put back to what was open just then (a project opened during an await stays open)
  const busy = () => $('#startScreen').hidden || $('#startScreen').classList.contains('opening');
  if (busy()) return; // not while a project is being opened or worked on: the pictures are for the list
  try {
    for (const r of projects().slice(0, 12)) {
      if (busy()) break;
      if (r.thumb || thumbTried.has(r.id)) continue;
      thumbTried.add(r.id);
      let st = null;
      try {
        st = await store.get(r.id);
      } catch (e) {}
      if (!st || !Array.isArray(st.shots) || store.at(r.id) !== r.updated) continue; // another tab is at work on it
      if (busy()) {
        thumbTried.delete(r.id);
        break;
      }
      const was = state,
        wasId = projId,
        end = [kf, kfId];
      let url = null;
      try {
        state = JSON.parse(JSON.stringify(st));
        normalizeState();
        projId = r.id;
        thumbId = null;
        thumbURL = null;
        url = projectThumb();
      } catch (e) {
      } finally {
        state = was;
        projId = wasId;
        [kf, kfId] = end;
        thumbId = null;
        thumbURL = null;
      }
      try {
        if (url) await store.put(r.id, st, { ...r, thumb: url }, new Set([r.updated]));
      } catch (e) {}
    }
  } finally {
    thumbId = null;
    thumbURL = null;
  }
  if (!$('#startScreen').hidden && !busy()) mcSync();
}
function projectThumb() {
  const now = Date.now();
  if (thumbId === projId && thumbURL && now - thumbT < 20000) return thumbURL;
  try {
    const w = phone.matches ? 640 : 960,
      h = (w * 9) / 16,
      cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    renderShot(
      cv.getContext('2d'),
      w,
      h,
      canon(() => state.shots[0]),
      { labels: false, lit: state.lit !== false, slot: 'thumb' },
    );
    thumbURL = cv.toDataURL('image/jpeg', 0.7);
    thumbT = now;
    thumbId = projId;
  } catch (e) {}
  return thumbURL;
}
// The version shown in the menus is the date this page was published (the server's Last-Modified), so it moves with every deploy.
let appVer = '';
// Ask the browser to keep our data. Safari may wipe a site's storage after 7 days without a visit unless it is on the home screen,
// so on an iPhone or iPad opened in the browser we say so once.
let keepAsked = false;
function keepData() {
  if (keepAsked) return;
  keepAsked = true;
  try {
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  } catch (e) {}
  const ios =
    /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const home = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (ios && !home && !lsGet('previo-keep-told')) keepWait = true;
  keepTell();
}
// the hint waits until there is work worth keeping (a second shot), not the first seconds of a new project
var keepWait = false;
function keepTell() {
  if (!keepWait || !state || !state.shots || state.shots.length < 2 || lessonCur || (state.meta && state.meta.tut))
    return;
  keepWait = false;
  lsSet('previo-keep-told', 1);
  setTimeout(
    () =>
      toast('사파리는 한동안 안 열면 작업을 지울 수 있어요. 백업 파일을 받아 두세요', {
        ms: 8000,
        label: '백업 받기',
        action: exportBackup,
      }),
    4000,
  );
}
function saveProject(fresh, going) {
  keepTell();
  if (!projId) return;
  state.schema = SCHEMA; // fresh: its models are still on their way, so its picture is drawn with the next save, or by fillThumbs(); going: the page is being left (1), or closing (2), and the picture there is will do
  keepData();
  const id = projId,
    st = state,
    seen = savesOf(id),
    snap = JSON.stringify({ ...state, sel: 0 }),
    same = snap === savedSnap;
  savedSnap = snap;
  const row = {
    id: projId,
    title: state.title || '제목 없는 씬',
    shots: state.shots.length,
    updated: Date.now(),
    sensor: SENSOR().name.split(' (')[0],
    secs: state.shots.reduce((a, x) => a + (x.dur || 3), 0),
    thumb: fresh
      ? null
      : going
        ? (thumbId === id && thumbURL) || (store.list().find(p => p.id === id) || {}).thumb || null
        : projectThumb(),
  };
  seen.add(row.updated);
  if (going === 2) {
    try {
      store.last(id, state, row);
      tabTell();
    } catch (e) {}
    return;
  }
  return store
    .put(id, state, row, seen)
    .catch(e => (!e.late ? store.fail(e) : same ? tabRead() : tabApart(id, st, row)));
}
function cleanData(o, key) {
  if (Array.isArray(o)) return o.map(x => cleanData(x, key));
  if (o && typeof o === 'object') {
    const r = {};
    for (const [k, v] of Object.entries(o)) if (/^[\w-]{1,40}$/.test(k) && k !== '__proto__') r[k] = cleanData(v, k);
    return r;
  }
  if (typeof o === 'string') return FREE_TEXT.has(key) ? o : o.replace(/[<>"'`&\\]/g, '');
  if (typeof o === 'number') return Number.isFinite(o) ? o : 0;
  return typeof o === 'boolean' || o === null ? o : undefined;
}
function fixShape(o, ref) {
  if (!plainObj(o) || !plainObj(ref)) return;
  for (const k of Object.keys(ref)) {
    const r = ref[k],
      v = o[k];
    if (v === undefined) continue;
    if (typeof r === 'number') {
      if (typeof v !== 'number') o[k] = Number.isFinite(+v) && v !== '' && v !== null && typeof v !== 'object' ? +v : r;
    } else if (plainObj(r)) {
      if (!plainObj(v)) o[k] = JSON.parse(JSON.stringify(r));
      else fixShape(v, r);
    } else if (Array.isArray(r)) {
      if (!Array.isArray(v)) o[k] = [];
    } else if (typeof r === 'string' || typeof r === 'boolean') {
      if (typeof v !== typeof r) o[k] = r;
    }
  }
}
function fixProject() {
  const st = state;
  fixShape(st, {
    title: '',
    aspect: '16:9',
    kit: 'free',
    fps: 24,
    squeeze: 1,
    sel: 0,
    schema: SCHEMA,
    breathing: true,
    blur: true,
    meta: { sceneNo: '', location: '', ie: 'INT', dn: 'DAY' },
    axis: { a: 'A', b: 'B', show: true },
  });
  delete st.look; // the colour filters of an older version: every picture is finished the same way now
  if (st.iris !== undefined) {
    const q = plainObj(st.iris) ? st.iris : {},
      o = {};
    if (BLADES.includes(q.n)) o.n = q.n;
    if (q.e === 1 || q.e === 2) o.e = q.e;
    if (Object.keys(o).length) st.iris = o;
    else delete st.iris;
  }
  st.aspect = okOf(st.aspect, v => ASPECTS.some(a => a.k === v), '16:9');
  st.kit = KIT_SAME[st.kit] || st.kit;
  for (const k of ['sceneNo', 'location']) if (typeof st.meta[k] !== 'string') st.meta[k] = '';
  // the camera: one from the list is taken from the list; an older project's own size keeps its words and a real size
  {
    const S = st.sensor,
      c = plainObj(S) && SENSORS.find(x => x.id === S.id);
    if (c) st.sensor = { ...c };
    else if (plainObj(S) && typeof S.id === 'string' && S.id) {
      st.sensor = {
        id: S.id,
        name: typeof S.name === 'string' ? S.name : S.id,
        mode: typeof S.mode === 'string' ? S.mode : '',
        w: +S.w > 0 && +S.w < 100 ? +S.w : 36,
        h: +S.h > 0 && +S.h < 100 ? +S.h : 24,
      };
    } else st.sensor = { ...SENSORS[0] };
  }
  // the set
  if (!plainObj(st.set)) st.set = blankSet();
  const set = st.set;
  fixShape(set, { env: 'magic', bg: 'street', sun: { on: false, month: 10, hour: 17.5, north: 0, wx: 'clear' } });
  if (!Array.isArray(set.props)) set.props = [];
  set.props = set.props.filter(p => plainObj(p) && PROPS[p.type]);
  const had = new Set();
  set.props.forEach(p => {
    fixShape(p, { x: 0, z: 0, rot: 0 });
    fixPiece(p);
    if (had.has(p.id)) p.id = pieceId();
    had.add(p.id);
  });
  if (set.lights !== undefined && !Array.isArray(set.lights)) delete set.lights;
  if (set.room !== null && set.room !== undefined) {
    const r = set.room;
    set.room = plainObj(r) && +r.py > 0 ? fixRoom({ ...r, py: +r.py, h: +r.h > 0 ? +r.h : 2.7 }) : null;
  }
  set.sun.wx = okOf(set.sun.wx, v => WEATHER[v], 'clear');
  // the people
  if (!plainObj(st.cast)) st.cast = JSON.parse(JSON.stringify(CAST0));
  for (const k of Object.keys(st.cast)) {
    const c = st.cast[k],
      d = CAST0[k] || { who: 'm', age: 'adult' };
    if (!CAST_KEYS.includes(k) || !plainObj(c)) {
      if (CAST0[k]) st.cast[k] = JSON.parse(JSON.stringify(d));
      else delete st.cast[k];
      continue;
    }
    c.who = okOf(c.who, v => WHO[v], d.who);
    c.age = okOf(c.age, v => HUMAN_H[v], 'adult');
    if (c.size !== undefined) c.size = okOf(c.size, v => DOG_SIZES[v], 'm');
    if (c.height !== undefined && !(+c.height > 30 && +c.height < 260)) delete c.height;
    if (c.name !== undefined && typeof c.name !== 'string') delete c.name;
    for (const n of ['outfit', 'skin'])
      if (c[n] !== undefined) c[n] = Number.isInteger(+c[n]) && +c[n] >= 0 && +c[n] < 100 ? +c[n] : 0;
  }
  // the shots
  if (!Array.isArray(st.shots)) st.shots = [];
  st.shots = st.shots.filter(plainObj);
  const ref = newShot({ order: 1 }),
    slot = { on: false, x: 0, z: 0, face: 0 },
    ids = new Set();
  st.shots.forEach(s => {
    fixShape(s, ref);
    for (const k of ['cam', 'A', 'B', 'f', 'N', 'dur', 'sub'])
      if (s[k] === undefined && ref[k] !== undefined) s[k] = JSON.parse(JSON.stringify(ref[k])); // without these there is no picture
    // a location photo is only ever a picture kept inside the project, never a web address
    if (
      'ref' in s &&
      !(
        plainObj(s.ref) &&
        typeof s.ref.img === 'string' &&
        /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(s.ref.img)
      )
    )
      delete s.ref;
    if (typeof s.id !== 'string' || !s.id || ids.has(s.id)) s.id = mkId();
    ids.add(s.id);
    if (s.move === 'hand' || s.move === 'steadi') {
      if (!s.rig || s.rig === 'auto') s.rig = s.move;
      s.move = 'static';
      wasCarried.add(s);
    } // these were moves once: now the support, and the move is named from the start and the end (normalizeState)
    s.move = okOf(s.move, v => MOVES.some(m => m.k === v), 'static');
    s.rig = okOf(s.rig, v => v === 'auto' || !!RIG(v), 'auto');
    s.focus = okOf(s.focus, v => v === 'AF' || v === 'M' || v === 'A' || v === 'B', 'AF');
    CAST_KEYS.forEach(k => {
      if (s[k] === undefined) return;
      if (!plainObj(s[k])) delete s[k];
      else {
        fixShape(s[k], slot);
        fixNum(s[k], 'y', 0, 30);
        fixNum(s[k], 'seat', 0.05, 2);
      }
    });
    if (s.walls !== undefined && !plainObj(s.walls)) delete s.walls;
    if (s.lights !== undefined) {
      if (!Array.isArray(s.lights)) s.lights = [];
      s.lights = s.lights.filter(
        l => plainObj(l) && typeof l.fx === 'string' && (FIXTURES.some(f => f.id === l.fx) || GRIPS[l.fx]),
      );
    }
    // the end of a move: kept only whole (a camera, and each person a position), else made again from the start
    if (s.end !== undefined && s.end !== null) {
      const e = s.end;
      if (
        !plainObj(e) ||
        !plainObj(e.cam) ||
        (e.actors !== undefined && (!plainObj(e.actors) || Object.values(e.actors).some(a => !plainObj(a))))
      )
        delete s.end;
      else {
        fixShape(e.cam, ref.cam);
        fixNum(e, 'turn', -720, 720);
        if (e.actors)
          Object.values(e.actors).forEach(a => {
            fixShape(a, slot);
            fixNum(a, 'y', 0, 30);
            fixNum(a, 'seat', 0.05, 2);
          });
      }
    }
  });
}
function normalizeState() {
  state = cleanData(state);
  if (!plainObj(state)) state = {};
  fixProject();
  if (!state.set) state.set = blankSet();
  if (!state.set.sun) state.set.sun = { on: false, month: 10, hour: 17.6, north: 0, wx: 'clear' };
  state.set.props = (state.set.props || []).filter(p => p && PROPS[p.type]);
  // v6 → 7: daylight is one time-of-day field. Old sky presets without the sun become the matching time of day.
  if ((state.schema || 0) < 7 && !state.set.sun.on) {
    const e = state.set.env;
    const m = {
      magic: ['golden'],
      sun: ['noon'],
      overcast: ['noon', 'overcast'],
      shade: ['afternoon', 'overcast'],
      blue: ['blue'],
    }[e];
    if (m) {
      setTod(state.set, m[0]);
      if (m[1]) state.set.sun.wx = m[1];
    } else if (e !== 'night') state.set.env = 'studio';
  }
  state.lit = true; // the flat-light preview switch is gone: always physically lit
  // an end identical to its start on a shot that doesn't move (v8 → 9 gave every old shot one) is no move at all: drop it, so the start/end bar
  // and the 'moving' badges only appear where something moves
  (state.shots || []).forEach(sh => {
    if (sh.end && !MOVING[sh.move] && !endDiffers(sh)) delete sh.end;
  });
  if (!state.cast) state.cast = JSON.parse(JSON.stringify(CAST0));
  if (!state.shots.length) state.shots = firstShots();
  state.shots.forEach(sh => {
    if (sh.focus !== 'M' && sh.focus !== 'AF') {
      sh.afT = sh.focus === 'B' ? 'B' : 'auto';
      sh.focus = 'AF';
    }
  }); // v2 → 3: A/B focus became AF with a target
  state.shots.forEach(sh => {
    if (wasCarried.has(sh)) {
      sh.move = moveKind(sh);
      wasCarried.delete(sh);
    }
  });
  state.shots.forEach(sh => {
    if (!sh.C) sh.C = { on: false, x: +(sh.A.x - 0.8).toFixed(2), z: +(sh.A.z + 0.4).toFixed(2), face: sh.A.face };
  });
  // v5 → 6: lights moved from the set into each shot; every shot starts with the set's old lights
  if (state.set.lights) {
    const old = state.set.lights;
    state.shots.forEach(sh => {
      if (!sh.lights) sh.lights = JSON.parse(JSON.stringify(old));
    });
    delete state.set.lights;
  }
  state.shots.forEach(sh => {
    if (!sh.lights) sh.lights = [];
  });
  // v4 → 5: extra cast members (D–H); every shot gets a slot for each, out of the shot unless placed
  castKeys().forEach(k =>
    state.shots.forEach(sh => {
      if (!sh[k]) sh[k] = castSlot(sh, k);
    }),
  );
  // v3 → 4: frame rate, scene heading, and per-shot takes / audio / lens type / shooting order
  if (!state.fps) state.fps = 24;
  state.meta = { sceneNo: '', location: '', ie: 'INT', dn: 'DAY', ...(state.meta || {}) };
  state.shots.forEach((sh, i) => {
    if (!sh.takes) sh.takes = 1;
    if (!sh.audio) sh.audio = 'sync';
    if (!sh.lensType) sh.lensType = 'auto';
    if (!sh.order) sh.order = i + 1;
  });
  // v7 → 8: the 180° line — a pair of people, a reference shot (the first), whether to draw it; per shot an "intentional cross" flag
  state.axis = { a: 'A', b: 'B', show: true, ...(state.axis || {}) };
  if (!state.shots.some(x => x.id === state.axis.master)) state.axis.master = state.shots[0].id;
  state.shots.forEach(sh => {
    if (sh.cross === undefined) sh.cross = false;
  });
  // v8 → 9: start / end keyframes. A moving shot made before gets an end equal to its start (edit it, or pick the move again for a default)
  state.shots.forEach(sh => {
    if (sh.end === undefined) sh.end = MOVING[sh.move] ? endFrom(sh) : null;
    if (!sh.ease) sh.ease = 'ease';
  });
  // v9 → 10: lights no longer follow a person. A light that did is fixed where it points now (towards that person in that shot)
  state.shots.forEach(sh =>
    shotLights(sh).forEach(l => {
      if (l.track) aimLight(l, sh, l.track);
    }),
  );
  // v10 → 11: lights now give what their makers measure. One placed before keeps the brightness it had in the picture: its dimmer takes the difference
  if ((state.schema || 0) < 11)
    state.shots.forEach(sh =>
      shotLights(sh).forEach(l => {
        if (isGrip(l)) return;
        const was = lightWas(l),
          now = lightOut({ ...l, dim: 1 }).I0;
        if (was > 0 && now > 0) l.dim = +clamp(((l.dim ?? 1) * was) / now, 0.005, 1).toFixed(3);
      }),
    );
  // … and a new person has a neutral face; one from before, drawn smiling when nothing was chosen, goes on smiling
  if ((state.schema || 0) < 11)
    state.shots.forEach(sh =>
      castKeys().forEach(k => {
        if (castOf(k).who !== 'dog' && !sh[k].expr) sh[k].expr = 'smile';
      }),
    );
  kf = 'start';
  kfId = null;
  state.sel = clamp(state.sel | 0, 0, state.shots.length - 1);
  state.schema = SCHEMA;
}
function afterLoad() {
  evAim.clear();
  selObj = null;
  placing = null;
  showHeat = false;
  syncHeatBtn();
  if (gl) gl.keys = {};
  cellCache = { key: '', cells: null };
  if (mode !== '3d') setMode('3d');
  vpForget();
  /* the other views frame this project, also the one worked in last */ setView('edit', true);
  /* drawn once, below */ openPane(vpRoom() ? 'cam' : null); // computers open the settings panel from the start (user decision); phones start closed
  buildTicks();
  buildStrip();
  wsz = sizeWorld();
  vsz = null;
  fitViewer(true);
  renderAll();
  histReset();
  syncShared();
}
async function openProject(id) {
  saveNow();
  let st = null;
  try {
    st = await store.get(id);
  } catch (e) {}
  const at = store.at(id);
  if (!st || !Array.isArray(st.shots)) {
    toast('이 기기에 없는 프로젝트예요');
    setHash('');
    showStart();
    return false;
  }
  state = st;
  normalizeState();
  projId = id;
  savesOf(id).add(at);
  savedSnap = snapOf();
  sharedView = false;
  hideStart();
  afterLoad();
  setHash('#/p/' + id);
  return true;
}
// the set of a preset as the scene's set (fresh copies, ids, the time of day applied)
function presetSet(pr) {
  const set = {
    env: 'studio',
    room: pr.room ? { py: pr.room[0], h: pr.room[1], fin: pr.room[2] } : null,
    sun: { on: true, month: 10, hour: 15, north: 0, wx: 'clear' },
    bg: pr.bg || 'street',
    props: (pr.floor
      ? [
          pP('floor', 0, 0, 0, { sx: Math.sqrt(pr.room[0] * PY), sd: Math.sqrt(pr.room[0] * PY), mat: pr.floor }),
          ...pr.props,
        ]
      : pr.props
    ).map((o, i) => ({ id: 'P' + (i + 1), fin: 'white', ...o })),
    lights: pr.lights.map((l, i) => ({
      id: 'L' + (i + 1),
      track: null,
      pan: 0,
      tilt: -20,
      mod: modsFor(FIX(l.fx))[0],
      ...l,
    })),
  };
  if (set.room)
    set.lights.forEach(l => {
      l.y = Math.min(l.y, set.room.h - 0.12);
    }); /* a light hung above a low ceiling would be shut out by it */
  if (pr.tod === 'studio') {
    set.sun.on = false;
    set.env = 'studio';
  } else daylight(set, pr.tod);
  return set;
}
/* a new scene should never open blown out: after metering the face, the whole frame is checked and the exposure taken down a stop at a time (ND first,
   then the stop, then ISO) for as long as that brings part of the white back. A window in the picture is many stops over, stays white either way, and
   would only drag the face into the dark. The sky is left out too: it may go white behind a face, and its picture may still be on its way.
   A black surround does not open the lens: on a dark stage the face decides */
function frameBlown(s) {
  const cv = document.createElement('canvas');
  cv.width = 160;
  cv.height = 90;
  const ctx = cv.getContext('2d');
  try {
    if (gl) gl.noSky = true;
    renderShot(ctx, 160, 90, s, { labels: false, lit: true, slot: 'thumb' });
  } finally {
    if (gl) gl.noSky = false;
  }
  const px = ctx.getImageData(0, 0, 160, 90).data;
  let bl = 0,
    n = 0;
  for (let i = 0; i < px.length; i += 8, n++) if (px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11 > 245) bl++;
  return bl / n;
}
function stopDown(s) {
  const nd = s.nd || 0,
    iso = s.iso || 800;
  if (nd < 7) {
    s.nd = nd + 1;
    return true;
  }
  const nx = stopsFor(s).filter(x => x > s.N * 1.3);
  if (nx.length) {
    s.N = Math.min(...nx);
    return true;
  }
  const lo = isoNear(iso / 2);
  if (lo < iso) {
    s.iso = lo;
    return true;
  }
  return false;
}
function fitFrame(s) {
  try {
    for (let i = 0; i < 6; i++) {
      const bl = frameBlown(s);
      if (bl <= 0.06 || faceLight(s).ev <= -1) break;
      const was = { nd: s.nd, N: s.N, iso: s.iso };
      if (!stopDown(s)) break;
      if (frameBlown(s) > bl * 0.7) {
        Object.assign(s, was);
        break;
      }
    }
  } catch (e) {}
}
function newProject(title, kind) {
  const pr = typeof kind === 'string' && kind.startsWith('set:') && SET_PRESETS.find(x => 'set:' + x.k === kind);
  if (pr) return newFromPreset(pr, title);
  const t = TEMPLATES[kind] || TEMPLATES.blank;
  state = {
    schema: SCHEMA,
    title: title || (t === TEMPLATES.blank ? '새 씬' : t.name),
    aspect: '16:9',
    sensor: { ...SENSORS[0] },
    squeeze: 1,
    breathing: true,
    blur: true,
    sel: 0,
    kit: 'free',
    lit: true,
    shots: [],
    set: t.set ? t.set() : daylight(blankSet(), 'golden'),
    cast: JSON.parse(JSON.stringify(CAST0)),
  };
  state.shots = t.shots ? t.shots() : firstShots();
  state.meta = { sceneNo: '', location: '', ...t.meta };
  state.shots[0].iso = 800;
  normalizeState();
  if (!isPro()) state.axis.show = false;
  state.shots.forEach(s => {
    if (t !== TEMPLATES.blank) {
      s.f = roundF(kitF(s.f));
      s.N = Math.max(s.N, maxT(KIT(), s.f));
    }
    fitExposure(s);
    fitFrame(s);
  });
  projId = newId();
  sharedView = false;
  hideStart();
  afterLoad();
  saveProject(true);
  setHash('#/p/' + projId);
  fitViewer('fit');
  maybeTour();
}

/* ---------- undo / redo: snapshots of the scene (selection excluded), 50 deep; a drag is recorded once, on release ---------- */
let undoS = [],
  redoS = [],
  lastSnap = null;
function histReset() {
  undoS = [];
  redoS = [];
  lastSnap = snapOf();
  syncUndo();
}
function histCommit() {
  if (holdHist) {
    holdHist = 2;
    return;
  }
  /* a held −/+ is one undo step, written when it is let go */ if (lastSnap === null) return;
  const now = snapOf();
  if (now === lastSnap) return;
  undoS.push(lastSnap);
  if (undoS.length > 50) undoS.shift();
  redoS = [];
  lastSnap = now;
  syncUndo();
}
function histRestore(snap) {
  showState(JSON.parse(snap));
  save();
  lastSnap = snapOf();
  syncUndo();
}
// another state of the same work in place of this one (id: the shot to stay on, where it is still there)
function showState(st, id) {
  const sel = state.sel;
  evAim.clear();
  if (play) stopPlay();
  kf = 'start';
  kfId = null;
  state = st;
  normalizeState();
  const i = id ? state.shots.findIndex(s => s.id === id) : -1;
  state.sel = i >= 0 ? i : clamp(sel, 0, state.shots.length - 1);
  selObj = null;
  placing = null;
  {
    const i = build.pts.findIndex((q, n) => n && !findPiece(q.id));
    if (i > 0) build.pts.length = i;
  }
  if (build.id && !findPiece(build.id)) build.id = null;
  if (gl) gl.keys = {};
  cellCache = { key: '', cells: null };
  buildTicks();
  buildStrip();
  renderAll();
  updateBoardIfOpen();
  if (PLAN.on) PLAN.what ? planHold(PLAN.what) : planSync();
} // the wall an open line stands on may be gone, and what was in hand is taken in hand again
function undo() {
  if (build.on && build.pts.length === 1) {
    build.pts = [];
    build.hover = null;
    syncBuild();
    renderWorld();
    return;
  }
  histCommit();
  if (!undoS.length) return toast('되돌릴 작업이 없어요');
  redoS.push(lastSnap);
  histRestore(undoS.pop());
  toast('되돌렸어요');
}
function redo() {
  if (!redoS.length) return;
  undoS.push(lastSnap);
  histRestore(redoS.pop());
  toast('다시 했어요');
}
function syncUndo() {
  $('#undoBtn').disabled = !undoS.length;
  $('#redoBtn').disabled = !redoS.length;
}

function downloadBlob(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 1500);
}
// inside the Claude artifact viewer files go through its downloads capability; on the published site a normal download
async function exportFile() {
  const name = fileName(),
    text = packProject();
  const dl = window.claude && window.claude.use ? await window.claude.use('downloads').catch(() => null) : null;
  if (dl) {
    try {
      await dl.save({ filename: name, data: text });
      toast(`${name} 파일로 저장했어요`);
    } catch (e) {
      toast('저장을 취소했어요');
    }
    return;
  }
  downloadBlob(new Blob([text], { type: 'application/json' }), name);
  toast(`${name} 파일로 저장했어요`);
}
async function shareFile() {
  const file = new File([packProject()], fileName(), { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: state.title });
    } catch (e) {
      if (e.name !== 'AbortError') exportFile();
    }
  } else {
    exportFile();
    toast('이 브라우저는 파일 공유를 지원하지 않아 다운로드로 저장했어요');
  }
}
function readProjectFile(text) {
  const o = JSON.parse(text),
    p = o && (o.project || o);
  if (!p || !Array.isArray(p.shots) || !p.shots.length) throw new Error('not a project');
  return p;
}
async function packBackup() {
  const rows = projects(),
    out = [];
  for (const row of rows) {
    const st = await store.get(row.id).catch(() => null);
    if (st) out.push({ row, state: st });
  }
  let photos = [];
  try {
    photos = (await galTx('readonly', s => s.getAll())) || [];
  } catch (e) {}
  const pics = [];
  for (const r of photos) pics.push({ id: r.id, t: r.t, meta: r.meta, thumb: r.thumb, data: await blobURL(r.blob) });
  return {
    text: JSON.stringify({
      format: 'previo-backup',
      v: 1,
      exported: new Date().toISOString(),
      projects: out,
      photos: pics,
    }),
    n: out.length,
    m: pics.length,
  };
}
async function exportBackup() {
  toast('백업 파일을 만드는 중…');
  let b;
  try {
    b = await packBackup();
  } catch (e) {
    return toast('백업 파일을 만들지 못했어요');
  }
  const d = new Date(),
    z = n => String(n).padStart(2, '0'),
    name = `PREVIO 백업 ${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}.previo`;
  downloadBlob(new Blob([b.text], { type: 'application/json' }), name);
  toast(`백업 저장 · 프로젝트 ${b.n}개 · 사진 ${b.m}장`);
}
async function restoreBackup(o) {
  let n = 0,
    m = 0;
  // a backup can come from someone else: ids and pictures are checked and the list row is rebuilt from known fields only
  const okPic = u => typeof u === 'string' && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(u);
  for (const x of o.projects || []) {
    const row = (x && x.row) || {},
      st = x && x.state,
      id = String(row.id || '');
    if (
      !/^[\w-]{1,64}$/.test(id) ||
      !st ||
      typeof st !== 'object' ||
      !Array.isArray(st.shots) ||
      !st.shots.length ||
      store.has(id)
    )
      continue;
    const clean = {
      id,
      title: String(st.title || '제목 없는 씬').slice(0, 200),
      shots: st.shots.length,
      updated: +row.updated || Date.now(),
      sensor: '',
      secs: st.shots.reduce((a, q) => a + (+(q && q.dur) || 3), 0),
      thumb: okPic(row.thumb) ? row.thumb : null,
    };
    try {
      await store.put(id, st, clean);
      n++;
    } catch (e) {
      store.fail(e);
      break;
    }
  }
  let have = new Set();
  try {
    have = new Set((await galTx('readonly', s => s.getAllKeys())) || []);
  } catch (e) {}
  for (const r of o.photos || []) {
    if (!r || !/^[\w-]{1,64}$/.test(String(r.id || '')) || have.has(String(r.id)) || !okPic(r.data)) continue;
    try {
      const blob = await (await fetch(r.data)).blob();
      await galTx('readwrite', s =>
        s.put({
          id: String(r.id),
          t: +r.t || Date.now(),
          blob,
          thumb: okPic(r.thumb) ? r.thumb : r.data,
          meta: r.meta && typeof r.meta === 'object' ? r.meta : {},
        }),
      );
      m++;
    } catch (e) {}
  }
  if (!$('#startScreen').hidden) showStart();
  toast(`백업에서 프로젝트 ${n}개 · 사진 ${m}장을 가져왔어요`, { ms: 4000 });
}
async function importFile(f) {
  let p;
  let text;
  try {
    text = await f.text();
    const o = JSON.parse(text);
    if (o && o.format === 'previo-backup') return restoreBackup(o);
  } catch (e) {}
  try {
    p = readProjectFile(text);
  } catch (e) {
    toast('PREVIO(프레임콘티) 프로젝트 파일이 아니에요');
    return;
  }
  state = p;
  normalizeState();
  projId = newId();
  sharedView = false;
  await saveProject();
  hideStart();
  afterLoad();
  setHash('#/p/' + projId);
  toast(`"${state.title}" 가져왔어요`);
}

function shareLink() {
  if (!window.LZString) return toast('링크 압축 도구를 불러오지 못했어요. 파일로 공유하세요');
  const url =
    location.origin +
    location.pathname +
    '#d=' +
    LZString.compressToEncodedURIComponent(
      JSON.stringify({
        f: 'frameconti',
        v: SCHEMA,
        p: { ...state, sel: 0, shots: state.shots.map(({ ref, ...x }) => x) },
      }),
    );
  if (url.length > 16000)
    return toast(`링크가 너무 길어요 (${Math.round(url.length / 1000)}k자). 프로젝트 파일로 공유하세요`, { ms: 5000 });
  const done = () => toast('공유 링크를 복사했어요. 받은 사람은 "내 프로젝트로 저장"을 누르면 돼요', { ms: 4000 });
  if (navigator.share && coarse.matches) navigator.share({ title: state.title, url }).catch(() => {});
  else
    try {
      navigator.clipboard.writeText(url).then(done, () => prompt('공유 링크', url));
    } catch (e) {
      prompt('공유 링크', url);
    }
}
function openShared(data) {
  let o = null;
  try {
    o = JSON.parse(window.LZString ? LZString.decompressFromEncodedURIComponent(data) : '');
  } catch (e) {}
  if (!o || !o.p || !Array.isArray(o.p.shots) || !o.p.shots.length) {
    toast('공유 링크를 열 수 없어요. 링크가 잘렸을 수 있어요');
    setHash('');
    showStart();
    return;
  }
  state = o.p;
  normalizeState();
  projId = null;
  sharedView = true;
  hideStart();
  afterLoad();
}
function syncShared() {
  $('#sharedBar').hidden = !sharedView;
}
function route() {
  const h = location.hash;
  if (h.startsWith('#d=')) return openShared(h.slice(3));
  const m = h.match(/^#\/p\/([\w-]+)/);
  if (m) {
    if (store.has(m[1])) return openProject(m[1]);
    toast('이 기기에 없는 프로젝트예요. 시작 화면에서 고르거나 파일로 가져오세요', { ms: 5000 });
    setHash('');
  }
  showStart();
}
// a set preset as the new scene: its set, one person (two where the space is for two) and a first wide shot to start blocking from
function presetState(pr, title) {
  state = {
    schema: SCHEMA,
    title: title || pr.name,
    aspect: '16:9',
    sensor: { ...SENSORS[0] },
    squeeze: 1,
    breathing: true,
    blur: true,
    sel: 0,
    kit: 'free',
    lit: true,
    shots: [],
    set: presetSet(pr),
    cast: JSON.parse(JSON.stringify(CAST0)),
  };
  const sh = pr.shot;
  state.shots = [
    placeShot({
      size: sh.size,
      eye: true,
      elev: 0,
      ff: sh.ff,
      az: sh.az || 180,
      aim: sh.aim || 'A',
      N: 2.8,
      dur: 4,
      A: sh.A,
      B: pr.B || noB,
    }),
  ];
  if (sh.A.pose === 'sit') state.shots[0].cam.y = +(state.shots[0].cam.y - 0.42).toFixed(2); // seated: the lens comes down with their eyes
  state.meta = { sceneNo: '', location: pr.name, ie: pr.ie, dn: pr.dn || (pr.tod === 'night' ? 'NIGHT' : 'DAY') };
  normalizeState();
  state.shots.forEach(s => {
    s.f = roundF(kitF(s.f));
    s.N = Math.max(s.N, maxT(KIT(), s.f));
    fitExposure(s);
    fitFrame(s);
  });
  return state;
}
function newFromPreset(pr, title) {
  presetState(pr, title);
  if (!isPro()) state.axis = { ...axisOf(), show: false };
  projId = newId();
  sharedView = false;
  hideStart();
  afterLoad();
  saveProject(true);
  setHash('#/p/' + projId);
  fitViewer('fit');
  maybeTour();
}
/* ---------- start screens: the first visit, home (the last project large, then new / open / recent), the place picker, the project list ----------
   Every picture here is a file made with the app's own 3D (props/sets), so nothing is drawn while the screen is open. */
const SET_ORDER = [
  'cafe',
  'living',
  'interrogation',
  'street',
  'office',
  'studio',
  'bedroom',
  'kitchen',
  'classroom',
  'store',
  'hospital',
  'bathroom',
  'park',
  'playground',
  'camping',
  'rooftop',
  'stage',
];
// building a set takes a moment in which nothing can be drawn: the place or project that was pressed says so before it starts, and further presses do nothing
function opening(b, f) {
  const S = $('#startScreen'),
    n = b.querySelector('b') || b,
    was = n.innerHTML;
  if (S.classList.contains('opening')) return;
  S.classList.add('opening');
  b.classList.add('on');
  n.innerHTML = `${was}<span class="hm-wait" role="status">여는 중</span>`;
  let went = false;
  const go = async () => {
    if (went) return;
    went = true;
    try {
      await f();
    } finally {
      S.classList.remove('opening');
      b.classList.remove('on');
      n.innerHTML = was;
    }
  };
  requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(go)));
  setTimeout(go, 250);
}
// one project, one row, in both lists: tap to open, ⋯ to delete (asked twice)
let mcRowMenu = null,
  mcRowDel = 0;
const projName = p => p.title || '제목 없는 씬';
const projRow =
  p => `<div class="hm-prow" data-id="${p.id}"><button class="hm-popen" data-open="${p.id}">${p.thumb ? `<img alt="" src="${p.thumb}">` : '<span class="hm-noth" aria-hidden="true"></span>'}
    <span class="hm-pt"><b>${esc(projName(p))}</b><small>${p.shots || 0}컷 · ${mcDate(p.updated)}</small></span></button>
    <button class="hm-dots" data-pmenu="${p.id}" aria-label="${esc(projName(p))} 메뉴" aria-expanded="${mcRowMenu === p.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg></button>
    ${mcRowMenu === p.id ? `<div class="hm-rmenu" role="menu"><button role="menuitem" class="warn" data-pdel="${p.id}">${mcRowDel ? '정말 삭제할까요?' : '삭제'}</button></div>` : ''}</div>`;
function mcRecent() {
  const list = projects(),
    rest = list.slice(1, phone.matches ? 4 : 5);
  $('#mcRecentS').hidden = !rest.length;
  $('#mcRecent').innerHTML = rest.map(projRow).join('');
  $('#mcList').innerHTML = list.length ? list.map(projRow).join('') : '<p class="mc-note">저장한 프로젝트 없음</p>';
}
const infoOpen = on => {
  $('#infoModal').hidden = !on;
  if (on) $('#infoClose').focus({ preventScroll: true });
};
// the last project fills the top of home; before there is one, the picture of the first visit stands there and starts a new project
function mcSync() {
  const list = projects(),
    p = list[0];
  mcMenu(false);
  mcRecent();
  const b = $('#mcResume'),
    im = $('#mcResumeI'),
    src = p ? p.thumb || '' : 'props/sets/hero-l.webp';
  b.dataset.id = p ? p.id : '';
  b.classList.toggle('none', !p);
  if (src) im.src = src;
  else im.removeAttribute('src');
  $('#mcResumeS').textContent = p ? '이어서' : '';
  $('#mcResumeT').textContent = p ? projName(p) : '촬영을 미리 해 보세요';
  $('#mcResumeD').textContent = p ? `${p.shots || 0}컷 · ${mcDate(p.updated)}` : '';
  $('#mcModeBtn').textContent = isPro() ? '간편 모드로 바꾸기' : '프로 모드로 바꾸기';
  if (list.slice(0, 12).some(r => !r.thumb && !thumbTried.has(r.id))) setTimeout(fillThumbs, 300);
}
function showStart() {
  setHash('');
  sharedView = false;
  syncShared();
  $('#startScreen').hidden = false;
  mcSync();
  mcShow(uiMode ? 'mcMain' : 'mcModeP');
}
function hideStart() {
  $('#startScreen').hidden = true;
  if (/이 기기에 없는/.test($('#toast').textContent)) toastClear();
} // a project opened fine: drop the missing-project notice
function mcShow(id) {
  ['mcMain', 'mcModeP', 'mcSetP', 'mcLoadP', 'mcAskP'].forEach(k => ($('#' + k).hidden = k !== id));
  const h = $('#' + id).querySelector('h1,h2');
  if (h && id !== 'mcMain') {
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
  }
  $('#startScreen').scrollTop = 0;
} // the keyboard goes on from the new screen's title
