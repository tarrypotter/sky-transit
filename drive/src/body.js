import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { clamp, lerp, smooth, curve, TAU } from './util.js';
import { canvas, ctex, FONT, once } from './tex.js';
import { patch, U } from './sky.js';

/* 겉모습은 모두 직접 만든 모양이다. 옆선, 너비, 단면을 곡선으로 정하고 이어 붙인다. */
const AT = { W: 2048, H: 1024, side: [0, 0, 1536, 560], top: [0, 568, 1536, 448], front: [1544, 0, 500, 500], back: [1544, 512, 500, 500] };

export function shape(b) { // 치수에서 곡선 만들기
  const zf = -b.wb / 2, zr = b.wb / 2, zN = zf - b.fo, zT = zN + b.L, w2 = b.W / 2;
  const S = { b, zf, zr, zN, zT, w2 };
  const pz = (v) => (typeof v === 'string' ? { n: zN, t: zT, f: zf, r: zr }[v[0]] + parseFloat(v.slice(1) || 0) : v);
  S.top = curve(b.top.map(([z, y]) => [pz(z), y])); S.roof = curve(b.roof.map(([z, y]) => [pz(z), y]));
  S.gz0 = pz(b.roof[0][0]); S.gz1 = pz(b.roof[b.roof.length - 1][0]);
  const pn = b.nose || 0.5, pt = b.tail || 0.35, nk = b.noseW || 0.8, tk = b.tailW || 0.86, ex = b.planExp || 2.4;
  S.w = (z) => { let k = 1; if (z < zN + pn) k = lerp(nk, 1, Math.pow(1 - Math.pow(1 - clamp((z - zN) / pn, 0, 1), ex), 1 / ex)); if (z > zT - pt) k = Math.min(k, lerp(tk, 1, Math.pow(1 - Math.pow(1 - clamp((zT - z) / pt, 0, 1), ex), 1 / ex))); const taper = lerp(1, b.wasp || 1, Math.exp(-Math.pow((z - (zf + zr) / 2) / 0.75, 2))); return w2 * k * taper; };
  const bf = b.noseLow || 0.24, br = b.tailLow || 0.3;
  S.arch = b.R * 1.09;
  S.bot = (z) => { let y = b.sill; y = lerp(y, bf, 1 - smooth(zN, zf - S.arch * 0.9, z)); y = lerp(y, br, smooth(zr + S.arch * 0.9, zT, z)); for (const c of [zf, zr]) { const d = Math.abs(z - c); if (d < S.arch) y = Math.max(y, b.R + Math.sqrt(S.arch * S.arch - d * d) - 0.0); } return y; };
  S.flare = (z) => (b.flareF ?? 0.03) * Math.exp(-Math.pow((z - zf) / (b.R * 1.5), 2)) + (b.flareR ?? 0.04) * Math.exp(-Math.pow((z - zr) / (b.R * 1.6), 2));
  S.fend = (z) => (b.fendF || 0) * Math.exp(-Math.pow((z - zf) / 0.55, 2)) + (b.fendR || 0) * Math.exp(-Math.pow((z - zr) / 0.6, 2));
  return S;
}
const bez = (P, t) => { // 부드러운 단면 (균등 B-스플라인)
  const n = P.length - 1, f = t * n, i = Math.min(Math.floor(f), n - 1), u = f - i, g = (k) => P[clamp(k, 0, n)]; const a = k3(1 - u) / 6, b = (3 * u * u * u - 6 * u * u + 4) / 6, c = (-3 * u * u * u + 3 * u * u + 3 * u + 1) / 6, d = u * u * u / 6; const p0 = i === 0 ? [2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]] : g(i - 1), p3 = i === n - 1 ? [2 * P[n][0] - P[n - 1][0], 2 * P[n][1] - P[n - 1][1]] : g(i + 2);
  return [a * p0[0] + b * g(i)[0] + c * g(i + 1)[0] + d * p3[0], a * p0[1] + b * g(i)[1] + c * g(i + 1)[1] + d * p3[1]];
};
const k3 = (x) => x * x * x;
export function section(S, z, t) {
  const b = S.b, w = S.w(z), y0 = S.bot(z), y1 = Math.max(S.top(z), y0 + 0.03), h = y1 - y0, fl = S.flare(z), fe = S.fend(z), sh = b.shoulder || 0.93, ty = (v) => y0 + h * v;
  const cr = b.crown ?? 0.035;
  return bez([[w * 0.93, y0], [w * 0.985 + fl * 0.7, ty(0.1)], [w + fl, ty(0.36)], [w * (b.mid || 0.985) + fl * 0.8, ty(0.62)], [w * lerp(1, sh, 0.35) + fl * 0.6, ty(0.86) + fe * 0.5], [w * sh * 0.97 + fl * 0.2, y1 + fe * 1.1], [w * 0.66, y1 + cr * 0.35 + fe * 0.35], [w * 0.33, y1 + cr * 0.85], [0, y1 + cr]], t);
}
export function gsection(S, z, t) {
  const b = S.b, yb = S.top(z) + (b.crown ?? 0.035) * 0.2, yr = Math.max(S.roof(z), yb + 0.004), h = yr - yb, xb = S.w(z) * (b.shoulder || 0.93) * (b.gb || 0.95), hh = b.H - S.top(0), xr = lerp(xb, b.roofW / 2, clamp(h / hh, 0, 1)), k = clamp(h / 0.3, 0, 1);
  const cc = (b.crownR ?? 0.05) * clamp(h / 0.4, 0, 1);
  return bez([[xb, yb], [lerp(xb, xr, 0.4), yb + (h - cc) * 0.42], [lerp(xb, xr, 0.86), yb + (h - cc) * 0.86], [xr - 0.05 * k, yb + h - cc * 0.8], [xr * 0.62, yr - cc * 0.22], [xr * 0.3, yr], [0, yr]], t);
}

