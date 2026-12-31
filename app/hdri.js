/* ---------- HDRI: a photograph of a whole place with its full range of brightness, as the background, the light and what shiny things mirror ----------
   A place is one picture all round (env/hdri_*.jpg, docs/data-sources.md) or an .hdr file of one's own, and what was measured in it once (hdriCook):
   E: the light on level ground without the sun, per channel, 1 in brightness · m, d, q, az: how much of it reaches an upright face, taken all round and more toward one side (see SKY_LEAN; q sharpens that side) ·
   sun: the sun if one shines in it, taken out of the picture and given as a light of its own, so that it throws shadows: [height, direction, its light against the sky's, colour] · k: what turns the picture back into brightness.
   The pictures do not say how many lux there were; lux is the usual light of such a place, and 밝기 moves it in stops.
   Under the scene the photographed ground is spread out as a real floor (its colour is worked out from its brightness and the light on it), so shadows and lamps fall on it.
   Loaded after sky.js and before main.js; this file only declares things at load. */
const HDRI_EPS = 1.01, HDRI_REF = 0.42; // the brights are folded into eight bits: x = t / (1.01 − max t), up to 100 times the reference
// name · ko, en: how the place is told in words · K: the balance the photograph was developed at · h: height of the camera (m) · R: how far off its walls or what closes the view stand (m) · G: how far its floor reaches (m)
const HDRIS = {
  studio: { name: '스튜디오', ko: '소프트박스가 켜진 촬영 스튜디오', en: 'inside a photo studio lit by softboxes', K: 2750, lux: 600, h: 1.5, R: 5.5, G: 2.6 },
  flat: { name: '아파트', ko: '창으로 낮빛이 드는 아파트 거실', en: 'inside an apartment living room with daylight from the windows', K: 4200, lux: 300, h: 1.5, R: 4.5, G: 1.8 },
  cafe: { name: '카페', ko: '전구가 켜진 아늑한 카페', en: 'inside a cosy café lit by warm bulbs', K: 2850, lux: 120, h: 1.5, R: 4.5, G: 1.8 },
  ware: { name: '창고', ko: '텅 빈 창고', en: 'inside a large empty warehouse', K: 5900, lux: 300, h: 1.6, R: 12, G: 6 },
  metro: { name: '지하철역', ko: '지하철역 승강장', en: 'on a metro station platform', K: 3400, lux: 200, h: 1.6, R: 10, G: 4 },
  road: { name: '한낮 거리', ko: '한낮의 넓은 거리', en: 'on a wide city street at midday', K: 5500, lux: 14000, h: 1.7, R: 45, G: 14 },
  wood: { name: '숲속', ko: '이끼 낀 숲속', en: 'in a mossy forest', K: 5600, lux: 2500, h: 1.6, R: 14, G: 4 },
  dusk: { name: '노을', ko: '노을 지는 바닷가 도시', en: 'by the water in a city at sunset', K: 5400, lux: 1500, h: 1.7, R: 50, G: 12 },
  alley: { name: '밤거리', ko: '가로등이 켜진 밤거리', en: 'on a cobblestone street at night under street lamps', K: 2200, lux: 15, h: 1.6, R: 18, G: 6 },
};
// what hdriCook measured in them
const HDRI_M = {
  studio: {k: 2.381,E: [1.0202,0.9939,1.0006],m: [1.0468,1.0487,1.0453],d: [0.313,0.3505,0.3706],q: [-0.0465,-0.0632,-0.0806],az: -23.7,sun: null},
  flat: {k: 2.381,E: [1.1446,0.9728,0.8434],m: [1.05,1.102,1.2114],d: [0.7009,0.8765,1.1803],q: [0.1827,0.2398,0.3383],az: 69.4,sun: null},
  cafe: {k: 2.381,E: [1.0143,0.9962,0.9956],m: [0.432,0.4252,0.4074],d: [0.1641,0.1807,0.2273],q: [0.0791,0.0811,0.0853],az: 20.6,sun: null},
  ware: {k: 2.381,E: [1.0182,0.9985,0.9616],m: [0.5957,0.5735,0.5432],d: [0.2875,0.2525,0.2416],q: [0.0888,0.0957,0.0951],az: 40.7,sun: null},
  metro: {k: 2.381,E: [1.4934,0.9118,0.4208],m: [0.3691,0.4755,0.8764],d: [0.0793,0.1903,0.6058],q: [0.0508,0.0672,0.1242],az: -142.1,sun: null},
  road: {k: 2.381,E: [0.6141,1.0544,1.5971],m: [0.3289,0.3109,0.2921],d: [0.1871,0.1726,0.1562],q: [0.0527,0.0273,0.0126],az: 31.2,sun: [52.9,36.1,7.8293,[1.1652,0.972,0.7905]]},
  wood: {k: 2.381,E: [0.7609,0.9973,1.7306],m: [0.2479,0.2377,0.2039],d: [0.1541,0.1562,0.1686],q: [0.0261,0.0306,0.0428],az: -157.4,sun: null},
  dusk: {k: 2.381,E: [0.8138,1.0001,1.547],m: [0.9086,0.6362,0.4751],d: [0.8386,0.4262,0.2023],q: [0.2278,0.0909,0.0308],az: 27.2,sun: null},
  alley: {k: 2.381,E: [1.6665,0.8564,0.4598],m: [1.2392,1.1971,1.0769],d: [0.9997,0.8765,0.6037],q: [0.6309,0.5602,0.4049],az: 28.7,sun: [16,-32.7,1.7415,[1.8364,0.8202,0.3179]]},
};
const hdriMine = new Map(); // one's own: id → { name, url, meta }, kept on this device
const hdriOf = (set = state.set) => { const q = set && set.hdri; if (!q) return null; const o = HDRIS[q.k], O = o ? HDRI_M[q.k] && { ...o, ...HDRI_M[q.k] } : hdriMine.get(q.k); return O ? { ...O, id: q.k, rot: +q.rot || 0, ev: +q.ev || 0 } : null; };
// the light of the place, in the shape of envNow
function hdriEnv(set = state.set) { const H = hdriOf(set); if (!H) return null; const sky = H.lux * Math.pow(2, H.ev), S = H.sun; return { name: `HDRI · ${H.name}`, sky, sun: S ? sky * S[2] : 0, K: H.K, sunK: H.K, el: S ? S[0] : undefined, az: S ? S[1] + H.rot : undefined, hd: H }; }
const hdriCol = (env, wb, sun) => { const c = env.hd && (sun ? env.hd.sun && env.hd.sun[3] : env.hd.E); return c ? wb.map((v, i) => v * c[i]) : wb; };
const hdriLean = H => { const a = (H.az + H.rot) * DEG; return { m: H.m, d: H.d, q: H.q, x: Math.sin(a), z: Math.cos(a) }; };
const HDRI_PIC = new Map(); // the last pictures on the card
function hdriPic(H) { let P = HDRI_PIC.get(H.id); if (!P) { P = { tex: null, get: () => new Promise((ok, no) => new THREE.TextureLoader().load(H.url || `env/hdri_${H.id}.jpg${ENV_V}`, t => { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = Math.min(8, gl.R.capabilities.getMaxAnisotropy()); t._keep = true; P.tex = t; ok(); }, undefined, no)) };
    HDRI_PIC.set(H.id, P); for (const [k, q] of HDRI_PIC) if (HDRI_PIC.size > 2 && k !== H.id && !q.busy) { if (q.tex) q.tex.dispose(); HDRI_PIC.delete(k); } } return envNeed(P); }
