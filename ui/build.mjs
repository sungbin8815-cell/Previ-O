// Builds the Astryx layer the app loads: dist/previo-ui.js (React, Astryx components, the bridge) and dist/previo-ui.css
// (Astryx base styles, the lens theme, the bridge styles). Run `npm install` once, then `npm run build`; commit dist/.
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
mkdirSync('dist', { recursive: true });
await build({ entryPoints: ['src/main.jsx'], bundle: true, minify: true, format: 'esm', target: 'es2022', jsx: 'automatic',
  outfile: 'dist/previo-ui.js', define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'none', logLevel: 'warning' });
const css = ['node_modules/@astryxdesign/core/dist/astryx.css', 'src/themes/lens/lens.css', 'src/bridge.css'].map(f => `/* ${f} */\n` + readFileSync(f, 'utf8')).join('\n');
// Safari before 17.5 knows neither light-dark() nor @scope, and an iPhone that stopped at iOS 16 would lose every colour and shape of the theme. The app is dark only and has one theme, so both
// are written out here: the dark half of each pair, with the light half behind it for paper, and the theme's rules without their scope (every host carries the attribute the scope asked for)
const end = (s, i, a, b) => { for (let n = 0; i < s.length; i++) if (s[i] === a) n++; else if (s[i] === b && !--n) return i; throw new Error('no end to ' + s.slice(i, i + 60)); };
const half = (v, dark) => { for (let i; (i = v.indexOf('light-dark(')) >= 0;) { const a = i + 10, e = end(v, a, '(', ')'); let n = 0, c = a + 1; while (c < e && (n || v[c] !== ',')) { n += (v[c] === '(') - (v[c] === ')'); c++; }
  v = v.slice(0, i) + (dark ? v.slice(c + 1, e) : v.slice(a + 1, c)).trim() + v.slice(e + 1); } return v; };
function plain(s) {
  for (let i; (i = s.indexOf('light-dark(')) >= 0;) { const a = s.lastIndexOf('{', i), e = end(s, a, '{', '}'), rule = s.slice(a + 1, e), to = s.slice(Math.max(s.lastIndexOf('}', a), s.lastIndexOf('{', a - 1)) + 1, a).replace(/\/\*[\s\S]*?\*\//g, '').split(';').pop().trim();
    if (!to || /\*\/|\/\*|^(from|to|\d+%)/.test(to)) throw new Error('no selector for ' + s.slice(i, i + 60));
    s = s.slice(0, a + 1) + half(rule, true) + '}@media print{' + to + '{' + rule.split(';').filter(d => d.includes('light-dark(')).map(d => half(d, false).trim()).join(';') + '}}' + s.slice(e + 1); }
  for (let i; (i = s.indexOf('@scope (')) >= 0;) { const root = s.slice(i + 8, end(s, i + 7, '(', ')')), a = s.indexOf('{', i), e = end(s, a, '{', '}'); s = s.slice(0, i) + s.slice(a + 1, e).replaceAll(':scope', root) + s.slice(e + 1); }
  return s; }
writeFileSync('dist/previo-ui.css', plain(css));
for (const f of ['dist/previo-ui.js', 'dist/previo-ui.css']) console.log(f, Math.round(readFileSync(f).length / 1024), 'KB');
