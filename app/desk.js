/* 일마다 한 화면: on a computer the switch on top turns off everything that the work in hand does not need, as building on the plan does.
   세트 = building (plan.js) · 인물 = the plan and the 3D view · 촬영 = the plan and the monitor, with 카메라 and 조명 side by side as two tabs · 무빙 = the same two and the timeline · 전체 = every tool and view.
   A phone has one view: each tab of its tools opens the one that shows that work, until another one is chosen for it.
   Loaded after plan.js and before main.js; it only declares things, and main.js calls deskInit(). */
const DESKS = { set: { name: '세트' }, cast: { name: '인물', side: '3d', x: 0.4, tabs: ['person'] }, shoot: { name: '촬영', title: '카메라 · 조명', side: 'cam', x: 0.42, tabs: ['cam', 'light'] }, move: { name: '무빙', side: 'cam', x: 0.42, tabs: ['cam'] }, all: { name: '전체' } };
const DESK = { x: {}, tab: 'cam', at: (() => { try { const k = localStorage.getItem('previo.desk'); if (['cast', 'shoot'].includes(k)) return k; } catch (e) {} return 'all'; })() };
const deskTwo = () => !PLAN.on && DESK.at !== 'all' && vpRoom(), deskX = () => DESK.x[DESK.at] || DESKS[DESK.at].x;
const deskPane = () => DESK.at === 'shoot' ? DESK.tab : DESKS[DESK.at].tabs[0];
// the plan on the left, what the work is looked at in beside it
function deskRects(W, H) { const w = Math.round((W - VP_GAP) * deskX()), side = DESKS[DESK.at].side; return VP.panes.map(q => q.view === 'top' ? { l: 0, t: 0, w, h: H } : q.view === side ? { l: w + VP_GAP, t: 0, w: W - VP_GAP - w, h: H } : null); }
const deskHas = m => m === 'top' || DESKS[DESK.at].side === (m === 'mon' ? 'cam' : m);
// a view that a person asks for (a key, a command, the little monitor): where it is not on this screen, the screen that has it opens
function deskSee(m) { if (deskTwo() && !deskHas(m)) setDesk(m === 'mon' ? 'shoot' : 'all'); setMode(m); }
function setDesk(k) { if (!DESKS[k] || !vpRoom()) return; if (view !== 'edit') setView('edit'); if (k === 'set') return planStart(state.set.props.some(o => o.type === 'wall') ? 'pick' : 'wall');
  if (PLAN.on) planEnd(); if (placing) cancelPlace(); if (seq) stopSeq(); else if (play) stopPlay(); if (build.on) buildTool('pick'); if (tape.on) $('#tapeBtn').click(); craneOn = false; selObj = null; camSel = false; inspFocus = null; inspFocusSel = false;
  DESK.at = k; try { localStorage.setItem('previo.desk', k); } catch (e) {} VP.max = null; const to = k !== 'all' && deskPane(); deskSync(); if ((k === 'move') !== moveOn) moveMode(k === 'move');
  if (to) openPane(to);
  if (multi() === $('#app').classList.contains('vpm')) { if (deskTwo() && mode !== 'top') setMode('top'); vpLayout(); } else applyVp();
  wsz = null; vsz = null; vpForget(); renderAll(); requestAnimationFrame(() => { wsz = null; vsz = null; renderAll(); if (mode === 'top') topViewer(); }); }
function deskSync() { const two = deskTwo(), app = $('#app'), now = PLAN.on ? 'set' : DESK.at; app.classList.toggle('deskon', two); app.dataset.desk = now;
  document.querySelectorAll('#deskBar button').forEach(b => b.setAttribute('aria-pressed', b.dataset.desk === now));
  const T = $('#deskTabs'), tabs = two ? DESKS[now].tabs : []; T.hidden = tabs.length < 2; if (two && now === 'shoot' && tabs.includes(pane)) DESK.tab = pane; app.classList.toggle('desktab', !T.hidden && tabs.includes(pane));
  T.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.dk === pane)); }
/* ---------- lamps on the plan ---------- */
const lampTurns = l => !!l && l.fx !== undefined && l.id !== 'SUN' && !GRIPS[l.fx] && !['practical', 'china', 'balloon'].includes(lampKind(l)) && Math.abs(l.tilt) < 80;
// the knob in front of the chosen lamp turns it
function lampAim(ctx, toC, scr, s, k) { if (!flat() || PLAN.on || LAMP.id && !LAMP.touch || !selObj || selObj.kind !== 'light') return; const l = shotLights(s).find(o => o.id === selObj.id); if (l && LAMP.id === l.id) { const p = scr(toC(l)); ctx.setLineDash([5, 5]); selStroke(ctx, () => ctx.arc(p.x, p.y, 26, 0, Math.PI * 2), 1); ctx.setLineDash([]); } if (!lampTurns(l)) return;
  const a = l.pan * DEG, c = toC(l), q = toC({ x: l.x + Math.sin(a), y: l.y, z: l.z + Math.cos(a) }); if (c.z < 0.1 || q.z < 0.1) return; const p = scr(c), e = scr(q), n = Math.hypot(e.x - p.x, e.y - p.y) || 1, b = { x: p.x + (e.x - p.x) / n * 46, y: p.y + (e.y - p.y) / n * 46 };
  selStroke(ctx, () => { ctx.moveTo(p.x + (b.x - p.x) * 0.45, p.y + (b.y - p.y) * 0.45); ctx.lineTo(b.x, b.y); }, 1); selKnob(ctx, b, 6);
  worldHandles.push({ t: 'aim', id: l.id, hit: m => Math.hypot(m.x - b.x, m.y - b.y) < 13 * k ? 0 : 99, near: m => Math.hypot(m.x - b.x, m.y - b.y) / (13 * k) }); }
