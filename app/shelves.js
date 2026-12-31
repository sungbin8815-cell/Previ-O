// Lists to add lamps and props from, their search and small pictures, and the layers of what stands in the set.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

// long catalogues (rigs, fixtures, furniture) show one group at a time behind a row of group buttons, so they fit without scrolling.
// The chosen group is kept on the container, so a re-render keeps it.
function groupTabs(box, prefer) {
  const cats = [...box.querySelectorAll(':scope > .cat')];
  if (cats.length < 2) return;
  const names = cats.map(c => c.textContent);
  if (!names.includes(box.dataset.g)) box.dataset.g = names.includes(prefer) ? prefer : names[0];
  const bar = document.createElement('div');
  bar.className = 'seg kr gtabs';
  bar.setAttribute('aria-label', '분류');
  bar.innerHTML = names.map(n => `<button data-g="${n}">${n}</button>`).join('');
  // many groups: one line of them, and a button at its end that lays them all out until one is chosen
  let wrap = null,
    more = null;
  if (names.length > 12) {
    wrap = document.createElement('div');
    wrap.className = 'gwrap';
    more = document.createElement('button');
    more.type = 'button';
    more.className = 'gmore';
    more.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg>';
    wrap.append(bar, more);
    box.prepend(wrap);
  } else box.prepend(bar);
  const all = on => {
    if (!wrap) return;
    wrap.classList.toggle('all', on);
    more.setAttribute('aria-expanded', on);
    more.setAttribute('aria-label', on ? '분류 접기' : '분류 모두 보기');
  };
  if (more) more.onclick = () => all(!wrap.classList.contains('all'));
  all(false);
  const show = () => {
    bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === box.dataset.g));
    cats.forEach(c => {
      c.hidden = true;
      if (c.nextElementSibling) c.nextElementSibling.hidden = c.textContent !== box.dataset.g;
    });
  };
  bar.onclick = e => {
    const b = e.target.closest('button');
    if (b) {
      box.dataset.g = b.dataset.g;
      all(false);
      show();
    }
  };
  show();
}
// light and rig pictures, drawn once each (see lightPic, rigPic)
const picCache = new Map();
// ---- C5 찾기 목록: one search box, its filter chips and results, the same for cameras, lenses, lights and furniture ----
// The box keeps the focus while the arrows move a pointer through the results (combobox + listbox); only the results are redrawn.
let pkUid = 0;
const pkFine = () => matchMedia('(hover:hover) and (pointer:fine)').matches;
// the nearest scrolling box (the drawer body, or the picker's own result box)
const pkScroller = el => {
  for (let p = el && el.parentElement; p; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY;
    if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight + 1) return p;
  }
  return null;
};
// bring el into view inside its scroller, below a sticky head; the page itself never moves (no scrollIntoView)
function pkScrollTo(el, head, up) {
  const sc = pkScroller(el);
  if (!sc) return;
  const r = el.getBoundingClientRect(),
    s = sc.getBoundingClientRect();
  const top =
    s.top + (head && sc.contains(head) && getComputedStyle(head).position === 'sticky' ? head.offsetHeight : 0) + 4;
  if (r.top < top) sc.scrollTop -= top - r.top;
  else if (!up && r.bottom > s.bottom - 4) sc.scrollTop += r.bottom - s.bottom + 4;
}
// phones: while picking, the sheet stands almost to the top so the box, the keyboard and five results fit (data-sheet is kept)
// single-choice chips read as one radio group: a box marked data-radio="<chip selector>" is a radiogroup, each chip a radio that is
// checked while the app marks it pressed; the group is one Tab stop and the arrow keys (and Home / End) move to a chip and pick it
const radioItems = g =>
  [...g.querySelectorAll(g.dataset.radio)].filter(b => !b.hidden && !b.disabled && b.getClientRects().length);
function radioSync() {
  document.querySelectorAll('[data-radio]').forEach(g => {
    if (g.getAttribute('role') !== 'radiogroup') g.setAttribute('role', 'radiogroup');
    const all = [...g.querySelectorAll(g.dataset.radio)],
      it = radioItems(g),
      on = it.find(b => b.getAttribute('aria-pressed') === 'true') || it[0];
    all.forEach(b => {
      const c = String(b.getAttribute('aria-pressed') === 'true');
      if (b.getAttribute('role') !== 'radio') b.setAttribute('role', 'radio');
      if (b.getAttribute('aria-checked') !== c) b.setAttribute('aria-checked', c);
      const t = b === on ? 0 : -1;
      if (b.tabIndex !== t) b.tabIndex = t;
    });
  });
}
function pickSheet(on) {
  const app = $('#app');
  if (!app) return;
  app.classList.toggle('picking', !!on && phone.matches);
  if (!on) app.classList.remove('kb');
}
function pkHead(o) {
  const h = document.createElement('div');
  h.className = 'pkhead';
  h.innerHTML = `<div class="pkfind"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/></svg><input type="search" class="pkq" role="combobox" aria-expanded="true" aria-controls="${o.id}" aria-autocomplete="list" aria-activedescendant="" aria-label="${o.noun} 찾기" placeholder="${o.hint}" enterkeyhint="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button type="button" class="pkclear" aria-label="찾기 지우기" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button><span class="pkc-short" aria-hidden="true"></span><button type="button" class="pkclose">닫기</button></div><p class="pkcount" role="status"></p>`;
  return h;
}
// the count line is read 300 ms after typing stops; the short form sits in the box while a phone keyboard is up
function pkCount(head, text, short) {
  clearTimeout(head._ct);
  head._ct = setTimeout(() => {
    head.querySelector('.pkcount').textContent = text;
    head.querySelector('.pkc-short').textContent = short;
  }, 300);
}
const pkMoreHtml = (shown, total) =>
  total > shown
    ? `<button type="button" class="pkmorebtn" data-more>${total - shown > 80 ? `80개 더 보기 · 남은 ${total - shown}개` : `남은 ${total - shown}개 보기`}</button>`
    : '';
const pkEmptyHtml = msg =>
  `<p class="pkempty">${msg}</p><button type="button" class="pkmorebtn" data-clearq>찾기 지우기</button>`;
const PK_EMPTY = {
  카메라: q => `'${esc(q)}'에 맞는 카메라가 없어요`,
  렌즈: q => `'${esc(q)}'에 맞는 렌즈가 없어요`,
  조명: q => `'${esc(q)}'에 맞는 조명이 없어요`,
  소품: q => `'${esc(q)}'에 맞는 소품이 없어요`,
};
const pkSearchCount = (q, noun, n, shown) =>
  n ? `'${q}' ${noun} ${n > shown ? `${n}개 중 ${shown}개` : n + '개'}` : `맞는 ${noun} 없음`;
