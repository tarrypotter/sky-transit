import { clamp, lerp } from './util.js';
import { HALF } from './line.js';

/* 운전 규칙: 화면이 없어도 돌아간다 */
export const KMH = 3.6, POWER = [0.35, 0.65, 0.95, 1.2], BRAKE = [0.4, 0.8, 1.2, 1.6], EB = 2.6;
export const COURSES = [
  { id: 'A1', route: 'A', from: 0, to: 4, name: '대전 시내 짧게' }, { id: 'A2', route: 'A', from: 4, to: 7, name: '대동역에서 한남대' }, { id: 'A3', route: 'A', from: 7, to: 11, name: '한남대에서 세종까지' }, { id: 'A0', route: 'A', from: 0, to: 11, name: '노선 A 전 구간' },
  { id: 'B1', route: 'B', from: 0, to: 3, name: '정부청사에서 외삼' }, { id: 'B2', route: 'B', from: 3, to: 7, name: '외삼에서 정부세종청사' }, { id: 'B0', route: 'B', from: 0, to: 7, name: '노선 B 전 구간' },
];
export const RANKS = [[0, '수습 기관사'], [300, '기관사'], [900, '선임 기관사'], [2000, '수석 기관사'], [4000, '하늘열차 명장']];
export const rankOf = (p) => RANKS.filter((r) => r[0] <= p).pop()[1];
export const VMAX = 80;
/* 굽을수록 낮은 제한 속도 */
export function limitsOf(L) {
  const st = 4, n = Math.ceil(L.len / st), raw = []; for (let i = 0; i <= n; i++) { const k = Math.abs(L.kAt(i * st)), v = 3.6 * Math.sqrt(1.5 / Math.max(k, 1e-5)); raw.push(clamp(Math.floor(v / 10) * 10, 30, VMAX)); }
  const wide = raw.map((_, i) => Math.min(...raw.slice(Math.max(0, i - 4), i + 5))), o = []; wide.forEach((v, i) => { v = v > 60 ? VMAX : v; const l = o[o.length - 1]; if (l && l.v === v) l.s1 = (i + 1) * st; else o.push({ s0: i * st, s1: (i + 1) * st, v }); });
  for (let pass = 0; pass < 6; pass++) for (let i = 1; i < o.length - 1; i++) { const w = o[i].s1 - o[i].s0, a = o[i - 1], b = o[i + 1]; if (w < 130 && o[i].v > Math.max(a.v, b.v)) o[i].v = Math.max(a.v, b.v); else if (w < 70 && o[i].v > Math.min(a.v, b.v)) o[i].v = Math.min(a.v, b.v); } const m = []; o.forEach((q) => { const l = m[m.length - 1]; if (l && l.v === q.v) l.s1 = q.s1; else m.push({ ...q }); }); return m;
}
export const limitAt = (Q, s) => (Q.find((o) => s < o.s1) || Q[Q.length - 1]).v;
/* 표지판을 세울 자리 */
export const boardsOf = (Q) => Q.slice(1).map((o, i) => ({ s: o.s0 - (o.v < Q[i].v ? 6 : -2), v: o.v }));
/* 무리 없이 몰았을 때 걸리는 시간 */
export function parTime(Q, s0, s1, grip = 1) { const n = Math.max(4, Math.ceil(s1 - s0)), ds = (s1 - s0) / n, v = []; for (let i = 0; i <= n; i++) v.push(limitAt(Q, s0 + i * ds) / KMH * 0.93); v[0] = v[n] = 0; for (let i = 1; i <= n; i++) v[i] = Math.min(v[i], Math.sqrt(v[i - 1] ** 2 + 2 * 0.85 * grip * ds)); for (let i = n - 1; i >= 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] ** 2 + 2 * 0.78 * grip * ds)); let t = 0; for (let i = 0; i < n; i++) t += ds / Math.max(0.35, (v[i] + v[i + 1]) / 2); return Math.round(t + 5); }
export function scoreStop(e, late, bumps, over) { const d = Math.abs(e), stop = d <= 0.4 ? 40 : d > 5 ? 0 : Math.round(36 - (d - 0.4) * 6), time = late <= 0 ? 25 : Math.max(0, Math.round(25 - late * 1.6)), ride = Math.max(0, 20 - bumps * 5), limit = Math.max(0, Math.round(15 - over * 3)); return { stop, time, ride, limit, sum: stop + time + ride + limit }; }
export const gradeOf = (p) => (p >= 92 ? 'S' : p >= 82 ? 'A' : p >= 68 ? 'B' : 'C');

