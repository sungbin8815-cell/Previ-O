// The 3D picture (three.js): set, people, lamps, sky, trees, models made in Blender, and the shot as the camera sees it.
// Only functions and plain values: nothing runs while this file loads (what runs is in main.js).

/* ---------- WebGL renderer (three.js): the 3D set and the monitor drawn with real depth, physically scaled lights and shadow maps ---------- */
// Units match the canvas renderer: spot / point intensity in candela, ambient and sky in lux, inverse-square falloff,
// HDR render then the same exposure (N²/t = L·S/K) and tone curve in a post pass, which also applies the lens distortion and depth of field.
let gl = null,
  glTry = 0,
  glT = 0;
// a phone may take the graphics away while the app is in the background: the last picture stays, a new engine is made, and everything is drawn again
function glBack() {
  clearTimeout(glT);
  glT = setTimeout(
    () => {
      if (gl || document.hidden) return;
      gl = initGL();
      if (!gl) {
        if (glTry++ < 6) glBack();
        return;
      }
      MIRROR.length = 0;
      wsz = null;
      vsz = null;
      renderAll();
    },
    250 << Math.min(glTry, 4),
  );
}
function initGL() {
  if (!window.THREE) return null;
  const rev = +THREE.REVISION; // r152+ manages colour spaces itself: keep r128's behaviour (values are already linear)
  if (THREE.ColorManagement && 'enabled' in THREE.ColorManagement) THREE.ColorManagement.enabled = false;
  skyInstall();
  try {
    const canvas = document.createElement('canvas'),
      R = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    canvas.addEventListener('webglcontextlost', e => {
      e.preventDefault();
      if (gl && gl.canvas === canvas) {
        gl = null;
        glTry = 0;
        glBack();
      }
    });
    // HDR render target: half float where the GPU can draw into it, otherwise plain 8-bit (some older Android and iOS GPUs) rather than a black frame
    const hdr = R.capabilities.isWebGL2
      ? R.extensions.has('EXT_color_buffer_float') || R.extensions.has('EXT_color_buffer_half_float')
      : !!R.extensions.get('EXT_color_buffer_half_float');
    rtType = hdr ? THREE.HalfFloatType : THREE.UnsignedByteType;
    if (rev < 155) R.physicallyCorrectLights = true; // physical light units are the default from r155
    if ('outputColorSpace' in R) R.outputColorSpace = THREE.LinearSRGBColorSpace;
    else R.outputEncoding = THREE.LinearEncoding;
    R.toneMapping = THREE.NoToneMapping;
    R.setPixelRatio(1);
    R.shadowMap.enabled = true;
    R.shadowMap.type = THREE.PCFShadowMap;
    R.shadowMap.autoUpdate = false;
    R.debug.checkShaderErrors = false;
    /* the check reads logs that are not there while the device takes the graphics away */ if (R.capabilities.isWebGL2)
      shadowTilt();
    lampShade(); // see glShadow
    const scene = new THREE.Scene(),
      root = new THREE.Group();
    root.scale.x = -1;
    scene.add(root); // the app's axes are left-handed; mirroring x lets three's camera see them unflipped
    const parts = {};
    ['stat', 'fix', 'figs', 'cam', 'heat', 'env', 'ghost', 'grid'].forEach(k => {
      parts[k] = new THREE.Group();
      root.add(parts[k]);
    });
    const cam = new THREE.Camera();
    cam.matrixAutoUpdate = false;
    const shared = o => {
      const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0, ...o });
      m.userData.shared = true;
      return m;
    };
    const basic = o => {
      const m = new THREE.MeshBasicMaterial({ vertexColors: true, ...o });
      m.userData.shared = true;
      return m;
    };
    const solid = (rgb, o = {}) => {
      const m = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0, ...o });
      m.color.setRGB(...rgb);
      m.userData.shared = true;
      return m;
    };
    const mats = {
      std: shared(),
      std2: shared({ side: THREE.DoubleSide }),
      metal: shared({ roughness: 0.32, metalness: 0.5 }),
      metal2: shared({ roughness: 0.32, metalness: 0.5, side: THREE.DoubleSide }),
      gloss: shared({ roughness: 0.28 }),
      gloss2: shared({ roughness: 0.28, side: THREE.DoubleSide }),
      alpha2: shared({ side: THREE.DoubleSide, transparent: true, depthWrite: false }), // each face brings its own opacity
      // clear glass: nothing of its own colour, only what it mirrors, laid over what stands behind it (a pane passes about 92%)
      glass: Object.assign(
        shared({
          vertexColors: false,
          side: THREE.DoubleSide,
          forceSinglePass: true /* flat panes: one side of each is seen */,
          transparent: true,
          opacity: 0.08,
          depthWrite: false,
          roughness: 0.06,
          blending: THREE.CustomBlending,
          blendSrc: THREE.OneFactor,
          blendDst: THREE.OneMinusSrcAlphaFactor,
        }),
        { color: new THREE.Color(0, 0, 0) },
      ),
      emit: basic(),
      emit2: basic({ side: THREE.DoubleSide }),
      emitA: basic({ side: THREE.DoubleSide, transparent: true, opacity: 0.85, depthWrite: false }),
      heat: basic({ transparent: true, opacity: 0.82, depthWrite: false }),
      paper: basic({ side: THREE.DoubleSide }),
      grid: Object.assign(
        new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
        { userData: { shared: true } },
      ),
      hid: basic({ vertexColors: false, colorWrite: false, depthWrite: false, side: THREE.DoubleSide }),
      cut: basic({ vertexColors: false }), // hid: unseen, yet it stands in the light's way · cut: a wall cut open for the 3D view, like a section on a plan
      ghostBad: basic({
        vertexColors: false,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
      shirtA: solid(ALB.A, { roughness: 0.85 }),
      shirtB: solid([0.36, 0.12, 0.09], { roughness: 0.85 }),
      pants: solid([0.07, 0.075, 0.09], { roughness: 0.9 }),
      skin: solid(ALB.skin, { roughness: 0.6 }),
      shoe: solid([0.03, 0.03, 0.03], { roughness: 0.5 }),
      hair: solid([0.03, 0.022, 0.018], { roughness: 0.55 }),
      eye: solid([0.01, 0.01, 0.012], { roughness: 0.2 }),
    };
    const geo = {
      torus: new THREE.TorusGeometry(1, 0.15, 8, 28),
      sph: new THREE.SphereGeometry(1, 28, 18),
      cyl: new THREE.CylinderGeometry(1, 1, 1, 18, 1, true),
      box: new THREE.BoxGeometry(1, 1, 1),
    };
    Object.values(geo).forEach(g => (g.userData.shared = true));
    const tex = o => {
      const c = document.createElement('canvas');
      c.width = c.height = o.n;
      o.draw(c.getContext('2d'), o.n);
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      if ('colorSpace' in t) t.colorSpace = o.lin ? THREE.NoColorSpace : THREE.SRGBColorSpace;
      else t.encoding = o.lin ? THREE.LinearEncoding : THREE.sRGBEncoding;
      t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy());
      return t;
    };
    // 1 m of plain ground for as long as its picture is not here, and a soft glow for light sources
    const ground = tex({
      n: 256,
      draw(x, n) {
        x.fillStyle = 'rgb(122,122,118)';
        x.fillRect(0, 0, n, n);
        const r = hashRnd('ground');
        for (let i = 0; i < 2600; i++) {
          const g = 100 + r() * 50;
          x.fillStyle = `rgba(${g},${g},${g - 4},.35)`;
          x.fillRect(r() * n, r() * n, 1 + r() * 2, 1 + r() * 2);
        }
      },
    });
    const glow = tex({
      n: 128,
      lin: true,
      draw(x, n) {
        const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.2, 'rgba(255,255,255,.45)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g;
        x.fillRect(0, 0, n, n);
      },
    });
    // environment lights live for the whole session so the light count (and the compiled shaders) stay stable
    const hemi = new THREE.HemisphereLight(0, 0, 1),
      work = new THREE.HemisphereLight(0xffffff, 0x888888, 0),
      amb = new THREE.AmbientLight(0, 1),
      sun = new THREE.DirectionalLight(0, 0);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 90 });
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.03;
    // a second, finer map of the sun's shadows round the people (lampShade): it gives no light of its own
    const sunN = new THREE.DirectionalLight(0, 0);
    sunN.castShadow = true;
    {
      const n = QUAL.hi ? 2048 : 1024;
      sunN.shadow.mapSize.set(n, n);
    }
    Object.assign(sunN.shadow.camera, { near: 1, far: 90 });
    sunN.shadow.bias = -0.00012;
    sunN.shadow.normalBias = 0.006;
    parts.env.add(hemi, work, amb, sun, sun.target, sunN, sunN.target);
    // sky dome: brighter at the horizon, deeper overhead; scaled to the environment's sky luminance at render time
    const sg = new THREE.SphereGeometry(250, 32, 16),
      sp = sg.attributes.position,
      scol = [];
    for (let i = 0; i < sp.count; i++) {
      const h = sp.getY(i) / 250,
        t = Math.max(0, h),
        z = [0.2, 0.38, 1.05],
        hz = [1.12, 1.0, 0.86],
        gr = [0.35, 0.34, 0.32];
      const c = h < 0 ? gr : hz.map((v, j) => v + (z[j] - v) * Math.pow(t, 0.6));
      scol.push(...c);
    }
    sg.setAttribute('color', new THREE.Float32BufferAttribute(scol, 3));
    const skyM = domeMat(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, depthWrite: false }));
    skyM.userData.shared = true;
    const sky = new THREE.Mesh(sg, skyM);
    sky.frustumCulled = false;
    sky.renderOrder = -1;
    parts.env.add(sky);
    const post = new THREE.ShaderMaterial({
      vertexShader: POST_VS,
      fragmentShader: POST_FS,
      depthTest: false,
      depthWrite: false,
      uniforms: Object.fromEntries(
        [
          'tCol',
          'tDep',
          'tTile',
          'tSoft',
          'tOwn',
          'tFore',
          'renTan',
          'area',
          'size',
          'res',
          'grid',
          'v',
          'tD',
          'k',
          'rc',
          'distort',
          'expo',
          'fc',
          'nearZ',
          'farZ',
          'blur',
          'fmm',
          'Nst',
          'smm',
          'pxmm',
          'maxR',
          'vig',
          'circR',
          'sq',
          'circOn',
          'looks',
          'tBloom',
          'film',
          'noise',
          ...Object.keys(GRADE0),
        ].map(k => [
          k,
          {
            value: Array.isArray(GRADE0[k])
              ? new THREE[GRADE0[k].length > 3 ? 'Vector4' : 'Vector3']()
              : ['renTan', 'area', 'size', 'res', 'grid'].includes(k)
                ? new THREE.Vector2()
                : k[0] === 't' && k !== 'tD'
                  ? null
                  : 0,
          },
        ]),
      ),
    });
    const dof =
      hdr && R.capabilities.isWebGL2
        ? [0, 1, 2, 3, 4, 5].map(
            PASS =>
              new THREE.ShaderMaterial({
                vertexShader: POST_VS,
                fragmentShader: DOF_FS,
                defines: { PASS },
                depthTest: false,
                depthWrite: false,
                uniforms: post.uniforms,
              }),
          )
        : null; // the blur of the lens, step by step (needs pictures brighter than white)
    const film =
      dof &&
      Object.fromEntries(
        [
          ['live', 12, 2],
          ['still', 40, 3],
        ].map(([k, TAPS, WIDE]) => [
          k,
          [0, 1, 2].map(
            STEP =>
              new THREE.ShaderMaterial({
                vertexShader: POST_VS,
                fragmentShader: FILM_FS,
                defines: { STEP, TAPS, WIDE },
                depthTest: false,
                depthWrite: false,
                uniforms: { ...post.uniforms, tNook: { value: null }, nook: { value: new THREE.Vector2(1, 1) } },
              }),
          ),
        ]),
      );
    const postScene = new THREE.Scene(),
      quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post);
    quad.frustumCulled = false;
    postScene.add(quad);
    postScene.userData.quad = quad;
    return {
      R,
      canvas,
      scene,
      root,
      parts,
      cam,
      mats,
      geo,
      charMats: {},
      taper: {},
      ground,
      glow,
      hemi,
      work,
      amb,
      sun,
      sunN,
      sky,
      post,
      dof,
      film,
      postScene,
      postCam: new THREE.Camera(),
      keys: {},
      rts: {},
      walls: [],
      ceiling: null,
      lights: [],
      glows: [],
      glowMats: [],
      cw: 0,
      ch: 0,
    };
  } catch (e) {
    console.warn('WebGL unavailable, using the canvas renderer', e);
    return null;
  }
}
// a picture of one white dot: a plain thing that carries it is drawn by the shader of its patterned neighbours. One shader less is one wait less before the first picture
let dotPic = null;
const plainPic = () => {
  if (!dotPic) {
    dotPic = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
    dotPic.needsUpdate = dotPic._keep = true;
  }
  return dotPic;
};
function clearGroup(g) {
  while (g.children.length) {
    const c = g.children.pop();
    c.parent = null;
    c.traverse(o => {
      if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
      if (o.material)
        [].concat(o.material).forEach(m => {
          if (m.userData.shared) return;
          if (m.map && !m.map._keep) m.map.dispose();
          m.dispose();
        });
      if (o.isLight && typeof o.dispose === 'function') o.dispose();
    });
  }
}
// the face lists from the model builders → a few merged meshes, one per material kind, wound to match each face's normal
/* ---- the shapes built above as solids, for the 3-D picture only: boxes with a small rounded edge, round tubes, turned parts and balls without facets, wood and
   cloth with their grain (m.tex). mBox, mCyl, mRod and mSphere leave the shape on every face they push (fc.s); the 2-D views, the catalogue and the lighting
   maths go on using the flat faces. A solid comes back as faces with a normal and a texture spot per corner (vn, tc), so glMeshes draws both kinds alike. ---- */
