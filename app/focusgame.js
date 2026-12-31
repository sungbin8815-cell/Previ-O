// Focus practice: the follow-focus game on the real optics.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

let fp = null,
  fpChal = null; // the running session; a score challenge in progress

function fpScene(lv) {
  const c = fpLens || { kit: lv.kit, f: lv.f, N: lv.N },
    k = KITS.find(x => x.id === (KIT_SAME[c.kit] || c.kit)) || KITS.find(x => x.id === 'masterp'),
    f = kitF(c.f, k);
  const sensor =
      SENSORS.find(x => x.id === (k.cover === 'S35' || k.cover === 'APS-C' ? 'alexa35' : 'alexalf')) || SENSORS[0],
    L = lensFocus(k, f),
    v = lv.gen(L);
  const props = [];
  for (let z = 1; z <= 13; z += 2)
    props.push(
      { id: 'P' + z, type: 'bollard', x: -1.7, z, yaw: 0 },
      { id: 'Q' + z, type: 'bollard', x: 1.9, z, yaw: 0 },
    );
  props.push({ id: 'L1', type: 'lamp', x: -2.6, z: 9, yaw: 90 }, { id: 'L2', type: 'lamp', x: 2.8, z: 14, yaw: 270 });
  state = {
    schema: SCHEMA,
    title: '포커스 연습',
    aspect: '16:9',
    sensor: { ...sensor },
    squeeze: k.sq || 1,
    breathing: true,
    blur: true,
    sel: 0,
    kit: k.id,
    lit: true,
    shots: [],
    set: skyOnly({
      env: 'shade',
      room: null,
      sun: { on: false, month: 10, hour: 14, north: 0, wx: 'clear' },
      bg: 'street',
      props,
      lights: [],
    }),
    cast: JSON.parse(JSON.stringify(CAST0)),
    meta: {},
  };
  const p0 = v.at(0),
    s = newShot({
      f,
      N: Math.max(c.N || 2, maxT(k, f)),
      focus: 'M',
      fd: 1000,
      cam: { x: 0, y: 1.55, z: 0, pan: 0, tilt: -1.5, roll: 0 },
      A: { x: p0.A.x, z: p0.A.z, face: 180 },
      B: p0.B ? { on: true, x: p0.B.x, z: p0.B.z, face: 180 } : { on: false, x: 1.1, z: 0, face: 270 },
    });
  state.shots = [s];
  normalizeState();
  // the stop is part of the exercise, so the light is cut with ND only (cur(): normalizeState puts a checked copy of the shot in the list)
  const q = cur(),
    over = faceLight(q).ev + (q.nd || 0);
  q.nd = clamp(Math.round(over), 0, 7);
  if (over < -0.4) q.iso = isoNear(q.iso * Math.pow(2, -over));
  return { L, v };
}
// --- the session ---
function fpOpen(id) {
  if (fp) return;
  saveNow();
  const keep = { state, projId, mode, home: !$('#startScreen').hidden };
  if (play) stopPlay();
  if (seq) stopSeq();
  try {
    tutStop();
  } catch (e) {}
  projId = null;
  hideStart();
  fp = { keep, guide: showThirds, lv: null, run: null, ring: 0, raf: 0 };
  showThirds = 'none';
  $('#fp').hidden = false;
  document.documentElement.classList.add('fping');
  fpList();
  if (id) fpPick(id);
}
function fpClose() {
  if (!fp) return;
  fpStop();
  fpChal = null;
  const k = fp.keep;
  showThirds = fp.guide;
  fp = null;
  $('#fp').hidden = true;
  document.documentElement.classList.remove('fping');
  state = k.state;
  projId = k.projId;
  vsz = null;
  if (k.home || !state) {
    showStart();
    return;
  }
  setMode(k.mode || '3d');
  renderAll();
}
// a new attempt: fresh random action for this shot type
function fpPick(id) {
  const lv = fpLevel(id);
  if (!lv) return;
  fpStop();
  fp.lv = lv;
  const g = fpScene(lv);
  fp.lens = g.L;
  fp.v = lv.speed ? g.v : fpPace(g.v, FP_DIFF[fpDiff].pace || 1);
  fp.tanH = optics(cur()).tanH;
  setMode('mon');
  vsz = null;
  $('#fp').classList.remove('list');
  $('#fpList').hidden = true;
  $('#fpRes').hidden = true;
  $('#fpGo').hidden = !!fpChal;
  if (lv.speed) fpSync(fp.lens.throw * RND(0, 1));
  else fpSync(fp.ring);
  fpPose(0, true);
  fpDraw(true);
  fpLensLine();
}
function fpLensLine() {
  const L = fp.lens,
    k = KIT(),
    b = breathOf(k);
  $('#fpLens').innerHTML =
    `<b>${fp.lv.t}</b> · ${fp.v.info}<br><b>${k.name.replace(/ \(.*\)/, '')} ${L.f}mm ${stopTxt(cur().N)}</b> · ${SENSOR().name}<br>최소 초점 ${L.mod.toFixed(2)}m · 포커스 링 ${Math.round(L.throw)}° · ${L.input === 'fbw' ? '전자식 링' : '기계식 링'} · ${b === 'unit' ? '브리딩 있음' : b ? '브리딩 없음' : '브리딩 자료 없음'}`;
}
// the operator pans to keep the subject in frame: both people when they fit the lens, otherwise whoever must be sharp
function fpPose(t, snap) {
  const s = cur(),
    p = fp.v.at(t),
    w = fp.tanH * 0.55,
    fit = q => ({ x: clamp(q.x, -w * q.z, w * q.z), z: q.z }); // sideways spread kept inside the frame for this lens
  p.A = fit(p.A);
  if (p.B) p.B = fit(p.B);
  Object.assign(s.A, { x: p.A.x, z: p.A.z });
  if (p.B) Object.assign(s.B, { on: true, x: p.B.x, z: p.B.z });
  const ang = q => Math.atan2(q.x, q.z) / DEG,
    k = fpCue(fp.v, t).k,
    hf = optics(s).hf / DEG,
    aA = ang(p.A),
    aB = p.B ? ang(p.B) : aA;
  const want = p.B && Math.abs(aA - aB) < hf * 0.7 ? (aA + aB) / 2 : k === 'B' && p.B ? aB : aA;
  s.cam.pan = +(snap ? want : s.cam.pan + (want - s.cam.pan) * 0.12).toFixed(3);
}
function fpSync(deg) {
  fp.ring = clamp(deg, 0, fp.lens.throw);
  const d = RING.dist(fp.lens, fp.ring);
  cur().fd = isFinite(d) ? d : 1000;
}
function fpState(t) {
  const s = cur(),
    o = optics(s),
    lim = fpLimit(o, fpDiff),
    cue = fpCue(fp.v, t),
    tgt = s[cue.k],
    z = depthTo(s, tgt),
    fz = o.fd,
    V = FP_VIEWS[FP_DIFF[fpDiff].view];
  const zs = fpPartZ(z),
    c = Math.max(...zs.map(q => FOPT.cocMm(o.f, o.N, fz * 1000, q * 1000))),
    am = FOPT.blurArcmin(c, o.iw, V.w, V.d),
    zt = zs.reduce((m, q) => m + q, 0) / zs.length;
  return { o, lim, cue, z: zt, zHead: z, fz, c, am, sharp: c <= lim, dof: FOPT.dofMm(o.f, o.N, lim, fz * 1000) };
}
// a take: a short countdown (focus can be set during it, except in the speed round), action, cut, result
function fpStart() {
  if (!fp.lv) return;
  fpStop();
  const cd = fpChal ? 1.6 : 2.2;
  fp.run = {
    t: -cd,
    t0: performance.now() + cd * 1000,
    stats: { on: 0, tot: 0, err: 0, bias: 0, n: 0, ev: [], cur: null, peak: 0, hold: 0, holdAt: null, acq: null },
  };
  $('#fpGo').hidden = true;
  $('#fpRes').hidden = true;
  fp.raf = requestAnimationFrame(fpTick);
  fpFlash(String(Math.ceil(cd)));
}
function fpStop() {
  if (fp && fp.raf) cancelAnimationFrame(fp.raf);
  if (fp) {
    fp.raf = 0;
    fp.run = null;
  }
}
function fpTick(now) {
  if (!fp || !fp.run) return;
  const R = fp.run,
    v = fp.v,
    t = (now - R.t0) / 1000;
  if (t < 0) {
    const n = String(Math.ceil(-t));
    if ($('#fpFlash').textContent !== n) fpFlash(n);
  } else {
    if (!R.started) {
      R.started = true;
      fpFlash('액션!');
      if (fp.lv.speed) {
        const a = RING.angle(fp.lens, depthTo(cur(), cur().A)),
          far = a > fp.lens.throw / 2 ? RND(0, a * 0.5) : RND(a + (fp.lens.throw - a) * 0.5, fp.lens.throw);
        fpSync(far);
      }
    }
    const prev = R.t > 0 ? R.t : 0;
    R.t = Math.min(t, v.dur);
    fpPose(R.t);
    fpScore(R, R.t - prev);
  }
  fpDraw();
  if (t >= v.dur || R.done) {
    fpEnd();
    return;
  }
  fp.raf = requestAnimationFrame(fpTick);
}
function fpScore(R, dt) {
  if (dt <= 0) return;
  const F = fpState(R.t),
    v = fp.v,
    S = R.stats;
  // the take's trace for the analysis: [t, focus m, target m, DoF near m, DoF far m, sharp, ring °] about 30 times a second
  const T = R.trace || (R.trace = []),
    last = T[T.length - 1];
  if (!last || R.t - last[0] >= 1 / 30)
    T.push([R.t, F.fz, F.z, F.dof.near / 1000, F.dof.far / 1000, F.sharp ? 1 : 0, fp.ring]);
  if (fp.lv.speed) {
    // speed round: the clock runs until focus has been held for 0.6 s
    if (F.sharp) {
      if (S.holdAt == null) S.holdAt = R.t - dt;
      S.hold += dt;
      if (S.hold >= 0.6) {
        S.acq = S.holdAt;
        R.done = true;
      }
    } else {
      S.hold = 0;
      S.holdAt = null;
    }
    S.peak = Math.max(S.peak, F.am);
    return;
  }
  const warm = R.t < (v.warm || 0.6) || (F.cue.since > 0 && R.t - F.cue.since < FP_DIFF[fpDiff].grace);
  if (warm) return;
  const off = clamp(F.fz - F.z, -F.z, F.z); // at most the target's own distance: a ring left at ∞ is not a kilometre off
  S.tot += dt;
  S.n++;
  S.err += Math.abs(off);
  S.bias += off;
  if (F.sharp) {
    S.on += dt;
    if (S.cur) {
      S.ev.push(S.cur);
      S.cur = null;
    }
  } else {
    S.cur = S.cur || { t: R.t, dur: 0, peak: 0 };
    S.cur.dur += dt;
    S.cur.peak = Math.max(S.cur.peak, F.am);
  }
  S.peak = Math.max(S.peak, F.am);
}
// the trace with everything beyond 20 m as 20 m (no target stands that far): ∞ stays a place on the scale
const FP_FAR = 20,
  fpNear = T => (T || []).map(p => (p[1] > FP_FAR ? [p[0], FP_FAR, ...p.slice(2)] : p));
