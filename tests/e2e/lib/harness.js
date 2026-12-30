// Opens PREVIO in a real browser for the e2e tests. The repo is served from a local server on a free port. The app carries its own
// libraries and fonts (vendor/): whatever it asks of an outside server is refused and listed in `outside`.
const { chromium, devices } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../..');
const OUT = path.resolve(__dirname, '../out'); fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html', '.mjs': 'application/javascript', '.wasm': 'application/wasm', '.css': 'text/css', '.js': 'application/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.vrm': 'model/gltf-binary',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.hdr': 'application/octet-stream', '.webmanifest': 'application/manifest+json' };

let srv = null, up = null, down = false, users = 0; // one server for all browsers a file has open at the same time
// the network goes away (and comes back): the server drops every request, the browser keeps what it has
const cut = off => { down = off; };
// loopback only: the whole repo (with .git) is served while the tests run
function serve(withServer) { if (!up) {
  srv = http.createServer((q, r) => { if (down) return q.destroy(); const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (!(f + path.sep).startsWith(ROOT + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  up = new Promise(res => srv.listen(0, '127.0.0.1', () => res(srv.address().port))); }
  return up.then(port => withServer ? { srv, port } : port); }

const stopServer = () => { if (--users > 0) return; users = 0; if (srv) { srv.close(); srv = up = null; } down = false; };
async function open(opts = {}) {
  users++; const at = await serve(); let b;
  try { b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }); } catch (e) { stopServer(); throw e; }
  try { return await start(b, at, opts); } catch (e) { await b.close().catch(() => {}); stopServer(); throw e; } }
async function start(b, at, opts) {
  const ctx = await b.newContext({ ...(opts.device ? devices[opts.device] : { viewport: opts.viewport || { width: 1280, height: 800 } }), serviceWorkers: opts.sw ? 'allow' : 'block' }); // sw: the test needs the worker that keeps files for a time without a network
  const p = await ctx.newPage(), errs = [];
  // a shot given one of the moves with the end that belongs to it, as projects made with the former list of moves hold it
  await p.addInitScript(() => { window.pickMove = m => { kfReset(); const s = cur(); s.move = m; s.end = m === 'static' ? null : autoEnd(s, m); kindSeen.set(s, moveKind(s)); changed(true, true); }; });
  // a computer with a touch screen: the mouse viewport, but (any-pointer:coarse) matches
  if (opts.touch) await (await ctx.newCDPSession(p)).send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  const outside = []; if (!opts.sw) await p.route(u => /^https?:$/.test(u.protocol) && u.hostname !== 'localhost', rt => { outside.push(rt.request().url()); return rt.abort().catch(() => {}); });
  p.on('pageerror', e => errs.push('pageerror: ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR/.test(m.text())) errs.push('console: ' + m.text().slice(0, 200)); });
  await p.goto(`http://localhost:${at}/index.html` + (opts.q || ''), { waitUntil: 'load' }); await p.waitForTimeout(1500);
  // a click aimed at the app's hidden control lands on the Astryx component drawn in its place
  const axTarget = sel => p.evaluateHandle(sel => { const el = document.querySelector(sel); if (!el || !window.PREVIO_UI) return el;
    const reg = PREVIO_UI.reg; if (reg.has(el)) return reg.get(el).host.querySelector('button, [role=slider], input') || el;
    const grp = el.parentElement && reg.get(el.parentElement);
    // a choice drawn as a camera-menu value (‹ value ›, the list behind it) picks that option the way its list does
    if (grp && grp.host.querySelector('.ax-step')) return { step: true };
    if (grp) { const items = [...el.parentElement.querySelectorAll(':scope > button')].filter(b => getComputedStyle(b).display !== 'none' && !b.hidden);
      const ax = grp.host.querySelectorAll('[role=radio], [role=tab], button'); return ax[items.indexOf(el)] || el; } return el; }, sel);
  // a panel that has just opened draws its components a moment later: the click waits for the drawn one
  const drawn = sel => p.waitForFunction(sel => { const el = document.querySelector(sel); if (!el || !window.PREVIO_UI) return true; const g = PREVIO_UI.reg.get(el) || (el.parentElement && PREVIO_UI.reg.get(el.parentElement)); return !g || !!g.host.querySelector('button, [role=slider], input, select'); }, sel, { timeout: 8000 }).catch(() => {});
  const click0 = p.click.bind(p); p.click = async (sel, o) => { if (/^[#.\[a-z]/i.test(sel)) await drawn(sel); const t = await axTarget(sel);
    if (await t.evaluate(x => !!(x && x.step))) { await p.waitForSelector(sel, { state: 'attached' }); return p.evaluate(sel => document.querySelector(sel).click(), sel); }
    const h = t.asElement(); if (h && await h.evaluate(e => !!e.closest('.ax-host'))) return h.click(o); return click0(sel, o); };
  const close = b.close.bind(b); let shut = false; b.close = async () => { await close(); if (!shut) { shut = true; stopServer(); } };
  return { b, p, errs, outside }; }

module.exports = { open, serve, cut, OUT };
