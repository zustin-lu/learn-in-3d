// Đạo diễn: chạy kịch bản theo thời gian cố định, vẽ nhãn lên canvas 2D, mã hóa bằng WebCodecs.
import * as THREE from 'three';
import { Stage, PAL as C, ease } from 'app/three/stage.js';
import { Kit, G } from 'app/three/kit.js';
import { World } from 'app/world/world.js';
import { patch } from 'app/world/patch.js';
import { big } from 'app/fmt.js';
import { KINDS } from 'course/world/models.js';

const Q = new URLSearchParams(location.search), DPR = +(Q.get('dpr') || 1.5), OW = +(Q.get('w') || 1920), OH = OW * 9 / 16, W = 1920, H = 1080, FPS = 60;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = t => t * t * t * (t * (t * 6 - 15) + 10);
let seed = 7; const rng = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// Mọi ngẫu nhiên của kịch bản theo hạt cố định (các đoạn quay song song phải khớp nhau); riêng lúc vẽ thì trả lại hàm gốc
const nativeRandom = Math.random, seeded = f => f(), unseeded = f => { Math.random = nativeRandom; try { return f(); } finally { Math.random = rng; } }; Math.random = rng;

const stage = new Stage(document.getElementById('h')); stage.dpr = stage.maxDpr = DPR; stage.resize();
stage.inset = [+(Q.get('it') || 96), +(Q.get('ib') || 132)];
export const k = new Kit(stage, { packets: 1500 });
class Film extends World {
  frameBox() {}
  set(t, o) { const old = new Map([...this.links].map(([key, l]) => [key, l.geo])); super.set(t, o); if (!o?.instant) for (const [key, l] of this.links) if (old.has(key) && old.get(key) !== l.geo) l.grow = 0; }
}
export const world = new Film(k); const worldTick = k.tick, ticks = new Set();
k.tick = (dt, t) => { worldTick(dt, t); for (const f of ticks) f(dt, t); };
export const onTick = f => { ticks.add(f); return () => ticks.delete(f); };
stage.show(k, true);
// Nắng cố định cho cả bản đồ để bóng không nhảy khi máy quay di chuyển
stage.sun.shadow.mapSize.setScalar(4096); stage.sun.shadow.bias = -.0002; stage.sun.shadow.normalBias = .04; stage.light({ box: [35, 0, 32], center: [-1.5, 0, -3] });
stage.renderer.shadowMap.autoUpdate = true;

export let T = { nodes: {}, links: [] };
export const P = (p, o) => { T = patch(T, p); world.set(T, o); };
export const setT = (t, o) => { T = t; world.set(T, o); };

