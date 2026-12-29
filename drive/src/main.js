import * as THREE from 'three';
import { CARS } from './cars.js';
import { CABS } from './cabs.js';
import { COURSES } from './road.js';
import { TIMES, WEATHERS } from './sky.js';
import { Studio } from './studio.js';
import { Game, VIEWS } from './game.js';
import { Sound } from './audio.js';
import { DRIVE } from './phys.js';
import { clamp, damp } from './util.js';
import { skin } from './body.js';
import { Post, ready } from './post.js';

for (const c of CARS) c.cab = CABS[c.id];
const $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)], B = document.body, KEY = 'unjeonseok.v1';
const touch = /[?&]touch\b/.test(location.search) || matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 1 && !matchMedia('(pointer: fine)').matches);

const ACC = { yuseong: 3.2, solgae: 5.5, gureum: 6.6, dambi: 3.9, salk: 4.1, goyo: 5.7, dungji: 6.6, bawi: 8.4, beom: 2.8, dokkaebi: 3.5, mulgyeol: 4.8, baram: 6.3 };
const embed = (() => { try { return parent !== window && parent.location.origin === location.origin; } catch (e) { return false; } })(), appMode = matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches || navigator.standalone === true;
const boot0 = window.__boot || { lite: 0, ok: false, busy() {}, lower() {}, again() { return false; }, fail() {}, reset() {} }, LITE = boot0.lite; skin.lite = touch || LITE > 0;

/* 저장 */
const S = Object.assign({ car: 'yuseong', color: {}, road: 'coast', time: 'dusk', wea: 'clear', mode: 'free', view: 'seat', steer: 'drag', fov: 1, pic: 'auto', vol: 0.9, snd: true, help: true, best: {}, lab: {}, seen: 0, km: {}, way: 'w', from: {} }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
if (!CARS.some((c) => c.id === S.car)) S.car = 'yuseong'; if (!COURSES[S.road] && !/^trip[12]$/.test(S.road)) S.road = 'coast';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 저장이 막힌 브라우저 */ } };
const MODES = { free: '그냥 달리기', time: '기록 재기', coffee: '커피 안 쏟기' };
/* 달리는 곳: 실제 출퇴근길 두 개와 새로 만든 길들 */
const TRIPS = {
  trip1: { name: { w: '대전에서 새롬동', h: '새롬동에서 대전' }, say: { w: '대종로, 계룡로, 북유성대로, 세종로를 지나 세종월드교회까지 31 km', h: '세종로, 북유성대로, 계룡로를 지나 대종로까지 31 km' }, w: [['처음부터', 0], ['서대전네거리', 5168], ['유성', 13022], ['반석동', 17718], ['대평동', 26608]], h: [['처음부터', 0], ['대평동', 5000], ['반석동', 13746], ['유성', 18636], ['서대전네거리', 26496]] },
  trip2: { name: { w: '대전에서 장군면', h: '장군면에서 대전' }, say: { w: '고속도로를 타고 장군면 DT점까지 47 km', h: '세종로와 고속도로를 지나 대종로까지 42 km' }, w: [['처음부터', 0], ['경부고속도로', 9300], ['호남고속도로지선', 15300], ['서산영덕고속도로', 23400], ['장기로', 43600]], h: [['처음부터', 0], ['서산영덕고속도로', 13400], ['호남고속도로지선', 20500], ['경부고속도로', 28200], ['대전 시내', 34100]] },
};
const SAY = { coast: '오른쪽으로 바다가 따라오는 굽잇길', pass: '단풍 든 산을 오르내리는 헤어핀', highway: '세 차로를 시원하게 달리는 길', city: '신호등과 간판이 이어지는 큰길', forest: '나무 사이로 난 흙길', desert: '붉은 바위와 선인장 사이의 곧은 길', snow: '눈 덮인 산을 넘는 길', bridge: '바다 한가운데를 건너는 사장교', blossom: '벚꽃 잎이 날리는 시골길', express: '빌딩 숲 사이를 지나는 도시고속도로', field: '돌담과 노란 꽃밭, 멀리 바다', track: '가속, 급제동, 고깔 피하기를 재는 곳' };
const ROADS = ['trip1', 'trip2', 'coast', 'desert', 'snow', 'bridge', 'blossom', 'express', 'field', 'pass', 'highway', 'city', 'forest', 'track'], trip = () => TRIPS[S.road], roadName = (id = S.road) => (TRIPS[id] ? TRIPS[id].name[S.way] : COURSES[id].name);
const spec = () => CARS.find((c) => c.id === S.car), color = (c = spec()) => S.color[c.id] || c.colors[0];
const clock = (t) => { const m = Math.floor(t / 60), s = t - m * 60; return m ? `${m}분 ${s.toFixed(1).padStart(4, '0')}초` : `${s.toFixed(1)}초`; };

/* 색: 글자가 언제나 읽히게 맞춘다 */
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), lum = (c) => { const f = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return f[0] * 0.2126 + f[1] * 0.7152 + f[2] * 0.0722; }, con = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
function readable(bg, base) { const b = rgb(bg); let c = rgb(base); const to = lum(b) > 0.2 ? 0 : 255; for (let i = 0; i < 24 && con(b, c) < 7; i++) c = c.map((v) => Math.round(v + (to - v) * 0.12)); return `rgb(${c})`; }
function theme(c) { const r = document.documentElement.style; r.setProperty('--wall', c.wall); r.setProperty('--ink', c.ink); r.setProperty('--on', readable(c.ink, c.wall)); $('meta[name=theme-color]').content = c.wall; }

