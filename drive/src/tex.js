import * as THREE from 'three';
import { rng, clamp, lerp } from './util.js';

export const FONT = "'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif";
export function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
export function ctex(c, o = {}) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = o.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  t.anisotropy = o.aniso || 4; if (o.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
/* 그래픽 메모리로 올린 뒤에는 그림 원본을 비운다. 사파리는 캔버스에 쓸 수 있는 메모리가 적다 */
export function once(t) { t.onUpdate = () => { const c = t.image; if (c && c.width > 1 && !once.keep) { t.onUpdate = null; c.width = c.height = 1; } }; return t; }
function dtex(data, w, h, o = {}) {
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat); t.colorSpace = o.srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = o.clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = o.aniso || 8; t.needsUpdate = true; return t;
}
/* 이어 붙는 잡음 */
function tiled(n, cells, r) {
  const g = Array.from({ length: cells * cells }, () => r()), out = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const fx = (x / n) * cells, fy = (y / n) * cells, xi = Math.floor(fx), yi = Math.floor(fy); let u = fx - xi, v = fy - yi; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
    const G = (a, b) => g[(b % cells) * cells + (a % cells)];
    out[y * n + x] = lerp(lerp(G(xi, yi), G(xi + 1, yi), u), lerp(G(xi, yi + 1), G(xi + 1, yi + 1), u), v);
  }
  return out;
}
function normalFrom(h, n, k) {
  const d = new Uint8Array(n * n * 4), at = (x, y) => h[((y + n) % n) * n + ((x + n) % n)];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const dx = (at(x - 1, y) - at(x + 1, y)) * k, dy = (at(x, y - 1) - at(x, y + 1)) * k, l = Math.hypot(dx, dy, 1), i = (y * n + x) * 4;
    d[i] = (dx / l * 0.5 + 0.5) * 255; d[i + 1] = (dy / l * 0.5 + 0.5) * 255; d[i + 2] = (1 / l * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  return d;
}
export function asphalt() {
  const n = 256, r = rng(5), a = tiled(n, 128, r), b = tiled(n, 32, r), c = tiled(n, 6, r), h = new Float32Array(n * n), d = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    const g = r(); h[i] = a[i] * 0.6 + g * 0.5 + b[i] * 0.2;
    const v = 108 + (a[i] - 0.5) * 30 + (g - 0.5) * 30 + (b[i] - 0.5) * 14 + (c[i] - 0.5) * 14 + (g > 0.99 ? 34 : 0);
    d[i * 4] = v; d[i * 4 + 1] = v; d[i * 4 + 2] = v * 1.015; d[i * 4 + 3] = 255;
  }
  return { map: dtex(d, n, n, { srgb: true, aniso: 8 }), normalMap: dtex(normalFrom(h, n, 0.7), n, n) };
}
export function groundTex() {
  const n = 256, r = rng(9), a = tiled(n, 100, r), b = tiled(n, 24, r), c = tiled(n, 5, r), h = new Float32Array(n * n), d = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    h[i] = a[i] * 0.7 + b[i] * 0.8; const v = 128 + (a[i] - 0.5) * 110 + (b[i] - 0.5) * 60 + (c[i] - 0.5) * 30;
    d[i * 4] = clamp(v, 0, 255); d[i * 4 + 1] = clamp(v * 1.0, 0, 255); d[i * 4 + 2] = clamp(v * 0.95, 0, 255); d[i * 4 + 3] = 255;
  }
  return { map: dtex(d, n, n, { srgb: true }), normalMap: dtex(normalFrom(h, n, 1.6), n, n) };
}
export function leather(k = 1) {
  const n = 256, r = rng(21), h = new Float32Array(n * n).fill(9), P = [];
  for (let i = 0; i < 900; i++) P.push([r() * n, r() * n]);
  const cell = 16, G = {}; for (const p of P) { const key = Math.floor(p[0] / cell) + ',' + Math.floor(p[1] / cell); (G[key] = G[key] || []).push(p); }
  const m = n / cell;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let a = 99, b = 99; const cx = Math.floor(x / cell), cy = Math.floor(y / cell);
    for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) for (const p of G[((cx + i + m) % m) + ',' + ((cy + j + m) % m)] || []) {
      let dx = Math.abs(p[0] - x), dy = Math.abs(p[1] - y); if (dx > n / 2) dx = n - dx; if (dy > n / 2) dy = n - dy; const q = Math.hypot(dx, dy); if (q < a) { b = a; a = q; } else if (q < b) b = q;
    }
    h[y * n + x] = Math.min((b - a) / 3, 1) + r() * 0.08;
  }
  return dtex(normalFrom(h, n, 1.4 * k), n, n);
}
export function fabric() {
  const n = 128, r = rng(4), h = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x % 8, v = y % 8, q = (Math.floor(x / 8) + Math.floor(y / 8)) % 2; h[y * n + x] = (q ? Math.sin((u + 0.5) / 8 * 3.14) : Math.sin((v + 0.5) / 8 * 3.14)) + r() * 0.35; }
  return dtex(normalFrom(h, n, 1.3), n, n);
}
export function wood(base, dark, seed = 1, open = 1) {
  const [c, x] = canvas(512, 256), r = rng(seed); x.fillStyle = base; x.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 230; i++) { const y0 = r() * 256, a = r() * 0.22 + 0.03; x.strokeStyle = r() < 0.72 ? dark : '#fff3da'; x.globalAlpha = r() < 0.72 ? a : a * 0.35; x.lineWidth = r() * 1.8 + 0.3; x.beginPath(); const p = r() * 9, q = r() * 5 + 1; for (let k = 0; k <= 512; k += 16) x.lineTo(k, y0 + Math.sin(k / 512 * 6.28 + p) * q + Math.sin(k / 256 * 6.28 + y0 * 0.03) * 3); x.stroke(); }
  x.globalAlpha = 0.5 * open; x.strokeStyle = dark; for (let i = 0; i < 700; i++) { const a = r() * 512, b = r() * 256; x.lineWidth = 0.6; x.beginPath(); x.moveTo(a, b); x.lineTo(a + 4 + r() * 14, b); x.stroke(); }
  x.globalAlpha = 1; return ctex(c, { repeat: true });
}
export function carbon() {
  const [c, x] = canvas(64, 64); x.fillStyle = '#0c0d0f'; x.fillRect(0, 0, 64, 64);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const k = (i + j) % 4 < 2; const g = k ? x.createLinearGradient(i * 8, 0, i * 8 + 8, 0) : x.createLinearGradient(0, j * 8, 0, j * 8 + 8); g.addColorStop(0, '#15171a'); g.addColorStop(0.5, k ? '#3a3e44' : '#25282d'); g.addColorStop(1, '#101214'); x.fillStyle = g; x.fillRect(i * 8, j * 8, 8, 8); }
  return ctex(c, { repeat: true });
}

