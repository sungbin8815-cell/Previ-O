// What lies over the stage: bars for the chosen thing, poses, the sun ring, dragging, fitting the view, keys and gamepad.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

function syncCrane() {
  const s = cur(),
    r = s.crane && RIG(s.rig),
    bar = $('#craneBar');
  bar.hidden = !craneOn || !!placing || !isCrane(r);
  if (bar.hidden) return;
  const [l0, l1] = craneLen(r);
  $('#craneName').textContent =
    `암 ${fmt(s.crane.len, 1)}m · 붐 ${s.crane.boom > 0 ? '+' : ''}${fmt(s.crane.boom, 0)}°`;
  $('#crLen').hidden = l0 === l1;
  $('#crIn').disabled = s.crane.len <= l0 + 1e-3;
  $('#crOut').disabled = s.crane.len >= l1 - 1e-3;
  placeCraneBar();
}
// the crane controls sit bottom-centre; where the little monitor in the corner would cover them (low windows, where it stands at the bottom), they move left of it, or above it when there is no room
// phones: the panel sheet sits over the bottom of the 3D view; how much of the view it covers lifts the small monitor above it
function syncSheetCover() {
  const app = $('#app'),
    d = $('#drawer'),
    st = $('#stage');
  if (!app || !d || !st) return;
  const cov =
    d.hidden || !app.classList.contains('docked')
      ? 0
      : Math.max(0, st.getBoundingClientRect().bottom - d.getBoundingClientRect().top);
  app.style.setProperty('--sheetcov', Math.round(cov) + 'px');
  coverTo(cov || (phone.matches ? $('#craneBar').offsetHeight || $('#placeBar').offsetHeight : 0));
} // the small sheets of the crane and of a piece in hand count as well
let covRaf = 0,
  covEnd = 0;
function coverTo(c) {
  if (Math.abs(c - covEnd) < 1) return;
  covEnd = c;
  cancelAnimationFrame(covRaf);
  const a = viewCov,
    t0 = performance.now(),
    ms = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 240;
  const st0 = $('#stage').clientHeight;
  const step = t => {
    const k = ms ? Math.min(1, (t - t0) / ms) : 1;
    viewCov = a + (c - a) * (1 - Math.pow(1 - k, 3));
    $('#viewBtns').style.bottom = Math.round(viewCov) + 'px';
    $('#camMoveBox').style.bottom = Math.round(viewCov) + 12 + 'px';
    $('#camMoveBox').classList.toggle('nofit', st0 - viewCov - 56 < $('#pip').offsetTop + $('#pip').offsetHeight + 8); // a tall sheet leaves no room under the small picture
    if (worldV) drawWorld();
    if (k < 1) covRaf = requestAnimationFrame(step);
  };
  covRaf = requestAnimationFrame(step);
}
function placeCraneBar() {
  const bar = $('#craneBar'),
    pip = $('#pip'),
    row = bar.firstElementChild;
  if (bar.hidden) return;
  bar.style.transform = '';
  bar.style.bottom = '';
  row.classList.remove('two');
  if (!phone.matches && row.scrollWidth > row.clientWidth + 1) row.classList.add('two');
  if (!pip || pip.hidden || !pip.offsetParent) return;
  const b = bar.getBoundingClientRect(),
    p = pip.getBoundingClientRect(),
    st = $('#stage').getBoundingClientRect();
  if (b.right <= p.left - 8 || b.bottom <= p.top || b.top >= p.bottom) return;
  const shift = b.right - (p.left - 8);
  if (b.left - shift >= st.left + 8) bar.style.transform = `translateX(calc(-50% - ${Math.ceil(shift)}px))`;
  else bar.style.bottom = Math.ceil(st.bottom - p.top + 8) + 'px';
}
// where the words of the chosen thing's bar do not fit (a tablet held sideways beside an open panel) its buttons keep their pictures only, none is cut in two
const tightBar = () => $('#objBar').classList.toggle('tight', !phone.matches && $('#stage').clientWidth < 760);
// floating bars: one while placing, one for the selected object (rotate, move, size, copy, delete)
// wide screens: the drawer is an inspector — picking something opens its settings beside the stage (camera, light, furniture or a person);
// with nothing picked it stays on what was open. Only a change of selection switches it, so a panel you opened yourself stays put.
let inspKey = null;
function autoInspect() {
  if (!(wide.matches || inspOn()) || view !== 'edit' || placing) return;
  const key = selObj ? selObj.id : camSel ? 'cam' : '';
  if (key === inspKey) return;
  inspKey = key;
  const want = selObj
    ? selObj.kind === 'light'
      ? 'light'
      : selObj.kind === 'subj'
        ? 'person'
        : 'set'
    : camSel
      ? 'cam'
      : null;
  if (want && pane !== want) openPane(want);
  else if (!pane) openPane('cam');
  inspSelect();
}
const foldOpen = new Set(); // folds in the panels that stay as they were left while the panel is drawn anew
let poseK = 'A',
  posePart = 'aR',
  poseSig = '';
