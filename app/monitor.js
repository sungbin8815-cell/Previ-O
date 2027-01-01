// The monitor: its picture, guides, the phone as a camera, aiming, and the lens, focus and exposure controls beside it.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- start / end keyframes: the bar over the stage ---------- */
// [시작] [끝] picks which keyframe every control edits; ▶ plays the shot through its length; a shot without an end offers to make one
function syncKfBar() {
  const bar = $('#kfBar');
  if (!bar) return;
  const s = canon(() => cur()),
    has = !!s.end;
  const show = moveOn || (has && kfShown(s));
  bar.hidden = view !== 'edit' || !show;
  syncMoveBar(s); // only a shot that moves (camera or people) has a start and an end to switch between
  $('#kfSeg').hidden = $('#playBtn').hidden = false;
  document.querySelectorAll('#kfSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.kf === kf));
  $('#playBtn').innerHTML = play
    ? '<svg class="i" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>'
    : '<svg class="i" viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>';
  const hud = $('#kfHud');
  if (play) {
    const at = (play.t * play.dur) / 1000,
      ev = play.ev.filter(x => x.t <= at + 0.01),
      more = (play.sizes ? ' · ' + play.sizes : '') + (ev.length ? ' · ' + eventTxt(ev) : '');
    hud.textContent = `${fmt(at, 1)}s / ${fmt(play.dur / 1000, 0)}s`;
    if (more) {
      const i = document.createElement('i');
      i.textContent = more;
      hud.append(i);
    }
  } // what the move does comes after the time, where there is room for it
  else hud.textContent = ''; // the amber [끝] already says the end is being edited
  hud.hidden = !hud.textContent;
  if (mode !== 'mon') bar.style.top = '';
  placeKf();
}
// on a computer the guide's line stands in the same corner of the picture: where the two would meet the bar goes under it. On a phone the guide
// takes the row of the view switch and the bar has the next one: the readouts and the picture of the monitor then stand under it
const kfLow = () => {
  const b = $('#kfBar');
  return phone.matches && b && !b.hidden && b.offsetTop > 40 ? (moveOn ? b.offsetHeight : 44) : 0;
};
function placeKf() {
  const b = $('#kfBar'),
    g = $('#startList');
  if (!b) return;
  if (b.style.marginTop) b.style.marginTop = '';
  if (mode === 'mon' && vsz && vsz.kf !== undefined && vsz.kf !== kfLow()) {
    vsz = null;
    requestAnimationFrame(() => {
      if (!vsz) drawMonitor();
    });
  }
  placeKfPip(b);
  if (b.hidden || !g || g.hidden || phone.matches) return;
  const r = b.firstElementChild.getBoundingClientRect(),
    q = g.getBoundingClientRect();
  if (r.width && r.left < q.right + 8 && r.right > q.left - 8 && r.top < q.bottom + 4 && r.bottom > q.top - 4)
    b.style.marginTop = Math.round(q.bottom + 8 - r.top) + 'px';
  placeKfPip(b);
}
// on a tablet and a computer the small picture of the monitor goes under the bar where the two would meet (a phone: app.css)
function placeKfPip(b) {
  const p = $('#pip');
  if (p.style.marginTop) p.style.marginTop = '';
  if (b.hidden || p.hidden || phone.matches || multi()) return;
  const r = b.firstElementChild.getBoundingClientRect(),
    q = p.getBoundingClientRect();
  if (r.width && q.width && r.right > q.left - 8 && r.left < q.right + 8 && r.top < q.bottom + 8 && r.bottom > q.top - 8)
    p.style.marginTop = Math.round(r.bottom + 8 - q.top) + 'px';
}
// the button of 무빙: the start is the picture as it stands, so it goes straight to the end, which is set by moving anything. Pressed again it puts the bar away; an end where nothing moved is none
function moveMode(on = !moveOn) {
  if (view !== 'edit') setView('edit');
  if (PLAN.on) planEnd();
  if (placing) cancelPlace();
  if (seq) stopSeq();
  else if (play) stopPlay();
  if (build.on) buildToggle(false);
  if (tape.on) $('#tapeBtn').click();
  moveOn = on;
  $('#app').classList.toggle('moving', on);
  $('#topShot').setAttribute('aria-pressed', on);
  if (on) {
    if (pane && small()) openPane(null);
    if (!canon(() => kfShown(cur()))) setKf('end');
  } else {
    kfReset();
    const s = cur();
    if (s.end && !MOVING[s.move] && !endDiffers(s)) s.end = null;
  }
  railMove();
  vsz = null;
  wsz = null;
  changed(false, true);
}
const railMove = () => $('#rail [data-pane="shot"]').setAttribute('aria-pressed', moveOn);
function syncMoveBar(s) {
  const b = $('#mvBar');
  b.hidden = !moveOn;
  if (!moveOn) return;
  $('#mvName').textContent = moveName(s).replace(/ \d+°$/, '');
  const arc = s.move === 'arc' && !!s.end;
  $('#mvTurn').hidden = !arc;
  if (arc) $('#mvTurnOut').textContent = `${Math.round(Math.abs(canon(() => arcTurn(cur()))))}°`;
  $('#mvEase').setAttribute('aria-pressed', (s.ease || 'ease') === 'ease');
  $('#mvDel').disabled = !s.end;
}
/* ---------- monitor ---------- */
// upright phone, from the top: the view switch, one line of readouts, the picture, and the control band (pad · guide buttons · height). With a
// sheet open the band is gone, and the picture goes up only as far as the sheet makes it
function sizeViewPhone(st, cv, dh, asp, dpr) {
  const box = $('#vfbox'),
    pro = isPro(),
    sh = st.clientHeight,
    mw = st.clientWidth,
    low = kfLow(),
    off = pro && dh > 0 && pane === 'cam',
    top = 52 + (tutTop || 0) + (off && low ? low : 38 + low); // low: the row of 시작 · 끝 while the guide has the first one; off: the camera sheet has the readouts
  $('#app').classList.remove('tallvf');
  box.style.removeProperty('--hx');
  if (asp < 0.75 && !seq && !tutTop && !low) {
    const kf = !$('#kfBar').hidden && !!$('#kfBar').offsetWidth,
      fs = 48; // an upright picture: it takes the room beside the controls, not only the room above them
    if (dh && !kf) {
      const top = 8,
        room = mw - 136 - fs - 6,
        H = Math.floor(Math.min(sh - dh - top - 8, room / asp)),
        W = Math.round(H * asp),
        x = 136 + Math.max(0, (room - W) / 2);
      if (H > sh - dh - 90 - 8) {
        $('#app').classList.add('tallvf');
        return put(W, H, x, top, 104);
      }
    }
    if (!dh) {
      const room = mw - 124 - 80,
        H = Math.floor(Math.min(sh - top - 10, room / asp)),
        W = Math.round(H * asp),
        x = 124 + (room - W) / 2,
        y = top + Math.max(0, (sh - top - 10 - H) / 2);
      const r = put(W, H, x, y, 104),
        vt = $('.vfbox .vf-tools');
      vt.style.left = Math.round(16 - x) + 'px';
      vt.style.transform = 'none';
      vt.style.top = Math.round(sh - 12 - 104 - 8 - vt.offsetHeight - y) + 'px';
      return r;
    }
  }
  function put(W, H, x, y, pad) {
    cv.style.width = W + 'px';
    cv.style.height = H + 'px';
    cv.width = W * dpr;
    cv.height = H * dpr;
    box.style.width = W + 'px';
    st.style.paddingBottom = '';
    box.style.transform = `translate(${Math.round(x - (mw - W) / 2)}px,${Math.round(y - (sh - H) / 2)}px)`;
    $('#movePad').style.setProperty('--pad', pad + 'px');
    box.style.setProperty('--hx', Math.round(x - (mw - W) / 2) + 'px');
    const vt = $('.vfbox .vf-tools');
    vt.classList.remove('edge');
    vt.style.right = '';
    return { W, H, dpr, kf: low };
  }
  const pad = Math.round(clamp(sh - top - mw / asp - 32, 104, 132)),
    band = seq ? 12 : pad + 24 /* while the scene plays the pad is away */,
    fit = b => Math.min(mw / asp, Math.max(50, sh - top - b));
  const H0 = fit(band),
    rest = top + (sh - top - band - H0) / 2,
    H1 = dh ? fit(dh + 8) : H0,
    H = Math.floor(H1),
    W = Math.round(Math.max(80, H1 * asp)) /* the whole width, not a pixel less */,
    y = dh ? Math.max(top, Math.min(rest, sh - dh - 8 - H)) : rest;
  cv.style.width = W + 'px';
  cv.style.height = H + 'px';
  cv.width = W * dpr;
  cv.height = H * dpr;
  box.style.width = W + 'px';
  st.style.paddingBottom = '';
  box.style.transform = `translateY(${Math.round(y - (sh - H) / 2)}px)`;
  $('#movePad').style.setProperty('--pad', pad + 'px');
  const vt = $('.vfbox .vf-tools');
  vt.classList.remove('edge');
  vt.style.right = vt.style.transform = '';
  const aside = Math.ceil(16 + pad + 6 - (mw - vt.offsetWidth) / 2); // on a narrow phone the round pad reaches past where they stand
  vt.style.left = aside > 0 ? `calc(50% + ${aside}px)` : '';
  vt.style.top = Math.round(sh - 12 - pad - y + (pad - vt.offsetHeight) / 2) + 'px';
  return { W, H, dpr, kf: low };
}
function sizeView() {
  const st = $('#vf'),
    cv = $('#view'),
    asp = aspectV(),
    dpr = devicePixelRatio || 1;
  // with a panel open on a phone, the monitor moves into the space the panel leaves, so lens and exposure changes show at once
  const dr = $('#drawer'),
    dock = phone.matches && !dr.hidden,
    dh = dock ? Math.max(0, st.getBoundingClientRect().bottom - dr.getBoundingClientRect().top) : 0; // what the sheet covers
  $('#app').classList.toggle('mondock', dock); // not 'dock': that is the floating window's class (.dock is position:fixed)
  if (phone.matches) return sizeViewPhone(st, cv, dh, asp, dpr);
  // the frame is as large as the stage allows at the shot's aspect ratio; the controls float over the edges
  // the readouts run in a strip above the picture, never on it; nothing stands below it (the camera panel has every value)
  const up = hudTight ? 38 : 25,
    hudH = up; // the status line above (names over values when it is narrow)
  const maxW = st.clientWidth - 16,
    maxH = st.clientHeight - 16 - hudH;
  // with false colour on, keep a gutter on each side wide enough for its key, so the key never sits on the picture
  const fcPad = showFC ? 2 * 84 : 0;
  let W = Math.min(maxW, st.clientWidth - fcPad),
    H = W / asp;
  if (H > maxH) {
    H = maxH;
    W = H * asp;
  }
  const lift = -up / 2; // shift so the picture stays centred in what the line above leaves
  W = Math.floor(Math.max(80, W));
  H = Math.floor(Math.max(50, H));
  cv.style.width = W + 'px';
  cv.style.height = H + 'px';
  cv.width = W * dpr;
  cv.height = H * dpr;
  $('#vfbox').style.width = W + 'px';
  $('#vfbox').style.transform = `translateY(${-lift}px)`;
  return { W, H, dpr };
}
let vsz = null,
  hudTight = false;
function drawMonitor() {
  if (mode !== 'mon' && !multi()) return;
  paceTick('mon');
  PACE.coarse.mon = PACE.rough;
  if (!vsz) vsz = sizeView();
  const ctx = $('#view').getContext('2d');
  ctx.setTransform(vsz.dpr, 0, 0, vsz.dpr, 0, 0);
  const s = cur(),
    V = renderShot(ctx, vsz.W, vsz.H, s, {
      af: true,
      labels: !axisOf().show,
      thirds: showThirds,
      guideFlip,
      blur: state.blur,
      lensGrid: showLensGrid,
      lit: state.lit !== false,
      fc: showFC,
      slot: 'mon',
    }),
    o = V.o;
  const sz = autoSize(s, o),
    an = autoAngle(s),
    n = String(state.sel + 1).padStart(2, '0');
  // status line above the picture, as on a camera monitor
  const mf = (k, v) => `<span class="mf"><i>${k}</i><b>${v}</b></span>`,
    sg = (v, w) => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(1).padStart(w, '0');
  // 간편 모드: what the shot is (size, lens, angle, height, length) in plain words, instead of exposure numbers
  putHTML(
    $('#hudTop'),
    isPro()
      ? mf('FPS', fpsNow().toFixed(3)) +
          mf('SHUTTER', fmt(s.shutter ?? 180, 1)) +
          mf('IRIS', stopTxt(s.N)) +
          mf(isoInfo().ei ? 'EI' : 'ISO', s.iso ?? 800) +
          mf('ND', ((s.nd || 0) * 0.3).toFixed(1)) +
          mf('WB', `${s.wb || 5600} K`) +
          (o.tooClose
            ? `<span class="mf warn"><b>초점 불가 · 최소 ${fmtM(o.mod)}</b></span>`
            : axisOf().show && axisCheck(s).state === 'cross'
              ? '<span class="mf warn"><b>가상선을 넘었어요</b></span>'
              : wildAny(s)
                ? '<span class="mf"><b><i>벽 뗌</i></b></span>'
                : '') +
          `<span class="mcam">S${n}</span>`
      : o.tooClose
        ? `<span class="mf warn"><b>너무 가까워서 초점이 안 맞아요</b></span><span class="mf warn"><i>최소</i><b>${fmtM(o.mod)}</b></span>`
        : axisOf().show && axisCheck(s).state === 'cross'
          ? '<span class="mf warn"><b>가상선을 넘었어요</b></span>'
          : mf('샷 크기', sz ? SIZES[sz].ko : '—') +
            mf('초점거리', `${fmt(s.f, s.f < 20 ? 1 : 0)}mm`) +
            mf('앵글', an.ko.replace(/ 레벨$/, '')) +
            mf('높이', fmt(s.cam.y, 2) + 'm') +
            mf('길이', s.dur + '초').replace('"mf"', '"mf mlen"') +
            (wildAny(s) ? '<span class="mf"><b><i>벽 뗌</i></b></span>' : '') +
            `<span class="mcam">S${n}</span>`,
  );
  if (axisOf().show) drawEyelines(ctx, vsz.W, vsz.H, s, o);
  if (!QUAL.fine) drawSurround(s, o);
  placeVfTools();
  placeLegend();
  placeHud();
  qualRest();
}
// like a camera monitor, the lines run across the whole monitor, not just the picture: each stretches from the stage edge (or whatever
// floats at its height — the view switch, the keys, the guide buttons) on one side to the same on the other. A status line still too
// long for the room stacks each label over its value.
// the guide's line stands under the view switch, except where the monitor's readouts run there (a narrow stage): then beside it
function placeGuide() {
  const g = $('#startList');
  if (!g || g.hidden || phone.matches || multi() || mode !== 'mon') return;
  const st = $('#vf').getBoundingClientRect(),
    r = $('.vfbox .hud.t').getBoundingClientRect();
  g.classList.toggle('beside', r.top < st.top + 100 && r.bottom > st.top + 60);
  g.style.setProperty('--gl', Math.round($('.ov-tl').getBoundingClientRect().right - st.left + 8) + 'px');
}
function placeHud() {
  placeGuide();
  const v = $('#view').getBoundingClientRect(),
    st = $('#vf').getBoundingClientRect(),
    pad = $('#movePad'),
    cx = (v.left + v.right) / 2;
  const floats = [
    '#modeSeg',
    '.ov-tl',
    '.ov-start',
    '.ov-fs',
    '#movePad',
    '.vfbox .vf-tools',
    '#kfBar .toolbar',
    '#stageInfo',
  ]
    .map(q => $(q))
    .filter(e => e && e.offsetParent && !e.closest('[hidden]'));
  const span = h => {
    h.style.left = h.style.right = '';
    if (phone.matches) return;
    const r = h.getBoundingClientRect();
    let L = st.left + 8,
      R = st.right - 8;
    floats.forEach(e => {
      const b = e.getBoundingClientRect();
      if (!b.width || b.bottom <= r.top || b.top >= r.bottom) return;
      if (b.left + b.right < 2 * cx) L = Math.max(L, b.right + 8);
      else R = Math.min(R, b.left - 8);
    });
    h.style.left = Math.round(L - v.left) + 'px';
    h.style.right = Math.round(v.right - R) + 'px';
  };
  const top = $('.vfbox .hud.t');
  span(top);
  const fits = [
    v.left,
    v.width,
    st.width,
    top.style.left,
    top.style.right,
    top.textContent.length,
    top.childElementCount,
  ].join('|');
  if (placeHud.at === fits) return;
  placeHud.at = fits;
  top.classList.remove('tight', 'nolen');
  const over = () => top.scrollWidth > top.clientWidth + 1,
    tight = phone.matches || over();
  if (tight) top.classList.add('tight');
  if (over()) top.classList.add('nolen'); // the length is on the shot strip as well
  if (tight !== hudTight && !phone.matches) {
    hudTight = tight;
    vsz = null;
    requestAnimationFrame(() => {
      if (!vsz) drawMonitor();
    });
  } // the taller line gets its room
}
// surround view, as on a cine monitor: the stage around the frame shows, dimmed, what lies just outside it, so the monitor fills the screen.
// Rendered at half resolution through a sensor stretched to the stage, with the same focal length, so the frame sits exactly in its middle.
function drawSurround(s, o) {
  const bg = $('#viewBg');
  if (!gl || o.fish) {
    bg.hidden = true;
    return;
  }
  const st = $('#vf').getBoundingClientRect(),
    fr = $('#view').getBoundingClientRect(),
    cx = fr.left + fr.width / 2 - st.left,
    cy = fr.top + fr.height / 2 - st.top;
  const hw = Math.ceil(Math.max(cx, st.width - cx)),
    hh = Math.ceil(Math.max(cy, st.height - cy));
  if (hw * 2 <= fr.width + 2 && hh * 2 <= fr.height + 2) {
    bg.hidden = true;
    return;
  }
  const k = Math.min(1, 0.5 * (devicePixelRatio || 1)),
    W = hw * 2,
    H = hh * 2;
  if (bg.width !== Math.round(W * k) || bg.height !== Math.round(H * k)) {
    bg.width = Math.round(W * k);
    bg.height = Math.round(H * k);
  }
  Object.assign(bg.style, { width: W + 'px', height: H + 'px', left: cx - hw + 'px', top: cy - hh + 'px' });
  bg.hidden = false;
  const sens = state.sensor,
    sq = state.squeeze || 1;
  const sw = (W * o.iw) / fr.width / sq,
    sh = (H * o.ih) / fr.height; // an upright stage swaps them back the way imageArea() turns the camera on its side
  try {
    state.sensor = W >= H ? { ...SENSOR(), w: sw, h: sh } : { ...SENSOR(), w: sh, h: sw };
    aspOverride = W / H;
    const ctx = bg.getContext('2d');
    ctx.setTransform(k, 0, 0, k, 0, 0);
    renderShot(ctx, W, H, s, { labels: false, move: false, lit: true, blur: false, slot: 'sur' });
  } finally {
    state.sensor = sens;
    aspOverride = 0;
  }
}
// small live monitor in the corner of the 3D and top views
function drawPip() {
  const cv = $('#pip');
  if (mode === 'mon') {
    $('#camBar').style.maxWidth = '';
    return;
  }
  if (cv.hidden) return; // not on screen (a camera pane shows the picture)
  const st = multi() || !$('#vf').clientWidth ? $('#worldwrap') : $('#vf'),
    asp = aspectV(),
    dpr = devicePixelRatio || 1; // three views: sized on the pane it sits in
  let W = clamp(st.clientWidth * 0.3, 110, 300),
    H = W / asp;
  const mh = st.clientHeight * 0.34;
  if (H > mh) {
    H = mh;
    W = H * asp;
  }
  W = Math.round(W);
  H = Math.round(H);
  if (cv.width !== W * dpr || cv.height !== H * dpr) {
    cv.width = W * dpr;
    cv.height = H * dpr;
    cv.style.width = W + 'px';
    cv.style.height = H + 'px';
  }
  $('#camBar').style.maxWidth = Math.max(120, st.clientWidth - W - 34) + 'px';
  const ctx = cv.getContext('2d'),
    s = cur();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  PACE.coarse.pip = PACE.rough;
  renderShot(ctx, W, H, s, { labels: false, move: false, lit: state.lit !== false, blur: state.blur, slot: 'pip' });
  cv.classList.toggle('bad', optics(s).tooClose);
}
// a frame rate from an old file or a shared link that is not in the list shows as one more chip at the end (the saved value is left as it is)
function syncProduction() {
  const v = fpsNow(),
    seg = $('#fpsSeg'),
    x = seg.querySelector('[data-fpsx]');
  if (FPS_LIST.includes(v)) {
    if (x) x.remove();
  } else if (!x || +x.dataset.fps !== v) {
    if (x) x.remove();
    seg.insertAdjacentHTML('beforeend', `<button data-fps="${v}" data-fpsx aria-describedby="fpsNote">${v}</button>`);
  }
  {
    let n = $('#fpsNote');
    const off = !FPS_LIST.includes(v);
    if (off && !n) {
      seg.closest('.lh').insertAdjacentHTML('afterend', '<p class="mini fpsnote" id="fpsNote"></p>');
      n = $('#fpsNote');
    }
    if (n) {
      n.hidden = !off;
      n.textContent = off ? `${v} fps · 목록에 없는 값` : '';
    }
  }
  seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.fps === v));
}
// shot size, angle and lens over the stage in every mode
function syncHud() {
  const s = cur(),
    o = optics(s),
    sz = autoSize(s, o),
    an = autoAngle(s),
    it = insertOf(s),
    tg = it ? it.m : s[afKey(s)];
  const pop = syncHud.last !== undefined && syncHud.last !== sz;
  syncHud.last = sz;
  const pro = isPro(),
    chip = (b, k) => `<b>${b}</b>` + (k ? `<span class="k">${k}</span>` : ''); // 간편: the words alone, 프로: the code and the words
  $('#stageInfo').innerHTML =
    `<span class="chipi glass${pop ? ' pop' : ''}">${chip(sz ? (pro ? sz : SIZES[sz].ko) : '—', sz ? (pro ? SIZES[sz].ko : '') + (it ? (pro ? ' · ' : '') + esc(thingName(it)) : '') : '화면에 인물 없음')}</span><span class="chipi glass">${pro ? chip(an.k, an.ko) : chip(an.ko.replace(/ 레벨$/, ''))}</span>` +
    (an.dutch ? `<span class="chipi glass"><b>${pro ? 'DUTCH' : '더치'}</b>${fmt(s.cam.roll, 0)}°</span>` : '') +
    `<span class="chipi glass mono">${fmt(s.f, s.f < 20 ? 1 : 0)}mm ${stopTxt(s.N)} · ↕${fmt(s.cam.y, 2)}m · ↔${fmtM(Math.hypot(s.cam.x - tg.x, s.cam.z - tg.z))}</span>` +
    '<span class="stagewarn">' +
    (o.tooClose ? `<span class="chipi glass bad">초점 불가 · 최소 ${fmtM(o.mod)}</span>` : '') +
    (ev =>
      Math.abs(ev) > 2.5
        ? `<button class="chipi glass bad act" data-autoexp="1">노출 ${ev > 0 ? '+' : ''}${fmt(ev, 1)}스톱</button>`
        : '')(faceLight(s).ev) +
    '</span>';
  $('#aimB').disabled = !s.B.on;
  // the first time the camera goes out through a wall: why the wall is not in the picture (then the monitor's 「벽 뗌」 says so)
  const wild = wildAny(s);
  if (wild && syncHud.wild === false && !syncHud.told && !PLAN.on) {
    syncHud.told = true;
    const L = Object.keys(wildFree(s)).map(findPiece);
    toast(
      '가리는 벽을 떼고 보여요',
      L.length
        ? {
            label: '세워 두기',
            action: () => {
              if (cur() === s)
                wildTurn(
                  L.filter(o => findPiece(o.id)),
                  false,
                );
            },
          }
        : {},
    );
  }
  if (!PLAN.on) syncHud.wild = wild;
}
let vDrag = null;
let wheelT;
// 구도: picks the composition guide; the spiral and the triangles can be turned four ways
function syncGuide() {
  if (!GUIDES.some(g => g[0] === showThirds)) showThirds = 'thirds';
  const b = $('#gThirds'),
    on = showThirds !== 'none';
  b.setAttribute('aria-pressed', on);
  b.querySelector('.gl').textContent = on
    ? GUIDES.find(g => g[0] === showThirds)[1]
        .replace(' · 대칭', '')
        .replace('황금 ', '')
    : '구도';
  syncShowBtns();
  const fc = $('#gFC').getAttribute('aria-pressed') === 'true';
  $('#guideMenu').innerHTML =
    GUIDES.map(
      ([k, n]) => `<button role="menuitemradio" data-guide="${k}" aria-checked="${k === showThirds}">${n}</button>`,
    ).join('') +
    `<button data-gflip="1" ${showThirds === 'spiral' || showThirds === 'tri' ? '' : 'disabled'}>↻ 방향 돌리기</button>` +
    (isPro()
      ? `<button role="menuitemcheckbox" data-gfc aria-checked="${fc}">폴스컬러 노출 표시</button><button role="menuitemcheckbox" data-glens aria-checked="${showLensGrid}">렌즈 왜곡 격자</button>`
      : '') +
    `<div class="gm-row" role="group" aria-label="가이드 색">${GUIDE_COLS.map(([c, n]) => `<button data-gcol="${c}" aria-label="${n}" aria-pressed="${c === guideCol}" style="--c:${c}"></button>`).join('')}</div>` +
    `<div class="gm-row str" role="group" aria-label="선명도">${GUIDE_STR.map(([, , n], i) => `<button data-gstr="${i}" aria-pressed="${i === guideStr}">${n}</button>`).join('')}</div>`;
  try {
    localStorage.setItem('framecontis.guide', showThirds);
    localStorage.setItem('framecontis.guideflip', guideFlip);
    localStorage.setItem('framecontis.guidecol', guideCol);
    localStorage.setItem('framecontis.guidestr', guideStr);
  } catch (e) {}
}
// 프로: 「표시」 (on the picture, or in the camera view's title bar) opens the same menu; 3분할 / 폴스 step off the picture
function syncShowBtns() {
  const on = showThirds !== 'none' || $('#gFC').getAttribute('aria-pressed') === 'true';
  document.querySelectorAll('#gShow,.vpopt [data-vshow]').forEach(x => x.setAttribute('aria-pressed', String(on)));
}
const guideTrig = () =>
  [$('#gThirds'), $('#gShow'), ...document.querySelectorAll('.vpframe:not([hidden]) [data-vshow]')].find(
    b => b && b.offsetParent,
  ) || $('#gThirds');
