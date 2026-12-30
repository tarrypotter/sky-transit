/* 우리나라 길에서 늘 보이는 것들: 전봇대와 전깃줄, 바닥에 쓴 제한속도, 분홍색 유도선, 단속 카메라, 현수막, 송전탑 */
import * as THREE from 'three';
import { clamp, lerp, hash2 } from './util.js';
import { CHUNK, DS } from './road.js';
import { patch } from './sky.js';
import * as T from './tex.js';
import { Geo } from './world.js';

const OLD = /대종로|동구청로|옥천로|대전로|계룡로|한밭대로|동서대로|월드컵대로/; // 전깃줄이 아직 땅 위에 있는 길
const SAY = [['졸음운전', '쉬었다 가세요'], ['안전거리', '넉넉하게 두세요'], ['전 좌석', '안전띠를 매세요'], ['차로를 바꿀 땐', '깜빡이 먼저']];
const NUM = [30, 50, 60, 70, 80, 100, 110];

export const KOREA = {
  numM() {
    if (this._num) return this._num; const [cv, x] = T.canvas(1024, 256), w = 1024 / 8; x.textAlign = 'center'; x.textBaseline = 'middle';
    NUM.forEach((n, i) => { const cx = (i + 0.5) * w; x.save(); x.translate(cx, 128); x.strokeStyle = '#d8d7d0'; x.lineWidth = 9; x.beginPath(); x.ellipse(0, 0, 54, 116, 0, 0, 7); x.stroke(); x.scale(n > 99 ? 0.62 : 0.86, 2.1); x.fillStyle = '#d8d7d0'; x.font = "800 62px Pretendard, 'Text', sans-serif"; x.fillText(n, 0, 3); x.restore(); });
    return (this._num = patch(new THREE.MeshStandardMaterial({ map: T.ctex(cv, { aniso: 8 }), transparent: true, depthWrite: false, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), { rd: 1, key: 'num', frag: 'diffuseColor.a*=smoothstep(.12,.5,ns(vRd.xy*vec2(5.,3.))+.3*ns(vRd.xy*17.))*.92*(1.-uSnow*.8);' }));
  },
  pinkM() { return this._pink || (this._pink = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), { rd: 1, key: 'pink', frag: 'diffuseColor.rgb=vec3(.50,.135,.185)*(.88+.2*ns(vRd.xy*3.)); diffuseColor.a*=smoothstep(.10,.48,ns(vRd.xy*vec2(5.,2.))+.35*ns(vRd.xy*17.))*.95*(1.-uSnow*.85);' })); },
  /* 송전탑 하나: 네 다리와 가로대 */
  towerG() {
    if (this._tw) return this._tw; const g = new Geo(), bar = (a, b, w) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), u = new THREE.Vector3(Math.abs(d.y) > 0.9 ? 1 : 0, Math.abs(d.y) > 0.9 ? 0 : 1, 0).cross(d).normalize(), v = d.clone().cross(u); for (const [n, t] of [[u, v], [v, u]]) { const k = g.p.length / 3; for (const [p, s] of [[a, -1], [a, 1], [b, -1], [b, 1]]) g.v(p[0] + t.x * s * w, p[1] + t.y * s * w, p[2] + t.z * s * w, n.x, n.y, n.z, 0, 0); g.q(k, k + 1, k + 2, k + 3); g.q(k + 1, k, k + 3, k + 2); } };
    const R = (y) => lerp(3.6, 0.75, clamp(y / 27, 0, 1)), Y = [0, 7, 13, 18.5, 23, 27, 32, 37, 42]; for (let i = 0; i < Y.length - 1; i++) { const a = R(Y[i]), b = R(Y[i + 1]), y0 = Y[i], y1 = Y[i + 1], C = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; C.forEach(([x, z], q) => { const [X, Z] = C[(q + 1) % 4]; bar([x * a, y0, z * a], [x * b, y1, z * b], 0.13); bar([x * a, y0, z * a], [X * b, y1, Z * b], 0.07); if (i % 2) bar([x * a, y0, z * a], [X * a, y0, Z * a], 0.07); }); }
    for (const [y, l] of [[29, 7], [34.5, 6.2], [40, 5.4]]) for (const s of [-1, 1]) { bar([0, y + 1.6, -0.5], [s * l, y, 0], 0.09); bar([0, y, -0.6], [s * l, y, 0], 0.09); bar([0, y, 0.6], [s * l, y, 0], 0.09); bar([s * l, y, 0], [s * l, y - 1.9, 0], 0.1); }
    return (this._tw = g.make());
  },
  towerAt(k) { // k번째 송전탑 자리. 길에서 멀찍이 떨어져 길을 따라간다
    const R = this.road, s = k * 384 + 40, sd = hash2(Math.floor(k / 9), 41) > 0.5 ? 1 : -1; if (s < 40 || s > R.length - 400) return null; const o = {}; R.pos(s, sd * (150 + hash2(k, 7) * 60), o); return { x: o.x, z: o.z, y: R.height(o.x, o.z, R.index(o.z)) - 0.5, sd, th: o.th || 0 };
  },
  lines(c, w) { if (!w.length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(w, 3)); const l = new THREE.LineSegments(g, this.wire); l.userData.own = true; l.position.copy(c.o); c.g.add(l); },
  *korea(c, r, P, pt, st, s0, E) {
    const R = this.road, O = c.o, C = this.c, city = this.id === 'city', name = R.name(s0 + 48), box = [], cyl = [], W = (i, d, h, o) => { const p = pt(i, d, h); return { x: p[0] + O.x, y: p[1] + O.y, z: p[2] + O.z, ry: -P[i].th, d, ls: i * DS, ...o }; }, clear = (s) => !R.zone(s, 'tunnel') && !R.zone(s, 'bridge');
    // 전봇대: 원도심 길의 오른쪽
    if (city && OLD.test(name) && R.side(c.k, 1) !== 'w') {
      const w = [], L = [-16, 16, 48, 80, 112], tops = [], d = E + 0.95, big = [];
      for (const ls of L) { const ok = clear(s0 + ls) && OLD.test(R.name(clamp(s0 + ls, 0, R.length))) && R.prof(s0 + ls).kind === 'city'; if (!ok) { tops.push(null); continue; } const i = clamp(ls / DS, 0, 48), p = pt(i, d, 0), f = ls - i * DS, th = P[i].th; tops.push([p[0] + Math.sin(th) * f, p[1], p[2] - Math.cos(th) * f, P[i].ct, P[i].st]); }
      for (let j = 1; j < 4; j++) { if (!tops[j] || (c.cross && j === 2)) continue; const i = L[j] / DS, t = hash2(c.k * 3 + j, 3);
        cyl.push(W(i, d, -0.4, { sc: [0.3, 10.4, 0.3], c: [0.50, 0.49, 0.46], h: 3 }), W(i, d, 0.15, { sc: [0.32, 1.5, 0.32], c: [0.62, 0.47, 0.05], h: 3 }));
        for (const [h, l] of [[9.3, 1.9], [8.5, 1.5]]) box.push(W(i, d, h, { sc: [l, 0.09, 0.09], c: [0.34, 0.35, 0.36] })); for (const q of [-0.85, 0, 0.85]) cyl.push(W(i, d + q, 9.38, { sc: [0.1, 0.24, 0.1], c: [0.72, 0.72, 0.7] }));
        if (t > 0.45) for (const q of t > 0.75 ? [-0.5, 0.5] : [0.45]) { cyl.push(W(i, d + q, 7.0, { sc: [0.62, 1.05, 0.62], c: [0.47, 0.49, 0.5] })); } else box.push(W(i, d - 0.28, 1.9, { sc: [0.22, 0.55, 0.4], c: [0.55, 0.56, 0.55] }));
        const a = tops[j]; if (t < 0.7) for (const q of [0, 1]) { const e = 7 + hash2(c.k + j, 9 + q) * 5, f = (hash2(j, c.k + q) - 0.5) * 9; big.push([[a[0], a[1] + 6.1, a[2]], [a[0] + a[3] * e + a[4] * f, a[1] + 5.6 + q, a[2] + a[4] * e - a[3] * f], 0.5]); } }
      for (let j = 1; j < 4; j++) { const a = tops[j], b = tops[j + 1]; if (!a || !b) continue; for (const [q, h, sag] of [[-0.85, 9.6, 0.55], [0, 9.6, 0.5], [0.85, 9.6, 0.6], [-0.6, 8.6, 0.6], [0.6, 8.6, 0.55], [0.1, 6.35, 0.75], [0.16, 6.2, 0.95], [0.05, 6.05, 0.85], [-0.05, 5.9, 1.1]]) big.push([[a[0] + a[3] * q, a[1] + h, a[2] + a[4] * q], [b[0] + b[3] * q, b[1] + h, b[2] + b[4] * q], sag]); }
      for (const [a, b, sag] of big) for (let k = 0; k < 8; k++) for (const t of [k / 8, (k + 1) / 8]) w.push(lerp(a[0], b[0], t), lerp(a[1], b[1], t) - Math.sin(t * Math.PI) * sag, lerp(a[2], b[2], t)); this.lines(c, w);
    }
    yield;
    // 바닥에 쓴 제한속도
    const ni = NUM.indexOf(C.limit); if (ni >= 0 && !c.cross && c.k % (city ? 3 : 6) === 1 && this.id !== 'ramp') { const g = new Geo(), m = R.med(s0 + 40) / 2, len = city ? 4.2 : 6.5, i0 = 16, n = city ? 3 : 5; for (let l = 0; l < C.lanes; l++) { const x = m + (l + 0.5) * C.laneW, hw = city ? 0.8 : 1.0; for (const [a, b] of [[0, n]]) { const u0 = ni / 8 + 0.002, u1 = (ni + 1) / 8 - 0.002; for (let q = a; q <= b; q++) { const i = i0 + q * (city ? 1 : 1), t = q / n, o = P[i]; for (const s of [-1, 1]) { const p = pt(i, x + s * hw, 0.012); g.v(...p, 0, 1, 0, s < 0 ? u0 : u1, t, [x + s * hw, i * DS, 0.01, 0]); } if (q) { const k = g.p.length / 3 - 4; g.q(k, k + 1, k + 2, k + 3); } } } } this.add(c, g.make(), this.numM()); }
    // 갈라지는 곳까지 이어지는 분홍색 유도선
    if (!city) for (const [a, dir] of R.map.t) if (dir > 0 && a - 420 < s0 + CHUNK && a > s0) { const i0 = clamp(Math.ceil((a - 420 - s0) / DS), 0, 48), i1 = clamp(Math.floor((a - s0) / DS), 0, 48); if (i1 - i0 < 2) continue; const g = new Geo(), d = (i) => R.med(s0 + i * DS) / 2 + (C.lanes - 0.5) * C.laneW; let k = -1; for (let i = i0; i <= i1; i++) { const x = d(i); for (const s of [-1, 1]) g.v(...pt(i, x + s * 0.2, 0.01), 0, 1, 0, s, i, [x + s * 0.2, i * DS, 0.01, 0]); const b = g.p.length / 3 - 4; if (i > i0) g.q(b, b + 1, b + 2, b + 3); } this.add(c, g.make(), this.pinkM()); }
    // 단속 카메라
    if (!c.cross && c.k % (city ? 11 : 26) === 5 && clear(s0 + 60) && this.id !== 'ramp') { const i = 30, d = E + 0.7, L = Math.min(E - 0.6, city ? 5.5 : 9), g = [0.62, 0.64, 0.65]; cyl.push(W(i, d, -0.4, { sc: [0.26, 7.2, 0.26], c: g })); box.push(W(i, d - L / 2, 6.6, { sc: [L, 0.16, 0.16], c: g })); for (let q = 0; q < Math.min(C.lanes, 3); q++) { const x = d - 1.6 - q * C.laneW; if (x < d - L) break; box.push(W(i, x, 6.05, { sc: [0.3, 0.3, 0.62], c: [0.86, 0.86, 0.84] }), W(i, x, 6.3, { sc: [0.08, 0.32, 0.08], c: g })); } box.push(W(i, d - 0.35, 1.3, { sc: [0.5, 0.9, 0.4], c: [0.72, 0.73, 0.72] })); }
    // 고속도로 옆 현수막
    if (this.id === 'highway' && C.limit >= 80 && c.k % 47 === 21 && clear(s0 + 50) && !R.clear(c.k)) { const q = SAY[Math.floor(c.k / 47) % SAY.length], i = 26, d = E + 5.2, y = 2.3; for (const s of [-3.3, 3.3]) cyl.push(W(i, d + s, -2.5, { sc: [0.1, 6.0, 0.1], c: [0.6, 0.61, 0.62] })); this.board(c, pt, P, i, d, y, 6.4, 1024, 176, (x, w, h) => { x.fillStyle = '#f3c316'; x.fillRect(0, 0, w, h); x.fillStyle = '#17191b'; x.textAlign = 'center'; x.font = "800 92px Pretendard, 'Text', sans-serif"; x.fillText(q.join(' '), w / 2, h / 2 + 4, w - 60); }); }
    this.inst(c, this.g.box, this.prop, box, { cast: true }); this.inst(c, this.g.cyl, this.prop, cyl, { cast: true });
    yield;
    // 산과 들을 건너는 송전탑
    if (!city && c.k % 4 === 0) { const k = c.k / 4, a = this.towerAt(k), b = this.towerAt(k + 1), far = (s) => /b|w/.test(R.side(clamp(Math.floor(s / CHUNK), 0, R.map.p.length - 1), a ? a.sd : 1)); if (a && !far(s0)) { const yaw = b && b.sd === a.sd ? Math.atan2(b.x - a.x, b.z - a.z) : 0; this.inst(c, this.towerG(), this.prop, [{ x: a.x, y: a.y, z: a.z, ry: yaw, sc: [1, 1, 1], c: [0.50, 0.53, 0.56], d: 200, ls: 40, h: 5 }], { recv: false }); if (b && b.sd === a.sd && !far(s0 + 384) && R.prof(s0 + 400).kind !== 'city') { const w = [], cx = Math.cos(yaw), sx = -Math.sin(yaw); for (const [y, l] of [[27.1, 7], [32.6, 6.2], [38.1, 5.4]]) for (const s of [-1, 1]) for (let j = 0; j < 14; j++) for (const t of [j / 14, (j + 1) / 14]) w.push(lerp(a.x, b.x, t) + cx * s * l - O.x, lerp(a.y, b.y, t) + y - 9 * 4 * t * (1 - t) - O.y, lerp(a.z, b.z, t) + sx * s * l - O.z); this.lines(c, w); } } }
  },
};