// ── Máy quay
let tight = false; // script.js xuất TIGHT = true thì máy quay tự lùi vừa khít hộp, chừa chỗ cho nhãn
const cam = { a: null, b: null, t: 0, d: 1 };
export function shot(ids, { d = 1.7, az = -.32, pol = .98, zoom = 1, box, h = 2.4, instant } = {}) {
  let [x0, x1, z0, z1] = box || [1e9, -1e9, 1e9, -1e9];
  for (const id of ids || []) { const n = T.nodes[id]; if (!n) { console.error('shot: thiếu ' + id); continue; } const r = KINDS[n.k].r + .5; x0 = Math.min(x0, n.x - r); x1 = Math.max(x1, n.x + r); z0 = Math.min(z0, n.z - r); z1 = Math.max(z1, n.z + r); }
  let b;
  if (tight) {
    // Lùi vừa đủ và canh giữa theo hình chiếu thật: mọi góc của hộp nằm trong khung, chừa chỗ cho nhãn và tên khái niệm
    const sa = Math.sin(az), ca = Math.cos(az), sp = Math.sin(pol), cp = Math.cos(pol), th = Math.tan(stage.camera.fov * Math.PI / 360), tx = th * stage.camera.aspect;
    if (x1 - x0 < 6) { const m = (x0 + x1) / 2; x0 = m - 3; x1 = m + 3; }
    let cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, lo = 4, hi = 90; const y0 = .9;
    const ext = D => { const e = [9, -9, 9, -9]; for (const X of [x0, x1]) for (const Z of [z0, z1]) for (const Y of [0, h + .3]) { const x = X - cx, y = Y - y0, z = Z - cz, w = D - (x * sa * sp + y * cp + z * ca * sp), u = (x * ca - z * sa) / w / tx, v = (-x * sa * cp + y * sp - z * ca * cp) / w / th; e[0] = Math.min(e[0], u); e[1] = Math.max(e[1], u); e[2] = Math.min(e[2], v); e[3] = Math.max(e[3], v); } return e; };
    const fits = D => { for (let i = 0; i < 14; i++) { const [l, r, dn, up] = ext(D), mx = (l + r) / 2 * D * tx, my = ((dn + up) / 2 + .07) * D * th / cp; cx += mx * ca - my * sa; cz += -mx * sa - my * ca; } const [l, r, dn, up] = ext(D); return r - l < 1.88 && up - dn < 1.5; };
    for (let i = 0; i < 18; i++) { const D = (lo + hi) / 2; fits(D) ? hi = D : lo = D; } fits(hi);
    b = { az, pol, dist: hi * zoom, x: cx, y: y0, z: cz };
  } else {
    stage.rig.fit({ center: [(x0 + x1) / 2, .9, (z0 + z1) / 2], box: [Math.max(6, x1 - x0), h, Math.max(3, z1 - z0)], az, pol }, true, true);
    b = { ...stage.rig.b }; b.dist *= zoom * +(Q.get('z') || .7);
  }
  cam.a = cam.a ? { ...cam.cur } : b; cam.b = b; cam.t = instant ? 1 : 0; cam.d = d; cam.cur ||= { ...b }; if (instant) cam.cur = { ...b };
}
function moveCam(dt, time) {
  if (!cam.b) return; cam.t = Math.min(1, cam.t + dt / cam.d); const e = smooth(cam.t), a = cam.a, b = cam.b, c = {};
  for (const q of ['az', 'pol', 'x', 'y', 'z']) c[q] = lerp(a[q], b[q], e); c.dist = Math.exp(lerp(Math.log(a.dist), Math.log(b.dist), e)); cam.cur = c;
  Object.assign(stage.rig.c, c, { az: c.az + .03 * Math.sin(time * .19), dist: c.dist * (1 + .012 * Math.sin(time * .27)), oy: (stage.inset[1] - stage.inset[0]) / 2 }); stage.rig.update(0);
  stage.gmat.uniforms.R.value = c.dist * .62; stage.gmat.uniforms.C.value.set(c.x, c.z);
  for (const s of bills) s.rotation.y = stage.rig.c.az;
}
export const bills = new Set(), az = () => stage.rig.c.az;
/** Bảng chữ luôn quay về máy quay */
export const sign = (text, w, h, x, y, z, o) => { const s = k.sign(text, w, h, o); s.position.set(x, y, z); bills.add(s); return s; };
export const drop = o => { bills.delete(o); extra.delete(o); return k.move(o, { s: 1e-4 }, 260, ease.in, 0, true).then(() => k.remove(o)); };