function guideMenu(open, from) {
  const m = $('#guideMenu');
  m.hidden = !open;
  document.querySelectorAll('#gThirds,#gShow,[data-vshow]').forEach(x => x.setAttribute('aria-expanded', 'false'));
  if (!open) return;
  const t = from || guideTrig();
  t.setAttribute('aria-expanded', 'true');
  syncGuide();
  // placed by the picture (#vf) but written in the menu's own frame (with several views that is the whole stage, not the picture)
  const b = t.getBoundingClientRect(),
    st = $('#vf').getBoundingClientRect(),
    head = b.bottom <= st.top + 2;
  m.classList.toggle('wide', head); // a short camera view: four across
  const op = (m.offsetParent || $('#vf')).getBoundingClientRect(),
    mh = m.offsetHeight;
  const top = head ? st.top + 6 : Math.max(st.top + 6, Math.min(b.top, st.bottom - mh - 6));
  m.style.top = Math.round(Math.max(op.top + 6, Math.min(top, op.bottom - mh - 6)) - op.top) + 'px';
  if (head || b.left - st.left > st.width / 2) {
    m.style.left = '';
    m.style.right = Math.max(6, Math.round(op.right - (head ? b.right : b.left - 8))) + 'px';
  } // from the title bar: just under it
  else {
    m.style.right = '';
    m.style.left = Math.round(Math.max(6, Math.min(b.right + 8 - op.left, op.width - m.offsetWidth - 6))) + 'px';
  }
} // never past the edge of a narrow screen
function onPhoneTurn(e) {
  if (!vcam.on || e.alpha == null) return;
  const L = phoneLook(e),
    s = cur();
  if (!vcam.base) {
    vcam.base = { yaw: L.yaw, pitch: L.pitch, pan: s.cam.pan, tilt: s.cam.tilt };
    vcam.f = { yaw: L.yaw, pitch: L.pitch };
  }
  vcam.f.yaw += wrap180(L.yaw - vcam.f.yaw) * 0.35;
  vcam.f.pitch += (L.pitch - vcam.f.pitch) * 0.35; // a little smoothing against sensor jitter
  s.cam.pan = +wrap180(vcam.base.pan + wrap180(vcam.f.yaw - vcam.base.yaw)).toFixed(2);
  s.cam.tilt = +clamp(vcam.base.tilt + vcam.f.pitch - vcam.base.pitch, -90, 90).toFixed(2);
  const now = performance.now();
  if (now - vcam.t > 30) {
    vcam.t = now;
    changed(false);
  }
}
async function vcamToggle() {
  if (vcam.on) {
    vcam.on = false;
    removeEventListener('deviceorientation', onPhoneTurn);
    $('#gVcam').setAttribute('aria-pressed', 'false');
    changed(true);
    return;
  }
  try {
    if (
      window.DeviceOrientationEvent &&
      DeviceOrientationEvent.requestPermission &&
      (await DeviceOrientationEvent.requestPermission()) !== 'granted'
    ) {
      toast('동작 센서를 허용해야 가상 카메라를 쓸 수 있어요');
      return;
    }
  } catch (e) {
    toast('이 브라우저에서는 동작 센서를 쓸 수 없어요');
    return;
  }
  vcam.on = true;
  vcam.base = null;
  addEventListener('deviceorientation', onPhoneTurn);
  $('#gVcam').setAttribute('aria-pressed', 'true');
  toast('가상 카메라 켜짐');
  setTimeout(() => {
    if (vcam.on && !vcam.base) {
      vcamToggle();
      toast('동작 센서 신호가 없어요. 휴대폰에서 해 보세요');
    }
  }, 1500);
}
// 바닥 조도 히트맵 (프로): how much light reaches the floor, in the 3D and top views; switched in 조명 › 놓은 조명
function syncHeatBtn() {
  const b = $('#heatBtn');
  if (b) b.setAttribute('aria-pressed', showHeat);
}
let aimT = 0;
function aimPoint(s, k) {
  if (!s[k] || (k !== 'A' && !s[k].on)) return null;
  const sb = subjOf(s, k);
  return { x: sb.x, y: headY(s, sb) - (castOf(k).who === 'dog' ? 0 : 0.12), z: sb.z };
}
// what the camera is held on: the height of the person that is in the middle of the picture, and how far to the side of them it looks. null: it films nobody
function aimHeld(s) {
  const k = afKey(s),
    sb = s[k],
    sk = skeleton(k, sb),
    h = headAt(s, k),
    p = sb.pose === 'lie' ? h : sb,
    L = Math.hypot(p.x - s.cam.x, p.z - s.cam.z),
    la = lookAngles(s.cam, { x: p.x, y: h.y, z: p.z }),
    off = wrap180(s.cam.pan - la.pan);
  if (L < 0.3 || Math.abs(off) > Math.atan(optics(s).tanH * 0.6) / DEG || Math.abs(s.cam.tilt) > 80) return null;
  const y = s.cam.y + Math.tan(s.cam.tilt * DEG) * L;
  return y > footY(sb) - 0.6 && y < sk.top + 0.5 ? { x: p.x, y, z: p.z, off } : null;
}
function aimAt(k) {
  const s = cur();
  if (k === 'B' && !s.B.on) return;
  if (s.afT !== k) s.afT = k; // the person aimed at is the one in focus and the one 샷 크기 frames
  const sb = subjOf(s, k),
    la = lookAngles(s.cam, { x: sb.x, y: headY(s, sb) - (castOf(k).who === 'dog' ? 0 : 0.12), z: sb.z });
  const p0 = s.cam.pan,
    t0 = s.cam.tilt,
    dp = wrap180(la.pan - p0),
    dt = la.tilt - t0,
    st = performance.now(),
    ms = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 380;
  cancelAnimationFrame(aimT);
  const step = now => {
    const t = ms ? Math.min(1, (now - st) / ms) : 1,
      e = 1 - Math.pow(1 - t, 3);
    s.cam.pan = +wrap180(p0 + dp * e).toFixed(2);
    s.cam.tilt = +(t0 + dt * e).toFixed(2);
    if (t < 1) {
      changed(false);
      aimT = requestAnimationFrame(step);
    } else changed(true);
  };
  aimT = requestAnimationFrame(step);
}

