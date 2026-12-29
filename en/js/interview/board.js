// Bảng trắng: DOM thuần, kéo khối chỉ đổi transform nên mượt cả trên điện thoại.
import { KINDS } from 'course/interview/problems.js';

export const W = 148, H = 56;
const NS = 'http://www.w3.org/2000/svg';
const svg = (t, cls) => { const e = document.createElementNS(NS, t); if (cls) e.setAttribute('class', cls); return e; };
const div = (cls, parent) => { const e = document.createElement('div'); e.className = cls; parent?.append(e); return e; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
let uid = 0;
const EMPTY = '{"n":[],"e":[],"p":[]}';

export class Board {
  /** o: { data, readonly, onChange(json), onState({mode, sel, undo, redo, count, hint}) } */
  constructor(host, o = {}) {
    this.host = host; this.o = o; this.n = new Map(); this.e = []; this.p = []; this.v = { x: 0, y: 0, s: 1 };
    this.mode = 'move'; this.sel = null; this.from = null; this.dirty = new Set(); this.pts = new Map(); this.g = null;
    host.classList.add('iv-canvas'); host.textContent = '';
    this.world = div('iv-world', host); this.svg = svg('svg', 'iv-lines'); this.world.append(this.svg);
    this.mk = 'iv-a' + ++uid; // id riêng: hai bảng cùng trang thì mũi tên không mượn của nhau
    this.svg.innerHTML = '<defs>' + [['', '--ink'], ['s', '--bg']].map(([q, c]) => `<marker id="${this.mk + q}" viewBox="0 0 10 10" refX="8.500" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(${c})"/></marker>`).join('') + '</defs>';
    this.ink = svg('g', 'iv-ink'); this.lines = svg('g'); this.temp = svg('path', 'iv-temp'); this.svg.append(this.ink, this.lines, this.temp);
    if (!o.readonly) this.bar = this.makeBar();
    this.load(o.data || EMPTY); this.hist = [this.json()]; this.hi = 0;
    const on = (t, f, opt) => { host.addEventListener(t, f, opt); };
    on('pointerdown', e => this.down(e)); on('pointermove', e => this.move(e)); on('pointerup', e => this.up(e)); on('pointercancel', e => this.up(e, true));
    on('wheel', e => { e.preventDefault(); const [x, y] = this.loc(e); if (e.ctrlKey || e.metaKey) this.zoomAt(x, y, Math.exp(-clamp(e.deltaY, -50, 50) * .01)); else { this.v.x -= e.deltaX; this.v.y -= e.deltaY; this.tick(); } }, { passive: false });
    on('contextmenu', e => e.preventDefault());
    on('mousedown', e => { if (this.commitName && !e.target.closest('input')) e.preventDefault(); }); // chạm đúp: chuột giả đến sau không được cướp focus của ô đổi tên
    on('focusin', e => { const id = e.target.dataset?.id; if (id && !this.g && this.sel?.id !== id) this.select({ t: 'n', id }); });
    if (!o.readonly) { this.key = e => this.keys(e); addEventListener('keydown', this.key); }
    this.ro = new ResizeObserver(() => { this.small = host.clientWidth < 600 || host.clientHeight < 420; host.classList.toggle('small', this.small); if (!this.fitted && host.clientWidth) { this.fitted = true; this.fit(); } this.tick(); }); this.ro.observe(host);
  }
  destroy() { this.commitName?.(); clearTimeout(this.kt); this.commit(); removeEventListener('keydown', this.key); this.ro.disconnect(); cancelAnimationFrame(this.raf); this.host.textContent = ''; }

  // ── Dữ liệu
  dump() { return { n: [...this.n.values()].map(n => [n.id, n.k, Math.round(n.x), Math.round(n.y), n.t]), e: this.e.map(e => [e.a, e.b]), p: this.p.map(p => p.d) }; }
  json() { return JSON.stringify(this.dump()); }
  load(json) {
    let d; try { d = typeof json === 'string' ? JSON.parse(json) : json; } catch { d = JSON.parse(EMPTY); }
    this.n.forEach(n => n.el.remove()); this.e.forEach(e => e.g.remove()); this.p.forEach(p => p.el.remove()); this.n.clear(); this.e = []; this.p = []; this.sel = this.from = null;
    for (const [id, k, x, y, t] of d.n || []) if (KINDS[k]) this.makeNode(id, k, +x || 0, +y || 0, String(t ?? KINDS[k].n));
    for (const [a, b] of d.e || []) if (this.n.has(a) && this.n.has(b)) this.makeEdge(a, b);
    for (const s of d.p || []) this.makeStroke(s);
    this.n.forEach(n => this.dirty.add(n.id)); this.select(null); this.tick();
  }
  commit() { const j = this.json(); if (j === this.hist[this.hi]) return; this.hist = [...this.hist.slice(Math.max(0, this.hi - 79), this.hi + 1), j]; this.hi = this.hist.length - 1; this.o.onChange?.(j); this.state(); }
  undo(d = -1) { clearTimeout(this.kt); this.commit(); const i = this.hi + d; if (i < 0 || i >= this.hist.length) return; this.hi = i; this.load(this.hist[i]); this.o.onChange?.(this.hist[i]); this.state(); }
  state() { this.o.onState?.({ mode: this.mode, sel: this.sel, undo: this.hi > 0, redo: this.hi < this.hist?.length - 1, count: this.n.size, from: this.from }); }

  makeNode(id, k, x, y, t) {
    const el = div('iv-n iv-k-' + k); el.dataset.id = id; el.tabIndex = this.o.readonly ? -1 : 0; el.setAttribute('role', this.o.readonly ? 'img' : 'button');
    el.innerHTML = `<i style="background:${KINDS[k].c}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${KINDS[k].d}"/></svg></i><b></b>${this.o.readonly ? '' : '<u class="iv-port t"></u><u class="iv-port r"></u><u class="iv-port b"></u><u class="iv-port l"></u>'}`;
    const n = { id, k, x, y, t, el, tx: el.querySelector('b') }; n.tx.textContent = t; el.setAttribute('aria-label', `${t}, ${KINDS[k].n}`);
    this.n.set(id, n); this.world.append(el); this.dirty.add(id); return n;
  }
  makeEdge(a, b) { const g = svg('g', 'iv-e'), hit = svg('path', 'iv-hit'), ln = svg('path', 'iv-ln'); ln.setAttribute('marker-end', `url(#${this.mk})`); g.append(hit, ln); this.lines.append(g); const e = { a, b, g, hit, ln }; g._e = e; this.e.push(e); this.dirty.add(a); return e; }
  makeStroke(d) { const el = svg('path', 'iv-s'); this.ink.append(el); const p = { d, el }; el._p = p; el.setAttribute('d', strokePath(d)); this.p.push(p); return p; }
  id() { let i = this.n.size + 1; while (this.n.has('n' + i)) i++; return 'n' + i; }

  /** Thêm khối. Không có tọa độ thì tìm chỗ trống gần giữa màn hình. */
  add(k, at) {
    const v = this.v; let x, y;
    if (at) { x = (at[0] - v.x) / v.s - W / 2; y = (at[1] - v.y) / v.s - H / 2; } else {
      const [l, t, rt, bt] = this.box(), narrow = rt < 560, busy = (px, py) => [...this.n.values()].some(n => Math.abs(n.x - px) < W + 16 && Math.abs(n.y - py) < H + 16), gy = this.small ? 40 : 64;
      const last = this.n.get(this.last), first = !this.n.size, sx = last ? last.x : ((first ? l + (narrow ? 14 : 48) : (l + rt) / 2 - W / 2) - v.x) / v.s, sy = last ? last.y : ((first && narrow ? t + 6 : (t + bt) / 2 - H / 2) - v.y) / v.s; [x, y] = [sx, sy];
      const tries = []; for (let r = 0; r <= 6; r++) for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) if (Math.max(Math.abs(i), Math.abs(j)) === r) tries.push([sx + i * (W + 44), sy + j * (H + gy), Math.hypot(i * 1.1 - .15, j)]);
      tries.sort((a, b) => a[2] - b[2]); const free = tries.filter(t => !busy(t[0], t[1])); const best = free.find(q => this.inBox(q[0], q[1])) || free[0]; if (best) [x, y] = best;
    }
    const n = this.makeNode(this.id(), k, Math.round(x), Math.round(y), KINDS[k].n); n.el.classList.add('new'); this.last = n.id;
    const near = this.n.get(this.from); if (this.mode !== 'link' || !near) this.select({ t: 'n', id: n.id }, true);
    this.tick(); this.commit(); if (!at && !this.inBox(n.x, n.y)) this.fit(); return n;
  }
  /** Vùng trống thật sự, trừ thanh công cụ và lời nhắc đè lên bảng. */
  box() { const w = this.host.clientWidth, h = this.host.clientHeight; return this.o.readonly ? [0, 0, w, h] : this.small ? [0, 54, w - 46, h - (w < 600 ? 124 : 58)] : [0, 64, w - 56, h - 60]; }
  inBox(x, y) { const v = this.v, [l, t, r, b] = this.box(), px = x * v.s + v.x, py = y * v.s + v.y; return px >= l + 3 && py >= t + 3 && px + W * v.s <= r - 3 && py + H * v.s <= b - 3; }
  link(a, b) { if (a === b || this.e.some(e => e.a === a && e.b === b)) return; this.makeEdge(a, b); this.dirty.add(b); this.tick(); this.commit(); }
  remove(s = this.sel) {
    if (!s) return;
    if (s.t === 'n') { if (this.from === s.id) this.setFrom(null); this.e = this.e.filter(e => { if (e.a !== s.id && e.b !== s.id) return true; e.g.remove(); return false; }); this.n.get(s.id)?.el.remove(); this.n.delete(s.id); }
    if (s.t === 'e') { this.e = this.e.filter(e => e !== s.o); s.o.g.remove(); this.dirty.add(s.o.a); }
    if (s.t === 'p') { this.p = this.p.filter(p => p !== s.o); s.o.el.remove(); }
    this.select(null); this.commit(); this.tick();
  }
  flip(e) { if (this.e.some(o => o.a === e.b && o.b === e.a)) return; [e.a, e.b] = [e.b, e.a]; this.dirty.add(e.a); this.tick(); this.commit(); }
  clear() { this.load(EMPTY); this.commit(); }
  rename(id) {
    const n = this.n.get(id); if (!n || this.commitName) return;
    const i = document.createElement('input'); i.className = 'iv-in'; i.value = n.t; i.maxLength = 28; i.setAttribute('aria-label', 'Block name'); n.tx.replaceWith(i); i.focus(); i.select(); this.select({ t: 'n', id }, true);
    const done = keep => { if (!this.commitName) return; this.commitName = null; if (keep) n.t = i.value.trim() || KINDS[n.k].n; n.tx.textContent = n.t; i.replaceWith(n.tx); n.el.setAttribute('aria-label', `${n.t}, ${KINDS[n.k].n}`); this.commit(); };
    this.commitName = () => done(true); i.onblur = () => done(true); i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') done(true); if (e.key === 'Escape') done(false); };
  }

  // ── Chọn, chế độ
  setMode(m) { this.mode = m; this.setFrom(null); if (m !== 'move') this.select(null); this.host.dataset.mode = m; this.state(); }
  setFrom(id) { this.n.get(this.from)?.el.classList.remove('from'); this.from = id; this.n.get(id)?.el.classList.add('from'); this.host.classList.toggle('linking', !!id); this.state(); this.tick(); }
  select(s, quiet) {
    this.host.querySelectorAll('.sel').forEach(e => { e.classList.remove('sel'); e._e?.ln.setAttribute('marker-end', `url(#${this.mk})`); }); this.sel = s; if (s?.t === 'e') s.o.ln.setAttribute('marker-end', `url(#${this.mk}s)`);
    if (s) (s.t === 'n' ? this.n.get(s.id)?.el : s.t === 'e' ? s.o.g : s.o.el)?.classList.add('sel');
    if (s?.t === 'n' && !quiet) this.last = s.id;
    if (this.bar) this.bar.dataset.t = s?.t || ''; this.state(); this.tick();
  }
  makeBar() {
    const b = div('iv-bar', this.host); b.dataset.t = '';
    const btn = (cls, text, fn) => { const x = document.createElement('button'); x.className = cls; x.textContent = text; x.onclick = fn; b.append(x); return x; };
    this.linkBtn = btn('iv-link', 'Connect', e => { if (e.detail === 0 && this.sel) this.setFrom(this.sel.id); });
    btn('iv-ren', 'Rename', () => this.sel && this.rename(this.sel.id)); btn('iv-flip', 'Flip direction', () => this.sel?.o && this.flip(this.sel.o)); btn('iv-del', 'Delete', () => this.remove()); return b;
  }

  // ── Con trỏ: chuột, bút, ngón tay
  loc(e) { const r = this.host.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  at([x, y], pad = 0) { const v = this.v, a = (x - v.x) / v.s, b = (y - v.y) / v.s; let best = null; for (const n of this.n.values()) if (a > n.x - pad && a < n.x + W + pad && b > n.y - pad && b < n.y + H + pad) best = n; return best; }
  down(e) {
    if (e.target.closest('input')) return; this.commitName?.();
    const p = this.loc(e), inBar = e.target.closest('.iv-bar'); if (inBar && !e.target.closest('.iv-link')) return;
    this.pts.set(e.pointerId, p); try { this.host.setPointerCapture(e.pointerId); } catch { /* con trỏ đã nhả */ }
    if (this.pts.size === 2) { this.cancel(); const [a, b] = [...this.pts.values()]; this.g = { t: 'pinch', d: Math.hypot(a[0] - b[0], a[1] - b[1]), m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; return; }
    if (this.pts.size > 2) return;
    const hit = inBar || this.o.readonly ? null : e.target.closest('.iv-n'), g = this.g = { x: p[0], y: p[1], p, far: 0, touch: e.pointerType !== 'mouse' };
    if (e.button === 1 || e.button === 2 || this.o.readonly) { g.t = 'pan'; return; }
    if (inBar) { g.t = 'link'; g.id = this.sel?.id; g.sticky = true; return; }
    if (this.mode === 'pen') { g.t = 'pen'; g.s = this.makeStroke([]); this.pen(g); return; }
    if (hit) {
      g.id = hit.dataset.id; const port = e.target.closest('.iv-port');
      if (this.from) { g.t = 'end'; return; }
      g.t = port || this.mode === 'link' ? 'link' : 'node'; g.sticky = this.mode === 'link'; const n = this.n.get(g.id); g.nx = n.x; g.ny = n.y; if (g.t === 'node') { this.world.append(n.el); n.el.classList.add('drag'); } return;
    }
    const ed = e.target.closest('.iv-e'), st = e.target.closest('.iv-s'); g.t = 'pan'; g.pick = ed ? { t: 'e', o: ed._e } : st ? { t: 'p', o: st._p } : null;
  }
  move(e) {
    if (!this.pts.has(e.pointerId)) { if (this.from && !this.pts.size) { this.hover = this.loc(e); this.tick(); } return; }
    const p = this.loc(e); this.pts.set(e.pointerId, p); const g = this.g; if (!g) return;
    if (g.t === 'pinch') { this.pinch = true; this.tick(); return; }
    g.far = Math.max(g.far, Math.hypot(p[0] - g.x, p[1] - g.y));
    if (g.t === 'pan' && g.far > 3) { this.v.x += p[0] - g.p[0]; this.v.y += p[1] - g.p[1]; }
    g.p = p;
    if (g.t === 'pen') { for (const q of e.getCoalescedEvents?.() || []) { g.p = this.loc(q); this.pen(g); } g.p = p; this.pen(g); }
    this.tick();
  }
  pen(g) { const v = this.v, d = g.s.d, x = Math.round((g.p[0] - v.x) / v.s), y = Math.round((g.p[1] - v.y) / v.s), n = d.length; if (n && Math.hypot(x - d[n - 2], y - d[n - 1]) < 3 / v.s) return; d.push(x, y); g.draw = true; }
  up(e, lost) {
    if (!this.pts.delete(e.pointerId)) return; const g = this.g; if (!g) return;
    if (g.t === 'pinch') { if (!this.pts.size) this.g = null; return; }
    this.g = null; const tap = g.far < 7;
    if (g.t === 'node') {
      const n = this.n.get(g.id); n.el.classList.remove('drag');
      if (lost) { n.x = g.nx; n.y = g.ny; this.dirty.add(n.id); } else if (tap) { n.x = g.nx; n.y = g.ny; this.dirty.add(n.id); const now = performance.now(); this.select({ t: 'n', id: n.id }); n.el.focus({ preventScroll: true }); if (this.tapId === n.id && now - this.tapT < 380) this.rename(n.id); this.tapId = n.id; this.tapT = now; } else { n.x = Math.round(n.x / 8) * 8; n.y = Math.round(n.y / 8) * 8; this.dirty.add(n.id); this.select({ t: 'n', id: n.id }); this.commit(); }
    } else if (g.t === 'link' && !lost) {
      const to = this.at(g.p, 18); this.mark(null);
      if (tap) this.setFrom(g.id); else { if (to && to.id !== g.id) { this.link(g.id, to.id); this.last = to.id; } this.setFrom(null); }
    } else if (g.t === 'end' && !lost) { const a = this.from; this.setFrom(null); if (tap && g.id !== a) { this.link(a, g.id); if (this.mode === 'move') this.select({ t: 'n', id: g.id }); } } else if (g.t === 'pen') { if (g.s.d.length < 4 || lost) { g.s.el.remove(); this.p.pop(); } else this.commit(); } else if (g.t === 'pan' && tap && !lost && !this.o.readonly) { this.setFrom(null); this.select(g.pick); }
    this.tick();
  }
  cancel() { const g = this.g; if (!g) return; if (g.t === 'node') { const n = this.n.get(g.id); n.x = g.nx; n.y = g.ny; n.el.classList.remove('drag'); this.dirty.add(n.id); } if (g.t === 'pen') { g.s.el.remove(); this.p.pop(); } this.mark(null); }
  mark(id) { if (this.marked === id) return; this.n.get(this.marked)?.el.classList.remove('aim'); this.marked = id; this.n.get(id)?.el.classList.add('aim'); }

  // ── Vẽ lại: gom về một khung hình
  tick() { this.raf ||= requestAnimationFrame(() => { this.raf = 0; this.paint(); }); }
  paint() {
    const g = this.g, v = this.v;
    if (g?.t === 'pinch' && this.pinch && this.pts.size >= 2) { const [a, b] = [...this.pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; v.x += m[0] - g.m[0]; v.y += m[1] - g.m[1]; this.scale(m[0], m[1], d / g.d); g.d = d; g.m = m; this.pinch = false; }
    if (g?.t === 'node' && g.far >= 7) { const n = this.n.get(g.id); n.x = g.nx + (g.p[0] - g.x) / v.s; n.y = g.ny + (g.p[1] - g.y) / v.s; this.dirty.add(n.id); }
    if (g?.t === 'pen' && g.draw) { g.s.el.setAttribute('d', strokePath(g.s.d)); g.draw = false; }
    const k = `translate(${v.x}px,${v.y}px) scale(${v.s})`; if (k !== this.vk) { this.vk = k; this.world.style.transform = k; const b = this.host.style; b.backgroundPosition = `${v.x}px ${v.y}px`; b.backgroundSize = `${32 * v.s}px ${32 * v.s}px`; }
    if (this.dirty.size) { for (const id of this.dirty) { const n = this.n.get(id); if (n) n.el.style.transform = `translate(${n.x}px,${n.y}px)`; } for (const e of this.e) { const d = this.edgePath(e); if (d !== e.d) { e.d = d; e.ln.setAttribute('d', d); e.hit.setAttribute('d', d); } } this.dirty.clear(); }
    const src = g?.t === 'link' && g.far >= 7 ? g.id : this.from, tip = g?.t === 'link' ? g.p : this.hover;
    if (src && tip && this.n.has(src)) { const n = this.n.get(src), to = this.at(tip, 18), q = to && to.id !== src ? { x: to.x, y: to.y } : { x: (tip[0] - v.x) / v.s - W / 2, y: (tip[1] - v.y) / v.s - H / 2, dot: true }; this.mark(to && to.id !== src ? to.id : null); this.temp.setAttribute('d', line(n, q)); } else { this.temp.setAttribute('d', ''); this.mark(null); if (!this.from) this.hover = null; }
    if (this.bar) this.placeBar();
  }
  edgePath(e) { const a = this.n.get(e.a), b = this.n.get(e.b); return line(a, b, this.e.some(o => o.a === e.b && o.b === e.a) ? 9 : 0, [...this.n.values()]); }
  placeBar() {
    const s = this.sel, hide = !s || this.from || (this.g && this.g.t !== 'pinch' && this.g.far >= 7) || this.commitName; this.bar.hidden = !!hide; if (hide) return; if (this.small) { this.bar.style.transform = ''; return; } // màn nhỏ: ghim ở đáy, khỏi che khối bên cạnh
    let x, y, h = 0; const v = this.v;
    if (s.t === 'n') { const n = this.n.get(s.id); if (!n) return; x = n.x + W / 2; y = n.y; h = H; } else if (s.t === 'e') { const a = this.n.get(s.o.a), b = this.n.get(s.o.b); x = (a.x + b.x + W) / 2; y = (a.y + b.y + H) / 2; } else { x = s.o.d[0]; y = s.o.d[1]; }
    x = x * v.s + v.x; const top = y * v.s + v.y, bw = this.bar.offsetWidth, bh = 50, up = top - bh - 10 > 4; y = up ? top - bh - 10 : top + h * v.s + 12;
    this.bar.style.transform = `translate(${clamp(x - bw / 2, 6, Math.max(6, this.host.clientWidth - bw - 6))}px,${clamp(y, 6, this.host.clientHeight - bh - 4)}px)`;
  }
  scale(x, y, k) { const v = this.v, s = clamp(v.s * k, .25, 2.5); k = s / v.s; v.x = x - (x - v.x) * k; v.y = y - (y - v.y) * k; v.s = s; }
  zoomAt(x, y, k) { this.scale(x, y, k); this.tick(); }
  zoom(k) { this.zoomAt(this.host.clientWidth / 2, this.host.clientHeight / 2, k); }
  fit() {
    const [bl, bt, br, bb] = this.box(), w = br - bl, h = bb - bt; if (!this.host.clientWidth) return;
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9; const grow = (x, y) => { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); };
    this.n.forEach(n => { grow(n.x, n.y); grow(n.x + W, n.y + H); }); this.p.forEach(p => { for (let i = 0; i < p.d.length; i += 2) grow(p.d[i], p.d[i + 1]); });
    if (c < a) { this.v = { x: 0, y: 0, s: w < 600 ? .8 : 1 }; return this.tick(); }
    const pad = Math.min(w, h) < 420 ? 10 : 36, s = clamp(Math.min((w - pad * 2) / (c - a || 1), (h - pad * 2) / (d - b || 1)), .25, w < 600 ? 1 : 1.15); this.v = { s, x: bl + (w - (a + c) * s) / 2, y: bt + (h - (b + d) * s) / 2 }; this.tick();
  }

  keys(e) {
    if (e.target.closest?.('input,textarea,select,dialog,summary') || document.querySelector('dialog[open], .iv-sample') || this.g) return;
    const cmd = e.metaKey || e.ctrlKey, k = e.key.toLowerCase(), node = this.sel?.t === 'n' && this.n.get(this.sel.id); let hit = true;
    if (cmd && k === 'z') this.undo(e.shiftKey ? 1 : -1); else if (cmd && k === 'y') this.undo(1); else if (cmd || e.altKey) hit = false;
    else if ((k === 'delete' || k === 'backspace') && this.sel) this.remove();
    else if (k === 'escape') { this.setMode('move'); this.select(null); } else if (k === 'v') this.setMode('move'); else if (k === 'p') this.setMode('pen'); else if (k === 'f') this.fit();
    else if (k === 'c') { if (node) this.setFrom(node.id); else this.setMode('link'); } else if (k === '+' || k === '=') this.zoom(1.2); else if (k === '-') this.zoom(1 / 1.2);
    else if (k === 'enter' && e.target.dataset?.id) { const id = e.target.dataset.id; if (this.from && this.from !== id) { const a = this.from; this.setFrom(null); this.link(a, id); } else if (!this.from) this.rename(id); }
    else if (node && k.startsWith('arrow') && this.host.contains(document.activeElement)) { const s = e.shiftKey ? 40 : 8; if (k === 'arrowleft') node.x -= s; if (k === 'arrowright') node.x += s; if (k === 'arrowup') node.y -= s; if (k === 'arrowdown') node.y += s; this.dirty.add(node.id); this.tick(); clearTimeout(this.kt); this.kt = setTimeout(() => this.commit(), 400); } else hit = false;
    if (hit) e.preventDefault();
  }

  /** Kéo linh kiện từ khay thả vào bảng. Gọi trong pointerdown của nút; trả false nếu người dùng chỉ chạm. */
  startPlace(e, k) {
    if (e.button) return; const sx = e.clientX, sy = e.clientY, id = e.pointerId, el = e.currentTarget; let ghost = null;
    const mv = q => { if (q.pointerId !== id) return; if (!ghost && Math.hypot(q.clientX - sx, q.clientY - sy) > 9) { ghost = div('iv-ghost', document.body); ghost.textContent = KINDS[k].n; el.dataset.drag = '1'; } if (ghost) ghost.style.transform = `translate(${q.clientX}px,${q.clientY}px) translate(-50%,-50%)`; };
    const end = q => { if (q.pointerId !== id) return; removeEventListener('pointermove', mv); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); if (!ghost) return; ghost.remove(); setTimeout(() => { delete el.dataset.drag; }, 0); const r = this.host.getBoundingClientRect(); if (q.type === 'pointerup' && q.clientX > r.left && q.clientX < r.right && q.clientY > r.top && q.clientY < r.bottom) this.add(k, [q.clientX - r.left, q.clientY - r.top]); };
    try { el.releasePointerCapture(id); } catch { /* chuột không giữ con trỏ */ }
    addEventListener('pointermove', mv); addEventListener('pointerup', end); addEventListener('pointercancel', end);
  }
}

// Mũi tên giữa hai khối, cắt ở mép khối. off: lệch ngang khi có hai mũi tên ngược chiều.
// Đường thẳng đè lên khối khác (all) thì uốn cong vừa đủ để vòng qua.
export function line(a, b, off = 0, all = []) {
  const ax = a.x + W / 2, ay = a.y + H / 2, bx = b.x + W / 2, by = b.y + H / 2, L = Math.hypot(bx - ax, by - ay) || 1, nx = (ay - by) / L, ny = (bx - ax) / L;
  const cut = (x, y, tx, ty, pad) => { const dx = tx - x, dy = ty - y, k = Math.min((W / 2 + pad) / Math.abs(dx || 1e-6), (H / 2 + pad) / Math.abs(dy || 1e-6), 1); return [x + dx * k, y + dy * k]; };
  const curve = h => { const cx = (ax + bx) / 2 + nx * h * 2, cy = (ay + by) / 2 + ny * h * 2; const o = h ? 0 : off, s = p => [p[0] + nx * o, p[1] + ny * o]; return [s(cut(ax, ay, cx, cy, 1)), [cx + nx * off, cy + ny * off], s(b.dot ? [bx, by] : cut(bx, by, cx, cy, 5))]; };
  const hits = ([p, c, q]) => all.some(n => { if (n === a || n === b) return false; for (let i = 1; i < 24; i++) { const t = i / 24, u = 1 - t, x = u * u * p[0] + 2 * u * t * c[0] + t * t * q[0], y = u * u * p[1] + 2 * u * t * c[1] + t * t * q[1]; if (x > n.x - 6 && x < n.x + W + 6 && y > n.y - 6 && y < n.y + H + 6) return true; } return false; });
  let h = 0, g = curve(0); if (hits(g)) for (let d = 20; d <= 220 && !h; d += 20) for (const k of [d, -d]) { const c = curve(k); if (!hits(c)) { h = k; g = c; break; } }
  const f = p => p[0].toFixed(1) + ' ' + p[1].toFixed(1); return h ? `M${f(g[0])}Q${f(g[1])} ${f(g[2])}` : `M${f(g[0])}L${f(g[2])}`;
}
// Nét tay làm mềm bằng đường cong qua trung điểm.
function strokePath(d) {
  if (d.length < 4) return d.length ? `M${d[0]} ${d[1]}h.1` : ''; let s = `M${d[0]} ${d[1]}`;
  for (let i = 2; i < d.length - 2; i += 2) s += `Q${d[i]} ${d[i + 1]} ${(d[i] + d[i + 2]) / 2} ${(d[i + 1] + d[i + 3]) / 2}`;
  return s + `L${d[d.length - 2]} ${d[d.length - 1]}`;
}
