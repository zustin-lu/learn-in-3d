// Mảnh ghép nhẹ để dựng mô hình của mọi khóa: hộp, trụ, vòng, và các hình nhỏ (dấu tích, chìa, ổ khóa, trang giấy, cổng, bảng…).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'vendor/RoundedBoxGeometry.js';
import { PAL as C } from './stage.js';

// ── Hình rẻ: hộp thường 12 tam giác cho mảnh nhỏ, hộp bo 108 cho vỏ (G.box của kit là 300). Dựng một lần rồi gộp nên không cần nhớ lại.
export const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
export const b = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const R = (w, h, d, r = .05) => new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w / 2, h / 2, d / 2));
export const cy = (a, c, h, n = 18) => new THREE.CylinderGeometry(a, c, h, n);
export const ring = (r, t, arc = PI * 2, n = 18) => new THREE.TorusGeometry(r, t, 6, n, arc);
export const ball = (r, n = 12) => new THREE.SphereGeometry(r, n, Math.round(n * .7));
export const spin = (pts, n = 18) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), n);
export const roof = (w, h, d) => new THREE.ConeGeometry(Math.SQRT1_2, h, 4, 1).rotateY(PI / 4).scale(w, 1, d);
// Tấm cắt theo đường viền, dày d, nằm giữa mặt phẳng z = 0
export const cut = (d, pts, s = 1) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(p[0] * s, p[1] * s))), { depth: d, bevelSize: .012, bevelThickness: .012, bevelSegments: 1 }).translate(0, 0, -d / 2);
/** Đặt cả một nhóm mảnh vào chỗ mới: o nhận rx, ry, rz, s như một mảnh. */
export const put = (parts, x, y, z, o) => parts.map(([g, c, a = 0, e = 0, f = 0, q = {}]) => { const s = q.s ?? 1; return [(g.index ? g.toNonIndexed() : g.clone()).applyMatrix4(new THREE.Matrix4().compose(V(a, e, f), new THREE.Quaternion().setFromEuler(new THREE.Euler(q.rx || 0, q.ry || 0, q.rz || 0)), V(s * (q.sx ?? 1), s * (q.sy ?? 1), s * (q.sz ?? 1)))), c, x, y, z, { ...o, f: q.f }]; });

/** Xoay vật có mặt trước về giữa hai góc nhìn: máy tính nhìn gần thẳng, điện thoại nhìn chéo từ trái. */
export const turn = (parts, ry = -.45) => put(parts, 0, 0, 0, { ry });

export const CREAM = '#fffdf7', INK = '#4a5a6b', SKIN = '#ffd2ab', LIT = { f: 'glow' };
export const pad = (w = 1.8, d = 1.8, c = '#d9d4c3') => [[R(w, .06, d, .03), c, 0, .03, 0], [R(w - .12, .06, d - .12, .03), CREAM, 0, .08, 0]];