// eyelines on the monitor: a small arrow over each visible person's head pointing the way they look on screen,
// so an over-the-shoulder and its reverse can be checked for opposite looks
function drawEyelines(ctx, W, H, s, o) {
  if (subjKeys(s).length < 2) return;
  const B = shotBasis(s),
    pr = p => {
      const d = sub3(p, B.P),
        z = dot(d, B.f);
      return z > 0.1
        ? { x: W / 2 + ((dot(d, B.r) / z / o.tanH) * W) / 2, y: H / 2 - ((dot(d, B.u) / z / o.tanV) * H) / 2 }
        : null;
    };
  subjKeys(s).forEach(k => {
    const sb = s[k],
      top = skeleton(k, sb).top + 0.06,
      f = sb.face * DEG,
      h = pr({ x: sb.x, y: top, z: sb.z }),
      e = pr({ x: sb.x + Math.sin(f) * 0.6, y: top, z: sb.z + Math.cos(f) * 0.6 });
    if (!h || !e || h.x < 8 || h.x > W - 8 || h.y < 0 || h.y > H - 8) return;
    const dx = e.x - h.x;
    nameTag(ctx, k, Math.abs(dx) < 6 ? `${k} ●` : dx > 0 ? `${k} ▶` : `◀ ${k}`, h, W);
  });
}
// the false-colour key stands outside the picture: in the left pillarbox (stops only when the gutter is narrow), or above the picture
// on an upright phone, where the band over the frame is free
function placeLegend() {
  const lg = $('#fcLegend');
  if (lg.hidden) return;
  const st = $('#vf').getBoundingClientRect(),
    fr = $('#view').getBoundingClientRect(),
    gut = fr.left - st.left,
    band = fr.top - st.top;
  // a row over the picture (upright phones, or a wide screen whose side gutters are thin but has room above); otherwise the left gutter:
  // the full key when it is wide, a 2 × 3 grid of coloured chips when it is narrow, just under the view switch
  const row = phone.matches || (gut < 70 && band >= 28);
  lg.classList.toggle('row', row);
  lg.classList.toggle('compact', !row && gut < 170);
  if (row) {
    lg.style.left = '8px';
    lg.style.right = '8px';
    lg.style.top = Math.max(4, band - lg.offsetHeight - 4) + 'px';
    return;
  }
  lg.style.right = '';
  lg.style.top = $('#modeSeg').getBoundingClientRect().bottom - st.top + 4 + 'px';
  lg.style.left = Math.max(6, (gut - lg.offsetWidth) / 2) + 'px';
}
// 3×3 / false-colour buttons: in the right pillarbox when it is wide enough, so they never cover the composition; otherwise small and
// see-through on the frame's edge. Upright phones keep them in the row under the picture.
function placeVfTools() {
  const vt = $('.vfbox .vf-tools');
  if (phone.matches) return; // sizeViewPhone has placed them
  const st = $('#vf').getBoundingClientRect(),
    fr = $('#view').getBoundingClientRect(),
    gut = st.right - fr.right,
    w = 46;
  if (gut >= w + 10) {
    vt.classList.remove('edge');
    vt.style.right = -Math.round((gut + w) / 2) + 'px';
    vt.style.top =
      Math.max(
        6,
        ...['#stageInfo', '.ov-fs']
          .map(q => $(q).getBoundingClientRect())
          .filter(r => r.height && r.right > fr.right)
          .map(r => r.bottom - fr.top + 6),
      ) + 'px';
  } // below the shot chips and the full-screen button, which share the corner
  else {
    vt.classList.add('edge');
    vt.style.right = '4px';
    vt.style.top = '24px';
  }
}
// change focal length within what the kit offers; the stop can't be faster than that lens opens
function setF(nf) {
  const s = cur(),
    f0 = s.f;
  s.f = roundF(kitF(nf));
  s.N = Math.max(s.N, maxT(KIT(), s.f));
  keepShot(s, f0);
}
// keep the shot size: the subject's image size goes with f / distance, so the camera stands at d·f/f₀ on the line to its aim point,
// at the same lens height. Measured from where the change began, so a slider drag never drifts.
let keepRef = null;
function keepShot(s, f0) {
  if (state.keepSize !== true || s.f === f0) return;
  if (!keepRef || keepRef.s !== s) {
    const B = shotBasis(s),
      d = filmed({ ...s, f: f0 }).z; // what it was a picture of before the lens changed
    keepRef = {
      s,
      f: f0,
      y: s.cam.y,
      fd: s.fd,
      d,
      T: { x: B.P.x + B.f.x * d, y: B.P.y + B.f.y * d, z: B.P.z + B.f.z * d },
      h: { x: s.cam.x, z: s.cam.z },
    };
  }
  const R = keepRef,
    T = R.T,
    dy = R.y - T.y,
    want = (R.d * s.f) / R.f,
    h0 = Math.hypot(R.h.x - T.x, R.h.z - T.z);
  const h = Math.sqrt(Math.max(0.3 * 0.3, want * want - dy * dy)),
    ux = h0 > 1e-6 ? (R.h.x - T.x) / h0 : 0,
    uz = h0 > 1e-6 ? (R.h.z - T.z) / h0 : 1;
  s.cam.x = +(T.x + ux * h).toFixed(3);
  s.cam.z = +(T.z + uz * h).toFixed(3);
  s.cam.y = R.y;
  const la = lookAngles({ x: s.cam.x, y: s.cam.y, z: s.cam.z }, T);
  s.cam.pan = +la.pan.toFixed(2);
  s.cam.tilt = +la.tilt.toFixed(2);
  if (s.focus === 'M') s.fd = +((R.fd * Math.hypot(h, dy)) / Math.hypot(h0, dy)).toFixed(2);
}
// what the pull-back did is noted under the lens buttons, never over the picture
let keepMsg = null;
// distance from the subject to the wall behind it along the camera's heading (the background it is shot against); outdoors it is far away
function bgDistance(s, sb) {
  const rm = roomInfo();
  if (!rm) {
    const y = headY(s, sb),
      h = shotBasis(s).fh,
      a = { x: sb.x, y, z: sb.z },
      b = { x: sb.x + h.x * 60, y, z: sb.z + h.z * 60 },
      t =
        Math.min(
          ...setBoxes()
            .filter(b => b.kind === 'flat')
            .map(q => segBox(q, a, b) ?? 9),
        ) * 60;
    return t > 0.3 && t <= 60 ? t : backdropDistance(s, sb);
  }
  const h = shotBasis(s).fh,
    tx = h.x > 1e-6 ? (rm.x1 - sb.x) / h.x : h.x < -1e-6 ? (rm.x0 - sb.x) / h.x : Infinity,
    tz = h.z > 1e-6 ? (rm.z1 - sb.z) / h.z : h.z < -1e-6 ? (rm.z0 - sb.z) / h.z : Infinity;
  const t = Math.min(tx, tz);
  return t > 0.3 ? t : Infinity;
}
// background compression: same-size objects shrink with distance, so the background's scale next to the subject is d / (d + B).
// at(f) = the same subject size shot on focal length f: the camera stands at d·f/f₀
function compression(s, o) {
  const { p: sb, z: d } = filmed(s),
    Braw = bgDistance(s, sb),
    B = isFinite(Braw) ? Braw : 60;
  const at = f => {
    const df = (d * f) / s.f;
    return { f, d: df, ratio: df / (df + B), bgH: 3 / (2 * (df + B) * (o.ih / 2 / f)) };
  };
  return { ...at(s.f), d, B, far: !isFinite(Braw), at };
}
let lensBrowse = null,
  lensKid = null;