function poseVals(o, part) {
  const r = o.rig || {},
    pose = o.pose || 'stand';
  if (!limbPart(part)) return POSE_PARTS[part].rows.map(([k]) => r[k] || 0);
  return (r[part] || limbNow(o, part)).slice();
}
// a limb nobody has moved yet: the angles it is drawn with. A hand that lies on a knee or a wheel and a leg on a low seat are placed by where they rest, not by the
// pose's own angles, so the sliders start from there and the limb does not jump at the first touch
function limbNow(o, part) {
  const pose = o.pose || 'stand',
    sd = part[1],
    arm = part[0] === 'a',
    p0 = (arm ? rigArm0 : rigLeg0)(pose, sd).slice(0, 3),
    s = cur(),
    k = CAST_KEYS.find(q => s[q] === o || (s.end && s.end.actors && s.end.actors[q] === o)) || 'A';
  if (castOf(k).who === 'dog') return p0;
  const J = skeleton(k, o).J,
    at = v => skeleton(k, { ...o, rig: { ...(o.rig || {}), [part]: v } }).J,
    ends = arm ? ['el', 'ha'] : ['kn', 'an'],
    off = v => {
      const Q = at(v);
      return ends.reduce((m, n) => m + Math.hypot(...J[n + sd].map((x, i) => x - Q[n + sd][i])), 0);
    };
  const q = rigReach(J, pose, o.rig || {}, part[0], sd, J[ends[1] + sd]).map((v, i) =>
    clamp(v, POSE_PARTS[part].rows[i][2], POSE_PARTS[part].rows[i][3]),
  );
  return off(q) < off(p0) ? q : p0;
}
function poseSet(o, part, i, v) {
  const r = { ...(o.rig || {}) };
  if (limbPart(part)) {
    const a = poseVals(o, part);
    a[i] = v;
    r[part] = a;
  } else {
    const k = POSE_PARTS[part].rows[i][0];
    if (v) r[k] = v;
    else delete r[k];
  }
  if (Object.keys(r).length) o.rig = r;
  else delete o.rig;
}
function poseClear(o, part) {
  if (!o.rig) return;
  const r = { ...o.rig };
  if (limbPart(part)) delete r[part];
  else POSE_PARTS[part].rows.forEach(([k]) => delete r[k]);
  if (Object.keys(r).length) o.rig = r;
  else delete o.rig;
}
// computers: a switch, off until it is asked for; phones: 프로 always, 간편 behind its fold
let jointSw = false;
const jointsOn = () => (inspX ? jointSw : isPro() || (deckOn() ? deckAt.pose === '관절' : foldOpen.has('joints')));
function syncPose() {
  const box = $('#poseBody');
  if (!box || pane !== 'person') return;
  const { s, k, o, c } = poseWho(),
    dog = c.who === 'dog',
    pose = o.pose || 'stand',
    keys = subjKeys(s);
  if (!POSE_PARTS[posePart]) posePart = 'aR';
  const sig = [
    s.id,
    keys.join(''),
    k,
    pose,
    o.expr || '',
    dog,
    isPro(),
    !!inspX && jointSw,
    posePart,
    RIG_KEYS.map(x =>
      posePartDone(o, x[0] === 'h' || x === 'tw' || x === 'lb' || x === 'sb' ? (x[0] === 'h' ? 'head' : 'torso') : x)
        ? 1
        : 0,
    ).join(''),
  ].join('|');
  const vals = dog ? [] : poseVals(o, posePart);
  if (sig === poseSig) {
    box.querySelectorAll('input[data-jk]').forEach(el => {
      const v = vals[+el.dataset.jk];
      if (document.activeElement !== el && +el.value !== v) el.value = v;
      const out = el.nextElementSibling;
      if (out) out.textContent = `${Math.round(+el.value)}°`;
    });
    return;
  }
  poseSig = sig;
  const who = `<div class="lh" data-dv="${esc(k)}"><span class="mini">인물</span><div class="seg kr posewho" role="group" aria-label="움직일 인물">${keys.map(x => `<button data-pk="${x}" aria-pressed="${x === k}">${esc(castLabel(x))}</button>`).join('')}</div></div>`;
  const who1 = inspX && keys.length < 2 ? '' : who; // one person: the head of the panel says who
  const poses = `<div class="dkrow" data-dk="자세" data-dv="${esc((POSES[pose] || POSES.stand).name)}"><div class="addgrid thumbs picrow poserow" role="group" aria-label="자세">${Object.entries(POSES)
    .filter(([p]) => !dog || p === 'stand' || p === 'sit')
    .map(
      ([p, v]) =>
        `<button type="button" data-ppose="${p}" aria-pressed="${pose === p}"><i class="pthumb" data-pic="p_${dog ? 'dog_' : ''}${p}" aria-hidden="true"></i><b>${v.name}</b></button>`,
    )
    .join('')}</div></div>`;
  const show = () => {
    box.querySelectorAll('[data-pic]').forEach(el => picInto(el, el.dataset.pic, () => ''));
    const r = box.querySelector('.poserow'),
      on = r && r.querySelector('[aria-pressed="true"]');
    if (on && r.scrollWidth > r.clientWidth) r.scrollLeft = on.offsetLeft - (r.clientWidth - on.offsetWidth) / 2;
  };
  if (dog) {
    box.innerHTML = who1 + poses;
    show();
    return;
  }
  const face = `<div class="lh"><span class="mini">표정</span><div class="seg kr" role="group" aria-label="표정">${Object.entries(
    EXPRS,
  )
    .map(([x, n]) => `<button data-pexpr="${x}" aria-pressed="${(o.expr || EXPR0) === x}">${n}</button>`)
    .join('')}</div></div>`;
  const P = POSE_PARTS[posePart],
    map = `<div class="bodymap" role="group" aria-label="움직일 부위">
      <svg viewBox="0 0 100 160" aria-hidden="true"><ellipse cx="50" cy="15" rx="9" ry="11"/><path d="M50 27v6M33 36h34l-4 28H37zM39 66h22l3 16H36zM34 38l-9 24-3 22M66 38l9 24 3 22M43 82l-3 34-1 34M57 82l3 34 1 34"/></svg>
      ${Object.keys(POSE_PARTS)
        .map(
          p =>
            `<button type="button" class="jdot${posePartDone(o, p) ? ' set' : ''}" data-part="${p}" aria-pressed="${posePart === p}" aria-label="${POSE_PARTS[p].name}" style="left:${POSE_MAP[p][0]}%;top:${POSE_MAP[p][1]}%"></button>`,
        )
        .join('')}</div>`;
  const rows = P.rows
    .map(
      ([, lab, min, max], i) =>
        `<div class="lh"><span class="mini">${lab}</span><input type="range" data-jk="${i}" min="${min}" max="${max}" step="1" value="${vals[i]}" aria-label="${P.name} ${lab}" data-plain><output>${Math.round(vals[i])}°</output></div>`,
    )
    .join('');
  const joints = `<div class="dkrow" data-dk="관절" data-dv="${P.name}"><div class="jgrid">${map}<div class="jside"><div class="jhead"><b>${P.name}</b><button class="btn sm ghost" data-pclear ${posePartDone(o, posePart) ? '' : 'disabled'}>되돌리기</button></div>${rows}</div></div>
    <div class="jfoot"><button class="btn sm ghost" data-pclearall ${rigOf(o) ? '' : 'disabled'}>모든 관절 되돌리기</button></div></div>`;
  box.innerHTML =
    who1 +
    poses +
    face +
    (inspX
      ? `<label class="swrow jsw"><span>관절 세부 조정</span><input type="checkbox" class="swk" role="switch" data-jsw data-plain${jointSw ? ' checked' : ''}></label>${jointSw ? joints : ''}`
      : isPro() || deckOn()
        ? joints
        : `<details class="fold" data-keep="joints"${foldOpen.has('joints') ? ' open' : ''}><summary>관절로 세밀하게</summary>${joints}</details>`);
  show();
}
// 간편 on a phone: 「카메라 옮기기」 on the 3D picture brings up the pad of the monitor, for the camera
var camMoveOn = false;
const camMoveCan = () =>
    liteOn() && mode === '3d' && !multi() && !selObj && !placing && !build.on && !craneOn && !play && !seq && !PLAN.on,
  camPadOn = () => camMoveOn && camMoveCan();