/* 3D */
let R, post = null, studio, game, snd = new Sound(), scr = 'boot', W = 0, H = 0, scale = 1, playing = false, last = 0;
snd.vol = S.vol; snd.on = S.snd;
function dpr() { const base = Math.min(devicePixelRatio || 1, 2), cap = LITE ? 0.7e6 : S.pic === 'high' ? (touch ? 2.4e6 : 5e6) : touch ? 1.3e6 : 2.6e6; return Math.min(base, Math.sqrt(cap / Math.max(1, W * H))) * (S.pic === 'low' ? 0.68 : S.pic === 'high' ? 1 : scale); }
function size() { W = innerWidth; H = innerHeight; if (!R) return; R.setPixelRatio(scr === 'garage' || scr === 'boot' ? Math.min(devicePixelRatio || 1, 2, Math.sqrt((LITE ? 0.8e6 : touch ? 1.7e6 : 4e6) / (W * H))) : dpr()); R.setSize(W, H, false); const ph = $('#panel').offsetHeight || 260; if (scr === 'garage' || scr === 'boot') { document.documentElement.style.setProperty('--ph', ph + 'px'); studio && studio.size(W, H, ph); } if (post) post.size(); if (game) game.size(W, H); }
function quality() { return LITE || S.pic === 'low' || (S.pic === 'auto' && scale < 0.7) ? 1 : 2; }
/* 끊기지 않는 것이 먼저: 느려지면 화질을 낮추고, 여유가 생기면 조금씩 되돌린다. 낮춰도 빨라지지 않으면 화면 주사율 탓이니 되돌리고 멈춘다 */
const meter = { n: 0, t: 0, calm: 0, tries: 0, last: 0, stop: false };
function measure(dt) {
  if (S.pic !== 'auto' || !playing || document.hidden || dt > 0.2) return; meter.n++; meter.t += dt; if (meter.n < 40) return; const ms = meter.t / meter.n * 1000; meter.n = meter.t = 0; if (meter.stop) return;
  if (ms > 20.5 && scale > 0.5) { if (meter.tries >= 2 && ms > meter.last * 0.95) { scale = 1; meter.stop = true; game.setQ(quality()); size(); return; } meter.last = ms; meter.tries++; scale = Math.max(0.5, scale * (ms > 30 ? 0.76 : 0.88)); meter.calm = 0; if (scale < 0.8 && game.q > 1) game.setQ(1); size(); }
  else if (ms < 17.8) { meter.tries = 0; if (scale < 1 && ++meter.calm > 16) { meter.calm = -30; scale = Math.min(1, scale * 1.06); size(); } }
}

/* 화면 바꾸기 */
function go(name) { scr = name; B.dataset.screen = name; for (const s of ['garage', 'road', 'load', 'hud']) $('#' + s).hidden = s !== name; document.title = '운전석'; for (const d of $$('dialog')) if (d.open) d.close(); $('#gl').style.visibility = name === 'road' || name === 'load' ? 'hidden' : ''; if (name !== 'hud') { playing = false; snd.quiet(true); wake(false); } if (name === 'garage') { R.toneMappingExposure = 1; R.shadowMap.autoUpdate = true; } size(); }
let depth = 0; function push() { if (depth < 1) { depth = 1; history.pushState({ d: 1 }, ''); } }
addEventListener('popstate', () => { depth = 0; const top = $('dialog[open]'); if (top && scr !== 'hud') { top.close(); if (scr !== 'garage') push(); return; } if (scr === 'hud') { push(); if ($('#settings').open) $('#settings').close(); else if (playing) act.back(); else act.resume(); } else if (scr === 'load') push(); else if (scr === 'road') garage(); });

/* 차고 */
function garage(dir = 0) { const c = spec(); theme(c); go('garage'); $('#kind').textContent = c.kind; $('#say').textContent = c.say; const D = DRIVE[c.id]; $('#spec').innerHTML = [['마력', Math.round(D.P * 1.3596)], ['0에서 100', ACC[c.id].toFixed(1) + '초'], ['구동', D.a > 0.9 ? '후륜' : '사륜'], ['무게', D.m.toLocaleString() + ' kg']].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join(''); $$('#names button').forEach((b) => b.setAttribute('aria-current', b.dataset.id === c.id)); const cur = $('#names [aria-current=true]'), nm = $('#names'); nm.scrollTo({ left: cur.offsetLeft - nm.clientWidth / 2 + cur.offsetWidth / 2, behavior: dir ? 'smooth' : 'auto' }); const box = $('#colors'); box.replaceChildren(...c.colors.map((k, i) => { const b = document.createElement('button'); b.style.setProperty('--c', k); b.innerHTML = '<i></i>'; b.setAttribute('aria-label', `${i + 1}번째 색`); b.setAttribute('aria-pressed', k === color()); b.onclick = () => { S.color[c.id] = k; save(); studio.paint(k); $$('#colors button').forEach((q) => q.setAttribute('aria-pressed', q === b)); }; return b; })); studio.show(c, color(), dir); size(); }
function pickCar(id, dir) { const a = CARS.findIndex((c) => c.id === S.car), b = CARS.findIndex((c) => c.id === id); S.car = id; save(); garage(dir || Math.sign(b - a) || 1); }
const stepCar = (d) => { const i = CARS.findIndex((c) => c.id === S.car); pickCar(CARS[(i + d + CARS.length) % CARS.length].id, d); };
{ const st = $('#stage'); let p = null; st.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; p = { x: e.clientX, y: e.clientY, a: studio.yawT, l: studio.lift }; st.setPointerCapture(e.pointerId); }); st.addEventListener('pointermove', (e) => { if (!p) return; studio.yawT = p.a + (e.clientX - p.x) * 0.0085; studio.lift = clamp(p.l + (e.clientY - p.y) * 0.006, -0.7, 2.2); }); const up = () => { p = null; }; st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up); }

