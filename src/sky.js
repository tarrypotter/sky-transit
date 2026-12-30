import * as THREE from 'three';
import { clamp, lerp } from './util.js';

/* 모든 재질이 함께 쓰는 값 */
export const U = {
  uTime: { value: 0 }, uFogA: { value: new THREE.Color() }, uFogS: { value: new THREE.Color() }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uFogD: { value: 0.001 },
  uWet: { value: 0 }, uSnowy: { value: 0 }, uNight: { value: 0 }, uGlow: { value: 0.2 },
  uLamp: { value: new THREE.Vector3(0, 0, 0) }, uLampC: { value: new THREE.Color(1, 0.74, 0.46) },
  uHLp: { value: new THREE.Vector3() }, uHLf: { value: new THREE.Vector3(1, 0, 0) }, uHLr: { value: new THREE.Vector3(0, 0, 1) }, uHL: { value: 0 },
  uTun: { value: new THREE.Vector2(-9e3, -9e3) }, uSea: { value: new THREE.Vector4(0, 0, 0, 0) }, uCloud: { value: 0 },
};

export const TIMES = {
  dawn: { name: '아침', sun: [0.86, 0.2, 0.42], sunC: [1, 0.76, 0.56], sunI: 2.6, top: [0.17, 0.31, 0.56], mid: [0.46, 0.58, 0.74], hor: [0.98, 0.83, 0.72], glow: [1.0, 0.62, 0.38], gnd: [0.24, 0.24, 0.24], fog: 0.00150, exp: 1.0, env: 0.8, stars: 0, night: 0.16, cloud: 0.5 },
  day: { name: '낮', sun: [0.42, 0.66, 0.52], sunC: [1, 0.955, 0.88], sunI: 4.1, top: [0.12, 0.31, 0.66], mid: [0.35, 0.57, 0.85], hor: [0.76, 0.86, 0.94], glow: [1, 0.95, 0.85], gnd: [0.30, 0.29, 0.25], fog: 0.00078, exp: 0.94, env: 0.62, stars: 0, night: 0, cloud: 0.5 },
  dusk: { name: '노을', sun: [-0.82, 0.13, 0.46], sunC: [1, 0.55, 0.27], sunI: 3.0, top: [0.13, 0.19, 0.41], mid: [0.52, 0.42, 0.53], hor: [1.0, 0.61, 0.38], glow: [1.0, 0.42, 0.15], gnd: [0.19, 0.16, 0.16], fog: 0.00125, exp: 1.04, env: 0.8, stars: 0.05, night: 0.42, cloud: 0.56 },
  night: { name: '밤', sun: [-0.4, 0.6, 0.5], sunC: [0.5, 0.62, 0.95], sunI: 0.2, top: [0.008, 0.014, 0.034], mid: [0.018, 0.028, 0.058], hor: [0.085, 0.08, 0.1], glow: [0.06, 0.07, 0.11], gnd: [0.012, 0.013, 0.017], fog: 0.0014, exp: 1.3, env: 1.0, stars: 1, night: 1, cloud: 0.42 },
};
export const SEASONS = { spring: { name: '봄' }, summer: { name: '여름' }, autumn: { name: '가을' }, winter: { name: '겨울' } };

