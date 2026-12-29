import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, clamp, lerp, damp, smooth } from './util.js';
import { build, KIT, paintMat } from './body.js';
import { CARS } from './cars.js';
import { patch } from './sky.js';
import { curveSpeed } from './phys.js';

/* 다른 차들: 같은 차를 가볍게 만들어 색만 바꿔 쓴다 */
const COLORS = ['#e8e8e6', '#dcdedf', '#1a1c1f', '#2b2e33', '#8b9096', '#5c6268', '#22324a', '#6e1f22', '#d8d2c4', '#3c4a42'];
export class Traffic {
  constructor(scene, world) { this.scene = scene; this.w = world; this.list = []; this.kinds = []; this.r = rng(99); this.o = {}; this.root = new THREE.Group(); scene.add(this.root);
    const g = new THREE.BufferGeometry(); this.N = 14 * 6; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.N * 3), 3)); g.setAttribute('aC', new THREE.BufferAttribute(new Float32Array(this.N * 4), 4)); this.pts = new THREE.Points(g, world.pointMat); this.pts.frustumCulled = false; this.pts.renderOrder = 6; scene.add(this.pts); }
  prepare() { // 차종은 한 번만 만든다
    if (this.kinds.length) return; for (const id of ['solgae', 'dungji', 'goyo', 'salk', 'gureum', 'mulgyeol']) { const spec = CARS.find((c) => c.id === id), g = build(spec, 1); this.kinds.push(this.bake(g, spec)); }
    this.kinds.push(this.truck());
  }
  bake(g, spec) {
    g.updateMatrixWorld(true); const main = g.userData.mesh, G = []; g.traverse((m) => { if (!m.isMesh || m === main) return; let q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); for (const a in q.attributes) if (!['position', 'normal'].includes(a)) q.deleteAttribute(a); q.applyMatrix4(m.matrixWorld); const c = m.material.color || new THREE.Color(0.1, 0.1, 0.1), n = q.attributes.position.count, A = new Float32Array(n * 3); for (let i = 0; i < n; i++) A.set([c.r, c.g, c.b], i * 3); q.setAttribute('color', new THREE.BufferAttribute(A, 3)); G.push(q); });
    const rest = mergeGeometries(G), mats = COLORS.slice(0, 6).map((c, i) => paintMat(g.userData.tx, COLORS[(i * 3 + spec.id.length) % COLORS.length], { flake: 0.3 })); return { body: main.geometry, rest, mats, L: spec.body.L, W: spec.body.W, y: 0.66, hw: spec.body.W * 0.38 };
  }
  truck() { const R = KIT.rbox, b = []; const col = (g, c) => { g = g.toNonIndexed ? (g.index ? g.toNonIndexed() : g) : g; for (const a in g.attributes) if (!['position', 'normal'].includes(a)) g.deleteAttribute(a); const n = g.attributes.position.count, A = new Float32Array(n * 3), q = new THREE.Color(c); for (let i = 0; i < n; i++) A.set([q.r, q.g, q.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(A, 3)); b.push(g); };
    col(R(2.3, 2.5, 5.2, 0.05, 0, 2.05, 1.2), '#dfe3e4'); col(R(2.32, 0.3, 5.22, 0.02, 0, 1.5, 1.2), '#2a6f8f'); col(R(2.15, 1.75, 1.7, 0.22, 0, 1.45, -2.55), '#e9ebea'); col(R(1.95, 0.72, 0.1, 0.05, 0, 1.78, -3.38), '#101418'); col(R(2.17, 0.5, 0.7, 0.05, 0, 1.78, -2.7), '#101418'); col(R(2.2, 0.35, 0.2, 0.05, 0, 0.62, -3.4), '#333'); col(R(1.6, 0.3, 6.4, 0.05, 0, 0.6, 0.2), '#1a1a1a'); for (const z of [-2.5, 1.9, 2.95]) for (const s of [-1, 1]) { const g = new THREE.CylinderGeometry(0.44, 0.44, 0.34, 18).rotateZ(Math.PI / 2).translate(s * 0.92, 0.44, z); col(g, '#151515'); }
    return { body: null, rest: mergeGeometries(b), L: 7.2, W: 2.35, y: 0.75, hw: 0.95, slow: 0.86, truck: 1 }; }
  reset(n, s, id) {
    for (const c of this.list) this.root.remove(c.g); this.list = []; this.n = n; if (!n) { this.pts.visible = false; return; } this.prepare(); this.pts.visible = true; if (!this.rest) this.rest = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.15 }), { near: 1, key: 'trest' });
    const C = this.w.c; for (let i = 0; i < n; i++) { const r = this.r, k = this.kinds[r() < (id === 'highway' ? 0.2 : 0.08) ? 6 : r.int(0, 5)], g = new THREE.Group(); let mat = null; if (k.body) { mat = r.pick(k.mats); const m = new THREE.Mesh(k.body, mat); m.castShadow = true; g.add(m); } const m = new THREE.Mesh(k.rest, this.rest); m.castShadow = true; g.add(m); this.root.add(g); const dir = i % 5 < (C.lanes > 1 ? 3 : 2) ? 1 : -1, lane = C.lanes > 1 ? r.int(k.truck ? C.lanes - 1 : 0, C.lanes - 1) : 0; const c = { g, k, mat, dir, lane, v: C.tSpeed, s: 0, d: 0, f: 0.86 + r() * 0.24, brake: 0 }; this.place(c, s + (dir > 0 ? 60 + i * (C.lanes > 1 ? 34 : 80) : 130 + i * 70), 1); this.list.push(c); }
  }
  laneD(c) { const R = this.w.road, C = R.map ? R.prof(c.s) : this.w.c, l = Math.min(c.lane, C.lanes - 1); return c.dir * (C.median / 2 + (l + 0.5) * C.laneW); }
  place(c, s) { for (let t = 0; t < 8; t++) { if (!this.list.some((o) => o !== c && o.dir === c.dir && o.lane === c.lane && Math.abs(o.s - s) < 22)) break; s += 26; } c.s = Math.max(8, s); c.d = this.laneD(c); c.v = this.w.c.tSpeed * c.f * (c.k.slow || 1); }
  update(dt, P, t) { // P: 내 차 {s, d, v, halfL, halfW}
    if (!this.n) return; const W = this.w, C = W.c, R = W.road, o = this.o, pa = this.pts.geometry.attributes.position, ca = this.pts.geometry.attributes.aC; let near = null, q = 0; const night = W.pointMat.uniforms.gain.value > 0.4;
    for (const c of this.list) {
      if (c.dir > 0 ? (c.s < P.s - 130 || c.s > P.s + W.ahead - 60) : c.s < P.s - 110) this.place(c, c.dir > 0 ? (c.s < P.s ? P.s + W.ahead - 160 - this.r() * 120 : P.s + 90 + this.r() * 100) : P.s + W.ahead - 130 - this.r() * 150);
      const RC = R.map ? R.prof(c.s) : C; if (R.map) { c.d = damp(c.d, this.laneD(c), 1.1, dt); c.hide = RC.oneway && c.dir < 0; } const lim = Math.min(RC.tSpeed * c.f * (c.k.slow || 1), c.dir > 0 ? curveSpeed(R, c.s, c.v, 2.6, 1.8, 70) : 99, c.dir < 0 ? Math.sqrt(2.6 / Math.max(0.0004, Math.abs(R.at(c.s, o).k))) : 99); let a = clamp((lim - c.v) * 0.9, -3.2, 1.7);
      const lead = (s2, v2, L) => { const gap = (s2 - c.s) * c.dir - L; if (gap < -1 || gap > 70) return; const want = 3.5 + c.v * 1.25; a = Math.min(a, clamp((gap - want) * 0.35 + (v2 - c.v) * 0.9, -8, 1.7)); };
      for (const e of this.list) if (e !== c && e.dir === c.dir && e.lane === c.lane) lead(e.s, e.v, (e.k.L + c.k.L) / 2); if (Math.abs(P.d - c.d) < 1.9) lead(P.s, P.v * (c.dir > 0 ? 1 : -1), 2.4 + c.k.L / 2);
      if (W.id === 'city' || R.map) { const st = this.stop(c.s, c.dir, t); if (st < 60) { const gap = st - c.k.L / 2; if (gap > -3) a = Math.min(a, clamp((gap - 1 - c.v * 1.0) * 0.4 - c.v * 0.2, -6, 1.7)); if (gap < 1.2 && gap > -3) { c.v = 0; a = 0; } } }
      c.v = Math.max(0, c.v + a * dt); c.brake = damp(c.brake, a < -0.6 || c.v < 0.3 ? 1 : 0, 10, dt); c.s += c.v * c.dir * dt; if (c.s < 6) c.s = 6; W.surf(c.s, c.d, o); const cs = Math.cos(o.th), sn = Math.sin(o.th); c.x = o.x + cs * c.d; c.z = o.z + sn * c.d; c.g.position.set(c.x, o.sy, c.z); c.g.rotation.set(o.g * (c.dir > 0 ? 1 : -1), -o.th + (c.dir < 0 ? Math.PI : 0), -o.bank * c.dir * -1, 'YXZ'); if (c.mat) { const u = c.mat.userData.u; u.uHead.value = night ? 1.6 : 0.5; u.uTail.value = Math.max(u.uTail.value * 0.8, (night ? 0.5 : 0.12) + c.brake * 1.6); }
      const ds = c.s - P.s, dd = c.d - P.d, dist = Math.hypot(ds, dd), rel = Math.abs(P.v - c.v * c.dir); c.g.visible = dist < 700 && !c.hide; if (c.hide) continue; if (!near || dist < near.dist) near = { dist, rel, side: c.dir, x: clamp(dd / 4, -1, 1), c, ds, dd };
      // 등불
      const fx = sn * c.dir, fz = -cs * c.dir, toP = (P.x - c.x) * fx + (P.z - c.z) * fz; for (const s of [-1, 1]) { const front = toP > 0, k = c.k, e = front ? k.L / 2 + 0.05 : -k.L / 2 - 0.05, lx = s * k.hw; if (q >= this.N) break; pa.setXYZ(q, c.x + fx * e + cs * lx, o.sy + (front ? k.y : k.y + 0.16), c.z + fz * e + sn * lx); if (!night) ca.setXYZW(q, 0, 0, 0, 0.1); else if (front) { const al = Math.pow(clamp(toP / (dist + 0.01), 0, 1), 6); ca.setXYZW(q, 2.2 * al + 0.3, 2.1 * al + 0.28, 1.9 * al + 0.25, 0.9 + al * 1.6); } else ca.setXYZW(q, 0.9 + c.brake * 1.7, 0.05, 0.03, 0.8 + c.brake * 0.5); q++; if (night && q < this.N && U_WET.value > 0.5) { pa.setXYZ(q, pa.getX(q - 1), o.sy - 0.0 - 0.25, pa.getZ(q - 1)); ca.setXYZW(q, ca.getX(q - 1) * 0.32, ca.getY(q - 1) * 0.32, ca.getZ(q - 1) * 0.32, 1.5); q++; } }
    }
    for (; q < this.N; q++) ca.setXYZW(q, 0, 0, 0, 0.01); pa.needsUpdate = ca.needsUpdate = true; this.near = near; return near;
  }
  /* 다음 빨간불 정지선까지 거리 */
  stop(s, dir, t) { const L = 96, k0 = Math.floor(s / L); for (let i = 0; i < 4; i++) { const k = k0 + i * dir; if (!this.w.isCross(k)) continue; const st = k * L + (dir > 0 ? 28.4 : 67.6), g = (st - s) * dir; if (g < -3) continue; return this.w.signal(k, t) === 'g' ? 999 : g; } return 999; }
  leader(P, lat = 1.7) { let b = null; for (const c of this.list) { const g = c.s - P.s - c.k.L / 2 - P.halfL; if (g > -2 && g < 120 && Math.abs(c.d - P.d) < lat && c.dir > 0 && (!b || g < b.g)) b = { g, v: c.v, c }; } return b; }
  hit(P) { for (const c of this.list) if (!c.hide && Math.abs(c.s - P.s) < (c.k.L / 2 + P.halfL) * 0.96 && Math.abs(c.d - P.d) < (c.k.W / 2 + P.halfW) * 0.94) return c; return null; }
}
let U_WET = { value: 0 }; export const bindWet = (u) => (U_WET = u);
