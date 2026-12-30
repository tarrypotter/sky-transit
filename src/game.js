import * as THREE from 'three';
import { clamp, lerp, damp, smooth, rng } from './util.js';
import { Stage, Cab, Saloon, ready, TA, TB } from './stage.js';
import { Run, limitsOf, boardsOf, limitAt, ato, KMH, advise } from './rules.js';
import { Weather } from './fx.js';
import { uIn } from './cab.js';
import { crowd } from './people.js';
import { U } from './sky.js';
import { DOORS, HALF, TOWN } from './line.js';

const V = () => new THREE.Vector3(), HEX = { A: '#f2b705', B: '#1f8a5f' }, INK = { A: '#17191b', B: '#ffffff' }, TAU = Math.PI * 2;
const DWELL = 6;
const clock0 = { dawn: 7 * 3600 + 40 * 60, day: 13 * 3600 + 10 * 60, dusk: 18 * 3600 + 5 * 60, night: 21 * 3600 + 20 * 60 };

export class Game {
  constructor(R, o) {
    this.R = R; this.o = o; this.st = new Stage(R, o); this.cam = this.st.cam; this.w = this.st.world; this.weather = new Weather(this.st.scene); this.cfg = {}; this.cabs = {}; this.sals = {}; this.view = 'chase'; this.yaw = 0; this.pit = 0; this.zoom = 1; this.shake = 0; this.dark = 0; this.pos = V(); this.look = V(); this.up = V(); this.fov = 60; this.t = 0; this.rand = rng(5); this.shot = null; this.ev = () => {}; this.snap = true; this.o1 = {}; this.o2 = {}; this.o3 = {}; this.speed = 1; this.mode = 'idle'; this.auto = false; this.k = 0;
    this.men = crowd(2, { seed: 4, vest: 1 }); this.men.count = 2; this.st.scene.add(this.men); this.wave = 0;
  }
  get L() { return this.w.line; }
  get hex() { return HEX[this.cfg.line]; }
  get ink() { return INK[this.cfg.line]; }
  /* 노선, 탈것, 시간, 계절, 날씨를 차린다. prog(0..1)으로 얼마나 왔는지 알린다 */
  async open(c, s, prog = () => {}) {
    const token = (this.token = {}), old = this.cfg, line = c.line !== old.line, sea = c.season !== old.season || (c.wet !== old.wet && c.season === 'winter'), kind = c.kind !== old.kind; this.cfg = { ...c }; const S = this.st, w = this.w;
    if (line || sea) { this.gone(); S.load(c.line, c.time, c.season, c.wet); this.Q = limitsOf(this.L); w.boards = boardsOf(this.Q); } else { if (c.time !== old.time || c.wet !== old.wet) S.look(c.time, c.season, c.wet); if (kind) this.gone(); }
    if (!this.me) { const lane = TA; this.me = S.fleet.make(c.kind, lane, 1); this.ot = [0, 1].slice(0, this.o.lite ? 1 : 2).map((i) => { const t = S.fleet.make(i ? 'bus' : 'train', TB, -1); t.wait = 0; t.stop = -1; return t; }); this.rig(); }
    this.mode = 'idle'; this.place(s); const need = Math.min(this.L.len, s + (this.o.lite ? 420 : 640)) - Math.max(0, s - 90); void need; let n = 0; const t0 = performance.now(); while (!w.update(s, { budget: 26, ahead: this.o.lite ? 420 : 620, back: 110 })) { if (this.token !== token) return false; prog(Math.min(0.92, w.chunks.size / (this.o.lite ? 9 : 13) * 0.92)); await new Promise((q) => setTimeout(q, 0)); if (++n > 900 || performance.now() - t0 > 25000) break; }
    this.frame(0.016); await this.warm(() => this.token !== token); if (this.token !== token) return false; prog(1); return true;
  }
  /* 셰이더와 그림을 미리 올려 둔다. 달리는 도중에 처음 그리면 그때 멈칫한다 */
  async warm(stop) {
    const { R, st: S } = this, P = S.post; try { if (P) { P.begin(); R.toneMapping = THREE.NoToneMapping; } await ready(R, S.scene, this.cam); } catch (e) { /* 그리면서 준비한다 */ } finally { R.setRenderTarget(null); R.toneMapping = THREE.ACESFilmicToneMapping; } if (stop()) return;
    const v = this.view, m = this.men.visible; for (const k of ['cab', 'seat', v === 'cab' || v === 'seat' ? 'chase' : v]) { this.view = k; this.shot = null; this.snap = true; this.camera(0.016); this.cabs1(0.016); this.men.visible = true; S.scene.updateMatrixWorld(true); this.render(); await new Promise((q) => setTimeout(q, 0)); if (stop()) break; } this.men.visible = m; this.view = v; this.shot = null; this.snap = true; this.snap2 = true;
  }
  gone() { if (!this.me) return; for (const k of ['cab', 'sal']) if (this[k]) { const g = k === 'cab' ? [this.cab.g] : this.sal.cars; g.forEach((q) => q.removeFromParent()); this[k] = null; } this.st.fleet.kill(); this.me = null; this.ot = []; }
  /* 운전석과 객실은 노선마다 한 벌 */
  rig() {
    const id = this.cfg.line, h = this.w.hue, bus = this.cfg.kind === 'bus'; for (const k of Object.keys(this.cabs)) if (k !== id) { for (const g of [this.cabs[k].g, ...this.sals[k].cars]) g.traverse((m) => { if (m.geometry) m.geometry.dispose(); if (m.material) { if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); delete this.cabs[k]; delete this.sals[k]; }
    this.cab = this.cabs[id] || (this.cabs[id] = new Cab(h)); this.sal = this.sals[id] || (this.sals[id] = new Saloon(h)); this.me.cars[0].g.add(this.cab.g); this.cab.g.position.set(bus ? -1.75 : 0, bus ? -0.42 : 0, 0); this.cab.g.visible = false; if (bus) { this.me.cars[1].g.add(this.sal.cars[1]); this.sal.cars[1].position.set(0, -0.62, 0); } else { this.sal.attach(this.me); this.sal.cars.forEach((g) => g.position.set(0, 0, 0)); } this.sal.show(false); this.inside = '';
  }
  led() { const e = this.L.st[this.run ? this.run.c.to : this.L.st.length - 1].name; this.st.fleet.setLed(e, this.cfg.kind === 'bus' ? '광역 전기버스' : '하늘열차'); }
  place(s) { const m = this.me; m.s = s; m.v = 0; m.door = [0, 0]; this.dA = 0; this.st.fleet.pose(m); this.ot.forEach((t, i) => { t.s = Math.min(this.L.len - 40, s + 260 + i * 430); t.v = 9; t.stop = -1; t.wait = 0; this.st.fleet.pose(t); }); this.st.traffic.reset(s, this.o.lite ? 14 : this.o.touch ? 26 : 34); this.snap = true; this.shot = null; }
  /* 운전하기 */
  drive(c, o) { this.mode = 'drive'; this.auto = false; this.speed = 1; this.run = new Run(this.L, this.Q, c, { wet: this.cfg.wet }, (k, d) => this.on(k, d)); this.place(this.run.s); this.dA = 1; this.setView(o && o.view || 'cab'); this.t0 = clock0[this.cfg.time]; this.led(); this.tellCab(true); }
  /* 구경하기: 끝까지 가면 처음으로 돌아온다 */
  watch(o = {}) { this.mode = 'watch'; const st = this.L.st, from = o.from ?? 0; this.run = new Run(this.L, this.Q, { id: 'W', route: this.cfg.line, from: Math.min(from, st.length - 2), to: st.length - 1 }, { wet: this.cfg.wet }, (k, d) => this.on(k, d)); this.run.auto = true; this.place(this.run.s); this.dA = 1; this.t0 = clock0[this.cfg.time]; this.setView(o.view || 'auto'); this.led(); this.tellCab(true); }
  on(k, d) { if (k === 'arrive' && !d.miss) { this.board = 0; this.bi = this.run.i; } if (k === 'wave') this.wave = 2.4; if (k === 'done' && this.mode === 'watch') { this.ev('loop'); return; } this.ev(k, d); }
  setView(v) { this.view = v; this.snap = true; this.yaw = this.pit = 0; this.zoom = 1; this.shot = null; }
  views() { return this.mode === 'drive' ? ['cab', 'chase', 'side', 'top'] : ['auto', 'chase', 'side', 'seat', 'cab', 'top', 'cut', 'free']; }
  drag(dx, dy) { const s = 0.0052; this.yaw -= dx * s; this.pit = clamp(this.pit + dy * s * 0.8, this.kind() === 'in' ? -0.5 : -0.75, this.kind() === 'in' ? 0.5 : 1.0); if (this.view === 'cab') this.yaw = clamp(this.yaw, -1.5, 1.5); this.idle = 0; }
  pinch(k) { this.zoom = clamp(this.zoom * k, 0.5, 2.4); }
  kind() { const v = this.shot ? this.shot.v : this.view; return v === 'cab' || v === 'seat' ? 'in' : 'out'; }
  update(dt) {
    this.t += dt; const n = this.speed, r = this.run, L = this.L; for (let i = 0; i < n; i++) { if (r && this.mode !== 'idle') { r.step(dt); this.me.s = r.s; this.me.v = r.v; } this.others(dt); } this.st.t = this.t; const m = this.me;
    if (r) { // 문: 여닫는 데 1.6초
      const g = r.door && r.v < 0.05 ? 1 : 0; this.dA = clamp((this.dA || 0) + Math.sign(g - this.dA) * dt * Math.max(1, n * 0.7) / 1.5, 0, 1); const e = smooth(0, 1, this.dA); m.door[0] = e; this.gates(r.i, e, 0); this.walkIn(dt); }
    // 달릴 때 살짝 흔들리고 굽이에서 기운다
    const a = L.at(m.s, this.o1), k = L.kAt(m.s), f = clamp(m.v / 20, 0, 1); this.k = damp(this.k, k, 3, dt); m.roll = damp(m.roll, clamp(-this.k * m.v * m.v * 0.012, -0.03, 0.03) + Math.sin(this.t * 5.3) * 0.0022 * f + Math.sin(this.t * 8.9 + 1) * 0.0014 * f, 8, dt); void a; const F = this.st.fleet; F.pose(m); for (const t of this.ot) F.pose(t); this.st.traffic.update(Math.min(0.1, dt * Math.min(2, n)), m.s, this.t); if (this.mode === 'drive' && r) this.crew(dt); else this.men.visible = false;
    this.tun = L.inTun(m.s + 14, 0) ? 1 : 0; this.dark = damp(this.dark, this.tun, 3.5, dt); this.w.update(m.s, { budget: this.speed > 2 ? 5.5 : 2.6, ahead: this.o.lite ? 460 : 760, back: 130 }); this.camera(dt); this.lights(dt); this.cabs1(dt);
    this.st.sky; this.tellCab();
  }
  /* 준비할 때 한 장면만 */
  frame(dt) { const F = this.st.fleet; F.pose(this.me); this.ot.forEach((t) => F.pose(t)); this.st.traffic.update(dt, this.me.s, this.t); this.camera(dt); this.lights(1); }
  others(dt) {
    const L = this.L, s = this.me.s; for (const t of this.ot) {
      if (t.s < s - 190 || t.s < 40) { const far = Math.max(...this.ot.map((q) => q.s), s + 520); t.s = far + 260 + this.rand() * 240; t.v = 12; t.stop = -1; t.wait = 0; t.hold = t.s > L.len - 40; t.g.visible = !t.hold; if (t.hold) { t.s = L.len + 200 + this.rand() * 260; } }
      if (t.s > L.len - 40) { t.s -= 12 * dt; t.g.visible = false; if (t.s <= L.len - 40) t.g.visible = true; continue; }
      let g = -1; for (let i = L.st.length - 1; i >= 0; i--) if (L.st[i].s < t.s + 0.5 && L.st[i].s > t.s - 500 && i !== t.stop) { g = i; break; }
      if (t.wait > 0) { t.wait -= dt; const e = smooth(DWELL, DWELL - 1.4, t.wait) * smooth(0.2, 1.6, t.wait); t.door[1] = e; t.e = e; t.v = 0; continue; } t.door[1] = 0; let d = g >= 0 ? t.s - L.st[g].s : 900; const lim = limitAt(this.Q, t.s); for (const q of this.ot) if (q !== t && q.s < t.s) d = Math.min(d, t.s - q.s - 60 > 0 ? t.s - q.s - 60 : 0.1); t.v = Math.max(0, t.v + ato({ v: t.v, d, lim, next: this.Q.filter((o) => o.s1 < t.s && t.s - o.s1 < 200).map((o) => ({ d: t.s - o.s1, v: o.v })) }) * dt); t.s -= t.v * dt; if (g >= 0 && t.s - L.st[g].s < 0.25 && t.v < 0.3) { t.stop = g; t.wait = DWELL; }
      const x = t.s - s; if (Math.abs(x) < 30 && (t.px || 99) > 0 && x <= 0) this.ev('cross'); t.px = x;
    }
  }
  gates(i, e) { const S = this.w.stops; if (!S) return; for (const [k, c] of S) { const a = k === i ? e : 0, t = this.ot.find((q) => q.wait > 0 && q.stop === k), b = t ? t.e || 0 : 0; if (Math.abs(c.gateO[0] - a) > 0.004 || Math.abs(c.gateO[1] - b) > 0.004) { c.gateO = [a, b]; c.gate(a, b); } } }
  /* 기다리던 사람들이 문으로 걸어 들어간다 */
  walkIn(dt) {
    if (this.board === undefined || this.board < 0) return; const c = this.w.stops && this.w.stops.get(this.bi); if (!c) { this.board = -1; return; } this.board += dt * Math.max(1, this.speed * 0.6); const m = c.wait, A = m.instanceMatrix.array, L = this.L, o = this.o2, q = c.st.s; if (!c.w0) c.w0 = A.slice(); let live = false;
    for (let i = 0; i < c.waitN; i++) { if (i % 3 === 0) continue; const x0 = c.w0[i * 16 + 12], z0 = c.w0[i * 16 + 14], y0 = c.w0[i * 16 + 13], t = this.board - 1.3 - (i % 5) * 0.32; if (t <= 0) { live = true; continue; } const d = DOORS[i % 6]; L.pt(q + d + ((i % 2) - 0.5) * 0.7, TA - 0.2, o); const D = Math.hypot(o.px - x0, o.pz - z0), p = clamp(t * 1.7 / Math.max(0.5, D), 0, 1); if (p < 1) live = true; const sc = 1; m.userData.put(i, lerp(x0, o.px, p), p >= 0.96 ? -60 : y0, lerp(z0, o.pz, p), Math.atan2(-(o.pz - z0), o.px - x0), sc, p < 0.96 ? 1 : 0); } m.instanceMatrix.needsUpdate = true; if (!live || this.board > 7) this.board = -1;
  }
  crew(dt) { const r = this.run, L = this.L, o = this.o2, j = r.jobs.find((q) => q.s > r.s - 20); this.wave = Math.max(0, this.wave - dt); this.men.visible = !!j; if (!j) return; for (let i = 0; i < 2; i++) { L.pt(j.s + i * 1.6, 8.32, o); this.men.userData.put(i, o.px, o.h + 0.02 + (this.wave > 0 ? Math.abs(Math.sin(this.t * 7 + i)) * 0.07 : 0), o.pz, o.a + (j.s > r.s ? Math.PI : 0) + (i ? 0.5 : -0.3), 1, 2); } }
  lights(dt) {
    const m = this.me, night = this.st.sky.night, on = Math.max(this.cfg.time === 'night' ? 1 : this.cfg.time === 'dusk' ? 0.4 : 0, this.dark), c = m.cars[0]; void night; U.uHL.value = damp(U.uHL.value, on * 0.9, 6, dt); const e = c.g.matrixWorld.elements; c.g.updateMatrixWorld(true); const f = c.half; U.uHLp.value.set(e[12] + e[0] * f + e[4] * 1.4, e[13] + e[1] * f + e[5] * 1.4, e[14] + e[2] * f + e[6] * 1.4); U.uHLf.value.set(e[0], e[1] - 0.03, e[2]); U.uHLr.value.set(e[8], e[9], e[10]);
    this.st.expK = lerp(1, this.cfg.time === 'night' ? 1 : 1.5, this.dark * (this.kind() === 'in' ? 1 : 0.7)); uIn.uDark.value = Math.max(this.cfg.time === 'night' ? 0.85 : this.cfg.time === 'dusk' ? 0.35 : 0, this.dark);
  }
  cabs1(dt) {
    const v = this.shot ? this.shot.v : this.view, m = this.me, bus = this.cfg.kind === 'bus'; if (v !== this.inside || this.snap2) { this.inside = v; this.snap2 = false; const c = v === 'cab', s = v === 'seat', x = s || (v === 'cut' && !bus); this.cab.g.visible = c; if (bus) this.sal.cars[1].visible = x; else this.sal.show(x); m.cars.forEach((q, i) => { const hide = bus ? (c && i === 0) || (s && i === 1) : (c && i === 0) || s; q.m.visible = !hide; q.un.visible = !hide || (s && !bus); }); m.gangs.forEach((q) => { q.m.visible = !s; }); this.cam.near = v === 'cut' ? 30 : c || s ? 0.06 : 0.25; this.cam.updateProjectionMatrix(); }
    if (v === 'cab') this.cab.update(dt, { notch: this.run ? (this.run.eb ? -4.9 : this.run.notch) : 0, wet: this.cfg.wet && this.cfg.season !== 'winter' ? 1 : 0, v: m.v, sky: this.st.sky, dark: uIn.uDark.value, night: 0 }); if (v === 'seat' || v === 'cut') this.sal.door(m.door[0], 0);
  }
  tellCab(force) {
    const r = this.run; if (!r || (!force && (this.tc = (this.tc || 0) + 1) % 6)) return; const v = this.shot ? this.shot.v : this.view, L = this.L; if (v === 'cab' || force) { const s = this.state(); this.cab.draw({ kmh: s.kmh, lim: s.lim, next: s.at ? L.st[r.i].name : L.st[r.next].name, at: s.at, dist: s.at ? '출발 준비' : s.dist >= 1000 ? (s.dist / 1000).toFixed(1) + ' km' : Math.max(0, Math.round(s.dist)) + ' m', sec: s.sec, notch: r.eb ? -4 : r.notch, door: r.door, clock: s.clock, hue: this.hex === HEX.B ? '#3fc78c' : this.hex, prog: s.prog, nx: s.nx ? `${Math.max(0, Math.round(s.nx.d / 10) * 10)} m 앞 ${s.nx.v}` : '' }); }
    const at = r.phase === 'ready' || r.phase === 'stop', key = r.i + '/' + at; if (key !== this.sk || force) { this.sk = key; const q = L.st[at ? r.i : r.next]; this.sal.draw({ hue: this.hex, ink: this.ink, at, next: q.name, en: q.en, end: L.st[r.c.to].name, side: '왼쪽 문' }); }
  }
  /* 화면에 보여 줄 값 */
  state() { const r = this.run, L = this.L; if (!r) return null; const at = r.phase !== 'run', a = L.st[r.i].s, b = r.goal(), nx = r.ahead(200), T = Math.floor(this.t0 + r.clock), h = Math.floor(T / 3600) % 24, mi = Math.floor(T / 60) % 60, z = (n) => String(n).padStart(2, '0'); return { at, phase: r.phase, kmh: r.v * KMH, lim: r.limit(), nx: nx && { d: nx.s0 - r.s, v: nx.v }, dist: b - r.s, sec: Math.round(r.par - r.leg), prog: at ? 0 : clamp((r.s - a) / (b - a), 0, 1), clock: z(h) + ':' + z(mi), notch: r.notch, eb: r.eb, i: r.i, next: r.next, name: L.st[r.next].name, here: L.st[r.i].name, adv: r.auto ? 0 : advise(r), door: r.door, auto: r.auto, s: r.s, grade: L.at(r.s, this.o3).gr }; }
  sound() { const r = this.run, L = this.L, s = this.me.s, a = r && r.v > 0.05 ? (r.eb ? -1 : r.notch / 4) : r && r.notch > 0 ? r.notch / 4 : 0; return { v: this.me.v * Math.min(1, this.speed), a: 0, power: a, k: this.k, tun: this.dark, inside: this.kind() === 'in', wet: this.cfg.wet && this.cfg.season !== 'winter' ? 1 : 0, town: 0.35 + 0.65 * L.mixZ(s, TOWN), bus: this.cfg.kind === 'bus', st: L.st.some((q) => Math.abs(q.s - s) < HALF) ? 1 : 0 }; }

  /* ── 카메라 ── */
  P(s, u, h, v) { const L = this.L, o = this.o2; L.pt(clamp(s, -150, L.len + 150), u, o); return v.set(o.px, o.h + h, o.pz); }
  G(s, u, h, v) { const L = this.L, o = this.o2; L.pt(clamp(s, -150, L.len + 150), u, o); return v.set(o.px, o.g + h, o.pz); }
  pick() {
    const L = this.L, s = this.me.s, r = this.run, d = r ? r.goal() - s : 999, at = r && (r.phase === 'ready' || r.phase === 'stop'), R = this.rand, last = this.shot && this.shot.k; let k; const riv = this.w.bridge(s + 60) || this.w.bridge(s + 10);
    if (L.inTun(s + 40, 30)) k = last === 'cab' ? 'seat' : 'cab'; else if (at) k = last === 'plat' ? 'front' : 'plat'; else if (riv) k = last === 'river' ? 'orbit' : 'river'; else if (d < 150 && d > 30) k = 'come'; else { const A = ['orbit', 'side', 'street', 'front', 'chase', 'seat', 'cab', 'high'].filter((q) => q !== last && q !== this.l2); k = A[Math.floor(R() * A.length)]; } this.l2 = last;
    const T = { cab: 'cab', seat: 'seat' }, z = { k, v: T[k] || 'out', t: 0, len: 7 + R() * 3, s: s + 34 + this.me.v * 2.4, side: R() < 0.5 ? -1 : 1, a: R() * TAU, i: r ? r.next : 0 }; if (k === 'plat') z.len = 5.5; if (k === 'come') { z.s = L.st[r.next].s; z.len = 14; } if (k === 'side' || k === 'street') { z.s = s + 26 + this.me.v * 3; z.len = 8; } if (k === 'river') { z.len = 10; const c = this.w.bridge(s + 60) || this.w.bridge(s + 10), o = this.o2; let best = 0; for (const sd of [1, -1]) for (let u = 36; u <= 90; u += 6) for (const e of [0, 10, -10, 20, -20, 32, -32]) { L.pt(c.s + e, 12 + sd * u, o); const r = L.river(o.px, o.pz, 0); if (r && r.d < -5 && u > Math.abs(best)) { best = sd * u; z.x = o.px; z.z = o.pz; z.y = r.w.lv + 3.2; } } if (!best) { z.k = k = 'orbit'; } z.s = c.s; } if (this.snapshot) this.snapshot(k); this.shot = z; this.snap = true;
  }
  camera(dt) {
    const L = this.L, m = this.me, s = m.s, p = this.pos, l = this.look, a = V(), b = V(); let fov = 58, tight = 0, sm = 0; const tall = this.cam.aspect < 0.8; let v = this.view; this.idle = (this.idle || 0) + dt;
    if (v === 'auto') { if (!this.shot || (this.shot.t += dt) > this.shot.len / Math.min(1.6, this.speed) || (this.shot.v === 'out' && ['side', 'street', 'come', 'river'].includes(this.shot.k) && s - this.shot.s > 70)) this.pick(); v = this.shot.k; } else this.shot = null; const q = this.shot || (this.fix || (this.fix = { t: 0, side: 1, a: 0, s: 0 }));
    const front = m.cars[0], bus = this.cfg.kind === 'bus';
    if (v === 'cab') { front.g.updateMatrixWorld(true); front.g.localToWorld(a.set((bus ? -1.75 : 0) + 3.42, 2.42 - (bus ? 0.42 : 0), 0)); const d = 26 + m.v * 1.5; this.P(s + m.half + d, TA, 2.0, b); if (this.snap) { p.copy(a); l.copy(b); } p.copy(a); l.x = damp(l.x, b.x, 9, dt); l.y = damp(l.y, b.y, 9, dt); l.z = damp(l.z, b.z, 9, dt); fov = tall ? 74 : 56; tight = 1; }
    else if (v === 'seat') { const c = m.cars[1]; c.g.updateMatrixWorld(true); const e = this.shot ? Math.sin(q.t * 0.12) * 0.2 - 0.25 : 0; const yw = e + this.yaw * 1.25, y0 = bus ? -0.62 : 0; c.g.localToWorld(p.set(-0.4, 2.40 + y0, 0.64)); c.g.localToWorld(l.set(-0.4 + Math.sin(-yw) * -9, 2.12 + y0 + this.pit * -9, 0.64 - Math.cos(yw) * 9)); fov = tall ? 76 : 62; tight = 2; }
    else if (v === 'chase' || v === 'high' || v === 'free' || v === 'orbit') { let D = v === 'high' ? 62 : v === 'orbit' ? 44 : v === 'free' ? 40 : 30, y = v === 'high' ? 0.62 : v === 'orbit' ? 0.24 : v === 'free' ? 0.35 : 0.26, ya = v === 'orbit' ? q.a + this.t * 0.07 : v === 'free' ? 0.7 : v === 'high' ? 0.5 : -0.24; if (tall) D *= 1.25; y = clamp(y + this.pit, 0.02, 1.42); ya += this.yaw * (v === 'free' ? 1.6 : 1.2); D /= this.zoom; const off = v === 'chase' ? 6 : 0; this.P(s + off, 12.2, 1.6, b); L.at(s, this.o3); const A = this.o3.a + Math.PI + ya; a.set(b.x + Math.cos(A) * Math.cos(y) * D, b.y + Math.sin(y) * D, b.z - Math.sin(A) * Math.cos(y) * D); const near = v === 'orbit' || v === 'chase' ? L.st.reduce((m, q) => Math.min(m, Math.abs(q.s - s)), 999) : 999; if (near < 62) { const k = smooth(62, 34, near); this.P(s - (v === 'chase' ? 25 : -20), -7.5 + this.yaw * 4, 4.2 + this.pit * 8, this.up); a.lerp(this.up, k); this.P(s + 6, 10.4, 1.7, this.up); b.lerp(this.up, k); } if (L.inTun(s, 25)) { this.P(s - 26, 12.2, 3.6, a); this.P(s + 20, 11, 1.6, b); } const fl = L.near(a.x, a.z, 40); if (fl) { const g = L.land(a.x, a.z, fl) + 1.4; if (a.y < g) a.y = g; } sm = v === 'free' ? 9 : 5; fov = 52; }
    else if (v === 'front') { this.P(s + m.half + 15, q.side > 0 ? 4.6 : 21, 2.4 + q.t * 0.25, a); this.P(s + 4, 11.4, 1.6, b); sm = 12; fov = 50; }
    else if (v === 'top') { this.P(s + 4, 12, tall ? 92 / this.zoom : 74 / this.zoom, a); this.P(s + 6, 12, 0, b); L.at(s, this.o3); a.x -= Math.cos(this.o3.a) * 7; a.z += Math.sin(this.o3.a) * 7; sm = 6; fov = 46; }
    else if (v === 'cut') { L.at(s + 1, this.o3); this.P(s - 32, tall ? 9.5 : 7.5, 2.7, a); this.P(s + 20, tall ? 9.5 : 7.5, tall ? 9.6 : 2.7, b); sm = 0; fov = (tall ? 38 : 32) / this.zoom; }
    else if (v === 'plat') { const i = this.run ? this.run.i : 0, S = L.st[i].s; this.P(S - 17 + q.t * 1.3, 7.2, 2.9, a); this.P(S + 7, 9.2, 1.9, b); fov = 60; }
    else if (v === 'come') { this.P(q.s + 15.5, 7.35, 2.8, a); this.P(Math.max(s + m.half, q.s - 40), 10.2, 1.7, b); fov = 46; }
    else if (v === 'river') { a.set(q.x, q.y + q.t * 0.12, q.z); this.P(s, 12, 2.6, b); fov = 37; }
    else if (v === 'street') { this.G(q.s, q.side > 0 ? 24.5 : -9.4, 1.75, a); this.P(s, 12, 1.2, b); fov = 54; }
    else { // side: 길가에서 지나가는 것을 본다. 지나가면 앞자리로 옮긴다
      if (!this.shot && (this.snap || s - q.s > 46 || s < q.s - 220 || (m.v < 0.1 && Math.abs(s - q.s) > 120))) { q.s = s + (m.v < 1 ? 22 : 34 + m.v * 2.6); q.side = -q.side; q.h = [2.4, 5.2, 9][Math.floor(this.rand() * 3)]; for (const w of L.st) if (Math.abs(w.s - q.s) < 32) q.s = w.s + 34; this.snap = true; } const tn = L.inTun(q.s, 20), h = q.h || 3.2; if (tn) this.P(q.s, 12.2, 3.9, a); else this.P(q.s, q.side > 0 ? 29 : -6.5, h, a); this.P(s + clamp(q.s - s, -m.half, m.half) * 0.6, 11, 1.5, b); fov = 44 / this.zoom; if (tall) fov *= 1.2; }
    if (!tight) { if (this.snap || !sm) { p.copy(a); l.copy(b); if (v !== 'chase' && v !== 'free') sm = 0; } else { p.x = damp(p.x, a.x, sm, dt); p.y = damp(p.y, a.y, sm, dt); p.z = damp(p.z, a.z, sm, dt); l.x = damp(l.x, b.x, sm * 1.6, dt); l.y = damp(l.y, b.y, sm * 1.6, dt); l.z = damp(l.z, b.z, sm * 1.6, dt); if (m.v > 6 && this.speed > 1) { p.lerp(a, 0.5); l.lerp(b, 0.5); } } } this.snap = false;
    const c = this.cam; c.position.copy(p); if (v === 'top') { L.at(s, this.o3); c.up.set(Math.cos(this.o3.a), 0.001, -Math.sin(this.o3.a)); } else c.up.set(0, 1, 0); c.lookAt(l); if (v === 'cab') { this.yw = damp(this.yw || 0, this.yaw, 12, dt); this.pt = damp(this.pt || 0, this.pit, 12, dt); if (this.idle > 2.2) { this.yaw = damp(this.yaw, 0, 3, dt); this.pit = damp(this.pit, 0, 3, dt); } c.rotateY(-0 + this.yw); c.rotateX(-0.055 - this.pt + (tall ? -0.06 : 0)); c.rotateZ(-m.roll * 0.6); const f = clamp(m.v / 22, 0, 1); c.position.y += Math.sin(this.t * 11) * 0.004 * f; }
    if (this.fov !== fov || this.lastF !== c.aspect) { this.fov = fov; this.lastF = c.aspect; c.fov = tall && !tight ? Math.min(76, fov * 1.3) : fov; c.updateProjectionMatrix(); } this.P(s + 10, 11, 0, this.st.focus); this.vel = this.vel || V(); L.at(s, this.o3); const run = tight || v === 'chase' ? m.v : 0; this.vel.set(this.o3.tx * run, 0, this.o3.tz * run); const cf = this.cfg, wea = cf.wet ? (cf.season === 'winter' ? 'snow' : 'rain') : cf.season === 'spring' && cf.time !== 'night' ? 'petal' : 'clear'; this.weather.u.inn.value = v === 'cab' ? 3.4 : v === 'seat' ? 3.0 : 1.2; this.weather.update(dt, c.position, this.vel, wea, cf.time === 'night' ? 0.15 : cf.time === 'day' ? 1 : 0.55, L.inTun(s, -5) && this.dark > 0.5 || (v === 'cut'));
  }
  render() { this.st.render(); }
  size(w, h) { this.st.size(w, h); this.lastF = 0; }
}
export { HEX, INK };