/* 길 고르기 */
const PICK = { dawn: '#ffb59a', day: '#ffd34d', dusk: '#ff9d57', night: '#9db8ff' }; let flip = 0;
function photo() { const src = `./road/${S.road}-${S.time}.webp`, im = $$('#photo img'); const a = im[flip], b = im[1 - flip]; if (a.getAttribute('src') === src) return; b.onload = () => { if (b.getAttribute('src') !== `./road/${S.road}-${S.time}.webp`) return; b.classList.add('show'); a.classList.remove('show'); flip = 1 - flip; }; b.src = src; if (b.complete && b.naturalWidth) b.onload(); }
function roadUI(jump) {
  const T = trip(), tr = S.road === 'track'; $$('#roads button').forEach((b) => b.setAttribute('aria-current', b.dataset.id === S.road)); const cur = $('#roads [aria-current=true]'), nav = $('#roads'); if (cur) nav.scrollTo({ left: cur.offsetLeft - nav.clientWidth / 2 + cur.offsetWidth / 2, top: cur.offsetTop - nav.clientHeight / 2 + cur.offsetHeight / 2, behavior: jump ? 'auto' : 'smooth' });
  $('#roadName').textContent = roadName(); $('#roadSay').textContent = T ? T.say[S.way] : SAY[S.road]; $('#ways').hidden = $('#froms').hidden = !T; $('#modes').hidden = !!T || tr;
  if (T) { const L = T[S.way], k = S.road + S.way; if (!(S.from[k] < L.length)) S.from[k] = 0; $('#froms').replaceChildren(...L.map(([n], i) => { const b = document.createElement('button'); b.textContent = n; b.setAttribute('aria-pressed', i === S.from[k]); b.onclick = () => { S.from[k] = i; save(); $$('#froms button').forEach((q) => q.setAttribute('aria-pressed', q === b)); }; return b; })); }
  for (const [id, k] of [['times', 'time'], ['weas', 'wea'], ['modes', 'mode'], ['ways', 'way']]) $$(`#${id} button`).forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === S[k])); $('#road').style.setProperty('--pick', PICK[S.time]); const b = S.best[`${S.mode}.${S.road}`];
  $('#best').textContent = T || tr ? '' : S.mode === 'time' ? `3 km를 달립니다.${b ? ` 가장 빠른 기록 ${clock(b.v)}, ${nameOf(b.car)}` : ''}` : S.mode === 'coffee' ? `2.4 km를 커피를 들고 갑니다.${b ? ` 가장 많이 남긴 기록 ${b.v}%, ${nameOf(b.car)}` : ''}` : ''; photo();
}
/* 사진을 옆으로 밀어 다음 곳으로 */
const stepRoad = (d) => { S.road = ROADS[(ROADS.indexOf(S.road) + d + ROADS.length) % ROADS.length]; save(); roadUI(); };
{ let x0 = null; const ph = $('#photo'); ph.addEventListener('pointerdown', (e) => { x0 = e.clientX; }); ph.addEventListener('pointerup', (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) stepRoad(d < 0 ? 1 : -1); }); }
const nameOf = (id) => (CARS.find((c) => c.id === id) || {}).name || '';
function roads() { push(); go('road'); roadUI(true); }

