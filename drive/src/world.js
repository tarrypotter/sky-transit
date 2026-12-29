import * as THREE from 'three';
import { rng, clamp, lerp, smooth, fbm2, noise2, hash2, TAU } from './util.js';
import { Road, CHUNK, DS } from './road.js';
import { U, patch } from './sky.js';
import * as T from './tex.js';

const V = THREE.Vector3, M4 = THREE.Matrix4;
export const EDGE_WALK = 4.6;

/* 삼각형을 모으는 통 */
class Geo {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.r = []; this.i = []; }
  v(x, y, z, nx, ny, nz, u, v, rd, c) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.u.push(u, v); if (rd) this.r.push(rd[0], rd[1], rd[2] || 0, rd[3] || 0); if (c) this.c.push(c[0], c[1], c[2]); return this.p.length / 3 - 1; }
  q(a, b, c, d) { this.i.push(a, b, c, b, d, c); }
  make() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    if (this.r.length) g.setAttribute('aRd', new THREE.Float32BufferAttribute(this.r, 4)); if (this.c.length) g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); return g;
  }
  get empty() { return !this.i.length; }
}

const ROADF = (c) => /* glsl */`
float d=vRd.x, s=vRd.y, g=vRd.z; float ad=abs(d);
float HALF=${(c.lanes * c.laneW + c.median / 2).toFixed(3)}, EDGE=${(c.lanes * c.laneW + c.median / 2 + c.shoulder).toFixed(3)}, LW=${c.laneW.toFixed(3)}, MED=${(c.median / 2).toFixed(3)};
float aa=fwidth(d)*.75+.004, as=fwidth(s)*.75+.01;
#define LN(c0,w) (1.-smoothstep(w*.5-aa*.5,w*.5+aa,abs(d-(c0))))
#define LA(c0,w) (1.-smoothstep(w*.5-aa*.5,w*.5+aa,abs(ad-(c0))))
float big=ns(vRd.xy*vec2(.35,.11)+3.)*.6+ns(vRd.xy*vec2(1.3,.5))*.4;
float paint=0., yellow=0., walk=0.; gRough=.93;
vec3 asp=diffuseColor.rgb*vec3(.88,.84,.80);
#ifdef DIRT
{ float ruts=exp(-pow((ad-.85)*2.3,2.)); float mid=exp(-pow(d*2.2,2.));
  vec3 soil=vec3(.30,.215,.135), dry=vec3(.43,.33,.22), moss=vec3(.13,.14,.05);
  asp=mix(soil,dry,big)*(asp/.17); asp*=1.-ruts*.32; asp=mix(asp,moss*(asp.r/.3+.4),clamp(mid*.65*smoothstep(.35,.6,ns(vRd.xy*vec2(1.7,.6)))+smoothstep(HALF-.7,HALF+.4,ad+big*.7-.3),0.,1.));
  gWetK=mix(.45,1.,ruts); }
#else
{ float tr=ad-MED; float lx=mod(tr,LW)-LW*.5; float tire=exp(-pow((abs(lx)-.78)*2.6,2.)); float oil=exp(-pow(lx*3.2,2.));
  asp*=mix(.82,1.12,big); asp*=1.-tire*.13-oil*.10; 
  float cr=abs(ns(vRd.xy*vec2(.9,.33)+20.)-.5); asp*=1.-.42*(1.-smoothstep(.0,.012+aa*.2,cr))*smoothstep(.5,.75,ns(vRd.xy*.07+9.));
  float patchy=step(.83,ns(floor(vec2(d/LW,s/8.))+4.)); asp*=1.-patchy*.16;
  gWetK=mix(.5,1.,smoothstep(.45,.75,ns(vRd.xy*vec2(.45,.16)+40.))*.8+tire*.35); }
if(g>.005){ // 옆길
  float x=abs(s-48.); yellow=1.-smoothstep(.07,.07+as,abs(x-.12)); paint=1.-smoothstep(.07,.07+as,abs(x-6.4)); paint*=step(EDGE+4.,ad); yellow*=step(EDGE+4.,ad);
} else {
  float box=0.; if(g<-.005) box=step(37.,s)*step(s,59.);
#if CLASS==1
  yellow=LA(.13,.11); paint=LN(HALF-.12,.13)+LN(-HALF+.12,.13);
#elif CLASS==2
  yellow=LA(MED+.35,.15); paint=LA(HALF-.1,.15);
  for(int i=1;i<${c.lanes};i++) paint+=LA(MED+float(i)*LW,.13)*step(fract(s/12.),.5);
#elif CLASS==3
  yellow=LA(.14,.12)+LA(EDGE-.45,.10)*.9; for(int i=1;i<${c.lanes};i++) paint+=LA(float(i)*LW,.12)*step(fract(s/8.),.42);
  if(g<-.005){ float z1=step(32.5,s)*step(s,36.5)+step(59.5,s)*step(s,63.5); float st=step(28.8,s)*step(s,29.4)*step(0.,d)+step(66.6,s)*step(s,67.2)*step(d,0.);
    float cl=1.-step(28.,s)*step(s,68.); yellow*=cl; paint*=cl; paint+=(z1*step(.5,fract(d/.95))+st)*step(ad,EDGE-.5); }
#elif CLASS==4
  paint=LA(HALF-.2,.2)+LN(0.,.16)*step(fract(s/8.),.5);
#endif
}
{ float wear=smoothstep(.12,.5,ns(vRd.xy*vec2(5.,3.))+.3*ns(vRd.xy*17.)); float pw=clamp(paint,0.,1.)*wear, yw=clamp(yellow,0.,1.)*wear;
  asp=mix(asp,vec3(.80,.80,.77),pw*.92); asp=mix(asp,vec3(.78,.47,.05),yw*.92); gRetro=max(pw,yw); gRough=mix(.93,.62,gRetro); }
#endif
#ifdef WALK
if(ad>EDGE+.01&&g<.005){ vec2 q=vec2(ad-EDGE,s); vec2 b=q/vec2(.3,.3); float row=floor(b.y); b.x+=mod(row,2.)*.5; vec2 f=fract(b); float jt=min(min(f.x,1.-f.x),min(f.y,1.-f.y)); float t=nh(floor(b));
  vec3 pav=mix(vec3(.33,.31,.29),vec3(.42,.36,.31),t)*mix(.85,1.08,big); pav*=mix(.7,1.,smoothstep(.0,.06+fwidth(b.x),jt)); float bl=step(1.2,q.x)*step(q.x,1.5); pav=mix(pav,vec3(.62,.46,.08),bl*.85);
  if(q.x<.24) pav=vec3(.42,.42,.41)*mix(.8,1.1,big); asp=pav*(diffuseColor.r/.17*.4+.6); gRetro=0.; gRough=.9; gWetK=.5; }
#endif
{ float pud=uWet*smoothstep(.25,.95,gWetK); asp*=1.-uWet*.42-pud*.12; gRough=mix(gRough,mix(.42,.07,pud),uWet); gFlat=pud; }
{ float tr=ad-MED; float lx=mod(tr,LW)-LW*.5; float tire=exp(-pow((abs(lx)-.76)*2.1,2.))*step(ad,HALF); float sn=uSnow*clamp(1.-tire*1.15+(ns(vRd.xy*vec2(2.,.7))-.5)*.5,0.,1.); asp=mix(asp,vec3(.80,.83,.88)*mix(.9,1.05,big),sn*.94); gRetro*=1.-sn; gRough=mix(gRough,.8,sn); }
diffuseColor.rgb=asp;`;