// the camera has the same knob: pull it to pan
function camAim(ctx, o, s, SB, k) { const a = SB.yaw * DEG, q = projW(worldV, { x: s.cam.x + Math.sin(a), y: s.cam.y, z: s.cam.z + Math.cos(a) }); if (!q) return; const n = Math.hypot(q.x - o.x, q.y - o.y) || 1, b = { x: o.x + (q.x - o.x) / n * 62, y: o.y + (q.y - o.y) / n * 62 };
  selStroke(ctx, () => { ctx.moveTo(o.x + (b.x - o.x) * 0.35, o.y + (b.y - o.y) * 0.35); ctx.lineTo(b.x, b.y); }, 1); selKnob(ctx, b, 6);
  worldHandles.push({ t: 'camaim', a0: SB.yaw, hit: m => Math.hypot(m.x - b.x, m.y - b.y) < 14 * k ? 1 : 99 }); }
// with a mouse a lamp just taken from the list is in hand over the plan, like furniture, and lights the picture beside it all the while; a press sets it down, Esc leaves it where it stood.
// With a finger it stands at its first place in a dashed ring and the next tap on the plan brings it there; anything else that is pressed leaves it
const LAMP = { id: null };
function lampHold(l) { const touch = coarse.matches; if (mode !== 'top' || PLAN.on || !touch && !deskTwo()) return false; LAMP.touch = touch; LAMP.id = l.id; LAMP.at = { x: l.x, z: l.z, pan: l.pan, tilt: l.tilt }; LAMP.n = undoS.length; LAMP.aim = lampTurns(l); $('#app').classList.toggle('lamphand', !touch); renderWorld(); return true; }
const lampHeld = () => LAMP.id && shotLights(cur()).find(o => o.id === LAMP.id);
function lampDrop(back) { const l = lampHeld(), was = LAMP.at, one = LAMP.n === undoS.length; LAMP.id = null; $('#app').classList.remove('lamphand'); if (!l) return renderWorld(); if (back) Object.assign(l, was); else if (one && undoS.length) lastSnap = undoS.pop(); /* taking it and setting it down are one step back */ changed(true, true); }
function lampMove(e) { if (!LAMP.id) return; const l = lampHeld(); if (!l) return lampDrop(); if (e.target !== wcv || mode !== 'top') return; const g = groundHit(wLocal(e), worldV); if (!g) return; l.x = +g.x.toFixed(2); l.z = +g.z.toFixed(2); if (LAMP.aim) aimLight(l, cur()); changed(false); }
// the end of a press while a finger's lamp waits: true when the tap was its new place
function lampTap(e, d) { if (!LAMP.id || !LAMP.touch) return false; const l = lampHeld(); if (d.t === 'two' || d.t === 'pan' && d.moved) return false; if (!l || d.moved || e.type !== 'pointerup' || mode !== 'top' || !(d.tap || ['orbit', 'pan', 'objmove', 'aim', 'sun'].includes(d.t))) { LAMP.id = null; return false; }
  lampMove(e); selObj = { id: l.id, kind: 'light' }; lightPage = l.id; lampDrop(); syncSet(); syncBars(); return true; }
/* ---------- a phone: the view that goes with each tab ---------- */
const PHONE_VIEW = { cam: 'mon', light: 'top', person: '3d', shot: 'mon' };
function phoneView(p) { const m = PHONE_VIEW[p]; if (!small() || !m || PLAN.on || view !== 'edit' || isTutScene() || play || seq || placing) return; if (mode !== m) setMode(m); }
function phoneViewKeep(m) { const p = pane || (moveOn ? 'shot' : ''); if (small() && PHONE_VIEW[p]) PHONE_VIEW[p] = m; }
function deskInit() { $('#deskBar').innerHTML = Object.entries(DESKS).map(([k, d]) => `<button type="button" data-desk="${k}" aria-pressed="false"${d.title ? ` title="${d.title}"` : ''}>${d.name}</button>`).join('');
  $('#deskBar').onclick = e => { const b = e.target.closest('[data-desk]'); if (b && b.getAttribute('aria-pressed') !== 'true') setDesk(b.dataset.desk); };
  $('#deskTabs').onclick = e => { const b = e.target.closest('[data-dk]'); if (!b) return; selObj = null; camSel = false; inspFocus = null; inspFocusSel = false; openPane(b.dataset.dk); syncBars(); renderWorld(); };
  document.addEventListener('pointermove', e => { if (!LAMP.touch) lampMove(e); }, true);
  document.addEventListener('pointerdown', e => { if (!LAMP.id) return; if (LAMP.touch) { if (e.target !== wcv) { LAMP.id = null; renderWorld(); } return; } if (e.target === wcv && e.button === 0) { lampMove(e); e.stopPropagation(); e.preventDefault(); } lampDrop(); }, true);
  document.addEventListener('keydown', e => { if (LAMP.id && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); lampDrop(true); } }, true);
  deskSync(); }
