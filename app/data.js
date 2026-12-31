// PREVIO data: cameras, lenses, lights, props, sets and other fixed tables. Loaded before app/main.js; plain constants only, nothing runs here.
const $ = s => document.querySelector(s);
// a part of a panel that is written again on every step of a drag: rewritten only when what it says has changed.
// Whatever a hand does inside it (typing, a slider) makes the next writing go through, so a refused value is put right
let putting = 0; // while a page is replaced: a field taken away says 'change', and that is not for the page that comes
function putHTML(el, html) { if (el._put === html) return false; putting++; try { el.innerHTML = el._put = html; } finally { putting--; } return true; }
for (const ev of ['input', 'change']) document.addEventListener(ev, e => { if (e.target.closest && e.target.closest('.cfree')) return; /* keeps itself up to date (colSync) */ for (let n = e.target; n && n.nodeType === 1; n = n.parentElement) if (n._put !== undefined) n._put = undefined; }, true);
const DEG = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fmt = (v, d = 1) => (Math.round(v * 10 ** d) / 10 ** d).toFixed(d);
const fmtM = m => !isFinite(m) ? '∞' : m < 1 ? Math.round(m * 100) + 'cm' : m < 10 ? fmt(m, 2) + 'm' : m < 100 ? fmt(m, 1) + 'm' : Math.round(m) + 'm';
// a focal length rounded the way lenses are labelled
const roundF = f => f < 10 ? +f.toFixed(2) : f < 100 ? +f.toFixed(1) : Math.round(f);
const wrap180 = a => { a = ((a + 180) % 360 + 360) % 360 - 180; return a === -180 ? 180 : a; };
/* ---------- vocabulary ---------- */
// h = frame height (m) at the subject that defines each size; person is 1.75m tall
const SIZES = {
  EWS: { ko: '익스트림 와이드', h: 16, c: 1.6 }, WS: { ko: '와이드', h: 4.6, c: 1.35 }, FS: { ko: '풀 샷', h: 2.1, c: 0.93 },
  MLS: { ko: '니 샷', h: 1.42, c: 1.19 }, MS: { ko: '미디엄', h: 0.95, c: 1.40 }, MCU: { ko: '미디엄 클로즈업', h: 0.62, c: 1.52 },
  CU: { ko: '클로즈업', h: 0.40, c: 1.60 }, ECU: { ko: '익스트림 클로즈업', h: 0.15, c: 1.645 },
  INS: { ko: '인서트' }, // of a thing, not of a person (insertOf): it is read from the picture, there is no button for it
};
const SIZE_ORDER = ['EWS', 'WS', 'FS', 'MLS', 'MS', 'MCU', 'CU', 'ECU'];
// how a shot size is judged from the picture (autoSize): the body runs 0 (soles) → 1 (crown).
// feet / crown: in frame when the lowest / highest visible point is within these; ews / ws: whole body shorter than this share of the
// frame height; cut: the lowest visible point at or below this → that size (knees ≈ .28, waist ≈ .55, chest ≈ .72, chin ≈ .87).
// birdWS: looking straight down (60°+), body height means nothing: a frame under this many metres wide at the subject is WS, wider EWS.
const SIZE_RULES = { feet: 0.03, crown: 0.97, ews: 0.12, ws: 0.42, ecuSpan: 0.12, birdWS: 14, cut: [['MLS', 0.36], ['MS', 0.62], ['MCU', 0.77], ['CU', 0.9], ['ECU', 1.01]] };
const MOVES = [
  { k: 'static', ko: '고정', en: 'STATIC' }, { k: 'pan', ko: '팬', en: 'PAN' }, { k: 'tilt', ko: '틸트', en: 'TILT' },
  { k: 'dollyin', ko: '달리 인', en: 'DOLLY IN' }, { k: 'dollyout', ko: '달리 아웃', en: 'DOLLY OUT' }, { k: 'track', ko: '트래킹', en: 'TRACK' },
  { k: 'crane', ko: '크레인 업', en: 'BOOM UP' }, { k: 'craned', ko: '크레인 다운', en: 'BOOM DOWN' }, { k: 'arc', ko: '아크', en: 'ARC' },
  { k: 'zoom', ko: '줌 인', en: 'ZOOM IN' }, { k: 'zoomout', ko: '줌 아웃', en: 'ZOOM OUT' }, { k: 'rack', ko: '랙 포커스', en: 'RACK FOCUS' },
  { k: 'whip', ko: '휘 팬', en: 'WHIP PAN' },
];
const ASPECTS = [{ k: '16:9', v: 16 / 9 }, { k: '2.39:1', v: 2.39 }, { k: '1.85:1', v: 1.85 }, { k: '4:3', v: 4 / 3 }, { k: '9:16', v: 9 / 16 }];
const STOPS = [1.0, 1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22, 32];
const PRIMES = [8, 10, 12, 14, 16, 18, 21, 24, 28, 35, 40, 50, 65, 75, 85, 100, 135, 180, 200, 300];
const SQUEEZES = [1, 1.33, 1.5, 1.8, 2];
// cameras by brand. Each entry is one camera in one recording mode: the ACTIVE image area in mm that the mode uses (not the
// marketing class), from the makers' published specs. "Full frame" is not one size: 36.0 mm on a still camera, 36.7 on an
// ALEXA Mini LF, 40.96 on a RED VV, 38.1 on a C500 Mk II, so the same lens frames differently on each.
// ~ = the maker gives no active area for the mode, so the size of its format is used (marked 근사 in the panel).
// iso: the camera whose ISO steps it shares. Photo bodies use the whole sensor; a camera that crops for video says so in its mode.
const CAM_BRANDS = ['일반 규격', 'Apple', 'ARRI', 'Blackmagic Design', 'Canon', 'Digital Bolex', 'DJI', '필름', 'Freefly', 'Fujifilm', 'Hasselblad', 'Kinefinity',
  'Leica', 'Mamiya', 'Nikon', 'OM System · Olympus', 'Panasonic', 'Panavision', 'Pentax', 'Phantom', 'Phase One', 'RED', 'Sigma', 'Sony', 'Z CAM'];
const SENSORS = [];
// cam(brand, name prefix, line, rows): row = [id, model, mode, w, h, extra]
const cam = (b, pre, l, rows) => rows.forEach(([id, m, mode, w, h, x]) => SENSORS.push({ id, name: (pre ? pre + ' ' : '') + m, mode, w, h, b, l, ...(x || {}) }));
const FFS = '센서 전체 (풀프레임)', APS = '센서 전체 (APS-C)', M43 = '센서 전체 (포서드)', GF = '센서 전체 (중형 44×33)', MF54 = '센서 전체 (중형 54×40)';
// the picker's shelves inside a brand, in order
const camLines = b => [...new Set(SENSORS.filter(x => x.b === b).map(x => x.l))];
const camShort = x => { const p = x.b === '일반 규격' || x.b === '필름' || x.b === 'OM System · Olympus' ? '' : x.name.startsWith(x.b) ? x.b : x.name.split(' ')[0];
  return p && x.name.startsWith(p + ' ') ? x.name.slice(p.length + 1) : x.name; };
const FF_DIAG = Math.hypot(36, 24);
// lens kits: focal lengths and fastest T-stop per manufacturer line-ups; circle = nominal image circle (mm) of the format they cover
const KITS = [
  { id: 'free', name: '자유 입력 (키트 없음)' },
  { id: 'sig', name: 'ARRI Signature Prime', type: 'prime', cover: 'LF', circle: 46.3, f: [12, 15, 18, 21, 25, 29, 35, 40, 47, 58, 75, 95, 125, 150, 200, 280], T: { d: 1.8, 200: 2.5, 280: 2.8 } },
  { id: 'supreme', name: 'ZEISS Supreme Prime', type: 'prime', cover: 'FF', circle: 46.3, f: [15, 18, 21, 25, 29, 35, 40, 50, 65, 85, 100, 135, 150, 200], T: { d: 1.5, 15: 1.8, 150: 1.8, 200: 2.2 } },
  { id: 'cp3', name: 'ZEISS CP.3', type: 'prime', cover: 'FF', circle: 46.3, f: [15, 18, 21, 25, 28, 35, 50, 85, 100, 135], T: { d: 2.1, 15: 2.9, 18: 2.9, 21: 2.9 } },
  { id: 'sigma', name: 'Sigma Cine FF High Speed', type: 'prime', cover: 'FF', circle: 46.3, f: [14, 20, 24, 28, 35, 40, 50, 65, 85, 105, 135], T: { d: 1.5, 14: 2, 135: 2 } },
  { id: 'sumire', name: 'Canon Sumire Prime', type: 'prime', cover: 'FF', circle: 46.3, f: [14, 20, 24, 35, 50, 85, 135], T: { d: 1.5, 14: 3.1, 50: 1.3, 85: 1.3, 135: 2.2 } },
  { id: 'ultra', name: 'ZEISS Ultra Prime', type: 'prime', cover: 'S35', circle: 31.1, f: [8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 50, 65, 85, 100, 135, 180], T: { d: 1.9, 8: 2.8, 10: 2.1, 12: 2 } },
  { id: 's4', name: 'Cooke S4/i', type: 'prime', cover: 'S35', circle: 31.1, f: [12, 14, 16, 18, 21, 25, 27, 32, 35, 40, 50, 65, 75, 100, 135, 150, 180, 300], T: { d: 2, 300: 2.8 } },
  { id: 'master', name: 'ARRI Master Anamorphic', type: 'prime', cover: 'S35', circle: 31.1, sq: 2, f: [28, 35, 40, 50, 60, 75, 100, 135, 180], T: { d: 1.9, 180: 2.8 } },
  { id: 'cookeana', name: 'Cooke Anamorphic/i', type: 'prime', cover: 'S35', circle: 31.1, sq: 2, f: [25, 32, 40, 50, 65, 75, 100, 135, 180, 300], T: { d: 2.3, 65: 2.6, 180: 2.8, 300: 3.5 } },
  { id: 'orion', name: 'Atlas Orion Anamorphic', type: 'prime', cover: 'S35', circle: 31.1, sq: 2, f: [18, 21, 25, 28, 32, 40, 50, 65, 80, 100, 135], T: { d: 2, 135: 2.2 } },
  { id: 'optimo', name: 'Angénieux Optimo 24-290', type: 'zoom', cover: 'S35', circle: 31.1, range: [24, 290], T: { d: 2.8 } },
  { id: 'premista', name: 'Fujinon Premista 28-100', type: 'zoom', cover: 'FF', circle: 46.3, range: [28, 100], T: { d: 2.9 } },
];
// a set that was listed twice: a project saved with the second name opens with the first
const KIT_SAME = { k_laowaprobe: 'gecko', k_nikkortelephotos: 'k_nikkortelephoto' };
// distortion tendency of each kit as a multiplier on the generic curve; anamorphics carry extra barrel. Estimates, not manufacturer measurements.
const KIT_DIST = { s7: 0.9, summilux: 0.6, primo70: 0.7, xeen: 1.1, vespid: 1, gecko: 1.2, ultra12: 1.2, cn7: 1.4, zk: 1.2, eanam: 1.1, free: 1, sig: 0.6, supreme: 0.7, cp3: 0.9, sigma: 0.9, sumire: 1, ultra: 0.8, s4: 1, master: 1.3, cookeana: 1.5, orion: 1.8, optimo: 1.3, premista: 1 };
const KIT = () => KITS.find(k => k.id === state.kit) || KITS[0];
// minimum focus distance from the sensor plane. Zooms use their nominal MOD; primes follow from the line's typical maximum
// magnification m (thin lens: distance = f·(2 + m + 1/m)). Estimates per lens family, not catalogue values.
const KIT_MAG = { gm: 0.15, rfl: 0.15, art: 0.15, zs: 0.15, batis: 0.15, xf: 0.15, panchro: 0.1, vista: 0.1, pavo: 0.07, s7: 0.1, summilux: 0.1, primo70: 0.1, xeen: 0.12, vespid: 0.13, gecko: 2, free: 0.1, sig: 0.11, supreme: 0.11, cp3: 0.1, sigma: 0.1, sumire: 0.1, ultra: 0.1, s4: 0.1, master: 0.07, cookeana: 0.065, orion: 0.065, fish: 0.25 };
const KIT_MODZ = { style: 1.22, uc2156: 0.6, uc37102: 0.68, prem80: 1.5, cne30105: 0.86, cne1460: 0.43, sig1835: 0.28, sig50100: 0.95, sig2435: 0.28, gm70200: 0.4, rf2470: 0.21, art1835: 0.28, gm2470: 0.21, gm1635: 0.22, rf70200: 0.7, prem1945: 0.5, optimo: 1.22, premista: 0.8, ultra12: 1.24, cn7: 0.85, zk: 0.85, eanam: 0.6 };
// catalogue close focus (m, from the sensor / film plane) where a manufacturer or rental-house table could be read; anything not
// listed here falls back to the estimate above. Focus-ring rotation (deg, ∞ stop → close-focus stop) only where it is published.
// breath 'none': the paper by Goodsell, Blahnik & Rolland (Opt. Express 2022) notes Master Primes "showed no breathing";
// every other lens uses the whole-lens ("Simple") focusing model, which is an assumption, not a measurement of that lens.
const LENS_DATA = {
  masterp: { mod: { 12: 0.40, 14: 0.35, 16: 0.35, 18: 0.35, 21: 0.35, 25: 0.35, 27: 0.35, 32: 0.35, 35: 0.35, 40: 0.40, 50: 0.50, 65: 0.65, 75: 0.80, 100: 1.00, 135: 0.95, 150: 1.50 },
    breath: 'none', src: 'ARRI Master Prime technical data (Panavision table agrees except 100mm: 1.06m)' },
  ultra: { mod: { 8: 0.35, 12: 0.30, 14: 0.22, 16: 0.25, 20: 0.28, 24: 0.30, 28: 0.28, 32: 0.35, 40: 0.38, 50: 0.60, 65: 0.65, 85: 0.90, 100: 1.00, 135: 1.50, 180: 2.60 },
    src: 'ARRI Ultra Prime technical data (from the film plane)' },
  supreme: { mod: { 21: 0.35, 25: 0.26, 29: 0.33, 35: 0.32, 50: 0.45, 65: 0.60, 85: 0.84, 100: 1.14, 135: 1.35 }, throw: 300,
    src: 'ZEISS Supreme Prime table (21–65mm); Panavision table (85–135mm); 300° rotation from retailer listings' },
  cp3: { mod: { 18: 0.30, 25: 0.26, 35: 0.30, 50: 0.45, 85: 1.00, 100: 0.70 }, throw: 300, src: 'retailer listings of ZEISS CP.3 (from the image plane); 300° rotation' },
  sig: { mod: { 12: 0.35, 15: 0.35, 18: 0.35, 21: 0.35, 25: 0.35, 29: 0.35, 35: 0.35, 40: 0.35, 47: 0.45, 58: 0.45, 75: 0.65, 95: 0.85, 125: 1.00, 150: 1.50, 200: 1.80, 280: 2.50 },
    src: 'ARRI Signature Prime product page (given from the lens front; lens length + 44mm LPL flange added)' },
  master: { mod: { 28: 0.65, 35: 0.75, 40: 0.70, 50: 0.75, 60: 0.90, 75: 0.90, 100: 0.95, 135: 1.20, 180: 1.50 }, src: 'ARRI Master Anamorphic technical data (from the sensor plane)' },
  sigma: { mod: { 20: 0.276, 28: 0.30, 50: 0.40, 65: 0.65, 85: 0.85 }, throw: 180, src: 'Sigma Cine FF High Speed listings (from the sensor); 180° focus rotation' },
  s4: { mod: { 14: 0.23, 18: 0.23, 21: 0.23, 25: 0.23, 50: 0.51, 100: 0.91 }, src: 'Cooke S4/i rental tables (No Drama, Keslow)' },
};
// how many leaves a lens's iris has, where its maker, a dealer's sheet or a review of the line says so (docs/data-sources.md); a lens that is not here is drawn round. { n, straight: 1 } straight leaves. By focal length where only one lens of a line is known
const LENS_IRIS = { sig: { n: 11 }, supreme: { n: 16 }, cp3: { n: 14 }, sigma: { n: 9 }, sumire: { n: 11 }, cne: { n: 11 }, s4: { n: 8, straight: 1 }, premista: { n: 13 }, prem1945: { n: 13 }, prem80: { n: 13 }, gm: { f: { 50: 11 } }, rfl: { f: { 50: 10 } } };
const irisOf = (k, f) => { const q = LENS_IRIS[k.id]; return !q ? null : q.f ? (q.f[f] ? { n: q.f[f] } : null) : q; };
// state.iris: { n: leaves chosen by hand (0: round), e: how much the front of the lens cuts off towards the corners, 0 to 2 }; left out: as the lens is known
const BLADES = [0, 5, 6, 7, 8, 9, 11], irisSet = () => state.iris || {};
/* The opening at this stop. The leaves are taken as arcs that make a circle when the lens is wide open, as rounded leaves are made to: closed further, the opening is what n discs of
   that size, moved in towards the middle, have in common, and it nears a straight-sided figure by itself. Its area is that of the round opening of the same f-number, so exposure and depth of field stay.
   → { iris: [leaves, how far the discs have moved in, their radius, turn], rim: the wide-open radius }, in parts of the round opening's radius. Wide open the leaves are out of the way: round */
function irisShape(n, open, straight) { open = Math.min(1, open); const rim = 1 / open; if (!n || open > 0.985) return { iris: [0, 0, 1, 0], rim }; const R = straight ? 40 : rim, at = (a, p) => { const d = R - a, s = d * Math.sin(p); return -d * Math.cos(p) + Math.sqrt(Math.max(0, R * R - s * s)); };
  let lo = 0.4, hi = 1; for (let i = 0; i < 40; i++) { const a = (lo + hi) / 2; let A = 0; for (let j = 0; j < 32; j++) A += at(a, (j + 0.5) / 32 * Math.PI / n) ** 2 / 32; if (A < 1) lo = a; else hi = a; } return { iris: [n, R - lo, R, Math.PI / 2], rim }; }
const KIT_MODZ_SRC = {}; // where a zoom's close focus came from, when not the maker's own figure
// a lens set's maker, for the brand list: rehousers and the houses' own lines keep their own name; makers with a single set share 기타
const LENS_BRANDS_RE = [[/^(자유|피시아이)/, '일반'], [/Panavision|Panatar|Primo/, 'Panavision'], [/^ARRI/, 'ARRI'], [/ZEISS|Zeiss/, 'ZEISS'], [/Cooke/, 'Cooke'],
  [/Ancient Optics/, 'Ancient Optics'], [/Angénieux/, 'Angénieux'], [/Fuji/, 'Fujifilm · Fujinon'], [/Nikkor|NIKKOR|Nikon/, 'Nikon'], [/Leitz|Leica|Dalsa/, 'Leitz · Leica'],
  [/Hawk|Vantage/, 'Vantage · Hawk'], [/Laowa|LAOWA/, 'Laowa'], [/Todd-AO/, 'Todd-AO'], [/^LOMO|^Lomo/, 'LOMO'], [/^Super Baltar/, 'Bausch & Lomb'], [/XEEN|Samyang/, 'Samyang · XEEN'],
  [/Canon/, 'Canon'], [/Sony/, 'Sony'], [/Sigma/, 'Sigma'], [/Tokina/, 'Tokina'], [/Gecko/, 'Gecko-Cam']];
const LENS_BRAND = {};
const lensBrandOf = k => LENS_BRAND[k.id] || '기타';
// what a set is, for a DP planning the kit: facts only — coverage, build, speed and squeeze from the set's data, and what its own
// name states (macro, probe, fisheye, uncoated, rehoused)
const LENS_COVER_TXT = { S16: '슈퍼16 (16mm 필름)', S35: '슈퍼35', 'APS-C': 'APS-C', FF: '풀프레임', LF: '라지 포맷 (ALEXA LF)', VV: '비스타비전 · 라지 포맷', 65: '65mm 필름 · 대형 센서' };
const LENS_KIND = [[/Macro|Gnosis/i, '매크로'], [/Probe|Pro2be|X-Tract/i, '프로브 매크로'], [/Fisheye|피시아이/i, '어안 (등거리 투영)'], [/Telephoto|Clairmont 1000/i, '망원'],
  [/Uncoated/i, '코팅 없음 (Uncoated)'], [/Rehoused|TLS|Conversion|Converted|Zero Optik|GL Optics|Whitepoint|Cinescope/i, '스틸·빈티지 렌즈를 시네 하우징으로 개조'], [/Vintage/i, '빈티지']];
const lensInfoTxt = k => lensInfo(k).facts.join(' · ');
const DEF_THROW = 270; // used where no rotation figure was found — a typical cine value, not that lens's own
const maxT = (k, f) => !k.T ? STOPS[0] : (k.T[f] ?? k.T.d);
// how a stop is written: cine lenses in T-stops, photo lenses in f-numbers
// T-stop vs f-number: a cine lens is marked in T (the light it really passes), a photo lens in f (focal length / entrance pupil).
// The number on the ring is kept as marked (s.N); exposure always runs on T, depth of field / bokeh / diffraction on f.
// T = f / √τ, τ = the light the glass passes (a typical modern prime ≈ 87%: f/1.4 ≈ T1.5). 자유 입력 lets you pick which one you type.
const LENS_TAU = 0.87;
const stopKind = (k = KIT()) => k.id === 'free' ? (state.freeStop === 'f' ? 'f' : 'T') : k.stop === 'f' ? 'f' : 'T';
const fNum = (N, k = KIT()) => stopKind(k) === 'f' ? N : N * Math.sqrt(k.tau ?? LENS_TAU);   // geometric: depth of field, bokeh, diffraction
const tNum = (N, k = KIT()) => stopKind(k) === 'T' ? N : N / Math.sqrt(k.tau ?? LENS_TAU);   // light: exposure
const stopTxt = (N, k = KIT()) => stopKind(k) === 'f' ? `f/${N}` : `T${N}`;
// the other number, for a hint: "≈ f/1.7" under a T-stop, "≈ T2.1" under an f-number
const stopAlt = (N, k = KIT()) => { const v = stopKind(k) === 'f' ? tNum(N, k) : fNum(N, k), t = (Math.round(v * 10) / 10).toString(); return stopKind(k) === 'f' ? `T${t}` : `f/${t}`; };
const stopsFor = s => { const t = maxT(KIT(), s.f); return [t, ...STOPS.filter(x => x > t + 0.05)]; };
const isPro = () => uiMode !== 'simple';
// 간편 모드 lens choices: views by name (full-frame focal lengths)
const F_PRESETS = [[18, '초광각'], [24, '광각'], [35, '표준'], [50, '눈과 비슷'], [85, '인물'], [135, '망원']];
// Lens mount, weight (kg) and length (mm) as each maker publishes them, read from the maker's own pages / manuals on 2026-11-13.
// f: focal length → [kg, mm]; "z" = the one figure of a zoom; "all" = one figure given for the whole set. null = the maker gives none.
// len: how the maker measures length — mf: mount (flange) to the front, all: overall length as listed, cap: without caps, na: not stated.
// Kits missing here (K35, Samyang VDSLR, SIRUI Nightwalker, DZOFilm Pavo, Tokina Vista, the generic fisheye) had no readable maker figures.
const LENS_PHYS = {
  master: { m: "PL (LDS)", len: 'mf', f: { 28: [2.5, 183.0], 35: [2.6, 183.0], 40: [2.7, 183.0], 50: [2.6, 183.0], 60: [2.7, 183.0], 75: [2.6, 183.0], 100: [3.1, 210.0], 135: [3.8, 226.0], 180: [3.2, 226.0] }, src: "ARRI Master Anamorphic technical data", url: "https://www.arri.com/en/cine-lenses/arri-zeiss-fujinon-lenses/master-anamorphics/arri-master-anamorphic-technical-data" },
  sig: { m: "LPL", len: 'mf', f: { 12: [2.8, 239.0], 15: [2.8, 197.0], 18: [2.0, 178.0], 21: [1.9, 178.0], 25: [1.9, 178.0], 29: [1.8, 178.0], 35: [1.7, 178.0], 40: [1.8, 178.0], 47: [1.8, 178.0], 58: [2.0, 178.0], 75: [1.9, 178.0], 95: [1.9, 178.0], 125: [2.3, 178.0], 150: [3.25, 208.0], 200: [3.1, 218.0], 280: [4.3, 278.0] }, src: "ARRI Signature Prime technical data", url: "https://www.arri.com/en/cine-lenses/signature-lenses/signature-primes-zooms/signature-primes/technical-data-signature-prime" },
  ultra: { m: "PL", len: 'mf', f: { 8: [2.0, 130.0], 12: [2.0, 140.0], 14: [1.8, 112.0], 16: [1.2, 94.0], 20: [1.2, 91.0], 24: [1.0, 91.0], 28: [1.0, 91.0], 32: [1.1, 91.0], 40: [1.0, 91.0], 50: [1.0, 91.0], 65: [1.1, 91.0], 85: [1.2, 91.0], 100: [1.2, 91.0], 135: [1.6, 119.0], 180: [2.6, 166.0] }, src: "ARRI Ultra Prime technical data (10mm not listed)", url: "https://www.arri.com/en/cine-lenses/arri-zeiss-fujinon-lenses/legacy/ultra-prime-lenses/arri-ultra-prime-lenses-technical-data" },
  masterp: { m: "PL (LDS)", len: 'mf', f: { 12: [2.9, 197.0], 14: [2.4, 172.0], 16: [2.2, 153.0], 18: [2.2, 153.0], 21: [2.4, 153.0], 25: [2.6, 153.0], 27: [2.2, 153.0], 32: [2.3, 153.0], 35: [2.2, 153.0], 40: [2.3, 153.0], 50: [2.7, 153.0], 65: [2.6, 153.0], 75: [2.8, 153.0], 100: [2.9, 153.0], 135: [2.8, 172.0], 150: [4.0, 210.0] }, src: "ARRI Master Prime technical data", url: "https://www.arri.com/en/cine-lenses/arri-zeiss-fujinon-lenses/master-primes/master-primes/arri-master-prime-technical-data" },
  supreme: { m: "PL", len: 'mf', f: { 15: [2.24, 149.0], 18: [2.27, 163.0], 21: [1.61, 120.0], 25: [1.42, 119.0], 29: [1.61, 121.0], 35: [1.4, 119.0], 50: [1.22, 119.0], 65: [1.63, 121.0], 85: [1.42, 119.0], 100: [1.7, 119.0], 135: [2.27, 146.0], 150: [2.27, 146.0], 200: [2.87, 183.0] }, src: "ZEISS Supreme Prime technical data", url: "https://www.zeiss.com/photonics-and-optics/en/cinematography/lenses/supreme-prime-lenses.html" },
  cp3: { m: "PL (교환식: EF·F·E·MFT)", len: 'mf', f: { 15: [0.87, 83.7], 18: [0.86, 83.7], 21: [0.82, 83.7], 25: [0.82, 83.7], 28: [0.84, 83.7], 35: [0.8, 83.7], 50: [0.77, 83.7], 85: [0.88, 83.7], 100: [1.01, 126.5], 135: [1.15, 126.5] }, src: "ZEISS CP.3 technical data", url: "https://www.zeiss.com/photonics-and-optics/en/cinematography/lenses/compact-prime-cp-3-lenses.html" },
  nano: { m: "Sony E (교환식: RF·Z·L)", len: 'mf', f: { 18: [1.19, 112.0], 24: [0.87, 89.0], 35: [0.87, 89.0], 50: [0.92, 89.0], 100: [1.26, 112.0] }, src: "ZEISS Nano Prime technical data", url: "https://www.zeiss.com/photonics-and-optics/en/cinematography/lenses/nano-prime-lenses.html" },
  batis: { m: "Sony E", len: 'cap', f: { 18: [0.33, 80.0], 25: [0.335, 78.0], 40: [0.361, 93.0], 85: [0.452, 92.0], 135: [0.614, 120.0] }, src: "ZEISS Batis specs (length without caps)", url: "https://www.zeiss.com/consumer-products/int/photography/batis.html" },
  s4: { m: "PL", len: 'mf', f: { 12: [3.0, 126.0], 14: [2.2, 127.0], 16: [2.45, 127.0], 18: [1.75, 113.0], 21: [2.0, 113.0], 25: [1.6, 113.0], 27: [1.6, 113.0], 32: [1.85, 129.0], 35: [1.9, 129.0], 40: [2.0, 141.0], 50: [1.5, 125.0], 65: [1.6, 125.0], 75: [1.75, 125.0], 100: [2.0, 141.0], 135: [2.25, 184.0], 150: [3.5, 157.0], 180: [4.3, 185.0], 300: [4.7, 202.0] }, src: "Cooke S4/i specification", url: "https://cookeoptics.com/lens/s4-i/" },
  s7: { m: "PL / LPL", len: 'mf', f: { 16: [4.0, 197.0], 18: [3.5, 200.0], 21: [3.3, 189.0], 25: [3.3, 189.0], 27: [3.3, 189.0], 32: [3.4, 189.0], 40: [3.5, 189.0], 50: [3.4, 189.0], 65: [3.0, 189.0], 75: [3.0, 189.0], 100: [3.3, 189.0], 135: [3.7, 189.0], 180: [3.6, 198.0], 300: [4.4, 256.0] }, src: "Cooke S7/i FF specification", url: "https://cookeoptics.com/lens/cooke-s7-i-ff/" },
  s8: { m: "PL / LPL", len: 'mf', f: { 18: [3.4, 200.0], 21: [3.5, 195.0], 25: [2.4, 162.0], 27: [2.6, 162.0], 32: [2.4, 157.0], 40: [2.3, 157.0], 50: [2.1, 157.0], 65: [2.6, 157.0], 75: [2.4, 157.0], 100: [2.4, 157.0], 135: [3.2, 200.0] }, src: "Cooke S8/i FF specification", url: "https://cookeoptics.com/lens/s8-i-ff/" },
  panchro: { m: "PL", len: 'mf', f: { 18: [2.2, 127.0], 21: [1.9, 127.0], 25: [2.0, 125.0], 32: [1.9, 110.0], 40: [1.5, 92.0], 50: [1.4, 113.0], 65: [2.8, 197.0], 75: [1.8, 155.0], 100: [1.8, 155.0], 135: [2.1, 167.0], 152: [2.1, 167.0] }, src: "Cooke Panchro/i Classic FF specification (65mm = Macro)", url: "https://cookeoptics.com/lens/panchro-i-classic-ff/" },
  cookeana: { m: "PL", len: 'mf', f: { 25: [4.2, 203.0], 32: [3.2, 195.0], 40: [3.4, 195.0], 50: [3.6, 195.0], 65: [5.2, 258.0], 75: [3.2, 195.0], 100: [3.4, 195.0], 135: [4.2, 195.0], 180: [5.8, 296.0], 300: [9.4, 378.0] }, src: "Cooke Anamorphic/i S35 specification (65mm = Macro)", url: "https://cookeoptics.com/lens/anamorphic-i-s35/" },
  sigma: { m: "PL (EF·E 버전 있음)", len: 'mf', f: { 14: [1.4, 111.5], 20: [1.3, 110.0], 24: [1.1, 87.0], 28: [1.3, 99.7], 35: [1.1, 87.0], 40: [1.5, 123.0], 50: [1.2, 94.0], 85: [1.4, 118.9], 105: [1.7, 126.2], 135: [1.5, 106.9] }, src: "Sigma Cine FF High Speed (PL 기준)", url: "https://www.sigma-global.com/en/cine-lenses/" },
  sig1835: { m: "PL (EF·E 버전 있음)", len: 'mf', f: { "z": [1.4, 121.5] }, src: "Sigma Cine 18-35 T2 (PL)", url: "https://www.sigma-global.com/en/cine-lenses/high-speed-zoom/18_35_2/" },
  sig50100: { m: "PL (EF·E 버전 있음)", len: 'mf', f: { "z": [1.9, 167.2] }, src: "Sigma Cine 50-100 T2 (PL)", url: "https://www.sigma-global.com/en/cine-lenses/high-speed-zoom/50_100_2/" },
  sig2435: { m: "EF / E (PL 없음)", len: 'mf', f: { "z": [1.5, 122.7] }, src: "Sigma Cine 24-35 T2.2 FF (EF 기준; E는 1.6kg·148.7mm)", url: "https://www.sigma-global.com/en/cine-lenses/ff-zoom/24_35_22/" },
  art: { m: "Sony E / L", len: 'mf', f: { 14: [1.16, 151.9], 20: [0.63, 113.2], 24: [0.51, 97.5], 35: [0.745, 113.4], 50: [0.66, 111.5], 85: [0.625, 96.1], 105: [1.72, 157.5], 135: [1.42, 137.5] }, src: "Sigma Art (Sony E 기준; 35=F1.2 DG II, 105=DG HSM)", url: "https://www.sigma-global.com/en/lenses/" },
  art1835: { m: "(마운트별 수치 없음)", len: 'na', f: { "z": [0.81, 121.0] }, src: "Sigma 18-35 F1.8 DC HSM Art", url: "https://www.sigmaphoto.com/18-35mm-f1-8-dc-hsm-a-1" },
  zs: { m: "Nikon Z", len: 'mf', f: { 20: [0.505, 108.5], 24: [0.45, 96.5], 35: [1.06, 150.0], 50: [1.09, 150.0], 85: [1.16, 141.5], 135: [0.995, 139.5] }, src: "Nikon NIKKOR Z S specifications", url: "https://imaging.nikon.com/imaging/lineup/lens/z-mount/" },
  xf: { m: "Fujifilm X", len: 'mf', f: { 16: [0.375, 73.0], 23: [0.375, 77.8], 33: [0.36, 73.5], 56: [0.445, 76.0], 90: [0.54, 105.0] }, src: "Fujifilm XF specifications", url: "https://www.fujifilm-x.com/global/products/lenses/" },
  summilux: { m: "PL", len: 'na', f: { 16: [1.7, 142.0], 18: [1.6, 142.0], 21: [1.6, 142.0], 25: [1.8, 142.0], 29: [1.7, 142.0], 35: [1.6, 142.0], 40: [1.6, 142.0], 50: [1.8, 142.0], 65: [1.7, 142.0], 75: [1.6, 142.0], 100: [1.6, 142.0], 135: [3.4, 142.0] }, src: "Leitz Summilux-C specifications", url: "https://www.leitz-cine.com/product/summilux-c" },
  summicron: { m: "PL", len: 'na', f: { 15: [1.8, 118.0], 18: [1.3, 101.0], 21: [1.3, 101.0], 25: [1.5, 101.0], 29: [1.3, 101.0], 35: [1.3, 101.0], 40: [1.3, 101.0], 50: [1.5, 101.0], 75: [1.2, 101.0], 100: [1.2, 101.0], 135: [1.8, 118.0] }, src: "Leitz Summicron-C specifications", url: "https://www.leitz-cine.com/product/summicron-c" },
  xeen: { m: "PL (EF·E 버전 있음)", len: 'na', f: { 16: [0.9, 82.3], 24: [0.9, 90.5], 35: [1.1, 113.7], 50: [0.9, 90.5], 85: [1.0, 90.5] }, src: "XEEN CF specifications (PL 기준)", url: "https://xeenglobal.com/en/xeen-cf.php" },
  primo: { m: "Panavision (PV)", len: 'na', f: { 14.5: [1.7, 111.0], 17.5: [1.5, 106.0], 21: [1.8, 134.0], 27: [2.4, 157.0], 35: [2.4, 157.0], 40: [2.1, 116.0], 50: [2.7, 152.0], 75: [1.6, 129.0], 100: [1.8, 134.0] }, src: "Panavision Primo product detail (10·150mm 수치 판독 불가)", url: "https://www.panavision.com/camera-and-optics/optics/product-detail/sl-primo" },
  primo70: { m: "Panavision 70", len: 'na', f: { 24: [1.3, 119.0], 27: [2.4, 185.0], 35: [2.1, 172.0], 40: [2.1, 172.0], 50: [2.3, 180.0], 65: [2.3, 172.0], 80: [2.2, 172.0], 100: [2.3, 172.0], 125: [2.2, 180.0], 150: [2.6, 180.0], 200: [2.5, 200.0], 250: [3.1, 215.0] }, src: "Panavision Primo 70 product detail", url: "https://www.panavision.com/camera-and-optics/optics/product-detail/4p-primo-70" },
  s5: { m: "PL", len: 'mf', f: { 18: [3.03, 171.0], 25: [2.89, 171.0], 32: [2.7, 177.0], 40: [2.7, 177.0], 50: [3.2, 177.0], 65: [3.0, 177.0], 75: [2.9, 177.0], 100: [2.8, 177.0], 135: [5.1, 219.0] }, src: "Cooke 5/i specification", url: "https://cookeoptics.com/lens/5-i/" },
  nanomorph: { m: "PL / EF (교환식)", len: 'na', f: { "all": [0.32, 90.0] }, src: "Laowa Nanomorph 1.5x S35 (세트 공통 수치, 렌즈별 표기 없음)", url: "https://laowacine.com/product/laowa-1-5x-nanomorph-27mm-t2-8-35mm-t2-4-50mm-t2-4-pl-ef/" },
  gecko: { m: "PL·EF·RF·FE·Z (시네)", len: 'na', f: { 24: [0.474, 408.0] }, src: "Laowa 24mm f/14 2X Macro Probe (치수 38×408mm)", url: "https://www.venuslens.net/product/laowa-24mm-f-14-2x-macro-probe/" },
  optimo: { m: "PL (EF·PV 마운트 별매)", len: 'na', f: { "z": [11.0, 440.0] }, src: "Angénieux Optimo 24-290 (legacy)", url: "https://www.angenieux.com/lenses/legacy-series/optimo-long-lens-zoom-24-290/" },
  style: { m: "PL (EF·PV 마운트 별매)", len: 'na', f: { "z": [7.3, 377.4] }, src: "Angénieux Optimo Style 25-250 (legacy)", url: "https://www.angenieux.com/lenses/legacy-series/long-lens-zoom-optimo-style-25-250/" },
  ultra12: { m: "PL (LPL 호환)", len: 'na', f: { "z": [12.75, 523.0] }, src: "Angénieux Optimo Ultra 12x 36-435 (FF/VV 구성)", url: "https://www.angenieux.com/lenses/optimo-ultra-12x/" },
  eanam: { m: "PL (RF·EF·E 교환 가능)", len: 'na', f: { "z": [2.1, 226.0] }, src: "Angénieux Type EZ-1 30-90 (S35 구성)", url: "https://www.angenieux.com/lenses/type-ez-series/" },
  uc2156: { m: "PL", len: 'mf', f: { "z": [2.6, 247.0] }, src: "Angénieux Optimo Ultra Compact 21-56", url: "https://www.angenieux.com/lenses/optimo-ultra-compact/" },
  uc37102: { m: "PL", len: 'mf', f: { "z": [2.5, 235.0] }, src: "Angénieux Optimo Ultra Compact 37-102", url: "https://www.angenieux.com/lenses/optimo-ultra-compact/" },
  sumire: { m: "PL (EF로 교환 가능, 서비스센터)", len: 'na', f: { 14: [1.2, 86.0], 20: [1.2, 93.5], 24: [1.2, 93.5], 35: [1.1, 93.5], 50: [1.1, 93.5], 85: [1.3, 93.5], 135: [1.4, 107.6] }, src: "Canon CN-E…FP X (Sumire Prime) operation manual specifications", url: "https://global.canon/ja/c-museum/wp-content/uploads/2020/07/cesl480_en.pdf" },
  cne: { m: "Canon EF", len: 'na', f: { 14: [1.2, 94.0], 20: [1.2, 101.5], 24: [1.2, 101.5], 35: [1.1, 101.5], 50: [1.1, 101.5], 85: [1.3, 101.5], 135: [1.4, 115.6] }, src: "Canon CN-E…L F operation manual specifications", url: "https://global.canon/ja/c-museum/wp-content/uploads/2020/07/cesl480_en.pdf" },
  cne30105: { m: "EF (S) / PL (SP)", len: 'na', f: { "z": [2.2, 210.0] }, src: "Canon CN-E30-105mm T2.8 L SP (PL; EF판 218mm)", url: "https://global.canon/en/c-museum/product/cesl444.html" },
  cne1460: { m: "EF (S) / PL (SP)", len: 'all', f: { "z": [4.5, 318.0] }, src: "Canon CN-E14.5-60mm T2.6 L SP (PL; EF판 326mm)", url: "https://global.canon/en/c-museum/product/cesl439.html" },
  cn7: { m: "EF (E1) / PL (P1)", len: 'all', f: { "z": [2.9, 254.9] }, src: "Canon CN7x17 KAS S/P1 (PL; EF판 262.9mm)", url: "https://global.canon/en/c-museum/product/cesl449.html" },
  rfl: { m: "Canon RF", len: 'all', f: { 24: [0.515, 99.3], 35: [0.555, 99.3], 50: [0.95, 108.0], 85: [1.195, 117.3], 100: [0.685, 148.0], 135: [0.935, 130.3] }, src: "Canon Camera Museum (RF24·35 = F1.4 L VCM, 100 = F2.8 L Macro)", url: "https://global.canon/en/c-museum/lens.html?s=rf" },
  rf70200: { m: "Canon RF", len: 'all', f: { "z": [1.07, 146.0] }, src: "Canon RF70-200mm F2.8 L IS USM (Camera Museum)", url: "https://global.canon/en/c-museum/product/rf486.html" },
  rf2470: { m: "Canon RF", len: 'all', f: { "z": [0.9, 125.7] }, src: "Canon RF24-70mm F2.8 L IS USM (Camera Museum)", url: "https://global.canon/en/c-museum/product/rf485.html" },
  gm: { m: "Sony E", len: 'all', f: { 14: [0.46, 99.8], 20: [0.373, 84.7], 24: [0.445, 92.4], 35: [0.524, 96.0], 50: [0.778, 108.0], 85: [0.642, 107.3], 135: [0.95, 127.0] }, src: "Sony specifications (14 F1.8 GM, 20 F1.8 G, 24 F1.4 GM, 35 F1.4 GM, 50 F1.2 GM, 85 F1.4 GM II, 135 F1.8 GM)", url: "https://www.sony-asia.com/electronics/support/lenses-e-mount-lenses/" },
  gm2470: { m: "Sony E", len: 'all', f: { "z": [0.695, 119.9] }, src: "Sony FE 24-70mm F2.8 GM II specifications", url: "https://www.sony-asia.com/electronics/support/lenses-e-mount-lenses/sel2470gm2/specifications" },
  gm1635: { m: "Sony E", len: 'all', f: { "z": [0.547, 111.5] }, src: "Sony FE 16-35mm F2.8 GM II specifications", url: "https://www.sony-asia.com/electronics/support/lenses-e-mount-lenses/sel1635gm2/specifications" },
  gm70200: { m: "Sony E", len: 'all', f: { "z": [1.045, 200.0] }, src: "Sony FE 70-200mm F2.8 GM OSS II specifications", url: "https://www.sony-asia.com/electronics/support/lenses-e-mount-lenses/sel70200gm2/specifications" },
  premista: { m: "PL", len: 'all', f: { "z": [3.8, 255.0] }, src: "Fujinon Premista 28-100mm T2.9", url: "https://www.fujifilm.com/us/en/business/cine-and-broadcast/cine-lens/premista" },
  prem1945: { m: "PL", len: 'all', f: { "z": [3.3, 228.0] }, src: "Fujinon Premista 19-45mm T2.9", url: "https://www.fujifilm.com/us/en/business/cine-and-broadcast/cine-lens/premista" },
  prem80: { m: "PL", len: 'all', f: { "z": [3.8, 255.0] }, src: "Fujinon Premista 80-250mm T2.9-3.5", url: "https://www.fujifilm.com/us/en/business/cine-and-broadcast/cine-lens/premista" },
  zk: { m: "PL", len: 'all', f: { "z": [2.3, 226.0] }, src: "Fujinon ZK 19-90mm (서보 유닛 제외; 포함 시 2.8kg)", url: "https://www.fujifilm.com/us/en/business/cine-and-broadcast/cine-lens/zk" },
  orion: { m: "PL (EF 어댑터 가능)", len: 'na', f: { 25: [2.8, 187.0], 32: [2.1, 189.0], 40: [2.4, 178.0], 50: [2.3, 184.0], 65: [2.3, 212.0], 80: [2.7, 250.0], 100: [3.0, 305.0] }, src: "Atlas Orion Series anamorphic", url: "https://atlaslensco.com/products/orion-series-anamorphic-lenses" },
  vespid: { m: "PL / EF (교환식)", len: 'na', f: { 12: [0.725, null], 16: [0.93, null], 21: [0.88, null], 25: [1.021, null], 35: [0.962, null], 40: [0.905, null], 50: [0.857, null], 75: [0.887, null], 90: [0.839, null], 100: [0.945, null], 125: [0.981, null] }, src: "DZOFilm Vespid (길이는 렌즈별 대응이 불분명해 비움)", url: "https://www.dzofilm.com/lens/prime/vespid-prime" },
};
const mkId = () => 's' + Date.now().toString(36) + (uid++);
const SENSOR = () => state.sensor || SENSORS[0];
const aspectV = () => aspOverride || (ASPECTS.find(a => a.k === state.aspect) || ASPECTS[0]).v;
const cur = () => state.shots[state.sel];
// typical corner distortion of spherical cine primes by full-frame-equivalent focal length (a tendency, not a specific lens)
const DIST_TABLE = [[10, -0.08], [14, -0.06], [18, -0.035], [24, -0.02], [35, -0.01], [50, -0.003], [85, 0.003], [135, 0.006], [300, 0.008]];
const ARCMIN = 180 * 60 / Math.PI; // arcmin per radian
const FOPT = {
  // thin lens: image distance v for an object at u (both mm, measured from the lens); u ≤ f has no real image → Infinity
  imageDistMm(fMm, uMm) { if (!(fMm > 0) || !(uMm > 0)) return NaN; if (!isFinite(uMm)) return fMm; return uMm > fMm ? fMm * uMm / (uMm - fMm) : Infinity; },
  // magnification m = −v/u (negative: the real image is inverted)
  magnification(fMm, uMm) { const v = FOPT.imageDistMm(fMm, uMm); return isFinite(v) && isFinite(uMm) ? -v / uMm : isFinite(uMm) ? -Infinity : 0; },
  // entrance-pupil diameter from the f-number (geometric N, not a T-stop)
  apertureMm(fMm, N) { return fMm > 0 && N > 0 ? fMm / N : NaN; },
  // blur-circle diameter on the sensor for an object at objMm while focused at focusMm (Herrmann et al. eq. 4)
  cocMm(fMm, N, focusMm, objMm) {
    if (!(fMm > 0 && N > 0 && focusMm > fMm && objMm > 0)) return NaN;
    const L = fMm / N, g = focusMm, inv = x => isFinite(x) ? 1 / x : 0;
    return Math.max(0, L * fMm / (1 - fMm / g) * Math.abs(inv(g) - inv(objMm)));
  },
  hyperfocalMm(fMm, N, cMm) { return fMm > 0 && N > 0 && cMm > 0 ? fMm * fMm / (N * cMm) + fMm : NaN; },
  // near / far limits of acceptable sharpness around focus sMm; far is Infinity at or past the hyperfocal distance
  dofMm(fMm, N, cMm, sMm) {
    const H = FOPT.hyperfocalMm(fMm, N, cMm); if (!isFinite(H) || !(sMm > fMm)) return { near: NaN, far: NaN, total: NaN, H };
    const near = sMm * (H - fMm) / (H + sMm - 2 * fMm), far = sMm >= H - 1e-9 ? Infinity : sMm * (H - fMm) / (H - sMm);
    return { near, far, total: far - near, H };
  },
  // diffraction: Airy-disk diameter to the first zero, ideal circular aperture, one wavelength (separate from defocus)
  airyMm(N, lambdaNm = 550) { return N > 0 ? 2.44 * lambdaNm * 1e-6 * N : NaN; },
  fovDeg(sensorMm, fMm) { return sensorMm > 0 && fMm > 0 ? 2 * Math.atan(sensorMm / (2 * fMm)) / DEG : NaN; },
  // blur in pixels needs the photosite pitch: sensor width / horizontal resolution; without them there is no pixel figure
  cocPx(cocMm, sensorWmm, resPx) { return sensorWmm > 0 && resPx > 0 ? cocMm / (sensorWmm / resPx) : NaN; },
  // the blur as the audience sees it: its share of the frame width, times the screen's width over the viewing distance → arcmin
  blurArcmin(cocMm, frameWmm, screenWm, viewM) { return frameWmm > 0 && viewM > 0 ? cocMm / frameWmm * (screenWm / viewM) * ARCMIN : NaN; },
  // and back: the blur circle that reaches `arcmin` on that screen — used as the acceptable circle of confusion for a viewing
  cocForArcmin(arcmin, frameWmm, screenWm, viewM) { return arcmin / ARCMIN * (viewM / screenWm) * frameWmm; },
  // breathing B (eq. 1) with the sensor fixed: a lens focused by moving it whole sees θ through v, so tanθ ∝ 1/v and B = f/v − 1 = −f/u
  breathing(fMm, uMm, kind = 'unit') { if (kind === 'none' || !isFinite(uMm)) return 0; const v = FOPT.imageDistMm(fMm, uMm); return isFinite(v) ? fMm / v - 1 : -1; },
};
const DIOPT = {
  of: uM => uM > 0 && isFinite(uM) ? 1 / uM : 0,
  slope: uM => uM > 0 && isFinite(uM) ? -1 / (uM * uM) : 0,          // dD/du at u
  step: (uM, duM) => DIOPT.of(uM) - DIOPT.of(uM + duM),              // |ΔD| for moving focus from u to u + du (exact, not the slope)
};
// focus-by-wire: the ring is an encoder, the camera moves focus by an amount that may depend on how fast the ring turns.
// No lens maker publishes that response, so this curve is a stand-in: slow turns fine, fast turns coarse (gain ∝ speed^p, clamped).
const FBW_MODEL = { vRef: 180, p: 1, gMin: 0.2, gMax: 4, virtual: true };
const FOCUS_IN = {
  // new ring position after the operator turned the ring by dDeg over dtS seconds
  move(prof, t, dDeg, dtS) { const thr = prof.curve.throw;
    if (prof.input !== 'fbw' || prof.fbw.linear) return clamp(t + dDeg, 0, thr); // mechanical: the angle alone decides the focus
    const v = Math.abs(dDeg) / Math.max(dtS, 1 / 240), g = clamp(Math.pow(v / prof.fbw.vRef, prof.fbw.p), prof.fbw.gMin, prof.fbw.gMax);
    return clamp(t + dDeg * g, 0, thr); },
};
// mechanical sensitivity at a focus distance: metres of focus travel per degree of ring (and its dioptre equivalent)
const ringSens = (prof, uM) => { const t = RING.angle(prof, uM), t0 = Math.max(0, Math.min(t - 0.5, prof.throw - 1)), t1 = t0 + 1, a = RING.dist(prof, t0), b = RING.dist(prof, t1); // one degree, kept inside the stops
  return { mPerDeg: isFinite(a) && isFinite(b) ? Math.abs(a - b) : Infinity, dPerDeg: Math.abs(DIOPT.of(b) - DIOPT.of(a)) }; };
