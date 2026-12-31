// The tool palette and the command search on a computer.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- tool palette (computer): the existing tools in groups, as in a 3D package. Each tool runs exactly what its old button
   or panel tab runs; nothing here is a new action. Groups fold, the palette narrows to icons, favourites are kept on the device. ---------- */
// the inspector names what it shows: the camera when nothing is picked, else the picked light, person or object
function inspTargetName() {
  try {
    if (!selObj) return placing ? handName() : '카메라';
    if (selObj.id === 'SUN') return '햇빛';
    const o = findObj(selObj.id);
    if (!o) return '카메라';
    if (selObj.kind === 'subj') return '인물 ' + castLabel(selObj.k);
    if (selObj.kind === 'prop')
      return chosen().length > 1 ? `소품 ${chosen().length}개` : (PROPS[o.type] && PROPS[o.type].name) || '소품';
    if (selObj.kind === 'light') return lightLabel(o);
    return '고른 것';
  } catch (e) {
    return '카메라';
  }
}
function syncInspTarget() {
  const el = $('#inspTarget'),
    t = inspX && pane ? inspTitle() : inspTargetName();
  if (inspX && pane && $('#drawerTitle').textContent !== t) $('#drawerTitle').textContent = t;
  if (el && el.textContent !== t) el.textContent = t;
}
var TOOLS = null,
  palFavs = [],
  palReady = false;
