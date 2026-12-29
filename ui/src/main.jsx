// PREVIO × Astryx: real Astryx components drawn in place of the app's own controls.
//
// The app (../index.html) is plain JavaScript that owns all state and wires every control by id, class and data attribute.
// This bundle does not change that wiring. Each control it upgrades stays in the page, hidden from sight and from screen
// readers ("legacy"), and an Astryx component is drawn just before it ("host"). The component reads what it shows from the
// legacy element (text, icon, pressed, disabled, value, options) and hands every action back to it (a click on the legacy
// button, a value set on the legacy input followed by the same input / change events the app listens for). So the app's
// code, its tests and its keyboard shortcuts keep working exactly as before; only the drawing changes.
import React, { useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal, flushSync } from 'react-dom';
import { Theme } from '@astryxdesign/core/theme';
import { Button } from '@astryxdesign/core/Button';
import { ToggleButton } from '@astryxdesign/core/ToggleButton';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { TabList, Tab } from '@astryxdesign/core/TabList';
import { Slider } from '@astryxdesign/core/Slider';
import { Selector } from '@astryxdesign/core/Selector';
import { lensTheme } from './themes/lens/lens.js';

// ---- which controls are upgraded -------------------------------------------------------------------------------------
// Left alone on purpose: things the app drives with pointer down / up or drag (move pad, crane keys, joystick, dials,
// rulers, shot cards), the start screen and full-screen tools, and anything inside a dialog the app builds on the fly.
const SKIP = '.movepad, #craneBar, #joy, .ax-c1-x, .ruler, .ticks, .card, .shots .cards, #home, .hm-top, .fp-top, .modal, .mc-panel, #lookModal, .ax-host, [data-ax-skip]';
const SPECS = [
  { kind: 'seg', sel: '.bar .vtoggle, .shots .vtoggle, #modeSeg, .drawer .seg, .dock .seg' },
  { kind: 'tabs', sel: '.drawer .ptabs, .drawer .dtabs' },
  { kind: 'rail', sel: '#rail > button' },
  { kind: 'button', sel: '.bar .btn, .drawer .btn, .dock .btn, .shots .btn, #camBar .fab, #kfBar .fab, #placeBar .btn, #placeBar .fab, #objBar .fab, #buildBar .btn, #buildBar .fab' },
  { kind: 'select', sel: '.drawer select, .dock select' },
  { kind: 'slider', sel: '.drawer input[type=range], .dock input[type=range], .sc-mix input[type=range]' },
];