// ring angle ↔ focus distance through a lens's profile. Angles are the inside ring position (0 = far stop).
const RING = {
  ext(fMm, uMm) { return isFinite(uMm) ? fMm * fMm / Math.max(1e-6, uMm - fMm) : 0; },
  angle(prof, uM) { const c = prof.curve; return c.tOf(clamp(DIOPT.of(Math.max(uM, 1e-6)), c.Dmin, c.Dmax)); },
  dist(prof, deg) { const D = prof.curve.DOf(deg); return D <= 1e-9 ? Infinity : 1 / D; },
};
const saveLensCal = () => { try { localStorage.setItem('previo.lenscal', JSON.stringify(LENS_CAL, (k, v) => v === Infinity ? 'inf' : v)); } catch (e) {} };
const calPoints = key => (LENS_CAL[key] || null) && LENS_CAL[key].map(([u, a]) => [u === 'inf' ? Infinity : +u, +a]);
// one lens's focus profile: everything the ring needs, and where each part came from
const _profCache = new Map();
const FC_LUX = 10.763910417; // lux per foot-candle: 1 fc = 1 lm/ft², 1 ft² = 0.09290304 m²
const METER_C = 250;          // incident-meter calibration constant (flat receptor; ISO 2720 allows about 240–400)
const ENG = {
  // inverse-square law: E2 = E1 · (d1/d2)², scaled by the output ratio (1 = the output E1 was measured at)
  luxAt(E1, d1M, d2M, out = 1) { return E1 >= 0 && d1M > 0 && d2M > 0 && out >= 0 ? E1 * out * (d1M / d2M) ** 2 : NaN; },
  // output ratio needed at d2 to give Ewant (> 1: the light can't, at that distance)
  outFor(E1, d1M, d2M, Ewant) { const e = ENG.luxAt(E1, d1M, d2M); return e > 0 ? Ewant / e : NaN; },
  fcOfLux: lx => lx / FC_LUX, luxOfFc: fc => fc * FC_LUX,
  // exposure difference in stops between two illuminances (positive = brighter)
  stops(E1, E2) { return E1 > 0 && E2 > 0 ? Math.log2(E2 / E1) : NaN; },
  // point source: E = I · cos θ / r²  (I candela on the ray, θ between ray and surface normal, r metres)
  luxFromCd(Icd, rM, thDeg = 0) { return Icd >= 0 && rM > 0 ? Icd * Math.max(0, Math.cos(thDeg * DEG)) / (rM * rM) : NaN; },
  cdFromLux(E, rM) { return E >= 0 && rM > 0 ? E * rM * rM : NaN; },
  // several lights on one surface: illuminance adds, E = E1 + E2 + … ; each part's share of the total
  sum(list) { const total = list.reduce((m, x) => m + (x > 0 ? x : 0), 0); return { total, share: list.map(x => total > 0 ? Math.max(0, x) / total : 0) }; },
  // the app's beam model: flux spread over a cone of the beam angle with a soft edge (used by the 3D lighting too)
  srOfCone(beamDeg) { if (beamDeg >= 360) return 4 * Math.PI;
    const a = clamp(beamDeg, 5, 170) / 2 * DEG, fld = Math.min(a * 1.35, Math.PI * 0.95); return 2 * Math.PI * (1 - Math.cos((a + fld) / 2)); },
  cdOfCone: (lm, beamDeg) => lm >= 0 ? lm / ENG.srOfCone(beamDeg) : NaN,
  shutterS: (deg, fps) => deg > 0 && fps > 0 ? deg / 360 / fps : NaN,
  // light reaching the sensor ∝ t·ISO·2^-ND / N²; stops from setting a to b (positive = brighter picture)
  expoStops(a, b) { const v = x => x.t * x.iso * Math.pow(2, -(x.nd || 0)) / (x.N * x.N); return Math.log2(v(b) / v(a)); },
  // incident meter: N² = E·t·S / C
  fFromLux(E, tS, iso, C = METER_C) { return E > 0 && tS > 0 && iso > 0 ? Math.sqrt(E * tS * iso / C) : NaN; },
  luxForF(N, tS, iso, C = METER_C) { return N > 0 && tS > 0 && iso > 0 ? C * N * N / (tS * iso) : NaN; },
  // sensors
  diagMm: (w, h) => Math.hypot(w, h),
  crop: (w, h) => Math.hypot(36, 24) / Math.hypot(w, h),
  fov(wMm, hMm, fMm) { return { h: FOPT.fovDeg(wMm, fMm), v: FOPT.fovDeg(hMm, fMm), d: FOPT.fovDeg(Math.hypot(wMm, hMm), fMm) }; },
  // focal length on sensor B that gives the same angle as fA on sensor A across the chosen dimension
  sameView: (fA, sizeA, sizeB) => fA * sizeB / sizeA,
  // the area a delivery aspect uses inside a recording area (no squeeze)
  extract(wMm, hMm, asp) { return asp >= wMm / hMm ? { w: wMm, h: wMm / asp } : { w: hMm * asp, h: hMm }; },
  pitchUm: (wMm, px) => wMm > 0 && px > 0 ? wMm / px * 1000 : NaN,
  // framing (thin lens, distance from the lens): object field = sensor size · (u − f) / f
  fieldM(sMm, fMm, uM) { const u = uM * 1000; return sMm > 0 && fMm > 0 && u > fMm ? sMm * (u - fMm) / fMm / 1000 : NaN; },
  focalFor(sMm, fieldM, uM) { const F = fieldM * 1000, u = uM * 1000; return sMm > 0 && F > 0 && u > 0 ? sMm * u / (F + sMm) : NaN; },
  distFor(sMm, fMm, fieldM) { const F = fieldM * 1000; return sMm > 0 && fMm > 0 && F > 0 ? fMm * (F + sMm) / sMm / 1000 : NaN; },
  // diffraction: f-number where the Airy disk (first zero, 2.44·λ·N) spans k photosites — a rule of thumb for when it starts to show
  diffN(pitchUm, k = 2, lambdaNm = 550) { return pitchUm > 0 ? k * pitchUm / (2.44 * lambdaNm / 1000) : NaN; },
};
// recording resolution (photosites across × down) of the modes in SENSORS, from the makers' published specs. Missing = not entered,
// so no pixel pitch is shown for that camera (rather than a guess).
const SENSOR_RES = { alexalf: [4448, 3096], alexa35: [4608, 3164], alexamini: [3424, 2202], alexa65: [6560, 3100], venice2: [8640, 5760], vraptor: [8192, 4320],
  vraps35: [8192, 4320], komodo: [6144, 3240], bm6k: [6144, 3456], bm4k: [4096, 2160], ursa12k: [12288, 6480], ursacine: [12288, 8040], bmcc6k: [6048, 4032],
  c500: [5952, 3140], s1h: [5952, 3968], alexa35uhd: [4096, 2304], alexalfuhd: [3840, 2160], alexamini43: [2880, 2160] };
/* ---------- vectors & cameras ---------- */
const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
const cross = (a, b) => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x });
const add = (a, b, k = 1) => ({ x: a.x + b.x * k, y: a.y + b.y * k, z: a.z + b.z * k });
const sub3 = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const UP = { x: 0, y: 1, z: 0 };
const shotBasis = s => basis({ x: s.cam.x, y: s.cam.y, z: s.cam.z }, s.cam.pan, s.cam.tilt, s.cam.roll);
const subjOf = (s, k) => k !== 'A' && s[k] && s[k].on ? s[k] : s.A;
const ANG_PHI = { EYE: [0], HIGH: [30, 42, 55, 20], LOW: [-20, -12, -30], BIRD: [82, 75], WORM: [-58, -70, -45] }, SIZE_AIM = { EWS: .5, WS: .5, FS: .55, MLS: .72, MS: .82, MCU: .9, CU: .95, ECU: .99 },
  AIR = { FS: .08, MLS: .08, MS: .08, MCU: .08, CU: .05 }; // the air a size leaves over the head, as a share of the picture's height
const SHOT_ANGLES = [['EYE', '아이 레벨'], ['HIGH', '하이'], ['LOW', '로우'], ['BIRD', '버즈아이'], ['WORM', '웜즈아이']];
/* ---------- colour names for prompts: an albedo (linear) shown as the UI swatch shows it (×1.25, sRGB), nearest named colour in Lab ---------- */
const COLOR_NAMES = [['#1f2a44', 'navy', '네이비'], ['#2b4c7e', 'dark blue', '진청색'], ['#4f7cac', 'steel blue', '스틸 블루'], ['#8db4e2', 'light blue', '하늘색'],
  ['#2a7f7f', 'teal', '청록색'], ['#2e5e3e', 'forest green', '짙은 초록'], ['#6b6b2f', 'olive', '올리브색'], ['#9caf88', 'sage green', '세이지 그린'], ['#a8dcc0', 'mint', '민트색'],
  ['#9b3a2e', 'brick red', '벽돌색'], ['#6d1f2a', 'burgundy', '버건디'], ['#c0392b', 'red', '빨간색'], ['#f08070', 'coral', '코랄색'], ['#f4a6b8', 'pink', '분홍색'],
  ['#c9a227', 'mustard yellow', '머스터드색'], ['#f1d54a', 'yellow', '노란색'], ['#e67e22', 'orange', '주황색'], ['#6f4e37', 'brown', '갈색'], ['#c19a6b', 'camel', '카멜색'],
  ['#e3d5b8', 'beige', '베이지'], ['#f2ead3', 'cream', '크림색'], ['#f5f5f2', 'white', '흰색'], ['#c8c8c8', 'light grey', '연회색'], ['#808080', 'grey', '회색'],
  ['#3a3a3c', 'charcoal', '차콜'], ['#141414', 'black', '검정'], ['#3b2a20', 'dark brown', '짙은 갈색'], ['#6e3b6e', 'plum', '자두색'], ['#b9a7d9', 'lavender', '라벤더'], ['#6c3fa0', 'purple', '보라색']];
const srgb8 = v => { v = Math.max(0, Math.min(1, v)); return 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055); };
// the two people of the 180° line: the saved pair, or where one of them is not in the reference shot the two who are
const axisOf = () => { const ax = state.axis || {}, S = state.shots || [], m = S.find(x => x.id === ax.master) || S[0], on = k => k === 'A' || !!(m[k] && m[k].on); let a = ax.a || 'A', b = ax.b || 'B'; if (m && m.A && !(on(a) && on(b))) { const P = pairOf(m); if (P) [a, b] = P; } return { a, b, master: ax.master, show: ax.show !== false }; };
/* ---------- setups: shots whose cameras look within 45° of each other (vs the group's first shot) share a setup and its lighting ---------- */
const SETUP_DEG = 45;
const AX = { x: '#E5484D', y: '#2FA36B', z: '#3E7BFA', pan: '#E8A317', tilt: '#13A8B8', roll: '#A65FE0' };
/* ---------- mannequin ---------- */
const J = {
  n0: [0, 1.40, 0], n1: [0, 1.54, 0], hd: [0, 1.635, 0], shL: [-0.2, 1.42, 0], shR: [0.2, 1.42, 0], ch: [0, 1.30, 0], pv: [0, 1.0, 0],
  elL: [-0.25, 1.13, -0.01], elR: [0.25, 1.13, -0.01], haL: [-0.27, 0.86, 0.05], haR: [0.27, 0.86, 0.05],
  hiL: [-0.11, 0.94, 0], hiR: [0.11, 0.94, 0], knL: [-0.115, 0.51, 0.03], knR: [0.115, 0.51, 0.03],
  anL: [-0.12, 0.09, 0], anR: [0.12, 0.09, 0], toL: [-0.13, 0.04, 0.17], toR: [0.13, 0.04, 0.17],
};
const SEGS = [['n0', 'n1', .10], ['ch', 'pv', .27], ['hiL', 'hiR', .17], ['shL', 'elL', .095], ['elL', 'haL', .08], ['shR', 'elR', .095], ['elR', 'haR', .08],
  ['hiL', 'knL', .15], ['knL', 'anL', .11], ['hiR', 'knR', .15], ['knR', 'anR', .11], ['anL', 'toL', .08], ['anR', 'toR', .08]];
const HEAD_R = 0.115;
const J0H = J;
/* ---------- poses: limb angles in degrees (thigh/upper arm forward of straight down, knee/elbow bend), torso lean ---------- */
// legs: [thigh, knee] per side; arms: [upper arm, elbow, outward]; lean tips the upper body forward about the pelvis. Those who sit: hip = height of the hip joints,
// foot = the floor their feet reach for (in a car), cross = legs folded across each other, heel = sitting on the heels,
// hands = where the hands lie: on the knees, on the thighs, on the steering wheel
const POSES = {
  stand: { name: '서기' }, sit: { name: '앉기' },
  floor: { name: '바닥 앉기', legs: { L: [84, 150, 44], R: [84, 150, 44] }, arms: { L: [38, 34, 16], R: [38, 34, 16] }, lean: 5, hip: 0.13, cross: true, hands: 'knees' },
  kneel: { name: '무릎 꿇기', legs: { L: [72, 164], R: [72, 164] }, arms: { L: [16, 52, 2], R: [16, 52, 2] }, lean: 0, hip: 0.215, heel: true, hands: 'lap' },
  walk: { name: '걷기', legs: { L: [22, 6], R: [-16, 18] }, arms: { L: [-18, 12, 4], R: [20, 16, 4] }, lean: 3 },
  run: { name: '뛰기', legs: { L: [48, 55], R: [-28, 95] }, arms: { L: [-40, 95, 6], R: [45, 95, 6] }, lean: 12 },
  squat: { name: '쪼그려', legs: { L: [100, 128], R: [96, 124] }, arms: { L: [55, 25, 10], R: [55, 25, 10] }, lean: 32 },
  wave: { name: '손 들기', legs: { L: [0, 0], R: [0, 0] }, arms: { L: [4, 8, 4], R: [165, 25, 22] }, lean: 0 },
  point: { name: '가리키기', legs: { L: [4, 2], R: [-4, 2] }, arms: { L: [4, 8, 4], R: [82, 0, 8] }, lean: 0 },
  phone: { name: '전화', legs: { L: [0, 0], R: [0, 0] }, arms: { L: [4, 8, 4], R: [44, 132, 16] }, lean: 0 },
  bow: { name: '인사', legs: { L: [0, 0], R: [0, 0] }, arms: { L: [-6, 4, 3], R: [-6, 4, 3] }, lean: 36 },
  drive: { name: '운전', legs: { L: [97, 40], R: [99, 40] }, arms: { L: [66, 22, 1], R: [66, 22, 1] }, lean: -13, hip: 0.525, foot: 0.275, car: true, hands: 'wheel' },
  ride: { name: '차에 앉기', legs: { L: [97, 40], R: [97, 40] }, arms: { L: [24, 52, 3], R: [24, 52, 3] }, lean: -15, hip: 0.525, foot: 0.275, car: true, hands: 'lap' },
  lie: { name: '눕기' },
};
const LIE_Z = 0.9; // a lying figure: on its back, feet toward where it faces, head about 0.8 m behind its spot
// fine posing on top of a pose, kept per person per shot (optional), in degrees: rig = { hy, hp, hr: head turn / nod / tilt,
// tw, lb, sb: upper body turn / bend forward / lean sideways, aL, aR: [raise, bend, out] for one arm, lL, lR: [lift forward,
// knee bend, out] for one leg (table side) }. Limbs and the upper body move the joint table, so every figure and the framing
// maths follow; the head's own turn is applied to the head by whoever draws the figure.
const RIG_ARM0 = { sit: [30, 55, 6] };
const rigArm0 = (pose, sd) => (POSES[pose] && POSES[pose].arms ? POSES[pose].arms[sd] : RIG_ARM0[pose] || [4, 8, 4]).slice();
const rigLeg0 = (pose, sd) => POSES[pose] && POSES[pose].legs ? [...POSES[pose].legs[sd], 0] : pose === 'sit' ? [90, 90, 0] : [0, 0, 0];
const RIG_KEYS = ['hy', 'hp', 'hr', 'tw', 'lb', 'sb', 'aL', 'aR', 'lL', 'lR'];
const rigOf = sb => { const r = sb && sb.rig; return r && RIG_KEYS.some(k => r[k]) ? r : null; };
// a limb's direction t° forward of straight down, in the plane turned `out`° away from the body (sx: −1 on the table's left side)
const limbDir = (t, out, sx) => { const r = t * DEG, o = out * DEG; return [sx * Math.cos(r) * Math.sin(o), -Math.cos(r) * Math.cos(o), Math.sin(r)]; };
const RIG_UP = ['n0', 'n1', 'hd', 'shL', 'shR', 'ch', 'elL', 'elR', 'haL', 'haR'];
const rotAbout = (p, o, ax, c, s) => { const x = p[0] - o[0], y = p[1] - o[1], z = p[2] - o[2];
  return ax === 'y' ? [o[0] + x * c + z * s, p[1], o[2] - x * s + z * c] : ax === 'x' ? [p[0], o[1] + y * c - z * s, o[2] + y * s + z * c] : [o[0] + x * c + y * s, o[1] - x * s + y * c, p[2]]; };
/* ---------- cast: who A, B, C … are (shared by every shot) and the body each one gets ---------- */
// heights are typical Korean averages by age group (man, woman); a child's head is large for its body, a senior stoops a little
const CAST0 = { A: { who: 'f', age: 'adult' }, B: { who: 'm', age: 'adult' }, C: { who: 'm', age: 'adult' } }; // everyone starts as a person; 종류 turns any of them into a dog
const HUMAN_H = { child: [1.22, 1.2], teen: [1.7, 1.6], adult: [1.75, 1.62], mid: [1.75, 1.62], senior: [1.68, 1.55] };
const AGES = { child: '아이', teen: '청소년', adult: '성인', mid: '중년', senior: '노인' }, WHO = { m: '남성', f: '여성', dog: '강아지' }, DOG_SIZES = { s: '소형견', m: '중형견', l: '대형견' };
const FURS = [[0.55, 0.35, 0.15], [0.86, 0.8, 0.7], [0.05, 0.045, 0.045], [0.3, 0.18, 0.1]], FUR_NAMES = ['골든', '크림', '블랙', '초코'];
// body types the mannequin is drawn in (shoulder and hip widths)
const BUILDS = { slim: '마른', normal: '보통', fit: '탄탄한', muscle: '근육질', big: '큰' };
const DOG_SC = { s: 0.55, m: 0.85, l: 1.15 };
const DOG_J = { ch: [0, 0.43, 0.2], hp: [0, 0.41, -0.22], nk: [0, 0.56, 0.31], hd: [0, 0.62, 0.38], sn: [0, 0.57, 0.5], flL: [-0.08, 0.36, 0.21], flR: [0.08, 0.36, 0.21], fpL: [-0.08, 0.03, 0.23], fpR: [0.08, 0.03, 0.23],
  blL: [-0.08, 0.36, -0.22], blR: [0.08, 0.36, -0.22], bkL: [-0.08, 0.2, -0.28], bkR: [0.08, 0.2, -0.28], bpL: [-0.08, 0.03, -0.24], bpR: [0.08, 0.03, -0.24], t0: [0, 0.45, -0.27], t1: [0, 0.6, -0.42] };
const DOG_SIT = { hp: [0, 0.18, -0.16], blL: [-0.09, 0.2, -0.16], blR: [0.09, 0.2, -0.16], bkL: [-0.09, 0.12, -0.02], bkR: [0.09, 0.12, -0.02], bpL: [-0.09, 0.03, 0.04], bpR: [0.09, 0.03, 0.04],
  ch: [0, 0.48, 0.12], nk: [0, 0.62, 0.2], hd: [0, 0.7, 0.27], sn: [0, 0.66, 0.39], flL: [-0.07, 0.4, 0.15], flR: [0.07, 0.4, 0.15], fpL: [-0.07, 0.03, 0.2], fpR: [0.07, 0.03, 0.2], t0: [0, 0.2, -0.22], t1: [0, 0.05, -0.42] };
