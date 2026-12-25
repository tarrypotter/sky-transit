/* 직접 운전 — 노치로 속도를 맞추고 역마다 제자리에 세운다 */
const $ = (s) => document.querySelector(s);
const KEY = 'skytransit.v1';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const KMH = 3.3;
const POWER = [0.35, 0.65, 0.95, 1.25];
const BRAKE = [0.4, 0.8, 1.2, 1.6];
const EB = 2.6;

export const COURSES = [
  { id: 'A1', route: 'A', from: 0, to: 4, name: '대전 시내 짧게' },
  { id: 'A2', route: 'A', from: 4, to: 7, name: '대동역에서 한남대' },
  { id: 'A3', route: 'A', from: 7, to: 11, name: '한남대에서 세종까지' },
  { id: 'A0', route: 'A', from: 0, to: 11, name: '노선 A 전 구간' },
  { id: 'B1', route: 'B', from: 0, to: 3, name: '정부청사에서 외삼' },
  { id: 'B2', route: 'B', from: 3, to: 7, name: '외삼에서 정부세종청사' },
  { id: 'B0', route: 'B', from: 0, to: 7, name: '노선 B 전 구간' },
];
const RANKS = [[0, '수습 기관사'], [300, '기관사'], [900, '선임 기관사'], [2000, '수석 기관사'], [4000, '하늘열차 명장']];

/* ── 노선에서 제한 속도 구간을 뽑는다 (굽을수록 낮게) ── */
export function makeLimits(line) {
  const step = 4, n = Math.ceil(line.len / step), raw = [];
  for (let i = 0; i <= n; i++) {
    const a = line.tan(Math.max(0, i * step - 7)).clone(), b = line.tan(Math.min(line.len, i * step + 7));
    const R = 14 / Math.max(1e-4, a.angleTo(b));
    raw.push(R < 42 ? 35 : R < 95 ? 55 : 85);
  }
  const wide = raw.map((_, i) => Math.min(...raw.slice(Math.max(0, i - 3), i + 4)));
  const out = [];
  wide.forEach((v, i) => {
    const last = out[out.length - 1];
    if (last && last.v === v) last.s1 = (i + 1) * step;
    else out.push({ s0: i * step, s1: (i + 1) * step, v });
  });
  for (let i = 1; i < out.length - 1; i++) {
    const w = out[i].s1 - out[i].s0;
    if (w < 26) out[i].v = Math.min(out[i].v, out[i - 1].v, out[i + 1].v);
    else if (w < 46) out[i].v = Math.min(out[i].v, Math.max(out[i - 1].v, out[i + 1].v));
  }
  const merged = [];
  out.forEach((o) => { const l = merged[merged.length - 1]; if (l && l.v === o.v) l.s1 = o.s1; else merged.push({ ...o }); });
  return merged;
}
export const limitAt = (L, s) => (L.find((o) => s < o.s1) || L[L.length - 1]).v;

/* 제한을 지키며 무리 없이 몰았을 때 걸리는 시간 */
export function parTime(L, s0, s1, grip = 1) {
  const n = Math.ceil(s1 - s0), ds = (s1 - s0) / n, v = [];
  for (let i = 0; i <= n; i++) v.push(limitAt(L, s0 + i * ds) / KMH * 0.92);
  v[0] = 0; v[n] = 0;
  for (let i = 1; i <= n; i++) v[i] = Math.min(v[i], Math.sqrt(v[i - 1] ** 2 + 2 * 0.85 * grip * ds));
  for (let i = n - 1; i >= 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] ** 2 + 2 * 0.75 * grip * ds));
  let t = 0;
  for (let i = 0; i < n; i++) t += ds / Math.max(0.35, (v[i] + v[i + 1]) / 2);
  return Math.round(t + 4);
}

