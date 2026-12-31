/* Setting lamps down and turning them (and the camera) on the plan, and the view that a phone opens for each tab of its tools.
   Loaded after plan.js and before main.js; it only declares things, and main.js calls lampInit(). */
/* ---------- lamps on the plan ---------- */
const lampTurns = l =>
  !!l &&
  l.fx !== undefined &&
  l.id !== 'SUN' &&
  !GRIPS[l.fx] &&
  !['practical', 'china', 'balloon'].includes(lampKind(l)) &&
  Math.abs(l.tilt) < 80;
// the knob in front of the chosen lamp turns it
function lampAim(ctx, toC, scr, s, k) {
  if (!flat() || PLAN.on || (LAMP.id && !LAMP.touch) || !selObj || selObj.kind !== 'light') return;
  const l = shotLights(s).find(o => o.id === selObj.id);
  if (l && LAMP.id === l.id) {
    const p = scr(toC(l));
    ctx.setLineDash([5, 5]);
    selStroke(ctx, () => ctx.arc(p.x, p.y, 26, 0, Math.PI * 2), 1);
    ctx.setLineDash([]);
  }
  if (!lampTurns(l)) return;
  const a = l.pan * DEG,
    c = toC(l),
    q = toC({ x: l.x + Math.sin(a), y: l.y, z: l.z + Math.cos(a) });
  if (c.z < 0.1 || q.z < 0.1) return;
  const p = scr(c),
    e = scr(q),
    n = Math.hypot(e.x - p.x, e.y - p.y) || 1,
    b = { x: p.x + ((e.x - p.x) / n) * 46, y: p.y + ((e.y - p.y) / n) * 46 };
  selStroke(
    ctx,
    () => {
      ctx.moveTo(p.x + (b.x - p.x) * 0.45, p.y + (b.y - p.y) * 0.45);
      ctx.lineTo(b.x, b.y);
    },
    1,
  );
  selKnob(ctx, b, 6);
  worldHandles.push({
    t: 'aim',
    id: l.id,
    hit: m => (Math.hypot(m.x - b.x, m.y - b.y) < 13 * k ? 0 : 99),
    near: m => Math.hypot(m.x - b.x, m.y - b.y) / (13 * k),
  });
}
// the camera has the same knob: pull it to pan
function camAim(ctx, o, s, SB, k) {
  const a = SB.yaw * DEG,
    q = projW(worldV, { x: s.cam.x + Math.sin(a), y: s.cam.y, z: s.cam.z + Math.cos(a) });
  if (!q) return;
  const n = Math.hypot(q.x - o.x, q.y - o.y) || 1,
    b = { x: o.x + ((q.x - o.x) / n) * 62, y: o.y + ((q.y - o.y) / n) * 62 };
  selStroke(
    ctx,
    () => {
      ctx.moveTo(o.x + (b.x - o.x) * 0.35, o.y + (b.y - o.y) * 0.35);
      ctx.lineTo(b.x, b.y);
    },
    1,
  );
  selKnob(ctx, b, 6);
  worldHandles.push({ t: 'camaim', a0: SB.yaw, hit: m => (Math.hypot(m.x - b.x, m.y - b.y) < 14 * k ? 1 : 99) });
}
// with a mouse a lamp just taken from the list is in hand over the plan, like furniture, and lights the picture beside it all the while; a press sets it down, Esc leaves it where it stood.
// With a finger it stands at its first place in a dashed ring and the next tap on the plan brings it there; anything else that is pressed leaves it
const LAMP = { id: null };
function lampHold(l) {
  const touch = coarse.matches;
  if (mode !== 'top' || PLAN.on) return false;
  LAMP.touch = touch;
  LAMP.id = l.id;
  LAMP.at = { x: l.x, z: l.z, pan: l.pan, tilt: l.tilt };
  LAMP.n = undoS.length;
  LAMP.aim = lampTurns(l);
  $('#app').classList.toggle('lamphand', !touch);
  renderWorld();
  return true;
}
const lampHeld = () => LAMP.id && shotLights(cur()).find(o => o.id === LAMP.id);
function lampDrop(back) {
  const l = lampHeld(),
    was = LAMP.at,
    one = LAMP.n === undoS.length;
  LAMP.id = null;
  $('#app').classList.remove('lamphand');
  if (!l) return renderWorld();
  if (back) Object.assign(l, was);
  else if (one && undoS.length) lastSnap = undoS.pop();
  /* taking it and setting it down are one step back */ changed(true, true);
}
function lampMove(e) {
  if (!LAMP.id) return;
  const l = lampHeld();
  if (!l) return lampDrop();
  if (e.target !== wcv || mode !== 'top') return;
  const g = groundHit(wLocal(e), worldV);
  if (!g) return;
  l.x = +g.x.toFixed(2);
  l.z = +g.z.toFixed(2);
  if (LAMP.aim) aimLight(l, cur());
  changed(false);
}
// the end of a press while a finger's lamp waits: true when the tap was its new place
function lampTap(e, d) {
  if (!LAMP.id || !LAMP.touch) return false;
  const l = lampHeld();
  if (d.t === 'two' || (d.t === 'pan' && d.moved)) return false;
  if (
    !l ||
    d.moved ||
    e.type !== 'pointerup' ||
    mode !== 'top' ||
    !(d.tap || ['orbit', 'pan', 'objmove', 'aim', 'sun'].includes(d.t))
  ) {
    LAMP.id = null;
    return false;
  }
  lampMove(e);
  selObj = { id: l.id, kind: 'light' };
  lightPage = l.id;
  lampDrop();
  syncSet();
  syncBars();
  return true;
}
/* ---------- a phone: the view that goes with each tab ---------- */
const PHONE_VIEW = { cam: 'mon', light: 'top', person: '3d', shot: 'mon' };
function phoneView(p) {
  const m = PHONE_VIEW[p];
  if (!small() || !m || PLAN.on || view !== 'edit' || isTutScene() || play || seq || placing) return;
  if (mode !== m) setMode(m);
}
function phoneViewKeep(m) {
  const p = pane || (moveOn ? 'shot' : '');
  if (small() && PHONE_VIEW[p]) PHONE_VIEW[p] = m;
}
function lampInit() {
  document.addEventListener(
    'pointermove',
    e => {
      if (!LAMP.touch) lampMove(e);
    },
    true,
  );
  document.addEventListener(
    'pointerdown',
    e => {
      if (!LAMP.id) return;
      if (LAMP.touch) {
        if (e.target !== wcv) {
          LAMP.id = null;
          renderWorld();
        }
        return;
      }
      if (e.target === wcv && e.button === 0) {
        lampMove(e);
        e.stopPropagation();
        e.preventDefault();
      }
      lampDrop();
    },
    true,
  );
  document.addEventListener(
    'keydown',
    e => {
      if (LAMP.id && e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        lampDrop(true);
      }
    },
    true,
  );
}
