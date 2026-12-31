// Storyboard: the strip, small pictures of the shots, cards and shooting order.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- strip ---------- */
function thumbSize() {
  const asp = aspectV(),
    H = !phone.matches ? 54 : asp < 1 ? 72 : Math.min(56, Math.round(100 / asp));
  return { W: Math.round(H * asp), H };
}
function drawThumb(cv, s) {
  const { W, H } = thumbSize(),
    dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = W * dpr;
  cv.height = H * dpr;
  cv.style.width = W + 'px';
  cv.style.height = H + 'px';
  const ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  renderShot(ctx, W, H, s, { labels: false, lit: state.lit !== false, slot: 'thumb' });
}
function buildStrip() {
  const st = $('#strip'),
    had = new Map([...st.querySelectorAll('.card[data-id]')].map(c => [c.dataset.id, c.querySelector('canvas')]));
  const { W, H } = thumbSize();
  st.style.setProperty('--tw', Math.max(W, 58) + 'px');
  st.innerHTML =
    state.shots
      .map(
        (s, i) => `<div class="card" data-id="${s.id}" aria-current="${i === state.sel}" tabindex="0">
    <canvas width="${W}" height="${H}"></canvas><span class="no">S${String(i + 1).padStart(2, '0')}</span><span class="grip" title="끌어서 순서 변경">⋮⋮</span>
    <div class="m">${cardMeta(s)}</div></div>`,
      )
      .join('') + `<button class="card add" id="addCard">+ 샷 추가</button>`;
  st.querySelectorAll('.card[data-id]').forEach(el => {
    const cv = had.get(el.dataset.id);
    if (cv) el.querySelector('canvas').replaceWith(cv);
  }); // the picture it had stays until the new one is drawn
  $('#addCard').onclick = addShot;
  stripSelf();
  updateSum();
  thumbShared();
  thumbAsk();
  thumbStep(true);
}
/* The pictures of the shots are drawn only while the strip is seen, the shot in hand at once and the others one after another while nothing
   moves, and each only when its shot, or what all shots share (the set, the lamps, the sky, a model that has come), is not what it shows. */
var thumbDue = new Set(),
  thumbWas = new WeakMap(),
  stripT = 0,
  thumbAll = '',
  thumbN = 0;
const thumbSeen = () =>
  view === 'edit' &&
  $('#startScreen').hidden &&
  !$('.shots').classList.contains('folded') &&
  !(pane && phone.matches) &&
  !$('.app').classList.contains('fullscr');