const DOG_SEGS = [['ch', 'hp', 0.2], ['ch', 'nk', 0.12], ['nk', 'hd', 0.1], ['hd', 'sn', 0.08], ['flL', 'fpL', 0.06], ['flR', 'fpR', 0.06], ['blL', 'bkL', 0.07], ['bkL', 'bpL', 0.055], ['blR', 'bkR', 0.07], ['bkR', 'bpR', 0.055], ['t0', 't1', 0.04]];
// the cast: A, B and C always exist; D–H are added on demand (up to 8 people or dogs). Each shot keeps a slot per member with its place and whether it is in the shot.
const CAST_KEYS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const CAST_COL = { A: '#3E7BFA', B: '#C2412D', C: '#2F9E6B', D: '#9B5DE5', E: '#D9901A', F: '#139DB5', G: '#D9488F', H: '#7A8799' };
const castRGB = k => { const h = CAST_COL[k] || '#7A8799', v = i => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2); return [v(1), v(3), v(5)]; };
const castKeys = () => CAST_KEYS.filter(k => CAST0[k] || (state.cast && state.cast[k]));
const castOf = k => (state.cast && state.cast[k]) || CAST0[k] || { who: 'm', age: 'adult', outfit: 0, skin: 0 };
const keyOf = (s, sb) => castKeys().find(k => s[k] === sb) || 'A';
const subjKeys = s => castKeys().filter(k => k === 'A' || (s[k] && s[k].on));
// an actor's height in cm: what the user typed, else the default for age and sex (women 162, men 175 as adults)
const castHeight = k => { const c = castOf(k); return c.height || Math.round(HUMAN_H[c.age || 'adult'][c.who === 'f' ? 1 : 0] * 100); };
const castName = k => (castOf(k).name || '').trim() || k;
const castType = k => { const c = castOf(k); return c.who === 'dog' ? DOG_SIZES[c.size || 'm'] : `${AGES[c.age || 'adult']} ${WHO[c.who]}`; };
const castLabel = k => { const c = castOf(k); if ((c.name || '').trim()) return `${k} · ${c.name.trim()}`; return c.who === 'dog' ? `${k} · ${DOG_SIZES[c.size || 'm']}` : `${k} · ${AGES[c.age || 'adult']} ${WHO[c.who]}`; };
const skelCache = new Map();
const headY = (s, sb) => skeleton(keyOf(s, sb), sb).eye;
const subjCol = (k, s) => { const c = castOf(k); return c.who === 'dog' ? FURS[c.outfit % FURS.length] : castRGB(k).map(v => 0.22 + v * 0.6); };
// the head: a unit egg, a little fuller at the crown than at the chin
const eggR = t => Math.sqrt(Math.max(0, 1 - t * t)) * (1 + 0.1 * t);
// faces: dots for eyes and lines for the mouth and brows, as [latitude, longitude] in radians on the head (right side positive)
const FACE_EYE = 0.14;
const EXPR0 = 'calm', EXPRS = { calm: '무표정', smile: '웃음', sad: '슬픔', wow: '놀람', angry: '화남' };
const EXPR_EN = { smile: 'smiling', calm: 'with a neutral expression', sad: 'looking sad', wow: 'looking surprised', angry: 'looking angry' };
const EXPR_KO = { smile: '웃는 얼굴', calm: '무표정', sad: '슬픈 얼굴', wow: '놀란 얼굴', angry: '화난 얼굴' };
const norm = v => { const l = Math.hypot(v.x, v.y, v.z) || 1; return { x: v.x / l, y: v.y / l, z: v.z / l }; };
const dirFrom = (panD, tiltD) => { const p = panD * DEG, t = tiltD * DEG; return { x: Math.sin(p) * Math.cos(t), y: Math.sin(t), z: Math.cos(p) * Math.cos(t) }; };
/* ---------- camera support ---------- */
// lens-height ranges: typical figures for each class of gear (check the rental house's spec sheet before booking).
// jib and telescopic crane ranges follow from the arm geometry below.
const RIGS = [
  { id: 'hand', name: '핸드헬드 · 짐벌', kind: 'hand', min: 0.4, max: 2.0, foot: 0.6, note: '촬영자 키와 자세에 따라 달라요' },
  { id: 'hihat', name: '하이햇', kind: 'tripod', min: 0.12, max: 0.35, foot: 0.45 },
  { id: 'baby', name: '베이비 레그', kind: 'tripod', min: 0.45, max: 1.0, foot: 0.8 },
  { id: 'legs', name: '표준 삼각대', kind: 'tripod', min: 0.9, max: 1.95, foot: 1.1 },
  { id: 'dolly', name: '붐 달리 (PeeWee급)', kind: 'dolly', min: 0.55, max: 1.5, foot: 1.3 },
  { id: 'dollyc', name: '붐 달리 + 하이 칼럼', kind: 'dolly', min: 1.0, max: 2.3, foot: 1.3 },
  { id: 'jib3', name: '지미집 3m 암', kind: 'jib', arm: 3, pivot: 1.5, foot: 1.3 },
  { id: 'jib6', name: '지미집 6m 암', kind: 'jib', arm: 6, pivot: 1.6, foot: 1.5 },
  { id: 'jib9', name: '지미집 9m 암', kind: 'jib', arm: 9, pivot: 1.8, foot: 1.8 },
  { id: 'jib12', name: '지미집 12m 암', kind: 'jib', arm: 12, pivot: 2.0, foot: 2.0 },
  { id: 'tc15', name: '텔레스코픽 크레인 15ft급', kind: 'tele', armMin: 1.6, armMax: 4.6, pivot: 1.5, foot: 2.2 },
  { id: 'tc30', name: '텔레스코픽 크레인 30ft급', kind: 'tele', armMin: 3.0, armMax: 9.1, pivot: 1.9, foot: 2.8 },
  { id: 'tc50', name: '텔레스코픽 크레인 50ft급', kind: 'tele', armMin: 5.0, armMax: 15.2, pivot: 2.3, foot: 3.4 },
  { id: 'shoulder', name: '숄더 리그', kind: 'hand', min: 1.25, max: 1.75, foot: 0.6, note: '어깨 높이 기준 · 촬영자 키에 따라 달라요' },
  { id: 'slider', name: '슬라이더 1.2m (스탠드 2개)', kind: 'slider', min: 0.35, max: 1.9, foot: 1.6, note: '레일 방향으로 최대 1.2m 이동' },
  { id: 'steadi', name: '스테디캠', kind: 'steadi', min: 0.35, max: 1.9, foot: 1.0, note: '로우 모드는 포스트를 뒤집어 0.35m까지' },
  { id: 'ped', name: '스튜디오 페데스탈', kind: 'dolly', min: 0.6, max: 1.65, foot: 1.0 },
  { id: 'carc', name: '카메라카 + 러시안 암', kind: 'arm', min: 0.3, max: 3.6, foot: 5.0, note: '야외 도로 전용 · 도로 사용 허가 필요' },
  { id: 'cable', name: '케이블캠 (스파이더캠급)', kind: 'cable', min: 2.0, max: 40, foot: 0, note: '타워 2개 사이 케이블 · 야외 전용' },
  { id: 'drone', name: '드론', kind: 'drone', min: 1.5, max: 150, foot: 0, note: '국내 비행 고도 한도 150m · 비행·촬영 승인 필요' },
];
const RIG_GROUPS = [['손 · 바닥', ['hand', 'shoulder', 'hihat', 'baby', 'legs', 'slider']], ['이동', ['steadi', 'dolly', 'dollyc', 'ped', 'carc']],
  ['지미집 · 크레인', ['jib3', 'jib6', 'jib9', 'jib12', 'tc15', 'tc30', 'tc50']], ['공중', ['drone', 'cable']]];
// what a crew would bring, in the order it is tried: for a camera that stays where it is, one that travels along the floor, and one that climbs
const AUTO_RIGS = ['legs', 'baby', 'hihat', 'dolly', 'dollyc', 'hand', 'jib3', 'jib6', 'tc15', 'jib9', 'tc30', 'jib12', 'tc50', 'drone'];
const ROLL_RIGS = ['dolly', 'dollyc', 'slider', 'steadi', 'hand', 'jib3', 'jib6', 'tc15', 'jib9', 'tc30', 'jib12', 'tc50', 'drone'];
const RISE_RIGS = ['jib3', 'jib6', 'tc15', 'jib9', 'tc30', 'jib12', 'tc50', 'dollyc', 'dolly', 'steadi', 'hand', 'drone'];
const SLIDE_MAX = 1.2; // m of travel on the slider
const ARM_MAX = { jib: 55 * DEG, tele: 50 * DEG }, HEAD_DROP = 0.35; // max arm angle; an underslung remote head hangs the lens below the arm tip
const RIG = id => RIGS.find(r => r.id === id);
// a crane set up by hand: the base stays on the floor, the arm swings (heading, °), booms (angle, °) and, on a telescopic crane, runs in and out (m).
// The camera hangs from the arm tip, so it follows; the remote head keeps its own pan and tilt.
const craneLen = r => r.kind === 'jib' ? [r.arm * 0.75, r.arm * 0.75] : [r.armMin, r.armMax];
const isCrane = r => r && (r.kind === 'jib' || r.kind === 'tele');
/* ---------- set: room, flats, furniture ---------- */
const PY = 3.3058; // 1평 in m²
const FINISH = {
  white: { name: '흰색', rho: 0.8, rgb: [0.82, 0.81, 0.78] }, beige: { name: '베이지', rho: 0.6, rgb: [0.66, 0.58, 0.47] },
  gray: { name: '회색', rho: 0.35, rgb: [0.35, 0.35, 0.36] }, dark: { name: '짙은 회색', rho: 0.08, rgb: [0.08, 0.08, 0.09] },
};
// pieces with a scanned model and a rendered catalogue picture (props/<type>.glb, props/thumbs/<type>.webp)
const PH_PROPS = ['car', 'barrel',  'crate',  'schoolchair',  'schooldesk',  'projscreen',  'ladder',  'handtruck',  'acunit',  'campfire',  'shelfrack',  'dining',  'ottoman',  'rocking',  'lounge',  'modernarm',  'sofa2',  'sofa3',  'sidetable',  'coffeeround',  'cabinet',  'vcabinet',  'woodshelves',  'grandclock',  'daybed',  'ironbed',  'screenpanel',  'roundtable',  'barchair',  'diningchair',  'metalstool',  'monobloc',  'coffeecart',  'chalkboard',  'metaldesk',  'drawers',  'barber',  'trashcan',  'wetfloor',  'paintedbench',  'outdoorset',  'concbarrier',  'coveredcar',  'planter',  'bigplant',  'generator',  'floodlight',  'tyre',  'toolchest',  'storagecart',  'propane',  'cardboard',  'plasticcrate'];
const PROPS = {
  sofa: { name: '소파', w: 2.0, d: 0.9, h: 0.85, rgb: [0.34, 0.29, 0.27] }, table: { name: '테이블', w: 1.2, d: 0.8, h: 0.75, rgb: [0.42, 0.3, 0.2] },
  cafe: { name: '카페 테이블', w: 0.7, d: 0.7, h: 0.74, rgb: [0.48, 0.36, 0.25] }, chair: { name: '의자', w: 0.45, d: 0.5, h: 0.9, rgb: [0.3, 0.24, 0.19] },
  desk: { name: '책상', w: 1.4, d: 0.7, h: 0.75, rgb: [0.55, 0.5, 0.45] }, bed: { name: '침대', w: 1.6, d: 2.05, h: 0.55, rgb: [0.75, 0.73, 0.7] },
  shelf: { name: '책장', w: 0.9, d: 0.35, h: 2.0, rgb: [0.38, 0.28, 0.19] }, flat: { name: '가벽 (4×8ft)', w: 1.22, d: 0.08, h: 2.44, wall: true },
  flatdoor: { name: '방문', w: 1.22, d: 0.08, h: 2.44, wall: true }, flatwin: { name: '창문', w: 1.22, d: 0.08, h: 2.44, wall: true },
  armchair: { name: '1인 소파', w: 0.85, d: 0.85, h: 0.85, rgb: [0.3, 0.33, 0.36] }, counter: { name: '바 카운터', w: 2.4, d: 0.6, h: 1.05, rgb: [0.3, 0.22, 0.15] },
  stool: { name: '바 스툴', w: 0.4, d: 0.4, h: 0.75, rgb: [0.12, 0.12, 0.13] }, kitchen: { name: '주방 싱크대', w: 2.4, d: 0.6, h: 0.9, full: 2.15, fullKo: '찬장 위까지', rgb: [0.78, 0.77, 0.74] },
  fridge: { name: '냉장고', w: 0.7, d: 0.7, h: 1.8, rgb: [0.7, 0.71, 0.72] }, tv: { name: 'TV + 거실장', w: 1.6, d: 0.45, h: 1.2, rgb: [0.42, 0.32, 0.22] },
  plant: { name: '화분', w: 0.5, d: 0.5, h: 1.5, rgb: [0.18, 0.32, 0.14] }, rug: { name: '러그', w: 2.0, d: 1.4, h: 0.012, rgb: [0.45, 0.2, 0.15] },
  tree: { name: '나무', w: 2.6, d: 2.6, h: 5.2, rgb: [0.16, 0.3, 0.1] }, bush: { name: '덤불', w: 1.3, d: 0.9, h: 0.95, rgb: [0.14, 0.28, 0.1] },
  rock: { name: '바위', w: 1.1, d: 0.9, h: 0.6, rgb: [0.42, 0.41, 0.39] }, fence: { name: '나무 펜스', w: 2.4, d: 0.1, h: 1.1, rgb: [0.5, 0.38, 0.26] },
  parasol: { name: '파라솔', w: 2.4, d: 2.4, h: 2.45, rgb: [0.85, 0.82, 0.72] }, picnic: { name: '피크닉 테이블', w: 1.8, d: 1.6, h: 0.76, rgb: [0.5, 0.36, 0.22] },
  bench: { name: '공원 벤치', w: 1.6, d: 0.62, h: 0.85, rgb: [0.48, 0.33, 0.2] }, lamp: { name: '가로등', w: 0.5, d: 1.2, h: 4.2, rgb: [0.12, 0.13, 0.14] },
  bike: { name: '자전거', w: 0.6, d: 1.75, h: 1.05, rgb: [0.55, 0.1, 0.08] }, cone: { name: '라바콘', w: 0.36, d: 0.36, h: 0.72, rgb: [0.95, 0.35, 0.05] },
  bin: { name: '쓰레기통', w: 0.5, d: 0.5, h: 0.95, rgb: [0.2, 0.3, 0.22] }, hydrant: { name: '소화전', w: 0.4, d: 0.4, h: 0.8, rgb: [0.72, 0.08, 0.06] },
  car: { name: '승용차', w: 1.85, d: 4.6, h: 1.45, rgb: [0.06, 0.1, 0.2] }, apple: { name: '애플박스', w: 0.5, d: 0.3, h: 0.2, rgb: [0.55, 0.4, 0.25] },
  // living · bedroom
  coffee: { name: '커피 테이블', w: 1.1, d: 0.6, h: 0.42, rgb: [0.45, 0.32, 0.2] }, nightstand: { name: '협탁', w: 0.45, d: 0.4, h: 0.55, rgb: [0.55, 0.42, 0.3] },
  wardrobe: { name: '옷장', w: 1.2, d: 0.6, h: 2.0, rgb: [0.82, 0.8, 0.76] }, dresser: { name: '서랍장', w: 1.0, d: 0.5, h: 0.85, rgb: [0.5, 0.36, 0.24] },
  floorlamp: { name: '플로어 스탠드', w: 0.4, d: 0.4, h: 1.65, rgb: [0.12, 0.12, 0.13] }, mirror: { name: '전신 거울', w: 0.55, d: 0.35, h: 1.7, rgb: [0.35, 0.26, 0.18] },
  piano: { name: '업라이트 피아노', w: 1.5, d: 0.6, h: 1.25, rgb: [0.03, 0.03, 0.035] }, curtain: { name: '커튼', w: 2.0, d: 0.15, h: 2.5, rgb: [0.62, 0.55, 0.45] },
  // office · school
  officechair: { name: '사무 의자', w: 0.62, d: 0.62, h: 1.1, rgb: [0.1, 0.1, 0.11] }, schooldesk: { name: '학교 책상', w: 0.712, d: 0.546, h: 0.883, rgb: [0.68, 0.52, 0.34] },
  whiteboard: { name: '화이트보드', w: 1.8, d: 0.6, h: 1.9, rgb: [0.95, 0.95, 0.94] }, locker: { name: '사물함', w: 0.9, d: 0.5, h: 1.8, rgb: [0.42, 0.5, 0.58] },
  filing: { name: '서류함', w: 0.45, d: 0.6, h: 1.3, rgb: [0.55, 0.56, 0.57] }, podium: { name: '연단', w: 0.6, d: 0.5, h: 1.15, rgb: [0.4, 0.28, 0.18] },
  // shop · restaurant
  booth: { name: '식당 부스', w: 1.4, d: 1.5, h: 1.1, rgb: [0.55, 0.12, 0.1] }, vending: { name: '자판기', w: 1.0, d: 0.8, h: 1.85, rgb: [0.75, 0.1, 0.1] },
  storeshelf: { name: '마트 진열대', w: 1.8, d: 0.6, h: 1.6, rgb: [0.85, 0.85, 0.84] }, register: { name: '계산대', w: 1.4, d: 0.6, h: 1.0, rgb: [0.3, 0.32, 0.35] },
  // bathroom
  bathtub: { name: '욕조', w: 1.6, d: 0.75, h: 0.58, rgb: [0.93, 0.93, 0.92] }, toilet: { name: '변기', w: 0.4, d: 0.68, h: 0.78, rgb: [0.95, 0.95, 0.94] },
  sink: { name: '세면대', w: 0.6, d: 0.48, h: 0.88, rgb: [0.94, 0.94, 0.93] },
  // set pieces · film set
  stairs: { name: '계단', w: 1.0, d: 2.4, h: 1.6, rgb: [0.6, 0.58, 0.55] }, riser: { name: '무대 단 (라이저)', w: 2.4, d: 1.2, h: 0.4, rgb: [0.15, 0.15, 0.16] },
  pillar: { name: '기둥', w: 0.4, d: 0.4, h: 3.0, rgb: [0.8, 0.79, 0.76] }, backdrop: { name: '배경지 스탠드', w: 2.8, d: 0.9, h: 2.8, rgb: [0.88, 0.88, 0.87] },
  director: { name: '감독 의자', w: 0.56, d: 0.5, h: 1.15, rgb: [0.05, 0.05, 0.06] }, monitorcart: { name: '모니터 카트', w: 0.8, d: 0.6, h: 1.5, rgb: [0.12, 0.12, 0.13] },
  cstand: { name: 'C 스탠드', w: 0.7, d: 0.7, h: 2.2, rgb: [0.55, 0.56, 0.58] },
  // outdoor · nature
  pine: { name: '소나무', w: 2.2, d: 2.2, h: 6.0, rgb: [0.1, 0.24, 0.12] }, hedge: { name: '산울타리', w: 2.4, d: 0.6, h: 1.2, rgb: [0.14, 0.3, 0.12] },
  flowerbed: { name: '화단', w: 1.6, d: 0.6, h: 0.45, rgb: [0.55, 0.3, 0.22] }, log: { name: '통나무', w: 2.0, d: 0.45, h: 0.45, rgb: [0.4, 0.28, 0.17] },
  tent: { name: '캠핑 텐트', w: 2.1, d: 2.1, h: 1.3, rgb: [0.2, 0.42, 0.35] }, campfire: { name: '모닥불', w: 1.448, d: 1.433, h: 0.388, rgb: [0.4, 0.39, 0.37] },
  // outdoor · street
  busstop: { name: '버스 정류장', w: 3.0, d: 1.3, h: 2.5, rgb: [0.2, 0.22, 0.25] }, trafficlight: { name: '신호등', w: 0.4, d: 0.5, h: 3.6, rgb: [0.15, 0.16, 0.17] },
  streetsign: { name: '표지판', w: 0.6, d: 0.1, h: 2.4, rgb: [0.1, 0.3, 0.62] }, bollard: { name: '볼라드', w: 0.22, d: 0.22, h: 0.9, rgb: [0.85, 0.7, 0.1] },
  guardrail: { name: '가드레일', w: 3.0, d: 0.25, h: 0.8, rgb: [0.7, 0.71, 0.72] }, crosswalk: { name: '횡단보도', w: 4.0, d: 3.0, h: 0.012, rgb: [0.92, 0.92, 0.9], flat: true },
  motorbike: { name: '오토바이', w: 0.75, d: 2.0, h: 1.15, rgb: [0.08, 0.08, 0.09] }, van: { name: '승합차', w: 1.95, d: 5.1, h: 2.0, rgb: [0.85, 0.85, 0.84] },
  stall: { name: '포장마차', w: 2.4, d: 1.8, h: 2.3, rgb: [0.9, 0.4, 0.1] },
  // warehouse · construction
  crate: { name: '나무 상자', w: 0.815, d: 0.538, h: 0.301, rgb: [0.62, 0.48, 0.3] }, barrel: { name: '드럼통', w: 0.563, d: 0.563, h: 0.88, rgb: [0.12, 0.25, 0.55] },
  pallet: { name: '팔레트', w: 1.2, d: 1.0, h: 0.15, rgb: [0.62, 0.5, 0.32] }, ladder: { name: '사다리', w: 0.662, d: 0.178, h: 2.135, rgb: [0.7, 0.71, 0.72] },
  // music · performance
  drums: { name: '드럼 세트', w: 1.6, d: 1.3, h: 1.2, rgb: [0.55, 0.08, 0.1] }, micstand: { name: '마이크 스탠드', w: 0.5, d: 0.5, h: 1.6, rgb: [0.06, 0.06, 0.07] },
  amp: { name: '기타 앰프', w: 0.6, d: 0.3, h: 0.55, rgb: [0.06, 0.06, 0.06] }, speaker: { name: 'PA 스피커', w: 0.5, d: 0.45, h: 1.0, rgb: [0.05, 0.05, 0.055] },
  synth: { name: '키보드 (신디)', w: 1.2, d: 0.45, h: 0.95, rgb: [0.08, 0.08, 0.09] },
  // for the set presets
  cooler: { name: '음료 냉장고', w: 1.2, d: 0.7, h: 2.0, rgb: [0.85, 0.86, 0.87] }, schoolchair: { name: '학교 의자', w: 0.566, d: 0.675, h: 1.006, rgb: [0.68, 0.52, 0.34] },
  cubicle: { name: '사무실 파티션', w: 1.6, d: 0.06, h: 1.3, rgb: [0.45, 0.5, 0.56] }, watercooler: { name: '생수 냉온수기', w: 0.35, d: 0.38, h: 1.25, rgb: [0.92, 0.92, 0.93] },
  printer: { name: '복합기', w: 0.6, d: 0.65, h: 1.15, rgb: [0.88, 0.88, 0.87] }, showerbooth: { name: '샤워 부스', w: 0.9, d: 0.9, h: 2.0, rgb: [0.8, 0.82, 0.84] },
  hospitalbed: { name: '병원 침대', w: 1.0, d: 2.15, h: 0.95, rgb: [0.9, 0.91, 0.92] }, ivstand: { name: '링거대', w: 0.5, d: 0.5, h: 1.9, rgb: [0.7, 0.71, 0.72] },
  fountain: { name: '분수대', w: 2.4, d: 2.4, h: 1.3, rgb: [0.72, 0.7, 0.66] }, campchair: { name: '캠핑 의자', w: 0.55, d: 0.55, h: 0.85, rgb: [0.18, 0.32, 0.28] },
  watertank: { name: '옥상 물탱크', w: 1.4, d: 1.4, h: 1.9, rgb: [0.2, 0.42, 0.7] }, acunit: { name: '에어컨 실외기', w: 0.8, d: 0.374, h: 0.928, rgb: [0.88, 0.88, 0.86] },
  slide: { name: '미끄럼틀', w: 0.8, d: 3.0, h: 1.9, rgb: [0.92, 0.75, 0.15] }, swing: { name: '그네', w: 2.6, d: 1.6, h: 2.3, rgb: [0.85, 0.25, 0.2] },
  dining: { name: '식탁 (6인)', w: 2.256, d: 1.39, h: 0.877, rgb: [0.5, 0.36, 0.22] }, meeting: { name: '회의 테이블', w: 2.4, d: 1.2, h: 0.75, rgb: [0.7, 0.66, 0.6] },
  bunkbed: { name: '2층 침대', w: 1.0, d: 2.05, h: 1.7, rgb: [0.55, 0.4, 0.26] }, crib: { name: '아기 침대', w: 0.7, d: 1.3, h: 0.95, rgb: [0.9, 0.88, 0.84] },
  vanity: { name: '화장대', w: 1.0, d: 0.45, h: 1.4, rgb: [0.86, 0.84, 0.8] }, fireplace: { name: '벽난로', w: 1.4, d: 0.45, h: 2.2, rgb: [0.5, 0.24, 0.17] },
  beanbag: { name: '빈백', w: 0.9, d: 0.9, h: 0.7, rgb: [0.72, 0.45, 0.2] }, fan: { name: '선풍기', w: 0.42, d: 0.42, h: 1.2, rgb: [0.9, 0.9, 0.88] },
  aquarium: { name: '수조', w: 1.0, d: 0.4, h: 1.3, rgb: [0.25, 0.2, 0.16] }, easel: { name: '이젤', w: 0.62, d: 0.6, h: 1.7, rgb: [0.55, 0.42, 0.28] },
  coffeebar: { name: '커피 머신 카운터', w: 1.3, d: 0.6, h: 1.4, rgb: [0.42, 0.3, 0.2] }, showcase: { name: '케이크 쇼케이스', w: 1.2, d: 0.7, h: 1.3, rgb: [0.85, 0.84, 0.82] },
  stove: { name: '가스레인지 오븐', w: 0.6, d: 0.6, h: 1.0, rgb: [0.8, 0.8, 0.79] }, menuboard: { name: 'A형 입간판', w: 0.6, d: 0.5, h: 1.0, rgb: [0.5, 0.36, 0.22] },
  projscreen: { name: '프로젝터 스크린', w: 1.094, d: 0.916, h: 1.799, rgb: [0.93, 0.93, 0.92] }, serverrack: { name: '서버 랙', w: 0.6, d: 1.0, h: 2.0, rgb: [0.1, 0.1, 0.11] },
  cart: { name: '쇼핑 카트', w: 0.6, d: 1.0, h: 1.02, rgb: [0.8, 0.15, 0.15] }, mannequin: { name: '마네킹', w: 0.5, d: 0.35, h: 1.77, rgb: [0.86, 0.85, 0.83] },
  hanger: { name: '옷 행거', w: 1.2, d: 0.45, h: 1.6, rgb: [0.5, 0.51, 0.53] }, atm: { name: 'ATM', w: 0.6, d: 0.6, h: 1.6, rgb: [0.82, 0.83, 0.84] },
  wheelchair: { name: '휠체어', w: 0.65, d: 1.0, h: 0.95, rgb: [0.08, 0.09, 0.12] }, examtable: { name: '진료 침대', w: 0.7, d: 1.9, h: 0.7, rgb: [0.2, 0.35, 0.36] },
  palm: { name: '야자수', w: 2.4, d: 2.4, h: 6.0, rgb: [0.16, 0.32, 0.12] }, snowman: { name: '눈사람', w: 0.8, d: 0.8, h: 1.43, rgb: [0.93, 0.94, 0.95] },
  boat: { name: '나룻배', w: 1.3, d: 3.6, h: 0.55, rgb: [0.5, 0.36, 0.22] }, seesaw: { name: '시소', w: 0.4, d: 3.0, h: 0.92, rgb: [0.9, 0.3, 0.2] },
  gazebo: { name: '정자', w: 3.0, d: 3.0, h: 3.3, rgb: [0.55, 0.42, 0.28] }, bus: { name: '버스', w: 2.5, d: 10.5, h: 3.1, rgb: [0.2, 0.5, 0.3] },
  truck: { name: '1톤 트럭', w: 1.75, d: 5.1, h: 2.0, rgb: [0.25, 0.4, 0.7] }, phonebooth: { name: '공중전화 부스', w: 0.9, d: 0.9, h: 2.3, rgb: [0.2, 0.4, 0.7] },
  mailbox: { name: '우체통', w: 0.45, d: 0.45, h: 1.31, rgb: [0.8, 0.12, 0.1] }, barricade: { name: '공사 바리케이드', w: 1.5, d: 0.5, h: 1.0, rgb: [0.95, 0.5, 0.1] },
  billboard: { name: '광고판', w: 3.0, d: 0.4, h: 4.0, rgb: [0.85, 0.3, 0.25] }, shelfrack: { name: '창고 랙', w: 1.097, d: 0.502, h: 2.141, rgb: [0.15, 0.3, 0.6] },
  handtruck: { name: '손수레', w: 0.593, d: 0.693, h: 1.403, rgb: [0.2, 0.4, 0.75] }, antenna: { name: '위성 안테나', w: 0.9, d: 0.9, h: 1.45, rgb: [0.75, 0.76, 0.78] },
  clothesline: { name: '빨랫줄', w: 3.0, d: 0.5, h: 1.8, rgb: [0.5, 0.51, 0.53] }, guitar: { name: '기타 스탠드', w: 0.4, d: 0.35, h: 1.08, rgb: [0.62, 0.38, 0.16] },
  djbooth: { name: 'DJ 부스', w: 1.6, d: 0.7, h: 1.03, rgb: [0.07, 0.07, 0.08] },
  // scanned models (Poly Haven, CC0), converted for phones: the size is the model's own
  ottoman: { name: '오토만', w: 0.885, d: 0.621, h: 0.624, rgb: [0.081, 0.075, 0.074] },
  rocking: { name: '흔들의자', w: 0.708, d: 0.833, h: 0.995, rgb: [0.092, 0.056, 0.046] },
  lounge: { name: '라운지 체어', w: 1.009, d: 1.19, h: 1.169, rgb: [0.173, 0.119, 0.095] },
  modernarm: { name: '모던 암체어', w: 0.82, d: 0.987, h: 1.023, rgb: [0.101, 0.082, 0.067] },
  sofa2: { name: '체스터필드 소파', w: 1.807, d: 0.818, h: 0.709, rgb: [0.041, 0.04, 0.038] },
  sofa3: { name: '빈티지 3인 소파', w: 2.731, d: 0.925, h: 1.118, rgb: [0.149, 0.106, 0.077] },
  sidetable: { name: '사이드 테이블', w: 0.55, d: 0.45, h: 0.551, rgb: [0.312, 0.156, 0.081] },
  coffeeround: { name: '원형 커피 테이블', w: 1.301, d: 1.301, h: 0.491, rgb: [0.423, 0.457, 0.545] },
  cabinet: { name: '원목 수납장', w: 2.44, d: 0.52, h: 0.68, rgb: [0.131, 0.089, 0.059] },
  vcabinet: { name: '빈티지 장식장', w: 2.022, d: 0.67, h: 2.235, rgb: [0.06, 0.042, 0.039] },
  woodshelves: { name: '나무 선반', w: 0.511, d: 0.367, h: 1.125, rgb: [0.07, 0.043, 0.038] },
  grandclock: { name: '괘종시계', w: 0.626, d: 0.427, h: 2.191, rgb: [0.107, 0.064, 0.048] },
  daybed: { name: '데이베드', w: 1.973, d: 0.855, h: 1.127, rgb: [0.506, 0.45, 0.383] },
  ironbed: { name: '철제 침대', w: 0.905, d: 2.002, h: 1.202, rgb: [0.224, 0.188, 0.166] },
  screenpanel: { name: '병풍 칸막이', w: 1.294, d: 0.377, h: 1.603, rgb: [0.129, 0.105, 0.082] },
  roundtable: { name: '원목 원형 테이블', w: 1.399, d: 1.399, h: 1.005, rgb: [0.112, 0.074, 0.07] },
  barchair: { name: '원형 바 의자', w: 0.483, d: 0.486, h: 0.751, rgb: [0.083, 0.055, 0.045] },
  diningchair: { name: '식탁 의자', w: 0.434, d: 0.576, h: 0.973, rgb: [0.067, 0.055, 0.052] },
  metalstool: { name: '철제 스툴', w: 0.352, d: 0.355, h: 0.883, rgb: [0.107, 0.065, 0.047] },
  monobloc: { name: '플라스틱 의자', w: 0.642, d: 0.628, h: 0.88, rgb: [0.711, 0.72, 0.73] },
  coffeecart: { name: '커피 카트', w: 2.168, d: 1.073, h: 1.718, rgb: [0.25, 0.255, 0.28] },
  chalkboard: { name: '칠판 입간판', w: 0.92, d: 0.759, h: 1.509, rgb: [0.12, 0.079, 0.061] },
  metaldesk: { name: '철제 사무 책상', w: 2.0, d: 0.947, h: 0.788, rgb: [0.26, 0.263, 0.282] },
  drawers: { name: '서랍 선반장', w: 1.141, d: 0.488, h: 1.881, rgb: [0.326, 0.193, 0.11] },
  barber: { name: '이발 의자', w: 0.757, d: 1.328, h: 1.489, rgb: [0.112, 0.082, 0.058] },
  trashcan: { name: '철제 쓰레기통', w: 0.778, d: 0.556, h: 0.906, rgb: [0.12, 0.116, 0.111] },
  wetfloor: { name: '청소 중 표지판', w: 0.3, d: 0.359, h: 0.63, rgb: [0.675, 0.576, 0.07] },
  paintedbench: { name: '나무 벤치', w: 1.165, d: 0.497, h: 0.889, rgb: [0.096, 0.051, 0.045] },
  outdoorset: { name: '접이식 테이블 세트', w: 0.742, d: 1.717, h: 0.859, rgb: [0.412, 0.209, 0.108] },
  concbarrier: { name: '콘크리트 방호벽', w: 1.545, d: 0.639, h: 0.831, rgb: [0.325, 0.278, 0.22] },
  coveredcar: { name: '덮개 씌운 차', w: 1.789, d: 4.38, h: 1.411, rgb: [0.058, 0.059, 0.057] },
  planter: { name: '화단 박스', w: 0.913, d: 0.414, h: 0.425, rgb: [0.103, 0.079, 0.056] },
  bigplant: { name: '큰 화분', w: 0.701, d: 0.656, h: 0.842, rgb: [0.252, 0.21, 0.109] },
  generator: { name: '발전기', w: 0.818, d: 0.564, h: 0.577, rgb: [0.174, 0.133, 0.072] },
  floodlight: { name: '투광등', w: 0.778, d: 1.282, h: 1.788, rgb: [0.178, 0.137, 0.073] },
  tyre: { name: '폐타이어', w: 0.6, d: 0.165, h: 0.6, rgb: [0.039, 0.038, 0.038] },
  toolchest: { name: '공구함', w: 0.685, d: 0.407, h: 0.652, rgb: [0.318, 0.086, 0.085] },
  storagecart: { name: '산업용 카트', w: 1.603, d: 1.103, h: 1.377, rgb: [0.076, 0.081, 0.063] },
  propane: { name: '가스통', w: 0.337, d: 0.337, h: 0.554, rgb: [0.275, 0.083, 0.086] },
  cardboard: { name: '종이 상자', w: 0.387, d: 0.516, h: 0.342, rgb: [0.399, 0.313, 0.184] },
  plasticcrate: { name: '플라스틱 상자', w: 0.298, d: 0.408, h: 0.264, rgb: [0.117, 0.042, 0.045] },
  // doors and windows: in a wall they cut their own hole through it (OPENINGS); standing by themselves they are a flat that holds them
  door2: { name: '양문', w: 1.22, d: 0.08, h: 2.44, wall: true }, doorslide: { name: '미닫이문', w: 1.22, d: 0.08, h: 2.44, wall: true }, doorglass: { name: '유리문', w: 1.22, d: 0.08, h: 2.44, wall: true },
  doorsteel: { name: '철문', w: 1.22, d: 0.08, h: 2.44, wall: true }, shutter: { name: '셔터', w: 1.22, d: 0.08, h: 2.44, wall: true }, lift: { name: '엘리베이터 문', w: 1.22, d: 0.08, h: 2.44, wall: true },
  bars: { name: '철창', w: 1.22, d: 0.08, h: 2.44, wall: true }, opening: { name: '뚫린 문', w: 1.22, d: 0.08, h: 2.44, wall: true }, arch: { name: '아치', w: 1.22, d: 0.08, h: 2.44, wall: true },
  winbig: { name: '통창', w: 1.22, d: 0.08, h: 2.44, wall: true }, wingrid: { name: '격자창', w: 1.22, d: 0.08, h: 2.44, wall: true }, windouble: { name: '이중창', w: 1.22, d: 0.08, h: 2.44, wall: true },
  winblind: { name: '블라인드 창', w: 1.22, d: 0.08, h: 2.44, wall: true }, winhanok: { name: '한옥 창호', w: 1.22, d: 0.08, h: 2.44, wall: true }, winround: { name: '둥근 창', w: 1.22, d: 0.08, h: 2.44, wall: true },
  // shapes drawn to size in 짓기, not from the catalogue: sx · sd · sh hold their size in metres
  wall: { name: '벽', w: 1, d: 0.12, h: 2.6, wall: true, free: true }, floor: { name: '바닥', w: 1, d: 1, h: 0.03, flat: true, free: true, rgb: [0.5, 0.36, 0.22] },
  block: { name: '블록', w: 1, d: 1, h: 0.4, free: true, rgb: [0.8, 0.79, 0.76] }, cyl: { name: '원기둥', w: 0.6, d: 0.6, h: 2.6, free: true, rgb: [0.8, 0.79, 0.76] },
  steps: { name: '계단', w: 1.2, d: 1.5, h: 0.9, free: true, rgb: [0.52, 0.52, 0.5] }, ramp: { name: '경사로', w: 1.2, d: 2.4, h: 0.4, free: true, rgb: [0.52, 0.52, 0.5] },
  ceil: { name: '천장', w: 3, d: 3, h: 0.1, free: true, rgb: [0.8, 0.79, 0.76] }, roof: { name: '지붕', w: 4, d: 4, h: 1.4, free: true, rgb: [0.3, 0.16, 0.12] },
  cyc: { name: '호리존', w: 5, d: 4, h: 3.2, free: true, rgb: [0.82, 0.81, 0.78] }, rail: { name: '난간', w: 2, d: 0.08, h: 1.05, free: true, rgb: [0.3, 0.3, 0.32] },
};
// what goes into a wall, by the hole it needs (metres): w × h, and for a window sill = how far above the floor. k: how it is made (openFaces) · see: the light its area
// lets through against clear glass · open: how far it can be opened or turned (percent it starts at)
const OPENINGS = {
  flatdoor: { k: 'door', w: 0.9, h: 2.05, open: 0 }, door2: { k: 'door', n: 2, w: 1.6, h: 2.1, open: 0 }, doorslide: { k: 'slide', w: 1.1, h: 2.1, open: 0 }, doorglass: { k: 'glass', w: 1.0, h: 2.2, see: 0.95, open: 0 },
  doorsteel: { k: 'steel', w: 0.95, h: 2.1, open: 0 }, shutter: { k: 'shutter', w: 2.6, h: 2.3, open: 0 }, lift: { k: 'lift', w: 1.0, h: 2.1, open: 0 }, bars: { k: 'bars', w: 1.0, h: 2.1, see: 0.8 },
  opening: { k: 'hole', w: 1.0, h: 2.1, see: 1 }, arch: { k: 'arch', w: 1.2, h: 2.2, see: 0.9 },
  flatwin: { k: 'win', w: 1.0, h: 1.05, sill: 0.9, see: 1 }, winbig: { k: 'big', w: 2.4, h: 2.1, sill: 0.1, see: 1 }, wingrid: { k: 'grid', w: 1.3, h: 1.5, sill: 0.8, see: 0.9 }, windouble: { k: 'sash', w: 1.8, h: 1.2, sill: 0.9, see: 0.85 },
  winblind: { k: 'blind', w: 1.2, h: 1.2, sill: 0.9, see: 0.5, open: 60 }, winhanok: { k: 'hanok', w: 1.2, h: 1.4, sill: 0.4, see: 0.4 }, winround: { k: 'round', w: 0.8, h: 0.8, sill: 1.1, see: 0.75 },
};
// what small things may stand on is anything with a top; people, and furniture with legs, only on these. top: small enough to stand on a table, a shelf or each other
for (const k of ['block', 'cyl', 'steps', 'ramp', 'riser', 'stairs', 'pallet', 'apple']) PROPS[k].plat = 1;
for (const k of ['crate', 'barrel', 'cardboard', 'plasticcrate', 'propane', 'toolchest', 'apple', 'tyre', 'amp', 'generator', 'pallet', 'cone', 'wetfloor']) PROPS[k].top = 1;
// back: it stands with its back to a wall, so a new one turns that way when it comes near one
for (const k of ['sofa', 'sofa2', 'sofa3', 'daybed', 'bed', 'ironbed', 'hospitalbed', 'examtable', 'bunkbed', 'crib', 'nightstand', 'wardrobe', 'dresser', 'tv', 'shelf', 'piano', 'vanity', 'fireplace', 'aquarium', 'cabinet', 'vcabinet', 'woodshelves', 'grandclock', 'mirror',
  'kitchen', 'fridge', 'stove', 'coffeebar', 'whiteboard', 'locker', 'filing', 'drawers', 'printer', 'watercooler', 'serverrack', 'projscreen', 'storeshelf', 'cooler', 'vending', 'atm', 'hanger', 'toilet', 'sink', 'bathtub', 'showerbooth', 'shelfrack', 'acunit', 'backdrop', 'curtain']) PROPS[k].back = 1;