// keys and pointer for one list: ↑↓ (a grid of pictures: ↑↓ by position, ←→ one by one), Home/End, Enter picks, the mouse points too
function pkNav(input, o) {
  let act = null;
  const list = () => [...o.box.querySelectorAll('[role="option"]')].filter(b => b.offsetParent !== null);
  const show = (el, scroll) => {
    if (act && act !== el) act.classList.remove('is-active');
    act = el || null;
    if (act) {
      if (!act.id) act.id = 'pko' + ++pkUid;
      act.classList.add('is-active');
      input.setAttribute('aria-activedescendant', act.id);
      if (scroll) pkScrollTo(act, o.head);
    } else input.setAttribute('aria-activedescendant', '');
    if (o.onActive) o.onActive(act);
  };
  const step = key => {
    let l = list();
    if (!l.length) return;
    const i = l.indexOf(act);
    if (i < 0 || key === 'Home') return show(l[0], true);
    if (key === 'End') return show(l[l.length - 1], true);
    const grid = o.grid && o.grid(),
      d = key === 'ArrowDown' || key === 'ArrowRight' ? 1 : -1;
    if (!grid || key === 'ArrowLeft' || key === 'ArrowRight') {
      if (i + d >= l.length && d > 0 && o.more && o.more()) {
        l = list();
        return show(l[i + 1] || l[i], true);
      }
      return show(l[Math.max(0, Math.min(l.length - 1, i + d))], true);
    }
    const r = act.getBoundingClientRect(),
      cx = r.left + r.width / 2;
    const cand = l
      .map(b => ({ b, r: b.getBoundingClientRect() }))
      .filter(x => (d > 0 ? x.r.top > r.top + 2 : x.r.top < r.top - 2));
    if (!cand.length) {
      if (d > 0 && o.more && o.more()) return step(key);
      return;
    }
    const ty = d > 0 ? Math.min(...cand.map(x => x.r.top)) : Math.max(...cand.map(x => x.r.top));
    const row = cand
      .filter(x => Math.abs(x.r.top - ty) < 3)
      .sort(
        (a, b) =>
          Math.abs(a.r.left + a.r.width / 2 - cx) - Math.abs(b.r.left + b.r.width / 2 - cx) || a.r.left - b.r.left,
      );
    show(row[0].b, true);
  };
  const typed = () => document.activeElement === input;
  for (const t of ['focus', 'blur']) input.addEventListener(t, () => o.box.classList.toggle('pktyped', typed())); // the mark (what Enter takes) shows only while the box is typed in
  input.addEventListener('keydown', e => {
    if (e.isComposing || e.keyCode === 229) return;
    const grid = o.grid && o.grid();
    if (
      e.key === 'ArrowDown' ||
      e.key === 'ArrowUp' ||
      (grid && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) ||
      ((e.key === 'Home' || e.key === 'End') && act)
    ) {
      e.preventDefault();
      step(e.key);
    } else if (e.key === 'Enter' && act && act.isConnected) {
      e.preventDefault();
      act.click();
    }
  });
  o.box.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const b = e.target.closest('[role="option"]');
    if (b && b !== act && o.box.contains(b)) show(b, false);
  });
  return {
    reset: el => {
      const l = list(),
        on = !!el && l.includes(el),
        to = on ? el : l[0] || null;
      show(to, on || typed());
      if (to && !on && !typed()) pkScrollTo(to, o.head, true);
    }, // a new list starts at its top; what is in sight stays where it is
    get act() {
      return act;
    },
  };
}
// the box itself: typing (80 ms), ✕ and Esc clear, 닫기 and a drag of the results put a phone keyboard away
function pkWire(head, o) {
  const input = head.querySelector('.pkq'),
    clr = head.querySelector('.pkclear');
  let t = 0,
    drag = false;
  const set = v => {
    input.value = v;
    clr.hidden = !v;
    o.query(v);
  };
  input.addEventListener('input', () => {
    clr.hidden = !input.value;
    clearTimeout(t);
    t = setTimeout(() => o.query(input.value), 80);
  });
  clr.addEventListener('click', () => {
    set('');
    if (pkFine()) input.focus();
  });
  head.querySelector('.pkclose').addEventListener('click', () => {
    input.blur();
    if (o.close) o.close();
  });
  input.addEventListener(
    'keydown',
    e => {
      if (e.key !== 'Escape' || e.isComposing) return;
      e.stopPropagation();
      if (input.value) {
        e.preventDefault();
        set('');
      } else if (o.close) {
        e.preventDefault();
        o.close();
      }
    },
    true,
  );
  input.addEventListener('focus', () => {
    if (o.focus) o.focus();
  });
  input.addEventListener('blur', () => {
    if (o.blur) o.blur();
  });
  o.box.addEventListener(
    'touchstart',
    () => {
      drag = true;
    },
    { passive: true },
  );
  o.box.addEventListener(
    'touchend',
    () => {
      drag = false;
    },
    { passive: true },
  );
  (o.scroller || o.box).addEventListener(
    'scroll',
    () => {
      if (drag && document.activeElement === input) input.blur();
    },
    { passive: true },
  );
  o.box.addEventListener('click', e => {
    if (e.target.closest('[data-clearq]')) {
      set('');
      if (pkFine()) input.focus();
    }
  });
  // a click on a chip or a result keeps the typing where it is (the pointer still goes through, for the furniture drag)
  [o.box, ...(o.keep || [])].forEach(el =>
    el.addEventListener('mousedown', e => {
      if (document.activeElement === input && !e.target.closest('input')) e.preventDefault();
    }),
  );
  return { input, set };
}
// adding a light works like folders: a category row, the families in it, then the sizes of the family you open. Typing in the box
// above skips the folders: every size of every family that fits, at once.
const FX_CATS = ['햇빛', ...new Set(FAMILIES.map(f => f[0]))];
let fxCat = '텅스텐',
  fxFam = null,
  fxQ = '',
  fxShow = 80;
const fxItems = () =>
  fxItems.c ||
  (fxItems.c = [{ id: 'SUN', f: ['햇빛 (태양)', 'sun', '햇빛'], cho: '햇빛 태양', b: '햇빛' }].concat(
    FAMILIES.flatMap(([cat, fam, ids]) =>
      ids.map(id => ({ id, fam, b: cat, f: [fixName(id), fam, cat, fixTag(id)], cho: fixName(id) + ' ' + fam })),
    ),
  ));