const BUILDF = /* glsl */`
vec3 bn=abs(vBn); float u=bn.x>.5?vBp.z:vBp.x, v=vBp.y; float seed=floor(vBi.w*1024.+.5)/1024.; float W=floor((bn.x>.5?vBi.z:vBi.x)*32.+.5)/32., H=vBi.y;
float st=floor(fract(seed*7.31)*4.); if(seed>=2.) st=4.;
float fh=st==4.?2.9:3.5; float cw=st==0.?1.6:st==2.?2.4:st==4.?3.6:2.7;
float n=max(floor(W/cw),1.); cw=W/n; vec2 id=vec2(floor((u+W*.5)/cw),floor(v/fh)); vec2 f=vec2(fract((u+W*.5)/cw)*cw,fract(v/fh)*fh);
vec3 wall; float hs=fract(seed*13.7);
if(st==4.) wall=mix(vec3(.62,.61,.58),vec3(.70,.66,.58),hs); else if(hs<.2) wall=vec3(.36,.20,.15); else if(hs<.4) wall=vec3(.52,.49,.44); else if(hs<.6) wall=vec3(.30,.31,.33); else if(hs<.8) wall=vec3(.58,.55,.52); else wall=vec3(.44,.38,.31);
float px=fwidth(u)*.7+.01, py=fwidth(v)*.7+.01; vec4 r=st==0.?vec4(.05,.12,cw-.05,fh-.5):st==1.?vec4(.55,1.,cw-.55,2.7):st==2.?vec4(.0,1.1,cw,2.6):st==4.?vec4(.35,.95,cw-.35,2.45):vec4(.4,.9,cw-.4,2.9);
float win=smoothstep(r.x-px,r.x+px,f.x)*smoothstep(r.z+px,r.z-px,f.x)*smoothstep(r.y-py,r.y+py,f.y)*smoothstep(r.w+py,r.w-py,f.y);
float fade=smoothstep(3.2,1.1,fwidth(v)); 
float ground=step(v,3.6)*(st==4.?0.:1.); float top=step(H-.7,v);
win*=(1.-ground)*(1.-top)*step(bn.y,.5);
float mull=1.-smoothstep(.03,.03+px,abs(f.x-cw*.5)); 
float grime=ns(vec2(u*.5,v*.12))*.25+ns(vec2(u*3.,v*.4))*.12; wall*=1.05-grime;
if(st==1.||st==3.){ vec2 t=fract(vec2(u,v)/vec2(.3,.1)); wall*=mix(1.,.86+.14*step(.08,t.x)*step(.12,t.y),smoothstep(.12,.02,px)); }
wall*=mix(1.,.72,smoothstep(.18+py,.0,f.y)*(1.-ground)*.6);
float lid=nh(id+seed*37.); float lit=step(1.-uB.x*(st==0.?.46:st==4.?.42:.34),lid);
vec3 lc=mix(vec3(1.,.72,.42),vec3(.86,.94,1.),step(.62,nh(id.yx+seed*11.)))*(.5+.8*nh(id+3.3));
float cur=ns(vec2(f.x*2.+id.x*7.,id.y*3.)); lc*=mix(.55,1.15,cur)*mix(1.,.72,smoothstep(1.2,2.6,f.y));
vec3 glass=vec3(.035,.045,.05)*(1.+.6*nh(id+9.));
diffuseColor.rgb=mix(wall,glass*(1.-mull*.5),win*mix(.8,1.,fade)); gRough=mix(.9,.07+.2*nh(id+5.),win); gEm=lc*win*lit*uB.y;
if(ground>0.&&bn.y<.5){ float q=fract((u+W*.5)/W*max(floor(W/5.),1.)); float gl=step(.04,q)*step(q,.96)*step(.35,v)*step(v,2.75); float sh=nh(vec2(floor((u+W*.5)/W*max(floor(W/5.),1.)),seed*91.));
  diffuseColor.rgb=mix(wall*.6,vec3(.05),gl); gRough=mix(.8,.1,gl); vec3 wc=mix(vec3(1.,.8,.55),vec3(.8,.92,1.),step(.6,sh)); gEm=gl*wc*step(.24,sh)*uB.z*(.35+.65*ns(vec2(u*1.8,v*1.4)+seed*20.))*smoothstep(3.2,1.,v); }
if(bn.y>.5){ diffuseColor.rgb=vec3(.23,.25,.22); gEm=vec3(0.); }
{ float gw=exp(-v*.22)*uB.x; gEm+=diffuseColor.rgb*uLampC*gw*.16; }
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.83,.88),uSnow*max(step(.5,bn.y)*.9,.0));`;

