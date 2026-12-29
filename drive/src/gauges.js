import { clamp, lerp, TAU } from './util.js';
import { FONT } from './tex.js';

const A0 = Math.PI * 0.75, A1 = Math.PI * 2.25; // 바늘이 도는 범위
export const needleAngle = (v, max) => lerp(A0, A1, clamp(v / max, 0, 1.02));

/* 바늘 계기 앞판 (움직이지 않는 그림) */
export function dialFace(x, cx, cy, r, d) {
  const ink = d.ink || '#e9ebe8', red = d.red || '#e2412c'; x.save(); x.translate(cx, cy);
  const g = x.createRadialGradient(0, 0, r * 0.2, 0, 0, r); g.addColorStop(0, d.bg1 || '#191b1d'); g.addColorStop(1, d.bg || '#0b0c0d'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fill();
  if (d.ring) { x.strokeStyle = d.ring; x.lineWidth = r * 0.02; x.beginPath(); x.arc(0, 0, r * 0.6, 0, TAU); x.stroke(); }
  const n = d.major, m = d.minor || 5; for (let i = 0; i <= n * m; i++) { const t = i / (n * m), a = lerp(A0, A1, t), big = i % m === 0, hot = d.redFrom && t * d.max >= d.redFrom - 1e-6; x.strokeStyle = hot ? red : ink; x.globalAlpha = big ? 1 : 0.6; x.lineWidth = r * (big ? 0.022 : 0.01); const c = Math.cos(a), s = Math.sin(a), q = big ? (d.tick || 0.8) : 0.86; x.beginPath(); x.moveTo(c * r * 0.93, s * r * 0.93); x.lineTo(c * r * q, s * r * q); x.stroke(); }
  x.globalAlpha = 1; if (d.redFrom) { x.strokeStyle = red; x.lineWidth = r * 0.03; x.beginPath(); x.arc(0, 0, r * 0.935, lerp(A0, A1, d.redFrom / d.max), A1); x.stroke(); }
  x.fillStyle = ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `${d.weight || 600} ${r * (d.fs || 0.17)}px ${FONT}`; for (let i = 0; i <= n; i++) { if (d.skip && i % d.skip) continue; const a = lerp(A0, A1, i / n), q = (d.tick || 0.8) - 0.155; x.fillText(Math.round(d.max / n * i / (d.div || 1)), Math.cos(a) * r * q, Math.sin(a) * r * q); }
  if (d.label) { x.font = `500 ${r * 0.1}px ${FONT}`; x.globalAlpha = 0.75; x.fillText(d.label, 0, r * (d.ly ?? 0.42)); x.globalAlpha = 1; } x.restore();
}
const T = (x, s, px, py, size, w = 600, al = 'center') => { x.font = `${w} ${size}px ${FONT}`; x.textAlign = al; x.textBaseline = 'middle'; x.fillText(s, px, py); };
const arc = (x, cx, cy, r, a, b, w, c) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.arc(cx, cy, r, a, b, b < a); x.stroke(); };
const rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(a, b, w, h, r) : x.rect(a, b, w, h); };
/* 앞길 모양: 화면 속 지도에 쓴다 */
function road(x, W, H, st, col, w, ox = 0.5, oy = 0.86, k = 0.55) {
  const P = st.path; if (!P || P.length < 2) return; x.save(); x.beginPath(); P.forEach((p, i) => { const a = W * ox + p[0] * k * H / 260, b = H * oy - p[1] * k * H / 260; i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.lineJoin = x.lineCap = 'round'; x.lineWidth = w * 1.8; x.strokeStyle = 'rgba(255,255,255,.14)'; x.stroke(); x.lineWidth = w; x.strokeStyle = col; x.stroke(); x.restore();
}
const sign = (x, cx, cy, r, v) => { if (!v) return; x.fillStyle = '#d02a22'; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(cx, cy, r * 0.76, 0, TAU); x.fill(); x.fillStyle = '#111'; T(x, v, cx, cy + r * 0.05, r * (v > 99 ? 0.72 : 0.9), 800); };
const turn = (x, W, y, s, st) => { if (!st.blink || !st.blinkOn) return; x.fillStyle = '#41e07a'; for (const d of [-1, 1]) if (st.blink === d || st.blink === 2) { const c = d < 0 ? W * 0.06 : W * 0.94; x.beginPath(); x.moveTo(c + d * s, y); x.lineTo(c, y - s); x.lineTo(c, y - s * 0.45); x.lineTo(c - d * s, y - s * 0.45); x.lineTo(c - d * s, y + s * 0.45); x.lineTo(c, y + s * 0.45); x.lineTo(c, y + s); x.fill(); } };

export const PANEL = {
  comet(x, W, H, s) { // 유성: 꼬리를 끄는 선
    x.fillStyle = '#05090a'; x.fillRect(0, 0, W, H); const p = clamp(s.kwF, -0.35, 1), cx = W * 0.5; const Y = (t) => H * (0.86 - 0.12 * Math.sin(t * Math.PI)); const X = (t) => W * (0.12 + 0.76 * t);
    x.lineCap = 'round'; x.strokeStyle = 'rgba(255,255,255,.12)'; x.lineWidth = 5; x.beginPath(); for (let i = 0; i <= 40; i++) x.lineTo(X(i / 40), Y(i / 40)); x.stroke(); const z = 0.26, e = z + p * (1 - z); const n = 26; for (let i = 0; i < n; i++) { const t0 = lerp(z, e, i / n), t1 = lerp(z, e, (i + 1) / n); x.strokeStyle = p >= 0 ? `rgba(255,${130 - i * 2},${80 - i},${0.15 + 0.85 * i / n})` : `rgba(110,235,190,${0.2 + 0.8 * i / n})`; x.lineWidth = 3 + 7 * i / n; x.beginPath(); x.moveTo(X(t0), Y(t0)); x.lineTo(X(t1), Y(t1)); x.stroke(); }
    x.fillStyle = '#fff'; x.beginPath(); x.arc(X(e), Y(e), 8, 0, TAU); x.fill(); x.fillStyle = '#f4f6f4'; T(x, s.spd, cx, H * 0.42, H * 0.46, 600); x.fillStyle = 'rgba(255,255,255,.55)'; T(x, 'km/h', cx, H * 0.68, H * 0.075, 500);
    x.fillStyle = '#ff8a5c'; T(x, s.gear, W * 0.24, H * 0.42, H * 0.17, 700); x.fillStyle = 'rgba(255,255,255,.7)'; T(x, `${s.soc}%`, W * 0.76, H * 0.36, H * 0.105, 600); T(x, `${s.range} km`, W * 0.76, H * 0.5, H * 0.075, 500); sign(x, W * 0.88, H * 0.42, H * 0.085, s.limit); turn(x, W, H * 0.13, 15, s);
  },
  wideDial(x, W, H, s) { // 살쾡이: 가운데 큰 회전계, 양옆 부스트와 노면
    x.fillStyle = '#0a0b0a'; x.fillRect(0, 0, W, H); const cx = W / 2, cy = H * 0.6, r = H * 0.5, n = 28, k = clamp(s.rpm / s.red, 0, 1.08); for (let i = 0; i < n; i++) { const t = i / (n - 1), a = Math.PI * (1.0 + t), on = t <= k, hot = t > 0.86; x.save(); x.translate(cx, cy + 26); x.rotate(a); x.fillStyle = on ? (hot ? '#ff4b2e' : '#e9efb0') : 'rgba(255,255,255,.10)'; x.fillRect(r * 1.02, -5, 40, 10); x.restore(); }
    x.fillStyle = '#f2f4e6'; T(x, s.spd, cx, cy - 4, H * 0.38, 700); T(x, s.gear, cx, cy + H * 0.27, H * 0.14, 700); x.fillStyle = 'rgba(255,255,255,.6)'; T(x, '터보', W * 0.15, H * 0.3, H * 0.085, 500); T(x, '앞뒤 힘', W * 0.85, H * 0.3, H * 0.085, 500); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(W * 0.07, H * 0.42, W * 0.16, 14); x.fillRect(W * 0.77, H * 0.42, W * 0.16, 14); x.fillStyle = '#cfe36a'; x.fillRect(W * 0.07, H * 0.42, W * 0.16 * clamp(s.boost, 0, 1), 14); x.fillRect(W * 0.77, H * 0.42, W * 0.16 * clamp(s.split, 0, 1), 14); x.fillStyle = '#f2f4e6'; T(x, `${(s.boost * 1.4).toFixed(1)}`, W * 0.15, H * 0.6, H * 0.13, 600); T(x, `${Math.round((1 - s.split) * 100)}:${Math.round(s.split * 100)}`, W * 0.85, H * 0.6, H * 0.13, 600); sign(x, W * 0.27, H * 0.82, H * 0.075, s.limit); turn(x, W, H * 0.13, 15, s);
  },
  calm(x, W, H, s) { // 둥지: 크고 읽기 쉬운 글자
    x.fillStyle = '#10181a'; x.fillRect(0, 0, W, H); x.fillStyle = '#f0f2ec'; T(x, s.spd, W * 0.24, H * 0.5, H * 0.5, 600); x.fillStyle = 'rgba(240,242,236,.6)'; T(x, 'km/h', W * 0.24, H * 0.82, H * 0.09, 500); road(x, W, H, s, '#9fc79a', 9, 0.56, 0.82, 0.5); x.fillStyle = '#f0f2ec'; x.beginPath(); x.moveTo(W * 0.56, H * 0.72); x.lineTo(W * 0.56 + 11, H * 0.86); x.lineTo(W * 0.56 - 11, H * 0.86); x.fill(); x.fillStyle = 'rgba(240,242,236,.85)'; T(x, s.gear, W * 0.84, H * 0.36, H * 0.2, 600); T(x, `${s.range} km`, W * 0.84, H * 0.62, H * 0.1, 500); sign(x, W * 0.42, H * 0.24, H * 0.1, s.limit); turn(x, W, H * 0.12, 15, s);
  },
  tiger(x, W, H, s) { // 범: 줄무늬 회전계
    x.fillStyle = '#080706'; x.fillRect(0, 0, W, H); const n = 34, k = clamp(s.rpm / s.red, 0, 1.06); for (let i = 0; i < n; i++) { const t = i / (n - 1), px = W * (0.05 + 0.9 * t), h = H * (0.18 + 0.26 * t * t), on = t <= k; x.fillStyle = on ? (t > 0.88 ? '#ff2f1c' : t > 0.7 ? '#ffb01f' : '#f08a12') : 'rgba(240,138,18,.13)'; x.beginPath(); x.moveTo(px, H * 0.06); x.lineTo(px + 16, H * 0.06); x.lineTo(px + 4, H * 0.06 + h); x.lineTo(px - 6, H * 0.06 + h); x.fill(); } if (k > 0.96 && s.blinkFast) { x.fillStyle = 'rgba(255,60,30,.35)'; x.fillRect(0, 0, W, H); }
    x.fillStyle = '#fff3df'; T(x, s.gear, W * 0.5, H * 0.72, H * 0.46, 800); T(x, s.spd, W * 0.2, H * 0.74, H * 0.3, 700); x.fillStyle = 'rgba(255,243,223,.55)'; T(x, 'km/h', W * 0.335, H * 0.8, H * 0.09, 500); x.fillStyle = '#fff3df'; T(x, (s.rpm / 1000).toFixed(1), W * 0.77, H * 0.74, H * 0.24, 700); x.fillStyle = 'rgba(255,243,223,.55)'; T(x, '×1000', W * 0.885, H * 0.78, H * 0.09, 500); turn(x, W, H * 0.55, 14, s);
  },
  flame(x, W, H, s) { // 도깨비: 불꽃이 커지는 계기
    x.fillStyle = '#070812'; x.fillRect(0, 0, W, H); const k = clamp(s.kwF, 0, 1), cx = W / 2, cy = H * 0.6, t = s.t; for (let j = 3; j >= 0; j--) { const R = H * (0.26 + 0.1 * j) * (0.7 + k * 0.55); x.fillStyle = ['#e8ffd0', '#8dffb8', '#2f8dff', '#2433d6'][j]; x.globalAlpha = [0.95, 0.7, 0.55, 0.45][j] * (0.35 + 0.65 * k); x.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, up = Math.max(0, -Math.sin(a)), fl = Math.sin(a * 5 + t * 9 + j) * 0.12 + Math.sin(a * 9 - t * 13 + j * 2) * 0.07; const r = R * (0.78 + up * (0.5 + fl * 2)); x.lineTo(cx + Math.cos(a) * r * 0.8, cy + Math.sin(a) * r * 0.78); } x.fill(); } x.globalAlpha = 1; x.fillStyle = '#05060c'; x.beginPath(); x.arc(cx, cy, H * 0.27, 0, TAU); x.fill(); x.fillStyle = '#fff'; T(x, s.spd, cx, cy, H * 0.3, 800);
    x.fillStyle = '#c8ff3e'; T(x, s.gear, W * 0.2, H * 0.5, H * 0.34, 800); x.fillStyle = 'rgba(255,255,255,.6)'; T(x, '흉내 변속', W * 0.2, H * 0.78, H * 0.085, 500); x.fillStyle = '#fff'; T(x, `${Math.round(s.rpm / 100) * 100}`, W * 0.8, H * 0.46, H * 0.17, 700); x.fillStyle = 'rgba(255,255,255,.6)'; T(x, 'rpm(가짜)', W * 0.8, H * 0.65, H * 0.085, 500); turn(x, W, H * 0.13, 15, s);
  },
  wave(x, W, H, s) { // 물결: 흐르는 선 위의 숫자
    x.fillStyle = '#0a1a1c'; x.fillRect(0, 0, W, H); const k = clamp(Math.abs(s.kwF), 0, 1); for (let j = 0; j < 4; j++) { x.strokeStyle = s.kwF >= 0 ? `rgba(180,235,220,${0.75 - j * 0.17})` : `rgba(140,255,170,${0.75 - j * 0.17})`; x.lineWidth = 4 - j * 0.7; x.beginPath(); for (let i = 0; i <= 60; i++) { const t = i / 60; x.lineTo(t * W, H * 0.76 + Math.sin(t * 9 + s.t * (1.2 + j * 0.2) + j) * H * (0.02 + k * 0.13) * Math.sin(t * Math.PI) + j * 5); } x.stroke(); }
    x.fillStyle = '#effaf4'; T(x, s.spd, W * 0.5, H * 0.38, H * 0.48, 500); x.fillStyle = 'rgba(239,250,244,.6)'; T(x, 'km/h', W * 0.655, H * 0.5, H * 0.08, 500, 'left'); x.fillStyle = '#effaf4'; T(x, s.gear, W * 0.2, H * 0.36, H * 0.15, 600); T(x, `${s.soc}%`, W * 0.84, H * 0.3, H * 0.11, 500); sign(x, W * 0.32, H * 0.36, H * 0.085, s.limit); turn(x, W, H * 0.12, 14, s);
  },
  lcd(x, W, H, s) { // 바늘 계기 사이의 작은 창
    x.fillStyle = s.lcdBg || '#0a0b0c'; x.fillRect(0, 0, W, H); x.fillStyle = s.lcdInk || '#f0ece2'; T(x, s.gear, W * 0.5, H * 0.27, H * 0.36, 700); T(x, s.spd, W * 0.5, H * 0.62, H * 0.24, 600); x.globalAlpha = 0.6; T(x, `${s.odo} km`, W * 0.5, H * 0.86, H * 0.115, 500); x.globalAlpha = 1; turn(x, W, H * 0.14, 15, s);
  },
  strip(x, W, H, s) { // 고요: 앞유리 아래 가는 띠
    x.clearRect(0, 0, W, H); x.fillStyle = '#0b0e0f'; x.fillRect(0, 0, W, H); x.fillStyle = '#f3f6f4'; T(x, s.spd, W * 0.255, H * 0.52, H * 0.74, 500); x.fillStyle = 'rgba(243,246,244,.5)'; T(x, s.gear, W * 0.17, H * 0.52, H * 0.42, 500); T(x, `${s.soc}%`, W * 0.345, H * 0.54, H * 0.36, 500); x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(W * 0.42, H * 0.48, W * 0.34, 4); const k = s.kwF; x.fillStyle = k >= 0 ? '#f3f6f4' : '#7ddf9a'; x.fillRect(W * 0.505, H * 0.44, W * 0.25 * clamp(k, -0.34, 1), 8); if (s.limit) sign(x, W * 0.81, H * 0.5, H * 0.32, s.limit); turn(x, W, H * 0.5, 15, s);
  },
};
export const SCREEN = {
  map(x, W, H, s, c) { x.fillStyle = c.bg; x.fillRect(0, 0, W, H); x.strokeStyle = c.grid; x.lineWidth = 2; const o = (s.odoM % 80) / 80 * 46; for (let i = -1; i < 9; i++) { x.beginPath(); x.moveTo(0, i * 46 + o); x.lineTo(W, i * 46 + o - 20); x.stroke(); } for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(i * W / 5, 0); x.lineTo(i * W / 5 - 26, H); x.stroke(); } road(x, W, H, s, c.line, 13, 0.56, 0.8, 0.85); x.fillStyle = c.ink; x.beginPath(); x.moveTo(W * 0.56, H * 0.7); x.lineTo(W * 0.56 + 15, H * 0.85); x.lineTo(W * 0.56, H * 0.81); x.lineTo(W * 0.56 - 15, H * 0.85); x.fill();
    const tall = W < H * 1.15, u = tall ? Math.min(H * 0.095, W * 0.1) : H * 0.105, fit = (t, k, w, mx) => { let z = u * k; x.font = `${w} ${z}px Pretendard, sans-serif`; const m = x.measureText(t).width; if (m > mx) z *= mx / m; return z; }, cw = tall ? W - 28 : W * 0.5, a = fit(s.place, 1, 700, cw - 32), b = fit(s.next, 0.78, 500, cw - 32);
    x.fillStyle = c.card; rr(x, 14, 14, cw, u * 2.9, 14); x.fill(); x.fillStyle = c.ink; T(x, s.place, 28, 14 + u * 0.95, a, 700, 'left'); x.globalAlpha = 0.72; T(x, s.next, 28, 14 + u * 2.05, b, 500, 'left'); x.globalAlpha = 1; const ty = tall ? H - u * 0.9 : 14 + u * 0.8; T(x, s.clock, W - 20, ty, u * 0.85, 600, 'right'); x.globalAlpha = 0.65; T(x, s.temp, tall ? 24 : W - 20, tall ? ty : ty + u, u * 0.7, 500, tall ? 'left' : 'right'); x.globalAlpha = 1; },
};
