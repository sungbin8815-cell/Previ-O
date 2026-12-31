// The simple mode on a phone, the shot menu, and the checklist of the first time.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- 간편 모드 on a phone: a quieter 3D view ----------
   Only the view switch (three pictures: 3D · 모니터 · 탑) and the camera preview stay on the picture; full screen and the
   storyboard are in ☰, undo stays on the top bar. data-lite on a button is the word it carries here (the bridge reads it). Shot size and angle are already in the shot strip and the monitor readout; the camera tools live in the camera pane
   (the same buttons, by proxy); the compass shows only with the sun on. */
function liteOn() {
  return uiMode === 'simple' && small();
}
function syncLite() {
  const on = liteOn();
  document.documentElement.classList.toggle('lite', on);
  stripSelf();
  buildStrip();
  startRender();
  renderAll();
}

/* ---------- 간편 on a phone: the shot strip keeps play, ＋ 샷 and one ⋯ menu (복제 · 대본 · 삭제); the top bar keeps the
   menu, the title, undo (redo only once there is something to redo) and export. The hidden buttons stay; the menu presses them. ---------- */
function shotMenu(o) {
  const m = $('#shotMenu'),
    b = $('#shotMore');
  m.hidden = !o;
  b.setAttribute('aria-expanded', String(o));
  if (!o) return;
  toastClear(); // (a message would stand over it)
  const r =
      (b.previousElementSibling && b.previousElementSibling.classList.contains('ax-host')
        ? b.previousElementSibling.firstElementChild
        : b) || b,
    br = r.getBoundingClientRect();
  m.style.right = Math.max(8, innerWidth - br.right) + 'px';
  m.style.bottom = Math.max(8, innerHeight - br.top + 8) + 'px';
  const f = m.querySelector('button');
  if (f) f.focus();
}

/* ---------- the first time, on every screen and in both modes: one checklist, one step at a time ----------
   One line over the picture says what to do now and a white ring marks where. A step ticks itself off when it is done and the next
   one takes its place; the whole list opens only on a tap. When all four are done the line offers the 9-chapter tutorial. It takes
   the place of the old five-stop guide (previo.guide1) and the phone-only list (previo.start3): anyone with either record, or who
   has started the tutorial (framecontis.tour2), is not asked again. (var: syncLite may ask before this block has run.) */
var START_KEY = 'previo.start4',
  startSt = null,
  startBase = null,
  startIv = 0,
  startLoop = false;
