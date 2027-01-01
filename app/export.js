// What leaves the app: prompts for picture and video AI, shot list, setup map, techvis.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- copy / reset ---------- */
// the shot list as rows: shared by the clipboard copy (tab separated) and the CSV file
function shotTable() {
  const S = SENSOR();
  const head = [
    '샷',
    '인물',
    '사이즈',
    '앵글',
    '초점거리',
    '조리개',
    '셔터',
    '수평 화각',
    '왜곡',
    '배경 확대비',
    '카메라 높이',
    '팬/틸트/롤',
    '초점 거리',
    '무빙',
    '끝 렌즈',
    '끝 높이',
    '초점 대상',
    '카메라 이동(m)',
    '인물 동선',
    '길이(초)',
    '액션',
    '대사',
    '메모',
  ];
  const rows = state.shots.map((s, i) => {
    const sp = specList(s);
    return [
      `S${String(i + 1).padStart(2, '0')}`,
      sp.cast,
      sp.text[0],
      sp.text[1],
      fmt(s.f, s.f < 20 ? 1 : 0) + 'mm',
      stopTxt(s.N),
      `${s.shutter ?? 180}° (1/${shutterSpeed(s.shutter ?? 180)})`,
      fmt(sp.o.hf / DEG) + '°',
      sp.dist,
      `${fmt(sp.cp.ratio, 2)}× (배경 +${fmtM(sp.cp.B)})`,
      fmt(s.cam.y, 2) + 'm',
      `${fmt(s.cam.pan, 0)}° / ${fmt(s.cam.tilt, 0)}° / ${fmt(s.cam.roll, 0)}°`,
      fmtM(sp.o.fd),
      sp.mv.ko,
      ...endCols(s),
      s.dur,
      s.action,
      s.dialogue,
      s.note,
    ].map(v => String(v ?? '').replace(/\s+/g, ' '));
  });
  const cast = castKeys()
    .filter(k => k === 'A' || state.shots.some(x => x[k] && x[k].on))
    .map(k => `${k}${castName(k) !== k ? ' ' + castName(k) : ''} (${castType(k)})`)
    .join(', ');
  const meta = [
    state.title,
    `시간대: ${todLabel()}`,
    `${fpsNow()}fps`,
    `배역: ${cast}`,
    `카메라: ${S.name} (${S.mode}) ${fmt(S.w, 2)}×${fmt(S.h, 2)}mm · ${state.aspect}${state.squeeze > 1 ? ` · 아나모픽 ${state.squeeze}x` : ''} · 렌즈: ${KIT().name}`,
  ];
  return { meta, head, rows };
}
// no clipboard (iframe, http, old Safari): show the text in settings, focused and selected, so a long-press copy is one step
function copyFallback(text) {
  xMenu(true);
  const box = $('#copyFallback');
  box.hidden = false;
  box.innerHTML =
    '<p class="mini" style="margin:4px 0">길게 눌러 복사</p><textarea class="copybox" readonly></textarea>';
  const ta = box.querySelector('textarea');
  ta.value = text;
  requestAnimationFrame(() => {
    ta.scrollIntoView({ block: 'center' });
    ta.focus({ preventScroll: true });
    ta.select();
    try {
      ta.setSelectionRange(0, text.length);
    } catch (e) {}
  });
  toast('자동 복사가 막혀 있어 설정에 글을 띄웠어요');
}
function copyShotList() {
  const { meta, head, rows } = shotTable(),
    text = `${meta.join('\n')}\n${head.join('\t')}\n${rows.map(r => r.join('\t')).join('\n')}` + rentalText();
  const fb = () => copyFallback(text);
  try {
    navigator.clipboard.writeText(text).then(() => toast('샷 리스트를 복사했어요'), fb);
  } catch (e) {
    fb();
  }
}
// CSV with a BOM so Excel opens the Korean text as UTF-8
async function saveCsv() {
  const { meta, head, rows } = shotTable(),
    q = v => (/[",\r\n]/.test((v = String(v))) ? `"${v.replace(/"/g, '""')}"` : v);
  const csv =
    '\uFEFF' +
    [...meta.map(m => q(m)), '', head.map(q).join(','), ...rows.map(r => r.map(q).join(','))].join('\r\n') +
    '\r\n';
  const name = fileName().replace(/\.previo$/, '') + ' 샷리스트.csv';
  const dl = window.claude && window.claude.use ? await window.claude.use('downloads').catch(() => null) : null;
  if (dl) {
    try {
      await dl.save({ filename: name, data: csv });
      toast(`${name} 저장했어요`);
    } catch (e) {
      toast('저장을 취소했어요');
    }
    return;
  }
  downloadBlob(new Blob([csv], { type: 'text/csv;charset=utf-8' }), name);
  toast(`${name} 저장했어요`);
}

function rentalText() {
  const groups = {};
  state.shots.forEach((sh, i) => {
    const n = kitName(sh);
    (groups[n] = groups[n] || []).push(`S${String(i + 1).padStart(2, '0')}`);
  });
  const q = placeOf(lightCtx(cur())),
    env = envNow();
  return (
    `\n\n카메라 장비\n` +
    Object.entries(groups)
      .map(([n, shots]) => `${n}\t${shots.join(', ')}`)
      .join('\n') +
    `\n\n조명 (${q ? `${q.own ? `실내 세트 약 ${Math.round(q.area)}㎡` : `${q.py}평 실내`}, 천장 ${q.h}m, ${finWord(q.fin, true)} 벽` : `야외 · ${env.name}`})\n` +
    [...new Map(state.shots.flatMap(sh => shotLights(sh).filter(l => !isGrip(l))).map(l => [l.id, l])).values()]
      .map(
        l =>
          `${FIX(l.fx).name}\t${Math.round((l.dim ?? 1) * 100)}%\t${(modOf(l) || { name: '—' }).name}\t높이 ${fmt(l.y, 2)}m`,
      )
      .join('\n') +
    (state.set.props.length ? `\n\n세트 · 소품\n` + state.set.props.map(o => propWord(o, true)).join(', ') : '')
  );
}
// the shot strip folds down to one slim row so the stage gets the height back; remembered per device
function stripFold(fold) {
  $('.shots').classList.toggle('folded', fold);
  $('#stripToggle').setAttribute('aria-expanded', !fold);
  try {
    localStorage.setItem('framecontis.strip', fold ? '0' : '1');
  } catch (e) {}
  syncStripCur();
  wsz = null;
  vsz = null;
  requestAnimationFrame(() => {
    fitApp();
    renderAll();
  });
}
// until the person opens or folds it themselves, the strip follows the scene: on a phone one line for one shot, the pictures as soon as there are two (a short screen needs the height for the set)
function stripSelf() {
  let kept = null;
  try {
    kept = localStorage.getItem('framecontis.strip');
  } catch (e) {}
  const fold = phone.matches && (state.shots.length < 2 || innerHeight < 600),
    box = $('.shots');
  if (kept !== null || box.classList.contains('folded') === fold) return;
  box.classList.toggle('folded', fold);
  $('#stripToggle').setAttribute('aria-expanded', !fold);
  wsz = null;
  vsz = null;
}
var stripAt = ''; // the shot the strip was last scrolled to: another shot, another number of shots or an opened strip brings the shot in hand into sight; otherwise it stays where the person left it
function syncStripCur() {
  const at = [cur() && cur().id, state.shots.length, $('.shots').classList.contains('folded'), phone.matches].join();
  if (at !== stripAt)
    requestAnimationFrame(() => {
      const c = document.querySelector('#strip .card[aria-current="true"]');
      if (c && c.offsetWidth)
        try {
          stripAt = at;
          c.scrollIntoView({ inline: 'nearest', block: 'nearest' });
        } catch (e) {}
    });
  const s = cur();
  if (s)
    $('#stripCur').textContent = seq
      ? `S${String(state.sel + 1).padStart(2, '0')} · ${seq.line}`
      : phone.matches && !$('.shots').classList.contains('folded')
        ? stripSum()
        : [`S${String(state.sel + 1).padStart(2, '0')}`, sizeWord(s), `${fmt(s.f, s.f < 20 ? 1 : 0)}mm`]
            .filter(Boolean)
            .join(' · ');
  document.querySelectorAll('#tl .tl-seg').forEach(b => b.setAttribute('aria-current', +b.dataset.i === state.sel));
} // the timeline marks the picked shot too
let resetArm = null;

function enFixture(fx) {
  const k = fixKind(fx.id);
  if (/^hmi/.test(fx.id)) return 'HMI';
  if (k === 'fresnel')
    return /^dedo/.test(fx.id)
      ? 'small tungsten spotlight'
      : /^(red|blonde)/.test(fx.id)
        ? 'open-face tungsten light'
        : 'tungsten fresnel';
  return (
    {
      cob: 'LED spotlight',
      panel: 'LED panel',
      tube: 'LED tube light',
      bulb: 'practical lamp in frame',
      china: 'paper lantern (china ball)',
      balloon: 'balloon light',
      leko: 'ellipsoidal spotlight',
      street: 'street lamp',
    }[k] || 'light'
  );
}
function hueWord(c) {
  const m = Math.max(...c),
    n = Math.min(...c);
  if (m - n < 0.12 * m) return null;
  const [r, g, b] = c.map(v => v / m);
  let h =
    r === 1
      ? ((g - b) / (1 - Math.min(g, b) || 1)) * 60
      : g === 1
        ? 120 + ((b - r) / (1 - Math.min(r, b) || 1)) * 60
        : 240 + ((r - g) / (1 - Math.min(r, g) || 1)) * 60;
  h = (h + 360) % 360;
  return h < 15 || h >= 340
    ? 'red'
    : h < 40
      ? 'orange'
      : h < 65
        ? 'yellow'
        : h < 160
          ? 'green'
          : h < 200
            ? 'cyan'
            : h < 255
              ? 'blue'
              : h < 290
                ? 'purple'
                : 'magenta';
}
// where something is, seen from the subject: in front, from the side, from behind; on screen left or right; how high
function dirWords(s, from, T, ko) {
  const B = shotBasis(s),
    toL = norm({ x: from.x - T.x, y: 0, z: from.z - T.z }),
    toC = norm({ x: s.cam.x - T.x, y: 0, z: s.cam.z - T.z });
  const a = Math.acos(clamp(dot(toL, toC), -1, 1)) / DEG,
    right = dot(toL, B.r) > 0,
    el = Math.atan2(from.y - T.y, Math.hypot(from.x - T.x, from.z - T.z)) / DEG;
  const hi = el > 55 ? 0 : el > 25 ? 1 : el < -8 ? 3 : 2,
    side = ko ? (right ? '화면 오른쪽' : '화면 왼쪽') : right ? 'screen right' : 'screen left';
  const h = (
    ko
      ? ['바로 위에서', '높은 곳에서', '머리 높이에서', '아래에서']
      : ['from directly above', 'from high', 'at head height', 'from below']
  )[hi];
  const text = ko
    ? a < 25
      ? `카메라 쪽 정면에서, ${h}`
      : a < 70
        ? `${side} 45° 앞에서, ${h}`
        : a < 115
          ? `${side} 옆에서, ${h}`
          : `뒤쪽 ${side}에서, ${h}`
    : a < 25
      ? `from near the camera, ${h}`
      : a < 70
        ? `from ${side}, about 45° to the front, ${h}`
        : a < 115
          ? `from ${side} at the side, ${h}`
          : `from behind on ${side}, ${h}`;
  return { a, text };
}
function lookWords(k, ko) {
  const c = castOf(k);
  if (c.who === 'dog') {
    const fur = FURS[c.outfit % FURS.length];
    return ko
      ? `${{ s: '소형', m: '중형', l: '대형' }[c.size || 'm']} ${colorName(fur, 'ko')} 강아지`
      : `a ${{ s: 'small', m: 'medium-sized', l: 'large' }[c.size || 'm']} ${colorName(fur)} dog`;
  }
  const f = c.who === 'f',
    age = c.age || 'adult',
    b = BUILDS[c.build] ? c.build : 'normal';
  if (ko) return [BUILD_KO[b], KO_AGE[age] || AGES[age], f ? '여성' : '남성'].filter(Boolean).join(' ');
  const who = f ? (age === 'child' ? 'girl' : 'woman') : age === 'child' ? 'boy' : 'man';
  return [
    age === 'senior' ? 'an elderly' : age === 'teen' ? 'a teenage' : age === 'child' ? 'a young' : 'an adult',
    BUILD_EN[b],
    who,
  ]
    .filter(Boolean)
    .join(' ');
}
// where a shot plays, for the papers and prompts: the ready-made room, or a set of one's own that shuts out the sky; null outdoors
function placeOf(L) {
  const rm = L.rm,
    R = !rm && L.ins && L.ins.shut ? L.ins.R : null;
  return rm
    ? { py: rm.py, area: rm.area, h: rm.h, fin: rm.fin, n: L.nWin || 0, trim: roomTrim(rm, 0), tmat: rm.tmat }
    : R
      ? { own: 1, area: R.area, h: +R.h.toFixed(1), fin: R.fin, n: R.wins, ...trimRound(L.F, R) }
      : null;
}
// the places of the ready-made sets, for the English prompt (the names are those of SET_PRESETS and TEMPLATES)
const PLACE_EN = {
  거실: 'a living room',
  침실: 'a bedroom',
  '주방 · 식탁': 'a kitchen with a dining table',
  카페: 'a cafe',
  편의점: 'a convenience store',
  사무실: 'an office',
  교실: 'a classroom',
  병실: 'a hospital room',
  욕실: 'a bathroom',
  취조실: 'a police interrogation room',
  밤거리: 'a city street',
  공원: 'a park',
  놀이터: 'a playground',
  캠핑장: 'a campsite',
  옥상: 'the rooftop of a building',
  '촬영 스튜디오': 'a photo and film studio',
  스튜디오: 'a photo and film studio',
  '공연 무대': 'a concert stage',
};
// what the scene is called, as the prompt says it: a name of one's own stays as it was written
function placeName(ko) {
  const n = ((state.meta || {}).location || '').trim();
  return !n || ko ? n : PLACE_EN[n] || n;
}
// a lamp with no piece of its own: the fire or the lamp it burns in, or what hangs or stands at that height
function bulbWord(P, ko) {
  const near = state.set.props
      .filter(p => Math.hypot(p.x - P.x, p.z - P.z) < 0.6)
      .find(p => /^(campfire|fireplace)$/.test(p.type) || /lamp|lantern|candle|chandelier/.test(EN_PROP[p.type] || '')),
    fire = !!near && /^(campfire|fireplace)$/.test(near.type);
  if (near) return { fire, text: ko ? PROPS[near.type].name : lampWord(near.type, 1) };
  const at = P.y >= 1.9 ? 0 : P.y >= 1.2 ? 1 : 2;
  return { fire, text: (ko ? ['천장 전구', '스탠드', '테이블 램프'] : ['hanging light bulb', 'floor lamp', 'table lamp'])[at] };
}
// the mouldings of a room in words; a plain skirting goes without saying
const TRIM_WORD = {
  c: ['천장 몰딩', 'crown moulding'],
  r: ['허리 몰딩', 'a dado rail with a contrasting lower wall'],
  w: ['웨인스코팅', 'wainscoting'],
  f: ['벽 전체 웨인스코팅', 'full-height wainscot panelling'],
};
const trimWord = (q, ko) => {
  const w = TRIM_WORD[q.trim];
  return !w
    ? ''
    : ko
      ? `, ${q.tmat ? finWord(q.tmat, true) + ' ' : ''}${w[0]}`
      : `, ${q.tmat && q.trim !== 'r' ? finWord(q.tmat) + ' ' : ''}${w[1]}`;
};
const WHEELS = new Set(['car', 'taxi', 'policecar', 'ambulance', 'van', 'bus', 'truck', 'kickboard']);
// the English words for so many of a piece, without its article: 'floor lamp', 'floor lamps', 'candelabras with candles'
function lampWord(t, n) {
  const w = (EN_PROP[t] || 'lamp').replace(/^(an?|the|some) /, '');
  return n < 2
    ? w
    : w.replace(/^.*?(?= (?:of|with|on) |$)/, m =>
        /(lights|bras)$/.test(m) ? m : m + (/(s|x|ch|sh)$/.test(m) ? 'es' : 's'),
      );
}
function promptParts(s, lang = 'en') {
  const ko = lang === 'ko',
    o = optics(s),
    B = shotBasis(s),
    L = lightCtx(s),
    sz = autoSize(s, o),
    an = autoAngle(s),
    keys = subjKeys(s),
    WB = s.wb || 5600;
  const scr = p => {
      const d = sub3(p, B.P),
        z = dot(d, B.f);
      return z > 0.1 ? { x: dot(d, B.r) / z / o.tanH, y: dot(d, B.u) / z / o.tanV, z } : null;
    },
    it = insertOf(s),
    thing = it && thingWords(it, ko);
  const third = x =>
    ko
      ? x < -0.45
        ? '화면 왼쪽 1/3'
        : x < -0.1
          ? '중앙에서 약간 왼쪽'
          : x > 0.45
            ? '화면 오른쪽 1/3'
            : x > 0.1
              ? '중앙에서 약간 오른쪽'
              : '화면 중앙'
      : x < -0.45
        ? 'on the left third of the frame'
        : x < -0.1
          ? 'just left of centre'
          : x > 0.45
            ? 'on the right third of the frame'
            : x > 0.1
              ? 'just right of centre'
              : 'in the centre of the frame';
  // people: who they are (sex, age, build), how they stand, where in frame and which way they face
  const people = keys.map(k => {
    const c = castOf(k),
      sb = s[k],
      nm = (c.name || '').trim(),
      q = scr({ x: sb.x, y: headY(s, sb), z: sb.z });
    const fa = sb.face * DEG,
      toC = Math.atan2(s.cam.x - sb.x, s.cam.z - sb.z),
      da = Math.abs((((fa - toC) / DEG + 540) % 360) - 180),
      fi = da < 30 ? 0 : da < 75 ? 1 : da < 115 ? 2 : 3;
    const facing = (
      ko
        ? ['카메라를 정면으로 봄', '3/4 측면', '옆모습', '뒷모습']
        : ['facing the camera', 'in three-quarter view', 'in profile', 'with their back to the camera']
    )[fi];
    const out = !q || Math.abs(q.x) > 1.05,
      on = c.who !== 'dog' && sb.pose === 'sit' && seatUnder(sb),
      pose = on
        ? ko
          ? `${PROPS[on.o.type].name}에 앉아 있다`
          : `sitting on ${EN_PROP[on.o.type] || 'a chair'}`
        : ko
          ? KO_POSE[sb.pose || 'stand']
          : EN_POSE[sb.pose || 'stand'];
    if (it && !(q && Math.abs(q.x) < 1 && Math.abs(q.y) < 1)) {
      const part = !!bodyInFrame(s, k, o);
      return {
        k,
        out: !part,
        look: lookWords(k, ko),
        line: `${k}${nm ? ` (${nm})` : ''}: ${ko ? `${lookWords(k, true)}, 얼굴은 화면 밖이고 몸 일부만 보임` : `${lookWords(k)}, only part of the body in frame, no face visible`}`,
      };
    } // a shot of a thing
    return {
      k,
      out,
      look: lookWords(k, ko),
      line: `${k}${nm ? ` (${nm})` : ''}: ${lookWords(k, ko)}, ${pose}${c.who !== 'dog' && EXPRS[sb.expr] ? ', ' + (ko ? EXPR_KO : EXPR_EN)[sb.expr] : ''}, ${facing}, ${out ? (ko ? '화면 밖' : 'outside the frame') : third(q.x)}${it ? (ko ? ', 초점 밖이라 흐리게 보임' : ', soft and out of focus') : ''}`,
    };
  });
  // the place, and the time of day — only from the time-of-day field and the weather
  const q = placeOf(L),
    t = todOf(),
    daylight = t !== 'night' && t !== 'studio',
    name = placeName(ko),
    inside = !q && (state.meta || {}).ie === 'INT' && (t === 'studio' || !!name), // a studio or a stage has no walls of its own
    named = name ? name + ', ' : '',
    around = T => // from a roof the city is looked out over, not stood in
      bgOf() === 'city' && (state.meta || {}).location === '옥상'
        ? ko
          ? '고층 빌딩이 내다보이는 도심'
          : 'a downtown skyline of high-rise buildings'
        : T[bgOf()];
  const place = ko
    ? q
      ? `실내: ${named}약 ${Math.round(q.area)}㎡ ${q.own ? '세트' : '방'}, ${finWord(q.fin, true)} 벽${trimWord(q, true)}, 천장 ${q.h}m${q.n ? `, 창 ${q.n}개` : ''}`
      : inside
        ? `실내: ${name || '스튜디오'}`
        : `야외${name || backdropOn() ? ': ' : ''}${[name, backdropOn() && (name ? '주변은 ' : '') + around(BG_KO)].filter(Boolean).join(', ')}`
    : q
      ? `Interior: ${named}a room of about ${Math.round(q.area)} m² with ${finWord(q.fin)} walls${trimWord(q)} and a ${q.h} m ceiling${q.n ? `, ${q.n} window${q.n > 1 ? 's' : ''}` : ''}`
      : inside
        ? `Interior: ${name || 'a studio'}`
        : `Exterior: ${[name, backdropOn() && (name ? 'surroundings: ' : '') + around(BG_EN)].filter(Boolean).join(', ') || 'an open outdoor location'}`;
  const time = timeWords(ko);
  const props = [
    ...new Set(
      state.set.props
        .filter(p => {
          if (it && p === it.o) return false;
          const d = propDims(p),
            q = scr({ x: p.x, y: yOf(p) + d.h / 2, z: p.z });
          return q && Math.abs(q.x) < 1.1 && Math.abs(q.y) < 1.2 && q.z < 25;
        })
        .map(p => propWord(p, ko))
        .filter(Boolean),
    ),
  ];
  // lights, from the placed fixtures and the sun the time of day sets: role, fixture, direction, quality, colour
  const fk = afKey(s),
    T = it ? it.m : { x: s[fk].x, y: headY(s, s[fk]), z: s[fk].z };
  const all = L.lights
      .map(li => {
        const d = sub3(li.P, T),
          E = li.I0 / Math.max(0.2, dot(d, d));
        return { li, E, dw: dirWords(s, li.P, T, ko) };
      })
      .sort((a, b) => b.E - a.E),
    set = {};
  // the lamps, signs and headlights of the set are told by kind, when they are in the frame or light the person
  for (const x of all) {
    const o = x.li.prop;
    if (!o) continue;
    const g = set[o.type] || (set[o.type] = { ...x, E: 0, at: new Map() });
    g.E += x.E;
    if (!g.at.has(o.id)) {
      const q = scr({ x: o.x, y: yOf(o) + propDims(o).h * 0.7, z: o.z });
      g.at.set(o.id, q && Math.abs(q.x) < 1 && Math.abs(q.y) < 1 ? q : null);
    }
  }
  const most = Math.max(0, ...all.filter(x => !x.li.prop).map(x => x.E), ...Object.values(set).map(g => g.E));
  const lit = [
    ...all.filter(x => !x.li.prop),
    ...Object.values(set).filter(g => g.E > most * 0.05 || [...g.at.values()].some(Boolean)),
  ].sort((a, b) => b.E - a.E);
  const ambient = (L.ins && L.ins.R ? 0 : L.env.sky || 0) * 0.5 + (L.Eind || 0),
    key = lit[0];
  const lights = lit.map((x, i) => {
    if (x.at) {
      const o = x.li.prop,
        see = [...x.at.values()].filter(Boolean),
        n = x.at.size,
        warm =
          !lampOf(o).rgb &&
          !lampOf(o).own &&
          !/^pic_/.test(Object.keys(lampOf(o).glow || {})[0] || '') &&
          x.li.K < 3500,
        ride = WHEELS.has(o.type);
      return ko
        ? `${i ? '실용등' : '키 라이트(실용등)'}: ${warm ? '따뜻한 빛의 ' : ''}${PROPS[o.type].name}${n > 1 ? ` ${n}개` : ''}${ride ? '의 등' : ''}, ${see.length ? third(see[0].x) + '에 보임' : '화면 밖, ' + x.dw.text}`
        : `${i ? 'practical' : 'key light (practical)'}: ${n > 1 ? n + ' ' : ''}${warm ? 'warm ' : ''}${lampWord(o.type, n)}${ride ? ' with the lights on' : ''}, ${see.length ? 'visible in frame, ' + third(see[0].x) : 'off-screen, ' + x.dw.text}, glowing`;
    }
    const l = x.li.l,
      fx = FIX(l.fx),
      md = modOf(l, fx),
      si = x.li.size >= 0.5 ? 0 : x.li.size >= 0.2 ? 1 : 2;
    const coloured = fx.rgb ? l.cmode === 'rgb' || l.cmode === 'gel' : GELS[l.gel] && GELS[l.gel].t,
      hw = coloured && hueWord(x.li.col);
    const practical = /^(bulb|china|street)$/.test(fixKind(l.fx)),
      ri = practical ? 4 : x.dw.a > 115 ? 3 : i === 0 ? 0 : x.E > key.E * 0.4 ? 1 : 2;
    const role = (
      ko
        ? ['키 라이트', '보조 키', '필 라이트', '역광·림 라이트', '실용등']
        : ['key light', 'second key', 'fill light', 'backlight / rim light', 'practical']
    )[ri];
    const col = hw
      ? ko
        ? `${HUE_KO[hw]}색`
        : `${hw}-coloured`
      : x.li.K < WB - 700
        ? ko
          ? `따뜻한 빛(${x.li.K}K)`
          : `warm (${x.li.K}K)`
        : x.li.K > WB + 1200
          ? ko
            ? `푸른 빛(${x.li.K}K)`
            : `cool blue-ish (${x.li.K}K)`
          : ko
            ? `중성 흰빛(${x.li.K}K)`
            : `neutral white (${x.li.K}K)`;
    if (practical) {
      const q = scr(x.li.P),
        vis = q && Math.abs(q.x) < 1 && Math.abs(q.y) < 1,
        kind = fixKind(l.fx),
        b = kind === 'bulb' ? bulbWord(x.li.P, ko) : null;
      return ko
        ? `실용등: ${b && b.fire ? '주황빛으로 타오르는' : col} ${b ? b.text : { china: '종이 등', street: '가로등' }[kind]}, ${vis ? third(q.x) + '에 보임' : '화면 밖'}`
        : `practical: ${b && b.fire ? 'warm orange ' : hw ? hw + ' ' : x.li.K < 3500 ? 'warm ' : ''}${b ? b.text : { china: 'paper lantern', street: 'street lamp' }[kind]} ${vis ? 'visible in frame, ' + third(q.x) : 'off-screen'}, glowing`;
    }
    const q = (ko ? ['부드러운', '조금 부드러운', '딱딱한(하드)'] : ['soft', 'semi-soft', 'hard'])[si],
      cut =
        x.li.cut < 0.99
          ? ko
            ? ', 네트·실크로 줄임'
            : `, cut down by ${x.li.cut <= 0.55 ? 'a net / silk (about one stop)' : 'a single net'}`
          : '';
    if (ko)
      return `${role}: ${q} ${col} ${fixName(l.fx).replace(/ \(.*\)/, '')}${md && EN_MOD[md.id] ? ` (${md.name})` : ''}${fx.gobo ? ` · ${GOBOS[l.gobo || 'win']} 패턴` : ''}, ${x.dw.text}${cut}`;
    return `${role}: ${q} ${col} ${enFixture(fx)}${md && EN_MOD[md.id] ? ' ' + EN_MOD[md.id] : ''}${fx.gobo ? ` projecting ${EN_GOBO[l.gobo || 'win'] || 'a pattern'}` : ''}, ${x.dw.text}${cut}`;
  });
  if (daylight && L.sunDir && L.env.sun) {
    const sp = { x: T.x + L.sunDir.x * 50, y: T.y + L.sunDir.y * 50, z: T.z + L.sunDir.z * 50 };
    lights.unshift(`${ko ? '햇빛' : 'sunlight'} ${dirWords(s, sp, T, ko).text}`);
  }
  const ratio = key
      ? key.E /
        Math.max(
          1,
          ambient +
            lit
              .slice(1)
              .filter(x => x.dw.a < 115)
              .reduce((m, x) => m + x.E, 0),
        )
      : 0,
    sunny = !key && daylight && L.sunDir && L.env.sun,
    ci = sunny ? 4 : !key ? 3 : ratio > 8 ? 0 : ratio > 3 ? 1 : 2;
  const contrast = (
    ko
      ? [
          '강한 대비, 깊은 그림자의 로우키',
          '적당한 대비, 자연스러운 그림자',
          '부드럽고 대비가 낮은 톤',
          '환경광만으로 밝힘',
          '자연광으로 밝힘',
        ]
      : [
          'high-contrast, low-key look with deep shadows',
          'moderate contrast, natural shadows',
          'soft, low-contrast look',
          'lit only by ambient light',
          'lit by natural daylight',
        ]
  )[ci];
  // lens: full-frame equivalent; depth of field from the computed limits and how far the background is
  const { p: sbF, z: depth } = filmed(s),
    bg = bgDistance(s, sbF),
    dofK = dofClass(o, depth + (isFinite(bg) ? bg : 60));
  const kit = KIT(),
    ana = kit.sq > 1,
    asp =
      state.aspect === '2.39:1'
        ? ko
          ? '2.39:1 아나모픽 와이드'
          : '2.39:1 anamorphic widescreen'
        : state.aspect === '9:16'
          ? ko
            ? '9:16 세로'
            : '9:16 vertical'
          : state.aspect;
  const tilt =
    Math.abs(s.cam.tilt) < 4
      ? ko
        ? '수평'
        : 'level'
      : s.cam.tilt < 0
        ? ko
          ? `${Math.round(-s.cam.tilt)}° 아래로`
          : `tilted down ${Math.round(-s.cam.tilt)}°`
        : ko
          ? `${Math.round(s.cam.tilt)}° 위로`
          : `tilted up ${Math.round(s.cam.tilt)}°`;
  const mv = { ...(MOVES.find(m => m.k === s.move) || MOVES[0]), ko: moveName(s) };
  const size = it
    ? ko
      ? `${SIZES.INS.ko}, ${thing}${it.close ? ' 클로즈업' : ''}`
      : it.close
        ? `${EN_SIZE.INS}, close-up of ${thing}`
        : `${EN_SIZE.INS} of ${thing}`
    : ko
      ? SIZES[sz]
        ? SIZES[sz].ko
        : '샷'
      : EN_SIZE[sz] || 'shot';
  return {
    ko,
    o,
    sz,
    size,
    thing,
    an,
    eq: Math.round(o.eq),
    dofK,
    dof: DOF_TXT[lang][dofK],
    asp,
    ana,
    tilt,
    people,
    place,
    time,
    t,
    props,
    lights,
    contrast,
    WB,
    ...movePrompt(s, mv),
    focusK:
      it && (s.focus === 'M' || (s.afT || 'auto') === 'auto')
        ? thingThe(it, ko)
        : s.focus !== 'M' || (depth > o.near && depth < o.far)
          ? fk
          : ko
            ? `${fmtM(o.fd)} 앞 (${fk}는 흐림)`
            : `a point ${fmt(o.fd, 2)} m from the lens (${fk} is soft)`,
  };
}
// the move with the way it is carried; a camera that only stands is then simply handheld, not locked off
function movePrompt(s, mv) {
  const c = CARRY[s.rig],
    m = EN_MOVE[s.move] || EN_MOVE.static;
  if (!c) return { mv, move: m };
  const still = s.move === 'static',
    t = still ? c[0].replace(/^/, 'camera ') : `${m[0].replace('locked-off camera with a ', '')}, ${c[0]}`;
  return { mv: { ...mv, ko: still ? c[2] : `${mv.ko}, ${c[2]}` }, move: [t, still ? c[1] : `${m[1]} (${c[1]})`] };
}
// notes written in Korean go on their own line, so the English prompt stays English
// the move and the blocking in words, measured against the start camera: forward/back, sideways, up/down, pan, lens, focus;
// each person's walk by screen direction, with the moment they leave or enter the frame
function pathWords(s, ko) {
  const e = s.end;
  if (!e) return '';
  const B = shotBasis(s),
    dx = e.cam.x - s.cam.x,
    dz = e.cam.z - s.cam.z,
    fw = dx * B.fh.x + dz * B.fh.z,
    rt = dx * B.rh.x + dz * B.rh.z,
    up = e.cam.y - s.cam.y,
    pan = wrap180(e.cam.pan - s.cam.pan),
    c = [],
    turn = s.move === 'arc' ? Math.round(arcTurn(s)) : 0;
  if (turn)
    c.push(
      ko
        ? `인물을 중심으로 ${turn > 0 ? '오른쪽' : '왼쪽'}으로 ${Math.abs(turn)}° 돌기`
        : `orbiting ${Math.abs(turn)}° around the subject to the ${turn > 0 ? 'right' : 'left'}, always facing the subject`,
    );
  else if (Math.abs(fw) > 0.05)
    c.push(
      ko
        ? `${fmt(Math.abs(fw), 1)}m ${fw > 0 ? '앞으로' : '뒤로'}`
        : `${fmt(Math.abs(fw), 1)} m ${fw > 0 ? 'forward' : 'back'}`,
    );
  if (!turn && Math.abs(rt) > 0.05)
    c.push(
      ko
        ? `${fmt(Math.abs(rt), 1)}m ${rt > 0 ? '오른쪽' : '왼쪽'}으로`
        : `${fmt(Math.abs(rt), 1)} m to the ${rt > 0 ? 'right' : 'left'}`,
    );
  if (Math.abs(up) > 0.05)
    c.push(
      ko
        ? `${fmt(Math.abs(up), 1)}m ${up > 0 ? '위로' : '아래로'}`
        : `${fmt(Math.abs(up), 1)} m ${up > 0 ? 'up' : 'down'}`,
    );
  if (!turn && Math.abs(pan) > 1)
    c.push(
      ko
        ? `팬 ${Math.abs(Math.round(pan))}° ${pan > 0 ? '오른쪽' : '왼쪽'}`
        : `panning ${Math.abs(Math.round(pan))}° ${pan > 0 ? 'right' : 'left'}`,
    );
  if (Math.abs(e.f - s.f) > 0.5)
    c.push(ko ? `${Math.round(s.f)}→${Math.round(e.f)}mm 줌` : `zooming ${Math.round(s.f)}→${Math.round(e.f)}mm`);
  const rack = rackOf(
    s,
    k => k,
    it => thingThe(it, ko),
  );
  if (rack) c.push(ko ? `초점 ${rack.join('→')}` : `racking focus from ${rack[0]} to ${rack[1]}`);
  const ev = frameEvents(s),
    walks = Object.keys(e.actors || {})
      .filter(k => s[k] && (k === 'A' || s[k].on))
      .map(k => {
        const a = e.actors[k],
          wx = a.x - s[k].x,
          wz = a.z - s[k].z,
          m = Math.hypot(wx, wz);
        if (m < 0.05) return '';
        const r = wx * B.rh.x + wz * B.rh.z,
          f = wx * B.fh.x + wz * B.fh.z,
          dir =
            Math.abs(r) > Math.abs(f)
              ? r > 0
                ? ko
                  ? '화면 오른쪽으로'
                  : 'toward screen right'
                : ko
                  ? '화면 왼쪽으로'
                  : 'toward screen left'
              : f > 0
                ? ko
                  ? '카메라에서 멀어지며'
                  : 'away from camera'
                : ko
                  ? '카메라 쪽으로'
                  : 'toward camera';
        const x = ev.find(v => v.k === k);
        return ko
          ? `${castName(k)}: ${dir} ${fmt(m, 1)}m 걸어감${x ? `, ${fmt(x.t, 1)}초에 프레임 ${x.out ? '아웃' : '인'}` : ''}`
          : `${castName(k)} walks ${fmt(m, 1)} m ${dir}${x ? `, ${x.out ? 'leaving' : 'entering'} frame at ${fmt(x.t, 1)}s` : ''}`;
      })
      .filter(Boolean);
  return [
    c.length
      ? ko
        ? `카메라 경로: ${c.join(', ')} (${s.dur || 3}초 동안${s.ease === 'linear' ? ', 일정한 속도' : ', 부드럽게 가속·감속'})`
        : `Camera path over ${s.dur || 3}s: ${c.join(', ')}${s.ease === 'linear' ? ', constant speed' : ', easing in and out'}.`
      : '',
    walks.length ? (ko ? `동선: ${walks.join('; ')}` : `Blocking: ${walks.join('; ')}.`) : '',
  ]
    .filter(Boolean)
    .join('\n');
}
function promptImage(s, i, lang = aiLang) {
  const p = promptParts(s, lang),
    n = String(i + 1).padStart(2, '0'),
    inF = p.people.filter(x => !x.out),
    outF = p.people.filter(x => x.out);
  const out = p.ko
    ? [
        `[S${n}] 시네마틱 스틸 컷, 풀프레임 시네마 카메라 기준. 화면비 ${p.asp}.`,
        `콘티 프레임을 첨부했다면: 구도, 카메라 앵글, 프레이밍, 인물 위치, 빛 방향을 그대로 따르고, 단순한 3D 인형과 세트를 완성된 인물과 장소로 그려 주세요.`,
        `장소: ${p.place}. 시간대: ${p.time}.`,
        `카메라: ${p.size}, ${p.an.ko}${p.an.dutch ? ', 더치 앵글' : ''}, ${p.eq}mm 렌즈${p.ana ? ' (아나모픽, 타원 보케, 가로 플레어)' : ''} ${stopTxt(s.N)}, 카메라 높이 ${fmt(s.cam.y, 2)}m, ${p.tilt}, 초점 ${p.focusK}, ${p.dof}.`,
        `인물: ${inF.map(x => x.line).join('; ') || '화면에 사람 없음'}.${outF.length ? ` 화면 밖(안 보임): ${outF.map(x => x.k).join(', ')}.` : ''}`,
        p.props.length ? `화면 속 소품: ${p.props.join(', ')}.` : '',
        `조명: ${p.lights.join('; ') || '환경광만'}. 전체적으로 ${p.contrast}, 화이트밸런스 ${p.WB}K.`,
        ...noteLines(s, true),
        `글자·워터마크·콘티 표시 없음.`,
      ]
    : [
        `[S${n}] Cinematic still frame, framed as on a full-frame cinema camera. Aspect ratio ${p.asp}.`,
        `If a storyboard frame is attached: keep its exact composition, camera angle, framing, character positions and light directions, and draw the simple 3D figures and set as finished characters and a finished location.`,
        `Location: ${p.place}. Time: ${p.time}.`,
        `Camera: ${p.size}, ${EN_ANGLE[p.an.k]}${p.an.dutch ? ', dutch tilt' : ''}, ${p.eq}mm lens${p.ana ? ' (anamorphic, oval bokeh, horizontal flares)' : ''} at ${stopTxt(s.N)}, camera ${fmt(s.cam.y, 2)} m high, ${p.tilt}, focus on ${p.focusK}, ${p.dof}.`,
        `People: ${inF.map(x => x.line).join('; ') || 'nobody in frame'}.${outF.length ? ` Off-screen (not visible): ${outF.map(x => x.k).join(', ')}.` : ''}`,
        p.props.length ? `In frame: ${p.props.join(', ')}.` : '',
        `Lighting: ${p.lights.join('; ') || 'ambient only'}. Overall ${p.contrast}, white balance ${p.WB}K.`,
        ...noteLines(s, false),
        `No text, no watermark, no storyboard marks.`,
      ];
  const text = out.filter(Boolean).join('\n');
  promptCheck(s, i, p, text);
  return text;
}
function promptVideo(s, i, lang = aiLang) {
  const p = promptParts(s, lang),
    n = String(i + 1).padStart(2, '0'),
    who = p.people
      .filter(x => !x.out)
      .map(x => x.line.replace(/^\w+( \([^)]*\))?: /, ''))
      .join('; ');
  const out = p.ko
    ? [
        `[S${n}] 카메라 무브 프리셋: ${p.move[1]} (${p.mv.ko}) · 길이 ${s.dur || 3}초 · ${p.asp}`,
        `${p.mv.ko}. ${p.size}, ${p.an.ko}, ${p.eq}mm 렌즈, ${p.dof}.`,
        `${who || (p.thing ? '화면에 사람 없음' : '빈 장면')}.`,
        pathWords(s, true),
        `${p.place}, ${p.time}.${p.props.length ? ' 화면 속: ' + p.props.join(', ') + '.' : ''}`,
        `조명: ${p.lights.slice(0, 3).join('; ') || '환경광'}; ${p.contrast}.`,
        ...noteLines(s, true),
        `시네마틱, 자연스러운 움직임, ${fpsNow()}fps, 얼굴과 옷이 샷마다 같게. 글자 없음.`,
      ]
    : [
        `[S${n}] Camera motion preset: ${p.move[1]} · duration ${s.dur || 3}s · ${p.asp}`,
        `${p.move[0][0].toUpperCase() + p.move[0].slice(1)}. ${p.size.replace(/ \(.*\)/, '').replace(/^./, c => c.toUpperCase())}${p.thing ? ',' : ''} at ${EN_ANGLE[p.an.k]}, ${p.eq}mm lens, ${p.dof}.`,
        `${who || (p.thing ? 'Nobody in frame' : 'The empty scene')}.`,
        pathWords(s, false),
        `${p.place}, ${p.time}.${p.props.length ? ' ' + p.props.join(', ') + ' in frame.' : ''}`,
        `Lighting: ${p.lights.slice(0, 3).join('; ') || 'ambient'}; ${p.contrast}.`,
        ...noteLines(s, false),
        `Cinematic, natural motion, ${fpsNow()}fps, consistent faces and clothing. No text.`,
      ];
  const text = out.filter(Boolean).join('\n');
  promptCheck(s, i, p, text);
  return text;
}
// self-check: what the prompt says must match the shot as the monitor shows it; a mismatch is logged, never silently shipped
function promptCheck(s, i, p, text) {
  const o = optics(s),
    want = {
      size: autoSize(s, o),
      lens: Math.round(o.eq) + 'mm',
      time: timeWords(p.ko),
      dof: DOF_TXT[p.ko ? 'ko' : 'en'][p.dofK],
    };
  const bad = [];
  if (want.size && !text.toLowerCase().includes(p.ko ? SIZES[want.size].ko : EN_SIZE[want.size].replace(/ \(.*\)/, '')))
    bad.push('size ' + want.size); // the video prompt drops the bracket
  if (!text.includes(want.lens)) bad.push('lens ' + want.lens);
  if (!text.includes(want.time)) bad.push('time ' + todOf());
  if (!text.includes(want.dof)) bad.push('depth of field');
  if (bad.length) console.warn(`[프롬프트 점검] S${String(i + 1).padStart(2, '0')}: 데이터와 다름 → ${bad.join(', ')}`);
  return bad;
}

/* ---------- the prompt sheet ---------- */
let aiKind = 'img',
  aiSel = 0,
  aiLang = 'en';
function openAi() {
  if (play) stopPlay();
  kfReset();
  syncKfBar();
  aiSel = state.sel;
  $('#aiModal').hidden = false;
  syncAi();
}
function syncAi() {
  if ($('#aiModal').hidden) return;
  if (view === 'board') boardPrompts();
  aiSel = Math.min(aiSel, state.shots.length - 1);
  document.querySelectorAll('#aiKind button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === aiKind));
  document.querySelectorAll('#aiLang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === aiLang));
  $('#aiShots').innerHTML = state.shots
    .map((s, i) => `<button data-i="${i}" aria-pressed="${i === aiSel}">S${String(i + 1).padStart(2, '0')}</button>`)
    .join('');
  $('#aiText').value = (aiKind === 'img' ? promptImage : promptVideo)(state.shots[aiSel], aiSel);
}
// the planned frame as a PNG: the composition reference to attach next to the prompt
async function aiFrame() {
  await draftReady();
  const s = state.shots[aiSel],
    asp = aspectV(),
    W = asp >= 1 ? 1600 : Math.round(1600 * asp),
    H = Math.round(W / asp),
    cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  renderShot(ctx, W, H, s, { labels: false, move: false, lit: true, blur: state.blur, slot: 'ref' });
  const blob = await new Promise(r => cv.toBlob(r, 'image/png')),
    name = `${(state.title || 'PREVIO')
      .replace(/[\\/:*?"<>|]+/g, ' ')
      .trim()
      .slice(0, 40)}_S${String(aiSel + 1).padStart(2, '0')}.png`;
  const dl = window.claude && window.claude.use ? await window.claude.use('downloads').catch(() => null) : null;
  if (dl) {
    try {
      await dl.save({ filename: name, data: blob });
      toast(`${name} 저장`);
    } catch (e) {
      toast('저장을 취소했어요');
    }
    return;
  }
  const file = new File([blob], name, { type: 'image/png' });
  if (coarse.matches && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  downloadBlob(blob, name);
  toast(`${name} 저장`);
}
// the suggested order: one setup after another (in story order of their first shot), story order inside each
function suggestOrder() {
  const { groups } = canon(() => setupGroups());
  let n = 1;
  groups.forEach(g =>
    g.ids.forEach(id => {
      state.shots.find(s => s.id === id).order = n++;
    }),
  );
}

// the top view is also the camera plan: every other shot's camera as its shooting number and a faint wedge of its view, coloured by setup
// (the current shot's camera is the live one the top view already draws). Tapping a number opens that shot.
let setupHits = []; // where the other shots' cameras were drawn, for tapping
function drawSetups(ctx, toC, scr) {
  setupHits = [];
  if (mode !== 'top') return;
  const data = canon(() => {
    const { of } = setupGroups(),
      rank = shootRank(),
      cid = cur().id;
    return state.shots.map(s => {
      const o = optics(s),
        sb = s[afKey(s)],
        L = clamp(Math.hypot(s.cam.x - sb.x, s.cam.z - sb.z) * 1.15, 1.2, 8),
        p = s.cam.pan * DEG,
        h = o.hf / 2;
      return {
        cam: { x: s.cam.x, y: 0.02, z: s.cam.z },
        a: { x: s.cam.x + Math.sin(p - h) * L, y: 0.02, z: s.cam.z + Math.cos(p - h) * L },
        b: { x: s.cam.x + Math.sin(p + h) * L, y: 0.02, z: s.cam.z + Math.cos(p + h) * L },
        n: rank(s.id),
        g: of[s.id],
        on: s.id === cid,
        id: s.id,
      };
    });
  });
  const P = p => {
    const q = toC(p);
    return q.z > 0.05 ? scr(q) : null;
  };
  // a number never lies on the camera in hand or on another number: it steps aside, across the way its own camera looks
  const own = data.find(d => d.on),
    taken = [own && P(own.cam)].filter(Boolean),
    free = (c, a, b) => {
      const vx = (a.x + b.x) / 2 - c.x,
        vy = (a.y + b.y) / 2 - c.y,
        l = Math.hypot(vx, vy) || 1;
      let q = c;
      for (let i = 0; i < 12 && taken.some(t => Math.hypot(t.x - q.x, t.y - q.y) < 21); i++)
        q = { x: c.x - (vy / l) * 24 * (i + 1), y: c.y + (vx / l) * 24 * (i + 1) };
      taken.push(q);
      return q;
    };
  data
    .filter(d => !d.on)
    .forEach(d => {
      const c = P(d.cam),
        a = P(d.a),
        b = P(d.b);
      if (!c || !a || !b) return;
      const col = SETUP_COL[d.g % SETUP_COL.length];
      const m = free(c, a, b);
      setupHits.push({ x: m.x, y: m.y, id: d.id });
      ctx.globalAlpha = d.on ? 0.3 : 0.12;
      ctx.fillStyle = col;
      ctx.beginPath();
      if (PLAN.show.fov) {
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.closePath();
      }
      ctx.fill();
      ctx.globalAlpha = d.on ? 1 : 0.55;
      ctx.strokeStyle = col;
      ctx.lineWidth = d.on ? 2 : 1.2;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = d.on ? col : 'rgba(17,21,27,.85)';
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(m.x, m.y, d.on ? 11 : 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.font = `700 ${d.on ? 11.5 : 10}px "Pretendard Variable", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(d.n, m.x, m.y + 0.5);
    });
  ctx.globalAlpha = 1;
}

/* ---------- the shooting-order tab ---------- */
let orderSortable = null;
function syncOrder() {
  const box = $('#orderList');
  if (!box) return;
  const { groups, of } = canon(() => setupGroups()),
    rows = state.shots.map((s, i) => ({ s, i })).sort((a, b) => (a.s.order || 0) - (b.s.order || 0));
  box.innerHTML = rows
    .map(({ s, i }, r) => {
      const col = SETUP_COL[of[s.id] % SETUP_COL.length],
        o = optics(s);
      const n = `S${String(i + 1).padStart(2, '0')}`,
        z = autoSize(s, o),
        on = s.id === cur().id;
      return `<div class="orow${on ? ' on' : ''}" data-id="${s.id}"><button type="button" class="ogrip" title="끌어서 순서 바꾸기" aria-label="${n} 촬영 순서 ${r + 1}번, 위아래 화살표로 옮기기"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="6" r="1.4"/><circle cx="15" cy="6" r="1.4"/><circle cx="9" cy="12" r="1.4"/><circle cx="15" cy="12" r="1.4"/><circle cx="9" cy="18" r="1.4"/><circle cx="15" cy="18" r="1.4"/></svg></button><button type="button" class="ogo"${on ? ' aria-current="true"' : ''}><b class="onum">${r + 1}</b><span>${n}</span><span class="omuted">${z ? z + ' · ' : ''}${fmt(s.f, s.f < 20 ? 1 : 0)}mm</span><i class="otag" style="--c:${col}">${setupName(of[s.id])}</i></button></div>`;
    })
    .join('');
  $('#orderSum').textContent = `셋업 ${groups.length}개`;
  if (window.Sortable && !orderSortable)
    orderSortable = Sortable.create(box, { animation: 150, handle: '.ogrip', onEnd: orderKeep });
}
function orderKeep() {
  document.querySelectorAll('#orderList .orow').forEach((el, n) => {
    state.shots.find(s => s.id === el.dataset.id).order = n + 1;
  });
  changed(true, true);
}

/* ---------- the setup map on paper: one A4 page, plan + shooting order ---------- */
// a plan for the crew: walls with their real doors and windows, furniture footprints, every light with its aim, people with their facing, the 180° line,
// each camera numbered in shooting order with its view and its move, a scale bar and north
// everything the plan shows, with 0.8 m of margin
function mapBounds(lights) {
  const sh = state.shots,
    rm = roomInfo(),
    pts = [];
  sh.forEach(s => {
    pts.push(s.cam);
    subjKeys(s).forEach(k => pts.push(s[k]));
    if (s.end) {
      if (s.end.cam) pts.push(s.end.cam);
      Object.values(s.end.actors || {}).forEach(a => pts.push(a));
    }
  });
  (lights || []).forEach(l => pts.push(l));
  state.set.props.forEach(p => pts.push(...footprint(p)));
  if (rm) pts.push({ x: rm.x0, z: rm.z0 }, { x: rm.x1, z: rm.z1 });
  return {
    x0: Math.min(...pts.map(p => p.x)) - 0.8,
    x1: Math.max(...pts.map(p => p.x)) + 0.8,
    z0: Math.min(...pts.map(p => p.z)) - 0.8,
    z1: Math.max(...pts.map(p => p.z)) + 0.8,
  };
}
function drawSetupMap(ctx, W, H) {
  const sh = state.shots,
    { of } = setupGroups(),
    rank = shootRank(),
    rm = roomInfo(),
    ax = axisOf(),
    lights = mapLights(),
    { x0, x1, z0, z1 } = mapBounds(lights);
  const k = Math.min((W - 24) / (x1 - x0), (H - 40) / (z1 - z0)),
    cx = (x0 + x1) / 2,
    cz = (z0 + z1) / 2,
    X = x => W / 2 + (x - cx) * k,
    Y = z => (H - 26) / 2 - (z - cz) * k,
    T = '"Pretendard Variable", Pretendard, sans-serif',
    N = '"Archivo Narrow", sans-serif',
    DARK = '#26282B',
    used = [];
  const path = pts => {
      ctx.beginPath();
      pts.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
      ctx.closePath();
    },
    line = (...p) => {
      ctx.beginPath();
      p.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
      ctx.stroke();
    };
  const at = (p, u, v) => {
      const a = (p.yaw || 0) * DEG;
      return [X(p.x + u * Math.cos(a) + v * Math.sin(a)), Y(p.z - u * Math.sin(a) + v * Math.cos(a))];
    },
    box = (p, w, d) => path([at(p, -w / 2, -d / 2), at(p, w / 2, -d / 2), at(p, w / 2, d / 2), at(p, -w / 2, d / 2)]);
  const text = (t, x, y, font, col, al) => {
    ctx.font = font;
    ctx.textAlign = al || 'left';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#fff';
    ctx.strokeText(t, x, y);
    ctx.fillStyle = col;
    ctx.fillText(t, x, y);
  };
  // a name beside its mark, on the side with the most room
  const label = (t, x, y, r, font, col) => {
    ctx.font = font;
    const w = ctx.measureText(t).width,
      over = q =>
        used.reduce(
          (s, u) =>
            s +
            Math.max(0, Math.min(q.x1, u.x1) - Math.max(q.x0, u.x0)) *
              Math.max(0, Math.min(q.y1, u.y1) - Math.max(q.y0, u.y0)),
          0,
        ) + (q.x0 < 2 || q.x1 > W - 2 || q.y0 < 2 ? 1e4 : 0);
    const q = [
      [x + r, y, 0],
      [x - r - w, y, 0],
      [x - w / 2, y - r - 5, 0],
      [x - w / 2, y + r + 5, 0],
    ]
      .map(([a, b]) => ({ x0: a, x1: a + w, y0: b - 6, y1: b + 6 }))
      .reduce((a, b) => (over(b) < over(a) - 0.5 ? b : a));
    used.push(q);
    text(t, q.x0, (q.y0 + q.y1) / 2, font, col);
  };
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#EDEEF0';
  ctx.lineWidth = 1; // 1 m grid over the whole sheet
  for (let i = Math.ceil(cx - W / 2 / k); X(i) < W; i++) line([X(i), 0], [X(i), H - 26]);
  for (let i = Math.ceil(cz - H / k); Y(i) > 0; i++) if (Y(i) < H - 26) line([0, Y(i)], [W, Y(i)]);
  planSet(ctx, { X, Y, k, dark: DARK, pic: planPic(k * 3) });
  const s0 = sh.find(s => s.id === ax.master) || sh[0];
  if (ax.show && s0 && s0[ax.a] && s0[ax.b] && (ax.b === 'A' || s0[ax.b].on)) {
    const A = s0[ax.a],
      B = s0[ax.b],
      L = Math.hypot(B.x - A.x, B.z - A.z) || 1,
      u = { x: (B.x - A.x) / L, z: (B.z - A.z) / L };
    ctx.strokeStyle = '#C98A00';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([7, 4]);
    line([X(A.x - u.x * 4), Y(A.z - u.z * 4)], [X(B.x + u.x * 4), Y(B.z + u.z * 4)]);
    ctx.setLineDash([]);
    label(`180° ${ax.a}–${ax.b}`, X(B.x + u.x * 3), Y(B.z + u.z * 3), 4, `600 11px ${N}`, '#8A5F00');
  }
  const col = s => SETUP_COL[of[s.id] % SETUP_COL.length];
  sh.forEach(s => {
    const o = optics(s),
      sb = s[afKey(s)],
      L = clamp(Math.hypot(s.cam.x - sb.x, s.cam.z - sb.z) * 1.1, 1, 7),
      p = s.cam.pan * DEG,
      h = o.hf / 2; // what each camera sees
    path([
      [X(s.cam.x), Y(s.cam.z)],
      [X(s.cam.x + Math.sin(p - h) * L), Y(s.cam.z + Math.cos(p - h) * L)],
      [X(s.cam.x + Math.sin(p + h) * L), Y(s.cam.z + Math.cos(p + h) * L)],
    ]);
    ctx.fillStyle = col(s) + '14';
    ctx.fill();
    ctx.strokeStyle = col(s) + '99';
    ctx.lineWidth = 1;
    ctx.stroke();
    const e = s.end && s.end.cam;
    if (e && wayOf(s) > 0.15) {
      const W = s.move === 'arc' ? Array.from({ length: 49 }, (_, i) => shotAt(s, i / 48).cam) : [s.cam, e],
        Q = W.map(c => [X(c.x), Y(c.z)]),
        a = Q[Q.length - 2],
        b = Q[Q.length - 1],
        g = Math.atan2(b[1] - a[1], b[0] - a[0]);
      ctx.strokeStyle = col(s);
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      for (let i = 1; i < Q.length; i++) line(Q[i - 1], Q[i]);
      ctx.setLineDash([]);
      path([
        b,
        [b[0] - Math.cos(g - 0.45) * 9, b[1] - Math.sin(g - 0.45) * 9],
        [b[0] - Math.cos(g + 0.45) * 9, b[1] - Math.sin(g + 0.45) * 9],
      ]);
      ctx.fillStyle = col(s);
      ctx.fill();
    }
  });
  const dot2 = (x, y, r) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    used.push({ x0: x - r, x1: x + r, y0: y - r, y1: y + r });
  };
  lights.forEach(l => {
    const x = X(l.x),
      y = Y(l.z),
      grip = isGrip(l),
      bm = grip ? 0 : beamOf(l).beam;
    if (!grip && bm < 360 && Math.abs(l.tilt || 0) < 80) {
      const p = (l.pan || 0) * DEG,
        h = clamp(bm / 2, 8, 40) * DEG,
        L = Math.max(16, k * 0.8); // sin of the pan runs with +x, cos with +z (up the sheet)
      path([
        [x, y],
        [x + Math.sin(p - h) * L, y - Math.cos(p - h) * L],
        [x + Math.sin(p + h) * L, y - Math.cos(p + h) * L],
      ]);
      ctx.fillStyle = '#F2B70555';
      ctx.fill();
    }
    dot2(x, y, 4.5);
    ctx.fillStyle = grip ? '#8A8D92' : '#F2B705';
    ctx.fill();
    ctx.strokeStyle = grip ? '#4A4C50' : '#7A5B00';
    ctx.lineWidth = 1;
    ctx.stroke();
  });
  const folk = castKeys()
    .map(k => ({ k, p: (sh.find(x => k === 'A' || (x[k] && x[k].on)) || {})[k] }))
    .filter(c => c.p); // where they start in the first shot that has them
  folk.forEach(({ k: c, p }) => {
    const f = p.face * DEG,
      x = X(p.x),
      y = Y(p.z);
    ctx.fillStyle = CAST_COL[c];
    path([
      [x + Math.sin(f) * 14, y - Math.cos(f) * 14],
      [x + Math.sin(f + 1.1) * 8, y - Math.cos(f + 1.1) * 8],
      [x + Math.sin(f - 1.1) * 8, y - Math.cos(f - 1.1) * 8],
    ]);
    ctx.fill();
    dot2(x, y, 8);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = `700 10px ${T}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(c, x, y + 0.5);
  });
  sh.forEach(s => {
    const x = X(s.cam.x),
      y = Y(s.cam.z);
    dot2(x, y, 9);
    ctx.fillStyle = col(s);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = `700 12px ${N}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(rank(s.id), x, y + 0.5);
  });
  lights.forEach(l => label(fixName(l.fx).replace(/ \(.*\)/, ''), X(l.x), Y(l.z), 8, `500 10px ${T}`, '#5A4300'));
  folk.forEach(({ k: c, p }) => {
    if (castName(c) !== c) label(castName(c), X(p.x), Y(p.z), 12, `600 11px ${T}`, '#222');
  });
  // scale bar and north
  const m = [5, 2, 1].find(v => v * k < W * 0.3) || 1,
    by = H - 9,
    bx = 1;
  ctx.strokeStyle = ctx.fillStyle = '#222';
  ctx.lineWidth = 1;
  line([bx, by], [bx + m * k, by]);
  [0, 1, m].forEach(v => {
    line([bx + v * k, by - 5], [bx + v * k, by]);
    text(v + (v ? ' m' : ''), bx + v * k + (v ? 0 : 1), by - 11, `500 10px ${N}`, '#222', v ? 'center' : 'left');
  });
  ctx.save();
  ctx.translate(W - 16, 26);
  ctx.rotate(-(state.set.sun.north || 0) * DEG);
  path([
    [0, -13],
    [6, 7],
    [0, 3],
    [-6, 7],
  ]);
  ctx.fillStyle = '#C2412D';
  ctx.fill();
  text('N', 0, -19, `700 11px ${N}`, '#222', 'center');
  ctx.restore();
}
const mapLights = () => [...new Map(state.shots.flatMap(s => shotLights(s)).map(l => [l.id, l])).values()];
async function exportSetupMap() {
  kfReset();
  if (play) stopPlay();
  await draftReady();
  // drawn at the size it has on the page (273 mm wide, up to 118 mm high), three dots to a pixel
  const W = 1032,
    L = mapLights(),
    b = mapBounds(L),
    H = Math.round(clamp(((W - 24) * (b.z1 - b.z0)) / (b.x1 - b.x0) + 40, 260, 446)),
    cv = document.createElement('canvas');
  cv.width = W * 3;
  cv.height = H * 3;
  const mc = cv.getContext('2d');
  mc.scale(3, 3);
  drawSetupMap(mc, W, H);
  const { of } = setupGroups(),
    rows = state.shots.map((s, i) => ({ s, i })).sort((a, b) => (a.s.order || 0) - (b.s.order || 0)),
    n = new Map();
  L.forEach(l => {
    const t = fixName(l.fx);
    n.set(t, (n.get(t) || 0) + 1);
  });
  $('#mapPrint').innerHTML = `${docHead('카메라 배치도')}<img alt="카메라 배치도" src="${cv.toDataURL('image/png')}">
    <table><thead><tr><th>촬영 순서</th><th>샷</th><th>셋업</th><th>사이즈</th><th>렌즈</th><th>높이</th><th>무빙</th><th>액션</th></tr></thead><tbody>${rows.map(({ s, i }, r) => `<tr><td><span style="color:${SETUP_COL[of[s.id] % SETUP_COL.length]}">●</span> ${r + 1}</td><td>S${String(i + 1).padStart(2, '0')}</td><td>${setupName(of[s.id])}</td><td>${autoSize(s, optics(s)) || '—'}</td><td>${fmt(s.f, s.f < 20 ? 1 : 0)}mm ${stopTxt(s.N)}</td><td>${fmt(s.cam.y, 2)}m</td><td>${esc(moveName(s))}</td><td>${esc(s.action || '')}</td></tr>`).join('')}</tbody></table>
    ${n.size ? `<p class="mlights"><b>조명 · 그립</b>${[...n].map(([t, c]) => `${esc(t)}${c > 1 ? ` ×${c}` : ''}`).join(' · ')}</p>` : ''}`;
  printDoc('print-map');
}

async function exportTech() {
  kfReset();
  if (play) stopPlay();
  await draftReady();
  $('#techPrint').innerHTML =
    docHead('테크비즈 시트', '<br>거리와 높이는 미터, 높이는 바닥에서 렌즈 중심까지') +
    state.shots
      .map(
        (s, i) =>
          `<section><h2><b>S${String(i + 1).padStart(2, '0')}</b>${autoSize(s, optics(s)) || '-'} · ${moveName(s)}${s.action ? ` · ${esc(s.action)}` : ''}</h2><img alt="" src="${paperPic(s, 420, 2)}"><table>${techTable(s)}</table></section>`,
      )
      .join('');
  printDoc('print-tech');
}
