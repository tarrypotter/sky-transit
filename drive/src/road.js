import { rng, clamp, lerp, smooth, fbm2, noise2 } from './util.js';

export const DS = 2;          // 길 표본 간격(m)
export const CHUNK = 96;      // 구간 길이(m)

/* 길은 언제나 -z 쪽으로 나아간다. 그래서 스스로 엉키지 않고 끝없이 이어진다. */
export const COURSES = {
  coast: {
    name: '해안길', limit: 60, lanes: 1, laneW: 3.5, median: 0, shoulder: 1.6, lamp: 0, maxTurn: 0.95,
    traffic: 0.5, tSpeed: 15, y0: 24, yMin: 11, yMax: 46, start: 0,
    seg(r, st) {
      const k = r();
      if (st.n % 9 === 7) return { len: r.range(150, 230), k: 0, g: 0, tag: 'tunnel' };
      if (st.n % 9 === 3) return { len: r.range(110, 170), k: r.sign() / 420, g: 0, tag: 'bridge' };
      if (k < 0.25) return { len: r.range(60, 150), k: 0, g: r.range(-0.03, 0.03) };
      const R = r.range(55, 210);
      return { len: Math.min(R * r.range(0.5, 1.15), 170), k: 1 / R, turn: true, g: r.range(-0.045, 0.045) };
    },
    profile(d, x, z, y) {
      const n = fbm2(x * 0.012, z * 0.012, 4);
      if (d > 0) {
        const cliff = smooth(0, 26 + n * 10, d);
        return lerp(y - 0.5, -7, cliff) + n * 3 * smooth(4, 14, d) * (1 - cliff);
      }
      const e = -d;
      return y + smooth(1.5, 9, e) * (3.2 + n * 3) + smooth(8, 70, e) * (26 + n * 22) + smooth(50, 300, e) * (60 + 50 * n);
    },
  },
  pass: {
    name: '고갯길', limit: 50, lanes: 1, laneW: 3.3, median: 0, shoulder: 1.1, lamp: 0, maxTurn: 1.06,
    traffic: 0.3, tSpeed: 11, y0: 300, yMin: 120, yMax: 700,
    seg(r, st) {
      const k = r();
      const up = Math.floor(st.s / 2600) % 2 ? -1 : 1;
      const g = up * r.range(0.03, 0.078);
      if (k < 0.16) return { len: r.range(50, 110), k: 0, g };
      if (k < 0.52) { const R = r.range(19, 32); return { len: R * r.range(1.5, 2.3), k: 1 / R, turn: true, g: g * 0.6, tag: 'hair' }; }
      const R = r.range(42, 120);
      return { len: R * r.range(0.6, 1.1), k: 1 / R, turn: true, g };
    },
    side(z) { return noise2(z * 0.0011, 3.7) > -0.1 ? 1 : -1; },
    profile(d, x, z, y) {
      const n = fbm2(x * 0.014, z * 0.014, 4), sd = noise2(z * 0.0016, 3.7);
      const flip = clamp(sd * 5, -1, 1);
      const q = d * flip, e = Math.abs(d);
      const upH = smooth(0.8, 7, e) * (2.6 + n * 2.4) + smooth(5, 60, e) * (24 + n * 16) + smooth(40, 280, e) * (90 + 70 * n);
      const dnH = -smooth(1.5, 16, e) * (4 + n * 2) - smooth(8, 80, e) * (30 + n * 14) - smooth(60, 300, e) * (40 - 70 * n);
      return y + (q > 0 ? lerp(0, dnH, Math.abs(flip)) : lerp(0, upH, Math.abs(flip)));
    },
  },
  highway: {
    name: '고속도로', limit: 110, lanes: 3, laneW: 3.6, median: 2.6, shoulder: 3.2, lamp: 0, maxTurn: 0.5,
    traffic: 1.5, tSpeed: 27, y0: 60, yMin: 40, yMax: 110,
    seg(r, st) {
      const m = st.n % 7;
      if (m === 4) return { len: r.range(520, 900), k: 0, g: 0, tag: 'tunnel' };
      if (m === 2) return { len: r.range(260, 420), k: r.sign() / 2600, g: 0, tag: 'bridge' };
      const R = r.range(750, 1900);
      return { len: r.range(240, 520), k: r() < 0.25 ? 0 : 1 / R, turn: true, g: r.range(-0.026, 0.026) };
    },
    profile(d, x, z, y) {
      const n = fbm2(x * 0.006, z * 0.006, 4), e = Math.abs(d), c = noise2(z * 0.004, d > 0 ? 9.1 : 2.3);
      return y + smooth(1, 14, e) * (c * 6 - 1.2) + smooth(20, 120, e) * (n * 20 + 4) + smooth(120, 420, e) * (55 + 80 * n);
    },
  },
  city: {
    name: '시내', limit: 50, lanes: 2, laneW: 3.2, median: 0, shoulder: 0.6, lamp: 32, maxTurn: 0.34,
    traffic: 1.6, tSpeed: 12.5, y0: 30, yMin: 22, yMax: 40, cross: 288,
    seg(r, st) {
      if (r() < 0.45) return { len: r.range(120, 260), k: 0, g: r.range(-0.012, 0.012) };
      const R = r.range(260, 620);
      return { len: r.range(70, 150), k: 1 / R, turn: true, g: r.range(-0.015, 0.015) };
    },
    profile(d, x, z, y) { return y + 0.02; },
  },
  forest: {
    name: '숲길', limit: 30, lanes: 1, laneW: 2.75, median: 0, shoulder: 0.5, lamp: 0, maxTurn: 1.0, dirt: true,
    traffic: 0, tSpeed: 6, y0: 200, yMin: 120, yMax: 420,
    seg(r, st) {
      if (r() < 0.22) return { len: r.range(30, 80), k: 0, g: r.range(-0.07, 0.07) };
      const R = r.range(20, 85);
      return { len: R * r.range(0.6, 1.3), k: 1 / R, turn: true, g: r.range(-0.09, 0.09) };
    },
    profile(d, x, z, y) {
      const n = fbm2(x * 0.02, z * 0.02, 4), e = Math.abs(d), t = noise2(z * 0.003, 5.1);
      return y + smooth(0.3, 3.5, e) * (0.35 + n * 0.8) + smooth(3, 30, e) * (n * 7 + (d > 0 ? t : -t) * 9) + smooth(30, 200, e) * ((d > 0 ? t : -t) * 40 + n * 30);
    },
  },
  desert: {
    name: '사막 협곡', kind: 'desert', limit: 80, lanes: 1, laneW: 3.6, median: 0, shoulder: 1.8, lamp: 0, maxTurn: 0.8, cls: 1, traffic: 0.4, ridge: 0.8, ridgeC: [0.34, 0.16, 0.10], fog: 0.75, cars: 4,
    tSpeed: 20, y0: 220, yMin: 170, yMax: 300,
    seg(r) { if (r() < 0.32) return { len: r.range(140, 380), k: 0, g: r.range(-0.045, 0.045) }; const R = r.range(110, 420); return { len: Math.min(R * r.range(0.45, 1), 260), k: 1 / R, turn: true, g: r.range(-0.05, 0.05) }; },
    profile(d, x, z, y) {
      const e = Math.abs(d), n = fbm2(x * 0.011, z * 0.011, 4), m = fbm2(x * 0.0036 + 7, z * 0.0036, 3), gate = smooth(0.05, 0.42, noise2(z * 0.0021, 11.3)); // 가끔 협곡이 길 바로 옆까지 다가온다
      const from = lerp(46, 7, gate), q = smooth(from, from + 9, e + n * 16) * smooth(-0.16, -0.02, m + gate * 0.4), q2 = smooth(from + 26, from + 38, e + n * 26) * smooth(-0.05, 0.1, m + gate * 0.25), q3 = smooth(from + 80, from + 98, e + n * 44) * smooth(0.02, 0.16, m + gate * 0.12);
      return y + smooth(0.5, 9, e) * (n * 1.6 - 0.5) + q * (15 + n * 7) + q2 * (22 + n * 9) + q3 * (36 + n * 16);
    },
  },
  snow: {
    name: '설산', kind: 'pass', snowy: 1, limit: 50, lanes: 1, laneW: 3.5, median: 0, shoulder: 1.3, lamp: 0, maxTurn: 1.02, cls: 1, traffic: 0.3, ridge: 2.1, ridgeC: [0.5, 0.56, 0.66], fog: 1, cars: 3,
    tSpeed: 11, y0: 1500, yMin: 1250, yMax: 2100,
    seg(r, st) { const k = r(), up = Math.floor(st.s / 2200) % 2 ? -1 : 1, g = up * r.range(0.025, 0.065); if (st.n % 11 === 6) return { len: r.range(120, 190), k: 0, g: 0, tag: 'tunnel' }; if (k < 0.24) return { len: r.range(70, 170), k: 0, g }; if (k < 0.44) { const R = r.range(24, 38); return { len: R * r.range(1.4, 2.1), k: 1 / R, turn: true, g: g * 0.6, tag: 'hair' }; } const R = r.range(60, 190); return { len: Math.min(R * r.range(0.6, 1.1), 170), k: 1 / R, turn: true, g }; },
    profile(d, x, z, y) {
      const n = fbm2(x * 0.012, z * 0.012, 5), sd = noise2(z * 0.0013, 21.7), flip = clamp(sd * 5, -1, 1), q = d * flip, e = Math.abs(d), rg = 1 - Math.abs(fbm2(x * 0.004 + 3, z * 0.004, 4)) * 2;
      const up = smooth(1, 9, e) * (2.4 + n * 2) + smooth(7, 70, e) * (30 + n * 18) + smooth(60, 340, e) * (150 + 130 * rg), dn = -smooth(1.5, 18, e) * (4 + n * 2) - smooth(9, 90, e) * (36 + n * 14) - smooth(70, 220, e) * 30 + smooth(230, 500, e) * (170 + 150 * rg);
      return y + (q > 0 ? lerp(0, dn, Math.abs(flip)) : lerp(0, up, Math.abs(flip)));
    },
  },
  bridge: {
    name: '바다 다리', kind: 'bridge', sea: 1, deep: [0.01, 0.105, 0.115], limit: 90, lanes: 2, laneW: 3.5, median: 2.2, shoulder: 2.4, lamp: 32, maxTurn: 0.5, cls: 2, rails: 1, traffic: 1, ridge: 0.45, fog: 0.75, cars: 10,
    tSpeed: 22, y0: 26, yMin: 20, yMax: 44,
    seg(r) { const R = r.range(700, 2200); return { len: r.range(260, 560), k: r() < 0.3 ? 0 : 1 / R, turn: true, g: r.range(-0.022, 0.022) }; },
    profile(d, x, z) { const e = Math.abs(d), n = fbm2(x * 0.0052 + 3, z * 0.0052, 4); return -9 + smooth(90, 210, e) * smooth(0.1, 0.4, n) * (30 + n * 70); },
  },
  blossom: {
    name: '벚꽃길', kind: 'country', petal: 1, limit: 50, lanes: 1, laneW: 3.2, median: 0, shoulder: 0.9, lamp: 0, maxTurn: 0.85, cls: 1, traffic: 0.4, ridge: 0.8, fog: 1.1, cars: 5,
    tSpeed: 11, y0: 60, yMin: 40, yMax: 95,
    seg(r) { if (r() < 0.3) return { len: r.range(90, 220), k: 0, g: r.range(-0.02, 0.02) }; const R = r.range(75, 260); return { len: Math.min(R * r.range(0.5, 1.1), 190), k: 1 / R, turn: true, g: r.range(-0.03, 0.03) }; },
    profile(d, x, z, y) { const e = Math.abs(d), n = fbm2(x * 0.01, z * 0.01, 4), s = d > 0 ? -1 : 1; return y + smooth(1, 8, e) * (n * 1.2 + s * 0.5) + smooth(14, 60, e) * (s > 0 ? 6 + n * 10 : -3.5 + n * 2) + smooth(70, 300, e) * (34 + 60 * n + s * 14); },
  },
  express: {
    name: '고가도로', kind: 'express', limit: 80, lanes: 3, laneW: 3.4, median: 1.4, shoulder: 1.6, lamp: 32, maxTurn: 0.55, cls: 2, rails: 1, glow: 1, traffic: 1.6, ridge: 0.75, fog: 1, cars: 14,
    tSpeed: 20, y0: 40, yMin: 32, yMax: 54, drop: 15,
    seg(r) { const R = r.range(300, 900); return { len: r.range(150, 340), k: r() < 0.25 ? 0 : 1 / R, turn: true, g: r.range(-0.03, 0.03) }; },
    profile(d, x, z, y) { return y - 15; },
  },
  field: {
    name: '유채꽃길', kind: 'field', sea: 1, deep: [0.01, 0.085, 0.12], limit: 60, lanes: 1, laneW: 3.3, median: 0, shoulder: 1.0, lamp: 0, maxTurn: 0.75, cls: 1, traffic: 0.4, ridge: 0.35, fog: 0.8, cars: 5,
    tSpeed: 14, y0: 26, yMin: 18, yMax: 44,
    seg(r) { if (r() < 0.3) return { len: r.range(100, 260), k: 0, g: r.range(-0.025, 0.025) }; const R = r.range(95, 330); return { len: Math.min(R * r.range(0.5, 1.05), 210), k: 1 / R, turn: true, g: r.range(-0.035, 0.035) }; },
    profile(d, x, z, y) { const e = Math.abs(d), n = fbm2(x * 0.008, z * 0.008, 4); if (d > 0) { const c = smooth(95, 190, e + n * 60); return lerp(y - 0.3 + n * 2.2 * smooth(2, 30, e) - smooth(10, 95, e) * 7, -7, c); } const o = fbm2(x * 0.0024 + 9, z * 0.0024, 2); return y + n * 2.4 * smooth(2, 30, e) + smooth(20, 160, e) * (6 + n * 6) + smooth(120, 420, e) * smooth(0, 0.35, o) * 130; },
  },
  track: {
    name: '시험장', limit: 0, lanes: 2, laneW: 4.5, median: 0, shoulder: 2.5, lamp: 0, maxTurn: 0.1, oneway: true,
    traffic: 0, tSpeed: 0, y0: 20, yMin: 19, yMax: 21,
    seg() { return { len: 2000, k: 0, g: 0 }; },
    profile(d, x, z, y) { const e = Math.abs(d), n = fbm2(x * 0.006, z * 0.006, 4); return y - 0.05 + smooth(150, 420, e) * (24 + 50 * n); },
  },
};

