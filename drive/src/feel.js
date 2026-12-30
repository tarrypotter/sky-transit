import { clamp, lerp, damp, smooth } from './util.js';

/* 손과 차 사이. 손가락이나 자판의 거친 입력을 진짜 핸들과 페달처럼 무게 있게 바꾼다.
   감을 때와 풀 때의 빠르기가 다르고, 놓으면 빠를수록 힘차게 제자리로 돌아온다 */
/* 화면 핸들을 끝까지 돌리는 각도. 엄지를 한 번 쓸면(백 도 남짓) 끝까지 꺾인다 */
export const lockOf = (v) => lerp(1.8, 1.7, clamp((v - 9) / 20, 0, 1));
const rimG = (v) => lerp(1.2, 1.4, clamp((v - 4) / 22, 0, 1)), dead = (v) => 0.03 * smooth(10, 27, v); // 빠를 때 한가운데의 아주 작은 떨림은 흘려보낸다
export const rimBack = (w, v) => { const z = dead(v), a = Math.min(Math.abs(w), 1); return Math.sign(w) * (z * Math.min(1, a * 40) + (1 - z) * Math.pow(a, 1 / rimG(v))) * lockOf(v); };
/* 자판과 좌우 단추: 톡 치면 바로 조금, 누르고 있으면 점점 더. 반대로 누르면 가운데부터 다시 */
export const KEY = { kick: 0.2, lo: 2.0, hi: 0.9 };
export function keySteer(k0, dir, v, sens, dt, kb = 1) { const kick = KEY.kick * Math.min(kb, 1.5); sens *= kb; if (!dir) return damp(k0, 0, 12, dt); if (dir * k0 < kick * 0.9) return dir * kick; return clamp(k0 + dir * lerp(KEY.lo, KEY.hi, clamp(v / 28, 0, 1)) * sens * dt, -1, 1); }
export class Feel {
  constructor() { this.back = 1; this.reset(); } // back 놓았을 때 돌아오는 힘
  reset() { this.w = 0; this.gas = 0; this.brk = 0; this.rest = false; }
  /* q 손의 위치 -1~1, free 손을 놓음, quick 차마다의 핸들 빠르기 */
  wheel(q, v, dt, free, quick = 1, rim = false, tap = false) {
    if (rim) { const z = dead(v); q = Math.sign(q) * Math.max(0, Math.abs(q) - z) / (1 - z); } const g = rim ? rimG(v) : tap ? 1.15 : lerp(1.22, 1.62, clamp((v - 4) / 22, 0, 1)), t = Math.sign(q) * Math.pow(Math.min(Math.abs(q), 1), g), w = this.w;
    if (free) { const k = v < 0.4 ? 0.7 : lerp(this.key ? 3.6 : 2.6, 6.4, clamp(v / 15, 0, 1)) * this.back; this.w = damp(w, 0, k, dt); if (Math.abs(this.w) < 0.002) this.w = 0; return this.w; }
    this.key = tap; const out = t * w >= 0 && Math.abs(t) > Math.abs(w), rate = rim ? 26 : (out ? 11 : 15) * quick, most = (rim ? 9 : (out ? lerp(4.6, 3.4, clamp(v / 28, 0, 1)) : 6.5) * quick) * dt; // 핸들을 직접 잡았으면 손을 바로 따라간다
    this.w = w + clamp((t - w) * (1 - Math.exp(-rate * dt)), -most, most); return this.w;
  }
  /* 가속 페달: 힘센 차일수록 앞쪽을 살살. pull 끝까지 밟았을 때의 가속도 */
  throttle(p, pull, dt, digital) { const t = Math.pow(p, lerp(1.25, 2.0, clamp((pull - 3.5) / 5.5, 0, 1))), up = digital ? (this.gas < 0.45 ? 2.6 : 0.9) : 3.4; this.gas += clamp(t - this.gas, -(digital ? 3 : 5) * dt, up * dt); return this.gas; }
  brake(p, dt, digital) { const t = Math.pow(p, 1.45), up = digital ? (this.brk < 0.4 ? 3.2 : 1.5) : 5; this.brk += clamp(t - this.brk, -(digital ? 3.6 : 7) * dt, up * dt); return this.brk; }
}
