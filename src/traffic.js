import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, clamp, lerp, damp } from './util.js';
import { patch } from './sky.js';
import { col, M } from './kit.js';
import { crowd } from './people.js';

/* 1층을 달리는 차들. 모양은 다섯 가지, 색은 대마다 다르게. 창과 등은 칠한 번호로 셰이더가 나눈다 */
const PAINT = ['#e9e8e4', '#dddfe0', '#17191b', '#2a2d31', '#8d9296', '#60666b', '#23364d', '#74261f', '#cfc7b6', '#39463c', '#b8bcbe', '#f2f1ec'].map(col);
function car(o) { // 옆모습 두 겹(몸통, 유리실)을 폭 방향으로 부풀린다
  const G = [], add = (g, part) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const n = g.attributes.position.count, A = new Float32Array(n).fill(part); g.setAttribute('aP', new THREE.BufferAttribute(A, 1)); G.push(g); };
  const loft = (P, w0, w1, y0, y1, part) => { const s = new THREE.Shape(); P.forEach((p, i) => (i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]))); const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false, steps: 4, curveSegments: 4 }), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i), z = q.getZ(i) - 0.5, t = clamp((y - y0) / (y1 - y0), 0, 1), e = Math.abs(z) > 0.49 ? 0.94 : 1; q.setX(i, q.getX(i) * e); q.setZ(i, z * 2 * lerp(w0, w1, t * t)); if (e < 1) q.setY(i, y0 + (y - y0) * 0.97 + 0.01); } g.computeVertexNormals(); add(g, part); };
  const h = o.L / 2; loft(o.body, o.W / 2, o.W / 2 - 0.06, o.b0, o.b1, 1); if (o.cab) loft(o.cab, o.W / 2 - 0.08, o.W / 2 - 0.26, o.b1 - 0.02, o.H, 2); if (o.roof) loft(o.roof, o.W / 2 - 0.25, o.W / 2 - 0.27, o.H - 0.05, o.H + 0.03, 1);
  for (const x of o.wh) for (const z of [-1, 1]) { add(new THREE.CylinderGeometry(o.r, o.r, 0.24, 14).rotateX(Math.PI / 2).translate(x, o.r, z * (o.W / 2 - 0.10)), 3); add(new THREE.CylinderGeometry(o.r * 0.6, o.r * 0.6, 0.02, 12).rotateX(Math.PI / 2).translate(x, o.r, z * (o.W / 2 + 0.025)), 6); } for (const z of [-1, 1]) { add(new THREE.BoxGeometry(0.08, 0.14, 0.38).translate(h - 0.03, o.b0 + (o.hl || 0.42), z * (o.W / 2 - 0.30)), 4); add(new THREE.BoxGeometry(0.08, 0.13, 0.42).translate(-h + 0.03, o.b0 + (o.tl || 0.48), z * (o.W / 2 - 0.29)), 5); } if (o.more) o.more(add); return mergeGeometries(G);
}
const KINDS = () => [
  { g: car({ L: 4.6, W: 1.84, H: 1.44, b0: 0.22, b1: 0.86, r: 0.33, wh: [1.4, -1.36], body: [[-2.3, 0.3], [-2.28, 0.86], [-1.6, 0.93], [0.95, 0.9], [2.0, 0.72], [2.3, 0.55], [2.28, 0.26], [-2.2, 0.24]], cab: [[-1.85, 0.88], [-1.05, 1.40], [0.05, 1.42], [1.1, 0.86]], roof: [[-1.0, 1.39], [-0.9, 1.44], [0.0, 1.45], [0.08, 1.41]] }), hx: 2.25, hy: 0.62, w: 3 },
  { g: car({ L: 4.65, W: 1.9, H: 1.66, b0: 0.28, b1: 1.0, r: 0.37, wh: [1.42, -1.4], body: [[-2.3, 0.36], [-2.3, 1.02], [0.95, 1.03], [2.05, 0.92], [2.32, 0.7], [2.3, 0.32], [-2.2, 0.3]], cab: [[-2.2, 1.0], [-1.85, 1.62], [0.2, 1.65], [1.2, 1.0]], roof: [[-1.9, 1.6], [-1.75, 1.69], [0.1, 1.69], [0.25, 1.62]] }), hx: 2.28, hy: 0.74, w: 3 },
  { g: car({ L: 3.6, W: 1.6, H: 1.5, b0: 0.22, b1: 0.9, r: 0.29, wh: [1.15, -1.15], body: [[-1.8, 0.3], [-1.8, 0.92], [0.95, 0.92], [1.6, 0.74], [1.8, 0.5], [1.76, 0.26], [-1.7, 0.24]], cab: [[-1.72, 0.9], [-1.45, 1.46], [0.1, 1.49], [1.0, 0.9]], roof: [[-1.45, 1.44], [-1.35, 1.52], [0.05, 1.53], [0.15, 1.46]] }), hx: 1.76, hy: 0.6, w: 1.4 },
  { g: car({ L: 5.1, W: 1.74, H: 1.95, b0: 0.4, b1: 1.12, r: 0.34, wh: [1.75, -1.35], body: [[-2.55, 0.62], [-2.55, 0.80], [1.1, 0.82], [1.12, 1.14], [2.4, 1.12], [2.55, 0.8], [2.5, 0.42], [1.2, 0.42]], cab: [[1.16, 1.1], [1.2, 1.9], [2.0, 1.92], [2.42, 1.1]], more: (a) => { a(new THREE.BoxGeometry(3.5, 0.34, 0.05).translate(-0.7, 1.0, 0.85), 1); a(new THREE.BoxGeometry(3.5, 0.34, 0.05).translate(-0.7, 1.0, -0.85), 1); a(new THREE.BoxGeometry(2.4, 0.7, 1.3).translate(-0.9, 1.18, 0), 7); } }), hx: 2.5, hy: 0.82, w: 0.9, fix: 6 },
  { g: car({ L: 10.6, W: 2.45, H: 3.05, b0: 0.32, b1: 1.45, r: 0.46, wh: [3.2, -2.7], hl: 0.5, tl: 0.6, body: [[-5.3, 0.4], [-5.3, 1.45], [5.28, 1.45], [5.3, 0.36]], cab: [[-5.28, 1.43], [-5.22, 2.6], [5.16, 2.6], [5.27, 1.43]], more: (a) => a(new THREE.BoxGeometry(10.4, 0.5, 2.16).translate(0, 2.82, 0), 1) }), hx: 5.25, hy: 0.85, w: 0.8, slow: 0.8, bus: 1 },
];
const LANES = [{ u: 4.3, d: 1, v: 12.5 }, { u: 1.0, d: 1, v: 14.5 }, { u: -2.4, d: -1, v: 14 }, { u: -5.7, d: -1, v: 12 }];
export class Traffic {
  constructor(world) {
    this.w = world; this.K = KINDS(); this.r = rng(77); this.list = []; const N = 14; this.root = new THREE.Group(); world.scene.add(this.root);
    this.mat = patch(new THREE.MeshStandardMaterial({ roughness: 0.4, envMapIntensity: 1.1 }), { key: 'cars', vHead: 'attribute float aP; attribute vec4 iC; varying float vK; varying vec4 vCc;', vert: 'vK=aP; vCc=iC;', fHead: 'varying float vK; varying vec4 vCc;', frag: 'float k=floor(vK+.5); vec3 c=vCc.rgb; gRough=.28; if(k==2.){ c=vec3(.018,.022,.026); gRough=.05; } else if(k==3.){ c=vec3(.02); gRough=.9; } else if(k==4.){ c=vec3(.7); gEm=vec3(1.,.95,.85)*(.05+2.6*uNight); } else if(k==5.){ c=vec3(.35,.02,.02); gEm=vec3(1.,.04,.02)*(.03+.9*uNight+vCc.a*2.2); } else if(k==6.){ c=vec3(.42,.43,.44); gRough=.35; gMetal=.8; } else if(k==7.){ c=vec3(.42,.34,.22); gRough=.9; } diffuseColor.rgb=c;' });
    this.K.forEach((k) => { const g = new THREE.BufferGeometry(); for (const a in k.g.attributes) g.setAttribute(a, k.g.attributes[a]); k.at = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); g.setAttribute('iC', k.at); k.m = new THREE.InstancedMesh(g, this.mat, N); k.m.castShadow = k.m.receiveShadow = true; k.m.frustumCulled = false; k.m.count = 0; this.root.add(k.m); });
    const pg = new THREE.BufferGeometry(); this.P = new Float32Array(60 * 4 * 3); this.A = new Float32Array(60 * 4 * 4); pg.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); pg.setAttribute('aC', new THREE.BufferAttribute(this.A, 4)); this.pts = new THREE.Points(pg, world.pts); this.pts.frustumCulled = false; this.pts.renderOrder = 6; this.root.add(this.pts); this.o = {};
    this.walk = crowd(world.lite ? 12 : 34, { seed: 9 }); this.root.add(this.walk); this.W = [];
  }
  reset(s, n) {
    const r = this.r, L = this.w.line; this.list = []; const cnt = this.K.map(() => 0); for (let i = 0; i < n; i++) { let q = r() * 9.1, k = 0; for (; k < this.K.length - 1; k++) { q -= this.K[k].w; if (q < 0) break; } if (cnt[k] >= 13) k = 0; if (cnt[k] >= 13) continue; const idx = cnt[k]++, ln = this.K[k].bus ? (r() < 0.5 ? 0 : 3) : r.int(0, 3), p = this.K[k].bus ? [col('#2f63a8'), col('#3f8a4c'), col('#b5413a')][r.int(0, 2)] : r.pick(PAINT); this.list.push({ k, idx, ln, p, s: s - 140 + (i + r()) / n * 620, v: LANES[ln].v, f: 0.85 + r() * 0.3, br: 0 }); } this.K.forEach((k, i) => { k.m.count = cnt[i]; });
    this.W = []; for (let i = 0; i < this.walk.count; i++) this.W.push({ s: s - 120 + r() * 420, u: r() < 0.4 ? -9.2 - r() * 2.4 : 9.2 + r() * 4.8, d: r() < 0.5 ? 1 : -1, v: 1.0 + r() * 0.5, k: 0.9 + r() * 0.16 }); void L;
  }
  update(dt, s, t) {
    const L = this.w.line, o = this.o, near = 150, far = 520; let n = 0; const light = (x, y, z, r, g, b, k) => { if (n >= 240) return; this.P.set([x, y, z], n * 3); this.A.set([r, g, b, k], n * 4); n++; };
    for (const c of this.list) {
      const K = this.K[c.k], ln = LANES[c.ln]; let want = ln.v * c.f * (K.slow || 1); // 신호와 앞차
      for (const q of this.list) if (q !== c && q.ln === c.ln) { const d = (q.s - c.s) * ln.d; if (d > 0 && d < 26) want = Math.min(want, Math.max(0, (d - 8 - (K.bus ? 4 : 0)) * 0.8)); } for (const x of L.xs) { const d = (x - ln.d * 15 - c.s) * ln.d; if (d > 0 && d < 40 && ((t + x * 0.13) % 26) > 15) want = Math.min(want, Math.max(0, (d - K.hx) * 0.7)); }
      const was = c.v; c.v = want < c.v ? damp(c.v, want, 2.2, dt) : Math.min(want, c.v + 2.2 * dt); if (c.v < 0.15 && want < 0.2) c.v = 0; c.br = damp(c.br, was - c.v > 0.6 * dt || c.v < 0.3 ? 1 : 0, 8, dt); c.s += c.v * dt * ln.d; if (c.s > s + far || c.s > L.len - 4) c.s = Math.max(4, s - near) + this.r() * 30; if (c.s < s - near || c.s < 4) c.s = Math.min(L.len - 5, s + far - this.r() * 30);
      L.pt(c.s, ln.u, o); const gr = (L.gf(c.s + 1.5) - L.gf(c.s - 1.5)) / 3 * ln.d, a = o.a + (ln.d < 0 ? Math.PI : 0), ca = Math.cos(a), sa = Math.sin(a), y = o.g + 0.01; K.m.instanceMatrix.array.set([ca, gr, -sa, 0, 0, 1, 0, 0, sa, 0, ca, 0, o.px, y, o.pz, 1], c.idx * 16); K.at.array.set([c.p[0], c.p[1], c.p[2], c.br], c.idx * 4);
      if (this.w.pts.visible) for (const z of [-0.62, 0.62]) { const f = K.hx + 0.1; light(o.px + ca * f + sa * z, y + K.hy, o.pz - sa * f + ca * z, 1.1, 1.0, 0.85, 1.5); light(o.px - ca * f + sa * z, y + K.hy + 0.1, o.pz + sa * f + ca * z, 0.9 + c.br, 0.05, 0.03, 0.8 + c.br * 0.6); }
    }
    for (const k of this.K) { k.m.instanceMatrix.needsUpdate = true; k.at.needsUpdate = true; } this.pts.geometry.setDrawRange(0, n); if (n) { this.pts.geometry.attributes.position.needsUpdate = true; this.pts.geometry.attributes.aC.needsUpdate = true; }
    this.W.forEach((p, i) => { p.s += p.v * p.d * dt; if (p.s < s - 130 || p.s < 5) p.s = Math.min(L.len - 6, s + 290); if (p.s > s + 300 || p.s > L.len - 5) p.s = Math.max(6, s - 125); L.pt(p.s, p.u, o); const hide = L.inTun(p.s, 30); this.walk.userData.put(i, o.px, hide ? -60 : o.g + 0.15, o.pz, o.a + (p.d < 0 ? Math.PI : 0), p.k, 1); });
  }
}