// a seat may go under a table
const SEATS = new Set(['chair', 'stool', 'officechair', 'schoolchair', 'barchair', 'diningchair', 'metalstool', 'monobloc', 'director', 'campchair', 'wheelchair', 'ottoman', 'armchair', 'modernarm', 'bench', 'paintedbench']);
const TABLES = new Set(['table', 'cafe', 'desk', 'dining', 'meeting', 'roundtable', 'schooldesk', 'metaldesk', 'coffee', 'coffeeround', 'sidetable', 'vanity', 'counter', 'coffeebar', 'piano', 'podium', 'register', 'djbooth', 'synth', 'parasol', 'picnic', 'coffeecart']);
// where people sit on a piece (m): [height of the seat under their weight, how far in front of its middle, how many side by side, how far apart],
// or places of its own: at = [across, along, turned by°]. car: the first is the driver's
const SITS = { chair: [0.46], stool: [0.75], officechair: [0.51], schoolchair: [0.5, 0.03], barchair: [0.69, 0.05], diningchair: [0.45, 0.08], metalstool: [0.87], monobloc: [0.44, 0.02], director: [0.49], campchair: [0.36, 0.02], wheelchair: [0.47, 0.04], ottoman: [0.57, 0.11], armchair: [0.5, 0.1], modernarm: [0.49, 0.18],
  sofa: [0.49, 0.13, 3, 0.56], sofa2: [0.37, 0.1, 2, 0.66], sofa3: [0.51, 0.16, 3, 0.52], sofa4: [0.35, 0.03, 2, 0.66], greenchair: [0.44, 0.02], rocking: [0.42, 0.1], lounge: [0.4, 0.28], beanbag: [0.4, 0.12], chchair: [0.65, 0.06], chstool: [0.62, 0.06], chsofa: [0.47, 0.17, 3, 0.66], daybed: { h: 0.47, at: [[0.05, 0.12, 0], [0.65, 0.12, 0]] },
  foldstool: [0.44], plasticstool: [0.43], shopstool: [0.45], barber: [0.75, -0.1], bench: [0.46, 0.02, 3, 0.5], paintedbench: [0.64, 0.05, 2, 0.54], pew: [0.43, 0.04, 3, 0.5], pyeongsang: [0.41, 0.38, 3, 0.6], log: [0.4, 0.02, 3, 0.6], crate: [0.28], milcrate: [0.45, 0, 2, 0.5], toilet: [0.42, 0.08],
  subwayseat: [0.45, 0, 7, 0.45], busseat: [0.47, 0.03, 2, 0.44], planeseat: [0.46, 0.08, 3, 0.5], busstop: { h: 0.45, at: [[0.325, -0.18, 0], [0.9, -0.18, 0], [-0.25, -0.18, 0]] }, swing: { h: 0.46, at: [[-0.6, 0.04, 0], [0.6, 0.04, 0]] },
  booth: { h: 0.45, at: [[0.32, -0.45, 0], [-0.32, -0.45, 0], [0.32, 0.45, 180], [-0.32, 0.45, 180]] }, picnic: { h: 0.46, at: [[0.42, -0.6, 0], [-0.42, -0.6, 0], [0.42, 0.6, 180], [-0.42, 0.6, 180]] },
  bed: { h: 0.52, at: [[0.5, 0.1, 90], [-0.5, 0.1, -90], [0, 0.73, 0]] }, gothbed: { h: 0.42, at: [[0.435, 0.1, 90], [-0.435, 0.1, -90]] }, examtable: { h: 0.58, at: [[-0.01, 0.1, 90], [0.01, 0.1, -90]] },
  car: { car: 1, at: [[-0.37, 0.02, 0], [0.37, 0.02, 0], [0.36, -0.8, 0], [-0.36, -0.8, 0]] } };
// surfaces for drawn floors and blocks; tex = the scanned texture (env/) used in the 3D view
const BMATS = { oak: { name: '원목', rgb: [0.5, 0.36, 0.22], tex: 'floor_oak', rho: 0.3 }, tile: { name: '타일', rgb: [0.84, 0.84, 0.82], tex: 'floor_tile' }, concrete: { name: '콘크리트', rgb: [0.52, 0.52, 0.5], tex: 'floor_concrete' },
  asphalt: { name: '아스팔트', rgb: [0.2, 0.2, 0.21], tex: 'ground_asphalt' }, grass: { name: '잔디', rgb: [0.2, 0.32, 0.12], tex: 'ground_grass' }, sand: { name: '모래', rgb: [0.66, 0.58, 0.42], tex: 'ground_sand' },
  carpet: { name: '카펫', rgb: [0.34, 0.3, 0.3], m: 0.8, pic: 'carpetp', ro: 0.98, bump: 1 }, white: { name: '흰색', rgb: [0.82, 0.81, 0.78] }, dark: { name: '검정', rgb: [0.06, 0.06, 0.07] } };
// paints and coverings beside the first ones (FINISH for walls, BMATS for floors): rho = how much light they give back, worked out from the colour when left out
const SURFS = {
  sage: { name: '세이지', en: 'sage green', g: '페인트', rgb: [0.3, 0.38, 0.27] }, navy: { name: '네이비', en: 'navy blue', g: '페인트', rgb: [0.035, 0.055, 0.12] }, terra: { name: '테라코타', en: 'terracotta', g: '페인트', rgb: [0.5, 0.2, 0.11] }, mustard: { name: '머스터드', en: 'mustard yellow', g: '페인트', rgb: [0.6, 0.38, 0.06] },
  pinkp: { name: '연핑크', en: 'pale pink', g: '페인트', rgb: [0.72, 0.42, 0.4] }, skyp: { name: '하늘색', en: 'light blue', g: '페인트', rgb: [0.32, 0.5, 0.64] }, wine: { name: '와인', en: 'wine red', g: '페인트', rgb: [0.16, 0.02, 0.035] }, black: { name: '무광 검정', en: 'matte black', g: '페인트', rgb: [0.018, 0.018, 0.02] },
  grey18: { name: '18% 그레이', en: 'mid-grey', g: '페인트', rgb: [0.18, 0.18, 0.18] }, chromag: { name: '크로마 그린', en: 'chroma green', g: '페인트', rgb: [0.045, 0.42, 0.075] }, chromab: { name: '크로마 블루', en: 'chroma blue', g: '페인트', rgb: [0.02, 0.09, 0.5] },
  silk: { name: '실크 벽지', en: 'off-white silk wallpaper', g: '벽지', m: 1.06, rgb: [0.758, 0.725, 0.665], ro: 0.72, bump: 1 }, hanji: { name: '한지', en: 'Korean hanji paper', g: '벽지', m: 1, rgb: [0.801, 0.723, 0.557], ro: 0.95, bump: 1 }, wpstripe: { name: '줄무늬 벽지', en: 'blue-grey and cream striped wallpaper', g: '벽지', m: 0.96, rgb: [0.481, 0.493, 0.449], ro: 0.85, bump: 1 },
  damask: { name: '다마스크 벽지', en: 'wine red damask wallpaper', g: '벽지', m: 0.53, rgb: [0.173, 0.022, 0.021], ro: 0.6, bump: 1 }, wpflower: { name: '꽃무늬 벽지', en: 'retro floral wallpaper', g: '벽지', m: 0.8, rgb: [0.711, 0.588, 0.464], ro: 0.85, bump: 1 }, wpleaf: { name: '잎무늬 벽지', en: 'dark green tropical leaf wallpaper', g: '벽지', m: 1.06, rgb: [0.026, 0.093, 0.048], ro: 0.85, bump: 1 },
  wpgeo: { name: '복고 무늬 벽지', en: '1970s orange geometric wallpaper', g: '벽지', m: 0.53, rgb: [0.549, 0.255, 0.105], ro: 0.8, bump: 1 }, wpcloud: { name: '구름무늬 벽지', en: 'sky blue cloud wallpaper', g: '벽지', m: 1.06, rgb: [0.475, 0.633, 0.759], ro: 0.85, bump: 1 }, wpold: { name: '얼룩진 벽지', en: 'stained old wallpaper', g: '벽지', m: 2.5, rgb: [0.213, 0.17, 0.13], ro: 0.92, bump: 0.7 },
  brickred: { name: '붉은 벽돌', en: 'red brick', g: '벽돌 · 타일', m: 1.4, rgb: [0.277, 0.138, 0.086], ro: 0.92, bump: 0.9 }, brickold: { name: '고벽돌', en: 'reclaimed old brick', g: '벽돌 · 타일', m: 1, rgb: [0.161, 0.089, 0.059], ro: 0.92, bump: 0.9 }, brickwhite: { name: '흰 벽돌', en: 'white painted brick', g: '벽돌 · 타일', m: 1.6, rgb: [0.66, 0.65, 0.62], ro: 0.7, bump: 0.5 },
  brickyellow: { name: '노란 벽돌', en: 'buff yellow brick', g: '벽돌 · 타일', m: 1.8, rgb: [0.402, 0.277, 0.173], ro: 0.94, bump: 0.8 }, brickworn: { name: '낡은 벽돌', en: 'crumbling old brick', g: '벽돌 · 타일', m: 1.5, rgb: [0.243, 0.131, 0.066], ro: 0.95, bump: 0.9 }, brickblack: { name: '검은 벽돌', en: 'black brick with pale mortar', g: '벽돌 · 타일', m: 0.9, rgb: [0.125, 0.086, 0.053], ro: 0.8, bump: 0.8 },
  block: { name: '시멘트 블록', en: 'cinder block', g: '벽돌 · 타일', m: 1.8, rgb: [0.299, 0.295, 0.281], ro: 0.95, bump: 0.8 }, subway: { name: '지하철 타일', en: 'white subway tile', g: '벽돌 · 타일', m: 0.6, rgb: [0.759, 0.759, 0.72], ro: 0.08, bump: 1, gl: 1 }, tilesq: { name: '흰 타일', en: 'small white square tile', g: '벽돌 · 타일', m: 0.8, rgb: [0.736, 0.753, 0.742], ro: 0.1, bump: 1, gl: 1 },
  tilegreen: { name: '초록 타일', en: 'glossy green tile', g: '벽돌 · 타일', m: 0.96, rgb: [0.018, 0.069, 0.041], ro: 0.07, bump: 1, gl: 1 }, mosaic: { name: '모자이크 타일', en: 'blue mosaic tile', g: '벽돌 · 타일', m: 0.6, rgb: [0.291, 0.464, 0.541], ro: 0.09, bump: 1, gl: 1 },
  ply: { name: '합판', en: 'plywood', g: '나무', m: 0.9, rgb: [0.261, 0.154, 0.073], ro: 0.75, bump: 0.6 }, woodmix: { name: '조각 목재', en: 'reclaimed wood plank', g: '나무', m: 1.87, rgb: [0.388, 0.226, 0.098], ro: 0.8, bump: 0.8 }, walnut: { name: '월넛', en: 'walnut wood panel', g: '나무', m: 1.7, rgb: [0.157, 0.085, 0.04], ro: 0.5, bump: 0.7 },
  louver: { name: '나무 루버', en: 'vertical wood slat', g: '나무', m: 2, rgb: [0.304, 0.169, 0.083], ro: 0.55, bump: 0.9 }, boardwhite: { name: '흰 판자', en: 'white wood panel', g: '나무', m: 1.8, rgb: [0.7, 0.69, 0.66], ro: 0.6, bump: 0.9 }, boardold: { name: '낡은 판자', en: 'weathered wood plank', g: '나무', m: 2, rgb: [0.123, 0.092, 0.064], ro: 0.9, bump: 0.9 },
  siding: { name: '비늘판', en: 'dark clapboard', g: '나무', m: 2, rgb: [0.134, 0.124, 0.098], ro: 0.85, bump: 0.9 }, boardblue: { name: '벗겨진 파란 판자', en: 'peeling blue painted plank', g: '나무', m: 1, rgb: [0.104, 0.147, 0.153], ro: 0.75, bump: 0.9 }, boardblack: { name: '탄화목', en: 'charred black wood', g: '나무', m: 1.82, rgb: [0.012, 0.012, 0.012], ro: 0.7, bump: 0.9 },
  bamboo: { name: '대나무', en: 'bamboo', g: '나무', m: 2, rgb: [0.242, 0.153, 0.091], ro: 0.6, bump: 0.9 },
  tieconc: { name: '노출 콘크리트', en: 'exposed concrete', g: '콘크리트 · 돌', m: 1.8, rgb: [0.328, 0.321, 0.305], ro: 0.75, bump: 1 }, slabconc: { name: '거푸집 콘크리트', en: 'board-formed concrete', g: '콘크리트 · 돌', m: 2.3, rgb: [0.365, 0.353, 0.34], ro: 0.85, bump: 0.8 }, cement: { name: '시멘트 미장', en: 'bare cement', g: '콘크리트 · 돌', m: 2.5, rgb: [0.3, 0.295, 0.285], ro: 0.85, bump: 0.7 },
  plaster: { name: '회벽', en: 'grey plaster', g: '콘크리트 · 돌', m: 3.2, rgb: [0.52, 0.51, 0.49], ro: 0.92, bump: 0.8 }, stucco: { name: '스타코', en: 'white stucco', g: '콘크리트 · 돌', m: 2, rgb: [0.68, 0.651, 0.629], ro: 0.95, bump: 0.9 }, clay: { name: '황토벽', en: 'earthen clay', g: '콘크리트 · 돌', m: 1.7, rgb: [0.44, 0.255, 0.125], ro: 0.97, bump: 0.9 },
  peel: { name: '벗겨진 페인트', en: 'peeling pink paint', g: '콘크리트 · 돌', m: 1.8, rgb: [0.305, 0.15, 0.109], ro: 0.8, bump: 0.9 }, plasterold: { name: '낡은 회벽', en: 'crumbling white plaster', g: '콘크리트 · 돌', m: 2, rgb: [0.497, 0.492, 0.456], ro: 0.95, bump: 0.9 }, travertine: { name: '트래버틴', en: 'travertine stone', g: '콘크리트 · 돌', m: 1.5, rgb: [0.443, 0.338, 0.194], ro: 0.45, bump: 0.6 },
  marble: { name: '흰 대리석', en: 'white marble', g: '콘크리트 · 돌', m: 2.4, rgb: [0.783, 0.775, 0.76], ro: 0.12, bump: 1, gl: 1 }, marbleb: { name: '검은 대리석', en: 'black marble', g: '콘크리트 · 돌', m: 2.4, rgb: [0.014, 0.013, 0.013], ro: 0.1, bump: 1, gl: 1 }, stone: { name: '돌담', en: 'fieldstone', g: '콘크리트 · 돌', m: 2, rgb: [0.373, 0.297, 0.204], ro: 0.95, bump: 0.9 },
  basalt: { name: '현무암', en: 'dark basalt stone', g: '콘크리트 · 돌', m: 1.8, rgb: [0.086, 0.073, 0.058], ro: 0.95, bump: 0.9 }, slate: { name: '쌓은 판석', en: 'stacked slate stone', g: '콘크리트 · 돌', m: 2, rgb: [0.119, 0.062, 0.031], ro: 0.92, bump: 0.9 }, castle: { name: '성벽', en: 'old castle stone', g: '콘크리트 · 돌', m: 2, rgb: [0.377, 0.244, 0.137], ro: 0.95, bump: 0.9 },
  steel: { name: '스테인리스', en: 'brushed stainless steel', g: '금속', m: 1.2, rgb: [0.603, 0.603, 0.586], ro: 0.33, bump: 1, met: 1 }, brass: { name: '황동', en: 'brushed brass', g: '금속', m: 1.2, rgb: [0.747, 0.476, 0.14], ro: 0.3, bump: 1, met: 1 }, corr: { name: '골함석', en: 'corrugated iron', g: '금속', m: 2, rgb: [0.186, 0.207, 0.206], ro: 0.45, bump: 0.9, met: 0.6 },
  container: { name: '컨테이너', en: 'blue shipping container', g: '금속', m: 1.94, rgb: [0.045, 0.12, 0.26], ro: 0.5, bump: 0.9 }, factory: { name: '녹슨 철골벽', en: 'rusty green corrugated metal', g: '금속', m: 3, rgb: [0.124, 0.185, 0.075], ro: 0.65, bump: 0.9 }, rust: { name: '녹슨 철판', en: 'rusted metal plate', g: '금속', m: 2, rgb: [0.106, 0.074, 0.056], ro: 0.75, bump: 0.7 },
  shutter: { name: '철제 셔터', en: 'metal roller shutter', g: '금속', m: 2, rgb: [0.218, 0.231, 0.242], ro: 0.45, bump: 0.9, met: 0.4 }, plate: { name: '철판', en: 'dark steel plate', g: '금속', m: 2, rgb: [0.09, 0.067, 0.049], ro: 0.55, bump: 0.7, met: 0.4 },
  floorlight: { name: '밝은 마루', en: 'pale oak floorboards', g: '바닥', m: 1.7, rgb: [0.364, 0.241, 0.14], ro: 0.5, bump: 0.6 }, floorpine: { name: '소나무 마루', en: 'orange pine floorboards', g: '바닥', m: 2, rgb: [0.253, 0.1, 0.029], ro: 0.4, bump: 0.6 }, herring: { name: '헤링본 마루', en: 'herringbone parquet', g: '바닥', m: 3.4, rgb: [0.295, 0.164, 0.075], ro: 0.42, bump: 0.6 },
  floorold: { name: '낡은 마루', en: 'worn old floorboards', g: '바닥', m: 3, rgb: [0.106, 0.074, 0.054], ro: 0.85, bump: 0.8 }, vinyl: { name: '노란 장판', en: 'yellow Korean vinyl', g: '바닥', m: 2, rgb: [0.603, 0.386, 0.106], ro: 0.28, bump: 1 }, lino: { name: '무늬 장판', en: 'retro patterned linoleum', g: '바닥', m: 1.99, rgb: [0.439, 0.235, 0.086], ro: 0.35, bump: 0.6 },
  checker: { name: '흑백 타일', en: 'black and white checkered tile', g: '바닥', m: 1.2, rgb: [0.356, 0.342, 0.303], ro: 0.22, bump: 1, gl: 1 }, terrazzo: { name: '테라조', en: 'terrazzo', g: '바닥', m: 1.8, rgb: [0.378, 0.347, 0.291], ro: 0.2, bump: 1 }, limestone: { name: '석재 타일', en: 'large limestone tile', g: '바닥', m: 4, rgb: [0.346, 0.282, 0.211], ro: 0.5, bump: 0.7 },
  cotto: { name: '테라코타 타일', en: 'terracotta tile', g: '바닥', m: 2.08, rgb: [0.095, 0.025, 0.013], ro: 0.6, bump: 0.8 }, hex: { name: '육각 타일', en: 'hexagonal tile', g: '바닥', m: 1.6, rgb: [0.408, 0.333, 0.24], ro: 0.75, bump: 0.8 }, tileold: { name: '낡은 타일', en: 'grimy old tile', g: '바닥', m: 2, rgb: [0.089, 0.076, 0.055], ro: 0.6, bump: 0.9 },
  rubber: { name: '고무 매트', en: 'black rubber mat', g: '바닥', m: 2, rgb: [0.019, 0.02, 0.024], ro: 0.85, bump: 0.7 }, epoxy: { name: '초록 에폭시', en: 'glossy green epoxy', g: '바닥', m: 2.5, rgb: [0.045, 0.2, 0.1], ro: 0.14, bump: 0.25, pic: 'cement' }, epoxyg: { name: '회색 에폭시', en: 'glossy grey epoxy', g: '바닥', m: 2.5, rgb: [0.3, 0.31, 0.32], ro: 0.14, bump: 0.25, pic: 'cement' },
  carpetred: { name: '빨간 카펫', en: 'red carpet', g: '카펫', m: 0.8, rgb: [0.36, 0.018, 0.03], ro: 0.98, bump: 1, pic: 'carpetp' }, carpetbeige: { name: '베이지 카펫', en: 'beige carpet', g: '카펫', m: 0.8, rgb: [0.5, 0.42, 0.32], ro: 0.98, bump: 1, pic: 'carpetp' }, carpetnavy: { name: '남색 카펫', en: 'navy carpet', g: '카펫', m: 0.8, rgb: [0.03, 0.05, 0.12], ro: 0.98, bump: 1, pic: 'carpetp' },
  carpetoff: { name: '사무실 카펫', en: 'dark office carpet', g: '카펫', m: 0.6, rgb: [0.04, 0.041, 0.045], ro: 0.98, bump: 0.8 },
  wetroad: { name: '젖은 아스팔트', en: 'wet asphalt with puddles', g: '야외', m: 4, rgb: [0.033, 0.033, 0.033], ro: 0.4, bump: 0.8, gl: 1 }, paver: { name: '보도블록', en: 'interlocking paving blocks', g: '야외', m: 1.8, rgb: [0.142, 0.081, 0.046], ro: 0.9, bump: 0.8 }, cobble: { name: '돌길', en: 'cobblestones', g: '야외', m: 1.6, rgb: [0.302, 0.275, 0.231], ro: 0.9, bump: 0.9 },
  brickpave: { name: '벽돌길', en: 'brick paving', g: '야외', m: 2, rgb: [0.11, 0.092, 0.075], ro: 0.92, bump: 0.9 }, flagstone: { name: '판석길', en: 'flagstone paving', g: '야외', m: 3.17, rgb: [0.101, 0.11, 0.084], ro: 0.85, bump: 0.8 }, gravel: { name: '자갈', en: 'gravel', g: '야외', m: 2, rgb: [0.339, 0.322, 0.278], ro: 0.97, bump: 0.9 },
  yard: { name: '마사토', en: 'sandy bare ground', g: '야외', m: 2.07, rgb: [0.38, 0.228, 0.131], ro: 0.97, bump: 0.8 }, soil: { name: '흙', en: 'bare soil', g: '야외', m: 2, rgb: [0.099, 0.051, 0.022], ro: 0.97, bump: 0.9 }, snow: { name: '눈', en: 'snow', g: '야외', m: 2, rgb: [0.569, 0.568, 0.579], ro: 0.8, bump: 0.8 },
  leaves: { name: '낙엽', en: 'fallen leaves', g: '야외', m: 3, rgb: [0.295, 0.179, 0.057], ro: 0.95, bump: 0.8 }, deck: { name: '나무 데크', en: 'wooden decking', g: '야외', m: 1.8, rgb: [0.145, 0.043, 0.017], ro: 0.7, bump: 0.8 },
  drapered: { name: '붉은 커튼', en: 'red velvet drapes', g: '천', m: 1.2, rgb: [0.286, 0.003, 0.006], ro: 0.95, bump: 1 }, drapeblack: { name: '검은 천', en: 'black drapes', g: '천', m: 1.2, rgb: [0.01, 0.01, 0.011], ro: 0.98, bump: 1 }, drapewhite: { name: '흰 천', en: 'white drapes', g: '천', m: 1.2, rgb: [0.743, 0.725, 0.68], ro: 0.95, bump: 1 },
  foam: { name: '흡음재', en: 'acoustic foam', g: '천', m: 0.6, rgb: [0.019, 0.019, 0.021], ro: 0.98, bump: 1 },
  texboard: { name: '텍스', en: 'perforated ceiling board', g: '천장', m: 1.2, rgb: [0.784, 0.769, 0.725], ro: 0.95, bump: 1 }, tbar: { name: '시스템 천장', en: 'suspended grid ceiling', g: '천장', m: 1.2, rgb: [0.721, 0.712, 0.677], ro: 0.92, bump: 1 },
};
const SURF_PIC = { cement: [0.3, 0.295, 0.285], carpetp: [0.467, 0.467, 0.467] }; // the mean colour of a picture that several finishes tint
const lumRgb = c => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
// a surface by its key: a wall reads the wall paints first, everything else the floor coverings; '#rrggbb' is a colour of one's own
const surfOf = (key, wall) => { const S = wall ? FINISH[key] || BMATS[key] || SURFS[key] : BMATS[key] || FINISH[key] || SURFS[key]; if (S) return S;
  if (typeof key === 'string' && /^#[0-9a-f]{6}$/i.test(key)) return { name: '직접 고른 색', rgb: hexLin(key), own: 1 }; return null; };
const rhoOf = S => S.rho ?? clamp(lumRgb(S.rgb), 0.03, 0.9);
const MAT0 = { floor: 'oak', steps: 'concrete', ramp: 'concrete', roof: 'terra', rail: 'black' }; // the surface a shape starts with (white otherwise)
const bmatOf = o => surfOf(o.mat) || BMATS[MAT0[o.type]] || SURFS[MAT0[o.type]] || BMATS.white;
// outdoors: a street backdrop — a ring of trees 11–16 m out and buildings from 26 m — so a long lens visibly pulls the background in.
// Fixed layout (seeded), the same for every shot; hidden when a room is set up or the backdrop is switched off.
const BD_TREE = 11, BD_BLDG = 26;
const BGS = { street: '거리', city: '도심', forest: '숲', mountain: '산', sea: '바다', field: '들판', none: '없음' };
const BD_FAR = { street: BD_BLDG, city: 24, forest: 12, mountain: 95, sea: Infinity, field: 70 };
const bgOf = () => hdriOf() ? 'none' : BGS[state.set.bg] ? state.set.bg : 'street';
const bdCaches = {};
const backdropOn = () => !roomInfo() && bgOf() !== 'none';
const inRoom = (p, rm) => rm && p.x > rm.x0 && p.x < rm.x1 && p.z > rm.z0 && p.z < rm.z1 && p.y < rm.h + 0.01;
// every solid in the set as an upright box (yaw follows the subject convention: forward = (sin, cos))
// size of a placed piece: catalogue size × its own scale (sx · sd · sh); windows and doors size their opening and the flat grows to fit
const figBoxes = s => subjKeys(s).map(k => { const sb = s[k], sk = skeleton(k, sb), y = footY(sb); return { id: 'fig' + k, kind: 'fig', cx: sb.x, cz: sb.z, cy: (sk.top + y) / 2, hx: sk.half[0], hy: (sk.top - y) / 2, hz: sk.half[1], yaw: sb.face }; });
/* ---------- lighting ---------- */
// lm = the flux the app's beam model needs at the fixture's widest beam to give the brightness makers measure on the axis (ARRI, Aputure, Kino Flo, Nanlite, Dedolight,
// ETC photometric tables, read Dec 2026; sizes without a table are scaled by power). It is not the lamp's own lumens: the picker shows lux at 3 m instead.
const FIXTURES = [
  { id: 'tung1k', name: '텅스텐 프레넬 1K', K: 3200, lm: 15400, beam: [15, 60], size: 0.15, foc: 'fres', w: 1000 },
  { id: 'tung2k', name: '텅스텐 프레넬 2K', K: 3200, lm: 37400, beam: [15, 60], size: 0.2, foc: 'fres', w: 2000 },
  { id: 'cob300', name: 'LED COB 300W급', K: 5600, lm: 30000, beam: [30, 60], size: 0.2, w: 350 },
  { id: 'cob600', name: 'LED COB 600W급', K: 5600, lm: 74000, beam: [30, 60], size: 0.3, w: 720 },
  { id: 'hmi18', name: 'HMI 1.8K', K: 5600, lm: 119000, beam: [18, 60], size: 0.3, foc: 'par', w: 1800 },
  { id: 'panel', name: 'LED 패널 4×1', K: [2800, 10000], lm: 21600, beam: [105, 105], size: 0.7, w: 250, rgb: true },
  { id: 'tube', name: 'LED 튜브 4ft (일반)', K: [2700, 10000], lm: 4500, beam: [160, 160], size: 1.2, w: 50, rgb: true },
  { id: 'tung650', name: '텅스텐 프레넬 650W', K: 3200, lm: 10100, beam: [15, 60], size: 0.12, foc: 'fres', w: 650 },
  { id: 'tung5k', name: '텅스텐 프레넬 5K', K: 3200, lm: 95800, beam: [12, 55], size: 0.35, foc: 'fres', w: 5000 },
  { id: 'cob120', name: 'LED COB 120W급', K: 5600, lm: 12000, beam: [30, 60], size: 0.15, w: 135 },
  { id: 'cob1200', name: 'LED COB 1200W급', K: 5600, lm: 140000, beam: [30, 55], size: 0.4, w: 1400 },
  { id: 'hmi4k', name: 'HMI 4K 파', K: 5600, lm: 214000, beam: [10, 50], size: 0.4, foc: 'par', w: 4000 },
  { id: 'skypanel', name: 'LED 소프트 패널 (S60급)', K: [2800, 10000], lm: 49600, beam: [110, 110], size: 0.75, w: 450, rgb: true },
  { id: 'kino', name: '형광 4뱅크 4ft (키노급)', K: [3200, 5600], lm: 11100, beam: [110, 110], size: 1.25, w: 220 },
  { id: 'china', name: '차이나볼 (250W 상당)', K: 3200, lm: 4500, beam: [360, 360], size: 0.6, w: 250 },
  { id: 'balloon', name: '벌룬 라이트 2K', K: [3200, 5600], lm: 54000, beam: [360, 360], size: 1.6, w: 2000 },
  { id: 'bulb', name: '실용등 전구 (60W 상당)', K: 2700, lm: 800, beam: [360, 360], size: 0.1, w: 9 },
  { id: 'bulb40', name: '실용등 전구 (40W 상당)', K: 2700, lm: 450, beam: [360, 360], size: 0.09, w: 5 },
  { id: 'bulb100', name: '실용등 전구 (100W 상당)', K: 2700, lm: 1600, beam: [360, 360], size: 0.12, w: 14 },
  { id: 'tung300', name: '텅스텐 프레넬 300W', K: 3200, lm: 4400, beam: [15, 60], size: 0.1, foc: 'fres', w: 300 },
  { id: 'dedo', name: '데도라이트 150W', K: 3200, lm: 4000, beam: [4, 56], size: 0.07, foc: 'dedo', w: 150 },
  { id: 'pavo2', name: '파보튜브 2ft (15X급)', K: [2700, 12000], lm: 2700, beam: [160, 160], size: 0.6, w: 35, rgb: true },
  { id: 'pavo4', name: '파보튜브 4ft (30X급)', K: [2700, 12000], lm: 6000, beam: [160, 160], size: 1.2, w: 70, rgb: true },
  { id: 'pavo8', name: '파보튜브 8ft (60X급)', K: [2700, 12000], lm: 11500, beam: [160, 160], size: 2.4, w: 106, rgb: true },
  { id: 'leko', name: '엘립소이달 750W', K: 3200, lm: 40000, beam: [19, 50], size: 0.12, w: 750, gobo: true },
  { id: 'leko575', name: '엘립소이달 575W', K: 3200, lm: 29000, beam: [19, 50], size: 0.1, w: 575, gobo: true },
  { id: 'tung100', name: '텅스텐 프레넬 100W', K: 3200, lm: 1000, beam: [15, 60], size: 0.06, foc: 'fres', w: 100 },
  { id: 'tung200', name: '텅스텐 프레넬 200W', K: 3200, lm: 2600, beam: [15, 60], size: 0.08, foc: 'fres', w: 200 },
  { id: 'tung10k', name: '텅스텐 프레넬 10K', K: 3200, lm: 190000, beam: [12, 50], size: 0.45, foc: 'fres', w: 10000 },
  { id: 'dedo100', name: '데도라이트 100W', K: 3200, lm: 2600, beam: [4, 56], size: 0.05, foc: 'dedo', w: 100 },
  { id: 'red800', name: '오픈페이스 800W (레드헤드)', K: 3200, lm: 19100, beam: [40, 80], size: 0.15, w: 800 },
  { id: 'blonde2k', name: '오픈페이스 2K (블론드)', K: 3200, lm: 40000, beam: [40, 80], size: 0.25, w: 2000 },
  { id: 'hmi200', name: 'HMI 200W', K: 5600, lm: 10000, beam: [15, 55], size: 0.12, foc: 'fres', w: 200 },
  { id: 'hmi575', name: 'HMI 575W', K: 5600, lm: 29200, beam: [15, 55], size: 0.15, foc: 'fres', w: 575 },
  { id: 'hmi800', name: 'HMI 800W', K: 5600, lm: 46000, beam: [15, 60], size: 0.18, foc: 'par', w: 800 },
  { id: 'hmi12', name: 'HMI 1.2K', K: 5600, lm: 56500, beam: [15, 60], size: 0.22, foc: 'fres', w: 1200 },
  { id: 'hmi25', name: 'HMI 2.5K', K: 5600, lm: 137000, beam: [12, 55], size: 0.3, foc: 'fres', w: 2500 },
  { id: 'hmi6k', name: 'HMI 6K', K: 5600, lm: 390000, beam: [10, 50], size: 0.45, foc: 'par', w: 6000 },
  { id: 'hmi12k', name: 'HMI 12K', K: 5600, lm: 690000, beam: [10, 50], size: 0.55, foc: 'par', w: 12000 },
  { id: 'hmi18k', name: 'HMI 18K', K: 5600, lm: 1036000, beam: [10, 50], size: 0.6, foc: 'par', w: 18000 },
  { id: 'led5', name: 'RGB 포켓 LED 5W', K: [2700, 10000], lm: 420, beam: [120, 120], size: 0.05, w: 5, rgb: true },
  { id: 'led10', name: 'RGB 포켓 LED 10W', K: [2700, 10000], lm: 850, beam: [120, 120], size: 0.08, w: 10, rgb: true },
  { id: 'led30', name: 'LED 30W 바이컬러', K: [2700, 6500], lm: 2200, beam: [30, 60], size: 0.1, w: 30 },
  { id: 'cob60c', name: 'LED COB 컬러 60W급 (60c)', K: [2300, 10000], lm: 4500, beam: [55, 55], size: 0.12, w: 60, rgb: true },
  { id: 'cob150c', name: 'LED COB 컬러 150W급 (150c)', K: [2300, 10000], lm: 11600, beam: [55, 55], size: 0.15, w: 150, rgb: true },
  { id: 'cob300c', name: 'LED COB 컬러 300W급 (300c)', K: [2300, 10000], lm: 20600, beam: [55, 55], size: 0.2, w: 350, rgb: true },
  { id: 'cob600c', name: 'LED COB 컬러 600W급 (600c)', K: [2300, 10000], lm: 44000, beam: [55, 55], size: 0.3, w: 720, rgb: true },
  { id: 'cob60', name: 'LED COB 60W급', K: 5600, lm: 6500, beam: [30, 60], size: 0.12, w: 60 },
  { id: 'cob200', name: 'LED COB 200W급', K: 5600, lm: 20000, beam: [30, 60], size: 0.18, w: 200 },
  { id: 'panel1x1', name: 'LED 패널 1×1', K: [2800, 10000], lm: 4500, beam: [100, 100], size: 0.3, w: 50, rgb: true },
  { id: 'panel2x1', name: 'LED 패널 2×1', K: [2800, 10000], lm: 9000, beam: [100, 100], size: 0.6, w: 100, rgb: true },
  { id: 's30', name: 'LED 소프트 패널 (S30급)', K: [2800, 10000], lm: 25300, beam: [110, 110], size: 0.55, w: 220, rgb: true },
  { id: 's120', name: 'LED 소프트 패널 (S120급)', K: [2800, 10000], lm: 50300, beam: [110, 110], size: 1.2, w: 420, rgb: true },
  { id: 's360', name: 'LED 소프트 패널 (S360급)', K: [2800, 10000], lm: 208300, beam: [110, 110], size: 1.8, w: 1500, rgb: true },
  { id: 'kino2', name: '형광 2뱅크 2ft (키노급)', K: [3200, 5600], lm: 2400, beam: [110, 110], size: 0.6, w: 60 },
  { id: 'balloon4k', name: '벌룬 라이트 4K', K: [3200, 5600], lm: 108000, beam: [360, 360], size: 2.0, w: 4000 },
  { id: 'bulb25', name: '실용등 전구 (25W 상당)', K: 2700, lm: 220, beam: [360, 360], size: 0.08, w: 3 },
  { id: 'bulb150', name: '실용등 전구 (150W 상당)', K: 2700, lm: 2600, beam: [360, 360], size: 0.13, w: 22 },
  { id: 'china60', name: '차이나볼 (60W 상당)', K: 2700, lm: 560, beam: [360, 360], size: 0.45, w: 60 },
  { id: 'china150', name: '차이나볼 (150W 상당)', K: 3000, lm: 2000, beam: [360, 360], size: 0.5, w: 150 },
  { id: 'china500', name: '차이나볼 (500W 상당)', K: 3200, lm: 9500, beam: [360, 360], size: 0.75, w: 500 },
  { id: 'street50', name: '가로등 LED 50W', K: [2200, 5000], lm: 6500, beam: [140, 140], size: 0.25, w: 50 },
  { id: 'street150', name: '가로등 LED 150W', K: [2200, 5000], lm: 19500, beam: [140, 140], size: 0.4, w: 150 },
];
// the output these fixtures had in projects made before schema 11 (see normalizeState): old scenes keep their brightness
const LM_WAS = { tung1k: 12000, tung2k: 25000, cob300: 22000, cob600: 45000, hmi18: 90000, panel: 9000, tube: 1600, tung650: 7800, tung5k: 65000, cob120: 9000, cob1200: 95000, hmi4k: 200000, skypanel: 13000, kino: 10000, china: 3200, balloon: 40000, tung300: 3600, dedo: 1900, pavo2: 850, pavo4: 1700,
  pavo8: 3400, leko: 11000, leko575: 8000, tung100: 1200, tung200: 2400, tung10k: 130000, dedo100: 1250, red800: 12000, blonde2k: 30000, hmi575: 29000, hmi800: 40000, hmi12: 60000, hmi25: 125000, hmi6k: 300000, hmi12k: 600000, hmi18k: 900000, led5: 250, led10: 600,
  cob60c: 4000, cob150c: 10000, cob300c: 18000, cob600c: 38000, cob60: 4500, cob200: 15000, panel1x1: 3000, panel2x1: 6000, s30: 6500, s120: 26000, s360: 52000, balloon4k: 80000, china60: 800, china500: 6400 };
// focusing a light tighter: the share of the flood output that still leaves it. A Fresnel's lamp moves back from the lens and most of its light misses it (about in
// proportion to the beam, all of it from 50°); an HMI PAR's reflector keeps most; a dedolight's two lenses sit between. From the same tables.
const FOCUS = { fres: b => Math.min(1, b / 50), par: (b, max) => Math.min(1, 0.6 + 0.4 * b / max), dedo: (b, max) => Math.min(1, 0.1 + 0.9 * b / max) };
const focusEff = (foc, b, max) => FOCUS[foc] ? FOCUS[foc](b, max) : 1;
// what the picker says about a light's strength: lux on the axis at 3 m (widest beam); bulbs and paper lanterns go by lumens, as on their box
const fixLux = fx => fx.beam[0] >= 360 ? lmTxt(fx.lm) : (v => `3m ${(v >= 1000 ? Math.round(v / 100) * 100 : v >= 100 ? Math.round(v / 10) * 10 : Math.round(v)).toLocaleString('en-US')} lx`)(ENG.cdOfCone(fx.lm, fx.beam[1]) / 9);
// colour: a gel (or an RGB fixture's colour mode) passes these fractions of red, green and blue, so a deep blue costs most of the light
const GELS = { none: { name: '없음' }, red: { name: '빨강', t: [1, 0.04, 0.04] }, orange: { name: '주황', t: [1, 0.35, 0.05] }, yellow: { name: '노랑', t: [1, 0.85, 0.1] },
  green: { name: '초록', t: [0.1, 1, 0.15] }, cyan: { name: '청록', t: [0.05, 0.8, 1] }, blue: { name: '파랑', t: [0.08, 0.2, 1] }, purple: { name: '보라', t: [0.45, 0.08, 1] }, magenta: { name: '마젠타', t: [1, 0.08, 0.7] } };
// RGB fixtures (tubes, soft panels) mix colour in the light itself: hue and saturation over the white set by the colour temperature.
// Unlike a gel they lose little light; only deep blues and violets, where the eye is least sensitive, come out noticeably dimmer.
const hueLin = h => { const f = n => { const k = (n + h / 60) % 6; return 1 - Math.max(0, Math.min(k, 4 - k, 1)); }; return [f(5), f(3), f(1)].map(v => v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); };
// gobo patterns for the ellipsoidal spot: white passes light (window panes, blinds, leaves, a breakup)
const GOBOS = { none: '원형', win: '창문', blind: '블라인드', leaf: '나뭇잎', break: '브레이크업' };
// the catalogue as folders: a category, then a family of fixtures, then its sizes (tag = the short label on the size button)
const FAMILIES = [
  ['텅스텐', '프레넬', ['tung100', 'tung200', 'tung300', 'tung650', 'tung1k', 'tung2k', 'tung5k', 'tung10k']], ['텅스텐', '데도라이트', ['dedo100', 'dedo']],
  ['텅스텐', '오픈페이스', ['red800', 'blonde2k']], ['텅스텐', '엘립소이달 (패턴)', ['leko575', 'leko']],
  ['HMI', 'HMI', ['hmi200', 'hmi575', 'hmi800', 'hmi12', 'hmi18', 'hmi25', 'hmi4k', 'hmi6k', 'hmi12k', 'hmi18k']],
  ['LED', '소형 LED', ['led5', 'led10', 'led30']], ['LED', 'LED COB 데이라이트', ['cob60', 'cob120', 'cob200', 'cob300', 'cob600', 'cob1200']], ['LED', 'LED COB 컬러 (CCT·HSI)', ['cob60c', 'cob150c', 'cob300c', 'cob600c']],
  ['소프트', 'LED 튜브', ['pavo2', 'pavo4', 'pavo8', 'tube']], ['소프트', 'LED 패널', ['panel1x1', 'panel2x1', 'panel']],
  ['소프트', '대형 소프트 패널', ['s30', 'skypanel', 's120', 's360']], ['소프트', '키노플로', ['kino2', 'kino']], ['소프트', '벌룬', ['balloon', 'balloon4k']],
  ['실용등', '전구', ['bulb25', 'bulb40', 'bulb', 'bulb100', 'bulb150']], ['실용등', '차이나볼', ['china60', 'china150', 'china', 'china500']], ['실용등', '가로등', ['street50', 'street150']],
  ['그립', '실크', ['silk44', 'silk66', 'silk88', 'silk1212']], ['그립', '플래그', ['flag1824', 'flag2436', 'flag44']], ['그립', '네트', ['net1s', 'net2s', 'net144', 'net244']],
];
const FIX_TAG = { pavo2: '파보 2ft', pavo4: '파보 4ft', pavo8: '파보 8ft', tube: '일반 4ft', panel1x1: '1×1', panel2x1: '2×1', panel: '4×1', s30: 'S30급', skypanel: 'S60급', s120: 'S120급', s360: 'S360급',
  kino2: '2ft 2뱅크', kino: '4ft 4뱅크', cob60c: '60c', cob150c: '150c', cob300c: '300c', cob600c: '600c', led30: '30W 바이컬러', led5: '5W RGB', led10: '10W RGB' };
const wTxt = w => w >= 1000 ? (w / 1000) + 'K' : w + 'W';
const fixTag = id => FIX_TAG[id] || (GRIPS[id] ? GRIPS[id].tag : /^(bulb|china)/.test(id) ? FIX(id).name.match(/\((\d+W)/)[1] : wTxt(FIX(id).w));
// grip: frames on stands between a light and the set. A silk softens and cuts what passes through (about a stop), a flag throws a
// shadow, a net cuts without softening (single ½ stop, double 1 stop). Sizes in metres (4×4 = 4 ft ≈ 1.2 m).
const GRIPS = { silk44: { name: '실크 4×4', kind: 'silk', w: 1.2, h: 1.2, tag: '4×4' }, silk66: { name: '실크 6×6', kind: 'silk', w: 1.8, h: 1.8, tag: '6×6' },
  silk88: { name: '실크 8×8', kind: 'silk', w: 2.4, h: 2.4, tag: '8×8' }, silk1212: { name: '실크 12×12', kind: 'silk', w: 3.6, h: 3.6, tag: '12×12' },
  flag1824: { name: '플래그 18×24', kind: 'flag', w: 0.45, h: 0.6, tag: '18×24″' }, flag2436: { name: '플래그 24×36', kind: 'flag', w: 0.6, h: 0.9, tag: '24×36″' },
  flag44: { name: '플로피 4×4', kind: 'flag', w: 1.2, h: 1.2, tag: '4×4' },
  net1s: { name: '싱글 네트 18×24', kind: 'net', w: 0.45, h: 0.6, tag: '싱글 18×24″', t: 0.7 }, net2s: { name: '더블 네트 18×24', kind: 'net', w: 0.45, h: 0.6, tag: '더블 18×24″', t: 0.5 },
  net144: { name: '싱글 네트 4×4', kind: 'net', w: 1.2, h: 1.2, tag: '싱글 4×4', t: 0.7 }, net244: { name: '더블 네트 4×4', kind: 'net', w: 1.2, h: 1.2, tag: '더블 4×4', t: 0.5 },
  // made earlier as "black"; read as double nets
  black44: { name: '더블 네트 4×4', kind: 'net', w: 1.2, h: 1.2, tag: '더블 4×4', t: 0.5 }, black88: { name: '더블 네트 8×8', kind: 'net', w: 2.4, h: 2.4, tag: '더블 8×8', t: 0.5 } };
const isGrip = l => !!GRIPS[l.fx];
const fixName = id => GRIPS[id] ? GRIPS[id].name : FIX(id).name;
const FIX = id => FIXTURES.find(f => f.id === id) || FIXTURES[0];
// what goes on the front of a fixture. Beam angle can only be changed where the hardware allows it: a fresnel's spot/flood
// (tungsten, HMI, dedo, open face — through barn doors or a diffusion frame) or a fresnel attachment on a COB; everything else
// has the beam its reflector, box or grid gives it. trans = share of the light that gets through, size = new source size (m).
// keep / of: a grid or egg crate takes only a little from the axis (ARRI measured 1–9 %) and cuts what spreads, so the brightness ahead stays that of the open face (beam `of`).
const MODS = {
  barn: { name: '반도어', trans: 1, size: 0, spot: true }, fdiff: { name: '디퓨전 프레임', trans: 0.6, size: 0.6, spot: true, beamAdd: 25 }, chimera: { name: '소프트박스 (키메라)', trans: 0.45, size: 0.9, beam: 110 },
  refl: { name: '리플렉터 55°', trans: 1, size: 0, beam: 55 }, hyper: { name: '하이퍼 리플렉터 26°', trans: 0.45, size: 0, beam: 26 }, fresatt: { name: '프레넬 어태치', trans: 0.9, size: 0.18, range: [15, 45], foc: 'fres' },
  dome: { name: '소프트박스 (라이트 돔)', trans: 0.5, size: 0.9, beam: 110 }, domegrid: { name: '소프트박스 + 그리드', trans: 0.5, size: 0.9, beam: 45, keep: 0.95, of: 110 }, lantern: { name: '랜턴 (잼볼)', trans: 0.6, size: 0.9, omni: true },
  open: { name: '기본 디퓨저', trans: 1, size: 0 }, grid: { name: '그리드 (허니콤)', trans: 1, size: 0, beam: 50, keep: 0.93 }, pbox: { name: '소프트박스', trans: 0.6, size: 0.4, beam: 100 },
};
const MOD_SETS = { fresnel: ['barn', 'fdiff', 'chimera'], cob: ['refl', 'hyper', 'fresatt', 'dome', 'domegrid', 'lantern'], panel: ['open', 'grid', 'pbox'], tube: ['open', 'grid'] };
const modsFor = fx => MOD_SETS[fixKind(fx.id)] || [];
// illuminance on a horizontal surface (lux) from the sky and sun
const ENVS = {
  studio: { name: '암전', sky: 0, sun: 0, K: 5600 }, night: { name: '도심 야간', sky: 5, sun: 0, K: 4000, dome: 0.15 }, // 5 lx is what lamps and windows around scatter; the city's sky itself is only about 0.15 cd/m²
  magic: { name: '매직아워', sky: 250, sun: 0, K: 4200 }, overcast: { name: '흐린 낮', sky: 12000, sun: 0, K: 6500 },
  blue: { name: '블루아워', sky: 40, sun: 0, K: 9000 }, shade: { name: '그늘', sky: 5000, sun: 0, K: 7500 },
  sun: { name: '맑은 낮', sky: 15000, sun: 90000, K: 5600, az: 140, el: 45 },
};
// ISO / EI steps a camera offers, by the profile named in its row (iso: '…'). native = the base sensitivity, or the pair, that the maker
// states for log / RAW video (α7S III and ZV-E1: the pair measured by CineD). A camera whose base could not be confirmed uses a plain list
// with nothing marked: no borrowed number. Read Dec 2026.
const isoP = (native, list, ei) => ({ list, native, ...(ei ? { ei: true } : {}) });
const ISO_PHOTO = [100, 200, 400, 800, 1600, 3200, 6400];
const CAMERA_ISO = {
  arri64: isoP([800], [160, 200, 400, 800, 1600, 3200, 6400], true), arri32: isoP([800], [160, 200, 400, 800, 1280, 1600, 3200], true), arri65: isoP([800], [200, 400, 800, 1280, 1600, 3200], true),
  venice: isoP([500, 2500], [250, 500, 1000, 2000, 2500, 5000, 10000]), dual32: isoP([800, 3200], [200, 400, 800, 1600, 3200, 6400]), dual40: isoP([800, 4000], [200, 400, 800, 1600, 4000, 8000]),
  dual50: isoP([800, 5000], [200, 400, 800, 1600, 5000, 10000]), dual25: isoP([800, 2500], [200, 400, 800, 1600, 2500, 5000]), fx: isoP([800, 12800], [200, 400, 800, 1600, 3200, 6400, 12800]),
  a7s: isoP([640, 12800], [160, 320, 640, 1600, 3200, 6400, 12800]), f55: isoP([1250], [320, 640, 1250, 2500, 5000]), f5: isoP([2000], [500, 1000, 2000, 4000, 8000]),
  ctriple: isoP([800, 3200, 12800], [200, 400, 800, 1600, 3200, 6400, 12800]), c50: isoP([800, 6400], [200, 400, 800, 1600, 3200, 6400, 12800]), c800: isoP([800], [160, 400, 800, 1600, 3200, 6400]),
  c850: isoP([850], [320, 640, 850, 1600, 3200, 6400]), bmdual: isoP([400, 3200], [100, 200, 400, 800, 1600, 3200, 6400]), bm800: isoP([800], [200, 400, 800, 1600, 3200]),
  bmold: isoP([800], [200, 400, 800, 1600]), bm4k400: isoP([400], [200, 400, 800]), red: isoP([800], [250, 400, 800, 1600, 3200]), gemini: isoP([800, 3200], [250, 400, 800, 1600, 3200, 6400]),
  red1600: isoP([1600], [400, 800, 1600, 3200, 6400]), lumix: isoP([640, 4000], [160, 320, 640, 1600, 4000, 6400]), leicalow: isoP([200, 640], [100, 200, 400, 640, 1600, 3200, 6400]),
  sl3s: isoP([400, 2500], [100, 200, 400, 800, 2500, 6400]), sl2: isoP([400], [100, 200, 400, 800, 1600, 3200, 6400]), sigmafp: isoP([100, 3200], [100, 200, 400, 800, 1600, 3200, 6400]),
  xh2s: isoP([1250], [640, 1250, 2500, 5000, 12800]), kine8: isoP([640, 2560], [320, 640, 1280, 2560, 5120]), kinelf: isoP([800, 5120], [400, 800, 1600, 3200, 5120]),
  e2dual12: isoP([400, 1250], [200, 400, 800, 1250, 2500, 5000]), e2dual25: isoP([400, 2500], [200, 400, 800, 1600, 2500, 5000]), e2m4: isoP([500, 2500], [250, 500, 1000, 2500, 5000]),
  photo: isoP([], ISO_PHOTO), phone: isoP([], [50, 100, 200, 400, 800, 1600]), film: isoP([], [50, 200, 250, 500]), d16: isoP([], [100, 200, 400, 800]), ember: isoP([], [100, 200, 400]), phantom: isoP([], [250, 400, 640, 1000, 1250]),
};
const isoInfo = () => { const S = state.sensor || SENSORS[0]; return CAMERA_ISO[S.iso] || { list: ISOS, native: [] }; };
const isoNear = (want, info = isoInfo()) => info.list.reduce((b, x) => Math.abs(Math.log(x / want)) < Math.abs(Math.log(b / want)) ? x : b, info.list[0]);
const ISOS = [200, 400, 800, 1280, 1600, 3200], SHUTTERS = [360, 270, 180, 90, 45], NDS = [0, 1, 2, 3, 4, 5, 6, 7], WBS = [2700, 3200, 4300, 5600, 6500], FPS_LIST = [23.976, 24, 25, 29.97, 30, 48, 50, 60, 120];
const fpsNow = () => (state && state.fps) || 24;
const shutterSpeed = deg => Math.round(fpsNow() * 360 / deg);
const kelvinCss = K => { const c = kelvinRGB(K), m = Math.max(...c); return `rgb(${c.map(v => enc(v / m)).join(',')})`; };
const tone = x => { x = Math.max(0, x); return x * (1 + x / 9) / (1 + x); }; // soft shoulder, clips about 5.5 stops over 18%
const enc = v => { v = clamp(v, 0, 1); return Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); };
/* ---------- the sun: position from date and time (Seoul), daylight from the sun's height and the weather ---------- */
const LAT = 37.57, LON = 126.98; // 서울. Korea runs on UTC+9 (135°E), so solar noon is about 12:32
const SEASONS = [['spring', '봄', 4], ['summer', '여름', 7], ['autumn', '가을', 10], ['winter', '겨울', 1]];
const WEATHER = { clear: '맑음', partly: '구름 조금', overcast: '흐림' };
const dayOf = month => Math.round((month - 1) * 30.44 + 21); // 21st of the month
const lerpK = (pts, x) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const t = (x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]); return Math.round(pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t); } return pts[pts.length - 1][1]; };
const hhmm = h => `${Math.floor(h)}:${String(Math.round(h % 1 * 60) % 60).padStart(2, '0')}`;
const compass = a => ['북', '북동', '동', '남동', '남', '남서', '서', '북서'][Math.round(((a % 360) + 360) % 360 / 45) % 8];
const TODS = { dawn: '새벽', morning: '오전', noon: '한낮', afternoon: '오후', golden: '골든아워', blue: '블루아워', night: '밤', studio: '실내 조명만' };
const TOD_EN = { dawn: 'dawn, first light just before sunrise', morning: 'morning, low clean sunlight', noon: 'midday, high overhead sun', afternoon: 'afternoon sun',
  golden: 'golden hour, low warm sun just above the horizon', blue: 'blue hour just after sunset, deep blue sky, no direct sun', night: 'night', studio: 'interior lit only by film lights, no daylight' };
