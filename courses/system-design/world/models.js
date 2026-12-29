// Mỗi loại khối trong hệ thống: mô hình 3D, tên, khái niệm liên quan và một câu giải thích.
import { PAL as C } from 'app/three/stage.js';
import { PI, b, R, cy, ring, ball, spin, roof, cut, put, turn, CREAM, INK, LIT, pad, arrow, lock, key, mail, page, num, post, board, crate, cog, coin, eye, COMMON } from 'app/three/parts.js';

// ── Màu nhóm: nhìn viền đế là biết khối thuộc phần nào
const IN = C.blue, RUN = C.yellow, DATA = C.mint, LATER = C.orange, SAFE = C.pink;

// Trụ dữ liệu: n tầng, bán kính r
const drum = (r, n, c, top) => [[cy(r + .05, r + .08, .08, 24), C.steel, 0, .15, 0], ...Array.from({ length: n }, (_, i) => [[cy(r, r, .36, 24), c, 0, .37 + i * .44, 0], [cy(r * .96, r * .96, .08, 24), i === n - 1 ? top : C.steel, 0, .59 + i * .44, 0]]).flat()];
// Một góc của trụ, từ góc a tới a + s (nhìn từ trên xuống, 0 là hướng +x, tăng dần về phía -z)
const slice = (r, h, a, s, c, x, y, z) => [cut(h, [[0, 0], ...Array.from({ length: 9 }, (_, i) => [Math.cos(a + s * i / 8) * r, Math.sin(a + s * i / 8) * r])]), c, x, y, z, { rx: -PI / 2 }];