const axLen = a => Math.hypot(a.x, a.y, a.z);
function solidFaces(s) {
  return s.box ? solidBox(s) : s.cyl ? solidCyl(s) : solidBall(s);
}
function solidBox({ F, box: [x0, y0, z0, x1, y1, z1], m }) {
  const lo = [x0, y0, z0],
    hi = [x1, y1, z1],
    K = [F.r, F.u, F.f].map(axLen),
    len = K.map((k, i) => (hi[i] - lo[i]) * k),
    mn = Math.min(...len);
  const r = m.rnd ? Math.min(m.rnd, mn * 0.48) : Math.min(0.01, mn * 0.18);
  if (r < 6e-4) return null; // a sheet: its flat faces do
  const nA = [F.r, F.u, F.f].map((a, i) => ({ x: a.x / K[i], y: a.y / K[i], z: a.z / K[i] })),
    long = len[0] >= len[1] && len[0] >= len[2] ? 0 : len[1] >= len[2] ? 1 : 2,
    off = (x0 * 7.3 + y0 * 3.1 + z0 * 5.7) % 1;
  // a point of the box in metres along its own axes → where it is, and its spot on the grain (which runs the long way)
  const at = q => fp3(F, lo[0] + q[0] / K[0], lo[1] + q[1] / K[1], lo[2] + q[2] / K[2]),
    uv = (q, a) => {
      const o = [0, 1, 2].filter(i => i !== a),
        u = o.includes(long) ? long : o[0],
        v = o[0] === u ? o[1] : o[0];
      return [q[u] + off, q[v] + off];
    };
  const out = [],
    side = (a, up) => (a === 2 && ((up && m.front) || (!up && m.back))) || m;
  if (m.rnd) {
    // cushions, tyres, car bodies: a wide soft edge in several steps
    const n = m.rnd > 0.03 ? 4 : 3,
      line = L => {
        const v = [];
        for (let i = 0; i <= n; i++) v.push([r - r * Math.tan((Math.PI / 4) * (1 - i / n)), r]);
        for (let i = 0; i <= n; i++) v.push([L - r + r * Math.tan(((Math.PI / 4) * i) / n), L - r]);
        return v;
      };
    for (let a = 0; a < 3; a++)
      for (const up of [0, 1]) {
        const [b, c] = [0, 1, 2].filter(i => i !== a),
          Lb = line(len[b]),
          Lc = line(len[c]);
        const G = Lb.map(([pb, qb]) =>
          Lc.map(([pc, qc]) => {
            const d = [0, 0, 0];
            d[a] = up ? r : -r;
            d[b] = pb - qb;
            d[c] = pc - qc;
            const k = r / Math.hypot(...d),
              q = [0, 0, 0];
            q[a] = (up ? len[a] - r : r) + d[a] * k;
            q[b] = qb + d[b] * k;
            q[c] = qc + d[c] * k;
            const N = d.map(v => (v * k) / r);
            return {
              p: at(q),
              n: {
                x: nA[0].x * N[0] + nA[1].x * N[1] + nA[2].x * N[2],
                y: nA[0].y * N[0] + nA[1].y * N[1] + nA[2].y * N[2],
                z: nA[0].z * N[0] + nA[1].z * N[1] + nA[2].z * N[2],
              },
              t: uv(q, a),
            };
          }),
        );
        for (let i = 0; i < Lb.length - 1; i++)
          for (let j = 0; j < Lc.length - 1; j++) {
            const Q = [G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1]];
            out.push({ p: Q.map(v => v.p), vn: Q.map(v => v.n), tc: Q.map(v => v.t), n: Q[0].n, m: side(a, up) });
          }
      }
    return out;
  }
  const put = (Q, mm) =>
    out.push({
      p: Q.map(v => at(v[0])),
      vn: Q.map(v => (v[2] ? nA[v[1]] : mul3(nA[v[1]], -1))),
      tc: Q.map(v => uv(v[0], Q[0][1])),
      n: Q[0][2] ? nA[Q[0][1]] : mul3(nA[Q[0][1]], -1),
      m: mm,
    });
  const pt = (c, a) => [[0, 1, 2].map(i => (i === a ? (c[i] ? len[i] : 0) : c[i] ? len[i] - r : r)), a, c[a]]; // the corner c as the face across axis a has it
  for (let a = 0; a < 3; a++) {
    const [b, c] = [0, 1, 2].filter(i => i !== a),
      C = (ia, ib, ic) => {
        const k = [0, 0, 0];
        k[a] = ia;
        k[b] = ib;
        k[c] = ic;
        return k;
      };
    for (const up of [0, 1])
      put([pt(C(up, 0, 0), a), pt(C(up, 1, 0), a), pt(C(up, 1, 1), a), pt(C(up, 0, 1), a)], side(a, up));
    for (const i of [0, 1])
      for (const j of [0, 1]) put([pt(C(0, i, j), b), pt(C(1, i, j), b), pt(C(1, i, j), c), pt(C(0, i, j), c)], m);
  } // the four edges that run along a
  for (let k = 0; k < 8; k++) {
    const c = [k & 1, (k >> 1) & 1, k >> 2];
    put([pt(c, 0), pt(c, 1), pt(c, 2)], m);
  }
  return out;
}
function solidCyl({ F, cyl: [A, U, W, c, r0, r1, h], caps, m }) {
  const K = v => axLen(fv3(F, v[0], v[1], v[2])),
    kA = K(A),
    kU = K(U),
    kW = K(W),
    R = Math.max(r0, r1) * Math.max(kU, kW),
    n = clamp(Math.ceil(9 + R * 90), 10, 44),
    H = h * kA,
    out = [];
  const e0 = caps & 1 && r0 > 0 ? Math.min(0.01, r0 * kU * 0.14, H * 0.22) : 0,
    e1 = caps & 2 && r1 > 0 ? Math.min(0.01, r1 * kU * 0.14, H * 0.22) : 0,
    sl = ((r0 - r1) * kU) / H,
    rad = t => r0 + ((r1 - r0) * t) / h;
  const vN = (na, nr, cs, sn) => {
    const a = na / kA,
      x = (nr * cs) / kU,
      y = (nr * sn) / kW;
    return norm(
      fv3(
        F,
        (A[0] * a) / kA + (U[0] * x) / kU + (W[0] * y) / kW,
        (A[1] * a) / kA + (U[1] * x) / kU + (W[1] * y) / kW,
        (A[2] * a) / kA + (U[2] * x) / kU + (W[2] * y) / kW,
      ),
    );
  };
  const ring = (t, r, na, nr) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2,
        cs = Math.cos(a),
        sn = Math.sin(a);
      return {
        p: fp3(
          F,
          c[0] + A[0] * t + (U[0] * cs + W[0] * sn) * r,
          c[1] + A[1] * t + (U[1] * cs + W[1] * sn) * r,
          c[2] + A[2] * t + (U[2] * cs + W[2] * sn) * r,
        ),
        n: vN(na, nr, cs, sn),
        t: [t * kA, a * R],
      };
    });
  const strip = (a, b) => {
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n,
        Q = [a[i], a[j], b[j], b[i]],
        tc = Q.map(v => v.t.slice());
      if (!j) {
        tc[1][1] += Math.PI * 2 * R;
        tc[2][1] += Math.PI * 2 * R;
      }
      out.push({ p: Q.map(v => v.p), vn: Q.map(v => v.n), tc, n: a[i].n, m });
    }
  };
  const cap = (g, mm) =>
    out.push({
      p: g.map(v => v.p),
      vn: g.map(v => v.n),
      tc: g.map((v, i) => [Math.cos((i / n) * Math.PI * 2) * R, Math.sin((i / n) * Math.PI * 2) * R]),
      n: g[0].n,
      m: mm,
    });
  const b0 = ring(e0 / kA, rad(e0 / kA), sl, 1),
    b1 = ring(h - e1 / kA, rad(h - e1 / kA), sl, 1);
  strip(b0, b1);
  if (caps & 1 && r0 > 0) {
    const g = ring(0, r0 - e0 / kU, -1, 0);
    strip(g, b0);
    cap(g, m.cap0 || m);
  }
  if (caps & 2 && r1 > 0) {
    const g = ring(h, r1 - e1 / kU, 1, 0);
    strip(b1, g);
    cap(g, m.cap1 || m);
  }
  return out;
}
function solidBall({ P, R, m }) {
  const nv = clamp(Math.round(7 + R * 18), 8, 18),
    nu = nv * 2,
    out = [],
    at = (i, j) => {
      const a = -Math.PI / 2 + (i / nv) * Math.PI,
        b = (j / nu) * Math.PI * 2,
        n = { x: Math.cos(a) * Math.cos(b), y: Math.sin(a), z: Math.cos(a) * Math.sin(b) };
      return { p: { x: P.x + n.x * R, y: P.y + n.y * R, z: P.z + n.z * R }, n, t: [b * R, a * R] };
    };
  for (let i = 0; i < nv; i++)
    for (let j = 0; j < nu; j++) {
      const Q = [at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j)];
      out.push({
        p: Q.map(v => v.p),
        vn: Q.map(v => v.n),
        tc: Q.map(v => v.t),
        n: norm(Q.reduce((a, v) => ({ x: a.x + v.n.x, y: a.y + v.n.y, z: a.z + v.n.z }), { x: 0, y: 0, z: 0 })),
        m,
      });
    }
  return out;
}
function* solidWalk(faces) {
  const done = new Map();
  for (const fc of faces) {
    if (!fc.s) {
      yield fc;
      continue;
    }
    if (!done.has(fc.s)) {
      const S = solidFaces(fc.s);
      done.set(fc.s, !!S);
      if (S) yield* S;
    }
    if (!done.get(fc.s)) yield fc;
  }
}
// the grain and weave the modelled furniture uses, for the code-made pieces: fetched once, the set is drawn again when they are here
function texMats() {
  if (texMats.on || !gl || !PROPS_ON) return;
  texMats.on = true;
  propTexLoad()
    .then(async T => {
      const [w, f] = await Promise.all([surfLoad(T, 'walnut'), surfLoad(T, 'canvas')]),
        M = (map, nrm, k, o) => {
          const m = new THREE.MeshStandardMaterial({ vertexColors: true, map, normalMap: nrm, metalness: 0, ...o });
          m.color.setScalar(k);
          m.normalScale = new THREE.Vector2(0.6, 0.6);
          m.userData.shared = true;
          return m;
        };
      for (const two of [0, 1]) {
        const o = two ? { side: THREE.DoubleSide } : {},
          t = two ? '2' : '';
        gl.mats['wood' + t] = M(w.d, w.n, 1 / 0.42, { roughness: 0.62, ...o });
        gl.mats['fab' + t] = M(f.d, f.n, 1 / 0.42, { roughness: 0.95, ...o });
      }
      propDirty();
    })
    .catch(() => {
      texMats.on = false;
    });
}
function glMeshes(faces, cast) {
  const B = {};
  for (const fc of solidWalk(faces)) {
    const m = fc.m;
    let key, col;
    if (m.emit) {
      const c = m.col || kelvinRGB(m.emit),
        mx = Math.max(...c),
        d = m.dim || 1;
      col = c.map(x => (x / mx) * d);
      key = m.alpha ? 'emitA' : m.two ? 'emit2' : 'emit';
    } else if (m.css) {
      if (m.css === C.accent) {
        col = [0.02, 0.05, 0.16];
        key = 'std';
      } else {
        col = hexLin(m.css).map(x => x * (m.css === '#E5483A' ? 0.3 : 0.06));
        key = 'emit';
      }
    } else if (m.paper) {
      key = 'paper';
      col = m.rgb;
    } else if (m.alpha) {
      key = m.alpha < 0.3 ? 'glass' : 'alpha2';
      col = key === 'glass' ? m.rgb : [...m.rgb, m.alpha];
    } else {
      col = m.rgb;
      if (m.tex && !gl.mats[m.tex]) texMats();
      const tx = m.tex && fc.tc && gl.mats[m.tex] ? m.tex : '';
      key = (tx || (m.rgb === MAT.metal.rgb ? 'metal' : m.gloss ? 'gloss' : 'std')) + (m.two ? '2' : '');
    }
    const b = B[key] || (B[key] = { p: [], n: [], c: [], t: [] }),
      P = fc.p;
    let nx = 0,
      ny = 0,
      nz = 0;
    for (let i = 0; i < P.length; i++) {
      const a = P[i],
        c = P[(i + 1) % P.length];
      nx += (a.y - c.y) * (a.z + c.z);
      ny += (a.z - c.z) * (a.x + c.x);
      nz += (a.x - c.x) * (a.y + c.y);
    }
    const idx = P.map((_, i) => i);
    if (nx * fc.n.x + ny * fc.n.y + nz * fc.n.z < 0) idx.reverse();
    for (let t = 1; t < idx.length - 1; t++)
      for (const i of [idx[0], idx[t], idx[t + 1]]) {
        const p = P[i],
          n = fc.vn ? fc.vn[i] : fc.n;
        b.p.push(p.x, p.y, p.z);
        b.n.push(n.x, n.y, n.z);
        b.c.push(...col);
        if (fc.tc) b.t.push(fc.tc[i][0], fc.tc[i][1]);
      }
  }
  return Object.entries(B).map(([key, b]) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, key === 'alpha2' ? 4 : 3));
    if (gl.mats[key].map) g.setAttribute('uv', new THREE.Float32BufferAttribute(b.t, 2));
    const mesh = new THREE.Mesh(g, gl.mats[key]);
    mesh.castShadow = cast && !/^(emit|alpha|glass)/.test(key);
    mesh.receiveShadow = !key.startsWith('emit');
    return mesh;
  });
}
// what lies outside a room is lit by the sky; the room's own bounce light (one ambient light for the whole scene) must not reach it,
// or a street seen through a window at night would be as grey as the wall beside it
const OUT_U = { outHi: { value: null }, outLo: { value: null }, outOn: { value: 0 } };
function outMat(m) {
  if (!m || !m.isMeshStandardMaterial || m.userData.out) return;
  m.userData.out = true;
  m.needsUpdate = true;
} // see skyShade
// gobo slides drawn once each: white passes light, black blocks it; the round gate edge comes from the spot's cone
function goboTex(id) {
  gl.gobos = gl.gobos || {};
  if (gl.gobos[id]) return gl.gobos[id];
  const n = 256,
    c = document.createElement('canvas');
  c.width = c.height = n;
  const x = c.getContext('2d'),
    r = hashRnd('gobo' + id);
  x.fillStyle = id === 'none' ? '#fff' : '#000';
  x.fillRect(0, 0, n, n);
  x.fillStyle = '#fff';
  if (id === 'win') {
    const m = 22,
      w = (n - 3 * m) / 2;
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) x.fillRect(m + i * (w + m), m + j * (w + m), w, w);
  }
  if (id === 'blind') for (let y = 8; y < n; y += 24) x.fillRect(0, y, n, 13);
  if (id === 'leaf') {
    x.fillRect(0, 0, n, n);
    x.fillStyle = '#000';
    for (let i = 0; i < 70; i++) {
      x.beginPath();
      x.ellipse(r() * n, r() * n, 8 + r() * 22, 4 + r() * 9, r() * Math.PI, 0, Math.PI * 2);
      x.fill();
    }
  }
  if (id === 'break') {
    x.fillRect(0, 0, n, n);
    x.fillStyle = '#000';
    for (let i = 0; i < 26; i++) {
      x.beginPath();
      const cx = r() * n,
        cy = r() * n,
        k = 5 + Math.floor(r() * 4);
      for (let j = 0; j < k; j++) {
        const a = (j / k) * Math.PI * 2,
          rr = 12 + r() * 26;
        x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
      }
      x.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  if ('colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace;
  t._keep = true;
  return (gl.gobos[id] = t);
}
// street backdrop: facades tiled 3 m per window bay, low-poly trees; they take light and shadow but cast none into the set
function glBackdrop(g) {
  if (!gl.facade) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    x.fillStyle = '#d8d4cc';
    x.fillRect(0, 0, 64, 64);
    x.fillStyle = '#5d6670';
    x.fillRect(14, 14, 36, 30);
    x.fillStyle = '#b9b4ab';
    x.fillRect(12, 44, 40, 3);
    gl.facade = new THREE.CanvasTexture(c);
    gl.facade.wrapS = gl.facade.wrapT = THREE.RepeatWrapping;
    gl.facade._keep = true;
    if ('colorSpace' in gl.facade) gl.facade.colorSpace = THREE.SRGBColorSpace;
    else gl.facade.encoding = THREE.sRGBEncoding;
  }
  const tints = [
    [1, 0.97, 0.92],
    [0.78, 0.74, 0.7],
    [0.93, 0.86, 0.78],
    [0.62, 0.64, 0.66],
  ].map(t => {
    const m = new THREE.MeshStandardMaterial({ map: gl.facade, roughness: 0.9 });
    m.color.setRGB(...t);
    return m;
  });
  const leaf = [
    [0.1, 0.2, 0.07],
    [0.14, 0.24, 0.08],
    [0.09, 0.17, 0.08],
  ].map(t => {
    const m = new THREE.MeshStandardMaterial({ roughness: 0.95, flatShading: true });
    m.color.setRGB(...t);
    return m;
  });
  const bark = new THREE.MeshStandardMaterial({ roughness: 1 });
  bark.color.setRGB(0.12, 0.09, 0.07);
  const std = (rgb, o = {}) => {
    const m = new THREE.MeshStandardMaterial({ roughness: 0.95, ...o });
    m.color.setRGB(...rgb);
    return m;
  };
  const pineM = [
      [0.07, 0.15, 0.08],
      [0.09, 0.18, 0.09],
      [0.06, 0.13, 0.09],
    ].map(t => std(t, { flatShading: true })),
    hillM = [
      [0.2, 0.29, 0.13],
      [0.17, 0.25, 0.12],
      [0.24, 0.31, 0.15],
    ].map(t => std(t));
  const rockM = [
      [0.3, 0.33, 0.36],
      [0.26, 0.3, 0.3],
      [0.34, 0.35, 0.37],
    ].map(t => std(t, { flatShading: true })),
    snowM = std([0.9, 0.92, 0.95], { flatShading: true });
  const gone = bdGone();
  for (const it of backdropItems(bgOf())) {
    if (gone.has(it)) continue;
    if (it.k === 'pine') {
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.17, it.h * 0.3, 6), bark);
      tr.position.set(it.x, it.h * 0.15, it.z);
      g.add(tr);
      for (let i = 0; i < 3; i++) {
        const c = new THREE.Mesh(new THREE.ConeGeometry(it.h * (0.2 - i * 0.045), it.h * 0.4, 7), pineM[it.tint]);
        c.position.set(it.x, it.h * (0.4 + i * 0.2), it.z);
        c.receiveShadow = true;
        g.add(c);
      }
      continue;
    }
    if (it.k === 'peak') {
      const c = new THREE.Mesh(new THREE.ConeGeometry(it.rad, it.h, 7, 1), rockM[it.tint]);
      c.position.set(it.x, it.h / 2 - 0.5, it.z);
      c.rotation.y = it.x;
      g.add(c);
      if (it.snow) {
        const s = new THREE.Mesh(new THREE.ConeGeometry(it.rad * 0.34, it.h * 0.34, 7, 1), snowM);
        s.position.set(it.x, it.h * 0.83 - 0.3, it.z);
        s.rotation.y = it.x;
        s.scale.set(1.04, 1, 1.04);
        g.add(s);
      }
      continue;
    }
    if (it.k === 'hill') {
      const h = new THREE.Mesh(gl.geo.sph, hillM[it.tint]);
      h.scale.set(it.rad, it.h, it.rad);
      h.position.set(it.x, -0.3, it.z);
      g.add(h);
      continue;
    }
    if (it.k === 'land') {
      const d = new THREE.Mesh(landGeo(), std(it.rgb));
      d.rotation.x = -Math.PI / 2;
      d.position.y = roomInfo() ? -0.05 : -0.002;
      d.receiveShadow = true;
      g.add(d);
      if (gl.gp) gl.gp.visible = gl.gp.userData.on = false;
      continue;
    }
    if (it.k === 'sea') {
      g.add(seaMesh(it.r0));
      continue;
    }
    if (it.k === 'bldg') {
      const geo = new THREE.BoxGeometry(it.w, it.h, it.d),
        uv = geo.attributes.uv;
      // faces: ±x (depth wide), ±y (roof: one flat colour), ±z (width wide); 4 vertices each
      for (let f = 0; f < 6; f++) {
        const wide = f < 2 ? it.d : it.w;
        for (let v = 0; v < 4; v++) {
          const i = f * 4 + v;
          if (f === 2 || f === 3) uv.setXY(i, 0.05, 0.05);
          else
            uv.setXY(i, uv.getX(i) * Math.max(1, Math.round(wide / 3)), uv.getY(i) * Math.max(1, Math.round(it.h / 3)));
        }
      }
      const m = new THREE.Mesh(geo, tints[it.tint]);
      m.position.set(it.x, it.h / 2, it.z);
      m.rotation.y = it.yaw;
      m.receiveShadow = true;
      g.add(m);
    } else {
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, it.h * 0.5, 7), bark);
      tr.position.set(it.x, it.h * 0.25, it.z);
      g.add(tr);
      const cr = new THREE.Mesh(new THREE.IcosahedronGeometry(it.cr, 1), leaf[it.tint]);
      cr.scale.y = 1.25;
      cr.position.set(it.x, it.h * 0.5 + it.cr * 0.9, it.z);
      cr.receiveShadow = true;
      g.add(cr);
    }
  }
}
// the engine's soft-shadow filter, told how the surface itself leans away from the light: each tap of a wide blur is compared with the surface's own depth
// at that tap, so a wall or a paper backdrop lit from the side gets no stripes, and the bias can stay small enough for shadows to touch what throws them.
// A wide blur takes its taps on a disc turned from pixel to pixel: an even penumbra in place of a row of faint copies of the edge. One short loop does both:
// every material's program holds this once for each lamp, and long programs take a phone seconds to make
function shadowTilt() {
  const C = THREE.ShaderChunk,
    k = 'shadowmap_pars_fragment',
    t = C[k],
    i = t.indexOf('float getShadow('),
    a = t.indexOf('vec2 cubeToUV('),
    b = t.indexOf('float getPointShadow(');
  if (i < 0 || a < i || b < a || t.includes('tiltAt')) return;
  const turn =
      'float turn = 6.2831853 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ); vec2 ray = vec2( cos( turn ), sin( turn ) );',
    next = 'ray = mat2( - 0.737368878, 0.675490294, - 0.675490294, - 0.737368878 ) * ray;'; // on by the golden angle from tap to tap
  C[k] =
    t.slice(0, i) +
    `const vec2 TAPS[ 17 ] = vec2[ 17 ]( vec2( - 1.0, - 1.0 ), vec2( 0.0, - 1.0 ), vec2( 1.0, - 1.0 ), vec2( - 0.5, - 0.5 ), vec2( 0.0, - 0.5 ), vec2( 0.5, - 0.5 ), vec2( - 1.0, 0.0 ), vec2( - 0.5, 0.0 ), vec2( 0.0 ), vec2( 0.5, 0.0 ), vec2( 1.0, 0.0 ), vec2( - 0.5, 0.5 ), vec2( 0.0, 0.5 ), vec2( 0.5, 0.5 ), vec2( - 1.0, 1.0 ), vec2( 0.0, 1.0 ), vec2( 1.0, 1.0 ) );
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		shadowCoord.xyz /= shadowCoord.w; bool sunny = abs( shadowCoord.w - 1.0 ) < 1e-4; /* never quite 1 between the corners */ vec3 sdx = dFdx( shadowCoord.xyz ), sdy = dFdy( shadowCoord.xyz ); float sdt = sdx.x * sdy.y - sdx.y * sdy.x, most = sunny ? 0.0017 : 0.09 / ( shadowCoord.w * shadowCoord.w ), lean; // the sun (w = 1): 15 cm at most in all, or faces that run along its rays are lit through the walls they stand at
		vec2 tilt = abs( sdt ) > 1e-16 ? vec2( sdy.y * sdx.z - sdx.y * sdy.z, sdx.x * sdy.z - sdy.x * sdx.z ) / sdt : vec2( 0.0 ), size = shadowRadius / shadowMapSize; shadowCoord.z += shadowBias; lean = min( 0.5 * dot( abs( tilt ), 1.0 / shadowMapSize ), most );
		if ( shadowCoord.x < 0.0 || shadowCoord.x > 1.0 || shadowCoord.y < 0.0 || shadowCoord.y > 1.0 || shadowCoord.z > 1.0 ) return 1.0;
		bool disc = shadowRadius > 1.5; int n = disc ? 20 : 17; float sum = 0.0; ${turn}
		for ( int i = 0; i < n; i ++ ) { vec2 o = ( disc ? ray * sqrt( ( float( i ) + 0.5 ) / 20.0 ) : TAPS[ i ] ) * size; ${next}
			sum += step( shadowCoord.z + ( sunny ? max( min( dot( o, tilt ), 0.0 ) - lean, - most ) : max( min( dot( o, tilt ), 0.0 ), - most ) - lean ), unpackRGBAToDepth( textureLod( shadowMap, shadowCoord.xy + o, 0.0 ) ) ); } // tiltAt: the surface's own depth there
		return sum / float( n ); }
	` +
    t.slice(a, b) +
    `float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec3 way = shadowCoord.xyz, bd3D = normalize( way ), pn = cross( dFdx( way ), dFdy( way ) ), pu = normalize( cross( bd3D, abs( bd3D.y ) > 0.9 ? vec3( 1.0, 0.0, 0.0 ) : vec3( 0.0, 1.0, 0.0 ) ) ), pv = cross( bd3D, pu );
		float texel = 0.5 / shadowMapSize.y, plen = length( way ), pd = dot( pn, way ), sum = 0.0; ${turn}
		for ( int i = 0; i < 16; i ++ ) { vec3 dir = normalize( bd3D + ( pu * ray.x + pv * ray.y ) * sqrt( ( float( i ) + 0.5 ) / 16.0 ) * shadowRadius * 2.0 / shadowMapSize.x ); ${next}
			float dn = dot( pn, dir ), at = abs( dn ) > 1e-12 ? clamp( pd / dn, plen - 0.6, plen ) : plen; sum += step( ( at - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear ) + shadowBias, unpackRGBAToDepth( textureLod( shadowMap, cubeToUV( dir, texel ), 0.0 ) ) ); }
		return sum / 16.0; }
#endif
`;
}
// how lamps and the sun light a surface, written for short programs: those with a shadow one by one, all others in one loop. Nothing is worked out where a lamp does not reach:
// outside its cone, on faces turned away from it, and for a spare (spareLamps).
// The sun has two shadow maps, one for the whole scene and one of a few metres round the people whose points lie a few millimetres apart; where the fine one reaches it counts
function lampShade() {
  const C = THREE.ShaderChunk,
    k = 'lights_fragment_begin',
    t = C[k],
    a = t.indexOf('IncidentLight directLight;'),
    b = t.indexOf('#if ( NUM_RECT_AREA_LIGHTS > 0 )');
  if (a < 0 || b < a || t.includes('sunFine')) return;
  const lit = 'directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0',
    shine =
      'RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );';
  const sun = i =>
    `getShadow( directionalShadowMap[ ${i} ], directionalLightShadows[ ${i} ].shadowMapSize, directionalLightShadows[ ${i} ].shadowBias, directionalLightShadows[ ${i} ].shadowRadius, vDirectionalShadowCoord[ ${i} ] )`;
  const lamps = (N, T, v, shade) => `#if ${N}S > 0
	${T} ${v};
	#if defined( USE_SHADOWMAP ) && ${N}_SHADOWS > 0
	${T}Shadow ${v}Shadow;
	#pragma unroll_loop_start
	for ( int i = 0; i < ${N}_SHADOWS; i ++ ) {
		${v} = ${v}s[ i ];
		if ( ${v}.color != vec3( 0.0 ) ) { get${T}Info( ${v}, geometryPosition, directLight ); if ( ${lit} ) { ${v}Shadow = ${v}Shadows[ i ]; ${shade} ${shine} } }
	}
	#pragma unroll_loop_end
	#endif
	#if ${N}S > ${N}_SHADOWS
	for ( int i = ${N}_SHADOWS; i < ${N}S; i ++ ) { ${v} = ${v}s[ i ]; if ( ${v}.color == vec3( 0.0 ) ) continue; get${T}Info( ${v}, geometryPosition, directLight ); if ( ${lit} ) ${shine} }
	#endif
#endif
`;
  C[k] =
    t.slice(0, a) +
    `IncidentLight directLight;
#ifdef RE_Direct
${lamps('NUM_POINT_LIGHT', 'PointLight', 'pointLight', 'if ( receiveShadow ) directLight.color *= getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar );')}
${lamps(
  'NUM_SPOT_LIGHT',
  'SpotLight',
  'spotLight',
  `
		#if UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS
		vec3 gobo = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w; if ( all( lessThan( abs( gobo * 2.0 - 1.0 ), vec3( 1.0 ) ) ) ) directLight.color *= texture2D( spotLightMap[ i ], gobo.xy ).rgb;
		#endif
		if ( receiveShadow ) directLight.color *= getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] );`,
)}
#if NUM_DIR_LIGHTS > 0
	getDirectionalLightInfo( directionalLights[ 0 ], directLight ); directLight.visible = directLight.color != vec3( 0.0 );
	if ( ${lit} ) {
		#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
		vec3 sunFine = abs( vDirectionalShadowCoord[ 1 ].xyz - 0.5 ); if ( receiveShadow ) directLight.color *= max( sunFine.x, max( sunFine.y, sunFine.z ) ) < 0.485 ? ${sun(1)} : ${sun(0)};
		#endif
		#ifdef SUN_PANE
		directLight.color *= sunThru( geometryPosition, geometryNormal );
		#endif
		${shine} }
#endif
#endif
` +
    t.slice(b);
}
// Every material's shader is made for a fixed number of lamps, and making them all anew stops the picture, for seconds on a slow phone. Spare lamps without light fill the numbers up
// to a few steps, so a lamp added, removed or switched on usually changes nothing: a bulb and three or six spots with a shadow, eight or sixteen of either kind without one
// how many lamp shadows one shader can take: of the pictures it may read and the values handed on to it, the sun and the finish need up to nine
const mapRoom = () => Math.min(gl.R.capabilities.maxTextures, gl.R.capabilities.maxVaryings) - 9;
function spareLamps(g) {
  const { SpotLight: S, PointLight: P } = THREE,
    n = (T, on) => gl.lights.filter(l => l instanceof T && l.castShadow === on).length,
    eight = v => (v > 16 ? v : v > 8 ? 16 : 8);
  const cap = mapRoom() - gl.lights.filter(l => l.map).length,
    s = n(S, true),
    r = n(P, true),
    s2 = Math.max(s, Math.min(s > 3 ? 6 : 3, cap - Math.max(r, 1))),
    r2 = Math.max(r, Math.min(1, cap - s2)); // as many pictures as one shader may read (glBuildFixtures)
  for (const [T, on, want] of [
    [S, true, s2],
    [P, true, r2],
    [S, false, eight(n(S, false))],
    [P, false, eight(n(P, false))],
  ])
    for (let i = n(T, on); i < want; i++) {
      const q = new T(0x000000, 0);
      q.castShadow = on;
      if (on) q.shadow.autoUpdate = false;
      q.position.set(0, 9, 0);
      if (q.target) {
        q.penumbra = 1;
        g.add(q.target);
      }
      g.add(q);
    }
}
// fixtures with their real light: SpotLight / PointLight in candela, soft shadow radius from the source size
function glBuildFixtures(L) {
  const g = gl.parts.fix;
  clearGroup(g);
  gl.lights = [];
  gl.glows = [];
  // a gobo needs the light's shadow map to project through, so gobo spots always cast
  const goboOn = li => FIX(li.l.fx).gobo && (li.l.gobo || 'win') !== 'none';
  // what throws shadows: the strongest lamps, one that shines all round among them if there is any (more when there is room), six maps in all, three on a phone; fewer where many patterns are projected,
  // since one shader reads sixteen pictures at most: the sun's two maps, up to seven of the material and its sky, one for each lamp and one more for its pattern
  const spots = L.lights.filter(li => !li.omni).sort((a, b) => goboOn(b) - goboOn(a) || b.I0 - a.I0),
    bulbs = L.lights.filter(li => li.omni).sort((a, b) => b.I0 - a.I0),
    most = small() ? 3 : clamp(mapRoom() - spots.filter(goboOn).length, 3, 6);
  const round = bulbs
      .slice(0, !QUAL.hi ? (spots.length ? 1 : 2) : clamp(most - spots.length, 1, 3))
      .filter((li, i) => li.I0 > 0 || i < most - spots.length),
    casters = new Set([...round, ...spots.slice(0, most - round.length)].map(li => li.l.id));
  L.lights.forEach(li => {
    if (li.prop) {
    } /* its model stands there already */ else if (typeof gearWith === 'function')
      gearWith(() => fixtureFaces(li), g, false);
    else glMeshes(fixtureFaces(li), false).forEach(m => g.add(m));
    const P = li.P,
      size = li.size,
      near = li.near;
    let lt;
    if (li.omni) {
      lt = new THREE.PointLight(0xffffff, li.I0, 0, 2);
      if (casters.has(li.l.id)) {
        lt.castShadow = true;
        const ms = QUAL.hi ? 512 : 256;
        lt.shadow.mapSize.set(ms, ms);
        lt.shadow.radius = clamp(size * 0.021 * ms, 1, 12);
        lt.shadow.bias = -0.0002;
        lt.shadow.normalBias = 0.015;
        lt.shadow.camera.near = near || Math.max(0.32, size / 2 + 0.12);
        lt.shadow.camera.far = 45;
      }
    } // its own shade, bulb and holder stand nearer than that and are left out
    else {
      lt = new THREE.SpotLight(0xffffff, li.I0, 0, li.fld, clamp(1 - li.a / li.fld, 0, 1), 2);
      lt.target.position.set(P.x + li.D.x, P.y + li.D.y, P.z + li.D.z);
      g.add(lt.target);
      if (casters.has(li.l.id)) {
        lt.castShadow = true;
        const wide = li.fld > 1.1,
          ms = (QUAL.hi ? 1024 : 512) * (wide ? 2 : 1),
          px = (2 * Math.tan(li.fld)) / ms;
        /* one point of the map, 1 m from the lamp */ lt.shadow.mapSize.set(ms, ms);
        /* as soft as the source is large: about 4 cm to each side for every metre of a 90 cm source, whatever the cone and the map */ lt.shadow.radius =
          clamp((size * 0.042 * ms) / (2 * Math.tan(li.fld)), 1, 12);
        lt.shadow.bias = -0.0002 * Math.min(1, (near || 0.15) / 0.15);
        lt.shadow.normalBias = clamp(5 * px, 0.015, 0.035);
        lt.shadow.camera.near = near || 0.15;
        lt.shadow.camera.far = 45;
        if (goboOn(li)) {
          lt.map = goboTex(li.l.gobo || 'win');
          lt.shadow.radius = 1.5;
        }
      }
    }
    lt.position.set(P.x, P.y, P.z);
    g.add(lt);
    gl.lights.push(lt);
    if (li.prop) {
      gl.glows.push(null);
      return;
    }
    const n = gl.glows.length,
      sp = new THREE.Sprite(
        gl.glowMats[n] ||
          (gl.glowMats[n] = Object.assign(
            new THREE.SpriteMaterial({
              map: gl.glow,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
              transparent: true,
            }),
            { userData: { shared: true } },
          )),
      ); // kept: thrown away with the lamps, its shader would be made again each time
    const off = li.omni ? 0 : 0.14,
      sz = clamp(size * 1.6, 0.3, 1.6);
    sp.position.set(P.x + li.D.x * off, P.y + li.D.y * off, P.z + li.D.z * off);
    sp.scale.set(sz, sz, 1);
    sp.userData.k = 0.25 + 0.75 * (li.l.dim ?? 1);
    g.add(sp);
    gl.glows.push(sp);
  });
  spareLamps(g);
  // grip frames: a flag is solid and casts a shadow; silks and nets are see-through cloth that act on the light instead
  L.grips.forEach(gp =>
    typeof gearWith === 'function'
      ? gearWith(() => gripFaces(gp), g, GRIPS[gp.fx].kind === 'flag')
      : glMeshes(gripFaces(gp), GRIPS[gp.fx].kind === 'flag').forEach(m => g.add(m)),
  );
}
// keep the scene in step with the shot; parts rebuild only when what they depend on changes (how bright and how warm a piece shines is written on it, without building it anew)
const noLit = (k, v) => (k === 'lit' || k === 'K' ? undefined : v);
function glSync(s, world) {
  const L = lightCtx(s),
    set = state.set;
  const k1 = JSON.stringify(
    [
      set.room,
      set.props,
      placing && [PLAN.wait, placing.src, (placing.riders || []).length, WALLED[placing.o.type] && placing.o],
      set.bg,
    ],
    noLit,
  );
  if (gl.keys.stat !== k1) {
    gl.keys.stat = k1;
    gl.built = (gl.built || 0) + 1;
    glBuildStatic();
  }
  const k2 = JSON.stringify([
    shotLights(s),
    set.room,
    set.props.map(p => [p.x, p.z, p.y, p.sh]),
    L.lights.map(li => [
      li.D.x.toFixed(3),
      li.D.y.toFixed(3),
      li.D.z.toFixed(3),
      ...(li.prop ? [li.l.id, li.P.x.toFixed(3), li.P.y.toFixed(3), li.P.z.toFixed(3)] : []),
    ]),
    phone.matches,
  ]);
  if (gl.keys.fix !== k2) {
    gl.keys.fix = k2;
    gl.built++;
    glBuildFixtures(L);
  }
  // figures are rebuilt only when who they are or how they stand changes; where they stand and face is set on the group each time
  const k3 = JSON.stringify([
    castKeys().map(k => {
      const v = s[k];
      if (!v) return null;
      const { x, z, y, face, ...rest } = v;
      return rest;
    }),
    state.cast,
  ]);
  if (gl.keys.figs !== k3) {
    gl.keys.figs = k3;
    gl.built++;
    clearGroup(gl.parts.figs);
    subjKeys(s).forEach(k => {
      const g = glCharacter(s, k);
      g.userData.k = k;
      gl.parts.figs.add(g);
    });
  }
  gl.parts.figs.children.forEach(g => {
    const sb = s[g.userData.k];
    if (sb) {
      g.position.set(sb.x, footY(sb), sb.z);
      g.rotation.y = sb.face * DEG;
    }
  });
  if (world) {
    const ev = shotRig(s),
      k4 = JSON.stringify([s.cam, s.f, state.kit, s.rig, s.move, ev.r.id, ev.ok, ev.geo, C.accent]);
    if (gl.keys.cam !== k4) {
      gl.keys.cam = k4;
      clearGroup(gl.parts.cam);
      if (typeof gearBuild === 'function') gearBuild(s, gl.parts.cam);
      else glMeshes(rigFaces(s).concat(camFaces(s)), true).forEach(m => gl.parts.cam.add(m));
      gl.camSh = true;
    }
    if (gl.camSh !== !PACE.rough) {
      gl.camSh = !PACE.rough;
      gl.parts.cam.traverse(m => {
        if (!m.isMesh) return;
        if (m.userData.cs === undefined) m.userData.cs = m.castShadow;
        m.castShadow = gl.camSh && m.userData.cs;
      });
    }
  }
  gl.parts.cam.visible = world;
  // white balance of this shot on every source
  for (const r of gl.set.pcs.values())
    if (r.lit || r.flames) {
      const o = findPiece(r.id);
      if (o) lampTint(o, r, s.wb || 5600);
    }
  L.lights.forEach((li, i) => {
    if (gl.lights[i]) {
      gl.lights[i].color.setRGB(...li.col);
      if (li.prop) gl.lights[i].intensity = li.I0;
    }
    if (gl.glows[i]) gl.glows[i].material.color.setRGB(...li.col.map(c => c * gl.glows[i].userData.k));
  });
  cabSet();
  const ev = L.env,
    map = skyGL(L, 0),
    inn = !map && (!!L.rm || (!!L.ins && !!L.ins.R)),
    sk = inn ? 0 : ev.sky;
  gl.hemi.color.setRGB(...L.envCol.map(c => c * sk));
  const back = L.sunDir ? ev.sun * SKY.ground * L.sunDir.y : 0;
  gl.hemi.groundColor.setRGB(...L.envCol.map((c, i) => c * sk * 0.2 + (inn ? 0 : L.sunCol[i] * back)));
  SKY_U.openOn.value = !map && !inn && L.lean ? 1 : 0;
  SKY_U.openSky.value.set(...L.envCol.map(c => c * ev.sky));
  OUT_U.outOn.value = inn ? 1 : 0;
  for (const [k, v] of [
    ['outHi', 1],
    ['outLo', 0.2],
  ])
    (OUT_U[k].value = OUT_U[k].value || new THREE.Color()).setRGB(
      ...L.envCol.map((c, i) => c * ev.sky * v + (k === 'outLo' ? L.sunCol[i] * back : 0)),
    );
  gl.amb.color.setRGB(...L.indCol.map(c => (inn ? c * L.Eind : 0)));
  gl.mats.paper.color.setRGB(
    ...L.envCol.map((c, i) => (c * ev.sky * 0.5 * 0.4 + (L.refl ? L.refl[i] : 0) * 0.7) / Math.PI),
  ); // paper in a window: the sky through it, and the room's own light on it
  if (gl.litWin) {
    gl.litWin.visible = !L.sunDir && ev.sky > 0 && ev.sky < 60;
    const c = wbf(3200, s.wb || 5600).map(v => v * 14);
    gl.litWin.children.forEach(m => m.material.color.setRGB(...c));
  } // rooms at about 14 cd/m² through the glass
  // the sun's shadow map covers the room or the covered set the person stands in, or 14 m round them outdoors; its edge is as soft as the sun's half degree makes it a few metres on
  if (L.sunDir) {
    const rm = roomInfo(),
      c = L.ins && L.ins.R && L.F,
      t = rm ? v3(0, rm.h / 2, 0) : c ? v3(c.x0 + c.W / 2, 1.5, c.z0 + c.D / 2) : v3(s.A.x, 0, s.A.z),
      R = rm
        ? Math.hypot(rm.side * Math.SQRT1_2 + 0.17, rm.h / 2 + 0.1)
        : c
          ? clamp(Math.hypot(c.W / 2 - SKY.margin, c.D / 2 - SKY.margin, 1.8) + 0.2, 3, 40)
          : 14,
      sc = gl.sun.shadow.camera;
    if (Math.abs(sc.right - R) > 0.01) {
      sc.right = sc.top = R;
      sc.left = sc.bottom = -R;
      sc.updateProjectionMatrix();
      gl.sun.shadow.radius = clamp(0.014 / ((2 * R) / 2048), 1, 3);
    }
    gl.sun.target.position.copy(t);
    gl.sun.position.set(t.x + L.sunDir.x * 40, t.y + L.sunDir.y * 40, t.z + L.sunDir.z * 40);
    gl.sun.color.setRGB(...L.sunCol);
    gl.sun.intensity = ev.sun;
    // the fine map: round the person in focus and whoever is within 4 m of them
    const f = s[afKey(s)] || s.A,
      who = subjKeys(s)
        .map(k => s[k])
        .filter(p => Math.hypot(p.x - f.x, p.z - f.z) < 4),
      m = q => who.reduce((v, p) => v + p[q], 0) / who.length,
      n = v3(m('x'), footY(f) + 0.95, m('z')),
      r = Math.ceil((Math.max(...who.map(p => Math.hypot(p.x - n.x, p.z - n.z))) + 1.7) * 4) / 4,
      nc = gl.sunN.shadow.camera;
    if (Math.abs(nc.right - r) > 0.01) {
      nc.right = nc.top = r;
      nc.left = nc.bottom = -r;
      nc.updateProjectionMatrix();
      gl.sunN.shadow.radius = clamp(0.008 / ((2 * r) / gl.sunN.shadow.mapSize.x), 1, 3);
    }
    gl.sunN.target.position.copy(n);
    gl.sunN.position.set(n.x + L.sunDir.x * 40, n.y + L.sunDir.y * 40, n.z + L.sunDir.z * 40);
  } else gl.sun.intensity = 0;
  gl.sun.shadow.autoUpdate = gl.sunN.shadow.autoUpdate = !!L.sunDir; // while the sun is off its two maps are neither drawn nor read (lampShade), but both lights stay in the count: switching the sun makes no shader anew
  glShadow(world, L);
  return L;
}
function ceilingShown(on) {
  if (!gl.ceiling) return;
  const m = gl.ceiling.material;
  m.colorWrite = on;
  m.depthWrite = on;
}
function glCamera(B, tx, ty, near, far, oy = 0) {
  // oy: how far the picture's middle sits above its centre, as a tangent
  const m = gl.cam.matrix;
  m.makeBasis(v3(-B.r.x, B.r.y, B.r.z), v3(-B.u.x, B.u.y, B.u.z), v3(B.f.x, -B.f.y, -B.f.z)).setPosition(
    -B.P.x,
    B.P.y,
    B.P.z,
  );
  gl.cam.updateMatrixWorld(true);
  gl.cam.projectionMatrix.makePerspective(-tx * near, tx * near, (ty - oy) * near, (-ty - oy) * near, near, far);
  gl.cam.projectionMatrixInverse.copy(gl.cam.projectionMatrix).invert();
}
let rtType = 0;
function glRT(kind, w, h) {
  let rt = gl.rts[kind];
  if (!rt || rt.width !== w || rt.height !== h) {
    if (rt) {
      if (rt.depthTexture) rt.depthTexture.dispose();
      rt.dispose();
    }
    rt = gl.rts[kind] = new THREE.WebGLRenderTarget(w, h, {
      type: rtType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthTexture: new THREE.DepthTexture(w, h),
    });
  }
  return rt;
}
// a picture for a step of the lens's blur: colour alone. Each is kept by its name and made anew when its size changes
function glStep(kind, w, h, smooth, mips) {
  let rt = gl.rts[kind];
  if (!rt || rt.width !== w || rt.height !== h) {
    if (rt) rt.dispose();
    const f = smooth ? THREE.LinearFilter : THREE.NearestFilter;
    rt = gl.rts[kind] = new THREE.WebGLRenderTarget(w, h, {
      type: rtType,
      minFilter: mips ? THREE.LinearMipmapNearestFilter : f,
      magFilter: f,
      generateMipmaps: !!mips,
      depthBuffer: false,
    });
  }
  return rt;
}
// the lens's blur (DOF_FS): each step into a picture of its own, the last onto the canvas
function glBlur(kind, ow, oh, looks) {
  const R = gl.R,
    U = gl.post.uniforms,
    Q = gl.postScene.userData.quad,
    tile = Math.max(4, U.maxR.value / 7),
    gw = Math.ceil(ow / tile),
    gh = Math.ceil(oh / tile),
    T0 = glStep('tile0' + kind, gw, gh),
    T1 = glStep('tile1' + kind, gw, gh),
    soft = glStep('soft' + kind, Math.ceil(ow / 2), Math.ceil(oh / 2), true, true),
    own = glStep('own' + kind, ow, oh, true),
    fore = glStep('fore' + kind, ow, oh, true);
  const step = (i, to) => {
    Q.material = gl.dof[i];
    R.setRenderTarget(to);
    if (!to) R.setViewport(0, 0, ow, oh);
    R.render(gl.postScene, gl.postCam);
  };
  U.res.value.set(ow, oh);
  U.grid.value.set(gw, gh);
  U.looks.value = looks;
  try {
    U.tTile.value = U.tSoft.value = U.tOwn.value = U.tFore.value = null;
    step(0, T0);
    U.tTile.value = T0.texture;
    step(1, T1);
    U.tTile.value = T1.texture;
    step(2, soft);
    U.tSoft.value = soft.texture;
    step(3, own);
    step(4, fore);
    U.tOwn.value = own.texture;
    U.tFore.value = fore.texture;
    step(5, null);
  } finally {
    Q.material = gl.post;
  }
  if (kind === 'still')
    ['soft', 'own', 'fore'].forEach(k => {
      gl.rts[k + kind].dispose();
      delete gl.rts[k + kind];
    });
} // a large picture is made once: its steps are not kept
// the shadow maps are drawn again only when a light, or something that throws a shadow, has changed: turning the view or moving the
// camera changes none (the gear stands in the 3D view only, so there its own place counts too)
function glShadow(world, L) {
  const d = L.sunDir,
    k = [
      gl.built,
      world && PLAN.on,
      world && !PACE.rough ? gl.keys.cam : '',
      d ? [d.x, d.y, d.z].join() : '',
      gl.parts.figs.children.map(g => [g.position.x, g.position.y, g.position.z, g.rotation.y].join()).join(';'),
      d ? [...gl.sunN.target.position.toArray(), gl.sunN.shadow.camera.right].join() : '',
    ].join('|');
  if (gl.shK !== k) {
    gl.shK = k;
    gl.R.shadowMap.needsUpdate = true;
  }
}
// render into an HDR target, then expose / tone / distort into the shared canvas; the caller copies the bottom-left ow×oh region
// New materials, or another number of lamps: all the shader programs this picture needs are asked for at once, so that the device can make them side by side.
// Drawing by itself asks for one, waits until it is made, and only then asks for the next.
let askedFor = '';
// what nearly every ready-made set has: wood and cloth, painted and bare metal (propMat), papered and tiled walls, window panes. Behind the start screens they are asked for too, and the first place chosen opens sooner
function commonStuff() {
  if (!gl.common) {
    const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1),
      g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3));
    gl.common = [
      new THREE.MeshStandardMaterial({ map: t, normalMap: t, vertexColors: true }),
      new THREE.MeshStandardMaterial({ map: t, normalMap: t }),
      ...[
        { map: t, normalMap: t },
        { roughnessMap: t },
        { roughnessMap: t, normalMap: t },
        { map: t, normalMap: t, roughnessMap: t },
        { map: t, normalMap: t, side: THREE.DoubleSide },
        { roughnessMap: t, side: THREE.DoubleSide },
        { map: t, normalMap: t, roughnessMap: t, side: THREE.DoubleSide },
        { normalMap: t, roughnessMap: t, side: THREE.DoubleSide },
        { side: THREE.DoubleSide },
      ].map(o => {
        const m = new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
        m.defines.BAKED = '';
        return m;
      }),
      gl.mats.glass,
    ].map(m => new THREE.Mesh(g, m));
  }
  return gl.common.filter(o => o.material !== gl.mats.glass || o.material.envMap);
} // glass once there is a sky for it to mirror
// a shader outlives the last thing that used it: the ground laid anew, another wallpaper tried and put back, a step undone do not wait for it a second time. Past a hundred the oldest unused ones go
function keepPrograms(P) {
  for (const q of P)
    if (!q.kept) {
      q.kept = true;
      q.usedTimes++;
    }
  for (let i = 0; P.length > 100 && i < P.length;)
    if (P[i].usedTimes === 1) P.splice(i, 1)[0].destroy();
    else i++;
}
function askPrograms(more) {
  const R = gl.R,
    L = more ? commonStuff() : [];
  let lamps = '',
    fresh = false;
  gl.scene.traverseVisible(o => {
    if (o.isLight) {
      lamps += o.type + +o.castShadow;
      return;
    }
    if (!o.material) return;
    L.push(o);
    if (!fresh)
      for (const m of [].concat(o.material)) {
        const p = R.properties.get(m);
        if (!p.currentProgram || p.__version !== m.version) fresh = true;
      }
  });
  if (!fresh && lamps === askedFor) return;
  askedFor = lamps;
  R.compile({ traverse: f => L.forEach(f), traverseVisible() {} }, gl.cam, gl.scene);
}
// A shader that is made is still finished by the device only when something is first drawn with it, and the first place opened would wait for all of them. So behind the start screens
// every kind of thing is drawn once into a picture of a few dots: one kind at a time, the next when the device is done with it, and the whole with its shadows last. A press comes first: then it stops
let warmT = 0;
function warmLater() {
  const q = gl.warm || (gl.warm = { list: new Set(), done: new Set(), sync: null, whole: '' });
  gl.scene.traverseVisible(o => {
    if (o.material && !o.isLight) q.list.add(o);
  });
  clearTimeout(warmT);
  warmT = setTimeout(warmUp, 200);
}
const drawKind = (o, m, P) =>
  [
    P.id,
    m.side,
    m.blending,
    m.transparent,
    m.depthWrite,
    o.type,
    o.geometry.index && o.geometry.index.array.BYTES_PER_ELEMENT,
    ...Object.entries(o.geometry.attributes).map(([k, a]) => k + a.itemSize + a.array.BYTES_PER_ELEMENT + a.normalized),
  ].join();
