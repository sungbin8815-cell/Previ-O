// The app around the tools: drawing everything anew (renderAll), panes, messages, inspector, phone navigation, number fields.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- glue ---------- */
// a toast with an action stays 8 s, and holds while the pointer is on it or the keyboard is in it (so its button can be reached)
let tt,
  tEnd = 0,
  tLeft = 0,
  tHold = false;
function toast(m, o = {}) {
  const t = $('#toast');
  t.textContent = m;
  t.classList.toggle('act', !!o.action);
  if (o.action) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = o.label || '되돌리기';
    if (o.name) b.setAttribute('aria-label', o.name);
    b.onclick = () => {
      t.classList.remove('on');
      o.action();
    };
    t.appendChild(b);
  }
  toastPlace(t);
  t.classList.add('on');
  clearTimeout(tt);
  const ms = o.ms || (o.action ? 8000 : 2400);
  tEnd = Date.now() + ms;
  tLeft = 0;
  if (!(o.action && tHold)) tt = setTimeout(toastClear, ms);
  else tLeft = ms;
}
// on a phone the toast stands low, near the thumb: 8 px above the open sheet (above the rail when the sheet fills the screen), above the move
// pad in the monitor, else above the row of shots
function toastPlace(t) {
  const d = $('#drawer'),
    app = $('.app'),
    at = q => {
      const e = $(q),
        r = e && e.offsetParent && e.getBoundingClientRect();
      return r && r.height ? r.top : 0;
    };
  const on = app && app.classList.contains('docked') && d && !d.hidden && d.getBoundingClientRect().height > 0;
  let top = 0;
  if (on) {
    top = d.getBoundingClientRect().top;
    if (top < 120) top = at('.rail') || top;
  } else if (phone.matches && view === 'board' && $('#startScreen').hidden) top = at('.rail');
  else if (phone.matches && view === 'edit' && $('#startScreen').hidden)
    top = Math.min(
      ...[
        mode === 'mon' && at('#movePad'),
        at('#placeBar'),
        at('#objBar'),
        at('#craneBar'),
        at('.shots') || at('.rail'),
      ].filter(Boolean),
    );
  if (!isFinite(top)) top = 0;
  // never over an open menu or over the field that is being written in: then it stands at the top
  const busy = [$('#xMenu'), document.activeElement && document.activeElement.closest('textarea,input')];
  if (top && busy.some(e => e && !e.hidden && e.offsetHeight && e.getBoundingClientRect().bottom > top - t.offsetHeight - 16))
    top = 0;
  t.classList.toggle('insheet', !!top);
  if (top) t.style.setProperty('--toast-b', Math.max(8, innerHeight - top + 8) + 'px');
}
// a toast that has gone leaves nothing behind in the page (screen readers would still find the old text)
function toastClear() {
  const t = $('#toast');
  clearTimeout(tt);
  tLeft = 0;
  tHold = false;
  t.classList.remove('on');
  setTimeout(() => {
    if (!t.classList.contains('on')) t.replaceChildren();
  }, 350);
}
// the corner monitor is lit (slower), so while dragging it redraws at most every 120 ms
let pipT = 0,
  pipTimer = 0;
function pipSoon() {
  clearTimeout(pipTimer);
  const now = performance.now();
  if (now - pipT > 120) {
    pipT = now;
    drawPip();
  } else
    pipTimer = setTimeout(() => {
      pipT = performance.now();
      drawPip();
    }, 120);
}
let panAt = 0;
function renderAll() {
  boardGen++;
  syncTlHead();
  if (refURL) refPlace();
  if (kf === 'end' && kfId !== cur().id) kfReset();
  endsSeen();
  syncKfBar();
  // while a key or the round pad is held the picture comes first: the panels follow eight times a second, and once more at the end
  if (!mvRaf || performance.now() - panAt > 120) {
    panAt = performance.now();
    syncPanels();
    syncHud();
  }
  syncBars();
  if (view === 'edit') {
    flushWorld();
    drawPassive(true);
    drawMonitor();
    pipSoon();
    if (thumbDue.size && !stripT) thumbStep();
  }
}