const fxSub = id => {
  const g = GRIPS[id],
    x = !g && FIX(id);
  return g ? `${fmt(g.w, 1)}×${fmt(g.h, 1)}m` : `${fixLux(x)}${x.rgb ? ' · RGB' : ''}`;
};
function renderFxAdd(keep) {
  const q = fxQ.trim(),
    opt = `role="option" tabindex="-1" aria-selected="false"`;
  let body, count, short;
  if (q) {
    const r = pkSearch(q, fxItems(), PK_ALIAS.fx),
      sh = r.slice(0, fxShow);
    body = r.length
      ? `<div class="addgrid thumbs" role="listbox" id="fxRes" aria-label="조명">${sh
          .map(({ it, via, txt }) =>
            it.id === 'SUN'
              ? `<button data-fx="SUN" class="sunbtn" ${opt}><i class="pthumb sunpic" aria-hidden="true">☀</i><span><b><span class="nm">${pkMark('햇빛 (태양)', txt)}</span></b><small>${via ? '다른 이름 <mark>' + esc(via) + '</mark> · ' : ''}계절 · 시간 · 날씨</small></span></button>`
              : `<button data-fx="${it.id}" ${opt}><i class="pthumb" data-lpic="${it.id}" aria-hidden="true"></i><span><b><span class="nm">${pkMark(fixName(it.id), txt)}</span></b><small>${via ? '다른 이름 <mark>' + esc(via) + '</mark> · ' : ''}${esc(fxSub(it.id))}</small></span></button>`,
          )
          .join('')}</div>${pkMoreHtml(sh.length, r.length)}`
      : pkEmptyHtml(PK_EMPTY.조명(q));
    count = pkSearchCount(q, '조명', r.length, sh.length);
    short = r.length + '개';
  } else {
    const bar = `<div class="seg kr gtabs" aria-label="종류">${FX_CATS.map(c => `<button data-cat="${c}" aria-pressed="${c === fxCat}">${c}</button>`).join('')}</div>`;
    if (fxCat === '햇빛') {
      body = `<div class="addgrid thumbs" role="listbox" id="fxRes" aria-label="햇빛"><button data-fx="SUN" class="sunbtn" ${opt}><i class="pthumb sunpic" aria-hidden="true">☀</i><span><b><span class="nm">햇빛 (태양)</span></b><small>계절 · 시간 · 날씨 · 방위</small></span></button></div>`;
      count = '햇빛 1개';
    } else if (fxFam) {
      const f = FAMILIES.find(x => x[1] === fxFam && x[0] === fxCat);
      body = `<div class="fxpath"><button type="button" class="pkmorebtn" data-up="1">‹ 종류</button><b>${f[1]}</b></div><div class="addgrid sizes thumbs" role="listbox" id="fxRes" aria-label="${f[1]}">${f[2].map(id => `<button data-fx="${id}" ${opt}><i class="pthumb" data-lpic="${id}" aria-hidden="true"></i><span><b><span class="nm">${fixTag(id)}</span></b><small>${esc(fxSub(id))}</small></span></button>`).join('')}</div>`;
      count = `${f[1]} ${f[2].length}개`;
    } else {
      const fs = FAMILIES.filter(f => f[0] === fxCat);
      body = `<div class="addgrid thumbs" role="listbox" id="fxRes" aria-label="${fxCat}">${fs
        .map(f => {
          const ids = f[2];
          return `<button data-fam="${f[1]}" ${opt}><i class="pthumb" data-lpic="${ids[ids.length >> 1]}" aria-hidden="true"></i><span><b><span class="nm">${f[1]}</span><i class="go" aria-hidden="true">›</i></b><small>${ids.length > 1 ? fixTag(ids[0]) + ' – ' + fixTag(ids[ids.length - 1]) : fixTag(ids[0])} · ${ids.length}종</small></span></button>`;
        })
        .join('')}</div>`;
      count = `${fxCat} 계열 ${fs.length}개`;
    }
    body = bar + body;
    short = '';
  }
  const act = keep && fxNav.act && fxNav.act.dataset.fx;
  fxBody.innerHTML = body;
  paintPics(fxBody);
  pkCount(fxHead, count, short);
  fxNav.reset(act ? fxBody.querySelector(`[data-fx="${act}"]`) : null);
}
function fxPut(id) {
  if (id === 'SUN') {
    state.set.sun.on = true;
    selObj = { id: 'SUN', kind: 'light' };
    changed(true, true);
    toast('햇빛을 켰어요');
    return;
  }
  if (GRIPS[id]) return addGrip(id);
  const s = cur(),
    k = afKey(s),
    sb = s[k];
  // start as a 45° key from the camera's left, 2.5 m off the subject
  const a = Math.atan2(s.cam.x - sb.x, s.cam.z - sb.z) - 45 * DEG,
    fx = FIX(id);
  const l = {
    id: 'L' + Date.now().toString(36),
    fx: fx.id,
    mod: modsFor(fx)[0],
    x: +(sb.x + Math.sin(a) * 2.5).toFixed(2),
    y: { bulb: 1.0, street: 3.9 }[fixKind(fx.id)] || 2.2,
    z: +(sb.z + Math.cos(a) * 2.5).toFixed(2),
    track: null,
    dim: 0.5,
    pan: 0,
    tilt: -20,
  };
  const aims = !/^(bulb|street)$/.test(fixKind(fx.id));
  if (aims) aimLight(l, s, k);
  else if (fixKind(fx.id) === 'street') {
    l.tilt = -89;
    l.dim = 1;
  }
  lightSpot(l, s, sb, k, aims || undefined);
  shotLights().push(l);
  selObj = { id: l.id, kind: 'light' };
  if (flat()) camSel = false;
  changed(true, true);
  topShow(l);
  if (!lampHold(l) && !flat()) toast(`${josa(fx.name, '을', '를')} 놓았어요`);
}
// a new light never lands on one already there: it swings round the subject in 30° steps until it stands clear
function lightSpot(l, s, sb, k, aim) {
  const taken = () => shotLights(s).some(o => Math.hypot(o.x - l.x, o.z - l.z) < 0.6);
  if (!taken()) return;
  const r = Math.hypot(l.x - sb.x, l.z - sb.z) || 2.5,
    a0 = Math.atan2(l.x - sb.x, l.z - sb.z);
  for (const d of [30, -30, 60, -60, 90, -90, 120, -120, 150, -150, 180]) {
    l.x = +(sb.x + Math.sin(a0 + d * DEG) * r).toFixed(2);
    l.z = +(sb.z + Math.cos(a0 + d * DEG) * r).toFixed(2);
    if (!taken()) break;
  }
  if (aim) aimLight(l, s, k);
  else if (aim === false) {
    const la = lookAngles(l, { x: sb.x, y: 1.2, z: sb.z });
    l.pan = +la.pan.toFixed(1);
    l.tilt = +la.tilt.toFixed(1);
  }
}
// a grip goes between a light and the subject it lights: the selected light, otherwise the brightest one; it faces that light
function gripPlace(g, s = cur()) {
  const L = lightCtx(s),
    sel = selObj && L.lights.find(li => li.l.id === selObj.id),
    li = sel || L.lights.filter(x => !x.prop).sort((a, b) => b.I0 - a.I0)[0],
    G = GRIPS[g.fx];
  const sb = li && li.l.track ? subjOf(s, li.l.track) : s[afKey(s)],
    T = { x: sb.x, y: headY(s, sb), z: sb.z };
  const P = li ? li.P : { x: T.x + 2, y: 2.2, z: T.z + 2 },
    f = G.kind === 'flag' ? 0.6 : 0.45; // silks and nets sit nearer the light, a flag nearer the subject
  g.x = +(P.x + (T.x - P.x) * f).toFixed(2);
  g.y = +(P.y + (T.y - P.y) * f).toFixed(2);
  g.z = +(P.z + (T.z - P.z) * f).toFixed(2);
  const la = lookAngles({ x: g.x, y: g.y, z: g.z }, P);
  g.pan = +la.pan.toFixed(1);
  g.tilt = +la.tilt.toFixed(1);
  if (G.kind === 'flag') g.y = +(g.y + G.h * 0.3).toFixed(2); // set a little high, so it cuts the top of the beam (the usual first cut) rather than the face
}
function addGrip(id) {
  const g = { id: 'G' + Date.now().toString(36), fx: id };
  gripPlace(g);
  shotLights().push(g);
  selObj = { id: g.id, kind: 'light' };
  changed(true, true);
  topShow(g);
  toast(`${josa(GRIPS[id].name, '을', '를')} 세웠어요`);
}
const layFold = b => {
  if (!layersOn() || b.getAttribute('aria-expanded') !== 'true') return false;
  selObj = null;
  lightPage = '';
  syncSet();
  syncBars();
  renderWorld();
  return true;
};
// the room changes size: what stands at a wall (a window, a sofa with its back to it) goes with that wall, and so does a light at it, behind it or in
// a lamp that moved. On a smaller floor people and the camera are brought inside too: a camera behind a wall films the wall. Returns how many were
function roomResize(py) {
  const r0 = roomInfo(),
    was = state.set.room;
  state.set.room = py ? { ...(was || {}), py, h: was ? was.h : 2.7, fin: was ? was.fin : 'white' } : null;
  const r1 = roomInfo();
  if (!r0 || !r1) return 0;
  const near = 0.4,
    lamps = [],
    ax = ['x', 'z'],
    span = (o, a) => {
      const v = footprint(o).map(q => q[a]);
      return [Math.min(...v), Math.max(...v)];
    };
  const L = state.set.props,
    led = new Set(L.flatMap(o => ridersOf(o.id).map(r => r.id))),
    sets = L.filter(o => !led.has(o.id)).map(o => ({
      o,
      a: spotOf(o),
      R: ridersOf(o.id),
      h: WALLED[o.type] && !freeWallOf(o) ? roomHole(o, r0) : null,
    })); // what stands on a piece, or is set into a drawn wall, goes with it
  for (const { o, a: from, R, h } of sets) {
    const ends = () => {
      if (o.x !== from.x || o.z !== from.z) {
        lamps.push({ x: from.x, z: from.z, dx: o.x - from.x, dz: o.z - from.z });
        for (const q of R) putAs(q, carried(q, from, spotOf(o)));
      }
    };
    if (h) {
      const s = h.i % 2 ? -1 : 1,
        d = (s * (r1.side - r0.side)) / 2,
        lim = Math.max(0, r1.side / 2 - h.half - 0.05);
      if (h.i < 2) {
        o.z = +(o.z + d).toFixed(3);
        o.x = +clamp(o.x, -lim, lim).toFixed(3);
      } else {
        o.x = +(o.x + d).toFixed(3);
        o.z = +clamp(o.z, -lim, lim).toFixed(3);
      }
      ends();
      continue;
    } // a window stays in its wall
    if (
      PROPS[o.type].flat &&
      ax.every(a => {
        const [lo, hi] = span(o, a);
        return lo - r0[a + '0'] < near && r0[a + '1'] - hi < near;
      }) &&
      o.sx
    ) {
      Object.assign(o, { sx: +r1.side.toFixed(3), sd: +r1.side.toFixed(3), x: 0, z: 0 });
      continue;
    } // a floor laid wall to wall
    for (const a of ax) {
      const [lo, hi] = span(o, a),
        L1 = r1[a + '0'],
        H1 = r1[a + '1'],
        gl = lo - r0[a + '0'],
        gh = r0[a + '1'] - hi;
      let t = gh < near && gh <= gl ? H1 - r0[a + '1'] : gl < near ? L1 - r0[a + '0'] : 0;
      if (hi - lo <= H1 - L1) {
        if (lo + t < L1) t = L1 - lo;
        else if (hi + t > H1) t = H1 - hi;
      }
      o[a] = +(o[a] + t).toFixed(3);
    }
    ends();
  }
  let n = 0;
  const inside = (p, m) => {
    const x = clamp(p.x, r1.x0 + m, r1.x1 - m),
      z = clamp(p.z, r1.z0 + m, r1.z1 - m);
    if (Math.hypot(x - p.x, z - p.z) < 0.005) return;
    p.x = +x.toFixed(3);
    p.z = +z.toFixed(3);
    n++;
  };
  const seen = new Set(),
    less = r1.side < r0.side;
  for (const sh of state.shots) {
    for (const l of shotLights(sh)) {
      if (seen.has(l)) continue;
      seen.add(l);
      const q = lamps.find(w => Math.hypot(w.x - l.x, w.z - l.z) < 0.35);
      if (q) {
        l.x = +(l.x + q.dx).toFixed(3);
        l.z = +(l.z + q.dz).toFixed(3);
      } else
        for (const a of ax) {
          if (r0[a + '1'] - l[a] < near) l[a] = +(l[a] + r1[a + '1'] - r0[a + '1']).toFixed(3);
          else if (l[a] - r0[a + '0'] < near) l[a] = +(l[a] + r1[a + '0'] - r0[a + '0']).toFixed(3);
          else if (less) l[a] = +clamp(l[a], r1[a + '0'] + 0.2, r1[a + '1'] - 0.2).toFixed(3);
        }
    }
    if (!less) continue;
    for (const c of [sh.cam, sh.end && sh.end.cam]) if (c) inside(c, 0.35);
    for (const k of subjKeys(sh)) {
      inside(sh[k], 0.3);
      if (sh.end && sh.end.actors && sh.end.actors[k]) inside(sh.end.actors[k], 0.3);
    }
  }
  return n;
}
// a room put round a place that had only the sun is pitch dark: it gets a ceiling light (in a big room four)
function roomLamp(ev0) {
  const s = state.shots,
    rm = roomInfo();
  if (!rm || !s.some((x, i) => faceLight(x).ev < ev0[i] - 4)) return false;
  const n = rm.side > 6.5 ? 2 : 1,
    y = +(rm.h - PROPS.roomlight.h).toFixed(3);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      state.set.props.push({
        id: pieceId(),
        fin: 'white',
        type: 'roomlight',
        lit: 100,
        x: +(((i - (n - 1) / 2) * rm.side) / 2).toFixed(2),
        z: +(((j - (n - 1) / 2) * rm.side) / 2).toFixed(2),
        y,
        yaw: 0,
      });
  return true;
}
// the catalogue shows each piece as a little 3D picture, like a building game's catalogue: drawn once, from its own model, when first seen
function propThumb(type) {
  let faces = [];
  try {
    faces = propFaces({ id: 'thumb_' + type, type, x: 0, z: 0, yaw: 0, fin: 'white' });
  } catch (e) {
    return '';
  }
  return facesPic(faces);
}
// a small picture of a list of faces seen from above at an angle, lit from the upper left; glowing faces are drawn warm white
function facesPic(faces, az = 35, el = 28) {
  const cv = document.createElement('canvas'),
    W = 120,
    H = 84,
    dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = W * dpr;
  cv.height = H * dpr;
  const ctx = cv.getContext('2d');
  ctx.scale(dpr, dpr);
  az *= DEG;
  el *= DEG;
  const d = { x: Math.sin(az) * Math.cos(el), y: Math.sin(el), z: Math.cos(az) * Math.cos(el) },
    r = { x: Math.cos(az), y: 0, z: -Math.sin(az) };
  const u = { x: d.y * r.z - d.z * r.y, y: d.z * r.x - d.x * r.z, z: d.x * r.y - d.y * r.x },
    Lt = norm({ x: d.x + 0.4, y: d.y + 0.8, z: d.z - 0.2 }),
    D = p => p.x * d.x + p.y * d.y + p.z * d.z;
  const pr = p => ({ x: p.x * r.x + p.z * r.z, y: -(p.x * u.x + p.y * u.y + p.z * u.z) }),
    vis = faces.filter(f => f.m.two || f.n.x * d.x + f.n.y * d.y + f.n.z * d.z > 0);
  let x0 = 1e9,
    x1 = -1e9,
    y0 = 1e9,
    y1 = -1e9;
  vis.forEach(f =>
    f.p.forEach(p => {
      const q = pr(p);
      x0 = Math.min(x0, q.x);
      x1 = Math.max(x1, q.x);
      y0 = Math.min(y0, q.y);
      y1 = Math.max(y1, q.y);
    }),
  );
  if (!isFinite(x0)) return '';
  const k = Math.min((W - 14) / (x1 - x0 || 1), (H - 12) / (y1 - y0 || 1)),
    ox = W / 2 - ((x0 + x1) / 2) * k,
    oy = H / 2 - ((y0 + y1) / 2) * k;
  vis
    .map(f => ({ f, z: f.p.reduce((a, p) => a + D(p), 0) / f.p.length }))
    .sort((a, b) => a.z - b.z)
    .forEach(({ f }) => {
      const sh = 0.42 + 0.58 * Math.max(0, f.n.x * Lt.x + f.n.y * Lt.y + f.n.z * Lt.z),
        c =
          f.m.emit !== undefined
            ? `rgba(255,236,196,${f.m.dim ? 0.55 + f.m.dim * 0.4 : 1})`
            : f.m.rgb
              ? `rgb(${f.m.rgb.map(v => enc(Math.min(1, v * 1.25 * sh))).join(',')})`
              : f.m.css || '#888';
      ctx.beginPath();
      f.p.forEach((p, i) => {
        const q = pr(p);
        i ? ctx.lineTo(ox + q.x * k, oy + q.y * k) : ctx.moveTo(ox + q.x * k, oy + q.y * k);
      });
      ctx.closePath();
      ctx.globalAlpha = f.m.alpha ? Math.max(0.35, f.m.alpha) : 1;
      ctx.fillStyle = c;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = c;
      ctx.lineWidth = 0.6;
      ctx.stroke();
    });
  return cv.toDataURL('image/png');
}
// lights and grips: the fixture on its stand, turned three-quarters toward the viewer
function lightPic(id, mod = '') {
  const key = 'l:' + id + ':' + mod;
  if (picCache.has(key)) return picCache.get(key);
  let src = '';
  try {
    let faces;
    if (GRIPS[id]) faces = gripFaces({ fx: id, x: 0, y: GRIPS[id].h / 2 + 0.45, z: 0, pan: 0, tilt: 0 });
    else {
      const fx = FIX(id),
        y = fixKind(id) === 'bulb' ? 0.6 : 0.75,
        D = norm({ x: Math.sin(5 * DEG), y: -0.2, z: Math.cos(5 * DEG) });
      faces = fixtureFaces({
        l: { id: 'thumb', fx: id, x: 0, y, z: 0, pan: 0, tilt: 0, ...(mod ? { mod } : {}) },
        P: { x: 0, y, z: 0 },
        D,
        K: Array.isArray(fx.K) ? 5600 : fx.K,
        col: [1, 1, 1],
      });
      if (!/^(bulb|tube|china|balloon)$/.test(fixKind(id))) faces = faces.filter(f => f.p.every(q => q.y > y - 0.3));
    } // the head and yoke, not the stand
    src = facesPic(faces, 40, 18);
  } catch (e) {
    src = '';
  }
  picCache.set(key, src);
  return src;
}
// camera rigs: the rig with the camera on it, at a lens height it can reach
function rigPic(id) {
  const key = 'r:' + id;
  if (picCache.has(key)) return picCache.get(key);
  let src = '';
  try {
    const r = RIG(id),
      rg = rigRange(r),
      y = clamp(1.4, rg.min, Math.min(rg.max, 4)),
      s = newShot({ rig: id, cam: { x: 0, y, z: -3, pan: 0, tilt: 0, roll: 0 } });
    src = facesPic(rigFaces(s).concat(camFaces(s)), 55, 18);
  } catch (e) {
    src = '';
  }
  picCache.set(key, src);
  return src;
}
// pictures are drawn as their buttons come into view (a few per frame), so a list opens at once
function paintPic(el) {
  const { lpic, lmod, rpic } = el.dataset;
  picInto(el, lpic ? 'l_' + lpic + (lmod ? '_' + lmod : '') : 'r_' + rpic, () =>
    lpic ? lightPic(lpic, lmod || '') : rigPic(rpic),
  );
}
function paintPics(root) {
  root.querySelectorAll('[data-lpic],[data-rpic]').forEach(el => {
    if (el.style.backgroundImage) return;
    const k = el.dataset.lpic ? 'l:' + el.dataset.lpic + ':' + (el.dataset.lmod || '') : 'r:' + el.dataset.rpic;
    if (picCache.has(k) || !picIO) paintPic(el);
    else picIO.observe(el);
  });
}
const propSize = v => `${+v.w.toFixed(2)}×${+v.d.toFixed(2)}×${+v.h.toFixed(2)}m`;
const paintThumbs = root =>
  root
    .querySelectorAll('[data-thumb]')
    .forEach(el => el.style.backgroundImage || (thumbIO ? thumbIO.observe(el) : thumbInto(el, el.dataset.thumb)));