const M = {
  ...COMMON,
  // Danh bạ: tên ở bên trái, số nhà ở bên phải
  dns: () => [...pad(1.9, 1.5, IN), ...board(IN, 1.6, 1.36, [[b(1.42, .24, .03), '#dfe7ea', 0, .5, 0], [cy(.08, .08, .05, 14), IN, -.52, .5, .01, { rx: PI / 2 }], [b(.34, .05, .04), IN, -.22, .5, .01], [b(.3, .05, .04), C.red, .42, .5, .01],
    ...[[C.yellow, 47], [C.pink, 13], [C.mint, 58]].flatMap(([c, n], i) => { const y = .18 - i * .3; return [[R(.56, .2, .05, .025), c, -.4, y, .01], [b(.32, .045, .03), CREAM, -.4, y, .035], ...put(arrow(.26, .15, C.red, .03), .06, y, .02), ...put(num(n, .18, INK), .46, y, .02)]; })])],
  // Một đường vào, ba đường ra tới ba máy
  lb: () => [...pad(2.1, 2.1, IN), [b(.72, .03, .34), '#9db3c4', -.66, .125, 0], ...[-.8, 0, .8].flatMap(a => [[b(.7, .03, .2), '#9db3c4', Math.cos(a) * .55, .125, -Math.sin(a) * .55, { ry: a }], ...put([[R(.34, .5, .28, .04), C.white, 0, .25, 0], [b(.26, .4, .02), C.dark, 0, .25, .145], ...[.13, .25, .37].flatMap(y => [[b(.12, .025, .02), '#7f8db3', -.04, y, .155], [b(.03, .03, .02), '#7fd0ae', .08, y, .155]])], Math.cos(a) * .84, .11, -Math.sin(a) * .84, { ry: -.6 })]), [cy(.44, .5, .28, 6), IN, 0, .25, 0], [cy(.35, .35, .06, 24), CREAM, 0, .41, 0]],
  lbArrow: () => [[cy(.11, .13, .14, 16), C.steel, 0, .05, 0], ...put(arrow(.86, .44, C.red, .1), .1, .16, 0, { rx: -PI / 2 })],
  // Cùng một kiện hàng, chép ra nhiều nơi trên quả đất
  cdn: () => [...pad(1.8, 1.8, IN), [cy(.34, .46, .16, 20), C.steel, 0, .19, 0], [cy(.06, .06, .3, 10), C.steel, 0, .4, 0], [ball(.68, 24), '#86b5cf', 0, 1.18, 0], ...[[.3, .5, .3], [1.6, .2, .36], [2.9, -.3, .26], [4.2, .4, .34], [5.3, -.1, .28], [.9, -.6, .22]].map(([a, q, s]) => [ball(s, 10), '#6fb78f', Math.cos(a) * Math.cos(q) * .47, 1.18 + Math.sin(q) * .47, Math.sin(a) * Math.cos(q) * .47]),
    ...[[.1, 0], [1.15, 4.65], [1, 5.7], [1.1, .9], [1.75, 4.1]].flatMap(([t, a]) => put([[cy(.022, .022, .2, 6), C.dark, 0, .74, 0], ...put(crate(.22, C.yellow), 0, .92, 0)], 0, 1.18, 0, { rz: -t, ry: a }))],
  // Xô thẻ: mỗi lượt lấy một thẻ, phía trên nhỏ thêm đều đều
  limiter: () => [...pad(1.8, 1.8, IN), [spin([[0, .11], [.48, .11], [.7, .98], [.76, .98], [.76, 1.05], [.63, 1.05], [.43, .2], [0, .2]], 24), C.sky], [cy(.6, .5, .4, 24), '#7c98a6', 0, .62, 0], ...[0, 1, 2, 3, 4].flatMap(i => put(coin(.2, i % 2), Math.cos(i * 1.257) * .36, .86, Math.sin(i * 1.257) * .36, { rx: .12, rz: i % 2 ? .1 : -.1 })), ...put(coin(.2), 0, .95, .02),
    post(.1, -.78, 1.78, C.steel, .05), [b(.1, .1, .62), C.steel, .1, 1.84, -.5], [cy(.09, .17, .2, 14), IN, .1, 1.76, -.2], ...put(coin(.17, 1), .1, 1.42, -.2, { rx: 1.2, rz: .35 })],
  // Cầu dao đang ngắt: cần gạt bật lên, hở mạch
  breaker: () => [...pad(1.5, 1.3, SAFE), ...turn([[R(1.1, 1.56, .36, .07), C.white, 0, .9, -.06], [b(.92, 1.36, .03), '#dcd8c9', 0, .9, .13], ...[1.3, .42].flatMap(y => [[R(.44, .14, .12, .03), C.steel, 0, y, .18], ...[-.14, .14].map(x => [cy(.035, .035, .06, 8), C.dark, x, y, .25, { rx: PI / 2 }])]), ...put([[b(.1, .7, .07), C.yellow, 0, .35, 0], [R(.19, .32, .17, .05), C.red, 0, .72, 0]], 0, .44, .24, { rz: -.62, rx: .12 }), [ball(.055, 8), '#ee7d66', .36, 1.46, .15, LIT], ...put([[cut(.04, [[.07, .3], [-.16, -.05], [-.02, -.05], [-.07, -.3], [.16, .07], [.02, .07]]), C.yellow]], -.34, 1.4, .16, { s: .5 })])],
  // Bản sao: hai trụ y hệt chồng bóng nhau, gắn mắt vì chỉ để đọc
  replica: () => [...pad(1.8, 1.6, DATA), ...put(drum(.42, 3, C.white, C.yellow), .4, 0, -.32, { s: .92 }), ...put(drum(.48, 3, '#dcefff', C.sky), -.24, 0, .12), ...put(eye(DATA), -.5, .9, .62, { ry: -.6, s: .66 })],
  // Cả kho là ba miếng, đây là một miếng tách ra
  shard: () => [...pad(1.7, 1.7, DATA), [cy(.7, .74, .06, 24), C.steel, .06, .14, -.08], ...[0, 1].flatMap(i => [2.09, 4.19].map((s, j) => slice(.66, .36, 4.07 + 1.047 + j * 2.094, 2.06, j ? '#d5dcd6' : '#e6e4d8', .06, .37 + i * .42, -.08))), [cy(.6, .6, .05, 24), '#aebab3', .06, .58, -.08],
    ...[0, 1].map(i => slice(.66, .36, 4.07 - 1.047, 2.09, C.yellow, -.14, .37 + i * .42, .19)), slice(.6, .05, 4.07 - 1.047, 2.09, C.orange, -.14, .58, .19), slice(.6, .05, 4.07 - 1.047, 2.09, C.orange, -.14, 1, .19)],
  // Giấy tờ đủ khổ, đủ kiểu, bỏ chung một thùng
  nosql: () => [...pad(1.7, 1.7, DATA), ...drum(.64, 2, '#cfeadd', '#5d7f71'), ...turn([...put(page(.56, .72, 4), -.24, 1.3, -.16, { rz: .1 }), ...put(page(.5, .5, 3).map(([g, c, ...o], i) => [g, i ? CREAM : C.yellow, ...o]), .26, 1.26, -.06, { rz: -.12 }), ...put(page(.62, .4, 2).map(([g, c, ...o], i) => [g, i ? CREAM : C.sky, ...o]), -.08, 1.14, .14, { rz: .04 }), ...put(page(.3, .36, 2).map(([g, c, ...o], i) => [g, i ? CREAM : C.pink, ...o]), .34, 1.08, .24, { rz: -.2 })])],
  // Kho lớn, trước cửa là ảnh và phim
  storage: () => [...pad(2.5, 2, DATA), [R(2.2, 1.1, 1.4, .05), C.white, 0, .66, -.16], [R(2.34, .1, 1.56, .03), DATA, 0, 1.24, -.16], [roof(2.3, .5, 1.52), DATA, 0, 1.53, -.16], [b(1.24, .84, .04), INK, .3, .52, .55], ...[0, 1, 2, 3].map(i => [b(1.18, .03, .02), C.gray, .3, .6 + i * .1, .575]), ...put(crate(.4), .56, .31, .72), ...put(crate(.32, '#dcb88e'), .12, .27, .76),
    ...put([[R(.72, .54, .06, .03), CREAM], [b(.62, .44, .03), C.sky, 0, 0, .03], [cut(.02, [[-.31, -.22], [-.1, .1], [.03, -.06], [.14, .04], [.31, -.22]]), DATA, 0, 0, .055], [cy(.055, .055, .03, 12), C.yellow, .16, .11, .05, { rx: PI / 2 }]], -.74, .42, .68, { rx: -.16, ry: -.25 }), ...put([[R(.5, .5, .07, .06), C.red], [cut(.03, [[-.1, .13], [-.1, -.13], [.14, 0]]), CREAM, 0, 0, .05]], .56, .73, .74, { rx: -.1, ry: -.35 })],
  // Mục lục có gờ màu, kính lúp soi vào
  search: () => [...pad(1.8, 1.6, DATA), ...turn([...put([[R(1.36, .1, .94, .03), C.purple], ...[-1, 1].flatMap(m => [[b(.62, .07, .86), C.paper, m * .325, .07, 0, { rz: m * .05 }], ...[-.28, -.12, .04, .2].map((z, i) => [b(i % 2 ? .3 : .44, .02, .045), i ? '#c3b999' : C.red, m * .325 - (i % 2 ? .07 : 0), .115, z])]), ...[C.red, C.yellow, C.mint, C.sky].map((c, i) => [b(.1, .05, .17), c, .69, .06, -.3 + i * .2])], 0, .42, 0, { rx: .42 }), [R(.9, .22, .5, .04), C.wood, 0, .2, -.1],
    ...put([[ring(.36, .07, PI * 2, 24), C.steel], [cy(.34, .34, .03, 24), C.sky, 0, 0, 0, { rx: PI / 2, f: 'glass' }], [cy(.07, .085, .5, 12), C.red, 0, -.62, 0]], .06, 1.26, .34, { rz: .62, rx: -.12 })])],
  // Trạm phát: đường dây luôn mở, tin tới là đẩy đi
  ws: () => [...pad(1.6, 1.5, IN), ...turn([[R(1.1, .56, .74, .08), C.white, 0, .39, 0], [b(.84, .22, .03), C.dark, 0, .4, .375], ...[C.mint, C.mint, C.yellow].map((c, i) => [ball(.045, 8), c, -.22 + i * .22, .4, .4, LIT])]), [cy(.04, .06, .96, 10), C.steel, 0, 1.14, 0], [ball(.1, 12), C.red, 0, 1.66, 0], ...put([.28, .46].flatMap(r => [-.6, PI - .6].map(a => [ring(r, .032, 1.2, 12), C.yellow, 0, 0, 0, { rz: a }])), 0, 1.66, 0, { ry: -.5 })],
  // Một ổ khóa, một chìa: ai cầm chìa thì được sửa
  lock: () => [...pad(1.6, 1.3, SAFE), ...turn([...put(lock(C.yellow), -.16, .78, 0, { s: 1.75 }), ...put(key(C.red), .6, .54, .3, { rz: -.2, s: .95 })])],
  // Một tin phát ra, ba hộp thư cùng nhận
  bus: () => [...pad(2, 1.9, LATER), [cy(.36, .44, .2, 20), C.purple, 0, .21, 0], [cy(.06, .06, .9, 10), C.steel, 0, .75, 0], [ball(.2, 14), C.purple, 0, 1.36, 0], [cy(.07, .07, .14, 10), C.steel, 0, 1.58, 0], [ball(.07, 8), C.red, 0, 1.68, 0], ...[-1.75, .4, 2.55].flatMap(a => put([[spin([[.09, .08], [.12, .2], [.32, .56], [.36, .56], [.36, .6], [.3, .6], [.07, .2], [0, .2]], 20), C.yellow], [ball(.06, 8), C.red, 0, .34, 0]], 0, 1.36, 0, { rx: PI / 2 - .1, rz: -a })),
    ...[[-.68, .5], [.02, .74], [.7, .42]].flatMap(([x, z]) => put(mail(.46, .32), x, .275, z, { ry: -.5, rx: -.15 }))],
  // Thanh RAM cắm thêm trên nóc server lớn
  ram: () => [[b(1.2, .06, .7), C.dark, 0, 2.39, 0], ...[-.22, 0, .22].flatMap(z => [[b(1, .44, .05), '#2f7a5f', 0, 2.62, z], [b(1, .05, .06), C.yellow, 0, 2.44, z], ...[-.36, -.12, .12, .36].map(x => [b(.17, .22, .09), C.dark, x, 2.65, z])])],
  // Mỗi dịch vụ lo một việc: một bánh răng trên nóc
  job: () => put(cog(.2), 0, 1.43, .1),
};
const box = (k, name) => k.build(M[name], 'w-' + name);
const based = (k, kid, w = 2, d = 2, c) => { const g = k.group(k.build(pad(w, d, c), `pad${w}${d}${c}`), kid); kid.position.y = .1; kid.rotation.y = -.35; return g; };