const COMMON = /* glsl */`
uniform vec3 uFogA, uFogS, uSun; uniform float uFogD;
vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
`;
const SKYF = /* glsl */`
varying vec3 vDir; uniform vec3 top,mid,hor,glow,gnd,sunC,ridgeC; uniform float stars,cloud,uTime,overcast,sunDisk;
${COMMON}
float h1(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n2(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
void main(){
  vec3 d=normalize(vDir); float y=d.y; float sd=max(dot(d,uSun),0.);
  vec3 c=mix(hor,mid,smoothstep(0.,.22,y)); c=mix(c,top,smoothstep(.12,.75,y));
  float low=exp(-max(y,0.)*5.);
  c+=glow*(pow(sd,8.)*.5*low+pow(sd,48.)*.45);
  if(stars>0.&&y>0.){ vec2 q=d.xz/(1.+y)*190.; vec2 id=floor(q); float r=h1(id); vec2 f=fract(q)-.5-(vec2(h1(id+3.1),h1(id+7.7))-.5)*.7; float st=smoothstep(.13,.0,length(f))*step(.93,r)*(.35+.65*h1(id+1.7)); c+=st*stars*vec3(.8,.88,1.)*smoothstep(.02,.35,y)*.75; }
  c+=sunC*sunDisk*smoothstep(.99955,.99995,sd);
  if(y>.005){ // 뭉게구름: 아래는 어둡고 해 쪽 가장자리는 밝다
    vec2 q=d.xz/(y+.10)*1.15; q+=uTime*.0016; float m=fb(q*.8+fb(q*.5)*.9); float den=smoothstep(1.-cloud,1.-cloud+.26,m+.07)*smoothstep(.012,.15,y);
    float m2=fb((q+uSun.xz*.22)*.8+fb(q*.5)*.9); float lit=clamp((m-m2)*3.2+.62,0.,1.);
    vec3 cc=mix(mid*.62+hor*.30,hor*1.02+sunC*.34,lit); cc+=glow*pow(sd,5.)*.6; c=mix(c,cc,den*.9); }
  c=mix(c,mix(hor*.88,mid*.75+hor*.16,smoothstep(0.,.8,y)),overcast);
  float az=atan(d.x,-d.z);
  for(int i=0;i<3;i++){ float fi=float(i); float a=az*(3.2+fi*2.1)+fi*17.3; float hgt=(fb(vec2(a,fi*3.1))*.120+.012)*(1.-fi*.27);
    float edge=smoothstep(hgt+.0016,hgt-.0016,y)*step(-.02,y); vec3 rc=mix(ridgeC,fogColor(d),.80-fi*.2); c=mix(c,rc,edge); }
  c=mix(c,fogColor(d),smoothstep(.05,-.004,y)*.85);
  if(y<0.) c=mix(fogColor(d),gnd,smoothstep(0.,-.35,y));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
export class Sky {
  constructor(renderer) {
    this.renderer = renderer; const C = () => ({ value: new THREE.Color() });
    this.u = { top: C(), mid: C(), hor: C(), glow: C(), gnd: C(), sunC: C(), ridgeC: C(), stars: { value: 0 }, cloud: { value: 0.5 }, overcast: { value: 0 }, sunDisk: { value: 1 }, uTime: U.uTime, uFogA: U.uFogA, uFogS: U.uFogS, uSun: U.uSun, uFogD: U.uFogD };
    this.mat = new THREE.ShaderMaterial({ uniforms: this.u, side: THREE.BackSide, depthWrite: false, depthTest: false, vertexShader: 'varying vec3 vDir; void main(){ vDir=position; gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position.z=gl_Position.w*.99999; }', fragmentShader: SKYF });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 24), this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = -10;
    this.sun = new THREE.DirectionalLight(0xffffff, 3); this.sun.castShadow = true; this.hemi = new THREE.HemisphereLight(0xffffff, 0x445544, 0.4); this.pm = new THREE.PMREMGenerator(renderer); this.env = null;
  }
  shadow(size, range) { const s = this.sun.shadow; if (s.mapSize.x !== size) { s.mapSize.set(size, size); if (s.map) { s.map.dispose(); s.map = null; } } const c = s.camera; c.left = c.bottom = -range; c.right = c.top = range; c.near = 1; c.far = 330; s.bias = -0.0005; s.normalBias = 0.05; s.radius = 2; c.updateProjectionMatrix(); }
  set(time, wet, season) {
    const t = TIMES[time], g = this.u, snow = wet && season === 'winter', over = wet ? (snow ? 0.84 : 0.92) : 0; this.t = t; this.over = over;
    const C = (u, a) => u.value.setRGB(a[0], a[1], a[2]); C(g.top, t.top); C(g.mid, t.mid); C(g.hor, t.hor); C(g.glow, t.glow); C(g.gnd, t.gnd); C(g.sunC, t.sunC);
    if (over) { const gray = (u, k) => { const c = u.value, l = c.r * 0.3 + c.g * 0.5 + c.b * 0.2; c.lerp(new THREE.Color(l * 0.94, l * 0.99, l * 1.05), 0.75).multiplyScalar(k); }, k = snow ? 0.88 : 0.64; gray(g.top, k * 1.4); gray(g.mid, k); gray(g.hor, k); g.glow.value.multiplyScalar(0.12); gray(g.gnd, 0.9); }
    if (season === 'winter' && !over && time === 'day') { g.top.value.multiplyScalar(0.95); g.hor.value.lerp(new THREE.Color(0.86, 0.88, 0.92), 0.4); }
    g.stars.value = t.stars * (1 - over); g.cloud.value = over ? 0.75 : season === 'autumn' ? t.cloud - 0.08 : t.cloud; g.overcast.value = over;
    g.ridgeC.value.copy(g.mid.value).multiplyScalar(0.34); g.sunDisk.value = over ? 0 : time === 'night' ? 3 : 24;
    U.uSun.value.set(...t.sun).normalize(); U.uFogA.value.copy(g.hor.value).lerp(g.mid.value, 0.34); U.uFogS.value.copy(U.uFogA.value).lerp(g.glow.value, over ? 0 : 0.55); if (time === 'day' && !over) U.uFogS.value.copy(U.uFogA.value).multiplyScalar(1.12);
    U.uFogD.value = t.fog * (snow ? 2.7 : wet ? 2.0 : 1); U.uWet.value = wet && !snow ? 1 : 0; U.uSnowy.value = season === 'winter' ? (snow ? 1 : 0.55) : 0; U.uNight.value = t.night; U.uCloud.value = over ? 0 : 1;
    this.sunI = t.sunI * (1 - over * 0.94); this.sun.color.setRGB(...t.sunC); this.sun.intensity = this.sunI; this.sun.castShadow = this.sunI > 0.4;
    { const c = this.hemi.color.copy(g.mid.value).lerp(g.hor.value, 0.45), l = c.r * 0.3 + c.g * 0.55 + c.b * 0.15; c.lerp(new THREE.Color(l * 1.03, l, l * 0.95), time === 'night' ? 0.2 : 0.65); } this.hemi.groundColor.copy(g.gnd.value); this.hemi.intensity = time === 'night' ? 1.5 : 0.8;
    this.night = Math.max(t.night, over * 0.4); U.uGlow.value = lerp(0.28, 1.5, this.night); const lm = time === 'night' ? 1 : this.night > 0.3 ? 0.42 : 0; U.uLamp.value.set(lm * 34, lm * 15, lm);
    this.exposure = t.exp * (over ? 1.12 : 1); this.bakeEnv(t.env);
  }
  bakeEnv(k) { const s = new THREE.Scene(), m = this.mesh.clone(); s.add(m); const disk = this.u.sunDisk.value; this.u.sunDisk.value = Math.min(disk, 6); const old = this.env; this.env = this.pm.fromScene(s, 0.012, 0.1, 100); this.u.sunDisk.value = disk; if (old) old.dispose(); this.envI = k; }
  follow(eye, p = eye) {
    this.mesh.position.copy(eye); const d = U.uSun.value;
    if (this.sun.castShadow) { const c = this.sun.shadow.camera, st = (c.right - c.left) / this.sun.shadow.mapSize.x, r = _a.set(0, 1, 0).cross(d).normalize(), u = _b.crossVectors(d, r), x = Math.round(p.dot(r) / st) * st, y = Math.round(p.dot(u) / st) * st, z = p.dot(d); p = _c.set(0, 0, 0).addScaledVector(r, x).addScaledVector(u, y).addScaledVector(d, z); }
    this.sun.position.set(p.x + d.x * 150, p.y + d.y * 150, p.z + d.z * 150); this.sun.target.position.copy(p); this.sun.target.updateMatrixWorld();
  }
}

/* ── 재질 공통: 안개, 가로등, 전조등, 젖음, 눈, 굴 속 어둠 ──
   aRd = [선로 중심에서 옆으로 u, 선로를 따라 s, 높이 h(찻길에서), 덤] */
export const NOISE = `
float nh(vec2 p){ p=fract(p*vec2(233.34,851.73)); p+=dot(p,p+23.45); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(nh(i),nh(i+vec2(1,0)),f.x),mix(nh(i+vec2(0,1)),nh(i+vec2(1,1)),f.x),f.y); }`;
export function patch(mat, o = {}) {
  mat.fog = false; mat.forceSinglePass = true;
  mat.onBeforeCompile = (sh) => {
    for (const k in U) sh.uniforms[k] = U[k]; if (o.uniforms) Object.assign(sh.uniforms, o.uniforms);
    const def = []; if (o.rd) def.push('#define RD'); if (o.noHL) def.push('#define NOHL'); if (o.inside) def.push('#define INSIDE'); if (o.define) def.push(o.define); const D = def.join('\n') + '\n';
    sh.vertexShader = D + sh.vertexShader.replace('#include <common>', `#include <common>