// new rooms start without the sun: its hard light blew out everything outside the set. The sky stays, soft, by the time of day.
const SKY_ONLY = { shade: 1, overcast: 1, magic: 1 };
// the line every output shares (monitor, board, shot list): e.g. "골든아워 · 10월 · 맑음"
const todLabel = (set = state.set) => { const hd = hdriOf(set); if (hd) return `HDRI · ${hd.name}`; if (set.sun && !set.sun.on && SKY_ONLY[set.env]) return ENVS[set.env].name + ' · 해 없음'; const t = todOf(set); return t === 'night' || t === 'studio' ? TODS[t] : `${TODS[t]} · ${set.sun.month}월 · ${WEATHER[set.sun.wx || 'clear']}`; };
// the same light in the words of a prompt. A set lit by the sky alone is told by that sky, never by the sunshine of the hour; under a closed sky no sun is spoken of either
const SKY_WORDS = { shade: ['낮, 그늘의 부드러운 하늘빛, 직사광 없음', 'daytime in open shade, soft skylight, no direct sun'], overcast: ['흐린 낮, 고르고 부드러운 빛, 직사광 없음', 'overcast daytime, soft even light, no direct sun'],
  magic: ['매직아워, 부드러운 노을빛 하늘, 직사광 없음', 'magic hour, soft glowing sky, no direct sun'] };
const TOD_GREY = { dawn: 'dawn', morning: 'morning', noon: 'midday', afternoon: 'afternoon', golden: 'early evening just before sunset', blue: 'blue hour just after sunset' };
const timeWords = (ko, set = state.set) => { const hd = hdriOf(set); if (hd) return ko ? '그곳의 실제 빛' : 'the natural light of the place'; if (set.sun && !set.sun.on && SKY_ONLY[set.env]) return SKY_WORDS[set.env][ko ? 0 : 1]; const t = todOf(set), wx = (set.sun && set.sun.wx) || 'clear', day = t !== 'night' && t !== 'studio';
  if (ko) return day ? `${TODS[t]}, ${WEATHER[wx]}${wx === 'overcast' ? ', 직사광 없음' : ''}` : TODS[t]; return !day ? TOD_EN[t] : wx === 'overcast' ? `${TOD_GREY[t]}, overcast sky, no direct sun` : `${TOD_EN[t]}, ${wx === 'partly' ? 'scattered clouds' : 'clear sky'}`; };
const envNow = () => hdriEnv() || (state.set.sun && state.set.sun.on ? sunEnv(state.set.sun) : (ENVS[state.set.env] || ENVS.studio));
// lights belong to the shot, like the camera: each shot keeps its own rig of fixtures (a new shot starts from the current one's)
const shotLights = (s = cur()) => s.lights || (s.lights = []);
const lux = E => 0.2126 * E[0] + 0.7152 * E[1] + 0.0722 * E[2];
const FLOOR_ALB = { room: [0.32, 0.24, 0.17], out: [0.2, 0.2, 0.19] };
const ALB = { A: [0.25, 0.33, 0.45], B: [0.45, 0.34, 0.24], skin: [0.5, 0.36, 0.28] };
const heatCol = lx => { const t = clamp(Math.log10(Math.max(1, lx)) / 4, 0, 1), hue = 250 - t * 250; return `hsl(${hue},85%,${35 + t * 20}%)`; }; // 1 lux blue → 10,000 lux red
// 간편 모드 lighting: lights by what they do, not by fixture — each one placed where that light usually goes around the person
const SIMPLE_LIGHTS = [
  { k: 'key', name: '주 조명', desc: '인물을 밝히는 크고 부드러운 빛', fx: 'cob300', mod: 'dome', ang: -45, dist: 2.3, y: 2.1, dim: 0.45 },
  { k: 'fill', name: '보조광', desc: '반대쪽 그림자를 옅게', fx: 'panel1x1', mod: 'open', ang: 55, dist: 2.6, y: 1.8, dim: 0.45 },
  { k: 'back', name: '역광', desc: '머리 · 어깨 테두리를 밝게', fx: 'cob120', mod: 'refl', ang: 160, dist: 2.2, y: 2.5, dim: 0.4 },
  { k: 'bg', name: '배경 조명', desc: '인물 뒤 배경을 밝게', fx: 'tube', mod: 'open', ang: 180, dist: 3.4, y: 1.3, dim: 0.25, free: true },
  { k: 'lamp', name: '스탠드', desc: '화면에 보이는 실내등', fx: 'bulb', ang: 120, dist: 1.5, y: 1.0, dim: 1, free: true },
  { k: 'SUN', name: '햇빛', desc: '시간 · 날씨' }];
const simpleOf = l => l && l.role && SIMPLE_LIGHTS.find(x => x.k === l.role);
const LIGHT_KO = { bulb: '전구', china: '종이 등', balloon: '풍선 조명', tube: '막대 조명', panel: '패널 조명', street: '가로등', leko: '스포트라이트', fresnel: '스포트라이트' };
const lightLabel = l => isPro() || GRIPS[l.fx] ? fixName(l.fx).replace(/ \(.*\)/, '') : simpleOf(l) ? simpleOf(l).name : LIGHT_KO[fixKind(l.fx)] || '조명'; // 간편 모드: by what it does, or by what it is
const kfShot = () => kf === 'end' && state.shots.find(x => x.id === kfId);
const MOVING = { dollyin: 1, dollyout: 1, track: 1, arc: 1, crane: 1, craned: 1, zoom: 1, zoomout: 1, rack: 1, pan: 1, tilt: 1, whip: 1 };
// 무빙 is no panel: its button opens the bar over the picture, the start and the end are set there, and the move takes its name from the two (moveKind)
var moveOn = false;
const kfShown = s => !!s.end && (!!MOVING[s.move] || (kf === 'end' && kfId === s.id) || canon(() => endDiffers(state.shots.find(x => x.id === s.id) || s)));
const ease = (s, t) => s.ease === 'linear' ? t : t * t * (3 - 2 * t);
const hasEnd = s => !!s.end;
const eventTxt = ev => ev.map(x => `${castName(x.k)} 프레임 ${x.out ? '아웃' : '인'} ${fmt(x.t, 1)}초`).join(' · ');
const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
/* ---------- renderer (shared by monitor, thumbnails and 3D set) ---------- */
/* ---------- 3D models: faces built in a local frame (r = right, u = up, f = forward), real-world sizes in metres ---------- */
const KEYL = norm({ x: 0.45, y: 0.8, z: 0.35 }); // fixed key light for the unlit 3D set view
const flatCol = (rgb, n) => { const k = 0.42 + 0.58 * Math.max(0, dot(n, KEYL)); return `rgb(${rgb.map(v => enc(clamp(v * k * 1.3, 0, 1))).join(',')})`; };
// emitting surfaces: clipped and tinted by colour temperature (after white balance on the lit monitor)
const emitCol = (m, L) => { if (L && L.fc) return '#e53935'; const c = L ? m.col : kelvinRGB(m.emit), mx = Math.max(...c), g = (m.dim || 1) * (L ? 5 : 1.7);
  return `rgb(${c.map(v => enc(tone(v / mx * g))).join(',')})`; };
const frm = (P, r, u, f) => ({ P, r, u, f });
const mul3 = (v, k) => ({ x: v.x * k, y: v.y * k, z: v.z * k });
const yawFrame = (P, yaw) => { const c = Math.cos(yaw * DEG), sn = Math.sin(yaw * DEG); return frm(P, { x: c, y: 0, z: -sn }, UP, { x: sn, y: 0, z: c }); };
const dirFrame = (P, D) => { const f = norm(D), r = norm(Math.abs(f.y) > 0.985 ? { x: 1, y: 0, z: 0 } : cross(UP, f)); return frm(P, r, cross(f, r), f); };
const fp3 = (F, x, y, z) => ({ x: F.P.x + F.r.x * x + F.u.x * y + F.f.x * z, y: F.P.y + F.r.y * x + F.u.y * y + F.f.y * z, z: F.P.z + F.r.z * x + F.u.z * y + F.f.z * z });
const fv3 = (F, x, y, z) => ({ x: F.r.x * x + F.u.x * y + F.f.x * z, y: F.r.y * x + F.u.y * y + F.f.y * z, z: F.r.z * x + F.u.z * y + F.f.z * z });
const BOXF = [[0, 3, 2, 1, 0, 0, -1], [4, 5, 6, 7, 0, 0, 1], [0, 4, 7, 3, -1, 0, 0], [1, 2, 6, 5, 1, 0, 0], [3, 7, 6, 2, 0, 1, 0], [0, 1, 5, 4, 0, -1, 0]];
const MAT = { metal: { rgb: [0.5, 0.51, 0.53] }, black: { rgb: [0.035, 0.037, 0.04] }, body: { rgb: [0.13, 0.135, 0.145] }, grey: { rgb: [0.24, 0.245, 0.25] }, wood: { rgb: [0.42, 0.3, 0.2], tex: 'wood' } };
const hashRnd = str => { let h = 2166136261; for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };
// light fixtures with their stand (or a ceiling pipe when they hang near the ceiling)
const fixKind = id => ({ tung650: 'fresnel', tung1k: 'fresnel', tung2k: 'fresnel', tung5k: 'fresnel', hmi18: 'fresnel', hmi4k: 'fresnel', cob120: 'cob', cob300: 'cob', cob600: 'cob', cob1200: 'cob', cob60c: 'cob', cob150c: 'cob', cob300c: 'cob', cob600c: 'cob', led30: 'cob', panel: 'panel', skypanel: 'panel', kino: 'panel', tube: 'tube', pavo2: 'tube', pavo4: 'tube', pavo8: 'tube', bulb: 'bulb', bulb40: 'bulb', bulb100: 'bulb', tung300: 'fresnel', dedo: 'fresnel', leko: 'leko', leko575: 'leko', tung100: 'fresnel', tung200: 'fresnel', tung10k: 'fresnel', dedo100: 'fresnel', red800: 'fresnel', blonde2k: 'fresnel',
  hmi200: 'fresnel', hmi575: 'fresnel', hmi800: 'fresnel', hmi12: 'fresnel', hmi25: 'fresnel', hmi6k: 'fresnel', hmi12k: 'fresnel', hmi18k: 'fresnel', panel1x1: 'panel', panel2x1: 'panel', led5: 'panel', led10: 'panel', s30: 'panel', s120: 'panel', s360: 'panel', kino2: 'panel',
  balloon4k: 'balloon', bulb25: 'bulb', bulb150: 'bulb', china60: 'china', china150: 'china', china500: 'china', china: 'china', balloon: 'balloon', street50: 'street', street150: 'street' }[id] || 'cob');
// the move drawn over the frame, pointing the way it really goes (from the shot's start and end; without an end, the usual way)
/* ---------- composition guides over the picture (the monitor's 구도 button) ---------- */
// thirds · phi grid (0.382 / 0.618) · diagonals with their reciprocals (dynamic symmetry) · golden triangles · golden spiral (fitted to the frame,
// four ways round) · centre and symmetry · action/title safe (93 % / 90 %). `flip` turns the spiral and triangles: 0–3.
const GUIDES = [['thirds', '3분할'], ['phi', '황금비'], ['diag', '대각선'], ['tri', '황금 삼각형'], ['spiral', '황금나선'], ['center', '중앙 · 대칭'], ['safe', '안전 영역'], ['none', '끄기']];
const PHI = (1 + Math.sqrt(5)) / 2;
// how the guide lines look: colour and strength (연하게 / 보통 / 진하게), so they read on a bright or a dark picture
const GUIDE_COLS = [['#FFFFFF', '흰색'], ['#111111', '검정'], ['#FFD43B', '노랑'], ['#3BE8FF', '청록'], ['#FF4FD8', '분홍'], ['#5CFF6A', '초록']];
const GUIDE_STR = [[0.34, 1, '연하게'], [0.6, 1, '보통'], [1, 1.8, '진하게']];
/* ---------- the looks a picture can be graded to. con: contrast about middle grey · s, o, p: slope, offset and power of red, green and blue · sat: saturation (the four of an ASC CDL) ·
   hal: halation, the red light that bright spots throw back from a film's base into the layer round them. The light, the meters and false colour come before it and never change with it ---------- */
const LOOKS = [
  { k: 'std', name: '표준' },
  { k: 'film', name: '필름', con: 1.1, s: [1.012, 1, 0.98], o: [-0.006, 0, 0.008], sat: 1.05, hal: 0.02, en: 'colour negative film look, soft highlight roll-off, faint halation' },
  { k: 'teal', name: '틸 앤 오렌지', con: 1.22, s: [1.17, 1.01, 0.8], o: [-0.075, 0.004, 0.08], sat: 1.12, hal: 0.012, en: 'teal and orange colour grade' },
  { k: 'gold', name: '골든', con: 1.08, s: [1.07, 1, 0.86], o: [0.004, 0, -0.008], sat: 1.08, hal: 0.03, en: 'warm golden colour grade' },
  { k: 'cold', name: '콜드', con: 1.12, s: [0.93, 1, 1.06], o: [-0.006, 0, 0.018], sat: 0.8, hal: 0, en: 'cold blue desaturated colour grade' },
  { k: 'bleach', name: '블리치 바이패스', con: 1.5, sat: 0.42, hal: 0, en: 'bleach bypass look, high contrast, muted colours' },
  { k: 'mono', name: '흑백', con: 1.2, sat: 0, hal: 0.015, en: 'black and white film' }];
