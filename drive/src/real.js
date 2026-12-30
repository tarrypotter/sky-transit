/* 실제 길에만 있는 것들: 지하차도, 세종로 가운데 자전거길, 학나래교, 요금소, 정류장, 위로 지나가는 다리와 철길, 경기장 */
import * as THREE from 'three';
import { clamp, lerp, hash2 } from './util.js';
import { CHUNK, DS } from './road.js';
import { patch } from './sky.js';
import * as T from './tex.js';
import { Geo, EDGE_WALK } from './world.js';

const own = (m, cast = true) => { m.userData.own = true; m.castShadow = cast; m.receiveShadow = true; return m; };

export const REAL = {
  /* 태양광 지붕 */
  pvM() { return this._pv || (this._pv = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.22, metalness: 0.35, side: THREE.DoubleSide }), { rd: 1, key: 'pv', frag: 'vec2 q=vec2(vRd.x*1.02,vRd.y); vec2 m=fract(q*vec2(1.,.5)); vec2 e=fract(q*vec2(6.,6.)); float fr=step(m.x,.03)+step(.97,m.x)+step(m.y,.02)+step(.98,m.y); float ln=step(e.x,.06)+step(e.y,.06); float far=smoothstep(.25,.05,fwidth(vRd.y)); diffuseColor.rgb=mix(vec3(.018,.028,.062),vec3(.05,.07,.12),min(ln,1.)*far*.6); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.44,.46),min(fr,1.)*mix(.35,1.,far)); if(!gl_FrontFacing) diffuseColor.rgb=mix(vec3(.30,.31,.32),vec3(.46,.47,.48),min(fr,1.));' })); },
  /* 자전거길 바닥 */
  pathM() { return this._path || (this._path = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, map: this.tx.gr.map }), { rd: 1, key: 'path', frag: 'float x=vRd.x,s=vRd.y,aa=fwidth(x)+.01; vec3 b=vec3(.155,.15,.145)*(.8+diffuseColor.g*.9); float l=(1.-smoothstep(.05,.05+aa,abs(x)))*step(fract(s/5.),.55); float w=1.-smoothstep(.05,.05+aa,abs(abs(x)-1.72)); b=mix(b,vec3(.72,.50,.08),l*.85); b=mix(b,vec3(.72),w*.85); diffuseColor.rgb=b*(1.-uWet*.3); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.83,.88),uSnow*.6);' })); },
  /* 하이패스 차로의 파란 칠 */
  blueM() { return this._blue || (this._blue = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2 }), { rd: 1, key: 'hip', frag: 'float w=smoothstep(-.1,.45,ns(vRd.xy*vec2(4.,2.))+.35*ns(vRd.xy*15.)); diffuseColor.rgb=mix(vec3(.10,.11,.12),vec3(.02,.13,.42),w*.92);' })); },

  /* 옹벽: 세로 이음매가 있는 콘크리트 판, 아래쪽은 물때 */
  retM() { return this._ret || (this._ret = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide, map: this.tx.gr.map }), { rd: 1, key: 'ret', frag: 'float s=vRd.y,h=vRd.z; float as=fwidth(s)+.01,ah=fwidth(h)+.01; float p=floor(s/3.); float x=fract(s/3.)*3.; vec3 b=vec3(.43,.42,.395)*(.9+.14*nh(vec2(p,3.)))*(.86+.35*diffuseColor.g); float rib=smoothstep(.1,.1+as*2.,abs(mod(x,.5)-.25)); float far=smoothstep(.5,.08,as); b*=mix(1.,.86+.14*rib,far*step(.35,h)); b*=1.-.55*(1.-smoothstep(.02,.02+as,min(x,3.-x))); b*=1.-.4*smoothstep(1.1,.0,h)*(.5+.5*ns(vec2(s*.5,h))); b*=1.-.3*smoothstep(.55,.8,ns(vec2(s*1.7,h*.12)))*far; diffuseColor.rgb=b*(1.-uWet*.25);' })); },

  /* 지하차도: 길이 내려가고, 옆은 옹벽, 위는 네거리 */
  under(c, g, P, pt, strip, s0, n, E) {
    const R = this.road, k = new Geo(), city = this.id === 'city', on = (i) => P[i].dip > 0.12, tn = (i) => { const z = R.zone(s0 + i * DS, 'tunnel'); return !!z && z.under; }, runs = (f) => { const o = []; let a = -1; for (let i = 0; i <= n; i++) { const v = f(i); if (v && a < 0) a = i; if (a >= 0 && (!v || i === n)) { const b = v ? i : i; if (b > a) o.push([a, b]); a = -1; } } return o; };
    for (const [a, b] of runs((i) => on(i) && !tn(i))) for (const sd of [-1, 1]) {
      const top = (i) => P[i].dip + 1.02; strip(k, sd * (E - 0.05), 0, sd * (E - 0.05), top, [-sd, 0], 0, a, b); strip(k, sd * (E - 0.05), top, sd * (E + 0.22), 1.02, [0, 1], 0, a, b); strip(k, sd * (E + 0.22), 1.02, sd * (E + 0.22), 0, [sd, 0], 0, a, b);
      const L = (x, h, X, H, q) => sd > 0 ? strip(q, x, h, X, H, [0, 1], 0.02, a, b) : strip(q, -X, H, -x, h, [0, 1], 0.02, a, b); if (city) L(E + EDGE_WALK + 0.38, 0.12, E + EDGE_WALK + 9, 0.02, g); else L(E + 0.2, 0.03, E + 9.5, -0.04, g);
    }
    for (const [a, b] of runs(tn)) { strip(g, -E - 9, 0.03, E + 9, 0.03, [0, 1], 0.02, Math.max(0, a - 1), Math.min(n, b + 1)); }
    if (!k.empty) this.add(c, k.make(), this.retM(), { cast: true });
    const B = []; for (const z of R.zones) if (z.under) for (const [zs, q] of [[z.s0, -1], [z.s1, 1]]) if (zs >= s0 && zs < s0 + CHUNK) { const i = clamp(Math.round((zs - s0) / DS), 0, n), w = 2 * E + 0.7, at = (d, h) => { const o = P[i]; return { x: o.x + o.ct * d, y: o.y + h, z: o.z + o.st * d, ry: -o.th }; };
      B.push({ ...at(0, 5.05), sc: [w, P[i].dip - 3.95, 0.9], c: [0.50, 0.49, 0.46] }); const m = Math.round(w / 1.1), o = P[i]; for (let j = 0; j < m; j++) { const e = at((j + 0.5) * w / m - w / 2, 4.95); e.x -= Math.sin(o.th) * 0.5 * -q; e.z += Math.cos(o.th) * 0.5 * -q; B.push({ ...e, sc: [w / m, 0.5, 0.06], c: j % 2 ? [0.02, 0.02, 0.022] : [0.80, 0.52, 0.03] }); }
      for (const sd of [-1, 1]) B.push({ ...at(sd * (E + 0.1), -0.5), sc: [0.7, P[i].dip + 1.5, 0.9], c: [0.50, 0.49, 0.46] }); }
    this.inst(c, this.g.box, this.prop, B, { cast: true });
  },

  places(c, r, P, pt, st, s0, E) {
    const R = this.road, X = R.map.e || {}, O = c.o, box = [], W = (i, d, h, o = {}) => { const p = pt(i, d, h); return { x: p[0] + O.x, y: p[1] + O.y, z: p[2] + O.z, ry: -P[i].th, d, ls: i * DS, ...o }; }, inC = (s) => s >= s0 && s < s0 + CHUNK, idx = (s) => clamp(Math.round((s - s0) / DS), 0, 48), col = (a) => a.map((v) => v);
    if (this.c.bike) this.bikeway(c, r, P, pt, st, s0, box, W);
    for (const z of R.zones) if (z.type === 'bridge' && z.s1 - z.s0 > 690 && R.name((z.s0 + z.s1) / 2) === '세종로' && (X.rv || []).some((q) => q[1] === '금강' && q[0] > z.s0 && q[0] < z.s1)) this.crane(c, z, s0, E, box);
    // 버스 정류장
    if (this.id === 'city') for (const [s, sd, name] of X.bs || []) { if (!inC(s) || (sd > 0 && R.clear(c.k)) || (c.cross && Math.abs(s - s0 - 48) < 24)) continue; const i = clamp(idx(s), 3, 45), d = sd * (E + 3.3), K = this.kit(), G = new THREE.Group(), bx = (w, h, dp, x, y, z, m) => { const e = own(new THREE.Mesh(new THREE.BoxGeometry(w, h, dp), m), m !== K.g); e.position.set(x, y + h / 2, z); G.add(e); };
      bx(0.05, 1.9, 5.2, sd * 0.75, 0.35, 0, K.g); for (const q of [-2.6, 0, 2.6]) bx(0.08, 2.45, 0.08, sd * 0.75, 0, q, K.f); bx(0.05, 1.9, 1.3, 0, 0.35, 0, K.g); G.children[G.children.length - 1].rotation.y = Math.PI / 2; G.children[G.children.length - 1].position.z = -2.6; bx(1.9, 0.1, 5.8, 0, 2.45, 0, K.f); bx(0.06, 0.26, 5.8, -sd * 0.95, 2.36, 0, K.dk); bx(0.42, 0.06, 3.4, sd * 0.42, 0.45, 0.4, K.f); for (const q of [-1, 1.8]) bx(0.3, 0.45, 0.06, sd * 0.42, 0, q, K.dk);
      const p = pt(i, d, 0.17); G.position.set(p[0] + O.x, p[1] + O.y, p[2] + O.z); G.rotation.y = -P[i].th; c.g.add(G); c.lots.push([i * DS, d, 7, 3]);
      const j = Math.max(1, i - 2); box.push(W(j, sd * (E + 0.8), 0, { sc: [0.07, 3.0, 0.07], c: [0.3, 0.32, 0.34] })); if (sd > 0) this.board(c, pt, P, j, sd * (E + 0.8), 2.72, 0.98, 256, 232, (x, w, h) => { x.fillStyle = '#1d5fa8'; x.beginPath(); x.arc(w / 2, 76, 72, 0, 7); x.fill(); x.fillStyle = '#fff'; x.fillRect(w / 2 - 34, 40, 68, 58); x.fillStyle = '#1d5fa8'; x.fillRect(w / 2 - 27, 48, 54, 24); x.fillStyle = '#fff'; x.beginPath(); x.arc(w / 2 - 18, 102, 9, 0, 7); x.arc(w / 2 + 18, 102, 9, 0, 7); x.fill(); x.fillStyle = '#f4f4f2'; x.fillRect(2, 156, w - 4, 74); x.fillStyle = '#16191b'; x.textAlign = 'center'; x.font = `700 38px ${T.FONT}`; x.fillText(name, w / 2, 195, w - 16); }); }
    for (const [a, i] of (X.tg || []).map((q, i) => [q, i])) if (inC(a)) this.toll(c, P, pt, st, s0, E, idx(a), (R.map.goal === 'dt') === (i === 0) ? '대전' : '서세종', box, W);
    for (const v of X.ov || []) if (inC(v[0])) this.over(c, P, idx(v[0]), E, v, box);
    for (const v of X.lm || []) if (inC(v[1])) this.bowl(c, v);
    this.inst(c, this.g.box, this.prop, box, { cast: true });
  },

  /* 큰길 가운데를 지나는 자전거길. 세종 쪽은 태양광 지붕을 얹었다 */
  bikeway(c, r, P, pt, st, s0, box, W) {
    const R = this.road, n = CHUNK / DS; if (!R.solar) { const a = []; for (let k = 0; k < R.map.p.length; k++) if (R.map.p[k] === 8 && R.name(k * CHUNK + 48) === '세종로') a.push(k); const m = Math.round(4600 / CHUNK), first = R.name(a[0] * CHUNK - 200) === '북유성대로'; R.solar = a.length ? (first ? [a[0], a[Math.min(m, a.length - 1)]] : [a[Math.max(0, a.length - 1 - m)], a[a.length - 1]]) : [1, 0]; }
    const full = (i) => R.med(s0 + i * DS) > 5.3, i0 = full(0) ? 0 : 22, i1 = full(n) ? n : n - 22; const g = new Geo(); st(g, -1.95, 0.05, 1.95, 0.05, [0, 1], i0, i1); this.add(c, g.make(), this.pathM());
    if (c.k >= R.solar[0] && c.k <= R.solar[1]) { const q = new Geo(), t = new Geo(), hL = 3.0, hR = 3.5; st(q, -2.2, hL, 2.2, hR, [-0.11, 0.99], 0, n); this.add(c, q.make(), this.pvM(), { cast: true }); for (const [d, h] of [[-2.2, hL], [2.2, hR]]) st(t, d, h - 0.14, d, h + 0.05, [Math.sign(d), 0], 0, n); st(t, -1.0, hL + 0.02, -0.92, hL + 0.03, [0, -1], 0, n); this.add(c, t.make(), this.steel);
      for (let i = 0; i < n; i += 2) { const s = [0.36, 0.38, 0.40]; for (const [d, h] of [[-1.86, hL], [1.86, hR - 0.05]]) box.push(W(i, d, 0, { sc: [0.11, h, 0.11], c: s })); if (i % 4 === 0) box.push(W(i, 0, (hL + hR) / 2 - 0.13, { sc: [4.3, 0.1, 0.09], c: s, rz: 0.113 })); } }
    if (hash2(c.k, 17) < 0.4) { const G = this.rider(), dir = hash2(c.k, 3) < 0.5 ? 1 : -1, o = {}; let s = s0 + 48; c.g.add(G); const v = 4.6 + hash2(c.k, 9) * 2.4; c.train = (dt) => { s += dir * v * dt; if (s > s0 + CHUNK * 3 || s < s0 - CHUNK * 2) s = s0 + 48 - dir * CHUNK * 1.5; const k = Math.floor(s / CHUNK), on = s > 8 && R.map.p[k] === 8; G.visible = on; if (!on) return; this.surf(s, dir * 0.9, o); G.position.set(o.x + Math.cos(o.th) * dir * 0.9, o.y + 0.05, o.z + Math.sin(o.th) * dir * 0.9); G.rotation.y = -o.th + (dir < 0 ? Math.PI : 0); G.userData.w.forEach((w) => (w.rotation.x -= v * dt / 0.34)); G.userData.l.forEach((l, i) => (l.rotation.x = Math.sin(performance.now() * 0.007 + i * Math.PI) * 0.42 + 0.35)); }; (this.trains = this.trains || []).push(c.train); }
  },
  rider() {
    const K = this.kit(), G = new THREE.Group(), g = this._rid || (this._rid = { w: new THREE.TorusGeometry(0.33, 0.022, 6, 18).rotateY(Math.PI / 2), b: new THREE.BoxGeometry(1, 1, 1), h: new THREE.SphereGeometry(0.115, 10, 8) }), M = (q, m, x, y, z, sx, sy, sz, rx = 0) => { const e = new THREE.Mesh(q, m); e.position.set(x, y, z); e.scale.set(sx, sy, sz); e.rotation.x = rx; e.castShadow = true; G.add(e); return e; }, w = [M(g.w, K.dk, 0, 0.35, -0.52, 1, 1, 1), M(g.w, K.dk, 0, 0.35, 0.5, 1, 1, 1)];
    M(g.b, K.cl[0], 0, 0.66, 0, 0.035, 0.035, 0.75, 0.25); M(g.b, K.cl[0], 0, 0.6, -0.42, 0.035, 0.62, 0.035, 0.25); M(g.b, K.dk, 0, 0.98, -0.36, 0.5, 0.03, 0.03); M(g.b, K.wh, 0, 1.16, 0.02, 0.34, 0.56, 0.2, -0.6); M(g.b, K.wh, 0, 1.12, -0.24, 0.42, 0.07, 0.4, 0.5); M(g.h, K.cl[1], 0, 1.52, -0.2, 1.1, 1.05, 1.3);
    const l = [-0.09, 0.09].map((x) => { const p = new THREE.Group(); p.position.set(x, 0.93, 0.14); const e = new THREE.Mesh(g.b, K.dk); e.scale.set(0.12, 0.72, 0.14); e.position.y = -0.34; e.castShadow = true; p.add(e); G.add(p); return p; }); G.userData = { w, l }; return G;
  },

  /* 학나래교: 두 팔을 벌린 듯한 주탑 네 쌍과 곧은 줄 */
  crane(c, z, s0, E, box) {
    const L = z.s1 - z.s0, o = {}, q = {}, lean = 0.2, col = [0.80, 0.80, 0.77]; for (const f of [87.5, 272.5, 457.5, 642.5]) { const s = z.s0 + f / 735 * L; if (s < s0 || s >= s0 + CHUNK) continue; this.surf(s, 0, o);
      for (const sd of [-1, 1]) { const at = (h) => { const d = sd * (E + 1.1 + h * Math.tan(lean)); return [o.x + Math.cos(o.th) * d, o.y + h, o.z + Math.sin(o.th) * d]; }, b = at(-7); box.push({ x: b[0], y: b[1], z: b[2], ry: -o.th, rz: -lean * sd, sc: [1.7, 34, 3.4], c: col }); const t = at(26.2); box.push({ x: t[0], y: t[1], z: t[2], ry: -o.th, rz: -lean * sd, sc: [2.0, 1.2, 3.9], c: [0.62, 0.62, 0.6] });
        for (const e of [-1, 1]) for (let i = 0; i < 9; i++) { const ds = e * (18 + i * 7.6); this.surf(clamp(s + ds, 2, 1e9), 0, q); const d = sd * (E + 0.45), p = [q.x + Math.cos(q.th) * d, q.y + 0.5, q.z + Math.sin(q.th) * d], w = at(12.5 + i * 1.45), dx = w[0] - p[0], dy = w[1] - p[1], dz = w[2] - p[2], l = Math.hypot(dx, dy, dz); box.push({ x: p[0], y: p[1], z: p[2], ry: Math.atan2(dx, dz), rx: Math.acos(dy / l), sc: [0.12, l, 0.12], c: [0.84, 0.85, 0.86] }); }
        c.pts.push([...at(27.4).map((v, i) => v - [c.o.x, c.o.y, c.o.z][i]), 3, 0.2, 0.15, 1.2]); }
      box.push({ x: o.x, y: o.y - 46, z: o.z, ry: -o.th, sc: [2 * E + 2, 42, 4.5], c: [0.55, 0.54, 0.51] }); }
  },

  /* 고속도로 요금소 */
  toll(c, P, pt, st, s0, E, i, name, box, W) {
    i = clamp(i, 10, 38); for (const sd of [-1, 1]) c.lots.push([i * DS, sd * (E + 8.5), 46, 20]); const K = this.kit(), g = new Geo(), b = new Geo(), a = i - 10, e = i + 10; for (const sd of [-1, 1]) sd > 0 ? st(g, E, -0.005, E + 15, 0.0, [0, 1], a, e, 0.5) : st(g, -E - 15, 0.0, -E, -0.005, [0, 1], a, e, 0.5); this.add(c, g.make(), this.roadMat);
    st(b, 0.35, 0.012, this.c.laneW - 0.3, 0.012, [0, 1], Math.max(0, i - 16), Math.min(48, i + 6)); this.add(c, b.make(), this.blueM());
    const isl = [E + 0.6, E + 5.2, E + 9.8]; for (const sd of [-1, 1]) for (const d of isl) { box.push(W(i, sd * d, 0, { sc: [1.2, 0.24, 15], c: [0.62, 0.61, 0.58] }), W(i, sd * d, 0.2, { sc: [0.42, 6, 0.42], c: [0.80, 0.81, 0.82] }), W(i - 1, sd * d, 0.24, { sc: [1.05, 2.35, 2.5], c: [0.72, 0.74, 0.75] }), W(i - 1, sd * d, 1.15, { sc: [1.09, 0.95, 2.1], c: [0.05, 0.065, 0.075] })); for (let k = 0; k < 5; k++) box.push(W(i - 4, sd * d, 0.24 + k * 0.2, { sc: [0.7, 0.2, 0.34], c: k % 2 ? [0.02, 0.02, 0.02] : [0.82, 0.55, 0.04] })); }
    const w = 2 * (E + 13.2); box.push(W(i, 0, 6.1, { sc: [w, 1.5, 9], c: [0.84, 0.85, 0.86] }), W(i, 0, 6.35, { sc: [w + 0.12, 0.42, 9.12], c: [0.03, 0.20, 0.46] }));
    this.board(c, pt, P, i, 0, 8.7, 7.2, 768, 192, (x, w, h) => { x.fillStyle = '#0b6b41'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = `800 112px ${T.FONT}`; x.fillText(name, w / 2, h / 2 + 6, w - 60); }); for (const sd of [-1, 1]) box.push(W(i, sd * 3, 7.6, { sc: [0.2, 1.2, 0.2], c: [0.4, 0.42, 0.44] }));
    const m = c.g.children[c.g.children.length - 1]; m.position.x += Math.sin(P[i].th) * -4.4; m.position.z += Math.cos(P[i].th) * 4.4;
    for (const [d, t, col] of [[this.c.laneW / 2, '하이패스', '#1558b0'], [E + 2.9, '일반', '#2b7d46'], [-this.c.laneW / 2, '일반', '#2b7d46']]) { this.board(c, pt, P, i, d, 5.55, 2.7, 384, 128, (x, w, h) => { x.fillStyle = col; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = `800 74px ${T.FONT}`; x.fillText(t, w / 2, h / 2 + 5, w - 30); }); const q = c.g.children[c.g.children.length - 1]; q.position.x += Math.sin(P[i].th) * -4.7; q.position.z += Math.cos(P[i].th) * 4.7; }
  },

  /* 길 위로 지나가는 고가, 육교, 철길 */
  over(c, P, i, E, [s, kind, an, w, name], box) {
    const R = this.road, o = P[i], a = o.th + an, ux = Math.sin(a), uz = -Math.cos(a), sn = Math.max(0.4, Math.abs(Math.sin(an))), H = kind === 't' ? 11 : kind === 'f' ? 5.5 : 6.3, y = o.y + (o.dip || 0), half = kind === 't' ? 230 : kind === 'f' ? (E + 4.4) / sn : (E + 46) / sn, C = [0.56, 0.55, 0.52], put = (t, h, sc, col = C, x = {}) => box.push({ x: o.x + ux * t + (x.o || 0) * uz * -1, y: y + h, z: o.z + uz * t + (x.o || 0) * ux, ry: -a, sc, c: col, rx: x.rx || 0 }), vx = -uz, side = (t, f, h, sc, col) => box.push({ x: o.x + ux * t + vx * f, y: y + h, z: o.z + uz * t + ux * f, ry: -a, sc, c: col });
    if (kind === 'f') { const g = [0.30, 0.42, 0.44]; put(0, H, [w, 0.5, half * 2 + 1.6], [0.6, 0.6, 0.58]); for (const f of [-1, 1]) { side(0, f * w / 2, H + 0.5, [0.06, 1.15, half * 2 + 1.6], g); put(f * half, 0, [0.7, H, 0.7], [0.55, 0.56, 0.56]); } // 계단은 길과 나란히 내려온다
      for (const f of [-1, 1]) { const m = 14, dx = Math.sin(o.th), dz = -Math.cos(o.th); for (let k = 0; k < m; k++) box.push({ x: o.x + ux * f * half + dx * (1.6 + k * 0.62), y: y + H - (k + 1) * H / m + 0.1, z: o.z + uz * f * half + dz * (1.6 + k * 0.62), ry: -o.th, sc: [1.9, 0.36, 0.66], c: [0.56, 0.56, 0.55] }); } return; }
    put(0, H, [w, 1.7, half * 2], C); put(0, H - 0.7, [w * 0.6, 0.7, half * 2], [0.50, 0.49, 0.46]); for (const f of [-1, 1]) side(0, f * (w / 2 - 0.15), H + 1.7, [0.3, kind === 't' ? 1.7 : 1.0, half * 2], [0.62, 0.61, 0.58]);
    const e = (E + 2.4) / sn, T0 = kind === 't' ? [...Array(6)].flatMap((_, k) => [e + k * 38, -e - k * 38]).filter((t) => Math.abs(t) < half) : [e, -e]; for (const t of T0) { put(t, -9, [w * 0.5, H + 8.4, 2.2], [0.54, 0.53, 0.5]); put(t, H - 1.7, [w * 0.86, 1.1, 2.6], [0.54, 0.53, 0.5]); } if (kind === 'r') for (const f of [-1, 1]) put(f * (half - 7), -12, [w + 1.5, H + 12.6, 14], [0.46, 0.45, 0.42]);
    if (kind !== 't') return; for (let t = -210; t <= 210; t += 42) for (const f of [-1, 1]) { side(t, f * (w / 2 - 0.5), H + 1.7, [0.26, 7, 0.26], [0.45, 0.47, 0.48]); side(t, f * (w / 2 - 2), H + 7.4, [3.2, 0.1, 0.1], [0.45, 0.47, 0.48]); }
    // 가끔 기차가 지나간다
    const K = this.kit(), g = this._car || (this._car = new THREE.BoxGeometry(2.95, 3.5, 24)), g2 = this._win || (this._win = new THREE.BoxGeometry(3.0, 0.75, 21)), G = new THREE.Group(), cars = []; for (let k = 0; k < 8; k++) { const q = new THREE.Group(), b = new THREE.Mesh(g, K.wh), v = new THREE.Mesh(g2, K.dk), l = new THREE.Mesh(g2, K.cl[1]); v.position.y = 0.55; l.position.y = -0.7; l.scale.set(1, 0.4, 1.12); b.castShadow = true; q.add(b, v, l); q.rotation.y = -a; G.add(q); cars.push(q); } c.g.add(G);
    let p = -700 - hash2(c.k, 5) * 500; const f = w / 4, bx = o.x + vx * f, bz = o.z + ux * f, by = y + H + 1.7 + 2.0; c.train = (dt) => { p += 58 * dt; if (p > 1500) p = -900; cars.forEach((q, k) => { const t = p - k * 25; q.visible = Math.abs(t) < half - 14; if (q.visible) q.position.set(bx + ux * t, by, bz + uz * t); }); }; c.train(0); (this.trains = this.trains || []).push(c.train);
  },

  /* 경기장: 관중석을 두른 큰 그릇 모양 */
  bowl(c, [, s, d, L, W, rot, name]) {
    const R = this.road, o = R.pos(s, d, {}), y = R.height(o.x, o.z, R.index(o.z)), a = o.th + rot, g = new Geo(), f = new Geo(), N = 44, ball = !!name, ring = (q, r0, h0, r1, h1, up) => { for (let i = 0; i < N; i++) { const b = q.p.length / 3; for (const k of [i, i + 1]) { const t = k / N * Math.PI * 2, e = (r) => { const l = Math.sin(t) * L / 2 * r, w = Math.cos(t) * W / 2 * r; return [o.x + Math.sin(a) * l + Math.cos(a) * w - c.o.x, o.z - Math.cos(a) * l + Math.sin(a) * w - c.o.z]; }, A = e(r0), B = e(r1), nx = up ? 0 : A[0] - (o.x - c.o.x), nz = up ? 0 : A[1] - (o.z - c.o.z), m = Math.hypot(nx, nz) || 1; q.v(A[0], y + h0 - c.o.y, A[1], nx / m, up ? 1 : 0.1, nz / m, k, h0 * 0.2, [k * 4, k * 4, h0, 0]); q.v(B[0], y + h1 - c.o.y, B[1], nx / m, up ? 1 : 0.1, nz / m, k, h1 * 0.2, [k * 4, k * 4, h1, 0]); } q.q(b, b + 1, b + 2, b + 3); } };
    ring(g, 1, -4, 1, 11, 0); ring(g, 1.0, 11, 1.05, 15, 0); ring(g, 1.05, 15, 1.03, ball ? 23 : 27, 0); ring(g, 1.03, ball ? 23 : 27, 0.62, 5, 1); this.add(c, g.make(), this.conc, { cast: true });
    if (!ball) { ring(f, 1.07, 30, 0.72, 34, 1); this.add(c, f.make(), this.steel, { cast: true }); } const B = [], at = (t, r) => { const l = Math.sin(t) * L / 2 * r, w = Math.cos(t) * W / 2 * r; return { x: o.x + Math.sin(a) * l + Math.cos(a) * w, z: o.z - Math.cos(a) * l + Math.sin(a) * w }; };
    if (ball) for (let i = 0; i < 6; i++) { const t = i / 6 * 6.283 + 0.4, p = at(t, 1.07); B.push({ ...p, y, sc: [1, 46, 1], c: [0.62, 0.64, 0.66] }, { ...p, y: y + 42, ry: Math.atan2(o.x - p.x, o.z - p.z), sc: [11, 6, 0.8], c: [0.86, 0.87, 0.86] }); } else for (let i = 0; i < 22; i++) { const p = at(i / 22 * 6.283, 1.08); B.push({ ...p, y: y - 2, sc: [0.9, 34, 0.9], c: [0.74, 0.76, 0.78] }); }
    this.inst(c, this.g.box, this.prop, B, { cast: true });
  },
};
