// one-off: make a project with the pre-redesign app (8e0fef0) and dump its file and its browser storage
const fs = require('fs'), path = require('path');
const { open } = require('../lib/harness');
(async () => {
  const { b, p, errs } = await open({ viewport: { width: 1440, height: 900 }, q: '' });
  await p.goto(p.url().replace('index.html', 'old-8e0fef0.html')); await p.waitForTimeout(3000);
  const out = await p.evaluate(async () => {
    setUiMode('pro'); newProject('옛 카페 씬', 'film'); await new Promise(r => setTimeout(r, 800));
    const s1 = state.shots[1]; s1.f = 85; s1.N = 1.4; s1.focus = 'AF'; s1.afT = 'B'; s1.action = '옛 버전에서 쓴 액션'; s1.dialogue = '“안녕, 오랜만이야.”'; s1.note = '렌즈 85, 조리개 1.4';
    s1.lights = [...(s1.lights || []), { id: 'Lx', fx: 'cob300', mod: 'dome', role: 'key', x: -1.5, y: 2.1, z: -1.2, dim: 0.7 }];
    state.set.props.push({ id: 'Px', type: 'table', x: 0.6, z: -0.6, yaw: 30 });
    state.set.sun = { ...state.set.sun, on: true, hour: 18.2, month: 10 };
    state.title = '옛 카페 씬'; state.aspect = '2.39:1';
    await saveProject(); await new Promise(r => setTimeout(r, 500));
    const file = packProject();
    const db = await new Promise(res => { const rq = indexedDB.open('frameconti', 1); rq.onsuccess = () => res(rq.result); });
    const kv = await new Promise(res => { const t = db.transaction('kv'), st = t.objectStore('kv'), o = {}; const c = st.openCursor(); c.onsuccess = () => { const r = c.result; if (r) { o[r.key] = r.value; r.continue(); } else res(o); }; });
    const ls = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); ls[k] = localStorage.getItem(k); }
    return { file, kv, ls, projId, aspects: ASPECTS.map(a => a.k) };
  });
  fs.writeFileSync(path.join(__dirname, 'pre-redesign.previo'), out.file);
  fs.writeFileSync(path.join(__dirname, 'pre-redesign-storage.json'), JSON.stringify({ made: 'PREVIO 8e0fef0 (2026-11-23), before the redesign', projId: out.projId, idb: out.kv, localStorage: out.ls }));
  console.log(out.projId, Object.keys(out.kv), Object.keys(out.ls), out.aspects.join(','), errs);
  await b.close();
})();