/* 주행 */
const maps = {}; async function mapOf(k) { if (!maps[k]) { const r = await fetch(`./map/${k}.json?v=1`); if (!r.ok) throw new Error(r.status); maps[k] = await r.json(); } return maps[k]; }
function tell(t) { const e = $('#best'); e.textContent = t; }
async function drive(again) {
  push(); const c = spec(); theme(c); $('#loadName').textContent = c.name; const bar = $('#loadBar'); bar.style.transform = 'scaleX(.02)'; go('load'); boot0.busy(1); studio.trim(); snd.start(); snd.set(S.snd); snd.quiet(true); await new Promise((r) => setTimeout(r, 60));
  if (!game) { game = new Game(R, snd, { touch, lite: LITE }); game.post = post; game.onDone = result; game.onNote = note; } game.setQ(quality()); game.size(W, H); const T = trip(), o = { road: S.road, time: S.time, wea: S.wea, mode: S.mode }; if (T) { try { o.map = await mapOf((S.way) + S.road.slice(-1)); } catch (e) { roads(); tell('길 자료를 받지 못했어요. 연결을 확인해 주세요.'); return; } o.road = 'real'; o.mode = 'free'; o.from = T[S.way][S.from[S.road + S.way] || 0][1]; } await game.load(c, color(), o, (p) => { bar.style.transform = `scaleX(${p})`; }); game.km = 1200 + CARS.indexOf(c) * 3711 + (S.km[c.id] || 0); game.view = S.view; game.fov = S.fov; snd.car(c); last = performance.now(); go('hud'); hudReset(); playing = true; setTimeout(() => boot0.busy(0), 4000); snd.quiet(false); snd.set(S.snd); wake(true); if (S.seen < 2) hint();
}
function hudReset() { inp.clear(); $('#count').textContent = ''; $('#tip').hidden = true; $('#back').hidden = true; $('#stat').hidden = game.mode === 'free' && !game.world.road.map; $('#turn').hidden = true; inp.rev = false; gearUI(); blinkUI(); $('[data-act=auto]').hidden = game.mode === 'test'; tipT = 0; cnt = ''; auto(false); viewUI(); steerUI(); }
function steerUI() { $('#arrows').hidden = S.steer !== 'button'; }
function viewUI() { $('#speed').hidden = game.view === 'seat'; }
function auto(on) { if (game) { game.auto = on; $('[data-act=auto]').setAttribute('aria-pressed', on); } }
let hudN = 0, blinkNow = 0; function gearUI() { $('#gear').classList.toggle('r', !!inp.rev); } function blinkUI() { blinkNow = game.blink; const b = $$('#blinks button'); b[0].classList.toggle('on', blinkNow === -1); b[1].classList.toggle('on', blinkNow === 1); }
let tipT = 0, cnt = ''; function note(t, s = 2.6) { $('#tip').textContent = t; $('#tip').hidden = false; tipT = s; }
const STAGE = { 1: '끝까지 밟아 100까지', 2: '브레이크를 끝까지', 3: '고깔 사이를 번갈아 지나기' }; let stage = 0;
function hud(dt) {
  const g = game, r = g.run; if (tipT > 0) { tipT -= dt; if (tipT <= 0) $('#tip').hidden = true; }
  const n = r.state === 'count' && r.wait >= 0 ? String(r.n) : r.state === 'go' && g.mode !== 'free' && (r.time || 0) < 0.7 && !(g.mode === 'test' && r.stage > 1) ? '출발' : ''; if (n !== cnt) { cnt = n; $('#count').innerHTML = n ? `<span>${n}</span>` : ''; }
  if (g.mode === 'time' || g.mode === 'coffee') { const pct = g.cup ? Math.round(g.cup.userData.fill * 100) : 0; text($('#stat b'), g.mode === 'time' ? (r.time || 0).toFixed(1) : `커피 ${pct}%`); text($('#stat span'), g.mode === 'time' ? '' : (r.time || 0).toFixed(0) + '초'); $('#stat s').style.transform = `scaleX(${r.prog || 0})`; $('#stat i').hidden = false; }
  if (g.mode === 'test') { $('#stat i').hidden = true; const st = r.stage || 0; text($('#stat b'), st === 2 ? (r.b0 != null ? `${(g.c.dist - r.b0).toFixed(1)} m` : '') : st ? `${(r.time || 0).toFixed(2)}` : ''); text($('#stat span'), STAGE[st] || ''); if (st !== stage) { stage = st; if (st === 2) note(`0에서 100까지 ${r.res.acc.toFixed(2)}초`, 2.2); if (st === 3) note(`멈추는 데 ${r.res.brk.toFixed(1)} m`, 2.6); } }
  if (g.world.road.map) { const L = r.left ?? 0; text($('#stat b'), `${(L / 1000).toFixed(1)} km`); text($('#stat span'), g.world.road.name(g.s)); $('#stat i').hidden = false; $('#stat s').style.transform = `scaleX(${r.prog || 0})`; if ((hudN = (hudN + 1) % 12) === 0) { const n = g.world.road.next(g.s), on = !!n && n.m < 700; $('#turn').hidden = !on; if (on) { text($('#turn b'), n.m > 40 ? `${Math.round(n.m / 10) * 10} m` : '지금'); text($('#turn span'), n.name); $('#turn').dataset.dir = n.dir; } } }
  if (g.blink !== blinkNow) blinkUI(); 
  $('#back').hidden = !(g.stuck > 2.2 && r.state !== 'done'); if (g.view !== 'seat') text($('#speed b'), String(Math.round(Math.abs(g.c.vx * 3.6)))); idle += dt; B.classList.toggle('idle', idle > 4);
}
const text = (e, t) => { if (e.textContent !== t) e.textContent = t; }; let idle = 0;
function hint() { S.seen++; save(); const h = $('#hint'); h.innerHTML = keys ? '<p class="h3">화살표나 WASD로 운전, C 보는 자리, P 맡기기, H 경적</p>' : `<p class="h1">${{ drag: '이쪽을 옆으로 밀면 핸들', tilt: '휴대폰을 기울이면 핸들', button: '화살표로 핸들' }[S.steer]}</p><p class="h2">가속</p>`; if (!keys && S.steer === 'button') $('.h1', h).style.bottom = 'calc(var(--b) + 116px)'; h.hidden = false; h.style.opacity = 1; setTimeout(() => { h.style.opacity = 0; setTimeout(() => { h.hidden = true; }, 500); }, 5200); }

