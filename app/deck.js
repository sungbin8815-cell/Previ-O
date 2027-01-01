/* ---------- phones: no long panels (user decision) ----------
   A panel is a board of its values, and under it the one control of the value that is pressed, as the camera's own
   board (#camVals) works. The rows of a panel stay where they are in the page: the board reads their names and values,
   and the rows that are not open carry .dk-off (app.css hides them on phones only). */
const DECKS = {
  room: { box: '.pane[data-pane="set"] > .ptab[data-tab="room"]', rows: ':scope > .lh, #finSeg .surf' },
  cast: { box: '#castList .castcard', rows: ':scope > .dkrow', open: '종류' },
  pose: { box: '#poseBody', rows: ':scope > .dkrow, :scope > .lh', open: '자세' },
  light: { box: '#lightEdit > .edit', rows: '.xrow, .lh, .surf', after: 'h4' },
  prop: { box: '#propEdit > .edit', rows: '.xrow, .lh, .surf, .swrow', after: 'h4' },
  fmt: { box: '.csub[data-tab="fmt"]', rows: ':scope > .pick, :scope > .lh' },
};
const deckAt = {}; // the value that is open, by panel
const deckOn = () => $('#app').classList.contains('docked');
// what a row is called and what it stands at now
function deckRead(el) {
  const n = el.querySelector('.mini, label, span:not(.ax-host):not(.ax-c1-x)'),
    unit = n && n.querySelector('small'),
    on = el.querySelector('[aria-pressed="true"]:not(.ax-host *, .gtabs *)'),
    out = el.querySelector('.swn, .pickbtn b') || el.querySelector('output:not(.ax-host *)'),
    pick = !out && el.querySelector('select'),
    box = el.querySelector('input[type="checkbox"]');
  let name = el.dataset.dk || (n ? n.textContent : '').trim(),
    val = el.dataset.dv;
  if (unit && !el.dataset.dk) name = name.slice(0, -unit.textContent.length).trim();
  const cut = name.indexOf(' · '); // 「젤 · 앰버」: the name says the value too
  if (val === undefined && cut > 0) [name, val] = [name.slice(0, cut), name.slice(cut + 3)];
  if (val === undefined)
    val = pick
      ? (pick.selectedOptions[0] || {}).textContent
      : box
        ? box.checked
          ? '켬'
          : '끔'
        : out
          ? out.textContent
          : on
            ? on.textContent || on.getAttribute('aria-label')
            : '';
  val = (val || '').trim().replace(/ \([^)]*\)$/, ''); // the size of a sensor stands under the board
  return { el, name, val: unit && /^\d/.test(val) ? val + unit.textContent : val };
}
function deckRows(D, box) {
  const off = isPro() ? '[data-simple]' : '[data-pro]';
  return [...box.querySelectorAll(D.rows)]
    .filter(el => !el.closest('[hidden]') && !el.closest(off) && !el.parentElement.closest('.surf, .xrow, .lh'))
    .map(deckRead)
    .filter(r => r.name);
}
// the distances by lens stand with the focal length on a phone, last in 촬영 on a computer (inspFixed)
function deckHome() {
  const f = $('.cmpfold'),
    to = $(deckOn() ? '.csub[data-tab="lens"] > details.fold' : `.ptab[data-tab="${inspX ? 'shoot' : 'dist'}"]`);
  if (f.parentElement !== to) to.append(f);
}
function deckSync() {
  deckHome();
  if (!deckOn() || !pane) return;
  for (const [k, D] of Object.entries(DECKS)) {
    const box = $(D.box);
    if (!box || box.closest('[hidden]')) continue;
    const R = deckRows(D, box),
      few = R.length < 2,
      want = deckAt[k] || D.open,
      at = few ? null : R.find(r => r.name === want) || R[0];
    let bar = box.querySelector(':scope > .deck');
    R.forEach(r => r.el.classList.toggle('dk-off', !few && r !== at));
    box.classList.toggle('decked', !few);
    if (few) {
      if (bar) bar.remove();
      continue;
    }
    const sig = R.map(r => r.name).join('|');
    if (!bar || bar.dataset.sig !== sig) {
      if (bar) bar.remove();
      bar = document.createElement('div');
      bar.className = 'deck';
      bar.dataset.deck = k;
      bar.dataset.sig = sig;
      bar.dataset.axSkip = '';
      bar.setAttribute('role', 'group');
      bar.setAttribute('aria-label', '조절할 값');
      bar.style.setProperty('--n', R.length < 6 ? R.length : Math.min(5, Math.ceil(R.length / 2)));
      bar.innerHTML = R.map(
        r => `<button type="button" data-dkb="${esc(r.name)}"><small>${esc(r.name)}</small><b></b></button>`,
      ).join('');
      const head = D.after && box.querySelector(':scope > ' + D.after);
      if (head) head.after(bar);
      else box.prepend(bar);
    }
    R.forEach((r, i) => {
      const b = bar.children[i],
        v = b.lastElementChild,
        on = String(r === at);
      if (v.textContent !== r.val) v.textContent = r.val;
      v.classList.toggle('num', /^[−+-]?[\d.]/.test(r.val));
      if (b.getAttribute('aria-pressed') !== on) b.setAttribute('aria-pressed', on);
    });
  }
}
// the sheet is as tall as what it holds (app.css): while its page stays open it does not get lower, so the board stays under the finger
function deckKeep(k) {
  const pg = deckOn() && $(DECKS[k].box).closest('.ptab'),
    top = pg && pg.getBoundingClientRect().top;
  if (!pg || !pg.offsetHeight) return;
  pg.style.minHeight = Math.min(pg.offsetHeight, Math.floor($('#drawer .db').getBoundingClientRect().bottom - top)) + 'px';
}
// a value is opened from its button, or from elsewhere (a joint touched in the 3D picture)
function deckOpen(k, name) {
  deckKeep(k);
  deckAt[k] = name;
  deckSync();
  if (k === 'pose') renderWorld(); // the joints come up in the picture with theirs
}
// the rows are drawn from many places: the board follows them, before the picture is painted
function deckWatch() {
  new MutationObserver(deckSync).observe($('#drawer .db'), {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['aria-pressed', 'hidden', 'data-dv'],
  });
  addEventListener('resize', deckSync);
  $('#drawer').addEventListener('click', e => {
    const b = e.target.closest('.deck button');
    if (b) deckOpen(b.parentElement.dataset.deck, b.dataset.dkb);
  });
}