/* ── 나뭇잎과 풀: 직접 그린 한 장 ── 4×2칸 (칸마다 256) ── */
export function foliage() {
  const S = 256, [c, x] = canvas(S * 4, S * 2), r = rng(77);
  const cell = (i, j, f) => { x.save(); x.translate(i * S, j * S); x.beginPath(); x.rect(2, 2, S - 4, S - 4); x.clip(); f(); x.restore(); };
  const leaf = (px, py, l, w, a, col) => { x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = col; x.beginPath(); x.moveTo(-l, 0); x.quadraticCurveTo(0, -w, l, 0); x.quadraticCurveTo(0, w, -l, 0); x.fill(); x.restore(); };
  const g = (v, s = 0) => `rgb(${clamp(v * 0.94 + s, 0, 255) | 0},${clamp(v, 0, 255) | 0},${clamp(v * 0.72, 0, 255) | 0})`;
  // 0 활엽 잎 뭉치
  cell(0, 0, () => {
    x.strokeStyle = 'rgb(66,56,44)'; for (let i = 0; i < 16; i++) { const a = r() * 6.28, l = 40 + r() * 70; x.lineWidth = 2.4; x.beginPath(); x.moveTo(128, 134); x.quadraticCurveTo(128 + Math.cos(a) * l * 0.5 + r() * 12, 134 + Math.sin(a) * l * 0.5, 128 + Math.cos(a) * l, 134 + Math.sin(a) * l); x.stroke(); }
    for (let k = 0; k < 3; k++) for (let i = 0; i < 420; i++) { const a = r() * 6.28, q = Math.pow(r(), 0.55) * 116 * (0.72 + 0.28 * Math.sin(a * 5 + 1)); const px = 128 + Math.cos(a) * q, py = 128 + Math.sin(a) * q * 0.92; leaf(px, py, 5 + r() * 5, 3.4 + r() * 3, r() * 6.28, g(70 + k * 42 + (128 - py) * 0.32 + r() * 46, r() * 12)); }
  });
  // 1 침엽 가지
  cell(1, 0, () => {
    for (let b = 0; b < 15; b++) { const a = -0.1 + (b / 14) * 3.34 + (r() - 0.5) * 0.2, l = 70 + r() * 52; const ex = Math.cos(a) * l, ey = -Math.sin(a) * l * 0.86 + 40;
      x.strokeStyle = 'rgb(80,62,46)'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(128, 168); x.lineTo(128 + ex, 128 + ey); x.stroke();
      for (let i = 0; i < 90; i++) { const t = 0.2 + r() * 0.85, px = 128 + ex * t, py = 168 + (ey - 40) * t, q = a + (r() - 0.5) * 2.6, m = 11 + r() * 13; x.strokeStyle = g(64 + r() * 86 + (128 - py) * 0.25, 0); x.lineWidth = 1.3; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(q) * m, py - Math.sin(q) * m); x.stroke(); } }
  });
  // 2 멀리서 보는 활엽수 한 그루
  cell(2, 0, () => {
    x.strokeStyle = 'rgb(74,62,50)'; x.lineWidth = 9; x.beginPath(); x.moveTo(128, 256); x.lineTo(128, 130); x.stroke(); x.lineWidth = 4; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(128, 190 - i * 9); x.lineTo(128 + (i % 2 ? 1 : -1) * (36 + r() * 26), 140 - i * 11); x.stroke(); }
    const B = []; for (let i = 0; i < 15; i++) { const a = r() * 6.28, q = Math.sqrt(r()); B.push([128 + Math.cos(a) * q * 68, 100 + Math.sin(a) * q * 62, 26 + r() * 20]); } B.sort((a, b) => b[1] - a[1]);
    for (const [bx, by, br] of B) for (let i = 0; i < 230; i++) { const a = r() * 6.28, q = Math.pow(r(), 0.6) * br, px = bx + Math.cos(a) * q, py = by + Math.sin(a) * q; leaf(px, py, 2.6 + r() * 2.6, 2 + r() * 1.6, r() * 6.28, g(66 + (by + br - py) / br * 46 + (128 - by) * 0.34 + r() * 40, r() * 10)); }
  });
  // 3 멀리서 보는 침엽수
  cell(3, 0, () => {
    x.strokeStyle = 'rgb(78,60,46)'; x.lineWidth = 6; x.beginPath(); x.moveTo(128, 256); x.lineTo(128, 20); x.stroke();
    for (let k = 0; k < 26; k++) { const y0 = 226 - k * 8.3, w = (1 - k / 27) * 78 * (0.8 + r() * 0.35) + 4; for (let i = 0; i < 120; i++) { const t = (r() - 0.5) * 2, px = 128 + t * w, py = y0 + Math.abs(t) * w * 0.34 - r() * 8; x.strokeStyle = g(48 + (1 - Math.abs(t)) * 26 + r() * 62, 0); x.lineWidth = 1.5; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (t > 0 ? 1 : -1) * (3 + r() * 7), py + 3 + r() * 5); x.stroke(); } }
  });
  // 4 풀
  cell(0, 1, () => { for (let i = 0; i < 260; i++) { const px = 14 + r() * 228, h = 60 + r() * 165 * (1 - Math.abs(px - 128) / 190), b = (r() - 0.5) * 60; x.strokeStyle = g(74 + r() * 118, 8 + r() * 26); x.lineWidth = 1.6 + r() * 2.2; x.beginPath(); x.moveTo(px, 256); x.quadraticCurveTo(px + b * 0.2, 256 - h * 0.6, px + b, 256 - h); x.stroke(); } });
  // 5 억새
  cell(1, 1, () => { for (let i = 0; i < 60; i++) { const px = 40 + r() * 176, h = 130 + r() * 105, b = (r() - 0.3) * 70; x.strokeStyle = `rgb(${150 + r() * 50 | 0},${132 + r() * 40 | 0},${88 + r() * 30 | 0})`; x.lineWidth = 1.8; x.beginPath(); x.moveTo(px, 256); x.quadraticCurveTo(px, 256 - h * 0.7, px + b, 256 - h); x.stroke(); for (let k = 0; k < 24; k++) { const t = r(); x.strokeStyle = `rgba(${220 + r() * 35 | 0},${206 + r() * 30 | 0},${176 + r() * 30 | 0},.9)`; x.lineWidth = 1.5; const qx = px + b * (0.72 + t * 0.32), qy = 256 - h * (0.8 + t * 0.22); x.beginPath(); x.moveTo(qx, qy); x.lineTo(qx + 4 + r() * 12, qy + 3 + r() * 9); x.stroke(); } } });
  // 6 덤불
  cell(2, 1, () => { for (let k = 0; k < 3; k++) for (let i = 0; i < 520; i++) { const a = r() * 3.3 - 0.08, q = Math.pow(r(), 0.5) * (88 + 22 * Math.sin(a * 6)), px = 128 + Math.cos(a) * q * 1.08, py = 246 - Math.sin(a) * q * 1.35; leaf(px, py, 4 + r() * 4, 2.6 + r() * 2.4, r() * 6.28, g(58 + k * 36 + (250 - py) * 0.3 + r() * 42, r() * 10)); } });
  // 7 헐벗은 가지
  cell(3, 1, () => { const br = (px, py, a, l, w) => { if (l < 6) return; const ex = px + Math.cos(a) * l, ey = py - Math.sin(a) * l; x.strokeStyle = `rgb(${88 + r() * 24 | 0},${76 + r() * 20 | 0},${66 + r() * 16 | 0})`; x.lineWidth = w; x.beginPath(); x.moveTo(px, py); x.lineTo(ex, ey); x.stroke(); const n = w > 5 ? 3 : 2; for (let i = 0; i < n; i++) br(ex, ey, a + (r() - 0.5) * 1.25, l * (0.66 + r() * 0.2), w * 0.66); }; br(128, 256, 1.57, 54, 9); });
  // 투명한 곳까지 비슷한 색을 깔아 테두리가 희게 뜨지 않게
  const im = x.getImageData(0, 0, S * 4, S * 2), d = im.data, avg = [];
  for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { let a = 0, b = 0, e = 0, n = 0; for (let y = 0; y < S; y += 3) for (let q = 0; q < S; q += 3) { const k = ((j * S + y) * S * 4 + i * S + q) * 4; if (d[k + 3] > 200) { a += d[k]; b += d[k + 1]; e += d[k + 2]; n++; } } avg.push([a / n, b / n, e / n]); }
  const out = new Uint8Array(d.length), W = S * 4, H = S * 2;
  for (let y = 0; y < H; y++) for (let q = 0; q < W; q++) { const k = (y * W + q) * 4, t = ((H - 1 - y) * W + q) * 4, m = avg[(y >= S ? 4 : 0) + Math.floor(q / S)], al = d[k + 3] / 255; for (let e = 0; e < 3; e++) out[t + e] = lerp(m[e], d[k + e], al > 0.02 ? 1 : 0); out[t + 3] = d[k + 3]; }
  return dtex(out, W, H, { srgb: true, clamp: true, aniso: 2 });
}
export function glow() {
  const [c, x] = canvas(64, 64), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.12, 'rgba(255,255,255,.62)'); g.addColorStop(0.35, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return ctex(c);
}