const UVR = (r, uv, i, u, v) => { uv[i * 2] = (AT[r][0] + clamp(u, 0.004, 0.996) * AT[r][2]) / AT.W; uv[i * 2 + 1] = 1 - (AT[r][1] + clamp(v, 0.007, 0.993) * AT[r][3]) / AT.H; };
const uvFor = (S, r, uv, i, x, y, z) => { x = Math.abs(x); if (r === 'side') UVR(r, uv, i, (z - S.zN) / S.b.L, 1 - y / 2.05); else if (r === 'top') UVR(r, uv, i, (z - S.zN) / S.b.L, x / 1.1); else UVR(r, uv, i, x / 1.1, 1 - y / 2.05); };
/* 옆·위·앞·뒤에서 그린 그림을 입힌다. 경계가 격자선을 따라가도록 줄 단위로 나눈다 */
function loft(S, sec, zs, nt, keep) {
  const m = nt + 1, N = zs.length, P = new Float32Array(N * m * 3), ix = [];
  zs.forEach((z, i) => { for (let j = 0; j <= nt; j++) { const p = sec(S, z, j / nt); P.set([p[0], p[1], z], (i * m + j) * 3); } });
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < nt; j++) { const a = i * m + j; ix.push(a, a + 1, a + m, a + 1, a + m + 1, a + m); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(ix); g.computeVertexNormals(); const n = g.attributes.normal;
  for (let i = 0; i < N; i++) { const a = i * m + nt, y = n.getY(a), z = n.getZ(a), l = Math.hypot(y, z) || 1; n.setXYZ(a, 0, y / l, z / l); }
  const fn = (i, j) => { const o = [0, 0, 0]; for (const a of [i * m + j, i * m + j + 1, (i + 1) * m + j, (i + 1) * m + j + 1]) { o[0] += n.getX(a); o[1] += n.getY(a); o[2] += n.getZ(a); } const l = Math.hypot(...o) || 1; return o.map((v) => v / l); };
  let mid = 0; while (zs[mid] < (zs[0] + zs[N - 1]) / 2) mid++; let jt = 0; while (jt < nt && fn(mid, jt)[1] < 0.62) jt++;
  const end = zs.map((z, i) => { if (i >= N - 1 || sec !== section) return 0; let a = 0, b = 0; for (let j = 1; j < jt; j++) { const q = fn(i, j); a += Math.abs(q[0]); b += Math.abs(q[2]); } return b > a ? (i < N / 2 ? 1 : 2) : 0; });
  const op = [], on = [], uv = [];
  for (const sg of [1, -1]) for (let i = 0; i < N - 1; i++) for (let j = 0; j < nt; j++) {
    if (keep && !keep((zs[i] + zs[i + 1]) / 2, (j + 0.5) / nt)) continue; const f = fn(i, j); let r = j >= jt ? 'top' : 'side'; if (end[i]) r = f[1] > 0.5 ? 'top' : end[i] === 1 ? 'front' : 'back'; else if (r === 'top' && f[1] < 0.42 && sec === section) r = f[2] < 0 ? 'front' : 'back'; if (S.b.vback && sec !== section && f[2] > 0.7) r = 'back';
    const a = i * m + j, q = sg > 0 ? [a, a + 1, a + m, a + 1, a + m + 1, a + m] : [a, a + m, a + 1, a + 1, a + m, a + m + 1];
    for (const v of q) { const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2]; op.push(x * sg, y, z); on.push(n.getX(v) * sg, n.getY(v), n.getZ(v)); uvFor(S, r, uv, uv.length / 2, x, y, z); }
  }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(op, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(on, 3)); o.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); return o;
}
function project(g0, S, r) { const g = g0.toNonIndexed(), p = g.attributes.position, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) uvFor(S, r, uv, i, p.getX(i), p.getY(i), p.getZ(i)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g; }

