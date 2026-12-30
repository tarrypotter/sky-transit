import * as THREE from 'three';
import { rng, lerp, clamp } from './util.js';
import { U } from './sky.js';

const PINK = new THREE.Color(1.25, 0.86, 0.98);
/* 하늘에서 내리는 것: 비와 눈, 벚꽃 잎 */
export class Weather {
  constructor(scene) {
    const n = 1500, r = rng(8), P = new Float32Array(n * 6), A = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const x = r(), y = r(), z = r(); P.set([x, y, z, x, y, z], i * 6); A.set([0, 1], i * 2); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aE', new THREE.BufferAttribute(A, 1));
    this.u = { off: { value: new THREE.Vector3() }, vel: { value: new THREE.Vector3() }, cam: { value: new THREE.Vector3() }, box: { value: new THREE.Vector3(34, 16, 34) }, col: { value: new THREE.Color() }, a: { value: 0.35 }, inn: { value: 1.6 } };
    this.rain = new THREE.LineSegments(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, vertexShader: 'attribute float aE; uniform vec3 off,vel,cam,box; uniform float inn; varying float vA; void main(){ vec3 p=mod(position*box-off,box)-box*.5; p+=vel*aE*.028; float r=length(p.xz); vA=(1.-aE*.8)*smoothstep(17.,9.,r)*smoothstep(inn*.8,inn*1.6,r); gl_Position=projectionMatrix*viewMatrix*vec4(p+cam,1.); }', fragmentShader: 'uniform vec3 col; uniform float a; varying float vA; void main(){ gl_FragColor=vec4(col,a*vA);\n#include <colorspace_fragment>\n}' })); this.rain.frustumCulled = false; this.rain.renderOrder = 7;
    const sg = new THREE.BufferGeometry(), S = new Float32Array(1400 * 3); for (let i = 0; i < S.length; i++) S[i] = r(); sg.setAttribute('position', new THREE.BufferAttribute(S, 3)); this.snow = new THREE.Points(sg, new THREE.ShaderMaterial({ uniforms: { ...this.u, k: { value: 600 }, big: { value: 1 }, t: U.uTime }, transparent: true, depthWrite: false, vertexShader: 'uniform vec3 off,cam,box; uniform float k,t,inn,big; varying float vA; void main(){ vec3 p=mod(position*box-off+vec3(sin(t+position.y*30.)*.4,0.,cos(t*.8+position.x*30.)*.4),box)-box*.5; float r=length(p.xz); vA=smoothstep(17.,8.,r)*smoothstep(inn*.8,inn*1.6,r); vec4 m=viewMatrix*vec4(p+cam,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(k*big*.035/max(-m.z,.3),1.2,14.); }', fragmentShader: 'uniform vec3 col; varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(col,smoothstep(.5,.15,d)*vA*.9);\n#include <colorspace_fragment>\n}' })); this.snow.frustumCulled = false; this.snow.renderOrder = 7; scene.add(this.rain, this.snow); this.rain.visible = this.snow.visible = false;
  }
  update(dt, cam, vel, wea, bright, hide) { this.rain.visible = wea === 'rain' && !hide; this.snow.visible = (wea === 'snow' || wea === 'petal') && !hide; if (wea === 'clear') return; const pt = wea === 'petal'; this.snow.geometry.setDrawRange(0, pt ? 190 : 1400); const f = wea === 'rain' ? 13 : pt ? 0.7 : 1.6, u = this.u, b = u.box.value; u.cam.value.copy(cam); this.fall = ((this.fall || 0) - f * dt) % b.y; u.off.value.set(cam.x % b.x, (cam.y % b.y) - this.fall, cam.z % b.z); u.vel.value.set(-vel.x, -f, -vel.z); u.col.value.setScalar(lerp(0.32, 0.8, bright)); if (pt) u.col.value.multiply(PINK); this.snow.material.uniforms.big.value = pt ? 1.5 : 1; u.a.value = lerp(0.2, 0.34, bright); }
}

void clamp;