const lookNow = () => { const L = state.look; return { L: LOOKS.find(x => x.k === (L && L.k)) || LOOKS[1], v: L && L.v >= 0 && L.v <= 1 ? +L.v : 1 }; }; // a project without one is graded as film
const GRADE0 = { edge: 0, rim: 1, iris: [0, 0, 1, 0], gCon: 1, gSat: 1, gHal: 0, gS: [1, 1, 1], gO: [0, 0, 0], gP: [1, 1, 1] };
function gradeU() { const { L, v } = lookNow(), m = (a, b) => a + ((b ?? a) - a) * v, m3 = (a, b) => [0, 1, 2].map(i => m(a, b && b[i])); return { gCon: m(1, L.con), gSat: m(1, L.sat), gHal: m(0, L.hal), gS: m3(1, L.s), gO: m3(0, L.o), gP: m3(1, L.p) }; }
const POST_VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const POST_LIB = `
precision highp float;
#if __VERSION__ >= 300
#define look(s, u) textureLod(s, u, 0.) // said outright, so that a loop that ends early needs no working out of slopes
#else
#define look(s, u) texture2D(s, u)
#endif
uniform vec3 gS, gO, gP; uniform float gCon, gSat, gHal;
uniform sampler2D tCol, tDep, tTile, tSoft, tOwn, tFore, tBloom; uniform vec2 renTan, area, size, res, grid; uniform float v, tD, k, rc, distort, expo, fc, nearZ, farZ, blur, fmm, Nst, smm, pxmm, maxR, vig, circR, sq, circOn, looks, film, noise, edge, rim; uniform vec4 iris;
varying vec2 vUv;
float gN(float p){ return p <= rc ? p * (1. + k * p * p) : rc * (1. + k * rc * rc) + (p - rc) * max(.05, 1. + 3. * k * rc * rc); }
float sl(float p){ return p <= rc ? 1. + 3. * k * p * p : max(.05, 1. + 3. * k * rc * rc); }
vec2 toUv(vec2 X){ float r = length(X); vec2 tn = X / v;
  if (distort > .5 && r > 1e-5) { float t = r / (v * tD), p = t; for (int i = 0; i < 6; i++) { p -= (gN(p) - t) / sl(p); p = max(p, 0.); } tn = X / r * p * tD; }
  return tn / renTan * .5 + .5; }
bool off(vec2 uv){ return uv.x < 0. || uv.x > 1. || uv.y < 0. || uv.y > 1.; }
float linZ(float d){ float z = d * 2. - 1.; return 2. * nearZ * farZ / (farZ + nearZ - z * (farZ - nearZ)); }
float cocAt(float dm){ return min(maxR, .5 * fmm * fmm / (Nst * (smm - fmm)) * abs(dm - smm) / dm * pxmm); }
float dep(vec2 uv){ return linZ(look(tDep, uv).x) * 1000.; }
float tn1(float x){ x = max(x, 0.); return x * (1. + x / 9.) / (1. + x); }
float enc(float c){ c = clamp(c, 0., 1.); return c <= .0031308 ? c * 12.92 : 1.055 * pow(c, 1. / 2.4) - .055; }
vec3 fcol(float y){ float st = log2(max(1e-7, y) / .18);
  if (st < -6.) return vec3(.42,.17,.57); if (st < -4.5) return vec3(.18,.37,.82); if (st > 5.3) return vec3(.9,.22,.21); if (st > 4.5) return vec3(.95,.83,.23);
  if (st > .7 && st < 1.5) return vec3(.93,.47,.72); if (abs(st) < .35) return vec3(.25,.68,.35); float g = enc(tn1(y)); return vec3(g); }
// how a film or a camera's sensor hands on brightness: bright colours turn pale before they clip (AgX), greys stay grey, colours of middling light keep their own. 18% grey lands where the plain curve puts it
vec3 filmic(vec3 c){
  c = mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104) * c; c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.5, 0., 1.);
  vec3 a = c * c, b = a * a; c = pow(max(15.5 * b * a - 40.14 * b * c + 31.96 * b - 6.868 * a * c + .4298 * a + .1191 * c - .00232, 0.), vec3(1.22));
  float l = dot(c, vec3(.2126, .7152, .0722)); c = l + (c - l) * 1.22;
  return clamp(mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116) * c, 0., 1.); }
// the grade: contrast about middle grey, then slope, offset and power for each channel, then saturation (ASC CDL's order), on the picture as it is shown. Middle grey keeps its brightness
vec3 grade(vec3 c){ const float p = .435; vec3 x = mix(1. - (1. - p) * pow(max((1. - c) / (1. - p), 0.), vec3(gCon)), p * pow(c / p, vec3(gCon)), step(c, vec3(p)));
  x = pow(max(x * gS + gO, 0.), gP); float l = dot(x, vec3(.2126, .7152, .0722)); return clamp(l + (x - l) * gSat, 0., 1.); }
float grit(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec4 finish(vec3 c, vec2 X){ vec3 o;
  if (film > .5) { vec2 u = toUv(X); vec3 b = vec3(0.), h = vec3(0.); for (int i = 1; i < 7; i++) { vec3 t = textureLod(tBloom, u, float(i)).rgb; b += t; if (i > 1 && i < 4) h += clamp(t * expo - 1.5, 0., 3.); } // the glass of a lens scatters about 2% of the light over the picture (veiling glare, 1 to 3% in cine lenses)
    o = grade(filmic((mix(c, b / 6., .02) * expo + h * vec3(1., .28, .08) * gHal) * 1.05)) + (grit(gl_FragCoord.xy) + grit(gl_FragCoord.yx + 71.7) - 1.) * noise; }
  else { c *= expo; if (fc > .5) o = fcol(dot(c, vec3(.2126, .7152, .0722))); else o = vec3(enc(tn1(c.r)), enc(tn1(c.g)), enc(tn1(c.b))); }
  if (circOn > .5) { float e = length(vec2(X.x / sq, X.y)) / circR; o *= 1. - smoothstep(.9, 1.06, e); }
  vec2 q = X / area; o *= 1. - vig * dot(q, q) * 1.6;
  return vec4(o, 1.); }`;
const POST_FS = POST_LIB + `
void main(){
  vec2 X = (vUv - .5) * area; vec2 uv = toUv(X);
  if (off(uv)) { gl_FragColor = vec4(0., 0., 0., 1.); return; }
  vec3 c = texture2D(tCol, uv).rgb;
  if (blur > .5) { float dC = dep(uv), R0 = min(cocAt(dC), maxR * .23); // only where a device cannot draw brighter than white: a plain blur in one step (DOF_FS does it everywhere else)
    if (R0 > .7) { vec3 acc = c; float ws = 1.; vec2 sc = 1. / (pxmm * v * renTan * 2.);
      for (int i = 0; i < 28; i++) { float fi = float(i) + .5, r = sqrt(fi / 28.) * R0, a = fi * 2.39996; vec2 su = uv + vec2(cos(a), sin(a)) * r * sc;
        float dS = dep(su), w = dS > dC * .97 ? 1. : clamp(cocAt(dS) - r + 1.5, 0., 1.); acc += texture2D(tCol, su).rgb * w; ws += w; }
      c = acc / ws; } }
  gl_FragColor = finish(c, X);
}`;
// Before the lens: 0 how much of the light round it a corner loses to what stands close by, seen from the depth of the picture · 1 that, smoothed along each surface, taken from the soft light alone: alpha tells how much of a colour came straight from a lamp or the sun · 2 the bright picture alone at half its size, for the glow
const FILM_FS = POST_LIB + `
uniform sampler2D tNook; uniform vec2 nook;
vec3 at3(vec2 u){ return vec3((u * 2. - 1.) * renTan, 1.) * linZ(look(tDep, u).x); }
#if STEP == 0
void main(){ vec2 u = vUv, e = 1. / size; vec3 P = at3(u); if (P.z > 40.) { gl_FragColor = vec4(1.); return; }
  vec3 r = at3(u + vec2(e.x, 0.)) - P, l = P - at3(u - vec2(e.x, 0.)), t = at3(u + vec2(0., e.y)) - P, b = P - at3(u - vec2(0., e.y)), N = normalize(cross(abs(t.z) < abs(b.z) ? t : b, abs(r.z) < abs(l.z) ? r : l));
  vec3 T = normalize(cross(N, abs(N.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), B = cross(N, T); float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), o = 0.;
  for (int i = 0; i < TAPS; i++) { float f = (float(i) + .5) / float(TAPS), a = (float(i) * .618034 + n) * 6.2831853, z = sqrt(1. - fract(float(i) * .754878 + n)), s = sqrt(1. - z * z), R = mix(.015, .55, f * f); vec3 S = P + (T * cos(a) * s + B * sin(a) * s + N * z) * R + N * .004;
    vec2 q = S.xy / S.z / renTan * .5 + .5; if (off(q)) continue; float d = S.z - linZ(look(tDep, q).x); o += step(.003 + P.z * .001, d) * smoothstep(1., .3, d / (R + .25)); }
  gl_FragColor = vec4(1. - o / float(TAPS)); }
#elif STEP == 1
void main(){ float z = linZ(look(tDep, vUv).x), s = 0., w = 0.; for (int j = -WIDE; j <= WIDE; j++) for (int i = -WIDE; i <= WIDE; i++) { vec2 q = vUv + vec2(float(i), float(j)) / nook; float g = max(0., 1. - abs(linZ(look(tDep, q).x) - z) / (.02 * z)) + 1e-4; s += look(tNook, q).r * g; w += g; }
  vec4 c = look(tCol, vUv); float a = clamp(s / w, 0., 1.); a = a / (1. - .45 * (1. - a)); gl_FragColor = vec4(c.rgb * mix(a, 1., clamp(c.a, 0., 1.)), 1.); } // what stands close by hands on some light itself (its share .45)
#else
void main(){ gl_FragColor = vec4(min(look(tCol, vUv).rgb, 60. / max(expo, 1e-6)), 1.); }
#endif`;
// The blur of a lens. A point at depth d makes a disc of radius cocAt(d) on the sensor, and a place in the picture shows the mean of the discs that cover it, what is nearer before what is farther. In steps (PASS):
// 0 how far the blur of what stands before the focus reaches, tile by tile · 1 that, told to every tile it reaches · 2 the blurred things beyond the focus alone, in coarser and coarser pictures · 3 each place's own surface with what is behind it · 4 what is blurred before the focus, laid over all · 5 the whole
// Each place takes `looks` samples, the 8 × 8 places round it others in between, and step 5 takes their mean: as smooth as 64 times as many. A sample is one drawn dot, colour and depth alike, so no bright edge leaks into the blur behind it;
// for a large disc its colour comes from step 2, as coarse as the samples lie apart, so that a small light becomes an even disc and not a cloud of dots
const DOF_FS = POST_LIB + `
#define ROUND 6.2831853
#define LUM vec3(.2126, .7152, .0722)
vec2 dot1(vec2 uv){ return (floor(uv * size) + .5) / size; }
vec2 atPx(vec2 q){ return toUv((q / res - .5) * area); }
float order2(vec2 a){ a = floor(a); return fract(a.x / 2. + a.y * a.y * .75); }
vec2 turn(float R){ vec2 q = gl_FragCoord.xy; float b = (order2(q * .25) * .25 + order2(q * .5)) * .25 + order2(q), k = smoothstep(2., 5., R); return vec2(ROUND * b * k, mix(.5, fract(b * 39.5541753 + .5), k)); } // neighbours look as differently as they can (an ordered 8 × 8 square); a small disc is seen whole from every place, and needs no such mean after it
float even(float R){ return clamp((R - 2.) * .12, 0., 1.); }
float many(float R){ return min(looks, ceil(8. + R * R * 2.)); } // a small disc needs few samples
// how far the opening reaches in one direction (LENS_IRIS, irisShape), 1 where it is round; what is nearer than the focus shows it upside down
float leaf(float a){ if (iris.x < 1.) return 1.; float w = ROUND / iris.x, p = mod(a + iris.w, w) - .5 * w, s = iris.y * sin(p); return sqrt(max(0., iris.z * iris.z - s * s)) - iris.y * cos(p); }
float leafMost(){ return iris.x < 1. ? 1. : leaf(-iris.w); }
// towards the corners the front rim of the lens, as wide as the lens is when fully open, stands in the way from one side
bool cutOff(vec2 e, float side){ return edge > 0. && length(e + side * edge * rim * ((vUv - .5) * area / (.5 * length(area)))) > rim; }
vec2 disc(float i, float n, vec2 t){ float a = t.x + i * 2.3999632; return vec2(cos(a), sin(a)) * sqrt((i + t.y) / n); }
vec4 mean(sampler2D m, float w){ if (w <= 0.) return look(m, gl_FragCoord.xy / res); vec4 s = vec4(0.); for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) s += look(m, (gl_FragCoord.xy - .5 + (vec2(float(i), float(j)) * 2. - 3.) * w) / res); return s / 16.; }
#if PASS == 0
void main(){ float m = 0.; vec2 s = res / grid, o = (gl_FragCoord.xy - .5) * s, a = atPx(o), x = atPx(o + vec2(s.x, 0.)) - a, y = atPx(o + vec2(0., s.y)) - a;
  for (int j = 0; j < 12; j++) for (int i = 0; i < 12; i++) { float d = dep(a + x * (float(i) + .5) / 12. + y * (float(j) + .5) / 12.); if (d < smm) m = max(m, cocAt(d)); } gl_FragColor = vec4(m * leafMost() / maxR); }
#elif PASS == 1
void main(){ float m = 0.; for (int j = -8; j <= 8; j++) for (int i = -8; i <= 8; i++) { vec2 o = vec2(float(i), float(j)), q = (gl_FragCoord.xy + o) / grid; if (off(q)) continue; float r = look(tTile, q).r; if (r * maxR >= length(max(abs(o) - 1., 0.) * res / grid)) m = max(m, r); } gl_FragColor = vec4(m); }
#elif PASS == 2
void main(){ vec4 s = vec4(0.); bool whole = true; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 q = dot1(vUv + vec2(float(i), float(j)) * vec2(dFdx(vUv.x), dFdy(vUv.y)) / 3.); float d = dep(q); vec3 c = look(tCol, q).rgb; if (d < smm) whole = false; s += vec4(c, (dot(c, LUM) + 1e-3) * cocAt(d) / maxR); }
  gl_FragColor = whole ? s / 9. : vec4(0., 0., 0., -1e4); } // alpha: how wide its light spreads, by how bright it is (a lamp before a wall spreads as the lamp does); below nothing where something nearer has a part in it
#elif PASS == 3
void main(){ vec2 uv = atPx(gl_FragCoord.xy); gl_FragColor = vec4(0.); if (off(uv)) return; uv = dot1(uv); float dC = dep(uv), R0 = cocAt(dC); if (R0 < .5) return;
  bool fore = dC < smm, wide = !fore && R0 > 5.; float lod = max(0., log2(R0 * .2 / sqrt(looks))); vec2 t = turn(R0), sc = vec2(1. / sq, 1.) / (pxmm * v * renTan * 2.); vec3 A = look(tCol, uv).rgb * 1e-4, F = vec3(0.), H = vec3(0.); float n = 1e-4, f = 0., h = 0., all = 1., N = many(R0), near = 1e9;
  for (int i = 0; i < 64; i++) { if (float(i) >= N) break; float L = leaf(t.x + float(i) * 2.3999632 + (fore ? ROUND * .5 : 0.)), aw = L * L; vec2 e = disc(float(i), N, t) * L, su = uv + e * R0 * sc; if (cutOff(e, fore ? -1. : 1.) || off(su)) continue; su = dot1(su); all += aw;
    float dS = dep(su), RS = cocAt(dS); bool foreS = dS < smm && RS > .7, own = dS > dC * .97; if (foreS && !fore) continue; vec4 q = wide ? textureLod(tSoft, su, lod) : vec4(-1.); vec3 c = q.rgb; if (q.a < 0.) c = look(tCol, su).rgb; else { RS = q.a / (dot(c, LUM) + 1e-3) * maxR; own = RS > R0 * .97; }
    if (own) { A += c * aw; n += aw; if (fore && !foreS) { float q = dot(e, e) * R0 * R0, w = 1. / (1. + q * q); H += c * w; h += w; near = min(near, q); } }
    else if (!foreS && RS > .7) { float w = clamp(RS * L - length(e) * R0 + 1., 0., 1.) * min(R0 * R0 / (RS * RS), N) * aw; F += c * w; f += w; } }
  A /= n; if (fore) gl_FragColor = h > 0. ? vec4(H / h, 1.) * clamp(16. / (1. + near * near), 1e-4, 1.) : vec4(A, 1.) * 4e-5; else gl_FragColor = vec4(f > 0. ? mix(A, F / f, min(1., f / all)) : A, 1.); gl_FragColor = min(gl_FragColor, 6e4); } // behind a blurred thing before the focus: what is seen closest beside it
#elif PASS == 4
void main(){ gl_FragColor = vec4(0.); float R = look(tTile, gl_FragCoord.xy / res).r * maxR; if (R < .7) return; vec2 uv = atPx(gl_FragCoord.xy), t = turn(R), sc = vec2(1. / sq, 1.) / (pxmm * v * renTan * 2.); vec4 F = vec4(0.); float all = 0., N = min(looks, ceil(12. + R * R * 3.));
  for (int i = 0; i < 64; i++) { if (float(i) >= N) break; vec2 e = disc(float(i), N, t), su = uv + e * R * sc; if (off(su)) continue; su = dot1(su); all += 1.;
    float dS = dep(su), RS = cocAt(dS); if (dS < smm && RS > .5 && !cutOff(e * R / RS, -1.)) F += vec4(look(tCol, su).rgb, 1.) * smoothstep(.5, 1.2, RS) * clamp(RS * leaf(t.x + float(i) * 2.3999632 + ROUND * .5) - length(e) * R + 1., 0., 1.) * min(R * R / (RS * RS), N); }
  gl_FragColor = min(F / max(all, 1.), 6e4); }
#else
// light bends at the edge of the opening: even what is in focus is drawn as a small disc (Airy), 2.44 λ N wide to its first dark ring, N the f-number as the sensor sees it. Its core as a bell of the same width; apart from the blur of what is out of focus, which soon hides it
vec3 crisp(vec2 q, float s){ if (s < .3) return look(tCol, q).rgb; vec3 c = vec3(0.); float w = 0.; for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { vec2 o = vec2(float(i), float(j)); float k = exp(-dot(o, o) / (2. * s * s)); c += look(tCol, q + o / size).rgb * k; w += k; } return c / w; }
void main(){ vec2 X = (gl_FragCoord.xy / res - .5) * area, uv = toUv(X); float airy = .179 * 2.44 * 550e-6 * Nst * v / fmm * pxmm * size.y / res.y; if (off(uv)) { gl_FragColor = vec4(0., 0., 0., 1.); return; }
  vec2 g = uv * size - .5, b = floor(g), m = g - b; vec3 c = vec3(0.); float s = 0., R0 = 0.;
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) { vec2 o = vec2(float(i), float(j)), q = (b + o + .5) / size, w = mix(1. - m, m, o); float r = cocAt(dep(q)), z = w.x * w.y * (1. - smoothstep(.5, 1.2, r)); if (z > 0.) c += crisp(q, airy) * z; s += z; R0 = max(R0, r); }
  if (s < .999) { vec4 B = mean(tOwn, even(R0)); c += (1. - s) * (B.a > 1e-5 ? B.rgb / B.a : look(tCol, uv).rgb); }
  float R = look(tTile, gl_FragCoord.xy / res).r * maxR; if (R >= .7) { vec4 F = mean(tFore, even(R)); if (F.a > 1.) F /= F.a; c = c * (1. - F.a) + F.rgb; }
  gl_FragColor = finish(max(c, 0.), X); }
#endif`;
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const hexLin = h => { const n = parseInt(h.slice(1), 16), c = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return [c(n >> 16 & 255), c(n >> 8 & 255), c(n & 255)]; };
const emitScale = (e, ex) => { gl.mats.emit.color.setScalar(e / ex); gl.mats.emit2.color.setScalar(e / ex); gl.mats.emitA.color.setScalar(e * 0.6 / ex); if (gl.mats.flame) gl.mats.flame.color.setScalar(e * 0.16 / ex); if (gl.mats.flame1) gl.mats.flame1.color.setScalar(e * 0.3 / ex); gl.glows.forEach(g => { if (g) g.material.opacity = 1; }); };
const gltfLoadLib = () => gltfLib || (gltfLib = Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/utils/SkeletonUtils.js')])
  .then(([g, u]) => ({ GLTFLoader: g.GLTFLoader, clone: u.clone })).catch(e => { gltfLib = null; throw e; }));
// the photographed sky for a sun of at least so many degrees (env/sky_*.jpg): without clouds, and with a few
const ENV_SKY = { clear: [['e1', 0], ['e6', 2.4], ['e18', 10], ['e50', 27]], partly: [['p5', 0], ['p48', 14]] };
const ENV_GROUND = { street: 'ground_paving', city: 'ground_asphalt', forest: 'ground_grass', mountain: 'ground_grass', field: 'ground_grass', sea: 'ground_sand', none: 'floor_concrete' };
const PROP_GLB = new Set(['rock', 'sofa', 'armchair', 'coffee', 'table', 'chair', 'cafe', 'stool', 'counter', 'desk', 'officechair', 'bed', 'nightstand', 'wardrobe', 'dresser',
  'shelf', 'tv', 'plant', 'rug', 'floorlamp', 'kitchen', 'fridge', 'bench', 'lamp', 'car', 'bin', 'cone', 'hydrant', 'bollard',
  ...PH_PROPS]);
const propSrc = {};
const propMetal = new Set();
// metals reflect the current sky (pre-filtered once per sky picture); its brightness follows the sky — or the room's bounce light indoors
/* ---------- 3D set view ---------- */
const viewer = { tx: 0, ty: 1, tz: -1.5, az: 235, el: 28, dist: 9, fov: 30 };
const vpRoom = () => !phone.matches && innerWidth >= 1000 && innerHeight >= 560;
const VP = { panes: [{ view: '3d', v: {}, grid: true }, { view: 'top', v: {}, grid: true }, { view: 'cam', v: {}, grid: true }], act: 0, hot: 0, split: { x: 0.45, y: 0.5 }, max: null };
const VP_HEAD = 28, VP_GAP = 4, vpClamp = (v, a, b, d) => Math.max(a, Math.min(b, isFinite(+v) && v !== null ? +v : d));
const vpCamPane = () => VP.panes.findIndex(q => q.view === 'cam');
const small = () => phone.matches;
/* ---------- measured floor grid: spacing follows the zoom, bold lines carry metre labels, world X (red) and Z (blue) axes ---------- */
// [minor, major] pairs: the first whose minor spacing is at least 18 px on screen wins
const GRID_STEPS = [[0.05, 0.5], [0.1, 1], [0.25, 1], [0.5, 2], [1, 5], [2, 10], [5, 25], [10, 50]];
const fmtGrid = v => { v = Math.round(v * 100) / 100; return v === 0 ? '0' : (Math.abs(v) < 1 ? Math.round(Math.abs(v) * 100) + 'cm' : +Math.abs(v).toFixed(2) + 'm'); };
// the measuring tape (top view): drag between two points on the floor; the length stays until the tape is put away
const tape = { on: false, a: null, b: null };
// 짓기 (app/build.js): the tool in hand, the corners set so far, and what the next piece will be. id: the last piece drawn, whose numbers and knobs show; pulled: the last corner was reached by dragging
const build = { on: false, tool: 'pick', pts: [], hover: null, typed: '', id: null, pulled: false, shape: 'block', key: 'sage', trim: null, all: false, mats: {}, h: { wall: 2.7, rail: 1.1, block: 0.4, cyl: 0.8, steps: 0.6, ramp: 0.6, roof: 1.2, cyc: 3.6 } };
const BUILD_H = Object.fromEntries(Object.entries({ wall: [1.1, 2.4, 2.7, 3, 3.6], rail: [0.9, 1.1, 1.2], block: [0.2, 0.4, 0.8, 1.2, 2.4], cyl: [0.2, 0.45, 0.8, 1.2, 2.7], steps: [0.3, 0.6, 0.9, 1.8, 2.7], ramp: [0.2, 0.4, 0.6, 1, 1.5], roof: [0.8, 1.2, 1.8, 2.5], cyc: [2.4, 3, 3.6, 4.5] }).map(([k, v]) => [k, v.map(h => [h, h + 'm'])]));
const BUILD_T = 0.12; // wall thickness
// 인물 동작 open: dots on the person's head, chest, hands and feet; the picked part's dot is lime. Dragging a hand or a foot pulls it
// where the pointer goes (the arm or leg bends to reach), dragging the head or the chest turns and tips it.
const JOINT_DOTS = [['hd', 'head'], ['ch', 'torso'], ['haR', 'aR'], ['haL', 'aL'], ['anR', 'lR'], ['anL', 'lL']];
const jointWorld = (sb, j) => { const th = sb.face * DEG, fw = { x: Math.sin(th), z: Math.cos(th) }, rg = { x: Math.cos(th), z: -Math.sin(th) }, [lx, ly, lz] = j;
  return { x: sb.x + rg.x * lx + fw.x * lz, y: ly, z: sb.z + rg.z * lx + fw.z * lz }; };
const findObj = id => id === 'SUN' ? state.set.sun : id && id.startsWith('SUBJ_') ? cur()[id.slice(5)] : shotLights().find(o => o.id === id) || state.set.props.find(o => o.id === id);
/* ---------- placing furniture like a room-decorating game: catalogue → ghost on a 25 cm grid → tap to put it down ---------- */
// Korean particle after a word: 받침 → first form (과·을·이), otherwise the second (와·를·가)
const josa = (w, a, b) => { const c = w.charCodeAt(w.length - 1), t = c >= 0xAC00 && c <= 0xD7A3 ? (c - 0xAC00) % 28 : 0; return w + (t && !(a === '으로' && t === 8) ? a : b); }; // 노을로, 밤으로
const WALLED = OPENINGS;
const rigCan = o => { const c = selObj && selObj.kind === 'subj' && castOf(selObj.k); return !!o && !!c && c.who !== 'dog'; };
/* ---------- 인물 동작: the pose, the face and every joint of one person in this shot, on rings in the panel and on dots in 3D ---------- */
// parts by the rig's table side: the figure's own left arm is the table's R side
const POSE_PARTS = {
  head: { name: '머리', rows: [['hy', '좌우로 돌리기', -80, 80], ['hp', '위아래로 들기', -45, 45], ['hr', '갸웃하기', -30, 30]] },
  torso: { name: '상체', rows: [['tw', '허리 돌리기', -60, 60], ['lb', '앞뒤로 숙이기', -30, 80], ['sb', '옆으로 기울이기', -35, 35]] },
  aR: { name: '왼팔', rows: [[0, '들기', -60, 180], [1, '팔꿈치 굽히기', 0, 150], [2, '옆으로 벌리기', -30, 120]] },
  aL: { name: '오른팔', rows: [[0, '들기', -60, 180], [1, '팔꿈치 굽히기', 0, 150], [2, '옆으로 벌리기', -30, 120]] },
  lR: { name: '왼다리', rows: [[0, '앞뒤로 들기', -45, 120], [1, '무릎 굽히기', 0, 150], [2, '옆으로 벌리기', -20, 60]] },
  lL: { name: '오른다리', rows: [[0, '앞뒤로 들기', -45, 120], [1, '무릎 굽히기', 0, 150], [2, '옆으로 벌리기', -20, 60]] } };
// where each part's dot sits on the little body map (percent of its box; the figure faces you, so its left is on your right)
const POSE_MAP = { head: [50, 10], torso: [50, 33], aR: [80, 44], aL: [20, 44], lR: [61, 78], lL: [39, 78] };
const limbPart = p => p[0] === 'a' || p[0] === 'l';
const poseWho = () => { const s = cur(), keys = subjKeys(s); if (!keys.includes(poseK)) poseK = keys.includes('A') ? 'A' : keys[0]; return { s, k: poseK, o: s[poseK], c: castOf(poseK) }; };
const posePartDone = (o, p) => !!(o.rig && (limbPart(p) ? o.rig[p] : POSE_PARTS[p].rows.some(([k]) => o.rig[k])));
const rotObj = d => { const o = findObj(selObj.id); if (selObj.kind === 'subj') { o.face = Math.round((o.face + d / 2 + 360) % 360); changed(true, true); return; } if (chosen().length > 1) { const why = turnTo(turning(), d); if (why) toast(`돌리면 ${why}`); else changed(true, true); syncBars(); return; } if (!turnPiece(o, d)) return; const why = placeCheck(o, o.id); if (why) { turnPiece(o, -d); toast(`돌리면 ${why}`); return; } changed(true, true); syncBars(); };
/* ---------- two-finger gestures: decide once whether it is a pinch or a same-direction drag, then stay with it ---------- */
// pinch = viewer zoom only; vertical drag = camera dolly (or, if chosen in settings, moving the 3D view); twisting does nothing
const GEST_LOCK = 14; // px before a two-finger gesture commits
const twoState = (a, b) => ({ d: Math.hypot(a.x - b.x, a.y - b.y), c: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } });
const capture = (el, id) => { try { el.setPointerCapture(id); } catch (e) {} };
const wcv = $('#world');
const endW = e => { ptrs.delete(e.pointerId); if (!wDrag) return; const d = wDrag; wDrag = null; wcv.classList.remove('grabbing'); if (lampTap(e, d)) return;
  if (e.type === 'pointercancel' && ['place', 'build'].includes(d.t)) return dragOff(d); // the device took the touch away: nothing is put down
  // a tap on a light or a piece of furniture opens its panel; a drag only moves it
  if (d.t === 'place') { if (!d.moved || planTop()) confirmPlace(); return; }
  if (d.t === 'build') { if (build.tool === 'paint') paintAt(rayAt(d.p, d.V), d.V); else if (d.line) planDrop(d); else { build.pulled = false; buildTap(buildAt(d.p, d.V)); } if (e.pointerType !== 'mouse') build.hover = null; syncBuild(); renderWorld(); return; }
  if (d.t === 'pull') { if (d.moved) changed(true, true); else if (planTop()) planUnder(d); else renderWorld(); return; }
  if (d.t === 'arm' && !d.moved) { craneToggle(); return; }
  if ((d.t === 'camtap' || d.t === 'camfree') && !d.moved) { camSel = !camSel; selObj = null; syncSet(); syncBars(); renderWorld(); return; }
  if (d.tap && !d.moved) { if (chosen().length && (many.on || e.shiftKey)) chooseToo(d.tap); else chooseAll([d.tap], false); syncSet(); followPane('set'); syncBars(); renderWorld(); return; }
  if (d.t === 'objmove' && !d.moved && (many.on || e.shiftKey)) { chooseToo(d.hit); syncSet(); }
  if ((d.t === 'orbit' || (d.t === 'pan' && planTop() && !d.side)) && !d.moved && !many.on && (camSel || selObj)) { camSel = false; selObj = null; syncSet(); syncBars(); }
  if (d.t === 'subj' && !d.moved) { selObj = { id: 'SUBJ_' + d.k, kind: 'subj', k: d.k }; if (pane === 'person') poseK = d.k; syncSet(); }
  if (!d.moved && ['subj', 'objmove', 'lightmove'].includes(d.t)) followPane(d.t === 'subj' ? 'person' : d.t === 'lightmove' ? 'light' : 'set');
  if (d.t === 'objmove' && d.why && d.moved) toast(`${d.why} · 마지막으로 놓을 수 있던 자리에 두었어요`);
  syncBars();
  if (d.t === 'two') { if (d.lock === 'dolly') changed(true); else renderWorld(); return; }
  if (!['orbit', 'pan'].includes(d.t) && d.moved) changed(true); else renderWorld(); };
// the view in hand framed on the shot; all: the shot or the set is another one, so the 3D view that waits beside it or behind it is framed anew as well
const frameViewer = all => { vpForget(); if (all === true && mode !== '3d') view3d = null; return mode === 'top' ? topViewer() : mode === '3d' ? fitViewer() : null; };
// direction keys (앞 뒤 좌 우, plus 붐 ↑↓) drive the camera in the monitor (dolly forward/back, truck sideways, boom); in 3D with a person
// picked a joystick walks that person across the floor relative to your view (speed by how far the thumb goes), turning them to face the way they go.
// Held keys start slow and reach full speed in under a second; for the camera the speed also follows the distance to the subject.
const mvKeys = new Set(), joy = { x: 0, y: 0, on: false };
const mvGo = () => { if (!mvRaf) { mvT = 0; mvT0 = performance.now(); mvWarned = false; mvRaf = requestAnimationFrame(mvStep); } };
const mvEnd = e => { const b = e.target.closest('[data-mv]'); if (!b) return; mvKeys.delete(b.dataset.mv); b.classList.remove('on'); };
const joySet = e => { const r = $('#joy').getBoundingClientRect(), R = r.width / 2 - 16; let x = (e.clientX - r.left - r.width / 2) / R, y = (e.clientY - r.top - r.height / 2) / R;
  const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; } joy.x = Math.abs(x) < 0.12 ? 0 : x; joy.y = Math.abs(y) < 0.12 ? 0 : y;
  $('#joyThumb').style.transform = `translate(${x * R}px, ${y * R}px)`; };
// game-style keys (desktop, both modes): WASD + QE move what the move keys move, the arrow keys look around, Shift runs / Alt creeps,
// number keys switch views, letters open the tools, Z / X change the lens, ? shows the whole guide
const MV_KEY = { w: 'f', s: 'b', a: 'l', d: 'r', e: 'u', q: 'd', ArrowLeft: 'll', ArrowRight: 'lr', ArrowUp: 'lu', ArrowDown: 'ld' }, PANE_KEY = { c: 'cam', r: 'rig', l: 'light', t: 'set', y: 'person', h: 'shot' };
const keysOff = e => e.metaKey || e.ctrlKey || !$('#startScreen').hidden || (e.target instanceof Element && !!e.target.closest('input,textarea,select,[contenteditable],[role=radio]'));
const moveKey = (k, on) => { const m = MV_KEY[k]; if (!m) return false; if (on) mvKeys.add(m); else mvKeys.delete(m); document.querySelector(`#movePad [data-mv="${m}"]`)?.classList.toggle('on', on); return true; };
// game controller (standard mapping): left stick moves, right stick looks, triggers boom, bumpers change shots, face buttons act.
// Polled only while a pad is connected; sticks feed the same keys the keyboard uses, so speed and limits stay the same.
const gp = { raf: 0, prev: [], axes: { fw: 0, rt: 0, lp: 0, lt: 0, up: 0 } };
const GP_DEAD = 0.18, dz = v => Math.abs(v) < GP_DEAD ? 0 : (v - Math.sign(v) * GP_DEAD) / (1 - GP_DEAD);
/* frame rate (scene heading data is kept for old projects but no longer edited or shown) */
const sceneHeading = () => { const m = state.meta || {}; return [m.sceneNo ? `S#${m.sceneNo}` : '', m.ie, m.location, m.dn].filter(Boolean).join(' · '); };
const lensTypeOf = s => s.lensType && s.lensType !== 'auto' ? s.lensType : KIT().sq ? 'ana' : KIT().type === 'zoom' ? 'zoom' : 'sph';
const LENS_TYPES = { sph: '구면', ana: '아나모픽', zoom: '줌' };
const vcv = $('#view'), vptrs = new Map();
const endV = e => { vptrs.delete(e.pointerId); if (vDrag) { const d = vDrag; vDrag = null; if (d.zoom) { keepDone(); toast(`${fmt(cur().f, cur().f < 20 ? 1 : 0)}mm (35mm 환산 ${Math.round(optics(cur()).eq)}mm)`); } if (d.t !== 'two' || d.moved) changed(true); } };
// virtual camera: on a phone, turning the phone turns the camera (pan and tilt follow the phone's own heading and pitch, from where it was
// when switched on). The back camera of the phone looks along −z of the device; its direction in the room comes from the orientation angles.
const vcam = { on: false, base: null, f: null, t: 0 };
/* ---------- lens panel ---------- */
const F_MIN = 2, F_MAX = 800;
const f2r = f => Math.round(Math.log(f / F_MIN) / Math.log(F_MAX / F_MIN) * 1000), r2f = r => F_MIN * Math.pow(F_MAX / F_MIN, r / 1000);
const keepDone = () => { const R = keepRef; keepRef = null; if (!R || state.keepSize !== true) return; const s = cur(), d = Math.hypot(s.cam.x - R.h.x, s.cam.z - R.h.z), rm = roomInfo(), sb = filmed(s).p; if (d > 0.05) camFollow();
  keepMsg = d > 0.05 ? { s, t: `카메라 ${s.f > R.f ? '뒤로' : '앞으로'} ${fmt(d, 1)}m · 피사체까지 ${fmt(Math.hypot(s.cam.x - sb.x, s.cam.z - sb.z), 1)}m` + (rm && !inRoom(s.cam, rm) ? ' · 벽을 떼고 봐요' : ''), warn: !!(rm && !inRoom(s.cam, rm)) } : null; };
