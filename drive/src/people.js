import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, clamp, damp } from './util.js';
import { patch } from './sky.js';

/* 인도를 걷고, 빨간불에 길을 건너는 사람들. 가까운 곳에만 있고 자리를 옮겨 다시 쓴다 */
const TOP = ['#2c3a4c', '#8d3b34', '#d9d4c8', '#3f4a3c', '#1d1f22', '#b98a4e', '#5b6b86', '#c9c9c6', '#6d4a5e', '#e2b23c'], LEG = ['#20242b', '#39424f', '#5a5145', '#2b2b2b', '#6b7a8c', '#a59a86'], HAIR = ['#15110f', '#1e1612', '#3a2a1e', '#6d6a66'];
const TAU = Math.PI * 2, M4 = THREE.Matrix4;
function body(skirt) {
  const G = [], put = (g, col, part, leg = 0) => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const n = g.attributes.position.count, P = new Float32Array(n * 2), C = new Float32Array(n * 3), q = new THREE.Color(col); for (let i = 0; i < n; i++) { P.set([part, leg], i * 2); C.set([q.r, q.g, q.b], i * 3); } g.setAttribute('aP', new THREE.BufferAttribute(P, 2)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); G.push(g); };
  const lathe = (pts, sx, sz, seg = 9) => { const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg); g.scale(sx, 1, sz); return g; }, limb = (r0, r1, y0, y1, x, z = 0) => { const g = new THREE.CylinderGeometry(r1, r0, y1 - y0, 7, 1); g.translate(x, (y0 + y1) / 2, z); return g; };
  for (const s of [-1, 1]) { put(limb(0.052, 0.078, 0.07, 0.88, s * 0.085), skirt ? '#2b2728' : '#fff', skirt ? 0 : 2, s); const sh = new THREE.SphereGeometry(0.07, 7, 5); sh.scale(0.72, 0.6, 1.55); sh.translate(s * 0.085, 0.045, 0.035); put(sh, '#1b1b1c', 0, s); { const a = new THREE.CapsuleGeometry(0.05, 0.5, 3, 7); const u = a.attributes.position; for (let i = 0; i < u.count; i++) { const k = 0.76 + 0.3 * clamp((u.getY(i) + 0.3) / 0.6, 0, 1); u.setX(i, u.getX(i) * k); u.setZ(i, u.getZ(i) * k); } a.translate(0, 1.085, 0); a.rotateZ(0); a.translate(s * 0.208, 0, 0); put(a, '#fff', 1, -s * 2); } const h = new THREE.SphereGeometry(0.043, 6, 5); h.translate(s * 0.208, 0.745, 0.01); put(h, '#c99676', 0, -s * 2); }
  put(lathe(skirt ? [[0.24, 0.52], [0.2, 0.72], [0.145, 0.98], [0.15, 1.02]] : [[0.13, 0.8], [0.165, 0.88], [0.15, 1.02]], 1.05, 0.8), '#fff', 2); put(lathe([[0.165, 0.86], [0.158, 1.0], [0.185, 1.22], [0.195, 1.36], [0.13, 1.44], [0.055, 1.47]], 1.12, 0.74, 10), '#fff', 1);
  put(limb(0.045, 0.045, 1.43, 1.54, 0), '#c99676', 0); const hd = new THREE.SphereGeometry(0.1, 10, 8); hd.scale(0.88, 1.16, 1); hd.translate(0, 1.61, 0.012); put(hd, '#cf9d7d', 0); const hr = new THREE.SphereGeometry(0.112, 10, 8, 0, TAU, 0, Math.PI * (skirt ? 0.66 : 0.52)); hr.scale(0.94, 1.12, 1.03); hr.rotateX(-0.42); hr.translate(0, 1.625, -0.008); put(hr, '#fff', 3);
  if (skirt) { const b = new THREE.CapsuleGeometry(0.07, 0.14, 3, 8); b.scale(1.15, 1, 0.55); b.translate(0, 1.47, -0.085); put(b, '#fff', 3); } else { const b = new THREE.BoxGeometry(0.27, 0.36, 0.12); b.translate(0, 1.2, -0.19); put(b, '#26292d', 4); }
  const g = mergeGeometries(G); return g;
}
export class People {
  constructor(scene, world, n = 26) {
    this.w = world; this.n = n; this.r = rng(41); this.o = {}; this.root = new THREE.Group(); scene.add(this.root); const mat = (this.mat = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, envMapIntensity: 0.8 }), { key: 'people',
      vHead: 'attribute vec2 aP; attribute vec4 iA; attribute vec3 iT,iL,iH;', vert: `{ float ph=iA.x, am=iA.y; float g=aP.y; if(g!=0.){ float arm=step(1.5,abs(g)); float s=sin(ph)*(g>0.?1.:-1.)*am*mix(.52,.42,arm); float py=mix(.88,1.36,arm); float y=transformed.y-py; float knee=(1.-arm)*max(0.,-cos(ph)*(g>0.?1.:-1.))*am*smoothstep(-.35,-.8,y)*.32; float a=s; float c=cos(a),q=sin(a); float z=transformed.z; transformed.y=py+y*c+z*q; transformed.z=z*c-y*q-knee; } transformed.y+=abs(cos(ph))*.022*am; vec3 k=aP.x<.5?vec3(1.):aP.x<1.5?iT:aP.x<2.5?iL:aP.x<3.5?iH:(iA.z>.5?vec3(1.):vec3(0.)); if(aP.x>3.5&&iA.z<.5) transformed=vec3(0.,1.2,0.); vColor.rgb*=k; }` }));
    this.sets = [0, 1].map((k) => { const g = body(k), m = new THREE.InstancedMesh(g, mat, n / 2); m.castShadow = true; m.frustumCulled = false; for (const [q, s] of [['iA', 4], ['iT', 3], ['iL', 3], ['iH', 3]]) g.setAttribute(q, new THREE.InstancedBufferAttribute(new Float32Array(n / 2 * s), s)); g.attributes.iA.setUsage(THREE.DynamicDrawUsage); this.root.add(m); return m; }); this.list = []; this.m = new M4(); this.q = new THREE.Quaternion(); this.e = new THREE.Euler(0, 0, 0, 'YXZ'); this.p = new THREE.Vector3(); this.s1 = new THREE.Vector3();
    for (let i = 0; i < n; i++) { const m = this.sets[i % 2], j = i >> 1, r = this.r, C = new THREE.Color(), g = m.geometry; g.attributes.iT.setXYZ(j, ...C.set(r.pick(TOP)).toArray()); g.attributes.iL.setXYZ(j, ...C.set(i % 2 ? r.pick(LEG.concat(TOP.slice(0, 5))) : r.pick(LEG)).toArray()); g.attributes.iH.setXYZ(j, ...C.set(r.pick(HAIR)).toArray()); this.list.push({ m, j, s: 0, d: 0, on: false, h: 0.93 + r() * 0.14 - (i % 2 ? 0.05 : 0), ph: r() * 6, v: 1.1 + r() * 0.45, bag: r() < 0.45 ? 1 : 0, gap: 0 }); }
  }
  get city() { return this.w.id === 'city'; }
  reset(P, wea) { this.wea = wea; for (const c of this.list) { c.on = false; c.gap = 0; } this.last = P.s; for (let i = 0; i < this.list.length; i++) this.spawn(this.list[i], P, 1); }
  prof(s) { const R = this.w.road; return R.map ? R.prof(s) : this.w.c; }
  ok(s) { const R = this.w.road; return s > 10 && this.prof(s).kind !== 'highway' && (R.map ? this.prof(s).kind === 'city' : this.w.id === 'city') && !R.zone(s, 'tunnel') && !(R.map && R.clear(Math.floor(s / 96))); }
  spawn(c, P, first) {
    const r = this.r, R = this.w.road; c.on = false; c.gap = 0.4 + r(); const s = P.s + (first ? 12 + r() * 150 : 95 + r() * 75); if (!this.ok(s)) return; const k = Math.floor(s / 96), sd = r() < 0.62 ? 1 : -1; c.busy = 0; if (this.w.isCross(k) && r() < 0.7) { c.cross = k; c.s = k * 96 + 33.4 + r() * 2.2; c.side = sd; c.d = sd * (this.E(c.s) + 0.7 + r() * 1.4); c.go = 0; c.vs = 0; c.on = true; return; }
    if (R.map && R.side(k, sd) !== 'b' && r() < 0.6) return; if (this.w.isCross(k) && s % 96 > 30 && s % 96 < 66) return; c.cross = null; c.s = s; c.side = sd; c.off = 1.9 + r() * 2.1; c.vs = (r() < 0.5 ? -1 : 1) * c.v; c.on = true; c.d = sd * (this.E(s) + c.off);
  }
  E(s) { const R = this.w.road; return R.map ? R.edge(s) : R.half + this.w.c.shoulder; }
  update(dt, P, t) {
    const W = this.w, on = this.city || (W.road.map && this.ok(P.s + 60)); this.root.visible = on; if (!on) return; let near = 0;
    for (const c of this.list) {
      if (!c.on || c.s < P.s - 26 || c.s > P.s + 190) { c.gap -= dt; if (c.gap <= 0) this.spawn(c, P); }
      let yaw = 0, sp = 0; if (c.on) {
        if (c.cross !== null && c.cross !== undefined) { const red = W.signal(c.cross, t) === 'r', E = this.E(c.s), v = clamp((2 * E + 2) / 10.2, 1.3, 2.05); if (!c.go && red && c.was === false) c.go = -c.side; c.was = red; if (c.go) { sp = v; c.d += c.go * v * dt; if (Math.abs(c.d) > E + 1.6 && Math.sign(c.d) === c.go) { c.side = c.go; c.go = 0; c.cross = null; c.off = 1.7 + c.v * 0.6; c.vs = (c.ph % 1 > 0.5 ? 1 : -1) * c.v; } } yaw = c.go ? c.go * Math.PI / 2 : -c.side * Math.PI / 2; }
        else { const ls = ((c.s % 96) + 96) % 96, k = Math.floor(c.s / 96); if (W.isCross(k) && ((ls > 29 && c.vs > 0 && ls < 40) || (ls < 67 && c.vs < 0 && ls > 56))) c.vs = -c.vs; sp = c.v; c.s += c.vs * dt; c.d = damp(c.d, c.side * (this.E(c.s) + c.off), 1.5, dt); yaw = c.vs > 0 ? 0 : Math.PI; if (!this.ok(c.s)) c.on = false; }
        // 차가 지나가는 자리에 서 있지 않는다
        if (c.go && Math.abs(c.s - P.s) < 9 && Math.abs(c.d - P.d) < 2.6 && P.v > 0.6) c.d += c.go * 2.5 * dt;
      }
      c.am = damp(c.am || 0, sp > 0 ? 1 : 0, 6, dt); c.ph += dt * (2.6 + sp * 2.5) * (sp > 0 ? 1 : 0.0); const g = c.m.geometry.attributes.iA; g.setXYZW(c.j, c.ph, c.am, c.bag, 0);
      if (!c.on) { this.m.makeScale(0, 0, 0); c.m.setMatrixAt(c.j, this.m); continue; } near++; const o = W.surf(c.s, c.d, this.o), a = c.yaw === undefined ? yaw : c.yaw + Math.atan2(Math.sin(yaw - c.yaw), Math.cos(yaw - c.yaw)) * Math.min(1, dt * 7); c.yaw = a; this.e.set(0, Math.PI - o.th - a, 0); this.q.setFromEuler(this.e); this.p.set(o.x + Math.cos(o.th) * c.d, o.sy + (Math.abs(c.d) > this.E(c.s) ? 0.02 : 0.0), o.z + Math.sin(o.th) * c.d); this.s1.setScalar(c.h); this.m.compose(this.p, this.q, this.s1); c.m.setMatrixAt(c.j, this.m);
    }
    for (const m of this.sets) { m.instanceMatrix.needsUpdate = true; m.geometry.attributes.iA.needsUpdate = true; } this.near = near;
  }
}