function camMoveShow(on) {
  if (on && pane) openPane(null);
  camMoveOn = on;
  syncBars();
  renderWorld();
}
function syncBars() {
  manySync();
  autoInspect();
  syncCrane();
  syncPalette();
  syncInspTarget();
  requestAnimationFrame(syncViewBtns);
  const pb = $('#placeBar'),
    ob = $('#objBar'),
    cb = $('#camBar'),
    mk = mvSubj();
  pb.hidden = !placing || build.tool === 'open' || planTop();
  planSync();
  if (build.on) selObj = null;
  cb.hidden = !!placing || build.on || craneOn || mode === 'mon' || !!mk || (small() && (!isPro() || !camSel));
  // 간편 on a phone: a chosen person shows one bar; the poses and the joystick open from it (자세 / 움직이기), one at a time
  const lite = document.documentElement.classList.contains('lite') || (small() && isPro()),
    sid = selObj && selObj.id;
  if (sid !== liteSel) {
    liteSel = sid;
    litePose = liteWalk = liteExpr = false;
  }
  const lite1 = document.documentElement.classList.contains('lite'); // 간편 phone: 자세 and 표정 are two buttons, each with its own row
  const cm = camMoveCan();
  $('#camMoveBox').hidden = !cm;
  $('#camMoveAim').hidden = !camMoveOn;
  $('#camMoveBtn').setAttribute('aria-pressed', String(camMoveOn));
  $('#movePad').hidden = !(mode === 'mon' || (mk && (!lite || liteWalk)) || (cm && camMoveOn)) || view !== 'edit';
  $('#movePad').classList.toggle('cam3d', cm && camMoveOn);
  $('#movePad').classList.toggle('subj', !!mk);
  $('#movePad').classList.toggle('asked', (!!mk && liteWalk) || (cm && camMoveOn));
  $('#app').classList.toggle('inhand', !!placing);
  if (placing) {
    $('#placeName').textContent = handName();
    const st = $('#placeStat');
    st.textContent = placing.why || '';
    st.hidden = !placing.why;
    st.className = 'pstat ' + (placing.why ? 'bad' : 'ok');
    $('#pOk').disabled = !!placing.why;
    $('#pRotL').disabled = $('#pRotR').disabled = landOf(placing.o.type) === 'wall';
  }
  const o = !placing && selObj && findObj(selObj.id),
    sun = selObj && selObj.id === 'SUN';
  ob.hidden = !o || mode === 'mon' || (sun && !state.set.sun.on);
  ob.toggleAttribute('data-sun', !!sun);
  if (!ob.hidden) {
    const isP = selObj.kind === 'prop',
      isS = selObj.kind === 'subj',
      C = chosen(),
      n = C.length;
    ob.toggleAttribute('data-many', many.on);
    ob.toggleAttribute('data-side', !isS && n < 2);
    $('#oMore').setAttribute('aria-pressed', String(many.on));
    $('#objName').firstElementChild.textContent = sun
      ? '햇빛'
      : isS
        ? castLabel(selObj.k)
        : n > 1
          ? `소품 ${n}개`
          : isP
            ? PROPS[o.type].name
            : lightLabel(o);
    document
      .querySelectorAll('#objBar [data-p]')
      .forEach(b => (b.hidden = !isP && !(isS && (b.id === 'oRotL' || b.id === 'oRotR'))));
    document
      .querySelectorAll('#objBar [data-sj]')
      .forEach(b => (b.hidden = !isS || (b.classList.contains('objlite') && !lite)));
    $('#oPose').setAttribute('aria-pressed', String(litePose));
    $('#oExpr').hidden = !isS || !lite1 || castOf(selObj.k).who === 'dog';
    $('#oExpr').setAttribute('aria-pressed', String(liteExpr));
    if (lite1) $('#oWalk').hidden = true;
    $('#oEdit').hidden = lite1 && isS;
    $('#oRotT').textContent = isS ? '방향' : '돌리기';
    $('#oWalk').setAttribute('aria-pressed', String(liteWalk));
    if (isS) {
      const dog = castOf(selObj.k).who === 'dog';
      $('#poseBar').hidden = pane === 'person' || inspOn() || (lite && !litePose && !liteExpr); // on a computer the poses are in the person's panel
      $('#poseBar').innerHTML =
        (liteExpr
          ? ''
          : Object.entries(POSES)
              .filter(([p]) => !dog || p === 'stand' || p === 'sit')
              .map(
                ([p, v]) => `<button data-pose="${p}" aria-pressed="${(o.pose || 'stand') === p}">${v.name}</button>`,
              )
              .join('') + (rigCan(o) ? `<button data-rig>관절${rigOf(o) ? ' •' : ''}</button>` : '')) +
        (dog || (lite1 && !liteExpr)
          ? ''
          : (liteExpr ? '' : '<i class="psep" aria-hidden="true"></i>') +
            Object.entries(EXPRS)
              .map(
                ([x, n]) =>
                  `<button data-expr="${x}" aria-pressed="${(o.expr || EXPR0) === x}" title="표정">${n}</button>`,
              )
              .join(''));
    }
    $('#oEdit .lab').textContent = n > 1 ? '색' : isP ? '크기' : '설정';
    if (isP) $('#oEdit').hidden = n > 1 && !C.some(q => TINT[q.type]);
    $('#oDel .lab').textContent = sun ? '끄기' : isS ? '빼기' : '삭제';
    $('#oDel').hidden = isS && selObj.k === 'A';
    $('#oRotL').disabled = $('#oRotR').disabled = isP && (n > 1 ? !C.some(stands) : landOf(o.type) === 'wall');
    ob.style.bottom = $('#app').classList.contains('vpm') ? '' : cb.offsetHeight + 22 + 'px';
  } // three views place it by the pane (app.css)
  // the person's joystick sits just above the object bar (and its pose row), never on top of them
  const mp = $('#movePad'),
    vpm = $('#app').classList.contains('vpm'),
    lift = mk && !mp.hidden && !ob.hidden ? ob.offsetHeight + (vpm ? 8 : (parseFloat(ob.style.bottom) || 12) + 8) : 0;
  mp.style.bottom = lift && !vpm ? lift + 'px' : '';
  mp.style.marginTop = lift && vpm ? -lift + 'px' : '';
  $('#pip').classList.toggle('dim', !phone.matches && (!pb.hidden || (small() && !ob.hidden)));
} // held upright, the small picture stands up where nothing covers it
let liteSel = null,
  litePose = false,
  liteWalk = false,
  liteExpr = false;
// the sun as a handle, and a compass. Both belong to the light: the sun is there while the light panel is open or it is the thing chosen, so that a drag meant to turn
// the view never moves the time of day; its whole way over the day, above a ring with the directions, while it is chosen or the time is being set.
// its ring lies round the middle of the floor that is seen, a little lower in a slanting view: the same part of the picture at every zoom
const sunRing = V => {
    const { P, D } = rayAt({ x: V.W / 2, y: V.cy * (1 + 0.2 * Math.hypot(V.f.x, V.f.z)) }, V),
      t = Math.min(P.y > 0 && D.y < 0 ? -P.y / D.y : 1e9, 2 * viewer.dist);
    return { T: add(P, D, t), R: Math.min((0.36 * Math.min(V.W, V.cy * 2)) / V.fp, 0.6) * t };
  },
  sunDirAt = (sn, h) => {
    const p = sunPos(sn.month, h);
    return { ...dirFrom((sn.north || 0) + p.az, Math.max(p.el, -4)), el: p.el };
  };
