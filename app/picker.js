// Placing a camera for a shot from the picture, and the camera and lens pickers.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- shot placement ---------- */
// placed the way a DP would describe it (size, height angle, bearing, full-frame focal length), then converted to this sensor so the framing matches
function placeShot(o) {
  const S = SIZES[o.size],
    asp = aspectV(),
    ff = imageArea({ w: 36, h: 24 }, 1, asp);
  const tanV = ff.ih / 2 / o.ff;
  let h = S.h;
  const tgt = o.aim === 'AB' ? { x: (o.A.x + o.B.x) / 2, z: (o.A.z + o.B.z) / 2 } : o.aim === 'B' ? o.B : o.A;
  if (o.aim === 'AB') h = Math.max(h, (Math.hypot(o.A.x - o.B.x, o.A.z - o.B.z) + 0.9) / asp);
  // SIZES[].c is the frame centre on a 175 cm body: scale it to the actor(s) aimed at, so a 162 cm actress's ECU is on her eyes
  const tall = (o.aim === 'AB' ? (castHeight('A') + castHeight('B')) / 2 : castHeight(o.aim === 'B' ? 'B' : 'A')) / 175;
  const dist = h / 2 / tanV,
    T = { x: tgt.x, y: S.c * tall, z: tgt.z },
    el = o.elev * DEG,
    az = o.az * DEG;
  const P = {
    x: T.x + dist * Math.cos(el) * Math.sin(az),
    y: Math.max(0.12, T.y + dist * Math.sin(el)),
    z: T.z + dist * Math.cos(el) * Math.cos(az),
  };
  if (o.eye) {
    const ey = k => skeleton(k, { ...o[k], pose: 'stand' }).eye;
    P.y = +(o.aim === 'AB' ? (ey('A') + ey('B')) / 2 : ey(o.aim === 'B' ? 'B' : 'A')).toFixed(2);
  } // eye level: the lens at the actors' own eye height
  const la = lookAngles(P, T);
  const shot = newShot({
    cam: {
      x: +P.x.toFixed(2),
      y: +P.y.toFixed(2),
      z: +P.z.toFixed(2),
      pan: +la.pan.toFixed(1),
      tilt: +la.tilt.toFixed(1),
      roll: o.roll || 0,
    },
    f: roundF((o.ff * imageArea().iw) / ff.iw),
    N: o.N,
    focus: 'AF',
    afT: o.focus || 'auto',
    fd: 3,
    iso: 800,
    wb: 5600,
    move: o.move || 'static',
    dur: o.dur,
    action: o.action || '',
    dialogue: o.dialogue || '',
    note: o.note || '',
    A: { ...o.A },
    B: { ...o.B },
  });
  if (['EWS', 'WS', 'FS'].includes(o.size)) fullFrame(shot);
  shot.end = autoEnd(shot, shot.move);
  shot.ease = 'ease';
  if (o.blocking) {
    shot.end = shot.end || endFrom(shot);
    for (const [k, v] of Object.entries(o.blocking)) shot.end.actors[k] = { ...shot.end.actors[k], ...v };
  }
  return shot;
}
// a full shot must show everyone head to toe with a little air: dolly back (same height, same tilt) until feet and crowns are in
function fullFrame(s) {
  for (let i = 0; i < 80; i++) {
    const o = optics(s),
      cut = subjKeys(s).some(k => {
        const v = bodyInFrame(s, k, o);
        return !v || v.t0 > 0 || v.t1 < 1 || v.feetY < -0.9 || v.topY > 0.92;
      });
    if (!cut) return;
    const B = shotBasis(s);
    s.cam.x = +(s.cam.x - B.fh.x * 0.06).toFixed(3);
    s.cam.z = +(s.cam.z - B.fh.z * 0.06).toFixed(3);
  }
}
// every camera stays on the −z side of the A–B line, the side S01 sets (180° rule); S03 and S04 are a matched OTS / reverse