// the search box over the catalogue: typing lists every group's pieces that fit (Korean, initial sounds, the English names)
const propItems = PROP_GROUPS.flatMap(([g, ids]) =>
  ids.map(k => ({
    id: k,
    b: g,
    f: [PROPS[k].name, (EN_PROP[k] || '').replace(/^(an?|the) /, ''), g, k],
    cho: PROPS[k].name,
  })),
);
let propQ = '',
  propShow = 80;
function propFind(keep) {
  const box = $('#propAdd'),
    res = $('#propRes'),
    foot = box.querySelector('.pkresfoot'),
    q = propQ.trim();
  box.classList.toggle('searching', !!q);
  res.hidden = !q;
  if (!q) {
    foot.innerHTML = '';
    res.innerHTML = '';
    const g = box.dataset.g,
      n = (PROP_GROUPS.find(x => x[0] === g) || [0, []])[1].length;
    pkCount(propHead, `${g} 소품 ${n}개`, '');
    propNav.reset();
    return;
  }
  const r = pkSearch(q, propItems, PK_ALIAS.prop),
    sh = r.slice(0, propShow),
    act = keep && propNav.act && propNav.act.dataset.prop;
  res.innerHTML = sh
    .map(
      ({ it, txt }) =>
        `<button data-prop="${it.id}" role="option" tabindex="-1" aria-selected="false"><i class="pthumb" data-thumb="${it.id}" aria-hidden="true"></i><span><b><span class="nm">${pkMark(PROPS[it.id].name, txt)}</span></b><small>${propSize(PROPS[it.id])}</small></span></button>`,
    )
    .join('');
  foot.innerHTML = r.length ? pkMoreHtml(sh.length, r.length) : pkEmptyHtml(PK_EMPTY.소품(q));
  paintThumbs(res);
  pkCount(propHead, pkSearchCount(q, '소품', r.length, sh.length), r.length + '개');
  propNav.reset(act ? res.querySelector(`[data-prop="${act}"]`) : null);
}
// building-game drag (mouse · pen): press a picture in the catalogue and drag it onto the 3D stage — the piece follows the pointer over the
// floor and lands where you let go (released anywhere else, it is put back). A plain click still starts placing as before.
let dragProp = null;
let editLock = null; // the edit pane whose slider is being dragged is not rebuilt mid-drag
const BACK_BTN =
  '<button class="btn sm ghost" data-back aria-label="목록으로"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg><span class="labpro">목록</span></button>';