/* what the operator's hands did, from the trace:
   reach — per focus target (after the warm-up and after each cue), seconds until it was held sharp for 0.2 s (null = never);
   over — overshoots: focus left the sharp zone on the other side of the target from where it had been, while the ring was
          moving that way (a subject walking through a still focus plane doesn't count);
   ring speeds while turning (> 8°/s), focus travel speed (m/s), final error, time held sharp and time outside the DoF. */
function fpAnalyze(R) {
  const T = fpNear(R.trace),
    v = fp.v,
    warm = fp.lv.speed ? 0 : v.warm || 0.6,
    end = T.length ? T[T.length - 1][0] : 0;
  const starts = [warm, ...v.cues.map(c => c[0]).filter(t => t > warm + 0.05)],
    segs = starts.map((a, i) => [a, starts[i + 1] ?? end + 1e-6]);
  const reach = segs.map(([a, b]) => {
    let since = null;
    for (const p of T) {
      if (p[0] < a || p[0] >= b) continue;
      if (p[5]) {
        if (since == null) since = p[0];
        if (p[0] - since >= 0.2) return Math.max(0, since - a);
      } else since = null;
    }
    return null;
  });
  let over = 0,
    side = 0,
    wasSharp = false,
    prev = null;
  const rs = [],
    ms = [];
  for (const p of T) {
    if (p[0] < warm) {
      prev = p;
      continue;
    }
    if (prev) {
      const dt = p[0] - prev[0];
      if (dt > 0) {
        const r = Math.abs(p[6] - prev[6]) / dt;
        if (r > 8) {
          rs.push(r);
          ms.push(Math.abs(p[1] - prev[1]) / dt);
        }
      }
    }
    const sd = p[5] ? 0 : Math.sign(p[1] - p[2]);
    if (sd === 0) wasSharp = true;
    else {
      if (wasSharp && side && sd !== side && prev && (p[1] - prev[1]) * sd > 0) over++;
      side = sd;
      wasSharp = false;
    }
    prev = p;
  }
  const S = R.stats,
    avg = a => (a.length ? a.reduce((m, x) => m + x, 0) / a.length : 0),
    got = reach.filter(r => r != null),
    lastP = T[T.length - 1];
  const zs = T.filter(p => p[0] >= warm).map(p => p[2]);
  return {
    reach,
    reachAvg: got.length ? avg(got) : null,
    nReach: got.length,
    nSeg: reach.length,
    over,
    ringAvg: avg(rs),
    ringMax: rs.length ? Math.max(...rs) : 0,
    mAvg: avg(ms),
    finalErr: !lastP ? 0 : lastP[1] >= FP_FAR ? Infinity : Math.abs(lastP[1] - lastP[2]),
    hold: S.on,
    out: Math.max(0, S.tot - S.on),
    zMin: zs.length ? Math.min(...zs) : 0,
    zMax: zs.length ? Math.max(...zs) : 0,
    segs,
  };
}
// the result of one take: { grade, score, pct?, acq?, seen, err, bias, peak, A (analysis) }. Score = accuracy 70% + reaction 15% + steadiness 15%,
// minus 60 per blur the audience would notice; the grade still comes from accuracy and noticed blur alone.
function fpJudge(S, R) {
  const A = fpAnalyze(R);
  if (fp.lv.speed) {
    const a = S.acq,
      score = a == null ? 0 : Math.max(0, Math.min(1000, Math.round(1150 - 300 * a)));
    return {
      speed: true,
      acq: a,
      score,
      grade: a == null ? 'F' : a <= 0.9 ? 'S' : a <= 1.4 ? 'A' : a <= 2 ? 'B' : a <= 3 ? 'C' : 'F',
      peak: S.peak,
      A,
    };
  }
  if (S.cur) S.ev.push(S.cur);
  const pct = S.tot ? S.on / S.tot : 0,
    seen = S.ev.filter(e => e.peak > fpSeenAt(e.dur));
  const react = A.nSeg
      ? A.reach.reduce((m, r) => m + (r == null ? 0 : clamp(1 - (r - 0.25) / 1.5, 0, 1)), 0) / A.nSeg
      : 0,
    stab = A.nReach ? 1 / (1 + 0.35 * A.over) : 0; // steady hands count once the target has been caught
  return {
    pct,
    seen,
    A,
    react,
    stab,
    score: Math.max(0, Math.round(1000 * (0.7 * pct + 0.15 * react + 0.15 * stab) - 60 * seen.length)),
    grade: pct >= 0.95 && !seen.length ? 'S' : pct >= 0.85 ? 'A' : pct >= 0.7 ? 'B' : pct >= 0.5 ? 'C' : 'F',
    err: S.n ? S.err / S.n : 0,
    bias: S.n ? S.bias / S.n : 0,
    peak: S.peak,
    longest: seen.reduce((m, e) => Math.max(m, e.dur), 0),
  };
}
function fpEnd() {
  const R = fp.run;
  fpStop();
  if (!R) return;
  const J = fpJudge(R.stats, R);
  fp.lastTrace = R.trace || [];
  if (fpChal) {
    fpChal.rows.push({ t: fp.lv.t, info: fp.v.info, lens: `${fp.lens.f}mm ${stopTxt(cur().N)}`, ...J });
    fpFlash(`${J.grade} · ${J.score}`);
    fpDraw(true);
    setTimeout(fpChalNext, 1500);
    return;
  }
  fpFlash('컷!');
  const key = fp.lv.id + ':' + fpDiff,
    best = fpBest[key] || 0;
  if (J.score > best) {
    fpBest[key] = J.score;
    fpStore('previo.fpbest', fpBest);
  }
  const tips = [];
  if (J.speed) {
    if (J.acq == null) tips.push('초점 못 잡음');
  } else {
    if (J.seen.length) tips.push(`보이는 흐림 ${J.seen.length}번 · 최장 ${J.longest.toFixed(2)}초`);
    if (Math.abs(J.bias) > 0.03 && J.err > 0.03) tips.push(J.bias > 0 ? '초점이 늦어요' : '초점이 빨라요');
    if (fpPart === 'face') {
      const T = (R.trace || []).filter(p => isFinite(p[4])),
        dmin = T.length ? Math.min(...T.map(p => p[4] - p[3])) : Infinity;
      if (dmin < 0.12) tips.push(`최소 심도 ${Math.round(dmin * 100)}cm`);
    }
  }
  const main = J.speed
    ? `<p><b>${J.acq == null ? '—' : J.acq.toFixed(2) + '초'}</b> 만에 초점</p>`
    : `<p><b>${Math.round(J.pct * 100)}%</b> 초점 유지</p><p>평균 오차 <b>${Math.round(J.err * 100)}cm</b> · 가장 큰 흐림 <b>${J.peak.toFixed(1)}′</b> (관객 기준 1′)</p>`;
  $('#fpRes').innerHTML =
    `<div class="fp-grade g${J.grade}">${J.grade}</div><div class="fp-stats">${main}<p><b>${J.score}</b>점 ${J.score > best ? '<em>최고 기록!</em>' : best ? `· 최고 ${best}` : ''}</p></div>${tips.length ? `<ul class="fp-tips">${tips.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
    ${fpReport(J)}
    <div class="fp-row"><button class="btn primary" id="fpAgain">한 번 더 (새 위치)</button><button class="btn" id="fpNext">다른 샷</button><button class="btn ghost" id="fpBack">목록</button></div>`;
  $('#fpRes').hidden = false;
  $('#fpRes').scrollTop = 0;
  fpDraw(true);
  fpGraph();
}
// --- score challenge: five shot types drawn at random, back to back ---
function fpChalStart() {
  const pool = FP_LEVELS.map(l => l.id).sort(() => Math.random() - 0.5);
  fpChal = { ids: pool.slice(0, 5), i: 0, rows: [] };
  fpChalNext();
}
function fpChalNext() {
  if (!fp || !fpChal) return;
  if (fpChal.i >= fpChal.ids.length) return fpChalEnd();
  const id = fpChal.ids[fpChal.i++];
  fpPick(id);
  fpFlash(`${fpChal.i}/${fpChal.ids.length} · ${fp.lv.t}`);
  setTimeout(() => {
    if (fp && fpChal) fpStart();
  }, 1100);
}
function fpChalEnd() {
  const C = fpChal,
    total = C.rows.reduce((a, r) => a + r.score, 0),
    key = 'chal:' + fpDiff,
    best = fpBest[key] || 0;
  fpChal = null;
  if (total > best) {
    fpBest[key] = total;
    fpStore('previo.fpbest', fpBest);
  }
  $('#fpRes').innerHTML =
    `<h2 class="fp-ct">점수 도전 · ${FP_DIFF[fpDiff].name}</h2><div class="fp-total">${total}<small> / ${C.rows.length * 1000}</small></div><div class="fp-stats"><p>${total > best ? '<em>최고 기록!</em>' : `최고 ${best}`}</p></div>
    <ol class="fp-rounds">${C.rows.map(r => `<li><b class="g${r.grade}">${r.grade}</b><span>${r.t}<small>${r.info} · ${r.lens}</small></span><em>${r.score}</em></li>`).join('')}</ol>
    <div class="fp-row"><button class="btn primary" id="fpChal2">다시 도전</button><button class="btn ghost" id="fpBack">목록</button></div>`;
  $('#fpRes').hidden = false;
  $('#fpRes').scrollTop = 0;
  $('#fpGo').hidden = true;
}
function fpFlash(t) {
  const f = $('#fpFlash');
  f.textContent = t;
  f.classList.remove('on');
  void f.offsetWidth;
  f.classList.add('on');
}
// --- drawing: the monitor picture (copied from the app's own renderer), the readouts, the wheel, the overhead map ---
function fpDraw(force) {
  const now = performance.now();
  if (!force && now - (fpDraw.t || 0) < 30) return;
  fpDraw.t = now;
  drawMonitor();
  const src = $('#view'),
    cv = $('#fpView'),
    r = cv.getBoundingClientRect(),
    dpr = Math.min(2, devicePixelRatio || 1);
  if (cv.width !== Math.round(r.width * dpr) || cv.height !== Math.round(r.height * dpr)) {
    cv.width = Math.round(r.width * dpr);
    cv.height = Math.round(r.height * dpr);
  }
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, cv.width, cv.height);
  if (src.width && src.height) {
    const k = Math.min(cv.width / src.width, cv.height / src.height),
      w = src.width * k,
      h = src.height * k;
    ctx.drawImage(src, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
  }
  const R = fp.run,
    t = R ? Math.max(0, R.t || 0) : 0,
    F = fpState(t),
    D = FP_DIFF[fpDiff];
  $('#fpTime').textContent = fpChal
    ? `도전 ${fpChal.i}/${fpChal.ids.length} · ${fpChal.rows.reduce((a, r) => a + r.score, 0)}점`
    : `${t.toFixed(1)} / ${fp.v.dur.toFixed(1)}s`;
  $('#fpBar').style.width = (t / fp.v.dur) * 100 + '%';
  $('#fpWho').textContent =
    `${fp.lv.t} · 초점 대상 ${F.cue.k === 'A' ? 'A' : 'B'}${fp.v.cues.length > 1 ? ' (신호에 맞춰 바뀌어요)' : ''}`;
  $('#fpRead').hidden = !D.read;
  $('#fpFocusM').textContent = isFinite(F.fz) && F.fz < 999 ? F.fz.toFixed(2) + 'm' : '∞';
  $('#fpRng').hidden = !D.rng;
  $('#fpTgtM').textContent = F.z.toFixed(2) + 'm';
  $('#fpMeter').hidden = !D.meter;
  if (D.meter) {
    const v = clamp(F.am / 3, 0, 1);
    $('#fpMeterFill').style.width = v * 100 + '%';
    $('#fpMeter').classList.toggle('ok', F.sharp);
    $('#fpMeterT').textContent = F.sharp ? '선명' : `흐림 ${F.am.toFixed(1)}′`;
  }
  $('#fpDir').hidden = !D.dir || F.sharp;
  if (D.dir && !F.sharp)
    $('#fpDir').textContent = F.fz < F.z ? '초점이 앞에 있어요 → 멀리 ↻' : '초점이 뒤에 있어요 → 가까이 ↺';
  {
    const w = $('#fpWheel');
    w.setAttribute('aria-valuemax', Math.round(fp.lens.throw));
    w.setAttribute('aria-valuenow', Math.round(fp.ring));
    w.setAttribute(
      'aria-valuetext',
      `${Math.round(fp.ring)}°, ${isFinite(F.fz) && F.fz < 999 ? F.fz.toFixed(2) + 'm' : '무한대'}`,
    );
  }
  fpWheel();
  fpMap(F);
}
function fpWheel() {
  const cv = $('#fpWheel'),
    r = cv.getBoundingClientRect(),
    dpr = Math.min(2, devicePixelRatio || 1),
    S = Math.round(Math.min(r.width, r.height) * dpr);
  if (!S) return;
  if (cv.width !== S || cv.height !== S) {
    cv.width = cv.height = S;
  }
  const ctx = cv.getContext('2d'),
    c = S / 2,
    R0 = S * 0.455,
    L = fp.lens,
    rot = fp.ring;
  // a follow focus disc: the index is the fixed notch at the top; the disc turns with the ring
  const at = a => ((-90 + a - rot) * Math.PI) / 180,
    num = '"Archivo Narrow","Pretendard Variable",sans-serif';
  ctx.clearRect(0, 0, S, S);
  for (let i = 0; i < 72; i++) {
    const a = at(i * 5),
      b = at(i * 5 + 3);
    ctx.beginPath();
    ctx.arc(c, c, R0, a, b);
    ctx.arc(c, c, R0 * 0.93, b, a, true);
    ctx.closePath();
    ctx.fillStyle = `rgba(255,255,255,${(0.1 + 0.14 * Math.max(0, -Math.sin((a + b) / 2))).toFixed(3)})`;
    ctx.fill();
  }
  const g = ctx.createLinearGradient(0, c - R0, 0, c + R0);
  g.addColorStop(0, '#26282B');
  g.addColorStop(1, '#141517');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(c, c, R0 * 0.93, 0, 7);
  ctx.fill();
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,.42)';
  ctx.beginPath();
  ctx.moveTo(c, c);
  ctx.arc(c, c, R0 * 0.93, at(L.throw), at(360), false);
  ctx.closePath();
  ctx.fill(); // beyond the stops
  const dists = [
    Infinity,
    20,
    10,
    6,
    4,
    3,
    2.5,
    2,
    1.7,
    1.5,
    1.3,
    1.2,
    1.1,
    1,
    0.9,
    0.8,
    0.7,
    0.6,
    0.5,
    0.45,
    0.4,
    0.35,
    0.3,
    0.25,
    0.2,
  ].filter(d => d >= L.mod - 1e-6);
  if (!dists.some(d => Math.abs(d - L.mod) < 1e-6)) dists.push(L.mod);
  ctx.font = `600 ${Math.round(S * 0.058)}px ${num}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let lastA = -1e9;
  for (const d of dists) {
    const a = RING.angle(L, d),
      th = at(a),
      big = a - lastA >= 17;
    ctx.strokeStyle = big ? '#ECEDEE' : 'rgba(255,255,255,.4)';
    ctx.lineWidth = S * (big ? 0.007 : 0.005);
    ctx.beginPath();
    ctx.moveTo(c + Math.cos(th) * R0 * 0.9, c + Math.sin(th) * R0 * 0.9);
    ctx.lineTo(c + Math.cos(th) * R0 * (big ? 0.8 : 0.84), c + Math.sin(th) * R0 * (big ? 0.8 : 0.84));
    ctx.stroke();
    if (big) {
      lastA = a;
      ctx.fillStyle = '#ECEDEE';
      ctx.fillText(
        isFinite(d) ? String(+d.toFixed(2)).replace(/^0/, '') : '∞',
        c + Math.cos(th) * R0 * 0.67,
        c + Math.sin(th) * R0 * 0.67,
      );
    }
  }
  ctx.restore();
  ctx.fillStyle = '#0D0E0F';
  ctx.beginPath();
  ctx.arc(c, c, R0 * 0.34, 0, 7);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.14)';
  ctx.lineWidth = S * 0.004;
  ctx.stroke();
  ctx.fillStyle = C.accent;
  ctx.fillRect(c - S * 0.006, c - R0 - S * 0.03, S * 0.012, S * 0.075);
  const d0 = RING.dist(L, rot);
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 ${Math.round(S * 0.078)}px ${num}`;
  ctx.fillText(isFinite(d0) && d0 < 200 ? `${d0.toFixed(2)}m` : '∞', c, c + S * 0.004);
}
function fpMap(F) {
  const cv = $('#fpMap'),
    r = cv.getBoundingClientRect(),
    dpr = Math.min(2, devicePixelRatio || 1),
    W = Math.round(r.width * dpr),
    H = Math.round(r.height * dpr);
  if (!W || !H) return;
  if (cv.width !== W || cv.height !== H) {
    cv.width = W;
    cv.height = H;
  }
  const ctx = cv.getContext('2d'),
    s = cur(),
    zMax = 11,
    px = (H - 18 * dpr) / zMax,
    cx = W / 2,
    y = z => H - 10 * dpr - z * px;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#151618';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,.08)';
  ctx.lineWidth = 1;
  ctx.font = `500 ${12 * dpr}px "Archivo Narrow","Pretendard Variable",sans-serif`;
  ctx.fillStyle = C.muted;
  ctx.textAlign = 'left';
  const x0 = 34 * dpr;
  ctx.textBaseline = 'middle';
  for (let z = 1; z <= zMax; z++) {
    ctx.beginPath();
    ctx.moveTo(x0, y(z));
    ctx.lineTo(W, y(z));
    ctx.stroke();
    if (z % 2 === 0) ctx.fillText(z + 'm', 6 * dpr, y(z));
  }
  ctx.textBaseline = 'alphabetic';
  // depth of field (acceptable for this screen) as a band, the focus plane as a line — two different things
  const n = F.dof.near / 1000,
    fz = F.fz,
    fr = isFinite(F.dof.far) ? F.dof.far / 1000 : zMax + 1;
  if (isFinite(n)) {
    ctx.fillStyle = 'rgba(255,255,255,.14)';
    ctx.fillRect(x0, y(Math.min(fr, zMax + 1)), W, y(n) - y(Math.min(fr, zMax + 1)));
  }
  if (fz < zMax + 1) {
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2 * dpr;
    ctx.beginPath();
    ctx.moveTo(x0, y(fz));
    ctx.lineTo(W, y(fz));
    ctx.stroke();
  }
  const dot = (sb, k) => {
    if (!sb || (k !== 'A' && !sb.on)) return;
    const X = cx + sb.x * px,
      Y = y(sb.z);
    ctx.fillStyle = k === F.cue.k ? (F.sharp ? C.accent : C.warn) : 'rgba(255,255,255,.55)';
    ctx.beginPath();
    ctx.arc(X, Y, 5 * dpr, 0, 7);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.fillText(k, X, Y - 8 * dpr);
  };
  dot(s.A, 'A');
  dot(s.B, 'B');
  ctx.fillStyle = '#ECEFF4';
  ctx.beginPath();
  ctx.moveTo(cx, y(0) - 6 * dpr);
  ctx.lineTo(cx - 6 * dpr, y(0) + 4 * dpr);
  ctx.lineTo(cx + 6 * dpr, y(0) + 4 * dpr);
  ctx.closePath();
  ctx.fill();
}
// --- the list: difficulty, lens, the challenge and every shot type ---
function fpList() {
  fpChal = null;
  fpStop();
  const kits = FP_KITS(),
    k = fpLens && KITS.find(x => x.id === fpLens.kit);
  const fs = k ? fpFocals(k) : [],
    f = k ? kitF(fpLens.f, k) : 0,
    st = k ? [maxT(k, f), ...STOPS.filter(x => x > maxT(k, f) + 0.05 && x <= 8)] : [];
  $('#fp').classList.add('list');
  $('#fpList').innerHTML = `<div class="seg kr fp-diff" role="group" aria-label="난이도">${Object.entries(FP_DIFF)
    .map(
      ([d, v]) =>
        `<button data-fpd="${d}" aria-pressed="${d === fpDiff}">${v.name}<small>${FP_VIEWS[v.view].name}</small></button>`,
    )
    .join('')}</div>
    <div class="fp-lenspick"><span>렌즈</span><span data-pkb="fpKit"></span><div class="pkslot" data-pkp="fpKit"></div><select id="fpKit" hidden aria-hidden="true" tabindex="-1"><option value="">샷마다 정해진 렌즈</option>${LENS_BRANDS.map(
      b => kits.filter(x => lensBrandOf(x) === b),
    )
      .filter(g => g.length)
      .map(
        g =>
          `<optgroup label="${esc(lensBrandOf(g[0]))}">${g.map(x => `<option value="${x.id}"${k && k.id === x.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</optgroup>`,
      )
      .join('')}</select>
      ${k ? `<select id="fpF" aria-label="초점거리">${fs.map(x => `<option value="${x}"${x === f ? ' selected' : ''}>${x}mm</option>`).join('')}</select><select id="fpN" aria-label="조리개">${st.map(x => `<option value="${x}"${x === fpLens.N ? ' selected' : ''}>${stopTxt(x, k)}</option>`).join('')}</select>` : ''}</div>
    <div class="seg kr fp-diff fp-part" role="group" aria-label="선명해야 할 부위"><span>선명해야 할 곳</span>${Object.entries(
      FP_PARTS,
    )
      .map(([k, p]) => `<button data-fpp="${k}" aria-pressed="${k === fpPart}">${p.name}</button>`)
      .join('')}</div>
    <button class="fp-chal" id="fpChalBtn"><b>점수 도전</b><small>${fpBest['chal:' + fpDiff] ? `최고 ${fpBest['chal:' + fpDiff]}점` : '아직 기록 없음'}</small></button>
    <ol class="fp-levels">${FP_LEVELS.map((l, i) => {
      const b = fpBest[l.id + ':' + fpDiff];
      return `<li><button data-fpl="${l.id}"><span class="n">${i + 1}</span><span><b>${l.t}</b><small class="lens">${k ? '선택한 렌즈' : `${(KITS.find(x => x.id === l.kit) || {}).name || ''} ${l.f}mm T${l.N}`}</small></span>${b ? `<em>${b}</em>` : ''}</button></li>`;
    }).join('')}</ol>`;
  pkField(
    'fpKit',
    '렌즈',
    {
      ...pkSub(PK_LENS, x => FP_KITS().some(y => y.id === x.id)),
      none: '샷마다 정해진 렌즈',
      cur: () => (fpLens ? fpLens.kit : ''),
      pick: (b, id) => {
        const s = $('#fpKit');
        s.value = id;
        s.dispatchEvent(new Event('change', { bubbles: true }));
      },
    },
    () => (k ? lensText(k) : ['샷마다 정해진 렌즈', '']),
  );
  $('#fpList').hidden = false;
  $('#fpGo').hidden = true;
  $('#fpRes').hidden = true;
}

// --- after a take: the numbers behind the grade, and a graph of where focus was against where it had to be ---
function fpReport(J) {
  const A = J.A;
  if (!A) return '';
  const cm = m => `${Math.round(m * 100)}cm`,
    row = (k, v) => `<div><span>${k}</span><b>${v}</b></div>`;
  return `<div class="fp-ana">${row('목표 거리', A.zMin === A.zMax ? A.zMin.toFixed(2) + 'm' : `${A.zMin.toFixed(2)} – ${A.zMax.toFixed(2)}m`)}${J.speed ? '' : row('평균 오차', cm(J.err))}${row('마지막 오차', isFinite(A.finalErr) ? cm(A.finalErr) : '∞')}
    ${J.speed ? '' : row('초점 도달', A.reachAvg == null ? '못 잡음' : `${A.reachAvg.toFixed(2)}초${A.nSeg > 1 ? ` <small>(${A.nReach}/${A.nSeg}번)</small>` : ''}`)}${row('링 속도', A.ringAvg ? `평균 ${Math.round(A.ringAvg)}°/s · 최고 ${Math.round(A.ringMax)}°/s` : '—')}
    ${row('초점 이동', A.mAvg ? `${A.mAvg.toFixed(2)} m/s` : '—')}${row('오버슈트', `${A.over}번`)}${J.speed ? '' : row('초점 유지 / 심도 밖', `${A.hold.toFixed(1)}초 / ${A.out.toFixed(1)}초`)}
    ${J.speed ? '' : row('점수 구성', `정확 ${Math.round(J.pct * 100)} · 반응 ${Math.round(J.react * 100)} · 안정 ${Math.round(J.stab * 100)}`)}${row('판정 부위', FP_PARTS[fpPart].name)}</div>
    <canvas class="fp-graph" id="fpGraph" aria-label="포커스 이동 그래프: 가로 시간, 세로 거리"></canvas><p class="fp-legend"><i class="g-f"></i>내 초점 <i class="g-t"></i>목표 (빨강 = 흐림) <i class="g-d"></i>허용 심도</p>`;
}
function fpGraph() {
  const cv = $('#fpGraph');
  if (!cv || !fp) return;
  const T = fpNear(fp.lastTrace);
  const r = cv.getBoundingClientRect(),
    dpr = Math.min(2, devicePixelRatio || 1),
    W = Math.round(r.width * dpr),
    H = Math.round(r.height * dpr);
  if (!W || !H || T.length < 2) return;
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d'),
    t1 = T[T.length - 1][0] || 1,
    pad = 34 * dpr;
  // vertical axis in dioptres (1/m) — the scale blur responds to — labelled in metres, far at the top
  const ds = T.flatMap(p => [p[1], p[2], p[3]]).filter(m => m > 0 && isFinite(m)),
    dLo = (1 / Math.max(...ds, 1)) * 0.85,
    dHi = (1 / Math.min(...ds)) * 1.1;
  const X = t => pad + ((W - pad - 6 * dpr) * t) / t1,
    Y = m => {
      const d = isFinite(m) && m > 0 ? 1 / m : 0;
      return 6 * dpr + (H - 20 * dpr) * clamp((d - dLo) / (dHi - dLo), -0.02, 1.02);
    };
  ctx.fillStyle = '#151618';
  ctx.fillRect(0, 0, W, H);
  ctx.font = `500 ${12 * dpr}px "Archivo Narrow","Pretendard Variable",sans-serif`;
  ctx.fillStyle = C.muted;
  ctx.strokeStyle = 'rgba(255,255,255,.08)';
  ctx.lineWidth = 1;
  let low = -1e9;
  [0.5, 0.7, 1, 1.5, 2, 3, 5, 8, 12]
    .filter(m => 1 / m >= dLo && 1 / m <= dHi)
    .forEach(m => {
      ctx.beginPath();
      ctx.moveTo(pad, Y(m));
      ctx.lineTo(W, Y(m));
      ctx.stroke();
    });
  [12, 8, 5, 3, 2, 1.5, 1, 0.7, 0.5]
    .filter(m => 1 / m >= dLo && 1 / m <= dHi)
    .forEach(m => {
      if (Y(m) - low < 14 * dpr) return;
      low = Y(m);
      ctx.fillText(m + 'm', 4 * dpr, low + 4 * dpr);
    });
  for (let s = 1; s < t1; s++) ctx.fillText(s + 's', X(s) - 5 * dpr, H - 3 * dpr);
  (fp.v.cues || []).slice(1).forEach(([t]) => {
    ctx.strokeStyle = 'rgba(255,255,255,.4)';
    ctx.setLineDash([4 * dpr, 4 * dpr]);
    ctx.beginPath();
    ctx.moveTo(X(t), 0);
    ctx.lineTo(X(t), H - 14 * dpr);
    ctx.stroke();
    ctx.setLineDash([]);
  });
  ctx.fillStyle = 'rgba(255,255,255,.14)';
  ctx.beginPath();
  T.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[4])));
  for (let i = T.length - 1; i >= 0; i--) ctx.lineTo(X(T[i][0]), Y(T[i][3]));
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 2 * dpr;
  ctx.strokeStyle = C.accent;
  ctx.beginPath();
  T.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1])));
  ctx.stroke();
  for (let i = 1; i < T.length; i++) {
    ctx.strokeStyle = T[i][5] ? '#ECEDEE' : C.warn;
    ctx.beginPath();
    ctx.moveTo(X(T[i - 1][0]), Y(T[i - 1][2]));
    ctx.lineTo(X(T[i][0]), Y(T[i][2]));
    ctx.stroke();
  }
}
