// Call sheet, and a script turned into shots.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- call sheet: the shoot day's facts, who is called, and the shooting order with expected times ---------- */
const CALL0 = { date: '', time: '08:00', location: '', contact: '', note: '', prep: 20, per: 10 };
function callData() {
  const c = (state.call = Object.assign({}, CALL0, plainObj(state.call) ? state.call : {}));
  if (!c.location && state.meta && state.meta.location) c.location = state.meta.location;
  return c;
}
const hm = m => {
  const t = Math.round(m);
  return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(((t % 60) + 60) % 60).padStart(2, '0')}`;
};
const inShot = (s, k) => k === 'A' || !!(s[k] && s[k].on);
// the first setup and every change of setup take `prep` minutes; each shot takes `per` minutes, or longer when its takes run longer
function callPlan() {
  const c = callData(),
    { of } = setupGroups(),
    [h, m] = String(c.time || '08:00')
      .split(':')
      .map(Number);
  let t = (h || 0) * 60 + (m || 0) + (+c.prep || 0),
    prev = null;
  const rows = state.shots
    .map((s, i) => ({ s, i }))
    .sort((a, b) => (a.s.order || 0) - (b.s.order || 0))
    .map(({ s, i }, r) => {
      const g = of[s.id];
      if (prev !== null && g !== prev) t += +c.prep || 0;
      prev = g;
      const at = t;
      t += Math.max(+c.per || 0, Math.ceil(((s.dur || 3) * (s.takes || 1)) / 60));
      return { s, i, r, g, at };
    });
  return { c, rows, end: t };
}
function callDay(d) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d || '')) return '미정';
  const x = new Date(d + 'T00:00');
  if (isNaN(x.getTime()) || x.getMonth() + 1 !== +d.slice(5, 7)) return '미정';
  return `${x.getFullYear()}년 ${x.getMonth() + 1}월 ${x.getDate()}일 (${'일월화수목금토'[x.getDay()]})`;
}
function callHtml() {
  const { c, rows, end } = callPlan(),
    sn = i => 'S' + String(i + 1).padStart(2, '0');
  const cast = castKeys()
    .map(k => ({ k, rs: rows.filter(x => inShot(x.s, k)) }))
    .filter(x => x.rs.length);
  const fact = (k, v) => `<tr><th>${k}</th><td>${v}</td></tr>`;
  return (
    `<table class="cfacts">${fact('촬영일', esc(callDay(c.date)))}${fact('집합', esc(c.time || '미정'))}${fact('장소', esc(c.location || '미정'))}${c.contact ? fact('연락', esc(c.contact)) : ''}` +
    `${fact('시간대', esc(todLabel()))}${fact('분량', `${rows.length}컷 · 셋업 ${new Set(rows.map(x => x.g)).size}개 · 예상 종료 ${rows.length ? hm(end) : '—'}`)}</table>` +
    (c.note ? `<p class="cnote">${esc(c.note)}</p>` : '') +
    `<h3>출연</h3><table><thead><tr><th>배역</th><th>첫 컷 예상</th><th>컷</th></tr></thead><tbody>${cast.map(({ k, rs }) => `<tr><td>${esc(castLabel(k))}</td><td>${hm(rs[0].at)}</td><td>${rs.map(x => sn(x.i)).join(' ')}</td></tr>`).join('')}</tbody></table>` +
    `<h3>촬영 순서</h3><table><thead><tr><th>#</th><th>예상</th><th>셋업</th><th>샷</th><th>사이즈 · 렌즈</th><th>무빙</th><th>인물</th><th>길이</th><th>내용</th></tr></thead><tbody>` +
    rows
      .map(
        ({ s, i, r, g, at }) =>
          `<tr><td>${r + 1}</td><td>${hm(at)}</td><td>${setupName(g)}</td><td>${sn(i)}</td><td>${autoSize(s, optics(s)) || '—'} · ${fmt(s.f, s.f < 20 ? 1 : 0)}mm</td><td>${esc(moveName(s))}</td>` +
          `<td>${castKeys()
            .filter(k => inShot(s, k))
            .map(k => esc(castName(k)))
            .join(
              ', ',
            )}</td><td>${s.dur || 3}초${(s.takes || 1) > 1 ? ` × ${s.takes}` : ''}</td><td>${[s.action, s.dialogue].filter(Boolean).map(esc).join(' / ')}</td></tr>`,
      )
      .join('') +
    '</tbody></table>'
  );
}
const CALL_IN = {
  cDate: 'date',
  cTime: 'time',
  cPlace: 'location',
  cContact: 'contact',
  cNote: 'note',
  cPrep: 'prep',
  cPer: 'per',
};
function openCall() {
  if (play) stopPlay();
  kfReset();
  const c = callData();
  for (const [id, k] of Object.entries(CALL_IN)) $('#' + id).value = c[k];
  callC2();
  $('#callPrev').innerHTML = callHtml();
  $('#callModal').hidden = false;
}
// the two minutes of the call sheet are C2 steppers over the hidden number fields: a step, a typed value and ↺ all go through the field
function callC2() {
  for (const [o, { id }] of Object.entries(CALL_C2)) {
    const el = $('#' + id),
      v = +el.value,
      def = CALL0[CALL_IN[id]],
      out = $('#' + o);
    if (out.textContent !== v + '분') out.textContent = v + '분';
    out.classList.toggle('chg', v !== def);
    $(`#${id}M`).setAttribute('aria-disabled', v <= +el.min);
    $(`#${id}P`).setAttribute('aria-disabled', v >= +el.max);
    $(`[data-c2rs="${id}"]`).hidden = v === def;
  }
}
function callSet(id, v) {
  const el = $('#' + id);
  el.value = clamp(v, +el.min, +el.max);
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
}
function printCall() {
  $('#callSheet').innerHTML = docHead('콜시트') + callHtml();
  printDoc('print-call');
}