function escL(t) {
  return String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
} // esc is defined further down
function fillKitSel(b) {
  const kt = KIT(),
    sel = $('#kitSel'),
    ks = KITS.filter(k => lensBrandOf(k) === b),
    gs = KIT_GRPS.filter(g => ks.some(k => KIT_GRP(k) === g));
  const opt = k =>
    `<option value="${k.id}">${escL(k.name)}${k.sq ? ` · ${k.sq}x` : ''}${k.cover ? ` · ${k.cover}` : ''}${k.T ? ` · ${stopTxt(k.T.d, k)}` : ''}</option>`;
  sel.innerHTML =
    (lensBrandOf(kt) === b ? '' : `<option value="" disabled>${escL(b)} 렌즈 고르기</option>`) +
    (gs.length > 1
      ? gs
          .map(
            g =>
              `<optgroup label="${g}">${ks
                .filter(k => KIT_GRP(k) === g)
                .map(opt)
                .join('')}</optgroup>`,
          )
          .join('')
      : ks.map(opt).join(''));
  sel.dataset.b = b + '|' + kt.id;
}
function syncKitSel() {
  const kt = KIT(),
    sel = $('#kitSel'),
    bs = $('#lensBrand');
  if (lensKid !== kt.id) {
    lensKid = kt.id;
    lensBrowse = null;
  }
  const b = lensBrowse || lensBrandOf(kt);
  if (document.activeElement !== bs && bs.value !== b) bs.value = b;
  if (sel.dataset.b !== b + '|' + kt.id) fillKitSel(b);
  if (document.activeElement !== sel)
    sel.value = sel.querySelector(`option[value="${CSS.escape(kt.id)}"]`) ? kt.id : '';
}
let ringWheelT = 0,
  ringWheelC = 0;