/* ── 겉면 그림 ── */
export function skin(spec, S, lod = 0) {
  const k = lod ? 0.5 : 1, mk = (k) => { const [c, x] = canvas(AT.W * k, AT.H * k); x.scale(k, k); return [c, x]; };
  const [c, x] = mk(k), [c2, o] = mk(k * (skin.lite ? 0.5 : 1)), [c3, e] = mk(k * (skin.lite ? 0.5 : 1)), b = S.b, L = b.L, H = 2.05;
  x.fillStyle = '#fff'; x.fillRect(0, 0, AT.W, AT.H); o.fillStyle = 'rgb(255,60,30)'; o.fillRect(0, 0, AT.W, AT.H); e.fillStyle = '#000'; e.fillRect(0, 0, AT.W, AT.H);
  const V = { side: (z, y) => [AT.side[0] + (z - S.zN) / L * AT.side[2], AT.side[1] + (1 - y / H) * AT.side[3]], top: (z, a) => [AT.top[0] + (z - S.zN) / L * AT.top[2], AT.top[1] + a / 1.1 * AT.top[3]], front: (a, y) => [AT.front[0] + a / 1.1 * AT.front[2], AT.front[1] + (1 - y / H) * AT.front[3]], back: (a, y) => [AT.back[0] + a / 1.1 * AT.back[2], AT.back[1] + (1 - y / H) * AT.back[3]] };
  const sc = { side: AT.side[2] / L, top: AT.top[2] / L, front: AT.front[2] / 1.1, back: AT.back[2] / 1.1 };
  const clip = (v, f) => { const r = AT[v]; for (const q of [x, o, e]) { q.save(); q.beginPath(); q.rect(...r); q.clip(); } f(); for (const q of [x, o, e]) q.restore(); };
  const path = (q, v, pts, closed, round) => { q.beginPath(); const P = pts.map((p) => V[v](p[0], p[1])); if (round) { const n = P.length, M = (a, d) => [(a[0] + d[0]) / 2, (a[1] + d[1]) / 2]; if (closed) { const s = M(P[n - 1], P[0]); q.moveTo(...s); for (let i = 0; i < n; i++) q.quadraticCurveTo(...P[i], ...M(P[i], P[(i + 1) % n])); } else { q.moveTo(...P[0]); for (let i = 1; i < n - 1; i++) q.quadraticCurveTo(...P[i], ...(i === n - 2 ? P[n - 1] : M(P[i], P[i + 1]))); } } else P.forEach((p, i) => (i ? q.lineTo(...p) : q.moveTo(...p))); if (closed) q.closePath(); };
  const G = { // 재질: [paint, rough, metal]
    fill(v, pts, col, m, r = 0) { path(x, v, pts, 1, r); x.fillStyle = col; x.fill(); path(o, v, pts, 1, r); o.fillStyle = `rgb(${m[0] * 255},${m[1] * 255},${m[2] * 255})`; o.fill(); path(e, v, pts, 1, r); e.fillStyle = '#000'; e.fill(); },
    line(v, pts, w, col, m, r = 0) { for (const [q, s] of [[x, col], [o, m && `rgb(${m[0] * 255},${m[1] * 255},${m[2] * 255})`]]) { if (!s) continue; path(q, v, pts, 0, r); q.lineWidth = w * sc[v]; q.lineCap = 'round'; q.lineJoin = 'round'; q.strokeStyle = s; q.stroke(); } },
    glow(v, pts, w, col, closed, r = 0) { path(e, v, pts, closed, r); if (closed) { e.fillStyle = col; e.fill(); } if (w) { e.lineWidth = w * sc[v]; e.lineCap = 'round'; e.lineJoin = 'round'; e.strokeStyle = col; e.stroke(); } },
    cut(v, pts, r = 0) { G.line(v, pts, 0.014, 'rgba(12,12,14,.35)', null, r); G.line(v, pts, 0.006, 'rgba(5,5,6,.95)', [0.1, 0.9, 0], r); },
    slats(v, pts, r, n, dir, col) { x.save(); path(x, v, pts, 1, r); x.clip(); const xs = pts.map((p) => V[v](...p)); const a = Math.min(...xs.map((p) => p[0])), d = Math.max(...xs.map((p) => p[0])), t = Math.min(...xs.map((p) => p[1])), u = Math.max(...xs.map((p) => p[1])); x.strokeStyle = col; x.lineWidth = 2; for (let i = 1; i < n; i++) { const q = i / n; x.beginPath(); if (dir === 'h') { x.moveTo(a, lerp(t, u, q)); x.lineTo(d, lerp(t, u, q)); } else if (dir === 'v') { x.moveTo(lerp(a, d, q), t); x.lineTo(lerp(a, d, q), u); } else { x.moveTo(lerp(a - (u - t), d, q), u); x.lineTo(lerp(a, d + (u - t), q), t); } x.stroke(); } x.restore(); },
    x, o, e, V, sc,
  };
  const GLASS = ['#0a0d10', [0, 0.06, 0.0]], BLK = ['#0c0d0e', [0, 0.35, 0.1]], MAT = ['#17181a', [0, 0.85, 0]], CHR = ['#d9dde0', [0, 0.16, 1]];
  Object.assign(G, { GLASS, BLK, MAT, CHR });
  const tz = (v) => (typeof v === 'string' ? { n: S.zN, t: S.zT, f: S.zf, r: S.zr }[v[0]] + parseFloat(v.slice(1) || 0) : v), Zs = (pts) => pts.map(([z, y]) => [tz(z), y]);
  G.Zs = Zs; G.tz = tz; const q = spec.skin;
  clip('top', () => { // 앞유리, 지붕, 뒷유리
    const ga = S.gz0, gb = S.gz1, wsT = tz(q.ws || 0), rwT = tz(q.rw || 0), RW = b.roofW / 2, edge = (z) => { const f = clamp((z - ga) / (wsT - ga), 0, 1); return lerp(S.w(ga) * (b.shoulder || 0.93) * (b.gb || 0.95) - 0.10, RW - 0.09, f); }, edgeR = (z) => { const f = clamp((gb - z) / (gb - rwT), 0, 1); return lerp(S.w(gb) * (b.shoulder || 0.93) * (b.gb || 0.95) - 0.16, RW - 0.13, f); };
    if (!q.open) { const P = []; for (let i = 0; i <= 8; i++) { const z = lerp(ga + 0.02, wsT, i / 8); P.push([z, edge(z)]); } G.fill('top', [[ga - 0.03, -0.1], [ga - 0.03, edge(ga) + 0.02], ...P, [wsT + 0.02, -0.1]], ...BLK); G.fill('top', [[ga + 0.05, -0.1], ...P.slice(1).map(([z, a]) => [z - 0.0, a - 0.035]), [wsT - 0.03, -0.1]], ...GLASS);
      const R = []; for (let i = 0; i <= 8; i++) { const z = lerp(rwT, gb - 0.02, i / 8); R.push([z, edgeR(z)]); } if (!q.noRear) { G.fill('top', [[rwT - 0.02, -0.1], ...R, [gb + 0.02, -0.1]], ...BLK); G.fill('top', [[rwT + 0.03, -0.1], ...R.map(([z, a]) => [z + 0.0, a - 0.035]), [gb - 0.06, -0.1]], ...GLASS); }
      if (q.roofGlass) G.fill('top', [[wsT + 0.05, -0.1], [wsT + 0.05, RW - 0.13], [rwT - 0.06, RW - 0.14], [rwT - 0.06, -0.1]], ...GLASS); if (q.roofCol) G.fill('top', [[wsT + 0.02, -0.1], [wsT + 0.02, RW + 0.1], [rwT - 0.02, RW + 0.1], [rwT - 0.02, -0.1]], ...q.roofCol); }
    // 보닛 선
    const hz = tz(q.hood || 'n0.25'); G.cut('top', [[ga - 0.04, 0], [ga - 0.05, S.w(ga) * 0.80], [lerp(ga, hz, 0.5), S.w(lerp(ga, hz, 0.5)) * 0.80], [hz + 0.12, S.w(hz) * 0.72], [hz, 0]], 1);
    G.cut('top', [[gb + 0.05, 0], [gb + 0.05, S.w(gb) * 0.74], [S.zT - 0.12, S.w(S.zT - 0.12) * 0.76], [S.zT - 0.05, 0]]);
  });
  clip('side', () => {
    if (q.clad) { const n = 240, P = []; for (let i = 0; i <= n; i++) { const z = lerp(S.zN, S.zT, i / n), a = Math.min(Math.abs(z - S.zf), Math.abs(z - S.zr)); P.push([z, S.bot(z) + (a < S.arch * 1.01 ? -1 : q.clad)]); } G.fill('side', [[S.zN - 0.1, 0], ...P, [S.zT + 0.1, 0]], ...MAT); for (const zc of [S.zf, S.zr]) { const A = []; for (let i = 0; i <= 24; i++) { const an = Math.PI * i / 24; A.push([zc + Math.cos(an) * (S.arch + 0.055 + q.clad * 0.12), b.R + Math.sin(an) * (S.arch + 0.055 + q.clad * 0.12)]); } G.fill('side', [[zc + S.arch + 0.1, 0], ...A, [zc - S.arch - 0.1, 0]], ...MAT); } }
    else { const P = []; for (let i = 0; i <= 240; i++) { const z = lerp(S.zN, S.zT, i / 240), a = Math.min(Math.abs(z - S.zf), Math.abs(z - S.zr)); P.push([z, S.bot(z) + (a < S.arch * 1.01 ? -1 : 0.045)]); } G.fill('side', [[S.zN - 0.1, 0], ...P, [S.zT + 0.1, 0]], ...BLK); }
    if (q.dlo && !q.open) { const D = Zs(q.dlo); if (q.trim) G.line('side', [...D, D[0], D[1]], 0.045, q.trim === 'chrome' ? CHR[0] : BLK[0], q.trim === 'chrome' ? CHR[1] : BLK[1], 0); G.fill('side', D, ...BLK); const cx = D.reduce((a, p) => a + p[0], 0) / D.length, cy = D.reduce((a, p) => a + p[1], 0) / D.length; G.fill('side', D.map(([z, y]) => [z + clamp(cx - z, -0.03, 0.03), y + clamp(cy - y, -0.022, 0.022)]), ...GLASS); for (const zz of q.pillars || []) { const z = tz(zz), Y = []; D.forEach((p, i) => { const n = D[(i + 1) % D.length]; if ((p[0] - z) * (n[0] - z) <= 0 && p[0] !== n[0]) Y.push(lerp(p[1], n[1], (z - p[0]) / (n[0] - p[0]))); }); if (Y.length > 1) { const lo = Math.min(...Y), hi = Math.max(...Y); G.fill('side', [[z - 0.03, lo], [z - 0.012, hi], [z + 0.038, hi], [z + 0.022, lo]], ...BLK); } } /* 창 안쪽만 */ }
    for (const d of q.doors || []) G.cut('side', Zs(d), 1);
    for (const [zz, y] of q.handles || []) { const z = tz(zz); if (q.flush) { G.line('side', [[z - 0.09, y], [z + 0.09, y]], 0.03, 'rgba(0,0,0,.35)'); G.line('side', [[z - 0.085, y], [z + 0.085, y]], 0.018, '#e9e9e9'); } else { G.line('side', [[z - 0.08, y - 0.012], [z + 0.08, y - 0.012]], 0.034, 'rgba(0,0,0,.45)'); G.line('side', [[z - 0.09, y], [z + 0.09, y]], 0.02, ...(q.trim === 'chrome' ? CHR : ['#fff'])); } }
  });
  q.draw(G, S, clip);
  return { map: once(ctex(c, { aniso: 8 })), orm: once(ctex(c2, { linear: 1, aniso: 4 })), em: once(ctex(c3, { linear: 1 })) };
}
export function paintMat(tx, col, o = {}) {
  const u = { uPaint: { value: new THREE.Color(col) }, uFlake: { value: o.flake || 0 }, uOrm: { value: tx.orm }, uEm: { value: tx.em }, uHead: { value: 0 }, uTail: { value: 0 }, uTurn: { value: new THREE.Vector2() } };
  const m = patch(new THREE.MeshPhysicalMaterial({ map: tx.map, roughness: 1, metalness: 1, clearcoat: 0.8, clearcoatRoughness: 0.09, envMapIntensity: 1.0, shadowSide: THREE.DoubleSide }), {
    near: 1, key: 'paint', uniforms: u, fHead: 'uniform vec3 uPaint; uniform float uFlake,uHead,uTail; uniform vec2 uTurn; uniform sampler2D uOrm,uEm; vec4 gO; varying float vSide;', vHead: 'varying float vSide;', vert: 'vSide=position.x;',
    frag: 'gO=texture2D(uOrm,vMapUv); { vec3 pc=uPaint; float fl=nh(floor(vMapUv*3000.)); pc*=1.+uFlake*(fl-.4)*.16; diffuseColor.rgb*=mix(vec3(1.),pc,smoothstep(0.,.3,gO.r)); }',
    rough: 'roughnessFactor=mix(gO.g,.34,gO.r);', emis: 'metalnessFactor=mix(gO.b,uFlake*.55,gO.r); { vec3 q=texture2D(uEm,vMapUv).rgb; totalEmissiveRadiance+=q.g*vec3(1.,.97,.92)*uHead+q.r*vec3(1.,.035,.02)*uTail+q.b*vec3(1.,.36,.02)*(vSide<0.?uTurn.x:uTurn.y); }',
  });
  m.userData.u = u; return m;
}

