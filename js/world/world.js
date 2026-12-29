// Bản đồ hệ thống sống: nhận một sơ đồ {nodes, links}, tự thêm, bớt, di chuyển và cho gói tin chạy.
import * as THREE from 'three';
import { G } from '../three/kit.js';
import { PAL as C, ease, reduce } from '../three/stage.js';
import { KINDS, makeNode } from 'course/world/models.js';
import { course } from 'course/course.js';

const MAX = 48, dummy = new THREE.Object3D(), col = new THREE.Color();
export class World {
  constructor(kit, { onTap, onBuild } = {}) {
    this.k = kit; this.onTap = onTap; this.onBuild = onBuild; this.nodes = new Map(); this.links = new Map(); this.t = 0;
    const lane = this.lane = new THREE.InstancedMesh(G.box(1, .05, .13, .02), new THREE.MeshBasicMaterial({ toneMapped: false }), MAX);
    lane.count = 0; lane.frustumCulled = false; kit.root.add(lane);
    const rm = new THREE.MeshBasicMaterial({ color: C.red, transparent: true, opacity: .8, depthWrite: false, toneMapped: false });
    this.rings = []; this.ringMat = rm; this.ringGeo = new THREE.RingGeometry(.86, 1, 48).rotateX(-Math.PI / 2);
    kit.tick = (dt, t) => this.tick(dt, t);
  }

