// Tutorial: chapters, missions, the guide's plate and its ring.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- tutorial: short chapters, each a row of small missions ----------
   One line says what to do, a ring stands on the thing to use, and the next mission comes by itself once this one is done. 간편 has four
   chapters (the camera, the lens, the set and its light, the cuts), 프로 six that go on to exposure, supports and the deliverables. A mission
   inside a panel leads there by itself: the ring stands on the tool, then on its tab, then on the control. Every mission can be skipped, and
   ✕ puts the tutorial away where it is; 「이어 하기」 picks it up there.
   A step: t its name · p the one line (or a function of now) · el / at what the ring stands on ('A' and 'cam' are drawn in 3D) · go what is
   made ready first · test when it is done, against q, the shot as it was when the step began. */
let tutHits = new Set();
const tutHeld = new Set(); // buttons pressed since the step began (for "press this"); fingers and mouse buttons held down now
const lensEq = () => optics(cur()).eq,
  sizeNow = () => autoSize(cur(), optics(cur())),
  angNow = () => autoAngle(cur()).k;
// what a step compares against, taken when it starts
const tutSnap = () => {
  const s = cur(),
    L = shotLights(s);
  return {
    cam: { ...s.cam },
    N: s.N,
    A: { x: s.A.x, z: s.A.z },
    n: subjKeys(s).length,
    props: state.set.props.length,
    at: propsAt(),
    lights: L.length,
    dim: dimsNow(),
    lxz: L.map(l => `${l.x},${l.z}`).join(),
    py: state.set.room ? state.set.room.py : 0,
    tod: todOf(),
    shots: state.shots.length,
  };
};
const propsAt = () => state.set.props.map(o => `${o.x},${o.z},${o.yaw}`).join(),
  dimsNow = () =>
    shotLights(cur())
      .map(l => l.dim)
      .join();
const camFar = q => Math.hypot(cur().cam.x - q.cam.x, cur().cam.z - q.cam.z);
// ready for a mission in the 3D view, or in the monitor: a phone's sheet goes down; with three views the pane is picked instead
const tutClear = () => {
  if (pane && !inspOn()) openPane(null);
};
const tut3d = () => {
  tutClear();
  if (mode !== '3d') setMode('3d');
  if (multi() && VP.hot !== VP.act) {
    VP.hot = VP.act;
    vpLayout();
  }
};
const tutMon = () => {
  tutClear();
  const c = multi() ? vpCamPane() : -1;
  if (c >= 0) {
    if (VP.hot !== c) {
      VP.hot = c;
      vpLayout();
    }
  } else if (mode !== 'mon') setMode('mon');
};
// the way into a panel: its tool, its tab (on a computer the section's title), then the control itself
const tutNow = v => (typeof v === 'function' ? v() : v);
const railOf = p => `#rail [data-pane="${p}"]`,
  secSel = (p, box) => (inspX ? `.psh[data-sec="${p}:${box}"]` : `.pane[data-pane="${p}"] .ptabs [data-tab="${box}"]`);
const secOpen = (p, box) => {
  if (!inspX) return secOf(p, paneTabSel[p]) === box;
  const h = document.querySelector(secSel(p, box));
  return !!h && h.getAttribute('aria-expanded') === 'true' && h.getBoundingClientRect().height > 0;
};
const tutLead = (p, t, el) => () => {
  if (t === 'rig' && inspX) return gearK === 'rig' ? tutNow(el) : '#gearBar [data-gear="rig"]';
  if (pane !== p) return railOf(p);
  if (secOpen(p, secOf(p, t))) return tutNow(el);
  const q = secSel(p, secOf(p, t)),
    back = `.pane[data-pane="${p}"] [data-back]`;
  return !tutSeen(q) && tutSeen(back) ? back : q;
}; // a picked piece shows its own page: first back to the list
const tutValue = (v, el) =>
  tutLead('cam', 'lens', () => (!isPro() || camCv === v ? tutNow(el) : `#camVals [data-cv="${v}"]`)); // 프로: the value is picked on the board first