for (const k in COURSES) COURSES[k].id = k;

/* 실제 길: 공개 지도(오픈스트리트맵, 오버처)에서 뽑은 굽이, 높낮이, 건물 자리. 큰 방향만 펴서 이어 놓았다 */
const PR = (o) => ({ median: 0, lamp: 0, traffic: 1, y0: 0, ridge: 0.8, fog: 1, real: 1, ...o });
const PROFS = [
  PR({ key: 'r0', kind: 'city', limit: 30, lanes: 1, laneW: 3.2, shoulder: 0.6, lamp: 32, cls: 3, tSpeed: 8.5 }), PR({ key: 'r1', kind: 'city', limit: 50, lanes: 2, laneW: 3.2, shoulder: 0.6, lamp: 32, cls: 3, tSpeed: 12 }), PR({ key: 'r2', kind: 'city', limit: 50, lanes: 3, laneW: 3.2, shoulder: 0.6, lamp: 32, cls: 3, tSpeed: 13.5 }),
  PR({ key: 'r3', kind: 'highway', limit: 70, lanes: 2, laneW: 3.4, median: 1.6, shoulder: 1.8, cls: 2, tSpeed: 18 }), PR({ key: 'r4', kind: 'highway', limit: 80, lanes: 3, laneW: 3.4, median: 1.8, shoulder: 1.8, lamp: 32, cls: 2, tSpeed: 20 }),
  PR({ key: 'r5', kind: 'highway', limit: 100, lanes: 2, laneW: 3.6, median: 2.4, shoulder: 2.8, cls: 2, tSpeed: 26 }), PR({ key: 'r6', kind: 'highway', limit: 100, lanes: 3, laneW: 3.6, median: 2.4, shoulder: 2.8, cls: 2, tSpeed: 26 }), PR({ key: 'r7', kind: 'ramp', limit: 50, lanes: 1, laneW: 3.9, shoulder: 1.8, cls: 4, oneway: true, tSpeed: 13 }),
  PR({ key: 'r8', kind: 'highway', limit: 80, lanes: 3, laneW: 3.4, median: 5.6, shoulder: 1.8, lamp: 32, cls: 2, tSpeed: 20, bike: 1 }), // 가운데로 자전거길이 지나는 세종로
];
for (const q of PROFS) q.half = q.lanes * q.laneW + q.median / 2;
const GD = [-520, -300, -160, -80, -35, 35, 80, 160, 300, 520];
export class RealRoad {
  constructor(map) {
    this.map = map; this.id = 'real'; this.end = map.goal ? (map.p.length - 2) * CHUNK + 40 : map.len - 30; const N = Math.floor(map.len / DS) + 40, cum = (a) => { let v = 0; return a.map((q) => (v += q)); }, h = cum(map.h), y = cum(map.y), cub = (A, i, t) => { const n = A.length - 1, a = A[clamp(i - 1, 0, n)], b = A[clamp(i, 0, n)], c = A[clamp(i + 1, 0, n)], d = A[clamp(i + 2, 0, n)]; return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))); };
    this.X = new Float32Array(N); this.Y = new Float32Array(N); this.Z = new Float32Array(N); this.T = new Float32Array(N); this.K = new Float32Array(N); this.G = new Float32Array(N); let x = 0, z = 0; for (let i = 0; i < N; i++) { const f = i / 4, a = Math.floor(f), g = i / 8, b = Math.floor(g); this.T[i] = cub(h, a, f - a) / 1000; this.Y[i] = cub(y, b, g - b) / 10; }
    this.zones = map.z.map(([type, s0, s1]) => ({ type: type === 'under' ? 'tunnel' : type, under: type === 'under', s0, s1, dir: 0 })); this.D = new Float32Array(N); for (const q of this.zones) if (q.under) for (let i = Math.max(0, Math.floor((q.s0 - 140) / DS)); i < Math.min(N, (q.s1 + 140) / DS); i++) this.D[i] = Math.max(this.D[i], 6.4 * smooth(q.s0 - 136, q.s0 - 4, i * DS) * (1 - smooth(q.s1 + 4, q.s1 + 136, i * DS))); for (let i = 0; i < N; i++) this.Y[i] -= this.D[i]; for (let i = 0; i < N; i++) { const n = Math.min(i + 1, N - 1), p = Math.max(i - 1, 0); this.K[i] = (this.T[n] - this.T[p]) / ((n - p) * DS); this.G[i] = (this.Y[n] - this.Y[p]) / ((n - p) * DS); this.X[i] = x; this.Z[i] = z; const m = (this.T[i] + this.T[n]) / 2; x += Math.sin(m) * DS; z -= Math.cos(m) * DS; }
    this.xs = new Set(map.x); this.wet = new Set(map.w); this.bi = []; let q = 0; for (const n of map.c) { this.bi.push(q); q += n; } this.bi.push(q); const raw = atob(map.b), u8 = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) u8[i] = raw.charCodeAt(i); this.B = new Int16Array(u8.buffer); this.c = this.prof(0); this.half = this.c.half;
  }
  tollW(s) { const t = this.map.e && this.map.e.tg; if (!t) return 0; let w = 0; for (const a of t) { const c = Math.floor(a / CHUNK) * CHUNK + clamp(a % CHUNK, 20, 76); w = Math.max(w, 1 - smooth(20, 24, Math.abs(s - c))); } return w; }
  dip(s) { const f = clamp(s / DS, 0, this.D.length - 2), i = Math.floor(f); return lerp(this.D[i], this.D[i + 1], f - i); }
  /* 먼 산의 높이: 자리마다 둘레를 본 두 겹 */
  horizon(s, out) { if (!this.H) { if (!this.map.hz) return false; const w = atob(this.map.hz); this.H = new Uint8Array(w.length); for (let i = 0; i < w.length; i++) this.H[i] = w.charCodeAt(i); } const n = this.H.length / 256, f = clamp(s / 1000, 0, n - 1.001), a = Math.floor(f), t = f - a; for (let i = 0; i < 256; i++) out[i] = lerp(this.H[a * 256 + i], this.H[(a + 1) * 256 + i], t); return true; }
  ensure() {} get length() { return this.X.length * DS; }
  prof(s) { return PROFS[this.map.p[clamp(Math.floor(s / CHUNK), 0, this.map.p.length - 1)]]; }
  edge(s) { const k = Math.floor(s / CHUNK), f = s - k * CHUNK, p = this.prof(s), E = (q) => q.half + q.shoulder; let e = E(p); if (f < 30) e = lerp((E(this.prof(s - CHUNK)) + e) / 2, e, smooth(0, 30, f)); else if (f > CHUNK - 30) e = lerp(e, (E(this.prof(s + CHUNK)) + e) / 2, smooth(CHUNK - 30, CHUNK, f)); return e; } // 차로 수가 바뀌는 곳은 서서히 넓어지거나 좁아진다
  /* 가운데 띠의 너비. 자전거길이 시작하고 끝나는 곳에서 서서히 벌어지고 좁아진다 */
  med(s) { const k = Math.floor(s / CHUNK), f = s - k * CHUNK, m = this.prof(s).median; if (f < 44) return lerp((this.prof(s - CHUNK).median + m) / 2, m, smooth(0, 44, f)); if (f > CHUNK - 44) return lerp(m, (this.prof(s + CHUNK).median + m) / 2, smooth(CHUNK - 44, CHUNK, f)); return m; }
  /* 시내 길이 되는 정도. 바뀌는 곳에서는 서서히 */
  cityW(s) { const k = Math.floor(s / CHUNK), f = s - k * CHUNK, C = (q) => (this.prof(q).kind === 'city' ? 1 : 0), m = C(s); if (f < 30) return lerp((C(s - CHUNK) + m) / 2, m, smooth(0, 30, f)); if (f > CHUNK - 30) return lerp(m, (C(s + CHUNK) + m) / 2, smooth(CHUNK - 30, CHUNK, f)); return m; }
  shift(s) { const w = this.cityW(s), k = Math.floor(s / CHUNK), f = s - k * CHUNK, d = f < 40 ? this.prof(s - CHUNK) !== this.prof(s) : f > CHUNK - 40 ? this.prof(s + CHUNK) !== this.prof(s) : false; return w * 4.6 + (d ? 2.2 : 0); }
  name(s) { let n = ''; for (const [a, b] of this.map.r) { if (a > s) break; n = b; } return n; }
  next(s) { for (const [a, d, n] of this.map.t) if (a > s + 5) return { m: a - s, dir: d, name: n }; return null; }
  ground(s, d) { const G = this.map.g, k = clamp(s / CHUNK, 0, this.map.p.length - 0.001), i = Math.floor(k), t = k - i; const row = (r, j) => G[r * 10 + j] / 2, v = (j) => lerp(row(i, j), row(i + 1, j), t); if (d <= GD[0]) return v(0); if (d >= GD[9]) return v(9); let j = 0; while (GD[j + 1] < d) j++; return lerp(v(j), v(j + 1), smooth(GD[j], GD[j + 1], d)); }
  shops(a, b, sd) { const S = this.map.e ? this.map.e.sh : [], o = []; for (let i = 0; i < S.length; i += 3) { if (S[i] > b) break; if (S[i] >= a && S[i + 1] === sd) o.push(S[i + 2]); } return o; }
  clear(k) { const n = this.map.p.length; return !!this.map.goal && k >= n - 4 && k <= n - 2; } // 도착하는 곳 앞은 가리는 것 없이
  side(k, sd) { return this.map.u[clamp(k, 0, this.map.p.length - 1) * 2 + (sd > 0 ? 1 : 0)]; }
  bridgeDepth() { return 8; }
}
for (const k of ['at', 'pos', 'project', 'zone', 'index', 'zoneW', 'height']) RealRoad.prototype[k] = function (...a) { return Road.prototype[k].apply(this, a); };

