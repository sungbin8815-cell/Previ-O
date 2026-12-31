// The project in hand (state), the mode, and saving it.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

// two ways to use the app, chosen per device: 'simple' (angles, positions and the set; no lens kits, exposure or fixture catalogue)
// and 'pro' (everything). null until chosen on the start screen. Elements marked data-pro only show in pro, data-simple only in 간편 모드.
let uiMode = null;
// the published figure for one focal length of a kit: { kg, mm } (either may be null), or null when the maker lists nothing for it
function lensPhys(k, f) {
  const d = LENS_PHYS[k && k.id];
  if (!d) return null;
  const v = d.f.z || d.f.all || d.f[f];
  return v ? { kg: v[0], mm: v[1] } : null;
}
/* ---------- state ---------- */
let uid = 1;
function newShot(o = {}) {
  return Object.assign(
    {
      id: mkId(),
      cam: { x: 0, y: 1.6, z: -3, pan: 0, tilt: 0, roll: 0 },
      f: 35,
      N: 2.8,
      focus: 'AF',
      afT: 'auto',
      fd: 3,
      iso: 800,
      shutter: 180,
      nd: 0,
      wb: 5600,
      rig: 'auto',
      move: 'static',
      dur: 3,
      action: '',
      dialogue: '',
      note: '',
      takes: 1,
      audio: 'sync',
      lensType: 'auto',
      A: { x: 0, z: 0, face: 180 },
      B: { on: false, x: 1.1, z: 0, face: 270 },
      C: { on: false, x: -0.8, z: 0.4, face: 180 },
    },
    o,
  );
}
let state = {
  title: '새 씬',
  aspect: '16:9',
  sensor: null,
  squeeze: 1,
  breathing: true,
  blur: true,
  sel: 0,
  shots: [],
};
// the set (room, furniture, lights) is shared by every shot of the scene: an open-air set at golden hour, nothing placed yet
function blankSet() {
  return {
    env: 'magic',
    room: null,
    sun: { on: true, month: 10, hour: 17.5, north: 0, wx: 'clear' },
    lights: [],
    props: [],
  };
}
let aspOverride = 0; // set only while the monitor's surround view renders
let view = 'edit',
  showThirds = 'thirds',
  guideFlip = 0,
  mode = '3d'; // showThirds: the composition guide shown in the monitor (GUIDES), or 'none'
let saveT = 0;
function save() {
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    if (holdOn) return save(); // a save draws the project's picture, which would stall the steps of a held key
    saveT = 0;
    canon(saveProject);
  }, 250);
} // canon: the stored layout, even mid-edit of an end keyframe
function saveNow(gone) {
  if (!saveT) return;
  clearTimeout(saveT);
  saveT = 0;
  canon(() => saveProject(false, gone === true ? 2 : 1));
} // before this page is left (gone: it is closing), or another work takes its place