// changing the lens shows the picture right away: the monitor opens beside the panel
const lensView = () => { if (mode !== 'mon' && view === 'edit') setMode('mon'); };
// lenses are picked by brand, then set: the brand list only browses, the lens changes when a set is picked (as with the camera)
const KIT_GRP = k => k.id === 'free' ? '기본' : k.stop === 'f' ? (k.type === 'zoom' ? '사진 줌 (f값)' : '사진 단렌즈 (f값)') : k.fish || k.id === 'gecko' ? '특수' : k.sq ? '아나모픽' : k.type === 'zoom' ? '줌' : '구면 프라임';
const KIT_GRPS = ['기본', '구면 프라임', '아나모픽', '줌', '사진 단렌즈 (f값)', '사진 줌 (f값)', '특수'];
// sliders fill their track up to the thumb (Astryx Slider); values set from code fire no event, so visible sliders are re-read a few times a second
const rangeFill = r => { const lo = +r.min || 0, hi = r.max === '' ? 100 : +r.max; r.style.setProperty('--v', ((+r.value - lo) / ((hi - lo) || 1) * 100).toFixed(1) + '%'); };
// the aperture moves in 1/3 stops: the slider counts thirds along the full stops of the ruler under it
const THIRDS = [1.0, 1.1, 1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.5, 2.8, 3.2, 3.5, 4, 4.5, 5, 5.6, 6.3, 7.1, 8, 9, 10, 11, 13, 14, 16, 18, 20, 22, 25, 29, 32];
const nAtThird = (st, v) => { const i = Math.min(st.length - 1, Math.floor(v / 3)), fr = v / 3 - i; if (fr < 1e-6 || i >= st.length - 1) return st[i];
  const x = st[i] * Math.pow(st[i + 1] / st[i], fr); return THIRDS.reduce((b, t) => Math.abs(Math.log(t / x)) < Math.abs(Math.log(b / x)) ? t : b, THIRDS[0]); };
const thirdOfN = (st, N) => { let best = 0; for (let v = 0; v <= (st.length - 1) * 3; v++) if (Math.abs(Math.log(nAtThird(st, v) / N)) < Math.abs(Math.log(nAtThird(st, best) / N))) best = v; return best; };
// the focus slider is the lens's focus ring: left = close-focus stop, right = infinity stop; positions follow the lens's own curve
const curProf = () => lensFocus(KIT(), cur().f);
const ringSet = (s, P, t) => { const d = RING.dist(P, t); s.focus = 'M'; s.fd = isFinite(d) ? +d.toFixed(3) : 1000; };
/* ---------- exposure ---------- */
const segFill = (id, list, lab, attr) => { $(id).innerHTML = list.map(v => `<button data-${attr}="${v}">${lab(v)}</button>`).join(''); };
// daylight changes by stops between presets: offer to re-meter every shot, but never touch a chosen stop unasked
const todDone = fresh => { if (!isPro()) { fitAll(fresh); changed(true, true); return toast(`${josa(todLabel(), '으로', '로')} 바꿨어요`); } changed(true, true); toast(`${josa(todLabel(), '으로', '로')} 바꿨어요`, { label: '전체 노출 맞추기', action: () => { state.shots.forEach(fitExposure); changed(true, true); toast('모든 샷의 노출을 다시 맞췄어요'); }, ms: 6000 }); };
const lmTxt = lm => lm >= 1000 ? (lm >= 10000 ? Math.round(lm / 1000) : Math.round(lm / 100) / 10) + 'k lm' : lm + ' lm';
const PROP_GROUPS = [['거실 · 침실', ['sofa', 'armchair', 'coffee', 'table', 'bed', 'nightstand', 'wardrobe', 'dresser', 'tv', 'shelf', 'piano', 'mirror', 'curtain', 'rug', 'plant', 'dining', 'bunkbed', 'crib', 'vanity', 'fireplace', 'beanbag', 'fan', 'aquarium', 'easel', 'ottoman', 'rocking', 'lounge', 'modernarm', 'sofa2', 'sofa3', 'sidetable', 'coffeeround', 'cabinet', 'vcabinet', 'woodshelves', 'grandclock', 'daybed', 'ironbed', 'screenpanel', 'bigplant']],
  ['카페 · 주방', ['cafe', 'chair', 'counter', 'stool', 'kitchen', 'fridge', 'booth', 'coffeebar', 'showcase', 'stove', 'menuboard', 'roundtable', 'barchair', 'diningchair', 'metalstool', 'monobloc', 'coffeecart', 'chalkboard']],
  ['작은 소품', []], ['전등 · 불', ['floorlamp']], ['벽 · 천장 · 설비', []],
  ['사무실 · 학교', ['desk', 'officechair', 'cubicle', 'printer', 'watercooler', 'schooldesk', 'schoolchair', 'whiteboard', 'locker', 'filing', 'podium', 'meeting', 'projscreen', 'serverrack', 'metaldesk', 'drawers']],
  ['가게', ['storeshelf', 'cooler', 'register', 'vending', 'cart', 'mannequin', 'hanger', 'atm', 'barber', 'wetfloor']], ['욕실 · 병원', ['bathtub', 'showerbooth', 'toilet', 'sink', 'hospitalbed', 'ivstand', 'wheelchair', 'examtable']],
  ['한국 공간', []], ['시대극', []],
  ['문 · 창', Object.keys(OPENINGS)], ['세트 구조물', ['flat', 'stairs', 'riser', 'pillar', 'backdrop', 'apple']], ['촬영 현장', ['director', 'monitorcart', 'cstand']], ['음악 · 놀이 · 운동', ['drums', 'micstand', 'amp', 'speaker', 'synth', 'guitar', 'djbooth']],
  ['야외 · 자연', ['tree', 'pine', 'bush', 'hedge', 'flowerbed', 'rock', 'log', 'fence', 'parasol', 'picnic', 'tent', 'campfire', 'campchair', 'fountain', 'slide', 'swing', 'seesaw', 'gazebo', 'palm', 'boat', 'snowman', 'outdoorset']],
  ['야외 · 거리', ['bench', 'lamp', 'busstop', 'trafficlight', 'streetsign', 'bollard', 'guardrail', 'crosswalk', 'stall', 'cone', 'bin', 'hydrant', 'phonebooth', 'mailbox', 'barricade', 'billboard', 'trashcan', 'paintedbench', 'concbarrier', 'planter']],
  ['탈것 · 교통', ['car', 'van', 'bus', 'truck', 'bike', 'motorbike', 'coveredcar']],
  ['창고 · 옥상', ['crate', 'barrel', 'pallet', 'ladder', 'watertank', 'acunit', 'shelfrack', 'handtruck', 'antenna', 'clothesline', 'generator', 'floodlight', 'tyre', 'toolchest', 'storagecart', 'propane', 'cardboard', 'plasticcrate']]];
// catalogue pictures (pieces, lights, camera rigs): drawn beforehand from the 3-D models themselves (props/thumbs). A drawn wall or floor, or a picture that will not
// load, is sketched here instead
const picInto = (el, id, sketch) => { const put = u => { if (u) el.style.backgroundImage = `url(${u})`; else el.classList.add('nopic'); }; if (!PROPS_ON || !id) return put(sketch());
  const im = new Image(), src = 'props/thumbs/' + id + '.webp' + PROP_V; im.onload = () => put(src); im.onerror = () => put(sketch()); im.src = src; };
const thumbInto = (el, t) => picInto(el, PROPS[t].free ? '' : t, () => propThumb(t));
// def: the value ↺ returns to (left out when a slider has no fixed default)
const rangeRow = (k, lab, min, max, step, v, out, def) => `<div class="xrow"><label for="ed_${k}">${lab}</label><input type="range" id="ed_${k}" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}"${def === undefined ? '' : ` data-def="${def}"`}><output>${out}</output></div>`;
const lightCss = c => { const m = Math.max(...c); return `rgb(${c.map(v => enc(v / m)).join(',')})`; };
const linCss = rgb => `rgb(${rgb.map(v => enc(Math.min(1, v * 1.25))).join(',')})`;
// actor height in 1 cm steps; the number shows the default for age and sex until it is changed
const heightCtl = k => { const c = castOf(k), h = castHeight(k); return `<div class="hstep"><button data-hd="-1" aria-label="키 1cm 줄이기${h <= 90 ? ', 최소' : ''}"${h <= 90 ? ' aria-disabled="true"' : ''}>−</button><output class="${c.height ? 'chg' : ''}" title="${c.height ? '' : '나이·성별 기본값'}">${h}cm</output><button data-hd="1" aria-label="키 1cm 늘리기${h >= 220 ? ', 최대' : ''}"${h >= 220 ? ' aria-disabled="true"' : ''}>+</button></div><button type="button" class="c2rs" data-hrs="1" aria-label="키 기본값으로 되돌리기"${c.height ? '' : ' hidden'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/></svg></button>`; };
const axisBadge = s => axisOf().show && axisCheck(s).state === 'cross' ? '<i class="axw" title="180° 가상선을 넘었어요">⚠ 180°</i>' : '';
// under a shot's picture: its size in the mode's own words (nobody in the picture: none), the lens where there is room for it
const sizeWord = s => { const z = autoSize(s, optics(s)); return z ? isPro() ? z : SIZES[z].ko : ''; };
const cardMeta = s => { const z = sizeWord(s); return `${axisBadge(s)}${z ? `<b>${z}</b>` : ''}<span>${fmt(s.f, s.f < 20 ? 1 : 0)}mm${phone.matches || !isPro() ? '' : ` · ${s.dur}s`}</span>`; };
const tlHead = f => { const tl = $('#tl'); if (tl) tl.style.setProperty('--ph', clamp(f, 0, 1)); };
const nextOrder = () => Math.max(0, ...state.shots.map(x => x.order || 0)) + 1;
/* ---------- board ---------- */
const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// C5 찾기 목록: what a search box also understands. text: another name for a piece of a name (it is searched for instead);
// ids: a market name that points at entries. Names on screen stay the catalogue's own; these are only for finding.
const PK_ALIAS = {
  cam: { text: [['알렉사', 'ALEXA'], ['아미라', 'AMIRA'], ['베니스', 'VENICE'], ['부라노', 'BURANO'], ['코모도', 'KOMODO'], ['랩터', 'V-RAPTOR'], ['몬스트로', 'MONSTRO'],
    ['우르사', 'URSA'], ['어사', 'URSA'], ['픽시스', 'PYXIS'], ['바리캠', 'VariCam'], ['루믹스', 'LUMIX'], ['밀레니엄', 'DXL'], ['디엑스엘', 'DXL'], ['아리', 'ARRI'],
    ['블랙매직', 'Blackmagic'], ['레드', 'RED'], ['소니', 'Sony'], ['캐논', 'Canon'], ['니콘', 'Nikon'], ['후지', 'Fujifilm'], ['파나소닉', 'Panasonic'], ['파나비전', 'Panavision']], ids: [] },
  lens: { text: [['쿡', 'Cooke'], ['자이스', 'ZEISS'], ['짜이스', 'ZEISS'], ['마스터 프라임', 'Master Prime'], ['마스터', 'Master'], ['울트라 프라임', 'Ultra Prime'], ['슈프림', 'Supreme'],
    ['시그니처', 'Signature'], ['옵티모', 'Optimo'], ['앙제니외', 'Angénieux'], ['앙지뉴', 'Angénieux'], ['프리모', 'Primo'], ['판크로', 'Panchro'], ['주미룩스', 'Summilux'],
    ['주미크론', 'Summicron'], ['라오와', 'Laowa'], ['아나모픽', 'Anamorphic'], ['아나', 'Anamorphic'], ['호크', 'Hawk'], ['로모', 'LOMO'], ['지마스터', 'G Master'],
    ['라이카', 'Leica'], ['라이츠', 'Leitz'], ['후지논', 'Fujinon']], ids: [] },
  fx: { text: [], ids: [['60d', ['cob60']], ['120d', ['cob120']], ['200d', ['cob200']], ['300d', ['cob300']], ['600d', ['cob600']], ['1200d', ['cob1200']],
    ['60c', ['cob60c']], ['150c', ['cob150c']], ['300c', ['cob300c']], ['600c', ['cob600c']], ['스카이패널', ['skypanel']], ['skypanel', ['skypanel']], ['s60', ['skypanel']],
    ['s30', ['s30']], ['s120', ['s120']], ['s360', ['s360']], ['파보', ['pavo2', 'pavo4', 'pavo8']], ['파보튜브', ['pavo2', 'pavo4', 'pavo8']], ['pavotube', ['pavo2', 'pavo4', 'pavo8']],
    ['15x', ['pavo2']], ['30x', ['pavo4']], ['키노', ['kino2', 'kino']], ['kino', ['kino2', 'kino']], ['블론드', ['blonde2k']], ['레드헤드', ['red800']], ['데도', ['dedo100', 'dedo']],
    ['레코', ['leko575', 'leko']], ['소스포', ['leko575', 'leko']], ['leko', ['leko575', 'leko']], ['태양', ['SUN']], ['해', ['SUN']], ['sun', ['SUN']],
    // bi-colour names go to the daylight COB of the same output; the brand name finds every COB; ARRI's M18 is a 1.8K HMI
    ['60x', ['cob60']], ['200x', ['cob200']], ['300x', ['cob300']], ['600x', ['cob600']], ['1200x', ['cob1200']],
    ['아퓨처', ['cob60', 'cob120', 'cob200', 'cob300', 'cob600', 'cob1200', 'cob60c', 'cob150c', 'cob300c', 'cob600c']], ['어퓨처', ['cob60', 'cob120', 'cob200', 'cob300', 'cob600', 'cob1200', 'cob60c', 'cob150c', 'cob300c', 'cob600c']], ['aputure', ['cob60', 'cob120', 'cob200', 'cob300', 'cob600', 'cob1200', 'cob60c', 'cob150c', 'cob300c', 'cob600c']], ['m18', ['hmi18']]] },
  prop: { text: [['윈도우', '창'], ['현관문', '철문'], ['방화문', '철문'], ['도어', '문'], ['중문', '미닫이문'], ['새시', '이중창'], ['샷시', '이중창'], ['격자문', '한옥 창호'], ['엘베', '엘리베이터 문'], ['쇼파', '소파'], ['카우치', '소파'], ['안락의자', '1인 소파'], ['체어', '의자'], ['데스크', '책상'], ['책꽂이', '책장'],
    ['티비', 'TV'], ['텔레비전', 'TV'], ['식물', '화분'], ['카펫', '러그'], ['양탄자', '러그'], ['차', '승용차'], ['자동차', '승용차'], ['세단', '승용차'], ['봉고', '승합차'], ['스쿠터', '오토바이'], ['휴지통', '쓰레기통'], ['꼬깔', '라바콘'], ['블라인드', '커튼'],
    ['캠프파이어', '모닥불'], ['병상', '병원 침대'], ['박스', '상자'], ['스탠드 조명', '플로어 스탠드'], ['개수대', '주방 싱크대'], ['엘리베이터', '엘리베이터 문'], ['파티션', '사무실 파티션'], ['단상', '연단']], ids: [] },
};
// search text: lower case, no accents, no spaces or joining marks (Hangul stays whole syllables)
const fnorm = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').replace(/[\s\-·/()_.,'"]+/g, '');
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const choOf = s => fnorm(s).replace(/[가-힣]/g, c => CHO[Math.floor((c.charCodeAt(0) - 0xAC00) / 588)]);
// how well q (normalized) fits one field: 3 = the field starts with it, 2 = a word in it does, 1 = somewhere inside (not for one Latin letter)
const pkFit = (q, f) => { if (!q || !f) return 0; const n = fnorm(f); if (n.startsWith(q)) return 3;
  const w = String(f).split(/[\s\-·/()_.,]+/).filter(Boolean); for (let i = 1; i < w.length; i++) if (fnorm(w.slice(i).join('')).startsWith(q)) return 2;
  return n.includes(q) && (q.length > 1 || /[^a-z0-9]/.test(q)) ? 1 : 0; };
// what to look for: the words as typed, and what an alias they start or complete stands for
function pkQueries(raw, al) { const q = fnorm(raw), out = [{ q, via: null, txt: raw }]; if (!q || !al) return out; const han = /[가-힣ㄱ-ㅎ]/.test(q);
  al.text.forEach(([a, t]) => { const na = fnorm(a); if (q.length > na.length && q.startsWith(na)) out.push({ q: fnorm(t) + q.slice(na.length), via: a, txt: t });
    else if (na.startsWith(q) && (han || q.length > 1)) out.push({ q: fnorm(t), via: a, txt: t }); });
  return out; }
// the entries that fit, best first: it = [{ id, f: [fields to search], b (brand, for ties), cho: Korean name for initial-sound search }]
function pkSearch(raw, items, al, curB) { const qs = pkQueries(raw, al), q = qs[0].q; if (!q) return [];
  const choQ = /^[ㄱ-ㅎ]+$/.test(q) ? q : null, ids = new Map();
  if (al) al.ids.forEach(([a, l]) => { const na = fnorm(a); if (na.startsWith(q) && (q.length > 1 || /[^a-z0-9]/.test(q))) l.forEach(id => ids.has(id) || ids.set(id, a)); });
  const out = []; items.forEach(it => { let best = 0, via = null, txt = qs[0].txt;
    qs.forEach(x => it.f.forEach(f => { const k = pkFit(x.q, f), s = k ? k * 2 + (x.via ? 0 : 1) : 0; if (s > best) { best = s; via = x.via; txt = x.txt; } }));
    if (choQ && it.cho && choOf(it.cho).includes(choQ)) { const s = (choOf(it.cho).startsWith(choQ) ? 3 : 1) * 2; if (s > best) { best = s; via = null; txt = ''; } }
    if (ids.has(it.id) && best < 6) { best = 6; via = ids.get(it.id); txt = ''; }
    if (best) out.push({ it, s: best, via, txt }); });
  return out.sort((a, b) => b.s - a.s || (b.it.b === curB) - (a.it.b === curB)); }
// the matched letters, underlined: the typed text may skip spaces and joining marks of the name
const pkMark = (text, q) => { const n = fnorm(q); if (!n) return esc(text);
  const re = new RegExp([...n].map(c => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('[\\s\\-·/()_.,]*'), 'i'), m = String(text).match(re);
  return m ? esc(text.slice(0, m.index)) + '<mark>' + esc(m[0]) + '</mark>' + esc(text.slice(m.index + m[0].length)) : esc(text); };
// the storyboard workspace: one row per shot, top to bottom. Picture and shot number open that shot in 3D; the info is the
// automatic reading (size, angle, lens, move, length); action, dialogue and memo are the shot's own fields; the prompt is the
// AI prompt (image or video) with a copy button. Print keeps the two-column board: the editing parts are hidden there.
const boardPrompt = i => (aiKind === 'vid' ? promptVideo : promptImage)(state.shots[i], i);
const boardIdx = row => row ? state.shots.findIndex(x => x.id === row.dataset.id) : -1; // rows find their shot by id, never by a position that may have moved
const boardFit = t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; };
const boardPics = new Map();
const boardDrawAll = () => document.querySelectorAll('#board canvas').forEach(cv => boardDraw(cv));
/* ---------- AI prompts: each shot written out for an image (ChatGPT) or video (Higgsfield) generator; the style is left to the user (no photoreal wording) ---------- */
// Everything comes from the shot as planned: framing, lens, camera height, who stands where and faces which way, the set,
// and every light by role, direction, quality and colour. Prompts are in English (what these models follow best); the
// action and dialogue stay as written. The same character lines repeat in every shot, so people stay consistent.
const EN_SIZE = { EWS: 'extreme wide shot', WS: 'wide shot', FS: 'full shot (head to toe)', MLS: 'medium long shot (knees up)', MS: 'medium shot (waist up)', MCU: 'medium close-up (chest up)', CU: 'close-up (face)', ECU: 'extreme close-up', INS: 'insert shot' };
const EN_ANGLE = { EYE: 'eye-level angle', HIGH: 'high angle looking down', LOW: 'low angle looking up', BIRD: "bird's-eye view from directly above", WORM: "worm's-eye view from the ground" };
const EN_MOVE = { arc: ['slow arc around the subject', 'Arc'], craned: ['crane / boom down lowering toward the scene', 'Crane Down'], zoomout: ['slow zoom out', 'Zoom Out'],
  rack: ['locked-off camera with a rack focus', 'Rack Focus'], whip: ['fast whip pan', 'Whip Pan'],
  static: ['locked-off static camera', 'Static'], pan: ['slow pan across the scene', 'Pan'], tilt: ['slow tilt', 'Tilt'], dollyin: ['slow dolly in toward the subject', 'Dolly In'],
  dollyout: ['slow dolly out away from the subject', 'Dolly Out'], track: ['tracking shot moving alongside the subject', 'Tracking'], crane: ['crane / boom up rising over the scene', 'Crane Up'],
  zoom: ['slow zoom in', 'Zoom In'] };
// how the camera is carried is its support (장비), not its move: said beside the move when one of these was chosen
const CARRY = { hand: ['handheld with subtle natural shake', 'Handheld', '핸드헬드'], shoulder: ['shoulder-mounted with subtle natural shake', 'Handheld', '숄더 핸드헬드'], steadi: ['on a smooth, floating Steadicam', 'Steadicam', '스테디캠'] };
const EN_POSE = { stand: 'standing', sit: 'sitting', walk: 'walking', run: 'running', squat: 'crouching down', floor: 'sitting cross-legged on the floor', kneel: 'kneeling, seated back on their heels', phone: 'talking on a phone held to the ear', bow: 'bowing politely from the waist', drive: 'sitting at the wheel of the car, driving', ride: 'sitting in the car', wave: 'raising one hand', point: 'pointing', lie: 'lying on their back' };
const BG_KO = { street: '나무와 낮은 건물이 있는 조용한 거리', city: '고층 빌딩이 둘러싼 도심', forest: '침엽수와 활엽수가 섞인 숲속', mountain: '멀리 산맥이 보이는 산자락', sea: '수평선이 보이는 바닷가 모래사장', field: '낮은 언덕이 이어지는 넓은 들판' };
const BG_EN = { street: 'a quiet city street with trees and low buildings in the background', city: 'a downtown street surrounded by high-rise buildings', forest: 'a clearing in a mixed forest of pines and broadleaf trees', mountain: 'a foothill meadow with a mountain range in the distance', sea: 'a sandy beach with the open sea and the horizon behind', field: 'a wide open grass field with low rolling hills in the distance' };
const EN_PROP = { ottoman: 'a leather ottoman', rocking: 'a wooden rocking chair', lounge: 'a mid-century leather lounge chair', modernarm: 'a modern wooden armchair', sofa2: 'a black leather chesterfield sofa', sofa3: 'a vintage fabric three-seat sofa', sidetable: 'a small wooden side table', coffeeround: 'a round marble coffee table', cabinet: 'a long wooden sideboard', vcabinet: 'an antique dark wood display cabinet', woodshelves: 'a small painted wooden shelf', grandclock: 'a grandfather clock', daybed: 'a vintage daybed', ironbed: 'an old iron bed frame', screenpanel: 'a painted folding screen', roundtable: 'a round wooden pedestal table', barchair: 'a round wooden bar stool', diningchair: 'a leather dining chair', metalstool: 'a tall metal stool', monobloc: 'a white plastic chair', coffeecart: 'a coffee cart', chalkboard: 'an A-frame chalkboard sign', metaldesk: 'a steel office desk', drawers: 'a shelving unit with drawers', barber: 'a vintage barber chair', trashcan: 'a galvanised metal trash can', wetfloor: 'a yellow wet floor sign', paintedbench: 'a painted wooden bench', outdoorset: 'a folding bistro table and chairs', concbarrier: 'a concrete road barrier', coveredcar: 'a car under a cover', planter: 'a wooden planter box', bigplant: 'a potted plant', generator: 'a portable generator', floodlight: 'work floodlights on a stand', tyre: 'an old tyre', toolchest: 'a red metal tool chest', storagecart: 'an industrial storage cart', propane: 'a propane tank', cardboard: 'a cardboard box', plasticcrate: 'a plastic crate', wall: 'a wall', floor: 'a floor area', block: 'a box-shaped platform', dining: 'a dining table', meeting: 'a conference table', bunkbed: 'a bunk bed', crib: 'a baby crib', vanity: 'a dressing table with a mirror', fireplace: 'a brick fireplace', beanbag: 'a bean bag chair', fan: 'a standing electric fan', aquarium: 'a fish tank on a stand', easel: 'a painting easel', coffeebar: 'a counter with an espresso machine', showcase: 'a glass cake display case', stove: 'a gas range with an oven', menuboard: 'an A-frame chalkboard sign', projscreen: 'a tripod projector screen', serverrack: 'a server rack', cart: 'a shopping cart', mannequin: 'a shop mannequin', hanger: 'a clothes rack', atm: 'an ATM', wheelchair: 'a wheelchair', examtable: 'a medical examination table', palm: 'a palm tree', snowman: 'a snowman', boat: 'a small wooden rowing boat', seesaw: 'a playground seesaw', gazebo: 'a wooden gazebo', bus: 'a city bus', truck: 'a small flatbed truck', phonebooth: 'a public phone booth', mailbox: 'a red post box', barricade: 'a striped construction barricade', billboard: 'a billboard', shelfrack: 'a warehouse pallet rack with boxes', handtruck: 'a hand truck', antenna: 'a satellite dish', clothesline: 'a clothesline with laundry', guitar: 'an acoustic guitar on a stand', djbooth: 'a DJ booth',
  cooler: 'a glass-door drinks fridge', schoolchair: 'a school chair', cubicle: 'an office partition', watercooler: 'a water dispenser', printer: 'an office copier', showerbooth: 'a glass shower booth', hospitalbed: 'a hospital bed', ivstand: 'an IV drip stand', fountain: 'a stone fountain', campchair: 'a camping chair', watertank: 'a rooftop water tank', acunit: 'an air-conditioner outdoor unit', slide: 'a playground slide', swing: 'a playground swing set',
  coffee: 'a coffee table', nightstand: 'a nightstand', wardrobe: 'a wardrobe', dresser: 'a chest of drawers', floorlamp: 'a floor lamp', mirror: 'a full-length mirror',
  piano: 'an upright piano', curtain: 'curtains', officechair: 'an office chair', schooldesk: 'a school desk', whiteboard: 'a whiteboard', locker: 'lockers', filing: 'a filing cabinet', podium: 'a podium',
  booth: 'a diner booth', vending: 'a vending machine', storeshelf: 'a supermarket shelf', register: 'a checkout counter', bathtub: 'a bathtub', toilet: 'a toilet', sink: 'a washbasin',
  stairs: 'a flight of stairs', riser: 'a stage riser', pillar: 'a pillar', backdrop: 'a seamless paper backdrop', director: "a director's chair", monitorcart: 'a video monitor cart', cstand: 'a C-stand',
  pine: 'a pine tree', hedge: 'a hedge', flowerbed: 'a flower bed', log: 'a fallen log', tent: 'a camping tent', campfire: 'a campfire', busstop: 'a bus shelter', trafficlight: 'a traffic light',
  streetsign: 'a road sign', bollard: 'a bollard', guardrail: 'a guardrail', crosswalk: 'a zebra crossing', motorbike: 'a motorcycle', van: 'a van', stall: 'a Korean street food tent (pojangmacha)',
  crate: 'a wooden crate', barrel: 'an oil drum', pallet: 'a wooden pallet', ladder: 'a stepladder', drums: 'a drum kit', micstand: 'a microphone stand', amp: 'a guitar amplifier', speaker: 'a PA speaker', synth: 'a keyboard synthesizer on a stand',
  sofa: 'a sofa', table: 'a dining table', cafe: 'a small round café table', chair: 'a chair', desk: 'a desk', bed: 'a bed', shelf: 'a bookshelf', flat: 'a wall', flatdoor: 'a door', flatwin: 'a window', door2: 'double doors', doorslide: 'a sliding barn door', doorglass: 'a glass door', doorsteel: 'a steel door', shutter: 'a roller shutter', lift: 'elevator doors', bars: 'a barred gate', opening: 'an open doorway', arch: 'an archway',
  winbig: 'a large picture window', wingrid: 'a black grid window', windouble: 'a sliding window', winblind: 'a window with venetian blinds', winhanok: 'a Korean lattice paper window', winround: 'a round window', steps: 'a flight of steps', roof: 'a roof', cyc: 'a white cyclorama', rail: 'a railing',
  armchair: 'an armchair', counter: 'a bar counter', stool: 'a bar stool', kitchen: 'a kitchen counter with sink', fridge: 'a fridge', tv: 'a TV on a low cabinet', plant: 'a potted plant', rug: 'a rug', car: 'a parked car', apple: 'an apple box',
  tree: 'a tree', bush: 'a bush', rock: 'a rock', fence: 'a wooden fence', parasol: 'a patio umbrella', picnic: 'a picnic table', bench: 'a park bench', lamp: 'a street lamp', bike: 'a bicycle', cone: 'a traffic cone', bin: 'a trash bin', hydrant: 'a fire hydrant' };
const EN_FIN = { white: 'white', beige: 'beige', gray: 'grey', dark: 'dark', oak: 'wood-panelled', tile: 'tiled', concrete: 'bare concrete', carpet: 'fabric-covered' };
// a colour in one plain word or two, for a colour of one's own: its hue, chroma and lightness as the eye takes them (OKLab)
const HUES = [[20, '분홍색', 'pink'], [40, '빨간색', 'red'], [72, '주황색', 'orange'], [112, '노란색', 'yellow'], [133, '연두색', 'lime green'], [168, '초록색', 'green'], [215, '청록색', 'teal'], [275, '파란색', 'blue'], [318, '보라색', 'purple'], [361, '자주색', 'magenta']];
function colName(c, ko) { const f = (a, b, d) => Math.cbrt(a * c[0] + b * c[1] + d * c[2]), l = f(0.4122, 0.5363, 0.0514), m = f(0.2119, 0.6807, 0.1074), s = f(0.0883, 0.2817, 0.63), L = 0.2105 * l + 0.7936 * m - 0.0041 * s, a = 1.978 * l - 2.4286 * m + 0.4506 * s, b = 0.0259 * l + 0.7828 * m - 0.8087 * s, C = Math.hypot(a, b), h = (Math.atan2(b, a) / DEG + 360) % 360, w = (k, e) => ko ? k : e;
  if (C < 0.03 || (L < 0.3 && C < 0.045)) return L > 0.93 ? w('흰색', 'white') : L > 0.78 ? w('밝은 회색', 'light grey') : L > 0.5 ? w('회색', 'grey') : L > 0.3 ? w('짙은 회색', 'dark grey') : w('검은색', 'black');
  if (h > 30 && h < 115 && C < 0.1 && L > 0.7) return L > 0.9 ? w('크림색', 'cream') : w('베이지색', 'beige'); if (h > 30 && h < 105 && L < 0.62 && C < 0.14) return L < 0.4 ? w('짙은 갈색', 'dark brown') : w('갈색', 'brown');
  const q = HUES.find(([to]) => h < to), light = L > (h > 72 && h < 133 ? 0.92 : 0.78) && C < 0.14, dark = L < (h > 72 && h < 133 ? 0.6 : 0.42); return w((light ? '연한 ' : dark ? '짙은 ' : '') + q[1], (light ? 'light ' : dark ? 'dark ' : '') + q[2]); }
// the finish of a wall in words, for prompts and papers
const finWord = (key, ko) => { const S = surfOf(key, true) || FINISH.white; return S.own ? colName(S.rgb, ko) : ko ? S.name : EN_FIN[key] || S.en || 'plain'; };
const EN_GOBO = { win: 'a window-pane pattern', blind: 'venetian-blind stripes', leaf: 'dappled leaf shadows', break: 'a broken-up breakup pattern', none: 'a clean round spot' };
const EN_MOD = { barn: '', fdiff: 'through a diffusion frame', chimera: 'through a softbox', refl: '', hyper: 'with a narrow reflector', fresatt: 'with a fresnel lens', dome: 'through a large softbox', domegrid: 'through a gridded softbox',
  lantern: 'through a lantern that spreads light all around', open: '', grid: 'with a honeycomb grid', pbox: 'through a softbox' };
const KO_POSE = { stand: '서 있다', sit: '앉아 있다', walk: '걷고 있다', run: '뛰고 있다', squat: '쪼그려 앉아 있다', floor: '바닥에 양반다리로 앉아 있다', kneel: '무릎을 꿇고 앉아 있다', phone: '전화를 귀에 대고 통화하고 있다', bow: '허리를 숙여 인사하고 있다', drive: '운전석에서 운전하고 있다', ride: '차 안에 앉아 있다', wave: '한 손을 들고 있다', point: '손가락으로 가리키고 있다', lie: '누워 있다' };
const KO_AGE = { child: '어린이', teen: '10대', adult: '성인', senior: '노년' };
const DOF_TXT = { en: { deep: 'deep focus, background sharp', moderate: 'moderate depth of field, background slightly soft', shallow: 'shallow depth of field, background softly blurred', 'very shallow': 'very shallow depth of field, background strongly blurred (creamy bokeh)' },
  ko: { deep: '딥 포커스, 배경까지 선명', moderate: '적당한 심도, 배경이 살짝 흐림', shallow: '얕은 심도, 배경이 부드럽게 흐림', 'very shallow': '아주 얕은 심도, 배경이 크게 흐림 (보케)' } };
const HUE_KO = { red: '빨간', orange: '주황', yellow: '노란', green: '초록', cyan: '청록', blue: '파란', purple: '보라', magenta: '마젠타' };
// who a person is, for the prompt: sex, age and build only (the figure is a faceless mannequin, so looks come from the user's own words or references)
const BUILD_EN = { slim: 'slim', normal: '', fit: 'athletic', muscle: 'muscular', big: 'heavyset' }, BUILD_KO = { slim: '마른', normal: '', fit: '탄탄한', muscle: '근육질', big: '큰 체격의' };
const noteLines = (s, ko) => ko ? [s.action ? `액션: ${s.action}` : '', s.dialogue ? `대사: "${s.dialogue}"` : '', s.note ? `메모: ${s.note}` : '']
  : [[s.action, s.dialogue && `"${s.dialogue}"`, s.note].filter(Boolean).length ? `Scene note (Korean): ${[s.action, s.dialogue && `대사 "${s.dialogue}"`, s.note].filter(Boolean).join(' / ')}` : ''];