// ── Hình nhỏ dùng chung, tâm ở gốc, mặt nhìn về +z
export const tick = (s = 1, c = C.mint, d = .1) => [[cut(d, [[-.36, .02], [-.22, .16], [-.07, .01], [.24, .34], [.38, .2], [-.07, -.27]], s), c]];
export const arrow = (l, w, c, d = .1) => [[cut(d, [[-l / 2, -w * .2], [l * .08, -w * .2], [l * .08, -w / 2], [l / 2, 0], [l * .08, w / 2], [l * .08, w * .2], [-l / 2, w * .2]]), c]];
export const lock = (c, on = C.dark) => [[ring(.2, .055, PI, 12), C.steel, 0, .1, 0], [R(.62, .48, .24, .07), c, 0, -.14, 0], [cy(.065, .065, .03, 12), on, 0, -.09, .12, { rx: PI / 2 }], [b(.05, .16, .03), on, 0, -.18, .12]];
export const key = c => [[ring(.17, .055), c, 0, .27, 0], [b(.1, .56, .09), c, 0, -.16, 0], [b(.17, .09, .09), c, .11, -.38, 0], [b(.13, .09, .09), c, .1, -.22, 0]];
export const seal = (r = .13) => [[cy(r, r, .06, 12), C.red, 0, 0, 0, { rx: PI / 2 }], [cy(r * .6, r * .6, .08, 12), '#e58d78', 0, 0, 0, { rx: PI / 2 }]];
export const mail = (w = .84, h = .56) => [[R(w, h, .1, .03), C.paper], [cut(.03, [[-w * .47, h * .46], [w * .47, h * .46], [0, -h * .12]]), '#e2d1a8', 0, 0, .055], ...put(seal(.12), 0, -h * .08, .1)];
export const page = (w, h, n, c = '#c3b999') => [[R(w, h, .05, .02), C.paper], ...Array.from({ length: n }, (_, i) => [b(w * (i % 3 === 2 ? .45 : .7), .035, .02), c, i % 3 === 2 ? -w * .125 : 0, h * .36 - i * h * .72 / Math.max(1, n - 1), .03])];
export const card = c => [[R(.4, .56, .05, .03), c], [b(.32, .32, .06), CREAM, 0, -.01, 0], [b(.12, .04, .06), C.dark, 0, .22, 0], [ball(.08, 10), SKIN, 0, .05, .03, { sz: .5 }], [cut(.03, [[-.12, -.16], [.12, -.16], [.08, -.05], [-.08, -.05]]), INK, 0, 0, .03], [b(.24, .04, .06), CREAM, 0, -.225, 0]];
/** Bánh răng đứng, bán kính thân r. */
export const cog = (r, c = C.steel, hub = C.yellow, n = 8, d = .12) => [[cut(d, Array.from({ length: n * 4 }, (_, i) => { const a = (i + .5) / (n * 4) * PI * 2, q = i % 4 < 2 ? r * 1.32 : r; return [Math.cos(a) * q, Math.sin(a) * q]; })), c], [cy(r * .48, r * .48, d + .06, 14), hub, 0, 0, 0, { rx: PI / 2 }]];
/** Con mắt: chỗ này có đọc, có kiểm. */
export const eye = c => [[ball(.44, 20), CREAM, 0, 0, 0, { sy: .62, sz: .34 }], [ring(.43, .045, PI * 2, 24), c, 0, 0, .02, { sy: .64 }], [cy(.19, .19, .06, 18), C.blue, 0, 0, .135, { rx: PI / 2 }], [cy(.1, .1, .08, 14), '#22303a', 0, 0, .14, { rx: PI / 2 }], [ball(.035, 6), '#ffffff', .06, .07, .18, LIT]];
/** Đồng xu, thẻ lượt: nằm ngang, dày .08. */
export const coin = (r = .2, flip) => [[cy(r, r, .08, 18), flip ? '#f5d998' : C.yellow], [cy(r * .66, r * .66, .1, 18), flip ? C.yellow : '#f5d998']];
export const medal = (c, icon) => [[cy(.42, .42, .1, 24), c, 0, 0, 0, { rx: PI / 2 }], [cy(.34, .34, .13, 24), CREAM, 0, 0, 0, { rx: PI / 2 }], ...icon];
export const bust = (c, face = SKIN) => [[spin([[0, 0], [.27, 0], [.29, .05], [.2, .42], [.13, .66], [0, .7]]), c], [ball(.21, 14), face, 0, .87, 0], [ball(.026, 6), '#1a1a26', -.075, .88, .195], [ball(.026, 6), '#1a1a26', .075, .88, .195]];
// Số kiểu đồng hồ điện tử, cao h
export const SEG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'], AT = { a: [0, 1, 1], g: [0, 0, 1], d: [0, -1, 1], f: [-1, .5], b: [1, .5], e: [-1, -.5], c: [1, -.5] };
export const num = (t, h, c, o) => [...String(t)].flatMap((q, i, all) => { const w = h * .5, k = h * .17, x = (i - (all.length - 1) / 2) * h * .85; return q === 'v' ? [-1, 1].map(m => [b(k, h * .72, .03), c, x + m * h * .14, -h * .14, 0, { rz: m * -.34, ...o }]) : [...SEG[q]].map(s => { const [sx, sy, flat] = AT[s]; return [flat ? b(w + k, k, .03) : b(k, h / 2 + k, .03), c, x + (q === '1' ? 0 : sx * w / 2), sy * h / 2, 0, o]; }); });