function warmUp() {
  const S = $('#startScreen'),
    q = gl && gl.warm;
  clearTimeout(warmT);
  if (!q) return;
  if (S.hidden || S.classList.contains('opening')) return q.list.clear();
  const R = gl.R,
    G = R.getContext(),
    later = ms => {
      warmT = setTimeout(warmUp, ms);
    },
    tiny = () => {
      R.setRenderTarget(glRT('warm', 8, 8));
      R.render(gl.scene, gl.cam);
      R.setRenderTarget(null);
      if (G.fenceSync) q.sync = G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE, 0);
      G.flush();
      later(20);
    };
  if (q.sync) {
    if (G.getSyncParameter(q.sync, G.SYNC_STATUS) !== G.SIGNALED) return later(20);
    G.deleteSync(q.sync);
    q.sync = null;
  }
  let wait = false;
  keepPrograms(R.info.programs);
  for (const o of [...q.list, ...commonStuff()]) {
    const own = gl.common.includes(o),
      up = [];
    let r = o;
    while (r.parent) {
      up.push(r);
      r = r.parent;
    }
    if (!own && r !== gl.scene) {
      q.list.delete(o);
      continue;
    }
    const m = [].concat(o.material)[0],
      P = R.properties.get(m).currentProgram;
    if (!P) continue;
    if (!P.isReady()) {
      wait = true;
      continue;
    }
    const k = drawKind(o, m, P);
    if (q.done.has(k)) continue;
    q.done.add(k);
    // only this one is on the layer the camera looks at, with all the lamps (another number of lamps is another shader)
    const seen = up.map(x => x.visible),
      cull = o.frustumCulled,
      sh = R.shadowMap.needsUpdate;
    if (own) gl.scene.add(o);
    up.forEach(x => {
      x.visible = true;
    });
    gl.scene.traverse(x => {
      if (x.isLight) x.layers.enable(9);
    });
    o.layers.enable(9);
    o.frustumCulled = false;
    gl.cam.layers.set(9);
    R.shadowMap.needsUpdate = false;
    try {
      tiny();
    } finally {
      gl.cam.layers.set(0);
      o.layers.disable(9);
      o.frustumCulled = cull;
      R.shadowMap.needsUpdate = sh;
      up.forEach((x, i) => {
        x.visible = seen[i];
      });
      if (own) gl.scene.remove(o);
    }
    return;
  }
  if (wait) return later(80);
  q.list.clear();
  const all = gl.built + askedFor;
  if (q.whole !== all) {
    q.whole = all;
    tiny();
  }
}
// the look of film (FILM_FS), in three steps before the lens. A picture that moves takes the shade of its corners at half size, from fewer looks
function glFilm(kind, rt, ow, oh, live) {
  const R = gl.R,
    U = gl.post.uniforms,
    Q = gl.postScene.userData.quad,
    w = rt.width,
    h = rt.height,
    k = live ? 2 : 1;
  const M = gl.film[live ? 'live' : 'still'],
    nook = glStep('nook' + kind, Math.ceil(w / k), Math.ceil(h / k), true),
    col = glStep('film' + kind, w, h),
    glow = glStep('glow' + kind, w >> 1, h >> 1, true, true),
    step = (i, to) => {
      Q.material = M[i];
      R.setRenderTarget(to);
      R.render(gl.postScene, gl.postCam);
    };
  try {
    U.tBloom.value = null;
    step(0, nook);
    M[1].uniforms.tNook.value = nook.texture;
    M[1].uniforms.nook.value.set(nook.width, nook.height);
    step(1, col);
    U.tCol.value = col.texture;
    step(2, glow);
    U.tBloom.value = glow.texture;
  } finally {
    Q.material = gl.post;
    R.setRenderTarget(null);
    R.setViewport(0, 0, ow, oh);
  }
  if (!live) {
    nook.dispose();
    delete gl.rts['nook' + kind];
  }
}
function glDraw(kind, rw, rh, ow, oh, u) {
  const R = gl.R;
  keepPrograms(R.info.programs);
  if (!R.properties.get(gl.post).currentProgram) {
    const Q = gl.postScene.userData.quad;
    [
      ...(gl.dof || []),
      gl.post,
      ...(gl.film ? [...gl.film.live, ...gl.film.still] : []),
      ...(gl.dof ? footMats() : []),
    ].forEach((m, i) => {
      Q.material = m;
      R.setRenderTarget(gl.dof && i !== 5 && i !== 6 ? glRT('warm', 8, 8) : null);
      R.compile(gl.postScene, gl.postCam);
    });
  } // all asked for at once, each for where it draws
  // the start screens lie over everything and are finished pictures themselves: what is behind them is got ready, not drawn (a project's card is)
  if (!$('#startScreen').hidden && kind !== 'shotthumb') {
    R.setRenderTarget(null);
    askPrograms(true);
    return warmLater();
  }
  const rt = glRT(kind, rw, rh);
  R.setRenderTarget(rt);
  askPrograms();
  R.render(gl.scene, gl.cam);
  // the canvas is copied whole each time, so it is kept as large as the pictures of late need, not as the largest ever drawn
  const N = gl.need || (gl.need = { w: 0, h: 0, n: 0 });
  N.w = Math.max(N.w, ow);
  N.h = Math.max(N.h, oh);
  const less = ++N.n > 30 && N.w * N.h < gl.cw * gl.ch * 0.7;
  if (gl.cw < ow || gl.ch < oh || less) {
    gl.cw = less ? N.w : Math.max(gl.cw, ow);
    gl.ch = less ? N.h : Math.max(gl.ch, oh);
    R.setSize(gl.cw, gl.ch, false);
  }
  if (N.n > 30) gl.need = null;
  R.setRenderTarget(null);
  R.setViewport(0, 0, ow, oh);
  const U = gl.post.uniforms;
  U.tCol.value = rt.texture;
  U.tDep.value = rt.depthTexture;
  U.size.value.set(rt.width, rt.height);
  u = { ...GRADE0, ...u };
  for (const k in u) {
    if (U[k].value && U[k].value.set) U[k].value.set(...u[k]);
    else U[k].value = u[k];
  }
  const live = !QUAL.fine && /^(world|shot(mon|pip|sur))/.test(kind);
  U.film.value = gl.dof && !u.fc ? 1 : 0;
  if (U.film.value) glFilm(kind, rt, ow, oh, live);
  if (u.blur && gl.dof) {
    const live = /^shot(mon|pip)/.exec(kind);
    return glBlur(
      live ? live[1] : 'still',
      ow,
      oh,
      !live || QUAL.fine ? 48 : PACE.rough ? (QUAL.hi ? 8 : 6) : QUAL.hi ? 12 : 8,
    );
  }
  R.render(gl.postScene, gl.postCam);
}
// the sky over the scene: its picture, the sun in it, and what shiny things mirror of it
function probeSet(L, s) {
  gl.probe = null;
  if (L.refl) {
    domeSet(L, s.cam, L.envCol, domeL(L.env));
    try {
      gl.probe = roomProbe(L, s);
    } catch (e) {
      console.warn('probe', e);
    }
  }
}
function domeSet(L, P, c, lum) {
  const on = !!(L.sunDir && L.env.sun > 0),
    m = gl.sky.material;
  envSky(L);
  domeSun(on ? L.sunDir : null, on ? L.sunCol.map(v => Math.max(0, v) * L.env.sun) : [0, 0, 0]);
  gl.sky.position.set(P.x, 0, P.z);
  const k = m.map ? m.userData.k : 1;
  m.color.setRGB(...c.map(v => v * lum * k));
}
function skySet(L, P, c, lum) {
  domeSet(L, P, c, lum);
  try {
    propEnvSet(L);
  } catch (e) {
    console.warn('mirror', e);
  }
}
// how bright the sky itself looks (cd/m²)
const domeL = e => e.dome ?? e.sky / Math.PI;
// a shot through the lens (monitor, corner monitor, cards, board)
function glShot(ctx, W, H, s, opt) {
  const o = optics(s),
    V = monitorView(s, W, H),
    L = glSync(s, false),
    X = L.X,
    ex = (0.18 * X.nd) / X.Lmg,
    dpr = ctx.getTransform().a || 1;
  const hw = o.iw / 2,
    hh = o.ih / 2;
  let tx = o.tanH,
    ty = o.tanV;
  if (Math.abs(o.k) > 1e-4) {
    const cov = (x, y) => {
        const r = Math.hypot(x, y),
          t = Math.tan(o.inv(r));
        return [(x / r) * t, (y / r) * t];
      },
      c1 = cov(hw, hh);
    tx = Math.max(c1[0], cov(hw, 1e-6)[0]) * 1.01;
    ty = Math.max(c1[1], cov(1e-6, hh)[1]) * 1.01;
  }
  const rm = roomInfo(),
    off = wildWalls(s.cam, rm);
  if ($('#startScreen').hidden || opt.slot === 'thumb') footSet(L, s[afKey(s)] || s.A);
  probeSet(L, s);
  showCuts(off, wildFree(s), false);
  ceilingShown(!!rm && s.cam.y < rm.h);
  stageOut(null);
  gl.parts.heat.visible = false;
  gl.parts.ghost.visible = false;
  gl.parts.grid.visible = false;
  gl.work.intensity = 0;
  emitScale(8, ex);
  skySet(L, s.cam, L.envCol, domeL(L.env));
  const live = opt.slot === 'mon' || opt.slot === 'pip' || opt.slot === 'sur',
    full =
      opt.slot === 'sur'
        ? PACE.rough
          ? 0.35
          : QUAL.hi
            ? 1
            : 0.6
        : live
          ? paceK(QUAL.hi ? Math.min(1.6, Math.max(1, 1.5 / dpr)) : Math.min(1, 2 / dpr), dpr)
          : Math.min(1.6, Math.max(1, 1.5 / dpr)),
    q = live ? outK(full) : 1,
    sc = full / q,
    ow = Math.round(W * dpr * q),
    oh = Math.round(H * dpr * q),
    near = 0.05,
    far = 300;
  glCamera(V, tx, ty, near, far);
  const kt = KIT(),
    sq = state.squeeze || 1,
    rc = o.k < 0 ? Math.min(3, Math.sqrt(-1 / (3 * o.k)) * 0.97) : 3;
  glDraw(
    'shot' + (opt.slot || '') + (live && PACE.rough ? '~' : ''),
    Math.round((ow * sc * tx) / o.tanH),
    Math.round((oh * sc * ty) / o.tanV),
    ow,
    oh,
    {
      renTan: [tx, ty],
      area: [o.iw, o.ih],
      v: o.v,
      tD: Math.hypot(o.iw, o.ih) / 2 / o.v,
      k: o.k,
      rc,
      distort: Math.abs(o.k) > 1e-4 ? 1 : 0,
      expo: ex,
      fc: opt.fc ? 1 : 0,
      noise: 0.005 * Math.sqrt(clamp(s.iso || 800, 50, 8000) / 800),
      nearZ: near,
      farZ: far,
      blur: opt.blur ? 1 : 0,
      fmm: o.f,
      Nst: o.N,
      smm: o.smm,
      pxmm: oh / o.ih,
      maxR: oh / 5,
      vig: 0,
      circR: (kt.circle || 1e4) / 2,
      sq,
      circOn: kt.circle && Math.hypot(o.iw / sq, o.ih) > kt.circle ? 1 : 0,
      ...gradeU(),
      ...irisU(s, o),
    },
  );
  ctx.drawImage(gl.canvas, 0, gl.ch - oh, ow, oh, 0, 0, W, H);
  if (live && opt.slot !== 'sur') paceEnd();
  return V;
}
// In the 3D view a room, or a closed set of one's own, stands in a dark stage: no sky and no street round it, only a dark floor and a lit panel behind each window, the way a set is built.
// (The picture itself still sees the real sky and ground outside.) Colours are given as they should look, so they are divided by the exposure.
function stageOut(rm, L, ex) {
  const shut = !rm && !!L && !!L.ins && L.ins.shut,
    bare = !rm && !shut && !!L && !backdropOn() && !(L.env.sky > 0),
    alone = !rm && !shut && !!L && PLAN.on,
    dark = !!rm || bare || shut || alone; // bare: a studio or a stage with nothing round it and no sky light keeps its own floor · alone: while a set is built on the plan, the view beside it shows the set and nothing round it
  if (gl.sky) gl.sky.visible = !dark && !gl.noSky;
  if (gl.back) gl.back.visible = !shut && !alone;
  if (gl.gp) gl.gp.visible = rm || alone ? false : shut || gl.gp.userData.on !== false;
  if (gl.stage) gl.stage.visible = dark;
  if (!dark) return;
  if (!gl.stage) {
    const S = (gl.stage = new THREE.Group()),
      col = (g, f) => {
        const p = g.attributes.position,
          c = [];
        for (let i = 0; i < p.count; i++) c.push(...f(p.getX(i), p.getY(i), p.getZ(i)));
        g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
        return g;
      };
    const near = [0.026, 0.0275, 0.031],
      far = [0.0085, 0.009, 0.0102],
      mix = t => near.map((v, i) => v + (far[i] - v) * t),
      mat = o => {
        const m = new THREE.MeshBasicMaterial({ vertexColors: true, ...o });
        m.userData.shared = true;
        return m;
      };
    const dome = new THREE.Mesh(
      col(new THREE.SphereGeometry(180, 32, 24), (x, y) => mix(1 - 0.55 * Math.pow(clamp(y / 180, 0, 1), 0.7))),
      mat({ side: THREE.BackSide, depthWrite: false }),
    );
    dome.frustumCulled = false;
    dome.renderOrder = -1;
    const fl = new THREE.Mesh(
      col(new THREE.CircleGeometry(1, 72, 0, Math.PI * 2), () => [1, 1, 1]),
      mat({}),
    );
    fl.geometry.dispose();
    fl.geometry = col(new THREE.RingGeometry(0.001, 60, 64, 24), (x, y) => mix(clamp(Math.hypot(x, y) / 26, 0, 1)));
    fl.rotation.x = -Math.PI / 2;
    fl.position.y = -0.06;
    S.userData = { dome, fl, win: new THREE.Group(), key: '' };
    S.add(dome, fl, S.userData.win);
    gl.root.add(S);
  }
  const U = gl.stage.userData;
  U.dome.material.color.setScalar(1 / ex);
  U.fl.material.color.setScalar(1 / ex);
  U.win.visible = !!rm || shut;
  U.fl.visible = U.win.visible || alone;
  if (alone) U.fl.position.set(viewer.tx, -0.02, viewer.tz);
  if (!rm && !shut) return;
  const F = L.F;
  U.fl.position.set(rm ? 0 : F.x0 + F.W / 2, -0.06, rm ? 0 : F.z0 + F.D / 2);
  const ws = rm ? roomWindows(rm) : F.holes.filter(h => h.inn && h.see > 0),
    key = rm ? JSON.stringify([rm.side, ws]) : 'own' + F.v;
  if (U.key !== key) {
    U.key = key;
    clearGroup(U.win);
    const t = 0.12 + 0.02,
      put = (w, h, x, y, z, yaw) => {
        const p = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.3, h + 0.3), new THREE.MeshBasicMaterial());
        p.position.set(x, y, z);
        p.rotation.y = yaw;
        U.win.add(p);
      };
    if (rm)
      ws.forEach(w => {
        const at = [
          [w.u, rm.z1 + t, Math.PI],
          [w.u, rm.z0 - t, 0],
          [rm.x1 + t, w.u, -Math.PI / 2],
          [rm.x0 - t, w.u, Math.PI / 2],
        ][w.i];
        put(w.half * 2, w.y1 - w.y0, at[0], (w.y0 + w.y1) / 2, at[1], at[2]);
      });
    else
      ws.forEach(h => {
        const d = -h.inn * (h.t / 2 + 0.05);
        put(h.q.w, h.q.h, h.m.x + h.f.x * d, h.m.y, h.m.z + h.f.z * d, ((h.p.yaw || 0) + (h.inn < 0 ? 180 : 0)) * DEG);
      });
  }
  const k = Math.max(domeL(L.env), 0.03 / ex),
    c = L.env.sky ? L.envCol : [0.5, 0.6, 0.8];
  U.win.children.forEach(m => m.material.color.setRGB(...c.map(v => v * k)));
}
// the 3D set view: same lights and exposure as the shot, plus a dim work light so unlit corners stay readable
function glWorld(ctx, W, H, s, V) {
  const L = glSync(s, true),
    X = L.X,
    ex = (0.18 * X.nd) / X.Lmg,
    dpr = ctx.getTransform().a || 1,
    rm = roomInfo();
  if ($('#startScreen').hidden) footSet(L, { x: viewer.tx, z: viewer.tz });
  probeSet(L, s);
  cutView(V);
  gl.mats.cut.color.setScalar(0.09 / ex);
  ceilingShown(false);
  gl.work.intensity = (0.05 * Math.PI) / (0.4 * ex);
  emitScale(8, ex);
  skySet(L, V.P, L.env.sky ? L.envCol : [0.5, 0.6, 0.8], Math.max(domeL(L.env), 0.03 / ex));
  stageOut(rm, L, ex);
  if (rm || (L.ins && L.ins.shut)) skyGL(L, (0.01 * Math.PI) / (0.4 * ex));
  // floor illuminance heat map
  if (showHeat) {
    const cells = floorCells(L, s),
      key = cellCache.key;
    if (gl.keys.heat !== key) {
      gl.keys.heat = key;
      clearGroup(gl.parts.heat);
      const p = [],
        c = [],
        col = new THREE.Color();
      cells.forEach(q => {
        col.setStyle(heatCol(lux(q.E))).convertSRGBToLinear();
        const y = 0.012,
          pts = [
            [q.a, q.c],
            [q.b, q.c],
            [q.b, q.d],
            [q.a, q.c],
            [q.b, q.d],
            [q.a, q.d],
          ];
        pts.forEach(([x, z]) => {
          p.push(x, y, z);
          c.push(col.r, col.g, col.b);
        });
      });
      const gg = new THREE.BufferGeometry();
      gg.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
      gg.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
      const mesh = new THREE.Mesh(gg, gl.mats.heat);
      mesh.material.side = THREE.DoubleSide;
      gl.parts.heat.add(mesh);
    }
    gl.mats.heat.color.setScalar(1.3 / ex);
  }
  gl.parts.heat.visible = showHeat;
  gridInfo = glGrid(V, ex, PLAN.on || !!rm || !!(L.ins && L.ins.shut));
  ghostGL();
  gl.mats.ghostBad.color.setRGB(0.9 / ex, 0.2 / ex, 0.15 / ex);
  const near = 0.05,
    far = 400,
    tx = W / 2 / V.fp,
    ty = H / 2 / V.fp,
    full = paceK(QUAL.hi ? Math.min(1.5, Math.max(1, 1.5 / dpr)) : Math.min(1, 2 / dpr), dpr),
    q = outK(full),
    sc = full / q,
    ow = Math.round(W * dpr * q),
    oh = Math.round(H * dpr * q);
  glCamera(V, tx, ty, near, far, (H / 2 - V.cy) / V.fp);
  glDraw(PACE.rough ? 'world~' : 'world', Math.round(ow * sc), Math.round(oh * sc), ow, oh, {
    renTan: [tx, ty],
    area: [2 * tx, 2 * ty],
    v: 1,
    tD: 1,
    k: 0,
    rc: 3,
    distort: 0,
    expo: ex,
    fc: 0,
    noise: 0,
    nearZ: near,
    farZ: far,
    blur: 0,
    fmm: 50,
    Nst: 2,
    smm: 1000,
    pxmm: 1,
    maxR: 0,
    vig: 0.28,
    circR: 1e4,
    sq: 1,
    circOn: 0,
  });
  ctx.drawImage(gl.canvas, 0, gl.ch - oh, ow, oh, 0, 0, W, H);
  paceEnd();
}
// guides drawn over a GL shot: subject tags, lens chart, thirds, camera move
// a person's name tag over the head, in the colour of their joints
const tagPics = new Map();
function tagPic(k, text, fs, q) {
  const key = [k, text, fs.toFixed(1), q, CAST_COL[k]].join('|');
  let t = tagPics.get(key);
  if (t) return t;
  const cv = document.createElement('canvas'),
    x = cv.getContext('2d'),
    font = `600 ${fs}px "Pretendard Variable", sans-serif`,
    h = fs + 6;
  x.font = font;
  const w = Math.max(h, x.measureText(text).width + fs * 0.9);
  cv.width = Math.ceil(w * q);
  cv.height = Math.ceil(h * q);
  x.scale(q, q);
  x.font = font;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillStyle = CAST_COL[k];
  x.beginPath();
  x.roundRect ? x.roundRect(0, 0, w, h, 3) : x.rect(0, 0, w, h);
  x.fill();
  x.fillStyle = '#fff';
  x.fillText(text, w / 2, h / 2 + 0.5);
  t = { cv, w, h };
  if (document.fonts && document.fonts.status === 'loaded') {
    if (tagPics.size > 60) tagPics.clear();
    tagPics.set(key, t);
  }
  return t;
}
function nameTag(ctx, k, text, p, W) {
  const t = tagPic(k, text, clamp(W / 44, 9, 12), Math.min(4, ctx.getTransform().a || 1));
  ctx.drawImage(
    t.cv,
    clamp(p.x, t.w / 2 + 2, W - t.w / 2 - 2) - t.w / 2,
    Math.max(t.h / 2 + 2, p.y - t.h / 2) - t.h / 2,
    t.w,
    t.h,
  );
}
function shotOverlay(ctx, W, H, s, V, opt) {
  const o = V.o,
    toC = p => {
      const d = sub3(p, V.P);
      return { x: dot(d, V.r), y: dot(d, V.u), z: dot(d, V.f) };
    },
    scr = V.proj || (q => ({ x: W / 2 + (q.x / q.z) * V.fp, y: H / 2 - (q.y / q.z) * V.fp }));
  // who is who, when more than one person is in the shot
  if (opt.labels !== false && subjKeys(s).length > 1)
    subjKeys(s).forEach(k => {
      const sb = s[k],
        q = toC({ x: sb.x, y: skeleton(k, sb).top + 0.06, z: sb.z });
      if (q.z < 0.2) return;
      const p = scr(q);
      if (p.y > 0 && p.y < H && p.x > 0 && p.x < W) nameTag(ctx, k, k, p, W);
    });
  // AF frame: corner brackets around the target's face (in the warning colour when the lens can't focus that close)
  if (opt.af && s.focus !== 'M') {
    const it = (s.afT || 'auto') === 'auto' && insertOf(s),
      l = !it && limbAt(s),
      k = afKey(s),
      sk = skeleton(k, s[k]),
      q = toC(it ? it.m : l ? l.p : headAt(s, k));
    if (q.z > 0.15) {
      const c = scr(q),
        r = clamp(
          ((it ? Math.min(it.b.h, Math.max(it.b.w, it.b.d)) * 0.6 : l ? 0.09 : sk.headR * 1.6) * V.fp) / q.z,
          10,
          H * 0.35,
        ),
        L = r * 0.45;
      ctx.save();
      ctx.strokeStyle = o.tooClose ? C.warn : C.accent;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (const [sx, sy] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ]) {
        const x = c.x + sx * r,
          y = c.y + sy * r;
        ctx.moveTo(x, y - sy * L);
        ctx.lineTo(x, y);
        ctx.lineTo(x - sx * L, y);
      }
      ctx.stroke();
      ctx.restore();
    }
  } // the frame alone, without words: what it is on stands in the readout
  if (opt.lensGrid) {
    const tH = o.tanH * 1.1,
      tV = o.tanV * 1.1,
      pr = q => (V.proj ? V.proj(q) : { x: W / 2 + q.x * V.fp, y: H / 2 - q.y * V.fp });
    ctx.strokeStyle = 'rgba(255,255,255,.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    const line = fn => {
      for (let i = 0; i <= 32; i++) {
        const [a, b] = fn(i / 16 - 1),
          p = pr({ x: a, y: b, z: 1 });
        i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y);
      }
    };
    for (let i = -6; i <= 6; i++) {
      line(t => [(i / 6) * tH, t * tV]);
      line(t => [t * tH, (i / 6) * tV]);
    }
    ctx.stroke();
  }
  if (opt.thirds) drawGuide(ctx, W, H, opt.thirds, opt.guideFlip);
  if (opt.move !== false) drawMove(ctx, W, H, s.move, s);
}
// one entry point for every view through the lens: WebGL when it can, the canvas renderer for the sketch mode, fisheye lenses and old devices
function renderShot(ctx, W, H, s, opt = {}) {
  if (!gl || opt.lit === false || optics(s).fish) return renderMonitor(ctx, W, H, s, opt);
  const V = glShot(ctx, W, H, s, opt);
  shotOverlay(ctx, W, H, s, V, opt);
  return V;
}