function lessons() {
  const pro = isPro(),
    three = multi(),
    pad = !matchMedia('(hover:hover) and (pointer:fine)').matches; // pad: the round pad and the lever stand in the monitor
  const lens = tutValue('lens', '#fRange'),
    keepFold = '.csub[data-tab="lens"] > details';
  let end0 = null;
  const S = {
    subj: {
      t: '인물 옮기기',
      p: '인물을 끌어 다른 자리에 놓아요.',
      at: 'A',
      go: tut3d,
      test: q => Math.hypot(cur().A.x - q.A.x, cur().A.z - q.A.z) > 0.2,
    },
    mon: three
      ? {
          t: '모니터 칸 고르기',
          p: '모니터 칸을 눌러요. 이제 키보드로 카메라를 움직여요.',
          el: '#view',
          go: tut3d,
          test: () => monFocus(),
        }
      : {
          t: '모니터 보기',
          p: '모니터로 바꿔요. 카메라에 찍히는 화면이에요.',
          el: '#modeSeg [data-mode="mon"]',
          go: tut3d,
          test: () => mode === 'mon',
        },
    near: {
      t: '다가가기',
      p: pad ? '둥근 패드의 위쪽을 누르고 있어요.' : 'W를 누르고 있어요. S는 뒤, A와 D는 옆이에요.',
      el: pad ? '#movePad .mp-f svg' : '#view',
      go: tutMon,
      test: q => camFar(q) > 0.4,
    },
    lift: {
      t: '높이 바꾸기',
      p: pad ? '높이 레버의 아래쪽을 눌러 카메라를 낮춰요.' : 'Q를 눌러 카메라를 낮춰요. E는 올려요.',
      el: pad ? '#movePad .mp-d svg' : '#view',
      go: tutMon,
      test: q => Math.abs(cur().cam.y - q.cam.y) > 0.2,
    },
    look: {
      t: '방향 돌리기',
      p: '화면을 끌어 인물을 가운데에 놓아요.',
      el: '#view',
      go: tutMon,
      test: q => Math.abs(cur().cam.pan - q.cam.pan) + Math.abs(cur().cam.tilt - q.cam.tilt) > 2,
    },
    room: {
      t: '방 크기',
      p: '방을 15평으로 넓혀요. 벽에 붙은 창도 따라가요.',
      el: tutLead('set', 'room', () =>
        deckOn() && (deckAt.room || '방 크기') !== '방 크기' ? '[data-dkb="방 크기"]' : '#roomSeg',
      ),
      go: tut3d,
      test: q => (state.set.room ? state.set.room.py : 0) !== q.py,
    },
    prop: {
      t: '소품 놓기',
      p: () =>
        !placing
          ? '목록에서 의자나 탁자를 하나 골라요.'
          : pad
            ? '놓을 자리를 누르고 「놓기」를 눌러요.'
            : '놓을 자리를 클릭해요. R을 누르면 돌아가요.',
      el: () => (placing ? '#placeBar' : tutLead('set', 'add', '#propAdd')()),
      test: q => state.set.props.length > q.props,
    },
    tod: {
      t: '시간 바꾸기',
      p: '시간대를 바꿔요. 창밖의 빛이 달라져요.',
      el: tutLead('light', 'sky', '#todSeg'),
      test: q => todOf() !== q.tod,
    },
    shot: {
      t: '다음 컷',
      p: '「＋ 샷」을 눌러요. 지금 구도에서 이어져요.',
      el: '#addBtn',
      go: tut3d,
      test: q => state.shots.length > q.shots,
    },
    dolly: {
      t: '무빙',
      p: '「무빙」을 눌러요. 시작은 지금 구도예요.',
      el: () => (moveOn ? null : railOf('shot')),
      test: () => moveOn,
    },
    play: {
      t: '재생',
      p: '재생을 눌러 움직임을 봐요.',
      el: '#playBtn',
      go: tutClear,
      test: () => !!play || tutHits.has('playBtn'),
    },
    board: {
      t: '스토리보드',
      p: '스토리보드를 열어요. 만든 컷이 한 장에 모여요.',
      el: '#topBoard,#boardBtn',
      go: tutClear,
      test: () => view === 'board',
    },
    out: {
      t: '내보내기',
      p: '「내보내기」를 눌러요. 인쇄, 링크, 표로 보낼 수 있어요.',
      el: '#exportBtn',
      test: () => !$('#xMenu').hidden,
      hold: 1600,
    },
  };
  if (!pro)
    return [
      { id: 's1', t: '카메라와 인물', steps: [S.mon, S.near, S.lift, S.look, S.subj] },
      {
        id: 's2',
        t: '렌즈와 샷 크기',
        steps: [
          {
            t: '망원 렌즈',
            p: '렌즈 눈금을 「망원」까지 밀어요. 좁은 곳이 크게 보여요.',
            el: lens,
            go: tutMon,
            test: () => lensEq() >= 75,
          },
          {
            t: '광각 렌즈',
            p: '이번에는 「광각」까지 밀어요. 방이 넓게 들어와요.',
            el: lens,
            test: () => lensEq() <= 30,
          },
          {
            t: '샷 크기',
            p: '「클로즈업」으로 옮겨요. 카메라가 알맞은 자리로 가요.',
            el: tutLead('cam', 'dist', '#shotPickS .spsize'),
            test: () => ['ECU', 'CU', 'MCU'].includes(sizeNow()),
          },
          {
            t: '앵글',
            p: '「로우」를 눌러요. 카메라가 아래에서 올려다봐요.',
            el: tutLead('cam', 'dist', '#shotPickS [data-sangle="LOW"]'),
            test: () => angNow() === 'LOW',
          },
        ],
      },
      {
        id: 's3',
        t: '세트와 빛',
        steps: [
          S.room,
          S.prop,
          S.tod,
          {
            t: '조명 밝기',
            p: '조명 하나를 어둡게 내려요.',
            el: tutLead('light', 'placed', '#lightList'),
            test: q => dimsNow() !== q.dim,
          },
        ],
      },
      { id: 's4', t: '컷 이어 붙이기', steps: [S.shot, S.dolly, S.play, S.board, S.out] },
    ];
  return [
    {
      id: 'p1',
      t: '카메라 움직이기',
      steps: [
        S.mon,
        S.near,
        S.lift,
        S.look,
        {
          t: '3D에서 끌기',
          p: '3D에서 카메라를 끌어 옮겨요. 높이는 그대로예요.',
          at: 'cam',
          go: () => {
            tut3d();
            if (camMove !== 'free') setCamMove('free');
            camSel = true;
            renderWorld();
          },
          test: q => camFar(q) > 0.2,
        },
        {
          t: '인물 겨누기',
          p: `「A 보기」를 눌러요. 카메라가 인물 쪽으로 돌아요.${pad ? '' : ' (U)'}`,
          el: () =>
            tutSeen('#palette [data-tool="aimA"]') ||
            tutSeen('#aimA') ||
            tutLead('cam', 'dist', '.sppair.aim [data-press="#aimA"]')(),
          go: tut3d,
          test: () => tutHits.has('aimA'),
        },
        ...(vcamOK()
          ? [
              {
                t: '가상캠',
                p: () => (vcam.on ? '폰을 들고 좌우로 돌려 봐요.' : '「가상캠」을 켜요. 폰이 카메라가 돼요.'),
                el: '#gVcam',
                go: tutMon,
                vcam: true,
                test: q => vcam.on && Math.abs(cur().cam.pan - q.cam.pan) > 3,
              },
            ]
          : []),
      ],
    },
    {
      id: 'p2',
      t: '렌즈와 노출',
      steps: [
        { t: '광각 렌즈', p: '초점거리를 24mm 근처로 내려요.', el: lens, go: tutMon, test: () => lensEq() <= 28 },
        {
          t: '샷 크기 유지',
          p: () =>
            deckOn()
              ? '「⋯」를 누르고 「샷 크기 유지」를 켜요.'
              : '「세부 설정」에서 「샷 크기 유지」를 켜요.',
          el: tutValue('lens', () => ($(keepFold).open ? '#keepSeg' : keepFold + ' > summary')),
          test: () => state.keepSize === true,
        },
        {
          t: '망원 렌즈',
          p: '85mm 근처로 올려요. 인물은 그대로, 배경만 커져요.',
          el: lens,
          go: () => {
            if (deckOn()) $(keepFold).open = false; // on a phone the fold stands where the ring is
          },
          test: () => lensEq() >= 78,
        },
        {
          t: '조리개',
          p: '조리개를 바꿔요. 숫자가 작을수록 배경이 흐려져요.',
          el: tutValue('iris', '#nRange'),
          test: q => Math.abs(cur().N - q.N) > 0.05,
        },
        {
          t: '자동 노출',
          p: '「자동 노출」을 눌러 인물 얼굴에 밝기를 맞춰요.',
          el: tutValue('iris', '#autoExpBtn'),
          test: () => tutHits.has('autoExpBtn'),
        },
      ],
    },
    {
      id: 'p3',
      t: '세트와 인물',
      steps: [
        S.room,
        {
          t: '인물 추가',
          p: '인물을 한 사람 더해요.',
          el: tutLead('person', 'cast', '#castList'),
          test: q => subjKeys(cur()).length > q.n,
        },
        S.prop,
        {
          t: '소품 옮기기',
          p: '안락의자를 눌러 고른 뒤 끌어 옮겨요.',
          el: '#world',
          at: () => (state.set.props.find(o => o.type === 'armchair' && setSpot(o.id)) || {}).id,
          go: () => {
            tut3d();
            selObj = null;
            syncSet();
            syncBars();
          },
          test: q => propsAt() !== q.at,
        },
      ],
    },
    {
      id: 'p4',
      t: '조명',
      steps: [
        {
          t: '조명 놓기',
          p: () => (placing ? '놓을 자리와 비출 곳을 차례로 눌러요.' : '조명 기구를 하나 골라요.'),
          el: () => (placing ? '#placeBar' : tutLead('light', 'add', '#fxAdd')()),
          go: tut3d,
          test: q => shotLights(cur()).length > q.lights,
        },
        {
          t: '조명 밝기',
          p: '놓은 조명의 밝기를 바꿔요.',
          el: tutLead('light', 'placed', '#lightEdit,#lightList'),
          test: q => dimsNow() !== q.dim,
        },
        {
          t: '조명 옮기기',
          p: '조명을 끌어 옮겨요. 얼굴에 지는 그림자를 봐요.',
          el: '#world',
          at: () =>
            shotLights(cur())
              .map(l => l.id)
              .reverse()
              .find(setSpot),
          go: tut3d,
          test: q =>
            shotLights(cur())
              .map(l => `${l.x},${l.z}`)
              .join() !== q.lxz,
        },
        S.tod,
      ],
    },
    {
      id: 'p5',
      t: '장비와 무빙',
      steps: [
        S.shot,
        {
          t: '달리',
          p: '장비에서 달리를 골라요.',
          el: tutLead('cam', 'rig', '#rigList'),
          test: () => /^dolly/.test(cur().rig || ''),
        },
        S.dolly,
        // the end of a move is the shot's own camera while it is being set, so the drag is measured from where the end stood
        {
          t: '끝 위치',
          p: () =>
            kf !== 'end'
              ? '「끝」을 눌러요. 움직임이 끝나는 자리예요.'
              : mode !== 'mon' || three
                ? '카메라를 끌어요. 여기까지 움직여요.'
                : pad
                  ? '패드로 카메라를 옮겨요. 여기까지 움직여요.'
                  : 'W A S D로 카메라를 옮겨요. 여기까지 움직여요.',
          el: () =>
            kf !== 'end' ? '#kfSeg [data-kf="end"]' : mode === 'mon' && !three ? (pad ? '#movePad' : '#view') : null,
          at: () => (kf === 'end' && (mode !== 'mon' || three) ? 'cam' : null),
          go: () => {
            end0 = null;
            tut3d();
          },
          test: () => {
            const c = cur().cam;
            if (kf !== 'end') {
              end0 = null;
              return false;
            }
            if (!end0) {
              end0 = { x: c.x, z: c.z };
              camSel = true;
              renderWorld();
              return false;
            }
            return Math.hypot(c.x - end0.x, c.z - end0.z) > 0.2;
          },
        },
        S.play,
      ],
    },
    {
      id: 'p6',
      t: '콘티와 내보내기',
      steps: [
        { t: '전체 재생', p: '「전체 재생」을 눌러 처음부터 봐요.', el: '#seqBtn', go: tutClear, test: () => !!seq },
        S.board,
        S.out,
      ],
    },
  ];
}
// what is finished, and where the tutorial was put away (both kept on this device). Whoever finished the nine chapters of before has finished these
let lessonDone = new Set(),
  tutPause = null;
