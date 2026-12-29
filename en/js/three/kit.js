// Bộ đồ nghề 3D: mô hình, chuyển động, nhãn, gói tin. Mỗi cảnh dùng một Kit, dispose() dọn sạch mọi thứ.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'vendor/RoundedBoxGeometry.js';
import { mergeGeometries } from 'vendor/BufferGeometryUtils.js';
import { PAL, ease, reduce } from './stage.js';

const cache = new Map();
const memo = (key, make) => { let v = cache.get(key); if (!v) { v = make(); v.shared = true; cache.set(key, v); } return v; };

// ── Hình khối (đơn vị ~ 1 ô lưới). Đều dùng chung, đừng sửa trực tiếp.
export const G = {
  // Góc bo nhỏ hơn 2 phần trăm ô thì mắt không thấy: dùng hộp thường (12 tam giác thay vì 300)
  box: (w, h, d, r = .06) => memo(`b${w},${h},${d},${r}`, () => { const q = Math.min(r, w / 2, h / 2, d / 2); return q <= .02 ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, q < .05 ? 1 : 2, q); }),
  cyl: (rt, rb, h, n = 28) => memo(`c${rt},${rb},${h},${n}`, () => new THREE.CylinderGeometry(rt, rb, h, n)),
  sph: (r, n = 18) => memo(`s${r},${n}`, () => new THREE.SphereGeometry(r, n, Math.round(n * .7))),
  dome: (r, n = 18) => memo(`d${r},${n}`, () => new THREE.SphereGeometry(r, n, 8, 0, Math.PI * 2, 0, Math.PI / 2)),
  cone: (r, h, n = 20) => memo(`k${r},${h},${n}`, () => new THREE.ConeGeometry(r, h, n)),
  torus: (r, t, arc = Math.PI * 2) => memo(`t${r},${t},${arc}`, () => new THREE.TorusGeometry(r, t, 10, 36, arc)),
  cap: (r, l) => memo(`p${r},${l}`, () => new THREE.CapsuleGeometry(r, l, 5, 14)),
  lathe: (pts, n = 28) => memo(`l${pts.join()},${n}`, () => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), n)),
  roof: (w, h, d) => memo(`r${w},${h},${d}`, () => { const g = new THREE.ConeGeometry(Math.SQRT1_2, h, 4).rotateY(Math.PI / 4).scale(w, 1, d).toNonIndexed(); g.computeVertexNormals(); return g; }),
  plane: (w, h) => memo(`q${w},${h}`, () => new THREE.PlaneGeometry(w, h)),
};

