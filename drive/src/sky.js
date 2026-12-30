import * as THREE from 'three';
import { clamp, lerp } from './util.js';
import { COURSES } from './road.js';

/* 모든 재질이 함께 쓰는 값 */
export const U = {
  uTime: { value: 0 },
  uFogA: { value: new THREE.Color() }, uFogS: { value: new THREE.Color() }, uSun: { value: new THREE.Vector3(0, 1, 0) },
  uFogD: { value: 0.001 },
  uWet: { value: 0 }, uSnow: { value: 0 }, uSnowy: { value: 0 },
  uLamp: { value: new THREE.Vector4(32, 8, 8.5, 0) }, uLampC: { value: new THREE.Color(1, 0.78, 0.5) },
  uLampP: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, -100, 0, 0)) },
  uHLp: { value: new THREE.Vector3() }, uHLf: { value: new THREE.Vector3(0, 0, -1) }, uHLr: { value: new THREE.Vector3(1, 0, 0) },
  uHL: { value: 0 }, uHLc: { value: new THREE.Color(1, 0.97, 0.9) }, uBrake: { value: 0 },
  uTunC: { value: new THREE.Color(1, 0.8, 0.52) },
  uCar: { value: new THREE.Matrix4() }, uCabin: { value: new THREE.Vector4(1, 1, 1.3, -0.5) }, uTunIn: { value: 0 },
  uAmb: { value: new THREE.Color(0, 0, 0) },
};

export const TIMES = {
  dawn: { name: '새벽', sun: [-0.85, 0.09, -0.52], sunC: [1, 0.66, 0.5], sunI: 1.5, top: [0.16, 0.25, 0.46], mid: [0.5, 0.55, 0.68], hor: [0.93, 0.74, 0.66], glow: [1.0, 0.55, 0.35], gnd: [0.2, 0.2, 0.22], fog: 0.0021, exp: 1.12, env: 0.75, stars: 0.1, night: 0.35, cloud: 0.5 },
  day: { name: '낮', sun: [0.5, 0.68, -0.38], sunC: [1, 0.955, 0.88], sunI: 3.6, top: [0.13, 0.32, 0.68], mid: [0.36, 0.58, 0.86], hor: [0.74, 0.84, 0.93], glow: [1, 0.95, 0.85], gnd: [0.25, 0.26, 0.24], fog: 0.00085, exp: 0.92, env: 0.8, stars: 0, night: 0, cloud: 0.48 },
  dusk: { name: '해질녘', sun: [0.36, 0.115, -0.92], sunC: [1, 0.56, 0.27], sunI: 3.0, top: [0.13, 0.2, 0.42], mid: [0.52, 0.42, 0.52], hor: [1.0, 0.6, 0.35], glow: [1.0, 0.42, 0.14], gnd: [0.18, 0.15, 0.15], fog: 0.00125, exp: 1.0, env: 0.75, stars: 0.05, night: 0.3, cloud: 0.55 },
  night: { name: '밤', sun: [-0.4, 0.6, -0.5], sunC: [0.5, 0.62, 0.95], sunI: 0.16, top: [0.006, 0.011, 0.028], mid: [0.014, 0.022, 0.046], hor: [0.04, 0.05, 0.08], glow: [0.05, 0.06, 0.1], gnd: [0.008, 0.009, 0.012], fog: 0.0016, exp: 1.35, env: 1.0, stars: 1, night: 1, cloud: 0.4 },
};
export const WEATHERS = {
  clear: { name: '맑음' }, rain: { name: '비' }, snow: { name: '눈' },
};

const COMMON = /* glsl */`
uniform vec3 uFogA, uFogS, uSun; uniform float uFogD;
vec3 fogColor(vec3 dir){ float g=max(dot(normalize(dir),uSun),0.); return mix(uFogA,uFogS,pow(g,6.)*.8); }
`;

