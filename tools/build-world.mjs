/*
 * Developer tool (not part of the website).
 * Builds the flag files and map outlines used by the Countries, Flags and Continents categories.
 *
 *   node tools/build-world.mjs <flag-icons checkout> <ne_110m_admin_0_countries.geojson>
 *
 * Flags:  lipis/flag-icons (MIT)            -> assets/flags/xx.svg
 * Maps:   Natural Earth 110m (public domain) -> js/learn/mapdata.js
 */
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
const root = path.resolve(here, '..');
const [flagDir, geoFile] = process.argv.slice(2);
if (!flagDir || !geoFile) { console.error('Usage: node tools/build-world.mjs <flag-icons> <geojson>'); process.exit(1); }

// Read the country table from the app's own data file.
const RB = {};
new Function('RB', fs.readFileSync(path.join(root, 'js/learn/data/world.js'), 'utf8'))(RB);
const codes = RB.WORLD.map((r) => r[0]);

/* ---------- flags ---------- */
const flagOut = path.join(root, 'assets', 'flags');
fs.rmSync(flagOut, { recursive: true, force: true });
fs.mkdirSync(flagOut, { recursive: true });
let flagBytes = 0;
for (const c of codes) {
  const src = path.join(flagDir, 'flags', '4x3', c + '.svg');
  if (!fs.existsSync(src)) { console.error('missing flag', c); continue; }
  const svg = fs.readFileSync(src, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/>\s+</g, '><').replace(/(\.\d{2})\d+/g, '$1').trim();
  fs.writeFileSync(path.join(flagOut, c + '.svg'), svg);
  flagBytes += svg.length;
}
fs.writeFileSync(path.join(flagOut, 'LICENSE.txt'),
  'Flag artwork from flag-icons (https://github.com/lipis/flag-icons), MIT License, Copyright (c) 2013 Panayiotis Lipiridis.\n');
console.log('flags:', codes.length, Math.round(flagBytes / 1024) + ' KB');

/* ---------- maps ---------- */
const geo = JSON.parse(fs.readFileSync(geoFile, 'utf8'));
const r1 = (n) => Math.round(n * 10) / 10;
const polysOf = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates);
const ringArea = (ring) => { let a = 0; for (let i = 0; i < ring.length - 1; i++) a += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1]; return Math.abs(a / 2); };
// Douglas–Peucker line simplification (tolerance in the same units as the points)
function simplify(pts, tol) {
  if (pts.length < 8) return pts;
  const f = pts[0], l = pts[pts.length - 1];
  if (f[0] === l[0] && f[1] === l[1]) { // closed ring: split at the point farthest from the start
    let far = 1, best = -1;
    for (let i = 1; i < pts.length - 1; i++) { const d = Math.hypot(pts[i][0] - f[0], pts[i][1] - f[1]); if (d > best) { best = d; far = i; } }
    return simplify(pts.slice(0, far + 1), tol).concat(simplify(pts.slice(far), tol).slice(1));
  }
  const keep = new Array(pts.length).fill(false);
  keep[0] = keep[pts.length - 1] = true;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    let max = 0, idx = -1;
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const len = Math.hypot(bx - ax, by - ay) || 1e-9;
    for (let i = a + 1; i < b; i++) {
      const dist = Math.abs((by - ay) * pts[i][0] - (bx - ax) * pts[i][1] + bx * ay - by * ax) / len;
      if (dist > max) { max = dist; idx = i; }
    }
    if (max > tol && idx > 0) { keep[idx] = true; stack.push([a, idx], [idx, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const bboxSize = (ring) => { const xs = ring.map((p) => p[0]), ys = ring.map((p) => p[1]); return Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)); };
const centroid = (ring) => ring.reduce((s, p) => [s[0] + p[0] / ring.length, s[1] + p[1] / ring.length], [0, 0]);

// Continents on a flat world map (equirectangular), one path per continent.
const contPaths = {};
const W = 360, H = 150; // latitude 85N .. 65S shown (+ Antarctica handled below)
const cx = (lon) => lon + 180;
const cy = (lat) => 90 - lat;
for (const f of geo.features) {
  const cont = f.properties.CONTINENT;
  if (!cont || /Seven seas/i.test(cont)) continue;
  let d = '';
  for (const poly of polysOf(f.geometry)) {
    const ring = poly[0];
    if (bboxSize(ring) < 2) continue;
    const pts = simplify(ring.map((p) => [cx(p[0]), cy(p[1])]), 0.45);
    if (pts.length < 4) continue;
    d += 'M' + pts.map((p) => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z';
  }
  if (cont === 'Antarctica') {
    // Polar view (centered on the South Pole), 200x200 box
    let ant = '';
    for (const poly of polysOf(f.geometry)) {
      const pts = simplify(poly[0].filter((p) => p[1] > -89.9).map((p) => { const r = ((p[1] + 90) / 35) * 90, t = (p[0] * Math.PI) / 180; return [100 + r * Math.sin(t), 100 - r * Math.cos(t)]; }), 0.5);
      if (pts.length > 3) ant += 'M' + pts.map((p) => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z';
    }
    contPaths.AntarcticaPolar = ant;
  }
  contPaths[cont] = (contPaths[cont] || '') + d;
}
console.log('continents:', Object.keys(contPaths).join(', '), Object.values(contPaths).reduce((s, p) => s + p.length, 0) + ' chars');

// Country silhouettes: main landmass(es) fitted into a 200-unit box.
const countries = {};
for (const row of RB.WORLD) {
  const code = row[0].toUpperCase();
  const f = geo.features.find((x) => x.properties.ISO_A2_EH === code || x.properties.ISO_A2 === code);
  if (!f) { console.error('no outline for', code, row[1]); continue; }
  const polys = polysOf(f.geometry).map((p) => ({ p, area: ringArea(p[0]), c: centroid(p[0]) })).sort((a, b) => b.area - a.area);
  const main = polys[0];
  const keep = polys.filter((x) => x.area >= main.area * 0.03 && Math.hypot(x.c[0] - main.c[0], x.c[1] - main.c[1]) < 38);
  const midLat = keep.reduce((s, x) => s + x.c[1], 0) / keep.length;
  const k = Math.cos((midLat * Math.PI) / 180);
  const pts = keep.flatMap((x) => x.p[0]);
  const minX = Math.min(...pts.map((p) => p[0] * k)), maxX = Math.max(...pts.map((p) => p[0] * k));
  const minY = Math.min(...pts.map((p) => -p[1])), maxY = Math.max(...pts.map((p) => -p[1]));
  const s = 200 / Math.max(maxX - minX, maxY - minY);
  const w = (maxX - minX) * s, h = (maxY - minY) * s;
  let d = '';
  for (const x of keep) {
    const ring = x.p[0].map((p) => [(p[0] * k - minX) * s, (-p[1] - minY) * s]);
    const pts = simplify(ring, 0.5);
    d += 'M' + pts.map((p) => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z';
  }
  countries[row[0]] = { d, w: r1(w), h: r1(h) };
}

const out =
  '/* Generated by tools/build-world.mjs — Natural Earth (public domain) outlines. */\n' +
  'window.RB = window.RB || {};\n' +
  'RB.MAPS = ' + JSON.stringify({ continents: contPaths, countries }) + ';\n';
fs.writeFileSync(path.join(root, 'js', 'learn', 'mapdata.js'), out);
console.log('mapdata.js', Math.round(out.length / 1024) + ' KB, countries:', Object.keys(countries).length);
