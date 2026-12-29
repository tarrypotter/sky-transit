import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { build } from './body.js';
import { patch, U } from './sky.js';
import { canvas, ctex, once } from './tex.js';
import { damp, clamp, lerp } from './util.js';

/* 차고: 차마다 색이 다른 촬영장. 벽에 차 이름이 크게 적혀 있다 */
export class Studio {
  constructor(renderer) {
    this.r = renderer; const s = (this.scene = new THREE.Scene()); const pm = new THREE.PMREMGenerator(renderer);
    const e = new THREE.Scene(); e.background = new THREE.Color(0.10, 0.10, 0.105); const box = (w, h, x, y, z, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m); }; box(9, 2.4, 0, 6, 0.5, 9); box(1.2, 7, -7, 2.6, 2, 5); box(1.2, 7, 7, 2.6, 2, 4); box(7, 1.0, 0, 2.6, 8, 3); const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.22, 0.22, 0.22) })); fl.position.y = -1.2; e.add(fl); this.env = pm.fromScene(e, 0.02).texture; s.environment = this.env; s.environmentIntensity = 1;
    this.key = new THREE.DirectionalLight(0xffffff, 1.5); this.key.position.set(-3, 9, 5); this.key.castShadow = true; this.key.shadow.mapSize.set(1024, 1024); Object.assign(this.key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 22 }); this.key.shadow.radius = 9; this.key.shadow.blurSamples = 16; this.key.shadow.bias = -0.0006; this.key.shadow.intensity = 0.75; s.add(this.key, new THREE.HemisphereLight(0xffffff, 0x888888, 0.5));
    const R = 5, P = [], I = [], N = 14, w = 60; const prof = [[46, 0]]; for (let i = 0; i <= N; i++) { const a = i / N * Math.PI / 2; prof.push([-4.6 - Math.sin(a) * R, R - Math.cos(a) * R]); } prof.push([-9.6, 30]); prof.forEach(([z, y]) => P.push(-w, y, z, w, y, z)); for (let i = 0; i < prof.length - 1; i++) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); this.wall = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ roughness: 0.95, envMapIntensity: 0.55 })); this.wall.receiveShadow = true; s.add(this.wall);
    { const [c, x] = canvas(256, 256), gr = x.createRadialGradient(128, 128, 20, 128, 128, 126); gr.addColorStop(0, 'rgba(0,0,0,.62)'); gr.addColorStop(0.55, 'rgba(0,0,0,.34)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); this.ao = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 6.3).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: ctex(c), transparent: true, depthWrite: false, toneMapped: false })); this.ao.position.y = 0.006; }
    this.txt = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false })); this.txt.position.set(0, 3.1, -4.5); s.add(this.txt);
    this.turn = new THREE.Group(); s.add(this.turn); this.turn.add(this.ao); this.cam = new THREE.PerspectiveCamera(26, 1, 0.1, 120); this.yaw = 0.62; this.yawT = 0.62; this.lift = 0; this.cache = new Map(); this.wc = new THREE.Color(); this.slide = 0;
  }
  name(spec) { const [c, x] = canvas(2048, 900); x.fillStyle = spec.ink; x.textAlign = 'center'; x.textBaseline = 'middle'; const n = spec.name.length, sz = n > 2 ? 640 : 820; x.font = `400 ${sz}px 'Gasoek One','Pretendard',sans-serif`; const m = x.measureText(spec.name), up = m.actualBoundingBoxAscent, dn = m.actualBoundingBoxDescent; this.txtH = up + dn; this.txtR = (m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / this.txtH; x.fillText(spec.name, 1024, 450 + (up - dn) / 2); if (this.txt.material.map) this.txt.material.map.dispose(); this.txt.material.map = once(ctex(c, { aniso: 8 })); this.txt.material.needsUpdate = true; }
  show(spec, color, dir = 0) {
    let b = this.cache.get(spec.id); if (!b) { b = build(spec); this.cache.set(spec.id, b); while (this.cache.size > (this.keep || 4)) { const k = [...this.cache.keys()].find((k) => k !== spec.id && k !== this.id) ?? [...this.cache.keys()].find((k) => k !== spec.id); this.drop(k); } } if (this.car && this.car !== b) this.turn.remove(this.car); this.car = b; this.id = spec.id; this.spec = spec; this.turn.add(b); this.paint(color); const u = b.userData.mat.userData.u; u.uHead.value = 2.2; u.uTail.value = 1.2; this.name(spec); this.wall.material.color.set(spec.wall); this.wc.set(spec.wall); this.scene.background = this.wc.clone(); this.slide = dir * 9; this.ao.scale.set(spec.body.W / 1.9, 1, spec.body.L / 4.8); this.ao.position.z = (b.userData.S.zN + b.userData.S.zT) / 2; this.turn.position.z = 0;
  }
  trim() { const k = this.keep; this.keep = 1; for (const id of [...this.cache.keys()]) if (id !== this.id) this.drop(id); this.keep = k; }
  drop(k) { const old = this.cache.get(k); if (!old) return; this.cache.delete(k); if (old === this.car) this.turn.remove(old); old.traverse((o) => { if (o.geometry) o.geometry.dispose(); const m = o.material; if (m) { if (m.map) m.map.dispose(); const u = m.userData.u; if (u && u.uOrm) { u.uOrm.value.dispose(); u.uEm.value.dispose(); } m.dispose(); } }); }
  paint(c) { const m = this.car.userData.mat, u = m.userData.u; u.uPaint.value.set(c); if (m.userData.ext) m.userData.ext.color.set(c); }
  size(w, h, bottom) { this.w = w; this.h = h; this.bottom = bottom; const a = w / h; this.cam.aspect = a; this.cam.updateProjectionMatrix(); }
  tick(dt, t) {
    this.yaw = damp(this.yaw, this.yawT + Math.sin(t * 0.22) * 0.06, 6, dt); this.slide = damp(this.slide, 0, 7, dt); const a = this.w / this.h, ph = a < 0.9; this.turn.rotation.y = -Math.PI + this.yaw; this.turn.position.x = this.slide; const f = ph ? 40 : 26; if (this.cam.fov !== f) { this.cam.fov = f; this.cam.updateProjectionMatrix(); }
    const tf = Math.tan(f * Math.PI / 360), free = (this.h - this.bottom) / this.h, need = ph ? 5.3 : 6.4, dist = Math.max(need / (2 * tf * a), (ph ? 4.4 : 2.95) / (2 * tf * Math.max(free, 0.4)));
    // 차는 빈 자리의 아래쪽에, 이름은 위쪽에 오게 한다
    const camY = 1.5 + this.lift, nd = 1 - 2 * free * (ph ? 0.72 : 0.74), pitch = Math.atan2(0.62 - camY, dist) - Math.atan(nd * tf); this.cam.position.set(0, camY, dist); this.cam.rotation.set(pitch, 0, 0); const wd = dist + 4.5, vh = 2 * tf * wd, gh = Math.min(vh * free * (ph ? 0.36 : 0.5), 2 * tf * a * wd * 0.92 / this.txtR), W = gh * 2048 / this.txtH; this.txt.scale.set(W, W * 900 / 2048, 1); const nt = 1 - 2 * free * (ph ? 0.33 : 0.36); this.txt.position.y = camY + wd * Math.tan(pitch + Math.atan(nt * tf));
    if (this.car) for (const w of this.car.userData.wheels) w.userData.spin.rotation.x = this.slide * 1.2;
  }
}
