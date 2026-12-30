import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { clamp, lerp } from './util.js';
import { patch } from './sky.js';
import { M, col } from './kit.js';
import { CAR, GAP, CARS, DOORX, TA, TB, RAIL } from './line.js';
import * as T from './tex.js';

/* 차체: 단면을 앞뒤로 이어 붙인 매끈한 껍데기. 창, 문, 띠, 등은 셰이더가 몸 위의 자리로 그린다 */
export const TR = { W: 1.36, T: 3.62, B: 0.34, N: 3.5 }, BS = { W: 1.27, T: 3.12, B: 0.30, N: 1.0 };
function shell(L, D, nose) {
  const X = [], h = L / 2; X.push(-h); for (let x = -h + 0.12; x < h - D.N; x += 0.9) X.push(x); const n = nose ? 26 : 1; for (let i = 0; i <= n; i++) X.push(nose ? h - D.N + D.N * Math.sin(i / n * Math.PI / 2) * 0.9995 : h); if (!nose) X.splice(X.length - 2, 0, h - 0.12);
  const P = [], I = [], K = 40, yb = nose ? 1.12 : 0; X.forEach((x, i) => { let q = nose ? clamp((x - (h - D.N)) / D.N, 0, 1) : 0, w = D.W * Math.pow(1 - Math.pow(q, 2.7), 1 / 2.5), top = yb + (D.T - yb) * Math.pow(1 - Math.pow(q, 2.15), 1 / 1.75), bot = nose ? yb - (yb - D.B) * Math.pow(1 - Math.pow(q, 3.4), 1 / 3) : D.B; if (!nose) { top = D.T; bot = D.B; } if (!nose && (i === 0 || i === X.length - 1)) { w -= 0.05; top -= 0.05; } if (nose && i === 0) { w -= 0.05; top -= 0.05; }
    const cy = (top + bot) / 2, ry = (top - bot) / 2; for (let k = 0; k <= K; k++) { const a = -Math.PI / 2 - (k / K) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), e = lerp(0.30, 0.62, q * q); let z = Math.sign(c) * Math.pow(Math.abs(c), e) * w, y = cy + Math.sign(s) * Math.pow(Math.abs(s), s > 0 ? lerp(0.42, 0.75, q) : 0.3) * ry; z *= 1 - 0.055 * clamp((y - 1.7) / 1.9, 0, 1) - 0.03 * clamp((1.0 - y) / 0.7, 0, 1); P.push(x, y, z); } });
  const R = K + 1; for (let i = 0; i < X.length - 1; i++) for (let k = 0; k < K; k++) { const a = i * R + k, b = a + 1, c = a + R, d = c + 1; I.push(a, b, c, b, d, c); }
  for (const [i, z] of nose ? [[0, -1]] : [[0, -1], [X.length - 1, 1]]) { const m = P.length / 3; P.push(X[i], 1.9, 0); for (let k = 0; k < K; k++) { const a = i * R + k; z < 0 ? I.push(m, a + 1, a) : I.push(m, a, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
const BODYF = /* glsl */`
vec3 p=vLp,n=normalize(vLn); float L2=uCar.x,NZ=uCar.y,TOP=uCar.z; float isB=uCar.w; float px=fwidth(p.x)*.8+.004,py=fwidth(p.y)*.8+.004; float side=step(.35,abs(n.z)); float q=vCarN>.5?clamp((p.x-(L2-NZ))/NZ,0.,1.):0.;
#define BX(x,a,b,e) (smoothstep((a)-e,(a)+e,x)*smoothstep((b)+e,(b)-e,x))
vec3 ivory=vec3(.80,.785,.74); vec3 c=ivory; gRough=.30; gMetal=.0; float glass=0.,em=0.; vec3 ec=vec3(0.);
float y0=mix(1.62,1.52,q)-isB*.42,y1=mix(2.74,2.95,q)-isB*.18; float sill=1.12-isB*.32;
c=mix(c,uHue,BX(p.y,sill-.17,sill+.05,py)); c=mix(c,vec3(.075,.08,.085),smoothstep(sill-.50+py,sill-.50-py,p.y)); 
float a0=-L2+.42,a1=vCarN>.5?L2+1.:L2-.42; float band=BX(p.y,y0,y1,py)*BX(p.x,a0,a1,px); float cr=length(max(vec2(max(a0+.22-p.x,p.x-(a1-.22)),max(y0+.22-p.y,p.y-(y1-.22))),0.)); band*=smoothstep(.22+px,.22-px,cr)*max(side,step(.02,q));
float yt=TOP-.34-isB*.05; float fr=step(.12,n.x)*step(.001,q)*smoothstep(1.50-isB*.4-py,1.50-isB*.4+py,p.y)*smoothstep(yt+py,yt-py,p.y)*smoothstep(L2-NZ*.80-px,L2-NZ*.80+px,p.x-(p.y-1.5)*.0); glass=max(band,fr);
float dxx=1e3; for(int i=0;i<2;i++){ float d=p.x-(i==0?uDx.x:uDx.y); if(abs(d)<abs(dxx)) dxx=d; } float dr=BX(abs(dxx),-1.,.74,px)*BX(p.y,.98-isB*.35,3.06-isB*.28,py)*side; 
float op=(p.z>0.?uDoor.y:uDoor.x)*.70; float ad=abs(dxx);
if(dr>.5){ float lx=ad-op; if(lx<0.){ glass=0.; c=vec3(.05); ec=vec3(1.,.90,.74)*(.35+.4*smoothstep(1.,2.9,p.y))*(.6+.5*ns(p.xy*3.)); em=1.; gRough=.8; }
  else { c=uHue*.96; glass=BX(lx,.10,.60,px)*BX(p.y,1.72-isB*.5,2.76-isB*.25,py); c*=1.-.5*(1.-smoothstep(.0,.018+px,lx)); } }
{ float e=BX(abs(dxx),.735,.765,px)*BX(p.y,.98-isB*.35,3.08-isB*.28,py)*side; c=mix(c,vec3(.12),e*.8); glass*=1.-e; }
// 앞뒤 등: 유리 아래 가느다란 두 줄
float hl=step(.25,n.x)*BX(p.y,1.24-isB*.42,1.36-isB*.42,py)*smoothstep(.36,.40,abs(p.z))*step(.02,q); if(hl>0.){ c=mix(c,vec3(.5),hl); glass*=1.-hl; ec=mix(ec,vFlip>0.?vec3(1.,.96,.88)*uLight.x:vec3(1.,.05,.03)*uLight.y,hl); em=max(em,hl); }
// 행선 표시
vec2 lu=vec2(0.); float ld=0.; if(fr>.5&&p.y>2.36-isB*.2&&q<.95){ lu=vec2(.5-p.z/1.5,(p.y-(2.46-isB*.2))/.26); ld=1.; } else if(side>.5&&p.y>2.78-isB*.24){ lu=vec2((p.z>0.?1.:-1.)*p.x/1.5+.5,(p.y-(2.82-isB*.26))/.2); ld=1.-dr; }
if(ld>.5&&lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.){ vec3 t=texture2D(uLed,vec2(lu.x,lu.y*.5+(fr>.5?.5:0.))).rgb; ec=t*t*2.6; em=1.; c=vec3(.01); glass=0.; gRough=.2; }
if(n.y>.75&&q<.5){ c=mix(c,vec3(.52,.53,.52),smoothstep(.75,.85,n.y)); gRough=.55; }
{ float pj=min(abs(fract(p.x/2.1)-.5),.5); c*=1.-.10*smoothstep(.004+px*.5,.0,.5-pj)*side*(1.-glass); }
if(glass>0.){ float pil=1.-smoothstep(.028,.028+px,abs(fract((p.x+L2)/1.55)-.5)*1.55); vec3 gl=vec3(.016,.022,.026); gl+=pil*side*.012*step(q,.01); 
  float il=(.05+.95*uNight)*uIn; float win=side*step(q,.3); float hd=0.; if(win>.5){ float sx=p.x*1.25+(p.z>0.?7.:0.); float k=nh(vec2(floor(sx),vSeed+3.)); vec2 hq=vec2(fract(sx)-.5,(p.y-2.02+k*.12+isB*.4)*1.25); hd=step(.42,k)*smoothstep(.17,.14,length(hq*vec2(1.,.9))); hd=max(hd,step(.42,k)*smoothstep(.36,.32,length((hq+vec2(0.,.42))*vec2(1.,1.15)))); }
  vec3 inn=mix(vec3(1.,.86,.66),vec3(.95,.80,.6),ns(p.xy*2.))*(.45+.55*smoothstep(1.5,2.7,p.y)); inn*=1.-hd*.85; ec=mix(ec,mix(gl*0.,inn*il*.8,max(win,.12*step(.5,fr))),glass*(1.-em)); c=mix(c,gl+hd*win*vec3(.02),glass); em=max(em,glass); gRough=mix(gRough,.04,glass); }
{ float dirt=ns(vec2(p.x*1.4,p.y*.5+vSeed))*smoothstep(1.4,.4,p.y); c*=1.-dirt*.18*(1.-glass); }
gEm=ec*em; c=mix(c,vec3(.8,.83,.88),step(.9,uSnowy)*smoothstep(.8,.95,n.y)*.8); diffuseColor.rgb=c;`;

export class Fleet {
  constructor(world) {
    this.w = world; this.led = T.canvas(256, 64); this.ledT = T.ctex(this.led[0], { aniso: 4 }); this.root = new THREE.Group(); world.scene.add(this.root); this.kits = {}; this.all = [];
    const mk = (g, k, m) => { const n = g.attributes.position.count; g = g.index ? g.toNonIndexed() : g; const N = g.attributes.position.count, C = new Float32Array(N * 3), A = new Float32Array(N * 3); for (let i = 0; i < N; i++) { C.set(k, i * 3); A.set([m[0], m[1], m[2]], i * 3); } for (const a of Object.keys(g.attributes)) if (!['position', 'normal'].includes(a)) g.deleteAttribute(a); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('aQ', new THREE.BufferAttribute(A, 3)); void n; return g; }; this.mk = mk;
    this.under = patch(new THREE.MeshStandardMaterial({ vertexColors: true }), { key: 'under', vHead: 'attribute vec3 aQ; varying vec3 vQ;', vert: 'vQ=aQ;', fHead: 'varying vec3 vQ;', frag: 'gRough=vQ.x; gMetal=vQ.y; gEm=diffuseColor.rgb*vQ.z;' });
  }
  geo(kind) {
    if (this.kits[kind]) return this.kits[kind]; const b = (w, h, d, x, y, z, k = '#26292b', m = M.dark) => this.mk(new THREE.BoxGeometry(w, h, d).translate(x, y, z), col(k), m), cy = (r, w, x, y, z, k = '#1b1d1e', m = M.dark) => this.mk(new THREE.CylinderGeometry(r, r, w, 18).rotateX(Math.PI / 2).translate(x, y, z), col(k), m), D = kind === 'bus' ? BS : TR, K = {};
    if (kind === 'train') { K.end = shell(CAR, D, true); K.mid = shell(CAR, D, false); const bog = (x) => [b(3.0, 0.24, 1.9, x, 0.42, 0), ...[-0.95, 0.95].flatMap((e) => [-0.75, 0.75].map((z) => cy(0.40, 0.14, x + e, 0.40 - 0.0, z, '#55585a', M.steel))), ...[-0.98, 0.98].map((z) => b(2.7, 0.2, 0.14, x, 0.5, z, '#3a3e40'))]; const ac = (x) => [b(3.2, 0.24, 1.5, x, 3.70, 0, '#b9bcbb', M.panel), b(2.6, 0.05, 1.1, x, 3.84, 0, '#4b4f51')]; K.uE = mergeGeometries([...bog(-3.9), ...bog(2.7), ...ac(-3.6), ...ac(0.6), b(3.4, 0.4, 2.2, -0.6, 0.5, 0)]); K.uM = mergeGeometries([...bog(-4.0), ...bog(4.0), ...ac(-3.4), ...ac(3.4), b(3.6, 0.4, 2.2, 0, 0.5, 0)]); K.gang = mergeGeometries([0, 1, 2, 3, 4].map((i) => b(0.10, i % 2 ? 2.62 : 2.74, i % 2 ? 2.2 : 2.36, (i - 2) * 0.15, 2.18, 0, i % 2 ? '#1c1e20' : '#2b2e30', M.matte))); K.cars = CARS.map((x, i) => ({ x, end: i !== 1, flip: i === 2, half: CAR / 2 })); K.half = CARS[0] + CAR / 2; K.y = RAIL; K.dx = DOORX; }
    else { const L = 9.0; K.end = shell(L, D, true); K.mid = shell(L, D, false); const wh = (x) => [-1, 1].flatMap((z) => [cy(0.49, 0.30, x, 0.49, z * 1.10), cy(0.27, 0.32, x, 0.49, z * 1.11, '#9da2a4', M.steel), this.mk(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 22).rotateX(Math.PI / 2).translate(x, 0.52, z * 1.245), col('#0c0d0e'), M.matte)]); K.uE = mergeGeometries([...wh(-2.6), ...wh(1.9), b(3.0, 0.2, 1.6, -1.5, 3.2, 0, '#c4c6c4', M.panel), b(6, 0.3, 2.0, 0, 0.45, 0)]); K.uM = K.uE; K.gang = mergeGeometries([0, 1, 2, 3, 4].map((i) => b(0.12, i % 2 ? 2.3 : 2.42, i % 2 ? 2.0 : 2.16, (i - 2) * 0.17, 1.75, 0, i % 2 ? '#1c1e20' : '#2b2e30', M.matte))); K.cars = [{ x: 4.9, end: true, flip: false, half: 4.5 }, { x: -4.9, end: true, flip: true, half: 4.5 }]; K.half = 9.4; K.y = 0.17; K.dx = [1.6 - 1.9, -3.4]; K.dx = [0.35, -3.6]; K.L = L; }
    this.kits[kind] = K; return K;
  }
  /* 열차 한 편성 */
  make(kind, lane, dir) {
    const K = this.geo(kind), g = new THREE.Group(), D = kind === 'bus' ? BS : TR, u = { uHue: { value: new THREE.Color(...this.w.hue) }, uLed: { value: this.ledT }, uDoor: { value: new THREE.Vector2() }, uLight: { value: new THREE.Vector2(1.6, 1.2) }, uIn: { value: 1 }, uDx: { value: new THREE.Vector2(...K.dx) } }, half = K.cars[0].half, cars = [];
    const body = (end, flip) => { const m = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, envMapIntensity: 1.2 }), { key: 'body', uniforms: { ...u, uCar: { value: new THREE.Vector4(half, D.N, D.T, kind === 'bus' ? 1 : 0) }, uCN: { value: end ? 1 : 0 }, uFlip: { value: flip ? -1 : 1 }, uDoor: { value: flip ? new THREE.Vector2() : u.uDoor.value } }, vHead: 'varying vec3 vLp,vLn;', vert: 'vLp=position; vLn=normal;', fHead: 'varying vec3 vLp,vLn; uniform vec3 uHue; uniform sampler2D uLed; uniform vec2 uDoor,uLight,uDx; uniform float uIn,uCN,uFlip; uniform vec4 uCar;', frag: '#define vCarN uCN\n#define vFlip uFlip\n#define vSeed (uFlip+uCN*3.)\n' + BODYF }); return m; };
    for (const c of K.cars) { const h = new THREE.Group(), m = new THREE.Mesh(c.end ? K.end : K.mid, body(c.end, c.flip)), n = new THREE.Mesh(c.end ? K.uE : K.uM, this.under); m.castShadow = n.castShadow = m.receiveShadow = true; h.add(m, n); g.add(h); cars.push({ g: h, m, ...c, un: n }); }
    const gangs = K.cars.slice(1).map((c, i) => { const m = new THREE.Mesh(K.gang, this.under); m.castShadow = true; g.add(m); return { m, x: (K.cars[i].x - K.cars[i].half + c.x + c.half) / 2 }; }); this.root.add(g);
    const t = { kind, g, K, u, cars, gangs, lane, dir, s: 0, v: 0, half: K.half, door: [0, 0], roll: 0, y: K.y, len: K.half * 2 }; for (const c of cars) if (c.flip) c.dv = c.m.material; this.all.push(t); this.pose(t); return t;
  }
  kill() { for (const t of this.all) { this.root.remove(t.g); for (const c of t.cars) c.m.material.dispose(); } this.all.length = 0; }
  /* s는 편성 가운데. dir이 -1이면 거꾸로 달린다 */
  pose(t) {
    const L = this.w.line, a = {}, b = {}, u = t.lane; for (const c of t.cars) { const w = c.half * 0.64, x = t.s + c.x * t.dir; L.at(x + w, a); L.at(x - w, b); const ax = a.x - a.tz * u, az = a.z + a.tx * u, bx = b.x - b.tz * u, bz = b.z + b.tx * u, h = Math.atan2(-(az - bz), ax - bx), r = (t.dir < 0) !== !!c.flip, p = Math.atan2(a.h - b.h, 2 * w); c.g.position.set((ax + bx) / 2, (a.h + b.h) / 2 + t.y, (az + bz) / 2); c.g.rotation.set(0, h + (r ? Math.PI : 0), 0, 'YZX'); c.g.rotation.z = r ? -p : p; c.g.rotation.x = (r ? -1 : 1) * (t.roll || 0); c.h = h; }
    for (const q of t.gangs) { L.at(t.s + q.x * t.dir, a); q.m.position.set(a.x - a.tz * u, a.h + t.y, a.z + a.tx * u); q.m.rotation.y = a.a; }
    // 문: [왼쪽(-z), 오른쪽(+z)] 은 선로 기준. 뒤집힌 칸은 바꿔 넣는다
    for (const c of t.cars) { const r = (t.dir < 0) !== !!c.flip, D = c.m.material.userData.dv || (c.m.material.userData.dv = null); void D; const v = c.v || (c.v = new THREE.Vector2()); v.set(r ? t.door[1] : t.door[0], r ? t.door[0] : t.door[1]); const sh = c.m.material.userData.shader; if (sh) { sh.uniforms.uDoor.value = v; sh.uniforms.uFlip.value = (c.flip ? -1 : 1); } }
  }
  setLed(a, b) { const [c, x] = this.led; x.fillStyle = '#060708'; x.fillRect(0, 0, 256, 64); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffb12e'; const f = (t, y) => { let p = 27; do { x.font = `700 ${p}px ${T.FONT}`; p--; } while (x.measureText(t).width > 244 && p > 10); x.fillText(t, 128, y); }; f(a, 17); f(b || a, 49); this.ledT.needsUpdate = true; void c; }
}