// glTF loading for the scenery and the furniture (fetched the first time it is needed)
let gltfLib = null;
let envA = null; // { sky: {name: {tex, scale, el}}, ground: {name: {map, nrm, m}}, scen: {name: [{geo, mat, leaf}]}, facade: [{map, rm}] }
function envLoad() {
  if (!ENV_ON || envA || envLoad.busy || !gl) return;
  envLoad.busy = true;
  const TL = new THREE.TextureLoader(),
    tex = (f, srgb, rep = true) =>
      new Promise((res, rej) =>
        TL.load(
          'env/' + f + ENV_V,
          t => {
            if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
            if ('colorSpace' in t) t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
            else t.encoding = srgb ? THREE.sRGBEncoding : THREE.LinearEncoding;
            t.anisotropy = Math.min(8, gl.R.capabilities.getMaxAnisotropy());
            t._keep = true;
            res(t);
          },
          undefined,
          rej,
        ),
      );
  const J = f =>
    fetch('env/' + f + ENV_V).then(r => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  Promise.all([J('sky.json'), J('ground.json'), gltfLoadLib()])
    .then(async ([skyM, gM, L]) => {
      // a sky or a ground is fetched the first time a scene shows it: together they are most of the pack, and one scene shows one or two
      const sky = {},
        ground = {};
      for (const [k, v] of Object.entries(skyM)) {
        const P = (sky[k] = {
          tex: null,
          scale: v.scale,
          el: v.el,
          get: async () => {
            const t = await tex(`sky_${k}.jpg`, true);
            t.wrapT = THREE.ClampToEdgeWrapping;
            P.tex = t;
          },
        });
      }
      for (const [k, v] of Object.entries(gM)) {
        const P = (ground[k] = {
          map: null,
          nrm: null,
          m: v.metres,
          get: async () => {
            [P.map, P.nrm] = await Promise.all([tex(k + '.jpg', true), tex(k + '_n.jpg', false)]);
          },
        });
      }
      await Promise.all(
        [sky[envSkyK], ground[ENV_GROUND[bgOf()] || 'floor_concrete'], roomInfo() && ground.floor_oak]
          .filter(Boolean)
          .map(P =>
            P.get()
              .then(() => {
                P.ready = true;
              })
              .catch(() => {}),
          ),
      ); // what the open scene shows comes with the rest
      const facade = await Promise.all(
        ['brick', 'plaster', 'office', 'glass'].map(async k => ({
          map: await tex(`facade_${k}.jpg`, true),
          rm: await tex(`facade_${k}_r.jpg`, false),
        })),
      );
      const glb = await new L.GLTFLoader().loadAsync('env/scenery.glb' + ENV_V),
        scen = {};
      glb.scene.traverse(o => {
        if (!o.isMesh) return;
        let top = o;
        while (top.parent && top.parent !== glb.scene) top = top.parent;
        const key = (top.name.match(/^(tree|pine|peak|hill)_\d/) || [])[0];
        if (!key) return;
        o.updateWorldMatrix(true, false);
        const g = o.geometry.clone();
        g.applyMatrix4(o.matrixWorld);
        g.userData.shared = true;
        const m = o.material,
          leaf = m.name === 'leaf_cards';
        m.userData.shared = true;
        if (leaf) {
          m.alphaTest = 0.28;
          m.transparent = false;
          m.depthWrite = true;
          /* the file calls the leaves see-through, and a house behind them was painted over the crown */ m.side =
            THREE.DoubleSide;
          m.map._keep = true;
          m.map.wrapS = m.map.wrapT =
            THREE.ClampToEdgeWrapping; /* else the stems at the foot of the picture show as crumbs along the top of every card */
        } else if (m.side === THREE.DoubleSide) {
          if (m.map) m.map._keep = true;
          else m.map = plainPic();
          m.alphaTest = 0.28;
        } // trunks, like their leaves // low cut-off: far trees keep their leaves as the mipmaps thin the alpha
        // scenery right in front of a viewpoint (the 3-D view orbiting through a tree line) is skipped instead of filling the screen
        m.onBeforeCompile = sh => {
          skyShade(sh, m);
          sh.fragmentShader = sh.fragmentShader.replace(
            'void main() {',
            'void main() {\n  if (length(vViewPosition) < 2.5) discard;',
          );
        };
        if (g.attributes.color) m.vertexColors = true;
        m.roughness = 0.9;
        m.metalness = 0;
        (scen[key] = scen[key] || []).push({ geo: g, mat: m, leaf });
      });
      envA = { sky, ground, facade, scen };
      renderLate(true);
    })
    .catch(e => {
      console.warn('scenery assets', e);
      envA = null;
    })
    .finally(() => {
      envLoad.busy = false;
    });
}
let envSkyK = 'overcast';
// a piece of the pack that is not here yet is sent for; the scene is drawn again when it arrives
function envNeed(P) {
  if (!P || P.ready) return P || null;
  if (!P.busy && !(P.t && Date.now() - P.t < 8000)) {
    P.busy = true;
    P.get()
      .then(() => {
        P.ready = true;
        renderLate(P.m);
      })
      .catch(() => {
        P.t = Date.now();
      })
      .finally(() => {
        P.busy = false;
      });
  }
  return null;
}
const envGround = k => (envA ? envNeed(envA.ground[k]) : null);
// sky: the picture for the sun's height and the weather, turned and stretched so that its sun stands where the app's is
function envSky(L) {
  const v = L.env,
    up = L.sunDir && v.sun > 0,
    el = up ? Math.asin(clamp(L.sunDir.y, -1, 1)) / DEG : v.el;
  let k;
  if (up) k = ENV_SKY[v.wx === 'partly' ? 'partly' : 'clear'].filter(q => q[1] <= el).pop()[0];
  else {
    const tw = el === undefined ? v.sky > 20 : el > -8; // twilight: by the sun's height, or by its brightness for the fixed skies that have no sun
    k = v.sky >= 1000 || (tw && v.wx === 'overcast') ? 'overcast' : tw ? (v.wx === 'partly' ? 'e-4c' : 'e-4') : 'night';
  }
  envSkyK = k;
  const S = envA && gl.sky && envNeed(envA.sky[k]);
  if (!S) return;
  const m = gl.sky.material;
  if (m.map !== S.tex) {
    m.map = S.tex;
    m.vertexColors = false;
    m.needsUpdate = true;
  }
  m.userData.k = S.scale;
  const d = L.sunDir || (v.az === undefined ? { x: 0.4, z: -1 } : dirFrom(v.az, 0));
  S.tex.offset.x = 0.5 - Math.atan2(d.z, -d.x) / (2 * Math.PI); // after sunset the glow stands where the sun went down; a sky without a sun has it behind the first camera
  domeAt(up ? el : 45, up ? clamp(S.el, 0.45 * el, 3 * el) : 45);
}
// the panes of a facade seen lit from inside: its smooth pixels (glass), brighter toward the ceiling lamp, cut out of the rest
function glassTex(k) {
  const F = envA.facade[k];
  if (F.lit) return F.lit;
  const im = F.rm.image,
    c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(im, 0, 0, 128, 128);
  const D = x.getImageData(0, 0, 128, 128),
    p = D.data;
  for (let i = 0; i < p.length; i += 4) {
    const y = (i >> 2) >> 7,
      on = p[i + 1] < 45,
      b = 255 - Math.min(130, y * 1.35);
    p[i] = p[i + 1] = p[i + 2] = b;
    p[i + 3] = on ? 255 : 0;
  }
  x.putImageData(D, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t._keep = true;
  return (F.lit = t);
}
let propTexP = null; // shared detail textures; the models' UVs are in metres, so each texture repeats once per its own tile size
function propTexLoad() {
  if (propTexP) return propTexP;
  const TL = new THREE.TextureLoader();
  const t = (f, srgb, tile) =>
    new Promise((res, rej) =>
      TL.load(
        'props/' + f + '.jpg' + PROP_V,
        x => {
          x.wrapS = x.wrapT = THREE.RepeatWrapping;
          x.repeat.set(1 / tile, 1 / tile);
          if ('colorSpace' in x) x.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          else x.encoding = srgb ? THREE.sRGBEncoding : THREE.LinearEncoding;
          x.anisotropy = Math.min(8, gl.R.capabilities.getMaxAnisotropy());
          x._keep = true;
          res(x);
        },
        undefined,
        rej,
      ),
    );
  const Q = { boucle: [0.35], linen: [0.27], poplin: [0.28], oak: [1.83, 1], walnut: [1, 1] };
  return (propTexP = t('tex_brush_n', false, 0.5).then(async bn => {
    const q = {};
    await Promise.all(
      Object.entries(Q).map(async ([k, [tile, r]]) => {
        const [d, n, g] = await Promise.all([
          t('q_' + k, true, tile),
          t('q_' + k + '_n', false, tile),
          r ? t('q_' + k + '_r', false, tile) : null,
        ]);
        q[k] = { d, n, g };
      }),
    );
    return { bn, q, s: {}, t };
  }));
}
// what each material of the models is made of, by the first words of its name: photographs of real surfaces (props/s_*.jpg) that hold only how light and dark they are round their own mean, .42, so that every piece keeps the colour it has. [name, picture, how deep its relief shows]
const SURF_OF = [
  [/^wood_(white|case)/, ''],
  [/^wood_(oak|cafe|night|dresser|bench|desk|tvstand)/, 'oak', 0.5],
  [/^wood_ply/, 'ply', 0.4],
  [/^wood_(pine|sleeper|trunk)/, 'pine', 0.7],
  [/^wood_(counter|shelf|chair)/, 'cherry', 0.35],
  [/^wood/, 'walnut', 0.4],
  [/^(fab_vinyl|leather|leath_)/, 'leather', 0.9],
  [/^fab_(rug|rugband)/, 'rug', 1.4],
  [/^fab_(towel|bedding|ibul)/, 'terry', 1.2],
  [/^fab_(bang|gold|seat|red)/, 'velvet', 0.9],
  [/^fab_(felt|green|bean|white)/, 'fleece', 1],
  [/^fab/, 'canvas', 1.1],
  [/^(plast|paint|metal|chrome|rubber|ball_|gold_|bauble)/, 'wear', 0],
];
const SURF_TILE = {
  oak: 1.83,
  walnut: 1,
  cherry: 1,
  ply: 0.5,
  pine: 0.74,
  leather: 0.3,
  terry: 0.365,
  velvet: 0.28,
  fleece: 0.27,
  canvas: 0.274,
  rug: 0.333,
  wear: 0.6,
};
const surfFor = m => {
  if (m.map || /@/.test(m.name || '')) return null;
  const r = SURF_OF.find(q => q[0].test(m.name || ''));
  return r && r[1] ? r : null;
};
const surfNeed = (T, files) => {
  const need = new Set();
  files.forEach(glb =>
    glb.scene.traverse(o => {
      const q = o.isMesh && surfFor(o.material);
      if (q) need.add(q[1]);
    }),
  );
  return Promise.all([...need].map(k => surfLoad(T, k)));
};
function surfLoad(T, k) {
  return (
    T.s[k] ||
    (T.s[k] = Promise.all([
      T.t('s_' + k, k !== 'wear', SURF_TILE[k]),
      k === 'wear' ? null : T.t('s_' + k + '_n', false, SURF_TILE[k]),
    ])
      .then(([d, n]) => {
        if (k === 'oak') for (const x of [d, n]) x.rotation = Math.PI / 2;
        return (T.s[k].got = { d, n });
      })
      .catch(e => {
        delete T.s[k];
        throw e;
      }))
  );
}
// materials by role (the Blender material name's prefix): wood and fabric get their grain / weave, metals a brushed finish and the sky's reflection
function propMat(m, T, baked) {
  // baked: its corners' shade is in its points' colours; that takes from the soft light only, not from a lamp's or the sun's (skyShade)
  if (baked && !m.userData.prop) m.defines = { ...m.defines, BAKED: '' };
  if (m.userData.prop) return m;
  m.userData.prop = m.userData.shared = true;
  const role = m.map ? '' : (m.name || '').split('_')[0];
  if (/^(leaf|bark)_/.test(m.name || '')) {
    m.metalnessMap = null;
    m.metalness = 0;
  }
  const own = T.q[(m.name || '').split('@')[1]];
  if (own) {
    m.map = own.d;
    m.normalMap = own.n;
    m.normalScale = new THREE.Vector2(...(role === 'wood' ? [0.6, 0.6] : [2.2, 2.2]));
    if (own.g) {
      m.roughnessMap = own.g;
      m.roughness = 1;
    }
    if (role === 'wood') m.color.setScalar(1.45);
    else m.color.multiplyScalar(1.6);
  }
  if (m.metalness < 0.6 && m.roughness <= 0.3 && !m.roughnessMap) m.userData.gloss = true;
  if (m.metalness >= 0.6 || m.userData.gloss) propMetal.add(m);
  const q = own ? null : surfFor(m),
    got = q && T.s[q[1]] && T.s[q[1]].got;
  if (got && q[1] === 'wear') {
    if (!m.transparent) {
      m.roughnessMap = got.d;
      m.roughness = Math.min(1, m.roughness / 0.8);
    }
  } // handled things are not equally smooth all over
  else if (got) {
    m.map = got.d;
    m.normalMap = got.n;
    m.normalScale = new THREE.Vector2(q[2], q[2]);
    m.color.multiplyScalar(1 / 0.42);
  }
  if (/^metal_(steel|alu|galv|handle|plate|fridge)/.test(m.name || '')) {
    m.normalMap = T.bn;
    m.normalScale = new THREE.Vector2(0.25, 0.25);
  }
  if (m.emissive && m.emissive.r + m.emissive.g + m.emissive.b > 0) m.toneMapped = true;
  m.needsUpdate = true;
  return m;
}
function propDirty() {
  renderLate(true);
}
function thumbNew() {
  thumbN++;
  thumbShared();
  thumbAsk();
} // the shots' own pictures show it too
// something the picture waits for is here (a model, a finish, a sky, the scenery): whatever comes within a moment of it is drawn together, so a slow phone does not draw the scene once for every file
let lateT = 0,
  lateAt = 0,
  lateMs = 0,
  lateSet = false;
function renderLate(set) {
  lateSet = lateSet || !!set;
  if (lateT) return;
  lateT = setTimeout(
    () => {
      const t = performance.now();
      lateT = 0;
      if (gl && lateSet) gl.keys.stat = null;
      if (lateSet) thumbNew();
      lateSet = false;
      PACE.last = PACE.end = -1e9;
      renderAll();
      lateAt = performance.now();
      lateMs = lateAt - t;
    },
    clamp(lateAt + Math.max(120, lateMs * 1.5) - performance.now(), 16, 1200),
  );
}
// the scene is mirrored for three's camera (see root.scale.x): scanned pieces with lettering on them are turned over once, or their signs would read backwards
function geoFlip(g) {
  g.applyMatrix4(new THREE.Matrix4().makeScale(-1, 1, 1));
  const x = g.index;
  if (x)
    for (let i = 0; i < x.count; i += 3) {
      const a = x.getX(i);
      x.setX(i, x.getX(i + 1));
      x.setX(i + 1, a);
    }
}
// the newer models are stored small, in whole numbers: plain ones again before they are moved
function geoPlain(g) {
  for (const k of ['position', 'normal']) {
    const a = g.attributes[k];
    if (!a || a.array instanceof Float32Array) continue;
    const f = new Float32Array(a.count * 3);
    for (let i = 0; i < a.count; i++) {
      f[i * 3] = a.getX(i);
      f[i * 3 + 1] = a.getY(i);
      f[i * 3 + 2] = a.getZ(i);
    }
    g.setAttribute(k, new THREE.BufferAttribute(f, 3));
  }
  return g;
}
// the files keep a fourth number with every colour that is always full: read as three, the models share their shaders with what the app draws itself
function geoRGB(g) {
  const a = g.attributes.color;
  if (a && a.itemSize === 4)
    g.setAttribute(
      'color',
      a.isInterleavedBufferAttribute
        ? new THREE.InterleavedBufferAttribute(a.data, 3, a.offset, a.normalized)
        : new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(a.array, 4), 3, 0, a.normalized),
    );
  return g;
}
function propLoad(type) {
  const S0 = propSrc[type];
  if (S0 && !(S0.state === 'error' && S0.n < 3 && Date.now() - S0.t > 8000)) return;
  propSrc[type] = { state: 'loading', n: S0 ? S0.n : 0 };
  Promise.all([gltfLoadLib(), propTexLoad()])
    .then(async ([L, T]) => {
      // a police car or a taxi is the car in another colour (PROPS.base, paint) with parts of its own
      const d = PROPS[type],
        parts = [],
        files = await Promise.all(
          [type, ...(d.base ? [d.base] : [])].map(f => new L.GLTFLoader().loadAsync('props/' + f + '.glb' + PROP_V)),
        );
      await surfNeed(T, files);
      files.forEach((glb, i) => {
        glb.scene.updateMatrixWorld(true);
        glb.scene.traverse(o => {
          if (!o.isMesh) return;
          const g = geoRGB(geoPlain(o.geometry.clone()));
          g.applyMatrix4(o.matrixWorld);
          if (PH_PROPS.includes(i ? d.base : type)) geoFlip(g);
          g.userData.shared = true;
          if (i && /^paint/.test(o.material.name)) o.material.color.setRGB(...d.paint);
          if (type === 'car' || d.base === 'car') {
            o.material.userData.car = /^(fab_|plast_(in|dash)$)/.test(o.material.name || '') ? 'in' : 'out';
            o.material.shadowSide = THREE.DoubleSide;
          } // its sheet metal is one skin thick
          propMat(o.material, T, !PH_PROPS.includes(i ? d.base : type));
          parts.push({
            geo: g,
            mat: o.material,
            emit:
              /^emit|^glass_(head|lamp)/.test(o.material.name || '') ||
              (o.material.transparent && o.material.opacity < 0.5),
          });
        });
      }); // what shines and clear glass throw no shadow
      if (!parts.length) throw new Error('empty');
      propSrc[type] = { state: 'ready', parts };
      modelCame(type);
      propDirty();
    })
    .catch(e => {
      console.warn('set piece', type, e);
      const n = (propSrc[type].n || 0) + 1;
      propSrc[type] = { state: 'error', n, t: Date.now() };
    });
}
// fire on three crossed cards: tongues painted once from soft dabs, white-yellow at the foot to a thin red at the tip, added to what is behind them like light is
// one: the still flame of a candle, a single drop, white-yellow with a red-brown skirt and a dark blue foot
function flameMat(one) {
  const id = one ? 'flame1' : 'flame';
  if (gl.mats[id]) return gl.mats[id];
  const c = document.createElement('canvas'),
    w = (c.width = 192),
    h = (c.height = 256),
    x = c.getContext('2d'),
    r = hashRnd('flame');
  x.fillRect(0, 0, w, h);
  /* on black: the light is added as it is drawn, not thinned a second time by its own alpha */ x.globalCompositeOperation =
    'lighter';
  const dab = (px, py, R, col, a) => {
    const g = x.createRadialGradient(0, 0, 0, 0, 0, R);
    g.addColorStop(0, `rgba(${col},${a})`);
    g.addColorStop(0.5, `rgba(${col},${a * 0.45})`);
    g.addColorStop(1, `rgba(${col},0)`);
    x.save();
    x.translate(px, py);
    x.scale(1, 1.7);
    x.fillStyle = g;
    x.fillRect(-R, -R, 2 * R, 2 * R);
    x.restore();
  };
  if (one)
    for (let i = 0; i < 40; i++) {
      const t = i / 39,
        y = h - 22 - t * (h - 60),
        q = 40 * Math.sin(Math.pow(1 - t, 0.62) * Math.PI * 0.86 + 0.14) * (1 - t * 0.3) + 4;
      dab(w / 2, y, q * 1.2, '255,95,14', 0.09);
      if (t > 0.12) dab(w / 2, y, q * 0.85, '255,190,80', 0.16);
      if (t > 0.2 && t < 0.8) dab(w / 2, y, q * 0.5, '255,240,190', 0.2);
      if (t < 0.2) dab(w / 2, y, q * 0.9, '30,60,255', 0.06);
    }
  else
    for (const [bx, top, R, p] of [
      [0, 0.93, 30, 0.4],
      [-26, 0.7, 24, 2.1],
      [27, 0.62, 23, 3.7],
      [-48, 0.42, 17, 5.2],
      [47, 0.38, 16, 1.2],
    ])
      for (let i = 0; i < 46; i++) {
        const t = i / 45,
          k = Math.pow(1 - t, 0.75),
          px = w / 2 + bx * (1 - t * 0.55) + Math.sin(p + t * 5.2) * 15 * t + (r() - 0.5) * 5,
          py = h - 14 - t * top * (h - 40),
          q = R * (0.35 + 0.75 * Math.sin((Math.min(1, t * 2.2 + 0.25) * Math.PI) / 2)) * k + 3;
        dab(px, py, q * 1.25, '255,70,8', 0.1);
        if (t < 0.8) dab(px, py + 6, q * 0.8, '255,130,20', 0.13);
        if (t < 0.5) dab(px, py + 10, q * 0.5, '255,215,110', 0.16);
      }
  const T = new THREE.CanvasTexture(c);
  if ('colorSpace' in T) T.colorSpace = THREE.SRGBColorSpace;
  else T.encoding = THREE.sRGBEncoding;
  T._keep = true;
  const m = new THREE.MeshBasicMaterial({
    map: T,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  m.userData.shared = true;
  // a sheet of flame that is seen from its edge fades out, or it stands there as a thin line
  m.onBeforeCompile = sh => {
    sh.vertexShader =
      'varying float vFlat;\n' +
      sh.vertexShader.replace(
        '#include <project_vertex>',
        '#include <project_vertex>\n  vFlat = abs(dot(normalize(normalMatrix * vec3(0., 0., 1.)), normalize(mvPosition.xyz)));',
      );
    sh.fragmentShader =
      'varying float vFlat;\n' +
      sh.fragmentShader.replace(
        '#include <map_fragment>',
        '#include <map_fragment>\n  diffuseColor.rgb *= smoothstep(.1, .55, vFlat);',
      );
  };
  return (gl.mats[id] = m);
}
function flameGL(P, w, h, g, one) {
  const out = [];
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(
      gl.geo.plane || (gl.geo.plane = Object.assign(new THREE.PlaneGeometry(1, 1), { userData: { shared: true } })),
      flameMat(one),
    );
    m.scale.set(i === 1 ? -w : w, h, 1);
    m.position.set(P.x, P.y + h * 0.47, P.z);
    m.rotation.y = (i * Math.PI) / 3 + 0.3;
    m.renderOrder = 3;
    g.add(m);
    out.push(m);
  }
  return out;
}
/* trees, bushes, hedges, beds and palms with real leaves: the backdrop's own trees at the piece's spot and size, and cards cut from the same leaf picture for the
   rest. Until the picture is here (or with ?env=0) the piece is drawn from its faces like any other. */
function leafMat() {
  if (gl.mats.leaf) return gl.mats.leaf;
  const m = new THREE.MeshStandardMaterial({
    map: envA.scen.tree_0.find(p => p.leaf).mat.map,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    vertexColors: true,
    roughness: 0.85,
  });
  m.onBeforeCompile = sh => {
    skyShade(sh, m);
    sh.fragmentShader = sh.fragmentShader.replace(
      '#include <normal_fragment_begin>',
      'float faceDirection = 1.0; vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;',
    );
  }; // both sides of a card are lit as the outside of the bush
  m.userData.shared = true;
  return (gl.mats.leaf = m);
}
const LEAF = [0.03, 0.505, 0.345, 1],
  SPRAY = i => [0.523, 0.13 + i * 0.147, 0.98, 0.268 + i * 0.147]; // u0, v0, u1, v1: the broad leaves, and one of the five needle sprays
function leafMesh(Q) {
  const p = [],
    n = [],
    c = [],
    t = [];
  for (const q of Q)
    for (const i of [0, 1, 2, 0, 2, 3]) {
      p.push(q.p[i].x, q.p[i].y, q.p[i].z);
      const v = q.n[i] || q.n;
      n.push(v.x, v.y, v.z);
      c.push(q.c[0], q.c[1], q.c[2]);
      t.push(q.t[i][0], q.t[i][1]);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(t, 2));
  const m = new THREE.Mesh(g, leafMat());
  m.castShadow = m.receiveShadow = true;
  return m;
}
// one card of leaves at a, facing out along N, stem towards the ground, size z, turned by a
function leafCard(a, N, z, rnd, k, flat = 0.55) {
  const j = v => ({
      x: v.x + (rnd() - 0.5) * flat * 2,
      y: v.y + (rnd() - 0.5) * flat * 2,
      z: v.z + (rnd() - 0.5) * flat * 2,
    }),
    f = norm(j(N)),
    up0 = norm({ x: (rnd() - 0.5) * 1.1, y: 1, z: (rnd() - 0.5) * 1.1 }),
    r = norm(cross(up0, f)),
    u = cross(f, r),
    at = (x, y) => add(add(a, r, x * z), u, y * z),
    [u0, v0, u1, v1] = LEAF,
    m = rnd() < 0.5;
  const g = k * (0.82 + rnd() * 0.36);
  return {
    p: [at(-0.5, -0.45), at(0.5, -0.45), at(0.5, 0.4), at(-0.5, 0.4)],
    n: N,
    c: [g * (0.95 + rnd() * 0.15), g, g * 0.92],
    t: [
      [m ? u1 : u0, v1],
      [m ? u0 : u1, v1],
      [m ? u0 : u1, v0],
      [m ? u1 : u0, v0],
    ],
  };
}
function greenGL(o, g) {
  if (!envA || !envA.scen || !envA.scen.tree_0) return false;
  const dm = propDims(o),
    rnd = hashRnd(o.id),
    F = yawFrame({ x: o.x, y: 0, z: o.z }, o.yaw || 0),
    W = dm.w / 2,
    D = dm.d / 2,
    H = dm.h,
    Q = [],
    solid = [],
    dk = { rgb: [0.016, 0.03, 0.01] };
  if (o.type === 'tree' || o.type === 'pine') {
    const v = Math.floor(rnd() * 3),
      tree = o.type === 'tree',
      wide = tree ? 1.3 : 2.7,
      a = (o.yaw || 0) * DEG;
    const put = (part, mat, turn, k, dy) => {
      const m = new THREE.Mesh(part.geo, mat);
      m.position.set(o.x, 0, o.z);
      m.rotation.y = a + turn;
      m.scale.set(dm.w * wide * k, (H * dy) / (tree ? 1.03 : 0.94), dm.d * wide * k);
      m.castShadow = m.receiveShadow = true;
      g.add(m);
    };
    for (const part of envA.scen[`${o.type}_${v}`])
      if (!part.leaf || !tree) {
        if (!part.leaf && !part.set) {
          part.set = part.mat.clone();
          delete part.set.userData.out;
        }
        put(part, part.leaf ? leafMat() : part.set, 0, 1, 1);
      }
    if (!tree) {
      for (const part of envA.scen[`pine_${(v + 1) % 3}`]) if (part.leaf) put(part, leafMat(), 2.2, 0.9, 0.985);
      return true;
    } // a second set of branches over the same trunk: up close one is thin
    // the crown: leaf cards in proportion over a few round masses at the ends of the boughs
    const R = W * 1.28,
      B = [[0, 0.8, 0, 0.78, 0.17]];
    for (let i = 0; i < 6; i++) {
      const t = (i / 6) * Math.PI * 2 + rnd() * 0.5,
        q = 0.42 + rnd() * 0.12;
      B.push([Math.cos(t) * q, 0.62 + rnd() * 0.17, Math.sin(t) * q, 0.5 + rnd() * 0.12, 0.115 + rnd() * 0.03]);
    }
    B.forEach(([x, y, z, r, h], b) => {
      const n = b ? 34 : 62;
      for (let i = 0; i < n; i++) {
        const e = 1 - ((i + 0.5) / n) * 1.8,
          w = Math.sqrt(Math.max(0, 1 - e * e)),
          t = i * 2.39996 + b,
          q = 0.72 + rnd() * 0.24,
          N = norm({ x: Math.cos(t) * w + x * 0.7, y: e * 0.8 + 0.3, z: Math.sin(t) * w + z * 0.7 }),
          py = y + e * h * q;
        Q.push(
          leafCard(
            fp3(F, (x + Math.cos(t) * w * r * q) * R, py * H, (z + Math.sin(t) * w * r * q) * R),
            fv3(F, N.x, N.y, N.z),
            0.3 * R + 0.12,
            rnd,
            0.42 + 0.55 * clamp((py - 0.5) / 0.42, 0, 1),
            0.75,
          ),
        );
      }
      mSphere(solid, fp3(F, x * R, y * H, z * R), Math.min(r * R, h * H) * 0.46, dk, 6);
    });
  } else if (o.type === 'bush') {
    const n = 120,
      z = Math.min(W, D, H) * 0.82;
    for (let i = 0; i < n; i++) {
      const y = 1 - ((i + 0.5) / n) * 1.55,
        r = Math.sqrt(Math.max(0, 1 - y * y)),
        a = i * 2.39996,
        q = 0.74 + rnd() * 0.16,
        N = norm({ x: Math.cos(a) * r, y: y + 0.25, z: Math.sin(a) * r });
      Q.push(
        leafCard(
          fp3(F, Math.cos(a) * r * W * q, H * (0.43 + (y * 0.43 * q) / 0.82), Math.sin(a) * r * D * q),
          fv3(F, N.x, N.y, N.z),
          z,
          rnd,
          0.55 + 0.5 * clamp((y + 0.6) / 1.4, 0, 1),
        ),
      );
    }
    mLoft(
      solid,
      F,
      [
        [0, 0.3],
        [0.12, 0.55],
        [0.35, 0.66],
        [0.6, 0.6],
        [0.78, 0.36],
        [0.86, 0.02],
      ].map(([y, r]) => ringY(y * H, W * r, D * r, 0, 0, 2, 16)),
      dk,
    );
  } else if (o.type === 'hedge') {
    const side = [
        [2 * W, H, [0, 0, 1]],
        [2 * W, H, [0, 0, -1]],
        [2 * D, H, [1, 0, 0]],
        [2 * D, H, [-1, 0, 0]],
        [2 * W, 2 * D, [0, 1, 0]],
      ],
      z = 0.27;
    for (const [a, b, N] of side) {
      const nx = Math.max(2, Math.round(a / 0.135)),
        ny = Math.max(2, Math.round(b / 0.135));
      for (let i = 0; i < nx; i++)
        for (let j = 0; j < ny; j++) {
          const u = ((i + 0.5 + (rnd() - 0.5) * 0.7) / nx) * a - a / 2,
            v = ((j + 0.5 + (rnd() - 0.5) * 0.7) / ny) * b,
            q = -0.05 + rnd() * 0.02;
          const P = N[1] ? [u, H + q, v - D] : N[2] ? [u, v, N[2] * (D + q)] : [N[0] * (W + q), v, u];
          Q.push(
            leafCard(fp3(F, ...P), fv3(F, N[0], N[1] + 0.2, N[2]), z, rnd, N[1] ? 1.02 : 0.5 + (0.45 * v) / b, 0.34),
          );
        }
    }
    mBox(solid, F, -W + 0.07, 0, -D + 0.07, W - 0.07, H - 0.07, D - 0.07, dk);
  } else if (o.type === 'flowerbed') {
    propFaces({ ...o, bare: 1 }).forEach(f => solid.push(f));
    const n = Math.round(W * 90);
    for (let i = 0; i < n; i++) {
      const x = (rnd() * 2 - 1) * (W - 0.12),
        z = (rnd() * 2 - 1) * (D - 0.1);
      Q.push(leafCard(fp3(F, x, H * 0.8 + rnd() * 0.06, z), fv3(F, x * 0.4, 1, z), 0.19, rnd, 0.75, 0.9));
    }
    const pal = [
      [0.85, 0.1, 0.12],
      [0.95, 0.75, 0.12],
      [0.9, 0.35, 0.55],
      [0.92, 0.9, 0.88],
      [0.55, 0.25, 0.7],
    ];
    for (let i = 0; i < Math.round(W * 26); i++) {
      const x = (rnd() * 2 - 1) * (W - 0.11),
        z = (rnd() * 2 - 1) * (D - 0.09),
        y = H * 0.93 + rnd() * 0.09,
        r = 0.026 + rnd() * 0.014,
        c = pal[Math.floor(rnd() * 5)];
      mLoft(
        solid,
        F,
        [
          [y - 0.012, 0.2],
          [y, 0.75],
          [y + 0.012, 1],
          [y + 0.009, 0.7],
          [y + 0.004, 0.3],
        ].map(([yy, k]) =>
          ringY(yy, r * k, r * k, x, z, 2, 10).map(([a, b, e], j) => [
            x + (a - x) * (j % 2 ? 0.72 : 1.1),
            b,
            z + (e - z) * (j % 2 ? 0.72 : 1.1),
          ]),
        ),
        { rgb: c, two: true },
      );
      mSphere(solid, fp3(F, x, y + 0.006, z), r * 0.3, { rgb: [0.85, 0.6, 0.08] }, 4);
    }
  } else {
    propFaces({ ...o, bare: 1 }).forEach(f => solid.push(f));
    const top = [(0.28 * W) / 1.2, H - (0.75 * H) / 6, 0],
      n = 26; // a palm: each frond is a needle spray along an arc, folded along its rib
    for (let i = 0; i < n; i++) {
      const a = i * 2.39996 + rnd() * 0.25,
        c = Math.cos(a),
        sn = Math.sin(a),
        e = i / n,
        L = W * (1.35 + rnd() * 0.3),
        up = 0.95 - e * 1.25,
        [u0, v0, u1, v1] = SPRAY(i % 5),
        vm = (v0 + v1) / 2,
        w = (0.34 * W) / 1.2,
        k = 0.62 + rnd() * 0.35,
        at = (t, s) => {
          const y = up * L * t - (0.62 + 0.2 * e) * L * t * t,
            ww = w * Math.min(1, 0.35 + t * 2.2) * (1 - 0.45 * t * t);
          return fp3(
            F,
            top[0] + c * L * t * 0.95 - sn * s * ww,
            top[1] + 0.08 + y - Math.abs(s) * ww * 0.55,
            top[2] + sn * L * t * 0.95 + c * s * ww,
          );
        };
      for (let q = 0; q < 9; q++)
        for (const s of [-1, 1]) {
          const t0 = q / 9,
            t1 = (q + 1) / 9,
            N = fv3(F, c * 0.25 - sn * s * 0.35, 0.9, sn * 0.25 + c * s * 0.35),
            V = s < 0 ? v0 : v1;
          Q.push({
            p: [at(t0, 0), at(t1, 0), at(t1, s), at(t0, s)],
            n: norm(N),
            c: [k * 1.25, k * 1.3, k * 0.7],
            t: [
              [u0 + (u1 - u0) * t0, vm],
              [u0 + (u1 - u0) * t1, vm],
              [u0 + (u1 - u0) * t1, V],
              [u0 + (u1 - u0) * t0, V],
            ],
          });
        }
    }
  }
  glMeshes(solid, true).forEach(m => g.add(m));
  g.add(leafMesh(Q));
  return true;
}
const GREENS = new Set(['tree', 'pine', 'bush', 'hedge', 'flowerbed', 'palm']);
// a piece from the catalogue → its model at its spot, turn and size; false = not available (yet), its face list is drawn instead
function propGL(o, g, rec = {}) {
  if (gl && PROPS_ON && GREENS.has(o.type) && greenGL(o, g)) return true;
  if (gl && PROPS_ON && o.type === 'fireplace') {
    glMeshes(propFaces({ ...o, bare: 1 }), true).forEach(m => g.add(m));
    const F = yawFrame({ x: o.x, y: 0, z: o.z }, o.yaw || 0);
    rec.flames = flameGL(fp3(F, 0, 0.16 * (o.sh ?? 1), 0.02), 0.5 * (o.sx ?? 1), 0.46 * (o.sh ?? 1), g);
    return true;
  }
  if (!PROPS_ON || !gl || !PROP_GLB.has(o.type)) return false;
  const S = propSrc[o.type];
  if (!S || S.state === 'error') {
    propLoad(o.type);
    return false;
  }
  if (S.state !== 'ready') return false;
  const F = yawFrame({ x: o.x, y: 0, z: o.z }, o.yaw || 0),
    sx = o.sx ?? 1,
    sd = o.sd ?? 1,
    sh = o.sh ?? 1,
    M = new THREE.Matrix4();
  M.set(
    F.r.x * sx,
    F.u.x * sh,
    F.f.x * sd,
    F.P.x,
    F.r.y * sx,
    F.u.y * sh,
    F.f.y * sd,
    F.P.y,
    F.r.z * sx,
    F.u.z * sh,
    F.f.z * sd,
    F.P.z,
    0,
    0,
    0,
    1,
  );
  const q = PROPS[o.type].lamp,
    shine = q && q.glow && (o.lit !== undefined || PH_PROPS.includes(o.type)) ? q.glow : {}; // a lamp of an old project keeps the look it had
  S.parts.forEach(p => {
    const lit = shine[p.mat.name] !== undefined,
      mesh = new THREE.Mesh(p.geo, lit ? lampMat(p.mat) : tintMat(o, p));
    mesh.matrixAutoUpdate = false;
    mesh.matrix.copy(M);
    mesh.castShadow = !p.emit;
    mesh.receiveShadow = true;
    g.add(mesh);
    if (lit) (rec.lit = rec.lit || []).push(mesh);
  });
  if (o.type === 'campfire')
    rec.flames = flameGL(fp3(F, 0, 0.1 * sh, 0), 0.62 * sh, 0.85 * sh, g); // the scan is the pit alone
  else if (q && q.flame)
    rec.flames = flameGL(
      fp3(F, (PH_PROPS.includes(o.type) ? -1 : 1) * q.at[0] * sx, q.at[1] * sh, q.at[2] * sd),
      q.flame[0] * sh,
      q.flame[1] * sh,
      g,
      q.flame[1] < 0.2,
    );
  return true;
}
// what shiny things mirror: out of doors the sky as it stands over the scene (its sun is left to the sunlight), inside a plain room, lighter above; the last few are kept
const pmrem = () => gl.pmrem || (gl.pmrem = new THREE.PMREMGenerator(gl.R)); // one for good: its shaders are not made anew every time the light changes
const MIRROR = [];
function mirrorOf(L) {
  const m = gl.sky.material,
    key =
      envA && m.map
        ? [m.map.uuid, Math.round(m.map.offset.x * 24), Math.round(DOME_U.domeEl.value.x * 15)].join()
        : 'none';
  const at = MIRROR.findIndex(q => q[0] === key);
  if (at >= 0) return MIRROR[at][1].texture;
  const S = new THREE.Scene(),
    g = new THREE.Group(),
    plain =
      key === 'none' &&
      new THREE.Mesh(new THREE.SphereGeometry(20, 16, 12), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
  g.scale.x = -1;
  S.add(g);
  g.add(plain || new THREE.Mesh(gl.sky.geometry, m));
  const c0 = m.color.clone(),
    s0 = DOME_U.domeCol.value.clone(),
    G = pmrem();
  let T;
  m.color.setRGB(1, 1, 1);
  DOME_U.domeCol.value.setRGB(0, 0, 0);
  try {
    T = G.fromScene(S, 0, 1, 600);
  } finally {
    m.color.copy(c0);
    DOME_U.domeCol.value.copy(s0);
    if (plain) {
      plain.geometry.dispose();
      plain.material.dispose();
    }
  }
  MIRROR.unshift([key, T]);
  while (MIRROR.length > 3) MIRROR.pop()[1].dispose();
  return T.texture;
}
// Indoors: the room itself, looked at from its middle all round, with its windows, lamps and sunlit patches as bright as they are (cd/m²). Looked at anew when the set or its light changes, not while something is dragged; people and gear are left out
const PROBES = [];
function roomProbe(L, s) {
  const F = L.F,
    R = L.inside;
  if (!L.refl || !F || !R) return null;
  if (!R.box) {
    let a = 1e9,
      b = 1e9,
      c = -1e9,
      d = -1e9;
    for (let i = 0; i < F.lab.length; i++)
      if (F.lab[i] === R.id) {
        const x = i % F.nx,
          z = (i - x) / F.nx;
        a = Math.min(a, x);
        c = Math.max(c, x);
        b = Math.min(b, z);
        d = Math.max(d, z);
      }
    R.box = [F.x0 + a * F.a, F.z0 + b * F.a, F.x0 + (c + 1) * F.a, F.z0 + (d + 1) * F.a];
  }
  const f3 = v => v.map(q => +q.toPrecision(3)).join(),
    key = [
      F.v,
      R.id,
      gl.keys.stat,
      gl.keys.fix,
      thumbN,
      f3(L.envCol),
      L.env.sky,
      L.env.sun,
      L.sunDir ? f3([L.sunDir.x, L.sunDir.y, L.sunDir.z]) : '',
      L.lights.map(l => f3([...l.col, l.I0])).join('|'),
      gl.sky.material.map ? gl.sky.material.map.uuid : '',
    ].join(';');
  const at = PROBES.findIndex(q => q.key === key);
  if (at >= 0) return PROBES[at];
  if (PACE.rough && PROBES[0]) return PROBES[0];
  const y0 = F.base,
    y1 = F.base + R.h,
    P = { x: R.x, y: y0 + Math.min(1.35, R.h * 0.55), z: R.z },
    hide = ['cam', 'figs', 'heat', 'ghost', 'grid'].map(k => gl.parts[k]).filter(Boolean),
    was = hide.map(g => g.visible),
    w0 = gl.work.intensity,
    rt = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType }),
    cam = new THREE.CubeCamera(0.12, 300, rt),
    G = pmrem(),
    sh = gl.R.shadowMap.needsUpdate;
  hide.forEach(g => {
    g.visible = false;
  });
  gl.work.intensity = 0;
  showCuts([], {}, false);
  ceilingShown(true);
  stageOut(null);
  SKY_U.envK.value = 0;
  let T;
  try {
    cam.position.set(-P.x, P.y, P.z);
    cam.updateMatrixWorld();
    gl.R.shadowMap.needsUpdate = true;
    cam.update(gl.R, gl.scene);
    T = G.fromCubemap(rt.texture);
  } finally {
    hide.forEach((g, i) => {
      g.visible = was[i];
    });
    gl.work.intensity = w0;
    gl.R.shadowMap.needsUpdate = sh || true;
    rt.dispose();
  }
  const b = R.box,
    e = { key, T, A: [-b[2], y0, b[1]], B: [-b[0], y1, b[3]], P: [-P.x, P.y, P.z] };
  PROBES.unshift(e);
  while (PROBES.length > 3) PROBES.pop().T.dispose();
  return e;
}
function propEnvSet(L) {
  const U = SKY_U,
    pr = gl.probe,
    avg = c => (c[0] + c[1] + c[2]) / 3,
    pm = pr ? pr.T.texture : mirrorOf(L);
  U.envK.value = pr
    ? 1
    : (avg(L.refl || L.envCol.map(v => v * L.env.sky)) / Math.PI) *
      (L.refl || !gl.sky.material.map ? 1 : gl.sky.material.userData.k || 1);
  U.roomA.value.set(...(pr ? pr.A : [1, 1, 1]));
  U.roomB.value.set(...(pr ? pr.B : [0, 0, 0]));
  if (pr) U.roomP.value.set(...pr.P);
  U.roomK.value = L.refl ? (avg(L.envIn) * L.env.sky) / Math.max(1e-6, avg(L.refl)) : 1;
  gl.scene.environment = pm;
  const m = gl.mats.glass;
  if (m.envMap !== pm) {
    if (!m.envMap) m.needsUpdate = true;
    m.envMap = pm;
  }
  m.envMapIntensity = 2;
} // both faces of the pane mirror
/* ---------- camera gear and light housings / stands modelled in Blender (assets/blender/build_gear.py, build_fixtures.py): camera body, lens, matte box, rods, follow focus, fluid
   head, tripod spider and legs, dolly and its column, remote head, telescopic crane base, drone. The rigs change shape with every shot,
   so rigFaces / camFaces stay the authority on where each part goes: while the 3-D view builds the rig, they hand each part's frame to
   gearSink instead of drawing it, and the parts are placed (and stretched: legs, column, rods, lens) here. Until the file arrives, when a
   rig is flagged red as out of range, or with ?props=0, the face-list rig is drawn as before. ---------- */
var gearSink = null; // set only while the 3-D view builds the rig (see gearBuild); the 2-D views never see it
let gearA = null,
  gearBusy = false;
function gearLoad() {
  if (gearA || gearBusy || !gl || !PROPS_ON) return;
  gearBusy = true;
  Promise.all([gltfLoadLib(), propTexLoad()])
    .then(async ([L, T]) => {
      const parts = {};
      let lost = null;
      for (const f of ['gear', 'fixtures']) {
        let glb;
        try {
          glb = await new L.GLTFLoader().loadAsync('props/' + f + '.glb' + PROP_V);
          await surfNeed(T, [glb]);
        } catch (e) {
          lost = e;
          continue;
        }
        glb.scene.updateMatrixWorld(true); // one missing file does not take the other along
        glb.scene.traverse(o => {
          if (!o.isMesh) return;
          let top = o;
          while (top.parent && top.parent !== glb.scene) top = top.parent;
          const m = top.name.match(/^([gf])_(\w+)/);
          if (!m) return;
          const k = m[1] === 'g' ? m[2] : 'f_' + m[2];
          const g = geoRGB(o.geometry.clone());
          g.applyMatrix4(o.matrixWorld);
          g.userData.shared = true;
          propMat(o.material, T, true);
          (parts[k] = parts[k] || []).push({
            geo: g,
            mat: o.material,
            emit: /^emit|^glass_lens/.test(o.material.name || ''),
          });
        });
      }
      if (!Object.keys(parts).length) throw lost;
      gearA = parts;
      if (gl) {
        gl.keys.cam = null;
        gl.keys.fix = null;
      }
      renderAll();
    })
    .catch(e => console.warn('camera gear', e))
    .finally(() => {
      gearBusy = false;
    });
}
// a frame (P, r, u, f) with an offset in its own axes and a per-axis stretch → matrix
function gearM(F, t = [0, 0, 0], k = [1, 1, 1]) {
  const P = fp3(F, t[0], t[1], t[2]),
    M = new THREE.Matrix4();
  M.set(
    F.r.x * k[0],
    F.u.x * k[1],
    F.f.x * k[2],
    P.x,
    F.r.y * k[0],
    F.u.y * k[1],
    F.f.y * k[2],
    P.y,
    F.r.z * k[0],
    F.u.z * k[1],
    F.f.z * k[2],
    P.z,
    0,
    0,
    0,
    1,
  );
  return M;
}
// run a face builder with the sink open: parts it hands over are placed as models, the rest of its faces are drawn as before
function gearWith(fn, g, cast) {
  const put = [];
  gearLoad();
  const add = (k, M) => {
    if (!gearA || !gearA[k]) return false;
    put.push([gearA[k], M]);
    return true;
  };
  const prev = gearSink;
  gearSink = (k, F, o = {}) => {
    if (!gearA) return false;
    if (k === 'cam')
      return (
        add('cam', gearM(F)) &&
        add('lens', gearM(F, [0, 0, 0], [o.lr, o.lr, o.ll])) &&
        add('matte', gearM(F, [0, 0, o.mz])) &&
        add('rods', gearM(F, [0, 0, -0.22], [1, 1, 0.22 + o.mz])) &&
        add('ff', gearM(F, [0, 0, o.ll * 0.32]))
      );
    if (k === 'stand') {
      if (!gearA.f_sbase) return false;
      const at = y => yawFrame({ x: o.x, y, z: o.z }, 0);
      add('f_sbase', gearM(at(0), [0, 0, 0], [1, o.j / 0.5, 1]));
      add('f_slow', gearM(at(o.j - 0.06), [0, 0, 0], [1, Math.max(0.01, o.mid - o.j + 0.06), 1]));
      if (o.top - o.mid > 0.005) add('f_sup', gearM(at(o.mid), [0, 0, 0], [1, o.top - o.mid, 1]));
      return true;
    }
    if (k === 'car') {
      const S = propSrc.car;
      if (!S || S.state !== 'ready') {
        propLoad('car');
        return false;
      }
      if (!S.crew)
        S.crew = S.parts.map(p => {
          if (!/^paint/.test(p.mat.name || '')) return p;
          const mat = p.mat.clone();
          mat.color.setRGB(0.014, 0.014, 0.015);
          mat.roughness = 0.6;
          return { ...p, mat };
        }); // a camera car is a dull black: it must not show in what it films
      put.push([S.crew, gearM(F)]);
      return true;
    }
    return add(k, gearM(F, o.t || [0, 0, 0], o.s || [o.sx ?? 1, o.sy ?? 1, o.sz ?? 1]));
  };
  let faces;
  try {
    faces = fn();
  } finally {
    gearSink = prev;
  }
  glMeshes(faces, cast).forEach(m => g.add(m));
  put.forEach(([parts, M]) =>
    parts.forEach(p => {
      const m = new THREE.Mesh(p.geo, p.mat);
      m.matrixAutoUpdate = false;
      m.matrix.copy(M);
      m.castShadow = cast && !p.emit;
      m.receiveShadow = true;
      g.add(m);
    }),
  );
}
function gearBuild(s, g) {
  gearWith(() => rigFaces(s).concat(camFaces(s)), g, true);
}