function result(res) {
  const g = game, c = g.spec, m = g.mode; S.km[c.id] = (S.km[c.id] || 0) + g.c.dist / 1000; let h = '', body = ''; const k = `${m}.${S.road}`, old = S.best[k];
  if (res.trip) { h = '도착'; body = `<div class="big">${clock(res.time)}</div><p>${roadName()}, ${res.km.toFixed(1)} km</p><p>${c.name}, 평균 ${Math.round(res.km / Math.max(res.time, 1) * 3600)} km/h${res.hits ? `, 부딪힘 ${res.hits}번` : ''}</p>`; }
  else if (m === 'time') { const nb = !old || res.time < old.v; if (nb) S.best[k] = { v: Math.round(res.time * 10) / 10, car: c.id }; h = nb ? '가장 빠른 기록' : '도착'; body = `<div class="big">${clock(res.time)}</div><p>${COURSES[S.road].name} 3 km, ${c.name}</p>${nb ? '' : `<p>가장 빠른 기록은 ${clock(old.v)}, ${nameOf(old.car)}</p>`}<p>가장 빨랐을 때 ${Math.round(g.run.top)} km/h${res.hits ? `, 부딪힘 ${res.hits}번` : ''}</p>`; }
  else if (m === 'coffee') { const v = Math.round((res.cup || 0) * 100), nb = v > 0 && (!old || v > old.v); if (nb) S.best[k] = { v, car: c.id }; h = v <= 2 ? '빈 컵' : v > 97 ? '한 방울도' : '도착'; body = `<div class="big">${v}%</div><p>${v <= 2 ? '커피를 다 쏟았어요. 굽이 앞에서 미리 늦춰 보세요.' : v > 97 ? '거의 그대로 들고 왔어요.' : '남았어요. 출발과 멈춤이 부드러울수록 덜 쏟아요.'}</p><p>${COURSES[S.road].name}, ${c.name}, ${clock(res.time)}</p>${old && !nb ? `<p>가장 많이 남긴 기록은 ${old.v}%, ${nameOf(old.car)}</p>` : ''}`; }
  else { const L = (S.lab[c.id] = S.lab[c.id] || {}); for (const q of ['acc', 'brk', 'sla']) if (L[q] === undefined || res[q] < L[q]) L[q] = Math.round(res[q] * 100) / 100; h = `${c.name} 시험 결과`; const rows = CARS.filter((q) => S.lab[q.id]).map((q) => { const l = q.id === c.id ? res : S.lab[q.id]; return [q, l]; }).sort((a, b) => a[1].acc - b[1].acc); body = `<div class="wrap"><table><tr><th></th><th>0에서 100</th><th>급제동</th><th>고깔</th></tr>${rows.map(([q, l]) => `<tr class="${q.id === c.id ? 'me' : ''}"><td>${q.name}</td><td>${l.acc.toFixed(2)}초</td><td>${l.brk.toFixed(1)} m</td><td>${l.sla.toFixed(1)}초</td></tr>`).join('')}</table></div>${res.miss ? `<p>고깔을 ${res.miss}번 놓치거나 건드려 1초씩 더했어요.</p>` : ''}${rows.length < 2 ? '<p>다른 차로도 재면 여기에서 견줄 수 있어요.</p>' : ''}`; }
  save(); $('#result h2').textContent = h; $('#result .body').innerHTML = body; setTimeout(() => { if (scr === 'hud' && game.run.state === 'done') { $('#result').showModal(); inp.clear(); } }, m === 'coffee' && !res.cup ? 900 : 1500);
}

/* 설정 */
const SETS = [
  ['steer', '휴대폰 핸들', [['drag', '밀기'], ['tilt', '기울이기'], ['button', '단추']]], ['help', '운전 도움', [['true', '켜기'], ['false', '끄기']]], ['fov', '시야', [['0.88', '좁게'], ['1', '보통'], ['1.12', '넓게']]], ['pic', '그림', [['low', '가볍게'], ['auto', '자동'], ['high', '선명하게']]],
];
function settings() { const b = $('#settings .body'); b.innerHTML = SETS.filter((s) => s[0] !== 'steer' || touch).map(([k, t, o]) => `<div class="set"><b>${t}</b><div class="seg" role="group" aria-label="${t}">${o.map(([v, n]) => `<button class="sg" data-k="${k}" data-v="${v}" aria-pressed="${String(S[k]) === v}">${n}</button>`).join('')}</div></div>`).join('') + `<div class="set"><b>소리 크기</b><input type="range" min="0" max="1" step="0.05" value="${S.snd ? S.vol : 0}" aria-label="소리 크기"></div><div class="set"><b>조작</b><dl class="how">${(touch ? [['핸들 두드리기', '경적'], ['화면 위쪽 밀기', '둘러보기'], ['D, R', '앞으로, 뒤로'], ['맡기기', '알아서 운전, 화면만 감상']] : [['화살표, WASD', '운전'], ['스페이스', '브레이크'], ['마우스로 끌기', '둘러보기'], ['C', '보는 자리'], ['P', '맡기기'], ['H', '경적'], ['Q, E', '깜빡이'], ['R', '길로 돌아가기'], ['Esc', '멈춤']]).map(([a, c]) => `<dt>${a}</dt><dd>${c}</dd>`).join('')}</dl></div><p class="src">출퇴근길의 길과 건물 자리는 공개 지도에서 가져왔어요.<br>© OpenStreetMap contributors, Overture Maps Foundation</p><button class="end" data-act="quit">게임 끝내기</button>`;
  b.onclick = async (e) => { const t = e.target.closest('.sg'); if (!t) return; const k = t.dataset.k, v = t.dataset.v; if (k === 'steer' && v === 'tilt' && !(await tiltOn())) { note('기울기를 쓸 수 없어요'); return; } S[k] = k === 'fov' ? +v : k === 'help' ? v === 'true' : v; save(); $$('.sg', t.parentNode).forEach((q) => q.setAttribute('aria-pressed', q === t)); if (k === 'fov' && game) game.fov = S.fov; if (k === 'pic') { scale = 1; if (game) game.setQ(quality()); size(); if (scr === 'hud') game.render(); } if (k === 'steer') { steerUI(); inp.zero = null; } };
  $('input', b).oninput = (e) => { S.vol = +e.target.value; S.snd = S.vol > 0; snd.vol = S.vol; if (playing || scr === 'garage') snd.set(S.snd); mute(); save(); }; $('#settings').showModal(); $('#settings').scrollTop = 0; }
const mute = () => B.classList.toggle('mute', !S.snd);

