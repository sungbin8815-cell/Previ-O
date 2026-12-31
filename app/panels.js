// The panels follow the project: the shot in hand, iris, cast.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

let showFC = false;

/* ---------- sync panels ---------- */
function syncPanels() {
  try {
    syncShotPick();
  } catch (e) {}
  try {
    syncPose();
  } catch (e) {
    console.error(e);
  }
  const s = cur(),
    o = optics(s),
    S = SENSOR(),
    act = document.activeElement;
  $('#fOut').textContent = `${fmt(s.f, s.f < 10 ? 2 : s.f < 100 ? 1 : 0).replace(/\.0+$/, '')}mm`;
  {
    const fl = [...document.querySelectorAll('#ticks button')].map(b => +b.dataset.f).filter(x => x > 0),
      kt = KIT();
    $('#fRange').min = kt.id === 'free' || !fl.length ? 0 : f2r(fl[0]);
    $('#fRange').max = kt.id === 'free' || !fl.length ? 1000 : f2r(fl[fl.length - 1]);
    // 간편 engraves the six usual views with their names (as this sensor and this lens set give them); 프로 every length of the set
    const eq = imageArea().iw / imageArea({ w: 36, h: 24 }).iw,
      named = isPro()
        ? []
        : F_PRESETS.map(([f, n]) => [roundF(kitF(f * eq)), n]).filter(
            ([f], i, a) => a.findIndex(x => x[0] === f) === i,
          );
    $('#fRange').dataset.marks = JSON.stringify(
      isPro() ? fl.map(x => [f2r(x), String(x)]) : named.map(([f, n]) => [f2r(f), String(f), n]),
    );
    $('#fRange').dataset.span = !isPro() ? 2.4 : kt.id === 'free' ? 3.4 : Math.max(1.2, fl.length / 4.5);
  }
  $('#fRange').value = f2r(s.f);
  $('#eqOut').textContent =
    `35mm 환산 ${Math.round(o.eq)}mm · 수평 ${fmt(o.hf / DEG)}°${state.squeeze > 1 ? ` · 스퀴즈 ${state.squeeze}x` : ''}`;
  document
    .querySelectorAll('#ticks button')
    .forEach(b => b.setAttribute('aria-pressed', Math.abs(+b.dataset.f - s.f) < 0.01));
  document
    .querySelectorAll('#keepSeg button')
    .forEach(b => b.setAttribute('aria-pressed', (b.dataset.keep === '1') === (state.keepSize === true)));
  const st = stopsFor(s),
    nv = thirdOfN(st, s.N);
  $('#nRange').max = (st.length - 1) * 3;
  $('#nRange').value = nv;
  $('#nOut').textContent = stopTxt(s.N);
  $('#nRange').dataset.marks = JSON.stringify(st.map((x, i) => [i * 3, String(x)]));
  $('#nRange').dataset.span = Math.max(1.2, st.length / 4);
  putHTML(
    $('#nRuler'),
    st
      .map(
        (x, i) =>
          `<button data-ni="${i}" aria-pressed="${nv === i * 3}" aria-label="${stopTxt(x)}"><b>${x}</b></button>`,
      )
      .join(''),
  );
  {
    const kf = KIT().id === 'free';
    $('#stopSeg').hidden = !kf;
    document
      .querySelectorAll('#stopSeg button')
      .forEach(b => b.setAttribute('aria-pressed', b.dataset.stop === stopKind()));
    putHTML(
      $('#nAlt'),
      `조리개 표기<small>${stopKind() === 'f' ? `사진 렌즈 · 노출은 ${stopAlt(s.N)} 상당` : `시네 렌즈 · 심도는 ${stopAlt(s.N)} 상당`}</small>`,
    );
  }
  // only what needs saying: a lens kit that doesn't cover the sensor
  const kt = KIT(),
    recD = Math.hypot(o.iw / (state.squeeze || 1), o.ih),
    ls = $('#lensSum'),
    vig = kt.id !== 'free' && recD > kt.circle;
  if (act !== $('#kitSel')) syncKitSel();
  const km = keepMsg && keepMsg.s === s ? keepMsg : null;
  ls.textContent = vig ? `비네팅 (이미지 서클 ${kt.circle}mm)` : km ? km.t : state.keepSize === true ? '' : '';
  ls.classList.toggle('warn-t', vig || !!(km && km.warn));
  document
    .querySelectorAll('#focusSeg button')
    .forEach(b => b.setAttribute('aria-pressed', b.dataset.fo === (s.focus === 'M' ? 'M' : 'AF')));
  $('#afRow').hidden = s.focus === 'M';
  const afKeys = ['auto', ...subjKeys(s)];
  if ($('#afSeg').dataset.keys !== afKeys.join()) {
    $('#afSeg').dataset.keys = afKeys.join();
    $('#afSeg').innerHTML = afKeys.map(k => `<button data-af="${k}">${k === 'auto' ? '가운데' : k}</button>`).join('');
  }
  document.querySelectorAll('#afSeg button').forEach(b => {
    const k = b.dataset.af;
    b.setAttribute('aria-pressed', (s.afT || 'auto') === k);
    b.disabled = k !== 'auto' && k !== 'A' && !(s[k] && s[k].on);
  });
  {
    const P = curProf(),
      t = RING.angle(P, o.fd),
      sn = ringSens(P, o.fd),
      inf = o.fd >= 999;
    $('#fdOut').textContent = inf ? '∞' : `${fmtM(o.fd)} · ${DIOPT.of(o.fd).toFixed(2)} D`;
    $('#fdRange').value = Math.round((1 - t / P.throw) * 1000);
    if ($('#fdRange').dataset.prof !== P.throw + ':' + KIT().id + ':' + s.f) {
      $('#fdRange').dataset.prof = P.throw + ':' + KIT().id + ':' + s.f;
      const pos = d => Math.round((1 - RING.angle(P, d) / P.throw) * 1000),
        ds = [0.3, 0.5, 0.7, 1, 1.5, 2, 3, 5, 10];
      const mk = ds
        .map(d => [pos(d), d < 1 ? String(d).replace(/^0/, '') : String(d)])
        .filter(([v], i, a) => v > 0 && v < 1000 && (!i || Math.abs(v - a[i - 1][0]) > 25));
      mk.push([pos(1e6), '∞']);
      $('#fdRange').dataset.marks = JSON.stringify(mk);
      $('#fdRange').dataset.span = 2.6;
    }
    $('#ringSum').textContent =
      `링 ${Math.round(t)}° / ${Math.round(P.throw)}° · 지금 1°에 ${!isFinite(sn.mPerDeg) ? '∞' : sn.mPerDeg < 0.01 ? (sn.mPerDeg * 1000).toFixed(1) + 'mm' : fmtM(sn.mPerDeg)} (${sn.dPerDeg.toFixed(3)} D) · ${P.input === 'fbw' ? '전자식 링 (속도 반응 · 가상 모델)' : '기계식 링'} · 곡선: ${P.cSrc}`;
    const ta = $('#lcalTxt'),
      key = `${KIT().id}:${s.f}`;
    if (document.activeElement !== ta && ta.dataset.key !== key) {
      ta.dataset.key = key;
      const c = calPoints(key);
      ta.value = c ? c.map(([u, a]) => `${isFinite(u) ? u : 'inf'} ${a}`).join('\n') : '';
      ta.placeholder = '0.5 270\n1 140\n2 70\ninf 0';
    }
  }
  const fs = $('#focusSum');
  fs.textContent = o.tooClose
    ? `초점 불가 · 최소 초점거리 ${fmtM(o.mod)}`
    : `심도 ${fmtM(o.near)} – ${fmtM(o.far)}${isFinite(o.far) ? ` (${fmtM(o.far - o.near)})` : ''}`;
  fs.classList.toggle('warn-t', o.tooClose);
  // DOF bar on a log distance scale 0.3m – 100m
  const lx = d => clamp(Math.log(d / 0.3) / Math.log(100 / 0.3), 0, 1) * 100;
  putHTML(
    $('#dofbar'),
    `<div class="zone" style="left:${lx(o.near)}%;right:${100 - lx(isFinite(o.far) ? o.far : 1e4)}%"></div><div class="fp" style="left:calc(${lx(o.fd)}% - 1px)"></div>` +
      [0.5, 1, 2, 5, 10, 30].map(d => `<span class="lab" style="left:${lx(d)}%">${d}m</span>`).join(''),
  );
  // the camera distance per focal length at the same subject size
  const cp = compression(s, o);
  $('#cmpOut').textContent = `${autoSize(s, o) || '현재'} 기준`;
  let fl = kitFocals();
  if (!fl.some(f => Math.abs(f - s.f) < 0.01)) fl.push(s.f);
  fl.sort((a, b) => a - b);
  if (fl.length > 8) {
    const keep = new Set(fl.filter(f => Math.abs(f - s.f) < 0.01));
    for (let i = 0; i < 7; i++) keep.add(fl[Math.round((i * (fl.length - 1)) / 6)]);
    fl = fl.filter(f => keep.has(f));
  }
  const rows = fl.map(cp.at),
    mx = Math.max(...rows.map(r => r.d), 0.01);
  putHTML(
    $('#cmpViz'),
    rows
      .map(
        r =>
          `<div class="br${Math.abs(r.f - s.f) < 0.01 ? ' on' : ''}"><span>${fmt(r.f, r.f < 20 ? 1 : 0)}mm</span><i style="width:${clamp((r.d / mx) * 100, 1, 100)}%"></i><span>${fmtM(r.d)}</span></div>`,
      )
      .join(''),
  );
  syncCast();
  syncProduction();
  syncIris();
  {
    const { L, v } = lookNow(),
      r = $('#lookAmt'),
      t = Math.round(v * 100);
    document.querySelectorAll('#lookSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.look === L.k));
    if (+r.value !== t) r.value = t;
    $('#lookOut').textContent = t + '%';
    r.disabled = L.k === 'std';
  }
  document
    .querySelectorAll('[data-aspect]')
    .forEach(b => b.setAttribute('aria-pressed', b.dataset.aspect === state.aspect));
  $('#durOut').textContent = s.dur + '초';
  $('#durOut').classList.toggle('chg', s.dur !== 3);
  $('#durRs').hidden = s.dur === 3;
  for (const [id, end, w] of [
    ['#durM', s.dur <= 1, '최소'],
    ['#durP', s.dur >= 120, '최대'],
  ]) {
    const b = $(id);
    b.setAttribute('aria-disabled', end);
    b.setAttribute('aria-label', `샷 길이 1초 ${id === '#durM' ? '줄이기' : '늘리기'}${end ? ', ' + w : ''}`);
  }
  if (act !== $('#title')) $('#title').value = state.title;
  syncSensorSel();
  syncExposure();
  syncCamVals();
  syncSet();
}
function syncIris() {
  const q = irisSet(),
    own = irisOf(KIT(), cur().f),
    auto = $('#bladeSeg [data-blade="auto"]'),
    t = own ? `자동 · ${own.n}` : '자동';
  if (auto.textContent !== t) auto.textContent = t;
  document
    .querySelectorAll('#bladeSeg button')
    .forEach(b => b.setAttribute('aria-pressed', b.dataset.blade === String(q.n ?? 'auto')));
  document
    .querySelectorAll('#edgeSeg button')
    .forEach(b => b.setAttribute('aria-pressed', +b.dataset.edge === (q.e || 0)));
}
/* ---------- casting ---------- */
// who joins is chosen at once, here and in the picture; who sat on a chair that is still free sits on it again
function toggleSub(k) {
  const s = cur(),
    sb = s[k] || (s[k] = castSlot(s, k));
  sb.on = !sb.on;
  if (sb.on) {
    if (!seatUnder(sb) || subjKeys(s).some(j => j !== k && Math.hypot(s[j].x - sb.x, s[j].z - sb.z) < 0.3)) {
      if (sitsDown(sb.pose)) setPose(sb, 'stand');
      delete sb.seat;
      delete sb.y;
      Object.assign(sb, stepIn(s, k), { on: true });
    }
    pickPerson(k);
  } else {
    if (s.afT === k) s.afT = 'auto';
    if (selObj && selObj.k === k) selObj = null;
  }
  changed(true, true);
}
// the person whose looks, pose and place are being changed: the same one on both tabs and in the picture
function pickPerson(k) {
  poseK = castK = k;
  selObj = { id: 'SUBJ_' + k, kind: 'subj', k };
}
function addCast() {
  const k = CAST_KEYS.find(x => !castKeys().includes(x));
  if (!k) {
    toast('인물은 8명까지 넣을 수 있어요');
    return;
  }
  const n = CAST_KEYS.indexOf(k);
  state.cast[k] = { who: n % 2 ? 'f' : 'm', age: 'adult', outfit: 0 };
  state.shots.forEach(sh => {
    if (!sh[k]) sh[k] = castSlot(sh, k);
  });
  castK = k;
  toggleSub(k);
}
function removeCast(k) {
  if (CAST0[k]) return;
  delete state.cast[k];
  state.shots.forEach(sh => {
    delete sh[k];
    if (sh.afT === k) sh.afT = 'auto';
  });
  state.shots.forEach(sh =>
    shotLights(sh).forEach(l => {
      if (l.track === k) l.track = 'A';
    }),
  );
  castK = 'A';
  selObj = null;
  changed(true, true);
  syncBars();
  toast(`${k}를 캐스트에서 뺐어요`, { label: '되돌리기', action: undo });
}
let castK = 'A';
function syncCast() {
  const s = cur();
  const ae = document.activeElement;
  if (ae && ae.classList && ae.classList.contains('cname')) return; // don't rebuild under the cursor
  // one person at a time behind A / B / C buttons, so the tab fits
  if (!castKeys().includes(castK)) castK = 'A';
  const pick = `<div class="seg kr wide castpick">${castKeys()
    .map(
      k =>
        `<button data-ck="${k}" aria-pressed="${k === castK}" class="${k === 'A' || (s[k] && s[k].on) ? '' : 'out'}"><i style="background:${CAST_COL[k]}"></i>${k}</button>`,
    )
    .join(
      '',
    )}${castKeys().length < CAST_KEYS.length ? '<button data-addcast="1" aria-label="인물 추가">＋</button>' : ''}</div>`;
  putHTML(
    $('#castList'),
    pick +
      [castK]
        .map(k => {
          const c = castOf(k),
            sb = s[k],
            on = k === 'A' || !!(sb && sb.on),
            dog = c.who === 'dog',
            pal = FURS;
          return `<div class="castcard${on ? '' : ' off'}" data-k="${k}">
      <div class="ch">${on ? `<input class="cname" maxlength="12" placeholder="${c.who === 'dog' ? '이름 (예: 콩이)' : '배역 이름 (예: 지수)'}" value="${esc(c.name || '')}" aria-label="${k} 이름">` : `<b>${castType(k)}</b>`}</div>
      ${
        on
          ? `
      <div class="seg kr" aria-label="종류">${Object.entries(WHO)
        .map(([w, n]) => `<button data-who="${w}" aria-pressed="${c.who === w}">${n}</button>`)
        .join('')}</div>
      ${
        dog
          ? `<div class="seg kr" aria-label="크기">${Object.entries(DOG_SIZES)
              .map(([z, n]) => `<button data-dsize="${z}" aria-pressed="${(c.size || 'm') === z}">${n}</button>`)
              .join('')}</div>`
          : `<div class="seg kr" aria-label="나이">${Object.entries(AGES)
              .map(([a, n]) => `<button data-age="${a}" aria-pressed="${(c.age || 'adult') === a}">${n}</button>`)
              .join('')}</div><div class="lh"><span class="mini">키</span>${heightCtl(k)}</div>
      <div class="lh"><span class="mini">체형</span><div class="seg kr" aria-label="체형">${Object.entries(BUILDS)
        .map(
          ([v, n]) =>
            `<button data-build="${v}" aria-pressed="${(BUILDS[c.build] ? c.build : 'normal') === v}">${n}</button>`,
        )
        .join('')}</div></div>`
      }
      ${dog ? `<div class="lh"><span class="mini">털색</span><div class="sw">${pal.map((rgb, i) => `<button data-outfit="${i}" aria-pressed="${c.outfit % pal.length === i}" style="background:${linCss(rgb)}" aria-label="${FUR_NAMES[i]}"></button>`).join('')}</div></div>` : ''}`
          : ''
      }
      ${k === 'A' ? '' : `<div class="row castacts"><button class="btn sm" data-on="1">${on ? '이 샷에서 빼기' : '이 샷에 넣기'}</button>${CAST0[k] ? '' : `<button class="btn sm warn" data-rmcast="1" aria-label="${k} 삭제">삭제</button>`}</div>`}
    </div>`;
        })
        .join(''),
  );
}
// −/+ keys repeat while held: after 400 ms every 100 ms, after 1.5 s every 50 ms; a slide of more than 10 px (a scroll) or letting go stops it.
// The click that ends a held press is swallowed, so a hold never adds one step more than it showed.
var holdHist = 0,
  holdOn = false; // a −/+ key is down: saving waits for it (save)

// one line about what changes from start to end: camera travel, lens, height, focus target, who walks how far
function kfSummary(s) {
  const e = s.end;
  if (!e) return '';
  const d = wayOf(s),
    parts = [],
    rack = rackOf(s);
  if (d > 0.05) parts.push(`카메라 ${fmt(d, 1)}m 이동`);
  if (Math.abs(e.cam.y - s.cam.y) > 0.05) parts.push(`높이 ${fmt(s.cam.y, 2)}→${fmt(e.cam.y, 2)}m`);
  if (Math.abs(wrap180(e.cam.pan - s.cam.pan)) > 1) parts.push(`팬 ${Math.round(wrap180(e.cam.pan - s.cam.pan))}°`);
  if (Math.abs(e.f - s.f) > 0.5) parts.push(`${fmt(s.f, 0)}→${fmt(e.f, 0)}mm`);
  if (rack) parts.push(`초점 ${rack.join('→')}`);
  for (const k of Object.keys(e.actors || {})) {
    const a = e.actors[k];
    if (s[k] && (k === 'A' || s[k].on)) {
      const m = Math.hypot(a.x - s[k].x, a.z - s[k].z);
      if (m > 0.05) parts.push(`${castName(k)} ${fmt(m, 1)}m`);
    }
  }
  const ev = frameEvents(s);
  return (parts.join(' · ') || '시작과 끝이 같아요') + (ev.length ? ' · ' + eventTxt(ev) : '');
}