let camBrowse = null,
  camSid = null; // the brand being looked through, until a model is picked (or another project brings its own camera)
function fillCamSel(b) {
  const S = SENSOR(),
    sel = $('#sensorSel'),
    mine = SENSORS.some(x => x.id === S.id && x.b === b);
  const ln = camLines(b),
    opt = x =>
      `<option value="${x.id}">${esc(camShort(x))} · ${esc(x.mode)} · ${fmt(x.w, 2)}×${fmt(x.h, 2)}mm${x.approx ? ' (근사)' : ''}</option>`;
  sel.innerHTML =
    (mine ? '' : `<option value="" disabled>${esc(b)} 카메라 고르기</option>`) +
    (!SENSORS.some(x => x.id === S.id) && b === camBrandOf(S)
      ? `<option value="${esc(S.id)}">${esc(S.name)}</option>`
      : '') + // an older project's own size
    (ln.length > 1
      ? ln
          .map(
            l =>
              `<optgroup label="${esc(l)}">${SENSORS.filter(x => x.b === b && x.l === l)
                .map(opt)
                .join('')}</optgroup>`,
          )
          .join('')
      : SENSORS.filter(x => x.b === b)
          .map(opt)
          .join(''));
  sel.dataset.b = b + '|' + S.id;
}
function syncSensorSel() {
  const S = SENSOR(),
    sel = $('#sensorSel'),
    bs = $('#camBrand');
  if (camSid !== S.id) {
    camSid = S.id;
    camBrowse = null;
  }
  const b = camBrowse || camBrandOf(S);
  if (document.activeElement !== bs && bs.value !== b) bs.value = b;
  if (sel.dataset.b !== b + '|' + S.id) fillCamSel(b);
  if (document.activeElement !== sel) sel.value = sel.querySelector(`option[value="${CSS.escape(S.id)}"]`) ? S.id : '';
  syncPicks();
  $('#sensorSum').textContent =
    `센서 ${fmt(S.w, 2)}×${fmt(S.h, 2)}mm · 크롭 ${fmt(FF_DIAG / Math.hypot(S.w, S.h), 2)}x${S.approx ? ' · 이 모드의 실제 영역이 공개되지 않아 형식 크기로 근사' : ''}`;
}
// the camera and lens picker (C5): a search box, brand chips (전체 · this one · the three biggest · +N) and the models of the brand.
// Picking one sets the hidden selects and fires their change, as the old lists did.
const PK_OTHER = /^(기타|일반|일반 규격)$/;
function picker(btn, panel, o) {
  let brand = null,
    q = '',
    show = 80;
  const id = panel.id + 'Res',
    head = pkHead({ id, noun: o.title, hint: o.hint }),
    chips = document.createElement('div'),
    res = document.createElement('div'),
    tip = $('#pkTip');
  chips.className = 'pkchips';
  chips.dataset.radio = '.pkb';
  chips.setAttribute('aria-label', o.title + ' 브랜드');
  chips.id = panel.id + 'Chips';
  // the brands run in one straight row that slides sideways; the 특징 switch stays at its end, outside the row
  const row = document.createElement('div'),
    tog = o.desc ? document.createElement('button') : null;
  row.className = 'pkrow';
  row.append(chips);
  if (tog) {
    tog.type = 'button';
    tog.className = 'pktog';
    tog.dataset.tog = '';
    row.append(tog);
  }
  head.append(row);
  res.className = 'pkres';
  res.innerHTML = `<div class="pklist" role="listbox" id="${id}" aria-label="${o.title}"></div><div class="pkfoot"></div>`;
  panel.replaceChildren(head, res);
  const list = res.firstChild,
    foot = res.lastChild,
    input = head.querySelector('.pkq');
  const all = () =>
    all.c || (all.c = o.brands().flatMap(b => o.items(b).map(x => ({ ...x, b, f: [x.t, b, x.g, ...(x.f || [])] }))));
  const setTip = a => {
    if (!o.desc) return;
    const d = a && o.desc && !descOn() ? o.desc(a.dataset.id) : '';
    tip.innerHTML = d ? `<span>${d}</span>` : '';
    tip.hidden = !d;
    d ? input.setAttribute('aria-describedby', 'pkTip') : input.removeAttribute('aria-describedby');
  };
  const nav = pkNav(input, {
    box: list,
    head: null,
    onActive: setTip,
    more: () => {
      const n = show;
      show += 80;
      draw(true);
      return list.querySelectorAll('[role=option]').length > n;
    },
  });
  const typing = () =>
    panel.classList.toggle(
      'pk-typing',
      !!q || (matchMedia('(any-pointer:coarse)').matches && document.activeElement === input),
    );
  const drawChips = () => {
    const cb = o.brandOf(o.cur()),
      ranked = o
        .brands()
        .filter(b => !PK_OTHER.test(b))
        .sort((a, b) => o.count(b) - o.count(a));
    const lead = cb ? [cb] : [],
      /* the row's order holds still: 전체, the current brand, then the biggest; a pressed chip slides into sight */ rest =
        ranked.filter(b => !lead.includes(b)).concat(o.brands().filter(b => PK_OTHER.test(b) && !lead.includes(b)));
    const chip = b =>
      `<button type="button" class="pkb" data-b="${esc(b)}" aria-pressed="${b === brand}">${esc(b)}<small>${o.count(b)}</small></button>`;
    const dOn = o.desc && descOn();
    chips.innerHTML =
      `<button type="button" class="pkb" data-back aria-pressed="${!brand}">전체<small>${all().length}</small></button>` +
      lead.map(chip).join('') +
      rest.map(chip).join('');
    if (tog) {
      tog.setAttribute('aria-pressed', dOn);
      tog.textContent = `특징 ${dOn ? '숨기기' : '보기'}`;
    }
    // the pressed chip slides into sight without moving the page
    const on = chips.querySelector('[aria-pressed="true"]');
    if (on) {
      const l = on.offsetLeft - chips.offsetLeft,
        r = l + on.offsetWidth;
      if (l < chips.scrollLeft) chips.scrollLeft = l - 8;
      else if (r > chips.scrollLeft + chips.clientWidth) chips.scrollLeft = r - chips.clientWidth + 8;
    }
    edge();
  };
  // the row fades out on the right only while there is more to slide to
  const edge = () => chips.classList.toggle('pkend', chips.scrollLeft + chips.clientWidth >= chips.scrollWidth - 2);
  const draw = keep => {
    const cur = o.cur(),
      dOn = o.desc && descOn(),
      act = keep && nav.act && nav.act.dataset.id;
    let rows,
      n,
      count,
      short = '';
    const none =
      o.none && !q
        ? `<button type="button" role="option" tabindex="-1" class="pki" data-id="" aria-selected="${!cur}"><span class="pkt">${o.none}</span><small></small><svg class="pkok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg></button>`
        : '';
    const opt = (x, i) =>
      `<button type="button" role="option" tabindex="-1" class="pki${dOn ? ' withd' : ''}" data-id="${esc(x.id)}" aria-selected="${x.id === cur}" aria-setsize="${n}" aria-posinset="${i + 1}"><span class="pkt">${q ? pkMark(x.t, x.txt) : esc(x.t)}</span><small>${esc(q ? [x.b, x.s].filter(Boolean).join(' · ') : x.s || '')}${x.via ? ` · 다른 이름 <mark>${esc(x.via)}</mark>` : ''}</small><svg class="pkok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>${dOn && x.d ? `<span class="pkd">${esc(x.d)}</span>` : ''}</button>`;
    if (q) {
      const r = pkSearch(q, all(), o.alias, o.brandOf(cur));
      rows = r.map(x => ({ ...x.it, via: x.via, txt: x.txt }));
      n = rows.length;
      const sh = rows.slice(0, show);
      list.innerHTML = sh.map(opt).join('');
      list.classList.add('searching');
      count = pkSearchCount(q, o.title, n, sh.length);
      short = n + '개';
      foot.innerHTML = n ? pkMoreHtml(sh.length, n) : pkEmptyHtml(PK_EMPTY[o.title](q));
    } else {
      rows = brand ? all().filter(x => x.b === brand) : all();
      n = rows.length;
      const sh = rows.slice(0, show),
        key = x => (brand ? x.g : x.b),
        gs = [...new Set(sh.map(key))];
      list.classList.remove('searching');
      let k = 0;
      list.innerHTML =
        none +
        gs
          .map((g, gi) => {
            const its = sh.filter(x => key(x) === g),
              lab = gs.length > 1 && g ? `<div class="pkgrp" id="${id}g${gi}">${esc(g)}</div>` : '';
            return lab
              ? `<div role="group" aria-labelledby="${id}g${gi}">${lab}${its.map(x => opt(x, k++)).join('')}</div>`
              : its.map(x => opt(x, k++)).join('');
          })
          .join('');
      count = brand ? `${brand} ${o.title} ${n}개` : `${o.title} ${n}개`;
      foot.innerHTML = pkMoreHtml(sh.length, n);
    }
    pkCount(head, count, short);
    typing();
    nav.reset(list.querySelector(act ? `[data-id="${CSS.escape(act)}"]` : '[aria-selected="true"]'));
  };
  const close = () => {
    if (panel.hidden || o.embed) return;
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    if (o.own) return;
    tip.hidden = true;
    pickSheet(false);
    if (o.closed) o.closed();
  };
  const clearQ = () => {
    input.value = '';
    q = '';
    head.querySelector('.pkclear').hidden = true;
    draw();
  };
  // the drawer scrolls so that the button and the opened panel show; the page never moves
  const reveal = () => {
    const sc = pkScroller(btn);
    if (!sc || !sc.contains(panel)) return;
    const s = sc.getBoundingClientRect(),
      b = btn.getBoundingClientRect(),
      p = panel.getBoundingClientRect();
    if (p.bottom > s.bottom) sc.scrollTop += Math.min(p.bottom - s.bottom + 8, b.top - s.top - 8);
    else if (b.top < s.top) sc.scrollTop -= s.top - b.top + 8;
  };
  const open = () => {
    const cur = o.cur();
    brand = o.brandOf(cur) || null;
    q = '';
    show = 80;
    input.value = '';
    head.querySelector('.pkclear').hidden = true;
    panel.hidden = false;
    if (!o.own) {
      panel.append(tip);
      pickSheet(true);
    }
    if (btn) btn.setAttribute('aria-expanded', 'true');
    draw();
    if (!o.embed) reveal();
    drawChips();
    if (pkFine() && !o.embed) input.focus({ preventScroll: true });
  };
  if (btn)
    btn.addEventListener('click', () => {
      if (!panel.hidden) return close();
      open();
    });
  pkWire(head, {
    box: res,
    scroller: res,
    keep: [row],
    query: v => {
      q = v.trim();
      show = 80;
      draw();
    },
    focus: typing,
    blur: () => setTimeout(typing, 0),
    close: o.embed
      ? null
      : () => {
          close();
          btn.focus();
        },
  });
  chips.addEventListener('click', e => {
    const t = e.target.closest('button');
    if (!t) return;
    brand = t.dataset.back != null ? null : t.dataset.b;
    show = 80;
    drawChips();
    draw();
    res.scrollTop = 0;
    chips.querySelector(brand ? `[data-b="${CSS.escape(brand)}"]` : '[data-back]')?.focus({ preventScroll: true });
  });
  if (tog)
    tog.addEventListener('click', () => {
      descSet(!descOn());
      drawChips();
      draw(true);
    });
  // a mouse wheel slides the row sideways (a touch screen and a trackpad already do)
  chips.addEventListener(
    'wheel',
    e => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || chips.scrollWidth <= chips.clientWidth) return;
      e.preventDefault();
      chips.scrollLeft += e.deltaY;
    },
    { passive: false },
  );
  chips.addEventListener('scroll', edge, { passive: true });
  res.addEventListener('click', e => {
    if (e.target.closest('[data-more]')) {
      show += 80;
      draw(true);
      return;
    }
    const t = e.target.closest('[data-id]');
    if (!t) return;
    const x = all().find(y => y.id === t.dataset.id);
    o.pick(x ? x.b : brand, t.dataset.id);
    if (o.embed) return;
    close();
    btn.focus();
  });
  document.addEventListener(
    'keydown',
    e => {
      if (e.key === 'Escape' && !panel.hidden) {
        if (!panel.isConnected || (o.embed && (!q || panel.closest('[hidden]')))) return;
        e.stopImmediatePropagation();
        if (q) clearQ();
        else {
          close();
          btn.focus();
        }
      }
    },
    true,
  ); // Esc empties, then closes, before the drawer
  return {
    close,
    open,
    redraw: () => {
      if (!panel.hidden) {
        drawChips();
        draw(true);
      }
    },
  };
}
// what a camera is, facts only: from its entry (sensor area of the mode, line), the maker's resolution and ISO tables where entered
function camInfo(x) {
  const fs = [],
    res = SENSOR_RES[x.id],
    iso = CAMERA_ISO[x.iso];
  fs.push(
    `센서 영역 ${fmt(x.w, 2)}×${fmt(x.h, 2)}mm${x.approx ? ' (이 모드의 실제 영역이 공개되지 않아 형식 크기로 근사)' : ''}`,
  );
  fs.push(`풀프레임 대비 크롭 ${fmt(FF_DIAG / Math.hypot(x.w, x.h), 2)}x · 센서 비율 ${fmt(x.w / x.h, 2)}:1`);
  fs.push(`모드: ${x.mode}`);
  if (res) fs.push(`기록 해상도 ${res[0]}×${res[1]} · 픽셀 피치 ${fmt((x.w / res[0]) * 1000, 2)}µm`);
  if (iso)
    fs.push(
      `${iso.ei ? 'EI' : 'ISO'} ${iso.list[0]}–${iso.list[iso.list.length - 1]}${iso.native && iso.native.length ? ` · 기준 ${iso.native.join(' / ')}` : ''}`,
    );
  if (x.l) fs.push(`${x.b} · ${x.l}`);
  return fs;
}
const PK_CAM = {
  title: '카메라',
  hint: '카메라 찾기 · 알렉사, FX3',
  alias: PK_ALIAS.cam,
  brandOf: id => (id ? camBrandOf({ id }) : null),
  brands: () => CAM_BRANDS,
  count: b => SENSORS.filter(x => x.b === b).length,
  items: b =>
    SENSORS.filter(x => x.b === b).map(x => ({
      id: x.id,
      g: x.l || '',
      t: `${camShort(x)} · ${x.mode}`,
      s: `${fmt(x.w, 2)}×${fmt(x.h, 2)}${x.approx ? ' 근사' : ''}`,
      d: camInfo(x).join(' · '),
      f: [x.name, x.mode],
    })),
};
const PK_LENS = {
  title: '렌즈',
  hint: '렌즈 찾기 · 쿡, Master',
  alias: PK_ALIAS.lens,
  brandOf: id => lensBrandOf({ id }),
  brands: () => LENS_BRANDS,
  count: b => KITS.filter(k => lensBrandOf(k) === b).length,
  items: b =>
    KIT_GRPS.flatMap(g =>
      KITS.filter(k => lensBrandOf(k) === b && KIT_GRP(k) === g).map(k => ({
        id: k.id,
        g,
        t: k.name,
        s: [
          k.type === 'zoom' ? `${k.range[0]}-${k.range[1]}mm` : k.f && k.f.length > 1 ? `${k.f.length}개` : '',
          k.sq ? `${k.sq}x` : '',
          k.cover,
          k.T ? stopTxt(k.T.d, k) : '',
        ]
          .filter(Boolean)
          .join(' · '),
        d: lensInfoTxt(k),
      })),
    ),
};
// the same list in the calculator and the focus practice, opened in place under its own button. Those screens write their forms
// anew, so a list is made once and put back into the marks (data-pkb: the button, data-pkp: the panel) after each writing.
const pkSub = (base, ok) => ({
  ...base,
  brands: () => base.brands().filter(b => base.items(b).some(ok)),
  count: b => base.items(b).filter(ok).length,
  items: b => base.items(b).filter(ok),
});
const PK_FX = {
  title: '조명',
  hint: '조명 찾기 · 600, 프레넬',
  alias: PK_ALIAS.fx,
  brandOf: id => (FAMILIES.find(f => f[2].includes(id)) || [null])[0],
  brands: () => [...new Set(FAMILIES.map(f => f[0]))],
  count: b => FAMILIES.filter(f => f[0] === b).reduce((n, f) => n + f[2].length, 0),
  items: b =>
    FAMILIES.filter(f => f[0] === b).flatMap(([, g, ids]) =>
      ids.map(id => ({ id, g, t: fixName(id), s: fxSub(id), f: [fixTag(id)] })),
    ),
};
const pkFields = {};
function pkField(key, lab, o, text) {
  let p = pkFields[key];
  if (!p) {
    const btn = document.createElement('button'),
      panel = document.createElement('div');
    btn.type = 'button';
    btn.className = 'pickbtn';
    panel.className = 'pickpanel';
    panel.id = 'pkf-' + key;
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', panel.id);
    btn.innerHTML =
      '<span><b></b><small></small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 10l4 4 4-4"/></svg>';
    // what is typed in the list stays there: the app's shortcuts behind the screen do not hear it
    panel.addEventListener('keydown', e => e.stopPropagation());
    p = pkFields[key] = { btn, panel, ...picker(btn, panel, { ...o, own: true }) };
  }
  p.close();
  const [t, s] = text();
  p.btn.querySelector('b').textContent = t;
  p.btn.querySelector('small').textContent = s;
  p.btn.setAttribute('aria-label', `${lab}: ${t}${s ? ' · ' + s : ''}`);
  document.querySelector(`[data-pkb="${key}"]`).replaceWith(p.btn);
  document.querySelector(`[data-pkp="${key}"]`).replaceWith(p.panel);
}
const pkFieldOpen = () =>
  Object.values(pkFields).some(p => p.panel.isConnected && !p.panel.hidden && !p.panel.closest('[hidden]'));
const camText = x => [x.name, `${camBrandOf(x)} · ${x.mode}`],
  lensText = k => [
    k.name,
    `${lensBrandOf(k)}${k.type === 'zoom' ? ` · ${k.range[0]}-${k.range[1]}mm` : k.f && k.f.length > 1 ? ` · ${k.f.length}개` : ''}`,
  ];
function syncPicks() {
  const S = SENSOR(),
    k = KIT();
  $('#camPick b').textContent = S.name;
  $('#camPick small').textContent = `${camBrandOf(S)} · ${S.mode}`;
  $('#lensPick b').textContent = k.name;
  $('#lensPick small').textContent =
    k.id === 'free'
      ? '키트 없이 초점거리를 자유롭게'
      : [
          lensBrandOf(k),
          k.type === 'zoom'
            ? `${k.range[0]}-${k.range[1]}mm 줌`
            : k.f.length > 1
              ? `${k.f[0]}–${k.f[k.f.length - 1]}mm · ${k.f.length}개`
              : `${k.f[0]}mm`,
          k.sq ? `아나모픽 ${k.sq}x` : '',
        ]
          .filter(Boolean)
          .join(' · ');
}
