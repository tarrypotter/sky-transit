import { clamp, lerp, damp, smooth, noise2 } from './util.js';

/* 차마다의 성격. m 무게(kg), f 앞쪽 무게 비율, a 뒷바퀴로 가는 힘 비율, P 최고 출력(kW), T 최대 토크(Nm)
   grip 타이어, roll·pitch 쏠림, soft 물렁함, buzz 떨림, quick 핸들 빠르기 */
export const DRIVE = {
  yuseong: { ev: 1, m: 2180, f: 0.49, a: 0.6, P: 560, F: 20500, vmax: 262, grip: 1.12, cd: 0.52, cl: 0.25, roll: 1.5, pitch: 1.3, soft: 0.35, buzz: 0.5, quick: 1.12, regen: 2.4, range: 480 },
  solgae: { m: 1610, f: 0.505, a: 1, P: 300, T: 510, red: 7000, idle: 720, gears: [4.7, 3.13, 2.1, 1.67, 1.29, 1.0, 0.84, 0.67], fd: 3.15, vmax: 252, grip: 1.03, cd: 0.6, cl: 0.05, roll: 2.4, pitch: 2.0, soft: 0.45, buzz: 0.55, quick: 1.1, shift: 0.14 },
  gureum: { m: 2240, f: 0.52, a: 1, P: 370, T: 710, red: 6200, idle: 560, gears: [4.7, 3.0, 2.1, 1.6, 1.25, 1.0, 0.82, 0.64], fd: 2.9, vmax: 250, grip: 0.96, cd: 0.62, cl: 0, roll: 3.4, pitch: 3.0, soft: 1.0, buzz: 0.12, quick: 0.84, shift: 0.32 },
  dambi: { m: 1470, f: 0.385, a: 1, P: 330, T: 480, red: 8500, idle: 850, gears: [3.9, 2.3, 1.65, 1.3, 1.08, 0.88, 0.7], fd: 3.75, vmax: 302, grip: 1.12, cd: 0.62, cl: 0.45, roll: 1.4, pitch: 1.7, soft: 0.2, buzz: 0.9, quick: 1.2, shift: 0.07 },
  salk: { m: 1690, f: 0.55, a: 0.45, P: 300, T: 520, red: 7000, idle: 800, gears: [3.56, 2.52, 1.68, 1.02, 0.79, 0.76, 0.63], fd: 4.1, vmax: 250, grip: 1.06, wet: 1.12, snow: 1.35, cd: 0.7, cl: 0.12, roll: 2.1, pitch: 1.9, soft: 0.42, buzz: 0.6, quick: 1.05, shift: 0.09, turbo: 1 },
  goyo: { ev: 1, m: 1790, f: 0.48, a: 1, P: 210, F: 9300, vmax: 201, grip: 0.95, cd: 0.45, cl: 0, roll: 2.6, pitch: 2.1, soft: 0.6, buzz: 0.28, quick: 1.0, regen: 2.7, range: 540 },
  dungji: { m: 2020, f: 0.55, a: 0.4, P: 185, T: 420, red: 6000, idle: 680, gears: [5.0, 3.2, 2.1, 1.7, 1.27, 1.0, 0.85, 0.65], fd: 3.4, vmax: 200, grip: 0.92, wet: 1.04, snow: 1.15, cd: 0.86, cl: 0, roll: 4.0, pitch: 3.0, soft: 0.85, buzz: 0.22, quick: 0.86, shift: 0.26 },
  bawi: { m: 2160, f: 0.52, a: 0.5, P: 150, T: 500, red: 4400, idle: 700, gears: [4.7, 3.0, 2.1, 1.6, 1.28, 1.0, 0.8, 0.65], fd: 4.1, vmax: 172, grip: 0.84, wet: 1.05, snow: 1.35, dirt: 1.32, cd: 1.35, cl: 0, roll: 5.4, pitch: 4.2, soft: 1.15, buzz: 1.0, quick: 0.74, shift: 0.32, tall: 1 },
  beom: { m: 1480, f: 0.42, a: 0.68, P: 470, T: 600, red: 8800, idle: 950, gears: [3.13, 2.18, 1.63, 1.28, 1.03, 0.84, 0.69], fd: 4.5, vmax: 325, grip: 1.22, cd: 0.72, cl: 0.95, roll: 0.9, pitch: 1.0, soft: 0.1, buzz: 1.25, quick: 1.32, shift: 0.05 },
  dokkaebi: { ev: 1, m: 1980, f: 0.5, a: 0.62, P: 440, F: 16800, vmax: 260, grip: 1.08, cd: 0.7, cl: 0.2, roll: 2.0, pitch: 1.9, soft: 0.35, buzz: 0.7, quick: 1.18, regen: 3.2, range: 390, fake: { red: 8000, idle: 1000, steps: [48, 82, 118, 156, 200, 250] } },
  mulgyeol: { ev: 1, m: 2080, f: 0.5, a: 0.55, P: 310, F: 12600, vmax: 210, grip: 1.0, cd: 0.52, cl: 0.05, roll: 2.3, pitch: 1.7, soft: 0.55, buzz: 0.35, quick: 1.0, regen: 3.4, range: 510 },
  baram: { m: 990, f: 0.5, a: 1, P: 118, T: 188, red: 7500, idle: 850, gears: [3.6, 2.1, 1.45, 1.08, 0.84, 0.68], fd: 3.9, vmax: 214, grip: 0.98, cd: 0.6, cl: 0, roll: 3.2, pitch: 2.4, soft: 0.45, buzz: 1.05, quick: 1.16, shift: 0.24, manual: 1 },
};
const G = 9.81;
const torque = (d, rpm) => { // 토크 곡선
  const x = rpm / d.red, t = d.turbo || d.tall ? smooth(0.06, 0.3, x) * (1 - 0.32 * smooth(0.72, 1.02, x)) : lerp(0.62, 1, smooth(0.05, 0.6, x)) * (1 - 0.2 * smooth(0.82, 1.02, x)); return Math.min(d.T * t, d.P * 1000 / (rpm * 0.10472 + 1)) * (rpm > d.red ? 0 : 1);
};