const aiCopy = text => { try { navigator.clipboard.writeText(text).then(() => toast('프롬프트를 복사했어요'), () => { $('#aiText').select(); toast('자동 복사가 막혔어요. 글을 길게 눌러 복사하세요'); }); } catch (e) { $('#aiText').select(); } };
/* ---------- setups: every camera of the scene on one plan, grouped by the way it looks, in a shooting order kept apart from the story ---------- */
// A setup = shots whose cameras look within 45° of each other (taken from the first shot of the group), so they share the lighting.
// Shooting order lives in each shot's `order` (story order is the strip). All of it reads the stored layout (start keyframes).
const SETUP_COL = ['#3E7BFA', '#E8A317', '#2FA36B', '#C2412D', '#9B5DE5', '#13A8B8', '#D9488F', '#7A8799'];
const setupName = n => '셋업 ' + String.fromCharCode(65 + n);
const shootRank = () => { const ids = state.shots.slice().sort((a, b) => (a.order || 0) - (b.order || 0)).map(s => s.id); return id => ids.indexOf(id) + 1; };
/* ---------- techvis: the 테크비즈 tab (this shot) and a printable sheet of every shot ---------- */
const techTable = s => techRows(s).map(([k, v, n]) => `<tr><th>${k}</th><td>${esc(v)}${n ? `<small>${esc(n)}</small>` : ''}</td></tr>`).join('');
/* ---------- camera: picked by brand, then model and recording mode, in the camera panel (카메라 tab); a new project starts on 36×24 ---------- */
// the brand list only browses: the camera changes when a model is picked
const camBrandOf = S => (SENSORS.find(x => x.id === S.id) || {}).b || '일반 규격';
const descOn = () => { try { return localStorage.getItem('previo.lensdesc') === '1'; } catch (e) { return false; } };
const descSet = v => { try { localStorage.setItem('previo.lensdesc', v ? '1' : '0'); } catch (e) {} };
const setSel = (sel, v) => { sel.value = v; sel.dispatchEvent(new Event('change')); };
/* ---------- tool drawer: beside the stage on wide screens, a bottom sheet over it on phones ---------- */
const PANES = { cam: '카메라', rig: '카메라 장비', light: '조명', set: '세트', person: '인물', shot: '무빙' };
// panes are split into tabs so each fits the screen without scrolling; each pane remembers its tab
// 렌즈 · 초점 · 노출 · 카메라 share one tab, 촬영: callers still ask for them by name, and the value they open is camCv
const CAM_PART = { lens: 'lens', focus: 'focus', expo: 'iris', fmt: 'fmt' };
const camPartOf = v => CAM_PART[v] ? v : 'expo', secOf = (p, t) => p === 'cam' && CAM_PART[t] ? 'shoot' : t;
let camCv = 'lens', camCvLast = 'lens';
const paneTabSel = { cam: 'lens' }; // the camera opens on the lens (its first tab, 샷 크기, is 프로 only)
// panels whose sections never fold on a computer: everything in them stands open (2026-12-31)
const INSP_FIXED = new Set(['cam', 'light', 'person']);
// several sections can be open together; each view remembers which (a list, an old single key still reads)
const openList = x => Array.isArray(x) ? x : x ? [x] : [];
const inspOpenSet = (v, key, on = true) => { const l = openList(inspOpenK[v]).filter(k => k !== key); if (on && key) l.push(key); inspOpenK[v] = l; try { localStorage.setItem('previo.inspopen4', JSON.stringify(inspOpenK)); } catch (e) {} };
// computers: the panel shows the sections of the tool picked on the right index (which stays on screen to switch at once);
// each section lives in one place, the same on a phone and a computer (no windows of their own)
const INSP_PANE = { cam: ['cam:dist', 'cam:shoot'], light: ['light:placed', 'light:sky', 'light:add'], set: ['set:props', 'set:add', 'set:room', 'set:build'], person: ['person:cast', 'person:pose'] };
const inspBase = () => pane || 'cam', inspList = () => inspFocus ? [inspFocus] : (INSP_PANE[pane] || []);
const inspTabBtn = (p, t) => document.querySelector(`.pane[data-pane="${p}"] .ptabs button[data-tab="${t}"]`);
const inspOk = (p, t) => { const rb = $(`#rail button[data-pane="${p}"]`); if (rb && rb.hasAttribute('data-pro') && !isPro()) return false; if (t === '*') return true; const b = inspTabBtn(p, t); return !!b && !(b.hasAttribute('data-pro') && !isPro()); };
// phones: an open panel takes its own part of the screen (under the picture) instead of covering it,
// so what a slider changes stays in view; computers keep the drawer docked on the right as before
// the phone's settings sheet has three steps: 살짝 (a small part), 반 (half), 전체 (all); a tap on its grip goes to the next step and a
// drag snaps to the nearest one. It comes up from the bottom. The step is kept for this visit.
const SHEET_STEPS = ['peek', 'half', 'full'], SHEET_KO = { peek: '살짝', half: '반', full: '전체' };
// phones: the panel opens low ('살짝') and the grip pulls it to half; wider screens keep three sizes
const sheetSteps = () => phone.matches ? ['peek', 'half'] : SHEET_STEPS;
const reTheme = () => { readColors(); buildStrip(); renderAll(); updateBoardIfOpen(); };
const palGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, palSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
// the palette holds what the hand does in the views and what can be put in; properties live in the inspector on the right
const PAL_GROUPS = [['fav', '즐겨찾기'], ['move', '이동 방식'], ['camera', '카메라'], ['show', '표시'], ['measure', '측정']]; // adding lives on the right index (조명 · 세트)
// other words people type for a feature: [a pattern on the item's name, the words]. Search reads them; the list shows only the name
const CMD_SYN = [[/가상선/, '180도 180° 180 이매지너리 라인 액션라인 축 넘기 시선 방향'], [/사진으로 구도/, '레퍼런스 참고 이미지 따라 하기 불러오기'],
  [/계산기/, '심도 dof 화각 노출 피사계 초점거리 센서 크롭 조도 측정'], [/인쇄|콘티 PDF/, 'pdf 프린트 출력 인쇄 스토리보드 종이'],
  [/스토리보드/, '컷 모아 보기 그림 대사'], [/링크로 공유/, 'url 보내기 카톡 전송'], [/프로젝트 파일 저장/, '백업 내려받기 다운로드'], [/파일 가져오기/, '불러오기 열기 백업 복원'], [/csv/i, '엑셀 표 시트'],
  [/AI 프롬프트/, '챗지피티 gpt 이미지 생성 영상 동영상'], [/콜시트/, '일정 스케줄 촬영표 호출'], [/히트맵/, '조도 럭스 밝기 노출'], [/튜토리얼/, '도움말 배우기 사용법 강의 설명'], [/단축키|조작키/, '조작 가이드 단축키 키보드 도움말'],
  [/새로 시작/, '초기화 리셋 지우기'], [/포커스 연습/, '초점 포커스풀러 훈련 게임'], [/모니터/, '뷰파인더 찍히는 화면 미리보기'], [/탑 뷰/, '평면도 부감 위에서'], [/무빙/, '달리 팬 틸트 크레인 트래킹 줌 카메라 움직임'],
  [/카메라 › 카메라/, '센서 바디 기종 알렉사 소니 레드'], [/렌즈/, '화각 밀리 mm 초점거리 줌 단렌즈 망원 광각 표준 확대 넓게 좁게'], [/샷 크기|렌즈 · 화면비/, '클로즈업 풀샷 풀 샷 와이드 미디엄 바스트 웨이스트 니 샷 cu ms fs ws 앵글 하이 로우 버즈아이 더치 높이 각도 크기'],
  [/초점/, '포커스 심도 흐림 아웃포커스 보케 랙 포커스 랙포커스 팔로우 포커스 af mf'], [/노출/, '노출계 조리개 스톱 t값 f값 iso 감도 셔터 nd 밝기 밝게 어둡게'], [/장비/, '삼각대 짐벌 지미집 달리 슬라이더 그립 드론 크레인 스테디캠 핸드헬드 흔들림 들고 찍기'],
  [/조명/, '라이트 불 빛 밝기 밝게 어둡게 색 컬러'], [/시간|날씨/, '해 태양 햇빛 계절 낮 밤 저녁 아침 노을 구름 비 눈 밝게 어둡게'], [/세트 › (놓은 )?소품|^소품 추가/, '가구 의자 책상 물건 배치 인서트 테이블 침대 소파'], [/세트 › 짓기|^짓기/, '벽 문 창문 바닥 천장 지붕 계단 난간 블록 그리기 만들기 세트 건축 스케치업 칠하기 페인트 도배 몰딩 걸레받이 웨인스코팅 인테리어'], [/세트 › 공간/, '방 크기 넓이 평 벽 색 천장 배경 야외 실내'], [/짓기/, '벽 바닥 블록 건물 문 창문'],
  [/인물/, '배우 사람 캐릭터 등장인물 연기자 강아지 키 나이'], [/동작/, '자세 포즈 표정 앉기 서기 관절'], [/메모/, '대사 지문 노트 액션'], [/재생/, '애니매틱 플레이 영상 동영상 미리보기'], [/줄자/, '측정 거리 재기 길이'], [/다중 선택/, '함께 고르기 여러 개 여러개 다중 선택 그룹 묶기 묶음 한꺼번에 같이'], [/^복제/, '복사 붙여넣기 반복 배열 줄지어 같은 간격'],
  [/영상 MP4/, '동영상 비디오 애니매틱 mp4 내보내기 렌더 무비'], [/배치도/, '카메라 위치 평면도 오버헤드 동선 셋업 지도'], [/세트 도면/, '평면도 치수 미술 목공 합판'], [/홈으로/, '처음 화면 프로젝트 목록 문의 새 프로젝트'], [/최신 버전/, '업데이트 새로고침']];
const CMD_GROUPS = [['tool', '도구'], ['view', '보기'], ['shot', '샷'], ['export', '내보내기'], ['settings', '설정'], ['prop', '소품 놓기'], ['fx', '조명 놓기']];
const PANE_NAME = { cam: '카메라', rig: '장비', light: '조명', set: '세트', person: '인물', shot: '무빙' };
const cmdOk = () => $('#startScreen').hidden && $('#keyHelp').hidden && !fp && !seq && !placing;
const vcamOK = () => coarse.matches && !!window.DeviceOrientationEvent;
const syncUiMode = () => { $('#uiModeBtn').textContent = isPro() ? '간편 모드로 바꾸기' : '프로 모드로 바꾸기'; };
/* ---------- projects: each scene is saved on its own; an index lists them for the start screen ---------- */
const IDX = 'framecontis.projects', PK = id => 'framecontis.p.' + id;
const lsGet = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const projects = () => store.list();
const thumbTried = new Set(); // projects whose missing card picture was already attempted this visit
// data version: bump when the saved shape changes and add the step here
const SCHEMA = 11;
// A project can come from someone else (a shared link, a file). The words people write (title, action, dialogue, note, names,
// scene heading, an older project's own camera name and mode) keep every character and are escaped wherever they are shown; every
// other string (ids, kinds, numbers stored as text) loses the characters that could start HTML, keys must be plain words, and
// numbers must be finite — so nothing in a project can turn into markup when the app draws it.
const FREE_TEXT = new Set(['title', 'action', 'dialogue', 'note', 'name', 'sceneNo', 'location', 'mode', 'contact']);
// the shape a project must have to be drawn: a field of the wrong kind (a word where a position belongs, a list where a light belongs)
// takes the value a new shot / project has; a number field that came as text takes its number
const plainObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const okOf = (v, ok, d) => ok(v) ? v : d;
const newId = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
// project templates on the Home screen. Each is a real, editable scene: its set, lights (aimed once at the person, then fixed) and first shots.
const solo = { x: 0, z: 0, face: 180 }, noB = { on: false, x: 1.1, z: 0, face: 270 };
// the first shot of an empty scene: a full shot of the one person, eye level, 35 mm
const firstShots = () => [placeShot({ size: 'FS', eye: true, elev: 0, ff: 35, az: 180, aim: 'A', N: 2.8, dur: 3, A: { x: 0, z: 0, face: 180 }, B: { on: false, x: 1.1, z: 0, face: 270 } })];
const TEMPLATES = {
  blank: { name: '빈 프로젝트', desc: '빈 야외 세트와 인물 한 명', meta: { ie: 'EXT', dn: 'DAY' } },
  ad: { name: '광고', desc: '스튜디오 배경지 · 3점 조명 · 제품 테이블', meta: { sceneNo: '1', location: '스튜디오', ie: 'INT', dn: 'DAY' },
    set: () => ({ env: 'studio', room: null, sun: { on: false, month: 10, hour: 12, north: 0, wx: 'clear' }, bg: 'none',
      lights: [{ id: 'L1', fx: 'cob300', mod: 'dome', role: 'key', x: -2.0, y: 2.2, z: -1.6, track: 'A', dim: 0.45 }, { id: 'L2', fx: 'panel1x1', mod: 'open', role: 'fill', x: 2.2, y: 1.8, z: -1.4, track: 'A', dim: 0.45 },
        { id: 'L3', fx: 'cob120', mod: 'refl', role: 'back', x: 2.1, y: 2.5, z: 1.0, track: 'A', dim: 0.4 }],
      props: [{ id: 'P1', type: 'backdrop', x: 0, z: 1.7, yaw: 180 }, { id: 'P2', type: 'table', x: 0, z: -0.75, yaw: 0 }] }),
    shots: () => [placeShot({ size: 'MLS', eye: true, elev: 0, ff: 40, az: 180, aim: 'A', N: 4, dur: 4, A: solo, B: noB, action: '스튜디오. 모델이 제품 뒤에 선다.' }),
      placeShot({ size: 'MS', eye: true, elev: 0, ff: 50, az: 200, aim: 'A', N: 2.8, dur: 3, A: solo, B: noB, action: '제품을 들어 보인다.' }),
      placeShot({ size: 'CU', elev: 0, ff: 85, az: 165, aim: 'A', N: 2, move: 'dollyin', dur: 3, A: solo, B: noB, action: '미소 · 제품 이름을 말한다.' })] },
  mv: { name: '뮤직비디오', desc: '무대 · 밴드 장비 · 컬러 조명', meta: { sceneNo: '1', location: '공연 무대', ie: 'INT', dn: 'NIGHT' },
    set: () => ({ env: 'studio', room: null, sun: { on: false, month: 10, hour: 21, north: 0, wx: 'clear' }, bg: 'none',
      lights: [{ id: 'L1', fx: 'skypanel', mod: 'grid', x: -2.3, y: 2.9, z: 1.5, track: 'A', dim: 0.4, cmode: 'rgb', hue: 300, sat: 90 }, { id: 'L2', fx: 'skypanel', mod: 'grid', x: 2.3, y: 2.9, z: 1.5, track: 'A', dim: 0.4, cmode: 'rgb', hue: 200, sat: 90 },
        { id: 'L3', fx: 'leko', gobo: 'none', role: 'key', x: -3.0, y: 3.2, z: -3.4, track: 'A', dim: 0.25 }],
      props: [{ id: 'P2', type: 'drums', x: 0, z: 2.6, yaw: 180 }, { id: 'P3', type: 'micstand', x: 0.5, z: -0.35, yaw: 200 },
        { id: 'P4', type: 'amp', x: 1.7, z: 1.4, yaw: 200 }, { id: 'P5', type: 'speaker', x: -2.6, z: 0.6, yaw: 150 }, { id: 'P6', type: 'speaker', x: 2.6, z: 0.6, yaw: 210 }] }),
    shots: () => [placeShot({ size: 'WS', elev: -8, ff: 24, az: 180, aim: 'A', N: 2.8, dur: 4, A: solo, B: noB, action: '인트로. 무대 전체, 로우 앵글.' }),
      placeShot({ size: 'MCU', eye: true, elev: 0, ff: 50, az: 150, aim: 'A', N: 2, dur: 3, A: solo, B: noB, action: '보컬 클로즈업.' }),
      placeShot({ size: 'WS', elev: 10, ff: 24, az: 210, aim: 'A', N: 2.8, move: 'crane', dur: 5, A: solo, B: noB, action: '후렴. 크레인 업.' })] } };
/* ---------- set presets: ready-made spaces (room, furniture, lights, time of day) with a first shot; Home previews them from a high corner ---------- */
// pP(type, x, z, yaw): a piece; rooms are centred on 0,0 with the camera on the −z side, so "the back wall" is +z and a piece facing the camera has yaw 180
const pP = (type, x, z, yaw = 0, o = {}) => ({ type, x, z, yaw, ...o }), pL = (fx, x, y, z, o = {}) => ({ fx, x, y, z, dim: 0.6, ...o });
const pKEY = (x, z, o = {}) => pL('panel', x, 2.2, z, { mod: 'open', role: 'key', track: 'A', dim: 0.23, ...o }), pTOP = (x, z, o = {}) => pL('panel', x, 2.45, z, { mod: 'open', pan: 0, tilt: -89, dim: 0.21, ...o });
const snapOf = () => canon(() => JSON.stringify({ ...state, sel: 0 }));
/* ---------- project file (.previo, formerly .frameconti): download, share sheet on phones, import as a new project ---------- */
const fileName = () => (state.title || 'PREVIO').replace(/[\\/:*?"<>|]+/g, ' ').trim().slice(0, 60) + '.previo'; // older .frameconti files still import
const packProject = () => JSON.stringify({ format: 'previo', schema: SCHEMA, exported: new Date().toISOString(), project: { ...state, sel: 0 } });
/* ---------- full backup: every project and every field-camera photo in one file, restored without touching what is already here ---------- */
const blobURL = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(r.error); r.readAsDataURL(b); });
/* ---------- address bar: #/p/<id> follows the open project; #d=<compressed> carries a whole project in the link ---------- */
const setHash = h => { try { history.replaceState(null, '', h || location.pathname + location.search); } catch (e) {} };
// pictures of the places used to be drawn and kept on the device; they come with the app now (props/sets), so the old copies are cleared
try { Object.keys(localStorage).filter(k => k.startsWith('previo.presetthumbs')).forEach(k => localStorage.removeItem(k)); } catch (e) {}
const mcDate = t => { const d = new Date(t), now = new Date(); return d.toDateString() === now.toDateString() ? `오늘 ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` : `${d.getMonth() + 1}월 ${d.getDate()}일`; };
// settings menu: mode and contact moved off the main screen
const mcMenu = open => { $('#mcMenu').hidden = !open; $('#mcMenuBtn').setAttribute('aria-expanded', open); };
// enquiries go to the address the maker gave; the mail app opens with the message filled in
const ASK_TO = 'soungbin8815@naver.com';
const mcMail = () => { $('#mcSend').href = `mailto:${ASK_TO}?subject=${encodeURIComponent($('#mcSubj').value || '[PREVIO] 문의')}&body=${encodeURIComponent(($('#mcBody').value || '') + '\n\n— PREVIO')}`; };
const FP_VIEWS = { phone: { name: '폰 화면', w: 0.14, d: 0.35 }, tv: { name: 'TV 65형', w: 1.43, d: 2.5 }, cinema: { name: '극장 스크린', w: 0.75, d: 1 } };
const FP_DIFF = {
  easy: { name: '쉬움', view: 'phone', rng: true, read: true, dir: true, meter: true, grace: 1, pace: 0.8, note: '느린 이동 (×0.8) · 폰 화면 기준이라 심도가 넉넉해요 · 거리와 방향 힌트' },
  normal: { name: '보통', view: 'tv', rng: false, read: true, dir: false, meter: true, grace: 0.75, pace: 1, note: '보통 속도 · 65형 TV 기준 심도 · 흐림 미터' },
  hard: { name: '어려움', view: 'cinema', rng: false, read: false, dir: false, meter: false, grace: 0.5, pace: 1.15, note: '빠른 이동 (×1.15) · 극장 스크린 기준이라 심도가 얕아요 · 힌트 없음' },
  pro: { name: '프로', view: 'cinema', rng: false, read: false, dir: false, meter: false, grace: 0.35, pace: 1.3, note: '가장 빠른 이동 (×1.3) · 극장 기준 · 신호 후 0.35초 안에 옮겨야 해요 · 렌즈 링 곡선 그대로' },
};
// which part of the target must stay sharp. Depths are along the camera axis from the head centre (figures face the camera):
// eyes about 8 cm in front of it; the whole face from the nose tip (−10 cm) to the ears (+2 cm). 'body' is the original judgement.
const FP_PARTS = { eye: { name: '눈', s: '눈 한 점' }, face: { name: '얼굴 전체', s: '코끝 ~ 귀' }, body: { name: '몸통', s: '머리 중심 · 기존' } };
const fpPartZ = z => fpPart === 'eye' ? [z - 0.08] : fpPart === 'face' ? [z - 0.10, z + 0.02] : [z];
// difficulty sets how fast the scene plays: the same action, time-scaled
const fpPace = (v, k) => k === 1 ? v : { ...v, dur: v.dur / k, warm: (v.warm || 0) / k, at: t => v.at(t * k), cues: v.cues.map(([t, w]) => [t / k, w]) };
const lerp = (a, b, t) => a + (b - a) * clamp(t, 0, 1);
/* a range never closes up: a lens that can't focus as near as the range wanted shifts it outward */
const RND = (a, b) => a + Math.random() * (b >= a ? b - a : 0.6), LOGR = (a, b) => Math.exp(RND(Math.log(a), Math.log(Math.max(a, b)))), PICK = a => a[Math.floor(Math.random() * a.length)];
// a path through [time, value] keys with eased moves between them (people speed up and slow down)
const keysAt = k => t => { if (t <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const [t0, a] = k[i - 1], [t1, b] = k[i], u = (t - t0) / (t1 - t0 || 1); return a + (b - a) * u * u * (3 - 2 * u); } return k[k.length - 1][1]; };
// nearest a person may stand: outside the lens's close focus (with a margin), never closer than 0.7 m
const zMinOf = L => Math.max(L.mod + 0.15, 0.7);
// cue lists: who must be sharp from when; alternating every `gap` seconds
const alt = (first, n, gap0, gap1) => { const c = [[0, first]]; let t = 0, k = first; for (let i = 1; i < n; i++) { t += RND(gap0, gap1); k = k === 'A' ? 'B' : 'A'; c.push([t, k]); } return { c, end: t + RND(gap0, gap1) }; };
// shot types: default lens, and a generator that builds this attempt's action for the lens actually used (L)
const FP_LEVELS = [
  { id: 'still', t: '정지 피사체', d: '임의 거리 · 최단 시간 포커스', kit: 'masterp', f: 50, N: 2, speed: true,
    gen: L => { const z = LOGR(Math.max(zMinOf(L), 0.8), 9), x = RND(-0.7, 0.7); return { dur: 5, warm: 0, at: () => ({ A: { x, z } }), cues: [[0, 'A']], info: `${z.toFixed(1)}m` }; } },
  { id: 'rack', t: '랙 포커스', d: '큐에 맞춰 전경 ↔ 후경', kit: 'masterp', f: 50, N: 2,
    gen: L => { const z1 = LOGR(Math.max(zMinOf(L), 1), 3.2), z2 = Math.min(10, z1 * RND(1.6, 2.6)), s = PICK([-1, 1]), q = alt(PICK(['A', 'B']), 3 + Math.floor(Math.random() * 2), 2.2, 3.4);
      return { dur: q.end, warm: 0.8, at: () => ({ A: { x: -0.5 * s, z: z1 }, B: { x: 0.6 * s, z: z2 } }), cues: q.c, info: `${z1.toFixed(1)}m ↔ ${z2.toFixed(1)}m` }; } },
  { id: 'walk', t: '걸어오는 인물', d: '카메라로 접근하는 피사체', kit: 'masterp', f: 50, N: 2,
    gen: L => { const z0 = RND(6, 9.5), z1 = RND(Math.max(zMinOf(L), 1.3), 2.6), t0 = RND(0.6, 1.4), T = RND(3.5, 6.5), x0 = RND(-0.4, 0.4), x1 = RND(-0.4, 0.4);
      return { dur: t0 + T + 1.2, warm: 0.6, at: t => ({ A: { x: lerp(x0, x1, (t - t0) / T), z: lerp(z0, z1, (t - t0) / T) } }), cues: [[0, 'A']], info: `${z0.toFixed(1)} → ${z1.toFixed(1)}m · ${T.toFixed(1)}초` }; } },
  { id: 'away', t: '멀어지는 인물', d: '카메라에서 멀어지는 피사체', kit: 'masterp', f: 65, N: 2,
    gen: L => { const z0 = RND(Math.max(zMinOf(L), 1.2), 2.2), z1 = RND(6, 9), t0 = RND(0.8, 1.6), T = RND(3.5, 6);
      return { dur: t0 + T + 1, warm: 0.6, at: t => ({ A: { x: 0.2 * Math.sin(t), z: lerp(z0, z1, (t - t0) / T) } }), cues: [[0, 'A']], info: `${z0.toFixed(1)} → ${z1.toFixed(1)}m` }; } },
  { id: 'diag', t: '대각선으로 지나가기', d: '사선 접근 · 완만한 거리 변화', kit: 'supreme', f: 50, N: 1.5,
    gen: L => { const s = PICK([-1, 1]), z0 = RND(5.5, 8), z1 = RND(Math.max(zMinOf(L), 1.6), 2.8), t0 = RND(0.6, 1.2), T = RND(4, 6);
      return { dur: t0 + T + 1, warm: 0.6, at: t => ({ A: { x: lerp(2.6 * s, -1.2 * s, (t - t0) / T), z: lerp(z0, z1, (t - t0) / T) } }), cues: [[0, 'A']], info: `${z0.toFixed(1)} → ${z1.toFixed(1)}m 대각선` }; } },
  { id: 'run', t: '뛰어오는 인물', d: '고속 접근', kit: 'ultra', f: 40, N: 1.9,
    gen: L => { const z0 = RND(9, 11.5), z1 = RND(Math.max(zMinOf(L), 1.6), 2.6), t0 = RND(0.8, 1.5), T = RND(2, 3);
      return { dur: t0 + T + 1, warm: 0.5, at: t => ({ A: { x: 0.25 * Math.sin(t * 5), z: lerp(z0, z1, (t - t0) / T) } }), cues: [[0, 'A']], info: `${z0.toFixed(0)} → ${z1.toFixed(1)}m · ${T.toFixed(1)}초` }; } },
  { id: 'stopgo', t: '멈칫멈칫', d: '불규칙한 정지 · 후경 인물', kit: 'ultra', f: 85, N: 1.9,
    gen: L => { let t = 0, z = RND(7.5, 9.5); const zEnd = RND(Math.max(zMinOf(L), 1.8), 2.6), n = 3 + Math.floor(Math.random() * 2), k = [[0, z]];
      for (let i = 1; i <= n; i++) { t += RND(0.6, 1.8); k.push([t, z]); const nz = i === n ? zEnd : z - (z - zEnd) * RND(0.25, 0.5); t += RND(0.8, 1.6); z = nz; k.push([t, z]); }
      const f = keysAt(k), bz = RND(6, 8.5), bx = PICK([-1.1, 1.1]); return { dur: t + 1.2, warm: 0.6, at: tt => ({ A: { x: -0.2, z: f(tt) }, B: { x: bx, z: bz } }), cues: [[0, 'A']], info: `${k[0][1].toFixed(1)} → ${zEnd.toFixed(1)}m · ${n}번 멈춤` }; } },
  { id: 'sway', t: '대화 중 흔들림', d: '망원 클로즈업 · 전후 흔들림', kit: 'masterp', f: 135, N: 2,
    gen: L => { const z = RND(Math.max(zMinOf(L) + 0.6, 2.2), 4), a = RND(0.08, 0.2), w1 = RND(0.5, 1.1), w2 = RND(1.3, 2.2), p = RND(0, 6);
      return { dur: 7, warm: 0.8, at: t => ({ A: { x: 0.03 * Math.sin(t * w2), z: z + a * Math.sin(t * w1 * 2 * Math.PI / 2 + p) + a * 0.4 * Math.sin(t * w2 * 2 + p) } }), cues: [[0, 'A']], info: `${z.toFixed(1)}m ± ${Math.round(a * 100)}cm` }; } },
  { id: 'close', t: '클로즈업 접근', d: '망원 접근 · 심도 수 cm', kit: 'masterp', f: 100, N: 2.8,
    gen: L => { const z0 = RND(3.5, 4.6), z1 = Math.max(zMinOf(L) + 0.2, RND(1.3, 1.8)), t0 = RND(0.8, 1.4), T = RND(5, 7), back = RND(0.15, 0.35);
      return { dur: t0 + T + 2.2, warm: 0.8, at: t => ({ A: { x: 0.05 * Math.sin(t * 1.7), z: lerp(z0, z1, (t - t0) / T) + 0.04 * Math.sin(t * 2.3) + (t > t0 + T + 0.5 ? lerp(0, back, (t - t0 - T - 0.5) / 1.2) : 0) } }), cues: [[0, 'A']], info: `${z0.toFixed(1)} → ${z1.toFixed(1)}m` }; } },
  { id: 'duo', t: '엇갈리는 두 사람', d: '두 인물 교차 · 대사마다 랙', kit: 'supreme', f: 65, N: 1.5,
    gen: L => { const a0 = RND(Math.max(zMinOf(L), 1.8), 2.8), a1 = RND(4.5, 6.2), b0 = RND(5, 6.5), b1 = RND(Math.max(zMinOf(L), 2), 3), q = alt(PICK(['A', 'B']), 4 + Math.floor(Math.random() * 2), 2.4, 3.4), T = q.end;
      return { dur: T, warm: 0.8, at: t => ({ A: { x: -0.5, z: lerp(a0, a1, (t - 0.8) / (T - 1.5)) }, B: { x: 0.6, z: lerp(b0, b1, (t - 0.8) / (T - 1.5)) } }), cues: q.c, info: `${q.c.length}번 주고받기` }; } },
];
const fpStore = (k, v) => { try { localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); } catch (e) {} };
const FP_KITS = () => KITS.filter(k => k.id !== 'free' && !k.fish && k.id !== 'gecko');
const fpFocals = k => k.type === 'zoom' ? [...new Set([k.range[0], 18, 24, 35, 50, 75, 100, 135, 200, k.range[1]].filter(f => f >= k.range[0] && f <= k.range[1]))].sort((a, b) => a - b) : k.f;
const fpLevel = id => FP_LEVELS.find(l => l.id === id);
const fpCue = (v, t) => { let k = v.cues[0][1], since = 0; for (const [t0, w] of v.cues) if (t >= t0) { k = w; since = t0; } return { k, since }; };
const fpLimit = (o, d) => { const v = FP_VIEWS[FP_DIFF[d].view]; return FOPT.cocForArcmin(1, o.iw, v.w, v.d); };
const fpSeenAt = dur => Math.max(1, Math.pow(Math.max(dur, 0.007) / 0.444, -0.33));
// --- input: drag the wheel, scroll, arrow keys ---
const fpTurn = d => { if (!fp || !fp.lv || (fp.lv.speed && fp.run && !fp.run.started)) return; const before = fp.ring, now = performance.now(), dt = Math.min(0.25, (now - (fpTurn.t || 0)) / 1000); fpTurn.t = now;
  fpSync(FOCUS_IN.move(fp.lens, fp.ring, d, dt));
  if ((fp.ring === 0 || fp.ring === fp.lens.throw) && before !== fp.ring) try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} if (!fp.run) fpDraw(true); };
const fpFmt = d => isFinite(d) && d < 999 ? d.toFixed(2) + 'm' : '∞';
const ENG_TABS = { cam: '카메라 · 센서', lens: '렌즈 · 광학', focus: '초점 · 심도', light: '조명 · 노출' };
const ENG_ASP = [['1.7778', '16:9'], ['1.85', '1.85:1'], ['2', '2.00:1'], ['2.39', '2.39:1'], ['1.3333', '4:3'], ['1.5', '3:2'], ['c', '직접 입력']];
const ENG_FRAMES = { ECU: ['눈·입 (ECU)', 0.15], CU: ['얼굴 (CU)', 0.3], MCU: ['가슴 위 (MCU)', 0.5], MS: ['허리 위 (MS)', 0.8], MLS: ['무릎 위 (MLS)', 1.25], FS: ['전신 (FS)', 2.1], WS: ['전신 + 주변 (WS)', 4.5], c: ['직접 입력 (화면 높이 m)', 0] };
const engNum = (v, d = 2) => isFinite(v) ? (+v).toFixed(d) : '—';
const engM = m => !isFinite(m) ? '∞' : `${m.toFixed(m < 10 ? 2 : 1)} m <small>${(m / 0.3048).toFixed(1)} ft</small>`;
const engSensor = id => SENSORS.find(x => x.id === id) || SENSOR();
const engKit = () => KITS.find(x => x.id === eng.kit && x.id !== 'free') || KITS.find(x => x.id === 'masterp') || KITS[1];
const engAsp = () => eng.asp === 'c' ? Math.max(0.3, +eng.aspC || 1) : +eng.asp;
const bdg = () => ''; // source tags (제조사 · 기본값 · 추정 · 측정값) are no longer shown
const ef = (k, lab, unit = '', o = {}) => `<label class="ef"><span>${lab}</span><span class="efi"><input type="number" inputmode="decimal" data-ek="${k}" value="${+(+eng[k]).toFixed(o.d ?? 3)}" step="${o.step || 'any'}" min="${o.min ?? 0}"${o.max ? ` max="${o.max}"` : ''}><i>${unit}</i></span></label>`;
const es = (k, lab, opts) => { const o = ([v, t]) => `<option value="${v}"${String(eng[k]) === String(v) ? ' selected' : ''}>${t}</option>`; let h = '', g = null;
  for (const x of opts) { if (x[2] !== g) { if (g) h += '</optgroup>'; g = x[2]; if (g) h += `<optgroup label="${g}">`; } h += o(x); } if (g) h += '</optgroup>';
  return `<label class="ef"><span>${lab}</span><select data-ek="${k}">${h}</select></label>`; };
// a camera, lens or light field: the hidden select keeps the value (and its change event), a C5 button and list stand in for it
const epk = (k, lab, opts) => es(k, lab, opts).replace(/^<label class="ef"><span>/, '<div class="ef pkf"><span>').replace('<select ', '<select hidden aria-hidden="true" tabindex="-1" ').replace(/<\/label>$/, `<span data-pkb="${k}"></span></div><div class="pkslot" data-pkp="${k}"></div>`);
const engSensOpts = (none) => (none ? [['', '비교 안 함']] : []).concat(CAM_BRANDS.flatMap(b => SENSORS.filter(x => x.b === b).map(x => [x.id, `${camShort(x)} · ${x.mode}`, b])));
const er = (k, v, note = '') => `<div class="er"><span>${k}</span><b>${v}</b>${note ? `<small>${note}</small>` : ''}</div>`;
const engAct = (id, t, primary) => `<button class="btn sm${primary ? ' primary' : ''}" data-eact="${id}">${t}</button>`;
const engFold = {}; // tab:box title → open or shut, for this session
/* ---- lens & optics ---- */
// a maker's weight / length figure for the lens table, or a dash where the maker lists none
const physCell = (p, q) => p && p[q] != null ? (q === 'kg' ? `${engNum(p.kg, p.kg < 1 ? 3 : 2)} kg` : `${engNum(p.mm, p.mm % 1 ? 1 : 0)} mm`) : '—';
const PHYS_LEN = { mf: '마운트면에서 렌즈 앞까지', all: '제조사 표기 전체 길이', cap: '캡을 뺀 길이', na: '제조사가 측정 기준을 밝히지 않음' };
// save status beside the title: what the store actually did, not a guess
const shellHM = d => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
const saveState = (t, cls = '') => { const el = $('#saveState'); if (!el) return; el.textContent = t; el.className = 'savest ' + cls; $('#savedAt').textContent = t; };
// upright phones: 샷 and 스토리보드 sit in the top bar, so the bottom bar keeps only the tools
const syncPhTop = () => { $('#topBoard').hidden = !phone.matches; $('#topShot').hidden = true; }; // phones: 보드 is always on the top bar; 샷 is a bottom tab now
// two marked points (head top, lowest visible point) and what that point is → the same shape
const PART_FRAC = { feet: 1, knee: 0.72, waist: 0.48, chest: 0.28, chin: 0.13 }, PART_SIZE = { knee: 'MLS', waist: 'MS', chest: 'MCU', chin: 'CU' };
const CALL_C2 = { cPrepOut: { id: 'cPrep', name: '셋업 바꿀 때' }, cPerOut: { id: 'cPer', name: '샷마다' } }; // the call sheet's minutes: the shown value → its hidden number field
// pictures taken with the field camera of earlier versions: they stay on the device and go along in a backup file
const galDB = () => new Promise((ok, no) => { const r = indexedDB.open('previo-gallery', 1); r.onupgradeneeded = () => r.result.createObjectStore('shots', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const galTx = (mode, fn) => galDB().then(db => new Promise((ok, no) => { const t = db.transaction('shots', mode), q = fn(t.objectStore('shots')); t.oncomplete = () => ok(q && q.result); t.onerror = () => no(t.error); }));
/* ---------- missions only in the tutorial scene; everyone else gets the 「처음 시작하기」 checklist once ---------- */
const isTutScene = () => !!(state && state.meta && state.meta.tut);