/* 스스로 모는 손: 제한과 정차를 지키는 가속을 돌려준다 */
export function ato(o) { // {v, d(정차까지), lim, next:[{d,v}], grip, max}
  const g = o.grip || 1; let t = Math.min(o.max || 99, o.lim / KMH - 0.7); t = Math.min(t, Math.sqrt(Math.max(0, 2 * 0.72 * g * Math.max(0, o.d - 0.02)))); for (const n of o.next || []) t = Math.min(t, Math.sqrt((n.v / KMH - 0.7) ** 2 + 2 * 0.65 * g * Math.max(0, n.d - 6))); if (o.d < 0.6) t = Math.min(t, Math.max(0.12, o.d * 0.9)); return clamp((t - o.v) * 1.6 + (o.d < 90 && t < o.v + 0.5 && o.v > 0.4 && o.v * o.v / (2 * Math.max(o.d, 0.05)) > 0.5 ? -Math.min(1.1, o.v * o.v / (2 * Math.max(o.d, 0.05))) * 0.9 : 0), -1.3 * g, 0.95);
}

/* 한 번의 운행. 화면 쪽은 ev로 일어난 일을 듣는다 */
export class Run {
  constructor(L, Q, c, o, ev) { this.L = L; this.Q = Q; this.c = c; this.wet = !!o.wet; this.grip = o.wet ? 0.78 : 1; this.ev = ev; this.s = L.st[c.from].s; this.v = 0; this.a = 0; this.notch = 0; this.eb = false; this.i = c.from; this.phase = 'ready'; this.t = 4.2; this.legs = []; this.clock = 0; this.dist = 0; this.people = 24; this.lastSign = 0; this.lastFlip = -9; this.combo = 0; this.trace = []; this.tr = 0; this.auto = false; this.usedAuto = false; this.bonus = 0; this.atc = 0; this.door = 1; this.jobs = this.workers(); this.leg0(); }
  get next() { return Math.min(this.c.to, this.i + 1); } goal(i = this.next) { return this.L.st[i].s; }
  workers() { const o = []; for (let i = this.c.from; i < this.c.to; i++) { const a = this.L.st[i].s, b = this.L.st[i + 1].s; if (b - a < 210) continue; const n = b - a > 1500 ? 4 : 1; for (let k = 0; k < n; k++) { const s = lerp(a + 130, b - 90, n > 1 ? (k + 0.5) / n : 0.52 + ((i * 37) % 10) / 60); if (!this.L.inTun(s, 20)) o.push({ s, done: false }); } } return o; }
  leg0() { this.leg = 0; this.bumps = 0; this.over = 0; this.eb = false; this.par = parTime(this.Q, this.s, this.goal(), this.grip); this.said = 0; }
  set(n) { if (this.phase === 'stop' || this.phase === 'done' || this.auto) return false; n = clamp(Math.round(n), -4, 4); if (this.phase === 'ready' && n > 0) { this.ev('wait'); return false; } if (this.eb && this.v > 0.05) return false; if (this.atc > 0 && n > -1) return false; this.eb = false; if (n === this.notch) return false; const g = Math.sign(n); if (g && this.lastSign && g !== this.lastSign && this.v > 1) { if (this.clock - this.lastFlip < 1.2) { this.bumps += 1; this.ev('flip'); } this.lastFlip = this.clock; } if (g) this.lastSign = g; this.notch = n; this.ev('notch'); return true; }
  emergency() { if (this.phase !== 'run' || this.v < 0.2 || this.eb) return; this.auto = false; this.eb = true; this.notch = -4; this.bumps += 2; this.ev('eb'); }
  horn() { const w = this.jobs.find((q) => !q.done && q.s - this.s > 14 && q.s - this.s < 170); if (w) { w.done = true; this.bonus += 5; this.ev('wave', w); } }
  setAuto(v) { this.auto = v; if (v) { this.usedAuto = true; this.eb = false; } this.notch = 0; this.ev('auto'); }
  limit() { return limitAt(this.Q, this.s); }
  ahead(d = 200) { const l = this.limit(); return this.Q.find((o) => o.s0 > this.s && o.v < l && o.s0 - this.s < d); }
  step(dt) {
    this.clock += dt; const L = this.L;
    if (this.phase === 'ready') { this.t -= dt; if (this.t < 2.0 && this.door) { this.door = 0; this.ev('shut'); } if (this.t <= 0) { this.phase = 'run'; this.leg = 0; this.ev('go'); } return; }
    if (this.phase === 'stop') { this.t -= dt; this.v = Math.max(0, this.v - 1.8 * dt); this.s += this.v * dt; if (this.t <= 0 && this.v < 0.05) { if (this.i >= this.c.to) { this.phase = 'done'; this.ev('done'); } else { this.phase = 'ready'; this.t = 2.6; this.notch = 0; this.leg0(); this.ev('leg'); } } return; }
    if (this.phase !== 'run') return; this.leg += dt; const lim = this.limit(), g = this.goal(), gr = L.at(this.s, this._o || (this._o = {})).gr; let want = 0;
    if (this.auto) { want = ato({ v: this.v, d: g - this.s, lim, next: this.Q.filter((o) => o.s0 > this.s && o.s0 - this.s < 220).map((o) => ({ d: o.s0 - this.s, v: o.v })), grip: this.grip }); this.notch = want > 0.08 ? clamp(Math.ceil(want / 0.3), 1, 4) : want < -0.12 ? -clamp(Math.ceil(-want / 0.4), 1, 4) : 0; }
    else if (this.eb) want = -EB * this.grip; else if (this.atc > 0) want = -1.1 * this.grip; else if (this.notch > 0) want = POWER[this.notch - 1] * (0.85 + 0.15 * this.grip) * Math.min(1, 14 / Math.max(14, this.v * 1.1)) * (this.v * KMH > VMAX + 6 ? 0 : 1); else if (this.notch < 0) want = -BRAKE[-this.notch - 1] * this.grip;
    const drag = this.v > 0.05 ? 0.016 + this.v * this.v * 0.00032 : 0; this.a += (want - this.a) * Math.min(1, dt * (this.eb ? 5 : this.auto ? 6 : 2.7)); const was = this.v; this.v = Math.max(0, this.v + (this.a - drag - (this.auto ? 0 : (this.v > 0.05 || this.notch > 0) ? gr * 9.8 * 0.55 : 0)) * dt); if (this.v < 0.035 && this.a <= 0) this.v = 0; this.s = Math.min(L.len - 25, this.s + this.v * dt); this.dist += this.v * dt;
    const k = this.v * KMH; if (k > lim + 2) { this.over += dt * Math.min(2.5, (k - lim) / 8); if ((this.ot = (this.ot || 0) - dt) <= 0) { this.ot = 1.5; this.ev('over'); } if (k > lim + 12 && !this.atc && !this.auto) { this.atc = 1; this.notch = Math.min(this.notch, -1); this.bumps += 1; this.ev('atc'); } } else this.ot = 0; if (this.atc && k < lim - 2) { this.atc = 0; this.notch = 0; this.ev('notch'); }
    if ((this.tr -= dt) <= 0) { this.tr = 0.5; this.trace.push([this.s, k, lim]); }
    for (const w of this.jobs) if (!w.done && w.s < this.s) { w.done = true; w.miss = true; }
    const e = this.s - g; if (!this.said && -e < Math.max(150, this.v * 14)) { this.said = 1; this.ev('near'); }
    if (was > 0 && this.v === 0 && e > -5) { if (this.a < -1.0 && !this.eb) this.bumps += 1; this.arrive(e); } else if (e > 5) this.arrive(e, true); else if (this.v === 0 && was > 0 && e > -45) this.ev('short', -e);
  }
  arrive(e, passed) { const late = this.leg - this.par, r = passed ? { stop: 0, time: 0, ride: Math.max(0, 20 - this.bumps * 5), limit: Math.max(0, Math.round(15 - this.over * 3)) } : scoreStop(e, late, this.bumps, this.over); if (r.sum === undefined) r.sum = r.ride + r.limit; r.i = this.next; r.name = this.L.st[r.i].name; r.e = e; r.late = Math.round(late); r.miss = !!passed; r.perfect = !passed && r.stop === 40; this.combo = r.perfect ? this.combo + 1 : 0; r.combo = this.combo; if (this.combo > 1) this.bonus += Math.min(10, this.combo * 2); this.legs.push(r); this.i = this.next; this.phase = 'stop'; this.t = r.miss ? 3.0 : 5.2; this.notch = 0; this.a = 0; this.atc = 0; if (!r.miss) { this.door = 1; this.people += Math.round(6 + r.sum / 8); } this.ev('arrive', r); }
  result() { const n = this.legs.length || 1, avg = Math.round(this.legs.reduce((a, l) => a + l.sum, 0) / n), gain = Math.round((avg * n / 4 * (this.wet ? 1.2 : 1) + this.bonus) * (this.usedAuto ? 0.2 : 1)); return { avg, grade: gradeOf(avg), gain, n, perfect: this.legs.filter((l) => l.perfect).length, best: Math.max(0, ...this.legs.map((l) => l.combo)) }; }
}
export { HALF };
/* 도우미: 지금 어느 단이 좋은지 알려준다 */
export function advise(r) {
  if (r.phase !== 'run') return 0; const g = r.grip, d = r.goal() - r.s, v = r.v, k = v * KMH, lim = r.limit(), nx = r.ahead(260), lag = v * 0.38, nS = v * v / (2 * Math.max(0.06, d - 0.05 - lag)), nL = nx && k > nx.v - 2 ? (v * v - ((nx.v - 2) / KMH) ** 2) / (2 * Math.max(0.5, nx.s0 - r.s - lag - 3)) : 0, need = Math.max(nS, nL) / g;
  if (d < 0.45 && d > -5) return v > 0.03 ? (v > 0.9 ? -3 : -2) : 0;
  if (v < 0.05) return d < 14 ? 1 : d < 60 ? 2 : 4;
  if (need > (r.notch < 0 ? 0.34 : 0.72)) { const i = BRAKE.findIndex((b) => b >= need * 0.98); return i < 0 ? -4 : -(i + 1); }
  if (k > lim) return k > lim + 3 ? -2 : -1; if (k > lim - 5) return 0;
  if (nx && nx.s0 - r.s < 60 && k > nx.v - 5) return 0; const cap = Math.sqrt(2 * 0.6 * g * d); if (v > cap * 0.78) return 0; return d < 14 ? 1 : d < 60 ? 2 : 4;
}