  set(t, { instant } = {}) {
    const k = this.k;
    for (const [id, n] of this.nodes) if (!t.nodes[id]) { this.nodes.delete(id); n.label.remove(); k.taps = k.taps.filter(x => x !== n.g); k.move(n.g, { s: 1e-4 }, 280, ease.in).then(() => k.remove(n.g)); }
    let i = 0;
    for (const id in t.nodes) {
      const d = t.nodes[id], K = KINDS[d.k]; let n = this.nodes.get(id);
      const shape = `${d.k}|${d.n || ''}|${d.col || ''}`;
      if (n && n.shape !== shape) { const o = n; k.taps = k.taps.filter(x => x !== o.g); k.remove(o.g); o.label.remove(); this.nodes.delete(id); n = null; }
      if (!n) {
        const g = makeNode(k, d); n = { g, shape, d: {}, K }; this.nodes.set(id, n);
        g.position.set(d.x, 0, d.z); k.tap(g, () => this.tap(id));
        n.label = k.label(g, '', { y: K.h, onTap: () => this.tap(id) }); n.bar = document.createElement('i');
        if (!instant) { const wait = i++ * 110; g.position.y = 2.6; g.scale.setScalar(1e-4); k.move(g, { s: 1 }, 380, ease.back, wait); k.move(g, { y: 0 }, 560, ease.bounce, wait).then(() => { if (this.nodes.get(id) === n && d.st !== 'ghost') k.puff([d.x, .2, d.z], { n: 12, up: .9, spread: 2.2, color: '#ffffff', size: .08 }); }); }
      } else if (n.d.x !== d.x || n.d.z !== d.z) { if (instant) n.g.position.set(d.x, 0, d.z); else k.move(n.g, { x: d.x, z: d.z }, 650); }
      if (n.d.st !== d.st) { k.state(n.g, d.st === 'warm' ? null : d.st || null); k.move(n.g, { rz: d.st === 'dead' ? .13 : 0 }, 350, ease.out); n.g.position.x = n.g.position.x; }
      if (n.d.st === 'ghost' && d.st !== 'ghost') k.move(n.g, { y: 0 }, 300, ease.bounce);
      n.d = d; if (n.g.userData.belt) n.g.userData.count = d.n || 4;
      this.dress(id, n);
    }
    // Đường nối: mỗi cặp một làn, đi thẳng
    const keep = new Set();
    for (const [a, b, o = {}] of t.links) {
      const A = t.nodes[a], B = t.nodes[b]; if (!A || !B) continue;
      const key = a + '>' + b, geo = [A.x, A.z, B.x, B.z].join(); keep.add(key);
      let l = this.links.get(key); const fresh = !l || l.geo !== geo;
      if (fresh) {
        const s0 = l?.streams; s0?.forEach(s => s.stop());
        const dx = B.x - A.x, dz = B.z - A.z, L = Math.hypot(dx, dz), ra = KINDS[A.k].r, rb = KINDS[B.k].r, ux = dx / L, uz = dz / L;
        const p0 = [A.x + ux * ra, .24, A.z + uz * ra], p1 = [B.x - ux * rb, .24, B.z - uz * rb];
        l = { key, geo, grow: l || instant ? 1 : 0, p0, p1, ang: Math.atan2(-uz, ux), len: Math.max(.2, L - ra - rb), off: [-uz * .16, 0, ux * .16] };
        l.path = k.path([p0, p1]);
        l.streams = [k.stream(l.path, { off: l.off, end: () => this.arrive(l) }), k.stream(l.path, { rev: true, off: l.off.map(v => -v) })];
        this.links.set(key, l);
      }
      l.o = o; this.flow(l, A, B);
    }
    for (const [key, l] of this.links) if (!keep.has(key)) { l.streams.forEach(s => s.stop()); this.links.delete(key); }
    this.lanes(); this.frameBox(t, instant);
    k.stage.shadowFrames = 3;
  }
  flow(l, A, B) {
    const o = l.o, dead = A.st === 'dead' || B.st === 'dead' || A.st === 'ghost' || B.st === 'ghost' || o.off, r = dead ? 0 : (o.rate ?? 2);
    const [f, b] = l.streams;
    f.rate = Math.min(r, 14); f.speed = o.jam ? 1.5 : o.slow ? 1.1 : 4.4; f.color = o.jam || o.bad || o.stop ? C.red : o.color || C.yellow; f.size = o.size || .13;
    b.rate = o.oneway || o.stop ? 0 : o.jam ? r * .12 : Math.min(r, 14); b.speed = o.slow ? 1.1 : 4.4; b.color = o.back || '#ffffff'; b.size = (o.size || .13) * .85;
    l.c = dead ? '#aab8a8' : o.jam || o.bad ? '#ffb3a3' : '#f6f2e6';
  }
  // jam: kẹt · bad: gói của kẻ xấu lọt qua · stop: gói đỏ tới nơi thì vỡ, không có trả lời
  arrive(l) { if (l.o.stop || l.o.jam && Math.random() < .55) this.k.puff(l.p1, { n: 2, color: C.red, up: 1.6, spread: 1.3, size: .11, life: 1.1, g: 5 }); }
  lanes() {
    let i = 0;
    for (const l of this.links.values()) {
      const g = l.grow, x = l.p0[0] + (l.p1[0] - l.p0[0]) * g / 2, z = l.p0[2] + (l.p1[2] - l.p0[2]) * g / 2;
      dummy.position.set(x, .06, z); dummy.rotation.set(0, l.ang, 0); dummy.scale.set(Math.max(.001, l.len * g), 1, 1); dummy.updateMatrix();
      this.lane.setMatrixAt(i, dummy.matrix); this.lane.setColorAt(i, col.set(l.c)); i++;
    }
    this.lane.count = i; this.lane.instanceMatrix.needsUpdate = true; if (this.lane.instanceColor) this.lane.instanceColor.needsUpdate = true;
  }
  dress(id, n) {
    n.label.w = 0;
    const d = n.d, el = n.label.el, ghost = d.st === 'ghost', load = d.load;
    if (d.cta) { el.textContent = '+ ' + d.cta; n.label.cls('build'); n.label.show(true); return; }
    el.textContent = ghost ? '+ ' + (d.name || n.K.name) : (d.name || n.K.name) + (load != null ? (load >= 9.99 ? ' >999%' : ` ${Math.round(load * 100)}%`) : '') + (d.st === 'dead' ? course.dead?.(d) || '' : '');
    if (load != null && !ghost && d.st !== 'dead') { n.bar.style.cssText = `width:${Math.min(100, load * 100)}%;background:${load >= .9 ? '#fff' : load >= .7 ? '#dc9d3c' : '#3a765c'}`; const w = document.createElement('span'); w.className = 'load'; w.append(n.bar); el.append(w); }
    n.label.cls(ghost ? 'build' : d.st === 'hot' ? 'hot' : d.st === 'dead' ? 'off' : d.st === 'good' ? 'good' : '');
    n.label.show(d.label !== false);
  }
  tap(id) { const n = this.nodes.get(id); if (!n) return; const g = n.g; this.k.tween(380, t => g.scale.setScalar(1 + Math.sin(t * Math.PI) * .1), ease.lin); if (n.d.st === 'ghost' || n.d.cta) this.onBuild?.(id, n.d); else this.onTap?.(id, n.d, n.K); }
  frameBox(t, instant) {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const id in t.nodes) { const n = t.nodes[id], r = KINDS[n.k].r + .35; x0 = Math.min(x0, n.x - r); x1 = Math.max(x1, n.x + r); z0 = Math.min(z0, n.z - r); z1 = Math.max(z1, n.z + r); }
    if (x0 > x1) { x0 = -3; x1 = 3; z0 = -2; z1 = 2; }
    const w = Math.max(5.5, x1 - x0), d = Math.max(3.5, z1 - z0), c = [(x0 + x1) / 2, .9, (z0 + z1) / 2];
    // Màn dọc: xoay bản đồ để luồng chạy từ dưới lên trên
    Object.assign(this.k.fit, { center: c, box: [w, 2.4, d], az: -.32, pol: .98, phone: { pol: .66 }, tall: { az: -1.02, pol: .8, box: [w, 2.6, d] } });
    if (this.k.stage.view === this.k) { this.k.stage.rig.fit(this.k.fit, instant); this.k.stage.light(this.k.fit); }
  }
  tick(dt, t) {
    let grow = false, r = 0;
    for (const l of this.links.values()) if (l.grow < 1) { l.grow = Math.min(1, l.grow + dt * 2.4); grow = true; }
    if (grow) this.lanes();
    for (const n of this.nodes.values()) {
      const u = n.g.userData, st = n.d.st;
      if (u.spin && st !== 'dead' && st !== 'ghost') u.spin.rotation.y = Math.sin(Math.floor(t * 1.6) * 2.1) * .75 * Math.min(1, (t * 1.6 % 1) * 5) + Math.sin(Math.floor(t * 1.6 - 1) * 2.1) * .75 * (1 - Math.min(1, (t * 1.6 % 1) * 5));
      if (u.belt) { const c = Math.min(9, u.count), gap = 3 / Math.max(4, c); for (let i = 0; i < 9; i++) if (i < c) { const x = -1.5 + ((i * gap + (n.d.stuck ? 0 : t * .55)) % 3); u.belt.set(i, x, .86, 0, Math.min(1, (x + 1.5) * 5, (1.5 - x) * 5)); } else if (u.belt.at[i][3]) u.belt.hide(i); }
      if (st === 'hot' || st === 'ghost' || n.d.cta) {
        const m = this.rings[r] ||= this.ring(), p = (t * (st === 'hot' && !n.d.cta ? 1.1 : .7) + r * .3) % 1; r++;
        m.visible = true; m.position.set(n.g.position.x, .09, n.g.position.z); m.scale.setScalar(n.K.r * (1 + p * .75)); m.material.opacity = (1 - p) * .85; m.material.color.set(st === 'hot' && !n.d.cta ? C.red : C.yellow);
      }
      if (st === 'hot') { if (!reduce) n.g.rotation.z = Math.sin(t * 46) * .014; if (Math.random() < dt * 5) this.k.puff([n.g.position.x, n.K.h - .3, n.g.position.z], { n: 1, color: ['#8b93ad', '#5c647e'][Math.random() * 2 | 0], up: 1.1, spread: .35, g: -.6, size: .2, life: 1.5, grow: true }); }
      if (st === 'dead' && Math.random() < dt * 2.2) this.k.puff([n.g.position.x, n.K.h - .5, n.g.position.z], { n: 4, color: C.yellow, up: 1.4, spread: 1.4, size: .045, life: .5, g: 7 });
      if (st === 'ghost') n.g.position.y = .12 + Math.sin(t * 2.6) * .1;
    }
    for (; r < this.rings.length; r++) this.rings[r].visible = false;
  }
  ring() { const m = new THREE.Mesh(this.ringGeo, this.ringMat.clone()); this.k.root.add(m); return m; }
  cheer(id) { const n = this.nodes.get(id); if (n) this.k.puff([n.d.x, n.K.h, n.d.z], { n: 26, up: 3.6, spread: 2.6, g: 6, size: .09, life: 1.2, color: [C.yellow, C.mint, C.pink, '#ffffff'] }); }
}

export { patch } from './patch.js';