// ── Lớp 2D: nhãn, tên khái niệm, số khách, tối trời
export const ui = { show: new Set(), title: null, old: null, users: 10, from: 10, ut: 1, night: 0, nightTo: 0, fade: 1, fadeTo: 0, count: 0, countTo: 0, unit: '' };
export const extra = new Map(); // vật 3D → { text, y, tone }
export const show = (...ids) => { ui.show = new Set(ids); };
export const title = (vi, en) => { if (ui.title) ui.old = { ...ui.title, out: 0 }; ui.title = vi ? { vi, en, t: 0 } : null; };
export const users = n => { ui.from = ui.users; ui.to = n; ui.ut = 0; };
const cv = document.createElement('canvas'); cv.width = OW; cv.height = OH; const g = cv.getContext('2d', { alpha: false }); cv.id = 'o'; if (Q.get('view')) document.body.append(cv);
const v = new THREE.Vector3(), lab = new Map(), F = (w, s) => `${w} ${s}px "Be Vietnam Pro", sans-serif`;
const TONE = { hot: ['#b5513e', '#fff'], good: ['#3a765c', '#fff'], dead: ['#c4cbc3', '#45544c'], '': ['#f8f6ef', '#2f3d37'] };
const pretty = n => { const p = 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, n))) - 1); return Math.round(n / p) * p; };
function labels(dt, draw) {
  const L = [];
  for (const [id, n] of world.nodes) L.push({ key: n.g, obj: n.g, on: ui.show.has(id) && n.g.scale.x > .6, text: n.d.name || n.K.name, y: n.K.h + .12, st: n.d.st || '', load: n.d.st === 'dead' ? null : n.d.load });
  for (const [o, e] of extra) L.push({ key: o, obj: o, on: o.scale.x > .5, text: e.text, y: e.y, st: e.tone || '', load: null });
  const seen = new Set(), on = [];
  for (const l of L) {
    seen.add(l.key); let s = lab.get(l.key); if (!s) lab.set(l.key, s = { a: 0, dy: 0, load: l.load ?? 0 });
    s.a = clamp(s.a + (l.on ? dt * 5 : -dt * 6)); s.load += ((l.load ?? 0) - s.load) * Math.min(1, dt * 6); if (!s.a) continue;
    if (l.obj.getWorldPosition) l.obj.getWorldPosition(v); else v.set(...l.obj); v.y = Math.max(0, v.y) * .5 + l.y; v.project(stage.camera);
    g.font = F(600, 27); l.s = s; l.w = g.measureText(l.text).width + 34; l.h = l.load != null ? 52 : 44; l.px = (v.x * .5 + .5) * W; l.py = (-v.y * .5 + .5) * H; on.push(l);
  }
  for (const key of lab.keys()) if (!seen.has(key)) lab.delete(key);
  on.sort((a, b) => b.py - a.py);
  on.forEach((l, i) => { let y = l.py; for (let j = 0; j < i; j++) { const o = on[j]; if (Math.abs(o.px - l.px) < (o.w + l.w) / 2 + 6 && y > o.oy - o.h - 5 && y - l.h < o.oy + 5) { y = o.oy - o.h - 6; j = -1; } } l.oy = y; l.s.dy += (y - l.py - l.s.dy) * (l.s.a < .3 ? 1 : Math.min(1, dt * 7)); });
  if (window.scan && time > 1) { // soát: nhãn lòi ra ngoài khung, đè ô số khách, đè tên khái niệm
    const tw = ui.title ? (g.font = F(800, 62), g.measureText(ui.title.vi).width) : 0;
    for (const l of on) if (l.s.a > .8) { const x0 = l.px - l.w / 2, x1 = l.px + l.w / 2, y1 = l.py + l.s.dy, y0 = y1 - l.h, why = x0 < 24 || x1 > W - 24 || y0 < 20 || y1 > H - 20 ? 'ngoài khung' : x0 < 470 && y0 < 140 ? 'đè số khách' : tw && x1 > W - 110 - tw && y1 > 900 ? 'đè tên' : ''; if (why) { const q = window.scan[l.text + ' ' + why] ||= { from: time, n: 0 }; q.n++; q.to = time; } }
    if (tw && !ui.old) for (const [id, n] of world.nodes) { n.g.getWorldPosition(v); const c = v.clone(), r = KINDS[n.d.k].r; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [a, b, h] of [[-1, -1, 0], [1, -1, 0], [-1, 1, 0], [1, 1, 0], [0, 0, 1]]) { v.set(c.x + a * r * .8, h * n.K.h * .8, c.z + b * r * .8).project(stage.camera); const x = (v.x * .5 + .5) * W, y = (-v.y * .5 + .5) * H; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (x1 > W - 104 - tw && x0 < W - 104 && y1 > 915 && y0 < 1015) { const q = window.scan['khối ' + id + ' dưới chữ ' + ui.title.vi] ||= { from: time, n: 0 }; q.n++; q.to = time; } }
    for (const id of ui.show) { const n = world.nodes.get(id); if (!n || n.g.scale.x < .9) continue; n.g.getWorldPosition(v); v.project(stage.camera); if (Math.abs(v.x) > .95 || Math.abs(v.y) > .93) { const q = window.scan['khối ' + id + ' ngoài khung'] ||= { from: time, n: 0 }; q.n++; q.to = time; } }
  }
  if (!draw) return;
  for (const l of on.reverse()) {
    const [bg, fg] = TONE[l.st] || TONE[''], x = l.px - l.w / 2, y = l.py + l.s.dy - l.h; g.globalAlpha = l.s.a;
    g.shadowColor = 'rgba(40,58,50,.16)'; g.shadowBlur = 12; g.shadowOffsetY = 3; g.fillStyle = bg; g.beginPath(); g.roundRect(x, y, l.w, l.h, 13); g.fill(); g.shadowColor = 'transparent';
    g.fillStyle = fg; g.font = F(600, 27); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(l.text, l.px, y + (l.load != null ? 21 : 23));
    if (l.load != null) { g.fillStyle = l.st === 'hot' ? 'rgba(255,255,255,.35)' : 'rgba(47,61,55,.14)'; g.beginPath(); g.roundRect(x + 15, y + 40, l.w - 30, 6, 3); g.fill(); g.fillStyle = l.st === 'hot' ? '#fff' : l.s.load > .7 ? '#c4954a' : '#3a765c'; g.beginPath(); g.roundRect(x + 15, y + 40, Math.max(6, (l.w - 30) * clamp(l.s.load)), 6, 3); g.fill(); }
  }
  g.globalAlpha = 1;
}
function overlay(dt, draw) {
  ui.night += (ui.nightTo - ui.night) * Math.min(1, dt * 3.2); ui.fade = clamp(ui.fade + Math.sign(ui.fadeTo - ui.fade) * dt * 1.1); ui.count = clamp(ui.count + (ui.countTo ? dt : -dt) * 2.5);
  if (ui.to != null) { ui.ut = Math.min(1, ui.ut + dt / 1.1); ui.users = ui.ut >= 1 ? ui.to : pretty(Math.exp(lerp(Math.log(ui.from), Math.log(ui.to), ease.io(ui.ut)))); }
  if (ui.title) ui.title.t = Math.min(1, ui.title.t + dt * 2.4); if (ui.old) { ui.old.out += dt * 4; if (ui.old.out >= 1) ui.old = null; }
  if (!draw) return;
  const card = (c, a, dy) => {
    const n = clamp((ui.night - .2) / .1), R = W - 104, mix = (x, y) => `rgb(${x.map((q, i) => Math.round(lerp(q, y[i], n)))})`; g.textAlign = 'right'; g.textBaseline = 'alphabetic'; g.font = F(800, 62); const w = g.measureText(c.vi).width;
    g.globalAlpha = a * (1 - n); g.save(); g.translate(R - w / 2, 966 + dy); g.scale(w / 2 + 190, 150); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, 'rgba(207,217,204,.92)'); q.addColorStop(.45, 'rgba(207,217,204,.75)'); q.addColorStop(1, 'rgba(207,217,204,0)'); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
    g.globalAlpha = a; g.fillStyle = mix([47, 61, 55], [248, 246, 239]); g.fillText(c.vi, R, 962 + dy); g.font = F(500, 34); g.fillStyle = mix([77, 92, 84], [223, 230, 218]); g.fillText(c.en, R - 2, 1014 + dy); g.globalAlpha = 1;
  };
  if (ui.old) card(ui.old, 1 - ui.old.out, 0); if (ui.title) { const e = ease.out(ui.title.t); card(ui.title, ui.old ? 0 : e, (1 - e) * 26); }
  if (ui.count) { const t = (big(ui.users) + ui.unit).replace(/^1 people$/, '1 person'); g.globalAlpha = ui.count; g.font = F(700, 34); const w = g.measureText(t).width + 96; g.fillStyle = '#3b5147'; g.beginPath(); g.roundRect(104, 62, w, 66, 20); g.fill(); g.fillStyle = '#ecc472'; g.beginPath(); g.arc(139, 86, 9, 0, 7); g.fill(); g.beginPath(); g.roundRect(125, 98, 28, 17, [12, 12, 4, 4]); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(t, 168, 97); g.globalAlpha = 1; }
}

