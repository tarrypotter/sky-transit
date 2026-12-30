import * as THREE from 'three';
import { rng, clamp, lerp, smooth, fbm2, noise2, hash2, TAU } from './util.js';
import { Road, RealRoad, CHUNK, DS } from './road.js';
import { U, patch } from './sky.js';
import * as T from './tex.js';
import { REAL } from './real.js';
import { KOREA } from './korea.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const V = THREE.Vector3, M4 = THREE.Matrix4;
export const EDGE_WALK = 4.6;

/* 삼각형을 모으는 통 */
export class Geo {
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
  float cr=abs(ns(vRd.xy*vec2(.9,.33)+20.)-.5); asp*=1.-.17*(1.-smoothstep(.0,.012+aa*.2,cr))*smoothstep(.5,.75,ns(vRd.xy*.07+9.));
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
float O=bn.x>.5?vBi.x:vBi.z; bool apt=st==4.; bool gab=apt&&(W<O*.72||W<10.); vec3 acc=vec3(.2);
if(apt){ float q=fract(seed*5.71); acc=q<.25?vec3(.13,.24,.40):q<.5?vec3(.36,.17,.10):q<.75?vec3(.12,.29,.25):vec3(.33,.27,.18); n=max(floor(W/4.3),1.); cw=W/n; id.x=floor((u+W*.5)/cw); f.x=fract((u+W*.5)/cw)*cw; wall=mix(vec3(.66,.655,.63),vec3(.71,.67,.59),hs); if(v<fh*3.) wall=mix(vec3(.40,.36,.31),acc,.25); if(v>H-fh*1.6) wall=mix(wall,acc,.72); }
else if(hs<.2) wall=vec3(.36,.20,.15); else if(hs<.4) wall=vec3(.52,.49,.44); else if(hs<.6) wall=vec3(.30,.31,.33); else if(hs<.8) wall=vec3(.58,.55,.52); else wall=vec3(.44,.38,.31);
float px=fwidth(u)*.7+.01, py=fwidth(v)*.7+.01; vec4 r=st==0.?vec4(.05,.12,cw-.05,fh-.5):st==1.?vec4(.55,1.,cw-.55,2.7):st==2.?vec4(.0,1.1,cw,2.6):st==4.?(gab?vec4(cw*.5-.45,1.1,cw*.5+.45,2.2):vec4(.22,.32,cw-.22,2.62)):vec4(.4,.9,cw-.4,2.9);
if(gab) f.x=abs(u)<cw*.5?u+cw*.5:0.;
float win=smoothstep(r.x-px,r.x+px,f.x)*smoothstep(r.z+px,r.z-px,f.x)*smoothstep(r.y-py,r.y+py,f.y)*smoothstep(r.w+py,r.w-py,f.y);
float fade=smoothstep(3.2,1.1,fwidth(v)); 
float ground=step(v,3.6)*(st==4.?0.:1.); float top=step(H-.7,v);
win*=(1.-ground)*(1.-top)*step(bn.y,.5);
float mull=1.-smoothstep(.03,.03+px,abs(f.x-cw*.5));
if(apt){ float far=smoothstep(.5,.12,px); if(gab){ if(abs(u)>W*.24&&abs(u)<W*.36) wall=mix(wall,acc,.8); float us=u*(bn.x>.5?-sign(vBn.x):sign(vBn.z)); float nd=vNo>999.5?4.:3.; vec2 c=vec2(us/1.75+nd*.5,(v-(H-fh*1.6-4.4))/2.9); if(vNo>-.5&&c.x>0.&&c.x<nd&&c.y>0.&&c.y<1.){ float no=vNo>.5?floor(vNo+.5):101.+floor(fract(seed*17.3)*24.); float g=floor(c.x); float dg=mod(floor(no/pow(10.,nd-1.-g)+.001),10.); float t=texture2D(uNum,vec2((dg+.08+fract(c.x)*.84)/10.,c.y)).r; wall=mix(wall,acc*.55,smoothstep(.35,.6,t)); win=0.; } if(v>H-fh*3.4) win=0.; }
 else { float half2=step(.5,fract(id.x*.5)); float m3=1.-smoothstep(.025,.025+px,min(abs(f.x-cw*.36),abs(f.x-cw*.64))); mull=max(m3,1.-smoothstep(.02,.02+py,abs(f.y-1.12))); float slab=smoothstep(.30+py,.30-py,f.y); wall=mix(wall,wall*1.14,slab*far); wall*=1.-.35*far*smoothstep(.22,.05,min(f.x,cw-f.x))*(1.-slab); float core=smoothstep(.62+px,.62-px,min(f.x+(1.-half2)*99.,(cw-f.x)+half2*99.)); if(n>2.5){ wall=mix(wall,mix(wall*.82,acc,.12),core); win*=1.-core; float sw=smoothstep(.22+px,.22-px,abs(min(f.x+(1.-half2)*99.,(cw-f.x)+half2*99.)-.02))*smoothstep(1.2-py,1.2+py,f.y)*smoothstep(2.3+py,2.3-py,f.y); win=max(win,sw*core); } } }
float grime=ns(vec2(u*.5,v*.12))*.25+ns(vec2(u*3.,v*.4))*.12; wall*=1.05-grime;
if(st==1.||st==3.){ vec2 t=fract(vec2(u,v)/vec2(.3,.1)); wall*=mix(1.,.86+.14*step(.08,t.x)*step(.12,t.y),smoothstep(.12,.02,px)); }
wall*=mix(1.,.72,smoothstep(.18+py,.0,f.y)*(1.-ground)*.6);
float lid=nh(id+seed*37.); float lit=step(1.-uB.x*(st==0.?.46:st==4.?.42:.34),lid);
vec3 lc=mix(vec3(1.,.72,.42),vec3(.86,.94,1.),step(.62,nh(id.yx+seed*11.)))*(.5+.8*nh(id+3.3));
float cur=ns(vec2(f.x*2.+id.x*7.,id.y*3.)); lc*=mix(.55,1.15,cur)*mix(1.,.72,smoothstep(1.2,2.6,f.y));
vec3 glass=vec3(.035,.045,.05)*(1.+.6*nh(id+9.)); if(apt&&!gab){ float bl=nh(id+21.); glass=mix(vec3(.07,.085,.095),vec3(.26,.255,.24),step(.62,bl)*(.35+.5*smoothstep(.9,.4,f.x/cw))); glass=mix(glass,vec3(.13,.15,.155),step(f.y,1.1)*.7); mull*=-1.6; }
diffuseColor.rgb=mix(wall,glass*(1.-mull*.5),win*mix(.8,1.,fade)); gRough=mix(.9,.07+.2*nh(id+5.),win); gEm=lc*win*lit*uB.y;
if(ground>0.&&bn.y<.5){ float q=fract((u+W*.5)/W*max(floor(W/5.),1.)); float gl=step(.04,q)*step(q,.96)*step(.35,v)*step(v,2.75); float sh=nh(vec2(floor((u+W*.5)/W*max(floor(W/5.),1.)),seed*91.));
  diffuseColor.rgb=mix(wall*.6,vec3(.05),gl); gRough=mix(.8,.1,gl); vec3 wc=mix(vec3(1.,.8,.55),vec3(.8,.92,1.),step(.6,sh)); gEm=gl*wc*step(.24,sh)*uB.z*(.35+.65*ns(vec2(u*1.8,v*1.4)+seed*20.))*smoothstep(3.2,1.,v); }
if(bn.y>.5){ diffuseColor.rgb=vec3(.23,.25,.22); gEm=vec3(0.); }
{ float gw=exp(-v*.22)*uB.x; gEm+=diffuseColor.rgb*uLampC*gw*.16; }
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.83,.88),uSnow*max(step(.5,bn.y)*.9,.0));`;

const strip2 = (W, P, pt) => (g, da, ha, db, hb, N, a, b, uv = 0.5) => { let pa, pb; for (let i = a; i <= b; i++) { const o = P[i], A = pt(i, da, ha), B = pt(i, db, hb), nx = o.ct * N[0], nz = o.st * N[0], ls = i * DS, x = g.v(...A, nx, N[1], nz, (da + ha) * uv, ls * uv, [da, ls, ha, 0]), y = g.v(...B, nx, N[1], nz, (db + hb) * uv, ls * uv, [db, ls, hb, 0]); if (i > a) g.q(pa, pb, x, y); pa = x; pb = y; } };

export class World {
  constructor(scene, renderer) {
    this.scene = scene; this.renderer = renderer; this.chunks = new Map(); this.queue = []; this.wait1 = []; this.prep = null; this.live = false; this.root = new THREE.Group(); scene.add(this.root);
    const as = T.asphalt(), gr = T.groundTex(); this.tx = { as, gr, fol: T.foliage(), glow: T.glow() };
    this.uB = { value: new V(0, 0, 0) }; this.spin = []; this.mats = new Map();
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
      frag: 'diffuseColor.rgb*=1.32; { float l=dot(diffuseColor.rgb,vec3(.3,.6,.1)); diffuseColor.rgb=mix(vec3(l),diffuseColor.rgb,1.22)*(.42+smoothstep(.0,.42,l)*.5); } diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.82,.87),uSnowy*clamp(.22+.55*smoothstep(-.35,.75,normalize(vWn).y)+(ns(vWp.xz*2.3+vWp.y*3.1)-.5)*.75,0.,.86));',
      out: 'outgoingLight+=gA*directionalLights[0].color*pow(max(dot(-gV,uSun),0.),3.)*.09*(1.-vRd.w);',
    });
    this.trunk = patch(new THREE.MeshStandardMaterial({ color: 0x5a4a3c, roughness: 1, envMapIntensity: 0.5 }), { ird: 1, key: 'trunk' });
    this.steel = patch(new THREE.MeshStandardMaterial({ color: 0xb9bec2, roughness: 0.48, metalness: 0.75, side: THREE.DoubleSide }), { rd: 1, key: 'steel' });
    this.conc = patch(new THREE.MeshStandardMaterial({ color: 0xa8a6a0, roughness: 0.92, side: THREE.DoubleSide, map: this.tx.gr.map }), { rd: 1, tun: 1, key: 'conc', frag: 'diffuseColor.rgb=vec3(.40,.385,.36)*(.86+diffuseColor.g*1.1); diffuseColor.rgb*=.9+.2*ns(vRd.yz*vec2(.5,2.)); diffuseColor.rgb*=1.-.55*smoothstep(.02,.0,abs(fract(vRd.y/6.)-.5)-.485+.5)*0.; diffuseColor.rgb*=1.-.22*ns(vWp.xz*.6+vWp.y*.4)*smoothstep(.3,.9,ns(vWp.xz*.15)+.2); diffuseColor.rgb*=1.-uWet*.25;' });
    this.prop = patch(new THREE.MeshStandardMaterial({ vertexColors: false, roughness: 0.7, metalness: 0.1 }), { ird: 1, key: 'prop' });
    this.wire = new THREE.LineBasicMaterial({ color: 0x15181b, transparent: true, opacity: 0.55, fog: false });
    this.pointMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { map: { value: this.tx.glow }, k: { value: 400 }, uFogD: U.uFogD, gain: { value: 1 } },
      vertexShader: 'attribute vec4 aC; varying vec3 vC; uniform float k,uFogD; void main(){ vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; float d=-m.z; vC=aC.rgb*exp(-pow(d*uFogD*.8,1.35)); gl_PointSize=clamp(aC.a*k/max(d,.5),1.5,220.); }',
      fragmentShader: 'uniform sampler2D map; uniform float gain; varying vec3 vC; void main(){ float a=texture2D(map,gl_PointCoord).a; a*=a; gl_FragColor=vec4(vC*a*gain,1.);\n#include <colorspace_fragment>\n}',
    });
    this.sigMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { k: this.pointMat.uniforms.k, uFogD: U.uFogD },
      vertexShader: 'attribute vec4 aC; varying vec3 vC; varying float vOn,vZ; uniform float k,uFogD; void main(){ vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; float d=-m.z; float f=exp(-pow(d*uFogD*.55,1.35)); vC=aC.rgb*f; vOn=aC.a*f; vZ=.86*k/max(d,.5); gl_PointSize=clamp(vZ,3.2,260.); }',
      fragmentShader: 'varying vec3 vC; varying float vOn,vZ; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=length(q),e=max(2.2/max(vZ,3.2),.02); float c=smoothstep(.42+e,.42-e,r); float led=vZ>90.?.72+.42*step(.35,length(fract(q*11.)-.5)*-1.+.85):1.; float lens=mix(1.,.72+.5*max(0.,-q.y),1.-vOn); vec3 col=vC*(c*led*lens+vOn*exp(-r*r*6.)*.55*smoothstep(1.,.55,r)); gl_FragColor=vec4(col,c);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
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
    [80, 90, 70, 100].forEach((v, i) => cell(i, 1, 1, 1, () => { x.fillStyle = '#c9201f'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(64, 64, 48, 0, 7); x.fill(); x.fillStyle = '#111'; x.font = `700 ${v > 99 ? 46 : 60}px ${T.FONT}`; x.fillText(v, 64, 68); }));
    green(4, 1, ['신탄진', '8'], ['대전', '19']); green(0, 2.5, ['회덕분기점', '3'], ['서대전', '14']); green(4, 2.5, ['판교', '121'], ['서울', '138']);
    this.signTex = T.ctex(c, { aniso: 8 });
    this.sign = patch(new THREE.MeshStandardMaterial({ map: this.signTex, roughness: 0.5, side: THREE.DoubleSide, alphaTest: 0.5 }), { rd: 1, retro: 1, key: 'sign', out: 'if(!gl_FrontFacing) outgoingLight=vec3(.18)*(.2+outgoingLight.g*.5);' });
    // 가게 간판
    const [c2, y] = T.canvas(1024, 1024), r = rng(3); y.textAlign = 'center'; y.textBaseline = 'middle';
    const names = ['오늘꽃집', '가온노래방', '튼튼동물병원', '싱싱마트', '단골미용실', '하나버거', '큰길부동산', '맛나분식', '동네빵집', '새벽국밥', '밝은안경', '별빛약국', '봄날옷가게', '은행', '온누리의원', '제일인쇄', '자동차', '으뜸전자', '중앙철물', '한솔치과', '바른카센터', '골목커피', '커피볶는집', '24시편의점', '소리학원', '바른한의원', '튼튼헬스', '호텔', '청춘호프', '고운화장품', '고기굽는집', '해물칼국수'];
    const pal = [['#1b3f8f', '#fff'], ['#c62a2a', '#fff'], ['#f3efe4', '#23211d'], ['#0f6b52', '#fff'], ['#f2b51d', '#231a06'], ['#23262b', '#ffd36b'], ['#e8612c', '#fff'], ['#fff', '#c2262e'], ['#5b2a86', '#fff'], ['#111417', '#7fe3ff']];
    names.forEach((n, i) => { const cx = (i % 4) * 256, cy = Math.floor(i / 4) * 64, p = pal[i % pal.length]; y.fillStyle = p[0]; y.fillRect(cx, cy, 256, 64); y.fillStyle = p[1]; y.font = `800 ${n.length > 5 ? 40 : 46}px ${T.FONT}`; y.fillText(n, cx + 128, cy + 34, 236); });
    for (let i = 0; i < 16; i++) { const n = names[(i * 5 + 2) % 32], p = pal[(i * 3 + 1) % pal.length], cx = i * 64; y.fillStyle = p[0]; y.fillRect(cx, 512, 64, 256); y.fillStyle = p[1]; const m = n.length, sz = Math.min(48, 236 / m); y.font = `800 ${sz}px ${T.FONT}`; [...n].forEach((ch, k) => y.fillText(ch, cx + 32, 512 + 128 + (k - (m - 1) / 2) * sz * 1.05)); }
    this.shopTex = T.ctex(c2, { aniso: 4 });
    this.shop = patch(new THREE.MeshStandardMaterial({ map: this.shopTex, roughness: 0.5, side: THREE.DoubleSide }), { rd: 1, key: 'shop', uniforms: { uB: this.uB }, fHead: 'uniform vec3 uB;', out: 'outgoingLight+=gA*uB.z*1.25*vRd.w;' });
  }
  digits() { const [c, x] = T.canvas(640, 128); x.fillStyle = '#000'; x.fillRect(0, 0, 640, 128); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `800 128px ${T.FONT}`; for (let i = 0; i < 10; i++) x.fillText(String(i), i * 64 + 32, 70, 58); return T.ctex(c, { aniso: 4 }); }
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
    const cap = (x, y, z, R0, h, seg = 9) => { const q = new THREE.CapsuleGeometry(R0, h, 3, seg); const u = q.attributes.position; for (let i = 0; i < u.count; i++) { const a = Math.atan2(u.getZ(i), u.getX(i)), k = 1 + 0.10 * Math.cos(a * seg); u.setX(i, u.getX(i) * k); u.setZ(i, u.getZ(i) * k); } q.computeVertexNormals(); q.translate(x, y, z); return q; }, side = (x0, y, l, R0) => { const q = new THREE.CapsuleGeometry(R0, l, 3, 8); q.rotateZ(Math.PI / 2); q.translate(x0, y, 0); return q; };
    G.cactus = mergeGeometries([cap(0, 1.9, 0, 0.26, 3.6), side(0.45, 2.0, 0.55, 0.17), cap(0.8, 2.55, 0, 0.17, 0.95), side(-0.4, 1.5, 0.5, 0.16), cap(-0.72, 2.15, 0, 0.16, 1.1)]);
    const rock = new THREE.IcosahedronGeometry(1, 1), rp = rock.attributes.position; for (let i = 0; i < rp.count; i++) { const h = 0.78 + 0.4 * hash2(Math.round(rp.getX(i) * 50), Math.round(rp.getY(i) * 50 + rp.getZ(i) * 131)); rp.setXYZ(i, rp.getX(i) * h, rp.getY(i) * h, rp.getZ(i) * h); } rock.computeVertexNormals(); rock.setIndex([...Array(rp.count).keys()]); G.rock = rock;
    const tw = new THREE.CylinderGeometry(1.05, 2.0, 1, 14, 1); tw.translate(0, 0.5, 0); G.tower = tw; const nc = new THREE.CapsuleGeometry(1.5, 5.5, 4, 12); nc.rotateX(Math.PI / 2); G.nacelle = nc;
    G.blades = mergeGeometries([0, 1, 2].map((i) => { const q = new THREE.BoxGeometry(1, 30, 0.35, 1, 8, 1), u = q.attributes.position; for (let j = 0; j < u.count; j++) { const t = (u.getY(j) + 15) / 30, w = (0.9 + 1.5 * smooth(0, 0.16, t)) * (1 - t * 0.78); u.setX(j, u.getX(j) * w + 0.2); u.setY(j, t * 30 + 0.8); } q.computeVertexNormals(); q.rotateZ(i * TAU / 3); return q; })); this.white = patch(new THREE.MeshStandardMaterial({ color: 0xdfe2e4, roughness: 0.5 }), { key: 'white' });
  }
  /* 노면 재질: 길 모양마다 하나씩 */
  surface(place, c, id) {
    const key = place + (c.key || ''); if (this.mats.has(key)) return this.mats.get(key); const m = this.asphalt(place + (c.key || ''), c, id); this.mats.set(key, m); return m;
  }
  /* 지금 만들거나 달리는 구간의 모양을 쓴다 */
  enter(c) { if (this.c === c) return; this.c = c; this.id = c.kind; this.road.c = c; this.road.half = c.half; this.roadMat = this.surface('real', c, c.kind); }
  here(s) { if (this.road.map) { this.now = this.road.prof(s); this.enter(this.now); } }
  isCross(k) { return this.road.map ? this.road.xs.has(k) : this.id === 'city' && ((k % 3) + 3) % 3 === 1; }
  asphalt(place, c, id) {
    const cls = c.cls ? c.cls : id === 'city' ? 3 : id === 'highway' ? 2 : id === 'track' ? 4 : 1, a = this.tx.as;
    return patch(new THREE.MeshStandardMaterial({ map: a.map, normalMap: a.normalMap, normalScale: new THREE.Vector2(0.55, 0.55), roughness: 0.93, metalness: 0, envMapIntensity: 0.9 }), {
      rd: 1, tun: 1, road: 1, key: 'road' + place, define: `#define CLASS ${cls}\n${c.dirt ? '#define DIRT\n' : ''}${id === 'city' ? '#define WALK\n' : ''}`,
      fHead: this.head, frag: ROADF(c), rough: 'roughnessFactor=gRough;', normal: 'normal=normalize(mix(normal,normalize(vNormal),clamp(gFlat*.94+uSnow*.5,0.,1.)));',
      out: 'outgoingLight+=gRetro*headLight(vec3(0.,1.,0.),gV,1.,gA)*2.2;\n{ if(uWet>0.){ // 젖은 노면에 비치는 불빛\n vec3 R=reflect(-gV,mix(gN,vec3(0.,1.,0.),.9)); for(int i=0;i<4;i++){ vec4 P=uLampP[i]; if(P.w<=0.) continue; vec3 L=normalize(P.xyz-vWp); float m=pow(max(dot(normalize(vec3(R.x,R.y*.22,R.z)),normalize(vec3(L.x,L.y*.22,L.z))),0.),900.); outgoingLight+=uLampC*m*(.25+gFlat)*2.2*(1.-gRough); } } }',
    });
  }
  start(id, seed, map) {
    this.clear(); this.spin.length = 0; for (const m of this.mats.values()) m.dispose(); this.mats.clear(); if (this.landMat) this.landMat.dispose();
    this.road = map ? new RealRoad(map) : new Road(id, seed); const place = id, c = (this.c = this.now = this.road.c); id = this.id = map ? c.kind : this.road.id; this.roadMat = this.surface(map ? 'real' : place, c, id);
    this.landMat = patch(new THREE.MeshStandardMaterial({ map: this.tx.gr.map, normalMap: this.tx.gr.normalMap, vertexColors: true, roughness: 1, metalness: 0, envMapIntensity: 0.7 }), {
      rd: 1, ground: 1, key: 'land', frag: 'diffuseColor.rgb*=4.4; { float b=ns(vWp.xz*.35)*.5+ns(vWp.xz*1.7)*.3+ns(vWp.xz*.06)*.4; diffuseColor.rgb*=.62+b*.72; } diffuseColor.rgb*=1.-uWet*.3; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.83,.88),uSnowy*smoothstep(.45,.8,normalize(vWn).y)*.95);',
    });
    if (!this.bMat) this.bMat = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0 }), {
      key: 'bld', vHead: 'attribute vec4 iB,iRd; varying vec4 vBi; varying vec3 vBp,vBn; varying float vNo;', vert: 'vNo=iRd.z; vBi=iB; vBp=position*vec3(iB.x,iB.y,iB.z); vBn=normal;', uniforms: { uB: this.uB, uNum: { value: this.digits() } },
      fHead: this.head + 'varying float vNo; varying vec4 vBi; varying vec3 vBp,vBn; uniform vec3 uB; uniform sampler2D uNum;', frag: BUILDF, rough: 'roughnessFactor=gRough;', emis: 'totalEmissiveRadiance+=gEm;',
    });
    if (!this.sea) {
      this.seaMat = new THREE.ShaderMaterial({
        uniforms: { ...U, hor: { value: new THREE.Color() }, top: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, deepC: { value: new THREE.Color() } },
        vertexShader: 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
        fragmentShader: `varying vec3 vW; uniform float uTime,uWet; uniform vec3 hor,top,sunC,deepC; uniform vec3 uFogA,uFogS,uSun; uniform float uFogD;
          vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
          float h1(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); } float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
          float wv(vec2 p){ float t=uTime*.7; return n2(p*.09+t*.12)*1.2+n2(p*.31+vec2(t*.3,-t*.2))*.5+n2(p*.95-t*.5)*.22+n2(p*2.7+t)*.08; }
          void main(){ vec3 v=cameraPosition-vW; float d=length(v); v/=d; float e=.35+d*.004; vec2 p=mod(vW.xz,4096.); float a=wv(p),b=wv(p+vec2(e,0.)),c=wv(p+vec2(0.,e)); float k=1.1/(1.+d*.006); vec3 n=normalize(vec3((a-b)/e*k,1.,(a-c)/e*k));
            float fr=.02+.98*pow(1.-max(dot(n,v),0.),5.); vec3 r=reflect(-v,n); r.y=abs(r.y); vec3 sky=mix(hor,top,smoothstep(0.,.55,r.y)); vec3 deep=mix(deepC,top*.12,.3)*(hor.g*1.6+.05);
            vec3 col=mix(deep,sky,fr); float s=max(dot(r,uSun),0.); col+=sunC*(pow(s,420.)*9.+pow(s,60.)*.5)*(1.-uWet); float ff=1.-exp(-pow(d*uFogD*.8,1.35)); col=mix(col,fogColor(-v),ff); gl_FragColor=vec4(col,1.);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,
      });
      const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); this.sea = new THREE.Mesh(g, this.seaMat); this.sea.scale.set(9000, 1, 9000); this.sea.position.y = 0; this.sea.frustumCulled = false; this.scene.add(this.sea);
    }
    this.sea.visible = id === 'coast' || !!c.sea; this.seaMat.uniforms.deepC.value.setRGB(...(c.deep || [0.012, 0.06, 0.075]));
    this.ahead = id === 'highway' || id === 'bridge' ? 1150 : id === 'pass' ? 760 : id === 'forest' ? 480 : id === 'city' && !map ? 720 : 960; this.behind = 140; if (this.far) this.ahead = Math.min(this.ahead, this.far);
  }
  light(sky, time) {
    const n = sky.night; const night = time === 'night' ? 1 : n;
    const city = this.id === 'city' || this.c.lamp > 0;
    U.uLamp.value.set(this.c.lamp || 32, this.road.half + this.c.shoulder - 0.6 + 0.0, 8.6, city ? (time === 'night' ? 36 : n > 0.25 ? 13 : 0) : 0);
    this.uB.value.set(time === 'night' ? 1 : n * 0.9, time === 'night' ? 1.35 : n * 1.6, time === 'night' ? 1.25 : 0.3 + n);
    this.pointMat.uniforms.gain.value = time === 'night' ? 1 : n > 0.25 ? 0.75 : 0.0;
    if (this.sea.visible || this.road.map) { const u = this.seaMat.uniforms; u.hor.value.copy(sky.u.hor.value); u.top.value.copy(sky.u.mid.value); u.sunC.value.copy(sky.u.sunC.value).multiplyScalar(sky.over ? 0 : time === 'night' ? 0.5 : 1); }
  }
  clear() { this.wait1.length = 0; this.live = false; for (const [, c] of this.chunks) this.drop(c); this.chunks.clear(); this.job = null; }
  drop(c) { this.wait1 = this.wait1.filter((w) => w.c !== c); this.root.remove(c.g); if (c.train) this.trains = (this.trains || []).filter((f) => f !== c.train); if (c.spin) this.spin = this.spin.filter((b) => !c.spin.includes(b)); c.g.traverse((o) => { if (o.isInstancedMesh && o.geometry.userData.part) { const g = o.geometry; g.index = null; for (const k in g.attributes) if (!g.attributes[k].isInstancedBufferAttribute) delete g.attributes[k]; g.dispose(); } if (o.userData.own && o.geometry) o.geometry.dispose(); if (o.userData.mat) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } if (o.isInstancedMesh) o.dispose(); }); }
  /* 다 만든 구간은 멀리서 몇 조각씩만 화면에 올린다. 한꺼번에 올리면 그 순간 화면이 멈칫한다 */
  show(s) {
    const w = this.wait1[0]; if (!w) return; const near = w.c.k * CHUNK - s < 260, G = w.c.g;
    if (!w.kids) { if (!near && w.set && w.set.size && w.n++ < 240 && !this.done(w.set)) return; w.kids = G.children.filter((o) => o.visible); for (const o of w.kids) o.visible = false; this.root.add(G); }
    let n = near ? 1e9 : 2; while (n-- > 0 && w.kids.length) w.kids.shift().visible = true; if (!w.kids.length) this.wait1.shift();
  }
  done(set) { for (const m of set) { const p = this.renderer.properties.get(m).currentProgram; if (!p || p.isReady()) set.delete(m); } return !set.size; }
  /* 앞쪽은 만들고 뒤쪽은 치운다 */
  update(s, budget = 3) {
    const a = Math.max(0, Math.floor((s - this.behind) / CHUNK)), b = Math.floor((s + this.ahead) / CHUNK);
    for (const [k, c] of this.chunks) if (k < a || k > b + 1) { this.drop(c); this.chunks.delete(k); }
    if (this.wait1.length) this.show(s); if (budget <= 0) return false; const t0 = performance.now();
    while (performance.now() - t0 < budget) {
      if (!this.job) { let k = -1; for (let i = a; i <= b; i++) if (!this.chunks.has(i)) { k = i; break; } if (k < 0) return true; const c = { k, g: new THREE.Group(), pts: [], sig: null }; if (this.road.map && k >= this.road.map.p.length) return true; this.chunks.set(k, c); this.job = this.build(c); this.jobK = k; }
      if (this.road.map) this.enter(this.road.prof(this.jobK * CHUNK + 1)); if (this.job.next().done) this.job = null; if (this.road.map) this.enter(this.now);
    }
    return false;
  }
  surf(s, d, o = this._o || (this._o = {})) { // 노면 높이와 기울기
    this.road.at(s, o); const pf = this.road.map ? this.road.prof(s) : null; const b = pf ? clamp(o.k * 5 * lerp(1, 0.08, this.road.cityW(s)), -0.04, 0.04) : this.c.lanes > 1 ? clamp(o.k * 14, -0.05, 0.05) : clamp(o.k * 1.6, -0.055, 0.055);
    let y = o.y - d * b; if (pf ? pf.kind === 'city' && Math.abs(d) > this.road.edge(s) : this.id === 'city' && Math.abs(d) > this.road.half + this.c.shoulder) y += 0.15;
    o.sy = y; o.bank = b; return o;
  }
  tunM(Hh) { if (!this.tuns) this.tuns = new Map(); const tk = Hh.toFixed(1); this.tunMat = this.tuns.get(tk); if (!this.tunMat) this.tuns.set(tk, this.tunMat = patch(new THREE.MeshStandardMaterial({ color: 0xb8b2a4, roughness: 0.75, side: THREE.DoubleSide }), { rd: 1, tun: 1, key: 'tunnel' + tk, uniforms: {}, fHead: 'vec3 gEm=vec3(0.);', frag: 'float h=vRd.z,s=vRd.y; float jt=smoothstep(.02,.0,abs(fract(s/6.)-.5)-.485); diffuseColor.rgb*=.8+.25*ns(vec2(s*.4,h)); diffuseColor.rgb*=1.-.35*(1.-smoothstep(.0,.03,abs(fract(s/6.)))); if(h<2.6) diffuseColor.rgb=mix(vec3(.62,.62,.58),vec3(.5,.52,.5),step(.5,fract(h*1.2)))*(.85+.2*ns(vec2(s*.7,h*3.))); float strip=smoothstep(.16,.10,abs(h-TH))*step(fract(s/6.),.62); gEm=strip*uTunC*9.; { float g=exp(-abs(h-TH)*1.2)*(.5+.5*smoothstep(.62,.0,abs(fract(s/6.)-.31))); diffuseColor.rgb*=.55+g*1.5; }', emis: 'totalEmissiveRadiance+=gEm;', define: `#define TH ${(Hh * 0.86).toFixed(2)}` })); return this.tunMat; }
  wallM() { if (!this.wallMat) this.wallMat = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, metalness: 0.1, side: THREE.DoubleSide, transparent: true }), { rd: 1, key: 'nw', fHead: 'float gA2=1.;', frag: 'float pz=fract(vRd.y/4.); float h=vRd.z; float fr=step(pz,.03)+step(.97,pz)+step(abs(h-2.),.06)+step(4.5,h); if(h<2.){ diffuseColor.rgb=mix(vec3(.17,.27,.25),vec3(.3,.42,.38),step(.5,fract(h*4.))); } else { diffuseColor.rgb=vec3(.42,.52,.54); diffuseColor.a=.34; } if(fr>0.){ diffuseColor.rgb=vec3(.42,.44,.45); diffuseColor.a=1.; }' }); return this.wallMat; }
  stoneM() { if (!this.stoneMat) this.stoneMat = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, map: this.tx.gr.map }), { rd: 1, key: 'stone', frag: 'vec2 q=vRd.yz*vec2(2.6,3.4); q.x+=floor(q.y)*.5+ns(vRd.yz*3.)*.7; vec2 f=fract(q); float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y)); float t=nh(floor(q)); diffuseColor.rgb=mix(vec3(.045,.045,.048),vec3(.13,.125,.12),t)*(.5+diffuseColor.g*2.2)*smoothstep(.0,.16,e+.03); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.83,.88),uSnow*step(.8,normalize(vWn).y));' }); return this.stoneMat; }
  /* 이 길에서 쓸 재질 하나씩을 붙인 아주 작은 조각들 */
  samples() {
    const G = new THREE.Group(), map = this.road.map, id = this.id, hh = (c) => Math.min(5.6 + ((map ? c.half : this.road.half) + c.shoulder + 0.9) * 0.12, 7.6), geo = (x = {}) => { const g = new THREE.PlaneGeometry(0.004, 0.004), n = 4, f = (k, v) => new Float32Array(n * k).fill(v); g.setAttribute('aRd', new THREE.BufferAttribute(f(4, 0), 4)); if (x.c) g.setAttribute('color', new THREE.BufferAttribute(f(3, 0.1), 3)); if (x.i) { g.setAttribute('iRd', new THREE.InstancedBufferAttribute(new Float32Array(4), 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(new Float32Array([1, 1, 1, 0.5]), 4)); } return g; };
    const M = [this.steel, this.conc, this.sign], I = [[this.fol, 1], [this.trunk, 1], [this.prop, 1]], cs = map ? [...new Set(map.p)].map((i) => this.road.prof(map.p.indexOf(i) * CHUNK + 1)) : [this.c]; for (const c of cs) M.push(this.surface(map ? 'real' : c.id, c, c.kind || id)); if (map || (id !== 'pass' && id !== 'forest' && id !== 'desert')) { M.push(this.shop); I.push([this.bMat, 0]); }
    if (map || ['coast', 'highway', 'pass'].includes(id)) for (const h of new Set([...cs.map(hh), ...(map ? [5.3] : [])])) M.push(this.tunM(h)); if (map || id === 'highway' || id === 'express') M.push(this.wallM()); if (id === 'field') M.push(this.stoneM(), this.white); if (map) { const K = this.kit(); M.push(K.f, K.g, K.lt, K.gd, this.pvM(), this.pathM(), this.blueM(), this.retM(), K.wh, K.dk, ...K.cl); }
    const put = (m) => { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; G.add(m); }; for (const m of M) put(new THREE.Mesh(geo(), m)); for (const side of [THREE.FrontSide, THREE.BackSide, THREE.DoubleSide]) { const q = new THREE.Mesh(geo(), M[0].clone()); q.material.side = side; q.material.shadowSide = null; put(q); const i = new THREE.InstancedMesh(geo(), q.material, 1); put(i); } if (map || id === 'city') { const q = geo(); q.setAttribute('aC', new THREE.BufferAttribute(new Float32Array(16), 4)); G.add(new THREE.Points(q, this.sigMat)); } put(new THREE.Mesh(geo({ c: 1 }), this.landMat)); if (map && map.w.length) put(new THREE.Mesh(geo(), this.seaMat)); for (const [m, c] of I) { const q = new THREE.InstancedMesh(geo({ i: 1 }), m, 1); q.setMatrixAt(0, new M4()); if (c) q.setColorAt(0, _c.setRGB(1, 1, 1)); put(q); } return G;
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
    const O = c.o, tun = (s) => (R.zone(s, 'tunnel') ? 1 : 0), cross = city && this.isCross(c.k), real = !!R.map; c.cross = cross;
    let dips = false; const P = []; for (let i = 0; i <= n; i++) { const o = this.surf(s0 + i * DS, 0, {}); o.ct = Math.cos(o.th); o.st = Math.sin(o.th); o.t = tun(s0 + i * DS); o.e = real ? R.edge(s0 + i * DS) : E; o.dip = real ? R.dip(s0 + i * DS) : 0; if (o.dip > 0.02) dips = true; P.push(o); }
    const pt = (i, d, h) => { const o = P[i]; if (o.dip && Math.abs(d) > E + 0.01) h += o.dip; if (o.e !== E) { const a = Math.abs(d); d = a <= E ? d * o.e / E : d + Math.sign(d) * (o.e - E); } return [o.x + o.ct * d - O.x, o.y - d * o.bank + h - O.y, o.z + o.st * d - O.z]; };
    const strip = (g, da, ha, db, hb, N, fl = 0, a = 0, b = n, uv = 0.5) => { // 길을 따라 이어진 띠
      const fa = da.call ? da : null, fb = db.call ? db : null; let pa, pb; for (let i = a; i <= b; i++) { const o = P[i]; if (fa) da = fa(i); if (fb) db = fb(i); const A = pt(i, da, ha.call ? ha(i) : ha), B = pt(i, db, hb.call ? hb(i) : hb), nx = o.ct * N[0], nz = o.st * N[0], ny = N[1], ls = i * DS, w = fl === 'nt' ? 0 : o.t; const z = typeof fl === 'number' ? fl : 0;
        const x = g.v(...A, nx, ny, nz, (da + (ha.call ? ha(i) : ha)) * uv, ls * uv, [da, ls, z || (ha.call ? ha(i) : ha), w]), y = g.v(...B, nx, ny, nz, (db + (hb.call ? hb(i) : hb)) * uv, ls * uv, [db, ls, z || (hb.call ? hb(i) : hb), w]); if (i > a) g.q(pa, pb, x, y); pa = x; pb = y; }
    };
    // 노면
    const g = new Geo(), z = cross ? -0.02 : -0.0001;
    const cols = C.lanes > 1 ? [-E, -H, -H / 2, 0, H / 2, H, E] : [-E, -H, 0, H, E]; for (let i = 0; i < cols.length - 1; i++) strip(g, cols[i], 0, cols[i + 1], 0, [0, 1], z);
    if (city) {
      const seg = cross ? [[0, 19], [29, n]] : [[0, n]];
      for (const [a, b] of seg) for (const sd of [-1, 1]) { const L = (x, y, X, Y, N) => sd > 0 ? strip(g, x, y, X, Y, N, z, a, b) : strip(g, -X, Y, -x, y, [-N[0], N[1]], z, a, b); L(E, 0, E + 0.02, 0.15, [-1, 0.3]); L(E + 0.02, 0.15, E + EDGE_WALK, 0.17, [0, 1]); if (real) L(E + EDGE_WALK, 0.17, E + EDGE_WALK + 0.4, -0.6, [0.7, 0.7]); else L(E + EDGE_WALK, 0.17, E + 90, 0.1, [0, 1]); }
      if (cross) for (const sd of [-1, 1]) { const q = real ? [E, E + 8, E + 22, E + 44] : [E, E + 30, E + 70, E + 170]; for (let k = 0; k < 3; k++) { const b = g.p.length / 3; for (const [ls, i] of [[38, 19], [58, 29]]) for (const d of [q[k], q[k + 1]]) { const p = pt(i, sd * d, 0.0); g.v(...p, 0, 1, 0, d * 0.25, ls * 0.25, [sd * d, ls, 0.02, 0]); } if (sd > 0) g.q(b, b + 1, b + 2, b + 3); else g.q(b + 1, b, b + 3, b + 2); } }
    } else { strip(g, E, 0, E + 1.1, -0.9, [0.6, 0.8], z); strip(g, -E - 1.1, -0.9, -E, 0, [-0.6, 0.8], z); }
    if (dips) { this.under(c, g, P, pt, strip, s0, n, E); yield; } this.add(c, g.make(), this.roadMat); yield;
    // 땅
    if (!city || real) {
      const off = [0, 3, 6, 9, 12, 16, 20, 25, 31, 38, 47, 58, 72, 90, 115, 150, 200, 270, 370, 520]; const xs = [...off.slice(1).map((v) => -v).reverse(), ...off]; const L = new Geo(), st = C.lanes > 1 ? 4 : 2, rows = n / st, th = E + (city ? 9 : 5), W = xs.length, hh = [], sd = [];
      const minCos = Math.cos(1.2);
      for (let j = 0; j <= rows; j++) { const i = i0 + j * st, cx = R.X[i], cz = R.Z[i]; for (let q = 0; q < W; q++) { const x = cx + xs[q] * lerp(1, 1.6, clamp(Math.abs(R.T[i]), 0, 1)), h = R.height(x, cz, i); hh.push([x, h, cz]); } if (j % 6 === 5) yield; }
      const at = (j, q) => hh[clamp(j, 0, rows) * W + clamp(q, 0, W - 1)];
      for (let j = 0; j <= rows; j++) { if (j % 6 === 5) yield; for (let q = 0; q < W; q++) { const p = at(j, q), a = at(j, q - 1), b = at(j, q + 1), e = at(j - 1, q), f = at(j + 1, q); const n1 = new V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n2 = new V(f[0] - e[0], f[1] - e[1], f[2] - e[2]); const N = n1.cross(n2).normalize(); if (N.y < 0) N.negate();
        const dd = xs[q] * Math.max(Math.cos(R.T[i0 + j * st]), 0.35); L.v(p[0] - O.x, p[1] - O.y, p[2] - O.z, N.x, N.y, N.z, (p[0] - O.x) * 0.42, (p[2] - O.z) * 0.42, [dd, j * st * DS, 0, 0], this.landColor(p, N.y, Math.abs(xs[q]) - E, xs[q], c.k)); } } yield;
      for (let j = 0; j < rows; j++) for (let q = 0; q < W - 1; q++) { const a = j * W + q, sA = s0 + j * st * DS, sB = sA + st * DS; const nearQ = Math.abs(xs[q]) < th + 7 && Math.abs(xs[q + 1]) < th + 7; if (nearQ && !R.zones.some((z) => z.under && z.s0 < sB + 12 && z.s1 > sA - 12) && (tun(sA) !== tun(sB) || R.zones.some((z) => z.type === 'tunnel' && ((z.s0 >= sA - 4 && z.s0 <= sB + 2) || (z.s1 >= sA - 2 && z.s1 <= sB + 4))))) continue; if (dips && Math.min(Math.abs(xs[q]), Math.abs(xs[q + 1])) < E + 0.5 && R.dip(sA) + R.dip(sB) > 0.1 && (R.zone(sA, 'tunnel') || R.zone(sB, 'tunnel'))) continue; L.i.push(a, a + 1, a + W, a + 1, a + W + 1, a + W); }
      this.add(c, L.make(), this.landMat); yield;
    }
    this.rails(c, P, pt, strip, s0, n, E, H); yield;
    if (real) { yield* this.real(c, r, P, pt, s0, E, cross); yield* this.plants(c, r, s0, E); } else if (id === 'express') yield* this.skyline(c, r, s0, E); else if (!city) yield* this.plants(c, r, s0, E); else yield* this.town(c, r, P, pt, s0, E, cross);
    this.furniture(c, r, P, pt, s0, E, H, cross);
    // 불빛
    if (c.pts.length) { const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(c.pts.flatMap((p) => p.slice(0, 3)), 3)); pg.setAttribute('aC', new THREE.Float32BufferAttribute(c.pts.flatMap((p) => p.slice(3, 7)), 4)); const p = new THREE.Points(pg, this.pointMat); p.userData.own = true; p.position.copy(O); p.renderOrder = 5; c.g.add(p); c.points = p; }
    if (c.sp && c.sp.length) { const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(c.sp.flat(), 3)); pg.setAttribute('aC', new THREE.Float32BufferAttribute(new Float32Array(c.sp.length * 4), 4)); const p = new THREE.Points(pg, this.sigMat); p.userData.own = true; p.position.copy(O); p.renderOrder = 4; c.g.add(p); c.sigs = p; this.lampsOf(c, this.signal(c.k, U.uTime.value || 0)); }
    if (this.prep && this.live) this.wait1.push({ c, set: this.prep(c.g), n: 0 }); else this.root.add(c.g); c.ready = true;
  }
  landColor(p, ny, e, d = 0, ck = 0) {
    const n = fbm2(p[0] * 0.03, p[2] * 0.03, 3), id = this.id, y = p[1]; let g, rock = [0.30, 0.275, 0.24];
    if (id === 'pass') { g = n > 0 ? [0.30, 0.20, 0.07] : [0.22, 0.19, 0.07]; rock = [0.27, 0.25, 0.23]; } else if (id === 'coast') g = [0.17 + n * 0.08, 0.20 + n * 0.04, 0.065]; else if (id === 'forest') g = n > 0.05 ? [0.13, 0.125, 0.045] : [0.17, 0.125, 0.07]; else if (id === 'track') g = [0.16, 0.20, 0.07];
    else if (id === 'desert') { g = [0.40 + n * 0.10, 0.225 + n * 0.05, 0.115]; const b = y * 0.23 + n * 1.6, t = b - Math.floor(b), k = hash2(Math.floor(b), 3); rock = k < 0.25 ? [0.50, 0.33, 0.21] : k < 0.6 ? [0.40, 0.165, 0.085] : k < 0.85 ? [0.31, 0.115, 0.065] : [0.46, 0.22, 0.12]; rock = rock.map((v) => v * (0.82 + 0.3 * t)); }
    else if (id === 'field') { g = [0.15 + n * 0.06, 0.21 + n * 0.04, 0.06]; const f = fbm2(p[0] * 0.012 + 5, p[2] * 0.012, 2); if (e > 3 && e < 90 && f > -0.12) g = [0.62, 0.47, 0.03]; else if (e < 90 && f < -0.3) g = [0.16, 0.115, 0.075]; rock = [0.10, 0.10, 0.10]; }
    else if (id === 'country') { g = [0.16 + n * 0.06, 0.22 + n * 0.03, 0.07]; if (e < 9) g = [0.30 + n * 0.1, 0.24, 0.17]; }
    else if (id === 'express') g = [0.13, 0.135, 0.13]; else if (id === 'bridge') g = [0.12 + n * 0.05, 0.19, 0.06]; else g = [0.17 + n * 0.07, 0.19 + n * 0.03, 0.07];
    if (e < 1.6) g = g.map((v, i) => lerp([0.27, 0.23, 0.17][i], v, smooth(0, 1.6, e)));
    if (this.road.map) { const k = this.road.side(ck, d), f = fbm2(p[0] * 0.016, p[2] * 0.016, 2); rock = k === 'b' ? [0.17, 0.18, 0.10] : [0.24, 0.21, 0.17]; g = k === 'b' ? (f > 0.12 ? [0.15, 0.17, 0.07] : [0.185 + n * 0.05, 0.18 + n * 0.05, 0.165]) : k === 'a' ? (f > 0.05 ? [0.24, 0.26, 0.08] : f > -0.12 ? [0.17, 0.235, 0.06] : [0.25, 0.185, 0.11]) : k === 'f' ? [0.12, 0.14, 0.05] : [0.15 + n * 0.05, 0.21, 0.065]; }
    if (this.c.snowy) { g = [0.34, 0.33, 0.31]; rock = [0.20, 0.205, 0.22]; }
    const k = 1 - smooth(0.62, 0.8, ny + n * 0.12); g = g.map((v, i) => lerp(v, rock[i] * (0.9 + n * 0.5), k));
    if ((id === 'coast' || this.c.sea) && y < 3.5) g = g.map((v, i) => lerp([0.36, 0.32, 0.25][i], v, smooth(1, 3.5, y)));
    return g.map((v) => Math.max(v, 0.01));
  }
  rails(c, P, pt, strip, s0, n, E, H) {
    const R = this.road, id = this.id, g = new Geo(), k = new Geo(), posts = [];
    const cityAt = (k) => R.map && R.prof(k * CHUNK + 1).kind === 'city', ra = cityAt(c.k - 1) ? 9 : 0, rb = cityAt(c.k + 1) ? n - 9 : n, ends = [];
    const need = (i, sd) => { const s = s0 + i * DS, o = P[i]; if (R.zone(s, 'tunnel') || o.dip > 0.15 || (R.map && R.tollW(s) > 0) || (id !== 'city' && (i < ra || i > rb))) return false; if (R.zone(s, 'bridge')) return id === 'city' ? false : 'b'; if (this.c.rails) return 'b'; if (id === 'coast') return sd > 0; if (id === 'highway' || id === 'ramp') return true; if (id === 'pass') { const d = E + 14, x = o.x + o.ct * d * sd, z = o.z + o.st * d * sd; return R.height(x, z, R.index(z)) < o.y - 2.5; } return false; };
    if ((id === 'city' && !P.some((q) => q.dip > 0.1)) || id === 'forest' || id === 'track') return; if (id === 'field') this.stone(c, pt, strip, n, E);
    for (const sd of [-1, 1]) {
      let a = -1, kind = null; const flush = (b) => {
        if (a < 0 || b <= a) return; const d = sd * (E - 0.18);
        if (kind === 'b') { const hb = id === 'bridge' ? 0.42 : 0.75; for (const [d0, h0, d1, h1, nn] of [[0, 0, 0.06, hb, [-1, 0.2]], [0.06, hb, 0.36, hb, [0, 1]], [0.36, hb, 0.36, -1.3, [1, 0]]]) strip(k, d + sd * d0, h0, d + sd * d1, h1, [nn[0] * sd, nn[1]], 0, a, b); for (const h of id === 'bridge' ? [0.62, 0.84, 1.06] : [0.95, 1.2]) { strip(g, d + sd * 0.2, h, d + sd * 0.2, h + 0.07, [-sd, 0], 0, a, b); } }
        else { const pr = [[0.1, 0.82], [0, 0.76], [0, 0.68], [0.08, 0.62], [0, 0.56], [0, 0.48], [0.1, 0.42]]; for (let q = 0; q < 6; q++) strip(g, d + sd * pr[q][0], pr[q][1], d + sd * pr[q + 1][0], pr[q + 1][1], [-sd * 0.9, (q % 3 === 0 ? 0.5 : q % 3 === 2 ? -0.4 : 0)], 0, a, b); for (let i = a; i <= b; i += 2) { const p = pt(i, d + sd * 0.17, -0.3); posts.push({ x: p[0] + c.o.x, y: p[1] + c.o.y, z: p[2] + c.o.z, sc: [0.13, 1.1, 0.13], c: [0.55, 0.57, 0.58], d, ls: i * DS }); } }
        a = -1;
      };
      for (let i = 0; i <= n; i++) { const t = need(i, sd); if (t !== (a < 0 ? false : kind)) { flush(i); if (t) { a = i; kind = t; } } } flush(n);
    }
    if (id === 'highway' || this.c.rails) { // 중앙 분리대와 방음벽
      const mb = this.c.bike ? this.c.median / 2 - 0.42 : 0, mf = (i) => Math.max(0, R.med(s0 + i * DS) / 2 - 0.42); for (const sd of [-1, 1]) for (const [a, b, d, e, nn] of [[0.32, 0, 0.12, 0.35, [1, 0.5]], [0.12, 0.35, 0.08, 1.05, [1, 0.1]], [0.08, 1.05, 0, 1.05, [0, 1]]]) { if (mb) for (const f of [-1, 1]) strip(k, (i) => sd * a + f * mf(i), b * 0.72, (i) => sd * d + f * mf(i), e * 0.72, [nn[0] * sd, nn[1]], 0, ra, rb); else strip(k, sd * a, b, sd * d, e, [nn[0] * sd, nn[1]], 0, ra, rb); }
      for (const [i, q] of [[ra, 1], [rb, -1]]) if (i !== 0 && i !== n) for (const d of [...(mb ? [mf(i), -mf(i)] : [0]), E - 0.02, -E + 0.02]) for (let j = 0; j < 3; j++) { const p = pt(i, d, 0.5 - j * 0.04), t = -q * (0.5 + j * 0.86); ends.push({ x: p[0] + c.o.x + Math.sin(P[i].th) * t, y: p[1] + c.o.y, z: p[2] + c.o.z - Math.cos(P[i].th) * t, sc: [0.72 - j * 0.1, 0.96 - j * 0.08, 0.8], ry: -P[i].th, c: j % 2 ? [0.04, 0.04, 0.045] : [0.82, 0.55, 0.04], d, ls: i * DS }); } this.inst(c, this.g.box, this.prop, ends, { cast: true });
      const w = noise2(c.k * 0.21, 8.8); if ((R.map ? R.side(c.k, 1) === 'b' && !R.clear(c.k) : w > 0.12) && id !== 'bridge' && !P.some((q) => q.dip > 0.1) && !R.zone(s0, 'tunnel') && !R.zone(s0 + CHUNK, 'tunnel') && !R.zone(s0 + 48, 'tunnel') && !R.zone(s0 + 48, 'bridge')) { const g2 = new Geo(); for (const [h0, h1] of [[0, 2.0], [2.0, 4.6]]) strip(g2, E + 0.35, h0, E + 0.35, h1, [-1, 0], 0, ra, rb); this.wallM(); this.add(c, g2.make(), this.wallMat, { cast: true }); }
    }
    if (!g.empty) this.add(c, g.make(), this.steel, { cast: true }); if (!k.empty) this.add(c, k.make(), this.conc, { cast: true });
    this.inst(c, this.g.box, this.prop, posts, { cast: true });
    // 터널
    for (const z of R.zones) {
      if (z.type !== 'tunnel' || z.s1 < s0 || z.s0 > s0 + CHUNK) continue; const a = Math.max(0, Math.ceil((z.s0 - s0) / DS)), b = Math.min(n, Math.floor((z.s1 - s0) / DS)), W = z.under ? E - 0.06 : E + 0.9, Hh = z.under ? 5.3 : Math.min(5.6 + W * 0.12, 7.6), A = 16;
      if (b > a) { const g = new Geo(); for (let q = 0; q < A; q++) { const f = z.under ? (t) => { const u = t / A * 4; return u <= 1 ? [W, lerp(-0.9, Hh, u)] : u >= 3 ? [-W, lerp(Hh, -0.9, u - 3)] : [lerp(W, -W, (u - 1) / 2), Hh]; } : (t) => { const an = Math.PI * (t / A); return [Math.cos(an) * W, t === 0 || t === A ? -0.9 : Math.pow(Math.sin(an), 0.62) * Hh - 0.05]; }; const [d0, h0] = f(q), [d1, h1] = f(q + 1), m = Math.hypot(d1 - d0, h1 - h0); let pa, pb; for (let i = a; i <= b; i += 1) { const dq = P[i].dip || 0, dx = (d, h) => pt(i, d, h - (Math.abs(d) > E + 0.01 ? dq : 0)), p = dx(d0, h0 + d0 * P[i].bank), e = dx(d1, h1 + d1 * P[i].bank), nx = (h1 - h0) / m, ny = -(d1 - d0) / m, sg = -1; const u = [P[i].ct * nx * sg, -ny * sg * -1, P[i].st * nx * sg]; const x = g.v(...p, u[0], u[1], u[2], q / A, i * DS / 6, [d0, i * DS, h0, 1]), y = g.v(...e, u[0], u[1], u[2], (q + 1) / A, i * DS / 6, [d1, i * DS, h1, 1]); if (i > a) g.q(pa, pb, x, y); pa = x; pb = y; } }
        this.tunM(Hh); this.tunMat.userData.th = Hh; this.add(c, g.make(), this.tunMat, { recv: false }); }
      for (const [zs, dir] of [[z.s0, -1], [z.s1, 1]]) if (!z.under && zs >= s0 && zs < s0 + CHUNK) { // 입구
        const o = this.surf(zs, 0, {}), sh = new THREE.Shape(), X = W + 9, Y = Hh + 6.5; sh.moveTo(-X, -4); sh.lineTo(X, -4); sh.lineTo(X, Y - 2.5); sh.lineTo(X - 4, Y); sh.lineTo(-X + 4, Y); sh.lineTo(-X, Y - 2.5); sh.closePath(); const h = new THREE.Path(); for (let q = 0; q <= 24; q++) { const an = Math.PI * q / 24; h.lineTo(Math.cos(an) * W, Math.pow(Math.sin(an), 0.62) * Hh); } h.lineTo(-W, -3); h.lineTo(W, -3); sh.holes.push(h);
        const eg = new THREE.ExtrudeGeometry(sh, { depth: 1.1, bevelEnabled: false, curveSegments: 8 }), N = eg.attributes.position.count, rd = new Float32Array(N * 4); for (let q = 0; q < N; q++) rd.set([eg.attributes.position.getX(q), zs - s0, eg.attributes.position.getY(q), 0], q * 4); eg.setAttribute('aRd', new THREE.BufferAttribute(rd, 4)); const uv = eg.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setXY(q, uv.getX(q) * 0.2, uv.getY(q) * 0.2);
        const m = new THREE.Mesh(eg, this.conc); m.userData.own = true; m.castShadow = m.receiveShadow = true; m.position.set(o.x + (dir < 0 ? 0 : 0), o.y, o.z); m.rotation.y = -o.th; m.position.x -= Math.sin(o.th) * (dir < 0 ? 0 : -1.1) * -1 * 0; c.g.add(m); }
    }
    // 다리 기둥
    const pil = []; for (let i = 0; i < n; i += 16) { const s = s0 + i * DS, bz = this.c.rails ? 1 : R.zoneW(s, 'bridge', 20); if (bz > 0.4) for (const sd of id === 'highway' || this.c.rails ? [-1, 1] : [0]) { const p = pt(i, sd * H * 0.55, -46); pil.push({ x: p[0] + c.o.x, y: p[1] + c.o.y, z: p[2] + c.o.z, sc: [id === 'highway' || this.c.rails ? 3.4 : 3, 45, 2], ry: -P[i].th, c: [0.5, 0.49, 0.47] }); } } this.inst(c, this.g.box, this.prop, pil, { cast: true });
  }
  *plants(c, r, s0, E) {
    const R = this.road, id = this.id, L = { broad: [], broad2: [], pine: [], con: [], farB: [], farC: [], grass: [], reed: [], bush: [], bare: [] }, tr = []; const o = {};
    const put = (kind, s, d, sc, col) => { if (c.lots && c.lots.some((q) => Math.abs(s - s0 - q[0]) < q[2] / 2 + 2 && Math.abs(d - q[1]) < q[3] / 2 + 2)) return null; R.pos(s, d, o); const gi = R.index(o.z), y = R.height(o.x, o.z, gi); // 다른 굽이의 길 위에는 심지 않는다
      let m = 1e9; for (let j = Math.max(0, gi - 40); j < gi + 40; j += 2) { const a = o.x - R.X[j], b = o.z - R.Z[j]; m = Math.min(m, a * a + b * b); } if (Math.sqrt(m) < E + (kind === 'grass' ? 0.15 : kind === 'bush' || kind === 'reed' ? 0.9 : 2.0)) return null; if ((id === 'coast' || this.c.sea) && y < 2.5) return null; if (R.zone(s, 'tunnel') && Math.abs(d) < E + 14) return null; if (R.zoneW(s, 'bridge', 10) > 0.3 && Math.abs(d) < E + 4) return null;
      const e = { x: o.x, y: y - 0.08, z: o.z, s: sc, ry: r() * TAU, c: col, d, ls: s - s0 }; L[kind].push(e); return e; };
    const G = { coast: { n: 150, near: 12, k: ['pine', 'broad', 'pine'], far: ['farB', 'farC'] }, pass: { n: 400, near: 26, k: ['broad', 'broad2', 'con'], far: ['farB', 'farB', 'farC'] }, highway: { n: 150, near: 5, k: ['broad', 'pine'], far: ['farB', 'farC', 'farB'] }, forest: { n: 190, near: 62, k: ['con', 'broad2', 'con', 'broad'], far: ['farC', 'farB'] }, track: { n: 14, near: 0, k: ['broad'], far: ['farB', 'farC'] }, desert: { n: 0, near: 0, k: ['broad'], far: ['farB'] }, bridge: { n: 60, near: 0, k: ['broad'], far: ['farB', 'farC'] }, country: { n: 170, near: 0, k: ['broad'], far: ['farB', 'farB', 'farC'] }, field: { n: 40, near: 3, k: ['pine'], far: ['farB'] } }[id] || { n: 0, near: 0, k: ['broad', 'pine', 'broad2'], far: ['farB', 'farC', 'farB'] }, sn = this.c.snowy, map = R.map; let sgn = () => r.sign(), bare = 1;
    if (map) { const v = { f: 1.5, p: 0.7, a: 0.2, b: 0.12, w: 0 }, a = v[R.side(c.k, -1)], b = R.clear(c.k) ? 0 : v[R.side(c.k, 1)], cty = id === 'city'; Object.assign(G, { k: ['broad', 'pine', 'broad2'], far: ['farB', 'farB', 'farB', 'farB', 'farB', 'farB', 'farC'], n: Math.round((this.lite ? 120 : 165) * (a + b)), near: Math.round((cty ? 9 : 14) * (a + b)) }); bare = a + b; sgn = () => (r() * (a + b) < a ? -1 : 1); }
    if (sn) Object.assign(G, { k: ['con'], far: ['farC'], n: 330, near: 34 });
    const tint = () => { const t = r(); if (id === 'country' && t < 0.35) { const g = 0.85 + r() * 0.3; return [2.3 * g, 1.15 * g, 1.6 * g]; } if (id === 'pass') return t < 0.3 ? [1.5, 0.62, 0.22] : t < 0.52 ? [1.55, 1.0, 0.25] : t < 0.7 ? [1.3, 0.42, 0.2] : t < 0.85 ? [1.05, 0.85, 0.35] : [0.8, 0.85, 0.5]; const g = 0.72 + r() * 0.4; return id === 'forest' ? [g * 0.75, g * 0.92, g * 0.6] : [g * 0.88, g, g * 0.68]; };
    const cn = (k) => { const g = 0.7 + r() * 0.35; return k === 'pine' ? [g * 0.85, g, g * 0.7] : [g * 0.72, g * 0.92, g * 0.72]; };
    for (let i = 0; i < G.near; i++) { const k = r.pick(G.k), sd = sgn(), s = s0 + r() * CHUNK, d = sd * (E + (id === 'forest' ? 2 : map && id === 'city' ? 6.5 : 3.2) + Math.pow(r(), 1.4) * (id === 'highway' ? 30 : 22)); const e = put(k, s, d, 0.8 + r() * 0.6, k === 'pine' || k === 'con' ? cn(k) : tint()); if (e) tr.push({ ...e, sc: [e.s * (k === 'pine' ? 1 : 1), e.s * (k === 'pine' ? 1.25 : k === 'con' ? 1.5 : 1), e.s], s: undefined, c: k === 'pine' ? [1.35, 0.85, 0.6] : [0.9, 0.9, 0.9] }); if (i % 16 === 15) yield; }
    for (let i = 0; i < G.n; i++) { const k = r.pick(G.far), sd = sgn(), q = r(), e = map ? (id === 'city' ? 22 : 11) + Math.pow(q, 1.5) * (R.side(c.k, sd) === 'f' ? 130 : 210) : 22 + q * q * (id === 'track' ? 340 : 190); if (id === 'track' && e < 150) continue; put(k, s0 + r() * CHUNK, sd * (E + e), 0.85 + r() * 0.7, (k === 'farC' ? cn(k) : tint()).map((v) => v * 0.7)); if (i % 20 === 19) yield; }
    if (id === 'desert' || id === 'field' || id === 'country') yield* this.special(c, r, s0, E, put, tr, L);
    if (id !== 'track' && id !== 'bridge' && !sn && !(map && id === 'city')) { const dry = id === 'pass' ? [1.35, 1.0, 0.5] : id === 'coast' ? [0.95, 1.0, 0.5] : id === 'desert' ? [1.5, 1.05, 0.5] : [0.75, 0.95, 0.42]; const N = id === 'highway' ? 90 : id === 'desert' ? 70 : 210; for (let i = 0; i < N; i++) { const g = 0.7 + r() * 0.5; put('grass', s0 + r() * CHUNK, r.sign() * (E + 0.3 + Math.pow(r(), 1.7) * 9), 0.7 + r() * 1.0, dry.map((v) => v * g)); if (i % 30 === 29) yield; }
      for (let i = 0; i < 26; i++) put(id === 'desert' ? 'bush' : id === 'pass' || id === 'coast' ? (r() < 0.55 ? 'reed' : 'bush') : 'bush', s0 + r() * CHUNK, r.sign() * (E + 1 + r() * 8), 0.6 + r() * 0.7, id === 'desert' ? [1.0, 0.85, 0.5] : id === 'pass' && r() < 0.5 ? [1.3, 0.8, 0.35] : [0.8, 0.95, 0.55]); }
    for (const k in L) this.inst(c, this.g[k], this.fol, L[k], { cast: k !== 'grass' && !k.startsWith('far'), recv: true }); this.inst(c, this.g.trunk, this.trunk, tr, { cast: true }); yield;
    if (id === 'highway' && !map && hash2(c.k, 5) > 0.55 && !R.zone(s0 + 48, 'tunnel') && !R.zone(s0, 'tunnel') && !R.zone(s0 + 95, 'tunnel')) { const B = [], sd = r.sign(), m = r.int(3, 6), h = r.range(40, 74); for (let i = 0; i < m; i++) { const s = s0 + r() * CHUNK, d = sd * (E + 60 + r() * 120); R.pos(s, d, o); const y = R.height(o.x, o.z, R.index(o.z)); const H2 = h * (0.9 + r() * 0.2); B.push({ x: o.x, y: y - 3, z: o.z, ry: r.pick([0.3, 0.35, 1.8]) , sc: [34, H2, 12], b: [34, H2, 12, 2 + r()] }); } this.inst(c, this.g.box, this.bMat, B, { b: 1 }); }
  }
  /* 사막의 선인장과 바위, 유채밭과 바람개비, 벚나무 줄 */
  *special(c, r, s0, E, put, tr, L) {
    const R = this.road, id = this.id, o = {}, g = this.g, at = (s, d) => { R.pos(s, d, o); return { x: o.x, y: R.height(o.x, o.z, R.index(o.z)), z: o.z, d, ls: s - s0 }; };
    if (id === 'desert') {
      const ca = [], rk = []; for (let i = 0; i < 15; i++) { const e = at(s0 + r() * CHUNK, r.sign() * (E + 4 + Math.pow(r(), 1.5) * 60)), k = 0.75 + r() * 0.75, t = 0.85 + r() * 0.3; if (e.y - R.at(e.ls + s0, o).y > 9) continue; ca.push({ ...e, y: e.y - 0.1, ry: r() * TAU, sc: [k, k * (0.8 + r() * 0.5), k], c: [0.17 * t, 0.235 * t, 0.10 * t], h: 2 }); }
      for (let i = 0; i < 26; i++) { const e = at(s0 + r() * CHUNK, r.sign() * (E + 1.6 + Math.pow(r(), 1.8) * 46)), k = 0.25 + Math.pow(r(), 3) * 2.6, t = 0.8 + r() * 0.4; rk.push({ ...e, y: e.y - k * 0.25, ry: r() * TAU, rx: r() * 0.6, sc: [k * (0.8 + r() * 0.7), k * (0.6 + r() * 0.5), k], c: [0.40 * t, 0.19 * t, 0.10 * t] }); }
      this.inst(c, g.cactus, this.prop, ca, { cast: true }); this.inst(c, g.rock, this.prop, rk, { cast: true }); yield;
    } else if (id === 'country') { // 벚나무가 양쪽에 줄지어 선다
      const n = 12; for (const sd of [-1, 1]) for (let i = 0; i < n; i++) { const t = 0.86 + r() * 0.28, e = put('broad', s0 + (i + 0.5 + (r() - 0.5) * 0.3) * CHUNK / n, sd * (E + 2.5 + r() * 0.9), 0.86 + r() * 0.26, [2.35 * t, 1.12 * t, 1.62 * t]); if (e) tr.push({ ...e, sc: [e.s * 1.1, e.s * 0.86, e.s * 1.1], s: undefined, c: [0.55, 0.45, 0.45] }); if (i % 4 === 3) yield; }
      for (let i = 0; i < 26; i++) { const t = 0.8 + r() * 0.3; put('bush', s0 + r() * CHUNK, r.sign() * (E + 6 + r() * 26), 0.7 + r() * 0.8, r() < 0.4 ? [2.2 * t, 1.75 * t, 0.3 * t] : [0.75 * t, 0.95 * t, 0.5 * t]); }
    } else { // 유채
      const f = (x, z) => fbm2(x * 0.012 + 5, z * 0.012, 2); let k = 0; for (let i = 0; i < 1500 && k < 620; i++) { const q = r(), d = r.sign() * (E + 1.5 + q * q * 44), s = s0 + r() * CHUNK; R.pos(s, d, o); if (f(o.x, o.z) < -0.1) continue; const t = 0.82 + r() * 0.36; if (put('grass', s, d, 1.35 + r() * 0.7, [3.3 * t, 2.55 * t, 0.22 * t])) k++; if (i % 60 === 59) yield; }
      if (c.k % 3 === 1) { const d = -(E + 70 + r() * 120), e = at(s0 + 48, d), h = 62 + r() * 14; this.inst(c, g.tower, this.prop, [{ ...e, y: e.y - 1, sc: [1, h, 1], c: [0.86, 0.87, 0.88] }]); const G = new THREE.Group(); G.position.set(e.x, e.y - 1 + h, e.z); G.rotation.y = 0.5 + r() * 0.5; const nac = new THREE.Mesh(g.nacelle, this.white), bl = new THREE.Mesh(g.blades, this.white); bl.position.z = 3.4; bl.rotation.z = r() * TAU; G.add(nac, bl); c.g.add(G); (c.spin = c.spin || []).push(bl); this.spin.push(bl); }
    }
  }
  /* 유채밭의 낮은 돌담 */
  stone(c, pt, strip, n, E) {
    this.stoneM();
    const g = new Geo(); for (const sd of [-1, 1]) { const d = sd * (E + 0.75); strip(g, d, -0.7, d + sd * 0.04, 0.62, [-sd, 0.1]); strip(g, d + sd * 0.04, 0.62, d + sd * 0.42, 0.62, [0, 1]); strip(g, d + sd * 0.42, 0.62, d + sd * 0.46, -0.9, [sd, 0.1]); } this.add(c, g.make(), this.stoneMat, { cast: true });
  }
  /* 실제 길 둘레: 지도에 있는 건물을 제자리에 세운다 */
  *real(c, r, P, pt, s0, E, cross) {
    const R = this.road, id = this.id, O = c.o, B = [], roof = [], sg = new Geo(), o = {}, V7 = R.B, city = id === 'city'; c.lots = [];
    const ban = (i) => { const a = (i % 4) / 4, b = 1 - (Math.floor(i / 4) + 1) / 16; return [a + 0.002, b + 0.001, a + 0.248, b + 0.0615]; };
    const list = []; for (let q = R.bi[c.k] * 7, e = R.bi[c.k + 1] * 7; q < e; q += 7) list.push([V7[q] / 4, V7[q + 1] / 4, V7[q + 2] / 4, V7[q + 3] / 4, V7[q + 4] / 4, V7[q + 5] / 1000, V7[q + 6]]);
    if (city) for (const sd of [-1, 1]) if (R.side(c.k, sd) === 'b' && !(sd > 0 && R.clear(c.k))) for (let s = r() * 4; s < CHUNK - 8;) { // 지도에 건물이 비어 있는 상가 거리는 낮은 건물로 채운다
      const w = r.range(9, 17), dep = r.range(9, 14), m = s + w / 2, d = sd * (E + EDGE_WALK + 1 + dep / 2 + r() * 1.5); s += w + r.range(0.6, 3.5); if (list.some((q) => Math.sign(q[1]) === sd && Math.abs(q[0] - m) < (q[2] + w) / 2 + 0.8 && Math.abs(q[1]) - q[3] / 2 < E + 34)) continue; list.push([m, d, w, dep, r.pick([6.6, 7, 10.1, 10.6, 13.7, 17.2]), 0, 0]); }
    const gq = !cross && city && R.map.e ? R.map.e.gs.find((q) => Math.floor(q[0] / CHUNK) === c.k) : null, gas = gq && R.side(c.k, gq[1]) !== 'w' ? gq[1] : 0; if (gas) c.lots.push([48, gas * (E + 17), 32, 26]); const sub = R.map.e ? R.map.e.st.find((q) => Math.floor(q[0] / CHUNK) === c.k) : null;
    list.no = 1; let n = 0; for (const [ls, d, w, dep, h, rot, kd] of list) { const apt = kd % 10 === 1 || kd === 5, no = kd % 10 === 1 ? (kd - 1) / 10 : 0, kind = apt ? 1 : kd;
      const sd = Math.sign(d); if (sd > 0 && R.clear(c.k) && d - dep / 2 < E + 48) continue; if (cross && Math.abs(ls - 48) < 9 + w / 2 && Math.abs(d) < E + 44) continue; if (gas === sd && Math.abs(ls - 48) < 17 + w / 2 && Math.abs(d) - dep / 2 < E + 32) continue; if (R.zone(s0 + ls, 'tunnel') && !R.zone(s0 + ls, 'tunnel').under && Math.abs(d) - dep / 2 < E + 9) continue;
      R.pos(s0 + ls, d, o); const y = R.height(o.x, o.z, R.index(o.z)), a = -(o.th + rot), seed = apt ? 2 + (no && list.no ? hash2(Math.floor(no / 100) * 7 + 3, 5) : r()) * 0.9 : 0.02 + r() * 0.96; c.lots.push([ls, d, w, dep]);
      if (kind === 3) { roof.push({ x: o.x, y: y - 0.5, z: o.z, ry: a, sc: [dep, 3.6, w], c: [0.72, 0.76, 0.78] }); continue; }
      B.push({ x: o.x, y: y - 1.6, z: o.z, ry: a, sc: [dep, h + 1.6, w], b: [dep, h + 1.6, w, seed], h: kd === 5 ? -1 : no }); if (h > 9 && kd !== 5 && r() < 0.75) roof.push({ x: o.x, y: y + h, z: o.z, ry: a, sc: [dep * (kind === 1 ? 0.7 : 0.35), kind === 1 ? 3 : 2.5, kind === 1 ? Math.min(6, w * 0.3) : w * 0.35], c: [0.46, 0.46, 0.45] }); if (kind !== 1 && h < 20 && r() < 0.35) roof.push({ x: o.x + 1.5, y: y + h, z: o.z + 1, cyl: 1, sc: [1.9, 2, 1.9], c: r() < 0.5 ? [0.12, 0.3, 0.6] : [0.8, 0.62, 0.1] });
      const gap = Math.abs(d) - dep / 2 - E; if (city && gap < 17 && kind === 0 && h > 5 && Math.abs(rot) < 0.4) { // 길 쪽 간판
        const poi = R.shops(s0 + ls - w / 2 - 10, s0 + ls + w / 2 + 10, sd), kind2 = () => { let k = 0; for (let t = 0; t < 4; t++) { k = poi.length && r() < 0.8 ? poi[r.int(0, poi.length - 1)] : r.int(0, 29); if (k === 9) k = [9, 30, 31, 7][r.int(0, 3)]; if (k !== c.lastS) break; } return (c.lastS = k); }, nS = Math.max(1, Math.round(w / 6.5)), fa = a + (sd > 0 ? -Math.PI / 2 : Math.PI / 2), ux = Math.cos(fa), uz = -Math.sin(fa), nx = Math.sin(fa), nz = Math.cos(fa), fx = o.x + nx * (dep / 2 + 0.14) - O.x, fz = o.z + nz * (dep / 2 + 0.14) - O.z; const quad = (al, hh, W2, H2, uv, lit) => { const b = sg.p.length / 3; for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) sg.v(fx + ux * (al + i * W2 / 2), y + hh + j * H2 / 2 - O.y, fz + uz * (al + i * W2 / 2), nx, 0, nz, i < 0 ? uv[0] : uv[2], j < 0 ? uv[1] : uv[3], [d, ls, hh, lit]); sg.q(b, b + 1, b + 2, b + 3); };
        for (let i = 0; i < nS; i++) if (r() < 0.85) { const W2 = w / nS - 0.5; quad((i + 0.5) * w / nS - w / 2, 3.5, W2, Math.min(W2 / 4, 1.2), ban(kind2()), r() < 0.85 ? 1 : 0.1); } if (h > 12 && r() < 0.6) quad(0, h - 1.7, Math.min(w * 0.7, 9), Math.min(w * 0.7, 9) / 4, ban(kind2()), 1); }
      if (++n % 5 === 0) yield;
    }
    this.inst(c, this.g.box, this.bMat, B, { b: 1, cast: true }); this.inst(c, this.g.box, this.prop, roof.filter((q) => !q.cyl)); this.inst(c, this.g.cyl, this.prop, roof.filter((q) => q.cyl)); if (!sg.empty) this.add(c, sg.make(), this.shop); yield;
    if (city) { const tr = [], tk = []; for (const sd of [-1, 1]) for (let i = 0; i < 7; i++) { const ls = i * 13.6 + 6; if ((sd > 0 && R.clear(c.k)) || (cross && ls > 24 && ls < 72) || (gas === sd && ls > 28 && ls < 68) || (sub && sub[1] === sd && ls < 24) || R.zone(s0 + ls, 'tunnel') || R.zone(s0 + ls, 'bridge')) continue; const p = pt(Math.round(ls / DS), sd * (E + 1.1), 0.1), g = 0.8 + r() * 0.35, s = 0.6 + r() * 0.16, e = { x: p[0] + O.x, y: p[1] + O.y, z: p[2] + O.z, s, ry: r() * TAU, c: r() < 0.16 ? [1.12 * g, 0.92 * g, 0.26 * g] : [0.50 * g, 0.62 * g, 0.34 * g], d: sd * (E + 1), ls, h: 4 }; tr.push(e); tk.push({ ...e, s: undefined, sc: [s, s, s], h: 1.5, c: [0.9, 0.9, 0.9] }); } this.inst(c, this.g.broad2, this.fol, tr, { cast: true }); this.inst(c, this.g.trunk, this.trunk, tk, { cast: true }); }
    yield; this.places(c, r, P, pt, strip2(this, P, pt), s0, E); yield; yield* this.korea(c, r, P, pt, strip2(this, P, pt), s0, E); if (R.wet.has(c.k)) { const p = P[24], g = new THREE.PlaneGeometry(1300, CHUNK + 60); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, this.seaMat); m.userData.own = true; m.position.set(p.x, p.y - 9.2, p.z); m.rotation.y = -p.th; c.g.add(m); }
    if (c.k === R.map.p.length - 2 && R.map.goal) this.goal(c, P, E, R.map.goal);
  }
  /* 도착하는 곳: 교회나 드라이브스루 식당을 본뜬 단순한 건물 */
  goal(c, P, E, kind) {
    const o = P[34], d = E + 19, G = new THREE.Group(), M = (col, x = {}) => patch(new THREE.MeshStandardMaterial({ color: col, roughness: 0.7, ...x }), { key: 'goal' }), box = (w, h, dp, x, y, z, m) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, dp), m); q.position.set(x, y + h / 2, z); q.castShadow = q.receiveShadow = true; q.userData.own = true; G.add(q); return q; };
    G.position.set(o.x + o.ct * d, o.y - 0.1, o.z + o.st * d); G.rotation.y = -o.th - Math.PI / 2; const wh = M('#ece8df'), dk = M('#23282c', { roughness: 0.15 });
    if (kind === 'church') { box(22, 9, 16, 0, 0, -2, wh); const s = new THREE.Shape(); s.moveTo(-11.6, 0); s.lineTo(0, 6.4); s.lineTo(11.6, 0); s.closePath(); const rf = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 17, bevelEnabled: false }), M('#7b8790')); rf.position.set(0, 9, -10.5); rf.castShadow = true; rf.userData.own = true; G.add(rf); box(5, 19, 5, -8.5, 0, 7, wh); const cr = M('#fff6df', { emissive: '#ffdca0', emissiveIntensity: 1.6 }); box(0.4, 4, 0.4, -8.5, 19, 7, cr); box(2.4, 0.4, 0.4, -8.5, 21.4, 7, cr); const gl = M('#3a3f42', { roughness: 0.2, emissive: '#ffca85', emissiveIntensity: 0.42 }); for (let i = 0; i < 4; i++) box(1.5, 5, 0.2, -2 + i * 3.2, 1.6, 6.05, gl); box(4, 3.4, 0.3, 2.8, 0, 6.1, dk); }
    else { box(20, 4.6, 12, 0, 0, 0, M('#d9d2c4')); box(20.6, 1.1, 12.6, 0, 4.4, 0, M('#b8482a')); box(13, 2.6, 0.2, -2, 0.9, 6.05, dk); box(0.5, 10, 0.5, 13, 0, 6, M('#4a4f52')); const [cv, x] = T.canvas(256, 256); x.fillStyle = '#b8482a'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `900 130px ${T.FONT}`; x.fillText('DT', 128, 112); x.font = `700 44px ${T.FONT}`; x.fillText('드라이브스루', 128, 206); const m = M('#fff', { map: T.ctex(cv), emissive: '#fff', emissiveIntensity: 0.35, emissiveMap: T.ctex(cv) }), q = new THREE.Mesh(new THREE.BoxGeometry(4, 4, 0.4), m); q.position.set(13, 11.4, 6); q.userData.own = true; G.add(q); }
    c.g.add(G);
  }
  /* 역 들어가는 곳, 주유소, 안내판이 함께 쓰는 재질. 달리는 도중에 새로 만들지 않는다 */
  kit() {
    if (this.kitM) return this.kitM; const M = (color, x = {}) => patch(new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...x }), { key: 'kit' }), cv = T.canvas(4, 4)[0];
    return (this.kitM = { f: M('#8f979c', { roughness: 0.35, metalness: 0.7 }), g: M('#9fb6bd', { roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.42 }), d: M('#17191b', { roughness: 0.9 }), wh: M('#e9e9e6'), cl: ['#c23a22', '#1f5fae', '#d08a14'].map((q) => M(q)), dk: M('#22272a', { roughness: 0.2 }), fl: M('#8d8c88', { roughness: 0.95 }), lt: M('#fff', { emissive: '#fff', emissiveIntensity: 0.9 }), gd: this.guideM(T.ctex(cv)) });
  }
  guideM(map) { return patch(new THREE.MeshStandardMaterial({ map, roughness: 0.5, side: THREE.DoubleSide }), { retro: 1, key: 'guide', out: 'if(!gl_FrontFacing) outgoingLight=vec3(.18)*(.2+outgoingLight.g*.5);' }); }
  /* 실제 길 이름과 갈 곳을 적은 안내판. 지도 자료에 있는 이름만 쓴다 */
  board(c, pt, P, i, d, h, w, W2, H2, draw, mast = 0) {
    const [cv, x] = T.canvas(W2, H2); x.textBaseline = 'middle'; x.lineJoin = x.lineCap = 'round'; draw(x, W2, H2); const g = new THREE.PlaneGeometry(w, w * H2 / W2), m = new THREE.Mesh(g, this.guideM(T.ctex(cv, { aniso: 8 }))), p = pt(i, d, h); m.userData.own = true; m.userData.mat = true; m.castShadow = true; m.position.set(p[0] + c.o.x - Math.sin(P[i].th) * 0.2, p[1] + c.o.y, p[2] + c.o.z + Math.cos(P[i].th) * 0.2); m.rotation.y = -P[i].th; c.g.add(m);
  }
  guide(c, pt, P, s0, E, W, pole, box) {
    const R = this.road, M = R.map, X = M.e || { st: [], rv: [], jn: [], hw: [], mn: [], gs: [] }, hi = this.id === 'highway' || this.id === 'ramp', idx = (s) => clamp(Math.round((s - s0) / DS), 1, 46), at = (s) => s >= s0 && s < s0 + CHUNK && !R.zone(s, 'tunnel') && !R.clear(c.k) && R.dip(s) < 0.15 && !(X.tg || []).some((q) => q > s - 30 && q - s < 330), BL = '#17519b', GR = '#0b6b41', used = [];
    const mast = (i, top, len = Math.min(E * 0.62, 7.5), side = 1) => { pole(i, side * (E + 0.7), top, 0.28); for (const h of [top - 0.15, top - 1.3]) box.push({ ...W(pt(i, side * (E + 0.7 - len / 2), h)), sc: [len, 0.16, 0.16], ry: -P[i].th, c: [0.5, 0.52, 0.53] }); };
    const base = (x, w, h, col) => { x.fillStyle = col; x.fillRect(0, 0, w, h); x.strokeStyle = '#fff'; x.lineWidth = 6; x.beginPath(); x.roundRect ? x.roundRect(9, 9, w - 18, h - 18, 16) : x.rect(9, 9, w - 18, h - 18); x.stroke(); x.fillStyle = '#fff'; }, tx = (x, t, px, py, z, mx, al = 'center') => { x.textAlign = al; x.font = `700 ${z}px ${T.FONT}`; x.fillText(t, px, py, mx); };
    const head = (x, px, py, a, k = 1) => { x.save(); x.translate(px, py); x.rotate(a); x.beginPath(); x.moveTo(-20 * k, 6 * k); x.lineTo(0, -24 * k); x.lineTo(20 * k, 6 * k); x.closePath(); x.fill(); x.restore(); };
    for (const [s, dir, name] of M.t) { const a = s - (hi ? 330 : 170); if (!at(a)) continue; const i = idx(a); used.push(i); mast(i, hi ? 7.6 : 6.8); this.board(c, pt, P, i, E * 0.62, (hi ? 7.6 : 6.8) - 0.6, hi ? 5.4 : 4.6, 512, 224, (x, w, h) => { base(x, w, h, hi ? GR : BL); tx(x, name, 156, 92, name.length > 6 ? 56 : 74, 326, 'left'); tx(x, `${Math.round((s - a) / 10) * 10} m`, 158, 166, 42, 300, 'left'); x.strokeStyle = '#fff'; x.lineWidth = 17; x.beginPath(); if (dir) { x.moveTo(78 - dir * 24, 178); x.lineTo(78 - dir * 24, 96); x.lineTo(78 + dir * 14, 96); x.stroke(); head(x, 78 + dir * 26, 96, dir * Math.PI / 2, 1.1); } else { x.moveTo(78, 178); x.lineTo(78, 76); x.stroke(); head(x, 78, 64, 0, 1.1); } }); }
    // 다음 네거리에서 만나는 길
    for (const [k, l, r] of X.jn) { const a = k * CHUNK - 96; if (!at(a) || hi || M.t.some((q) => q[1] && Math.abs(q[0] - k * CHUNK) < 160)) continue; const i = idx(a); mast(i, 6.8); const up = R.name(k * CHUNK + 150); this.board(c, pt, P, i, E * 0.6, 6.0, 5.2, 768, 320, (x, w, h) => { base(x, w, h, BL); x.strokeStyle = '#fff'; x.lineWidth = 20; x.beginPath(); x.moveTo(w / 2, h - 34); x.lineTo(w / 2, 118); if (l) { x.moveTo(w / 2, 204); x.lineTo(w / 2 - 92, 204); } if (r) { x.moveTo(w / 2, 204); x.lineTo(w / 2 + 92, 204); } x.stroke(); head(x, w / 2, 108, 0, 1.2); if (l) head(x, w / 2 - 96, 204, -Math.PI / 2, 1.2); if (r) head(x, w / 2 + 96, 204, Math.PI / 2, 1.2); tx(x, up, w / 2, 48, 54, w - 60); if (l) tx(x, l, 142, 204, l.length > 5 ? 42 : 56, 232); if (r) tx(x, r, w - 142, 204, r.length > 5 ? 42 : 56, 232); }); }
    // 고속도로 나가는 곳과 가는 곳
    for (const [s, sd, L] of X.hw) for (const q of [900, 260]) { const a = s - q; if (!at(a) || R.prof(a).kind === 'city') continue; const i = idx(a); if (used.length) continue; used.push(i); mast(i, 8, E * 0.7); this.board(c, pt, P, i, E * 0.62, 6.9, 6.2, 768, 336, (x, w, h) => { base(x, w, h, GR); L.slice(0, 2).forEach((t, n) => tx(x, t, 56, (L.length > 1 ? 88 : 128) + n * 84, t.length > 6 ? 58 : 72, 480, 'left')); tx(x, q > 500 ? '1 km' : '300 m', 58, h - 62, 50, 300, 'left'); x.strokeStyle = '#fff'; x.lineWidth = 24; x.beginPath(); x.moveTo(w - 150, h - 52); x.lineTo(w - 150, 190); x.lineTo(w - 150 + sd * 50, 124); x.stroke(); head(x, w - 150 + sd * 60, 110, sd * 0.65, 1.7); }); }
    for (const [s, L] of X.mn) { const a = s + 130; if (!at(a) || !hi || used.length || X.hw.some((q) => q[0] - a > 0 && q[0] - a < 330)) continue; const i = idx(a); used.push(i); mast(i, 8, E * 0.7); this.board(c, pt, P, i, E * 0.6, 7.0, 6.0, 768, 288, (x, w, h) => { base(x, w, h, GR); L.forEach((t, n) => tx(x, t, L.length > 1 ? w * (0.27 + n * 0.46) : w / 2, 104, t.length > 5 ? 58 : 76, w * 0.42)); x.strokeStyle = '#fff'; x.lineWidth = 20; for (const q of [0.3, 0.7]) { x.beginPath(); x.moveTo(w * q, h - 40); x.lineTo(w * q, h - 90); x.stroke(); head(x, w * q, h - 96, 0, 1.2); } }); }
    // 강 이름
    for (const [s, n] of X.rv) { const z = R.zones.find((q) => q.type === 'bridge' && s > q.s0 - 120 && s < q.s1 + 120), a = (z ? z.s0 : s) - 26; if (!at(a)) continue; const i = idx(a); pole(i, E + 0.6, 2.9, 0.1); this.board(c, pt, P, i, E + 0.6, 2.7, 1.7, 384, 176, (x, w, h) => { base(x, w, h, '#1c6a8c'); tx(x, n, w / 2, 74, 78, w - 50); x.strokeStyle = '#fff'; x.lineWidth = 8; x.beginPath(); for (let q = 40; q <= w - 40; q += 4) x.lineTo(q, 138 + Math.sin(q / 19) * 8); x.stroke(); }); }
    if (hi) return;
    // 지하철역 들어가는 곳
    for (const [s, sd, n] of X.st) { const a = Math.floor(s / CHUNK) * CHUNK + 14; if (!at(a)) continue; const i = idx(a), d = sd * (E + 3.1), q = P[i], G = new THREE.Group(); const steel = this.kit(); const bx = (w, h, dp, x, y, z, m) => { const g = new THREE.BoxGeometry(w, h, dp), e = new THREE.Mesh(g, m); e.position.set(x, y + h / 2, z); e.castShadow = m !== steel.g; e.receiveShadow = true; e.userData.own = true; G.add(e); };
      bx(2.6, 0.5, 8, 0, 0, 0, steel.f); bx(2.2, 0.06, 7.4, 0, 0.5, 0.1, steel.d); for (const x of [-1.25, 1.25]) { bx(0.05, 2.0, 7.7, x, 0.5, 0, steel.g); for (const z of [-3.9, -1.3, 1.3, 3.9]) bx(0.1, 2.5, 0.1, x, 0.1, z, steel.f); } bx(2.9, 0.14, 8.6, 0, 2.6, 0, steel.f); bx(2.4, 2.0, 0.05, 0, 0.5, -3.9, steel.g); const p = pt(i, d, 0.17); G.position.set(p[0] + c.o.x, p[1] + c.o.y, p[2] + c.o.z); G.rotation.y = -q.th; c.g.add(G); this.board(c, pt, P, Math.max(1, i - 2), d, 3.2, 2.9, 512, 112, (x, w, h) => { x.fillStyle = '#0d7a4e'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; tx(x, n, w / 2, h / 2 + 3, n.length > 6 ? 58 : 68, w - 40); }); }
    // 주유소
    for (const [s, sd] of X.gs) { const a = Math.floor(s / CHUNK) * CHUNK + 48; if (!at(a) || this.isCross(c.k) || R.side(c.k, sd) === 'w') continue; const i = idx(a), d = sd * (E + 17), p = pt(i, d, 0.1), hue = ['#c23a22', '#1f5fae', '#d08a14'][c.k % 3], q = new THREE.Group(), K = this.kit(), wh = K.wh, cl = K.cl[c.k % 3], dk = K.dk, fl = K.fl, lt = K.lt; const bx = (w, h, dp, x, y, z, m) => { const e = new THREE.Mesh(new THREE.BoxGeometry(w, h, dp), m); e.position.set(x, y + h / 2, z); e.castShadow = e.receiveShadow = true; e.userData.own = true; q.add(e); };
      bx(24, 0.14, 30, 0, -0.06, 0, fl); bx(13, 0.9, 17, -sd * 3, 5, 0, wh); bx(13.2, 0.5, 17.2, -sd * 3, 5.2, 0, cl); for (const z of [-5, 5]) { for (const x of [-3, 3]) bx(0.45, 5, 0.45, x - sd * 3, 0, z, wh); bx(1.2, 0.2, 5, -sd * 3, 0.08, z, wh); for (const y of [-1.2, 1.2]) { bx(0.7, 1.7, 1.0, -sd * 3, 0.25, z + y, cl); bx(0.74, 0.5, 0.7, -sd * 3, 1.25, z + y, dk); } bx(5, 0.05, 1, -sd * 3, 4.94, z, lt); } bx(6, 3.6, 13, sd * 8, 0, 0, wh); bx(6.1, 0.7, 13.1, sd * 8, 3.3, 0, cl); bx(0.2, 2.2, 9, sd * 4.95, 0.4, 0, dk); q.position.set(p[0] + c.o.x, p[1] + c.o.y, p[2] + c.o.z); q.rotation.y = -P[i].th; c.g.add(q); pole(Math.max(1, i - 8), sd * (E + 5.6), 7, 0.24); this.board(c, pt, P, Math.max(1, i - 8), sd * (E + 5.6), 6.2, 2.3, 256, 224, (x, w, h) => { x.fillStyle = hue; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; tx(x, '주유소', w / 2, 76, 74, w - 24); tx(x, '셀프', w / 2, 164, 58, w - 40); }); }
  }
  /* 고가도로 둘레의 도시 */
  *skyline(c, r, s0, E) {
    const B = [], roof = [], Q = [], o = {}, base = -15.4, sg = new Geo(), O = c.o;
    for (const sd of [-1, 1]) { let s = r() * 6; while (s < CHUNK - 6) { const w = r.range(16, 34), dep = r.range(16, 30), h = r() < 0.35 ? r.range(60, 118) : r.range(24, 58), d = sd * (E + 9 + r() * 10 + dep / 2), q = this.surf(s0 + Math.min(s + w / 2, CHUNK), 0, {}), x = q.x + Math.cos(q.th) * d, z = q.z + Math.sin(q.th) * d; const apt = r() < 0.2; B.push({ x, y: q.y + base, z, ry: -q.th, sc: [dep, h, w], b: [dep, h, w, apt ? 2 + r() * 0.9 : 0.02 + r() * 0.95] }); if (r() < 0.6) roof.push({ x, y: q.y + base + h, z, ry: -q.th, sc: [dep * 0.4, 3.4, w * 0.4], c: [0.4, 0.41, 0.42] });
        if (h > 26 && r() < 0.5) { const f = d - sd * (dep / 2 + 0.15), hh = Math.min(h + base - 3, r.range(7, 16)), a = -q.th + (sd > 0 ? -Math.PI / 2 : Math.PI / 2), W2 = Math.min(w * 0.8, 15), H2 = W2 / 4, i = r.int(0, 31), u = [(i % 4) / 4 + 0.002, 1 - (Math.floor(i / 4) + 1) / 16 + 0.001, (i % 4) / 4 + 0.248, 1 - Math.floor(i / 4) / 16 - 0.001], cx = q.x + Math.cos(q.th) * f - O.x, cz = q.z + Math.sin(q.th) * f - O.z, cy = q.y + hh - O.y, b = sg.p.length / 3; for (const [i2, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) sg.v(cx + Math.cos(a) * i2 * W2 / 2, cy + j * H2 / 2, cz - Math.sin(a) * i2 * W2 / 2, Math.sin(a), 0, Math.cos(a), i2 < 0 ? u[0] : u[2], j < 0 ? u[1] : u[3], [f, s, hh, 1]); sg.q(b, b + 1, b + 2, b + 3); }
        s += w + r.range(2, 9); }
      for (let i = 0; i < 6; i++) { const d = sd * (E + 55 + r() * 190), h = r.range(30, 150) * (0.6 + r() * 0.6), w = r.range(20, 36), q = this.surf(s0 + r() * CHUNK, 0, {}); B.push({ x: q.x + Math.cos(q.th) * d, y: q.y + base, z: q.z + Math.sin(q.th) * d, ry: -q.th, sc: [w, h, w * 0.9], b: [w, h, w * 0.9, r() < 0.35 ? 2 + r() * 0.9 : 0.02 + r() * 0.95] }); } yield; }
    this.inst(c, this.g.box, this.bMat, B, { b: 1 }); this.inst(c, this.g.box, this.prop, roof); if (!sg.empty) this.add(c, sg.make(), this.shop); yield;
    for (let i = 0; i < 26; i++) { const g = 0.8 + r() * 0.4; this.road.pos( s0 + r() * CHUNK, r.sign() * (E + 5 + r() * 5), o); Q.push({ x: o.x, y: o.y + base, z: o.z, s: 1.3 + r() * 0.6, ry: r() * TAU, c: [0.55 * g, 0.75 * g, 0.42 * g], d: 20, ls: 0, h: 4 }); } this.inst(c, this.g.broad2, this.fol, Q);
  }
  /* 바다 다리의 주탑과 줄 */
  pylon(c, pt, P, s0, E, box) {
    const N = 5, mid = Math.floor((c.k + N / 2) / N) * N, sp = mid * CHUNK + 48, top = 74, O = c.o, W = (p) => [p[0] + O.x, p[1] + O.y, p[2] + O.z], col = [0.80, 0.81, 0.82]; if (mid < 1) return;
    if (c.k === mid) for (const sd of [-1, 1]) { const p = W(pt(24, sd * (E + 1.6), -40)), lean = 0.055 * sd; box.push({ x: p[0], y: p[1], z: p[2], ry: -P[24].th, rz: lean, sc: [2.6, top + 42, 4], c: col }); if (sd > 0) for (const h of [-3.4, 34, 60]) { const q = W(pt(24, 0, h)); box.push({ x: q[0], y: q[1], z: q[2], ry: -P[24].th, sc: [2 * (E + 1.6 - Math.max(0, h) * 0.055) + 1, h < 0 ? 2.6 : 2.2, 3], c: col }); } }
    const q0 = this.surf(sp, 0, {}); for (const sd of [-1, 1]) for (let ls = 6; ls < CHUNK; ls += 12) { const ds = s0 + ls - sp, a = Math.abs(ds); if (a < 16 || a > 206) continue; const i = Math.round(ls / DS), p = W(pt(i, sd * (E + 0.5), 0.6)), hh = 30 + (a - 16) / 190 * 42, dd = sd * (E + 1.6 - hh * 0.055), t = [q0.x + Math.cos(q0.th) * dd, q0.y + hh, q0.z + Math.sin(q0.th) * dd], dx = t[0] - p[0], dy = t[1] - p[1], dz = t[2] - p[2], l = Math.hypot(dx, dy, dz); box.push({ x: p[0], y: p[1], z: p[2], ry: Math.atan2(dx, dz), rx: Math.acos(dy / l), sc: [0.13, l, 0.13], c: [0.86, 0.87, 0.88] }); }
    if (c.k === mid) c.pts.push([...pt(24, E + 1, top), 3, 0.2, 0.15, 1.6], [...pt(24, -E - 1, top), 3, 0.2, 0.15, 1.6]);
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
    const id = this.id, C0 = this.c, O = c.o, box = [], cyl = [], R = this.road, S = new Geo(); if (id === 'bridge') this.pylon(c, pt, P, s0, E, box); const W = (p) => ({ x: p[0] + O.x, y: p[1] + O.y, z: p[2] + O.z });
    const sign = (i, d, h, w, hh, uv, yaw = 0) => { const p = pt(i, d, h), a = -P[i].th + yaw, ux = Math.cos(a), uz = -Math.sin(a), nx = Math.sin(a), nz = Math.cos(a), b = S.p.length / 3; for (const [q, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) S.v(p[0] + ux * q * w / 2, p[1] + j * hh / 2, p[2] + uz * q * w / 2, nx, 0, nz, q < 0 ? uv[0] : uv[2], j < 0 ? uv[1] : uv[3], [d, i * DS, h, 0]); S.q(b, b + 1, b + 2, b + 3); };
    const cell = (i, j, w = 1, h = 1) => [(i * 128 + 1) / 1024, 1 - ((j + h) * 128 - 1) / 512, ((i + w) * 128 - 1) / 1024, 1 - (j * 128 + 1) / 512];
    const pole = (i, d, h, w = 0.08, col = [0.55, 0.57, 0.58]) => cyl.push({ ...W(pt(i, d, -0.4)), sc: [w, h + 0.4, w], c: col, d, ls: i * DS, h: 2 });
    if (id === 'city' || C0.lamp) {
      for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const ls = k * 32 + (sd < 0 ? 16 : 0), i = ls / DS, d = sd * (E + 0.55); pole(i, d, 8.7, 0.16, [0.22, 0.24, 0.26]); const up = P[i].dip || 0; if (up > 4) continue; const p = pt(i, sd * (E - 0.55), 8.65 + up); box.push({ ...W(p), sc: [2.3, 0.09, 0.1], ry: -P[i].th, c: [0.22, 0.24, 0.26] }, { ...W(pt(i, sd * (E - 1.1), 8.56 + up)), sc: [0.95, 0.1, 0.3], ry: -P[i].th, c: [0.5, 0.5, 0.5] }); const q = pt(i, sd * (E - 1.1), 8.5 + up); c.pts.push([...q, 2.6, 1.9, 1.15, 2.2]); }
      if (cross) { c.sig = []; c.sp = []; for (const dir of [1, -1]) { const i = dir > 0 ? 31 : 17, d0 = dir * (E + 0.6); pole(i, d0, 6.2, 0.2, [0.75, 0.72, 0.2].map((v) => v * 0.5)); const len = 6.6; box.push({ ...W(pt(i, d0 - dir * len / 2, 5.95)), sc: [len, 0.13, 0.13], ry: -P[i].th, c: [0.4, 0.4, 0.38] }); for (const off of [2.6, 5.8]) { box.push({ ...W(pt(i, d0 - dir * off, 5.55)), sc: [1.5, 0.44, 0.24], ry: -P[i].th, c: [0.05, 0.05, 0.055] }); const b = c.sp.length; for (let q = 0; q < 3; q++) { const p = pt(i, d0 - dir * off + dir * (q - 1) * 0.46, 5.77); c.sp.push([p[0] - Math.sin(P[i].th) * dir * 0.17, p[1], p[2] + Math.cos(P[i].th) * dir * 0.17]); box.push({ ...W([p[0] - Math.sin(P[i].th) * dir * 0.2, p[1] + 0.19, p[2] + Math.cos(P[i].th) * dir * 0.2]), sc: [0.4, 0.03, 0.22], ry: -P[i].th, c: [0.03, 0.03, 0.035] }); } c.sig.push(b); }
        { const p = pt(i, d0, 2.7); box.push({ ...W([p[0] - Math.sin(P[i].th) * dir * 0.16, p[1], p[2] + Math.cos(P[i].th) * dir * 0.16]), sc: [0.36, 0.7, 0.18], ry: -P[i].th, c: [0.05, 0.05, 0.055] }); } } }
    }
    if (id !== 'city' && id !== 'track' && id !== 'forest') {
      const lim = { 30: 0, 50: 1, 60: 2, 110: 3, 80: 8, 90: 9, 70: 10, 100: 11 }[C0.limit]; if (c.k % 9 === 2 && !R.zone(s0 + 20, 'tunnel')) { pole(10, E + 0.5, 2.6); sign(10, E + 0.5, 2.6, 0.75, 0.75, lim > 7 ? cell(lim - 8, 1) : cell(lim, 0)); }
      for (const z of R.zones) if (z.type === 'hair' || id === 'coast') { if (z.type !== 'hair') continue; for (let s = Math.max(s0, z.s0 + 6); s < Math.min(s0 + CHUNK, z.s1 + 8); s += 7) { const i = Math.round((s - s0) / DS); if (i > 47) break; const sd = -z.dir, d = sd * (E + 0.35); pole(i, d, 1.3, 0.06); sign(i, d, 1.35, 0.55, 0.65, cell(z.dir > 0 ? 6 : 7, 0), sd * -0.35); } const s = z.s0 - 34; if (s >= s0 && s < s0 + CHUNK) { const i = Math.round((s - s0) / DS); pole(Math.min(i, 47), E + 0.5, 2.3); sign(Math.min(i, 47), E + 0.5, 2.35, 0.85, 0.8, cell(z.dir > 0 ? 4 : 5, 0)); } }
      if ((id === 'highway' || C0.rails) && !R.map && c.k % 9 === 4 && !R.zone(s0 + 40, 'tunnel')) { const i = 20, k = Math.floor(c.k / 9) % 4; for (const d of [E + 0.7, 0.0]) pole(i, d, 7.4, 0.32); box.push({ ...W(pt(i, E / 2 + 0.3, 7.2)), sc: [E + 1.2, 0.35, 0.3], ry: -P[i].th, c: [0.5, 0.52, 0.53] }); sign(i, E * 0.62, 7.3, 6.4, 2.4, [cell(4, 1, 4, 1.5), cell((k % 2) * 4, 2.5, 4, 1.5)][k & 1]); }
      if (id === 'coast' || (id === 'pass' && !C0.snowy) || id === 'desert') { // 전봇대와 전깃줄
        const w = []; const px = -(E + 2.6); let prev = null; for (const ls of [0, 48, 96]) { const s = s0 + ls; if (R.zoneW(s, 'tunnel', 1) > 0 || R.zoneW(s, 'bridge', 1) > 0) { prev = null; continue; } const i = ls / DS, p = pt(i, px, 0), gy = R.height(p[0] + O.x, p[2] + O.z, R.index(p[2] + O.z)) - O.y; if (ls < 96) { cyl.push({ x: p[0] + O.x, y: gy + O.y - 0.4, z: p[2] + O.z, sc: [0.3, 9.4, 0.3], c: [0.62, 0.61, 0.58], d: px, ls, h: 3 }); box.push({ x: p[0] + O.x, y: gy + O.y + 8.3, z: p[2] + O.z, sc: [1.8, 0.1, 0.1], ry: -P[i].th, c: [0.4, 0.4, 0.4] }); } const q = [p[0], gy + 8.45, p[2], P[i].ct, P[i].st]; if (prev) for (const o of [-0.8, 0, 0.8]) for (let k = 0; k < 10; k++) for (const t of [k / 10, (k + 1) / 10]) w.push(lerp(prev[0] + prev[3] * o, q[0] + q[3] * o, t), lerp(prev[1], q[1], t) - Math.sin(t * 3.14) * 0.9 - (o === 0 ? -0.1 : 0), lerp(prev[2] + prev[4] * o, q[2] + q[4] * o, t)); prev = q; }
        if (w.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(w, 3)); const l = new THREE.LineSegments(g, this.wire); l.userData.own = true; l.position.copy(O); c.g.add(l); } }
      // 시선 유도봉
      if (id !== 'highway' && id !== 'ramp' && !C0.rails) for (let i = 0; i < 48; i += 12) for (const sd of [-1, 1]) { if (R.zone(s0 + i * DS, 'tunnel')) continue; const d = sd * (E + 0.02); box.push({ ...W(pt(i, d, 0)), sc: [0.1, 0.95, 0.05], ry: -P[i].th, c: [0.8, 0.8, 0.78], d, ls: i * DS }); const p = pt(i, d - sd * 0.02, 0.84); c.pts.push([p[0], p[1], p[2], sd > 0 ? 0.5 : 0.5, sd > 0 ? 0.42 : 0.1, 0.05, 0.12]); }
    }
    if (R.map) this.guide(c, pt, P, s0, E, W, pole, box); if (id === 'track') this.trackProps && this.trackProps(c, pt, P, s0, box, cyl, W, sign);
    this.inst(c, this.g.box, this.prop, box, { cast: true }); this.inst(c, this.g.cyl, this.prop, cyl, { cast: true }); if (!S.empty) this.add(c, S.make(), this.sign, { cast: true });
  }
  turn(dt) { if (this.trains) for (const f of this.trains) f(dt); for (const b of this.spin) b.rotation.z -= dt * 1.15; }
  /* 신호등: 큰길 녹색 16초, 노랑 3초, 빨강 11초 */
  signal(k, t) { const p = (t + k * 7.3) % 30; return p < 16 ? 'g' : p < 19 ? 'y' : 'r'; }
  signals(t) {
    if (this.id !== 'city' && !this.road.map) return; for (const [k, c] of this.chunks) { if (!c.sigs) continue; const st = this.signal(k, t); if (c.sigNow !== st) this.lampsOf(c, st); }
  }
  lampsOf(c, st) {
    c.sigNow = st; const a = c.sigs.geometry.attributes.aC, L = [[2.9, 0.16, 0.08], [2.9, 1.5, 0.1], [0.12, 2.5, 1.15]], D = [[0.05, 0.012, 0.01], [0.05, 0.035, 0.01], [0.01, 0.045, 0.03]]; for (const b of c.sig) for (let i = 0; i < 3; i++) { const on = st === 'ryg'[i]; a.setXYZW(b + i, ...(on ? L : D)[i], on ? 1 : 0); } a.needsUpdate = true;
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
Object.assign(World.prototype, REAL, KOREA);