const tutKeep = (k, v) => {
  try {
    if (v == null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
};
const tutAt = L => {
  const p = tutPause && L.find(l => l.id === tutPause.id && tutPause.i < l.steps.length);
  return p ? { l: p, i: tutPause.i } : { l: L.find(l => !lessonDone.has(l.id)) || L[0], i: 0 };
};
let lessonCur = null,
  TOUR = [],
  tourI = -1,
  tourLoop = false,
  tourPoll = 0,
  tourNext = 0;
var tutTop = 0; // px of the stage the plate takes at its top (a phone's monitor and small picture stand below it); var: the first layout runs before this line
// ✕, or leaving the tutorial scene: put away where it stands
function tutStop() {
  clearInterval(tourPoll);
  clearTimeout(tourNext);
  if (lessonCur && tourI >= 0 && tourI < TOUR.length) {
    tutPause = { id: lessonCur.id, i: tourI };
    tutKeep('previo.tutpause', tutPause);
  }
  tutHide();
  lessonCur = null;
  tourI = -1;
  if (vcam.on) vcamToggle();
  syncQuests();
}
function tutHide() {
  $('#coach').hidden = true;
  tutMark(null);
  document.documentElement.classList.remove('tut');
  if (tutTop) {
    tutTop = 0;
    document.documentElement.style.setProperty('--tut-h', '0px');
    vsz = null;
    drawMonitor();
  }
}
// the list of chapters: one button that starts or goes on, and a row for each chapter
function syncQuests() {
  const L = lessons(),
    n = L.filter(l => lessonDone.has(l.id)).length,
    all = n >= L.length,
    at = tutAt(L),
    going = n > 0 || !!(tutPause && at.i);
  $('#questN').textContent = all ? '' : `${n}/${L.length}`;
  $('#questBtn').style.setProperty('--qp', Math.round((n / L.length) * 100));
  $('#questBtn').classList.toggle('done', all);
  $('#questSum').textContent = all
    ? '모두 마쳤어요. 다시 볼 장을 고르세요.'
    : `한 장에 1~2분이에요. 연습용 장면에서 해요.`;
  $('#questGo').textContent = all
    ? '처음부터 다시'
    : going
      ? `이어 하기 · ${L.indexOf(at.l) + 1}장${at.i ? ` ${at.i + 1}단계` : ''}`
      : '시작하기';
  $('#tutRestart').hidden = all || !going;
  $('#questList').innerHTML = L.map((l, i) => {
    const ok = lessonDone.has(l.id);
    return `<li><button type="button" data-q="${l.id}"${ok ? ' class="ok"' : ''}><i aria-hidden="true">${i + 1}</i><span>${l.t}</span><small>${ok ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span class="sr">마침</span>' : l.steps.length + '단계'}</small></button></li>`;
  }).join('');
}
function questCard(open) {
  const c = $('#questCard');
  c.hidden = !open;
  $('#questBtn').setAttribute('aria-expanded', open);
  if (open) {
    syncQuests();
    $('#questGo').focus({ preventScroll: true });
  }
}
// from the start, or on from where it was left; the tutorial scene is made fresh, or opened as it was
async function startCourse(restart) {
  try {
    localStorage.setItem('framecontis.tour2', '1');
  } catch (e) {}
  if (restart) {
    lessonDone = new Set();
    tutPause = null;
    tutKeep('previo.lessons', []);
    tutKeep('previo.tutpause', null);
  }
  const r = !restart && projects().find(p => p.title === TUT_SET.name),
    at = tutAt(lessons());
  if (!(r && (await openProject(r.id)))) {
    newFromPreset(TUT_SET, TUT_SET.name);
    state.meta.tut = true;
    save();
  }
  setTimeout(() => startLesson(at.l.id, at.i), 450);
}
function startLesson(id, at = 0) {
  const l = lessons().find(x => x.id === id);
  if (!l) return;
  tutPause = null;
  tutKeep('previo.tutpause', null);
  if (!at && !sizeNow()) shotPlace({ size: 'FS' }); // a chapter begins with someone in the picture
  lessonCur = l;
  TOUR = l.steps;
  tour(Math.min(at, l.steps.length - 1));
}

/* ---------- the guide's plate and its ring ---------- */
// what a person sees of a control: one the bridge redraws stands in front of the original
function seenOf(e) {
  if (!e) return null;
  const c1 = e.id && document.querySelector(`.ax-c1-x [data-c1="${e.id}"]`);
  if (c1) return c1.closest('.ax-c1-x').firstElementChild ? c1 : e;
  const l = e.closest('.ax-legacy'),
    h = l && l.previousElementSibling;
  if (!h || !h.classList.contains('ax-host')) return e;
  if (l === e) return h.firstElementChild || e;
  const from = [...l.querySelectorAll(':scope > button')].filter(
      b => !b.hidden && getComputedStyle(b).display !== 'none',
    ),
    to = h.querySelectorAll('[role=radio],[role=tab],button');
  return to[from.indexOf(e)] || h.firstElementChild || e;
}
const seenAt = q => {
  for (const e of q ? document.querySelectorAll(q) : []) {
    if (e.closest('[hidden]')) continue;
    const s = seenOf(e),
      r = s.getBoundingClientRect();
    if (r.width > 2 && r.height > 2) return s;
  }
  return null;
};
const tutSeen = q => seenAt(q) && q;
// the ring: a breathing circle on a button or a figure (the same as the first guide's), an outline round something larger
function tutMark(r, drag) {
  const dot = $('#startDot'),
    box = $('#tourRing'),
    big = r && (r.w > 120 || r.h > 76);
  dot.hidden = !r || !!big;
  box.hidden = !r || !big;
  if (!r) return;
  if (big) Object.assign(box.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' });
  else {
    dot.classList.toggle('drag', !!drag);
    dot.style.transform = `translate(${Math.round(r.x + r.w / 2)}px,${Math.round(r.y + r.h / 2)}px)`;
  }
}
// where a thing of the 3D view stands on the screen: person A, the camera, or a light or piece by its id
const setSpot = at => {
  const w = $('#world').getBoundingClientRect(),
    h =
      mode !== 'mon' &&
      worldHandles.find(x =>
        at === 'A'
          ? x.t === 'subj' && x.k === 'A'
          : at === 'cam'
            ? x.t === 'cam'
            : x.id === at && (x.t === 'light' || x.t === 'obj'),
      ),
    p = h && at === 'cam' ? gizmoSpot : h;
  return p && p.x > 0 && p.y > 0 && p.x < w.width && p.y < w.height
    ? { x: w.left + p.x, y: w.top + p.y, w: 0, h: 0 }
    : null;
};
function tutPlace() {
  const st = TOUR[tourI],
    co = $('#coach');
  if (co.hidden) {
    tourLoop = false;
    return;
  }
  let r = null;
  const at = st && tutNow(st.at);
  if (at) r = setSpot(at);
  else if (st) {
    const e = seenAt(tutNow(st.el));
    if (e) {
      let b = e.getBoundingClientRect();
      const d = e.closest('.db'),
        c = d ? d.getBoundingClientRect() : { left: 2, top: 2, right: innerWidth - 2, bottom: innerHeight - 2 };
      const x = Math.max(b.left - 4, c.left),
        y = Math.max(b.top - 4, c.top);
      b = { x, y, w: Math.min(b.right + 4, c.right) - x, h: Math.min(b.bottom + 4, c.bottom) - y };
      if (b.w > 8 && b.h > 8) r = b;
    }
  }
  const busy = !!wDrag || tutHeld.size > 0;
  tutMark(busy ? null : r, at); // while a finger is on it the ring steps aside
  // the plate stands where the first guide does, under the view switch; when that would cover the target it goes to the foot of the picture
  const board = view === 'board',
    s = (board ? $('#board') : $('#stage')).getBoundingClientRect(),
    desk = vpRoom(),
    L = s.left + (desk ? 12 : 0),
    T = s.top + (board ? 8 : !desk ? 44 : multi() ? 44 : 60),
    W = desk ? 340 : s.width,
    H = co.offsetHeight;
  const low = !!r && !board && r.x < L + W && r.x + r.w > L && r.y < T + H && r.y + r.h > T + 8 && r.h < s.height * 0.5;
  const ob = $('#objBar'),
    y = low ? s.bottom - viewCov - H - (desk ? 12 : ob.hidden ? 0 : ob.offsetHeight) : T;
  co.style.transform = `translate(${Math.round(L)}px,${Math.round(y)}px)`;
  co.style.width = Math.round(W) + 'px';
  const h = low || board ? 0 : H;
  if (h !== tutTop) {
    tutTop = h;
    document.documentElement.style.setProperty('--tut-h', h + 'px');
    if (!desk) {
      vsz = null;
      drawMonitor();
    }
  }
  if (st && typeof st.p === 'function' && !co.classList.contains('ok')) {
    const t = st.p();
    if ($('#coachP').textContent !== t) $('#coachP').textContent = t;
  }
  requestAnimationFrame(tutPlace);
}
function tutSay(t, p, n, act) {
  const co = $('#coach');
  co.classList.remove('ok');
  $('#coachT').textContent = t;
  $('#coachP').textContent = p;
  $('#coachN').textContent = n;
  const a = $('#coachAct');
  a.hidden = !act;
  $('#coachSkip').hidden = !!act;
  if (act) {
    a.textContent = act.label;
    a.onclick = act.run;
  }
  co.hidden = false;
  document.documentElement.classList.add('tut');
  if (!tourLoop) {
    tourLoop = true;
    requestAnimationFrame(tutPlace);
  }
}
function tour(i) {
  tourI = i;
  clearInterval(tourPoll);
  clearTimeout(tourNext);
  const l = lessonCur;
  if (!l || i < 0) return tutHide();
  $('#coachBar').style.width = Math.round((100 * Math.min(i, TOUR.length)) / TOUR.length) + '%';
  if (i >= TOUR.length) return tutDone(l);
  const st = TOUR[i];
  if (vcam.on && !st.vcam) vcamToggle(); // the virtual camera only runs during its own mission
  if (st.go)
    try {
      st.go();
    } catch (e) {}
  tutHits = new Set();
  tutSay(st.t, tutNow(st.p), `${i + 1}/${TOUR.length}`);
  // the control, if it sits down a scrolling panel, is brought into view
  const show = () => {
    const e = seenAt(tutNow(st.el)),
      d = e && e.closest('.db');
    if (!d) return;
    const a = e.getBoundingClientRect(),
      b = d.getBoundingClientRect();
    if (a.top < b.top || a.top > b.bottom - 48)
      try {
        e.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } catch (x) {}
  };
  const q = tutSnap(),
    ok = () => {
      try {
        return !!st.test(q);
      } catch (e) {
        return false;
      }
    };
  const done = ms => {
    clearInterval(tourPoll);
    $('#coach').classList.add('ok');
    $('#coachP').textContent = '됐어요.';
    tourNext = setTimeout(() => {
      if (tourI === i && lessonCur === l) tour(i + 1);
    }, st.hold || ms);
  };
  if (ok()) return done(500); // already so
  let was = '';
  tourPoll = setInterval(() => {
    if (tourI !== i || $('#coach').hidden) return clearInterval(tourPoll);
    const el = String(tutNow(st.el));
    if (el !== was) {
      was = el;
      show();
    }
    if (!tutHeld.size && !mvKeys.size && ok()) done(900);
  }, 200);
}
// the end of a chapter: what comes next is offered, not started by itself
function tutDone(l) {
  lessonDone.add(l.id);
  tutKeep('previo.lessons', [...lessonDone]);
  syncQuests();
  xMenu(false);
  const L = lessons(),
    k = L.findIndex(x => x.id === l.id),
    next = L[k + 1];
  if (next)
    tutSay(`${k + 1}장을 마쳤어요`, `다음 장은 ${k + 2}. ${next.t}.`, '', {
      label: '이어 하기',
      run: () => startLesson(next.id),
    });
  else
    tutSay('튜토리얼을 마쳤어요', `컷 ${state.shots.length}개짜리 콘티가 만들어졌어요.`, '', {
      label: '홈으로',
      run: () => {
        tutStop();
        $('#homeBtn').click();
      },
    });
  tutPause = null;
  tutKeep('previo.tutpause', null);
}
// switching mode: the class shows / hides what each mode has, open tabs fall back to ones the mode shows
function setUiMode(m, quiet) {
  uiMode = m;
  try {
    localStorage.setItem('framecontis.uimode', m);
  } catch (e) {}
  document.documentElement.classList.toggle('simple', m === 'simple');
  if (m === 'simple') {
    if (showFC) $('#gFC').click();
    if (pane === 'cam' && paneTabSel.cam === 'rig') paneTab('cam');
  }
  inspQuiet = true;
  document.querySelectorAll('.pane').forEach(x => paneTab(x.dataset.pane));
  inspQuiet = false;
  if (inspX && pane) inspRender();
  if (palReady) buildPalette();
  syncUiMode();
  vsz = null;
  renderAll();
  if (typeof mcSync === 'function') mcSync();
  syncLite();
  updateBoardIfOpen();
  if (!quiet) toast(m === 'simple' ? '간편 모드' : '프로 모드');
}
function maybeTour() {} // a new project calls it; the first guide takes it over further down
