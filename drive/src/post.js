import * as THREE from 'three';

/* 마지막 화면 손질: 밝은 빛이 번지고, 렌즈처럼 가장자리가 가라앉고, 색을 맞춘다 */
const VS = 'varying vec2 vU; void main(){ vU=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }';
const DOWN = `varying vec2 vU; uniform sampler2D t; uniform vec2 px; uniform float first,ex; vec3 s(vec2 o){ return min(texture2D(t,vU+o*px).rgb,vec3(7.)); }
float w(vec3 c){ return first>.5?1./(1.+max(c.r,max(c.g,c.b))*ex):1.; }
void main(){ vec3 a=s(vec2(0.)),b=s(vec2(-1.,-1.)),c=s(vec2(1.,-1.)),d=s(vec2(-1.,1.)),e=s(vec2(1.,1.)); float wa=w(a)*4.,wb=w(b),wc=w(c),wd=w(d),we=w(e); vec3 q=(a*wa+b*wb+c*wc+d*wd+e*we)/(wa+wb+wc+wd+we);
 if(first>.5){ float l=max(q.r,max(q.g,q.b))*ex; q*=smoothstep(.75,2.6,l); } gl_FragColor=vec4(max(q,vec3(0.)),1.); }`;
const UP = `varying vec2 vU; uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c=texture2D(t,vU+vec2(-px.x,0.)).rgb+texture2D(t,vU+vec2(px.x,0.)).rgb+texture2D(t,vU+vec2(0.,-px.y)).rgb+texture2D(t,vU+vec2(0.,px.y)).rgb; c=c*.125+texture2D(t,vU).rgb*.5; gl_FragColor=vec4(c*k,1.); }`;
const LAST = `varying vec2 vU; uniform sampler2D t,g; uniform vec2 px,size; uniform float bloom,vig,sharp,uT,con,sat; uniform vec3 sh,hi;
float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
void main(){ vec3 c=texture2D(t,vU).rgb;
 if(sharp>0.){ vec3 a=texture2D(t,vU+vec2(px.x,0.)).rgb+texture2D(t,vU-vec2(px.x,0.)).rgb+texture2D(t,vU+vec2(0.,px.y)).rgb+texture2D(t,vU-vec2(0.,px.y)).rgb; a*=.25; vec3 d=c-a; float m=max(c.g,a.g)+.04; c+=clamp(d,-m*.22,m*.22)*sharp; }
 c=max(c,vec3(0.))+texture2D(g,vU).rgb*bloom; vec2 v=(vU-.5)*vec2(min(size.x/size.y,1.5),min(size.y/size.x,1.5)); c*=1.-vig*smoothstep(.12,.85,dot(v,v)*1.6);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 vec3 q=gl_FragColor.rgb; float l=dot(q,vec3(.2126,.7152,.0722)); q=mix(vec3(l),q,sat); q*=mix(sh,hi,smoothstep(.0,.55,l)); q=pow(max(q,vec3(0.)),vec3(mix(.86,1.,smoothstep(.0,.22,l)))); q=mix(q,q*q*(3.-2.*q)*1.02,con); gl_FragColor.rgb=max(q,vec3(0.));
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(h(gl_FragCoord.xy+fract(uT)*61.)-.5)*.012;
}`;
export class Post {
  static ok(r) { return r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float'); }
  constructor(r, samples = 4) {
    this.r = r; this.samples = samples; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.scene = new THREE.Scene(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); this.tri = new THREE.Mesh(g); this.tri.frustumCulled = false; this.scene.add(this.tri); this.scene.matrixWorldAutoUpdate = false;
    const M = (f, u, o = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: f, uniforms: Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: v }])), depthTest: false, depthWrite: false, toneMapped: false, ...o }), V2 = () => new THREE.Vector2();
    this.down = M(DOWN, { t: null, px: V2(), first: 0, ex: 1 }); this.up = M(UP, { t: null, px: V2(), k: 1 }, { blending: THREE.AdditiveBlending, transparent: true }); this.last = M(LAST, { t: null, g: null, px: V2(), size: V2(), bloom: 0.42, vig: 0.2, sharp: 0, uT: 0, con: 0.14, sat: 1.08, sh: new THREE.Vector3(1, 1, 1), hi: new THREE.Vector3(1, 1, 1) }, { toneMapped: true });
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples }); this.rt.texture.generateMipmaps = false; this.mips = []; for (let i = 0; i < 5; i++) { const t = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }); t.texture.generateMipmaps = false; this.mips.push(t); } this.w = this.h = 0;
  }
  size() { const v = this.r.getDrawingBufferSize(_v), w = Math.max(8, v.x), h = Math.max(8, v.y); if (w === this.w && h === this.h) return; this.w = w; this.h = h; this.rt.setSize(w, h); this.mips.forEach((m, i) => m.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1)))); }
  /* 느린 기기에서는 가장자리 다듬기를 덜 한다 */
  soft(on) { const n = Math.min(this.samples, on ? 2 : 4); if (this.rt.samples === n) return; this.rt.samples = n; this.rt.dispose(); }
  pass(m, to) { this.tri.material = m; this.r.setRenderTarget(to); this.r.render(this.scene, this.cam); }
  begin() { this.size(); this.r.setRenderTarget(this.rt); }
  end(o = {}) {
    const r = this.r, D = this.down.uniforms, U = this.up.uniforms, L = this.last.uniforms, ac = r.autoClear, sh = r.shadowMap.autoUpdate; r.autoClear = false; r.shadowMap.autoUpdate = false; D.ex.value = r.toneMappingExposure; let src = this.rt;
    this.mips.forEach((m, i) => { D.t.value = src.texture; D.px.value.set(1 / src.width, 1 / src.height); D.first.value = i ? 0 : 1; this.pass(this.down, m); src = m; });
    for (let i = this.mips.length - 1; i > 0; i--) { const a = this.mips[i], b = this.mips[i - 1]; U.t.value = a.texture; U.px.value.set(1 / a.width, 1 / a.height); U.k.value = 0.9; this.pass(this.up, b); }
    L.t.value = this.rt.texture; L.g.value = this.mips[0].texture; L.px.value.set(1 / this.w, 1 / this.h); L.size.value.set(this.w, this.h); L.uT.value = (L.uT.value + 0.137) % 1; for (const k in o) if (o[k] !== undefined) { const q = L[k]; if (q.value && q.value.isVector3) q.value.set(...o[k]); else q.value = o[k]; } this.pass(this.last, null); r.autoClear = ac; r.shadowMap.autoUpdate = sh;
  }
  dispose() { this.rt.dispose(); this.mips.forEach((m) => m.dispose()); }
}
const _v = new THREE.Vector2();

/* 셰이더를 뒤에서 준비시키고 다 될 때까지 기다린다. three의 compileAsync는 기다리는 사이 재질이 지워지면 오류를 내서 따로 만든다 */
export async function ready(r, scene, cam, ms = 10000) {
  const set = r.compile(scene, cam), t0 = performance.now();
  while (set.size && performance.now() - t0 < ms) { for (const m of set) { const p = r.properties.get(m).currentProgram; if (!p || p.isReady()) set.delete(m); } if (set.size) await new Promise((q) => setTimeout(q, 12)); }
}