// ── Cổng: hai trụ và xà ngang, chừa lối theo trục x cho tờ phiếu chạy qua. Biểu tượng trên xà xoay về phía camera (máy tính lẫn điện thoại).
export const gate = (c, icon, more = []) => [...pad(1.5, 2.1, c), [b(1.36, .02, 1.2), '#e4dfcd', 0, .115, 0], ...[-.84, .84].flatMap(z => [[R(.26, 1.34, .26), C.white, 0, .78, z], [R(.4, .18, .4, .04), c, 0, .19, z]]), [R(.36, .28, 2.06, .07), c, 0, 1.5, 0], ...put(icon, 0, 2.06, 0, { ry: -.6 }), ...more];
export const post = (x, z, h, c = C.steel, r = .05) => [cy(r, r, h, 10), c, x, h / 2 + .1, z];
export const desk = (c, w = 1.5, d = .7, z = 0) => [[R(w, .62, d, .06), C.white, 0, .42, z], [b(w * .86, .4, .03), c, 0, .42, z + d / 2], [R(w + .12, .09, d + .12, .03), C.wood, 0, .77, z]];
// Bảng đứng có chân, mặt nghiêng nhẹ. face: các mảnh trên mặt bảng
export const board = (c, w, h, face) => turn([post(-w * .36, -.12, .7, C.woodDark), post(w * .36, -.12, .7, C.woodDark), ...put([[R(w, h, .1, .05), c], [R(w - .14, h - .14, .06, .03), CREAM, 0, 0, .04], ...put(face, 0, 0, .085)], 0, .34 + h / 2, 0, { rx: -.1 })]);
export const wheel = (x, z, r = .16) => [[cy(r, r, .1, 14), '#2a3431', x, r + .1, z, { rx: PI / 2 }], [cy(r * .45, r * .45, .12, 10), C.gray, x, r + .1, z, { rx: PI / 2 }]];
export const windowed = (w, h, bar, bg, face) => [[R(w, h, .12, .06), C.gray], [b(w - .1, h - .1, .02), bg, 0, 0, .06, LIT], [b(w - .1, .2, .03), bar, 0, h / 2 - .15, .06], ...[C.red, C.yellow, C.mint].map((c, i) => [ball(.04, 6), c, -w / 2 + .16 + i * .12, h / 2 - .15, .08]), [b(w * .52, .1, .03), CREAM, w * .14, h / 2 - .15, .068], ...face];
export const crate = (s, c = C.wood) => [[b(s, s, s), c], [b(s * .22, s * 1.02, s * 1.02), CREAM]];