const SKYF = /* glsl */`
varying vec3 vDir; uniform vec3 top,mid,hor,glow,gnd,sunC; uniform float stars,cloud,uTime,overcast,ridge,ridge2,sea,sunDisk; uniform vec3 ridgeC; uniform sampler2D hzT; uniform float hzK;
${COMMON}
float h1(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n2(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
void main(){
  vec3 d=normalize(vDir); float y=d.y; float sd=max(dot(d,uSun),0.);
  vec3 c=mix(hor,mid,smoothstep(0.,.22,y)); c=mix(c,top,smoothstep(.12,.75,y));
  float low=exp(-max(y,0.)*5.);
  c+=glow*(pow(sd,8.)*.55*low+pow(sd,48.)*.5);
  if(stars>0.&&y>0.){ vec2 q=d.xz/(1.+y)*190.; vec2 id=floor(q); float r=h1(id); vec2 f=fract(q)-.5-(vec2(h1(id+3.1),h1(id+7.7))-.5)*.7; float st=smoothstep(.13,.0,length(f))*step(.93,r)*(.35+.65*h1(id+1.7)); c+=st*stars*vec3(.8,.88,1.)*smoothstep(.02,.35,y)*.75; }
  // 해나 달
  c+=sunC*sunDisk*smoothstep(.99955,.99995,sd);
  // 구름
  if(y>.005){ vec2 q=d.xz/(y+.09)*1.05; q+=uTime*.0016; float m=fb(q*.9+fb(q*.6)*.8);
    float den=smoothstep(1.-cloud,1.-cloud+.34,m+.06)*smoothstep(.01,.16,y);
    float shade=fb(q*.9+uSun.xz*.35); vec3 lit=mix(hor*1.02+sunC*.22,mid*.72+hor*.18,smoothstep(.3,.75,shade));
    lit+=glow*pow(sd,5.)*.6; c=mix(c,lit,den*.86); }
  c=mix(c,mix(hor*.86,mid*.75+hor*.15,smoothstep(0.,.8,y)),overcast);
  // 겹겹이 멀어지는 산
  float az=atan(d.x,-d.z);
  if(hzK>.5){ float u=az/6.2831853+.5; // 실제 산: 길에서 바라본 능선
    for(int i=0;i<2;i++){ float fi=float(i); float t=texture2D(hzT,vec2(u,.75-fi*.5)).r*.255; float tn=y/max(length(d.xz),.001); float k=(fb(vec2(az*(26.+fi*22.),fi*5.+2.))-.5)*(.0075+t*.05)+(fb(vec2(az*90.,fi*3.))-.5)*.003*fi; t=max(t+k*smoothstep(.0,.02,t),0.);
      float edge=smoothstep(t+.0012,t-.0012,tn)*step(-.02,tn); vec3 rc=mix(ridgeC*(.86+.28*fb(vec2(az*60.,tn*190.))),fogColor(d),(i==0?.74:.42)+.16*smoothstep(t,t*.2,tn)); c=mix(c,rc,edge); } }
  else for(int i=0;i<3;i++){ float fi=float(i); float a=az*(3.2+fi*2.1)+fi*17.3; float hgt=(fb(vec2(a,fi*3.1))*.115+.016)*(1.-fi*.27)*ridge; 
    float edge=smoothstep(hgt+.0016,hgt-.0016,y)*step(-.02,y); vec3 rc=mix(ridgeC,fogColor(d),.78-fi*.2); c=mix(c,rc,edge); }
  c=mix(c,fogColor(d),smoothstep(.055,-.004,y)*mix(.9,.55,sea));
  if(y<0.) c=mix(fogColor(d),gnd,smoothstep(0.,-.35,y));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
export class Sky {
  constructor(renderer) {
    this.renderer = renderer;
    this.u = { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, glow: { value: new THREE.Color() }, gnd: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, stars: { value: 0 }, cloud: { value: 0.5 }, overcast: { value: 0 }, ridge: { value: 1 }, ridge2: { value: 1 }, hzT: { value: null }, hzK: { value: 0 }, sea: { value: 0 }, sunDisk: { value: 1 }, ridgeC: { value: new THREE.Color(0.1, 0.14, 0.17) }, uTime: U.uTime, uFogA: U.uFogA, uFogS: U.uFogS, uSun: U.uSun, uFogD: U.uFogD };
    this.mat = new THREE.ShaderMaterial({
      uniforms: this.u, side: THREE.BackSide, depthWrite: false, depthTest: false,
      vertexShader: 'varying vec3 vDir; void main(){ vDir=position; gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.); gl_Position.z=gl_Position.w*.99999; }',
      fragmentShader: SKYF,
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 24), this.mat);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = -10;
    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = true;
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x445544, 0.4);
    this.pm = new THREE.PMREMGenerator(renderer);
    this.env = null; this.hz = new Float32Array(256); const px = new Uint8Array(1024); this.hzPx = px; this.u.hzT.value = new THREE.DataTexture(px, 128, 2, THREE.RGBAFormat); this.u.hzT.value.wrapS = THREE.RepeatWrapping; this.u.hzT.value.magFilter = this.u.hzT.value.minFilter = THREE.LinearFilter; this.u.hzT.value.needsUpdate = true;
  }
  /* 달린 만큼 먼 산의 모습을 바꾼다 */
  horizon(road, s) { const k = Math.round(s / 25); if (this._hk === k && this._hr === road) return; this._hk = k; this._hr = road; const ok = road.horizon ? road.horizon(s, this.hz) : false; this.u.hzK.value = ok ? 1 : 0; if (!ok) return; for (let r = 0; r < 2; r++) for (let i = 0; i < 128; i++) { const q = ((1 - r) * 128 + i) * 4; this.hzPx[q] = this.hzPx[q + 1] = this.hzPx[q + 2] = Math.min(255, this.hz[(1 - r) * 128 + i]); this.hzPx[q + 3] = 255; } this.u.hzT.value.needsUpdate = true; }
  shadow(size, range) {
    const s = this.sun.shadow; s.mapSize.set(size, size);
    const c = s.camera; c.left = c.bottom = -range; c.right = c.top = range; c.near = 1; c.far = 160; s.bias = -0.00035; s.normalBias = 0.022; s.radius = 2.2;
    c.updateProjectionMatrix();
  }
  set(time, weather, course) {
    const t = TIMES[time], g = this.u, over = weather === 'clear' ? 0 : weather === 'rain' ? 0.92 : 0.86;
    this.t = t; this.over = over;
    const C = (u, a) => u.value.setRGB(a[0], a[1], a[2]);
    C(g.top, t.top); C(g.mid, t.mid); C(g.hor, t.hor); C(g.glow, t.glow); C(g.gnd, t.gnd); C(g.sunC, t.sunC);
    if (over) {
      const gray = (u, k) => { const c = u.value, l = c.r * 0.3 + c.g * 0.5 + c.b * 0.2; c.lerp(new THREE.Color(l * 0.94, l * 0.99, l * 1.05), 0.75).multiplyScalar(k); };
      const k = weather === 'rain' ? 0.62 : 0.86;
      gray(g.top, k * 1.4); gray(g.mid, k); gray(g.hor, k); g.glow.value.multiplyScalar(0.12); gray(g.gnd, 0.9);
    }
    const K = COURSES[course] || { ridge: 0.8, fog: 1 }; if ((course === 'city' || K.glow) && time === 'night') { g.hor.value.setRGB(0.11, 0.09, 0.09); g.mid.value.setRGB(0.03, 0.032, 0.05); }
    g.stars.value = t.stars * (1 - over); g.cloud.value = over ? 0.75 : t.cloud; g.overcast.value = over;
    g.sea.value = course === 'coast' || K.sea ? 1 : 0;
    g.ridge.value = K.ridge ? K.ridge : course === 'coast' ? 0.5 : course === 'city' ? 0.75 : course === 'pass' ? 1.5 : 1;
    g.ridgeC.value.copy(g.mid.value).multiplyScalar(0.34); if (K.ridgeC) { const l = time === 'night' ? 0.05 : time === 'day' ? 0.8 : 0.5; g.ridgeC.value.setRGB(K.ridgeC[0] * l, K.ridgeC[1] * l, K.ridgeC[2] * l); }
    g.sunDisk.value = over ? 0 : time === 'night' ? 3 : 24;
    U.uSun.value.set(...t.sun).normalize();
    U.uFogA.value.copy(g.hor.value).lerp(g.mid.value, 0.32);
    U.uFogS.value.copy(U.uFogA.value).lerp(g.glow.value, over ? 0 : 0.62);
    if (time === 'day' && !over) U.uFogS.value.copy(U.uFogA.value).multiplyScalar(1.12);
    U.uFogD.value = t.fog * (weather === 'rain' ? 2.6 : weather === 'snow' ? 3.6 : 1) * (K.fog ? K.fog : course === 'forest' ? 1.7 : course === 'highway' ? 0.8 : 1);
    U.uWet.value = weather === 'rain' ? 1 : 0; U.uSnow.value = weather === 'snow' ? 1 : 0; U.uSnowy.value = weather === 'snow' || K.snowy ? 1 : 0;
    this.sunI = t.sunI * (1 - over * 0.94);
    this.sun.color.setRGB(...t.sunC); this.sun.intensity = this.sunI;
    this.sun.castShadow = this.sunI > 0.4;
    this.hemi.color.copy(g.mid.value).lerp(g.hor.value, 0.4); this.hemi.groundColor.copy(g.gnd.value);
    this.hemi.intensity = (time === 'night' ? 1.3 : 0.85);
    this.night = Math.max(t.night, over * 0.35);
    this.exposure = t.exp * (over ? 1.12 : 1);
    this.bakeEnv(t.env);
  }
  bakeEnv(k) {
    const s = new THREE.Scene(), m = this.mesh.clone(); s.add(m);
    const disk = this.u.sunDisk.value; this.u.sunDisk.value = Math.min(disk, 6);
    const old = this.env; this.env = this.pm.fromScene(s, 0.012, 0.1, 100); this.u.sunDisk.value = disk;
    if (old) old.dispose();
    this.envI = k;
  }
  follow(eye, p = eye) {
    this.mesh.position.copy(eye);
    const d = U.uSun.value;
    if (this.sun.castShadow) { // 그림자가 떨리지 않게 격자에 맞춘다
      const c = this.sun.shadow.camera, st = (c.right - c.left) / this.sun.shadow.mapSize.x, r = _a.set(0, 1, 0).cross(d).normalize(), u = _b.crossVectors(d, r), x = Math.round(p.dot(r) / st) * st, y = Math.round(p.dot(u) / st) * st, z = p.dot(d); p = _c.set(0, 0, 0).addScaledVector(r, x).addScaledVector(u, y).addScaledVector(d, z);
    }
    this.sun.position.set(p.x + d.x * 80, p.y + d.y * 80, p.z + d.z * 80);
    this.sun.target.position.copy(p); this.sun.target.updateMatrixWorld();
  }
}

/* ── 재질 공통: 안개, 가로등, 전조등, 젖음, 눈, 터널 빛 ── */
export function patch(mat, o = {}) {
  mat.fog = false;
  mat.onBeforeCompile = (sh) => {
    for (const k in U) sh.uniforms[k] = U[k];
    if (o.uniforms) Object.assign(sh.uniforms, o.uniforms);
    const def = [];
    if (o.rd) def.push('#define RD'); if (o.ird) def.push('#define IRD'); if (o.cabin) def.push('#define CABIN');
    if (o.road) def.push('#define ROAD'); if (o.ground) def.push('#define GROUND'); if (o.near) def.push('#define NEARL');
    if (o.retro) def.push('#define RETRO'); if (o.snow) def.push('#define SNOWY'); if (o.tun) def.push('#define TUN');
    if (o.define) def.push(o.define);
    const D = def.join('\n') + '\n';
    sh.vertexShader = D + sh.vertexShader
      .replace('#include <common>', `#include <common>