/* ── 역 하나의 점수 ── */
export function scoreStop(e, late, bumps, over) {
  const d = Math.abs(e);
  const stop = d <= 0.4 ? 40 : d > 5 ? 0 : Math.round(36 - (d - 0.4) * 6);
  const time = late <= 0 ? 25 : Math.max(0, Math.round(25 - late * 1.6));
  const ride = Math.max(0, 20 - bumps * 5);
  const limit = Math.max(0, Math.round(15 - over * 3));
  return { stop, time, ride, limit, sum: stop + time + ride + limit };
}
export const gradeOf = (p) => (p >= 92 ? 'S' : p >= 82 ? 'A' : p >= 68 ? 'B' : 'C');

/* ── 저장 ── */
function load() {
  let d = {};
  try { d = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { d = {}; }
  d.best = d.best && typeof d.best === 'object' ? d.best : {};
  ['pts', 'runs', 'km', 'perfect'].forEach((k) => { d[k] = Math.max(0, Number(d[k]) || 0); });
  if (typeof d.snd !== 'boolean') d.snd = true;
  if (typeof d.help !== 'boolean') d.help = true;
  if (!COURSES.some((c) => c.id === d.course)) d.course = 'A1';
  if (d.rain !== true) d.rain = false;
  return d;
}
const rankOf = (p) => RANKS.filter((r) => r[0] <= p).pop()[1];

/* ── 소리 ── */
function makeSound(isOn) {
  let ac = null, hum = null, hg = null, hum2 = null, sq = null, sg = null;
  const init = () => {
    if (!isOn()) return null;
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return null;
    try { if (!ac) ac = new A(); if (ac.state === 'suspended') ac.resume(); } catch (e) { return null; }
    return ac;
  };
  const tone = (f, t, d, v, type) => {
    const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t;
    o.type = type || 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(v, s + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, s + d);
    o.connect(g); g.connect(ac.destination); o.start(s); o.stop(s + d + 0.05);
  };
  return {
    start() {
      if (!init() || hum) return;
      hum = ac.createOscillator(); hum2 = ac.createOscillator(); hg = ac.createGain();
      hum.type = 'sawtooth'; hum2.type = 'triangle'; hg.gain.value = 0;
      const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 620;
      hum.connect(f); hum2.connect(f); f.connect(hg); hg.connect(ac.destination); hum.start(); hum2.start();
      const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      sq = ac.createBufferSource(); sq.buffer = b; sq.loop = true; sg = ac.createGain(); sg.gain.value = 0;
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2300; bp.Q.value = 5;
      sq.connect(bp); bp.connect(sg); sg.connect(ac.destination); sq.start();
    },
    run(v, a) {
      if (!hum) return;
      const t = ac.currentTime;
      hum.frequency.setTargetAtTime(48 + v * 11, t, 0.08);
      hum2.frequency.setTargetAtTime(96 + v * 23, t, 0.08);
      hg.gain.setTargetAtTime(v < 0.05 ? 0.004 : 0.012 + Math.min(0.03, Math.abs(a) * 0.022), t, 0.1);
      sg.gain.setTargetAtTime(a < -0.5 && v > 0.2 && v < 6 ? 0.012 * -a : 0, t, 0.12);
    },
    stop() {
      if (!hum) return;
      try { [hum, hum2, sq].forEach((o) => o.stop()); } catch (e) { /* 이미 멈춤 */ }
      hum = hum2 = hg = sq = sg = null;
    },
    play(k) {
      if (!init()) return;
      if (k === 'notch') tone(880, 0, 0.03, 0.025, 'square');
      else if (k === 'door') { tone(784, 0, 0.18, 0.05, 'triangle'); tone(659, 0.18, 0.26, 0.05, 'triangle'); }
      else if (k === 'go') { tone(659, 0, 0.14, 0.05, 'triangle'); tone(988, 0.14, 0.3, 0.05, 'triangle'); }
      else if (k === 'warn') { tone(1180, 0, 0.1, 0.045, 'square'); tone(1180, 0.16, 0.1, 0.045, 'square'); }
      else if (k === 'perfect') [784, 988, 1175].forEach((f, i) => tone(f, i * 0.09, 0.26, 0.05, 'triangle'));
      else if (k === 'end') [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.36, 0.05, 'triangle'));
    },
  };
}