function palTools() {
  const objSel = () => !$('#objBar').hidden,
    press = q => () => {
      const b = $(q);
      if (b) b.click();
    },
    panel = (pn, tab) => () => {
      openPane(pn);
      paneTab(pn, tab);
    };
  const svgOf = q => {
    const e = $(q);
    const v = e && e.querySelector('svg');
    return v ? v.outerHTML : '';
  };
  const ic = d => `<svg viewBox="0 0 24 24">${d}</svg>`;
  // off: found by search and kept as a favourite, but not a button here: the same thing already stands on the screen
  return [
    {
      id: 'camFree',
      group: 'move',
      name: '카메라 자유 이동',
      short: '자유',
      key: 'J',
      icon: svgOf('#moveFree'),
      run: press('#moveFree'),
      on: () => mode !== 'mon',
      why: '모니터 화면에서는 쓸 수 없어요',
      active: () => camMove === 'free',
    },
    {
      id: 'camAxis',
      group: 'move',
      name: '카메라 축 이동',
      short: '축',
      key: 'J',
      icon: svgOf('#moveAxis'),
      run: press('#moveAxis'),
      on: () => mode !== 'mon',
      why: '모니터 화면에서는 쓸 수 없어요',
      active: () => camMove === 'axis',
    },
    {
      id: 'rotL',
      off: true,
      group: 'object',
      name: '왼쪽으로 90°',
      short: '왼쪽 90°',
      icon: svgOf('#oRotL'),
      run: press('#oRotL'),
      on: objSel,
      why: '물체를 먼저 고르세요',
    },
    {
      id: 'rotR',
      off: true,
      group: 'object',
      name: '오른쪽으로 90°',
      short: '오른쪽 90°',
      icon: svgOf('#oRotR'),
      run: press('#oRotR'),
      on: objSel,
      why: '물체를 먼저 고르세요',
    },
    {
      id: 'level',
      group: 'camera',
      name: '롤 수평',
      short: '수평',
      key: 'O',
      icon: svgOf('#levelBtn'),
      run: press('#levelBtn'),
    },
    {
      id: 'aimA',
      group: 'camera',
      name: '인물 A 조준',
      short: 'A 보기',
      key: 'U',
      icon: svgOf('#aimA'),
      run: press('#aimA'),
    },
    {
      id: 'aimB',
      group: 'camera',
      name: '인물 B 조준',
      short: 'B 보기',
      icon: svgOf('#aimB'),
      run: press('#aimB'),
      on: () => !!(cur().B && cur().B.on),
      why: '인물 B가 이 샷에 나올 때 쓸 수 있어요',
    },
    {
      id: 'fit',
      group: 'camera',
      name: '화면 맞춤',
      short: '맞춤',
      key: '0',
      icon: svgOf('#fitBtn'),
      run: press('#fitBtn'),
      on: () => mode !== 'mon',
      why: '모니터 화면에서는 쓸 수 없어요',
    },
    {
      id: 'wider',
      pro: true,
      group: 'camera',
      name: '렌즈 줌 아웃',
      short: '줌 아웃',
      key: 'Z',
      icon: ic('<path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/>'),
      run: () => lensStep(-1),
    },
    {
      id: 'narrower',
      pro: true,
      group: 'camera',
      name: '렌즈 줌 인',
      short: '줌 인',
      key: 'X',
      icon: ic('<path d="M4 12h16M8 8l4 4-4 4M16 8l-4 4 4 4"/>'),
      run: () => lensStep(1),
    },
    {
      id: 'cast',
      group: 'add',
      name: '인물',
      key: 'Y',
      icon: ic('<circle cx="12" cy="7" r="3"/><path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/>'),
      run: panel('person', 'cast'),
    },
    {
      id: 'lightAdd',
      group: 'add',
      name: '조명 추가',
      key: 'L',
      icon: svgOf('#rail [data-pane="light"]'),
      run: panel('light', 'add'),
    },
    {
      id: 'propAdd',
      group: 'add',
      name: '소품 추가',
      icon: svgOf('#rail [data-pane="set"]'),
      run: panel('set', 'add'),
    },
    {
      id: 'together',
      off: true,
      group: 'object',
      name: '다중 선택',
      short: '다중',
      key: 'Shift+클릭',
      icon: svgOf('#oMore'),
      run: press('#oMore'),
      on: () => objSel() && !$('#oMore').hidden,
      why: '소품을 먼저 고르세요',
      active: () => many.on,
    },
    {
      id: 'dup',
      off: true,
      group: 'object',
      name: '복제',
      icon: svgOf('#oDup'),
      run: press('#oDup'),
      on: () => objSel() && !$('#oDup').hidden,
      why: '물체를 먼저 고르세요',
    },
    {
      id: 'del',
      off: true,
      group: 'object',
      name: '삭제',
      key: 'Delete',
      icon: svgOf('#oDel'),
      run: press('#oDel'),
      on: () => objSel() && !$('#oDel').hidden,
      why: '물체를 먼저 고르세요',
    },
    {
      id: 'edit',
      off: true,
      group: 'object',
      name: '편집',
      icon: svgOf('#oEdit'),
      run: press('#oEdit'),
      on: () => objSel() && !$('#oEdit').hidden,
      why: '물체를 먼저 고르세요',
    },
    {
      id: 'build',
      off: true,
      group: 'measure',
      name: '짓기 (벽 · 문 · 바닥 · 블록)',
      short: '짓기',
      icon: svgOf('#buildBtn'),
      run: press('#buildBtn'),
      active: () => build.on,
    },
    ...['fov', 'beam', 'axis'].map(k => ({
      id: k,
      group: 'show',
      name: PLAN_SHOW[k][1],
      short: PLAN_SHOW[k][0],
      icon: ic(PLAN_SHOW[k][2]),
      run: () => planShow(k),
      active: () => planOn(k),
    })),
    {
      id: 'grid',
      group: 'show',
      name: '바닥 그리드 보이기',
      short: '그리드',
      icon: ic('<path d="M4 4h16v16H4zM4 9.330h16M4 14.670h16M9.330 4v16M14.670 4v16"/>'),
      run: gridShow,
      active: () => VP.panes[0].grid,
    },
    {
      id: 'tape',
      group: 'measure',
      name: '줄자 (탑 화면)',
      short: '줄자',
      icon: svgOf('#tapeBtn'),
      run: press('#tapeBtn'),
      on: () => mode === 'top',
      why: '탑 화면에서 쓸 수 있어요',
      active: () => !!(tape && tape.on),
    },
    {
      id: 'path',
      off: true,
      group: 'measure',
      name: '무빙 (카메라 · 인물 동선)',
      short: '무빙',
      icon: ic('<path d="M4 18c3-6 5 2 8-4s5-4 8-8"/><circle cx="4" cy="18" r="1.5"/><circle cx="20" cy="6" r="1.5"/>'),
      run: () => moveMode(true),
      active: () => moveOn,
    },
  ];
}
function toolBtn(t) {
  return `<button class="ptool" type="button" data-tool="${t.id}" title="${t.name}${t.key ? ` (${t.key})` : ''}" aria-pressed="false"><span class="pic">${t.icon}</span><span class="plabel">${t.short || t.name}</span></button>`;
}
function buildPalette() {
  const el = $('#palette');
  if (!el) return;
  TOOLS = palTools();
  palFavs = palGet('previo.favs', []).filter(id => TOOLS.some(t => t.id === id));
  el.innerHTML =
    `` +
    PAL_GROUPS.map(([g, n]) => {
      const list =
        g === 'fav' ? palFavs.map(id => TOOLS.find(t => t.id === id)) : TOOLS.filter(t => t.group === g && !t.off);
      return `<section class="pgroup" data-group="${g}"${g === 'fav' && !list.length ? ' hidden' : ''}><div class="phead">${n}</div><div class="plist">${list.map(toolBtn).join('')}</div></section>`;
    }).join('');
  palReady = true;
  syncPalette();
}
function syncPalette() {
  if (!palReady) return;
  document.querySelectorAll('#palette .ptool').forEach(b => {
    const t = TOOLS.find(x => x.id === b.dataset.tool);
    if (!t) return;
    const safe = (f, d) => {
      try {
        return f();
      } catch (e) {
        return d;
      }
    }; // before a project is open there is no current shot
    // a tool that can't be used now stays where it is, greyed, and says why (it is never taken off the palette)
    const off = t.on ? !safe(t.on, false) : false;
    b.disabled = false;
    b.setAttribute('aria-disabled', off);
    b.title = `${t.name}${t.key ? ` (${t.key})` : ''}${off && t.why ? ` · ${t.why}` : ''}`;
    b.setAttribute('aria-pressed', t.active ? !!safe(t.active, false) : false);
    b.hidden = !!t.pro && !isPro();
  });
}
function paletteFav(id) {
  palFavs = palFavs.includes(id) ? palFavs.filter(x => x !== id) : [...palFavs, id];
  palSet('previo.favs', palFavs);
  buildPalette();
  toast(palFavs.includes(id) ? '즐겨찾기에 넣었어요' : '즐겨찾기에서 뺐어요');
}