function kitFocals() {
  const k = KIT(),
    S = SENSOR(),
    crop = FF_DIAG / Math.hypot(S.w, S.h);
  if (k.type === 'prime') return k.f.slice();
  if (k.type === 'zoom') return [k.range[0], ...PRIMES.filter(f => f > k.range[0] && f < k.range[1]), k.range[1]];
  const list = PRIMES.filter(f => f * crop >= 11 && f * crop <= 450);
  if (S.id === 'iphone') list.unshift(6.86);
  return list;
}
function buildTicks() {
  const S = SENSOR(),
    crop = FF_DIAG / Math.hypot(S.w, S.h);
  $('#ticks').innerHTML = kitFocals()
    .map(
      f =>
        `<button data-f="${f}" title="35mm 환산 ${Math.round(f * crop)}mm · 최대 ${stopTxt(maxT(KIT(), f))}">${f}</button>`,
    )
    .join('');
}
// what the subject's face receives toward the camera, and how that compares with the incident light the settings need
function faceLight(s) {
  const L = lightCtx(s),
    k = afKey(s),
    sb = s[k],
    P = { x: sb.x, y: headY(s, sb), z: sb.z };
  const n = norm(sub3({ x: s.cam.x, y: s.cam.y, z: s.cam.z }, P)),
    E = lux(irr(L, add(P, n, HEAD_R), n, 'fig' + k));
  return { L, E, ev: Math.log2(Math.max(1e-4, E) / L.X.Eneed) };
}
function syncExposure() {
  const s = cur(),
    fl = faceLight(s),
    X = fl.L.X;
  const mark = (id, a, v) =>
    document.querySelectorAll(id + ' button').forEach(b => b.setAttribute('aria-pressed', +b.dataset[a] === v));
  $('#shLab').textContent = `셔터 1/${shutterSpeed(s.shutter ?? 180)}`;
  document.querySelectorAll('#shSeg button').forEach(b => (b.textContent = `${b.dataset.sh}°`));
  // the ISO buttons follow the camera: its own values, native ones marked
  {
    const info = isoInfo(),
      now = s.iso ?? 800,
      list = info.list.includes(now) ? info.list : [...info.list, now].sort((a, b) => a - b),
      key = list.join() + '/' + info.native.join();
    if ($('#isoSeg').dataset.k !== key) {
      $('#isoSeg').dataset.k = key;
      $('#isoSeg').innerHTML = list
        .map(
          v =>
            `<button data-iso="${v}" class="${info.native.includes(v) ? 'nat' : ''}" title="${info.native.includes(v) ? '기준 감도' : ''}">${v}</button>`,
        )
        .join('');
    }
    $('#isoLab').textContent = info.ei ? 'EI' : 'ISO';
  }
  mark('#isoSeg', 'iso', s.iso ?? 800);
  mark('#shSeg', 'sh', s.shutter ?? 180);
  mark('#ndSeg', 'nd', s.nd ?? 0);
  mark('#wbSeg', 'wb', s.wb || 5600);
  if (!evAim.has(s.id)) {
    const d = fl.ev - (isPro() ? 0 : darkAim(s));
    evAim.set(s.id, Math.abs(d) <= 1.2 ? d : 0);
  }
  const ev = fl.ev,
    tFit = s.N * Math.pow(2, ev / 2),
    kmax = maxT(KIT(), s.f),
    m = $('#expMeter');
  m.textContent =
    Math.abs(ev) < 0.3
      ? '노출 적정'
      : `노출 ${ev > 0 ? '+' : ''}${fmt(ev, 1)}스톱 · 적정 ${stopTxt(fmt(Math.max(tFit, kmax), 1))}${tFit < kmax ? ' (렌즈 한계)' : ''}`;
  m.className = Math.abs(ev) > 2 ? 'warn-t' : Math.abs(ev) < 0.3 ? 'ok-t' : '';
}