/* ── 화면 ── */
const HUD = `
  <div class="dv-top">
    <div class="dv-next"><small id="dvWhere">다음 역</small><b id="dvName">-</b></div>
    <div class="dv-num"><small>남은 거리</small><b id="dvDist">0m</b></div>
    <div class="dv-num"><small id="dvTimeL">도착까지</small><b id="dvTime">0초</b></div>
    <div class="dv-btns"><button type="button" id="dvCam">시점</button><button type="button" id="dvSnd">소리</button><button type="button" id="dvQuit">나가기</button></div>
    <div class="dv-line" id="dvLine"></div>
  </div>
  <canvas id="dvRain" aria-hidden="true"></canvas>
  <div class="dv-msg" id="dvMsg" role="status"></div>
  <div class="dv-card" id="dvCard" hidden></div>
  <div class="dv-stop" id="dvStop" hidden><div class="dv-scale"><i class="mark"></i><i class="nose" id="dvNose"></i></div><b id="dvErr"></b></div>
  <div class="dv-left">
    <div class="dv-speed"><b id="dvSpd">0</b><span>km/h</span></div>
    <div class="dv-limit"><b id="dvLim">85</b></div>
    <small id="dvLimNext"></small>
    <div class="dv-hint" id="dvHint"></div>
  </div>
  <div class="dv-right">
    <div class="dv-lever" id="dvLever" role="slider" aria-label="운전 레버" aria-valuemin="-4" aria-valuemax="4" aria-valuenow="0" tabindex="0">
      ${[4, 3, 2, 1, 0, -1, -2, -3, -4].map((n) => `<i data-n="${n}" class="${n > 0 ? 'p' : n < 0 ? 'b' : 'z'}">${n > 0 ? '가속 ' + n : n < 0 ? '제동 ' + -n : '중립'}</i>`).join('')}
    </div>
    <button type="button" class="dv-eb" id="dvEb">비상 제동</button>
  </div>`;