const startMonPane = () => multi() && vpCamPane() >= 0; // the monitor is already one of the panes on a wide screen
const startTwin = id => seenOf($('#' + id)) || $('#' + id);
// t: its name in the list · s: the line over the picture · p: one sentence more, in the list · at: what the ring stands on
var START = [
  {
    k: 'subj',
    t: '인물 옮기기',
    s: () => '인물을 끌어 옮겨 보세요',
    p: () => '3D에서 인물을 끌어 원하는 자리에 놓아요.',
    at: () => 'A',
  },
  {
    k: 'mon',
    t: '모니터 보기',
    s: () => (startMonPane() ? '카메라를 끌어 구도를 바꿔 보세요' : '모니터로 바꿔 보세요'),
    p: () => (startMonPane() ? '모니터 칸이 카메라에 찍히는 화면이에요.' : '카메라에 찍히는 화면이 나와요.'),
    at: () =>
      startMonPane()
        ? 'cam'
        : document.querySelectorAll('.ov-tl .astryx-segmented-control-item')[1] || $('#modeSeg [data-mode="mon"]'),
  },
  {
    k: 'shot',
    t: '샷 추가',
    s: () => `「${liteOn() ? '＋ 다음 컷' : '＋ 샷'}」을 눌러 보세요`,
    p: () => '지금 구도에서 이어지는 컷이 생겨요.',
    at: () => startTwin('addBtn'),
  },
  {
    k: 'board',
    t: '보드 보기',
    s: () => (liteOn() ? '스토리보드를 열어 보세요' : '보드를 열어 보세요'),
    p: () => '만든 컷이 콘티 한 장에 모여요.',
    at: () =>
      liteOn()
        ? $('#appMenu').hidden
          ? startTwin('appMenuBtn')
          : $('#appBoard')
        : phone.matches
          ? startTwin('topBoard')
          : startTwin('boardBtn'),
  },
];
const startStep = () => START.find(x => !startSt.done.includes(x.k));
function startLoad() {
  let raw = null;
  try {
    raw = localStorage.getItem(START_KEY);
    startSt = JSON.parse(raw || 'null');
  } catch (e) {}
  if (!startSt || !Array.isArray(startSt.done)) {
    let seen = false;
    try {
      seen = ['previo.guide1', 'previo.start3', 'framecontis.tour2'].some(k => localStorage.getItem(k) != null);
    } catch (e) {}
    startSt = { done: [], off: seen };
    if (seen) startSave();
  }
}
function startSave() {
  try {
    localStorage.setItem(START_KEY, JSON.stringify(startSt));
  } catch (e) {}
}
const startAll = () => !!startSt && START.every(x => startSt.done.includes(x.k));
// on: this project has a checklist going (also while its finish card waits to be closed); shown: on, and the edit screen is up
function startOnNow() {
  return !!startSt && !!startBase && !startSt.off && $('#startScreen').hidden && !isTutScene() && !sharedView;
}
function startActive() {
  return startOnNow() && view === 'edit';
}
function startBaseline() {
  const s = cur();
  startBase = s ? { a: [s.A.x, s.A.z], c: [s.cam.x, s.cam.z, s.cam.pan, s.cam.tilt], n: state.shots.length } : null;
}
function startRender() {
  const box = $('#startList');
  if (!box) return;
  const live = startOnNow(),
    on = live && view === 'edit';
  box.hidden = !on;
  document.documentElement.classList.toggle('startlist', on);
  if (live) {
    if (!startIv) startIv = setInterval(startCheck, 500);
  } else {
    clearInterval(startIv);
    startIv = 0;
  }
  if (!on) {
    startOpen(false);
    placeKf();
    return;
  }
  const d = startSt.done,
    now = startStep(),
    say = now ? now.s() : phone.matches ? '다 익혔어요' : '기본은 다 익혔어요';
  $('#startN').textContent = `${d.length}/${START.length}`;
  $('#startN').hidden = !now;
  if ($('#startNow').textContent !== say) $('#startNow').textContent = say; // said aloud only when it changes
  $('#startTut').hidden = !!now;
  $('#startList').classList.toggle('fin', !now);
  $('#startItems').innerHTML = START.map(
    x =>
      `<li class="${d.includes(x.k) ? 'ok' : x === now ? 'now' : ''}"><i aria-hidden="true"></i><span><b>${x.t}</b>${x === now ? `<small>${x.p()}</small>` : ''}</span></li>`,
  ).join('');
  placeKf();
  if (!startLoop) {
    startLoop = true;
    requestAnimationFrame(startPoint);
  }
}
// the ring follows what the step points at; it steps aside while something covers the picture
function startPoint() {
  const dot = $('#startDot'),
    st = startActive() && !startAll() ? startStep() : null;
  if (!st) {
    dot.hidden = true;
    startLoop = false;
    return;
  }
  const covered =
    !$('#startCard').hidden ||
    !$('#xMenu').hidden ||
    (!$('#appMenu').hidden && st.k !== 'board') ||
    (pane && phone.matches) ||
    wDrag ||
    play ||
    document.querySelector('.modal:not([hidden]),.cmdk:not([hidden])');
  let r = null;
  if (!covered) {
    const at = st.at();
    if (at === 'A' || at === 'cam') r = setSpot(at);
    else {
      const b = at && at.getBoundingClientRect();
      if (b && b.width)
        r = {
          x: b.left + (st.k === 'board' && liteOn() && !$('#appMenu').hidden ? b.width - 28 : b.width / 2),
          y: b.top + b.height / 2,
        };
    }
  }
  dot.hidden = !r;
  dot.classList.toggle('drag', !!r && (st.at() === 'A' || st.at() === 'cam'));
  if (r) dot.style.transform = `translate(${Math.round(r.x)}px,${Math.round(r.y)}px)`;
  requestAnimationFrame(startPoint);
}
function startCheck() {
  if (fp || play) return;
  /* the focus practice puts a scene of its own in place, and what plays moves by itself: nothing in them counts */ if (
    !startOnNow()
  )
    return startRender();
  if ($('#startList').hidden !== (view !== 'edit')) {
    startRender();
    if (view === 'edit' && startAll()) toastClear();
  } // back from the board: the line says it is finished and offers the tutorial, so the message goes
  if (startAll()) return;
  const s = cur();
  if (!s) return;
  const d = startSt.done;
  const tick = k => {
    if (d.includes(k)) return;
    d.push(k);
    startSave();
    if (startAll() && view !== 'edit')
      toast('기본은 다 익혔어요', { action: () => $('#startTut').click(), label: '튜토리얼 이어 하기' });
    startRender();
  };
  if (Math.hypot(s.A.x - startBase.a[0], s.A.z - startBase.a[1]) > 0.2) tick('subj');
  const camMoved =
    Math.hypot(s.cam.x - startBase.c[0], s.cam.z - startBase.c[1]) > 0.2 ||
    Math.abs(s.cam.pan - startBase.c[2]) > 3 ||
    Math.abs(s.cam.tilt - startBase.c[3]) > 3;
  if ((view === 'edit' && mode === 'mon' && !multi()) || (startMonPane() && camMoved)) tick('mon');
  if (state.shots.length > startBase.n) tick('shot');
  if (view === 'board') tick('board');
}
function startOpen(o) {
  const c = $('#startCard');
  if (!c) return;
  c.hidden = !o;
  $('#startChip').setAttribute('aria-expanded', String(o));
  document.documentElement.classList.toggle('startopen', o);
}