varying vec3 vWp; varying vec3 vWn; varying vec4 vRd;
#ifdef RD
attribute vec4 aRd;
#endif
${o.vHead || ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>
${o.vert || ''}`).replace('#include <project_vertex>', `#include <project_vertex>
{ vec4 wp=vec4(transformed,1.); vec3 wn=objectNormal;
#ifdef USE_INSTANCING
wp=instanceMatrix*wp; wn=mat3(instanceMatrix)*wn;
#endif
vWp=(modelMatrix*wp).xyz; vWn=mat3(modelMatrix)*wn; vRd=vec4(0.);
#ifdef RD
vRd=aRd;
#endif
${o.vEnd || ''}
}`);
    sh.fragmentShader = D + sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vWp; varying vec3 vWn; varying vec4 vRd;
uniform float uTime,uWet,uSnowy,uHL,uNight,uGlow,uCloud; uniform vec3 uLamp,uLampC,uHLp,uHLf,uHLr; uniform vec2 uTun;
${COMMON}${NOISE}
float gRough=1.,gMetal=0.; vec3 gEm=vec3(0.);
vec3 headLight(vec3 n,vec3 alb){ if(uHL<=0.) return vec3(0.); vec3 q=vWp-uHLp; float f=dot(q,uHLf); if(f<.3) return vec3(0.); float r=dot(q,uHLr)/f,e=q.y/f-uHLf.y; float d2=dot(q,q);
  float h=(exp(-r*r*5.)*.55+exp(-r*r*40.)*1.1)*(exp(-max(e,0.)*max(e,0.)*60.)*.8+.12)*exp(-max(-e,0.)*max(-e,0.)*5.); float nl=max(dot(n,-normalize(q)),0.); return vec3(1.,.95,.86)*uHL*h*900./(d2+140.)*(nl*.8+.2*sqrt(nl))*alb; }
vec3 lampField(vec3 n,vec3 alb){ if(uLamp.z<=0.) return vec3(0.); vec3 s=vec3(0.); float up=.35+.65*max(n.y,0.);
  float k=vRd.y/32.; for(int i=0;i<2;i++){ float ls=(floor(k)+float(i)+.0)*32.; vec3 L=vec3(-5.4-vRd.x,8.6-vRd.z,ls-vRd.y); float d2=dot(L,L); s+=uLampC*max(dot(n,vec3(0.,1.,0.))*.6+.4,0.)*uLamp.x/(d2+14.)*step(0.,L.y+.4)*(vRd.x>7.&&vRd.z>4.8?.35:1.); }
  if(vRd.z<4.9&&vRd.x>2.){ float q=abs(fract(vRd.y/12.)-.5)*12.; float dx=vRd.x-12.; s+=vec3(1.,.82,.6)*uLamp.y*up/(q*q+dx*dx*.8+(4.7-vRd.z)*(4.7-vRd.z)+5.); }
  return s*alb; }
${o.fHead || ''}`).replace('#include <color_fragment>', `#include <color_fragment>
gRough=roughness; gMetal=metalness;
${o.frag || ''}`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=gRough;').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor=gMetal;').replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
${o.normal || ''}`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance+=gEm;`).replace('#include <opaque_fragment>', `
vec3 gN=normalize(vWn),gV=normalize(cameraPosition-vWp),gA=diffuseColor.rgb;
#ifdef RD
{ float inT=smoothstep(uTun.x,uTun.x+9.,vRd.y)*smoothstep(uTun.y,uTun.y-9.,vRd.y); inT*=${o.tunAll ? '1.' : 'step(vRd.z,13.6)*step(abs(vRd.x-2.6),18.)'}; 
  if(inT>0.){ float q=abs(fract(vRd.y/9.)-.5)*9.; vec3 tl=vec3(1.,.80,.55)*(.17+1.5/(q*q*.35+7.)); vec3 dark=gA*tl+totalEmissiveRadiance; outgoingLight=mix(outgoingLight,dark,inT); } 
  outgoingLight+=lampField(gN,gA)*(1.-inT); }
#endif
#ifndef NOHL
outgoingLight+=headLight(gN,gA);
#endif
${o.out || ''}
#ifndef INSIDE
{ float fd=length(cameraPosition-vWp); float ff=1.-exp(-pow(fd*uFogD,1.35)); outgoingLight=mix(outgoingLight,fogColor(vWp-cameraPosition),ff); }
#endif
#include <opaque_fragment>`);
    mat.userData.shader = sh;
  };
  mat.customProgramCacheKey = () => o.key || JSON.stringify(Object.keys(o)) + (o.frag || '').length; return mat;
}
/* 구름 그림자: 햇빛에만 곱한다 */
export const CLOUDSH = 'float csh=mix(1.,smoothstep(.30,.62,ns(vWp.xz*.0055+uTime*.004)*.65+ns(vWp.xz*.017-uTime*.006)*.35)*.55+.45,uCloud*(1.-uNight));';