// folds inside a page that is redrawn on every change remember that they are open
const keepFold = e => {
  const k = e.target.dataset && e.target.dataset.keep;
  if (!k) return;
  foldOpen[e.target.open ? 'add' : 'delete'](k);
  if (k === 'joints') renderWorld();
};
const PROP_NONE =
  '<div class="empty"><b>놓은 소품 없음</b><button class="btn sm" data-goadd="set">소품 고르기</button></div>';
// 간편: the placed lights as a dimmer board. A row for each light: its colour and name (they open its page), its dimmer, its level.
// The rows stay where they are while a dimmer is held; only their values are written
// the lamps, signs and screens among the pieces: those of one kind are dimmed together here, each by itself on its own page
const shineOf = t => state.set.props.filter(o => o.type === t && litOf(o) !== null && (litOf(o) > 0 || !lampOf(o).off));
const shineRows = () =>
  [...new Set(state.set.props.filter(o => lampOf(o)).map(o => o.type))]
    .map(t => {
      const L = shineOf(t),
        q = PROPS[t].lamp;
      if (!L.length) return null;
      const K = lampK(L[0]),
        rgb = q.rgb || (q.pts || [{}])[0].rgb;
      return {
        id: 'T:' + t,
        name: PROPS[t].name + (L.length > 1 ? ` ${L.length}개` : ''),
        css: K ? kelvinCss(K) : rgb ? lightCss(rgb) : kelvinCss(q.K || 6500),
        v: Math.round(Math.max(...L.map(litOf)) * 100),
        lo: q.off ? 1 : 0,
        K,
      };
    })
    .filter(Boolean);
let mixSig = '',
  lightPage = '';
const lightDot = li =>
  (FIX(li.l.fx).rgb && li.l.cmode === 'rgb') || (GELS[li.l.gel] && GELS[li.l.gel].t)
    ? lightCss(li.col)
    : kelvinCss(li.K);