const hdK = () => { const H = hdriOf(), P = H && gl && hdriPic(H); return H ? H.id + (P ? 1 : 0) : 0; }; // what the ground is drawn from
// how a ray from the eye meets the place: its floor as a level plane, all else a round wall R away. o: the eye against the camera that took it. Its slopes are kept whole over the seam behind
const HDRI_GLSL = `
uniform vec4 domeHd; uniform vec3 domeC; uniform float domeTurn;
vec3 hdAt( sampler2D m, vec3 d ) { d = normalize( d ); vec2 u = vec2( atan( d.x, d.z ) / 6.2831853 + .5 - domeTurn, .5 + asin( clamp( d.y, - 1., 1. ) ) / 3.1415927 ), a = dFdx( u ), b = dFdy( u ); a.x -= floor( a.x + .5 ); b.x -= floor( b.x + .5 );
  vec3 t = textureGrad( m, u, a, b ).rgb; return t / ( ${HDRI_EPS} - max( t.r, max( t.g, t.b ) ) ); }
vec3 hdHit( vec3 o, vec3 d ) { d = normalize( d ); float b = dot( o, d ), t = - b + sqrt( max( 0., b * b - dot( o, o ) + domeHd.y * domeHd.y ) ); if ( d.y < - 1e-4 ) t = min( t, ( - domeHd.z - o.y ) / d.y ); return o + d * t; }`;
function hdriDome(L, P) { const H = L.env.hd, U = DOME_U; U.domeHd.value.set(H ? 1 : 0, H ? Math.max(H.R, 1.25 * Math.hypot(P.x, P.y, P.z)) : 1, H ? H.h : 1, 0); if (!H) return; U.domeC.value.set(P.x, Math.max(0.05, P.y) - H.h, P.z); U.domeTurn.value = ((H.rot / 360) % 1 + 1) % 1; const up = L.sunDir ? L.env.sun * L.sunDir.y : 0; U.domeE.value.set(...L.envCol.map((v, i) => v * L.env.sky + L.sunCol[i] * up)); }
// the floor of the place, from its picture: colour = π · brightness / the light that fell on it. Where a lamp or a patch of sun there made it brighter than white would be, the rest is shown as it is; its shine is in the picture already
function hdriLand(m, H, T) { const s = H.sun, up = s ? s[2] * Math.sin(s[0] * DEG) : 0, a = { value: new THREE.Vector3(...[0, 1, 2].map(i => H.k / Math.max(0.02, H.E[i] + (s ? up * s[3][i] : 0)))) }, far = { value: H.G }; m.map = T; m.roughness = 0.9;
  m.onBeforeCompile = sh => { skyShade(sh, m); Object.assign(sh.uniforms, DOME_U, { hdAlb: a, hdFar: far }); sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'uniform vec3 hdAlb, domeE; uniform float hdFar;' + HDRI_GLSL + '\nvoid main() {').replace('#include <map_fragment>',
    '{ vec3 hp = ( vec4( - vViewPosition, 0. ) * viewMatrix ).xyz + cameraPosition; hp.x = - hp.x; if ( length( hp.xz ) > hdFar ) discard; vec3 ha = max( hdAt( map, vec3( hp.x, - domeHd.z, hp.z ) ) * hdAlb, 0. ); diffuseColor.rgb = min( ha, .9 ); hdOver = ( ha - diffuseColor.rgb ) * domeE / PI; }').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += hdOver;').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.specularColor = vec3( 0. ); material.specularF90 = 0.;').replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\ntotalEmissiveRadiance *= footK;').replace('uniform float hdFar;', 'uniform float hdFar; vec3 hdOver = vec3( 0. );'); }; }