function thumbShared() {
  const { W, H } = thumbSize(),
    was = thumbAll;
  thumbAll = [thumbN, W, H, JSON.stringify({ ...state, shots: 0, sel: 0, title: 0 })].join();
  return thumbAll !== was;
}
const thumbAsk = () => state.shots.forEach(s => thumbDue.add(s.id));
const thumbKey = s => JSON.stringify({ ...s, id: 0, order: 0, action: 0, dialogue: 0, note: 0, takes: 0, dur: 0 }); // its words, its length and its place in the order are not in the picture
function thumbOne(id, free) {
  const s = state.shots.find(x => x.id === id),
    el = s && $(`#strip .card[data-id="${id}"] canvas`),
    own = el && thumbKey(s),
    is = c => {
      const w = thumbWas.get(c);
      return !!w && w[0] === thumbAll && w[1] === own;
    };
  const same = el && !is(el) && [...document.querySelectorAll('#strip .card canvas')].find(is);
  if (el && !is(el) && !same && free) return;
  thumbDue.delete(id);
  if (!el || is(el)) return; // free: only what costs nothing
  if (same) {
    el.width = same.width;
    el.height = same.height;
    el.style.width = same.style.width;
    el.style.height = same.style.height;
    el.getContext('2d').drawImage(same, 0, 0);
  } else drawThumb(el, s);
  thumbWas.set(el, [thumbAll, own]);
}
function thumbStep(now) {
  clearTimeout(stripT);
  stripT = 0;
  if (!thumbDue.size || !thumbSeen()) return;
  if (now && thumbDue.has(cur().id)) {
    thumbOne(cur().id);
    for (const id of [...thumbDue]) thumbOne(id, true);
  } // (what is not seen stays due: renderAll asks again)
  else if (wDrag || play || performance.now() - PACE.end < 200) {
    stripT = setTimeout(thumbStep, 200);
    return;
  } else {
    const t = performance.now();
    while (thumbDue.size && performance.now() - t < 10) thumbOne(thumbDue.has(cur().id) ? cur().id : [...thumbDue][0]);
  }
  if (thumbDue.size) stripT = setTimeout(thumbStep, 16);
}
function updateCurrentCard() {
  const el = $(`.card[data-id="${cur().id}"]`);
  if (!el) return buildStrip();
  if (thumbShared()) thumbAsk();
  else thumbDue.add(cur().id);
  thumbStep(true);
  el.querySelector('.m').innerHTML = cardMeta(cur());
  // the 180° verdict of every shot can change with this one (the reference shot, or the people), so refresh all the badges
  state.shots.forEach(s => {
    const c = $(`.card[data-id="${s.id}"] .m`);
    if (c && s !== cur()) c.innerHTML = cardMeta(s);
  });
  updateSum();
  syncStripCur();
}
// wide screens: a timeline over the shot list — each shot as long as it lasts, a ruler in seconds, and a playhead (moves while playing)
function syncTimeline() {
  const tl = $('#tl');
  if (!tl || !wide.matches) return;
  const total = state.shots.reduce((a, s) => a + Math.max(1, s.dur || 3), 0) || 1;
  const step = total > 120 ? 30 : total > 40 ? 10 : 5,
    ticks = [];
  for (let t = step; t < total; t += step)
    ticks.push(`<i class="tl-tick" style="left:${(t / total) * 100}%"><span>${mmss(t)}</span></i>`);
  tl.innerHTML =
    state.shots
      .map(
        (
          s,
          i,
        ) => `<button class="tl-seg" data-i="${i}" style="flex-grow:${Math.max(1, s.dur || 3)}" aria-current="${i === state.sel}" title="S${String(i + 1).padStart(2, '0')} · ${s.dur}초 · ${moveName(s)}">
    <b>S${String(i + 1).padStart(2, '0')}</b><span>${s.dur}s${s.move !== 'static' ? ' · ' + moveName(s) : ''}</span></button>`,
      )
      .join('') +
    ticks.join('') +
    '<i class="tl-ph" aria-hidden="true"></i>';
  tlHead(state.shots.slice(0, state.sel).reduce((a, s) => a + Math.max(1, s.dur || 3), 0) / total);
}
const stripTime = () => {
    const t = state.shots.reduce((a, s) => a + s.dur, 0);
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  },
  stripSum = () => `${state.shots.length}컷 · ${stripTime()}`;