export class World {
  constructor(scene, renderer) {
    this.scene = scene; this.renderer = renderer; this.chunks = new Map(); this.queue = []; this.root = new THREE.Group(); scene.add(this.root);
    const as = T.asphalt(), gr = T.groundTex(); this.tx = { as, gr, fol: T.foliage(), glow: T.glow() };
    this.uB = { value: new V(0, 0, 0) };
    this.dummy = new THREE.Object3D();
    this.common();
  }
  common() {
    const f = this.tx.fol;
    const head = 'float gRough=1.,gRetro=0.,gWetK=.5,gFlat=0.; vec3 gEm=vec3(0.);';
    this.head = head;
    this.fol = patch(new THREE.MeshStandardMaterial({ map: f, side: THREE.DoubleSide, alphaTest: 0.42, roughness: 1, metalness: 0, envMapIntensity: 0.75 }), {
      ird: 1, key: 'fol', normal: 'normal=normalize(vNormal);',
      vert: 'float sway=uTime*1.3+instanceMatrix[3].x*.7+instanceMatrix[3].z*.5; transformed.x+=sin(sway+position.y)*.018*position.y; transformed.z+=cos(sway*.8+position.x)*.012*position.y;', vHead: 'uniform float uTime;',
      frag: 'diffuseColor.rgb*=1.5; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.82,.87),uSnow*smoothstep(.0,.8,normalize(vWn).y+.25)*.75);',
      out: 'outgoingLight+=gA*directionalLights[0].color*pow(max(dot(-gV,uSun),0.),3.)*.09*(1.-vRd.w);',
    });
    this.trunk = patch(new THREE.MeshStandardMaterial({ color: 0x5a4a3c, roughness: 1, envMapIntensity: 0.5 }), { ird: 1, key: 'trunk' });
    this.steel = patch(new THREE.MeshStandardMaterial({ color: 0xb9bec2, roughness: 0.48, metalness: 0.75, side: THREE.DoubleSide }), { rd: 1, key: 'steel' });
    this.conc = patch(new THREE.MeshStandardMaterial({ color: 0xa8a6a0, roughness: 0.92, side: THREE.DoubleSide, map: this.tx.gr.map }), { rd: 1, tun: 1, key: 'conc', frag: 'diffuseColor.rgb*=3.6; diffuseColor.rgb*=1.-.3*ns(vWp.xz*.6+vWp.y*.4)*smoothstep(.3,.9,ns(vWp.xz*.15)+.2); diffuseColor.rgb*=1.-uWet*.25;' });
    this.prop = patch(new THREE.MeshStandardMaterial({ vertexColors: false, roughness: 0.7, metalness: 0.1 }), { ird: 1, key: 'prop' });
    this.wire = new THREE.LineBasicMaterial({ color: 0x15181b, transparent: true, opacity: 0.55, fog: false });
    this.pointMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { map: { value: this.tx.glow }, k: { value: 400 }, uFogD: U.uFogD, gain: { value: 1 } },
      vertexShader: 'attribute vec4 aC; varying vec3 vC; uniform float k,uFogD; void main(){ vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; float d=-m.z; vC=aC.rgb*exp(-pow(d*uFogD*.8,1.35)); gl_PointSize=clamp(aC.a*k/max(d,.5),1.5,220.); }',
      fragmentShader: 'uniform sampler2D map; uniform float gain; varying vec3 vC; void main(){ float a=texture2D(map,gl_PointCoord).a; a*=a; gl_FragColor=vec4(vC*a*gain,1.);\n#include <colorspace_fragment>\n}',
    });
    this.portalMat = this.conc;
    this.buildSigns();
    this.geos();
  }
  buildSigns() {
    // 도로 표지판
    const [c, x] = T.canvas(1024, 512); x.textAlign = 'center'; x.textBaseline = 'middle';
    const cell = (i, j, w, h, f) => { x.save(); x.translate(i * 128, j * 128); f(w * 128, h * 128); x.restore(); };
    [30, 50, 60, 110].forEach((v, i) => cell(i, 0, 1, 1, () => { x.fillStyle = '#c9201f'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(64, 64, 48, 0, 7); x.fill(); x.fillStyle = '#111'; x.font = `700 ${v > 99 ? 46 : 60}px ${T.FONT}`; x.fillText(v, 64, 68); }));
    [1, -1].forEach((dir, i) => cell(4 + i, 0, 1, 1, () => { x.lineJoin = 'round'; x.beginPath(); x.moveTo(64, 10); x.lineTo(122, 114); x.lineTo(6, 114); x.closePath(); x.lineWidth = 12; x.strokeStyle = '#c9201f'; x.fillStyle = '#f6c21c'; x.stroke(); x.fill(); x.strokeStyle = '#111'; x.lineWidth = 9; x.beginPath(); x.moveTo(64 - dir * 12, 100); x.bezierCurveTo(64 - dir * 12, 72, 64 + dir * 14, 76, 64 + dir * 12, 48); x.stroke(); x.fillStyle = '#111'; x.beginPath(); x.moveTo(64 + dir * 12, 36); x.lineTo(64 + dir * 12 + 12, 54); x.lineTo(64 + dir * 12 - 12, 54); x.fill(); }));
    [1, -1].forEach((dir, i) => cell(6 + i, 0, 1, 1, () => { x.fillStyle = '#f3bd17'; x.fillRect(14, 2, 100, 124); x.fillStyle = '#141414'; x.beginPath(); const X = (a) => 64 + dir * a; x.moveTo(X(-30), 10); x.lineTo(X(4), 10); x.lineTo(X(38), 64); x.lineTo(X(4), 118); x.lineTo(X(-30), 118); x.lineTo(X(4), 64); x.fill(); }));
    const green = (i, j, a, b, n) => cell(i, j, 4, 1.5, (w, h) => { x.fillStyle = '#0b6b41'; x.fillRect(0, 0, w, h); x.strokeStyle = '#fff'; x.lineWidth = 5; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = '#fff'; x.textAlign = 'left'; x.font = `700 66px ${T.FONT}`; x.fillText(a[0], 40, 62); x.fillText(b[0], 40, 134); x.textAlign = 'right'; x.fillText(a[1], w - 92, 62); x.fillText(b[1], w - 92, 134); x.font = `600 34px ${T.FONT}`; x.fillText('km', w - 34, 72); x.fillText('km', w - 34, 144); });
    green(0, 1, ['신탄진', '8'], ['대전', '19']); green(4, 1, ['세종', '27'], ['천안', '58']); green(0, 2.5, ['회덕분기점', '3'], ['서대전', '14']); green(4, 2.5, ['판교', '121'], ['서울', '138']);
    this.signTex = T.ctex(c, { aniso: 8 });
    this.sign = patch(new THREE.MeshStandardMaterial({ map: this.signTex, roughness: 0.5, side: THREE.DoubleSide, alphaTest: 0.5 }), { rd: 1, retro: 1, key: 'sign', out: 'if(!gl_FrontFacing) outgoingLight=vec3(.18)*(.2+outgoingLight.g*.5);' });
    // 가게 간판
    const [c2, y] = T.canvas(1024, 1024), r = rng(3); y.textAlign = 'center'; y.textBaseline = 'middle';
    const names = ['맛나분식', '별빛약국', '오늘꽃집', '달팽이책방', '동네빵집', '청춘포차', '24시마트', '한솔치과', '미소안과', '가온노래방', '새벽국밥', '은하세탁', '골목커피', '바른한의원', '하늘독서실', '옛날통닭', '해물칼국수', '스터디카페', '한빛태권도', '소리피아노', '큰길부동산', '만두집', '당구장', '볼링장', '고기굽는집', '참새방앗간', '두부마을', '단골미용실', '라면연구소', '초밥집', '전골집', '뜨개방'];
    const pal = [['#1b3f8f', '#fff'], ['#c62a2a', '#fff'], ['#f3efe4', '#23211d'], ['#0f6b52', '#fff'], ['#f2b51d', '#231a06'], ['#23262b', '#ffd36b'], ['#e8612c', '#fff'], ['#fff', '#c2262e'], ['#5b2a86', '#fff'], ['#111417', '#7fe3ff']];
    names.forEach((n, i) => { const cx = (i % 4) * 256, cy = Math.floor(i / 4) * 64, p = pal[i % pal.length]; y.fillStyle = p[0]; y.fillRect(cx, cy, 256, 64); y.fillStyle = p[1]; y.font = `800 ${n.length > 5 ? 40 : 46}px ${T.FONT}`; y.fillText(n, cx + 128, cy + 34, 236); });
    for (let i = 0; i < 16; i++) { const n = names[(i * 5 + 2) % 32], p = pal[(i * 3 + 1) % pal.length], cx = i * 64; y.fillStyle = p[0]; y.fillRect(cx, 512, 64, 256); y.fillStyle = p[1]; const m = n.length, sz = Math.min(48, 236 / m); y.font = `800 ${sz}px ${T.FONT}`; [...n].forEach((ch, k) => y.fillText(ch, cx + 32, 512 + 128 + (k - (m - 1) / 2) * sz * 1.05)); }
    this.shopTex = T.ctex(c2, { aniso: 4 });
    this.shop = patch(new THREE.MeshStandardMaterial({ map: this.shopTex, roughness: 0.5, side: THREE.DoubleSide }), { rd: 1, key: 'shop', uniforms: { uB: this.uB }, fHead: 'uniform vec3 uB;', out: 'outgoingLight+=gA*uB.z*1.25*vRd.w;' });
  }
  geos() {
    // 나무: 줄기 + 잎 뭉치 카드
    const card = (g, c, sx, sy, rx, ry, cell, ctr, up) => {
      const u0 = (cell % 4) / 4 + 0.004, v0 = cell < 4 ? 0.504 : 0.004, du = 0.242, dv = 0.492, e = new THREE.Euler(rx, ry, 0, 'YXZ'), b = g.p.length / 3;
      for (const [a, d] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const p = new V(a * sx / 2, d * sy / 2, 0).applyEuler(e).add(c); const n = p.clone().sub(ctr); n.y += up; n.normalize(); g.v(p.x, p.y, p.z, n.x, n.y, n.z, u0 + (a + 1) / 2 * du, v0 + (d + 1) / 2 * dv); }
      g.q(b, b + 1, b + 2, b + 3);
    };
    const r = rng(12), G = (this.g = {});
    const broad = (n, R, H, y0) => { const g = new Geo(), ctr = new V(0, y0 - H * 0.25, 0); for (let i = 0; i < n; i++) { const a = r() * TAU, t = r(), q = Math.sqrt(1 - Math.pow(t * 2 - 1, 2)) * (0.55 + r() * 0.42); card(g, new V(Math.cos(a) * q * R, y0 + (t - 0.5) * H, Math.sin(a) * q * R), 2.5 + r() * 1.3, 2.5 + r() * 1.3, (r() - 0.5) * 1.3, r() * TAU, 0, ctr, 0.4); } return g.make(); };
    G.broad = broad(30, 2.7, 4.6, 5.1); G.broad2 = broad(24, 2.2, 5.6, 5.9);
    const pine = new Geo(); { const ctr = new V(0, 6, 0); for (let k = 0; k < 7; k++) { const a0 = r() * TAU, y = 5.2 + k * 0.72, m = 4 - Math.floor(k / 3); for (let i = 0; i < m; i++) { const a = a0 + i / m * TAU, q = (2.1 - k * 0.18) * (0.6 + r() * 0.5); card(pine, new V(Math.cos(a) * q, y + r() * 0.4, Math.sin(a) * q), 3.0, 1.9, -0.75 + r() * 0.5, Math.PI / 2 - a, 1, ctr, 0.5); } } } G.pine = pine.make();
    const con = new Geo(); { const ctr = new V(0, 3, 0); for (let k = 0; k < 11; k++) { const y = 1.6 + k * 0.95, w = 3.0 * (1 - k / 12.5), a0 = r() * TAU; for (let i = 0; i < 4; i++) { const a = a0 + i / 4 * TAU; card(con, new V(Math.cos(a) * w * 0.42, y, Math.sin(a) * w * 0.42), w * 1.15, w * 0.95, -0.5, Math.PI / 2 - a, 1, ctr, 0.35); } } } G.con = con.make();
    const far = (cell, w, h) => { const g = new Geo(), ctr = new V(0, h * 0.3, 0); for (const a of [0, Math.PI / 2]) card(g, new V(0, h / 2, 0), w, h, 0, a, cell, ctr, 0.6); return g.make(); };
    G.farB = far(2, 7.6, 8.4); G.farC = far(3, 6, 12.4); G.bare = far(7, 7.4, 8.4); G.grass = far(4, 0.85, 0.5); G.reed = far(5, 1.3, 1.9); G.bush = far(6, 2.1, 1.5);
    const tr = new THREE.CylinderGeometry(0.1, 0.2, 5.4, 7, 1); tr.translate(0, 2.7, 0); G.trunk = tr;
    const bx = new THREE.BoxGeometry(1, 1, 1); bx.translate(0, 0.5, 0); G.box = bx;
    const cy = new THREE.CylinderGeometry(0.5, 0.5, 1, 10, 1); cy.translate(0, 0.5, 0); G.cyl = cy;
    const cone = new THREE.CylinderGeometry(0.03, 0.17, 0.7, 14, 1); cone.translate(0, 0.37, 0); G.cone = cone;
  }
  start(id, seed) {
    this.clear(); this.road = new Road(id, seed); this.id = id; const c = (this.c = this.road.c);
    const cls = id === 'city' ? 3 : id === 'highway' ? 2 : id === 'track' ? 4 : 1, a = this.tx.as;
    if (this.roadMat) { this.roadMat.dispose(); this.landMat.dispose(); }
    this.roadMat = patch(new THREE.MeshStandardMaterial({ map: a.map, normalMap: a.normalMap, normalScale: new THREE.Vector2(0.55, 0.55), roughness: 0.93, metalness: 0, envMapIntensity: 0.9 }), {
      rd: 1, tun: 1, road: 1, key: 'road' + id, define: `#define CLASS ${cls}\n${c.dirt ? '#define DIRT\n' : ''}${id === 'city' ? '#define WALK\n' : ''}`,
      fHead: this.head, frag: ROADF(c), rough: 'roughnessFactor=gRough;', normal: 'normal=normalize(mix(normal,normalize(vNormal),clamp(gFlat*.94+uSnow*.5,0.,1.)));',
      out: 'outgoingLight+=gRetro*headLight(vec3(0.,1.,0.),gV,1.,gA)*2.2;\n{ if(uWet>0.){ // 젖은 노면에 비치는 불빛\n vec3 R=reflect(-gV,mix(gN,vec3(0.,1.,0.),.9)); for(int i=0;i<4;i++){ vec4 P=uLampP[i]; if(P.w<=0.) continue; vec3 L=normalize(P.xyz-vWp); float m=pow(max(dot(normalize(vec3(R.x,R.y*.22,R.z)),normalize(vec3(L.x,L.y*.22,L.z))),0.),900.); outgoingLight+=uLampC*m*(.25+gFlat)*2.2*(1.-gRough); } } }',
    });
    this.landMat = patch(new THREE.MeshStandardMaterial({ map: this.tx.gr.map, normalMap: this.tx.gr.normalMap, vertexColors: true, roughness: 1, metalness: 0, envMapIntensity: 0.7 }), {
      rd: 1, ground: 1, key: 'land', frag: 'diffuseColor.rgb*=4.4; { float b=ns(vWp.xz*.35)*.5+ns(vWp.xz*1.7)*.3+ns(vWp.xz*.06)*.4; diffuseColor.rgb*=.62+b*.72; } diffuseColor.rgb*=1.-uWet*.3; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.83,.88),uSnow*smoothstep(.45,.8,normalize(vWn).y)*.95);',
    });
    if (!this.bMat) this.bMat = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0 }), {
      key: 'bld', vHead: 'attribute vec4 iB; varying vec4 vBi; varying vec3 vBp,vBn;', vert: 'vBi=iB; vBp=position*vec3(iB.x,iB.y,iB.z); vBn=normal;', uniforms: { uB: this.uB },
      fHead: this.head + 'varying vec4 vBi; varying vec3 vBp,vBn; uniform vec3 uB;', frag: BUILDF, rough: 'roughnessFactor=gRough;', emis: 'totalEmissiveRadiance+=gEm;',
    });
    if (!this.sea) {
      this.seaMat = new THREE.ShaderMaterial({
        uniforms: { ...U, hor: { value: new THREE.Color() }, top: { value: new THREE.Color() }, sunC: { value: new THREE.Color() } },
        vertexShader: 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
        fragmentShader: `varying vec3 vW; uniform float uTime,uWet; uniform vec3 hor,top,sunC; uniform vec3 uFogA,uFogS,uSun; uniform float uFogD;
          vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
          float h1(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
          float wv(vec2 p){ float t=uTime*.7; return n2(p*.09+t*.12)*1.2+n2(p*.31+vec2(t*.3,-t*.2))*.5+n2(p*.95-t*.5)*.22+n2(p*2.7+t)*.08; }
          void main(){ vec3 v=cameraPosition-vW; float d=length(v); v/=d; float e=.35+d*.004; vec2 p=mod(vW.xz,4096.); float a=wv(p),b=wv(p+vec2(e,0.)),c=wv(p+vec2(0.,e)); float k=1.1/(1.+d*.006); vec3 n=normalize(vec3((a-b)/e*k,1.,(a-c)/e*k));
            float fr=.02+.98*pow(1.-max(dot(n,v),0.),5.); vec3 r=reflect(-v,n); r.y=abs(r.y); vec3 sky=mix(hor,top,smoothstep(0.,.55,r.y)); vec3 deep=mix(vec3(.012,.06,.075),top*.12,.35)*(hor.g*1.6+.05);
            vec3 col=mix(deep,sky,fr); float s=max(dot(r,uSun),0.); col+=sunC*(pow(s,420.)*9.+pow(s,60.)*.5)*(1.-uWet); float ff=1.-exp(-pow(d*uFogD*.8,1.35)); col=mix(col,fogColor(-v),ff); gl_FragColor=vec4(col,1.);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,
      });
      const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); this.sea = new THREE.Mesh(g, this.seaMat); this.sea.scale.set(9000, 1, 9000); this.sea.position.y = 0; this.sea.frustumCulled = false; this.scene.add(this.sea);
    }
    this.sea.visible = id === 'coast';
    this.ahead = id === 'highway' ? 1150 : id === 'pass' ? 760 : id === 'forest' ? 480 : id === 'city' ? 720 : 960; this.behind = 140;
  }
  light(sky, time) {
    const n = sky.night; const night = time === 'night' ? 1 : n;
    const city = this.id === 'city';
    U.uLamp.value.set(this.c.lamp || 32, this.road.half + this.c.shoulder - 0.6 + 0.0, 8.6, city ? (time === 'night' ? 36 : n > 0.25 ? 13 : 0) : 0);
    this.uB.value.set(time === 'night' ? 1 : n * 0.9, time === 'night' ? 1.35 : n * 1.6, time === 'night' ? 1.25 : 0.3 + n);
    this.pointMat.uniforms.gain.value = time === 'night' ? 1 : n > 0.25 ? 0.75 : 0.0;
    if (this.sea.visible) { const u = this.seaMat.uniforms; u.hor.value.copy(sky.u.hor.value); u.top.value.copy(sky.u.mid.value); u.sunC.value.copy(sky.u.sunC.value).multiplyScalar(sky.over ? 0 : time === 'night' ? 0.5 : 1); }
  }
  clear() { for (const [, c] of this.chunks) this.drop(c); this.chunks.clear(); this.job = null; }
  drop(c) { this.root.remove(c.g); c.g.traverse((o) => { if (o.isInstancedMesh && o.geometry.userData.part) { const g = o.geometry; g.index = null; for (const k in g.attributes) if (!g.attributes[k].isInstancedBufferAttribute) delete g.attributes[k]; g.dispose(); } if (o.userData.own && o.geometry) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); }); }
  /* 앞쪽은 만들고 뒤쪽은 치운다 */
  update(s, budget = 3) {
    const a = Math.max(0, Math.floor((s - this.behind) / CHUNK)), b = Math.floor((s + this.ahead) / CHUNK);
    for (const [k, c] of this.chunks) if (k < a || k > b + 1) { this.drop(c); this.chunks.delete(k); }
    const t0 = performance.now();
    while (performance.now() - t0 < budget) {
      if (!this.job) { let k = -1; for (let i = a; i <= b; i++) if (!this.chunks.has(i)) { k = i; break; } if (k < 0) return true; const c = { k, g: new THREE.Group(), pts: [], sig: null }; this.chunks.set(k, c); this.job = this.build(c); }
      if (this.job.next().done) this.job = null;
    }
    return false;
  }
  surf(s, d, o = this._o || (this._o = {})) { // 노면 높이와 기울기
    this.road.at(s, o); const b = this.c.lanes > 1 ? clamp(o.k * 14, -0.05, 0.05) : clamp(o.k * 1.6, -0.055, 0.055);
    let y = o.y - d * b; if (this.id === 'city' && Math.abs(d) > this.road.half + this.c.shoulder) y += 0.15;
    o.sy = y; o.bank = b; return o;
  }
  add(c, geo, mat, o = {}) { const m = new THREE.Mesh(geo, mat); m.userData.own = true; m.castShadow = !!o.cast; m.receiveShadow = o.recv !== false; m.position.copy(c.o); c.g.add(m); return m; }
  inst(c, geo, mat, list, o = {}) {
    if (!list.length) return; const m = new THREE.InstancedMesh(geo, mat, list.length), d = this.dummy, rd = new Float32Array(list.length * 4), ib = o.b ? new Float32Array(list.length * 4) : null;
    list.forEach((e, i) => { d.position.set(e.x - c.o.x, e.y - c.o.y, e.z - c.o.z); d.rotation.set(e.rx || 0, e.ry || 0, e.rz || 0, 'YXZ'); if (e.sc) d.scale.set(e.sc[0], e.sc[1], e.sc[2]); else d.scale.setScalar(e.s || 1); d.updateMatrix(); m.setMatrixAt(i, d.matrix); if (e.c) m.setColorAt(i, _c.setRGB(e.c[0], e.c[1], e.c[2])); rd.set([e.d || 0, e.ls || 0, e.h || 0, e.t || 0], i * 4); if (ib) ib.set(e.b, i * 4); });
    const g = new THREE.BufferGeometry(); g.userData.part = 1; g.index = geo.index; for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); g.setAttribute('iRd', new THREE.InstancedBufferAttribute(rd, 4)); if (ib) for (let i = 0; i < ib.length; i++) ib[i] = i % 4 === 3 ? Math.round(ib[i] * 1024) / 1024 : Math.round(ib[i] * 32) / 32; if (ib) g.setAttribute('iB', new THREE.InstancedBufferAttribute(ib, 4));
    m.geometry = g; m.position.copy(c.o); m.castShadow = !!o.cast; m.receiveShadow = o.recv !== false; c.g.add(m); return m;
  }
  *build(c) {
    const R = this.road, C = this.c, id = this.id, s0 = c.k * CHUNK, n = CHUNK / DS, r = rng(c.k * 7717 + 31 + id.length * 97), H = R.half, E = H + C.shoulder, city = id === 'city';
    R.ensure(s0 + CHUNK * 3); const i0 = s0 / DS; c.o = new V(R.X[i0], R.Y[i0], R.Z[i0]); c.s0 = s0;
    const O = c.o, tun = (s) => (R.zone(s, 'tunnel') ? 1 : 0), cross = city && c.k % 3 === 1; c.cross = cross;
    const P = []; for (let i = 0; i <= n; i++) { const o = this.surf(s0 + i * DS, 0, {}); o.ct = Math.cos(o.th); o.st = Math.sin(o.th); o.t = tun(s0 + i * DS); P.push(o); }
    const pt = (i, d, h) => { const o = P[i]; return [o.x + o.ct * d - O.x, o.y - d * o.bank + h - O.y, o.z + o.st * d - O.z]; };
    const strip = (g, da, ha, db, hb, N, fl = 0, a = 0, b = n, uv = 0.5) => { // 길을 따라 이어진 띠
      let pa, pb; for (let i = a; i <= b; i++) { const o = P[i], A = pt(i, da, ha), B = pt(i, db, hb), nx = o.ct * N[0], nz = o.st * N[0], ny = N[1], ls = i * DS, w = fl === 'nt' ? 0 : o.t; const z = typeof fl === 'number' ? fl : 0;
        const x = g.v(...A, nx, ny, nz, (da + ha) * uv, ls * uv, [da, ls, z || ha, w]), y = g.v(...B, nx, ny, nz, (db + hb) * uv, ls * uv, [db, ls, z || hb, w]); if (i > a) g.q(pa, pb, x, y); pa = x; pb = y; }
    };
    // 노면
    const g = new Geo(), z = cross ? -0.02 : -0.0001;
    const cols = C.lanes > 1 ? [-E, -H, -H / 2, 0, H / 2, H, E] : [-E, -H, 0, H, E]; for (let i = 0; i < cols.length - 1; i++) strip(g, cols[i], 0, cols[i + 1], 0, [0, 1], z);
    if (city) {
      const seg = cross ? [[0, 19], [29, n]] : [[0, n]];
      for (const [a, b] of seg) for (const sd of [-1, 1]) { const L = (x, y, X, Y, N) => sd > 0 ? strip(g, x, y, X, Y, N, z, a, b) : strip(g, -X, Y, -x, y, [-N[0], N[1]], z, a, b); L(E, 0, E + 0.02, 0.15, [-1, 0.3]); L(E + 0.02, 0.15, E + EDGE_WALK, 0.17, [0, 1]); L(E + EDGE_WALK, 0.17, E + 90, 0.1, [0, 1]); }
      if (cross) for (const sd of [-1, 1]) { const q = [E, E + 30, E + 70, E + 170]; for (let k = 0; k < 3; k++) { const b = g.p.length / 3; for (const [ls, i] of [[38, 19], [58, 29]]) for (const d of [q[k], q[k + 1]]) { const p = pt(i, sd * d, 0.0); g.v(...p, 0, 1, 0, d * 0.25, ls * 0.25, [sd * d, ls, 0.02, 0]); } if (sd > 0) g.q(b, b + 1, b + 2, b + 3); else g.q(b + 1, b, b + 3, b + 2); } }
    } else { strip(g, E, 0, E + 1.1, -0.9, [0.6, 0.8], z); strip(g, -E - 1.1, -0.9, -E, 0, [-0.6, 0.8], z); }
    this.add(c, g.make(), this.roadMat); yield;
    // 땅
    if (!city) {
      const off = [0, 3, 6, 9, 12, 16, 20, 25, 31, 38, 47, 58, 72, 90, 115, 150, 200, 270, 370, 520]; const xs = [...off.slice(1).map((v) => -v).reverse(), ...off]; const L = new Geo(), st = C.lanes > 1 ? 4 : 2, rows = n / st, th = E + 5, W = xs.length, hh = [], sd = [];
      const minCos = Math.cos(1.2);
      for (let j = 0; j <= rows; j++) { const i = i0 + j * st, cx = R.X[i], cz = R.Z[i]; for (let q = 0; q < W; q++) { const x = cx + xs[q] * lerp(1, 1.6, clamp(Math.abs(R.T[i]), 0, 1)), h = R.height(x, cz, i); hh.push([x, h, cz]); } if (j % 6 === 5) yield; }
      const at = (j, q) => hh[clamp(j, 0, rows) * W + clamp(q, 0, W - 1)];
      for (let j = 0; j <= rows; j++) for (let q = 0; q < W; q++) { const p = at(j, q), a = at(j, q - 1), b = at(j, q + 1), e = at(j - 1, q), f = at(j + 1, q); const n1 = new V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n2 = new V(f[0] - e[0], f[1] - e[1], f[2] - e[2]); const N = n1.cross(n2).normalize(); if (N.y < 0) N.negate();
        const dd = xs[q] * Math.max(Math.cos(R.T[i0 + j * st]), 0.35); L.v(p[0] - O.x, p[1] - O.y, p[2] - O.z, N.x, N.y, N.z, (p[0] - O.x) * 0.42, (p[2] - O.z) * 0.42, [dd, j * st * DS, 0, 0], this.landColor(p, N.y, Math.abs(xs[q]) - E)); }
      for (let j = 0; j < rows; j++) for (let q = 0; q < W - 1; q++) { const a = j * W + q, sA = s0 + j * st * DS, sB = sA + st * DS; const nearQ = Math.abs(xs[q]) < th + 7 && Math.abs(xs[q + 1]) < th + 7; if (nearQ && (tun(sA) !== tun(sB) || R.zones.some((z) => z.type === 'tunnel' && ((z.s0 >= sA - 4 && z.s0 <= sB + 2) || (z.s1 >= sA - 2 && z.s1 <= sB + 4))))) continue; L.i.push(a, a + 1, a + W, a + 1, a + W + 1, a + W); }
      this.add(c, L.make(), this.landMat); yield;
    }
    this.rails(c, P, pt, strip, s0, n, E, H); yield;
    if (!city) yield* this.plants(c, r, s0, E); else yield* this.town(c, r, P, pt, s0, E, cross);
    this.furniture(c, r, P, pt, s0, E, H, cross);
    // 불빛
    if (c.pts.length) { const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(c.pts.flatMap((p) => p.slice(0, 3)), 3)); pg.setAttribute('aC', new THREE.Float32BufferAttribute(c.pts.flatMap((p) => p.slice(3, 7)), 4)); const p = new THREE.Points(pg, this.pointMat); p.userData.own = true; p.position.copy(O); p.renderOrder = 5; c.g.add(p); c.points = p; }
    this.root.add(c.g); c.ready = true;
  }
  landColor(p, ny, e) {
    const n = fbm2(p[0] * 0.03, p[2] * 0.03, 3), id = this.id, y = p[1]; let g, rock = [0.30, 0.275, 0.24];
    if (id === 'pass') { g = n > 0 ? [0.30, 0.20, 0.07] : [0.22, 0.19, 0.07]; rock = [0.27, 0.25, 0.23]; } else if (id === 'coast') g = [0.17 + n * 0.08, 0.20 + n * 0.04, 0.065]; else if (id === 'forest') g = n > 0.05 ? [0.13, 0.125, 0.045] : [0.17, 0.125, 0.07]; else if (id === 'track') g = [0.16, 0.20, 0.07]; else g = [0.17 + n * 0.07, 0.19 + n * 0.03, 0.07];
    if (e < 1.6) g = g.map((v, i) => lerp([0.27, 0.23, 0.17][i], v, smooth(0, 1.6, e)));
    const k = 1 - smooth(0.62, 0.8, ny + n * 0.12); g = g.map((v, i) => lerp(v, rock[i] * (0.9 + n * 0.5), k));
    if (id === 'coast' && y < 3.5) g = g.map((v, i) => lerp([0.36, 0.32, 0.25][i], v, smooth(1, 3.5, y)));
    return g.map((v) => Math.max(v, 0.01));
  }
  rails(c, P, pt, strip, s0, n, E, H) {
    const R = this.road, id = this.id, g = new Geo(), k = new Geo(), posts = [];
    const need = (i, sd) => { const s = s0 + i * DS, o = P[i]; if (R.zone(s, 'tunnel')) return false; if (R.zone(s, 'bridge')) return 'b'; if (id === 'coast') return sd > 0; if (id === 'highway') return true; if (id === 'pass') { const d = E + 14, x = o.x + o.ct * d * sd, z = o.z + o.st * d * sd; return R.height(x, z, R.index(z)) < o.y - 2.5; } return false; };
    if (id === 'city' || id === 'forest' || id === 'track') return;
    for (const sd of [-1, 1]) {
      let a = -1, kind = null; const flush = (b) => {
        if (a < 0 || b <= a) return; const d = sd * (E - 0.18);
        if (kind === 'b') { for (const [d0, h0, d1, h1, nn] of [[0, 0, 0.06, 0.75, [-1, 0.2]], [0.06, 0.75, 0.36, 0.75, [0, 1]], [0.36, 0.75, 0.36, -1.3, [1, 0]]]) strip(k, d + sd * d0, h0, d + sd * d1, h1, [nn[0] * sd, nn[1]], 0, a, b); for (const h of [0.95, 1.2]) { strip(g, d + sd * 0.2, h, d + sd * 0.2, h + 0.07, [-sd, 0], 0, a, b); } }
        else { const pr = [[0.1, 0.82], [0, 0.76], [0, 0.68], [0.08, 0.62], [0, 0.56], [0, 0.48], [0.1, 0.42]]; for (let q = 0; q < 6; q++) strip(g, d + sd * pr[q][0], pr[q][1], d + sd * pr[q + 1][0], pr[q + 1][1], [-sd * 0.9, (q % 3 === 0 ? 0.5 : q % 3 === 2 ? -0.4 : 0)], 0, a, b); for (let i = a; i <= b; i += 2) { const p = pt(i, d + sd * 0.17, -0.3); posts.push({ x: p[0] + c.o.x, y: p[1] + c.o.y, z: p[2] + c.o.z, sc: [0.13, 1.1, 0.13], c: [0.55, 0.57, 0.58], d, ls: i * DS }); } }
        a = -1;
      };
      for (let i = 0; i <= n; i++) { const t = need(i, sd); if (t !== (a < 0 ? false : kind)) { flush(i); if (t) { a = i; kind = t; } } } flush(n);
    }
    if (id === 'highway') { // 중앙 분리대와 방음벽
      for (const sd of [-1, 1]) for (const [a, b, d, e, nn] of [[0.32, 0, 0.12, 0.35, [1, 0.5]], [0.12, 0.35, 0.08, 1.05, [1, 0.1]], [0.08, 1.05, 0, 1.05, [0, 1]]]) strip(k, sd * a, b, sd * d, e, [nn[0] * sd, nn[1]]);
      const w = noise2(c.k * 0.21, 8.8); if (w > 0.12 && !R.zone(s0, 'tunnel') && !R.zone(s0 + CHUNK, 'tunnel') && !R.zone(s0 + 48, 'tunnel') && !R.zone(s0 + 48, 'bridge')) { const g2 = new Geo(); for (const [h0, h1] of [[0, 2.0], [2.0, 4.6]]) strip(g2, E + 0.35, h0, E + 0.35, h1, [-1, 0]); if (!this.wallMat) this.wallMat = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, metalness: 0.1, side: THREE.DoubleSide, transparent: true }), { rd: 1, key: 'nw', fHead: 'float gA2=1.;', frag: 'float pz=fract(vRd.y/4.); float h=vRd.z; float fr=step(pz,.03)+step(.97,pz)+step(abs(h-2.),.06)+step(4.5,h); if(h<2.){ diffuseColor.rgb=mix(vec3(.17,.27,.25),vec3(.3,.42,.38),step(.5,fract(h*4.))); } else { diffuseColor.rgb=vec3(.42,.52,.54); diffuseColor.a=.34; } if(fr>0.){ diffuseColor.rgb=vec3(.42,.44,.45); diffuseColor.a=1.; }' }); this.add(c, g2.make(), this.wallMat, { cast: true }); }
    }
    if (!g.empty) this.add(c, g.make(), this.steel, { cast: true }); if (!k.empty) this.add(c, k.make(), this.conc, { cast: true });
    this.inst(c, this.g.box, this.prop, posts, { cast: true });
    // 터널
    for (const z of R.zones) {
      if (z.type !== 'tunnel' || z.s1 < s0 || z.s0 > s0 + CHUNK) continue; const a = Math.max(0, Math.ceil((z.s0 - s0) / DS)), b = Math.min(n, Math.floor((z.s1 - s0) / DS)), W = E + 0.9, Hh = Math.min(5.6 + W * 0.12, 7.6), A = 16;
      if (b > a) { const g = new Geo(); for (let q = 0; q < A; q++) { const f = (t) => { const an = Math.PI * (t / A); return [Math.cos(an) * W, t === 0 || t === A ? -0.9 : Math.pow(Math.sin(an), 0.62) * Hh - 0.05]; }; const [d0, h0] = f(q), [d1, h1] = f(q + 1), m = Math.hypot(d1 - d0, h1 - h0); let pa, pb; for (let i = a; i <= b; i += 1) { const p = pt(i, d0, h0 + d0 * P[i].bank), e = pt(i, d1, h1 + d1 * P[i].bank), nx = (h1 - h0) / m, ny = -(d1 - d0) / m, sg = -1; const u = [P[i].ct * nx * sg, -ny * sg * -1, P[i].st * nx * sg]; const x = g.v(...p, u[0], u[1], u[2], q / A, i * DS / 6, [d0, i * DS, h0, 1]), y = g.v(...e, u[0], u[1], u[2], (q + 1) / A, i * DS / 6, [d1, i * DS, h1, 1]); if (i > a) g.q(pa, pb, x, y); pa = x; pb = y; } }
        if (!this.tunMat) this.tunMat = patch(new THREE.MeshStandardMaterial({ color: 0xb8b2a4, roughness: 0.75, side: THREE.DoubleSide }), { rd: 1, tun: 1, key: 'tunnel', uniforms: {}, fHead: 'vec3 gEm=vec3(0.);', frag: 'float h=vRd.z,s=vRd.y; float jt=smoothstep(.02,.0,abs(fract(s/6.)-.5)-.485); diffuseColor.rgb*=.8+.25*ns(vec2(s*.4,h)); diffuseColor.rgb*=1.-.35*(1.-smoothstep(.0,.03,abs(fract(s/6.)))); if(h<2.6) diffuseColor.rgb=mix(vec3(.62,.62,.58),vec3(.5,.52,.5),step(.5,fract(h*1.2)))*(.85+.2*ns(vec2(s*.7,h*3.))); float strip=smoothstep(.16,.10,abs(h-TH))*step(fract(s/6.),.62); gEm=strip*uTunC*9.; { float g=exp(-abs(h-TH)*1.2)*(.5+.5*smoothstep(.62,.0,abs(fract(s/6.)-.31))); diffuseColor.rgb*=.55+g*1.5; }', emis: 'totalEmissiveRadiance+=gEm;', define: `#define TH ${(Hh * 0.86).toFixed(2)}` });
        this.tunMat.userData.th = Hh; this.add(c, g.make(), this.tunMat, { recv: false }); }
      for (const [zs, dir] of [[z.s0, -1], [z.s1, 1]]) if (zs >= s0 && zs < s0 + CHUNK) { // 입구
        const o = this.surf(zs, 0, {}), sh = new THREE.Shape(), X = W + 9, Y = Hh + 6.5; sh.moveTo(-X, -4); sh.lineTo(X, -4); sh.lineTo(X, Y - 2.5); sh.lineTo(X - 4, Y); sh.lineTo(-X + 4, Y); sh.lineTo(-X, Y - 2.5); sh.closePath(); const h = new THREE.Path(); for (let q = 0; q <= 24; q++) { const an = Math.PI * q / 24; h.lineTo(Math.cos(an) * W, Math.pow(Math.sin(an), 0.62) * Hh); } h.lineTo(-W, -3); h.lineTo(W, -3); sh.holes.push(h);
        const eg = new THREE.ExtrudeGeometry(sh, { depth: 1.1, bevelEnabled: false, curveSegments: 8 }), N = eg.attributes.position.count, rd = new Float32Array(N * 4); for (let q = 0; q < N; q++) rd.set([eg.attributes.position.getX(q), zs - s0, eg.attributes.position.getY(q), 0], q * 4); eg.setAttribute('aRd', new THREE.BufferAttribute(rd, 4)); const uv = eg.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setXY(q, uv.getX(q) * 0.2, uv.getY(q) * 0.2);
        const m = new THREE.Mesh(eg, this.conc); m.userData.own = true; m.castShadow = m.receiveShadow = true; m.position.set(o.x + (dir < 0 ? 0 : 0), o.y, o.z); m.rotation.y = -o.th; m.position.x -= Math.sin(o.th) * (dir < 0 ? 0 : -1.1) * -1 * 0; c.g.add(m); }
    }
    // 다리 기둥
    const pil = []; for (let i = 0; i < n; i += 16) { const s = s0 + i * DS, bz = R.zoneW(s, 'bridge', 20); if (bz > 0.4) for (const sd of id === 'highway' ? [-1, 1] : [0]) { const p = pt(i, sd * H * 0.55, -46); pil.push({ x: p[0] + c.o.x, y: p[1] + c.o.y, z: p[2] + c.o.z, sc: [id === 'highway' ? 3.4 : 3, 45, 2], ry: -P[i].th, c: [0.5, 0.49, 0.47] }); } } this.inst(c, this.g.box, this.prop, pil, { cast: true });
  }
  *plants(c, r, s0, E) {
    const R = this.road, id = this.id, L = { broad: [], broad2: [], pine: [], con: [], farB: [], farC: [], grass: [], reed: [], bush: [], bare: [] }, tr = []; const o = {};
    const put = (kind, s, d, sc, col) => { R.pos(s, d, o); const gi = R.index(o.z), y = R.height(o.x, o.z, gi); // 다른 굽이의 길 위에는 심지 않는다
      let m = 1e9; for (let j = Math.max(0, gi - 40); j < gi + 40; j += 2) { const a = o.x - R.X[j], b = o.z - R.Z[j]; m = Math.min(m, a * a + b * b); } if (Math.sqrt(m) < E + (kind === 'grass' ? 0.15 : kind === 'bush' || kind === 'reed' ? 0.9 : 2.0)) return null; if (id === 'coast' && y < 2.5) return null; if (R.zone(s, 'tunnel') && Math.abs(d) < E + 14) return null; if (R.zoneW(s, 'bridge', 10) > 0.3 && Math.abs(d) < E + 4) return null;
      const e = { x: o.x, y: y - 0.08, z: o.z, s: sc, ry: r() * TAU, c: col, d, ls: s - s0 }; L[kind].push(e); return e; };
    const G = { coast: { n: 150, near: 12, k: ['pine', 'broad', 'pine'], far: ['farB', 'farC'] }, pass: { n: 400, near: 26, k: ['broad', 'broad2', 'con'], far: ['farB', 'farB', 'farC'] }, highway: { n: 150, near: 5, k: ['broad', 'pine'], far: ['farB', 'farC', 'farB'] }, forest: { n: 190, near: 62, k: ['con', 'broad2', 'con', 'broad'], far: ['farC', 'farB'] }, track: { n: 14, near: 0, k: ['broad'], far: ['farB', 'farC'] } }[id];
    const tint = () => { const t = r(); if (id === 'pass') return t < 0.3 ? [1.5, 0.62, 0.22] : t < 0.52 ? [1.55, 1.0, 0.25] : t < 0.7 ? [1.3, 0.42, 0.2] : t < 0.85 ? [1.05, 0.85, 0.35] : [0.8, 0.85, 0.5]; const g = 0.72 + r() * 0.4; return id === 'forest' ? [g * 0.75, g * 0.92, g * 0.6] : [g * 0.88, g, g * 0.68]; };
    const cn = (k) => { const g = 0.7 + r() * 0.35; return k === 'pine' ? [g * 0.85, g, g * 0.7] : [g * 0.72, g * 0.92, g * 0.72]; };
    for (let i = 0; i < G.near; i++) { const k = r.pick(G.k), sd = r.sign(), s = s0 + r() * CHUNK, d = sd * (E + (id === 'forest' ? 2 : 3.2) + Math.pow(r(), 1.4) * (id === 'highway' ? 30 : 22)); const e = put(k, s, d, 0.8 + r() * 0.6, k === 'pine' || k === 'con' ? cn(k) : tint()); if (e) tr.push({ ...e, sc: [e.s * (k === 'pine' ? 1 : 1), e.s * (k === 'pine' ? 1.25 : k === 'con' ? 1.5 : 1), e.s], s: undefined, c: k === 'pine' ? [1.35, 0.85, 0.6] : [0.9, 0.9, 0.9] }); if (i % 16 === 15) yield; }
    for (let i = 0; i < G.n; i++) { const k = r.pick(G.far), sd = r.sign(), q = r(), e = 22 + q * q * (id === 'track' ? 340 : 190); if (id === 'track' && e < 150) continue; put(k, s0 + r() * CHUNK, sd * (E + e), 0.85 + r() * 0.7, (k === 'farC' ? cn(k) : tint()).map((v) => v * 0.7)); if (i % 20 === 19) yield; }
    if (id !== 'track') { const dry = id === 'pass' ? [1.35, 1.0, 0.5] : id === 'coast' ? [0.95, 1.0, 0.5] : [0.75, 0.95, 0.42]; const N = id === 'highway' ? 90 : 210; for (let i = 0; i < N; i++) { const g = 0.7 + r() * 0.5; put('grass', s0 + r() * CHUNK, r.sign() * (E + 0.3 + Math.pow(r(), 1.7) * 9), 0.7 + r() * 1.0, dry.map((v) => v * g)); if (i % 30 === 29) yield; }
      for (let i = 0; i < 26; i++) put(id === 'pass' || id === 'coast' ? (r() < 0.55 ? 'reed' : 'bush') : 'bush', s0 + r() * CHUNK, r.sign() * (E + 1 + r() * 8), 0.6 + r() * 0.7, id === 'pass' && r() < 0.5 ? [1.3, 0.8, 0.35] : [0.8, 0.95, 0.55]); }
    for (const k in L) this.inst(c, this.g[k], this.fol, L[k], { cast: k !== 'grass' && !k.startsWith('far'), recv: true }); this.inst(c, this.g.trunk, this.trunk, tr, { cast: true }); yield;
    if (id === 'highway' && hash2(c.k, 5) > 0.55 && !R.zone(s0 + 48, 'tunnel') && !R.zone(s0, 'tunnel') && !R.zone(s0 + 95, 'tunnel')) { const B = [], sd = r.sign(), m = r.int(3, 6), h = r.range(40, 74); for (let i = 0; i < m; i++) { const s = s0 + r() * CHUNK, d = sd * (E + 60 + r() * 120); R.pos(s, d, o); const y = R.height(o.x, o.z, R.index(o.z)); const H2 = h * (0.9 + r() * 0.2); B.push({ x: o.x, y: y - 3, z: o.z, ry: r.pick([0.3, 0.35, 1.8]) , sc: [34, H2, 12], b: [34, H2, 12, 2 + r()] }); } this.inst(c, this.g.box, this.bMat, B, { b: 1 }); }
  }
  *town(c, r, P, pt, s0, E, cross) {
    const B = [], roof = [], sg = new Geo(), O = c.o, W0 = E + EDGE_WALK, R = this.road;
    const quad = (s, d, h, w, hh, ry, uv, lit) => { const o = this.surf(clamp(s, 0, 1e9), 0, {}), ct = Math.cos(o.th), st = Math.sin(o.th), cx = o.x + ct * d - O.x, cy = o.y + h - O.y, cz = o.z + st * d - O.z; const a = -o.th + ry, ux = Math.cos(a), uz = -Math.sin(a), nx = Math.sin(a), nz = Math.cos(a), b = sg.p.length / 3; for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) sg.v(cx + ux * i * w / 2, cy + j * hh / 2, cz + uz * i * w / 2, nx, 0, nz, i < 0 ? uv[0] : uv[2], j < 0 ? uv[1] : uv[3], [d, s - s0, h, lit]); sg.q(b, b + 1, b + 2, b + 3); };
    const ban = (i) => { const a = (i % 4) / 4, b = 1 - (Math.floor(i / 4) + 1) / 16; return [a + 0.002, b + 0.001, a + 0.248, b + 0.0615]; }, ver = (i) => [i / 16 + 0.001, 0.251, (i + 1) / 16 - 0.001, 0.499];
    for (const sd of [-1, 1]) {
      let s = r() * 3; while (s < CHUNK - 5) {
        const w = r.range(9, 21), m = s + w / 2; if (cross && m + w / 2 > 34 && m - w / 2 < 62) { if (s < 62) { s = 62; continue; } } if (s + w > CHUNK) break; const tall = r() < 0.2, h = 3.6 + 3.5 * (tall ? r.int(9, 17) : r.int(2, 7)), dep = r.range(12, 18), d = sd * (W0 + dep / 2 + r() * 0.8), o = this.surf(s0 + m, 0, {}), seed = 0.02 + r() * 0.96; const x = o.x + Math.cos(o.th) * d, z = o.z + Math.sin(o.th) * d;
        B.push({ x, y: o.y, z, ry: -o.th, sc: [dep, h, w], b: [dep, h, w, seed] }); if (r() < 0.7) roof.push({ x, y: o.y + h, z, ry: -o.th, sc: [dep * 0.35, 2.6, w * 0.4], c: [0.5, 0.5, 0.48] }); if (r() < 0.5) roof.push({ x: x + 2, y: o.y + h, z: z + 1, cyl: 1, sc: [2, 2.2, 2], c: r() < 0.5 ? [0.12, 0.3, 0.6] : [0.8, 0.62, 0.1] });
        const f = sd * (Math.abs(d) - dep / 2 - 0.12), face = sd > 0 ? -Math.PI / 2 : Math.PI / 2, nS = Math.max(1, Math.round(w / 6.5)); for (let i = 0; i < nS; i++) quad(s0 + s + (i + 0.5) * w / nS, f, 3.35, w / nS - 0.35, Math.min((w / nS - 0.35) / 4, 1.25), face, ban(r.int(0, 31)), r() < 0.85 ? 1 : 0.1);
        if (r() < 0.75) { const k = r.int(1, 3); for (let i = 0; i < k; i++) quad(s0 + s + 0.6 + i * 0.05, sd * (Math.abs(f) - 0.75), 6.2 + i * 3.6 + r(), 1.05, 3.3, 0, ver(r.int(0, 15)), r() < 0.85 ? 1 : 0.15); }
        if (h > 14 && r() < 0.5) quad(s0 + m, f, h - 1.6, Math.min(w * 0.8, 9), 2, face, ban(r.int(0, 31)), 1);
        s += w + (r() < 0.25 ? r.range(1.5, 4) : 0.4); if (B.length % 3 === 0) yield;
      }
      for (let i = 0; i < 3; i++) { const s2 = r() * CHUNK, d = sd * (W0 + 40 + r() * 90), h = r.range(26, 78), o = this.surf(s0 + s2, 0, {}); if (cross && Math.abs(s2 - 48) < 24) continue; const apt = r() < 0.55, w = apt ? 34 : r.range(18, 30), q = apt ? 13 : w; B.push({ x: o.x + Math.cos(o.th) * d, y: o.y, z: o.z + Math.sin(o.th) * d, ry: -o.th, sc: [q, h, w], b: [q, h, w, apt ? 2 + r() * 0.9 : 0.02 + r() * 0.9] }); }
      if (cross) for (const e of [-1, 1]) for (let i = 0; i < 4; i++) { const w = r.range(12, 18), d = sd * (W0 + 24 + i * 19), o = this.surf(s0 + 48, 0, {}), al = e * (6.5 + 3 + 8), h = 3.6 + 3.5 * r.int(2, 9); B.push({ x: o.x + Math.cos(o.th) * d + Math.sin(o.th) * al, y: o.y, z: o.z + Math.sin(o.th) * d - Math.cos(o.th) * al, ry: -o.th, sc: [w, h, 13], b: [w, h, 13, 0.02 + r() * 0.9] }); }
    }
    this.inst(c, this.g.box, this.bMat, B, { b: 1, cast: true }); this.inst(c, this.g.box, this.prop, roof.filter((q) => !q.cyl)); this.inst(c, this.g.cyl, this.prop, roof.filter((q) => q.cyl)); this.add(c, sg.make(), this.shop); yield;
    // 가로수(은행나무)
    const tr = [], tk = []; for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) { const ls = i * 16 + 8; if (cross && ls > 26 && ls < 70) continue; const p = pt(ls / DS, sd * (E + 1.0), 0.1), g = 0.8 + r() * 0.3, s = 0.62 + r() * 0.14, e = { x: p[0] + O.x, y: p[1] + O.y, z: p[2] + O.z, s, ry: r() * TAU, c: [1.5 * g, 1.12 * g, 0.28 * g], d: sd * (E + 1), ls, h: 4 }; tr.push(e); tk.push({ ...e, s: undefined, sc: [s, s, s], h: 1.5 }); } this.inst(c, this.g.broad2, this.fol, tr, { cast: true }); this.inst(c, this.g.trunk, this.trunk, tk, { cast: true });
  }
  furniture(c, r, P, pt, s0, E, H, cross) {
    const id = this.id, O = c.o, box = [], cyl = [], R = this.road, S = new Geo(); const W = (p) => ({ x: p[0] + O.x, y: p[1] + O.y, z: p[2] + O.z });
    const sign = (i, d, h, w, hh, uv, yaw = 0) => { const p = pt(i, d, h), a = -P[i].th + yaw, ux = Math.cos(a), uz = -Math.sin(a), nx = Math.sin(a), nz = Math.cos(a), b = S.p.length / 3; for (const [q, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) S.v(p[0] + ux * q * w / 2, p[1] + j * hh / 2, p[2] + uz * q * w / 2, nx, 0, nz, q < 0 ? uv[0] : uv[2], j < 0 ? uv[1] : uv[3], [d, i * DS, h, 0]); S.q(b, b + 1, b + 2, b + 3); };
    const cell = (i, j, w = 1, h = 1) => [(i * 128 + 1) / 1024, 1 - ((j + h) * 128 - 1) / 512, ((i + w) * 128 - 1) / 1024, 1 - (j * 128 + 1) / 512];
    const pole = (i, d, h, w = 0.08, col = [0.55, 0.57, 0.58]) => cyl.push({ ...W(pt(i, d, -0.4)), sc: [w, h + 0.4, w], c: col, d, ls: i * DS, h: 2 });
    if (id === 'city') {
      for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const ls = k * 32 + (sd < 0 ? 16 : 0), i = ls / DS, d = sd * (E + 0.55); pole(i, d, 8.7, 0.16, [0.22, 0.24, 0.26]); const p = pt(i, sd * (E - 0.55), 8.65); box.push({ ...W(p), sc: [2.3, 0.09, 0.1], ry: -P[i].th, c: [0.22, 0.24, 0.26] }, { ...W(pt(i, sd * (E - 1.1), 8.56)), sc: [0.95, 0.1, 0.3], ry: -P[i].th, c: [0.5, 0.5, 0.5] }); const q = pt(i, sd * (E - 1.1), 8.5); c.pts.push([...q, 2.6, 1.9, 1.15, 2.2]); }
      if (cross) { c.sig = []; for (const dir of [1, -1]) { const i = dir > 0 ? 31 : 17, d0 = dir * (E + 0.6); pole(i, d0, 6.2, 0.2, [0.75, 0.72, 0.2].map((v) => v * 0.5)); const len = 6.6; box.push({ ...W(pt(i, d0 - dir * len / 2, 5.95)), sc: [len, 0.13, 0.13], ry: -P[i].th, c: [0.4, 0.4, 0.38] }); for (const off of [2.6, 5.8]) { box.push({ ...W(pt(i, d0 - dir * off, 5.55)), sc: [1.5, 0.44, 0.24], ry: -P[i].th, c: [0.05, 0.05, 0.055] }); const b = c.pts.length; for (let q = 0; q < 3; q++) { const p = pt(i, d0 - dir * off + dir * (q - 1) * -0.46 * -1, 5.77); c.pts.push([p[0] - Math.sin(P[i].th) * dir * 0.16, p[1], p[2] + Math.cos(P[i].th) * dir * 0.16, 0, 0, 0, 0.9]); } c.sig.push(b); } } }
    } else if (id !== 'track' && id !== 'forest') {
      const lim = { coast: 2, pass: 1, highway: 3 }[id]; if (c.k % 9 === 2 && !R.zone(s0 + 20, 'tunnel')) { pole(10, E + 0.5, 2.6); sign(10, E + 0.5, 2.6, 0.75, 0.75, cell(lim, 0)); }
      for (const z of R.zones) if (z.type === 'hair' || id === 'coast') { if (z.type !== 'hair') continue; for (let s = Math.max(s0, z.s0 + 6); s < Math.min(s0 + CHUNK, z.s1 + 8); s += 7) { const i = Math.round((s - s0) / DS); if (i > 47) break; const sd = -z.dir, d = sd * (E + 0.35); pole(i, d, 1.3, 0.06); sign(i, d, 1.35, 0.55, 0.65, cell(z.dir > 0 ? 6 : 7, 0), sd * -0.35); } const s = z.s0 - 34; if (s >= s0 && s < s0 + CHUNK) { const i = Math.round((s - s0) / DS); pole(Math.min(i, 47), E + 0.5, 2.3); sign(Math.min(i, 47), E + 0.5, 2.35, 0.85, 0.8, cell(z.dir > 0 ? 4 : 5, 0)); } }
      if (id === 'highway' && c.k % 9 === 4 && !R.zone(s0 + 40, 'tunnel')) { const i = 20, k = Math.floor(c.k / 9) % 4; for (const d of [E + 0.7, 0.0]) pole(i, d, 7.4, 0.32); box.push({ ...W(pt(i, E / 2 + 0.3, 7.2)), sc: [E + 1.2, 0.35, 0.3], ry: -P[i].th, c: [0.5, 0.52, 0.53] }); sign(i, E * 0.62, 7.3, 6.4, 2.4, [cell((k % 2) * 4, 1, 4, 1.5), cell((k % 2) * 4, 2.5, 4, 1.5)][k >> 1]); }
      if (id === 'coast' || id === 'pass') { // 전봇대와 전깃줄
        const w = []; const px = -(E + 2.6); let prev = null; for (const ls of [0, 48, 96]) { const s = s0 + ls; if (R.zoneW(s, 'tunnel', 1) > 0 || R.zoneW(s, 'bridge', 1) > 0) { prev = null; continue; } const i = ls / DS, p = pt(i, px, 0), gy = R.height(p[0] + O.x, p[2] + O.z, R.index(p[2] + O.z)) - O.y; if (ls < 96) { cyl.push({ x: p[0] + O.x, y: gy + O.y - 0.4, z: p[2] + O.z, sc: [0.3, 9.4, 0.3], c: [0.62, 0.61, 0.58], d: px, ls, h: 3 }); box.push({ x: p[0] + O.x, y: gy + O.y + 8.3, z: p[2] + O.z, sc: [1.8, 0.1, 0.1], ry: -P[i].th, c: [0.4, 0.4, 0.4] }); } const q = [p[0], gy + 8.45, p[2], P[i].ct, P[i].st]; if (prev) for (const o of [-0.8, 0, 0.8]) for (let k = 0; k < 10; k++) for (const t of [k / 10, (k + 1) / 10]) w.push(lerp(prev[0] + prev[3] * o, q[0] + q[3] * o, t), lerp(prev[1], q[1], t) - Math.sin(t * 3.14) * 0.9 - (o === 0 ? -0.1 : 0), lerp(prev[2] + prev[4] * o, q[2] + q[4] * o, t)); prev = q; }
        if (w.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(w, 3)); const l = new THREE.LineSegments(g, this.wire); l.userData.own = true; l.position.copy(O); c.g.add(l); } }
      // 시선 유도봉
      if (id !== 'highway') for (let i = 0; i < 48; i += 12) for (const sd of [-1, 1]) { if (R.zone(s0 + i * DS, 'tunnel')) continue; const d = sd * (E + 0.02); box.push({ ...W(pt(i, d, 0)), sc: [0.1, 0.95, 0.05], ry: -P[i].th, c: [0.8, 0.8, 0.78], d, ls: i * DS }); const p = pt(i, d - sd * 0.02, 0.84); c.pts.push([p[0], p[1], p[2], sd > 0 ? 0.5 : 0.5, sd > 0 ? 0.42 : 0.1, 0.05, 0.12]); }
    }
    if (id === 'track') this.trackProps && this.trackProps(c, pt, P, s0, box, cyl, W, sign);
    this.inst(c, this.g.box, this.prop, box, { cast: true }); this.inst(c, this.g.cyl, this.prop, cyl, { cast: true }); if (!S.empty) this.add(c, S.make(), this.sign, { cast: true });
  }
  /* 신호등: 큰길 녹색 16초, 노랑 3초, 빨강 11초 */
  signal(k, t) { const p = (t + k * 7.3) % 30; return p < 16 ? 'g' : p < 19 ? 'y' : 'r'; }
  signals(t) {
    if (this.id !== 'city') return; for (const [k, c] of this.chunks) { if (!c.sig || !c.points) continue; const st = this.signal(k, t); if (c.sigNow === st) continue; c.sigNow = st; const a = c.points.geometry.attributes.aC; const col = [st === 'r' ? [2.6, 0.12, 0.06] : [0.05, 0, 0], st === 'y' ? [2.4, 1.3, 0.1] : [0.04, 0.02, 0], st === 'g' ? [0.1, 2.2, 1.1] : [0, 0.03, 0.01]]; for (const b of c.sig) for (let i = 0; i < 3; i++) { a.setXYZ(b + i, ...col[i]); a.setW(b + i, st === 'ryg'[i] ? 0.95 : 0.4); } a.needsUpdate = true; }
  }
  /* 운전석을 비추는 가까운 등 네 개 */
  lamps(s, dt) {
    const P = U.uLampP.value, sp = this.c.lamp, o = {}; const I = U.uLamp.value.w; for (let i = 0; i < 4; i++) P[i].w = 0; const tz = this.road.zone(s, 'tunnel') || this.road.zone(s + 14, 'tunnel');
    if (tz) { const b = Math.round(s / 12); for (let i = 0; i < 4; i++) { const ls = (b + (i >> 1)) * 12; if (ls < tz.s0 || ls > tz.s1) continue; this.surf(ls, (i % 2 ? 1 : -1) * this.road.half * 0.75, o); const sd = i % 2 ? 1 : -1, d = sd * this.road.half * 0.7; P[i].set(o.x + Math.cos(o.th) * d, o.y + 5.6, o.z + Math.sin(o.th) * d, 9); } U.uLampC.value.setRGB(1, 0.76, 0.46); return; }
    U.uLampC.value.setRGB(1, 0.76, 0.48);
    if (sp && I > 0) { const b = Math.floor((s + 6) / (sp / 2)); for (let i = 0; i < 4; i++) { const k = b + i - 1, ls = k * sp / 2, sd = k % 2 ? -1 : 1, d = sd * (this.road.half + this.c.shoulder - 1.1); if (ls < 0) continue; this.surf(ls, 0, o); P[i].set(o.x + Math.cos(o.th) * d, o.y + 8.5, o.z + Math.sin(o.th) * d, I * 0.9); } }
  }
}
const _c = new THREE.Color();