// ── Thời gian: mỗi câu dài bao lâu thì lấy từ tiếng đọc, việc trên màn hình bám theo chữ
/** script.js: BEATS = [[câu, nghỉ sau câu (giây), [mốc, việc], …]]. Mốc là số giây từ đầu câu, hoặc một cụm từ trong câu.
    Lời đọc tiếng khác không có cụm từ đó, nên đánh dấu "|" ngay trước chữ ứng với từng mốc chữ, theo thứ tự. */
async function timeline({ BEATS }) {
  const [N, D] = await Promise.all(['words', 'durations'].map(f => fetch(`/${f}.json`).then(r => r.json()))); let t = 1.4; const events = [], marks = [];
  for (const [key, gap, ...ev] of BEATS) {
    const raw = N[key], { seconds: d, parts } = D[key] || {}; if (!raw || !d) throw Error('thiếu câu ' + key); marks.push([key, +t.toFixed(3), d]);
    const text = raw.replaceAll('|', ''), bars = [...raw.matchAll(/\|/g)].map((m, i) => m.index - i); let n = 0; const words = ev.filter(e => typeof e[0] === 'string').length; if (bars.length && bars.length !== words) throw Error(`${key}: ${bars.length} dấu | cho ${words} mốc chữ`);
    for (const [at, fn] of ev) { let x = at; if (typeof at === 'string') { const i = bars.length ? bars[n++] : text.indexOf(at); if (i < 0) throw Error(`${key}: không có “${at}”`); const p = parts.find(q => i < q[1]); x = p[2] + (i - p[0]) / (p[1] - p[0]) * (p[3] - p[2]); } events.push([Math.max(0, t + x), fn, key + ':' + at]); }
    t += d + gap * 1.35; // khoảng nghỉ giữa hai ý
  }
  const miss = Object.keys(N).filter(key => !BEATS.some(b => b[0] === key)); if (miss.length) throw Error('chưa dùng: ' + miss);
  events.push([t - 1, () => { ui.fadeTo = 1; }, 'fade']); events.sort((a, b) => a[0] - b[0]); return { events, duration: t, marks };
}