const reg = new Map();   // legacy element -> { host, kind }
// One theme for every control: lens (matte black, lime accent, Pretendard), dark only.
const themeFor = () => 'lens';
function adopt(el, kind) {
  const host = document.createElement('span'); host.className = 'ax-host ax-' + kind; host.dataset.astryxTheme = themeFor(el); host.dataset.theme = 'dark'; if (el.id) host.dataset.for = el.id;
  el.before(host); el.classList.add('ax-legacy'); el.setAttribute('aria-hidden', 'true'); el.tabIndex = -1;
  // a group (segments, tabs) is hidden as a whole: its own buttons must leave the Tab order too, or focus lands on them unseen
  if (kind === 'seg' || kind === 'tabs') el.inert = true;
  // the component's own click (and the input / change of its inner fields) must not also reach the app's listeners on the
  // parent, or they would run twice: the action is handed to the legacy element instead, whose event bubbles as it always
  // did.
  for (const t of ['click', 'input', 'change'])
    host.addEventListener(t, e => e.stopPropagation());
  // Presses are passed on as if they had happened on the app's own control, so every listener above sees the target it
  // always saw: "a press outside the menu closes it, except on the button that opens it" keeps working for the Astryx button.
  for (const t of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend'])
    host.addEventListener(t, e => { e.stopPropagation(); let ev; try { ev = new e.constructor(e.type, e); } catch { ev = new Event(e.type, { bubbles: true, cancelable: true }); } el.dispatchEvent(ev); });
  reg.set(el, { host, kind });
}
function scan() {
  let changed = false;
  for (const [el, r] of reg) if (!el.isConnected) { r.host.remove(); reg.delete(el); if (el.isConnected) { el.classList.remove('ax-legacy'); el.removeAttribute('aria-hidden'); el.removeAttribute('tabindex'); el.inert = false; } changed = true; }
  for (const { kind, sel } of SPECS) for (const el of document.querySelectorAll(sel)) {
    if (reg.has(el) || (el.closest(SKIP) && !el.closest('.sc-mix'))) continue; // the scout is left alone but for its two sliders
    if (kind === 'button' && el.closest('.seg, .vtoggle, .modeseg, .dtabs, .ptabs')) continue;
    adopt(el, kind); changed = true;
  }
  return changed;
}

// ---- reading the legacy element --------------------------------------------------------------------------------------
const shown = el => !el.hidden && getComputedStyle(el).display !== 'none' && !el.closest('[hidden]');
// the text a person sees: words the app's CSS hides (e.g. toolbar labels on a narrow stage) are left out, as they were
const textIn = el => { let t = ''; for (const n of el.childNodes) { if (n.nodeType === 3) t += n.textContent; else if (n.nodeType === 1 && !/^(svg|kbd)$/i.test(n.tagName) && !n.classList.contains('ax-host') && getComputedStyle(n).display !== 'none') t += textIn(n); } return t; };
// 간편 on a phone: a button may carry a plainer word (data-lite)
const lite = () => document.documentElement.classList.contains('lite');
const textOf = el => (lite() && el.dataset.lite) || textIn(el).replace(/\s+/g, ' ').trim();
// a button whose text is only a sign (＋, ×) is named by its aria-label
const labelOf = el => { const t = textOf(el), a = el.getAttribute('aria-label'); return (t && !(a && !/[\p{L}\p{N}]/u.test(t)) ? t : a) || t || el.title || ''; };
const iconOf = el => { const s = [...el.querySelectorAll(':scope > svg')].find(x => !x.classList.contains(lite() ? 'labpro' : 'lablite')); if (s) return <span className="ax-ic" dangerouslySetInnerHTML={{ __html: s.outerHTML }} />;
  // a colour mark (the cast's A / B / C dots, gel swatches) keeps the colour and shape the app's CSS gave it
  const d = el.querySelector(':scope > i, :scope > .dot'); if (!d) return undefined; const c = getComputedStyle(d);
  return <span className="ax-dot" style={{ width: c.width, height: c.height, borderRadius: c.borderRadius, background: c.backgroundColor, backgroundImage: c.backgroundImage }} />; };
const pressed = el => el.getAttribute('aria-pressed') === 'true' || el.getAttribute('aria-selected') === 'true';
const fire = (el, type) => el.dispatchEvent(new Event(type, { bubbles: true }));
const rowLabel = el => { const row = el.closest('.xrow, .lh, label, .row'); const t = row && row.firstElementChild && row.firstElementChild !== el ? textOf(row.firstElementChild) : ''; return el.getAttribute('aria-label') || t || el.id || '값'; };
const size = el => (el.classList.contains('sm') || el.closest('.toolbar, .seg.kr') ? 'sm' : 'md');

// ---- the components --------------------------------------------------------------------------------------------------
// what a screen reader needs to know about a button that opens something (the export menu, the guide menu) is passed on as well
const ariaOf = el => { const o = {}; for (const k of ['aria-haspopup', 'aria-expanded', 'aria-controls']) if (el.hasAttribute(k)) o[k] = el.getAttribute(k); return o; };
function LegacyButton({ el }) {
  const label = labelOf(el), text = textOf(el), icon = iconOf(el), common = { label: label || '버튼', icon, isIconOnly: !text && !!icon, isDisabled: el.disabled, size: size(el), ...ariaOf(el) };
  // an on / off setting in a panel row (the floor heat map) reads as a switch: name on the left, the switch on the right
  if (el.id === 'heatBtn') return <SwitchRow el={el} text={text || label} />;
  // in a panel an on / off button is a toggle even when the app drew it lime (the crane), so its pressed state is announced
  if (el.hasAttribute('aria-pressed') && (!el.classList.contains('primary') || el.closest('.drawer')))
    return <ToggleButton {...common} isPressed={pressed(el)} onPressedChange={() => el.click()}>{text || undefined}</ToggleButton>;
  // one lime button per screen: the next shot while editing, export on the board; the shot delete reads as danger (text only)
  const board = !!document.querySelector('.app.boarding');
  const variant = el.id === 'addBtn' ? 'primary' : el.id === 'exportBtn' ? (board ? 'primary' : 'secondary') : el.id === 'delBtn' ? 'ghost' : el.classList.contains('primary') ? 'primary' : el.classList.contains('ghost') ? 'ghost' : el.classList.contains('warn') ? 'destructive' : el.classList.contains('fab') ? 'ghost' : 'secondary';
  return <Button {...common} variant={variant} onClick={() => el.click()}>{text || undefined}</Button>;
}
function SwitchRow({ el, text }) {
  const on = pressed(el);
  return <button type="button" role="switch" aria-checked={on} className="ax-switch" disabled={el.disabled} onClick={() => el.click()}>
    <span className="ax-switch-t">{text}</span><span className="ax-switch-k" aria-hidden="true" /></button>;
}
// ---- choices: the kind of value picks the control, never the length of the words ----------------------------------------
// In a panel: one of 2–4 is a segmented control (C3); one of 5 or more, a catalogue's group tabs, or a lone option are chips
// that wrap (C4). Nothing is folded behind ‹ ›. Outside the panels (view switch, mode, the shot strip) the segmented control stays.
function LegacySeg({ el }) {
  const items = [...el.querySelectorAll(':scope > button')].filter(shown);
  const marks = items.filter(b => b.hasAttribute('aria-pressed') || b.hasAttribute('aria-selected'));
  const on = items.filter(pressed);
  if (!items.length) return null;
  // on the picture of a narrow stage (phones) the view switch shows its icons only, so it clears the shot chips beside it
  const compact = !!el.closest('.stage') && el.closest('.stage').clientWidth < 1000;
  const single = marks.length === items.length && on.length <= 1, icons = items.some(b => iconOf(b));
  const row = el.closest('.lh, .xrow'), rowName = row && row.querySelector('.mini, label, span'), groupName = el.getAttribute('aria-label') || (rowName && rowName.textContent.trim()) || '선택';
  if (panelSeg(el) && single && !icons && (items.length >= 5 || items.length < 2 || el.matches('.gtabs')))
    // one choice of many: a radio group (the app's data-radio keys give it one Tab stop and arrow keys)
    // the row's own label names it; a group with no row (시간대) gets its name in the same left column; a catalogue's categories need none
    { const scale = <Scale on={on[0] && items.indexOf(on[0])} name={groupName}>{items.map((b, i) => <ToggleButton key={i} role="radio" aria-checked={pressed(b)} label={labelOf(b) || String(i + 1)} size="sm" isDisabled={b.disabled} isPressed={pressed(b)} onPressedChange={() => { if (!pressed(b)) b.click(); }} />)}</Scale>;
      return (row && rowName) || el.matches('.gtabs') ? scale : <span className="ax-choice"><span className="ax-choice-name" aria-hidden="true">{groupName}</span>{scale}</span>; }
  if (single) {
    const v = on.length ? String(items.indexOf(on[0])) : '';
    return <SegmentedControl label={groupName} aria-describedby={el.getAttribute('aria-describedby') || undefined} value={v} size={size(el)} layout={el.closest('.drawer') ? 'fill' : 'hug'} onChange={i => items[+i] && items[+i].click()}>
      {items.map((b, i) => <SegmentedControlItem key={i} value={String(i)} label={labelOf(b) || String(i + 1)} icon={iconOf(b)} isDisabled={b.disabled} isLabelHidden={compact && !!iconOf(b)} />)}
    </SegmentedControl>;
  }
  return <span className="ax-row">{items.map((b, i) => <LegacyButton key={i} el={b} />)}</span>;
}
// the scale a long choice stands on. On a phone it is one line pulled sideways: the chosen mark is brought into sight when it
// changes, and only the scale moves, never the panel
function Scale({ on, name, children }) {
  const box = useRef(null);
  useLayoutEffect(() => { const n = box.current; if (!n || n.scrollWidth <= n.clientWidth + 1) return; const b = n.querySelectorAll('button')[on]; if (!b) return;
    const a = n.getBoundingClientRect(), r = b.getBoundingClientRect(); if (r.left < a.left + 24 || r.right > a.right - 24) n.scrollLeft += r.left + r.width / 2 - a.left - a.width / 2; }, [on]);
  return <span className="ax-chips" role="radiogroup" data-radio="[role=radio]" aria-label={name} ref={box}>{children}</span>;
}
const panelSeg = el => !!el.closest('.drawer, .dock') && !el.matches('.ptabs, .dtabs, [role=tablist]');
function LegacyTabs({ el }) {
  const items = [...el.querySelectorAll(':scope > button')].filter(shown); const on = items.findIndex(pressed);
  return <TabList value={String(on)} onChange={i => items[+i] && items[+i].click()} hasDivider layout="fill" size="md">
    {items.map((b, i) => <Tab key={i} value={String(i)} label={labelOf(b)} />)}
  </TabList>;
}
function RailItem({ el }) {
  const kbd = el.querySelector('kbd'); const extra = el.querySelector(':scope > b');
  return <ToggleButton label={textOf(el)} isPressed={pressed(el)} onPressedChange={() => el.click()} icon={iconOf(el)}>
    <span className="ax-rail-t">{textOf(el).replace(extra ? extra.textContent : '', '').trim()}{extra ? <b className="ax-rail-b">{extra.textContent}</b> : null}</span>
  </ToggleButton>;
}
function LegacySelect({ el }) {
  const opts = []; for (const n of el.children) {
    if (n.tagName === 'OPTGROUP') opts.push({ type: 'section', title: n.label, options: [...n.children].map(o => ({ value: o.value, label: o.textContent, disabled: o.disabled })) });
    else opts.push({ value: n.value, label: n.textContent, disabled: n.disabled });
  }
  return <Selector label={rowLabel(el)} isLabelHidden options={opts} value={el.value} size="md" isDisabled={el.disabled} onChange={v => { if (v === el.value) return; el.value = v; fire(el, 'input'); fire(el, 'change'); }} />;
}

// ---- C1, the value slider: every continuous number in the panels ------------------------------------------------------------
// One row, one way to hold it. The top line is the app's own name and value (the value is the button that opens typing)
// and a ↺ that returns to the default (data-def) when the value is not there. The bottom line is 44 px tall: a plain bar
// (right = more) or, for focal length, focus and aperture only, the lens ring (the scale is dragged, so the finger going
// right lowers the number, as on a real ring). Both take the same keys: → ↑ more, ← ↓ less, Shift for the finest step,
// PageUp / PageDown a tenth of the range, Home / End. The vertical wheel scrolls the panel while it is being scrolled
// (within 0.4 s of the last scroll) and turns the value once the panel stands still; Shift + wheel is the finest step.
// The ↺ and the bar are drawn in a small slot right after the value, so Tab goes name → value → ↺ → bar as the eye reads.
const RESET_IC = <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" /></svg>;
const ringMode = el => ['fRange', 'fdRange', 'nRange'].includes(el.id);
const valueOut = el => { if (el.id === 'fRange') return document.getElementById('fOut'); const o = el.nextElementSibling; return o && o.tagName === 'OUTPUT' ? o : null; };
const outText = el => { const o = valueOut(el); return o ? o.textContent.trim() : ''; };
const nameOf = el => { if (el.id === 'fRange') return '초점거리'; const row = el.closest('.xrow, .lh'); const n = row && row.querySelector(':scope > label, :scope > .mini, :scope > span:not(.ax-host):not(.ax-c1-x)'); return (n && textOf(n)) || el.getAttribute('aria-label') || '값'; };
const rangeOf = el => { const min = el.min === '' ? 0 : +el.min, max = el.max === '' ? 100 : +el.max, step = el.step === '' ? 1 : el.step === 'any' ? (max - min) / 1000 : +el.step; return { min, max, step }; };
const defOf = el => el.dataset.def === undefined || el.dataset.def === '' ? null : +el.dataset.def;
const keyOf = el => el.id || (el.dataset.k ? 'k:' + el.dataset.k : el.dataset.jk ? 'j:' + el.dataset.jk : '');
let lastScroll = -1e9; addEventListener('scroll', () => { lastScroll = performance.now(); }, true);
// the step a key or a wheel notch takes: about a hundredth of the range (never less than the input's own step); Shift the step itself
const stepFor = ({ min, max, step }, fine) => fine ? step : step * Math.max(1, Math.round((max - min) / step / 100));
function setVal(el, v, done) { const { min, max, step } = rangeOf(el); v = Math.min(max, Math.max(min, min + Math.round((v - min) / step) * step)); v = +v.toFixed(6);
  if (Math.abs(v - +el.value) > 1e-9) { el.value = v; fire(el, 'input'); } if (done) fire(el, 'change'); }
function keyStep(e, el) { const R = rangeOf(el), k = e.key, d = stepFor(R, e.shiftKey), big = Math.max(R.step, (R.max - R.min) / 10); let n = null;
  if (k === 'ArrowRight' || k === 'ArrowUp') n = +el.value + d; else if (k === 'ArrowLeft' || k === 'ArrowDown') n = +el.value - d;
  else if (k === 'PageUp') n = +el.value + big; else if (k === 'PageDown') n = +el.value - big; else if (k === 'Home') n = R.min; else if (k === 'End') n = R.max;
  if (n === null) return false; e.preventDefault(); e.stopPropagation(); const k0 = keyOf(el); setVal(el, n, true); refocus(k0); return true; }
// the app may rebuild the row on change (a new slider takes the old one's place): keep the keyboard on the same value
function refocus(key) { if (!key) return; const go = () => { const a = document.activeElement; if (a && a !== document.body && a.isConnected) return;
  const n = document.querySelector(`.ax-c1-x [data-c1="${CSS.escape(key)}"]`); if (n) n.focus({ preventScroll: true }); };
  requestAnimationFrame(() => { go(); requestAnimationFrame(go); }); }
// the slot after the value that holds ↺ and the bar; it goes when the row goes (the app rebuilds rows) or the slider hides
function useSlot(el) {
  const [slot, setSlot] = useState(null);
  useLayoutEffect(() => { const o = valueOut(el), at = o && o.parentNode === el.parentNode ? o : el; const s = document.createElement('span'); s.className = 'ax-c1-x';
    for (const t of ['click', 'input', 'change']) s.addEventListener(t, e => e.stopPropagation());
    for (const t of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend'])
      s.addEventListener(t, e => { e.stopPropagation(); let ev; try { ev = new e.constructor(e.type, e); } catch { ev = new Event(e.type, { bubbles: true, cancelable: true }); } el.dispatchEvent(ev); });
    at.after(s); setSlot(s); return () => s.remove(); }, [el]);
  return slot;
}
function C1({ el }) {
  const slot = useSlot(el), out = valueOut(el), def = defOf(el), R = rangeOf(el), name = nameOf(el), key = keyOf(el);
  const off = def !== null && Math.abs(+el.value - def) > R.step / 2;
  useLayoutEffect(() => { if (out) out.classList.toggle('ax-chg', off); });
  const [anim, setAnim] = useState(false);
  const reset = () => { if (def === null) return; setAnim(!matchMedia('(prefers-reduced-motion: reduce)').matches); setTimeout(() => setAnim(false), 220);
    setVal(el, def); const shown = outText(el) || String(def); fire(el, 'change');
    const t = window.toast, u = window.undo; if (t) t(`${name}${eul(name)} 기본값 ${shown}${ro(shown)} 되돌렸어요`, { action: u, label: '실행 취소', name: `${name} 되돌리기 취소` });
    requestAnimationFrame(() => { const n = key && document.querySelector(`.ax-c1-x [data-c1="${CSS.escape(key)}"]`); if (n) n.focus({ preventScroll: true }); refocus(key); }); };
  if (!slot) return null;
  return createPortal(<>
    <span className="ax-c1-rs">{def === null ? null : <button type="button" className="ax-c1-reset" aria-label={`${name} 기본값 ${fmtDef(el, def)}${ro(fmtDef(el, def))} 되돌리기`} hidden={!off} onClick={reset}>{RESET_IC}</button>}</span>
    {ringMode(el) ? <RingSlider el={el} name={name} k={key} /> : <PlainSlider el={el} name={name} k={key} def={def} anim={anim} />}
  </>, slot);
}
// the default as the row shows it: the value's unit after the number (50%, 0°, 5600K, 100%)
// Korean particles after a name or a value: 을/를 by the last syllable's final consonant; 으로/로 the same, read as spoken
// (a number ends 0 영, 3 삼, 6 육 → 으로; ㄹ final and units like % K ° → 로)
const fin = ch => { const c = ch.charCodeAt(0) - 0xac00; return c >= 0 && c < 11172 ? c % 28 : -1; };
const eul = w => fin(w.slice(-1)) > 0 ? '을' : '를';
const ro = w => { const ch = w.slice(-1); if (/[036]/.test(ch)) return '으로'; const f = fin(ch); return f > 0 && f !== 8 ? '으로' : '로'; };
const fmtDef = (el, def) => { const u = (outText(el).match(/[^\d.\s\u2212-]+$/) || [''])[0]; return (def < 0 ? '\u2212' + -def : def) + u; };
function PlainSlider({ el, name, k, def, anim }) {
  const { min, max, step } = rangeOf(el), bar = useRef(null), drag = useRef(null), [, redraw] = useReducer(n => n + 1, 0);
  const span = Math.max(1e-9, max - min), P = v => Math.min(1, Math.max(0, (v - min) / span)), v = +el.value, o = min < 0 && max > 0 ? 0 : min;
  const atX = x => { const t = bar.current.querySelector('.ax-c1-track').getBoundingClientRect(); return min + Math.min(1, Math.max(0, (x - t.left) / t.width)) * span; };
  useEffect(() => { const n = bar.current; if (!n) return; let wt = 0;
    const wheel = e => { if (el.disabled) return; const vert = Math.abs(e.deltaY) >= Math.abs(e.deltaX); if (vert && performance.now() - lastScroll < 400) return;
      e.preventDefault(); const d = vert ? -e.deltaY : e.deltaX; if (!d) return; setVal(el, +el.value + Math.sign(d) * stepFor(rangeOf(el), e.shiftKey)); clearTimeout(wt); wt = setTimeout(() => fire(el, 'change'), 300); };
    n.addEventListener('wheel', wheel, { passive: false }); return () => { n.removeEventListener('wheel', wheel); clearTimeout(wt); }; }, [el]);
  const down = e => { if (el.disabled || e.button > 0) return; const th = e.target.closest('.ax-c1-thumb'); bar.current.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, v0: +el.value, grab: th ? +el.value - atX(e.clientX) : 0, moved: false, th: !!th }; };
  const move = e => { const d = drag.current; if (!d) return; if (!d.moved) { if (Math.abs(e.clientX - d.x) <= 4) return; if (Math.abs(e.clientY - d.y) > Math.abs(e.clientX - d.x)) { drag.current = null; return; } d.moved = true; redraw(); }
    setVal(el, atX(e.clientX) + d.grab); };
  const up = e => { const d = drag.current; if (!d) return; drag.current = null; if (d.moved) fire(el, 'change'); else if (!d.th) setVal(el, atX(e.clientX), true); redraw();
    const t = bar.current && bar.current.querySelector('[role=slider]'); if (t && document.activeElement !== t) t.focus({ preventScroll: true }); refocus(k); };
  // the browser took the finger to scroll the sheet: nothing was chosen, and what the first few pixels did to the value goes back
  const drop = () => { const d = drag.current; if (!d) return; drag.current = null; if (d.moved) setVal(el, d.v0, true); redraw(); };
  const lo = Math.min(P(o), P(v)), hi = Math.max(P(o), P(v)), ticks = [];
  for (let i = 0; i <= 10; i++) ticks.push(<span key={i} className={'ax-c1-tick' + (i % 5 === 0 ? ' major' : '')} style={{ left: i * 10 + '%' }} />);
  if (o > min) ticks.push(<span key="z" className="ax-c1-tick major" style={{ left: P(0) * 100 + '%' }} />);
  return <div className={'ax-c1-bar' + (drag.current && drag.current.moved ? ' dragging' : '')} data-anim={anim ? 'reset' : undefined} ref={bar} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={drop}>
    <span className="ax-c1-track"><span className="ax-c1-fill" style={{ left: lo * 100 + '%', width: (hi - lo) * 100 + '%' }} /></span>
    <span className="ax-c1-ticks" aria-hidden="true">{ticks}{def === null ? null : <span className="ax-c1-def" style={{ left: P(def) * 100 + '%' }} />}</span>
    <span className="ax-c1-rail"><span className="ax-c1-thumb" role="slider" data-c1={k} tabIndex={el.disabled ? -1 : 0} aria-label={name} aria-disabled={el.disabled || undefined}
      aria-valuemin={min} aria-valuemax={max} aria-valuenow={v} aria-valuetext={outText(el).replace(/\u2212/g, '-') || undefined} style={{ left: P(v) * 100 + '%' }}
      onKeyDown={e => keyStep(e, el)} /></span>
  </div>;
}
// ---- the ring: a panel value turned like a lens ring ----------------------------------------------------------------------
// A drum with fine knurling and engraved marks slides under a fixed lime index. Dragging turns it (relative to where it was
// grabbed, so the app writing the value back never fights the hand), the wheel and the keys step it, a mark jumps to its
// value. The app may give the input marks as data-marks='[[value, "label", "name"?], …]' and how many widths the whole range spans
// (data-span); without marks the ring draws plain ticks.
function RingSlider({ el, name, k }) {
  const { min, max, step } = rangeOf(el);
  const box = useRef(null), drag = useRef(null), [w, setW] = useState(280), [, redraw] = useReducer(n => n + 1, 0);
  let marks = null; try { marks = JSON.parse(el.dataset.marks || 'null'); } catch { marks = null; }
  const span = +el.dataset.span || 2.6, ppu = w * span / Math.max(1e-9, max - min);
  const clampV = v => Math.min(max, Math.max(min, v));
  useLayoutEffect(() => { const n = box.current, c = n && getComputedStyle(n), at = n && n.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight); if (at) setW(Math.max(80, at)); }, [el]); // its real width before it is first seen
  useEffect(() => { const n = box.current; if (!n) return; const ro = new ResizeObserver(e => setW(Math.max(80, e[0].contentRect.width))); ro.observe(n);
    let wt = 0; const wheel = e => { if (el.disabled) return; const vert = Math.abs(e.deltaY) >= Math.abs(e.deltaX); if (vert && performance.now() - lastScroll < 400) return;
      e.preventDefault(); const d = vert ? -e.deltaY : e.deltaX; if (!d) return; setVal(el, +el.value + Math.sign(d) * stepFor(rangeOf(el), e.shiftKey)); clearTimeout(wt); wt = setTimeout(() => fire(el, 'change'), 300); redraw(); };
    n.addEventListener('wheel', wheel, { passive: false }); return () => { ro.disconnect(); n.removeEventListener('wheel', wheel); clearTimeout(wt); }; }, [el]);
  const v = drag.current ? drag.current.v : +el.value;
  const down = e => { if (el.disabled || e.button > 0) return; const mk = e.target.closest('[data-v]'); box.current.setPointerCapture(e.pointerId); box.current.focus({ preventScroll: true });
    drag.current = { x: e.clientX, y: e.clientY, v0: +el.value, v: +el.value, moved: false, mk: mk ? +mk.dataset.v : null }; redraw(); };
  const move = e => { const d = drag.current; if (!d) return; const dx = e.clientX - d.x; if (!d.moved) { if (Math.abs(dx) <= 4) return; if (Math.abs(e.clientY - d.y) > Math.abs(dx)) { drag.current = null; redraw(); return; } d.moved = true; }
    d.v = clampV(d.v0 - dx / ppu); setVal(el, d.v); redraw(); };
  const up = () => { const d = drag.current; if (!d) return; drag.current = null; if (!d.moved && d.mk !== null) setVal(el, d.mk, true); else setVal(el, d.moved ? d.v : +el.value, true); redraw(); };
  const drop = () => { const d = drag.current; if (!d) return; drag.current = null; if (d.moved) setVal(el, d.v0, true); redraw(); }; // the browser took the finger to scroll: the ring turns back
  // ticks: the finest step that keeps them 7px apart, every fifth one longer
  const unit = step * Math.max(1, Math.ceil(7 / (ppu * step))), half = w / 2 / ppu, ticks = [];
  for (let t = Math.ceil((v - half) / unit) * unit; t <= v + half; t += unit) if (t >= min - 1e-9 && t <= max + 1e-9) ticks.push(t);
  const x = t => w / 2 + (t - v) * ppu;
  return <div className={'ax-ring' + ((marks || []).some(m => m[2]) ? ' named' : '') + (drag.current ? ' turning' : '')} ref={box} role="slider" data-c1={k} tabIndex={el.disabled ? -1 : 0} aria-label={name} aria-disabled={el.disabled || undefined}
    aria-valuemin={min} aria-valuemax={max} aria-valuenow={+el.value} aria-valuetext={outText(el).replace(/\u2212/g, '-') || undefined}
    onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={drop} onKeyDown={e => { if (keyStep(e, el)) redraw(); }}>
    <span className="ax-ring-knurl" style={{ backgroundPosition: `${(-v * ppu) % 6}px 0` }} />
    {ticks.map(t => <span key={'t' + t.toFixed(6)} className={'ax-ring-tick' + (Math.round((t - min) / unit) % 5 === 0 ? ' long' : '')} style={{ left: x(t) }} />)}
    {(marks || []).filter(([mv]) => Math.abs(mv - v) <= half + 30 / ppu).map(([mv, lab, nm]) => <span key={'m' + mv} data-v={mv} className={'ax-ring-mark' + (Math.abs(mv - +el.value) < step / 2 ? ' on' : '')} style={{ left: x(mv) }}>{lab}{nm ? <small>{nm}</small> : null}</span>)}
    {v <= min + 1e-9 || v >= max - 1e-9 ? <span className={'ax-ring-stop ' + (v <= min + 1e-9 ? 'lo' : 'hi')} /> : null}
    <span className="ax-ring-index" aria-hidden="true" />
  </div>;
}
const SliderPick = ({ el }) => <C1 el={el} />;
const DRAW = { button: LegacyButton, seg: LegacySeg, tabs: LegacyTabs, rail: RailItem, select: LegacySelect, slider: SliderPick };