/* ---------- reading an .hdr file (Radiance RGBE) and measuring it ---------- */
function hdrRead(buf) { const B = new Uint8Array(buf); let p = 0; const line = () => { let s = ''; while (p < B.length && B[p] !== 10) s += String.fromCharCode(B[p++]); p++; return s.replace(/\r$/, ''); };
  if (!/^#\?/.test(line())) throw new Error('not hdr'); let q, ok = true; while ((q = line()) !== '' && p < B.length) if (/^FORMAT=/.test(q)) ok = /32-bit_rle_rgbe/.test(q); const D = /^-Y (\d+) \+X (\d+)$/.exec(line()); if (!ok || !D) throw new Error('hdr layout'); const h = +D[1], w = +D[2]; if (!(w > 15 && h > 7 && w * h <= 16384 * 8192)) throw new Error('hdr size');
  const n = Math.max(1, Math.ceil(w / 4096)), W = Math.floor(w / n), H = Math.floor(h / n), out = new Float32Array(W * H * 3), row = new Uint8Array(w * 4), pow = new Float32Array(256); for (let i = 1; i < 256; i++) pow[i] = Math.pow(2, i - 136) / (n * n); // a wider picture is made smaller as it is read
  for (let y = 0; y < h; y++) { if (p + 4 > B.length) throw new Error('hdr short');
    if (w < 32768 && B[p] === 2 && B[p + 1] === 2 && (B[p + 2] << 8 | B[p + 3]) === w) { p += 4; for (let c = 0; c < 4; c++) for (let x = 0; x < w;) { let k = B[p++]; if (k > 128) { k -= 128; const v = B[p++]; if (x + k > w) throw new Error('hdr run'); while (k--) row[x++ * 4 + c] = v; } else { if (!k || x + k > w || p + k > B.length) throw new Error('hdr run'); while (k--) row[x++ * 4 + c] = B[p++]; } } }
    else { if (p + w * 4 > B.length) throw new Error('hdr short'); row.set(B.subarray(p, p + w * 4)); p += w * 4; }
    const Y = Math.floor(y / n); if (Y >= H) continue; for (let x = 0; x < W * n; x++) { const e = pow[row[x * 4 + 3]], o = (Y * W + Math.floor(x / n)) * 3; if (e) { out[o] += row[x * 4] * e; out[o + 1] += row[x * 4 + 1] * e; out[o + 2] += row[x * 4 + 2] * e; } } }
  return { w: W, h: H, px: out }; }
// { canvas, meta }: the picture folded into eight bits, and the light measured from its full range
function hdriCook({ w, h, px }) { const Y = i => 0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2], dirs = (x, y) => { const e = (0.5 - (y + 0.5) / h) * Math.PI, a = ((x + 0.5) / w - 0.5) * 2 * Math.PI, c = Math.cos(e); return [Math.sin(a) * c, Math.sin(e), Math.cos(a) * c]; }, dO = y => Math.cos((0.5 - (y + 0.5) / h) * Math.PI) * (Math.PI / h) * (2 * Math.PI / w);
  // the light of one half or the whole of it: on level ground, and on upright faces by way of its first round of directions
  const light = down => { const up = [0, 0, 0], side = [0, 0, 0], X = [0, 0, 0], Z = [0, 0, 0], X2 = [0, 0, 0], Z2 = [0, 0, 0]; for (let y = 0; y < (down ? h : h / 2); y++) { const e = (0.5 - (y + 0.5) / h) * Math.PI, c = Math.cos(e), s = Math.max(0, Math.sin(e)), o = dO(y), S = [0, 0, 0], a = [0, 0, 0], b = [0, 0, 0], a2 = [0, 0, 0], b2 = [0, 0, 0]; for (let x = 0; x < w; x++) { const i = (y * w + x) * 3, t = ((x + 0.5) / w - 0.5) * 2 * Math.PI, ct = Math.cos(t), st = Math.sin(t); for (let k = 0; k < 3; k++) { const v = px[i + k]; S[k] += v; a[k] += v * st; b[k] += v * ct; a2[k] += v * 2 * st * ct; b2[k] += v * (ct * ct - st * st); } }
      for (let k = 0; k < 3; k++) { up[k] += S[k] * s * o; side[k] += S[k] * c / Math.PI * o; X[k] += a[k] * c * o / 2; Z[k] += b[k] * c * o / 2; X2[k] += a2[k] * c * o * 2 / 3 / Math.PI; Z2[k] += b2[k] * c * o * 2 / 3 / Math.PI; } } return { up, side, X, Z, X2, Z2 }; }; // a face turned to t0 gets ∫ L cos e · max(0, cos(t − t0)): its mean is 1/π, its first round 1/2, its second 2/3π
  /* the sun: the brightest spot of the sky, if what comes from within 1.6° of it is at least three tenths of all the rest */
  let sun = null, best = 0, bx = 0, by = 0; const st = Math.max(1, Math.round(w / 1024)); for (let y = 0; y + st <= h * 0.49; y += st) for (let x = 0; x + st <= w; x += st) { let v = 0; for (let j = 0; j < st; j++) for (let i = 0; i < st; i++) v += Y(((y + j) * w + x + i) * 3); if (v > best) { best = v; bx = x + st / 2 - 0.5; by = y + st / 2 - 0.5; } }
  const s0 = dirs(bx, by), R = 1.6 * Math.PI / 180, near = f => { const dy = Math.ceil(R * 1.7 / Math.PI * h); for (let y = Math.max(0, Math.floor(by - dy)); y <= Math.min(h - 1, by + dy); y++) for (let x = 0; x < w; x++) { const d = dirs(x, y), a = Math.acos(Math.min(1, d[0] * s0[0] + d[1] * s0[1] + d[2] * s0[2])); if (a < R * 1.6) f((y * w + x) * 3, a, dO(y), d); } };
  const ring = [[], [], []]; near((i, a) => { if (a > R) for (let k = 0; k < 3; k++) ring[k].push(px[i + k]); }); const mid = ring.map(v => v.sort((a, b) => a - b)[v.length >> 1] || 0), F = [0, 0, 0], D = [0, 0, 0]; near((i, a, o, d) => { if (a <= R) { const l = Y(i) * o; for (let k = 0; k < 3; k++) { F[k] += Math.max(0, px[i + k] - mid[k]) * o; D[k] += d[k] * l; } } });
  const lum = c => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2], all = light(false), rest = lum(all.up) - lum(F) * Math.max(0, s0[1]);
  if (s0[1] > 0.02 && lum(F) > 0.3 * rest) { const L = Math.hypot(...D), el = Math.asin(D[1] / L) / Math.PI * 180, az = Math.atan2(D[0], D[2]) / Math.PI * 180; near((i, a) => { if (a <= R * 1.15) for (let k = 0; k < 3; k++) px[i + k] = Math.min(px[i + k], mid[k]); }); sun = { el, az, F }; }
  const Q = light(!sun), E0 = Math.max(1e-9, lum(Q.up)), E = Q.up.map(v => v / E0), m = Q.side.map((v, i) => v / Math.max(1e-9, Q.up[i]) - 0.1), lx = lum(Q.X), lz = lum(Q.Z), ln = Math.hypot(lx, lz) || 1, d = [0, 1, 2].map(i => (Q.X[i] * lx + Q.Z[i] * lz) / ln / Math.max(1e-9, Q.up[i])), s2 = 2 * lx * lz / ln / ln, c2 = (lz * lz - lx * lx) / ln / ln, q = [0, 1, 2].map(i => (Q.X2[i] * s2 + Q.Z2[i] * c2) / Math.max(1e-9, Q.up[i]));
  const f = v => +v.toFixed(4), meta = { k: f(1 / HDRI_REF), E: E.map(f), m: m.map(f), d: d.map(f), q: q.map(f), az: +(Math.atan2(lx, lz) / Math.PI * 180).toFixed(1), sun: sun ? [+sun.el.toFixed(1), +sun.az.toFixed(1), f(lum(sun.F) / E0), sun.F.map(v => f(v / lum(sun.F)))] : null };
  const c = document.createElement('canvas'); c.width = w; c.height = h; const cx = c.getContext('2d'), I = cx.createImageData(w, h), O = I.data, g = HDRI_REF * Math.PI / E0, lut = new Uint8ClampedArray(4097); for (let i = 0; i < 4097; i++) { const v = i / 4096; lut[i] = Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); }
  for (let i = 0, j = 0; j < O.length; i += 3, j += 4) { const M = Math.max(px[i], px[i + 1], px[i + 2]) * g, t = M > 99 ? 99 / M : 1, z = g * t * HDRI_EPS / (1 + M * t) * 4096; O[j] = lut[px[i] * z | 0]; O[j + 1] = lut[px[i + 1] * z | 0]; O[j + 2] = lut[px[i + 2] * z | 0]; O[j + 3] = 255; } cx.putImageData(I, 0, 0); return { canvas: c, meta }; }

