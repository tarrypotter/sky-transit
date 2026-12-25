/* WebGL이 없는 기기용 간단 그림 — 같은 카메라와 노선 좌표를 2D로 투영한다 */
import * as THREE from './three.module.js';
import { DECK, ROAD, TRACK, RAIL_TOP } from './world.js';

export function createSoftRenderer(canvas) {
  const g = canvas.getContext('2d');
  let ratio = 1, W = 1, H = 1, get = null, night = 0;
  const v = new THREE.Vector3(), cam = new THREE.Vector3(), cv = new THREE.Vector3();
  const rnd = (n) => { const x = Math.sin(n * 127.1) * 43758.5; return x - Math.floor(x); };
  let C = null;
  const P = (x, y, z) => {
    v.set(x, y, z);
    cv.copy(v).applyMatrix4(C.matrixWorldInverse);
    if (cv.z > -0.5) return null;
    v.project(C);
    return [(v.x * 0.5 + 0.5) * W, (-v.y * 0.5 + 0.5) * H];
  };
  const poly = (pts, fill, stroke) => {
    if (pts.some((p) => !p)) return;
    g.beginPath();
    pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
    g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.stroke(); }
  };
  const at = (f, u, y) => P(f.p.x + f.side.x * u, y, f.p.z + f.side.z * u);
  const box = (f0, f1, u0, u1, y0, y1, front, side, top) => {
    const near = f0.p.distanceToSquared(cam) < f1.p.distanceToSquared(cam) ? [f0, f1] : [f1, f0];
    const [a, b] = near;
    const camU = (cam.x - a.p.x) * a.side.x + (cam.z - a.p.z) * a.side.z;
    if (camU < u0) poly([at(a, u0, y0), at(b, u0, y0), at(b, u0, y1), at(a, u0, y1)], side);
    if (camU > u1) poly([at(a, u1, y0), at(b, u1, y0), at(b, u1, y1), at(a, u1, y1)], side);
    if (cam.y > y1) poly([at(a, u0, y1), at(a, u1, y1), at(b, u1, y1), at(b, u0, y1)], top || side);
    if (cam.y < y0) poly([at(a, u0, y0), at(a, u1, y0), at(b, u1, y0), at(b, u0, y0)], side);
    poly([at(a, u0, y0), at(a, u1, y0), at(a, u1, y1), at(a, u0, y1)], front);
  };
  const seen = new Map();
  /* 굽은 곳에서 건물이 선로를 덮지 않게 */
  const clear = (line, k, sd, u, f) => {
    const key = `${line.len}:${k}:${sd}`;
    if (!seen.has(key)) {
      const x = f.p.x + f.side.x * u, z = f.p.z + f.side.z * u;
      let ok = true;
      for (let q = Math.max(0, k * 24 - 260); q < Math.min(line.len, k * 24 + 260) && ok; q += 10) {
        const p = line.pos(q);
        if (Math.hypot(p.x + f.side.x * 11 - x, p.z + f.side.z * 11 - z) < 27) ok = false;
      }
      seen.set(key, ok);
    }
    return seen.get(key);
  };
  const SKY = {
    day: ['#4f9ed6', '#cfe8f4', '#6f9a63', '#8fb0c4', '#6c8ea6'],
    sunset: ['#3b3f7a', '#f2a36c', '#5b6b4c', '#8a6f86', '#64506e'],
    night: ['#050b18', '#17284a', '#16241f', '#1b2a44', '#131f36'],
  };
  return {
    soft: true,
    domElement: canvas,
    capabilities: { getMaxAnisotropy: () => 1 },
    shadowMap: {},
    getContext: () => g,
    setPixelRatio(r) { ratio = Math.min(r, 1.5); },
    setSize(w, h) { W = Math.round(w * ratio); H = Math.round(h * ratio); canvas.width = W; canvas.height = H; },
    setSource(fn) { get = fn; },
    render(scene, camera) {
      C = camera;
      camera.updateMatrixWorld();
      camera.getWorldPosition(cam);
      const src = get && get();
      if (!src) return;
      const { line, stations, vehicles, time, s, mark } = src;
      const pal = SKY[time] || SKY.day;
      night = time === 'night' ? 1 : 0;
      const hz = P(cam.x + camera.getWorldDirection(new THREE.Vector3()).x * 4000, 0, cam.z + camera.getWorldDirection(new THREE.Vector3()).z * 4000);
      const hy = hz ? Math.max(-H, Math.min(H * 2, hz[1])) : -10;
      const sk = g.createLinearGradient(0, Math.min(0, hy - H * 0.6), 0, Math.max(1, hy));
      sk.addColorStop(0, pal[0]); sk.addColorStop(1, pal[1]);
      g.fillStyle = sk; g.fillRect(0, 0, W, H);
      g.fillStyle = pal[2]; g.fillRect(0, hy, W, Math.max(0, H - hy));
      const from = Math.max(0, s - 70), to = Math.min(line.len, s + 460);
      const fr = [];
      for (let q = from; q < to; q += Math.abs(q - s - 14) < 26 ? 1.5 : q - s < 120 ? 6 : 14) fr.push(Object.assign(line.frame(q), { s: q }));
      const parts = [];
      for (let i = 0; i < fr.length - 1; i++) {
        const a = fr[i], b = fr[i + 1];
        parts.push([a.p.distanceTo(cam), () => {
          const q = (u0, u1, y, c) => poly([at(a, u0, y), at(a, u1, y), at(b, u1, y), at(b, u0, y)], c);
          q(ROAD.z0, ROAD.z1, 0, night ? '#1b2029' : '#4a5058');
          if (Math.floor(a.s / 6) % 2) q(-0.9, -0.6, 0.02, '#e8e3c8');
          q(ROAD.z1, DECK.z1 + 1, 0, night ? '#252c35' : '#8b9196');
          box(a, b, DECK.z0, DECK.z1, DECK.y - 0.7, DECK.y, '#59636c', '#7d8890', night ? '#2a323a' : '#69747d');
          for (const t of [TRACK.a, TRACK.b]) for (const o of [-0.72, 0.72]) q(t + o - 0.07, t + o + 0.07, RAIL_TOP, '#cfd9df');
          const wall = 'rgba(170,215,230,0.20)';
          poly([at(a, DECK.z0, DECK.y), at(b, DECK.z0, DECK.y), at(b, DECK.z0, DECK.y + 1.5), at(a, DECK.z0, DECK.y + 1.5)], wall);
          poly([at(a, DECK.z1, DECK.y), at(b, DECK.z1, DECK.y), at(b, DECK.z1, DECK.y + 1.5), at(a, DECK.z1, DECK.y + 1.5)], wall);
        }]);
      }
      for (let k = Math.floor(from / 24); k * 24 < to; k++) {
        for (const sd of [-1, 1]) {
          const r = rnd(k * 2 + (sd > 0 ? 1 : 0));
          if (r < 0.3) continue;
          const f0 = line.frame(k * 24), f1 = line.frame(Math.min(line.len, k * 24 + 13 + r * 6));
          const u = sd < 0 ? -(26 + r * 26) : 34 + r * 26, w = 13 + r * 9, h = 7 + rnd(k + 3 * sd) * 30;
          const c = sd < 0 ? [u - w, u] : [u, u + w];
          if (!clear(line, k, sd, (c[0] + c[1]) / 2, f0)) continue;
          const mu = (c[0] + c[1]) / 2;
          parts.push([Math.hypot(f0.p.x + f0.side.x * mu - cam.x, f0.p.z + f0.side.z * mu - cam.z) + 12, () => {
            box(f0, f1, c[0], c[1], 0, h, pal[3], pal[4], pal[4]);
          }]);
        }
      }
      if (mark !== null && mark !== undefined && mark > from && mark < to) {
        const f0 = line.frame(mark), f1 = line.frame(Math.min(line.len, mark + 0.6)), d = f0.p.distanceTo(cam);
        parts.push([d - 16, () => {
          poly([at(f0, TRACK.a - 1.3, RAIL_TOP + 0.03), at(f0, TRACK.a + 1.3, RAIL_TOP + 0.03), at(f1, TRACK.a + 1.3, RAIL_TOP + 0.03), at(f1, TRACK.a - 1.3, RAIL_TOP + 0.03)], '#ffc531');
          box(f0, f1, TRACK.a - 2.0, TRACK.a - 1.9, DECK.y, DECK.y + 2, '#18222b', '#18222b');
          box(f0, f1, TRACK.a - 2.35, TRACK.a - 1.55, DECK.y + 1.9, DECK.y + 2.7, '#ffc531', '#d79f16');
        }]);
      }
      stations.forEach((st) => {
        if (st.s < from - 20 || st.s > to) return;
        for (let j = -3; j < 3; j++) {
          const f0 = line.frame(Math.max(0, st.s + j * 6)), f1 = line.frame(Math.min(line.len, st.s + j * 6 + 6));
          parts.push([f0.p.distanceTo(cam) - 2, () => {
            box(f0, f1, DECK.z1 - 0.4, DECK.z1 + 3.2, DECK.y, DECK.y + 0.9, '#dfe6ea', '#aeb9c1', '#eef3f5');
            box(f0, f1, DECK.z0 - 0.6, DECK.z1 + 3.4, DECK.y + 5.3, DECK.y + 5.7, '#2a8ea5', '#1c6f83', '#3fb6cf');
            if (j === 2) {
              const p = at(f1, DECK.z1 + 1.4, DECK.y + 3.4);
              if (p) {
                const d = f1.p.distanceTo(cam), z = Math.max(9, Math.min(34, 560 / d)) * ratio;
                g.font = `800 ${z}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
                const w = g.measureText(st.name).width + z;
                g.fillStyle = '#0d2a38'; g.fillRect(p[0] - w / 2, p[1] - z * 0.8, w, z * 1.6);
                g.fillStyle = '#fff'; g.fillText(st.name, p[0], p[1]);
              }
            }
          }]);
        }
      });
      vehicles.forEach((o) => {
        if (!o.group.visible || Math.abs(o.s - s) > 400) return;
        const f0 = line.frame(Math.max(0, o.s - o.len / 2)), f1 = line.frame(Math.min(line.len, o.s + o.len / 2));
        const d = line.frame(o.s).p.distanceTo(cam);
        if (d < o.len * 0.75 && cam.y < DECK.y + 5) return;
        parts.push([d - 6, () => {
          box(f0, f1, o.u - 1.3, o.u + 1.3, RAIL_TOP, RAIL_TOP + 1.2, '#f3f6f8', '#e3eaee', '#dfe6ea');
          box(f0, f1, o.u - 1.3, o.u + 1.3, RAIL_TOP + 1.2, RAIL_TOP + 2.2, '#173240', night ? '#ffe3ae' : '#1d4152', '#dfe6ea');
          box(f0, f1, o.u - 1.3, o.u + 1.3, RAIL_TOP + 2.2, RAIL_TOP + 2.9, '#f3f6f8', '#e3eaee', '#ffffff');
        }]);
      });
      parts.sort((a, b) => b[0] - a[0]).forEach((p) => p[1]());
    },
  };
}