// ---- one React root, one portal per host ------------------------------------------------------------------------------
// The page changes all the time (the monitor's readouts, the timecode, the dial being turned), so the root does not redraw
// on every change: a change marks only the control it touched, new or removed controls are picked up by a scan, and a
// change to the page's mode (body / html class, a panel shown or hidden) redraws everything once.
const ALL = SPECS.map(x => x.sel).join(', ');
const dirty = new Set(); let all = true;
const owner = n => { for (let e = n; e && e !== document.body; e = e.parentElement) if (reg.has(e)) return e; return null; };
const touches = n => n.nodeType === 1 && (n.matches(ALL) || !!n.querySelector(ALL));
const Slot = React.memo(function Slot({ el, kind }) { const C = DRAW[kind]; return shown(el) ? <C el={el} /> : null; }, (a, b) => a.el === b.el && a.v === b.v);
function App() {
  const [, tick] = useReducer(n => n + 1, 0);
  useEffect(() => {
    let raf = 0; const kick = () => { if (!raf) raf = requestAnimationFrame(go); };
    function go() { raf = 0; if (scan()) all = true; if (all) for (const [, r] of reg) r.v = (r.v || 0) + 1; else for (const el of dirty) { const r = reg.get(el); if (r) r.v = (r.v || 0) + 1; } all = false; dirty.clear(); tick(); }
    const mo = new MutationObserver(recs => { let now = false;
      for (const r of recs) {
        if (r.type === 'attributes' && r.oldValue === r.target.getAttribute(r.attributeName)) continue; // the app writes every value on every step: most are the same as before
        const t = r.target.nodeType === 1 ? r.target : r.target.parentElement; if (!t || t.closest('.ax-host, #ax-root, .ax-c1-x')) continue;
        if (r.type === 'attributes' && r.attributeName === 'hidden' && (t.matches('.drawer, .ptab, .csub, [data-pane]') || touches(t))) { all = now = true; continue; }
        if (r.type === 'attributes' && (t === document.body || t === document.documentElement || t.matches('.drawer, .ptab, .csub, .app, #rail, .bar, .stage, .shots, .ov, .toolbar, [data-pane]'))) { all = true; kick(); continue; }
        const o = owner(t); if (o) { dirty.add(o); kick(); continue; }
        if (r.type === 'childList' && ([...r.addedNodes].some(touches) || [...r.removedNodes].some(n => n.nodeType === 1 && (reg.has(n) || touches(n))))) { now = true; continue; }
      }
      // a panel that opens and controls the app just built are swapped before the browser paints, so nothing shows for a frame without them or jumps
      if (now) { if (raf) { cancelAnimationFrame(raf); raf = 0; } flushSync(go); }
    });
    mo.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeOldValue: true, characterData: true, attributeFilter: ['aria-pressed', 'aria-selected', 'aria-expanded', 'disabled', 'hidden', 'class', 'title', 'aria-label'] });
    // values the app sets from code fire no event and change no attribute: re-read sliders and selects a few times a second
    const iv = setInterval(() => { for (const [el, r] of reg) if ((r.kind === 'slider' || r.kind === 'select') && r.last !== el.value) { r.last = el.value; dirty.add(el); kick(); } }, 250);
    go(); return () => { mo.disconnect(); clearInterval(iv); };
  }, []);
  return <Theme theme={lensTheme} mode="dark">
    {[...reg].map(([el, r]) => { if (!r.key) r.key = 'ax' + (++keys); return createPortal(<Slot el={el} kind={r.kind} v={r.v} />, r.host, r.key); })}
  </Theme>;
}
let keys = 0;
// The app rebuilds panels with innerHTML. When it wipes a node that an Astryx floating layer (tooltip, menu) was attached to,
// React later tries to remove a node that is already gone and the whole root would stop. Removing something that is no
// longer there is treated as done, which is what React wanted anyway.
const rc = Node.prototype.removeChild;
Node.prototype.removeChild = function (c) { if (c && c.parentNode !== this) return c; return rc.call(this, c); };
const ib = Node.prototype.insertBefore;
Node.prototype.insertBefore = function (n, r) { if (r && r.parentNode !== this) return this.appendChild(n); return ib.call(this, n, r); };
function start() { const box = document.createElement('div'); box.id = 'ax-root'; document.body.append(box); scan(); createRoot(box).render(<App />); window.PREVIO_UI = { reg, scan, version: '1' }; }
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
