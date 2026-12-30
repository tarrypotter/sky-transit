import * as THREE from 'three';
import { clamp, lerp } from './util.js';
import { patch } from './sky.js';

/* 핸들을 쥔 손: 둥근 마디를 부드럽게 이어 붙인 뒤 겉면을 뽑는다 */
const cap = (p, a, b, ra, rb) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], px = p[0] - a[0], py = p[1] - a[1], pz = p[2] - a[2]; const h = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz), 0, 1); return Math.hypot(px - bx * h, py - by * h, pz - bz * h) - lerp(ra, rb, h); };
const smin = (a, b, k) => { const h = clamp(0.5 + 0.5 * (b - a) / k, 0, 1); return lerp(b, a, h) - k * h * (1 - h); };

function field(g) {
  const F = [[0.031, 0.0100, 0.98], [0.0105, 0.0104, 1.03], [-0.0105, 0.0100, 1.0], [-0.0305, 0.0088, 0.9]], fingers = F.map(([y, r, l]) => { const q = g + r; return [[[q + 0.013, y * 0.92, 0.016], [q + 0.006, y, -g * 0.9 - 0.004], r * 1.18, r * 1.12], [[q + 0.006, y, -g * 0.9 - 0.004], [0.004, y * 1.02 - 0.001, -(g + r * 0.9) * l], r * 1.1, r], [[0.004, y * 1.02 - 0.001, -(g + r * 0.9) * l], [-(g + r * 0.45), y * 1.02 - 0.002, -g * 0.55], r, r * 0.84]]; });
  const P = [[[g + 0.0225, 0.026, 0.022], [g + 0.026, -0.027, 0.026], 0.0165, 0.0168], [[g + 0.022, 0.012, 0.031], [g + 0.032, -0.036, 0.044], 0.015, 0.019], [[g + 0.026, -0.03, 0.036], [g + 0.043, -0.056, 0.088], 0.0195, 0.0212], [[g + 0.037, -0.02, 0.034], [g + 0.049, -0.056, 0.092], 0.0165, 0.0215], [[g + 0.046, -0.056, 0.088], [g + 0.062, -0.078, 0.15], 0.0235, 0.027]];
  const th = [[[g + 0.022, -0.014, 0.041], [g + 0.004, 0.014, 0.036], 0.0145, 0.0125], [[g + 0.004, 0.014, 0.036], [-0.003, 0.043, g + 0.0095], 0.0125, 0.0098]];
  return (p) => { let d = 9; for (const c of P) d = smin(d, cap(p, ...c), 0.012); let f = 9; for (const q of fingers) { let e = 9; for (const c of q) e = smin(e, cap(p, ...c), 0.004); f = smin(f, e, 0.0022); } d = smin(d, f, 0.0065); let t = 9; for (const c of th) t = smin(t, cap(p, ...c), 0.006); return smin(d, t, 0.006); };
}
function nets(f, lo, hi, st) {
  const N = [0, 1, 2].map((i) => Math.ceil((hi[i] - lo[i]) / st) + 1), [X, Y, Z] = N, V = new Float32Array(X * Y * Z), id = new Int32Array(X * Y * Z).fill(-1), at = (i, j, k) => (k * Y + j) * X + i, P = [], I = [];
  for (let k = 0; k < Z; k++) for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) V[at(i, j, k)] = f([lo[0] + i * st, lo[1] + j * st, lo[2] + k * st]);
  for (let k = 0; k < Z - 1; k++) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) {
    let n = 0, sx = 0, sy = 0, sz = 0; const c = []; for (let q = 0; q < 8; q++) c.push(V[at(i + (q & 1), j + ((q >> 1) & 1), k + (q >> 2))]); let s = 0; for (const v of c) if (v < 0) s++; if (!s || s === 8) continue;
    for (const [a, b] of ED) { const u = c[a], v = c[b]; if (u < 0 === v < 0) continue; const t = u / (u - v); sx += lerp(a & 1, b & 1, t); sy += lerp((a >> 1) & 1, (b >> 1) & 1, t); sz += lerp(a >> 2, b >> 2, t); n++; }
    id[at(i, j, k)] = P.length / 3; P.push(lo[0] + (i + sx / n) * st, lo[1] + (j + sy / n) * st, lo[2] + (k + sz / n) * st);
  }
  for (let k = 1; k < Z - 1; k++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) { const v = V[at(i, j, k)]; for (const [d, a, b] of [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[0, 1, 0], [0, 0, 1], [1, 0, 0]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]]]) { const w = V[at(i + d[0], j + d[1], k + d[2])]; if (v < 0 === w < 0) continue; const q = (s, t) => id[at(i - a[0] * s - b[0] * t, j - a[1] * s - b[1] * t, k - a[2] * s - b[2] * t)]; const A = q(0, 0), B = q(1, 0), C = q(1, 1), D = q(0, 1); if (A < 0 || B < 0 || C < 0 || D < 0) continue; if (v < 0) I.push(A, B, C, A, C, D); else I.push(A, C, B, A, D, C); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
const ED = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
const cache = {};
export function handGeo(grip) {
  const key = grip.toFixed(4); if (cache[key]) return cache[key]; const f = field(grip), g = nets(f, [-0.045, -0.12, -0.05], [0.12, 0.07, 0.146], 0.0036); g.deleteAttribute('uv');
  const p = g.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const kn = Math.exp(-Math.pow((x - grip - 0.024) / 0.012, 2) - Math.pow((z - 0.004) / 0.016, 2)) * 0.6 + Math.exp(-Math.pow((z + grip + 0.012) / 0.01, 2)) * 0.35; const cr = Math.abs(Math.sin((y + 0.0205) / 0.0205 * Math.PI)); c.set([0.47 + kn * 0.05, 0.265 - kn * 0.05, 0.175 - kn * 0.04].map((v) => v * lerp(1, 0.92, (1 - cr) * (z < 0.01 ? 1 : 0))), i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return (cache[key] = g);
}
export function hands(o) {
  const skin = patch(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.6, sheen: 0.12, sheenColor: new THREE.Color(0.9, 0.35, 0.22), sheenRoughness: 0.5, envMapIntensity: 0.4 }), { cabin: 1, key: 'skin', normal: 'vec3 q=vWp*0.+vHp*900.; normal=normalize(normal+(vec3(ns(q.xy),ns(q.yz),ns(q.zx))-.5)*.10);', vHead: 'varying vec3 vHp;', vert: 'vHp=position;', fHead: 'varying vec3 vHp;' });
  const cloth = patch(new THREE.MeshStandardMaterial({ color: o.sleeve, roughness: 0.95, envMapIntensity: 0.35, normalMap: o.cloth, normalScale: new THREE.Vector2(0.6, 0.6), side: THREE.DoubleSide }), { cabin: 1, key: 'sleeve' });
  const geo = handGeo(o.grip), out = [];
  for (const s of [-1, 1]) {
    const h = new THREE.Group(), m = new THREE.Mesh(geo, skin); m.castShadow = m.receiveShadow = true; h.add(m); if (s < 0) m.scale.x = -1; // 거울상
    // 소매
    const N = 22, A = 20, P = [], I = [], uv = []; for (let i = 0; i <= N; i++) { const t = i / N, r = lerp(0.034, 0.062, Math.pow(t, 0.8)) + (i === 0 ? -0.004 : 0) + (i > 0 && i < 3 ? 0.002 : 0); for (let a = 0; a <= A; a++) { const q = a / A * Math.PI * 2, fold = 1 + 0.045 * Math.sin(t * 34 + Math.sin(q * 2) * 1.7) * Math.exp(-t * 2.2) + 0.03 * Math.sin(t * 13 + q * 3); P.push(Math.cos(q) * r * fold * 1.08, Math.sin(q) * r * fold, t * 0.36 - 0.012); uv.push(a / A * 3, t * 5); } } for (let i = 0; i < N; i++) for (let a = 0; a < A; a++) { const k = i * (A + 1) + a; I.push(k, k + 1, k + A + 1, k + 1, k + A + 2, k + A + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(I); g.computeVertexNormals(); const sl = new THREE.Mesh(g, cloth); sl.castShadow = sl.receiveShadow = true; { const k = new THREE.Mesh(new THREE.SphereGeometry(0.0385, 20, 14), cloth); k.position.z = 0.012; k.scale.set(1.02, 0.96, 1); k.castShadow = k.receiveShadow = true; sl.add(k); } // 손목이 꺾여도 소매가 이어지게
    out.push({ s, h, sl, wrist: new THREE.Vector3(s * (o.grip + 0.0555), -0.0705, 0.127) });
  }
  return out;
}