// another sheet or tab starts at its top (the computer's inspector scrolls by its own rules)
function sheetTop() {
  document.querySelectorAll('#drawer .ptab[style*="min-height"]').forEach(e => (e.style.minHeight = '')); // deckKeep
  const db = $('#drawer .db');
  if (db && !inspX) db.scrollTop = 0;
}
function paneTab(p, t) {
  if (p === 'cam' && inspX && (t === 'rig' || (t === 'fmt' && isPro()))) {
    const k = t === 'rig' ? 'rig' : 'cam';
    if (isPro() && gearK !== k) gearBox(k);
    return;
  }
  pickSheet(false);
  const sec = document.querySelector(`.pane[data-pane="${p}"]`);
  if (!sec || !sec.querySelector('.ptabs')) return;
  const ok = b => b && !(b.hasAttribute('data-pro') && !isPro()),
    first = [...sec.querySelectorAll('.ptabs button')].find(ok);
  t = t || paneTabSel[p];
  if (!ok(sec.querySelector(`.ptabs button[data-tab="${secOf(p, t)}"]`))) t = first.dataset.tab;
  if (p === 'cam') {
    if (t === 'shoot') t = camPartOf(camCv);
    if (CAM_PART[t]) {
      if (!isPro() && t !== 'fmt') t = 'lens';
      if (camPartOf(camCv) !== t) camCv = CAM_PART[t];
      camPart();
    }
  }
  const box = secOf(p, t),
    was = paneTabSel[p];
  paneTabSel[p] = t; // a pro-only tab never stays open in 간편 모드
  sec.querySelectorAll('.ptabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === box));
  sec.querySelectorAll('.ptab').forEach(x => (x.hidden = x.dataset.tab !== box));
  if (inspReady) {
    if (pane) inspShow(p, t);
    if (pane === p && was !== t) sheetTop();
    buildCheck();
    marksCheck();
  }
}
// 촬영: which value has the control (간편 shows the lens and the picture shape together, with no board)
function camPart() {
  const pro = isPro(),
    fixed = pro && !!inspX;
  if (fixed && camCv === 'fmt') camCv = camCvLast;
  const part = camPartOf(camCv);
  if (camCv !== 'fmt') camCvLast = camCv; // computers: the picture shape and the frame rate are in the camera's box
  document
    .querySelectorAll('.csub')
    .forEach(x => (x.hidden = pro ? x.dataset.tab !== part : !['lens', 'fmt'].includes(x.dataset.tab)));
  document
    .querySelectorAll('.csub [data-v]')
    .forEach(x => (x.hidden = part === 'expo' && !x.dataset.v.split(' ').includes(camCv)));
  $('#camVals').hidden = part === 'fmt';
  document.querySelectorAll('#camVals [data-cv]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cv === camCv));
  $('#camSetup').setAttribute('aria-expanded', part === 'fmt');
  $('#camSetup em').textContent = part === 'fmt' ? '접기' : '바꾸기';
}
function camValue(v) {
  camCv = v;
  paneTabSel.cam = camPartOf(v);
  camPart();
  renderAll();
} // the focus planes in 3D come and go with 초점
function syncCamVals() {
  const s = cur(),
    set = (k, t) => {
      const b = $(`#camVals [data-cv="${k}"] b`);
      if (b.textContent !== t) b.textContent = t;
    };
  set('lens', $('#fOut').textContent);
  set('iris', $('#nOut').textContent);
  set('focus', `${s.focus === 'AF' ? 'AF' : 'MF'} ${$('#fdOut').textContent.split(' · ')[0]}`);
  {
    // how deep it is sharp belongs to the distance: the two stand in one cell
    const o = optics(s),
      l = $('#camVals [data-cv="focus"] small'),
      m = v => fmtM(v).replace(/m$/, ''),
      t = !deckOn() ? '초점' : o.tooClose ? '초점 불가' : `초점 ${m(o.near)}–${isFinite(o.far) ? fmtM(o.far) : '∞'}`;
    if (l.textContent !== t) l.textContent = t;
    l.classList.toggle('warn-t', deckOn() && o.tooClose);
  }
  set('sh', `1/${shutterSpeed(s.shutter ?? 180)}`);
  set('iso', String(s.iso ?? 800));
  set('nd', s.nd ? (s.nd * 0.3).toFixed(1) : '없음');
  set('wb', `${s.wb || 5600}K`);
  set('fmt', SENSOR().name.replace(/\s*\(.*\)$/, ''));
  $('#camVals [data-cv="iso"] small').textContent = $('#isoLab').textContent;
  const t = [
      SENSOR().name.replace(/\s*\(.*\)$/, ''),
      KIT().id === 'free' ? '자유 렌즈' : KIT().name,
      state.aspect,
      `${fpsNow()}fps`,
    ].join(' · '),
    l = $('#camSetup span');
  if (l.textContent !== t) l.textContent = t;
}
let pane = null;
let inspFocus = null,
  inspFocusSel = false,
  inspCol = new Set();
// sections open and close one by one; opening one leaves the others as they are. Each view remembers what is open.
let inspOpenK = {
  cam: ['cam:dist', 'cam:shoot'],
  light: ['light:placed', 'light:add'],
  set: ['set:props', 'set:add'],
  person: ['person:cast', 'person:pose'],
};
// scroll the inspector itself (scrollIntoView would also move the page, which must never scroll)
// the section just opened goes to the top and stays there while the parts above it are still being drawn, until the person takes over
var inspHold = null;
function inspScrollTo(h) {
  const db = $('#drawer .db'),
    host = h && h.parentElement;
  if (!db || !host) return;
  if (inspHold) inspHold();
  const go = () => {
    db.scrollTop += host.getBoundingClientRect().top - db.getBoundingClientRect().top;
  };
  go();
  if (scrollX || scrollY) scrollTo(0, 0); // the section itself is measured: its head sticks
  const mine = ['wheel', 'pointerdown', 'keydown'],
    ro = new ResizeObserver(go),
    off = () => {
      ro.disconnect();
      clearTimeout(t);
      db.style.overflowAnchor = '';
      mine.forEach(k => db.removeEventListener(k, off, true));
      inspHold = null;
    },
    t = setTimeout(off, 1800);
  document.querySelectorAll('#drawer .psh').forEach(x => ro.observe(x.parentElement));
  mine.forEach(k => db.addEventListener(k, off, { capture: true, passive: true }));
  db.style.overflowAnchor = 'none';
  inspHold = off;
}
function inspSecShown(p, t) {
  const box = secOf(p, t);
  if (box !== t && camPartOf(camCv) !== t) return false;
  const h = document.querySelector(`.psh[data-sec="${p}:${box}"]`),
    host = h && h.parentElement;
  return (
    !!host &&
    host.classList.contains('insp-on') &&
    !host.classList.contains('pcollapsed') &&
    host.getBoundingClientRect().height > 0
  );
}
function inspFold(key, open, keep = true) {
  const h = document.querySelector(`.psh[data-sec="${key}"]`);
  if (!h) return;
  const host = h.parentElement,
    c = open === undefined ? !host.classList.contains('pcollapsed') : !open;
  host.classList.toggle('pcollapsed', c);
  h.setAttribute('aria-expanded', !c);
  if (!keep) return;
  if (c) inspCol.add(key);
  else inspCol.delete(key);
  try {
    localStorage.setItem('previo.inspcol', JSON.stringify([...inspCol]));
  } catch (e) {}
}
var inspWas = '',
  inspX = false,
  inspQuiet = false; // var: syncInspTarget can run first
// the folds inside the fixed panels stand open too (their heads are hidden by the style sheet)
function inspFixed(on) {
  gearHome(on);
  {
    const c = $('#cmpViz').closest('.cmpfold');
    $(`.ptab[data-tab="${on ? 'shoot' : 'dist'}"]`).append(c);
  } // the long list of distances stands last, so that the size and the values share one screen
  document
    .querySelectorAll([...INSP_FIXED].map(p => `.pane[data-pane="${p}"] details:not(.lcal)`).join())
    .forEach(d => {
      d.open = on;
    });
  camPart();
  poseSig = '';
  if (pane === 'person') syncPose();
}
function inspRender() {
  const on = inspOn(),
    fk = on ? (isPro() ? 2 : 1) : 0;
  if (fk !== inspFixed.on) {
    inspFixed.on = fk;
    if (on) inspX = true;
    inspFixed(on);
  }
  $('#app').classList.toggle('inspx', on);
  $('#app').classList.toggle('layers', layersOn());
  if (!on && inspX) {
    inspX = false;
    camPart();
    document.querySelectorAll('.pane[data-pane]').forEach(x => {
      x.hidden = x.dataset.pane !== pane;
      if (x.querySelector('.ptabs')) paneTab(x.dataset.pane, paneTabSel[x.dataset.pane]);
    });
  } // back to the tabbed sheet
  if (!on || !pane) return;
  inspX = true;
  const list = inspList(),
    v = inspFocus ? 'focus' : inspBase();
  document.querySelectorAll('#drawer .pane[data-pane]').forEach(sec => {
    const p = sec.dataset.pane,
      mine = list.filter(x => x.startsWith(p + ':') && inspOk(p, x.split(':')[1]));
    // shown sections lose `hidden` too: the Astryx bridge only draws controls that are not inside a hidden element
    sec.classList.toggle('insp-on', mine.length > 0);
    sec.hidden = !mine.length;
    sec.querySelectorAll('.ptab[data-tab]').forEach(t => {
      const on2 = mine.includes(`${p}:${t.dataset.tab}`);
      t.classList.toggle('insp-on', on2);
      if (on2) t.hidden = false;
    });
  });
  document.querySelectorAll('#drawer .psh').forEach(h => {
    const [p, t] = h.dataset.sec.split(':'),
      b = t !== '*' && inspTabBtn(p, t);
    if (b) h.textContent = b.dataset.pcname || cmdLabel(b);
  }); // 센서 / 화면비 follows the mode
  document
    .querySelectorAll('#inspTabs button')
    .forEach(b => b.setAttribute('aria-pressed', !inspFocus && b.dataset.insp === v));
  const vk = v + ':' + (inspFocus || '');
  if (vk !== inspWas) {
    inspWas = vk;
    const db = $('#drawer .db');
    if (db) db.scrollTop = 0;
  }
  // the list's order, across panels: panels flatten (display: contents) and each section takes its place in the list
  list.forEach((key, i) => {
    const h = document.querySelector(`.psh[data-sec="${key}"]`);
    if (!h) return;
    const host = h.parentElement;
    if (host.classList.contains('pane')) [...host.children].forEach(c => (c.style.order = i * 2 + 1));
    else host.style.order = i * 2 + 1;
  });
  // the open section: the focused one alone, or the view's remembered one (the first section when that one is not in this view)
  const ok = list.filter(k => {
    const h = document.querySelector(`.psh[data-sec="${k}"]`);
    return h && h.parentElement.classList.contains('insp-on');
  });
  const want = openList(inspOpenK[v]);
  if (!inspFocus && want.length && !want.some(k => ok.includes(k))) inspOpenK[v] = ok.slice(0, 1);
  const open = inspFocus ? [inspFocus] : INSP_FIXED.has(v) ? ok : openList(inspOpenK[v]);
  document.querySelectorAll('#drawer .psh').forEach(h => {
    h.disabled = INSP_FIXED.has(h.dataset.sec.split(':')[0]);
  });
  ok.forEach(k => inspFold(k, open.includes(k), false));
  $('#drawerTitle').textContent = inspTitle();
  syncInspTarget();
}
function inspTitle() {
  if (PLAN.on && !selObj) return planTitle();
  const v = inspFocus ? 'focus' : inspBase(),
    sn = `S${String(state.sel + 1).padStart(2, '0')}`;
  return v !== 'focus'
    ? ['cam', 'rig', 'shot'].includes(v)
      ? `${PANES[v]} · ${sn}`
      : PANES[v]
    : inspFocusSel
      ? inspTargetName()
      : (document.querySelector(`.psh[data-sec="${inspFocus}"]`) || {}).textContent || '';
}
// a section asked for by name (palette, commander, tutorial): opened and scrolled to inside its view, or shown alone when it is in no view
function inspShow(p, t) {
  if (inspQuiet || !inspOn()) return;
  const key = `${p}:${secOf(p, t)}`;
  if (!pane) return;
  const base = INSP_PANE[pane] || [];
  paneTabSel[p] = t; // the tutorial and the 3D focus planes read the asked-for section from here too
  if (key === inspFocus) {
  } else if (base.includes(key)) {
    inspFocus = null;
    inspFocusSel = false;
  } else {
    inspFocus = key;
    inspFocusSel = false;
  } // an explicit ask beats the picked view
  if (!inspFocus) inspOpenSet(inspBase(), key, true);
  inspRender();
  inspFold(key, true, false);
  const h = document.querySelector(`.psh[data-sec="${key}"]`);
  if (h)
    requestAnimationFrame(() => {
      inspScrollTo(h);
    });
}
// what is picked decides the view: a light, a person or an object shows just its section; nothing picked goes back to the shot
function inspSelect() {
  if (!inspOn()) return;
  const k = selObj ? (selObj.kind === 'light' ? 'light:placed' : selObj.kind === 'subj' ? null : 'set:props') : null;
  if (selObj && selObj.kind === 'subj') {
    inspFocus = null;
    inspFocusSel = false;
    inspRender();
    return;
  }
  if (k && !PLAN.on) {
    inspFocus = null;
    inspFocusSel = false;
    inspOpenSet(inspBase(), k, true);
  } else if (k) {
    inspFocus = k;
    inspFocusSel = true;
  } else if (inspFocusSel) {
    inspFocus = null;
    inspFocusSel = false;
  }
  inspRender();
}
var inspReady = true; // var: paneTab runs at start-up, before this block
function sheetStage(st) {
  const app = $('#app');
  if (!st) return app.dataset.sheet || 'peek';
  if (!SHEET_STEPS.includes(st)) st = 'peek';
  app.dataset.sheet = st;
  try {
    sessionStorage.setItem('previo.sheet', st);
  } catch (e) {}
  $('#sheetGrip').setAttribute('aria-label', '시트 크기: ' + SHEET_KO[st]);
  wsz = null;
  vsz = null;
  requestAnimationFrame(() => {
    wsz = null;
    vsz = null;
    renderAll();
  });
  return st;
}
function placeDrawer() {
  $('#drawer').style.bottom = '';
  $('#app').classList.toggle('docked', !!pane && phone.matches);
}
function openPane(p) {
  if (p === 'shot') return moveMode();
  if (PLAN.on && p && p !== 'set') planEnd();
  pickSheet(false);
  if (p === 'rig') {
    if (inspOn()) {
      if (isPro()) gearBox('rig');
      return;
    }
    openPane('cam');
    paneTab('cam', 'rig');
    return;
  } // 장비 is a tab of the camera now (old callers and the R key still ask for it by name)
  const mini = false;
  if (p === 'person' && selObj && selObj.kind === 'subj') poseK = castK = selObj.k;
  if (p === 'person') poseSig = '';
  if (p && !pane && small()) {
    let st = 'peek';
    if (!phone.matches)
      try {
        st = sessionStorage.getItem('previo.sheet') || 'peek';
      } catch (e) {}
    sheetStage(st);
  }
  const was = pane;
  pane = p;
  if (p) camMoveOn = false; // the sheet and the pad take turns
  $('#drawer').hidden = !p || mini;
  $('#app').classList.toggle('docked', !!p && !mini && phone.matches);
  $('#app').classList.toggle('paneon', !!p && !mini);
  document.querySelectorAll('.pane').forEach(x => (x.hidden = x.dataset.pane !== p));
  if (p && p !== was) sheetTop();
  if (p === 'person') syncPose();
  document
    .querySelectorAll('#rail button[data-pane]')
    .forEach(b => b.setAttribute('aria-pressed', b.dataset.pane === p));
  railMove();
  if (p) {
    $('#drawerTitle').textContent = PANES[p];
    $('#drawerIcon').innerHTML = $(`#rail button[data-pane="${p}"] svg`).outerHTML;
    placeDrawer();
  }
  // asking for a panel (C / L / T / H, a tab, the palette) beats the picked thing's view; autoInspect re-applies the picked view after this
  if (!p || (inspFocus && !inspFocus.startsWith(p + ':'))) {
    inspFocus = null;
    inspFocusSel = false;
  }
  inspRender();
  if (p && inspX && !inspFocus) {
    const first = inspList().find(k => k.startsWith(p + ':')),
      h = first && document.querySelector(`.psh[data-sec="${first}"]`);
    if (h)
      requestAnimationFrame(() => {
        inspScrollTo(h);
      });
  }
  try {
    if (state && state.shots && state.shots.length) syncShotPick();
  } catch (e) {}
  buildCheck();
  if (mode === 'mon') {
    vsz = null;
    drawMonitor();
    w2Soon();
  } else if (state && state.shots && state.shots.length && $('#startScreen').hidden) renderWorld();
  thumbStep();
}
let raf = 0,
  cardT = 0;
var evAim = new Map(),
  dimmed = false; // how bright each shot's face is meant to be (stops from normal); measured when the shot is first shown, after a dimmer and after an undo
function changed(commit, all) {
  if (play) stopPlay();
  // 간편 모드 never asks about exposure: every change is metered so that the face stays as bright as it was. Only a light's own dimmer is left alone: turning it down is meant to be seen
  if (commit && !isPro() && !play) {
    const s = cur();
    if (dimmed) evAim.set(s.id, faceLight(s).ev - darkAim(s));
    else fitExposure(s, aimOf(s));
  }
  if (commit) dimmed = false;
  {
    const k = kfShot();
    for (const s of commit ? state.shots : [cur()]) if (s !== k) endFollow(s);
  }
  nameMove(commit);
  save();
  if (commit) histCommit();
  if (all) {
    buildStrip();
    renderAll();
    updateBoardIfOpen();
    return;
  }
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    renderAll();
    clearTimeout(cardT);
    if (commit) {
      updateCurrentCard();
      updateBoardIfOpen();
    } else cardT = setTimeout(updateCurrentCard, 120);
  });
}
// Enter ends drawing and sets down what is in hand. It must not press the button that was clicked last as well (the list would hand out another one); a button reached by the keys keeps its own Enter
let tabbed = false; // the focus was last moved with Tab, not with the pointer (:focus-visible cannot tell: any key turns it on)
const keyOn = (e, q) => tabbed && e.target instanceof Element && !!e.target.closest(q);
function syncSaveState() {
  if (sharedView) saveState('저장 전 · 공유받은 프로젝트', 'bad');
  else if (!projId) saveState('');
  else if (!/저장/.test($('#saveState').textContent)) saveState('저장됨', 'ok');
}
// storyboard tab mirrors the board/edit switch in the header
function syncNav() {
  $('#navBoard').setAttribute('aria-pressed', view === 'board');
  const tb = $('#topBoard'),
    on = view === 'board'; // on a phone the one button leads to the board and back: it says where it goes
  if (tb.title !== (on ? '편집' : '스토리보드')) {
    tb.title = on ? '편집' : '스토리보드';
    tb.setAttribute('aria-label', tb.title);
    tb.innerHTML = $(on ? '#editBtn' : '#boardBtn').querySelector('svg').outerHTML + (on ? '편집' : '');
  }
  document.querySelectorAll('#dTabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.dpane === pane));
}
// numbers in the panels can be typed: tapping a slider's value (or the big lens value) puts a number field in its place.
// Enter or leaving the field applies it through the slider itself (clamped to its range), Esc cancels, an empty field changes nothing.
// a typed or shown number: the true minus (U+2212) reads as '-', a stop's T / f in front is dropped
const numTxt = t =>
  String(t || '')
    .trim()
    .replace(/\u2212/g, '-')
    .replace(/^[Tf]\s*/, '');
function numRange(out) {
  if (out.id === 'fOut') return $('#fRange');
  if (out.id === 'fdOut') return $('#fdRange');
  if (out.id === 'nOut') return $('#nRange');
  const r = out.previousElementSibling;
  if (!r || !r.matches('input[type=range]')) return null;
  // only a number that IS the slider's value (maybe with a unit: 40%, 12°): stops and clock times show something else
  const t = numTxt(out.textContent);
  if (!/^-?\d+(\.\d+)?\s*(mm|m|°|%|K|초|cm)?$/.test(t)) return null;
  return Math.abs(parseFloat(t) - +r.value) <= Math.max(0.51, +r.step || 1) ? r : null;
}
function numEdit(out) {
  const r = numRange(out);
  if (!r || r.disabled || (out.nextElementSibling && out.nextElementSibling.classList.contains('numedit'))) return;
  const isF = out.id === 'fOut',
    isD = out.id === 'fdOut',
    isN = out.id === 'nOut';
  const v0 = isF
      ? cur().f
      : isD
        ? cur().fd
        : isN
          ? cur().N
          : parseFloat(numTxt(out.textContent).replace(/[^\d.\-]/g, '')),
    inp = document.createElement('input');
  const neg = +r.min < 0 && !isF && !isD && !isN; // iPhone's decimal pad has no minus key
  inp.type = neg || isD ? 'text' : 'number';
  inp.inputMode = neg ? 'text' : 'decimal';
  if (neg) inp.pattern = '-?[0-9.]*';
  inp.className = 'numedit';
  inp.step = 'any';
  inp.enterKeyHint = 'done';
  if (isD && v0 >= 999) inp.value = '∞';
  else if (isFinite(v0)) inp.value = String(+v0.toFixed(2));
  const first = inp.value;
  inp.setAttribute('aria-label', (r.getAttribute('aria-label') || '값') + ' 직접 입력');
  out.style.display = 'none';
  out.after(inp);
  inp.focus();
  inp.select();
  const keep = () => {
    if (!inp.isConnected) {
      if (window.visualViewport) visualViewport.removeEventListener('resize', keep);
      return;
    }
    try {
      inp.scrollIntoView({ block: 'nearest' });
    } catch (e) {}
  };
  keep();
  if (window.visualViewport) visualViewport.addEventListener('resize', keep);
  let done = false;
  const end = apply => {
    if (done) return;
    done = true;
    if (window.visualViewport) visualViewport.removeEventListener('resize', keep);
    const t = inp.value.trim(),
      v = parseFloat(t);
    inp.remove();
    out.style.display = '';
    const inf = isD && /^(∞|inf)/i.test(t),
      w = inf ? 999 : parseFloat(numTxt(t));
    if (!apply || t === '' || t === first || !isFinite(w)) return;
    if (isF) lensView(); // the lens slider switches the view first, which re-syncs the slider: do that before the new value goes in
    if (isN) {
      const st = stopsFor(cur());
      let bi = 0;
      for (let i = 0; i <= +r.max; i++)
        if (Math.abs(Math.log(nAtThird(st, i) / w)) < Math.abs(Math.log(nAtThird(st, bi) / w))) bi = i;
      r.value = bi;
    } // the nearest stop
    else if (isD) {
      const P = curProf();
      r.value = clamp(Math.round((1 - RING.angle(P, Math.max(0.01, w)) / P.throw) * 1000), 0, 1000);
    }
    if (isF) {
      setF(clamp(w, F_MIN, F_MAX));
      changed(false);
      r.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    } // as typed, not the nearest step of the slider
    if (!isN && !isD) r.value = clamp(w, +r.min, +r.max);
    r.dispatchEvent(new Event('input', { bubbles: true }));
    r.dispatchEvent(new Event('change', { bubbles: true }));
  };
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      end(true);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      end(false);
    } else return;
    if (out.isConnected && out.tabIndex === 0) out.focus();
  }); // a keyboard user lands back on the value they typed
  inp.addEventListener('blur', () => end(true));
}
// C2 steppers (shot length, actor height) type their value too: the number between − and + opens a field
function c2Of(o) {
  if (!o) return null;
  if (o.id === 'mvTurnOut')
    return {
      name: '아크 각도',
      unit: '°',
      min: 15,
      max: 720,
      get: () => Math.round(Math.abs(canon(() => arcTurn(cur())))),
      set: v => setTurn((canon(() => arcTurn(cur())) < 0 ? -1 : 1) * v),
    };
  if (o.id === 'durOut')
    return {
      name: '샷 길이',
      unit: '초',
      min: 1,
      max: 120,
      get: () => cur().dur,
      set: v => {
        cur().dur = v;
        changed(true);
      },
    };
  if (CALL_C2[o.id]) {
    const c = CALL_C2[o.id],
      el = $('#' + c.id);
    return { name: c.name, unit: '분', min: +el.min, max: +el.max, get: () => +el.value, set: v => callSet(c.id, v) };
  }
  const card = o.closest('.hstep') && o.closest('.castcard');
  if (!card) return null;
  const k = card.dataset.k;
  return {
    name: '키',
    unit: 'cm',
    min: 90,
    max: 220,
    get: () => castHeight(k),
    set: v => {
      (state.cast[k] = state.cast[k] || { ...CAST0[k] }).height = v;
      changed(true, true);
    },
  };
}
function c2Edit(o) {
  const c = c2Of(o);
  if (!c || o.style.display === 'none') return;
  const inp = document.createElement('input');
  inp.type = 'number';
  inp.inputMode = c.dec ? 'decimal' : 'numeric';
  inp.className = 'numedit c2edit';
  inp.min = c.min;
  inp.max = c.max;
  inp.step = c.dec ? 'any' : 1;
  inp.value = c.get();
  inp.enterKeyHint = 'done';
  inp.setAttribute('aria-label', `${c.name} 직접 입력, ${c.min}~${c.max}${c.unit}`);
  o.style.display = 'none';
  o.after(inp);
  inp.focus();
  inp.select();
  let done = false;
  const end = ok => {
    if (done) return;
    done = true;
    const v0 = parseFloat(numTxt(inp.value)),
      v = c.dec ? +v0.toFixed(c.dec) : Math.round(v0);
    inp.remove();
    o.style.display = '';
    if (ok && Number.isFinite(v)) {
      const n = clamp(v, c.min, c.max);
      if (n !== v) toast(`${c.name}는 ${c.min}~${c.max}${c.unit} 사이예요`);
      if (n !== c.get()) c.set(n);
    }
    const back = o.isConnected ? o : null;
    if (back) back.focus();
  };
  inp.addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Enter') {
      e.preventDefault();
      end(true);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      end(false);
    }
  });
  inp.addEventListener('blur', () => end(true));
}
// the panels, the moving bar and the call sheet's form
const VAL_ROOTS = '#drawer, #kfBar, .cform';
