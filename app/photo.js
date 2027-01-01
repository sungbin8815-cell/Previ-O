// Composition from a photo: the pose found in it sets the camera.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- composition from a photo: MediaPipe pose landmarks (on the device, loaded on first use from vendor/mediapipe) give the size,
   where the head sits in the frame, which way the person turns and a high / low hint. Without a person (or without the model) two
   marked points do the same. The photo is never sent anywhere or saved: it only lies faintly over the camera picture. ---------- */
var poseLM = null,
  refURL = null,
  refShot = null,
  posePending = null; // var: renderAll can run before this line
async function poseLoad() {
  if (poseLM) return poseLM;
  if (posePending) return posePending;
  return (posePending = poseMake().finally(() => {
    posePending = null;
  }));
}
async function poseMake() {
  const vision = await import('./vendor/mediapipe/vision_bundle.mjs'),
    files = await vision.FilesetResolver.forVisionTasks('./vendor/mediapipe/wasm');
  poseLM = await vision.PoseLandmarker.createFromOptions(files, {
    baseOptions: { modelAssetPath: './vendor/mediapipe/pose_landmarker_lite.task', delegate: 'CPU' },
    runningMode: 'IMAGE',
    numPoses: 3,
  });
  return poseLM;
}
// the overlay covers the frame (object-fit: cover, centred): a point of the photo goes to the frame through the same crop
function photoToFrame(pt, ap, af = aspectV()) {
  if (ap > af) {
    const w = af / ap;
    return { x: (pt.x - (1 - w) / 2) / w, y: pt.y };
  }
  const h = ap / af;
  return { x: pt.x, y: (pt.y - (1 - h) / 2) / h };
}
function photoPrep(img) {
  const w = img.naturalWidth || img.width,
    h = img.naturalHeight || img.height,
    k = Math.min(1, 1280 / Math.max(w, h)),
    c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w * k));
  c.height = Math.max(1, Math.round(h * k));
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return c;
}
// landmarks (normalised, MediaPipe order) → { size, angle, eye: {x, y}, turn: degrees, + is the person's turn to the picture's right }
function poseToShot(L) {
  const ok = i => L[i] && L[i].visibility > 0.5 && L[i].y >= 0 && L[i].y <= 1 && L[i].x >= 0 && L[i].x <= 1,
    mid = (a, b) => ({ x: (L[a].x + L[b].x) / 2, y: (L[a].y + L[b].y) / 2 });
  const nose = L[0],
    sh = mid(11, 12),
    shW = Math.abs(L[11].x - L[12].x),
    eye = ok(2) && ok(5) ? mid(2, 5) : { x: nose.x, y: nose.y };
  const crown = nose.y - Math.max(0.02, (sh.y - nose.y) * 0.9),
    ank = ok(27) || ok(28) ? Math.max(ok(27) ? L[27].y : 0, ok(28) ? L[28].y : 0) : null;
  let size;
  if (ank !== null) {
    const span = ank - crown;
    size = span < SIZE_RULES.ews ? 'EWS' : span < SIZE_RULES.ws ? 'WS' : 'FS';
  } else if (ok(25) || ok(26)) size = 'MLS';
  else if (ok(23) || ok(24)) size = 'MS';
  else if (ok(11) || ok(12)) size = sh.y < 0.85 ? 'MCU' : 'CU';
  else size = nose.y - crown > 0.3 ? 'ECU' : 'CU';
  let angle = 'EYE';
  if (ank !== null && (ok(23) || ok(24))) {
    const hip = mid(23, 24).y,
      r = (hip - crown) / Math.max(0.01, ank - hip);
    angle = r > 1.3 ? 'HIGH' : r < 0.75 ? 'LOW' : 'EYE';
  }
  const torso = ok(23) || ok(24) ? Math.abs(mid(23, 24).y - sh.y) : Math.max(0.05, (sh.y - nose.y) * 2.2),
    off = shW > 1e-3 ? (nose.x - sh.x) / shW : 0;
  let turn = Math.max(-80, Math.min(80, off * 90));
  if (shW / torso < 0.35) turn = off >= 0 ? 90 : -90;
  return { size, angle, eye, turn: Math.round(turn) };
}
function markToShot(top, bottom, part) {
  const span = Math.max(0.02, bottom.y - top.y),
    body = span / PART_FRAC[part];
  const size = part === 'feet' ? (span < SIZE_RULES.ews ? 'EWS' : span < SIZE_RULES.ws ? 'WS' : 'FS') : PART_SIZE[part];
  return { size, angle: 'EYE', eye: { x: top.x, y: top.y + body * 0.065 }, turn: null };
}
// put the person's eyes at (x, y) of the frame by turning the camera (pan / tilt), a few Newton steps on the projected position
function frameHeadAt(x, y, k) {
  const s = cur(),
    sb = s[k],
    E = { x: sb.x, y: headY(s, sb), z: sb.z },
    o = optics(s);
  const at = () => {
    const B = shotBasis(s),
      q = sub3(E, B.P),
      z = dot(q, B.f);
    return { x: 0.5 + dot(q, B.r) / z / o.tanH / 2, y: 0.5 - dot(q, B.u) / z / o.tanV / 2 };
  };
  for (let i = 0; i < 10; i++) {
    const a = at(),
      ex = a.x - x,
      ey = a.y - y;
    if (Math.hypot(ex, ey) < 0.004) break;
    s.cam.pan += 0.5;
    const ap = at();
    s.cam.pan -= 0.5;
    s.cam.tilt += 0.5;
    const at2 = at();
    s.cam.tilt -= 0.5;
    const jx = (ap.x - a.x) / 0.5,
      jy = (at2.y - a.y) / 0.5;
    if (Math.abs(jx) > 1e-6) s.cam.pan -= ex / jx;
    if (Math.abs(jy) > 1e-6) s.cam.tilt = Math.max(-89, Math.min(89, s.cam.tilt - ey / jy));
  }
  s.cam.pan = +wrap180(s.cam.pan).toFixed(2);
  s.cam.tilt = +s.cam.tilt.toFixed(2);
}
function photoApply(r) {
  const s = cur(),
    auto = !s.afT || s.afT === 'auto',
    k = auto ? 'A' : afKey(s),
    sb = s[k];
  if (auto && subjKeys(s).length > 1) s.afT = 'A'; // spec 12-7: automatic focus composes on A
  shotPlace({ size: r.size, angle: r.angle, commit: false });
  const hx = Math.min(0.92, Math.max(0.08, r.eye.x)),
    hy = Math.min(0.92, Math.max(0.08, r.eye.y));
  frameHeadAt(hx, hy, k);
  // moving the head to its place in the frame changes how much body shows: step the camera in or out (on its line to the person) until the size reads right again
  const order = SIZE_ORDER,
    want = order.indexOf(r.size),
    E = { x: sb.x, y: headY(s, sb), z: sb.z };
  for (let i = 0; i < 24; i++) {
    const now = order.indexOf(autoSize(s, optics(s), k));
    if (now === want || now < 0) break;
    const f = now > want ? 1.07 : 0.94; // the whole 3D offset from the eyes, so the angle holds
    s.cam.x = +(E.x + (s.cam.x - E.x) * f).toFixed(3);
    s.cam.z = +(E.z + (s.cam.z - E.z) * f).toFixed(3);
    s.cam.y = +Math.max(0.12, E.y + (s.cam.y - E.y) * f).toFixed(3);
    frameHeadAt(hx, hy, k);
  }
  if (r.turn !== null && r.turn !== undefined) {
    const B = shotBasis(s),
      tc = { x: s.cam.x - sb.x, z: s.cam.z - sb.z },
      L = Math.hypot(tc.x, tc.z) || 1,
      rh = Math.hypot(B.r.x, B.r.z) || 1,
      t = r.turn * DEG;
    const fx = (tc.x / L) * Math.cos(t) + (B.r.x / rh) * Math.sin(t),
      fz = (tc.z / L) * Math.cos(t) + (B.r.z / rh) * Math.sin(t);
    sb.face = Math.round((Math.atan2(fx, fz) / DEG + 360) % 360);
  }
  changed(true);
  refShow(true);
  toast(`사진 구도를 맞췄어요 · ${SIZES[autoSize(s, optics(s))] ? SIZES[autoSize(s, optics(s))].ko : ''}`);
}
function refShow(on) {
  const ov = $('#refOverlay'),
    mine = refURL && cur() && cur().id === refShot;
  if (on && mine) {
    ov.src = refURL;
  }
  ov.hidden = !(on && mine);
  document.querySelectorAll('[data-sref]').forEach(b => {
    b.hidden = !mine;
    b.setAttribute('aria-pressed', !ov.hidden);
  });
  refPlace();
}
// the photo belongs to the shot it was matched to
function refPlace() {
  const ov = $('#refOverlay'),
    v = $('#view');
  if (!ov.hidden && refShot && cur() && cur().id !== refShot) {
    refShow(false);
    return;
  }
  if (ov.hidden || !v) return;
  Object.assign(ov.style, {
    left: v.offsetLeft + 'px',
    top: v.offsetTop + 'px',
    width: v.offsetWidth + 'px',
    height: v.offsetHeight + 'px',
  });
}
async function photoUse(url) {
  const img = new Image();
  img.src = url;
  await img.decode();
  const cv = photoPrep(img),
    ap = cv.width / cv.height;
  let L = null;
  // keep only the scaled-down picture for the overlay (a phone photo's data URL can be many MB)
  if (refURL && refURL.startsWith('blob:')) URL.revokeObjectURL(refURL);
  refURL = await new Promise(res =>
    cv.toBlob(b => res(b ? URL.createObjectURL(b) : cv.toDataURL('image/jpeg', 0.85)), 'image/jpeg', 0.85),
  );
  refShot = cur().id;
  toast('사진에서 사람을 찾는 중…');
  try {
    const lm = await poseLoad(),
      res = lm.detect(cv),
      all = (res && res.landmarks) || [];
    const area = q => {
      const xs = q.map(p => p.x),
        ys = q.map(p => p.y);
      return (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys));
    };
    L = all.sort((a, b) => area(b) - area(a))[0] || null;
  } catch (e) {
    console.info('pose model unavailable, two-point marking', e && e.message);
  }
  if (L) return photoApply(poseToShot(L.map(q => ({ ...q, ...photoToFrame(q, ap) }))));
  markOpen(cv, ap);
}
// the two-point dialog
let pm = { pts: [], part: 'feet', cv: null, ap: 1, cx: 0.5, cy: 0.15, prev: null };
function markOpen(cv, ap = cv.width / cv.height) {
  pm = { pts: [], part: 'feet', cv, ap, cx: 0.5, cy: 0.15, prev: document.activeElement };
  const c = $('#pmCanvas');
  c.width = cv.width;
  c.height = cv.height;
  markDraw();
  $('#photoMark').hidden = false;
  $('#pmApply').disabled = true;
  document.querySelectorAll('[data-pmpart]').forEach(b => b.setAttribute('aria-pressed', b.dataset.pmpart === 'feet'));
  $('#pmCanvas').focus();
}
function markClose() {
  $('#photoMark').hidden = true;
  const f = pm.prev;
  pm.prev = null;
  if (f && f.isConnected && f.focus) f.focus();
}
function markDraw() {
  const c = $('#pmCanvas'),
    x = c.getContext('2d');
  x.drawImage(pm.cv, 0, 0);
  // the part of the photo the frame will show (the overlay's crop), the rest dimmed
  const af = aspectV(),
    W = c.width,
    H = c.height;
  let fx = 0,
    fy = 0,
    fw = W,
    fh = H;
  if (pm.ap > af) {
    fw = H * af;
    fx = (W - fw) / 2;
  } else {
    fh = W / af;
    fy = (H - fh) / 2;
  }
  x.fillStyle = 'rgba(0,0,0,.45)';
  x.fillRect(0, 0, W, fy);
  x.fillRect(0, fy + fh, W, H - fy - fh);
  x.fillRect(0, fy, fx, fh);
  x.fillRect(fx + fw, fy, W - fx - fw, fh);
  if (document.activeElement === c && c.matches(':focus-visible') && pm.pts.length < 2) {
    x.strokeStyle = '#ECEDEE';
    x.lineWidth = 2;
    const px = pm.cx * W,
      py = pm.cy * H,
      r = Math.max(10, W / 50);
    x.beginPath();
    x.moveTo(px - r, py);
    x.lineTo(px + r, py);
    x.moveTo(px, py - r);
    x.lineTo(px, py + r);
    x.stroke();
  }
  // the two points, 12 px across on the screen whatever the size of the photo
  const k = c.width / (c.getBoundingClientRect().width || c.width);
  x.fillStyle = '#fff';
  x.strokeStyle = '#0D0E0F';
  x.lineWidth = 2 * k;
  pm.pts.forEach(p => {
    x.beginPath();
    x.arc(p.x * c.width, p.y * c.height, 6 * k, 0, 7);
    x.fill();
    x.stroke();
  });
  $('#pmStep').textContent =
    pm.pts.length === 0
      ? '사진에서 머리 꼭대기를 눌러 주세요.'
      : pm.pts.length === 1
        ? '이제 발, 또는 가장 아래 보이는 곳을 눌러 주세요.'
        : '아래 점이 몸의 어디인지 고르고 「적용」을 눌러요.';
  $('#pmApply').disabled = pm.pts.length < 2;
  $('.pmparts').hidden = pm.pts.length < 2;
  $('#pmReset').hidden = !pm.pts.length;
}
function markApply(m) {
  markClose();
  const ap = pm.ap || aspectV(),
    [a, b] = (m.top.y <= m.bottom.y ? [m.top, m.bottom] : [m.bottom, m.top]).map(q => photoToFrame(q, ap));
  photoApply(markToShot(a, b, m.part));
}
function syncViewBtns() {
  document.querySelectorAll('[data-press]').forEach(b => {
    const t = $(b.dataset.press),
      pr = t.getAttribute('aria-pressed');
    b.disabled = t.disabled;
    if (pr) b.setAttribute('aria-pressed', pr);
  });
  $('#viewBtns').hidden =
    !small() ||
    mode === 'mon' ||
    camPadOn() ||
    !['#placeBar', '#objBar', '#camBar', '#craneBar'].every(q => $(q).hidden);
  $('#vTape').hidden = !tape.on;
}
// a file to the share sheet of a phone, else as a download
function saveBlob(b, name) {
  const file = new File([b], name, { type: b.type });
  const dl = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 8000);
  };
  if (navigator.canShare && navigator.canShare({ files: [file] }))
    navigator.share({ files: [file] }).catch(x => {
      if (!x || x.name !== 'AbortError') dl();
    });
  else dl();
}
// full-screen viewport: the chrome steps aside; on devices that allow it the browser goes full screen too
let fullPane = null; // the panel that stood beside the views comes back with them
function setFull(on) {
  $('#app').classList.toggle('fullscr', on);
  $('#fsBtn').setAttribute('aria-pressed', on);
  $('#fsBtn').setAttribute('aria-label', on ? '전체 화면 끝내기' : '뷰포트 전체 화면');
  const d = document,
    el = d.documentElement;
  try {
    if (on && el.requestFullscreen && !d.fullscreenElement) el.requestFullscreen().catch(() => {});
    else if (!on && d.fullscreenElement && d.exitFullscreen) d.exitFullscreen().catch(() => {});
  } catch (e) {}
  if (on) {
    fullPane = inspOn() ? pane : null;
    openPane(null);
  } else if (fullPane) {
    const p = fullPane;
    fullPane = null;
    openPane(p);
  }
}