// ── Chất liệu dùng chung (màu nằm ở đỉnh nên cả app chỉ vài chất liệu).
const std = o => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
const MATS = {
  soft: std({ roughness: .52 }),
  metal: std({ roughness: .3, metalness: .85 }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  glass: std({ roughness: .06, transparent: true, opacity: .32, envMapIntensity: 2.2, depthWrite: false }),
};
const STATES = {
  hot: { emissive: '#ff2a12', emissiveIntensity: .5 },
  dead: { emissive: '#000000', emissiveIntensity: 0, color: '#77756d' },
  ghost: { emissive: '#ffffff', emissiveIntensity: .35, transparent: true, opacity: .34, depthWrite: false },
  dim: { transparent: true, opacity: .3, depthWrite: false },
  good: { emissive: '#12c98a', emissiveIntensity: .38 },
};
const stateMat = (finish, st) => memo(`m:${finish}:${st}`, () => {
  const m = MATS[finish === 'glow' ? (st === 'dead' ? 'soft' : 'glow') : finish].clone(), s = STATES[st];
  if (m.emissive && s.emissive) { m.emissive.set(s.emissive); m.emissiveIntensity = s.emissiveIntensity; }
  if (s.color) m.color.set(s.color);
  if (s.transparent && finish !== 'glass') { m.transparent = true; m.opacity = s.opacity; m.depthWrite = false; }
  return m;
});

const seen = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
const col = new THREE.Color(), mtx = new THREE.Matrix4(), quat = new THREE.Quaternion(), eul = new THREE.Euler(), pos = new THREE.Vector3(), scl = new THREE.Vector3(), tmp = new THREE.Vector3();

// parts: [ [geometry, màu, x, y, z, {rx,ry,rz,s,sx,sy,sz,f:'soft|metal|glow|glass'}], … ] → một lưới cho mỗi chất liệu
function mergeParts(parts) {
  const by = {};
  for (const [g0, c, x = 0, y = 0, z = 0, o = {}] of parts) {
    const g = g0.index ? g0.toNonIndexed() : g0.clone();
    for (const n of Object.keys(g.attributes)) if (n !== 'position' && n !== 'normal') g.deleteAttribute(n);
    g.morphAttributes = {};
    const s = o.s ?? 1;
    g.applyMatrix4(mtx.compose(pos.set(x, y, z), quat.setFromEuler(eul.set(o.rx || 0, o.ry || 0, o.rz || 0)), scl.set(s * (o.sx ?? 1), s * (o.sy ?? 1), s * (o.sz ?? 1))));
    const n = g.attributes.position.count, a = new Float32Array(n * 3); col.set(c);
    for (let i = 0; i < n; i++) col.toArray(a, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    (by[o.f || 'soft'] ||= []).push(g);
  }
  const out = {};
  for (const f in by) { out[f] = mergeGeometries(by[f]); by[f].forEach(g => g.dispose()); }
  return out;
}

const LUT = 80;
class Path {
  constructor(points, o = {}) {
    const v = points.map(p => new THREE.Vector3(...p));
    const c = v.length === 2 && !o.lift ? new THREE.LineCurve3(v[0], v[1])
      : v.length === 2 ? new THREE.QuadraticBezierCurve3(v[0], v[0].clone().lerp(v[1], .5).add(new THREE.Vector3(0, o.lift, 0)), v[1])
        : new THREE.CatmullRomCurve3(v, !!o.closed, 'catmullrom', o.tension ?? .15);
    this.curve = c; this.len = c.getLength(); this.p = new Float32Array((LUT + 1) * 3);
    for (let i = 0; i <= LUT; i++) c.getPointAt(i / LUT, tmp).toArray(this.p, i * 3);
  }
  at(t, out) {
    const f = Math.min(Math.max(t, 0), 1) * LUT, i = Math.min(LUT - 1, f | 0), k = f - i, p = this.p, a = i * 3;
    return out.set(p[a] + (p[a + 3] - p[a]) * k, p[a + 1] + (p[a + 4] - p[a + 1]) * k, p[a + 2] + (p[a + 5] - p[a + 2]) * k);
  }
}

// Mọi gói tin + khói trong một cảnh: đúng 1 draw call.
class Packets {
  constructor(root, max) {
    this.max = max;
    const m = this.mesh = new THREE.InstancedMesh(memo('pk', () => new THREE.IcosahedronGeometry(1, 2)), memo('pkm', () => new THREE.MeshStandardMaterial({ roughness: .35, emissive: '#ffffff', emissiveIntensity: .16 })), max);
    m.frustumCulled = false; m.count = 0; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.setColorAt(0, col.set('#fff')); m.instanceColor.setUsage(THREE.DynamicDrawUsage);
    root.add(m); this.a = [];
  }
  add(p) { if (this.a.length < this.max) { p.c = new THREE.Color(p.color || PAL.yellow); this.a.push(p); return true; } return false; }
  step(dt) {
    const a = this.a, M = this.mesh.instanceMatrix.array, C = this.mesh.instanceColor.array; let n = 0;
    for (let i = 0; i < a.length; i++) {
      const p = a[i]; let s = p.size;
      if (p.path) {
        p.t += dt * p.v;
        if (p.t >= 1) { if (p.end) p.end(); continue; }
        p.path.at(p.rev ? 1 - p.t : p.t, tmp);
        s *= Math.min(1, p.t * 14, (1 - p.t) * 14);
        if (p.off) { tmp.x += p.off[0]; tmp.y += p.off[1]; tmp.z += p.off[2]; }
      } else {
        p.life -= dt; if (p.life <= 0) continue;
        p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        if (p.y < p.size && p.g > 0) { p.y = p.size; p.vy *= -.4; }
        tmp.set(p.x, p.y, p.z); const k = p.life / p.full; s *= p.grow ? (1.6 - k) * Math.min(1, k * 3) : Math.min(1, k * 2.5);
      }
      const o = n * 16; M[o] = M[o + 5] = M[o + 10] = s; M[o + 1] = M[o + 2] = M[o + 3] = M[o + 4] = M[o + 6] = M[o + 7] = M[o + 8] = M[o + 9] = M[o + 11] = 0;
      M[o + 12] = tmp.x; M[o + 13] = tmp.y; M[o + 14] = tmp.z; M[o + 15] = 1;
      p.c.toArray(C, n * 3); a[n++] = p;
    }
    a.length = n; this.mesh.count = n;
    if (n) { this.mesh.instanceMatrix.needsUpdate = true; this.mesh.instanceColor.needsUpdate = true; }
  }
}
/** Bánh kem hai tầng, cao ~.75. */
const CAKE = c => [[G.cyl(.42, .42, .05, 28), PAL.steel, 0, .025, 0], [G.cyl(.36, .36, .24, 28), '#ffe1c2', 0, .17, 0], [G.cyl(.37, .37, .07, 28), c, 0, .3, 0], [G.cyl(.24, .24, .2, 24), '#ffe1c2', 0, .42, 0], [G.cyl(.25, .25, .06, 24), c, 0, .53, 0], [G.sph(.07, 12), PAL.red, 0, .61, 0], ...[0, 1, 2, 3, 4, 5].map(i => [G.sph(.045, 8), '#ffffff', Math.cos(i * 1.047) * .3, .35, Math.sin(i * 1.047) * .3])];

export class Kit {
  constructor(stage, { packets = 240 } = {}) {
    this.stage = stage; this.root = new THREE.Group(); this.root.visible = false;
    stage.scene.add(this.root); stage.kits.add(this);
    this.G = G; this.C = PAL; this.THREE = THREE; this.ease = ease;
    this.fit = { center: [0, .8, 0], box: [9, 3, 6], az: .6, pol: 1 };
    this.taps = []; this.labels = []; this.tw = []; this.streams = []; this.time = 0; this.busy = false; this.alive = true;
    this.pk = new Packets(this.root, packets);
    this.ui = { stat() {}, note() {} };
    this.runId = 0; // demo tự kiểm tra được mình còn là lần chạy mới nhất không
  }

  // ── Dựng hình
  /** Mô hình từ nhiều mảnh, gộp thành 1 draw call mỗi chất liệu. Có `name` thì dùng lại hình đã gộp. */
  build(parts, name) {
    const geos = name ? memo('model:' + name, () => mergeParts(typeof parts === 'function' ? parts() : parts)) : mergeParts(typeof parts === 'function' ? parts() : parts);
    const g = new THREE.Group();
    for (const f of ['soft', 'metal', 'glow', 'glass']) if (geos[f]) {
      const m = new THREE.Mesh(geos[f], MATS[f]); m.userData.f = f; m.userData.keep = !!name;
      m.castShadow = f === 'soft' || f === 'metal'; m.receiveShadow = m.castShadow; g.add(m);
    }
    this.root.add(g); return g;
  }
  /** Một khối đơn: k.mesh(k.G.box(1,1,1), '#fff') — chất liệu riêng nên đổi màu/emissive thoải mái. */
  mesh(geo, color = PAL.white, o = {}) {
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? .52, metalness: o.metal ?? 0, transparent: o.opacity != null, opacity: o.opacity ?? 1, emissive: o.emissive || '#000', emissiveIntensity: o.glow ?? 1 }));
    m.castShadow = o.opacity == null; m.receiveShadow = true; this.root.add(m); return m;
  }
  group(...kids) { const g = new THREE.Group(); kids.forEach(k => g.add(k)); this.root.add(g); return g; }
  /** Trạng thái: 'hot' | 'dead' | 'ghost' | 'dim' | 'good' | null — chỉ dùng cho mô hình từ build(). */
  state(g, st) { g.traverse(o => { if (o.isMesh && o.userData.f) { o.material = st ? stateMat(o.userData.f, st) : MATS[o.userData.f]; if (st === 'ghost' || st === 'dim') o.castShadow = false; else o.castShadow = o.userData.f === 'soft' || o.userData.f === 'metal'; } }); this.stage.shadowFrames = 2; return g; }
  /** Nhiều bản sao trong 1 draw call. geo hoặc parts. .set(i,x,y,z,s,ry) .color(i,c) .hide(i) */
  many(src, n, { color, name, shadow = true, glow } = {}) {
    let geo = src;
    if (Array.isArray(src) || typeof src === 'function') { const g = name ? memo('model:' + name, () => mergeParts(typeof src === 'function' ? src() : src)) : mergeParts(src); geo = g.soft || Object.values(g)[0]; }
    const vc = !!geo.attributes.color;
    const m = new THREE.InstancedMesh(geo, glow ? new THREE.MeshBasicMaterial({ vertexColors: vc, toneMapped: false }) : new THREE.MeshStandardMaterial({ roughness: .52, vertexColors: vc }), n);
    m.castShadow = shadow && !glow; m.receiveShadow = !glow; m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const at = Array.from({ length: n }, () => [0, 0, 0, 0, 0]);
    const h = {
      mesh: m, n, at,
      set: (i, x, y, z, s = 1, ry = 0) => { at[i] = [x, y, z, s, ry]; m.setMatrixAt(i, mtx.compose(pos.set(x, y, z), quat.setFromEuler(eul.set(0, ry, 0)), scl.setScalar(s || 1e-5))); m.instanceMatrix.needsUpdate = true; return h; },
      color: (i, c) => { m.setColorAt(i, col.set(c)); m.instanceColor.needsUpdate = true; return h; },
      hide: i => h.set(i, at[i][0], at[i][1], at[i][2], 0, at[i][4]),
    };
    for (let i = 0; i < n; i++) { h.set(i, 0, 0, 0, 0); m.setColorAt(i, col.set(color || '#fff')); }
    this.root.add(m); return h;
  }
  /** Bảng chữ trong 3D (canvas). .set(text) để đổi chữ. */
  sign(text, w = 1.6, h = .5, o = {}) {
    const px = 160, cv = document.createElement('canvas'); cv.width = w * px; cv.height = h * px;
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const m = new THREE.Mesh(G.plane(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
    m.set = (t, bg = o.bg || PAL.white, fg = o.fg || PAL.navy) => {
      const c = cv.getContext('2d'), W = cv.width, H = cv.height, r = Math.min(H * .22, 30);
      c.clearRect(0, 0, W, H);
      if (bg !== 'none') { c.fillStyle = bg; c.beginPath(); c.roundRect(0, 0, W, H, r); c.fill(); }
      const L = String(t).split('\n'); let fs = Math.min(H / L.length * .62, o.size ? o.size * px : 1e9);
      const font = () => { c.font = `700 ${fs}px "Be Vietnam Pro", system-ui, sans-serif`; };
      font(); const mw = Math.max(...L.map(s => c.measureText(s).width)); if (mw > W * .9) { fs *= W * .9 / mw; font(); }
      c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle';
      L.forEach((s, i) => c.fillText(s, W / 2, H / 2 + (i - (L.length - 1) / 2) * fs * 1.25 + fs * .04));
      tex.needsUpdate = true; return m;
    };
    this.root.add(m); return m.set(text);
  }

  // ── Mô hình có sẵn (gốc tọa độ ở mặt đất, nhìn về +z)
  person(color = PAL.blue, o = {}) {
    const skin = o.skin || '#ffd2ab', hair = o.hair || '#2b2233';
    return this.build(() => {
      const p = [[G.lathe([[0, 0], [.27, 0], [.29, .05], [.2, .42], [.13, .66], [0, .7]]), color], [G.sph(.21), skin, 0, .87, 0], [G.dome(.222), hair, 0, .885, -.015, { rx: -.28 }],
        [G.sph(.026, 8), '#1a1a26', -.075, .88, .195], [G.sph(.026, 8), '#1a1a26', .075, .88, .195]];
      if (o.hat === 'chef') p.push([G.cyl(.17, .15, .16), '#ffffff', 0, 1.12, 0], [G.sph(.2), '#ffffff', 0, 1.24, 0, { sy: .62 }]);
      if (o.hat === 'cap') p.push([G.dome(.235), o.hatColor || PAL.yellow, 0, .92, 0], [G.cyl(.16, .16, .03), o.hatColor || PAL.yellow, 0, .95, .17]);
      if (o.hat === 'hard') p.push([G.dome(.24), PAL.yellow, 0, .93, 0], [G.cyl(.29, .29, .03), PAL.yellow, 0, .94, 0]);
      return p;
    }, `person${color}${skin}${hair}${o.hat || ''}${o.hatColor || ''}`);
  }
  /** Đám đông: .set(i,x,z,ry,s) .color(i,c) — 2 draw call cho cả đám. */
  crowd(n, colors = [PAL.yellow, PAL.pink, PAL.mint, PAL.sky, PAL.orange, PAL.white]) {
    const body = this.many(G.lathe([[0, 0], [.27, 0], [.29, .05], [.2, .42], [.13, .66], [0, .7]]), n);
    const head = this.many(() => [[G.sph(.21), '#ffd2ab', 0, .87, 0], [G.dome(.222), '#2b2233', 0, .885, -.015, { rx: -.28 }], [G.sph(.026, 8), '#1a1a26', -.075, .88, .195], [G.sph(.026, 8), '#1a1a26', .075, .88, .195]], n, { name: 'heads' });
    for (let i = 0; i < n; i++) body.color(i, colors[i % colors.length]);
    return { n, body, head, set(i, x, z, ry = 0, s = 1, y = 0) { body.set(i, x, y, z, s, ry); head.set(i, x, y, z, s, ry); }, hide(i) { body.hide(i); head.hide(i); }, color: body.color, at: body.at };
  }
  server(o = {}) {
    const h = o.h || 1.7, w = o.w || 1, c = o.color || PAL.white, n = Math.round(h / .3);
    return this.build(() => {
      const p = [[G.box(w, h, .9, .07), c, 0, h / 2 + .06, 0], [G.box(w + .1, .1, 1, .04), PAL.steel, 0, .05, 0], [G.box(w * .84, h * .9, .06, .03), PAL.dark, 0, h / 2 + .06, .44]];
      for (let i = 0; i < n; i++) { const y = .06 + h * .09 + (i + .35) * (h * .84 / n); p.push([G.box(w * .74, h * .84 / n * .72, .05, .02), PAL.dark, 0, y, .47], [G.sph(.03, 8), i % 3 ? PAL.mint : PAL.yellow, w * .29, y, .5, { f: 'glow' }], [G.box(w * .34, .03, .02, .008), '#7f8db3', -w * .14, y, .5]); }
      return p;
    }, `server${h},${w},${c}`);
  }
  database(o = {}) {
    const c = o.color || PAL.white, r = o.r || .72, n = o.n || 3, band = o.band || PAL.yellow;
    return this.build(() => { const p = [[G.cyl(r + .06, r + .1, .1, 40), PAL.steel, 0, .05, 0]]; for (let i = 0; i < n; i++) { const y = .12 + i * .48; p.push([G.cyl(r, r, .4, 40), c, 0, y + .2, 0], [G.cyl(r * .97, r * .97, .09, 40), i === n - 1 ? band : PAL.steel, 0, y + .43, 0], [G.sph(.04, 8), PAL.mint, r * .5, y + .2, r * .86, { f: 'glow' }]); } return p; }, `db${c}${r}${n}${band}`);
  }
  laptop(screen = PAL.sky) {
    return this.build(() => [[G.box(1.2, .07, .8, .03), PAL.gray, 0, .04, .1, { f: 'metal' }], [G.box(1.02, .02, .4, .01), PAL.dark, 0, .08, .02], [G.box(1.2, .8, .05, .03), PAL.gray, 0, .46, -.36, { rx: -.22, f: 'metal' }], [G.box(1.1, .7, .02, .01), screen, 0, .463, -.328, { rx: -.22, f: 'glow' }],
      [G.box(.86, .08, .01, .004), '#ffffff', 0, .7, -.36, { rx: -.22, f: 'glow' }], [G.box(.36, .3, .01, .004), PAL.pink, -.25, .44, -.31, { rx: -.22, f: 'glow' }], [G.box(.4, .06, .01, .004), '#ffffff', .22, .52, -.325, { rx: -.22, f: 'glow' }], [G.box(.4, .06, .01, .004), '#ffffff', .22, .4, -.3, { rx: -.22, f: 'glow' }]], 'laptop' + screen);
  }
  phone(screen = PAL.sky) { return this.build(() => [[G.box(.5, .95, .07, .05), PAL.dark, 0, .5, 0, { rx: -.2 }], [G.box(.43, .82, .02, .01), screen, 0, .5, .035, { rx: -.2, f: 'glow' }], [G.box(.32, .2, .01, .004), '#ffffff', 0, .65, .015, { rx: -.2, f: 'glow' }], [G.box(.32, .08, .01, .004), PAL.yellow, 0, .32, .085, { rx: -.2, f: 'glow' }]], 'phone' + screen); }
  /** Cửa tiệm. top: thứ trên nóc, 'tea' là ly trà, 'cake' là bánh kem. */
  shop(color = PAL.pink, top = 'tea') {
    return this.build(() => {
      const p = [[G.box(3, .12, 2.4, .05), PAL.steel, 0, .06, 0], [G.box(2.7, 1.7, 1.7, .08), PAL.white, 0, .95, -.25], [G.box(2.9, .16, 1.95, .06), color, 0, 1.86, -.25], [G.box(1.7, .85, .06, .03), PAL.navy, -.35, 1.05, .61], [G.box(1.5, .68, .03, .02), '#ffe9a8', -.35, 1.06, .64, { f: 'glow' }], [G.box(.55, 1.15, .06, .03), color, .95, .7, .61], [G.sph(.035, 8), PAL.yellow, .78, .7, .67], [G.box(1.9, .1, .42, .04), PAL.wood, -.35, .6, .78], [G.box(1.8, .5, .3, .04), PAL.woodDark, -.35, .32, .76]];
      for (let i = 0; i < 9; i++) p.push([G.box(.31, .05, .62, .02), i % 2 ? '#ffffff' : color, -1.24 + i * .31, 1.62, .86, { rx: .42 }]);
      if (top === 'cake') p.push(...CAKE(PAL.pink).map(([g, c, x, y, z, o]) => [g, c, x + .75, y + 1.95, z - .2, o]));
      else {
        p.push([G.cyl(.3, .22, .62), '#ffe1c2', .75, 2.32, -.2], [G.cyl(.33, .33, .06), '#ffffff', .75, 2.65, -.2], [G.cyl(.035, .035, .5), PAL.red, .82, 2.86, -.2, { rz: -.16 }]);
        for (let i = 0; i < 7; i++) p.push([G.sph(.055, 8), '#3b2320', .75 + Math.cos(i * .9) * .2, 2.1 + (i % 2) * .09, -.2 + Math.sin(i * .9) * .2]);
      }
      return p;
    }, 'shop' + color + top);
  }
  cake(color = PAL.pink) { return this.build(() => CAKE(color), 'cake' + color); }
  tree(s = 1) { const g = this.build(() => [[G.cyl(.07, .09, .4, 10), PAL.woodDark, 0, .2, 0], [G.sph(.38, 14), '#6aa77c', 0, .72, 0], [G.sph(.27, 12), '#86bf92', .16, .98, .08]], 'tree'); g.scale.setScalar(s); return g; }
  crate(color = PAL.wood, s = .6) { return this.build(() => [[G.box(s, s, s, .04), color, 0, s / 2, 0], [G.box(s * .2, s * 1.01, s * 1.02, .02), '#ffffff', 0, s / 2, 0]], `crate${color}${s}`); }
  book(color = PAL.red, t = .14) { return this.build(() => [[G.box(t, .62, .46, .02), color, 0, .31, 0], [G.box(t * .74, .56, .44, .01), '#fff6df', 0, .31, .02], [G.box(t * 1.02, .06, .1, .01), '#ffffff', 0, .46, .2]], `book${color}${t}`); }
  truck(color = PAL.yellow) { return this.build(() => { const p = [[G.box(1.25, .8, .8, .06), color, -.25, .72, 0], [G.box(.5, .56, .76, .08), PAL.white, .66, .58, 0], [G.box(.06, .26, .6, .02), PAL.navy, .9, .7, 0], [G.box(1.8, .12, .7, .04), PAL.dark, 0, .27, 0]]; for (const x of [-.55, .6]) for (const z of [-.38, .38]) p.push([G.cyl(.19, .19, .12, 18), '#151b30', x, .19, z, { rx: Math.PI / 2 }], [G.cyl(.09, .09, .13, 12), PAL.gray, x, .19, z, { rx: Math.PI / 2 }]); return p; }, 'truck' + color); }
  coin(r = .22) { return this.build(() => [[G.cyl(r, r, .07, 28), PAL.yellow, 0, r, 0, { rx: Math.PI / 2 }], [G.cyl(r * .72, r * .72, .085, 28), '#ffe58a', 0, r, 0, { rx: Math.PI / 2 }]], 'coin' + r); }
  envelope(color = PAL.white) { return this.build(() => [[G.box(.62, .42, .05, .02), color, 0, .24, 0], [G.cone(.3, .02, 3), PAL.red, 0, .34, .026, { rx: Math.PI / 2, ry: Math.PI, sz: .7 }]], 'env' + color); }
  platform(w, d, color = PAL.white, h = .16) { return this.build([[G.box(w, h, d, .08), color, 0, h / 2, 0]], `plat${w},${d},${color},${h}`); }

  // ── Chuyển động (tất cả trả Promise; k.run() mới sẽ hủy cái cũ, promise cũ không bao giờ chạy tiếp)
  tween(ms, fn, e = ease.io, delay = 0, keep = false) { return new Promise(res => { this.tw.push({ t: -delay, ms: Math.max(1, ms), fn, e, res, keep }); }); }
  wait(ms) { return this.tween(ms, null); }
  /** k.move(obj, {x,y,z,rx,ry,rz,s}, ms, ease, delay) */
  move(o, to, ms = 500, e = ease.io, delay = 0, keep = false) {
    let a; const p = o.position, r = o.rotation;
    return this.tween(ms, (t) => {
      a ||= { x: p.x, y: p.y, z: p.z, rx: r.x, ry: r.y, rz: r.z, s: o.scale.x };
      for (const q in to) { const v = a[q] + (to[q] - a[q]) * t; if (q === 's') o.scale.setScalar(Math.max(v, 1e-4)); else if (q.length === 2) r[q[1]] = v; else p[q] = v; }
    }, e, delay, keep);
  }
  /** Nhảy theo hình vòng cung tới {x,y,z}. */
  hop(o, to, h = 1, ms = 600, delay = 0) { let a; return this.tween(ms, t => { a ||= o.position.clone(); o.position.set(a.x + ((to.x ?? a.x) - a.x) * t, a.y + ((to.y ?? a.y) - a.y) * t + Math.sin(t * Math.PI) * h, a.z + ((to.z ?? a.z) - a.z) * t); }, ease.io, delay); }
  pop(o, delay = 0, s = 1) { o.userData.s0 ||= s; o.scale.setScalar(1e-4); return this.move(o, { s }, 520, ease.back, delay, true); }
  shake(o, ms = 500, amp = .06) { if (reduce) return this.wait(ms); const x = o.position.x; return this.tween(ms, t => { o.position.x = x + Math.sin(t * 40) * amp * (1 - t); }, ease.lin); }
  /** Kịch bản bấm lại được: hủy mọi tween, wait, send đang chạy (trừ pop) rồi chạy fn. Chuyển động nền thì dùng tick/stream. */
  run(fn) { this.runId++; this.tw = this.tw.filter(t => t.keep); this.pk.a = this.pk.a.filter(p => !p.run); return Promise.resolve(fn()); }

  // ── Đường đi và gói tin
  path(points, o) { return new Path(points, o); }
  pipe(path, { color = PAL.white, r = .045, opacity } = {}) { const m = this.mesh(new THREE.TubeGeometry(path.curve, Math.max(8, Math.ceil(path.len * 5)), r, 8), color, { opacity, emissive: color, glow: .12 }); m.castShadow = false; return m; }
  /** Gửi 1 gói: k.send(path,{color,speed,size,rev}) → Promise khi tới nơi. speed = ô/giây. */
  send(path, { color, speed = 4, size = .13, rev, off } = {}) { return new Promise(res => { this.pk.add({ path, t: 0, v: speed / Math.max(path.len, .01), size, color, rev, off, run: true, end: res }); }); }
  /** Dòng chảy liên tục: h = k.stream(path,{rate:gói/giây,color,speed}); đổi h.rate, h.color tùy lúc; h.stop(). */
  stream(path, o = {}) { const h = { rate: 3, speed: 4, size: .12, acc: Math.random(), path, ...o, stop: () => { this.streams = this.streams.filter(x => x !== h); } }; this.streams.push(h); return h; }
  /** Bụi / khói / tia lửa. */
  puff(at, { n = 10, color = PAL.white, up = 1.4, spread = 1.4, g = 3, size = .09, life = .8, grow } = {}) {
    const [x, y, z] = at.isVector3 ? at.toArray() : at.position ? at.position.toArray() : at;
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, r = Math.random() * spread, L = life * (.6 + Math.random() * .6); this.pk.add({ x, y, z, vx: Math.cos(a) * r, vz: Math.sin(a) * r, vy: up * (.5 + Math.random()), g, size: size * (.6 + Math.random() * .8), life: L, full: L, color: Array.isArray(color) ? color[i % color.length] : color, grow }); }
  }

  // ── Nhãn HTML bám theo vật 3D. h.text(t) h.show(b) h.cls(tone)
  label(target, text, { y = 0, tone = '', onTap, x = 0, z = 0 } = {}) {
    const el = document.createElement(onTap ? 'button' : 'div');
    el.className = 'lb ' + tone; el.textContent = text; el.style.display = 'none'; if (onTap) el.onclick = onTap;
    this.stage.layer.append(el);
    const l = { el, target, y, x, z, on: true, k: '', text: t => { if (el.textContent !== String(t)) { el.textContent = t; l.w = 0; } return l; }, show: b => { l.on = b; l.k = ''; if (!b) el.style.display = 'none'; return l; }, cls: t => { const c = 'lb ' + (t || ''); if (c !== el.className) { el.className = c; l.w = 0; } return l; }, remove: () => { el.remove(); this.labels = this.labels.filter(q => q !== l); } };
    this.labels.push(l); return l;
  }
  drawLabels(st) {
    const on = []; let dirty = false;
    for (const l of this.labels) {
      if (!l.on) continue;
      const t = l.target;
      if (t.isObject3D && !seen(t)) { if (l.k) { l.k = ''; l.el.style.display = 'none'; } continue; } // khối ẩn thì nhãn ẩn theo
      if (t.isObject3D) { t.updateWorldMatrix(true, false); tmp.setFromMatrixPosition(t.matrixWorld); } else tmp.set(t[0], t[1], t[2]);
      tmp.x += l.x; tmp.y += l.y; tmp.z += l.z; tmp.project(st.camera);
      const px = Math.round((tmp.x * .5 + .5) * st.w * 2) / 2, py = Math.round((-tmp.y * .5 + .5) * st.h * 2) / 2, k = px + ',' + py;
      if (!l.k) l.el.style.display = '';
      if (!l.w) { l.w = l.el.offsetWidth; l.h = l.el.offsetHeight; dirty = true; }
      if (k !== l.k) { l.k = k; l.px = px < 0 || px > st.w ? px : Math.max(l.w / 2 + 3, Math.min(st.w - (st.right || 0) - l.w / 2 - 3, px)); l.py = py < st.h ? Math.min(py, st.h - st.inset[1] - 3) : py; dirty = true; }
      on.push(l);
    }
    if (!dirty && on.length === this.nOn) return;
    // Nhãn chồng nhau: cái ở gần giữ chỗ, cái phía sau dời lên vừa đủ
    this.nOn = on.length; on.sort((a, b) => b.py - a.py);
    const slot = (l, i, up) => { let y = l.py; for (let j = 0; j < i; j++) { const o = on[j]; if (Math.abs(o.px - l.px) < (o.w + l.w) / 2 + 2 && y > o.oy - o.h - 2 && y - l.h < o.oy + 2) { y = up ? o.oy - o.h - 3 : o.oy + l.h + 3; j = -1; } } return y; };
    on.forEach((l, i) => {
      const top = st.inset[0] + l.h + 2; let y = slot(l, i, true); if (y < top && l.py >= top) y = slot(l, i, false);
      l.oy = y;
      // Hết chỗ: giấu nhãn bị đẩy xuống dưới bảng, bấm vào khối vẫn hiện tên. Nhãn báo đỏ thì luôn giữ.
      const hide = y > st.h - st.inset[1] && l.py < st.h && !l.el.classList.contains('hot'); if (hide !== l.hid) { l.hid = hide; l.el.style.visibility = hide ? 'hidden' : ''; }
      // Bị đẩy xa vật thì kẻ một vạch nối về vật, để biết nhãn nào của khối nào. Số âm: nhãn nằm dưới vật
      const up = l.py - y, dn = y - l.h - l.py, gap = up > 7 ? Math.round(up) : dn > 7 ? -Math.round(dn) : 0, z = on.length - i;
      if (gap !== l.gap) { l.gap = gap; l.el.style.setProperty('--g', Math.abs(gap) + 'px'); l.el.style.setProperty('--t', gap < 0 ? gap + 'px' : '100%'); }
      if (z !== l.z1) { l.z1 = z; l.el.style.zIndex = z; }
      const tr = `translate(${l.px}px,${y}px) translate(-50%,-100%)`; if (tr !== l.tr) { l.tr = tr; l.el.style.transform = tr; }
    });
  }
  /** Bấm được trong 3D. */
  tap(o, fn) { o.userData.tap = fn; this.taps.push(o); return o; }
  /** Vật bấm được để tự giải thích: nhãn là nút, bấm vào vật cũng được. Trả về nhãn. text ≤ 90 ký tự. */
  explain(o, name, text, { y = 1.6, tone, x, z } = {}) {
    const show = () => { this.note(`${name}: ${typeof text === 'function' ? text() : text}`); if (o.isObject3D) { const s = o.userData.s0 ||= o.scale.x; this.tween(420, t => o.scale.setScalar(s * (1 + Math.sin(t * Math.PI) * .09)), ease.lin, 0, true); } };
    if (o.isObject3D) this.tap(o, show);
    return this.label(o, name, { y, tone, onTap: show, x, z });
  }
  stat(id, v, tone) { this.ui.stat(id, v, tone); }
  note(t, tone) { this.ui.note(t, tone); }
  remove(o) { this.taps = this.taps.filter(t => t !== o); o.removeFromParent(); this.free(o); this.stage.shadowFrames = 2; }
  free(o) { o.traverse(m => { if (!m.isMesh) return; if (!m.geometry.shared && !m.userData.keep) m.geometry.dispose(); for (const t of [].concat(m.material)) if (!t.shared && !Object.values(MATS).includes(t)) { if (t.map) t.map.dispose(); t.dispose(); } if (m.isInstancedMesh) m.dispose(); }); }

  step(dt) {
    this.time += dt; const tw = this.tw, ms = dt * 1000; const had = tw.length > 0; let n = 0; const done = [];
    for (let i = 0; i < tw.length; i++) {
      const w = tw[i]; w.t += ms;
      if (w.t >= 0 && w.fn) w.fn(w.t >= w.ms ? 1 : w.e(w.t / w.ms));
      if (w.t >= w.ms) done.push(w); else tw[n++] = w;
    }
    tw.length = n;
    for (const w of done) w.res();
    for (const s of this.streams) { s.acc += dt * s.rate; while (s.acc >= 1) { s.acc -= 1; this.pk.add({ path: s.path, t: 0, v: s.speed / s.path.len, size: s.size, color: s.color, rev: s.rev, off: s.off, end: s.end }); } }
    this.pk.step(dt);
    if (this.tick) this.tick(dt, this.time);
    this.busy = had || this.live;
  }
  dispose() { this.alive = false; this.tw = []; this.streams = []; this.labels.slice().forEach(l => l.remove()); this.free(this.root); this.root.removeFromParent(); this.stage.kits.delete(this); if (this.stage.view === this) this.stage.show(null); }
}