/* ---------- one's own files, kept on this device ---------- */
const hdriDB = () => new Promise((ok, no) => { const r = indexedDB.open('previo-hdri', 1); r.onupgradeneeded = () => r.result.createObjectStore('hdri', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const hdriTx = (db, mode, f) => new Promise((ok, no) => { const t = db.transaction('hdri', mode), q = f(t.objectStore('hdri')); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error); });
const hdriPut = r => hdriMine.set(r.id, { name: r.name, ko: `${r.name}(실제 장소 사진)`, en: 'at a real location', K: 5600, lux: r.lux || 500, h: 1.6, R: 14, G: 4, ...r.meta, url: URL.createObjectURL(r.pic) });
async function hdriMineLoad() { if (!window.indexedDB) return; const db = await hdriDB(); try { (await hdriTx(db, 'readonly', s => s.getAll()) || []).forEach(hdriPut); } finally { db.close(); } }
async function hdriAdd(file) { const { canvas, meta } = hdriCook(hdrRead(await file.arrayBuffer())), pic = await new Promise(ok => canvas.toBlob(ok, 'image/jpeg', 0.88)), id = 'own' + Date.now().toString(36), r = { id, name: file.name.replace(/\.hdr$/i, '').replace(/[<>&"]/g, '').slice(0, 40) || 'HDR', pic, meta, lux: meta.sun ? 8000 : 500 };
  hdriPut(r); try { const db = await hdriDB(); try { await hdriTx(db, 'readwrite', s => s.put(r)); } finally { db.close(); } } catch (e) { console.warn('hdri', e); } return id; }
async function hdriDrop(id) { const o = hdriMine.get(id); if (!o) return; hdriMine.delete(id); URL.revokeObjectURL(o.url); const db = await hdriDB(); try { await hdriTx(db, 'readwrite', s => s.delete(id)); } finally { db.close(); } }
