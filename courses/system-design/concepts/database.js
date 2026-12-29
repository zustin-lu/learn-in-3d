export default {
  real: 'Sổ sách',
  map: [['Trí nhớ của nhân viên', 'RAM của server'], ['Sổ sách trong tủ', 'Database trên ổ đĩa'], ['Mất điện, quên sạch', 'Server khởi động lại'], ['Mở tủ đọc lại đơn', 'Query dữ liệu']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Cô bán hàng nhớ đơn trong đầu, ngủ một giấc là quên. Nên cô ghi hết vào cuốn sổ cất trong tủ. Cúp điện hay đổi người, mở sổ ra vẫn còn.',
  kid: ['Cô nhớ giỏi thì cần gì ghi sổ ạ?',
    ['Nhớ giỏi mấy, ngủ dậy cũng quên. Ghi ra sổ thì sáng mai vẫn còn.', '“Giống Na ghi bài tập về nhà!”'],
    ['Vì RAM là bộ nhớ tạm, phải persist xuống đĩa mới có durability.', '“Bơ-xít là gì ạ?” Đúng, nhưng Na chỉ nghe được tên. Kể chuyện ngủ dậy là quên sẽ dễ hơn.'],
    ['Vì ghi vào sổ thì nhanh hơn nhiều so với việc nhớ ở trong đầu.', '“Viết sao nhanh hơn nhớ được ạ?” Ngược lại: ghi sổ chậm hơn, bù lại giữ được lâu.']],
  gaps: [
    ['Đang ghi dở mà cúp điện thì sao?', 'Dòng dở dang bị bỏ, những dòng ghi xong vẫn còn nguyên.', 'Chọn “Có ghi tủ”, bấm “Nhận 3 đơn” rồi “Cúp điện”.'],
    ['Sao không ghi sổ hết mọi thứ?', 'Mở tủ ra ghi lâu hơn nhớ trong đầu. Thứ nào mất cũng không sao thì khỏi ghi.'],
    ['Cháy luôn cái tủ thì sao ạ?', 'Mất hết. Nên phải có một bản chép để ở chỗ khác.'],
  ],
  when: ['Dữ liệu phải còn sau khi tắt máy', 'Nhiều server cần thấy chung một dữ liệu', 'Cần tìm, lọc, cộng theo điều kiện'],
  cost: ['Đọc ổ SSD chậm hơn RAM khoảng một nghìn lần', 'Thường là chỗ nghẽn đầu tiên khi đông khách', 'Phải lo sao lưu và nâng cấp cấu trúc bảng'],
  numbers: [['Đọc từ RAM', '~0,1 µs'], ['Đọc từ ổ SSD', '~100 µs'], ['Một query đơn giản', '~1–5 ms']],
  say: 'Server không giữ dữ liệu, mọi đơn hàng ghi vào PostgreSQL. Nhờ vậy khởi động lại hay thêm server đều không mất gì. Đây là nguồn sự thật duy nhất.',
  deep: [
    ['Sao không ghi thẳng ra file cho đơn giản?', 'Hai người ghi cùng lúc sẽ đè nhau, tìm phải đọc cả file, mất điện giữa chừng thì hỏng file. Database lo sẵn ba việc này.'],
    ['Database chết giữa lúc ghi thì sao?', 'Nó ghi nhật ký (WAL) trước rồi mới sửa dữ liệu. Bật lại thì đọc nhật ký để làm nốt hoặc bỏ phần dở dang.'],
    ['Đặt database chung máy với web được không?', 'Lúc mới làm thì được. Khi đông nên tách riêng vì hai bên giành CPU và RAM, và để thêm server web dễ hơn.'],
  ],
  quiz: [
    { q: 'Giỏ hàng lưu trong biến của server. Deploy bản mới xong, khách kêu mất giỏ. Vì sao?', a: ['Trình duyệt của khách quá cũ', 'Khởi động lại là RAM bị xóa', 'Database đã đầy dung lượng'], ok: 1, why: 'Deploy là khởi động lại, mọi thứ trong RAM biến mất. Giỏ hàng cần để ở database hoặc kho chung.' },
    { q: 'Dữ liệu nào để trong RAM server là chấp nhận được?', a: ['Bản sao tạm của thực đơn', 'Đơn hàng khách vừa trả tiền', 'Mật khẩu và số dư của khách'], ok: 0, why: 'Mất bản tạm thì đọc lại từ database. Thứ không dựng lại được thì phải ghi xuống database.' },
    { q: 'Web chậm, server CPU 20%, database CPU 95%. Làm gì trước?', a: ['Thêm vài server web nữa', 'Đổi ngôn ngữ lập trình', 'Tìm query chậm, thêm index'], ok: 2, why: 'Nút thắt nằm ở database. Thêm server chỉ dồn thêm query vào nơi đang nghẽn.' },
  ],

  demo(k) {
    const { G, C } = k, MAX = 9;
    k.platform(11.2, 5.8, '#ecdcc4', .14);
    // Bàn nhận đơn (server) và đèn bàn
    const desk = k.build([[G.box(2.4, .84, .8, .05), C.blue, 0, .42, 0], [G.box(2.6, .09, 1, .04), C.wood, 0, .88, 0], [G.box(.7, .46, .06, .03), C.dark, .7, 1.2, -.1, { rx: -.12 }], [G.box(.6, .36, .02, .01), C.sky, .7, 1.2, -.06, { rx: -.12, f: 'glow' }], [G.box(.12, .14, .1, .02), C.dark, .7, .97, -.12]]);
    const girl = k.person(C.pink, { hair: '#40322b' }); girl.position.set(-.35, .34, -.78);
    const srv = k.group(desk, girl); srv.position.set(-2.2, .14, .5);
    // Bong bóng trí nhớ
    const cloud = k.build([[G.sph(.62, 20), '#ffffff', 0, 0, 0, { sz: .35 }], [G.sph(.5, 18), '#ffffff', -.66, -.05, 0, { sz: .4 }], [G.sph(.5, 18), '#ffffff', .66, -.05, 0, { sz: .4 }], [G.sph(.42, 16), '#ffffff', -.35, .38, 0, { sz: .45 }], [G.sph(.42, 16), '#ffffff', .38, .36, 0, { sz: .45 }], [G.sph(.13, 12), '#ffffff', -.12, -.82, .05], [G.sph(.085, 10), '#ffffff', -.05, -1.04, .1]]);
    cloud.position.set(-2.4, 3.25, -.35);
    // Tủ hồ sơ (database)
    const cp = [[G.box(2.1, 2.5, 1.1, .06), C.steel, 0, 1.25, 0], [G.box(2.2, .1, 1.2, .04), C.navy, 0, 2.54, 0]];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) if (r !== 1 || c !== 0) cp.push([G.box(.94, .7, .06, .03), C.white, -.5 + c, .5 + r * .77, .56], [G.box(.34, .06, .08, .02), C.dark, -.5 + c, .44 + r * .77, .61], [G.box(.36, .15, .02, .01), C.yellow, -.5 + c, .68 + r * .77, .595]);
    const cab = k.build(cp), drawer = k.build([[G.box(.94, .7, .06, .03), C.white, 0, 0, 0], [G.box(.34, .06, .08, .02), C.dark, 0, -.06, .05], [G.box(.36, .15, .02, .01), C.mint, 0, .18, .035], [G.box(.86, .06, .8, .02), C.gray, 0, -.28, -.42], [G.box(.04, .5, .8, .01), C.gray, -.42, -.05, -.42], [G.box(.04, .5, .8, .01), C.gray, .42, -.05, -.42]]);
    drawer.position.set(-.5, 1.27, .56); const db = k.group(cab, drawer); db.position.set(3, .14, -.5);
    const lamp = k.build([[G.cyl(.05, .05, 3.3, 10), C.dark, 0, 1.65, 0], [G.cone(.4, .32, 22), C.yellow, 0, 3.3, 0], [G.sph(.13, 12), '#fff2b8', 0, 3.12, 0, { f: 'glow' }]]); lamp.position.set(.5, .14, -2);
    // Phiếu đơn
    const parts = [[G.box(.36, .44, .03, .02), C.paper, 0, 0, 0], [G.box(.24, .05, .01, .004), C.red, 0, .1, .02], [G.box(.24, .03, .01, .004), C.steel, 0, 0, .02], [G.box(.18, .03, .01, .004), C.steel, -.03, -.08, .02]];
    const slips = Array.from({ length: MAX }, () => k.build(parts, 'dbslip'));
    const fly = k.build(parts, 'dbslip'); fly.visible = false;
    k.tap(lamp, () => k.note('Nguồn điện: mất điện là server tắt, RAM trống trơn.'));
    const mem = i => ({ x: -3.28 + (i % 5) * .43, y: 3.42 - (i / 5 | 0) * .42, z: -.05 });
    let mode = 'ram', ram = 3, disk = 0, lost = 0, off = false;
    const dl = k.explain(db, 'Tủ hồ sơ', () => mode === 'ram' ? 'chưa mua, đơn chỉ nằm trong đầu nhân viên.' : `giữ ${disk} đơn trên giấy, mất điện vẫn còn.`, { y: 2.95 });
    k.explain(srv, 'Nhân viên (server)', () => off ? 'vừa ngã lăn ra, tỉnh dậy quên sạch.' : `đang nhớ ${ram} đơn trong đầu.`, { x: -1.5, y: 1.4, z: .4 });
    k.explain(cloud, 'Trí nhớ (RAM)', 'rất nhanh, nhưng cúp điện là trắng.', { y: .95 });
    const show = () => { k.stat('ram', ram + ' đơn', off ? 'bad' : ''); k.stat('disk', mode === 'ram' ? 'không có' : disk + ' đơn', mode === 'ram' ? 'warn' : 'good'); k.stat('lost', lost + ' đơn', lost ? 'bad' : 'good'); };
    const settle = () => { slips.forEach((s, i) => { const m = mem(i); s.position.set(m.x, m.y, m.z); s.rotation.set(0, 0, 0); s.visible = i < ram; s.scale.setScalar(1); }); cloud.visible = true; cloud.scale.setScalar(1); fly.visible = false; drawer.position.z = .56; girl.rotation.set(0, 0, 0); girl.position.y = .34; off = false; [srv, lamp].forEach(g => k.state(g, null)); show(); };
    const save = async i => { fly.visible = true; const m = mem(i); fly.position.set(m.x, m.y, .3); await k.hop(fly, { x: 2.5, y: 1.75, z: .55 }, .7, 520); fly.visible = false; disk++; show(); };
    const take = () => k.run(async () => {
      if (off) ram = mode === 'ram' ? 0 : Math.min(disk, MAX);
      settle(); if (ram >= MAX) { ram = 0; disk = 0; lost = 0; settle(); }
      k.note('Khách đặt thêm 3 đơn…'); if (mode === 'db') await k.move(drawer, { z: 1.05 }, 250);
      for (let n = 0; n < 3 && ram < MAX; n++) { const s = slips[ram], m = mem(ram); s.visible = true; s.position.set(-5, 1.2, 1.8); await k.hop(s, m, .8, 420); ram++; show(); if (mode === 'db') await save(ram - 1); }
      if (mode === 'db') await k.move(drawer, { z: .56 }, 250);
      k.note(mode === 'db' ? 'Nhớ trong đầu và ghi luôn vào tủ. Chậm hơn một nhịp, nhưng chắc.' : 'Đơn chỉ nằm trong đầu. Nhanh, và rất mong manh.', mode === 'db' ? 'good' : '');
    });
    const cut = () => k.run(async () => {
      if (off) ram = mode === 'ram' ? 0 : Math.min(disk, MAX);
      settle(); if (!ram && mode === 'ram') { ram = 3; lost = 0; settle(); }
      const had = ram; off = true; [srv, lamp].forEach(g => k.state(g, 'dead')); k.note('Cúp điện! Server khởi động lại.', 'bad'); k.puff([-2.4, 3.2, 0], { n: 22, color: ['#ffffff', C.sky], up: 1.2, g: 1.5 }); k.puff([.5, 3.2, -2], { n: 10, color: C.yellow });
      k.move(cloud, { s: .001 }, 350, k.ease.in); k.move(girl, { rz: .5 }, 400);
      await Promise.all(slips.slice(0, had).map((s, i) => k.move(s, { y: .2, x: s.position.x + (i % 3 - 1) * .5, z: 1.6 + (i % 2) * .5, rx: -1.45 }, 750, k.ease.bounce, i * 50))); cloud.visible = false;
      ram = 0; if (mode === 'ram') lost += had; show(); await k.wait(500);
      await Promise.all(slips.slice(0, had).map(s => k.move(s, { s: .001 }, 300))); [srv, lamp].forEach(g => k.state(g, null)); off = false; await k.move(girl, { rz: 0 }, 350);
      cloud.visible = true; await k.move(cloud, { s: 1 }, 350, k.ease.back);
      if (mode === 'ram') { show(); return k.note(`Có điện lại, nhưng ${had} đơn đã trả tiền biến mất.`, 'bad'); }
      k.note('Mở tủ đọc lại đơn…'); await k.move(drawer, { z: 1.05 }, 250);
      for (let i = 0; i < Math.min(disk, MAX); i++) { const s = slips[i]; s.scale.setScalar(1); s.rotation.set(0, 0, 0); s.visible = true; s.position.set(2.5, 1.75, .55); await k.hop(s, mem(i), .7, 260); ram++; show(); }
      await k.move(drawer, { z: .56 }, 250); show(); k.note('Không mất đơn nào. Dữ liệu nằm ở database, không nằm trong server.', 'good');
    });
    const setMode = m => { mode = m; k.state(db, m === 'ram' ? 'ghost' : null); dl.text(m === 'ram' ? 'Chưa có tủ' : 'Tủ hồ sơ (database)').cls(m === 'ram' ? 'off' : 'yel'); k.run(async () => { ram = 3; lost = 0; disk = m === 'db' ? 3 : 0; settle(); }); };
    setMode('ram');
    return {
      fit: { center: [-.2, 2, 0], box: [10.4, 4.2, 4.8], az: .16, pol: 1.12, tall: { az: .1, pol: 1.08 } },
      stats: [['ram', 'Trong đầu (RAM)'], ['disk', 'Trong tủ (đĩa)'], ['lost', 'Đã mất']],
      controls: [
        { type: 'seg', id: 'mode', options: [['ram', 'Chỉ nhớ'], ['db', 'Có ghi tủ']], value: 'ram' },
        { type: 'btn', id: 'cut', label: 'Cúp điện', main: true },
        { type: 'btn', id: 'take', label: 'Nhận 3 đơn' },
      ],
      hello: 'Nhân viên đang nhớ 3 đơn trong đầu. Bấm “Cúp điện”.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'db' ? 'Đơn nào cũng ghi vào tủ. Cúp điện lại xem.' : 'Bỏ tủ đi, chỉ nhớ trong đầu.'); } if (id === 'cut') cut(); if (id === 'take') take(); },
      tick(dt, t) { if (!off) cloud.position.y = 3.25 + Math.sin(t * 1.6) * .03; },
    };
  },
};