function syncMix(L, sn, se) {
  const box = $('#lightList'),
    tot = {},
    nth = {},
    sel = selObj && selObj.kind === 'light' ? selObj.id : '';
  const rows = [
    ...(sn.on ? [{ id: 'SUN', name: '햇빛', css: kelvinCss(se.sunK), txt: hhmm(sn.hour) }] : []),
    ...L.lights
      .filter(li => !li.prop)
      .map(li => ({ id: li.l.id, name: lightLabel(li.l), css: lightDot(li), v: Math.round((li.l.dim ?? 1) * 100) })),
    ...shineRows(),
    ...L.grips.map(g => ({
      id: g.id,
      name: GRIPS[g.fx].name,
      css: { silk: '#e8e8e4', net: '#555', flag: '#111' }[GRIPS[g.fx].kind],
      txt: '',
    })),
  ];
  rows.forEach(r => (tot[r.name] = (tot[r.name] || 0) + 1));
  rows.forEach(r => {
    const n = r.name;
    if (tot[n] > 1) r.name = `${n} ${(nth[n] = (nth[n] || 0) + 1)}`;
  });
  const sig = 'm' + isPro() + rows.map(r => r.id + ':' + r.name + (r.v === undefined ? '-' : '')).join('|');
  if (sig !== mixSig) {
    mixSig = sig;
    box._put = undefined;
    box.innerHTML = rows.length
      ? `<div class="sechd">놓은 조명</div>` +
        rows
          .map(
            r =>
              `<div class="mixrow" data-id="${r.id}"><button type="button" class="mixname" data-id="${r.id}" aria-pressed="false"><i class="sw"></i><b>${r.name}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 7l5 5-5 5"/></svg></button>${r.v === undefined ? '' : `<input type="range" data-ldim="${r.id}" min="${r.lo ?? 1}" max="100" step="1" value="${r.v}" aria-label="${r.name} 밝기">`}<output></output></div>`,
          )
          .join('')
      : isPro()
        ? '<div class="empty"><b>놓은 조명 없음</b><button class="btn sm" data-goadd="light">조명 추가</button></div>'
        : '<p class="sum mixnone">놓은 조명 없음</p>';
  }
  rows.forEach(r => {
    const row = box.querySelector(`.mixrow[data-id="${CSS.escape(r.id)}"]`),
      i = row.querySelector('input'),
      o = row.querySelector('output'),
      t = r.v === undefined ? r.txt : r.v ? r.v + '%' : '꺼짐';
    row.querySelector('i').style.background = r.css;
    row.querySelector('.mixname').setAttribute('aria-pressed', sel === r.id);
    if (i && +i.value !== r.v) i.value = r.v;
    if (o.textContent !== t) o.textContent = t;
  });
}
/* what stands in the set, as layers (computer): a line for each, and the settings of the one that is picked open right under its line. The boxes stay where they are
   in the page and only take their place with `order`, so a slider that is held is never moved or rebuilt. Walls, floors and what is built of them lie in one group. */
const layersOn = () => inspOn() && !PLAN.on;
let layGroup = false;
const LAY_CHEV = '<svg class="lchev" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 7l5 5-5 5"/></svg>',
  layBuilt = o => !!(PROPS[o.type].free || WALLED[o.type]);
function layProps(picked) {
  const box = $('#propList'),
    all = state.set.props,
    B = all.filter(layBuilt),
    tot = {},
    nth = {},
    nm = o => {
      const n = PROPS[o.type].name;
      return tot[n] > 1 ? `${n} ${(nth[n] = (nth[n] || 0) + 1)}` : n;
    };
  all.forEach(o => {
    const n = PROPS[o.type].name;
    tot[n] = (tot[n] || 0) + 1;
  });
  const open = layGroup || B.some(o => picked.has(o.id)),
    sig = 'L' + open + all.map(o => o.id + o.type).join();
  if (box.dataset.sig !== sig || !box.querySelector('.lrow,.mixnone')) {
    box.dataset.sig = sig;
    box._put = undefined;
    const row = o => {
      const b = layBuilt(o);
      return `<button type="button" class="lrow${b ? ' sub' : ''}" data-id="${o.id}" aria-pressed="false" aria-controls="propEdit"><i class="pthumb" ${b ? '' : `data-thumb="${o.type}"`} aria-hidden="true">${b ? `<svg viewBox="0 0 24 24">${B_ICON[WALLED[o.type] ? 'open' : o.type] || (SHAPES[o.type] || SHAPES.block)[1]}</svg>` : ''}</i><span class="nm">${nm(o)}</span>${LAY_CHEV}</button>`;
    };
    box.innerHTML = all.length
      ? all
          .filter(o => !layBuilt(o))
          .map(row)
          .join('') +
        (B.length
          ? `<button type="button" class="lrow lgroup" data-lgroup aria-expanded="${open}"><i class="pthumb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3.5 7V5.500h6l2 2h9V19h-17z"/></svg></i><span class="nm">벽 · 구조물</span><small>${B.length}</small>${LAY_CHEV}</button>${open ? B.map(row).join('') : ''}`
          : '')
      : '<p class="sum mixnone">놓은 소품 없음</p>';
    paintThumbs(box);
  }
  box.querySelectorAll('button[data-id]').forEach(b => b.setAttribute('aria-pressed', picked.has(b.dataset.id)));
}
// each line and the open settings take their places
function layOrder(box, edit, id) {
  const on = layersOn();
  let at = 0;
  [...box.children].forEach((r, i) => {
    r.style.order = on ? i * 2 + 2 : '';
    const me = !!id && r.dataset.id === id;
    r.classList.toggle('lopen', on && me);
    const b = r.matches('button') ? r : r.querySelector('button');
    if (b && b.dataset.id) {
      if (on) b.setAttribute('aria-expanded', me);
      else b.removeAttribute('aria-expanded');
    }
    if (me) at = i * 2 + 3;
  });
  edit.style.order = on ? at || 1 : '';
}
// the line that was just picked comes into sight with its settings
function laySee() {
  if (!layersOn() || !selObj) return;
  const db = $('#drawer .db'),
    r = db && db.querySelector('.lopen'),
    e = r && r.closest('.ptab').querySelector('.edit');
  if (!e) return;
  if (inspHold) inspHold();
  const D = db.getBoundingClientRect(),
    a = r.getBoundingClientRect(),
    z = e.getBoundingClientRect(),
    head = 40;
  if (a.top < D.top + head || z.bottom > D.bottom) db.scrollTop += a.top - D.top - head;
}
let lastSel = null,
  setFrom = '';