varying vec3 vWp; varying vec3 vWn; varying vec4 vRd;
#ifdef RD
attribute vec4 aRd;
#endif
#ifdef IRD
attribute vec4 iRd;
#endif
${o.vHead || ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
${o.vert || ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
{ vec4 wp=vec4(transformed,1.); vec3 wn=objectNormal;
#ifdef USE_INSTANCING
wp=instanceMatrix*wp; wn=mat3(instanceMatrix)*wn;
#endif
vWp=(modelMatrix*wp).xyz; vWn=mat3(modelMatrix)*wn; vRd=vec4(0.);
#ifdef RD
vRd=aRd;
#endif
#ifdef IRD
vRd=iRd;
#endif
}`);
    sh.fragmentShader = D + sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vWp; varying vec3 vWn; varying vec4 vRd;
uniform float uTime,uWet,uSnow,uSnowy,uHL,uTunIn; uniform vec4 uLamp; uniform vec3 uLampC,uHLp,uHLf,uHLr,uHLc,uTunC,uAmb; uniform vec4 uLampP[4]; uniform mat4 uCar; uniform vec4 uCabin;
${COMMON}
float nh(vec2 p){ p=fract(p*vec2(233.34,851.73)); p+=dot(p,p+23.45); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(nh(i),nh(i+vec2(1,0)),f.x),mix(nh(i+vec2(0,1)),nh(i+vec2(1,1)),f.x),f.y); }
vec3 headLight(vec3 n,vec3 v,float rough,vec3 alb){
  if(uHL<=0.) return vec3(0.);
  vec3 q=vWp-uHLp; float f=dot(q,uHLf); if(f<.3) return vec3(0.);
  float r=dot(q,uHLr)/f, e=dot(q,vec3(0.,1.,0.))/f-uHLf.y;
  float d2=dot(q,q);
  float cut=smoothstep(.035,-.02,e-.03*smoothstep(-.05,.12,r));
  float h=exp(-r*r*3.4)*.75+exp(-r*r*22.)*.9;
  float ve=exp(-max(-e,0.)*max(-e,0.)*9.);
  float I=uHL*(cut*ve+.035)*h*820./(d2+90.);
  vec3 L=-normalize(q); float nl=max(dot(n,L),0.);
  float wrap=nl*.82+.18*pow(max(nl,0.),.35);
#ifdef RETRO
  wrap=mix(wrap,1.4,.7);
#endif
  return uHLc*I*wrap*alb;
}
vec3 lampField(vec3 n,vec3 alb,vec3 v,float rough){
  if(uLamp.w<=0.) return vec3(0.);
  vec3 s=vec3(0.); float k=floor(vRd.y/uLamp.x);
  for(int i=0;i<2;i++) for(int j=0;j<2;j++){ float sd=j==0?-1.:1.; float off=j==0?.5:0.;
    float ls=(floor(vRd.y/uLamp.x-off+.5)+off+ (i==0?0.:(fract(vRd.y/uLamp.x-off+.5)>.5?1.:-1.)))*uLamp.x;
    vec3 L=vec3(sd*uLamp.y-vRd.x,uLamp.z-vRd.z,ls-vRd.y); float d2=dot(L,L); float nl=mix(.42,max(L.y,0.)/sqrt(d2),abs(n.y));
    s+=uLampC*nl/(d2+16.)*uLamp.w*1.25; }
  return s*alb;
}
${o.fHead || ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
${o.frag || ''}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
${o.rough || ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
${o.normal || ''}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
${o.emis || ''}`)
      .replace('#include <opaque_fragment>', `
vec3 gN=normalize(vWn); vec3 gV=normalize(cameraPosition-vWp); vec3 gA=diffuseColor.rgb;
#ifdef CABIN
{ // 실내: 지나가는 가로등이 창으로 들어와 대시보드를 쓸고 간다
  vec3 lp=(uCar*vec4(vWp,1.)).xyz; vec3 ln=normalize(mat3(uCar)*vWn); vec3 add=vec3(0.);
  for(int i=0;i<4;i++){ vec4 P=uLampP[i]; if(P.w<=0.) continue; vec3 L=(uCar*vec4(P.xyz,1.)).xyz-lp; float d2=dot(L,L); vec3 l=L/sqrt(d2);
    float t=(uCabin.z-lp.y)/max(l.y,.02); vec2 q=lp.xz+l.xz*t;
    float ro=smoothstep(-.02,.09,uCabin.x-abs(q.x))*smoothstep(-.03,.12,q.y-uCabin.w); ro*=uCabin.y;
    add+=uLampC*max(dot(ln,l)*.8+.2,0.)*P.w/(d2+8.)*(1.-ro*.94); }
  float ao=1.-.55*smoothstep(.42,1.15,uCabin.z>50.?0.:uCabin.z-lp.y); outgoingLight*=mix(1.75*ao,.34,uTunIn)*vec3(1.13,1.,.82); outgoingLight+=diffuseColor.rgb*vec3(.030,.032,.037)*ao;
  outgoingLight+=(add*gA+uAmb*gA)*ao;
}
#endif
#ifdef NEARL
for(int i=0;i<4;i++){ vec4 P=uLampP[i]; if(P.w<=0.) continue; vec3 L=P.xyz-vWp; float d2=dot(L,L); outgoingLight+=uLampC*max(dot(gN,L/sqrt(d2)),0.)*P.w/(d2+6.)*gA; }
#endif
#if defined(RD)||defined(IRD)
outgoingLight+=lampField(gN,gA,gV,roughnessFactor);
#endif
#ifndef CABIN
outgoingLight+=headLight(gN,gV,roughnessFactor,gA);
#endif
#ifdef TUN
{ float tl=.75+.45*exp(-pow(abs(fract(vRd.y/12.)-.5)*3.4,2.)); outgoingLight=mix(outgoingLight,gA*uTunC*tl*1.15+totalEmissiveRadiance+headLight(gN,gV,1.,gA)*.6,vRd.w); }
#endif
${o.out || ''}
#ifndef CABIN
{ float fd=length(cameraPosition-vWp); float ff=1.-exp(-pow(fd*uFogD,1.35)); 
#ifdef TUN
ff*=1.-vRd.w*.85;
#endif
outgoingLight=mix(outgoingLight,fogColor(vWp-cameraPosition),ff); }
#endif
#include <opaque_fragment>`);
    mat.userData.shader = sh;
  };
  mat.customProgramCacheKey = () => JSON.stringify([o.rd, o.ird, o.cabin, o.road, o.ground, o.near, o.retro, o.snow, o.tun, o.define, o.key]) + (o.frag || '').length + (o.emis || '').length + (o.vert || '').length + (o.rough || '').length;
  return mat;
}
