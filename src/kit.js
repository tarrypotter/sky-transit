import * as THREE from 'three';
import { U, patch } from './sky.js';

export const col = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
/* [거칠기, 쇠 느낌, 빛남, 무늬] 무늬: 0 없음, 1 콘크리트, 2 나무 살, 3 판 이음새, 4 어두운 유리, 5 언제나 켜진 빛 */
export const M = { conc: [0.9, 0, 0, 1], paint: [0.55, 0.1, 0, 0], steel: [0.36, 0.8, 0, 0], dark: [0.6, 0.3, 0, 0], wood: [0.62, 0, 0, 2], panel: [0.45, 0.25, 0, 3], glass: [0.08, 0.2, 0, 4], lamp: [0.5, 0, 0.9, 0], on: [0.5, 0, 0.5, 5], matte: [0.95, 0, 0, 0] };

export class Mesher {
  constructor(line, o = {}) { this.L = line; this.b = 'g'; this.w = 0; this.P = []; this.N = []; this.C = []; this.A = []; this.R = []; this.I = []; this.UV = o.uv ? [] : null; this._f = {}; this._s = NaN; }
  on(b, w = this.w) { this.b = b; this.w = w; return this; }
  fr(s) { if (s !== this._s) { this.L.at(s, this._f); this._s = s; } return this._f; }
  get n() { return this.P.length / 3; }
  v(s, u, h, a, b, c, k, m, uv) { // 선로 좌표 (s, u, h)와 그 방향의 법선
    const f = this.fr(s), y = (this.b === 'g' ? f.g : this.b === 'd' ? f.h : this.b) + h; this.P.push(f.x - f.tz * u, y, f.z + f.tx * u); this.N.push(f.tx * a - f.tz * b, c, f.tz * a + f.tx * b); this.R.push(u, s, y - f.g, this.w); this.C.push(k[0], k[1], k[2]); this.A.push(m[0], m[1], m[2], m[3]); if (this.UV) this.UV.push(uv[0], uv[1]); return this.P.length / 3 - 1;
  }
  tri(a, b, c) { this.I.push(a, b, c); }
  quad(a, b, c, d) { this.I.push(a, b, c, b, d, c); }
  /* 단면 [[u,h],...]를 선로를 따라 밀어낸다. 위에서 시계 방향으로 적으면 바깥을 본다 */
  prof(pts, s0, s1, k, m, o = {}) {
    const n = Math.max(1, Math.ceil((s1 - s0) / (o.step || 4) - 0.01)), cl = o.close, N = cl ? pts.length : pts.length - 1; const dh = o.dh;
    for (let i = 0; i < N; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; let du = q[0] - p[0], dy = q[1] - p[1]; const l = Math.hypot(du, dy) || 1, nu = -dy / l, nh = du / l; let a = -1, b = -1; const kk = o.cols ? o.cols[i] || k : k, mm = o.mats ? o.mats[i] || m : m;
      for (let j = 0; j <= n; j++) { const s = s0 + (s1 - s0) * j / n, e = dh ? dh(s) : 0, c = this.v(s, p[0], p[1] + e, 0, nu, nh, kk, mm, [s, 0]), d = this.v(s, q[0], q[1] + e, 0, nu, nh, kk, mm, [s, l]); if (j) this.quad(a, b, c, d); a = c; b = d; } }
    if (o.ends) for (const [s, z] of [[s0, -1], [s1, 1]]) { const id = pts.map((p) => this.v(s, p[0], p[1] + (dh ? dh(s) : 0), z, 0, 0, k, m, [0, 0])); for (let i = 1; i < pts.length - 1; i++) z > 0 ? this.tri(id[0], id[i], id[i + 1]) : this.tri(id[0], id[i + 1], id[i]); }
    return this;
  }
  box(s0, s1, u0, u1, h0, h1, k, m, o = {}) { return this.prof([[u0, h0], [u0, h1], [u1, h1], [u1, h0]], s0, s1, k, m, { close: true, ends: true, step: 6, ...o }); }
  /* three 도형을 놓는다. 도형의 x는 앞, y는 위, z는 오른쪽 */
  geo(g, s, u, h, k, m, o = {}) {
    const p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color, b = this.n, ca = Math.cos(o.ry || 0), sa = Math.sin(o.ry || 0), S = o.s || 1, sx = o.sx || S, sy = o.sy || S, sz = o.sz || S;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) * sx, y = p.getY(i) * sy, z = p.getZ(i) * sz, nx = n.getX(i) / sx, nz = n.getZ(i) / sz, ny = n.getY(i) / sy, l = Math.hypot(nx, ny, nz) || 1; const X = x * ca + z * sa, Z = z * ca - x * sa, A = (nx * ca + nz * sa) / l, B = (nz * ca - nx * sa) / l; const kk = c ? [c.getX(i), c.getY(i), c.getZ(i)] : k;
      if (o.bend) this.v(s + X, u + Z, h + y, A, B, ny / l, kk, m, [0, 0]); else { const f = this.fr(s), yy = (this.b === 'g' ? f.g : this.b === 'd' ? f.h : this.b) + h + y; this.P.push(f.x - f.tz * (u + Z) + f.tx * X, yy, f.z + f.tx * (u + Z) + f.tz * X); this.N.push(f.tx * A - f.tz * B, ny / l, f.tz * A + f.tx * B); this.R.push(u + Z, s + X, yy - f.g, this.w); this.C.push(kk[0], kk[1], kk[2]); this.A.push(m[0], m[1], m[2], m[3]); } }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.I.push(b + g.index.getX(i)); else for (let i = 0; i < p.count; i++) this.I.push(b + i); return this;
  }
  /* 땅 위 아무 곳에 세우는 상자 */
  wbox(x, z, ang, w, y0, y1, d, k, m, o = {}) {
    const c = Math.cos(ang), s = Math.sin(ang), W = w / 2, D = d / 2, rd = o.rd || [40, 0, 0, 0], F = [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0]]; if (o.bottom) F.push([0, -1, 0]);
    for (const [a, b, e] of F) { const q = this.n; const cs = a ? [[a * W, y0, a * D], [a * W, y0, -a * D], [a * W, y1, a * D], [a * W, y1, -a * D]] : e ? [[-e * W, y0, e * D], [e * W, y0, e * D], [-e * W, y1, e * D], [e * W, y1, e * D]] : b > 0 ? [[-W, y1, D], [W, y1, D], [-W, y1, -D], [W, y1, -D]] : [[-W, y0, -D], [W, y0, -D], [-W, y0, D], [W, y0, D]];
      for (const p of cs) { this.P.push(x + p[0] * c + p[2] * s, p[1], z - p[0] * s + p[2] * c); this.N.push(a * c + e * s, b, -a * s + e * c); this.R.push(rd[0], rd[1], p[1] - y0 + (rd[2] || 0), this.w); this.C.push(k[0], k[1], k[2]); this.A.push(m[0], m[1], m[2], m[3]); if (this.UV) this.UV.push(0, 0); } this.quad(q, q + 1, q + 2, q + 3); }
    return this;
  }
  make() {
    if (!this.I.length) return null; const g = new THREE.BufferGeometry(), n = this.n, N = new Int8Array(n * 4), C = new Uint8Array(n * 4), A = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { N[i * 4 + k] = Math.round(this.N[i * 3 + k] * 127); C[i * 4 + k] = Math.min(255, Math.round(Math.sqrt(Math.max(0, this.C[i * 3 + k])) * 255)); } C[i * 4 + 3] = 255; A[i * 4] = this.A[i * 4] * 255; A[i * 4 + 1] = this.A[i * 4 + 1] * 255; A[i * 4 + 2] = Math.min(255, this.A[i * 4 + 2] * 255); A[i * 4 + 3] = this.A[i * 4 + 3] * 16 + 2; }
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('aC', new THREE.BufferAttribute(C, 4, true)); g.setAttribute('aM', new THREE.BufferAttribute(A, 4, true)); g.setAttribute('aRd', new THREE.Float32BufferAttribute(this.R, 4)); if (this.UV) g.setAttribute('uv', new THREE.Float32BufferAttribute(this.UV, 2));
    g.setIndex(n > 65535 ? new THREE.Uint32BufferAttribute(this.I, 1) : new THREE.Uint16BufferAttribute(this.I, 1)); g.computeBoundingSphere(); return g;
  }
}

