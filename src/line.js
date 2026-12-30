import { ROUTES } from './route.js';
import { clamp, lerp, smooth, curve, fbm2, rng } from './util.js';

/* 단면 (m). u는 진행 방향 오른쪽이 +. 1층은 차도와 인도, 2층은 인도 위 하늘길 */
export const ROAD = [-7.4, 6.0], WALKL = -12.2, WALKR = 18.4, VERGE = 27;
export const TA = 10.4, TB = 14.0, DH = 5.7, RAIL = 0.34, PLAT = 1.06; // 선로 두 줄의 자리, 상판 높이, 레일 윗면, 승강장(레일 윗면부터)
export const HALF = 23; // 승강장 길이의 절반
export const TUN = { c: 2.6, w: 16.8, h: 14.6 };

/* 어디쯤이 어떤 동네인지 */
const ZONES = {
  A: [[0, 'edge'], [290, 'apt'], [500, 'shop'], [840, 'down'], [1400, 'campus'], [1610, 'shop'], [1840, 'works'], [2090, 'park'], [2320, 'farm'], [2700, 'hill'], [3170, 'farm'], [3400, 'park'], [3650, 'farm'], [4080, 'park'], [4430, 'new'], [5010, 'new'], [5560, 'aptn'], [5930, 'edge']],
  B: [[0, 'gov'], [430, 'park'], [560, 'down'], [900, 'shop'], [1180, 'apt'], [1410, 'village'], [1520, 'hill'], [1840, 'park'], [2030, 'farm'], [2330, 'shop'], [2520, 'new'], [2980, 'gov']],
};
const TUNNEL = { A: [2800, 3060], B: [1570, 1775] };
export const TOWN = { edge: 0.25, apt: 1, shop: 1, down: 1, campus: 0.7, works: 0.75, park: 0, farm: 0, hill: 0, village: 0.35, new: 1, aptn: 1, gov: 1 };
const HILLY = { edge: 26, apt: 0, shop: 0, down: 0, campus: 5, works: 2, park: 6, farm: 14, hill: 64, village: 20, new: 0, aptn: 3, gov: 0 };
const RW = { 갑천: 26, 유등천: 18, 대전천: 15, 대동천: 9, 금강: 76 };

