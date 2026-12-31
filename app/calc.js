// The calculator: camera, lens, focus and light.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- 촬영 계산기 (Cinematography Engine): camera & sensor, lens & optics, focus & depth, lighting & exposure ----------
   Opens with the current project's camera, lens and exposure. Edits stay in the calculator; nothing in the project changes
   until an 적용 button is pressed (each one can be undone). Maths: ENG / FOPT (02c-engine.js, 02b-focus.js). */
let eng = null;
let LIGHT_MEAS = {};
function engLoad() {
  let o = {};
  try {
    o = JSON.parse(localStorage.getItem('previo.eng') || '{}');
  } catch (e) {}
  const s = cur(),
    k = KIT(),
    A = ASPECTS.find(a => a.k === state.aspect),
    X = expo(s);
  eng = {
    tab: 'cam',
    camB: '',
    asp: '2.39',
    aspC: 2,
    cmp: [],
    dist: 3,
    subjH: 1.75,
    frame: 'MS',
    fieldC: 1,
    prep: 'dist',
    coc: 'd1500',
    cocUm: 25,
    lam: 550,
    fx: 'cob300',
    E1: 0,
    d1: 1,
    beam: 0,
    out: 100,
    d2: 2,
    th: 30,
    r: 2,
    ...o,
    // the project's own values every time the calculator opens
    camA: SENSOR().id,
    f: s.f,
    pf: s.f,
    N: s.N,
    fd: +optics(s).fd.toFixed(2),
    pd: (eng && eng.pd) || 3,
    kit: k.id === 'free' ? o.kit || 'masterp' : k.id,
    xN: s.N,
    xSh: s.shutter ?? 180,
    xFps: fpsNow(),
    xIso: X.S,
    xNd: s.nd ?? 0,
  };
  if (A && !o.asp)
    eng.asp =
      String(+A.v.toFixed(4)) === '2.39' ? '2.39' : ENG_ASP.find(([v]) => Math.abs(+v - A.v) < 0.005)?.[0] || '2.39';
  if (!eng.E1) engFixRef();
}
function engSave() {
  const keep = [
    'tab',
    'camB',
    'asp',
    'aspC',
    'cmp',
    'dist',
    'subjH',
    'frame',
    'fieldC',
    'prep',
    'coc',
    'cocUm',
    'lam',
    'fx',
    'E1',
    'd1',
    'beam',
    'out',
    'd2',
    'th',
    'r',
    'src',
    'kit',
  ];
  try {
    localStorage.setItem('previo.eng', JSON.stringify(Object.fromEntries(keep.map(k => [k, eng[k]]))));
  } catch (e) {}
}
// a fixture's reference reading: the user's own measurement when there is one, otherwise the app's model (on-axis, at 1 m)
function engFixRef() {
  const fx = FIXTURES.find(x => x.id === eng.fx),
    m = LIGHT_MEAS[eng.fx];
  if (m) {
    eng.E1 = m.E;
    eng.d1 = m.d;
    eng.src = 'meas';
    return;
  }
  if (!fx) {
    eng.src = 'user';
    return;
  }
  const b = fx.beam[0] >= 360 ? 360 : clamp(eng.beam || fx.beam[1], fx.beam[0], fx.beam[1]);
  eng.beam = b;
  eng.E1 = Math.round(ENG.luxFromCd(ENG.cdOfCone(fx.lm * focusEff(fx.foc, b, fx.beam[1]), b), 1));
  eng.d1 = 1;
  eng.src = 'model';
}
function engOpen(tab) {
  engLoad();
  if (tab && ENG_TABS[tab]) eng.tab = tab;
  const was = !$('#engModal').hidden;
  $('#engModal').hidden = false;
  engRender();
  $('#engBody').scrollTop = 0;
  // a history entry, so the phone's back gesture / button closes the calculator instead of leaving the app
  if (!was)
    try {
      history.pushState({ eng: 1 }, '', location.href);
    } catch (e) {}
}
function engClose(fromHistory) {
  if ($('#engModal').hidden) return;
  $('#engModal').hidden = true;
  engSave();
  if (!fromHistory && history.state && history.state.eng)
    try {
      history.back();
    } catch (e) {}
}
// the diagrams are drawn in their own units (mm, %): their labels are sized so they read at the panel's 11px whatever the scale
function engFitLabels() {
  document.querySelectorAll('#engBody svg.esvg').forEach(svg => {
    const vb = svg.viewBox.baseVal,
      r = svg.getBoundingClientRect();
    if (!vb || !vb.width || !r.width) return;
    const k = Math.min(r.width / vb.width, r.height / vb.height);
    if (k > 0) svg.style.setProperty('--lab', (11 / k).toFixed(3) + 'px');
  });
}
function engRender() {
  requestAnimationFrame(engFitLabels);
  const t = eng.tab;
  $('#engTabs').innerHTML = Object.entries(ENG_TABS)
    .map(([k, n]) => `<button role="tab" data-etab="${k}" aria-selected="${k === t}">${n}</button>`)
    .join('');
  const kit = engKit();
  const form = {
    cam: `<div class="eform">${epk('camA', '카메라 A', engSensOpts())}${epk('camB', '카메라 B', engSensOpts(true))}${ef('f', '초점거리', 'mm', { min: 1 })}${es('asp', '화면비', ENG_ASP)}${eng.asp === 'c' ? ef('aspC', '화면비 (가로/세로)', ': 1', { min: 0.3 }) : ''}</div>`,
    lens: `<div class="eform">${epk(
      'kit',
      '렌즈 시리즈',
      LENS_BRANDS.flatMap(b => KITS.filter(x => x.id !== 'free' && lensBrandOf(x) === b).map(x => [x.id, x.name, b])),
    )}${epk('camA', '카메라', engSensOpts())}</div>`,
    focus: `<div class="eform">${epk('camA', '카메라', engSensOpts())}${ef('f', '초점거리', 'mm', { min: 1 })}${ef('N', `조리개 (${stopKind() === 'f' ? 'f값' : 'T값'})`, '', { min: 0.7 })}${ef('fd', '초점 거리', 'm', { min: 0.05 })}${es(
      'coc',
      '착란원 (CoC)',
      [
        ['d1500', '센서 대각선 ÷ 1500 (앱 기본)'],
        ['d1730', '센서 대각선 ÷ 1730'],
        ['c', '직접 입력 (µm)'],
      ],
    )}${eng.coc === 'c' ? ef('cocUm', '착란원', 'µm', { min: 1 }) : ''}${ef('lam', '파장 (회절)', 'nm', { min: 380, max: 780 })}</div>`,
    light: `<div class="eform">${epk('fx', '조명', FIXTURES.map(x => [x.id, x.name]).concat([['user', '직접 입력 (측정값)']]))}${(() => {
      const fx = FIXTURES.find(x => x.id === eng.fx);
      return fx && fx.beam[0] < 360 && fx.beam[0] < fx.beam[1] && eng.src === 'model'
        ? ef('beam', `빔 각도 (${fx.beam[0]}–${fx.beam[1]}°)`, '°', { min: fx.beam[0], max: fx.beam[1] })
        : '';
    })()}${ef('E1', '기준 조도', 'lux')}${ef('d1', '기준 거리', 'm', { min: 0.05 })}${ef('out', '출력', '%', { min: 0, max: 100 })}${ef('d2', '바꾼 거리', 'm', { min: 0.05 })}</div>`,
  }[t];
  $('#engBody').innerHTML = form + '<div id="engOut" class="eout"></div>';
  engPicks();
  engOut();
}
// the form's camera, lens and light lists: picking sets the hidden select and fires its change, as the old list did
function engPicks() {
  document.querySelectorAll('#engBody [data-pkb]').forEach(m => {
    const k = m.dataset.pkb,
      pick = (b, id) => {
        const s = $(`#engBody select[data-ek="${k}"]`);
        s.value = id;
        s.dispatchEvent(new Event('change', { bubbles: true }));
      },
      cur = () => eng[k],
      lab = m.parentNode.firstElementChild.textContent;
    if (k === 'kit')
      return pkField(k, lab, { ...pkSub(PK_LENS, x => x.id !== 'free'), cur, pick }, () => lensText(engKit()));
    if (k === 'fx')
      return pkField(
        k,
        lab,
        {
          ...PK_FX,
          cur: () => (eng.fx === 'user' ? '' : eng.fx),
          none: '직접 입력 (측정값)',
          pick: (b, id) => pick(b, id || 'user'),
        },
        () => (eng.fx === 'user' ? ['직접 입력', '측정값'] : [fixName(eng.fx), fxSub(eng.fx)]),
      );
    pkField(k, lab, { ...PK_CAM, cur, pick, none: k === 'camB' ? '비교 안 함' : '' }, () =>
      eng[k] ? camText(engSensor(eng[k])) : ['비교 안 함', ''],
    );
  });
}
function engOut() {
  const o = $('#engOut');
  if (!o) return;
  o.innerHTML = { cam: engCamOut, lens: engLensOut, focus: engFocusOut, light: engLightOut }[eng.tab]();
  engFolds(o);
  engSave();
}
// on phones the first result box stays open and the rest start folded; a tap on a box title opens or folds it
function engFolds(o) {
  const small = phone.matches;
  o.querySelectorAll('.ebox').forEach((b, i) => {
    const h = b.querySelector('h4');
    if (!h) return;
    const key = eng.tab + ':' + h.textContent.trim().slice(0, 24);
    const open = key in engFold ? engFold[key] : !(small && (i > 0 || o.firstElementChild !== b));
    b.classList.add('fold');
    b.classList.toggle('shut', !open);
    h.setAttribute('role', 'button');
    h.tabIndex = 0;
    h.setAttribute('aria-expanded', open);
    h.dataset.fold = key;
  });
}
/* ---- camera & sensor ---- */
function engCamInfo(S) {
  const f = +eng.f,
    r = SENSOR_RES[S.id],
    x = ENG.extract(S.w, S.h, engAsp());
  return { S, r, p: r ? ENG.pitchUm(S.w, r[0]) : NaN, v: ENG.fov(S.w, S.h, f), x, vx: ENG.fov(x.w, x.h, f) };
}
function engCamOut() {
  const A = engCamInfo(engSensor(eng.camA)),
    B = eng.camB ? engCamInfo(engSensor(eng.camB)) : null,
    f = +eng.f,
    cols = B ? [A, B] : [A];
  const tr = (lab, fn) => `<tr><th>${lab}</th>${cols.map(c => `<td>${fn(c)}</td>`).join('')}</tr>`,
    aspN = (ENG_ASP.find(a => a[0] === eng.asp) || [0, engNum(engAsp(), 2) + ':1'])[1];
  const tab = `<table class="etab"><thead><tr><th></th>${cols.map((c, i) => `<th><i class="ekey k${i}"></i>${esc(c.S.name)}</th>`).join('')}</tr></thead><tbody>
    ${tr('기록 모드', c => esc(c.S.mode))}${tr('기록 영역', c => `${engNum(c.S.w)} × ${engNum(c.S.h)} mm`)}${tr('대각선', c => `${engNum(ENG.diagMm(c.S.w, c.S.h))} mm`)}
    ${tr('크롭 (36×24 대비)', c => `${engNum(ENG.crop(c.S.w, c.S.h))}×`)}${tr('해상도', c => (c.r ? `${c.r[0]} × ${c.r[1]}` : '<small>미입력</small>'))}${tr('픽셀 피치', c => (isFinite(c.p) ? `${engNum(c.p)} µm` : '—'))}
    ${tr(`화각 ${f}mm (가로 / 세로 / 대각)`, c => `${engNum(c.v.h, 1)}° / ${engNum(c.v.v, 1)}° / ${engNum(c.v.d, 1)}°`)}
    ${tr(`${aspN} 사용 영역`, c => `${engNum(c.x.w)} × ${engNum(c.x.h)} mm <small>센서의 ${Math.round(((c.x.w * c.x.h) / (c.S.w * c.S.h)) * 100)}%</small>`)}
    ${tr(`${aspN} 화각 (가로 / 세로)`, c => `${engNum(c.vx.h, 1)}° / ${engNum(c.vx.v, 1)}°`)}</tbody></table>`;
  const same = B
    ? `<div class="ebox"><h4>B에서 A의 ${f}mm와 같은 화각</h4>${er('같은 가로 화각 (' + aspN + ')', `${engNum(ENG.sameView(f, A.x.w, B.x.w), 1)} mm`)}${er('같은 대각 화각 (기록 영역)', `${engNum(ENG.sameView(f, ENG.diagMm(A.S.w, A.S.h), ENG.diagMm(B.S.w, B.S.h)), 1)} mm`)}</div>`
    : '';
  // sensors to scale, centred: 36×24 reference dashed, A and B outlined, the delivery frame inside A shaded
  const W = Math.max(36, A.S.w, B ? B.S.w : 0) + 6,
    H = Math.max(24, A.S.h, B ? B.S.h : 0) + 6,
    rc = (w, h, cls) => `<rect class="${cls}" x="${(W - w) / 2}" y="${(H - h) / 2}" width="${w}" height="${h}"/>`;
  const svg = `<svg class="esvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="센서 크기 비교 (실제 비율)">${rc(36, 24, 'ff')}${rc(A.x.w, A.x.h, 'asp')}${rc(A.S.w, A.S.h, 'k0')}${B ? rc(B.S.w, B.S.h, 'k1') : ''}
    <text x="${W / 2}" y="${H - 1}" class="lab">점선: 36×24 · 채운 영역: A의 ${aspN}</text></svg>`;
  const ak = ASPECTS.find(a => Math.abs(a.v - engAsp()) < 0.005 && a.v >= 1);
  return `${svg}${tab}${same}
    <div class="eacts">${engAct('applyCam', 'A 카메라를 프로젝트에 적용', true)}${engAct('applyF', `${f}mm를 이 샷에 적용`)}${ak ? engAct('applyAsp', `${ak.k} 화면비 적용`) : ''}</div>`;
}
function lensPhysNote(k) {
  const d = LENS_PHYS[k.id];
  if (k.id === 'free') return '';
  if (!d) return '';
  const one = d.f.z || d.f.all,
    p = one ? { kg: one[0], mm: one[1] } : null;
  return `<p class="enote ephys"><b>마운트</b> ${esc(d.m)}${p ? ` · <b>무게</b> ${physCell(p, 'kg')} · <b>길이</b> ${physCell(p, 'mm')}${d.f.all ? ' (세트 공통)' : ''}` : ''}</p>`;
}
function engLensOut() {
  const k = engKit(),
    S = engSensor(eng.camA),
    fs =
      k.type === 'prime'
        ? k.f
        : k.type === 'zoom'
          ? [
              ...new Set(
                [k.range[0], 24, 35, 50, 85, 135, 200, k.range[1]].filter(f => f >= k.range[0] && f <= k.range[1]),
              ),
            ].sort((a, b) => a - b)
          : [k.f || 50],
    diag = ENG.diagMm(S.w, S.h);
  if (!eng.cmp.length || eng.cmp.some(f => !fs.includes(f)))
    eng.cmp = [fs[0], fs[Math.floor(fs.length / 2)], fs[fs.length - 1]].filter((v, i, a) => a.indexOf(v) === i);
  const ph = LENS_PHYS[k.id],
    perLens = !!(ph && !ph.f.z && !ph.f.all);
  const rows = fs
    .map(f => {
      const L = lensSpec(k, f);
      return `<tr><td>${f}mm</td><td>${stopTxt(maxT(k, f), k)}</td><td>${L.front ? `렌즈 앞 ${Math.round(L.front * 1000)}mm` : `${engNum(L.mod)} m`} ${L.modKnown ? bdg('meas', '제조사') : bdg('est', '추정')}</td><td>${Math.round(L.throw)}° ${L.throwKnown ? bdg('meas', '공칭') : bdg('est', '기본값')}</td><td>${engNum(FOPT.fovDeg(S.w, f), 1)}°</td>${perLens ? `<td>${physCell(lensPhys(k, f), 'kg')}</td><td>${physCell(lensPhys(k, f), 'mm')}</td>` : ''}</tr>`;
    })
    .join('');
  const cov = k.circle
    ? k.circle >= diag - 0.05
      ? `이미지 서클 ${k.circle}mm (공칭) ≥ 센서 대각선 ${engNum(diag, 1)}mm · 덮어요`
      : `<b class="warn">이미지 서클 ${k.circle}mm (공칭) &lt; 센서 대각선 ${engNum(diag, 1)}mm · 모서리가 어두워질 수 있어요</b>`
    : '';
  const db = `<div class="ebox"><h4>${esc(k.name)} <small>${k.cover || ''}${k.sq > 1 ? ` · ${k.sq}× 아나모픽` : ''}</small></h4><p class="enote">${cov}</p>
    <div class="escroll"><table class="etab"><thead><tr><th>초점거리</th><th>최대</th><th>최소 초점</th><th>링 회전</th><th>가로 화각</th>${perLens ? '<th>무게</th><th>길이</th>' : ''}</tr></thead><tbody>${rows}</tbody></table></div>
    ${lensPhysNote(k)}</div>`;
  // the same camera position, different lenses: the frame each one sees around a 1.75 m person
  const d = Math.max(0.3, +eng.dist),
    fr = eng.cmp.map(f => ({ f, w: ENG.fieldM(S.w, f, d), h: ENG.fieldM(S.h, f, d) })),
    Wm = Math.min(14, Math.max(2.2, ...fr.map(x => x.w)) * 1.06),
    Hm = Wm * 0.62;
  const cx = Wm / 2,
    cy = 1.3,
    y0 = cy + Hm / 2,
    R = x => x.toFixed(3);
  const person = `<g class="who" transform="translate(${R(cx)} ${R(y0)}) scale(1 -1)"><circle cx="0" cy="${1.75 * 0.935}" r="0.115"/><path d="M-0.2 1.45 L0.2 1.45 L0.16 0.85 L-0.16 0.85Z M-0.15 0.88 L-0.05 0 L0.05 0 L0.15 0.88Z"/></g>`;
  const frames = fr
    .map(
      (x, i) =>
        `<rect class="k${i}" x="${R(cx - x.w / 2)}" y="${R(y0 - cy - x.h / 2)}" width="${R(x.w)}" height="${R(x.h)}"/><text class="lab k${i}" x="${R(cx - x.w / 2 + 0.05)}" y="${R(y0 - cy - x.h / 2 + 0.22)}" style="font-size:${R(Wm / 34)}px">${x.f}mm</text>`,
    )
    .join('');
  const cmp = `<div class="ebox"><h4>같은 자리, 렌즈만 바꾸면</h4><div class="chips echips">${fs.map(f => `<button data-cmpf="${f}" aria-pressed="${eng.cmp.includes(f)}">${f}</button>`).join('')}</div>
    <div class="eform">${ef('dist', '카메라 – 인물 거리', 'm', { min: 0.3 })}</div>
    <svg class="esvg cmp" viewBox="0 0 ${R(Wm)} ${R(Hm)}" role="img" aria-label="렌즈별 화면 범위">${person}${frames}<line class="floor" x1="0" x2="${R(Wm)}" y1="${R(y0)}" y2="${R(y0)}"/></svg>
    <table class="etab"><thead><tr><th></th><th>가로 화각</th><th>${d}m에서 화면 폭 × 높이</th></tr></thead><tbody>${fr.map((x, i) => `<tr><th><i class="ekey k${i}"></i>${x.f}mm</th><td>${engNum(FOPT.fovDeg(S.w, x.f), 1)}°</td><td>${engNum(x.w)} × ${engNum(x.h)} m</td></tr>`).join('')}</tbody></table></div>`;
  // lens prep: framing → focal length or distance
  const Hf = eng.frame === 'c' ? Math.max(0.05, +eng.fieldC) : (ENG_FRAMES[eng.frame][1] * (+eng.subjH || 1.75)) / 1.75,
    X = ENG.extract(S.w, S.h, engAsp());
  let res = '';
  if (eng.prep === 'dist') {
    const f = ENG.focalFor(X.h, Hf, +eng.pd),
      fk = kitF(f, k),
      fh = ENG.fieldM(X.h, fk, +eng.pd);
    res =
      er('필요한 초점거리', `${engNum(f, 1)} mm`) +
      er(
        `${esc(k.name.replace(/ \(.*\)/, ''))}에서 가장 가까운 것`,
        `${roundF(fk)} mm`,
        `그 렌즈로는 화면 높이 ${engNum(fh)} m`,
      ) +
      er('가로 · 세로 화각', `${engNum(FOPT.fovDeg(X.w, f), 1)}° · ${engNum(FOPT.fovDeg(X.h, f), 1)}°`);
    eng._prepF = fk;
  } else {
    const dd = ENG.distFor(X.h, +eng.pf, Hf);
    res =
      er('필요한 촬영 거리', engM(dd)) +
      er('가로 · 세로 화각', `${engNum(FOPT.fovDeg(X.w, +eng.pf), 1)}° · ${engNum(FOPT.fovDeg(X.h, +eng.pf), 1)}°`) +
      (dd < lensSpec(k, kitF(+eng.pf, k)).mod ? er('주의', '최소 초점보다 가까워요') : '');
    eng._prepF = +eng.pf;
  }
  const prep = `<div class="ebox"><h4>렌즈 준비</h4><div class="eform">${es('prep', '구할 값', [
    ['dist', '거리를 정하고 → 초점거리'],
    ['focal', '초점거리를 정하고 → 거리'],
  ])}${es(
    'frame',
    '프레이밍',
    Object.entries(ENG_FRAMES).map(([v, x]) => [v, x[0]]),
  )}${eng.frame === 'c' ? ef('fieldC', '화면 높이', 'm', { min: 0.05 }) : ef('subjH', '인물 키', 'm', { min: 0.3 })}${eng.prep === 'dist' ? ef('pd', '촬영 거리', 'm', { min: 0.2 }) : ef('pf', '초점거리', 'mm', { min: 1 })}</div>
    ${er('화면 높이 (목표)', `${engNum(Hf)} m`, eng.frame === 'c' ? '' : `인물 키의 ${Math.round(((+eng.subjH || 1.75) / Hf) * 100)}%가 화면 높이`)}${res}
    <div class="eacts">${engAct('applyPrep', `${roundF(eng._prepF)}mm를 이 샷에 적용`, true)}</div></div>`;
  return db + cmp + prep;
}
/* ---- focus & depth ---- */
function engCoc(S) {
  const dg = ENG.diagMm(S.w, S.h);
  return eng.coc === 'c' ? Math.max(0.001, +eng.cocUm / 1000) : dg / (eng.coc === 'd1730' ? 1730 : 1500);
}
function engFocusOut() {
  const S = engSensor(eng.camA),
    f = +eng.f,
    N = +eng.N,
    Nf = fNum(N),
    s = Math.max(+eng.fd, (f / 1000) * 1.01),
    c = engCoc(S),
    D = FOPT.dofMm(f, Nf, c, s * 1000);
  const near = D.near / 1000,
    far = D.far / 1000,
    H = D.H / 1000,
    r = SENSOR_RES[S.id],
    p = r ? ENG.pitchUm(S.w, r[0]) : NaN,
    airy = FOPT.airyMm(Nf, +eng.lam) * 1000,
    k = KIT();
  // a log-distance bar, 0.3 m to 100 m
  const lx = m => 4 + 92 * clamp(Math.log(Math.max(0.3, Math.min(100, m)) / 0.3) / Math.log(100 / 0.3), 0, 1);
  const ticks = [0.5, 1, 2, 3, 5, 10, 20, 50]
    .map(
      m =>
        `<line class="tk" x1="${lx(m)}" x2="${lx(m)}" y1="13" y2="15"/><text class="lab" x="${lx(m)}" y="19">${m}</text>`,
    )
    .join('');
  const bar = `<svg class="esvg dof" viewBox="0 0 100 21" role="img" aria-label="피사계 심도 (로그 거리 축)"><rect class="axis" x="4" y="7" width="92" height="6"/><rect class="sharp" x="${lx(near)}" y="7" width="${Math.max(0.4, lx(far) - lx(near))}" height="6"/>
    <line class="fdl" x1="${lx(s)}" x2="${lx(s)}" y1="4" y2="15"/><text class="lab" x="${lx(s)}" y="3.4">초점</text>${H < 100 ? `<line class="hy" x1="${lx(H)}" x2="${lx(H)}" y1="6" y2="14"/>` : ''}${ticks}</svg>`;
  return `${bar}<div class="egrid">${er('가까운 한계 (Near)', engM(near))}${er('먼 한계 (Far)', engM(far))}${er('전체 심도', isFinite(far) ? engM(far - near) : '∞')}
    ${er('초점 앞 / 뒤', `${engNum((s - near) * 100, 1)} cm / ${isFinite(far) ? engNum((far - s) * 100, 1) + ' cm' : '∞'}`)}${er('과초점 거리', engM(H), `여기에 맞추면 ${engNum(H / 2)} m부터 ∞까지`)}
    ${er('착란원', `${engNum(c * 1000, 1)} µm`, eng.coc === 'c' ? '직접 입력' : `대각선 ${engNum(ENG.diagMm(S.w, S.h), 1)}mm ÷ ${eng.coc === 'd1730' ? 1730 : 1500}`)}
    ${er('배율', `1 : ${engNum(-1 / FOPT.magnification(f, s * 1000), 1)}`)}</div>
    <div class="ebox"><h4>회절 참고</h4>${er(`에어리 디스크 (${eng.lam}nm, f/${+Nf.toFixed(1)})`, `${engNum(airy, 2)} µm`, '')}${isFinite(p) ? er('픽셀 피치', `${engNum(p)} µm`, `에어리 디스크 = 픽셀 ${engNum(airy / p, 1)}개`) + er('회절이 보이기 시작 (경험칙: 픽셀 2개)', `f/${engNum(ENG.diffN(p, 2, +eng.lam), 1)} 부근`) : er('픽셀 피치', '—', '해상도 자료 없음')}
    </div>
    
    <div class="eacts">${engAct('applyFocus', `이 샷에 적용 (${roundF(kitF(f))}mm · ${stopTxt(Math.max(N, maxT(k, kitF(f))), k)} · MF ${engNum(s)} m)`, true)}${engAct('fromShot', '현재 샷 값 다시 불러오기')}</div>`;
}
/* ---- lighting & exposure ---- */
// each light's direct contribution at the subject's face toward the camera (the app's point-source model), and the rest (sun, sky, bounce)
function engLightParts(s) {
  const k = afKey(s),
    sb = s[k];
  if (!sb) return null;
  const L = lightCtx(s),
    P = { x: sb.x, y: headY(s, sb), z: sb.z },
    n = norm(sub3({ x: s.cam.x, y: s.cam.y, z: s.cam.z }, P)),
    Q = add(P, n, HEAD_R);
  const parts = L.lights.map(li => {
    const dv = sub3(li.P, Q),
      d = Math.hypot(dv.x, dv.y, dv.z),
      th = Math.acos(clamp(dot(n, { x: dv.x / d, y: dv.y / d, z: dv.z / d }), -1, 1)) / DEG;
    return {
      name: li.prop ? PROPS[li.prop.type].name : lightLabel(li.l),
      K: li.K,
      d,
      th,
      E: lux(irr({ ...L, lights: [li], env: { ...L.env, sun: 0, sky: 0 }, Eind: 0, ind: null }, Q, n, 'fig' + k)),
    };
  });
  const all = lux(irr(L, Q, n, 'fig' + k)),
    S = ENG.sum(parts.map(p => p.E));
  return { k, parts, S, all, rest: Math.max(0, all - S.total), X: L.X };
}
function engLightOut() {
  const fx = FIXTURES.find(x => x.id === eng.fx),
    E1 = +eng.E1,
    d1 = +eng.d1,
    out = clamp(+eng.out, 0, 100) / 100,
    d2 = +eng.d2,
    E2 = ENG.luxAt(E1, d1, d2, out);
  const srcB =
    eng.src === 'meas'
      ? bdg('meas', '내 측정값')
      : eng.src === 'model'
        ? bdg('est', '앱 모델 추정')
        : bdg('user', '직접 입력');
  const dists = [0.5, 1, 1.5, 2, 3, 4, 6, 8]
    .map(d => {
      const e = ENG.luxAt(E1, d1, d, out);
      return `<tr><td>${d} m</td><td>${engNum(e, 0)}</td><td>${engNum(ENG.fcOfLux(e), 1)}</td><td>${engNum(ENG.stops(E1, e), 2)}</td></tr>`;
    })
    .join('');
  const inv = `<div class="ebox"><h4>거리와 조도 ${srcB}</h4>${fx && eng.src === 'model' ? `` : ''}
    <div class="egrid">${er(`${d2} m에서 예상 조도`, `${engNum(E2, 0)} lux`, `${engNum(ENG.fcOfLux(E2), 1)} fc`)}${er('기준 대비 노출', `${engNum(ENG.stops(E1, E2), 2)} 스톱`, '')}
    ${er(
      `${d2} m에서 기준 ${engNum(E1, 0)} lux 유지에 필요한 출력`,
      (() => {
        const r = ENG.outFor(E1, d1, d2, E1);
        return r > 1 ? `<b class="warn">${Math.round(r * 100)}% · 불가</b>` : `${Math.round(r * 100)}%`;
      })(),
    )}</div>
    <div class="escroll"><table class="etab"><thead><tr><th>거리</th><th>lux</th><th>fc</th><th>스톱</th></tr></thead><tbody>${dists}</tbody></table></div>
    <div class="eacts">${fx ? engAct('saveMeas', '기준 조도를 이 조명의 내 측정값으로 저장') : ''}${LIGHT_MEAS[eng.fx] ? engAct('clearMeas', '측정값 지우기') : ''}</div></div>`;
  // angle of incidence
  const I = ENG.cdFromLux(E1 * out, d1),
    th = clamp(+eng.th, 0, 90),
    r = Math.max(0.05, +eng.r),
    Ei = ENG.luxFromCd(I, r, th),
    a = th * DEG;
  const fig = `<svg class="esvg inc" viewBox="0 0 60 30" role="img" aria-label="입사각 그림"><line class="floor" x1="6" x2="54" y1="26" y2="26"/><line class="nrm" x1="30" x2="30" y1="26" y2="6"/><line class="ray" x1="${30 + Math.sin(a) * 20}" y1="${26 - Math.cos(a) * 20}" x2="30" y2="26"/><circle class="src" cx="${30 + Math.sin(a) * 20}" cy="${26 - Math.cos(a) * 20}" r="1.6"/><text class="lab" x="33" y="12">θ ${Math.round(th)}°</text></svg>`;
  const inc = `<div class="ebox"><h4>입사각</h4><div class="eform">${ef('th', '입사각 θ (표면 법선과)', '°', { min: 0, max: 90 })}${ef('r', '광원 – 표면 거리', 'm', { min: 0.05 })}</div>${fig}
    <div class="egrid">${er('광도 I (기준값에서)', `${engNum(I, 0)} cd`, '')}${er('표면 조도', `${engNum(Ei, 0)} lux`, `${engNum(ENG.fcOfLux(Ei), 1)} fc · 정면의 ${Math.round(Math.cos(a) * 100)}%`)}${er('정면 대비', `${engNum(ENG.stops(ENG.luxFromCd(I, r, 0), Ei), 2)} 스톱`)}</div></div>`;
  // several lights in the current shot
  const P = engLightParts(cur()),
    X = expo(cur());
  const multi = !P
    ? ''
    : `<div class="ebox"><h4>이 샷의 조명 합산 · 인물 ${P.k} 얼굴 (카메라 쪽) ${bdg('est', '앱 모델 추정')}</h4>${P.parts.length ? `<div class="escroll"><table class="etab"><thead><tr><th>조명</th><th>거리</th><th>입사각</th><th>lux</th><th>비율</th></tr></thead><tbody>${P.parts.map((p, i) => `<tr><td>${esc(p.name)} <small>${p.K}K</small></td><td>${engNum(p.d)} m</td><td>${Math.round(p.th)}°</td><td>${engNum(p.E, 0)}</td><td>${Math.round(P.S.share[i] * 100)}%</td></tr>`).join('')}</tbody></table></div>` : ''}
    <div class="egrid">${er('조명 합 (E₁ + E₂ + …)', `${engNum(P.S.total, 0)} lux`, `${engNum(ENG.fcOfLux(P.S.total), 1)} fc`)}${er('해 · 하늘 · 반사광', `${engNum(P.rest, 0)} lux`)}${er('얼굴이 받는 전체', `${engNum(P.all, 0)} lux`)}</div>
    </div>`;
  // exposure
  const tA = X.t,
    need = ENG.luxForF(tNum(cur().N), tA, X.S) * Math.pow(2, cur().nd ?? 0),
    B = { N: +eng.xN, t: ENG.shutterS(+eng.xSh, +eng.xFps), iso: +eng.xIso, nd: +eng.xNd };
  const xs = `<div class="ebox"><h4>노출 스톱 계산</h4><div class="egrid">${er('이 샷 설정', `${stopTxt(cur().N)} · 1/${Math.round(1 / tA)}초 · ISO ${X.S}${cur().nd ? ` · ND ${(cur().nd * 0.3).toFixed(1)}` : ''}`)}
      ${er('18% 회색이 적정 노출이 되는 입사광', `${engNum(need, 0)} lux`, `${engNum(ENG.fcOfLux(need), 1)} fc`)}${P ? er('얼굴 (모델) 대비', `${engNum(ENG.stops(need, P.all), 2)} 스톱`) : ''}</div>
    <div class="eform">${ef('xN', '바꿀 조리개', '', { min: 0.7 })}${ef('xSh', '셔터 각도', '°', { min: 1, max: 360 })}${ef('xFps', '프레임레이트', 'fps', { min: 1 })}${ef('xIso', 'ISO', '', { min: 25 })}${ef('xNd', 'ND (스톱)', '', { min: 0 })}</div>
    ${er('이 샷 → 바꾼 설정', `${engNum(ENG.expoStops({ N: tNum(cur().N), t: tA, iso: X.S, nd: cur().nd ?? 0 }, { ...B, N: tNum(B.N) }), 2)} 스톱`, '')}
    ${er('바꾼 설정의 적정 입사광', `${engNum(ENG.luxForF(tNum(B.N), B.t, B.iso) * Math.pow(2, B.nd), 0)} lux`)}</div>`;
  return inv + inc + multi + xs + '';
}
