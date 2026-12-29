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
  track: {
    name: '시험장', limit: 0, lanes: 2, laneW: 4.5, median: 0, shoulder: 2.5, lamp: 0, maxTurn: 0.1, oneway: true,
    traffic: 0, tSpeed: 0, y0: 20, yMin: 19, yMax: 21,
    seg() { return { len: 2000, k: 0, g: 0 }; },
    profile(d, x, z, y) { const e = Math.abs(d), n = fbm2(x * 0.006, z * 0.006, 4); return y - 0.05 + smooth(150, 420, e) * (24 + 50 * n); },
  },
};

export class Road {
  constructor(id, seed = 7) {
    this.id = id; this.c = COURSES[id]; this.r = rng(seed * 7919 + 13);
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
    s = Math.max(0, s); this.ensure(s + 10);
    const f = s / DS, i = Math.floor(f), t = f - i;
    for (const [k, A] of [['x', this.X], ['y', this.Y], ['z', this.Z], ['th', this.T], ['k', this.K], ['g', this.G]]) o[k] = lerp(A[i], A[i + 1], t);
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
    const W = Math.min(90, Math.ceil(off / DS) + 3), step = off > 60 ? 4 : off > 24 ? 2 : 1;
    let best = 1e12, bi = i0, wy = 0, ws = 0;
    for (let j = Math.max(0, i0 - W); j <= Math.min(this.X.length - 1, i0 + W); j += step) {
      const a = x - this.X[j], b = z - this.Z[j], q = a * a + b * b;
      if (q < best) { best = q; bi = j; }
      const w = 1 / (q * q + 4); wy += w * this.Y[j]; ws += w;
    }
    const y = wy / ws, th = this.T[bi];
    const side = (x - this.X[bi]) * Math.cos(th) + (z - this.Z[bi]) * Math.sin(th) >= 0 ? 1 : -1;
    const D = Math.sqrt(best), edge = this.half + c.shoulder, s = bi * DS;
    const e = D - edge;
    const inT = this.zoneW(s, 'tunnel', 2) > 0;
    if (e <= (inT ? 2.4 : 0.3)) {
      let h = y - 0.35;
      const bz = this.zoneW(s, 'bridge', 14); if (bz > 0) h -= bz * this.bridgeDepth();
      return h;
    }
    let h = c.profile(side * e, x, z, y);
    h = lerp(y - 0.35, h, inT ? 1 : smooth(0.2, 1.6, e));
    const bz = this.zoneW(s, 'bridge', 22); if (bz > 0) h = lerp(h, Math.min(h, y - this.bridgeDepth()), bz * smooth(140, 40, e));
    const tz = this.zoneW(s, 'tunnel', 2); if (tz > 0) h = lerp(h, Math.max(h, y + 15 + fbm2(x * 0.02, z * 0.02, 3) * 10), tz);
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