/* 입력 */
let keys = !touch; const K = {}, inp = { gas: 0, brk: 0, left: 0, right: 0, st: 0, drag: null, look: null, tilt: 0, zero: null, clear() { this.gas = this.brk = this.left = this.right = this.st = 0; this.drag = this.look = null; for (const k in K) K[k] = 0; $$('.down').forEach((e) => e.classList.remove('down')); if (game) { game.look.tx = game.look.ty = 0; } } };
B.classList.toggle('keys', keys);
const useKeys = (v) => { if (keys !== v) { keys = v; B.classList.toggle('keys', v); } };
async function tiltOn() { try { if (typeof DeviceOrientationEvent === 'undefined') return false; if (DeviceOrientationEvent.requestPermission && (await DeviceOrientationEvent.requestPermission()) !== 'granted') return false; if (!inp.tiltOn) { inp.tiltOn = 1; addEventListener('deviceorientation', (e) => { if (e.beta === null) return; const a = (screen.orientation && screen.orientation.angle) ?? window.orientation ?? 0; inp.tilt = a === 90 ? e.beta : a === 270 || a === -90 ? -e.beta : a === 180 ? -e.gamma : e.gamma; }); } return true; } catch (e) { return false; } }
{ const pad = $('#pad'); pad.addEventListener('pointerdown', (e) => { idle = 0; const t = e.pointerType !== 'mouse'; if (t) useKeys(false); pad.setPointerCapture(e.pointerId); const p = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), m: 0 }; if (t && S.steer === 'drag' && e.clientY > H * 0.42 && !inp.drag) inp.drag = p; else if (!inp.look) inp.look = p; });
  pad.addEventListener('pointermove', (e) => { const d = inp.drag, l = inp.look; if (d && d.id === e.pointerId) { const w = clamp(W * 0.2, 70, 150); let q = (e.clientX - d.x) / w; if (Math.abs(q) > 1) { d.x = e.clientX - Math.sign(q) * w; q = Math.sign(q); } d.m = Math.max(d.m, Math.abs(e.clientX - d.x)); d.v = Math.sign(q) * Math.pow(Math.abs(q), 1.35); if (game.auto && Math.abs(q) > 0.3) auto(false); } else if (l && l.id === e.pointerId) { l.m = Math.max(l.m, Math.hypot(e.clientX - l.x, e.clientY - l.y)); if (l.m > 6) { game.look.tx = clamp((e.clientX - l.x) / Math.min(W, 900) * (keys ? 3.2 : -3.4), -2.5, 2.5); game.look.ty = clamp((l.y - e.clientY) / H * (keys ? 1.2 : -1.2), -0.7, 0.45); } } });
  const up = (e) => { for (const k of ['drag', 'look']) { const p = inp[k]; if (p && p.id === e.pointerId) { if (e.type === 'pointerup' && p.m < 9 && performance.now() - p.t < 280 && p.y > H * 0.5) snd.hit('horn'); inp[k] = null; if (k === 'look') game.look.tx = game.look.ty = 0; } } }; pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up);
  for (const b of $$('[data-hold]')) { const k = b.dataset.hold, dn = (e) => { e.preventDefault(); idle = 0; useKeys(e.pointerType === 'mouse' && !touch); try { b.setPointerCapture(e.pointerId); } catch (q) { /* 이미 뗌 */ } inp[k] = 1; b.classList.add('down'); if (game.auto) auto(false); }, uq = () => { inp[k] = 0; b.classList.remove('down'); }; b.addEventListener('pointerdown', dn); b.addEventListener('pointerup', uq); b.addEventListener('pointercancel', uq); b.addEventListener('lostpointercapture', uq); b.addEventListener('contextmenu', (e) => e.preventDefault()); }
  document.addEventListener('gesturestart', (e) => e.preventDefault()); document.addEventListener('dblclick', (e) => e.preventDefault()); document.addEventListener('contextmenu', (e) => e.preventDefault()); }
const MAP = { ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', Space: 'd' };
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return; const c = e.code; if ($('dialog[open]')) { if (c === 'Escape' || (c === 'KeyP' && $('#pause').open)) { e.preventDefault(); if ($('#settings').open) $('#settings').close(); else if ($('#quit').open) $('#quit').close(); else if ($('#pause').open) act.resume(); } return; }
  if (scr === 'garage') { if (c === 'ArrowLeft') stepCar(-1); else if (c === 'ArrowRight') stepCar(1); else if (c === 'Enter' && e.target === B) roads(); return; }
  if (scr === 'road') { if (c === 'Escape') garage(); else if (/^Arrow/.test(c)) { stepRoad(c === 'ArrowDown' || c === 'ArrowRight' ? 1 : -1); e.preventDefault(); } else if (c === 'Enter' && e.target === B) drive(); return; }
  if (scr !== 'hud') return; idle = 0; useKeys(true); if (MAP[c]) { e.preventDefault(); if (c === 'Space' && document.activeElement !== B) document.activeElement.blur(); K[MAP[c]] = 1; if (game.auto && !e.repeat) auto(false); return; } if (e.repeat) return;
  if (c === 'KeyC') act.view(); else if (c === 'KeyP') act.auto(); else if (c === 'KeyH') snd.hit('horn'); else if (c === 'KeyR') act.rescue(); else if (c === 'Escape') { e.preventDefault(); act.pause(); } else if (c === 'KeyQ') game.blink = game.blink === -1 ? 0 : -1; else if (c === 'KeyE') game.blink = game.blink === 1 ? 0 : 1; else if (c === 'KeyM') act.sound();
});
addEventListener('keyup', (e) => { if (MAP[e.code]) K[MAP[e.code]] = 0; });
addEventListener('blur', () => { if (scr === 'hud') inp.clear(); });
let padB = []; function gamepad() { const g = navigator.getGamepads && [...navigator.getGamepads()].find((q) => q && q.mapping === 'standard'); if (!g) return null; const b = g.buttons.map((q) => q.pressed), hit = (i) => b[i] && !padB[i]; if (scr === 'hud') { if (hit(3)) act.view(); if (hit(2)) act.auto(); if (hit(1)) snd.hit('horn'); if (hit(9)) playing ? act.pause() : act.resume(); } padB = b; const x = g.axes[0], lx = Math.abs(g.axes[2]) > 0.15 ? g.axes[2] : 0; return { st: Math.abs(x) > 0.08 ? Math.sign(x) * Math.pow((Math.abs(x) - 0.08) / 0.92, 1.5) : 0, gas: g.buttons[7].value, brk: g.buttons[6].value, look: lx }; }
function control(dt) {
  const o = game.inp, gp = gamepad(); let st = 0, an = 1; if (inp.drag) st = inp.drag.v || 0; else if (S.steer === 'tilt' && inp.tiltOn && !keys) { const z = Math.abs(inp.tilt) < 60 ? inp.tilt : 0; st = Math.abs(z) < 1.5 ? 0 : clamp((z - Math.sign(z) * 1.5) / 24, -1, 1); st = Math.sign(st) * Math.pow(Math.abs(st), 1.2); }
  const kx = (K.r || inp.right ? 1 : 0) - (K.l || inp.left ? 1 : 0); inp.kx = damp(inp.kx || 0, kx, kx ? (kx * (inp.kx || 0) < 0 ? 9 : 4) : 10, dt); if (kx || Math.abs(inp.kx) > 0.02) { st = inp.kx; an = 1; } if (gp && Math.abs(gp.st) > 0.01) st = gp.st; o.steer = st; o.analog = an; o.thr = Math.max(K.u || 0, inp.gas, gp ? gp.gas : 0); o.brk = Math.max(K.d || 0, inp.brk, gp ? gp.brk : 0); if (inp.rev && !keys) { const q = o.thr; o.thr = o.brk; o.brk = q; if (q > 0 && game.c.vx < 0.6) game.cs = 1; } const wh = o.steer * game.blink; if (game.blink && !game.auto) { if (wh > 0.4) inp.turned = 1; else if (inp.turned && Math.abs(o.steer) < 0.08) { game.blink = 0; inp.turned = 0; } } o.assist = S.help ? 1 : 0; o.help = S.help ? 1 : 0; if (gp && gp.look) game.look.tx = gp.look * 2; else if (gp && gp.look === 0 && inp.gpL) game.look.tx = 0; inp.gpL = gp && gp.look; if (game.auto && gp && (gp.gas > 0.2 || gp.brk > 0.2 || Math.abs(gp.st) > 0.3)) auto(false);
}