export class Road {
  constructor(id, seed = 7) {
    this.c = COURSES[id]; this.id = this.c.kind || id; this.r = rng(seed * 7919 + 13);
    const c = this.c;
    this.half = c.lanes * c.laneW + c.median / 2;   // 길 가운데에서 끝까지
    this.X = []; this.Y = []; this.Z = []; this.T = []; this.K = []; this.G = [];
    this.zones = []; this.st = { n: 0, s: 0 };
    this.x = 0; this.y = c.y0; this.z = 60; this.th = 0; this.k = 0; this.g = 0; this.kt = 0; this.gt = 0;
    this.left = 160; this.turn = 1; this.base = 0;
    this.ensure(1500);
  }
  get length() { return this.X.length * DS; }
  ensure(s) {
    const c = this.c;
    while (this.X.length * DS < s) {
      if (this.left <= 0) {
        const sg = c.seg(this.r, this.st); this.st.n++;
        let k = sg.k;
        if (sg.turn) {
          // 한쪽으로 너무 돌았으면 반대로 꺾는다
          const swing = sg.len * sg.k;
          let sgn = this.r() < 0.74 ? -this.turn : this.turn;
          if (this.th * sgn > 0 && Math.abs(this.th) + swing > c.maxTurn) sgn = -sgn;
          const room = c.maxTurn - this.th * sgn;
          if (swing > room) sg.len = Math.max(room / sg.k, 12);
          k = sg.k * sgn; this.turn = sgn;
        } else if (sg.tag === 'tunnel' || sg.tag === 'bridge') {
          k = sg.k;
        }
        this.kt = k; this.left = sg.len; this.gt = sg.g || 0;
        if (this.y > c.yMax - 6 && this.gt > 0) this.gt = -this.gt;
        if (this.y < c.yMin + 6 && this.gt < 0) this.gt = -this.gt;
        const s0 = this.X.length * DS;
        this.st.s = s0;
        if (sg.tag) this.zones.push({ type: sg.tag, s0: sg.tag === 'hair' ? s0 : s0 + 26, s1: s0 + sg.len, dir: Math.sign(k) });
      }
      const soft = c.lanes > 1 ? 60 : Math.max(Math.abs(this.kt), Math.abs(this.k)) > 0.027 ? 10 : 18;
      let kt = this.kt;
      if (Math.abs(this.th + this.k * soft) > c.maxTurn && (this.th + this.k * soft) * kt > 0) kt = 0;
      this.k += (kt - this.k) * (DS / soft);
      this.g += (this.gt - this.g) * (DS / 45);
      this.X.push(this.x); this.Y.push(this.y); this.Z.push(this.z); this.T.push(this.th); this.K.push(this.k); this.G.push(this.g);
      const m = this.th + this.k * DS / 2;
      this.x += Math.sin(m) * DS; this.z -= Math.cos(m) * DS; this.y += this.g * DS; this.th += this.k * DS;
      this.left -= DS;
    }
  }
  at(s, o = {}) {
    s = clamp(s, 0, this.map ? this.length - 6 : 1e9); this.ensure(s + 10);
    const f = s / DS, i = Math.floor(f), t = f - i;
    const X = this.X, Y = this.Y, Z = this.Z, T = this.T, K = this.K, G = this.G, u = i + 1; // 한 장면에 수백 번 불리니 아무것도 새로 만들지 않는다
    o.x = X[i] + (X[u] - X[i]) * t; o.y = Y[i] + (Y[u] - Y[i]) * t; o.z = Z[i] + (Z[u] - Z[i]) * t; o.th = T[i] + (T[u] - T[i]) * t; o.k = K[i] + (K[u] - K[i]) * t; o.g = G[i] + (G[u] - G[i]) * t;
    return o;
  }
  pos(s, d, o = {}) { this.at(s, o); o.x += Math.cos(o.th) * d; o.z += Math.sin(o.th) * d; return o; }
  /* 가까운 길 위치: s(따라간 거리), d(오른쪽이 +) */
  project(x, z, hint) {
    let i = clamp(Math.round(hint / DS), 1, this.X.length - 2), best = 1e9, bi = i;
    for (let j = Math.max(0, i - 14); j <= Math.min(this.X.length - 2, i + 14); j++) {
      const a = x - this.X[j], b = z - this.Z[j], q = a * a + b * b;
      if (q < best) { best = q; bi = j; }
    }
    const th = this.T[bi], dx = x - this.X[bi], dz = z - this.Z[bi];
    const al = dx * Math.sin(th) - dz * Math.cos(th), d = dx * Math.cos(th) + dz * Math.sin(th);
    return { s: bi * DS + al, d };
  }
  zone(s, type) { for (let i = this.zones.length - 1; i >= 0; i--) { const z = this.zones[i]; if (z.type === type && s >= z.s0 && s <= z.s1) return z; } return null; }
  index(z) { // z → 표본 번호 (z는 줄어들기만 한다)
    let a = 0, b = this.Z.length - 1;
    while (b - a > 1) { const m = (a + b) >> 1; if (this.Z[m] > z) a = m; else b = m; }
    return a;
  }
  /* 땅 높이 */
  height(x, z, gi) {
    const c = this.c, i0 = gi === undefined ? this.index(z) : gi;
    const off = Math.abs(x - this.X[i0]);
    const W = Math.min(90, Math.ceil(off / DS * 1.5) + 8), step = off > 60 ? 4 : off > 24 ? 2 : 1;
    let best = 1e12, bi = i0, wy = 0, ws = 0;
    for (let j = Math.max(0, i0 - W); j <= Math.min(this.X.length - 1, i0 + W); j += step) {
      const a = x - this.X[j], b = z - this.Z[j], q = a * a + b * b;
      if (q < best) { best = q; bi = j; }
      const w = 1 / (q * q + 4); wy += w * this.Y[j]; ws += w;
    }
    const y = wy / ws, th = this.T[bi];
    const side = (x - this.X[bi]) * Math.cos(th) + (z - this.Z[bi]) * Math.sin(th) >= 0 ? 1 : -1;
    const D = Math.sqrt(best), s = bi * DS, pf = this.map ? this.prof(s) : null, kk = Math.max(Math.abs(this.K[Math.max(0, bi - 7)]), Math.abs(this.K[bi]), Math.abs(this.K[Math.min(this.K.length - 1, bi + 7)]) || 0), edge = pf ? this.edge(s) + this.shift(s) + clamp((kk - 0.012) * 190, 0, 8) : this.half + c.shoulder;
    const dip = pf ? this.D[bi] : 0, e = D - edge - Math.min(dip, 1) * 4.6 * (1 - (pf ? this.cityW(s) : 0)), base = y + dip;
    const tzz = this.zone(s, 'tunnel'), und = !!tzz && tzz.under, inT = !und && this.zoneW(s, 'tunnel', 2) > 0;
    if (und && e <= 1.6) return base - 0.12;
    if (e <= (inT ? 2.4 : 0.3)) {
      let h = y - 0.35 - (pf ? Math.max(0, side * D * clamp(this.K[bi] * 5 * lerp(1, 0.08, this.cityW(s)), -0.04, 0.04)) : 0);
      const bz = this.zoneW(s, 'bridge', 14); if (bz > 0) h -= bz * this.bridgeDepth();
      return h;
    }
    let h = pf ? base + smooth(1, 34, e) * this.ground(s, side * D) + lerp(smooth(1, 9, e) * (fbm2(x * 0.02, z * 0.02, 3) * 2 - 0.4), 0.1, this.cityW(s)) : c.profile(side * e, x, z, y); if (pf && this.wet.has(Math.floor(s / CHUNK))) h = Math.min(h, y - 11 * smooth(0, 12, e));
    h = lerp(y - 0.35 - (pf ? clamp(Math.abs(this.K[bi]) * 40, 0, 0.45) : 0), h, inT ? 1 : smooth(0.2, 1.6, e));
    const bz = this.zoneW(s, 'bridge', 22); if (bz > 0) h = lerp(h, Math.min(h, y - this.bridgeDepth()), bz * smooth(140, 40, e));
    if (pf) { const tw = this.tollW(s); if (tw > 0) h = lerp(h, y - 0.2, tw * (1 - smooth(17, 26, e))); }
    const tz = und ? 0 : this.zoneW(s, 'tunnel', 2); if (tz > 0) h = lerp(h, Math.max(h, y + 15 + fbm2(x * 0.02, z * 0.02, 3) * 10), tz);
    return h;
  }
  bridgeDepth() { return this.id === 'coast' ? 40 : 22; }
  zoneW(s, type, soft) {
    let w = 0;
    for (let i = this.zones.length - 1; i >= 0; i--) {
      const z = this.zones[i]; if (z.type !== type) continue;
      if (z.s1 < s - 60) break;
      w = Math.max(w, smooth(z.s0 - 0.01, z.s0 + soft, s) * (1 - smooth(z.s1 - soft, z.s1 + 0.01, s)));
    }
    return w;
  }
}