// ── Một khung hình
const mc = new MessageChannel(); let wake; mc.port1.onmessage = () => wake(); const macro = () => new Promise(r => { wake = r; mc.port2.postMessage(0); });
let time = 0, EV = [], ei = 0; export const now = () => time;
const SKIP = 2; // mô phỏng 60 bước mỗi giây, quay 30 khung mỗi giây
async function step(draw) {
  while (ei < EV.length && EV[ei][0] <= time + 1e-6) { const e = EV[ei++]; try { seeded(e[1]); } catch (x) { console.error(e[2], x); } }
  await macro(); const dt = 1 / FPS; seeded(() => k.step(dt)); await macro(); moveCam(dt, time);
  stage.camera.updateMatrixWorld();
  if (draw) {
    unseeded(() => stage.renderer.render(stage.scene, stage.camera)); g.setTransform(OW / W, 0, 0, OW / W, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(stage.renderer.domElement, 0, 0, W, H);
  }
  overlay(dt, false); if (draw && ui.night > .004) { g.fillStyle = `rgba(22,36,40,${ui.night})`; g.fillRect(0, 0, W, H); }
  labels(dt, draw); overlay(0, draw); if (draw && ui.fade > 0) { g.globalAlpha = ui.fade; g.fillStyle = '#c6d1c4'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
  time += dt;
}
const n0Of = a => Math.round(a * FPS / SKIP) * SKIP / FPS, post = (u, b) => fetch(u, { method: 'POST', body: b });
window.film = {
  async init() { for (const w of [500, 600, 700, 800]) await document.fonts.load(F(w, 40), 'Aa0–+−&ẤằĐđơư'); const m = await import('script'); ui.unit = m.UNIT; tight = !!m.TIGHT; const r = await timeline(m); EV = r.events; this.dur = r.duration; this.marks = r.marks; return { dur: r.duration, marks: r.marks, chapters: m.CHAPTERS }; },
  async to(t) { while (time < t - 1e-6) await step(false); },
  async still(t, name) { await this.to(t); await step(true); const b = await new Promise(r => cv.toBlob(r, 'image/jpeg', .9)); await post('/still?n=' + name, b); },
  /** Mã hóa [a,b) giây, đẩy dần về máy chủ theo id */
  async render(a, b, id) {
    await this.to(n0Of(a)); let q = [], bytes = 0, err; const n0 = Math.round(a * FPS / SKIP), n1 = Math.round(b * FPS / SKIP), OUT = FPS / SKIP, t0 = performance.now(); let chain = Promise.resolve();
    const enc = new VideoEncoder({ output: c => { const u = new Uint8Array(c.byteLength); c.copyTo(u); q.push(u); bytes += u.length; }, error: e => { err = e; } });
    enc.configure({ codec: 'avc1.64002a', width: OW, height: OH, framerate: OUT, bitrate: 2.4e7 * (OW / W) ** 2, latencyMode: 'quality', avc: { format: 'annexb' }, hardwareAcceleration: 'prefer-hardware' });
    const flush = async () => { const x = new Blob(q); q = []; await chain; chain = post('/chunk?id=' + id, x); };
    for (let n = n0; n < n1; n++) {
      await step(false); await step(true); const f = new VideoFrame(cv, { timestamp: Math.round((n - n0) * 1e6 / OUT), duration: Math.round(1e6 / OUT) }); enc.encode(f, { keyFrame: (n - n0) % 60 === 0 }); f.close();
      while (enc.encodeQueueSize > 6) await macro(); if (err) throw err; if (n % 60 === 0) { await flush(); window.prog = [n - n0, n1 - n0, Math.round((n - n0 + 1) / (performance.now() - t0) * 1000)]; }
    }
    await enc.flush(); await flush(); await chain; await post('/end?id=' + id, ''); return [n1 - n0, bytes, Math.round((performance.now() - t0) / 1000)];
  },
};
export { C, G, ease, KINDS, THREE, stage };