// ── Khối có mặt ở nhiều khóa. Mỗi khóa trải COMMON vào bảng mô hình của mình, trùng tên thì bản của khóa thắng.
export const COMMON = {
  web: () => [...pad(2.1, 1.7, C.sky), ...turn([[R(1.7, .1, 1, .04), C.gray, 0, .16, .22], [b(1.4, .02, .44), C.dark, 0, .215, .14], [b(.44, .02, .24), '#b9beb5', 0, .215, .54], ...put(windowed(1.7, 1.12, C.blue, '#f2f7f4', [...[0, 1, 2].map(i => [b(.44, .42, .02), [C.yellow, '#8fcbb1', C.sky][i], -.5 + i * .5, .06, .07, LIT]), [b(1.44, .05, .02), '#cfd8d3', 0, -.28, .07, LIT], [b(.5, .14, .02), C.mint, -.47, -.42, .07, LIT]]), 0, .8, -.32, { rx: -.16 })])],
  cache: () => { const p = [...pad(1.9, 1.7, C.red), [R(1.6, .28, 1.4, .07), C.red, 0, .25, 0]]; for (let i = 0; i < 3; i++) { const z = -.42 + i * .42; p.push([b(1.36, .72, .08), '#2f7a5f', 0, .74, z], [b(1.36, .07, .1), C.yellow, 0, .44, z]); for (let j = 0; j < 4; j++) p.push([b(.24, .34, .14), C.dark, -.48 + j * .32, .8, z]); } return [...p, [ball(.05, 8), C.yellow, .66, .3, .7, LIT], [ball(.05, 8), '#58d6a0', .48, .3, .7, LIT]]; },
  queue: () => [...pad(3, 1.4, C.orange), [R(2.86, .16, .8, .06), C.dark, 0, .62, 0], ...[-.44, .44].map(z => [R(2.94, .12, .1, .03), C.yellow, 0, .67, z]), ...[-1.2, 0, 1.2].map(x => [R(.12, .46, .7, .03), C.steel, x, .33, 0]), ...[-1.4, 1.4].map(x => [cy(.1, .1, .8, 12), C.steel, x, .62, 0, { rx: PI / 2 }])],
  worker: () => [...pad(1.8, 1.8, C.orange), [R(1.3, .1, .66, .04), C.wood, .08, .72, -.38], ...[-.46, .62].map(x => [b(.1, .6, .5), C.woodDark, x, .4, -.38]), ...put(cog(.2), .4, 1.03, -.36, { ry: -.3 }), ...put(crate(.3), -.22, .93, -.36), ...put([...bust(C.orange), [new THREE.SphereGeometry(.24, 14, 6, 0, PI * 2, 0, PI / 2), C.yellow, 0, .93, 0], [cy(.29, .29, .03, 16), C.yellow, 0, .94, 0]], 0, .11, .42, { ry: -.45 })],
  mail: () => [...pad(1.5, 1.4, C.sky), post(-.16, 0, .5, C.steel, .08), ...put([[R(.8, .5, .9, .06), C.blue], [cy(.4, .4, .9, 20), C.blue, 0, .24, 0, { rx: PI / 2 }], [b(.52, .07, .02), C.dark, 0, .2, .455], ...put(mail(.46, .3), 0, .14, .48, { rx: -.2 })], -.16, .8, 0), ...put([[R(.72, .44, .14, .1), CREAM], [cut(.1, [[-.02, 0], [.18, 0], [-.12, -.2]]), CREAM, -.14, -.18, 0], ...[-.18, 0, .18].map(x => [ball(.055, 8), C.mint, x, 0, .07])], .34, 1.66, .16, { ry: -.3 })],
  pay: () => [...pad(2.2, 1.8, C.yellow), [R(1.96, .14, 1.5, .03), C.white, 0, .18, 0], [b(1.54, .96, 1.06), '#ede1c2', 0, .73, -.12], [R(1.96, .14, 1.5, .03), C.white, 0, 1.27, 0], [roof(1.96, .56, 1.5), C.yellow, 0, 1.62, 0], [R(.42, .66, .05, .02), INK, 0, .58, .42], ...[-.78, -.4, .4, .78].map(x => [cy(.09, .1, .94, 12), C.white, x, .73, .58]), ...put([[cy(.27, .27, .08, 20), C.yellow, 0, 0, 0, { rx: PI / 2 }], [cy(.19, .19, .1, 20), '#f5d998', 0, 0, 0, { rx: PI / 2 }], [b(.05, .2, .12), '#b98a34']], 0, 1.52, .56, { rx: -.3 })],
  monitor: () => [...pad(2, 1.4, C.purple), ...turn([[R(.7, .08, .5, .03), C.steel, 0, .15, 0], [b(.12, .5, .12), C.steel, 0, .4, 0], [R(1.86, 1.16, .1, .06), C.dark, 0, 1.18, 0], [b(1.7, 1, .02), '#24423d', 0, 1.18, .055, LIT], ...[.22, .4, .3, .5, .36, .8, .46].map((h, i) => [b(.14, h, .02), i === 5 ? '#ee7d66' : '#7fd0ae', -.62 + i * .205, .76 + h / 2, .07, LIT]), [cy(.13, .15, .08, 14), C.steel, .6, 1.79, 0], [ball(.11, 10), '#ee7d66', .6, 1.87, 0, LIT]])],
  gateway: () => [...pad(1.8, 2.4, C.blue), [b(1.6, .02, 1.3), '#e4dfcd', 0, .115, 0], ...[-.82, .82].flatMap(z => [[cy(.26, .3, 1.66, 18), C.white, 0, .93, z], [cy(.36, .38, .18, 18), C.blue, 0, .2, z], [cy(.34, .3, .14, 18), C.blue, 0, 1.76, z], [new THREE.ConeGeometry(.36, .5, 18), C.red, 0, 2.08, z], [ball(.06, 8), C.yellow, 0, 2.36, z]]), [R(.44, .44, 1.5, .08), C.blue, 0, 1.5, 0], [b(.46, .1, 1.1), '#ffe2a0', 0, 1.5, 0, LIT], ...put([[cy(.05, .05, 1.1, 10), C.woodDark, 0, .4, 0], [ball(.08, 8), C.yellow, 0, .97, 0], ...[[.7, C.mint, 0], [.42, C.yellow, 1], [.14, C.sky, 0]].flatMap(([y, c, back]) => put(arrow(.72, .3, c, .09), back ? -.12 : .12, y, .06, { rz: back ? PI : 0 }))], 0, 1.7, 0, { ry: -.6 })],
  vault: () => [...pad(1.8, 1.5, C.purple), ...turn([...[-.52, .52].map(x => [b(.2, .14, .7), C.dark, x, .18, -.04]), [R(1.44, 1.32, .98, .09), C.purple, 0, .9, -.08], [R(1.18, 1.08, .08, .05), '#b9aed3', 0, .9, .42], [cy(.38, .38, .1, 24), C.steel, 0, .92, .48, { rx: PI / 2 }], [cy(.3, .3, .13, 24), C.white, 0, .92, .48, { rx: PI / 2 }], ...[0, 1, 2].map(i => [b(.62, .06, .06), C.yellow, 0, .92, .58, { rz: i * PI / 3 + .3 }]), [cy(.09, .09, .18, 14), C.yellow, 0, .92, .56, { rx: PI / 2 }], ...[1.2, .62].map(y => [cy(.05, .05, .2, 8), C.steel, -.66, y, .44]), [ball(.04, 6), '#58d6a0', .44, 1.3, .47, LIT]], -.3)],
};
