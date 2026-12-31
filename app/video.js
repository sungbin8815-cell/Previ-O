/* ---------- the whole storyboard as a film (내보내기 › 영상 MP4): every shot for its own length, its camera move and the people's moves in it.
   Each frame is drawn by itself and then encoded (WebCodecs), so a slow computer takes longer but no frame is lost. H.264 where the browser has it (Safari, Chrome), VP9 otherwise. ---------- */
const vid = { on: null, blob: null, url: '' };
// an MP4 file round the encoded frames: S: [{ d: bytes, key, pts (frame number) }] in the order they were encoded
function mp4File(S, { w, h, fps, codec, desc }) {
  const TS = Math.round(fps * 1000),
    D = 1000,
    n = S.length;
  const u8 = v => [v & 255],
    u16 = v => [(v >> 8) & 255, v & 255],
    u32 = v => [v >>> 24, (v >>> 16) & 255, (v >>> 8) & 255, v & 255],
    str = s => [...s].map(c => c.charCodeAt(0)),
    zero = k => Array(k).fill(0);
  const box = (t, ...p) => {
      const b = p.flat(),
        L = b.length + 8;
      return [...u32(L), ...str(t), ...b];
    },
    full = (t, v, f, ...p) => box(t, u8(v), [(f >> 16) & 255, (f >> 8) & 255, f & 255], ...p),
    M = [...u32(65536), ...zero(12), ...u32(65536), ...zero(12), ...u32(0x40000000)];
  const entry = [
    ...zero(6),
    ...u16(1),
    ...zero(16),
    ...u16(w),
    ...u16(h),
    ...u32(0x480000),
    ...u32(0x480000),
    ...zero(4),
    ...u16(1),
    ...zero(32),
    ...u16(24),
    255,
    255,
  ];
  const sd =
    codec === 'vp9'
      ? box('vp09', entry, full('vpcC', 1, 0, [0, 40, (8 << 4) | (1 << 1), 1, 1, 1], u16(0)))
      : box('avc1', entry, box('avcC', [...desc]));
  const keys = S.flatMap((s, i) => (s.key ? [i + 1] : [])),
    late = S.map((s, i) => s.pts - i),
    cts = late.some(Boolean)
      ? full(
          'ctts',
          1,
          0,
          u32(n),
          late.flatMap(v => [...u32(1), ...u32((v * D) | 0)]),
        )
      : [];
  const moov = at =>
    box(
      'moov',
      full('mvhd', 0, 0, zero(8), u32(TS), u32(n * D), u32(65536), u16(256), zero(10), M, zero(24), u32(2)),
      box(
        'trak',
        full('tkhd', 0, 3, zero(8), u32(1), zero(4), u32(n * D), zero(16), M, u32(w * 65536), u32(h * 65536)),
        box(
          'mdia',
          full('mdhd', 0, 0, zero(8), u32(TS), u32(n * D), u16(0x55c4), u16(0)),
          full('hdlr', 0, 0, zero(4), str('vide'), zero(12), str('Video'), [0]),
          box(
            'minf',
            full('vmhd', 0, 1, zero(8)),
            box('dinf', full('dref', 0, 0, u32(1), full('url ', 0, 1))),
            box(
              'stbl',
              full('stsd', 0, 0, u32(1), sd),
              full('stts', 0, 0, u32(1), u32(n), u32(D)),
              full('stss', 0, 0, u32(keys.length), keys.flatMap(u32)),
              cts,
              full('stsc', 0, 0, u32(1), u32(1), u32(n), u32(1)),
              full(
                'stsz',
                0,
                0,
                u32(0),
                u32(n),
                S.flatMap(s => u32(s.d.length)),
              ),
              full('stco', 0, 0, u32(1), u32(at)),
            ),
          ),
        ),
      ),
    );
  const head = box('ftyp', str('isom'), u32(512), str('isomiso2mp41')),
    size = S.reduce((a, s) => a + s.d.length, 0),
    start = head.length + moov(0).length + 8;
  return new Blob([new Uint8Array([...head, ...moov(start), ...u32(size + 8), ...str('mdat')]), ...S.map(s => s.d)], {
    type: 'video/mp4',
  });
}
// the long side is 1280; both sides even, as the encoders want them
function vidSize() {
  const a = aspectV(),
    e = v => Math.round(v / 2) * 2;
  return a >= 1 ? [1280, e(1280 / a)] : [e(1280 * a), 1280];
}
async function vidCodec(w, h, fps) {
  if (!window.VideoEncoder || !window.VideoFrame) return null;
  for (const [kind, codec, more] of [
    ['avc', 'avc1.640028', { avc: { format: 'avc' } }],
    ['avc', 'avc1.4d0028', { avc: { format: 'avc' } }],
    ['vp9', 'vp09.00.40.08', {}],
  ]) {
    const c = { codec, width: w, height: h, framerate: fps, bitrate: 8e6, ...more };
    try {
      if ((await VideoEncoder.isConfigSupported(c)).supported) return { kind, c };
    } catch (e) {}
  }
  return null;
}
const vidLen = () => state.shots.reduce((a, s) => a + Math.max(1, s.dur || 3), 0);
// say(done 0–1) is called as it goes; job.stop ends it early (→ null)
async function makeVideo(say, job) {
  const fps = fpsNow(),
    [w, h] = vidSize(),
    q = await vidCodec(w, h, fps);
  if (!q) throw new Error('no encoder');
  await draftReady();
  const S = [],
    cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext('2d');
  let desc = null,
    bad = null;
  const total = state.shots.reduce((a, s) => a + Math.round(Math.max(1, s.dur || 3) * fps), 0);
  const enc = new VideoEncoder({
    output: (c, m) => {
      const d = new Uint8Array(c.byteLength);
      c.copyTo(d);
      S.push({ d, key: c.type === 'key', pts: Math.round((c.timestamp * fps) / 1e6) });
      const x = m && m.decoderConfig && m.decoderConfig.description;
      if (x) desc = new Uint8Array(x.buffer ? x.buffer.slice(x.byteOffset, x.byteOffset + x.byteLength) : x);
    },
    error: e => {
      bad = e;
    },
  });
  enc.configure(q.c);
  let i = 0,
    last = performance.now();
  try {
    for (const s of canon(() => JSON.parse(JSON.stringify(state.shots)))) {
      const n = Math.round(Math.max(1, s.dur || 3) * fps);
      for (let k = 0; k < n; k++, i++) {
        if (job.stop) return null;
        if (bad) throw bad;
        if (!k || s.end)
          renderShot(ctx, w, h, s.end ? shotAt(s, ease(s, n > 1 ? k / (n - 1) : 0)) : s, {
            labels: false,
            move: false,
            blur: state.blur,
            lit: state.lit !== false,
            slot: 'video',
          });
        const f = new VideoFrame(cv, { timestamp: Math.round((i * 1e6) / fps), duration: Math.round(1e6 / fps) });
        enc.encode(f, { keyFrame: !k || k % ((fps * 2) | 0) === 0 });
        f.close();
        while (enc.encodeQueueSize > 6 && !bad) await new Promise(r => setTimeout(r, 4));
        if (performance.now() - last > 60) {
          say((i + 1) / total);
          await new Promise(r => setTimeout(r));
          last = performance.now();
        }
      }
    }
    await enc.flush();
    if (bad) throw bad;
    return mp4File(S, { w, h, fps, codec: q.kind, desc });
  } finally {
    try {
      enc.close();
    } catch (e) {}
    if (gl)
      for (const k of Object.keys(gl.rts))
        if (/video~?$/.test(k)) {
          gl.rts[k].dispose();
          delete gl.rts[k];
        }
  }
}
function vidShow(at) {
  $('#vidMake').hidden = at !== 'make';
  $('#vidDone').hidden = at !== 'done';
  $('#vidT').textContent = at === 'done' ? '영상이 다 됐어요' : '영상 만드는 중';
}
async function exportVideo() {
  if (vid.on) return;
  kfReset();
  if (play) stopPlay();
  if (!window.VideoEncoder)
    return toast('이 브라우저는 영상을 만들 수 없어요 · 최신 크롬이나 사파리에서 열어 주세요', { ms: 5000 });
  const job = (vid.on = { stop: false }),
    bar = $('#vidBar'),
    from = performance.now();
  $('#vidModal').hidden = false;
  vidShow('make');
  bar.style.width = '0';
  $('#vidSay').textContent = `${state.shots.length}컷 · ${mmss(vidLen())}`;
  $('#vidStop').focus({ preventScroll: true });
  try {
    const b = await makeVideo(v => {
      bar.style.width = (v * 100).toFixed(1) + '%';
      const left = (((performance.now() - from) / v) * (1 - v)) / 1000;
      $('#vidSay').textContent =
        `${Math.round(v * 100)}%${v > 0.05 ? ` · ${left < 60 ? Math.max(1, Math.ceil(left)) + '초' : Math.ceil(left / 60) + '분'} 남음` : ''}`;
    }, job);
    if (!b) return vidClose();
    vid.blob = b;
    URL.revokeObjectURL(vid.url);
    vid.url = URL.createObjectURL(b);
    const v = $('#vidPlay');
    v.src = vid.url;
    v.style.aspectRatio = aspectV();
    vidShow('done');
    $('#vidInfo').textContent =
      `${state.shots.length}컷 · ${mmss(vidLen())} · ${vidSize().join('×')} · ${fpsNow()}fps · ${(b.size / 1048576).toFixed(1)}MB`;
    $('#vidSave').focus({ preventScroll: true });
  } catch (e) {
    console.warn(e);
    vidClose();
    toast('영상을 만들지 못했어요 · 최신 크롬이나 사파리에서 다시 해 보세요', { ms: 5000 });
  } finally {
    vid.on = null;
  }
}
function vidClose() {
  if (vid.on) vid.on.stop = true;
  $('#vidModal').hidden = true;
  const v = $('#vidPlay');
  v.pause();
  v.removeAttribute('src');
  v.load();
  if (vid.url) URL.revokeObjectURL(vid.url);
  vid.url = '';
  vid.blob = null;
}
$('#vidBtn').onclick = () => {
  xMenu(false);
  exportVideo();
};
$('#vidStop').onclick = $('#vidClose').onclick = vidClose;
$('#vidSave').onclick = () => {
  if (vid.blob) saveBlob(vid.blob, fileName().replace(/\.previo$/, '') + ' 영상.mp4');
};
document.addEventListener(
  'keydown',
  e => {
    if ($('#vidModal').hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopImmediatePropagation();
      vidClose();
    } else if (!e.target.closest('#vidModal')) {
      e.preventDefault();
      e.stopImmediatePropagation();
    } else e.stopPropagation();
  },
  true,
);