// h: chiều cao để đặt nhãn, r: bán kính để đường nối dừng lại
export const KINDS = {
  users: { name: 'Khách', h: 1.6, r: 1.25, what: 'Mỗi người mở app là hàng chục yêu cầu bay về hệ thống.', make: (k, n) => { const c = Math.max(1, Math.min(14, n.n || 3)), cr = k.crowd(c), g = k.group(cr.body.mesh, cr.head.mesh); for (let i = 0; i < c; i++) { const a = i * 2.4, r = c < 2 ? 0 : .36 + Math.sqrt(i) * .3; cr.set(i, Math.cos(a) * r, Math.sin(a) * r, Math.PI / 2 + (i % 5 - 2) * .2); } return g; } },
  web: { name: 'Trang web', h: 1.7, r: 1.2, c: 'client-server', what: 'Phần khách nhìn thấy và bấm vào. Nó không tự xử lý đơn được.' },
  dns: { name: 'DNS', h: 2.05, r: 1.05, c: 'dns', what: 'Đổi tên miền thành địa chỉ IP của hệ thống.' },
  server: { name: 'Server', h: 2.1, r: 1, c: 'client-server', what: 'Nhận yêu cầu, xử lý rồi trả kết quả.', make: k => based(k, k.server(), 1.6, 1.6, RUN) },
  big: { name: 'Server lớn', h: 3.1, r: 1.15, c: 'vertical-scaling', what: 'Cùng một máy nhưng nhiều CPU, RAM hơn.', make: k => based(k, k.group(k.server({ h: 2.3, w: 1.4, color: '#ffe9a8' }), box(k, 'ram')), 2, 1.8, RUN) },
  cluster: { name: 'Cụm server', h: 2, r: 1.5, c: 'horizontal-scaling', what: 'Nhiều máy giống hệt nhau, máy nào phục vụ cũng được.', make: k => { const g = k.group(k.build(pad(3, 1.7, RUN), 'pad3')); for (let i = 0; i < 3; i++) { const s = k.server({ h: 1.5, w: .8 }); s.position.set(-.95 + i * .95, .1, 0); g.add(s); } return g; } },
  svc: { name: 'Dịch vụ', h: 1.9, r: .95, c: 'microservices', what: 'Một phần nhỏ của ứng dụng, chạy và nâng cấp riêng.', make: (k, n) => based(k, k.group(k.server({ h: 1.1, w: .9, color: n.col || '#dcefff' }), box(k, 'job')), 1.5, 1.5, RUN) },
  lb: { name: 'Load balancer', h: 1.35, r: 1.1, c: 'load-balancer', what: 'Chia yêu cầu cho các server, né máy hỏng.', make: k => { const a = box(k, 'lbArrow'), g = k.group(box(k, 'lb'), a); a.position.y = .46; g.userData.spin = a; return g; } },
  db: { name: 'Database', h: 1.95, r: 1, c: 'database', what: 'Cất dữ liệu lâu dài. Server tắt, dữ liệu vẫn còn.', make: k => based(k, k.database(), 1.9, 1.9, DATA) },
  replica: { name: 'Bản sao đọc', h: 1.8, r: .9, c: 'replication', what: 'Bản chép của database chính, chỉ dùng để đọc.' },
  shard: { name: 'Shard', h: 1.55, r: .9, c: 'sharding', what: 'Một mảnh dữ liệu, ví dụ khách có tên từ A tới H.' },
  nosql: { name: 'NoSQL', h: 1.8, r: .95, c: 'sql-nosql', what: 'Kho tài liệu linh hoạt, dễ nhân rộng khi ghi nhiều.' },
  cache: { name: 'Cache (Redis)', h: 1.35, r: 1, c: 'caching', what: 'Giữ sẵn dữ liệu hay hỏi trong RAM, trả lời trong ~1 ms.' },
  storage: { name: 'Kho file', h: 2, r: 1.25, c: 'object-storage', what: 'Cất ảnh, video. Rẻ và gần như không bao giờ đầy.' },
  cdn: { name: 'CDN', h: 2.25, r: 1, c: 'cdn', what: 'Chép file tĩnh ra nhiều nơi để khách lấy ở chỗ gần nhất.' },
  queue: { name: 'Hàng đợi', h: 1.3, r: 1.5, c: 'message-queue', what: 'Xếp việc vào hàng. Bên gửi không phải chờ bên làm.', make: (k, n) => { const c = n.n || 4, m = k.many(R(.36, .32, .42, .04), 9, { color: C.wood }), g = k.group(box(k, 'queue'), m.mesh); g.userData.belt = m; g.userData.count = c; return g; } },
  worker: { name: 'Worker', h: 1.6, r: 1, c: 'message-queue', what: 'Lấy từng việc trong hàng đợi ra làm ở hậu trường.' },
  gateway: { name: 'API gateway', h: 2.8, r: 1.2, c: 'api-gateway', what: 'Cửa vào duy nhất: kiểm thẻ, đếm lượt, chỉ đường.' },
  limiter: { name: 'Rate limiter', h: 2.05, r: .95, c: 'rate-limiting', what: 'Mỗi lượt gọi tốn một thẻ. Hết thẻ thì mời chờ.' },
  breaker: { name: 'Circuit breaker', h: 1.95, r: .85, c: 'circuit-breaker', what: 'Bên kia hỏng thì ngắt luôn, lát sau thử lại.' },
  pay: { name: 'Cổng thanh toán', h: 2.2, r: 1.15, c: 'timeout', what: 'Dịch vụ của bên thứ ba. Mình không điều khiển được nó.' },
  mail: { name: 'Gửi email', h: 1.95, r: .85, c: 'message-queue', what: 'Việc chậm, khách không cần ngồi chờ.' },
  monitor: { name: 'Giám sát', h: 2.05, r: 1.05, c: 'observability', what: 'Đo mọi thứ và kêu lên trước khi khách phàn nàn.' },
  search: { name: 'Máy tìm kiếm', h: 1.95, r: .95, c: 'search', what: 'Mục lục từ khóa, gõ là ra ngay.' },
  ws: { name: 'WebSocket', h: 2.3, r: .9, c: 'realtime', what: 'Giữ đường dây mở để đẩy tin tới khách.' },
  lock: { name: 'Khóa chung', h: 1.5, r: .8, c: 'distributed-lock', what: 'Ai cầm khóa thì được sửa, người khác phải chờ.' },
  bus: { name: 'Pub/Sub', h: 1.9, r: 1, c: 'pub-sub', what: 'Báo một tin, ai đăng ký thì tự nhận.' },
};
export const makeNode = (k, n) => { const K = KINDS[n.k]; return K.make ? K.make(k, n) : box(k, n.k); };
