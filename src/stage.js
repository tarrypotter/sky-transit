import * as THREE from 'three';
import { clamp, lerp, damp, smooth } from './util.js';
import { Sky, U } from './sky.js';
import { World } from './world.js';
import { Fleet } from './train.js';
import { Traffic } from './traffic.js';
import { Post, ready } from './post.js';
import { TA, TB, DH, RAIL } from './line.js';

/* 무대: 하늘, 세계, 열차, 카메라를 한데 묶는다 */
export class Stage {
  constructor(renderer, o = {}) {
    this.r = renderer; this.lite = o.lite || 0; this.touch = !!o.touch; const s = (this.scene = new THREE.Scene()); s.matrixWorldAutoUpdate = true; this.cam = new THREE.PerspectiveCamera(60, 1, 0.12, 5200); this.sky = new Sky(renderer); s.add(this.sky.mesh, this.sky.sun, this.sky.sun.target, this.sky.hemi);
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.info.autoReset = true;
    this.world = new World(s, renderer, { lite: this.lite }); this.fleet = new Fleet(this.world); this.traffic = new Traffic(this.world); this.post = !this.lite && Post.ok(renderer) ? new Post(renderer, o.samples ?? 4) : null; this.q = 2; this.t = 0; this.focus = new THREE.Vector3(); this.range = 95;
  }
  setQ(q) { this.q = q; this.sky.shadow(q > 1 ? 2048 : 1024, this.range); }
  load(line, time, season, wet) { this.fleet.kill(); this.world.start(line, season); this.look(time, season, wet); }
  look(time, season, wet) { this.time = time; this.season = season; this.wet = wet; this.sky.set(time, wet, season); this.scene.environment = this.sky.env.texture; this.scene.environmentIntensity = this.sky.envI; this.world.light(this.sky); this.exp = this.sky.exposure; this.setQ(this.q); }
  size(w, h) { this.W = w; this.H = h; this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.world.pts.uniforms.k.value = this.r.getDrawingBufferSize(new THREE.Vector2()).y * 0.75; if (this.post) this.post.size(); }
  render() {
    const { r, scene, cam, sky } = this; U.uTime.value = this.t; r.toneMappingExposure = this.exp * (this.expK || 1); sky.follow(cam.position, this.focus);
    if (this.post) { this.post.begin(); r.toneMapping = THREE.NoToneMapping; r.render(scene, cam); r.toneMapping = THREE.ACESFilmicToneMapping; const n = this.time; this.post.end({ bloom: n === 'night' ? 0.62 : n === 'dusk' ? 0.42 : 0.26, sharp: this.q > 1 ? 0 : 0.25, vig: 0.2, con: n === 'day' ? 0.24 : 0.16, sat: n === 'day' ? 1.08 : 1.1, sh: n === 'night' ? [0.9, 0.97, 1.12] : n === 'dusk' ? [0.94, 0.95, 1.08] : [1.0, 1.0, 1.0], hi: n === 'dusk' ? [1.05, 1, 0.94] : n === 'dawn' ? [1.03, 1, 0.97] : [1.02, 1.0, 0.98] }); }
    else r.render(scene, cam);
  }
}
export { ready, TA, TB, DH, RAIL };
export { Cab, Saloon } from './cab.js';