export class Line {
  constructor(id) {
    const R = (this.R = ROUTES[id]); this.id = id; this.len = R.len; this.ds = R.ds; const n = (this.n = R.pts.length / 2);
    const X = (this.X = new Float32Array(n)), Z = (this.Z = new Float32Array(n)), K = (this.K = new Float32Array(n)), TX = (this.TX = new Float32Array(n)), TZ = (this.TZ = new Float32Array(n));
    for (let i = 0; i < n; i++) { X[i] = R.pts[i * 2]; Z[i] = R.pts[i * 2 + 1]; }
    for (let i = 0; i < n; i++) { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), dx = X[b] - X[a], dz = Z[b] - Z[a], l = Math.hypot(dx, dz) || 1; TX[i] = dx / l; TZ[i] = dz / l; }
    for (let i = 0; i < n; i++) { const a = Math.max(0, i - 2), b = Math.min(n - 1, i + 2); let d = Math.atan2(TZ[b], TX[b]) - Math.atan2(TZ[a], TX[a]); d = Math.atan2(Math.sin(d), Math.cos(d)); K[i] = d / ((b - a) * this.ds || 1); } // +는 오른쪽으로 굽음
    this.st = R.st.map((s, i) => ({ ...s, i, name: s.name === '세종 맥도날드 DT점' ? '봉안리' : s.name, en: s.land === 'mcd' ? 'Bongan-ri' : s.en.replace(/\s*Stn\.|\s*IC$/, '') }));
    this.tun = TUNNEL[id]; this.zones = ZONES[id];
    // 높낮이: 역은 평평하게, 역 사이가 길수록 오르내림
    const r = rng(id === 'A' ? 21 : 34), P = [[0, 0]]; let g = 0; this.st.forEach((s, i) => { if (i) { const gap = s.s - this.st[i - 1].s; g = clamp(g + (r() - 0.5) * 0.030 * Math.max(0, gap - 70), -1.6, 7); if (gap > 700) for (let q = this.st[i - 1].s + 220; q < s.s - 200; q += 230) P.push([q, this.inTun(q) || this.inTun(q + 90) || this.inTun(q - 90) ? 9 : (r() - 0.35) * 9]); } P.push([s.s - 34, g], [s.s + 34, g]); }); P.push([this.len, g]);
    P.sort((a, b) => a[0] - b[0]); const gf0 = curve(P);
    const Q = [[0, 0]]; this.st.forEach((s, i) => { const nx = this.st[i + 1]; Q.push([s.s - 36, 0], [s.s + 36, 0]); if (nx) { const gap = nx.s - s.s; if (gap > 230) for (let q = s.s + 110; q < nx.s - 100; q += 130) Q.push([q, this.tun && q > this.tun[0] - 130 && q < this.tun[1] + 130 ? 0 : clamp((gap - 200) / 160, 0, 1) * (0.6 + r() * 2.6)]); } }); Q.push([this.len, 0]); Q.sort((a, b) => a[0] - b[0]); const xf0 = curve(Q);
    const G = (this.G = new Float32Array(n)), H = (this.H = new Float32Array(n)); const E = new Float32Array(n), fix = new Uint8Array(n); for (let i = 0; i < n; i++) { const s = i * this.ds; G[i] = gf0(s); E[i] = xf0(s); fix[i] = this.st.some((q) => Math.abs(q.s - s) < 32) ? 1 : 0; }
    const ease = (A, max) => { for (let it = 0; it < 2600; it++) { let m = 0; for (let i = 1; i < n - 1; i++) { m = Math.max(m, Math.abs(A[i + 1] - A[i])); if (!fix[i]) A[i] = A[i] * 0.2 + (A[i - 1] + A[i + 1]) * 0.4; } if (it > 60 && m < max * this.ds) break; } };
    ease(G, 0.02); ease(E, 0.013); for (let i = 0; i < n; i++) H[i] = G[i] + DH + E[i]; this.gf = (s) => { const q = clamp(s / this.ds, 0, n - 1.001), i = Math.floor(q); return lerp(G[i], G[i + 1], q - i); };
    // 물길
    this.rivers = R.water.filter((w) => RW[w.name]).map((w) => { const p = []; for (let i = 0; i < w.p.length; i += 2) p.push([w.p[i], w.p[i + 1]]); let q = p; for (let k = 0; k < 3; k++) { const o = [q[0]]; for (let i = 0; i < q.length - 1; i++) { const a = q[i], b = q[i + 1]; o.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } o.push(q[q.length - 1]); q = o; } return { name: w.name, half: RW[w.name] / 2, p: q, x: [] }; });
    this.cross = [];
    for (const w of this.rivers) { for (let i = 0; i < n - 1; i++) for (let j = 0; j < w.p.length - 1; j++) { const t = hitT(X[i], Z[i], X[i + 1], Z[i + 1], w.p[j], w.p[j + 1]); if (t !== null) { const s = (i + t) * this.ds; w.x.push(s); this.cross.push({ s, w, half: w.half }); } } w.lv = (w.x.length ? Math.min(...w.x.map((s) => this.gf(s))) : 0) - 3.1; }
    this.cross = this.cross.filter((c) => !this.st.some((s) => Math.abs(s.s - c.s) < 40 && c.w.half < 14)).sort((a, b) => a.s - b.s);
    // 가까운 선로점 찾기용 격자
    this.cell = 60; this.grid = new Map(); for (let i = 0; i < n; i++) { const k = Math.floor(X[i] / 60) + ':' + Math.floor(Z[i] / 60); let a = this.grid.get(k); if (!a) this.grid.set(k, (a = [])); a.push(i); }
    // 건널목(네거리)
    this.xs = []; for (let s = 60; s < this.len - 60; s += 20) { const z = this.zone(s); if (TOWN[z] < 0.9) continue; if (this.xs.length && s - this.xs[this.xs.length - 1] < 130) continue; if (this.st.some((q) => Math.abs(q.s - s) < 52)) continue; if (this.cross.some((c) => Math.abs(c.s - s) < c.half + 30)) continue; if (Math.abs(this.kAt(s)) > 0.008) continue; this.xs.push(s); }
    let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < n; i++) { a = Math.min(a, X[i]); b = Math.max(b, X[i]); c = Math.min(c, Z[i]); d = Math.max(d, Z[i]); } this.box = { x0: a, x1: b, z0: c, z1: d };
  }
  inTun(s, m = 0) { return !!this.tun && s > this.tun[0] - m && s < this.tun[1] + m; }
  zone(s) { let z = this.zones[0][1]; for (const [a, k] of this.zones) { if (s >= a) z = k; else break; } return z; }
  mixZ(s, T, w = 60) { let v = 0; for (let i = -2; i <= 2; i++) v += T[this.zone(clamp(s + i * w * 0.5, 0, this.len))]; return v / 5; }
  at(s, o = {}) {
    const q = clamp(s / this.ds, 0, this.n - 1.001), i = Math.floor(q), t = q - i, j = i + 1, over = s < 0 ? s : s > this.len ? s - this.len : 0;
    let x = lerp(this.X[i], this.X[j], t), z = lerp(this.Z[i], this.Z[j], t), tx = lerp(this.TX[i], this.TX[j], t), tz = lerp(this.TZ[i], this.TZ[j], t); const l = Math.hypot(tx, tz); tx /= l; tz /= l; if (over) { x += tx * over; z += tz * over; }
    o.x = x; o.z = z; o.tx = tx; o.tz = tz; o.g = lerp(this.G[i], this.G[j], t); o.h = lerp(this.H[i], this.H[j], t); o.k = lerp(this.K[i], this.K[j], t); o.gr = (this.H[j] - this.H[i]) / this.ds; o.a = Math.atan2(-tz, tx); return o;
  }
  kAt(s) { const q = clamp(s / this.ds, 0, this.n - 1.001), i = Math.floor(q); return lerp(this.K[i], this.K[i + 1], q - i); }
  pt(s, u, o) { o = this.at(s, o); o.px = o.x - o.tz * u; o.pz = o.z + o.tx * u; return o; }
  /* 어떤 땅의 자리에서 가장 가까운 선로점: [s, u] */
  near(x, z, reach = 2) {
    const cx = Math.floor(x / 60), cz = Math.floor(z / 60); let b = 1e18, bi = -1;
    for (let a = -reach; a <= reach; a++) for (let c = -reach; c <= reach; c++) { const L = this.grid.get(cx + a + ':' + (cz + c)); if (L) for (const i of L) { const dx = this.X[i] - x, dz = this.Z[i] - z, d = dx * dx + dz * dz; if (d < b) { b = d; bi = i; } } }
    if (bi < 0) return null; const dx = x - this.X[bi], dz = z - this.Z[bi]; return { s: bi * this.ds + dx * this.TX[bi] + dz * this.TZ[bi], u: -dx * this.TZ[bi] + dz * this.TX[bi], d: Math.sqrt(b) };
  }
  clear(x, z, r) { const n = this.near(x, z, Math.ceil(r / 60)); return !n || n.d > r; }
  river(x, z, cap = 60) { let b = 1e9, w = null; for (const v of this.rivers) for (let i = 0; i < v.p.length - 1; i++) { const a = v.p[i], c = v.p[i + 1], dx = c[0] - a[0], dz = c[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz), 0, 1), d = Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) - v.half; if (d < b) { b = d; w = v; } } return b < cap ? { d: b, w } : null; }
  /* 땅 높이 */
  land(x, z, q = this.near(x, z, 3)) {
    const s = q ? clamp(q.s, 0, this.len) : 0, au = q ? Math.abs(q.u - (q.u > 0 ? 0 : 0)) : 400, g = q ? this.gf(s) : 1.5, hill = q ? this.mixZ(s, HILLY, 90) : 10;
    let h = g * (1 - smooth(120, 420, au)) + 1.5 * smooth(120, 420, au); const m = Math.max(0, fbm2(x * 0.0052 + 3.1, z * 0.0052 - 8.4, 4) * 0.9 + 0.36); h += m * hill * smooth(30, 170, au) + m * 46 * smooth(210, 520, au);
    let low = 0; if (au < VERGE + 5) { low = 0.75; }
    if (q && this.inTun(q.s, -11)) { const e = Math.min(q.s - this.tun[0], this.tun[1] - q.s); h = g + 19 + smooth(0, 70, e) * 16 + fbm2(x * 0.02, z * 0.02, 3) * 9 + m * 20 * smooth(40, 170, au); low = 0; }
    else if (q && this.inTun(q.s, 46)) { const e = Math.max(this.tun[0] - q.s, q.s - this.tun[1]), k = 1 - smooth(-12, 46, e); h = Math.max(h, g + smooth(VERGE - 1, VERGE + 34, au) * 30 * k); }
    const w = this.river(x, z, 26); if (w) { const cov = q && this.st.some((t) => Math.abs(t.s - q.s) < 40) && au < 70 && w.w.half < 14; if (!cov) { const b = w.w.lv - 1.6, k = smooth(20, -2, w.d); h = lerp(h, b, k); if (k > 0.05) low = Math.max(low, 0.2); } }
    return h - low;
  }
}
function hitT(ax, az, bx, bz, p, q) { const rx = bx - ax, rz = bz - az, sx = q[0] - p[0], sz = q[1] - p[1], d = rx * sz - rz * sx; if (Math.abs(d) < 1e-9) return null; const t = ((p[0] - ax) * sz - (p[1] - az) * sx) / d, u = ((p[0] - ax) * rz - (p[1] - az) * rx) / d; return t >= 0 && t < 1 && u >= 0 && u < 1 ? t : null; }
/* 열차 치수: 세 칸, 칸마다 한쪽에 문 두 개 */
export const CAR = 12.6, GAP = 0.6, CARS = [CAR + GAP, 0, -(CAR + GAP)], TLEN = CAR * 3 + GAP * 2, DOORX = [3.3, -3.3], DOORS = CARS.flatMap((c) => DOORX.map((d) => c + d));
