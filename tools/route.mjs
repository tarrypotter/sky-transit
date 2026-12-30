/* 실측 정렬(route-geo)을 1:8로 키우고, 열차가 돌 수 있게 급한 굽이만 둥글려 src/route.js로 적는다 */
import { ROUTES } from './route-geo.mjs';
import { writeFileSync } from 'node:fs';
const K = 2, DS = 4, RMIN = 46, out = {};
const len = (P) => { const s = [0]; for (let i = 1; i < P.length; i++) s.push(s[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return s; };
const res = (P, ds) => { const s = len(P), L = s[s.length - 1], n = Math.round(L / ds), o = []; let j = 0; for (let i = 0; i <= n; i++) { const q = L * i / n; while (j < s.length - 2 && s[j + 1] < q) j++; const t = (q - s[j]) / (s[j + 1] - s[j] || 1); o.push([P[j][0] + (P[j + 1][0] - P[j][0]) * t, P[j][1] + (P[j + 1][1] - P[j][1]) * t]); } return o; };
const ext = (P, m) => { const a = P[0], b = P[6], c = P[P.length - 1], d = P[P.length - 7], u = (p, q) => { const l = Math.hypot(p[0] - q[0], p[1] - q[1]); return [(p[0] - q[0]) / l, (p[1] - q[1]) / l]; }, e = u(a, b), f = u(c, d); return [[a[0] + e[0] * m, a[1] + e[1] * m], ...P, [c[0] + f[0] * m, c[1] + f[1] * m]]; };
const curv = (R, i, w = 3) => { const a = R[Math.max(0, i - w)], b = R[i], c = R[Math.min(R.length - 1, i + w)]; if (i < 1 || i > R.length - 2) return 0; let d = Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0]); d = Math.atan2(Math.sin(d), Math.cos(d)); return d / (w * 2); };
for (const id in ROUTES) {
  const r = ROUTES[id]; let R = res(r.pts.map((p) => [p[0] * K, p[1] * K]), 2); const EXT = 170; R = res(ext(R, EXT), 2);
  for (let k = 0; k < 40; k++) { const Q = R.map((p) => p.slice()); for (let i = 1; i < R.length - 1; i++) for (const e of [0, 1]) Q[i][e] = R[i][e] * 0.5 + (R[i - 1][e] + R[i + 1][e]) * 0.25; R = Q; }
  let it = 0; for (; it < 6000; it++) { // 급한 곳만 되풀이해서 편다
    const W = new Float32Array(R.length); let bad = 0; for (let i = 4; i < R.length - 4; i++) if (Math.abs(curv(R, i)) > 1 / RMIN) { bad++; for (let j = -24; j <= 24; j++) if (W[i + j] !== undefined) W[i + j] = Math.max(W[i + j], 1 - Math.abs(j) / 25); }
    if (!bad) break; const Q = R.map((p) => p.slice()); for (let i = 1; i < R.length - 1; i++) if (W[i]) for (const e of [0, 1]) Q[i][e] = R[i][e] * (1 - W[i] * 0.5) + (R[i - 1][e] + R[i + 1][e]) * 0.25 * W[i]; R = Q; if (it % 60 === 59) R = res(R, 2);
  }
  R = res(R, DS / 2); const L = len(R), near = (x, z) => { let b = 1e9, s = 0; R.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - z); if (d < b) { b = d; s = L[i]; } }); return [s, b]; };
  let mn = 1e9; for (let i = 4; i < R.length - 4; i++) mn = Math.min(mn, 1 / Math.max(1e-6, Math.abs(curv(R, i))));
  const st = r.stations.map((s, i) => { let [q, off] = near(s.x * K, s.z * K); if (i === 0) q = EXT; if (i === r.stations.length - 1) q = L[L.length - 1] - EXT; return { name: s.name, en: s.en, s: +q.toFixed(1), land: s.land, off: +off.toFixed(0) }; });
  const P = res(R, DS), f = (v) => +v.toFixed(1), at = (s) => near(...((t) => { let j = 0; const S = len(r.pts); while (j < S.length - 2 && S[j + 1] < t) j++; return [r.pts[j][0] * K, r.pts[j][1] * K]; })(s))[0];
  out[id] = { id, name: `${r.stations[0].name} ↔ ${r.stations[r.stations.length - 1].name}`, km: id === 'A' ? 58.6 : 27.6, len: L[L.length - 1], ds: L[L.length - 1] / (P.length - 1), pts: P.flat().map(f), st: st.map(({ off, ...q }) => q), rivers: r.rivers.map((w) => ({ name: w.name, s: f(at(w.s)), w: w.w })), border: f(at(r.boundary.s)), water: r.water.map((w) => ({ name: w.name, w: w.w, p: w.pts.flat().map((v) => f(v * K)) })) };
  console.log(id, 'iter', it, 'len', out[id].len.toFixed(0), 'minR', mn.toFixed(1), st.map((s) => `${s.name} ${s.s} (${s.off})`).join(', '), JSON.stringify(out[id].rivers), out[id].border);
}
writeFileSync(new URL('../src/route.js', import.meta.url), `/* tools/route.mjs가 만든 파일. 실제 지도 좌표를 1:8로 줄인 노선 */\nexport const ROUTES = ${JSON.stringify(out)};\n`);