export function build(spec, lod = 0) {
  const S = shape(spec.body), b = spec.body, zs = [], n = lod ? 26 : 74; const add = (z) => zs.push(z);
  for (let i = 0; i <= n; i++) { const t = i / n; add(lerp(S.zN, S.zT, t)); } for (let i = 1; i < (lod ? 4 : 12); i++) { const q = Math.pow(i / (lod ? 4 : 12), 2) * 0.32; add(S.zN + q); add(S.zT - q); }
  for (const c of [S.zf, S.zr]) for (let i = 0; i <= (lod ? 6 : 16); i++) add(c - S.arch * Math.cos(Math.PI * i / (lod ? 6 : 16)) * 0.9999); zs.sort((a, d) => a - d); const Z = zs.filter((z, i) => !i || z - zs[i - 1] > 0.0015); const nt = lod ? 9 : 26;
  const gz0 = S.gz0, gz1 = S.gz1, parts = [];
  parts.push(loft(S, section, Z, nt, spec.skin.open ? (z, t) => !(z > gz0 + 0.02 && z < gz1 - 0.02 && section(S, z, t)[0] < S.w(z) * 0.86) : (z, t) => !(z > gz0 + 0.1 && z < gz1 - 0.12 && section(S, z, t)[0] < gsection(S, z, 0)[0] - 0.012)));
  // 앞뒤 막음
  for (const [z, d] of [[S.zN, 1], [S.zT, -1]]) { const P = [], q = []; for (let j = 0; j <= nt; j++) P.push(section(S, z, j / nt)); const pos = [], ix = [], m = 8; for (let j = 0; j <= nt; j++) for (let i = -m; i <= m; i++) { const p = P[j]; pos.push(p[0] * i / m, p[1], z - d * 0.045 * (1 - Math.pow(Math.abs(i / m), 3)) * Math.sin(Math.PI * clamp(j / nt, 0, 1))); } for (let j = 0; j < nt; j++) for (let i = 0; i < 2 * m; i++) { const a = j * (2 * m + 1) + i, e = a + 1, c = a + 2 * m + 1, f = c + 1; if (d > 0) ix.push(a, c, e, e, c, f); else ix.push(a, e, c, e, f, c); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); parts.push(project(g, S, d > 0 ? 'front' : 'back')); }
  if (!spec.skin.open) { const gz = []; for (let i = 0; i <= (lod ? 16 : 46); i++) gz.push(lerp(gz0, gz1, i / (lod ? 16 : 46))); parts.push(loft(S, gsection, gz, lod ? 7 : 20)); }
  const group = new THREE.Group(); let g = mergeGeometries(parts.map((p) => { for (const k in p.attributes) if (!['position', 'normal', 'uv'].includes(k)) p.deleteAttribute(k); return p; }));
  const tx = skin(spec, S, lod), mat = paintMat(tx, spec.colors[0], { flake: spec.flake ?? 0.5 });
  const mesh = new THREE.Mesh(g, mat); mesh.castShadow = true; mesh.receiveShadow = !lod; group.add(mesh);
  if (!lod) { // 앉은 눈높이가 낮은 차에서 보닛 뒤쪽 아래로 길이 비치지 않게 속을 막는다
    const p = g.attributes.position, ix = g.index ? g.index.array : Uint32Array.from({ length: p.count }, (_, i) => i), I = []; for (let i = 0; i < ix.length; i += 3) { let ok = 1; for (let j = 0; j < 3; j++) { const v = ix[i + j]; if (p.getZ(v) > gz0 + 0.12 || p.getY(v) < b.H * 0.42) ok = 0; } if (ok) I.push(ix[i], ix[i + 1], ix[i + 2]); }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', p); q.setIndex(I); const inn = new THREE.Mesh(q, new THREE.MeshBasicMaterial({ color: 0x232428, side: THREE.BackSide, fog: false })); group.add(inn);
    const W = [], J = [], zc = gz0 - 0.12, m = 20; for (const sd of [-1, 1]) { const o = W.length / 3; for (let j = 0; j <= m; j++) { const e = section(S, zc, j / m); W.push(e[0] * sd * 0.995, e[1] - 0.004, zc, e[0] * sd * 0.995, Math.min(e[1] - 0.004, 0.3), zc); if (j < m) { const a = o + j * 2; J.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } } const wall = new THREE.BufferGeometry(); wall.setAttribute('position', new THREE.Float32BufferAttribute(W, 3)); wall.setIndex(J); group.add(new THREE.Mesh(wall, new THREE.MeshBasicMaterial({ color: 0x232428, side: THREE.DoubleSide, fog: false })));
  }
  // 바퀴집과 바닥
  const dark = patch(new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.95 }), { near: 1, key: 'dark' }); const D = [];
  for (const c of [S.zf, S.zr]) { const g = new THREE.CylinderGeometry(S.arch * 1.03, S.arch * 1.03, b.W * 0.76, lod ? 12 : 36, 1, false, -0.5, Math.PI + 1); g.rotateZ(Math.PI / 2); g.translate(0, b.R, c); D.push(g.toNonIndexed()); for (const s of [-1, 1]) { const e = b.W * 0.09, q = new THREE.CylinderGeometry(S.arch * 1.004, S.arch * 1.004, e, lod ? 12 : 36, 1, true, -0.5, Math.PI + 1), r = q.toNonIndexed(), p = r.attributes.position, m = r.attributes.normal; for (let i = 0; i < p.count; i += 3) for (const t of [p, m]) { const x = t.getX(i + 1), y = t.getY(i + 1), z = t.getZ(i + 1); t.setXYZ(i + 1, t.getX(i + 2), t.getY(i + 2), t.getZ(i + 2)); t.setXYZ(i + 2, x, y, z); } r.rotateZ(Math.PI / 2); r.translate(s * (b.W * 0.37 + e / 2), b.R, c); D.push(r); } }
  { const g = new THREE.BoxGeometry(b.W * 0.84, 0.1, b.L * 0.86); g.translate(0, b.sill + 0.08, (S.zN + S.zT) / 2); D.push(g.toNonIndexed()); } const well = new THREE.Mesh(mergeGeometries(D), dark); well.castShadow = true; group.add(well); group.userData = { S, mat, mesh, dark, wheels: [], tx, well };
  // 덧붙임 (거울, 날개, 랙)
  const ex = { paint: [], black: [], chrome: [] }; for (const p of (spec.extra ? spec.extra(S, KIT) : [])) ex[p.m || 'black'].push(p.g.index ? p.g.toNonIndexed() : p.g);
  for (const k in ex) if (ex[k].length) { const m = k === 'paint' ? this_paint(spec, mat) : k === 'chrome' ? CHROME() : BLACK(); const q = new THREE.Mesh(mergeGeometries(ex[k].map((g) => { for (const a in g.attributes) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a); return g; })), m); q.castShadow = true; q.userData.kind = k; group.add(q); (group.userData.extra = group.userData.extra || []).push(q); }
  // 바퀴
  const W = wheel(spec, lod); for (const [x, z] of [[-1, S.zf], [1, S.zf], [-1, S.zr], [1, S.zr]]) { const h = new THREE.Group(), q = new THREE.Group(); q.add(...W.map((m) => { const e = m.clone(); return e; })); if (x < 0) q.rotation.y = Math.PI; h.add(q); h.position.set(x * (b.W / 2 - b.tw / 2 - (b.inset ?? 0.015)), b.R, z); h.userData.spin = q; group.add(h); group.userData.wheels.push(h); }
  // 번호판
  const bulge = (z, y) => { let m = 0; for (let j = 0; j <= 60; j++) if (Math.abs(section(S, z, j / 60)[1] - y) < 0.075) m = Math.max(m, 0.045 * Math.sin(Math.PI * j / 60)); return m + 0.006; };
  if (!lod) for (const [z, r, y] of [[Math.min(S.zN - bulge(S.zN, b.plateFy ?? 0.36), S.zN - 0.052 + (b.plateF || 0)), Math.PI, b.plateFy ?? 0.36], [Math.max(S.zT + bulge(S.zT, b.plateRy ?? 0.55), S.zT + 0.052 - (b.plateR || 0)), 0, b.plateRy ?? 0.55]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.11), plateMat(spec.plate, spec.ev)); m.position.set(0, y, z); m.rotation.y = r; group.add(m); }
  return group;
}
let _chr, _blk; const CHROME = () => _chr || (_chr = patch(new THREE.MeshStandardMaterial({ color: 0xdfe3e6, roughness: 0.16, metalness: 1 }), { near: 1, key: 'chr' })), BLACK = () => _blk || (_blk = patch(new THREE.MeshStandardMaterial({ color: 0x121314, roughness: 0.42, metalness: 0.1 }), { near: 1, key: 'blk' }));
function this_paint(spec, mat) { const m = patch(new THREE.MeshPhysicalMaterial({ color: spec.colors[0], roughness: 0.34, metalness: (spec.flake ?? 0.5) * 0.55, clearcoat: 1, clearcoatRoughness: 0.05 }), { near: 1, key: 'pext' }); mat.userData.ext = m; return m; }
export const KIT = {
  rbox(w, h, d, r, x, y, z, rx = 0, ry = 0, rz = 0) { const g = new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2) * 0.98); g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz))); g.translate(x, y, z); return g; },
  tube(pts, r, n = 24, s = 8) { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), n, r, s); return g; },
  mirrors(S, y, z, w = 0.2, h = 0.13, m = 'paint', out = 0.02) { const L = []; S.mir = { x: S.w(z) + out + w * 0.42, y, z, w, h, ry: 0.2 }; for (const s of [-1, 1]) { const x = s * (S.w(z) + out + w * 0.42); const g = new THREE.SphereGeometry(1, 18, 12); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { let a = p.getX(i), b = p.getY(i), c = p.getZ(i); const f = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.7); p.setXYZ(i, f(a) * w / 2, f(b) * h / 2, c > 0 ? 0.02 : c * 0.11); } g.computeVertexNormals(); g.rotateY(-s * S.mir.ry); g.translate(x, y, z); L.push({ g, m }); L.push({ g: KIT.rbox(0.12, 0.03, 0.06, 0.012, s * (S.w(z) + out - 0.02), y - h * 0.42, z - 0.01), m: 'black' }); } return L; },
};
function plateMat(t, ev) { const [c, x] = canvas(520, 110); x.fillStyle = ev ? '#b9dcf5' : '#f4f4f0'; x.fillRect(0, 0, 520, 110); x.strokeStyle = '#222'; x.lineWidth = 4; x.strokeRect(5, 5, 510, 100); x.fillStyle = '#15181c'; x.font = `800 82px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t || '12가 3456', 260, 59, 470); return patch(new THREE.MeshStandardMaterial({ map: ctex(c), roughness: 0.6 }), { near: 1, key: 'plate' }); }

/* 바퀴: 살 모양을 차마다 다르게 */
export function wheel(spec, lod = 0) {
  const b = spec.body, R = b.R, tw = b.tw, rr = R * (b.rim || 0.74), w = spec.wheel, seg = lod ? 18 : 48; const lat = (P) => { const g = new THREE.LatheGeometry(P.map((p) => new THREE.Vector2(p[0], p[1])), seg); g.rotateZ(-Math.PI / 2); return g; };
  const h = tw / 2, tire = lat([[rr * 0.98, -h * 0.82], [rr * 1.05, -h * 0.98], [R * 0.93, -h * 1.02], [R * 0.985, -h * 0.86], [R, -h * 0.55], [R, h * 0.55], [R * 0.985, h * 0.86], [R * 0.93, h * 1.02], [rr * 1.05, h * 0.98], [rr * 0.98, h * 0.82]]);
  const barrel = lat([[rr * 0.88, -h * 0.8], [rr * 0.93, 0], [rr * 0.95, h * 0.72], [rr * 0.985, h * 0.86], [rr, h * 0.8]]);
  const P = [], K = [], push = (g, dark) => (dark ? K : P).push(g.index ? g.toNonIndexed() : g); push(barrel);
  const f = h * 0.62; const spoke = (a, w0, w1, r0, r1, z0, z1, t = 0.03) => { const g = new THREE.BoxGeometry(1, 1, 1, 1, 1, 3), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = p.getZ(i) + 0.5, ww = lerp(w0, w1, k); p.setXYZ(i, lerp(z0, z1, k * k) + p.getX(i) * t, p.getY(i) * ww * (p.getX(i) > 0 ? 0.72 : 1), lerp(r0, r1, k)); } g.computeVertexNormals(); g.rotateX(a); return g; };
  if (w.t === 'disc' || w.t === 'aero') { push(lat([[0.001, f * 0.9], [rr * 0.35, f * 0.98], [rr * 0.8, f * 1.05], [rr * 0.93, f * 0.95]])); for (let i = 0; i < w.n; i++) push(spoke(i / w.n * TAU, w.w * R * 0.6, w.w * R, rr * 0.42, rr * 0.9, f * 1.02, f * 1.06, 0.012), w.t === 'disc' ? 0 : 1); }
  else for (let i = 0; i < w.n; i++) { const a = i / w.n * TAU; if (w.t === 'twin') { push(spoke(a - 0.1, w.w * R * 0.6, w.w * R * 0.55, rr * 0.16, rr * 0.95, f * 0.75, f * 1.15)); push(spoke(a + 0.1, w.w * R * 0.6, w.w * R * 0.55, rr * 0.16, rr * 0.95, f * 0.75, f * 1.15)); } else if (w.t === 'turbine') { const g = spoke(0, w.w * R, w.w * R * 1.3, rr * 0.2, rr * 0.94, f * 0.9, f * 1.0, 0.02); g.rotateX(a); const p = g.attributes.position; for (let q = 0; q < p.count; q++) { const y = p.getY(q), z = p.getZ(q), r = Math.hypot(y, z), t = r / rr * 0.55, c = Math.cos(t), s = Math.sin(t); p.setY(q, y * c - z * s); p.setZ(q, y * s + z * c); } g.computeVertexNormals(); push(g); } else push(spoke(a, w.w * R * (w.t === 'taper' ? 1.5 : 1), w.w * R * (w.t === 'taper' ? 0.6 : 1), rr * 0.14, rr * 0.95, f * (w.deep ?? 0.8), f * 1.12, 0.035)); }
  push(lat([[0.001, f * 1.06], [rr * 0.13, f * 1.02], [rr * 0.17, f * 0.7]])); { const g = lat([[rr * 0.3, -h * 0.1], [rr * 0.78, -h * 0.1], [rr * 0.78, h * 0.06], [rr * 0.3, h * 0.06]]); push(g, 1); }
  const nn = (L) => mergeGeometries(L.map((g) => { for (const a in g.attributes) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a); return g; }));
  const mt = (c, r, m, key) => patch(new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, side: THREE.DoubleSide }), { near: 1, key }); const T = new THREE.Mesh(tire.toNonIndexed(), mt(0x141415, 0.88, 0, 'tire')), rim = new THREE.Mesh(nn(P), mt(w.c || 0xb7bcc1, w.r ?? 0.28, w.m ?? 0.95, 'rim')), dk = new THREE.Mesh(nn(K), mt(0x4a4c4f, 0.5, 0.8, 'disc')); T.castShadow = true;
  const out = [T, rim, dk]; if (!lod && w.cal) { const g = new RoundedBoxGeometry(tw * 0.4, rr * 0.34, rr * 0.62, 2, 0.015); g.translate(h * 0.1, 0, -rr * 0.6); out.push(new THREE.Mesh(g, mt(w.cal, 0.35, 0.1, 'cal'))); } return out;
}