/* 단추 */
let pausedAt = 0;
/* 나가기: 포트폴리오 안에서 열렸으면 그리로, 다른 화면에서 왔으면 그 화면으로 */
function away() { if (embed) { try { const b = parent.document.querySelector('.app-frame-back'); if (b) { b.click(); return true; } } catch (e) { /* 밖에서 연 창 */ } } if (!appMode && document.referrer && history.length > 1) { history.go(depth ? -2 : -1); return true; } return false; }
const act = {
  back() { if (game && game.mode === 'free' && !game.world.road.map) act.roads(); else act.pause(); }, leave() { if (!away()) act.quit(); }, quit() { if (playing) act.pause(); for (const d of $$('dialog[open]')) if (d.id !== 'pause') d.close(); $('#quit').showModal(); }, stay() { $('#quit').close(); },
  bye() { for (const d of $$('dialog[open]')) d.close(); if (scr === 'hud') leave(); playing = false; snd.quiet(true); wake(false); if (away()) return; dead = true; try { window.close(); } catch (e) { /* 닫을 수 없는 창 */ } $('#bye').hidden = false; }, reopen: () => location.reload(),
  gear() { inp.rev = !inp.rev; gearUI(); if (game.auto) auto(false); }, bl() { game.blink = game.blink === -1 ? 0 : -1; blinkUI(); }, br() { game.blink = game.blink === 1 ? 0 : 1; blinkUI(); },
  prev: () => stepCar(-1), next: () => stepCar(1), road: roads, roads: () => { game && leave(); roads(); }, garage: () => { if (scr === 'hud') leave(); garage(); }, start: () => drive(), again: () => drive(true),
  sound() { S.snd = !S.snd; if (S.snd && S.vol < 0.05) S.vol = snd.vol = 0.9; snd.start(); snd.set(S.snd); if (!playing) snd.quiet(true); mute(); save(); }, settings, close: () => $('#settings').close(),
  pause() { if (scr !== 'hud' || !playing || game.run.state === 'done') return; playing = false; pausedAt = performance.now(); snd.quiet(true); inp.clear(); wake(false); $('#pause').showModal(); }, resume() { if ($('#pause').open) $('#pause').close(); if (scr !== 'hud') return; snd.start(); snd.quiet(false); last = performance.now(); playing = true; wake(true); },
  view() { game.view = S.view = VIEWS[(VIEWS.indexOf(game.view) + 1) % VIEWS.length]; save(); viewUI(); }, auto() { if (game.mode === 'test') { note('시험장에서는 직접 운전해요'); return; } auto(!game.auto); }, rescue() { game.rescue(); $('#back').hidden = true; },
};
function leave() { if (game && game.c && game.run && game.run.state !== 'done') { S.km[game.spec.id] = (S.km[game.spec.id] || 0) + game.c.dist / 1000; save(); } }
document.addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b) { idle = 0; act[b.dataset.act](); if (scr === 'hud' && e.detail) b.blur(); } });
$('#pause').addEventListener('cancel', (e) => { e.preventDefault(); if (performance.now() - pausedAt > 300) act.resume(); }); $('#result').addEventListener('cancel', (e) => e.preventDefault());
for (const d of $$('dialog')) d.addEventListener('pointerdown', (e) => { if (e.target !== d || d.id === 'result') return; const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { if (d.id === 'pause') act.resume(); else d.close(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { act.pause(); snd.quiet(true); } });
let lock = null; async function wake(on) { try { if (on && navigator.wakeLock && !lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } else if (!on && lock) { lock.release(); lock = null; } } catch (e) { lock = null; } }

/* 그래픽이 끊기면 가볍게 바꿔서 한 번만 다시 연다. 되풀이하지 않는다 */
let dead = false; function lost(e) { e.preventDefault(); if (dead) return; dead = true; playing = false; snd.quiet(true); if (!document.hidden) boot0.lower(); const go2 = () => { if (!boot0.again()) boot0.fail('3D 화면이 끊겼어요.<br>브라우저를 완전히 닫았다가 다시 열어 주세요.', '그래픽 끊김'); }; if (document.hidden) document.addEventListener('visibilitychange', () => setTimeout(go2, 300), { once: true }); else setTimeout(go2, 600); }

function shoot() { if (!post) return R.render(studio.scene, studio.cam); post.begin(); R.render(studio.scene, studio.cam); post.end({ bloom: 0.22, vig: 0.16, con: 0.10, sat: 1.04, sharp: 0.25, sh: [1, 1, 1], hi: [1, 1, 1] }); }

/* 매 장면 */
function frame(now) { if (dead) return; requestAnimationFrame(frame); const dt = Math.min((now - last) / 1000, 0.3); last = now; if (document.hidden || !(dt > 0)) return; if (scr === 'garage') { studio.tick(Math.min(dt, 0.05), now / 1000); shoot(); } else if (scr === 'hud') { if (playing) { control(dt); let d = Math.min(dt, 0.1); while (d > 0.0001) { const h = Math.min(d, 0.034); game.update(h); d -= h; } hud(dt); game.render(); measure(dt); } else gamepad(); } }

const boot1 = (v) => { $('#loadBar').style.transform = `scaleX(${v})`; }, wait0 = () => new Promise((r) => setTimeout(r, 20));
async function boot() {
  mute(); theme(spec()); const L = (id, o, f) => $('#' + id).replaceChildren(...Object.entries(o).map(([k, v]) => { const b = document.createElement('button'); b.textContent = v.name || v; b.dataset.id = k; b.onclick = () => f(k); return b; }));
  L('names', Object.fromEntries(CARS.map((c) => [c.id, c.name])), (k) => pickCar(k)); L('roads', Object.fromEntries(ROADS.map((k) => [k, TRIPS[k] ? (k === 'trip1' ? '출퇴근길 새롬동' : '출퇴근길 장군면') : COURSES[k].name])), (k) => { S.road = k; save(); roadUI(); }); $$('#roads button').forEach((b) => { b.style.backgroundImage = `url(./road/t/${b.dataset.id}.webp)`; b.innerHTML = `<span>${b.textContent}</span>`; }); L('ways', { w: '출근', h: '퇴근' }, (k) => { S.way = k; save(); roadUI(); }); L('times', TIMES, (k) => { S.time = k; save(); roadUI(); }); L('weas', WEATHERS, (k) => { S.wea = k; save(); roadUI(); }); L('modes', MODES, (k) => { S.mode = k; save(); roadUI(); });
  try { await Promise.race([Promise.all([document.fonts.load("400 40px 'Gasoek One'", '운전석'), document.fonts.load("italic 900 40px 'Plate Narrow'", 'A'), document.fonts.load("italic 900 40px 'Plate'", 'A'), document.fonts.load('600 16px Pretendard', '운전')]), new Promise((r) => setTimeout(r, 2500))]); } catch (e) { /* 기본 글꼴로 */ }
  const cv = $('#gl'); let why = ''; cv.addEventListener('webglcontextcreationerror', (e) => { why = e.statusMessage || ''; });
  for (const o of [{ antialias: LITE > 1, powerPreference: 'high-performance' }, { antialias: false }]) { try { R = new THREE.WebGLRenderer({ canvas: cv, stencil: false, ...o }); break; } catch (e) { why = why || e.message; } }
  if (!R) { boot0.lower(); boot0.fail(typeof WebGL2RenderingContext === 'undefined' ? '이 브라우저에는 3D 화면 기능이 없어요.<br>사파리나 크롬을 새 버전으로 올려 주세요.' : '3D 화면을 켜지 못했어요.<br>브라우저를 완전히 닫았다가 다시 열어 주세요.', why || '3D 화면 없음'); return; }
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.info.autoReset = true; cv.addEventListener('webglcontextlost', lost); { const v = R.extensions.has('EXT_color_buffer_float') || R.extensions.has('EXT_color_buffer_half_float'); if (v && LITE < 2) post = new Post(R, 4); } boot1(0.35); await wait0(); studio = new Studio(R); studio.keep = LITE ? 1 : touch ? 2 : 4; W = innerWidth; H = innerHeight; studio.size(W, H, 260); boot1(0.6); await wait0(); studio.show(spec(), color()); boot1(0.8); await wait0(); if (post) post.begin(); try { await ready(R, studio.scene, studio.cam); } catch (e) { /* 바로 그린다 */ } R.setRenderTarget(null); boot1(1); garage(); last = performance.now(); studio.tick(0.02, 0); shoot(); boot0.ok = true; boot0.busy(0); requestAnimationFrame(frame); addEventListener('resize', size); addEventListener('orientationchange', () => { setTimeout(size, 80); setTimeout(size, 420); }); if (S.steer === 'tilt' && touch && !(window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission)) tiltOn(); else if (S.steer === 'tilt') document.addEventListener('click', () => tiltOn(), { once: true });
}
boot().catch((e) => boot0.fail('여는 중에 멈췄어요.<br>다시 열어도 같으면 이 화면을 찍어 보내 주세요.', String(e && e.message).slice(0, 90))); if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
window.__drive = { S, get game() { return game; } };