/* ---------- commander (⌘K / Ctrl+K, computer): find any tool, panel section, export, view, shot action or setting by name.
   The list is gathered fresh from the screen each time it opens; running an item presses the existing button or calls the
   existing function, so nothing here is a new action. Things that cannot be used right now are left out. ---------- */
// the text a button shows in this mode (labels can carry a 간편 and a 프로 wording side by side)
function cmdLabel(b) {
  const c = b.cloneNode(true);
  c.querySelectorAll(isPro() ? '[data-simple]' : '[data-pro]').forEach(x => x.remove());
  c.querySelectorAll('kbd,svg,.ax-host').forEach(x => x.remove());
  return (c.textContent || b.getAttribute('aria-label') || b.title || '').replace(/\s+/g, ' ').trim();
}
// usable: not hidden or switched off on the way up to its menu, and not 프로-only in 간편 모드
function cmdUsable(b, top) {
  if (!b || b.disabled) return false;
  for (let e = b; e && e !== top; e = e.parentElement) {
    if (e.hidden || (e.hasAttribute('data-pro') && !isPro()) || (e.hasAttribute('data-simple') && isPro()))
      return false;
  }
  return true;
}
// wide: something is typed: the tools of the edit screen are found from the board too, and lead there
const toEdit = f => () => {
  if (view !== 'edit') setView('edit');
  f();
};
function cmdItems(wide) {
  const out = [],
    add = it => {
      try {
        if (!it.on || it.on()) out.push(it);
      } catch (e) {}
    },
    pro = isPro(),
    click = q => () => {
      const b = $(q);
      if (b) b.click();
    };
  // palette tools
  const edit = wide || view === 'edit',
    SAME_TAB = { 'light:add': 'lightAdd', 'person:cast': 'cast', 'set:add': 'propAdd' };
  if (edit)
    (TOOLS || palTools()).forEach(t => {
      if (t.pro && !pro) return;
      if (t.id === 'tape') {
        add({
          id: 'tool:tape',
          group: 'tool',
          name: '줄자',
          run: toEdit(() => {
            if (mode !== 'top') setMode('top');
            if (!(tape && tape.on)) t.run();
            syncPalette();
          }),
        });
        return;
      }
      add({
        id: 'tool:' + t.id,
        group: 'tool',
        name: t.name,
        key: t.key,
        on: t.on,
        run: toEdit(() => {
          t.run();
          syncPalette();
        }),
      });
    });
  // panel sections
  if (edit)
    document.querySelectorAll('.pane[data-pane]').forEach(sec => {
      const pn = sec.dataset.pane,
        rb = $(`#rail [data-pane="${pn}"]`);
      if (!PANE_NAME[pn] || (rb && rb.hasAttribute('data-pro') && !pro) || (sec.hasAttribute('data-pro') && !pro))
        return;
      const tabs = [...sec.querySelectorAll('.ptabs button[data-tab]')],
        own = (liteOn() && rb && rb.dataset.lite) || PANE_NAME[pn];
      if (!tabs.length)
        add({
          id: 'tab:' + pn,
          group: 'tool',
          name: own + ' 패널',
          words: PANE_NAME[pn] + ' 패널',
          run: toEdit(() => openPane(pn)),
        });
      tabs.forEach(b => {
        if (!cmdUsable(b, sec) || SAME_TAB[pn + ':' + b.dataset.tab]) return;
        const t = cmdLabel(b);
        add({
          id: `tab:${pn}:${b.dataset.tab}`,
          group: 'tool',
          name: t === own ? own : `${own} › ${t}`,
          words: PANE_NAME[pn] + ' 패널',
          run: toEdit(() => {
            openPane(pn);
            paneTab(pn, b.dataset.tab);
          }),
        });
      });
    });
  if (edit) {
    const P = cur() && pairOf(cur());
    if (P)
      [
        ['two', 0, '투샷', '두 사람 투 샷 2샷 two shot 커플'],
        ['ots', P[1], `어깨 너머 (${P[0]} 너머 ${P[1]})`, 'ots 오버 더 숄더 오버숄더 over the shoulder 어깨너머'],
        [
          'ots',
          P[0],
          `어깨 너머 (${P[1]} 너머 ${P[0]})`,
          'ots 오버 더 숄더 오버숄더 리버스 over the shoulder 어깨너머',
        ],
      ].forEach(([k, to, name, words]) =>
        add({
          id: 'pair:' + k + to,
          group: 'tool',
          name,
          words,
          run: toEdit(() => {
            pairShot(k, to);
            syncShotPick();
          }),
        }),
      );
    else
      add({
        id: 'pair:no',
        group: 'tool',
        name: '투샷 · 어깨 너머',
        words: '두 사람 ots 오버 더 숄더',
        run: toEdit(() => pairShot('two')),
      });
  }
  // the values of 촬영, each by its own name
  if (edit && pro)
    [
      ['focus', '초점', 'focus'],
      ['lens', '렌즈', 'lens'],
      ['expo', '노출', 'iris'],
      ['fmt', '카메라', 'fmt'],
      ['sh', '셔터', 'sh'],
      ['iso', 'ISO', 'iso'],
      ['nd', 'ND', 'nd'],
      ['wb', '색온도', 'wb'],
    ].forEach(([k, n, v]) =>
      add({
        id: 'tab:cam:' + k,
        group: 'tool',
        name: '카메라 › ' + n,
        words: '카메라 패널 촬영',
        run: toEdit(() => {
          if (v === 'fmt' && inspOn()) return gearBox('cam');
          openPane('cam');
          paneTab('cam', camPartOf(v));
          camValue(v);
        }),
      }),
    );
  if (edit && pro && inspOn())
    add({
      id: 'gear:lens',
      group: 'tool',
      name: '렌즈 고르기',
      words: '렌즈 키트 바꾸기',
      run: toEdit(() => gearBox('lens')),
    });
  add({
    id: 'edit:undo',
    group: 'tool',
    name: '되돌리기',
    key: 'Ctrl+Z',
    words: '실행 취소 뒤로 undo',
    on: () => !$('#undoBtn').disabled,
    run: undo,
  });
  add({
    id: 'edit:redo',
    group: 'tool',
    name: '다시 실행',
    key: 'Ctrl+Shift+Z',
    words: '앞으로 redo',
    on: () => !$('#redoBtn').disabled,
    run: redo,
  });
  // views and layout
  add({
    id: 'view:vp1',
    group: 'view',
    name: '한 화면',
    words: '1 화면 배치 레이아웃 뷰포트',
    on: () => vpRoom() && vpLay !== '1',
    run: () => setVp('1'),
  });
  add({
    id: 'view:vp3',
    group: 'view',
    name: '세 화면',
    words: '3 화면 배치 레이아웃 뷰포트 탑 카메라',
    on: () => vpRoom() && vpLay !== '3',
    run: () => setVp('3'),
  });
  add({
    id: 'view:3d',
    group: 'view',
    name: '3D 뷰',
    key: '1',
    words: '시점 세트',
    on: () => edit && mode !== '3d',
    run: toEdit(() => setMode('3d')),
  });
  add({
    id: 'view:mon',
    group: 'view',
    name: '모니터 뷰',
    key: '2',
    words: '시점 모니터 화면',
    on: () => edit && (multi() ? vpCamPane() < 0 : mode !== 'mon'),
    run: toEdit(() => setMode('mon')),
  });
  add({
    id: 'view:top',
    group: 'view',
    name: '탑 뷰',
    key: '3',
    words: '시점 위 평면 배치도',
    on: () => edit && mode !== 'top',
    run: toEdit(() => setMode('top')),
  });
  add({
    id: 'view:max',
    group: 'view',
    name: VP.max === null ? '지금 칸 크게' : '칸 크게 보기 끝내기',
    words: '최대화 칸 크게',
    on: () => multi(),
    run: () => vpMax(VP.max === null ? VP.hot : VP.max),
  });
  add({
    id: 'view:edit',
    group: 'view',
    name: '편집 화면',
    words: '3D 편집',
    on: () => view !== 'edit',
    run: click('#editBtn'),
  });
  add({
    id: 'view:board',
    group: 'view',
    name: '스토리보드',
    words: '보드 콘티 메모 액션 대사',
    on: () => view !== 'board',
    run: click('#boardBtn'),
  });
  if (pro)
    for (const [k, n, w] of [
      ['order', '촬영 순서', '셋업 배치도'],
      ['tech', '테크비즈', '수치 표'],
    ])
      add({ id: 'board:' + k, group: 'view', name: `스토리보드 › ${n}`, words: w, run: () => boardTab(k) });
  add({
    id: 'view:full',
    group: 'view',
    name: $('#app').classList.contains('fullscr') ? '전체 화면 끝내기' : '전체 화면',
    key: 'Shift+F',
    words: '뷰포트 크게',
    on: () => view === 'edit',
    run: click('#fsBtn'),
  });
  // shot actions
  add({
    id: 'shot:add',
    group: 'shot',
    name: '샷 추가',
    key: 'N',
    words: '새 샷 컷',
    on: () => cmdUsable($('#addBtn'), document.body),
    run: click('#addBtn'),
  });
  add({
    id: 'shot:dup',
    group: 'shot',
    name: '샷 복제',
    key: 'Ctrl+D',
    words: '복사 컷',
    on: () => cmdUsable($('#dupBtn'), document.body),
    run: click('#dupBtn'),
  });
  add({
    id: 'shot:del',
    group: 'shot',
    name: '샷 삭제',
    words: '지우기 컷',
    on: () => cmdUsable($('#delBtn'), document.body) && state.shots.length > 1,
    run: click('#delBtn'),
  });
  add({
    id: 'shot:play',
    group: 'shot',
    name: seq ? '재생 멈추기' : '전체 재생',
    key: 'P',
    words: '재생 미리보기 시퀀스',
    on: () => state.shots.length > 0,
    run: toEdit(() => playSeq()),
  });
  add({
    id: 'shot:prev',
    group: 'shot',
    name: '이전 샷',
    words: '앞 샷',
    on: () => state.sel > 0,
    run: () => select(state.sel - 1),
  });
  add({
    id: 'shot:next',
    group: 'shot',
    name: '다음 샷',
    words: '뒤 샷',
    on: () => state.sel < state.shots.length - 1,
    run: () => select(state.sel + 1),
  });
  add({
    id: 'shot:script',
    group: 'shot',
    name: '대본으로 컷 만들기',
    words: '시나리오 스크립트 각본 대사 글 붙여넣기',
    run: click('#scriptBtn'),
  });
  add({ id: 'shot:photo', group: 'shot', name: '사진으로 구도', on: () => edit, run: toEdit(click('#photoIn')) });
  // export menu and app menu
  const menu = (root, group) =>
    root &&
    root.querySelectorAll('button').forEach(b => {
      const id = b.id || (b.dataset.engtab ? 'calc' : '');
      if (!id || ['uiModeBtn', 'appSearch', 'appMore', 'xMore'].includes(id) || !cmdUsable(b, root)) return;
      const g = ['resetBtn', 'updBtn'].includes(id) ? 'settings' : group,
        k = id === 'keysBtn' ? '?' : undefined;
      const name = id === 'resetBtn' ? '처음부터 새로 시작' : cmdLabel(b).replace(/\s*\(\?\)$/, '');
      // reset asks to be pressed twice (inside ☰) and copy can fall back to a text box (inside 내보내기): their menu opens first
      const run =
        id === 'resetBtn'
          ? () => {
              appMenu(true);
              menuMore($('#appMore'), true);
              b.click();
              b.focus();
            }
          : id === 'copyBtn'
            ? () => {
                xMenu(true);
                b.click();
                setTimeout(() => {
                  if ($('#copyFallback').hidden) xMenu(false);
                }, 400);
              }
            : () => b.click();
      add({ id: 'btn:' + id, group: g, name, key: k, run });
    });
  if (gl)
    add({
      id: 'set:quality',
      group: 'settings',
      name: QUAL.hi ? '화질: 실시간으로 바꾸기' : '화질: 고품질로 바꾸기',
      words: '화질 품질 속도 느림 렉 버벅 실시간 고품질 그래픽',
      run: () => qualSet(!QUAL.hi, true),
    });
  menu($('#xMenu'), 'export');
  menu($('#appMenu'), 'settings');
  add({
    id: 'set:title',
    group: 'settings',
    name: '프로젝트 이름 바꾸기',
    words: '제목',
    on: () => !!$('#title').offsetParent,
    run: () => {
      $('#title').focus();
      $('#title').select();
    },
  });
  add({
    id: 'btn:uiModeBtn',
    group: 'settings',
    name: pro ? '간편 모드로 바꾸기' : '프로 모드로 바꾸기',
    words: '간편 프로 모드',
    run: click('#uiModeBtn'),
  });
  return out;
}
function cmdSearch(q, all = cmdItems(true)) {
  const t = String(q || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
  if (!t) return all;
  const terms = t.split(' '),
    gi = g => CMD_GROUPS.findIndex(x => x[0] === g);
  return all
    .map((it, i) => ({
      it,
      i,
      hay: (
        it.name +
        ' ' +
        (it.words || '') +
        ' ' +
        CMD_SYN.filter(([re]) => re.test(it.name))
          .map(x => x[1])
          .join(' ')
      ).toLowerCase(),
      n: it.name.toLowerCase(),
    }))
    .filter(x => terms.every(w => x.hay.includes(w)))
    .map(x => ({ ...x, r: x.n.startsWith(t) ? 0 : x.n.includes(t) ? 1 : terms.every(w => x.n.includes(w)) ? 2 : 3 }))
    .sort((a, b) => a.r - b.r || gi(a.it.group) - gi(b.it.group) || a.i - b.i)
    .map(x => x.it);
}
// what is typed also looks through the catalogues: a piece of furniture or a light found here is put in the set at once
const cmdGood = (kind, id) =>
  kind === 'prop'
    ? PROPS[id] && {
        id: 'prop:' + id,
        group: kind,
        name: PROPS[id].name,
        run: toEdit(() => {
          if (mode === 'mon') setMode('3d');
          startPlace(id);
        }),
      }
    : kind === 'fx' && fxItems().some(x => x.id === id)
      ? { id: 'fx:' + id, group: kind, name: id === 'SUN' ? '햇빛' : fixName(id), run: toEdit(() => fxPut(id)) }
      : null;
const cmdGoods = q =>
  !q
    ? []
    : [
        ['prop', propItems, 6],
        ['fx', fxItems(), 4],
      ].flatMap(([k, items, n]) =>
        pkSearch(q, items, PK_ALIAS[k])
          .slice(0, n)
          .map(({ it }) => cmdGood(k, it.id)),
      );
function cmdRecentIds() {
  try {
    const a = JSON.parse(localStorage.getItem('previo.cmdrecent') || '[]');
    return Array.isArray(a) ? a.filter(x => typeof x === 'string') : [];
  } catch (e) {
    return [];
  }
}
function cmdRemember(id) {
  const a = [id, ...cmdRecentIds().filter(x => x !== id)].slice(0, 5);
  try {
    localStorage.setItem('previo.cmdrecent', JSON.stringify(a));
  } catch (e) {}
}
function cmdRecent() {
  const all = cmdItems(true);
  return cmdRecentIds()
    .map(id => all.find(x => x.id === id) || cmdGood(...id.split(':')))
    .filter(Boolean)
    .slice(0, 5);
}
// the dialog: Ctrl+K / ⌘K or the toolbar's 검색; while it is open every key goes to it, never to the app's shortcuts
let cmdShown = [],
  cmdI = 0,
  cmdPrev = null;
function cmdOpen() {
  if (!cmdOk()) return;
  xMenu(false);
  appMenu(false);
  cmdPrev = document.activeElement;
  $('#cmdk').hidden = false;
  const i = $('#cmdInput');
  i.value = '';
  cmdRender();
  i.focus();
}
function cmdClose(restore = true) {
  if ($('#cmdk').hidden) return;
  $('#cmdk').hidden = true;
  const f = cmdPrev;
  cmdPrev = null;
  if (restore && f && f.isConnected && f.focus) f.focus();
}
function cmdRun(it) {
  cmdClose(false);
  cmdRemember(it.id);
  try {
    it.run();
  } catch (e) {
    console.warn(e);
  }
}
function cmdRender() {
  const q = $('#cmdInput').value.trim(),
    all = cmdItems(!!q);
  let groups;
  if (!q) {
    const fav = palFavs.map(id => all.find(x => x.id === 'tool:' + id)).filter(Boolean);
    groups = [
      ['최근', cmdRecent()],
      ['즐겨찾기', fav],
    ].filter(g => g[1].length);
    if (!groups.length)
      groups = CMD_GROUPS.map(([g, n]) => [n, all.filter(x => x.group === g)]).filter(g => g[1].length);
  } else {
    const named = it => it.name.toLowerCase().includes(q.toLowerCase()),
      tools = cmdSearch(q, all),
      goods = cmdGoods(q); // 의자: the chairs themselves come before the tools that only have to do with chairs
    const r = tools.some(named) || !goods.some(named) ? [...tools, ...goods] : [...goods, ...tools],
      order = [];
    r.forEach(it => {
      let g = order.find(x => x[0] === it.group);
      if (!g) order.push((g = [it.group, []]));
      g[1].push(it);
    });
    groups = order.map(([g, items]) => [CMD_GROUPS.find(x => x[0] === g)[1], items]);
  }
  cmdShown = [];
  cmdI = 0;
  const html = groups
    .map(
      ([n, items], gi) =>
        `<div role="group" aria-labelledby="cmdg${gi}"><div class="cmdgroup" id="cmdg${gi}" role="presentation">${n}</div>` +
        items
          .map(it => {
            const i = cmdShown.push(it) - 1;
            return `<div class="cmdrow" role="option" id="cmdo${i}" data-i="${i}" data-cmd="${esc(it.id)}" aria-selected="${i === 0}"><span class="cmdname">${esc(it.name)}</span>${it.key ? `<kbd>${esc(it.key)}</kbd>` : ''}</div>`;
          })
          .join('') +
        '</div>',
    )
    .join('');
  $('#cmdList').innerHTML = html || '<p class="cmdnone" role="status">찾는 도구가 없어요</p>';
  cmdPick(0);
}
function cmdPick(i) {
  if (!cmdShown.length) {
    $('#cmdInput').removeAttribute('aria-activedescendant');
    return;
  }
  cmdI = (i + cmdShown.length) % cmdShown.length;
  document.querySelectorAll('#cmdList .cmdrow').forEach(r => r.setAttribute('aria-selected', +r.dataset.i === cmdI));
  const r = $('#cmdo' + cmdI);
  $('#cmdInput').setAttribute('aria-activedescendant', 'cmdo' + cmdI);
  if (r) r.scrollIntoView({ block: 'nearest' });
}

// timeline header (computer): the picked shot's move, length and memo, through the same controls the shot panel uses
function syncTlHead() {
  const h = $('#tlHead');
  if (!h || !state || !state.shots || !state.shots.length) return;
  const s = cur();
  $('#tlNo').textContent = `S${String(state.sel + 1).padStart(2, '0')}`;
  $('#tlMove').textContent = moveName(s);
  $('#tlDur').textContent = `${s.dur}초`;
  if (document.activeElement !== $('#tlNote')) $('#tlNote').value = s.note || '';
}
// a double-click on an empty spot of the interactive canvas (a press that only turned or slid the view) maximizes its pane
let vpEmptyDown = false;
let rz;