function updateSum() {
  syncStripCur();
  syncTimeline();
  const tt = stripTime();
  $('#sum').textContent = seq ? seq.line : stripSum();
  const sm = $('#sceneMeta'),
    full = [
      `${state.shots.length}컷 · 총 ${tt}`,
      todLabel(),
      `${fpsNow()}fps`,
      SENSOR().name.split(' (')[0],
      state.aspect,
      KIT().id === 'free' ? '자유 렌즈' : KIT().name,
    ]
      .filter(Boolean)
      .join(' · ');
  sm.dataset.full = full;
  sm.title = full;
  sm.textContent = small() ? full : `${state.shots.length}컷 · 총 ${tt}`;
} // the long line lives in the tooltip
function select(i) {
  if (play) stopPlay();
  kfReset();
  state.sel = clamp(i, 0, state.shots.length - 1);
  save();
  syncStripCur();
  document.querySelectorAll('.card[data-id]').forEach((el, j) => el.setAttribute('aria-current', j === state.sel));
  renderAll();
  if (view === 'edit') frameViewer(true);
  const el = document.querySelector('.card[aria-current="true"]'),
    st = $('#strip');
  if (el) st.scrollLeft = el.offsetLeft - st.offsetLeft - st.clientWidth / 2 + el.clientWidth / 2;
}
// the new shot picks up where this one is shown: its end, when the end is being edited (the next shot continues the move)
// a new shot picks up where the last one ended: a shot that moves hands on its end (camera, lens, focus, where everyone stands and how)
function addShot() {
  stopPlay();
  kfReset();
  const s = JSON.parse(JSON.stringify(cur())),
    e = s.end;
  if (e && endDiffers(s)) {
    if (e.cam) Object.assign(s.cam, e.cam);
    if (e.f) s.f = e.f;
    if (e.afT) s.afT = e.afT;
    for (const k of Object.keys(e.actors || {}))
      if (s[k]) {
        const a = e.actors[k];
        Object.assign(s[k], { x: a.x, z: a.z, face: a.face });
        for (const p of ['y', 'seat'])
          if (a[p]) s[k][p] = a[p];
          else delete s[k][p];
        if (a.pose) s[k].pose = a.pose;
      }
  }
  Object.assign(s, {
    id: mkId(),
    action: '',
    dialogue: '',
    note: '',
    move: 'static',
    takes: 1,
    order: nextOrder(),
    end: null,
    cross: false,
  });
  state.shots.splice(state.sel + 1, 0, s);
  state.sel++;
  save();
  buildStrip();
  renderAll();
  updateBoardIfOpen();
  if (state.shots.length === 2) toast(`S${String(state.sel + 1).padStart(2, '0')}을 더했어요`);
} // said once: after that the new card speaks for itself

// the end keyframe in the shot list: end lens and height, focus target start→end, camera travel, who walks how far
function endCols(s) {
  const e = s.end,
    one = (s.afT || 'auto') === 'auto' ? '자동' : s.afT;
  if (!e) return ['', '', one, '', ''];
  const rack = rackOf(s);
  const walks = Object.keys(e.actors || {})
    .filter(k => s[k] && (k === 'A' || s[k].on))
    .map(k => [k, Math.hypot(e.actors[k].x - s[k].x, e.actors[k].z - s[k].z)])
    .filter(([, m]) => m > 0.05);
  return [
    `${fmt(e.f, e.f < 20 ? 1 : 0)}mm`,
    `${fmt(e.cam.y, 2)}m`,
    rack ? rack.join('→') : one,
    fmt(Math.hypot(e.cam.x - s.cam.x, e.cam.y - s.cam.y, e.cam.z - s.cam.z), 1),
    walks.map(([k, m]) => `${castName(k)} ${fmt(m, 1)}m`).join(', '),
  ];
}
function specList(s) {
  const o = optics(s),
    sz = autoSize(s, o),
    an = autoAngle(s),
    mv = { ...(MOVES.find(m => m.k === s.move) || MOVES[0]), ko: moveName(s) };
  const dist = o.fish ? '피시아이' : `왜곡 ${o.k > 0 ? '+' : ''}${fmt(o.k * 100, 1)}%`,
    cp = compression(s, o);
  const it = insertOf(s),
    text = [
      sz ? `${sz} ${SIZES[sz].ko}${it ? ` · ${thingName(it)}` : ''}` : '—',
      an.ko + (an.dutch ? ' · 더치' : ''),
      `${fmt(s.f, s.f < 20 ? 1 : 0)}mm ${stopTxt(s.N)}`,
      `H ${fmt(o.hf / DEG)}°`,
      `높이 ${fmt(s.cam.y, 2)}m`,
    ];
  if (o.fish || Math.abs(o.k) >= 0.005) text.push(dist);
  const rg = shotRig(s);
  text.push(kitName(s, rg) + (rg.ok ? '' : ' ✕'));
  const cast = subjKeys(s)
    .filter(k => !it || bodyInFrame(s, k, o))
    .map(k => castName(k))
    .join('·'); // of a thing: only who is in the picture
  return { o, mv, dist, cp, text, cast };
}
let boardGen = 0,
  boardW = 0; // boardGen: bumped by every full redraw elsewhere, so cached pictures never outlive a change