const HV = 'attribute vec4 aC,aM; varying vec4 vC,vM;', VV = 'vC=aC; vM=aM;';
export const STATIC = `diffuseColor.rgb=vC.rgb*vC.rgb; float kd=floor(vM.w*255./16.+.01); gRough=vM.x; gMetal=vM.y; float dn=length(cameraPosition-vWp); vec3 an=abs(vWn);
vec2 wq=an.y>.6?vRd.xy:vec2(vRd.y,vRd.z)+vWp.xz*.13*step(an.y,.6)*step(30.,abs(vRd.x));
if(kd==1.){ float a=ns(wq*vec2(.35,.5))*.6+ns(wq*vec2(2.1,1.3))*.4; float st=ns(vec2(wq.x*1.7,wq.y*.16)); diffuseColor.rgb*=.80+a*.30; diffuseColor.rgb*=1.-.20*smoothstep(.55,.9,st)*step(an.y,.5); float j=abs(fract(vRd.y/3.)-.5); diffuseColor.rgb*=1.-.16*smoothstep(.006+fwidth(vRd.y)*.3,.0,.5-j)*step(dn,120.); }
else if(kd==2.){ float q=vRd.y*7.; float aa=fwidth(q); float g=smoothstep(.0,.10+aa,abs(fract(q)-.5)-.0)*.0+smoothstep(.36-aa,.48+aa,abs(fract(q)-.5)); float id=nh(vec2(floor(q),floor(vRd.x*.25))); diffuseColor.rgb*=(.80+.36*id)*mix(1.-g*.62,.82,smoothstep(.3,.9,aa)); diffuseColor.rgb*=.9+.2*ns(vec2(vRd.x*1.2,q*1.7)); }
else if(kd==3.){ float j=abs(fract(vRd.y/1.5)-.5); diffuseColor.rgb*=1.-.35*smoothstep(.012+fwidth(vRd.y)*.4,.0,.5-j)*step(dn,90.); diffuseColor.rgb*=.94+.1*ns(wq*.7); }
else if(kd==4.){ diffuseColor.rgb*=.5+.6*nh(floor(vWp.xy*.4)); }
gEm=diffuseColor.rgb*vM.z*(kd==5.?3.2:uGlow*3.4);
gRough=mix(gRough,gRough*.45,uWet*step(.6,vWn.y)*(1.-step(.5,vRd.w)));
{ float sn=uSnowy*smoothstep(.55,.85,vWn.y)*(1.-smoothstep(.2,.5,vRd.w))*step(kd,3.5)*(1.-gMetal*.4)*smoothstep(.95,.55,1.-uSnowy+ns(vWp.xz*.8)*.55); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.83,.88),sn*.92); }`;
export const staticMat = (o = {}) => patch(new THREE.MeshStandardMaterial({ color: 0xffffff, side: o.two ? THREE.DoubleSide : THREE.FrontSide }), { rd: 1, key: 'static' + (o.two ? 2 : '') + (o.key || ''), vHead: HV, vert: VV, fHead: 'varying vec4 vC,vM;', frag: STATIC, out: 'outgoingLight+=gA*vec3(1.,.84,.62)*vRd.w*uGlow*.62;' + (o.out || '') });
export const glassMat = () => patch(new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.5 }), { rd: 1, key: 'glass', noHL: 1, vHead: HV, vert: VV, fHead: 'varying vec4 vC,vM;', frag: 'diffuseColor.rgb=vC.rgb*vC.rgb; gRough=.06; gMetal=.0; { float f=pow(1.-abs(dot(normalize(cameraPosition-vWp),normalize(vWn))),3.); diffuseColor.a=mix(vM.x,.72,f*.75); } gEm=diffuseColor.rgb*vM.z*uGlow;', out: 'outgoingLight+=vec3(1.,.84,.62)*vRd.w*uGlow*.05;' });
export { U, patch };
