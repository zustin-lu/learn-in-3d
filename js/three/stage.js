// Sân khấu 3D dùng chung: một renderer, một camera, một vòng lặp cho cả app.
import * as THREE from 'three';
import { RoomEnvironment } from '../../vendor/RoomEnvironment.js';

export const PAL = {
  bg: '#c6d1c4', glowbg: '#d7dfd2', white: '#f3efe4', gray: '#cdd1c9', steel: '#93a099', dark: '#36423f',
  yellow: '#e8b95a', red: '#d9705a', mint: '#4fa583', sky: '#9cc3d6', pink: '#e6a9ae', orange: '#e59a63',
  wood: '#cfa172', woodDark: '#9a7049', paper: '#f4ead2', blue: '#6d93b8', navy: '#33493f', purple: '#a394c4',
};

// Chỉnh màu cuối: giảm bão hòa và hạ vùng sáng để nhìn lâu không mỏi mắt (áp cho mọi chất liệu).
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(
  /vec3 CustomToneMapping\([^{]*\{[^}]*\}/,
  `vec3 CustomToneMapping( vec3 color ) {
    color = NeutralToneMapping( color );
    float l = dot( color, vec3( .2126, .7152, .0722 ) );
    color = mix( vec3( l ), color, .8 );
    return color * mix( 1., .86, smoothstep( .45, 1., l ) ) * vec3( 1.01, 1., .97 );
  }` );

export const ease = {
  lin: t => t,
  out: t => 1 - (1 - t) ** 3,
  in: t => t ** 3,
  io: t => (t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
  back: t => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2,
  bounce: t => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; },
};

export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const v3 = new THREE.Vector3();

export class Stage {
  constructor(host) {
    this.host = host;
    const touch = matchMedia('(pointer: coarse)').matches;
    this.low = touch && (navigator.hardwareConcurrency || 8) <= 4;
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.maxDpr = Math.min(devicePixelRatio || 1, 2);
    this.dpr = this.maxDpr;
    r.setPixelRatio(this.dpr);
    r.toneMapping = THREE.CustomToneMapping;
    r.toneMappingExposure = 1.02;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.shadowMap.autoUpdate = false;
    r.domElement.setAttribute('aria-hidden', 'true');
    host.append(r.domElement);
    this.layer = document.createElement('div');
    this.layer.className = 'labels';
    host.append(this.layer);

    const s = this.scene = new THREE.Scene();
    s.background = new THREE.Color(PAL.bg);
    const env = () => { const pm = new THREE.PMREMGenerator(r); s.environment = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose(); this.shadowFrames = 3; };
    env(); r.domElement.addEventListener('webglcontextrestored', env);
    s.environmentIntensity = .55;
    this.camera = new THREE.PerspectiveCamera(28, 1, .5, 200);
    const sun = this.sun = new THREE.DirectionalLight('#fff1dc', 2.2);
    sun.castShadow = true;
    sun.shadow.mapSize.setScalar(this.low ? 1024 : 2048);
    sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 3;
    s.add(sun, sun.target, new THREE.HemisphereLight('#fbf7ee', '#b9c4b4', .95));
    this.ground();

    this.kits = new Set();
    this.view = null;
    this.rig = new Rig(this);
    this.frame = this.frame.bind(this);
    this.inset = [0, 0]; this.fps = 0; this.running = false; this.shadowFrames = 3;
    this.probe = { t: 0, n: 0, state: 'warm', base: 0 };
    new ResizeObserver(() => this.resize()).observe(host);
    document.addEventListener('visibilitychange', () => this.sync());
    this.pointer();
    this.resize();
  }

  ground() {
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, toneMapped: false,
      uniforms: { a: { value: new THREE.Color(PAL.glowbg) }, b: { value: new THREE.Color(PAL.bg) }, R: { value: 15 }, C: { value: new THREE.Vector2() } },
      vertexShader: 'varying vec2 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xz; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec2 p; uniform vec3 a,b; uniform float R; uniform vec2 C;
        float g(float s,float w){ vec2 q=p/s; vec2 d=fwidth(q); vec2 l=abs(fract(q-.5)-.5)/max(d*w,1e-4); return (1.-min(min(l.x,l.y),1.))*(1.-smoothstep(.15,.6,max(d.x,d.y))); }
        void main(){ float r=length(p-C)/R; float f=1.-smoothstep(.1,1.6,r); vec3 c=mix(b,a,f*.85);
          float l=g(1.,1.)*.3+g(5.,1.4)*.4; c=mix(c,vec3(.94,.95,.91),l*(1.-smoothstep(.7,2.1,r))); gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`,
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(240, 240).rotateX(-Math.PI / 2), mat);
    m.position.y = -.02; m.renderOrder = -2;
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(120, 120).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ color: '#2e4238', opacity: .24 }));
    sh.receiveShadow = true; sh.renderOrder = -1;
    this.gmat = mat;
    this.scene.add(m, sh);
  }

  // Đổi cảnh: chỉ một kit hiện tại một thời điểm.
  show(kit, instant) {
    for (const k of this.kits) k.root.visible = k === kit;
    this.layer.querySelectorAll('.lb').forEach(e => { e.style.display = 'none'; });
    this.view = kit;
    if (kit) { kit.labels.forEach(l => { l.k = ''; }); this.rig.fit(kit.fit, instant); this.light(kit.fit); }
    this.shadowFrames = 3;
    this.sync();
  }
  light(f) {
    const r = Math.hypot(f.box[0], f.box[2]) * .5, c = f.center || [0, 0, 0], cam = this.sun.shadow.camera, e = r * 1.15 + 1;
    this.sun.position.set(c[0] - r * .9, r * 2.3, c[2] + r * .95);
    this.sun.target.position.set(c[0], 0, c[2]);
    cam.left = cam.bottom = -e; cam.right = cam.top = e; cam.near = .5; cam.far = r * 6 + 6; cam.updateProjectionMatrix();
    this.gmat.uniforms.R.value = r * 1.5; this.gmat.uniforms.C.value.set(c[0], c[2]);
  }
  /** Phần trên/dưới bị nút và số liệu che: camera canh giữa vùng còn trống. */
  setInset(t, b) { const m = this.h * .5; if (t + b > m) { const k = m / (t + b); t *= k; b *= k; } if (Math.abs(t - this.inset[0]) + Math.abs(b - this.inset[1]) < 3) return; const first = !this.inset[0] && !this.inset[1]; this.inset = [t, b]; if (this.view) this.rig.fit(this.view.fit, first, true); }
  setActive(on) { this.active = on; this.sync(); }
  sync() {
    const run = !!(this.active && this.view && !document.hidden);
    if (run && !this.running) { this.running = true; this.last = 0; this.raf = requestAnimationFrame(this.frame); }
    if (!run && this.running) { this.running = false; cancelAnimationFrame(this.raf); }
  }
  resize() {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    this.w = w; this.h = h;
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.view) { this.rig.fit(this.view.fit, true, true); this.view.labels.forEach(l => { l.k = ''; }); }
    if (this.running) this.draw(0);
  }

  frame(now) {
    if (!this.running) return;
    this.raf = requestAnimationFrame(this.frame);
    const ms = this.last ? now - this.last : 16; this.last = now;
    const t0 = performance.now();
    this.draw(Math.min(ms / 1000, .05));
    this.cpu = (this.cpu || 0) * .95 + (performance.now() - t0) * .05;
    this.tune(ms);
  }
  draw(dt) {
    const v = this.view; if (!v) return;
    v.step(dt);
    this.rig.update(dt);
    if (this.shadowFrames > 0 || v.busy) { if (this.shadowFrames > 0) this.shadowFrames--; this.renderer.shadowMap.needsUpdate = !this.noShadow; }
    this.renderer.render(this.scene, this.camera);
    v.drawLabels(this);
  }

  // Tự hạ độ phân giải khi máy yếu: thử một nấc, giữ lại chỉ khi thật sự nhanh hơn.
  tune(ms) {
    const p = this.probe; if (ms > 250) return;
    p.t += ms; p.n++;
    if (p.t < 900) return;
    const fps = this.fps = 1000 * p.n / p.t; p.t = p.n = 0;
    if (this.onFps) this.onFps(fps);
    if (p.state === 'warm') { p.state = 'watch'; return; }
    const set = d => { this.dpr = d; this.resize(); };
    if (p.state === 'test') {
      if (fps > p.base * 1.12) p.state = 'watch';
      else { set(p.prev); p.state = 'locked'; p.base = fps; }
      return;
    }
    const slow = p.state === 'locked' ? fps < p.base * .8 : fps < 110;
    if (slow && this.dpr > 1) { p.base = fps; p.prev = this.dpr; p.state = 'test'; set(Math.max(1, this.dpr - .35)); }
    else if (slow && fps < 40 && !this.noShadow) { this.noShadow = true; this.sun.castShadow = false; }
  }

  pointer() {
    const el = this.renderer.domElement, pts = new Map(); let moved = 0, pinch = 0, hov = 0;
    const ray = new THREE.Raycaster(), m = new THREE.Vector2();
    const pick = e => {
      if (!this.view) return null;
      const b = el.getBoundingClientRect();
      m.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1);
      ray.setFromCamera(m, this.camera);
      for (const h of ray.intersectObjects(this.view.taps, true)) { let o = h.object; while (o && !o.userData.tap) o = o.parent; if (o && o.visible) return o; }
      return null;
    };
    el.addEventListener('pointerdown', e => { if (e.isPrimary) pts.clear(); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) moved = 0; pinch = 0; try { el.setPointerCapture(e.pointerId); } catch { /* con trỏ đã nhả */ } });
    el.addEventListener('pointermove', e => {
      const p = pts.get(e.pointerId);
      if (!p) { const now = performance.now(); if (e.pointerType === 'mouse' && now - hov > 60) { hov = now; el.style.cursor = pick(e) ? 'pointer' : 'grab'; } return; }
      const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
      if (pts.size === 1) (e.buttons === 2 || e.shiftKey ? this.rig.pan(dx, dy) : this.rig.orbit(dx, dy));
      else if (pts.size === 2) {
        const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (pinch) this.rig.zoom(pinch / d);
        pinch = d; this.rig.pan(dx / 2, dy / 2);
      }
    });
    const up = e => { if (pts.delete(e.pointerId) && e.type === 'pointerup' && moved < 8 && !pts.size) { const o = pick(e); if (o) o.userData.tap(o); } pinch = 0; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('wheel', e => { e.preventDefault(); this.rig.zoom(Math.exp(clamp(e.deltaY, -60, 60) * .004)); }, { passive: false });
  }
}

class Rig {
  constructor(stage) {
    this.s = stage;
    this.c = { az: .6, pol: 1, dist: 20, x: 0, y: 0, z: 0, oy: 0 };
    this.g = { ...this.c };
    this.u = { az: 0, pol: 0, zoom: 1, x: 0, z: 0 };
  }
  // f: { center:[x,y,z], box:[rộng,cao,sâu], az, pol, tall: {…ghi đè khi vùng nhìn hẹp hơn cao} } — camera lùi vừa đủ để cả hộp nằm trong khung
  // phone: ghi đè khi màn hẹp, nhìn từ cao hơn để các khối và nhãn giãn ra
  fit(f0, instant, keepUser) {
    if (f0.phone && this.s.w < 600) f0 = { ...f0, ...f0.phone };
    const cam = this.s.camera, ib = this.s.inset[1], it = this.s.inset[0] + 24, /* 24px cho hàng nhãn trên cùng */ H = this.s.h || 1, uh = Math.max(80, H - it - ib);
    const th = Math.tan(cam.fov * Math.PI / 360), vh = Math.atan(th * uh / H), hh = Math.atan(th * cam.aspect);
    const far = f => {
      const [w, h, d] = f.box, az = f.az ?? .6, pol = f.pol ?? 1, sa = Math.sin(az), ca = Math.cos(az), sp = Math.sin(pol), cp = Math.cos(pol);
      let dist = 1;
      for (let i = 0; i < 8; i++) {
        const x = (i & 1 ? .5 : -.5) * w, y = (i & 2 ? .5 : -.5) * h, z = (i & 4 ? .5 : -.5) * d, q = x * sa + z * ca;
        dist = Math.max(dist, y * cp + q * sp + Math.max(Math.abs(x * ca - z * sa) / Math.tan(hh), Math.abs(y * sp - q * cp) / Math.tan(vh)));
      }
      return dist;
    };
    // Khung gần vuông hoặc dọc: thử cả góc dọc, lấy góc cho vật to hơn
    const ft = f0.tall && { ...f0, ...f0.tall }, f = ft && (this.s.w / uh < 1.05 || this.s.w / uh < 1.5 && far(ft) < far(f0)) ? ft : f0;
    const c = f.center || [0, 0, 0], dist = far(f);
    if (!keepUser) this.u = { az: 0, pol: 0, zoom: 1, x: 0, z: 0 };
    this.b = { az: f.az ?? .6, pol: f.pol ?? 1, dist: dist * 1.06, x: c[0], y: c[1], z: c[2] };
    this.g.oy = (ib - it) / 2; this.aim();
    if (instant || reduce) Object.assign(this.c, this.g);
    if (this.onMoved && !keepUser) this.onMoved(false);
  }
  aim() {
    const b = this.b, u = this.u;
    this.g.az = b.az + u.az; this.g.pol = clamp(b.pol + u.pol, .12, 1.45); this.g.dist = b.dist * u.zoom;
    this.g.x = b.x + u.x; this.g.y = b.y; this.g.z = b.z + u.z;
  }
  touch() { this.aim(); if (this.onMoved) this.onMoved(true); }
  orbit(dx, dy) { this.u.az -= dx * .006; this.u.pol = clamp(this.u.pol - dy * .005, .12 - this.b.pol, 1.45 - this.b.pol); this.touch(); }
  zoom(k) { this.u.zoom = clamp(this.u.zoom * k, .35, 1.9); this.touch(); }
  pan(dx, dy) {
    const k = this.c.dist / this.s.h * .5, s = Math.sin(this.c.az), c = Math.cos(this.c.az), L = this.b.dist * .4;
    this.u.x = clamp(this.u.x - (dx * c + dy * s) * k, -L, L); this.u.z = clamp(this.u.z - (-dx * s + dy * c) * k, -L, L); this.touch();
  }
  reset() { this.u = { az: 0, pol: 0, zoom: 1, x: 0, z: 0 }; this.aim(); if (this.onMoved) this.onMoved(false); }
  update(dt) {
    const k = 1 - Math.exp(-dt * 7), c = this.c, g = this.g;
    for (const q in g) c[q] += (g[q] - c[q]) * k;
    const s = Math.sin(c.pol), cam = this.s.camera;
    cam.position.set(c.x + c.dist * s * Math.sin(c.az), c.y + c.dist * Math.cos(c.pol), c.z + c.dist * s * Math.cos(c.az));
    cam.lookAt(v3.set(c.x, c.y, c.z));
    const oy = Math.round(c.oy * 2) / 2, vk = oy + ',' + this.s.w + ',' + this.s.h;
    if (vk !== this.vk) { this.vk = vk; cam.setViewOffset(this.s.w, this.s.h, 0, oy, this.s.w, this.s.h); }
    cam.updateMatrixWorld();
  }
}