function syncSet() {
  $('#app').classList.toggle('layers', layersOn());
  const s = cur(),
    set = state.set;
  // picking something in 3D brings up its tab
  const sid = selObj && selObj.id;
  if (sid !== lastSel) {
    const was = lastSel;
    lastSel = sid;
    surfTab = {};
    if (sid && layersOn()) requestAnimationFrame(() => requestAnimationFrame(laySee));
    if (paneTabSel.set !== 'props') setFrom = paneTabSel.set || 'room';
    if (!selObj && was && small() && pane === 'set' && paneTabSel.set === 'props' && setFrom) paneTab('set', setFrom); // the tab the piece was picked from comes back
    if (selObj && selObj.kind === 'light') paneTab('light', 'placed');
    else if (selObj && selObj.kind === 'prop') paneTab('set', 'props');
    else if (selObj && selObj.kind === 'subj') {
      poseK = castK = selObj.k;
      syncPose();
      syncCast();
    }
  }
  // equipment
  const ev = shotRig(s),
    auto = !s.rig || s.rig === 'auto',
    g = ev.geo;
  $('#rigStat').className = 'rigstat' + (ev.ok ? '' : ' bad');
  putHTML(
    $('#rigStat'),
    `<div class="rs-t"><b>${ev.r.name}${auto ? ' · 자동' : ''}</b><span>렌즈 높이 ${fmt(s.cam.y, 2)}m · 가능 ${fmt(ev.rg.min, 2)}–${fmt(ev.rg.max, 2)}m</span>` +
      (ev.ok ? '' : `<span class="warn-t">${ev.why.join(' · ')}</span>`) +
      `</div><div class="row">` +
      (isCrane(ev.r)
        ? `<button class="btn sm primary" id="rigCrane" aria-pressed="${craneOn}">${craneOn ? '크레인 조작 끝' : '크레인 움직이기'}</button>`
        : '') +
      (s.cam.y >= ev.rg.min - 0.005 && s.cam.y <= ev.rg.max + 0.005
        ? ''
        : `<button class="btn sm" id="rigFit">높이 맞추기</button>`) +
      (auto ? '' : `<button class="btn sm" id="rigAuto">자동</button>`) +
      `</div>`,
  );
  const rigBtn = r => {
    const e = rigEval(r, s);
    return `<button data-rig="${r.id}" class="${e.ok ? 'ok' : 'no'}" aria-pressed="${!auto && s.rig === r.id}" title="${esc(r.name)}${e.ok ? '' : ' · ' + esc(e.why.join(' · '))}"><i class="pthumb" data-rpic="${r.id}" aria-hidden="true"></i><b>${r.name.replace('텔레스코픽 크레인 ', '텔레크레인 ').replace(/ \(.*\)$/, '')}</b><small>${fmt(e.rg.min, 2)}–${fmt(e.rg.max, r.kind === 'drone' || r.kind === 'cable' ? 0 : 2)}m</small></button>`;
  };
  if (
    putHTML(
      $('#rigList'),
      RIG_GROUPS.map(
        ([t, ids]) =>
          `<div class="cat">${t}</div><div class="riglist thumbs">${ids.map(id => rigBtn(RIG(id))).join('')}</div>`,
      ).join(''),
    )
  ) {
    paintPics($('#rigList'));
    groupTabs($('#rigList'), (RIG_GROUPS.find(([, ids]) => ids.includes(ev.r.id)) || [])[0]);
  }
  // lights
  {
    const t = todOf(set),
      sn = set.sun;
    document.querySelectorAll('#todSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tod === t));
    document.querySelectorAll('#wxSeg button').forEach(b => {
      b.setAttribute('aria-pressed', b.dataset.wx === (sn.wx || 'clear'));
      b.disabled = !sn.on;
    });
    document
      .querySelectorAll('#seasonSeg button')
      .forEach(b =>
        b.setAttribute(
          'aria-pressed',
          SEASONS.find(x => x[2] === +b.dataset.m)[2] ===
            SEASONS.reduce((m, x) => (Math.abs(x[2] - sn.month) < Math.abs(m - sn.month) ? x[2] : m), 99),
        ),
      );
    $('#todSum').textContent = sn.on
      ? `해 ${hhmm(sn.hour)} · 고도 ${fmt(sunPos(sn.month, sn.hour).el, 0)}°`
      : { night: '야간 · 자연광 없음', studio: '스튜디오 · 자연광 없음' }[t] || '하늘빛만 · 햇빛 꺼짐';
  }
  const L = lightCtx(s);
  const sn = set.sun,
    se = sn.on ? sunEnv(sn) : null;
  syncMix(L, sn, se);

  const page = !liteOn() || (!!selObj && selObj.id === lightPage),
    sl = page && selObj && selObj.kind === 'light' && shotLights(s).find(l => l.id === selObj.id);
  if (editLock === '#lightEdit') {
  } else if (page && selObj && selObj.id === 'SUN' && sn.on) {
    const p = se.pos,
      L0 = lux(irr(L, { x: s.A.x, y: 0, z: s.A.z }, UP, null));
    putHTML(
      $('#lightEdit'),
      `<div class="edit sunedit"><h4>${BACK_BTN}햇빛</h4>
      ${rangeRow('month', '월', 1, 12, 1, sn.month, sn.month + '월')}
      ${rangeRow('hour', '시각', 4, 21, 1 / 12, sn.hour, hhmm(sn.hour))}
      <div class="lh"><span>날씨</span><div class="seg kr">${Object.entries(WEATHER)
        .map(([k, n]) => `<button data-wx="${k}" aria-pressed="${(sn.wx || 'clear') === k}">${n}</button>`)
        .join('')}</div></div>
      ${rangeRow('north', '북쪽', 0, 345, 15, sn.north || 0, (sn.north || 0) + '°', 0)}
      <div class="row"><button class="btn sm warn" data-del="1">햇빛 끄기</button></div></div>`,
    );
  } else if (sl && isGrip(sl)) {
    const G = GRIPS[sl.fx],
      li = L.lights.find(x => x.cuts.includes(sl.id));
    putHTML(
      $('#lightEdit'),
      `<div class="edit"><h4>${BACK_BTN}${G.name}</h4>
      ${rangeRow('y', '높이', 0.3, 6, 0.05, sl.y, fmt(sl.y, 2) + 'm')}
      <div class="xrow"><label>팬</label><input type="range" data-k="pan" min="-180" max="180" step="1" value="${sl.pan || 0}" aria-label="팬"><output>${Math.round(sl.pan || 0)}°</output></div><div class="xrow"><label>틸트</label><input type="range" data-k="tilt" min="-90" max="90" step="1" value="${sl.tilt || 0}" aria-label="틸트"><output>${Math.round(sl.tilt || 0)}°</output></div>
      <div class="row"><button class="btn sm" data-gripfit="1">조명과 인물 사이로</button></div>
      <p class="sum">${
        G.kind === 'flag'
          ? '빛 가림'
          : !li
            ? '지나가는 조명 없음'
            : `${fixName(li.l.fx).replace(/ \(.*\)/, '')} 빛을 ${G.kind === 'silk' ? '−1스톱 · 확산' : G.t < 0.6 ? '−1스톱' : '−½스톱'}`
      }</p>
      <div class="row ldel"><button class="btn sm warn" data-del="1">삭제</button></div></div>`,
    );
  } else if (sl) {
    const fx = FIX(sl.fx),
      li = L.lights.find(x => x.l === sl),
      sb = s[afKey(s)],
      md = modOf(sl, fx),
      bm = beamOf(sl, fx);
    const hrow = `<div class="xrow"><label>높이</label><input type="range" data-k="y" min="0.2" max="8" step="0.05" value="${sl.y}" aria-label="높이"><output>${fmt(sl.y, 1)}m</output></div>`;
    putHTML(
      $('#lightEdit'),
      `<div class="edit"><h4>${BACK_BTN}${isPro() ? fx.name : lightLabel(sl)}</h4>
      <div class="xrow"><label>밝기</label><input type="range" data-k="dim" min="1" max="100" step="1" value="${Math.round((sl.dim ?? 1) * 100)}" data-def="100" aria-label="밝기"><output>${Math.round((sl.dim ?? 1) * 100)}%</output></div>${isPro() ? hrow : ''}
      ${
        md
          ? `<div class="lh modrow" data-pro><span>앞에 다는 것</span><select class="modsel" data-mod="1" aria-label="모디파이어">${modsFor(
              fx,
            )
              .map(id => `<option value="${id}"${md.id === id ? ' selected' : ''}>${MODS[id].name}</option>`)
              .join('')}</select></div>`
          : ''
      }
      ${
        fx.rgb
          ? `<div class="lh" data-pro><span>색 모드</span><div class="seg kr">${[
              ['cct', 'CCT'],
              ['rgb', 'HSI'],
              ['gel', '젤'],
            ]
              .map(([k, n]) => `<button data-cmode="${k}" aria-pressed="${(sl.cmode || 'cct') === k}">${n}</button>`)
              .join('')}</div></div>`
          : ''
      }
      ${bm.range ? '<div data-pro>' + rangeRow('beam', md && md.id === 'fresatt' ? '빔 각 (어태치)' : '스팟 ↔ 플러드', bm.range[0], bm.range[1], 1, bm.v, bm.v + '°') + '</div>' : ''}
      ${
        fx.rgb && sl.cmode === 'rgb'
          ? `<div class="xrow"><label>색상</label><input type="range" class="hue" data-k="hue" min="0" max="359" step="1" value="${sl.hue ?? 0}" data-def="0" aria-label="색상"><output>${Math.round(sl.hue ?? 0)}°</output></div><div class="xrow"><label>채도</label><input type="range" data-k="sat" min="0" max="100" step="1" value="${sl.sat ?? 100}" data-def="100" aria-label="채도"><output>${Math.round(sl.sat ?? 100)}%</output></div>`
          : Array.isArray(fx.K) && !(fx.rgb && sl.cmode === 'gel')
            ? '<div data-pro>' +
              rangeRow(
                'K',
                '색온도',
                fx.K[0],
                fx.K[1],
                100,
                sl.K ?? 5600,
                (sl.K ?? 5600) + 'K',
                fx.K[0] <= 5600 && 5600 <= fx.K[1] ? 5600 : undefined,
              ) +
              '</div>'
            : ''
      }
      ${
        fx.rgb && sl.cmode !== 'gel'
          ? ''
          : `<div class="lh"><span>${isPro() ? '젤' : '색'} · ${(GELS[sl.gel || 'none'] || GELS.none || { name: '' }).name}</span><div class="sw gels">${Object.entries(
              GELS,
            )
              .map(
                ([k, v]) =>
                  `<button data-gel="${k}"${!v.t ? ' class="none dk"' : (0.2126 * v.t[0] + 0.7152 * v.t[1] + 0.0722 * v.t[2]) / Math.max(...v.t) < 0.3 ? ' class="dk"' : ''} aria-pressed="${(sl.gel || 'none') === k}" title="${v.name}" aria-label="컬러 ${v.name}" style="--c:${v.t ? linCss(v.t) : kelvinCss(Array.isArray(fx.K) ? (sl.K ?? 5600) : fx.K)}"></button>`,
              )
              .join('')}</div></div>`
      }
      ${
        fx.gobo
          ? `<div class="lh" data-pro><span>패턴</span><div class="seg kr">${Object.entries(GOBOS)
              .map(([k, v]) => `<button data-gobo="${k}" aria-pressed="${(sl.gobo || 'win') === k}">${v}</button>`)
              .join('')}</div></div>`
          : ''
      }
      ${isPro() ? '' : hrow}
      ${
        bm.beam < 360
          ? isPro()
            ? `<div class="xrow"><label>팬</label><input type="range" data-k="pan" min="-180" max="180" step="1" value="${sl.pan || 0}" aria-label="팬"><output>${Math.round(sl.pan || 0)}°</output></div><div class="xrow"><label>틸트</label><input type="range" data-k="tilt" min="-90" max="30" step="1" value="${sl.tilt || 0}" aria-label="틸트"><output>${Math.round(sl.tilt || 0)}°</output></div>
      <div class="row"><button class="btn sm" data-aim="1" aria-label="조명을 ${esc(castName(afKey(s)))} 쪽으로 돌리기">${esc(castName(afKey(s)))} 쪽으로 돌리기</button></div>`
            : `<div class="row"><button class="btn sm" data-aim="1" aria-label="조명을 ${esc(castName(afKey(s)))} 쪽으로 돌리기">${esc(castName(afKey(s)))} 쪽으로 돌리기</button></div><details class="fold" data-keep="lpt"${foldOpen.has('lpt') ? ' open' : ''}><summary>방향 세밀하게</summary><div class="xrow"><label>팬</label><input type="range" data-k="pan" min="-180" max="180" step="1" value="${sl.pan || 0}" aria-label="팬"><output>${Math.round(sl.pan || 0)}°</output></div><div class="xrow"><label>틸트</label><input type="range" data-k="tilt" min="-90" max="30" step="1" value="${sl.tilt || 0}" aria-label="틸트"><output>${Math.round(sl.tilt || 0)}°</output></div></details>`
          : ''
      }
      <div class="row ldel"><button class="btn sm warn" data-del="1">조명 삭제</button></div>
</div>`,
    );
  } else putHTML($('#lightEdit'), '');
  // room
  const rm = roomInfo();
  document
    .querySelectorAll('#roomSeg button')
    .forEach(b => b.setAttribute('aria-pressed', +b.dataset.py === (rm ? rm.py : 0)));
  document.querySelectorAll('#ceilSeg button').forEach(b => {
    b.setAttribute('aria-pressed', !!rm && +b.dataset.h === rm.h);
    b.disabled = !rm;
  });
  $('#ceilSeg').parentElement.hidden = $('#finSeg').hidden = !rm;
  if (rm) {
    const t = roomTrim(rm, 0);
    surfBox($('#finSeg'), [
      ['fin', rm.fin || 'white', '벽', SURF_WALL, undefined, t],
      ...trimCol('fin', t, rm.tmat, rm.fin),
      ['floor', state.set.room.floor || 'oak', '바닥', SURF_FLOOR],
    ]);
  }
  $('#bgSeg').parentElement.hidden = !!rm;
  document.querySelectorAll('#bgSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.bg === bgOf()));
  if (rm) {
    const camIn = inRoom(s.cam, rm),
      outL = L.lights.filter(x => !x.inRoom && !x.prop).length;
    $('#roomInfo').innerHTML =
      `${rm.py}평 · ${fmt(rm.side, 2)} × ${fmt(rm.side, 2)}m · 천장 ${rm.h}m · 창 ${L.nWin || 0}개` +
      (camIn ? '' : '<br><span class="warn-t">카메라가 방 밖에 있어요</span>') +
      (outL ? `<br><span class="warn-t">방 밖 조명 ${outL}개는 벽에 막혀요</span>` : '');
  } else $('#roomInfo').innerHTML = '';
  $('#roomInfo').hidden = !rm;
  const picks = chosen(),
    picked = new Set(picks.map(o => o.id));
  if (inspOn()) layProps(picked);
  else if (isPro())
    putHTML(
      $('#propList'),
      set.props
        .map(
          o =>
            `<button data-id="${o.id}" aria-pressed="${picked.has(o.id)}"><span class="nm">${PROPS[o.type].name}</span><span>${fmt(o.x, 1)}, ${fmt(o.z, 1)} · ${o.yaw || 0}°</span></button>`,
        )
        .join('') || PROP_NONE,
    );
  else {
    const sig = set.props.map(o => o.id + o.type).join();
    if ($('#propList').dataset.sig !== sig || !$('#propList').querySelector('.pthumb,.empty')) {
      $('#propList')._put = undefined;
      $('#propList').innerHTML =
        set.props
          .map(
            o =>
              `<button data-id="${o.id}" aria-pressed="false"><i class="pthumb" data-thumb="${o.type}" aria-hidden="true"></i><span class="nm">${PROPS[o.type].name}</span></button>`,
          )
          .join('') || PROP_NONE;
      paintThumbs($('#propList'));
      $('#propList').dataset.sig = sig;
    }
    $('#propList')
      .querySelectorAll('button[data-id]')
      .forEach(b => b.setAttribute('aria-pressed', picked.has(b.dataset.id)));
  }
  $('#propPlaced').hidden = !set.props.length;
  $('#propPlaced b').textContent = set.props.length;
  const sp = selObj && selObj.kind === 'prop' && set.props.find(o => o.id === selObj.id);
  if (editLock === '#propEdit') {
  } else if (sp) {
    const C = picks.length > 1;
    putHTML($('#propEdit'), C ? manyPage(picks) : piecePage(sp, rm));
    const L = C ? manySurf(picks) : pieceSurf(sp);
    if (L.length) surfBox($('#propEdit .surfbox'), L);
  } else putHTML($('#propEdit'), '');
  layOrder($('#propList'), $('#propEdit'), picks.length === 1 && sp ? sp.id : '');
  layOrder($('#lightList'), $('#lightEdit'), selObj && selObj.kind === 'light' ? selObj.id : '');
  document.querySelectorAll('.ptab').forEach(t => t.classList.toggle('editing', !!t.querySelector('.edit')));
  if (buildSeen()) syncBuild();
}