// the hour whose place on that way lies nearest to a point of the picture, not far from the hour it is
function sunHourAt(V, m, sn) {
  const { T, R } = sunRing(V);
  let best = null,
    bd = 1e9;
  for (let h = Math.max(4, sn.hour - 2); h <= Math.min(21, sn.hour + 2); h += 0.05) {
    const w = add(T, sunDirAt(sn, h), R);
    if (dot(sub3(w, V.P), V.f) < 0.2) continue;
    const q = projW(V, w),
      d = Math.hypot(q.x - m.x, q.y - m.y);
    if (d < bd) {
      bd = d;
      best = h;
    }
  }
  return best;
}
// where the compass stands: on a computer under the view switch, its N clear of it. On a phone in the lower left corner of what is seen, above the buttons of the
// thing in hand: over the ground, where it hides nobody's face
function compassAt() {
  if (!phone.matches || worldCv) return { x: 34, y: worldCv ? 90 : Math.max(90, moveBarLow(68) + 44), r: 33 };
  const bar = pane ? 0 : Math.max(0, ...['#objBar', '#placeBar', '#craneBar'].map(q => $(q).offsetHeight));
  return { x: 34, y: Math.min(worldV.cy * 2, bar ? worldV.H - bar - 8 : 1e9) - 36, r: 33 };
}
// what there is of the sun to see: on = the light is what is being worked on, day = its way over the day. The compass steps back for that ring (it has its own directions) and for a lesson's plate
function sunSeen() {
  const sn = state.set.sun,
    cl = document.documentElement.classList,
    sel = !!selObj && selObj.id === 'SUN',
    on = pane === 'light' || sel,
    day = sn.on && (sel || paneOn('light', 'sky'));
  return { sel, on, day, compass: !(day || camPadOn() || (cl.contains('tut') && !sn.on)) };
}
function drawSunAndCompass(ctx, toC, scr) {
  const sn = state.set.sun,
    north = sn.north || 0,
    T = { x: viewer.tx, y: 0, z: viewer.tz },
    { sel, on, day, compass } = sunSeen(),
    q0 = toC(T),
    q1 = toC(add(T, dirFrom(north, 0)));
  if (compass && q0.z > 0.05 && q1.z > 0.05) {
    const a = scr(q0),
      b = scr(q1),
      ang = Math.atan2(b.y - a.y, b.x - a.x),
      { x: cx, y: cy } = compassAt();
    ctx.save();
    ctx.translate(cx, cy);
    if (!flat()) {
      ctx.fillStyle = 'rgba(17,21,27,.55)';
      ctx.beginPath();
      ctx.arc(0, 0, 19, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.rotate(ang + Math.PI / 2);
    ctx.fillStyle = '#E5483A';
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(5, 0);
    ctx.lineTo(-5, 0);
    ctx.fill();
    ctx.fillStyle = flat() ? '#C9C9C9' : '#fff';
    ctx.beginPath();
    ctx.moveTo(0, 14);
    ctx.lineTo(5, 0);
    ctx.lineTo(-5, 0);
    ctx.fill();
    ctx.rotate(-(ang + Math.PI / 2));
    ctx.fillStyle = flat() ? PLAN_INK : '#fff';
    ctx.font = '700 12px "Pretendard Variable", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', Math.cos(ang) * 27, Math.sin(ang) * 27);
    ctx.restore();
  }
  if (!sn.on || !on) return;
  const V = worldV,
    { T: C, R } = sunRing(V),
    at = (d, k = 1) => {
      const q = toC(add(C, d, R * k));
      return q.z < 0.2 ? null : scr(q);
    },
    se = sunDirAt(sn, sn.hour),
    up = se.el > 0,
    ps = at(se),
    mid = at({ x: 0, y: 0, z: 0 }),
    r = 9 * pad(),
    warm = 'rgba(255,214,130,.95)',
    dark = flat() ? 'rgba(90,70,20,.55)' : 'rgba(12,14,18,.45)';
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 12px "Pretendard Variable", sans-serif';
  const path = (n, f) => {
      ctx.beginPath();
      let pen = false;
      for (let k = 0; k <= n; k++) {
        const p = at(f(k / n));
        if (p) {
          if (pen) ctx.lineTo(p.x, p.y);
          else ctx.moveTo(p.x, p.y);
        }
        pen = !!p;
      }
    },
    two = (w, c) => {
      ctx.lineWidth = w + 2.5;
      ctx.strokeStyle = dark;
      ctx.stroke();
      ctx.lineWidth = w;
      ctx.strokeStyle = c;
      ctx.stroke();
    },
    word = (t, p, c) => {
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(12,14,18,.7)';
      ctx.strokeText(t, p.x, p.y);
      ctx.fillStyle = c;
      ctx.fillText(t, p.x, p.y);
    };
  if (day) {
    path(72, t => dirFrom(t * 360, 0));
    two(1, 'rgba(255,255,255,.6)');
    [
      ['N', 0],
      ['E', 90],
      ['S', 180],
      ['W', 270],
    ].forEach(([t, a]) => {
      const p = at(dirFrom(north + a, 0), 1.1);
      if (p) word(t, p, t === 'N' ? '#FF7A6B' : '#fff');
    });
    // from sunrise to sunset: a tick for every hour, a number for every third
    const { rise, set } = sunPos(sn.month, 12);
    path(60, t => sunDirAt(sn, rise + (set - rise) * t));
    two(1.5, warm);
    for (let h = Math.ceil(rise); h <= set; h++) {
      const d = sunDirAt(sn, h),
        a = at(d),
        b = at(d, h % 3 ? 1.025 : 1.05),
        c = at(d, 1.11);
      if (!a || !b) continue;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = warm;
      ctx.stroke();
      if (h % 3 === 0 && c && !(ps && Math.hypot(ps.x - c.x, ps.y - c.y) < r + 12)) word(String(h), c, '#fff');
    }
  }
  if (!ps) {
    ctx.restore();
    return;
  }
  if (mid) {
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.moveTo(mid.x, mid.y);
    ctx.lineTo(ps.x, ps.y);
    ctx.lineWidth = 1;
    ctx.strokeStyle = up ? 'rgba(255,214,130,.7)' : 'rgba(160,170,190,.6)';
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.fillStyle = up ? '#FFD67E' : '#9AA5B8';
  ctx.strokeStyle = dark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(ps.x, ps.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fill();
  if (sel) {
    ctx.strokeStyle = SEL;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ps.x, ps.y, r + 4, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (day) {
    const t = `${hhmm(sn.hour)} · ${up ? '고도 ' + fmt(se.el, 0) + '°' : '해 짐'}`,
      tw = ctx.measureText(t).width / 2 + 6,
      x = clamp(ps.x, tw + 4, V.W - tw - 4),
      y = ps.y + r + 27 > V.cy * 2 ? ps.y - r - 27 : ps.y + r + 9;
    ctx.fillStyle = 'rgba(17,21,27,.78)';
    ctx.fillRect(x - tw, y, tw * 2, 18);
    ctx.fillStyle = '#fff';
    ctx.fillText(t, x, y + 9);
  }
  ctx.restore();
  worldHandles.push({ t: 'sun', hit: m => (Math.hypot(m.x - ps.x, m.y - ps.y) < r + 13 ? 0.5 : 99), off: ps });
}
// judged from each finger's own movement: same direction = drag, opposite with the gap changing = pinch, opposite with the gap kept = twist (ignored)
function twoLock(g, a, b, allowPan) {
  const t = twoState(a, b),
    dd = t.d - g.d0,
    dc = { x: t.c.x - g.c0.x, y: t.c.y - g.c0.y };
  if (!g.lock) {
    g.a0 = g.a0 || a;
    g.b0 = g.b0 || b;
    const da = { x: a.x - g.a0.x, y: a.y - g.a0.y },
      db = { x: b.x - g.b0.x, y: b.y - g.b0.y },
      la = Math.hypot(da.x, da.y),
      lb = Math.hypot(db.x, db.y);
    if (la > GEST_LOCK / 2 && lb > GEST_LOCK / 2) {
      const cos = (da.x * db.x + da.y * db.y) / (la * lb);
      if (cos > 0.5) g.lock = allowPan ? 'pan' : Math.abs(dc.y) >= Math.abs(dc.x) ? 'dolly' : 'none';
      else if (cos < -0.3) g.lock = Math.abs(dd) > (la + lb) * 0.35 ? 'pinch' : 'none';
    } else if (Math.max(la, lb) > GEST_LOCK * 2 && Math.min(la, lb) < 4)
      g.lock = Math.abs(dd) > Math.max(la, lb) * 0.5 ? 'pinch' : 'none'; // one finger held still
    if (g.lock === 'dolly' || g.lock === 'pan') {
      g.c0 = { x: g.c0.x, y: g.c0.y };
    }
  }
  return { ...t, dd, dc, lock: g.lock };
}
// move the camera along its floor heading: up = forward. Finer near the subject; stops 0.3 m short of anyone in the way
function dollyFrom(s, cam0, px) {
  const p0 = cam0.pan * DEG,
    fh = { x: Math.sin(p0), z: Math.cos(p0) },
    tg = s[afKey(s)],
    d0 = Math.hypot(tg.x - cam0.x, tg.z - cam0.z);
  const want = px * clamp(d0 * 0.004, 0.0015, 0.05),
    at = m => ({ x: cam0.x + fh.x * m, z: cam0.z + fh.z * m });
  // the first point along the path that comes within 0.3 m of a person (anyone already that close is ignored)
  let m = want;
  const sg = Math.sign(want) || 1;
  for (const k of subjKeys(s)) {
    const rx = s[k].x - cam0.x,
      rz = s[k].z - cam0.z,
      r2 = rx * rx + rz * rz,
      t = (rx * fh.x + rz * fh.z) * sg,
      p2 = r2 - t * t;
    if (r2 < 0.09 || t <= 0 || p2 >= 0.09) continue;
    const enter = t - Math.sqrt(0.09 - p2);
    if (enter < Math.abs(m)) m = sg * Math.max(0, enter);
  }
  const q = at(m);
  s.cam.x = +q.x.toFixed(3);
  s.cam.z = +q.z.toFixed(3);
  return Math.abs(m - want) > 1e-3;
}
function jointDrag(s, d, p, e) {
  const sb = s[d.k];
  if (!sb) return;
  const part = d.part,
    dx = e.clientX - d.base.x,
    dy = e.clientY - d.base.y,
    rows = POSE_PARTS[part].rows;
  const put = (i, v) => poseSet(sb, part, i, Math.round(clamp(v, rows[i][2], rows[i][3])));
  if (!limbPart(part)) {
    put(0, d.v0[0] + dx * 0.4 * d.side);
    put(1, d.v0[1] + (part === 'head' ? -dy : dy) * 0.4);
    return;
  }
  // a hand or a foot follows the pointer on the plane through where it was, facing the view
  const V = d.V,
    ray = add(add(V.f, V.r, (p.x - V.W / 2) / V.fp), V.u, -(p.y - V.cy) / V.fp),
    den = dot(ray, V.f);
  if (Math.abs(den) < 1e-6) return;
  const t = dot(sub3(d.w0, V.P), V.f) / den;
  if (!(t > 0)) return;
  const w = add(V.P, ray, t),
    th = sb.face * DEG,
    fw = { x: Math.sin(th), z: Math.cos(th) },
    rg = { x: Math.cos(th), z: -Math.sin(th) };
  const ex = w.x - sb.x,
    ez = w.z - sb.z,
    T = [ex * rg.x + ez * rg.z, w.y - footY(sb), ex * fw.x + ez * fw.z],
    sk = skelOf(d.k, sb);
  const v = rigReach(sk.J, sb.pose || 'stand', sb.rig || {}, part[0], part[1], T);
  v.forEach((x, i) => put(i, x));
}
// a tap on a person, a light or a piece of furniture turns an open panel to it (the closed panel stays closed; a drag only moves). The set's sheet of a phone is left at the tab the piece was picked from
function followPane(p) {
  if (!pane) return;
  if (p === 'light' && selObj) lightPage = selObj.id;
  if (pane !== p) {
    if (small() && pane === 'set' && paneTabSel.set === 'props') paneTab('set', setFrom || 'room');
    const t = { person: 'cast', light: 'placed', set: 'props' }[p];
    openPane(p);
    if (t) paneTab(p, t);
  }
  if (p === 'light') syncSet();
}
function framePts(s, withLights) {
  const pts = [{ x: s.cam.x, y: s.cam.y, z: s.cam.z }];
  subjKeys(s).forEach(k => pts.push({ x: s[k].x, y: 1, z: s[k].z }));
  if (withLights)
    shotLights(s).forEach(l => {
      if (Math.hypot(l.x - s.A.x, l.z - s.A.z) < 12) pts.push({ x: l.x, y: l.y, z: l.z });
    });
  const c = pts.reduce(
    (m, p) => ({ x: m.x + p.x / pts.length, y: m.y + p.y / pts.length, z: m.z + p.z / pts.length }),
    { x: 0, y: 0, z: 0 },
  );
  return {
    c,
    r: Math.max(...pts.map(p => Math.hypot(p.x - c.x, p.z - c.z))),
    r3: Math.max(...pts.map(p => Math.hypot(p.x - c.x, p.y - c.y, p.z - c.z))),
  };
}
// fly the viewer to a new framing instead of cutting to it
let tw = 0;
function tweenViewer(to, ms = 460) {
  cancelAnimationFrame(tw);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) ms = 0;
  const from = { ...viewer },
    da = ((((to.az - from.az) % 360) + 540) % 360) - 180,
    t0 = performance.now();
  const step = now => {
    const t = ms ? Math.min(1, (now - t0) / ms) : 1,
      e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    for (const k of ['tx', 'ty', 'tz', 'el', 'dist', 'fov']) viewer[k] = from[k] + (to[k] - from[k]) * e;
    viewer.az = from.az + da * e;
    renderWorld();
    if (t < 1) tw = requestAnimationFrame(step);
  };
  tw = requestAnimationFrame(step);
}
// The opening 3D view: from behind the camera and to one side, a little above, close enough that the camera and everyone it films just fill the picture.
// The camera and the people are measured as bodies, not points, and are kept out from under the row of buttons and the small monitor at the top.
// how the app itself framed each view last: the values, the size of the picture they were made for, and what was taken in. A view nobody has turned, moved or zoomed since is framed again on the same things when its picture gets another size
// (the panel beside it opened or closed, a line between the views dragged, the window). On an upright phone only another width counts: full screen and the keyboard change the height alone
const FITS = {};
// how far down the picture the bar of 무빙 reaches (x: only where it stands over the first x points of its width); 0: it is away
function moveBarLow(x = 1e9) {
  const b = moveOn && $('#kfBar');
  if (!b || b.hidden || !b.firstElementChild) return 0;
  const r = b.firstElementChild.getBoundingClientRect(),
    w = $('#world').getBoundingClientRect();
  return r.height && r.left < w.left + x && r.right > w.left && r.top < w.bottom ? Math.max(0, r.bottom - w.top) : 0;
}
const fitted = (view, { W, H }, to, was, again) => {
  FITS[view] = { W, H, low: view === 'top' && !multi() ? moveBarLow() : 0, to: { ...to }, was, again };
  return to;
};
const isFit = (v, view) => {
  const f = FITS[view];
  return (
    !!f &&
    ['tx', 'ty', 'tz', 'el', 'dist', 'fov'].every(k => Math.abs(v[k] - f.to[k]) < 2e-3) &&
    Math.abs(((((v.az - f.to.az) % 360) + 540) % 360) - 180) < 0.01
  );
};
function refit(v, view, W, H) {
  const f = FITS[view];
  const low = view === 'top' && !multi() ? moveBarLow() : 0; // the plan goes down for the bar of 무빙 and back up after it
  if (!f || (f.W === W && f.low === low && (f.H === H || phone.matches)) || wDrag || !isFit(v, view)) return;
  Object.assign(v, f.again({ W, H }, f.was));
}
function fitViewer(instant) {
  const to = fit3d(wsz || sizeWorld());
  if (!instant) tweenViewer(to);
  else if (Object.keys(to).some(k => viewer[k] !== to[k])) {
    Object.assign(viewer, to);
    renderWorld();
  }
}
function fitPts(tall) {
  const s = cur(),
    { c } = framePts(s, false),
    pts = [],
    body = (x, z, y0, y1, r) => {
      for (const [a, b] of [
        [-r, -r],
        [r, -r],
        [r, r],
        [-r, r],
      ])
        pts.push({ x: x + a, y: y0, z: z + b }, { x: x + a, y: y1, z: z + b });
    };
  body(s.cam.x, s.cam.z, s.cam.y * 0.5, s.cam.y + 0.2, 0.35);
  subjKeys(s).forEach(k => body(s[k].x, s[k].z, footY(s[k]), skeleton(k, s[k]).top, 0.3));
  return { c, pts, el: tall ? 20 : 14, az: s.cam.pan + 180 + (tall ? 46 : 42) };
}
function fit3d(st, was) {
  const tall = st.H > st.W * 1.05,
    f = was || fitPts(tall),
    { c, pts, el, az } = f,
    fov = 30;
  const fp = spanOf(st.W, st.H) / Math.tan(fov * DEG),
    x1 = (st.W / 2) * 0.9,
    top = st.H / 2 - (tall ? 104 : st.H * 0.12),
    low = (-st.H / 2) * 0.88,
    T = { x: c.x, y: 1, z: c.z };
  let d = 6;
  for (let i = 0; i < 14; i++) {
    const e = el * DEG,
      a = az * DEG,
      P = { x: T.x + d * Math.cos(e) * Math.sin(a), y: T.y + d * Math.sin(e), z: T.z + d * Math.cos(e) * Math.cos(a) },
      la = lookAngles(P, T),
      B = basis(P, la.pan, la.tilt, 0);
    let l = 1e9,
      r = -1e9,
      lo = 1e9,
      hi = -1e9,
      near = 1e9;
    for (const p of pts) {
      const q = sub3(p, P),
        z = Math.max(0.3, dot(q, B.f)),
        x = (dot(q, B.r) / z) * fp,
        y = (dot(q, B.u) / z) * fp;
      near = Math.min(near, dot(q, B.f));
      l = Math.min(l, x);
      r = Math.max(r, x);
      lo = Math.min(lo, y);
      hi = Math.max(hi, y);
    }
    const k = Math.max((r - l) / (2 * x1), (hi - lo) / (top - low));
    d = clamp(d * clamp(near < 0.6 ? 1.4 : k, 0.7, 1.4), 2.4, 120);
    const mx = (((l + r) / 2) * d) / fp,
      my = (((lo + hi) / 2 - (top + low) / 2) * d) / fp;
    T.x += B.rh.x * mx * 0.8;
    T.z += B.rh.z * mx * 0.8;
    T.y = clamp(T.y + my * 0.8, -1.5, 4);
  }
  return fitted(
    '3d',
    st,
    { tx: +T.x.toFixed(3), ty: +T.y.toFixed(3), tz: +T.z.toFixed(3), el, az, dist: +d.toFixed(3), fov },
    f,
    fit3d,
  );
}
// the camera has jumped (a shot size, a lens that keeps the size): a top view it left widens to take it in, a 3D view it left frames the scene again
function camFollow() {
  const c = cur().cam,
    i = multi() ? VP.panes.findIndex(q => q.view === '3d') : -1,
    live = mode === '3d' && (i < 0 || i === VP.act),
    r = i >= 0 && !live && vpRects()[i],
    sz = r ? { W: r.w, H: r.h } : wsz || sizeWorld();
  topShow(c);
  if (multi() && i < 0) return;
  const v = live ? viewer : r ? VP.panes[i].v['3d'] : multi() ? null : view3d;
  if (!v || !sz.W) return;
  const keep = { ...viewer };
  Object.assign(viewer, v);
  const B = viewerBasis(sz.W, sz.H);
  Object.assign(viewer, keep);
  const d = sub3(c, B.P),
    z = dot(d, B.f),
    p = z > 0.2 && B.proj({ x: dot(d, B.r), y: dot(d, B.u), z });
  if (p && p.x > 20 && p.x < sz.W - 20 && p.y > 20 && p.y < sz.H - 20) return;
  if (live) fitViewer();
  else if (r) {
    VP.panes[i].v['3d'] = fit3d(sz);
    view3d = { ...VP.panes[i].v['3d'] };
    drawPassive(true);
  } else view3d = null;
}
// top view: straight down with a long lens so the floor plan reads nearly to scale
// the set from above, as on a ground plan: the room (or the walls that were built) whole and in the middle, and whatever of the shot stands outside of it; where there are none, the camera, the people and the lamps.
// It stands below the row of buttons that lies on a single view, and on an upright phone below the small picture as well when it need not be drawn much smaller for that
function planBox() {
  const s = cur(),
    rm = roomInfo(),
    T = [],
    S = [],
    put = (L, x, z, r) => L.push([x - r, z - r], [x + r, z + r]),
    span = L => [0, 1].map(i => [Math.min(...L.map(p => p[i])), Math.max(...L.map(p => p[i]))]),
    wide = L => Math.max(...span(L).map(([a, b]) => b - a));
  put(T, s.cam.x, s.cam.z, 0.6);
  subjKeys(s).forEach(k => put(T, s[k].x, s[k].z, 0.6));
  shotLights(s).forEach(l => {
    if (Math.hypot(l.x - s.A.x, l.z - s.A.z) < 12) put(T, l.x, l.z, 0.6);
  });
  if (rm) S.push([rm.x0 - ROOM_T, rm.z0 - ROOM_T], [rm.x1 + ROOM_T, rm.z1 + ROOM_T]);
  else
    for (const o of state.set.props) {
      const d = PROPS[o.type],
        by = Math.hypot(o.x - s.A.x, o.z - s.A.z);
      if (PLAN.on ? d.wall || d.free || by < 12 : d.wall && by < 9) S.push(...footprint(o).map(q => [q.x, q.z]));
    } // while building all that was built, and what stands not far away
  if (!S.length && !PLAN.on)
    for (const o of state.set.props) {
      const F = footprint(o).map(q => [q.x, q.z]);
      if (F.every(([x, z]) => Math.hypot(x - s.A.x, z - s.A.z) < 5.5) && wide([...T, ...F]) < 11) T.push(...F);
    } // outdoors: the pieces that stand round the people, each of them whole
  if (PLAN.on) {
    const [[a, b], [c, d]] = span([...S, ...T]);
    put(T, (a + b) / 2, (c + d) / 2, 3.4);
  } // room to draw in
  const set = S.length && (PLAN.on || wide([...S, ...T]) < 16),
    [[x0, x1], [z0, z1]] = span(set ? [...S, ...T] : T);
  return { x0, x1, z0, z1, pad: set ? 0 : 0.8, h: set && !PLAN.on ? (rm ? rm.h : 2.7) : 0 };
} // h: the tops of the walls come nearer to the eye and lean outwards
function planView(sz, was) {
  const { W, H } = sz,
    f = was || planBox(),
    { x0, x1, z0, z1, pad, h } = f,
    fov = 18,
    fp = spanOf(W, H) / Math.tan(fov * DEG),
    left = PLAN.on && !small() ? 56 : 0,
    edge = PLAN.on ? 34 : 8; // left: the building tools stand there; edge: while building the lengths are written round the walls
  const need = t =>
    h + fp * Math.max(((x1 - x0) / 2 + pad) / ((W - left) / 2 - edge), ((z1 - z0) / 2 + pad) / ((H - t) / 2 - edge));
  let t = multi() ? 0 : Math.max(44, moveBarLow() + 4);
  const pip = phone.matches && !$('#pip').hidden && $('#pip').getBoundingClientRect(),
    pb = pip ? pip.bottom - $('#world').getBoundingClientRect().top + 8 : 0;
  if (pb > t && pb < H / 2 && need(pb) < need(t) * 1.3) t = pb;
  const dist = clamp(need(t), 5, 90);
  return fitted(
    'top',
    sz,
    {
      tx: (x0 + x1) / 2 - ((left / 2) * (dist - h)) / fp,
      ty: 0,
      tz: (z0 + z1) / 2 + ((t / 2) * (dist - h)) / fp,
      el: 89.9,
      az: 180,
      fov,
      dist,
    },
    f,
    planView,
  );
}
function topViewer() {
  tweenViewer(planView(wsz || sizeWorld()), 560);
}
// something new put down outside the top view (a light 2.5 m out, a chair): the top view widens to take it in, without moving otherwise
function topShow(...L) {
  L = L.filter(o => o && Number.isFinite(o.x));
  if (!L.length) return;
  let v,
    i = -1,
    sz;
  if (multi()) {
    i = VP.panes.findIndex(q => q.view === 'top');
    if (i < 0) return;
    const r = vpRects()[i];
    if (!r) return;
    const on = i === VP.act && mode === 'top';
    sz = on ? wsz || sizeWorld() : { W: r.w, H: r.h };
    v = on ? viewer : VP.panes[i].v.top;
  } else if (mode === 'top') {
    v = viewer;
    sz = wsz || sizeWorld();
  } else return;
  if (!v || !sz.W) return;
  const k = halfMin(sz.W, sz.H, v.fov || 18);
  if (L.every(o => Math.max(Math.abs(o.x - v.tx), Math.abs(o.z - v.tz)) < v.dist * k - 0.5)) return;
  const X = L.map(o => o.x),
    Z = L.map(o => o.z),
    r = 0.9;
  // the box round what is shown now and the new thing, with a metre to spare
  if (isFit(v, 'top')) {
    const f = planBox(),
      to = planView(sz, {
        ...f,
        x0: Math.min(f.x0, ...X.map(x => x - r)),
        x1: Math.max(f.x1, ...X.map(x => x + r)),
        z0: Math.min(f.z0, ...Z.map(z => z - r)),
        z1: Math.max(f.z1, ...Z.map(z => z + r)),
      });
    if (v === viewer) tweenViewer(to, 400);
    else {
      VP.panes[i].v.top = to;
      drawPassive(true);
    }
    return;
  }
  const h0 = v.dist * k,
    x0 = Math.min(v.tx - h0, ...X),
    x1 = Math.max(v.tx + h0, ...X),
    z0 = Math.min(v.tz - h0, ...Z),
    z1 = Math.max(v.tz + h0, ...Z),
    cx = (x0 + x1) / 2,
    cz = (z0 + z1) / 2;
  const to = { ...v, tx: cx, tz: cz, dist: (Math.max(x1 - x0, z1 - z0) / 2 + r) / k };
  if (v === viewer) tweenViewer(to, 400);
  else {
    VP.panes[i].v.top = to;
    drawPassive(true);
  }
}
// a new shot or project: passive panes drop their saved viewpoints and frame it again on their next draw
function vpForget() {
  VP.panes.forEach((q, i) => {
    if (i !== VP.act) q.v = {};
  });
}
function setMode(m) {
  if (PLAN.on && m !== 'top') planEnd();
  if (multi()) {
    const i = VP.panes.findIndex(q => q.view === (m === 'mon' ? 'cam' : m));
    if (i < 0) return;
    if (m === 'mon') {
      VP.hot = i;
      vpLayout();
    } else vpActivate(i);
    return;
  } // three views are fixed: the key picks the pane
  if (m === mode) return;
  if (mode === '3d') view3d = { ...viewer };
  mode = m;
  document.querySelectorAll('#modeSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
  $('#stage').dataset.mode = m;
  $('#tapeBtn').hidden = m !== 'top';
  $('#buildBtn').hidden = m === 'mon';
  if (m === 'mon' && build.on) buildToggle(false);
  $('#moveModeBtn').hidden = $('#moveFree').hidden = $('#moveAxis').hidden = m === 'mon';
  if (m !== 'top' && tape.on) $('#tapeBtn').click();
  syncBars();
  $('#worldwrap').hidden = m === 'mon';
  $('#vf').hidden = m !== 'mon' && !multi();
  $('#pip').hidden = m === 'mon' || multi();
  $('#fitBtn').hidden = m === 'mon';
  wsz = null;
  vsz = null;
  renderAll();
  if (m === 'top') topViewer();
  else if (m === '3d') {
    if (view3d) tweenViewer(view3d, 560);
    else fitViewer();
  }
}
let mvRaf = 0,
  mvT = 0,
  mvT0 = 0,
  mvWarned = false;
// the monitor has the keys: the one-view monitor, or in three views the camera pane when it was pressed last
function monFocus() {
  return mode === 'mon' || (multi() && vpCamPane() >= 0 && VP.hot === vpCamPane());
}
function mvSubj() {
  return !monFocus() && mode === '3d' && selObj && selObj.kind === 'subj' && !placing ? selObj.k : null;
}
function mvStep(t) {
  if (![...mvKeys].some(k => k !== 'fast' && k !== 'slow') && !joy.on) {
    mvRaf = 0;
    changed(true, true);
    return;
  }
  const dt = mvT ? Math.min(0.12, (t - mvT) / 1000) : 0.016;
  mvT = t; // a slow phone keeps the same speed down to 8 pictures a second
  const s = cur(),
    k = mvSubj();
  const key = c => (mvKeys.has(c) ? 1 : 0),
    ramp = Math.min(1, 0.35 + (t - mvT0) / 900);
  const diag = key('f') + key('b') && key('l') + key('r') ? Math.SQRT1_2 : 1; // forward + sideways together: no faster than one key
  const boost = mvKeys.has('fast') ? 2.5 : mvKeys.has('slow') ? 0.35 : 1; // Shift runs, Alt creeps (as in games)
  let fw = (key('f') - key('b')) * ramp * diag * boost,
    rt = (key('r') - key('l')) * ramp * diag * boost,
    up = (key('u') - key('d')) * ramp * boost;
  const pad = mvKeys.has('pad') ? gp.axes : null,
    look = { p: key('lr') - key('ll') + (pad ? pad.lp : 0), t: key('lu') - key('ld') + (pad ? pad.lt : 0) };
  if (pad) {
    fw += pad.fw;
    rt += pad.rt;
    up += pad.up;
  } // analogue sticks add to the keys
  if (k) {
    const sb = s[k],
      vb = viewerBasis(1, 1),
      y = Math.atan2(vb.f.x, vb.f.z),
      fh = { x: Math.sin(y), z: Math.cos(y) },
      rh = { x: Math.cos(y), z: -Math.sin(y) };
    const jf = joy.on ? -joy.y : fw,
      jr = joy.on ? joy.x : rt,
      mx = fh.x * jf + rh.x * jr,
      mz = fh.z * jf + rh.z * jr,
      m = Math.hypot(mx, mz);
    if (m > 0.05) {
      if (seatUnder(sb) && castOf(k).who !== 'dog') {
        setPose(sb, 'stand');
        delete sb.seat;
      }
      const v = 1.4 * dt;
      sb.x = +(sb.x + mx * v).toFixed(3);
      sb.z = +(sb.z + mz * v).toFixed(3);
      stepTo(sb);
      sb.face = Math.round((Math.atan2(mx, mz) / DEG + 360) % 360);
    }
    renderWorld();
    syncBars();
    mvRaf = requestAnimationFrame(mvStep);
    return;
  }
  const SB = shotBasis(s),
    sb = s[afKey(s)],
    d = Math.hypot(s.cam.x - sb.x, s.cam.z - sb.z),
    v = clamp(d * 0.45, 0.25, 2.5) * dt;
  const f = fw > 0 && d < 0.35 ? 0 : fw;
  if (f !== fw && !mvWarned) {
    mvWarned = true;
    toast('피사체 바로 앞이라 더 다가갈 수 없어요');
  }
  s.cam.x = +(s.cam.x + (SB.fh.x * f + SB.rh.x * rt) * v).toFixed(4);
  s.cam.z = +(s.cam.z + (SB.fh.z * f + SB.rh.z * rt) * v).toFixed(4);
  s.cam.y = +clamp(s.cam.y + up * v * 0.6, 0.05, 40).toFixed(4);
  if (look.p || look.t) {
    const o = optics(s),
      r = 0.55 * dt * boost;
    s.cam.pan = +wrap180(s.cam.pan + ((look.p * o.hf) / DEG) * r).toFixed(2);
    s.cam.tilt = +clamp(s.cam.tilt + ((look.t * o.vf) / DEG) * r, -90, 90).toFixed(2);
  }
  changed(false);
  mvRaf = requestAnimationFrame(mvStep);
}
function keyHelp(open) {
  $('#keyHelp').hidden = !open;
  if (open) $('#keyHelpClose').focus();
}
// the lens one step wider (−1) or longer (+1): the kit's focal lengths in 프로, the named views in 간편 모드
function lensStep(dir) {
  const s = cur(),
    list = isPro()
      ? kitFocals()
      : F_PRESETS.map(([f]) => roundF(kitF((f * imageArea().iw) / imageArea({ w: 36, h: 24 }).iw)));
  const next = dir > 0 ? list.find(f => f > s.f + 0.05) : [...list].reverse().find(f => f < s.f - 0.05);
  if (next == null) return;
  setF(next);
  keepDone();
  changed(true);
  toast(`${fmt(next, next < 20 ? 1 : 0)}mm (35mm 환산 ${Math.round(optics(cur()).eq)}mm)`);
}
// a paper document: the app steps aside while the browser prints and is back afterwards (at the next touch where a browser never says it is done)
function printDoc(cls) {
  document.body.classList.add(cls);
  const done = () => {
    document.body.classList.remove(cls);
    removeEventListener('afterprint', done);
  };
  addEventListener('afterprint', done);
  setTimeout(() => {
    window.print();
    addEventListener('pointerdown', done, { once: true });
  }, 200);
}
const docHead = (name, more = '') =>
  `<header class="phead"><h1>${esc(state.title || 'PREVIO')}</h1><b>${name}</b><p>${esc($('#sceneMeta').dataset.full || $('#sceneMeta').textContent)}${more}</p></header>`;
function gpPoll() {
  const pad = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(Boolean);
  if (!pad) {
    gp.raf = 0;
    return;
  }
  gp.raf = requestAnimationFrame(gpPoll);
  const B = i => pad.buttons[i] && (pad.buttons[i].pressed || pad.buttons[i].value > 0.5),
    hit = i => B(i) && !gp.prev[i];
  const idle = view !== 'edit' || !$('#startScreen').hidden || placing || !$('#keyHelp').hidden;
  if (!idle) {
    const a = gp.axes;
    a.rt = dz(pad.axes[0] || 0);
    a.fw = -dz(pad.axes[1] || 0);
    a.lp = dz(pad.axes[2] || 0);
    a.lt = -dz(pad.axes[3] || 0);
    a.up = (pad.buttons[7] ? pad.buttons[7].value : 0) - (pad.buttons[6] ? pad.buttons[6].value : 0);
    const moving = a.rt || a.fw || a.lp || a.lt || Math.abs(a.up) > 0.1;
    if (moving && (mode === 'mon' || mvSubj() || mode === '3d')) {
      mvKeys.add('pad');
      mvGo();
    } else mvKeys.delete('pad');
    if (seq) {
      if (hit(1) || hit(9)) stopSeq();
    } else {
      if (hit(0) && cur().end) playShot();
      if (hit(1)) {
        if (pane) openPane(null);
        else if (selObj) {
          selObj = null;
          syncSet();
          syncBars();
          renderWorld();
        }
      }
      if (hit(2) && mode === 'mon') guideMenu($('#guideMenu').hidden);
      if (hit(3)) addShot();
      if (hit(4)) select(state.sel - 1);
      if (hit(5)) select(state.sel + 1);
      if (hit(9)) playSeq();
      if (hit(12)) lensStep(1);
      if (hit(13)) lensStep(-1);
      if (hit(14) || hit(15)) {
        const order = ['3d', 'mon', 'top'],
          i = order.indexOf(mode);
        setMode(order[(i + (hit(15) ? 1 : 2)) % 3]);
      }
    }
  }
  if (hit(8)) keyHelp($('#keyHelp').hidden);
  gp.prev = pad.buttons.map(b => b.pressed || b.value > 0.5);
}