/* ---------- script to shots: each line of a pasted script becomes a shot ----------
   scene headings (S#1. …, INT. …) start a scene, whose first shot is wide; 「이름: 대사」 (or a name on its own line over the line)
   is a line of dialogue framed on the speaker from the listener's side; anything else is action. */
const SCRIPT_MAX = 80;
const SCENE_RE = /^(S\s*#\s*\d+|#\s*\d+|씬\s*\d+|scene\s*\d+|INT[.\s]|EXT[.\s]|I\/E[.\s])/i,
  NAME_RE = /^[가-힣A-Za-z][가-힣A-Za-z0-9 .]{0,11}$/;
function parseScript(txt) {
  const lines = String(txt || '')
      .replace(/\r/g, '')
      .split('\n')
      .map(l => l.trim()),
    out = [];
  const colon = l => {
    const m = l.match(/^([^:：]{1,12}?)\s*[:：]\s*(.+)$/);
    return m && NAME_RE.test(m[1].trim()) && !/^\d/.test(m[1]) ? { who: m[1].trim(), say: m[2].trim() } : null;
  };
  const speakers = new Set([
    ...lines
      .map(colon)
      .filter(Boolean)
      .map(x => x.who),
    ...castKeys()
      .map(k => (castOf(k).name || '').trim())
      .filter(Boolean),
  ]);
  const alone = l => NAME_RE.test(l) && (speakers.has(l) || /^[A-Z][A-Z .]{1,11}$/.test(l));
  const line = (who, say) => {
    let how = '';
    const p = say.match(/^\(([^)]*)\)\s*(.*)$/);
    if (p) {
      how = p[1].trim();
      say = p[2].trim();
    }
    if (say) out.push({ kind: 'line', who, say, how });
  };
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!l) continue;
    if (SCENE_RE.test(l)) {
      out.push({ kind: 'scene', text: l });
      continue;
    }
    const c = colon(l);
    if (c) {
      line(c.who, c.say);
      continue;
    }
    if (alone(l) && lines[i + 1] && !SCENE_RE.test(lines[i + 1]) && !colon(lines[i + 1])) {
      const say = [];
      while (lines[i + 1] && !SCENE_RE.test(lines[i + 1]) && !colon(lines[i + 1]) && !alone(lines[i + 1]))
        say.push(lines[++i]);
      line(l, say.join(' '));
      continue;
    }
    out.push({ kind: 'action', text: l });
  }
  return out;
}
// speakers take the person already named so, else a person with no name yet, else a new person (8 at most)
function scriptCast(names) {
  const map = {};
  state.cast = state.cast || {};
  for (const n of names) {
    const keys = castKeys(),
      taken = Object.values(map);
    let k =
      keys.find(k => (castOf(k).name || '').trim() === n) ||
      keys.find(k => !(castOf(k).name || '').trim() && castOf(k).who !== 'dog' && !taken.includes(k));
    if (!k) {
      k = CAST_KEYS.find(x => !keys.includes(x));
      if (k) {
        const j = CAST_KEYS.indexOf(k);
        state.cast[k] = { who: j % 2 ? 'f' : 'm', age: 'adult', outfit: 0 };
        state.shots.forEach(sh => {
          if (!sh[k]) sh[k] = castSlot(sh, k);
        });
      }
    }
    if (!k) continue;
    map[n] = k;
    if (!(castOf(k).name || '').trim()) (state.cast[k] = state.cast[k] || { ...CAST0[k] }).name = n;
  }
  return map;
}
function scriptShots(beats, replace) {
  if (play) stopPlay();
  kfReset();
  const map = scriptCast([...new Set(beats.filter(b => b.who).map(b => b.who))]),
    used = [...new Set(Object.values(map))];
  const base = JSON.parse(JSON.stringify(cur()));
  delete base.ref;
  Object.assign(base, { end: null, cross: false, move: 'static', takes: 1, action: '', dialogue: '', note: '' });
  for (const k of used) if (k !== 'A' && !(base[k] && base[k].on)) base[k] = { ...castSlot(base, k), on: true };
  const at = replace ? state.shots.length : state.sel + 1;
  let idx = at,
    fresh = true,
    heading = '',
    prev = null,
    n = 0;
  for (const b of beats) {
    if (b.kind === 'scene') {
      fresh = true;
      heading = b.text;
      continue;
    }
    if (n >= SCRIPT_MAX) break;
    const s = JSON.parse(JSON.stringify(base));
    s.id = mkId();
    s.order = replace ? n + 1 : nextOrder();
    let k = 'A',
      size = fresh ? 'WS' : 'MS',
      other = null;
    if (b.kind === 'line') {
      k = map[b.who] || 'A';
      s.dialogue = `${b.who}: ${b.say}`;
      if (b.how) s.action = `${b.who} (${b.how})`;
      other = used.find(x => x !== k && x === prev) || used.find(x => x !== k);
      if (!fresh) size = b.say.length > 40 ? 'CU' : 'MCU';
      s.dur = clamp(Math.round(b.say.length / 6) + 1, 2, 12);
      prev = k;
    } else {
      s.action = b.text;
      k =
        Object.keys(map)
          .filter(nm => b.text.includes(nm))
          .map(nm => map[nm])[0] ||
        prev ||
        'A';
      s.dur = clamp(Math.round(b.text.length / 12) + 2, 3, 8);
    }
    if (fresh && heading) s.note = heading;
    fresh = false;
    s.afT = k;
    // dialogue: from the listener's side, 30° off the line between them, toward where the camera already is
    if (other && size !== 'WS' && s[k] && s[other]) {
      const p = s[k],
        q = s[other],
        L = Math.hypot(q.x - p.x, q.z - p.z) || 1,
        dx = (q.x - p.x) / L,
        dz = (q.z - p.z) / L;
      let px = dz,
        pz = -dx;
      if (px * (base.cam.x - p.x) + pz * (base.cam.z - p.z) < 0) {
        px = -px;
        pz = -pz;
      }
      const vx = dx * Math.cos(30 * DEG) + px * Math.sin(30 * DEG),
        vz = dz * Math.cos(30 * DEG) + pz * Math.sin(30 * DEG);
      s.cam.x = p.x + vx * 2;
      s.cam.z = p.z + vz * 2;
    }
    state.shots.splice(idx, 0, s);
    state.sel = idx++;
    n++;
    shotPlace({ size, angle: 'EYE', commit: false });
  }
  if (replace) state.shots = state.shots.slice(at);
  state.sel = replace ? 0 : at;
  changed(true, true);
  return { n, people: used.length };
}
function scriptInfo() {
  const b = parseScript($('#scriptText').value),
    n = b.filter(x => x.kind !== 'scene').length,
    sc = b.filter(x => x.kind === 'scene').length,
    who = [...new Set(b.filter(x => x.who).map(x => x.who))];
  $('#scriptInfo').textContent = n
    ? `${Math.min(n, SCRIPT_MAX)}컷${sc ? ` · 씬 ${sc}개` : ''}${who.length ? ` · 인물 ${who.join(', ')}` : ''}${n > SCRIPT_MAX ? ` · 앞 ${SCRIPT_MAX}컷까지 만들어요` : ''}`
    : '';
  $('#scriptGo').disabled = !n;
}