export class Car {
  constructor(spec, d) {
    this.spec = spec; this.d = d; this.R = spec.body.R; this.wb = spec.body.wb; this.a = this.wb * (1 - d.f); this.b = this.wb * d.f; this.h = spec.body.H * 0.36; this.Iz = d.m * this.a * this.b * 1.08; this.width = spec.body.W; this.reset(0, 0, 0);
  }
  reset(x, z, yaw, v = 0) { Object.assign(this, { x, z, yaw, vx: v, vy: 0, r: 0, st: 0, ax: 0, ay: 0, gear: 1, rpm: this.d.idle || 0, shiftT: 0, thr: 0, brk: 0, pitch: 0, pitchV: 0, rollA: 0, rollV: 0, heave: 0, heaveV: 0, slip: 0, spin: 0, kwF: 0, boost: 0, split: this.d.a, soc: 82, limitCut: 0, ev: [], dist: this.dist || 0, bump: 0, wheelRot: 0, lat: 0 }); }
  mu(env) { const d = this.d; let m = d.grip; if (env.rain) m *= 0.74 * (d.wet || 1); if (env.snow) m *= 0.40 * (d.snow || 1); if (env.dirt) m *= 0.66 * (d.dirt || 1); if (env.off) m *= 0.62 * (d.dirt || 1); return m; }
  /* thr·brk 0~1, steer -1~1 */
  step(dt, inp, env) {
    const d = this.d, n = 4, h = dt / n, assist = inp.assist ?? 1; const mu = this.mu(env); this.ev.length = 0;
    this.thr = damp(this.thr, inp.thr, inp.thr > this.thr ? 14 : 22, dt); this.brk = damp(this.brk, inp.brk, 16, dt);
    const v = Math.max(this.vx, 0), lock = 0.56, lim = Math.atan(this.wb * mu * G * (assist > 0.5 ? 0.98 : 1.25) / (v * v + 5)) + 0.022, dm = Math.min(lock, lim * (assist ? 1 : 1.5) + (v < 8 ? 0.2 : 0)); this.dmax = dm;
    const tgt = clamp(inp.steer, -1, 1) * dm + (inp.ff || 0), rate = (inp.analog ? 9 : 4.4) * d.quick; this.st += clamp(tgt - this.st, -rate * dt * Math.max(dm, 0.05) * 1.4 - 0.002, rate * dt * Math.max(dm, 0.05) * 1.4 + 0.002); this.st = clamp(this.st, -lock, lock);
    let kw = 0;
    for (let i = 0; i < n; i++) {
      const vx = this.vx, av = Math.abs(vx); let Fd = 0, thr = this.thr;
      if (this.limitCut > 0) { thr *= 0.1; this.limitCut -= h; }
      const rev = inp.reverse && vx < 2.5; if (env.go === false) thr = 0;
      if (d.ev) {
        const k = av * 3.6 / d.vmax; Fd = thr * Math.min(d.F, d.P * 1000 / Math.max(av, 3)) * (k > 1 ? 0 : 1); if (rev) Fd = -this.thr * 3600 * (vx > -6 ? 1 : 0); if (thr < 0.04 && vx > 0.4 && !rev) Fd -= d.m * d.regen * 0.62 * smooth(0.3, 5, vx) * (1 - smooth(20, 60, vx) * 0.55); kw = Fd * vx / 1000;
      } else {
        const ratio = d.gears[this.gear - 1] * d.fd, w = av / this.R, rp = w * ratio * 9.549; if (this.shiftT > 0) { this.shiftT -= h; thr *= 0.12; }
        const clutch = this.gear === 1 ? Math.max(rp, d.idle + thr * (d.turbo ? 2300 : 1700) * (1 - smooth(2, 9, av))) : Math.max(rp, d.idle); this.rpm += (clutch - this.rpm) * Math.min(1, h * (this.shiftT > 0 ? 18 : 40));
        if (d.turbo) this.boost += ((thr * smooth(0.15, 0.4, this.rpm / d.red)) - this.boost) * h * 3.2; const tb = d.turbo ? 0.55 + 0.45 * this.boost : 1;
        Fd = thr * torque(d, this.rpm) * tb * ratio * 0.9 / this.R; if (rev) Fd = -this.thr * 4200 * (vx > -6 ? 1 : 0); else if (this.gear > 0 && vx > 1) Fd -= (1 - thr) * (0.045 * d.T * (0.35 + this.rpm / d.red)) * ratio / this.R; if (this.rpm > d.red * 0.995 && this.limitCut <= 0) { this.limitCut = 0.045; this.ev.push('limit'); } kw = Fd * vx / 1000; if (av * 3.6 > d.vmax) Fd = Math.min(Fd, 0);
      }
      // 브레이크를 떼면 슬슬 굴러간다. 엔진 차는 바로 밀고, 전기차는 한 박자 늦게 살살
      { const cv = d.ev ? 1.55 : 1.95, R = rev ? -1 : 1, u = vx * R; if (!inp.auto && env.go !== false && this.thr < 0.06 && u < cv && u > -0.8) { this.crp = Math.min(1, (this.crp || 0) + h * (d.ev ? 1.0 : 2.6)); Fd += R * d.m * (d.ev ? 0.5 : 0.85) * (rev ? 0.8 : 1) * (1 - Math.max(u, 0) / cv) * this.crp * (1 - clamp(this.brk * 6, 0, 1)); } else this.crp = 0; }
      const brkF = this.brk * d.m * G * 1.18 * Math.min(1, mu + 0.12), W = d.m * G, tr = d.m * this.ax * this.h / this.wb, down = d.cl * 0.6 * vx * vx; let Nf = Math.max(W * d.f - tr + down * 0.45, 300), Nr = Math.max(W * (1 - d.f) + tr + down * 0.55, 300);
      const mf = mu * Math.pow(Nf / (W * d.f), -0.12), mr = mu * Math.pow(Nr / (W * (1 - d.f)), -0.12) * 1.04; let a = d.a; if (d.a < 0.9 && d.a > 0.1) a = clamp(d.a + (Math.abs(this.slipF || 0) > 0.09 ? 0.15 : 0) - (this.spinR || 0) * 0.3, 0.2, 0.85); this.split = a;
      let Ff = Fd * (1 - a), Fr = Fd * a; const sB = Math.sign(vx) || 0, hold = av < 0.35; if (!hold) { Ff -= sB * brkF * 0.62; Fr -= sB * brkF * 0.38; }
      const capF = mf * Nf, capR = mr * Nr; const tc = assist > 0.3 ? 0.9 : 1.0; this.spinR = Math.max(0, Math.abs(Fr) / capR - 1); this.spinF = Math.max(0, Math.abs(Ff) / capF - 1); const spun = Math.max(this.spinR, this.spinF); Ff = clamp(Ff, -capF * (assist ? 0.93 : 0.8), capF * tc); Fr = clamp(Fr, -capR * (assist ? 0.93 : 0.8), capR * tc); this.spin = lerp(this.spin, spun > 0 ? 1 : 0, 0.1);
      const vs = Math.max(av, 2.2), sf = Math.atan2(this.vy + this.a * this.r, vs) * (sB || 1) - this.st * (sB || 1) * (sB || 1), sr = Math.atan2(this.vy - this.b * this.r, vs) * (sB || 1); this.slipF = sf; this.slipR = sr;
      const cv = (s, N, m, Fx, cap, k) => { const lat = Math.sqrt(Math.max(0.06, 1 - Math.pow(Fx / cap, 2) * 0.92)); return -m * N * lat * Math.sin(1.42 * Math.atan(k * s)); }; const Yf = cv(sf, Nf, mf, Ff, capF, 13.5), Yr = cv(sr, Nr, mr, Fr, capR, 15.5);
      const drag = 0.5 * 1.2 * d.cd * vx * av + d.m * G * (env.off ? 0.16 : env.dirt ? 0.026 : env.snow ? 0.022 : 0.011) * (hold ? vx * 3 : sB); const cs = Math.cos(this.st), sn = Math.sin(this.st); const X = Ff * cs + Fr - Yf * sn - drag - d.m * G * (env.grade || 0), Y = Yf * cs + Yr + Ff * sn + d.m * G * (env.bank || 0);
      const roll = smooth(0.08, 1.5, av); let ax = X / d.m, ay = Y / d.m * roll; let Mz = (this.a * (Yf * cs + Ff * sn) - this.b * Yr) * roll;
      if (assist > 0.3) { const want = this.st * vx / (this.wb + 0.0024 * vx * vx * this.wb * 0.4), er = clamp(this.r - want, -1.2, 1.2); if (Math.abs(sr) > 0.055 || Math.abs(er) > 0.18) Mz -= er * d.m * 3.6 * assist; }
      const vx1 = vx + (ax + this.vy * this.r) * h; if (hold && this.brk > 0.1) { this.vx *= 0.6; if (Math.abs(this.vx) < 0.03) this.vx = 0; } else if (this.brk > 0.05 && vx1 * vx < 0) this.vx = 0; else this.vx = vx1;
      this.vy += (ay - vx * this.r) * h; this.r += Mz / this.Iz * h; const lo = smooth(4.5, 1.2, av); if (lo > 0) { this.vy = lerp(this.vy, this.vx * Math.tan(this.st) * this.b / this.wb, lo * 0.5); this.r = lerp(this.r, this.vx * Math.tan(this.st) / this.wb, lo * 0.5); }
      this.ax = lerp(this.ax, ax, 0.08); this.ay = lerp(this.ay, ay, 0.08); this.yaw += this.r * h; const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw); this.x += (this.vx * sy + this.vy * cy) * h; this.z += (-this.vx * cy + this.vy * sy) * h; this.dist += av * h; this.wheelRot += this.vx / this.R * h;
    }
    this.lat = Math.max(Math.abs(this.slipF), Math.abs(this.slipR));
    // 변속
    const kmh = this.vx * 3.6; if (d.ev) { this.kwF = damp(this.kwF, clamp(kw / d.P, -0.35, 1), 9, dt); this.soc = Math.max(3, this.soc - Math.max(kw, kw * 0.7) * dt / 3600 / (d.range * 0.17) * 100); if (d.fake) { const f = d.fake; let g = 0; while (g < f.steps.length - 1 && kmh > f.steps[g] * (0.62 + 0.38 * this.thr)) g++; if (g + 1 !== this.gear) { if (g + 1 > this.gear) this.ev.push('up'); else this.ev.push('down'); this.gear = g + 1; this.limitCut = 0.05; } const lo = g ? f.steps[g - 1] : 0, t = clamp((kmh - lo * 0.55) / (f.steps[g] * 1.0 - lo * 0.55), 0, 1.04); this.rpm = damp(this.rpm, lerp(g ? f.red * 0.42 : f.idle, f.red, t) * (0.9 + 0.1 * this.thr), 12, dt); } else this.rpm = Math.abs(this.vx) * 90; }
    else { this.kwF = damp(this.kwF, clamp(kw / d.P, 0, 1), 9, dt); this.soc = Math.max(4, this.soc - Math.max(kw, 4) * dt / 3600 * 0.16); this.sinceUp = (this.sinceUp || 0) + dt; this.sinceDn = (this.sinceDn || 0) + dt; if (inp.man && !inp.reverse) { const N = d.gears.length, rp = (g) => Math.abs(this.vx) / this.R * d.gears[g - 1] * d.fd * 9.549; if (this.shiftT <= 0) { if (inp.gear > 0 && this.gear < N) { this.gear++; this.shiftT = d.shift; this.ev.push('up'); } else if (inp.gear < 0 && this.gear > 1) { if (rp(this.gear - 1) < d.red * 1.02) { this.gear--; this.shiftT = d.shift * 0.8; this.ev.push('down'); } else this.ev.push('no'); } else if (this.gear > 1 && Math.abs(this.vx) < 1) this.gear = 1; } inp.gear = 0; } else if (this.shiftT <= 0 && !inp.reverse) { const N = d.gears.length, rp = (g) => Math.abs(this.vx) / this.R * d.gears[g - 1] * d.fd * 9.549, up = lerp(0.36, 0.975, Math.pow(this.thr, 1.2)) * d.red, dn = lerp(0.2, 0.62, this.thr) * d.red; if (this.gear < N && rp(this.gear) > up && (this.thr > 0.05 || rp(this.gear) > d.red * 0.8) && (this.sinceDn > 0.9 || rp(this.gear) > d.red * 0.94)) { this.sinceUp = 0; this.gear++; this.shiftT = d.shift; this.ev.push('up'); } else if (this.gear > 1 && rp(this.gear) < dn && rp(this.gear - 1) < d.red * 0.9 && (this.sinceUp > 1.5 || this.thr > 0.9 || rp(this.gear) < d.red * 0.12)) { this.sinceDn = 0; this.gear--; this.shiftT = d.shift * 0.8; this.ev.push('down'); } } }
    // 변속 충격: 힘이 끊겼다 이어지며 앞이 한 번 꾸벅인다
    if (!d.ev) for (const e of this.ev) { if (e === 'up') this.pitchV += 0.05 * (0.35 + this.thr) * clamp(d.shift / 0.15, 0.5, 1.6); else if (e === 'down') this.pitchV -= 0.03; }
    // 차체 움직임
    const v2 = Math.abs(this.vx), s = env.s || 0, rough = (env.dirt ? 2.6 : env.off ? 2.8 : env.city ? 0.9 : 0.75) * (env.snow ? 1.3 : 1), amp = rough * (0.35 + d.buzz * 0.65) * smooth(0.5, 12, v2);
    const big = noise2(s * 0.09, 1.3) * 0.5 + noise2(s * 0.31, 7.7) * 0.3, small = noise2(s * 1.7, 3.1) * 0.12; const hT = big * 0.03 * rough * (0.5 + d.soft) + small * 0.03 * amp; const w = lerp(15, 7.2, Math.min(d.soft, 1)), z = lerp(0.55, 0.26, Math.min(d.soft, 1));
    const spring = (p, vv, t) => { const a = (t - this[p]) * w * w - this[vv] * 2 * z * w; this[vv] += a * dt; this[p] += this[vv] * dt; }; for (let i = 0; i < 1; i++) { spring('pitch', 'pitchV', clamp(-this.ax / G, -1.3, 1.3) * d.pitch * (this.ax < 0 ? 1.5 : 1.35) * 0.01745 + noise2(s * 0.13, 21) * 0.006 * rough * (0.4 + d.soft)); spring('rollA', 'rollV', clamp(this.ay / G, -1.5, 1.5) * d.roll * 0.01745 + noise2(s * 0.11, 41) * 0.006 * rough * (0.4 + d.soft)); spring('heave', 'heaveV', hT); }
    this.bump = small * amp; if (Math.abs(this.ax) < 0.02) this.ax *= 0.9; return this;
  }
}
/* 굽이에 맞는 속도 */
export function curveSpeed(road, s, v, lat, brake = 2.4, ahead = 140, d = 0) { let best = 99; const o = {}; for (let q = 0; q < ahead; q += 6) { road.at(s + q, o); const k = Math.abs(o.k) / clamp(1 - o.k * d, 0.5, 1.6); const vc = Math.sqrt(lat / Math.max(k, 0.0004)); best = Math.min(best, Math.sqrt(vc * vc + 2 * brake * Math.max(0, q - v * 0.35))); } return best; }
