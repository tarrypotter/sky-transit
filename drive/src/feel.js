import { clamp, lerp, damp } from './util.js';

/* 손과 차 사이. 손가락이나 자판의 거친 입력을 진짜 핸들과 페달처럼 무게 있게 바꾼다.
   감을 때와 풀 때의 빠르기가 다르고, 놓으면 빠를수록 힘차게 제자리로 돌아온다 */
export const lockOf = (v) => lerp(2.7, 2.0, clamp((v - 3) / 25, 0, 1)); // 화면 핸들을 끝까지 돌리는 각도. 빠를수록 조금만 돌려도 된다
const rimG = (v) => lerp(1.12, 1.36, clamp((v - 4) / 22, 0, 1));
export const rimBack = (w, v) => Math.sign(w) * Math.pow(Math.min(Math.abs(w), 1), 1 / rimG(v)) * lockOf(v);
export class Feel {
  constructor() { this.reset(); }
  reset() { this.w = 0; this.gas = 0; this.brk = 0; this.rest = false; }
  /* q 손의 위치 -1~1, free 손을 놓음, quick 차마다의 핸들 빠르기 */
  wheel(q, v, dt, free, quick = 1, rim = false) {
    const g = rim ? rimG(v) : lerp(1.22, 1.62, clamp((v - 4) / 22, 0, 1)), t = Math.sign(q) * Math.pow(Math.min(Math.abs(q), 1), g), w = this.w;
    if (free) { const k = v < 0.4 ? 0.7 : lerp(1.7, 6.2, clamp(v / 15, 0, 1)); this.w = damp(w, 0, k, dt); if (Math.abs(this.w) < 0.002) this.w = 0; return this.w; }
    const out = t * w >= 0 && Math.abs(t) > Math.abs(w), rate = rim ? 26 : (out ? 11 : 15) * quick, most = (rim ? 9 : (out ? lerp(4.6, 3.4, clamp(v / 28, 0, 1)) : 6.5) * quick) * dt; // 핸들을 직접 잡았으면 손을 바로 따라간다
    this.w = w + clamp((t - w) * (1 - Math.exp(-rate * dt)), -most, most); return this.w;
  }
  /* 가속 페달: 힘센 차일수록 앞쪽을 살살. pull 끝까지 밟았을 때의 가속도 */
  throttle(p, pull, dt, digital) { const t = Math.pow(p, lerp(1.25, 2.0, clamp((pull - 3.5) / 5.5, 0, 1))), up = digital ? (this.gas < 0.45 ? 2.6 : 0.9) : 3.4; this.gas += clamp(t - this.gas, -5 * dt, up * dt); return this.gas; }
  brake(p, dt, digital) { const t = Math.pow(p, 1.45), up = digital ? (this.brk < 0.4 ? 3.2 : 1.5) : 5; this.brk += clamp(t - this.brk, -7 * dt, up * dt); return this.brk; }
}