// a storyboard frame on paper: size, angle and move with the length on the first line, the camera's numbers under it, then what happens
function boardPrintHtml(s, sp) {
  const [size, angle, ...nums] = sp.text;
  return (
    `<p class="bp1"><b>${esc([size, angle, sp.mv.ko].join(' · '))}</b><span>${s.dur}초</span></p><p class="bp2">${esc([...nums, sp.cast].filter(Boolean).join(' · '))}</p>${s.end ? `<p class="bp2">${esc(kfSummary(s))}</p>` : ''}` +
    `${s.action ? `<p>${esc(s.action)}</p>` : ''}${s.dialogue ? `<p class="dl">${esc(s.dialogue)}</p>` : ''}${s.note ? `<p class="hint">${esc(s.note)}</p>` : ''}`
  );
}
const boardKind = () => (aiKind === 'vid' ? '영상 프롬프트' : '이미지 프롬프트');
function boardRow(s, i) {
  const sp = specList(s),
    n = `S${String(i + 1).padStart(2, '0')}`,
    last = i === state.shots.length - 1;
  const ta = (k, lab, ph) =>
    `<label class="bfield"><span>${lab}</span><textarea data-bf="${k}" rows="1" placeholder="${ph}">${esc(s[k] || '')}</textarea></label>`;
  return `<article class="bcard brow" data-i="${i}" data-id="${esc(s.id)}">
    <div class="bside"><span class="bgrip" title="끌어서 순서 바꾸기" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/></svg></span>
      <button class="bno" type="button" title="${n}을 3D로 열기">${n}</button>
      <button class="bmv" type="button" data-mv="-1" aria-label="${n} 위로"${i ? '' : ' disabled'}><svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg></button><button class="bmv" type="button" data-mv="1" aria-label="${n} 아래로"${last ? ' disabled' : ''}><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button></div>
    <div class="bpics"><button class="bpic" type="button" aria-label="${n} 3D로 열기"><canvas data-i="${i}"></canvas></button>${s.ref ? `<figure class="bref"><img src="${s.ref.img}" alt="${n} 현장 사진"><figcaption>${esc(s.ref.lens)}${s.ref.dir != null ? ` · ${s.ref.dir}°` : ''}</figcaption><button class="bxref" type="button" aria-label="${n} 현장 사진 지우기">✕</button></figure>` : ''}</div>
    <div class="bmain">
      <div class="binfo"><b>${esc(isPro() ? sp.text[0] : sp.text[0].replace(/^[A-Z0-9+]+ /, ''))} · ${esc(sp.text[1])} · ${Math.round(s.f)}mm</b><span>${esc(sp.mv.ko)} · ${s.dur}초${sp.cast ? ' · ' + esc(sp.cast) : ''}</span></div>
      <div class="bedit">${ta('action', '액션', '인물이 하는 일')}${ta('dialogue', '대사', '인물이 하는 말')}${ta('note', '메모', '연출 메모')}</div>
      <details class="fold bprompt" data-keep="bprompt"${isPro() || foldOpen.has('bprompt') ? ' open' : ''}><summary><span>${boardKind()}</span></summary><pre class="bptext">${esc(boardPrompt(i))}</pre></details>
      <button class="btn sm bcopy" type="button" aria-label="${n} ${boardKind()} 복사">복사</button>
      <div class="bprint">${boardPrintHtml(s, sp)}</div>
    </div></article>`;
}
// the kind of prompt the board shows: every row says it, so choosing the other one is seen (nothing is rebuilt)
function boardPrompts() {
  document
    .querySelectorAll('#bKind button')
    .forEach(b => b.setAttribute('aria-pressed', b.dataset.k === (aiKind === 'vid' ? 'vid' : 'img')));
  document.querySelectorAll('#board .brow').forEach(r => {
    const i = boardIdx(r);
    if (i < 0) return;
    r.querySelector('.bptext').textContent = boardPrompt(i);
    r.querySelector('.bprompt > summary > span').textContent = boardKind();
    r.querySelector('.bcopy').setAttribute('aria-label', `S${String(i + 1).padStart(2, '0')} ${boardKind()} 복사`);
  });
}
/* 스토리보드 has what is about the shots together: the cards, the shooting order beside the camera plan, and every shot's numbers. The panel beside the views keeps only how the camera moves */
let boardAt = 'shots';
const boardNow = () => {
  const b = $(`#bTabs [data-bt="${boardAt}"]`);
  return b && !(b.hasAttribute('data-pro') && !isPro()) ? boardAt : 'shots';
};
function boardTab(t) {
  boardAt = t;
  if (view !== 'board') return setView('board');
  buildBoard();
  $('#boardView').scrollTop = 0;
}
function boardMap() {
  const cv = $('#bMap'),
    W = cv.clientWidth;
  if (!W) return;
  const b = mapBounds(mapLights()),
    H = Math.round(
      clamp(((W - 24) * (b.z1 - b.z0)) / (b.x1 - b.x0) + 40, 260, Math.max(320, Math.min(720, innerHeight - 180))),
    ),
    k = Math.min(3, devicePixelRatio || 1);
  cv.width = W * k;
  cv.height = H * k;
  cv.style.height = H + 'px';
  const c = cv.getContext('2d');
  c.setTransform(k, 0, 0, k, 0, 0);
  canon(() => drawSetupMap(c, W, H));
}
function syncTech() {
  $('#techList').innerHTML = canon(() =>
    state.shots
      .map(
        (s, i) =>
          `<article class="btrow"><h3><b>S${String(i + 1).padStart(2, '0')}</b>${autoSize(s, optics(s)) || '-'} · ${moveName(s)}</h3><canvas data-i="${i}"></canvas><table class="techtbl">${techTable(s)}</table></article>`,
      )
      .join(''),
  );
  boardWatch($('#techList'));
}
function boardWatch(box) {
  if (boardIO) boardIO.disconnect();
  const asp = aspectV(),
    cvs = [...box.querySelectorAll('canvas')];
  cvs.forEach(cv => {
    cv.style.aspectRatio = String(asp);
    cv.style.height = 'auto';
  });
  if (window.IntersectionObserver) {
    boardIO = new IntersectionObserver(
      es =>
        es.forEach(e => {
          if (e.isIntersecting) {
            boardIO.unobserve(e.target);
            boardDraw(e.target);
          }
        }),
      { root: $('#boardView'), rootMargin: '400px 0px' },
    );
    cvs.forEach(cv => boardIO.observe(cv));
  } else cvs.forEach(cv => boardDraw(cv));
}
function buildBoard() {
  const at = boardNow(),
    plan = at === 'order';
  document.querySelectorAll('#bTabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.bt === at));
  $('#board').hidden = $('#bKind').hidden = at !== 'shots';
  $('#bSplit').hidden = !plan;
  $('#bOrder').hidden = at !== 'order';
  $('#bTech').hidden = at !== 'tech';
  const a = document.activeElement,
    keep =
      a && a.closest && a.closest('#board textarea[data-bf]')
        ? { id: a.closest('.brow').dataset.id, f: a.dataset.bf, s: a.selectionStart, e: a.selectionEnd }
        : null;
  const ids = new Set(state.shots.map(x => x.id));
  [...boardPics.keys()].forEach(k => {
    if (!ids.has(k)) boardPics.delete(k);
  });
  const asp = aspectV();
  boardW = $('#boardView').clientWidth;
  $('#boardTitle').textContent = state.title || '제목 없는 씬';
  $('#boardMeta').textContent = isPro()
    ? $('#sceneMeta').dataset.full
    : `${state.shots.length}컷 · 총 ${mmss(state.shots.reduce((a, s) => a + s.dur, 0))}`;
  if (at === 'order') syncOrder();
  if (plan) boardMap();
  if (at === 'tech') syncTech();
  if (at !== 'shots') return;
  document
    .querySelectorAll('#bKind button')
    .forEach(b => b.setAttribute('aria-pressed', b.dataset.k === (aiKind === 'vid' ? 'vid' : 'img')));
  $('#board').style.setProperty('--pc', asp < 0.8 ? 5 : asp < 1.5 ? 4 : 3); // frames in a row on paper: two rows fit an A4 page
  $('#board').innerHTML =
    state.shots.map((s, i) => boardRow(s, i)).join('') +
    '<button class="btn bnew" id="bAdd" type="button">' +
    (liteOn() ? '＋ 다음 컷' : '＋ 샷 추가') +
    '</button>';
  $('#board').querySelectorAll('textarea[data-bf]').forEach(boardFit);
  // pictures are drawn as their rows come into view (a long board opens at once) and reused while the shot and set are unchanged
  if (keep) {
    const t = $(`#board .brow[data-id="${CSS.escape(keep.id)}"] textarea[data-bf="${keep.f}"]`);
    if (t) {
      t.focus();
      try {
        t.setSelectionRange(keep.s, keep.e);
      } catch (er) {}
    }
  }
  boardWatch($('#board'));
}
let boardIO = null;
function boardDraw(cv) {
  if (!cv.isConnected || cv.dataset.drawn) return;
  const s = state.shots[+cv.dataset.i];
  if (!s) return;
  const asp = aspectV(),
    W = Math.max(1, cv.clientWidth),
    H = Math.round(W / asp),
    dpr = devicePixelRatio || 1;
  const key = JSON.stringify([
    s,
    state.set,
    state.cast,
    state.sensor,
    state.kit,
    state.squeeze,
    state.blur,
    state.lit,
    asp,
    W,
    dpr,
    !!gl,
    boardGen,
  ]);
  cv.width = W * dpr;
  cv.height = H * dpr;
  cv.dataset.drawn = '1';
  const ctx = cv.getContext('2d'),
    hit = boardPics.get(s.id);
  if (hit && hit.key === key) {
    ctx.drawImage(hit.cv, 0, 0);
    return;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  renderShot(ctx, W, H, s, { blur: state.blur, lit: state.lit !== false, slot: 'board' });
  if (s.end) boardEndInset(ctx, W, H, s);
  const keep = document.createElement('canvas');
  keep.width = cv.width;
  keep.height = cv.height;
  keep.getContext('2d').drawImage(cv, 0, 0);
  boardPics.set(s.id, { key, cv: keep });
}
// a frame for paper: about 1,100 dots wide whatever the screen, as a picture (browsers print a canvas unevenly)
function paperPic(s, W = 420, k = 2.6) {
  const H = Math.round(W / aspectV()),
    cv = document.createElement('canvas');
  cv.width = Math.round(W * k);
  cv.height = Math.round(H * k);
  const c = cv.getContext('2d');
  c.setTransform(k, 0, 0, k, 0, 0);
  renderShot(c, W, H, s, { blur: state.blur, lit: state.lit !== false, slot: 'board' });
  if (s.end) boardEndInset(c, W, H, s, k);
  return cv.toDataURL('image/jpeg', 0.9);
}
// a moving or blocked shot's card: the end frame as an inset in the corner, with an arrow from start to end
function boardEndInset(ctx, W, H, s, dpr = devicePixelRatio || 1) {
  const w = Math.round(W * 0.36),
    h = Math.round(H * 0.36),
    cv = document.createElement('canvas');
  cv.width = w * dpr;
  cv.height = h * dpr;
  const c2 = cv.getContext('2d');
  c2.setTransform(dpr, 0, 0, dpr, 0, 0);
  renderShot(c2, w, h, shotAt(s, 1), { labels: false, move: false, lit: state.lit !== false, slot: 'boardEnd' });
  const x = W - w - 8,
    y = H - h - 8;
  ctx.save();
  ctx.fillStyle = '#fff';
  ctx.fillRect(x - 1.5, y - 1.5, w + 3, h + 3);
  ctx.drawImage(cv, x, y, w, h);
  ctx.font = '600 12px "Pretendard Variable", Pretendard, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(16,17,19,.82)';
  ctx.fillRect(x, y, 28, 18);
  ctx.fillStyle = '#fff';
  ctx.fillText('끝', x + 8, y + 9.5);
  ctx.restore();
}
function updateBoardIfOpen() {
  if (view === 'board') buildBoard();
}
function setView(v, quiet) {
  if (play) stopPlay();
  if (v === 'board') kfReset();
  view = v;
  $('.app').classList.toggle('boarding', v === 'board');
  if (v === 'board') {
    openPane(null);
    craneOn = false;
  }
  $('#boardBtn').setAttribute('aria-pressed', v === 'board');
  $('#editBtn').setAttribute('aria-pressed', v === 'edit');
  if (PLAN.on && v === 'edit') planDesk();
  $('#boardView').hidden = v !== 'board';
  if (v === 'board') buildBoard();
  else {
    vsz = null;
    wsz = null;
    if (!quiet) renderAll();
  }
}
// open a shot from the storyboard in the 3D edit view (in three views the 3D pane becomes the active one)
function boardOpen(i) {
  select(i);
  setView('edit');
  setMode('3d');
}
function boardMove(from, to) {
  if (to < 0 || to >= state.shots.length || from === to) return;
  const id = cur().id,
    [sh] = state.shots.splice(from, 1);
  state.shots.splice(to, 0, sh);
  state.sel = state.shots.findIndex(x => x.id === id);
  save();
  histCommit();
  buildStrip();
  buildBoard();
  const r = $(`#board .brow[data-i="${to}"] .bmv[data-mv="${to > from ? 1 : -1}"]`),
    r2 = $(`#board .brow[data-i="${to}"] .bno`);
  (r && !r.disabled ? r : r2) && (r && !r.disabled ? r : r2).focus();
}
// 더 보기 in a menu (간편): the less used rows open in place under it
function menuMore(b, on = b.getAttribute('aria-expanded') !== 'true') {
  b.setAttribute('aria-expanded', on);
  $('#' + b.getAttribute('aria-controls')).classList.toggle('open', on);
}
// one menu for everything that leaves the app: copy, CSV, print, link, files
function xMenu(open = $('#xMenu').hidden) {
  if (open) {
    if (typeof appMenu === 'function' && !$('#appMenu').hidden) appMenu(false);
    if (play) stopPlay();
    kfReset();
    syncKfBar();
    menuMore($('#xMore'), false);
  }
  $('#xMenu').hidden = !open;
  $('#exportBtn').setAttribute('aria-expanded', open);
  if (!open) $('#copyFallback').hidden = true;
}
// app menu: mode, tutorial, focus practice, calculators and key help (moved out of the export menu, which keeps only export)
function appMenu(open = $('#appMenu').hidden) {
  $('#appMenu').hidden = !open;
  $('#appMenuBtn').setAttribute('aria-expanded', open);
  if (open) {
    xMenu(false);
    menuMore($('#appMore'), false);
    const r = $('#appMenuBtn').getBoundingClientRect();
    Object.assign($('#appMenu').style, { left: Math.max(8, Math.round(r.left)) + 'px', right: 'auto' });
  }
}