export function createDrive(app) {
  const data = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* 저장 공간 없음 */ } };
  const snd = makeSound(() => data.snd);
  const limits = {};
  let D = null;

  const root = document.createElement('div');
  root.id = 'drive';
  root.hidden = true;
  root.innerHTML = HUD;
  document.body.appendChild(root);
  const menu = document.createElement('div');
  menu.id = 'driveMenu';
  menu.hidden = true;
  document.body.appendChild(menu);

  const stName = (c, i) => app.routes[c.route].stations[i].name;

  function openMenu() {
    const pick = COURSES.find((c) => c.id === data.course);
    menu.innerHTML = `<div class="dm-card">
      <div class="dm-head"><div><b>직접 운전</b><small>${rankOf(data.pts)}${data.runs ? ` · ${data.runs}번 운행 · 딱 맞춘 정차 ${data.perfect}번` : ''}</small></div><button type="button" data-x aria-label="닫기">✕</button></div>
      <div class="dm-list">${COURSES.map((c) => {
        const b = data.best[c.id];
        return `<button type="button" data-c="${c.id}" class="${c === pick ? 'on' : ''}"><span><b>${c.name}</b><small>${stName(c, c.from)} → ${stName(c, c.to)} · ${c.to - c.from + 1}개 역</small></span><em>${b ? `${gradeOf(b)} · ${b}점` : ''}</em></button>`;
      }).join('')}</div>
      <div class="dm-opt"><button type="button" data-rain class="${data.rain ? 'on' : ''}">비 오는 날</button><button type="button" data-help class="${data.help ? 'on' : ''}">제동 도우미</button></div>
      <button type="button" class="dm-go" data-go>출발하기</button></div>`;
    menu.hidden = false;
  }
  menu.addEventListener('click', (e) => {
    if (e.target === menu || e.target.closest('[data-x]')) { menu.hidden = true; return; }
    const c = e.target.closest('[data-c]');
    if (c) { data.course = c.dataset.c; save(); openMenu(); return; }
    if (e.target.closest('[data-rain]')) { data.rain = !data.rain; save(); openMenu(); return; }
    if (e.target.closest('[data-help]')) { data.help = !data.help; save(); openMenu(); return; }
    if (e.target.closest('[data-go]')) { menu.hidden = true; begin(data.course); }
    if (e.target.closest('[data-menu]')) openMenu();
  });

  function begin(id) {
    if (D) end();
    const c = COURSES.find((x) => x.id === id);
    app.take(c.route);
    const v = app.fleet().vehicles[0], st = app.stations(), line = app.line();
    limits[c.route] = limits[c.route] || makeLimits(line);
    D = { c, v, st, line, L: limits[c.route], grip: data.rain ? 0.78 : 1, notch: 0, eb: false, a: 0, idx: c.from, phase: 'ready', t: 3.2, leg: 0, par: 0,
      bumps: 0, over: 0, overT: 0, legs: [], cam: 'forward', flips: 0, lastSign: 0, lastFlip: -9, clock: 0, dist: 0, people: 24, rain: data.rain };
    v.manual = true; v.dir = 1; v.u = app.lane; v.s = clamp(st[c.from].s, 14, line.len - 14); v.v = 0; v.state = 'run'; v.doorTarget = 1; v.doorOpen = 1;
    D.start = v.s;
    app.others(v, false);
    app.camera('forward');
    document.body.classList.add('driving');
    root.hidden = false;
    $('#dvCard').hidden = true;
    paintLine();
    setLeg();
    paint();
    snd.start(); snd.play('door');
    msg(`${st[c.from].name}입니다. 곧 출발해요`, 2600);
  }
  const goal = (i) => clamp(D.st[i].s, 14, D.line.len - 14);
  function setLeg() {
    D.next = D.idx + 1; D.leg = 0; D.bumps = 0; D.over = 0; D.eb = false;
    D.par = parTime(D.L, D.v.s, goal(D.next), D.grip);
    app.mark(goal(D.next) + D.v.len / 2);
  }
  function end() {
    if (!D) return;
    const v = D.v;
    v.manual = false; v.state = 'run'; v.v = 0; v.doorTarget = 0; v.targetIdx = Math.min(D.st.length - 1, D.next || D.idx + 1); v.dir = 1;
    app.others(v, true);
    app.mark(null);
    D = null;
    snd.stop();
    root.hidden = true;
    document.body.classList.remove('driving');
    app.release();
  }

  let msgT = 0;
  function msg(t, ms = 1800) {
    const m = $('#dvMsg'); m.textContent = t; m.classList.add('on');
    clearTimeout(msgT); msgT = setTimeout(() => m.classList.remove('on'), ms);
  }
  function setNotch(n) {
    if (!D || D.phase === 'stop' || D.phase === 'done') return;
    n = clamp(Math.round(n), -4, 4);
    if (D.phase === 'ready' && n > 0) { msg('출발 신호를 기다려요', 900); return; }
    if (D.eb && D.v.v > 0.05) return;
    D.eb = false;
    if (n === D.notch) return;
    const sg = Math.sign(n);
    if (sg && D.lastSign && sg !== D.lastSign && D.v.v > 1) {
      if (D.clock - D.lastFlip < 1.2) { D.bumps += 1; msg('급하게 바꾸면 손님이 흔들려요', 1200); }
      D.lastFlip = D.clock;
    }
    if (sg) D.lastSign = sg;
    D.notch = n; snd.play('notch'); paintLever();
  }
  function emergency() {
    if (!D || D.phase !== 'run' || D.v.v < 0.2 || D.eb) return;
    D.eb = true; D.notch = -4; D.bumps += 2; snd.play('warn'); msg('비상 제동', 1200); paintLever();
  }

  /* 매 프레임: 속도와 위치 */
  function update(dt) {
    if (!D) return;
    const v = D.v;
    D.clock += dt;
    if (D.phase === 'ready') {
      D.t -= dt;
      if (D.t < 1.1) v.doorTarget = 0;
      if (D.t <= 0) { D.phase = 'run'; D.leg = 0; snd.play('go'); msg('출발하세요', 1600); }
    } else if (D.phase === 'run') {
      D.leg += dt;
      const n = D.notch;
      let want = 0;
      if (D.eb) want = -EB * D.grip;
      else if (n > 0) want = POWER[n - 1] * (0.85 + 0.15 * D.grip) * Math.min(1, 15 / Math.max(15, v.v * 1.05));
      else if (n < 0) want = -BRAKE[-n - 1] * D.grip;
      const drag = v.v > 0.05 ? 0.018 + v.v * v.v * 0.0004 : 0;
      D.a += (want - D.a) * Math.min(1, dt * (D.eb ? 5 : 2.6));
      const was = v.v;
      v.v = Math.max(0, v.v + (D.a - drag) * dt);
      if (v.v < 0.03 && D.a <= 0) v.v = 0;
      v.s = Math.min(D.line.len - 0.5, v.s + v.v * dt);
      D.dist += v.v * dt;
      const lim = limitAt(D.L, v.s), kmh = v.v * KMH;
      if (kmh > lim + 2) {
        D.over += dt * Math.min(2.5, (kmh - lim) / 8);
        if ((D.overT -= dt) <= 0) { D.overT = 1.4; snd.play('warn'); }
      } else D.overT = 0;
      const e = v.s - goal(D.next);
      if (was > 0 && v.v === 0 && e > -5) { if (D.a < -1.0 && !D.eb) D.bumps += 1; arrive(e); D.a = 0; }
      else if (e > 5) arrive(e, true);
      else if (v.v === 0 && was > 0 && e > -40) msg(`${Math.ceil(-e)}m 더 가야 해요`, 1500);
    } else if (D.phase === 'stop') {
      D.t -= dt;
      v.v = Math.max(0, v.v - 1.8 * dt); v.s = Math.min(D.line.len - 0.5, v.s + v.v * dt);
      if (D.t <= 0) {
        $('#dvCard').hidden = true;
        if (D.idx >= D.c.to) finish();
        else if (v.v < 0.05) { D.phase = 'ready'; D.t = 1.6; D.notch = 0; paintLever(); setLeg(); }
      }
    }
    if (!D) return;
    snd.run(v.v, D.phase === 'run' ? D.a : 0);
    paint(dt);
  }

  function arrive(e, passed) {
    const late = D.leg - D.par;
    const r = passed || e > 5 ? { stop: 0, time: 0, ride: Math.max(0, 20 - D.bumps * 5), limit: Math.max(0, Math.round(15 - D.over * 3)) } : scoreStop(e, late, D.bumps, D.over);
    if (r.sum === undefined) r.sum = r.ride + r.limit;
    r.name = D.st[D.next].name; r.e = e; r.miss = !!(passed || e > 5);
    D.legs.push(r); D.idx = D.next; D.phase = 'stop'; D.t = r.miss ? 2.6 : 3.4; D.notch = 0; D.a = 0; paintLever();
    if (!r.miss) { D.v.doorTarget = 1; snd.play(r.stop === 40 ? 'perfect' : 'door'); D.people += Math.round(6 + r.sum / 8); if (r.stop === 40) data.perfect += 1; }
    else snd.play('warn');
    const c = $('#dvCard');
    c.innerHTML = `<b>${r.miss ? `${r.name} 역을 지나쳤어요` : r.stop === 40 ? '딱 맞게 섰어요' : `${Math.abs(e).toFixed(1)}m ${e > 0 ? '지나서' : '못 미쳐'} 섰어요`}</b>
      <div class="dv-pts">${[['정차', r.stop, 40], ['시간', r.time, 25], ['승차감', r.ride, 20], ['속도', r.limit, 15]].map((x) => `<span>${x[0]}<em>${x[1]}</em><i style="--w:${x[1] / x[2] * 100}%"></i></span>`).join('')}</div><strong>${r.sum}점</strong>`;
    c.hidden = false;
    paintLine();
  }

  function finish() {
    const n = D.legs.length, avg = Math.round(D.legs.reduce((a, l) => a + l.sum, 0) / n), g = gradeOf(avg), c = D.c, old = data.best[c.id] || 0;
    const before = rankOf(data.pts), gain = Math.round(avg * n / 4 * (D.rain ? 1.2 : 1));
    data.pts += gain; data.runs += 1; data.km += D.dist * 16 / 1000;
    if (avg > old) data.best[c.id] = avg;
    save();
    const after = rankOf(data.pts), people = D.people, legs = D.legs;
    D.phase = 'done';
    snd.play('end');
    end();
    menu.innerHTML = `<div class="dm-card dm-result"><div class="dm-grade g${g}">${g}</div><h2>${c.name} 운행 끝</h2>
      <p>평균 ${avg}점${avg > old ? (old ? ` · 최고 기록 ${old}점을 넘었어요` : ' · 첫 기록이에요') : ` · 최고 ${old}점`}<br>손님 ${people}명을 태웠어요</p>
      ${after !== before ? `<p class="up">${after}가 됐어요</p>`.replace('명장가', '명장이') : ''}
      <div class="dm-legs">${legs.map((l) => `<div><span>${l.name}</span><i style="--w:${l.sum}%"></i><em>${l.miss ? '지나침' : l.sum}</em></div>`).join('')}</div>
      <button type="button" class="dm-go" data-go>다시 운전하기</button><button type="button" class="dm-sub" data-menu>다른 구간</button><button type="button" class="dm-sub" data-x>구경하기</button></div>`;
    menu.hidden = false;
  }

  /* ── 그리기 ── */
  function paintLine() {
    const c = D.c;
    let h = '';
    for (let i = c.from; i <= c.to; i++) h += `<i class="${i <= D.idx ? 'ok' : i === D.idx + 1 ? 'nx' : ''}"></i>`;
    $('#dvLine').innerHTML = h;
  }
  function paintLever() {
    const el = $('#dvLever');
    el.querySelectorAll('i').forEach((i) => i.classList.toggle('on', Number(i.dataset.n) === D.notch));
    el.setAttribute('aria-valuenow', String(D.notch));
    $('#dvEb').classList.toggle('on', D.eb);
  }
  const txt = (id, t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; };
  function paint(dt = 0) {
    const v = D.v, s = v.s, kmh = Math.round(v.v * KMH), lim = limitAt(D.L, s);
    const tgt = D.phase === 'stop' || D.phase === 'done' ? D.idx : D.next, d = goal(tgt) - s, left = Math.round(D.par - D.leg);
    txt('#dvWhere', D.phase === 'stop' ? '이번 역' : '다음 역');
    txt('#dvName', D.st[tgt].name);
    txt('#dvDist', d < 0 ? `${(-d).toFixed(0)}m 지남` : d < 20 ? `${d.toFixed(1)}m` : `${Math.round(d)}m`);
    txt('#dvTimeL', left >= 0 ? '도착까지' : '늦음');
    txt('#dvTime', `${Math.abs(left)}초`);
    $('#dvTime').classList.toggle('bad', left < 0);
    txt('#dvSpd', String(kmh));
    $('#dvSpd').classList.toggle('bad', kmh > lim + 2);
    txt('#dvLim', String(lim));
    const nx = D.L.find((o) => o.s0 > s && o.v < lim && o.s0 - s < 130);
    txt('#dvLimNext', nx && nx.s0 < goal(D.next) ? `${Math.round(nx.s0 - s)}m 앞 ${nx.v}` : '');
    /* 제동 도우미: 지금 속도로 서려면 필요한 세기 */
    let hint = '', hot = false;
    if (data.help && D.phase === 'run') {
      const lag = v.v * 0.45, need = v.v * v.v / (2 * Math.max(0.6, d - lag)) / D.grip;
      const curve = nx && v.v * KMH > nx.v ? (v.v ** 2 - (nx.v / KMH) ** 2) / (2 * Math.max(1, nx.s0 - s - lag)) / D.grip : 0;
      const q = Math.max(need, curve);
      if (v.v < 0.05 && d > 5) hint = '레버를 가속으로';
      else if (q > 0.62) { const b = BRAKE.findIndex((x) => x >= q * 0.97); hint = b < 0 ? '비상 제동!' : `제동 ${b + 1}`; hot = q > 0.7; }
      else if (kmh > lim) hint = '속도 줄이기';
      else if (D.notch < 0 && need < 0.3 && d > 8) hint = '제동 풀기';
    }
    txt('#dvHint', hint);
    $('#dvHint').classList.toggle('hot', hot);
    const near = d < 45 && d > -13;
    $('#dvStop').hidden = !near;
    if (near) {
      $('#dvNose').style.left = `${clamp(78 - d * (78 / 45), 0, 100)}%`;
      txt('#dvErr', d > 5 ? `${d.toFixed(1)}m` : Math.abs(d) <= 0.4 ? '딱 맞음' : d > 0 ? `${d.toFixed(1)}m 더` : `${(-d).toFixed(1)}m 지남`);
      $('#dvStop').classList.toggle('ok', Math.abs(d) <= 0.4);
    }
    rain(dt, v.v);
  }
  const rc = $('#dvRain'), rg = rc.getContext && rc.getContext('2d'), drops = [];
  function rain(dt, sp) {
    if (!rg) return;
    if (!D.rain) { if (rc.width > 1) { rc.width = 1; rc.height = 1; } return; }
    const w = window.innerWidth, h = window.innerHeight;
    if (rc.width !== w || rc.height !== h) { rc.width = w; rc.height = h; }
    while (drops.length < 90) drops.push({ x: Math.random() * w, y: Math.random() * h, k: 0.6 + Math.random() * 0.8 });
    rg.clearRect(0, 0, w, h);
    rg.fillStyle = 'rgba(40,60,78,.20)'; rg.fillRect(0, 0, w, h);
    rg.strokeStyle = 'rgba(205,228,240,.42)'; rg.lineWidth = 1.1; rg.beginPath();
    drops.forEach((p) => {
      const dx = (p.x - w / 2) * 0.0024 * sp, dy = 15 * p.k;
      p.x += dx * 26 * dt; p.y += 760 * p.k * dt;
      if (p.y > h || p.x < -20 || p.x > w + 20) { p.x = Math.random() * w; p.y = -20; }
      rg.moveTo(p.x, p.y); rg.lineTo(p.x + dx * 0.6, p.y + dy);
    });
    rg.stroke();
  }

  /* ── 조작 ── */
  const lever = $('#dvLever');
  let drag = false;
  const pick = (e) => {
    const r = lever.getBoundingClientRect();
    setNotch(4 - Math.floor(clamp((e.clientY - r.top) / r.height, 0, 0.999) * 9));
  };
  lever.addEventListener('pointerdown', (e) => { e.preventDefault(); drag = true; try { lever.setPointerCapture(e.pointerId); } catch (x) { /* 캡처 못 함 */ } pick(e); });
  lever.addEventListener('pointermove', (e) => { if (drag) pick(e); });
  ['pointerup', 'pointercancel'].forEach((t) => lever.addEventListener(t, () => { drag = false; }));
  $('#dvEb').addEventListener('click', emergency);
  $('#dvQuit').addEventListener('click', end);
  $('#dvCam').addEventListener('click', () => { D.cam = { forward: 'chase', chase: 'passenger', passenger: 'forward' }[D.cam]; app.camera(D.cam); });
  const sb = $('#dvSnd');
  const paintSnd = () => { sb.classList.toggle('on', data.snd); sb.textContent = data.snd ? '소리 켬' : '소리 끔'; };
  sb.addEventListener('click', () => { data.snd = !data.snd; save(); paintSnd(); if (data.snd) snd.start(); else snd.stop(); });
  paintSnd();
  window.addEventListener('keydown', (e) => {
    if (!D) return;
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); setNotch(D.notch + 1); }
    else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { e.preventDefault(); setNotch(D.notch - 1); }
    else if (e.key === ' ') { e.preventDefault(); emergency(); }
    else if (e.key === '0' || e.key === 'n') setNotch(0);
    else if (e.key === 'c' || e.key === 'C') $('#dvCam').click();
    else if (e.key === 'Escape') end();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) snd.stop(); else if (D) snd.start(); });

  return { openMenu, begin, end, update, setNotch, emergency, get active() { return !!D; }, get run() { return D; }, data };
}
