// Kho hồ sơ: chở cả tủ về, lật từng tờ, hay bấm một nút đã có mục lục đỡ phía sau.
export default {
  real: 'Kho hồ sơ',
  map: [['Mấy nút hỏi làm sẵn', 'Danh sách tham số cho phép'], ['Mục lục của tủ hồ sơ', 'Index trong database'], ['Chỉ chép mấy ô cần xem', 'Chọn trường (fields)'], ['Lật từng tờ trong cả kho', 'Quét toàn bảng (full scan)']],
  plain: 'Bé cần mấy tờ giấy vàng trong cái tủ to. Đừng bê cả tủ về phòng. Bé hỏi cô giữ tủ. Cô nhìn bảng mục lục, mở đúng một ngăn, rồi đưa bé mấy tờ đó thôi.',
  kid: ['Sao con không được hỏi cô đủ kiểu ạ?',
    ['Vì có câu cô phải lật hết cả tủ mới trả lời được, ai cũng phải chờ.', '“À, hỏi câu có trong mục lục thì cô tìm ra liền!”'],
    ['Vì cột chưa có index thì database quét cả bảng, tốn CPU và ổ đĩa.', '“Quét nhà hả ạ?” Đúng, nhưng toàn tên gọi. Kể chuyện cô phải lật từng tờ trong tủ.'],
    ['Vì cô chỉ thuộc được vài câu, hỏi kiểu khác thì cô không biết tìm.', '“Vậy cô học thêm là được ạ?” Không phải chuyện thuộc bài. Câu lạ cô vẫn tìm ra, nhưng phải lật cả tủ.']],
  gaps: [
    ['Lấy hết về rồi tự tìm thì sao ạ?', 'Vẫn tìm ra, nhưng phải chở cả tủ về, vừa nặng vừa lâu. Giấy của người khác cũng bị mang theo.', 'Chọn “Lấy hết”, bấm “Tìm đơn quá hạn”.'],
    ['Muốn hỏi một câu không có nút thì sao?', 'Cô trả phiếu lại và chỉ mấy nút đang có. Nhiều người cần câu đó thì làm thêm nút, thêm cả mục lục.', 'Chọn “Có nút sẵn”, bấm “Hỏi câu lạ”.'],
    ['Làm thật nhiều nút cho chắc được không?', 'Mỗi mục lục là thêm một chỗ phải ghi mỗi lần cất giấy. Nên chỉ làm nút nào nhiều người cần.'],
  ],
  when: ['Danh sách dài mà mỗi màn hình chỉ cần một phần', 'Mở API cho đối tác, không đoán trước họ hỏi gì', 'Khách dùng mạng yếu, mỗi trường thừa đều tốn'],
  cost: ['Mỗi index làm ghi chậm hơn một chút và tốn thêm chỗ', 'Đã mở một bộ lọc thì khó rút lại, vì có người đang dùng', 'Không thể có index cho mọi cách ghép bộ lọc, phải chọn'],
  numbers: [['Tờ phải đọc, không index (ví dụ)', '5.000'], ['Có index (ví dụ)', '~12'], ['Trần mỗi trang hay đặt', '100']],
  say: 'Khách chỉ lọc và sắp xếp theo những trường tôi cho phép, kiểu ghép hay dùng thì có index, mỗi trang có trần. Điều kiện “chỉ thấy đơn của mình” luôn do máy chủ thêm. Trường lạ thì trả 400 kèm danh sách dùng được. Không mở hỏi tự do, vì một câu quét cả bảng làm chậm mọi người. Đổi lại, kiểu lọc mới phải chờ làm thêm.',
  deep: [
    ['Lọc theo trạng thái rồi sắp theo ngày thì đặt index thế nào?', 'Một index ghép (trạng thái, ngày tạo, id): cột so bằng đứng trước, cột sắp xếp sau, id để không bị hòa. Đặt ngày lên trước thì vẫn chạy nhưng phải đọc cả đơn khác trạng thái. Hai index rời thì vẫn phải lọc hoặc sắp lại phần còn lại.'],
    ['Tên trường sắp xếp lấy từ địa chỉ, có gì phải lo?', 'Tên cột không truyền như tham số của câu lệnh được, ghép thẳng vào là mở cửa cho SQL injection. Phải tra danh sách cho phép, mỗi tên ứng với một cột do mình viết sẵn. Cũng đừng cho lọc theo trường nội bộ: chỉ nhìn có kết quả hay không là đoán dần ra giá trị bị giấu.'],
    ['Có index rồi mà danh sách vẫn chậm, bạn xem gì trước?', 'Xem kế hoạch chạy bằng EXPLAIN ANALYZE. Bộ lọc khớp phần lớn bảng thì database chọn quét, và vậy là đúng. Hay gặp nữa: bọc cột trong một hàm, tìm chữ nằm giữa, hoặc lần nào cũng đếm tổng số dòng. Đếm tổng thì nên bỏ hoặc trả số ước lượng.'],
  ],
  quiz: [
    { q: 'Màn hình chỉ hiện 12 đơn quá hạn mà mở mất 20 giây, vì app tải 5.000 đơn rồi tự lọc. Sửa gì trước?', a: ['Nén 5.000 đơn cho nhẹ rồi để app tự lọc như cũ', 'Thêm bộ lọc quá hạn, máy chủ lọc nhờ có index', 'Cất sẵn 5.000 đơn trong máy để lần sau mở nhanh'], ok: 1, why: 'Lọc ngay chỗ có dữ liệu thì chỉ 12 đơn phải đi đường. Nén rồi vẫn phải đọc và gửi đủ 5.000. Cất trong máy thì lần đầu vẫn chậm, mau cũ, và đơn của mọi khách nằm hết trên một điện thoại.' },
    { q: 'Đối tác gõ nhầm tên bộ lọc, API không có tên đó. Nên trả lời sao?', a: ['Báo 400, kèm những bộ lọc đang dùng được', 'Lờ bộ lọc lạ đi, trả về cả danh sách', 'Cứ tìm thử theo cột có tên gần giống nhất'], ok: 0, why: 'Lờ đi thì đối tác tưởng đã lọc, rồi xử lý nhầm cả danh sách. Đoán cột gần giống thì kết quả sai, có khi lộ trường nội bộ. Báo rõ thì họ sửa xong ngay.' },
    { q: 'Một đối tác xin tìm chữ nằm giữa ô ghi chú, bảng có 20 triệu đơn. Bạn chọn cách nào?', a: ['Mở luôn, vì chỉ có một đối tác dùng tới', 'Thêm index thường cho cột ghi chú rồi mở', 'Làm lối tìm riêng, có index chữ và giới hạn'], ok: 2, why: 'Index thường (B-tree) không giúp được chữ nằm ở giữa, vẫn quét cả bảng. Một đối tác hỏi liên tục cũng đủ làm chậm mọi người. Cần index dành cho chữ, hoặc nói thẳng là chưa hỗ trợ.' },
  ],

  demo(k) {
    const { G, C } = k, flat = (w, h, d) => new k.THREE.BoxGeometry(w, h, d), Y = .14, NC = 6, NR = 5, N = NC * NR, DW = .86, DH = .67, CX = 2.4, FZ = -.8, HIT = 9;
    k.platform(11, 4.9, '#e8dfc6', Y);
    // Tủ hồ sơ 30 ngăn kéo
    const cab = k.build([[G.box(NC * DW + .26, NR * DH + .2, 1, .05), C.navy, 0, NR * DH / 2 + .3, 0], [G.box(NC * DW + .44, .14, 1.16, .04), C.wood, 0, NR * DH + .45, 0], [G.box(NC * DW + .3, .2, 1.04, .03), C.woodDark, 0, .1, 0]]);
    cab.position.set(CX, Y, FZ - .54);
    const dr = k.many(() => [[G.box(DW - .08, DH - .08, .08, .03), C.paper], [flat(.36, .15, .03), '#ffffff', 0, .12, .045], [G.box(.32, .07, .08, .02), C.steel, 0, -.13, .06], [flat(DW - .2, DH - .3, .72), C.wood, 0, -.06, -.4], [flat(DW - .28, .14, .62), '#ffffff', 0, DH / 2 - .17, -.4]], N, { name: 'ho-so-ngan' });
    const dx = i => CX + (i % NC - (NC - 1) / 2) * DW, dy = i => Y + .3 + (NR - .5 - (i / NC | 0)) * DH, pull = (i, o) => dr.set(i, dx(i), dy(i), FZ + o * .56);
    // Bàn của An
    const AX = -3.85, AZ = .5, desk = k.build([[G.box(2.35, .1, 1.15, .04), C.wood, 0, .8, 0], [G.box(.12, .76, .95, .03), C.woodDark, -1.02, .38, 0], [G.box(.12, .76, .95, .03), C.woodDark, 1.02, .38, 0]]);
    desk.position.set(AX, Y, AZ);
    const an = k.person(C.blue, { hair: '#4b2f2a' }); an.position.set(AX, Y + .34, AZ - .95);
    // Bảng cách hỏi: có gì trên bảng thì khách chỉ hỏi được bằng thứ đó
    const BX = -1.55, BZ = -.75, board = k.build([[G.box(1.86, 1.95, .12, .06), C.dark, 0, 1.75, 0], [G.cyl(.06, .06, .9, 10), C.steel, -.65, .42, 0], [G.cyl(.06, .06, .9, 10), C.steel, .65, .42, 0], [G.box(1.7, .1, .6, .04), C.steel, 0, .05, 0]]);
    board.position.set(BX, Y, BZ);
    const one = k.sign('', 1.6, 1.05, { bg: C.white }); board.add(one); one.position.set(0, 1.75, .075);
    const keys = ['Quá hạn', 'Theo tủ', 'Mới nhất'].map((t, i) => { const s = k.sign(t, 1.6, .5, { bg: C.yellow }); board.add(s); s.position.set(0, 2.34 - i * .59, .075); s.t = t; return s; });
    // Mục lục trên bục
    const idx = k.build([[G.cyl(.08, .1, .75, 12), C.woodDark, 0, .4, 0], [G.cyl(.34, .4, .08, 20), C.woodDark, 0, .04, 0], [G.box(1.44, .08, .86, .03), C.red, 0, .92, 0, { rx: .6 }], [G.box(1.34, .06, .78, .02), C.paper, 0, .98, .04, { rx: .6 }]]);
    idx.position.set(-.2, Y, 1.15);
    const page = k.sign('Quá hạn:\nngăn 10', 1.24, .7, { bg: 'none' }); idx.add(page); page.position.set(0, 1.04, .08); page.rotation.x = -.97;
    // Người giữ kho và hàng khách khác
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.yellow }), HX = 1.1; clerk.position.set(HX, Y, .15);
    const line = k.crowd(3, [C.pink, C.orange, C.purple]), LN = [[2.3, 1.75], [3.3, 1.75], [4.3, 1.75]];
    const late = k.label([3.3, .05, 2.4], 'Khách khác phải chờ', { tone: 'hot' }).show(false);
    // Giấy: 66 tờ cho cả kho, 4 tờ vàng là đơn quá hạn
    const S = 66, sheets = k.many(flat(.66, .05, .84), S), slim = k.many(flat(.4, .06, .52), 4, { color: C.yellow }), gold = i => i % 17 === 9;
    for (let i = 0; i < S; i++) sheets.color(i, gold(i) ? C.yellow : i % 3 ? '#f6f1e2' : '#ddd8c8');
    const spot = i => [AX + (i % 3 - 1) * .72 + Math.sin(i * 7.1) * .035, Y + .89 + (i / 3 | 0) * .058, AZ + Math.cos(i * 4.3) * .04, Math.sin(i * 3.7) * .12];
    const glide = (m, i, a, b, ms, delay) => k.tween(ms, t => m.set(i, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * 1.1, a[2] + (b[2] - a[2]) * t, 1, b[3] * t), k.ease.io, delay);
    const slip = k.sign('', 1.45, .52, { bg: C.yellow }), no = k.label([BX, 3.35, BZ], '400: chỉ có 3 cách hỏi này', { tone: 'hot' }).show(false); slip.visible = false;
    const road = k.path([[AX + .5, 1.95, .9], [BX, 1.95, BZ + .3]], { lift: .9 });
    const fly = (a, b, ms) => { slip.visible = true; return k.tween(ms, t => road.at(a + (b - a) * t, slip.position)); };

    let mode = 'all';
    k.explain(desk, 'Bàn của An (app)', 'cần đúng 12 đơn quá hạn. Ở đây ví dụ mỗi đơn nặng 2 KB.', { y: -.2, z: 1.05 });
    k.explain(board, 'Bảng cách hỏi (API)', () => ({ all: 'chỉ có một nút: lấy hết.', free: 'viết câu gì cũng nhận, kể cả câu bắt lật cả kho.', pick: 'ba nút, nút nào cũng có mục lục đỡ phía sau.' })[mode], { y: 2.95 });
    k.explain(cab, 'Tủ 5.000 đơn', 'ai cũng dùng chung tủ này, một người làm kẹt là cả hàng chờ.', { y: 4.1, x: .6 });
    const il = k.explain(idx, 'Mục lục', () => mode === 'pick' ? 'ghi sẵn đơn quá hạn nằm ngăn nào, khỏi lật từng tờ.' : 'chưa ai làm, nên muốn tìm phải lật từng tờ.', { y: -.12, z: .6 });
    const nf = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
    const stats = (scan, sent, kb, a, b) => { k.stat('scan', nf(scan), a); k.stat('sent', nf(sent), b); k.stat('kb', kb, b); };
    const reset = () => {
      for (let i = 0; i < N; i++) { pull(i, 0); dr.color(i, '#fff'); } for (let i = 0; i < S; i++) sheets.hide(i); for (let i = 0; i < 4; i++) slim.hide(i);
      LN.forEach((p, i) => line.set(i, p[0], p[1], -.5, .95, Y)); late.show(false); no.show(false); slip.visible = false; clerk.position.set(HX, Y, .15); clerk.rotation.y = .3;
      k.state(desk, null); desk.position.x = AX; an.position.y = Y + .34; keys.forEach(s => s.set(s.t)); page.set('Quá hạn:\nngăn 10'); stats(0, 0, '0 KB');
    };
    const Q = odd => odd ? 'Ô nào có dù?' : 'Đơn quá hạn?', ask = async t => { slip.set(t, C.yellow); await fly(0, 1, 800); slip.visible = false; };

    // Chở cả tủ về bàn
    const all = odd => k.run(async () => {
      reset(); k.note(odd ? 'Hỏi câu gì thì cũng chỉ có một nút “Lấy hết”.' : 'An cần 12 đơn quá hạn, mà bảng chỉ có nút “Lấy hết”.'); await ask(Q(odd));
      k.note('Người giữ kho bê hết mọi ngăn ra gửi cho An…');
      k.tween(700, t => { for (let i = 0; i < N; i++) pull(i, Math.min(1, Math.max(0, t * 2 - (i % NC) / NC))); });
      k.tween(3300, t => stats(5000 * t, 5000 * t, t < .1 ? nf(1e4 * t) + ' KB' : nf(10 * t) + ' MB', 'bad', 'bad'), k.ease.lin);
      await Promise.all(Array.from({ length: S }, (_, i) => { const d = (i * 7 + (i / N | 0)) % N; return glide(sheets, i, [dx(d), dy(d), FZ + .5], spot(i), 720, 250 + i * 40); }));
      k.state(desk, 'hot'); k.note('An ngập trong 5.000 tờ, nặng 10 MB, để tự nhặt ra 12 tờ.', 'bad'); await k.shake(desk, 700, .05); k.state(desk, null);
    });
    // Lật từng ngăn vì không có mục lục
    const scan = odd => k.run(async () => {
      reset(); k.note(odd ? 'Câu lạ nào bảng cũng nhận.' : 'An viết câu hỏi của mình, bảng nhận hết.'); await ask(Q(odd));
      k.note('Chưa có mục lục nên phải lật từng ngăn…', 'bad'); late.show(true); clerk.rotation.y = Math.PI * .8;
      await k.tween(4200, t => {
        const p = t * (N + 1.6); clerk.position.x = dx(0) + (NC - 1) * DW * t; clerk.position.y = Y + Math.abs(Math.sin(t * 50)) * .07;
        for (let j = 0; j < N; j++) { const i = (j % NR) * NC + (j / NR | 0), q = p - j; if (q < 0) continue; pull(i, q < 2.4 ? Math.sin(q / 2.4 * Math.PI) : 0); dr.color(i, q < 2.4 ? C.red : '#efb5a6'); }
        LN.forEach((l, i) => line.set(i, l[0] + Math.sin(t * 60 + i * 2) * .03, l[1], -.5, .95, Y)); stats(5000 * t, 0, '0 KB', 'bad');
      }, k.ease.lin);
      const from = [3, 10, 20, 25]; await Promise.all(from.map((d, i) => glide(sheets, [9, 26, 43, 60][i], [dx(d), dy(d), FZ + .4], spot([1, 4, 7, 10][i]), 700, i * 90)));
      late.show(false); stats(5000, 12, '24 KB', 'bad', 'good'); k.note('Gửi về đúng 12 tờ, nhưng kho đã lật đủ 5.000 tờ và cả hàng phải chờ.', 'bad');
    });
    // Bấm nút có mục lục
    const pick = () => k.run(async () => {
      reset(); keys[0].set('Quá hạn', C.mint, '#fff'); k.note('An bấm nút “Quá hạn” có sẵn trên bảng.'); await ask('Quá hạn');
      k.note('Mục lục chỉ ngay: đơn quá hạn nằm ở ngăn 10.'); page.set('Quá hạn:\nngăn 10', C.yellow); k.puff([-.2, 1.5, 1.2], { color: C.yellow, n: 10 });
      clerk.rotation.y = 1.4; await k.move(clerk, { x: dx(HIT) - .1 }, 750); clerk.rotation.y = Math.PI * .85;
      dr.color(HIT, C.mint); await k.tween(350, t => pull(HIT, t)); stats(12, 0, '0 KB', 'good');
      k.note('Chỉ chép ba ô cần xem: tủ nào, của ai, trễ mấy ngày.');
      await Promise.all([0, 1, 2, 3].map(i => glide(slim, i, [dx(HIT), dy(HIT) + .2, FZ + .5], [AX, Y + .89 + i * .07, AZ, i * .06 - .1], 900, i * 160)));
      stats(12, 12, '2,4 KB', 'good', 'good'); await k.tween(300, t => pull(HIT, 1 - t)); k.hop(an, { y: Y + .34 }, .35, 420);
      k.note('Lật 12 tờ, gửi 12 tờ, mỗi tờ gọn còn một phần mười.', 'good');
    });
    const refuse = () => k.run(async () => {
      reset(); k.note('An hỏi một câu không có trên bảng.'); await ask(Q(1)); no.show(true); keys.forEach(s => s.set(s.t, C.mint, '#fff')); slip.set(Q(1), C.red, '#fff'); k.puff([BX, 1.9, BZ + .4], { color: [C.red, C.white], n: 12 });
      k.note('Trả phiếu ngay ở cửa, chỉ luôn ba cách hỏi đang có. Kho vẫn rảnh.', 'good'); await fly(1, 0, 900); await k.wait(1600); no.show(false); keys.forEach(s => s.set(s.t)); slip.visible = false;
    });
    const setMode = m => {
      mode = m; const p = m === 'pick'; k.state(idx, p ? null : 'ghost'); page.visible = p; il.text(p ? 'Mục lục' : 'Chưa có mục lục'); keys.forEach(s => { s.visible = p; }); one.visible = !p;
      if (m === 'all') one.set('Lấy hết', C.yellow); else one.set('Hỏi gì\ncũng được', C.white); k.run(async () => reset());
    };
    setMode('all');

    return {
      fit: { center: [-.05, 1.8, .1], box: [10.6, 4, 4.2], az: .1, pol: 1.1, tall: { box: [10.2, 3.9, 3], az: .06, pol: 1.08 } },
      stats: [['scan', 'Tờ phải lật'], ['sent', 'Tờ gửi về'], ['kb', 'Nặng (ví dụ)']],
      controls: [
        { type: 'seg', id: 'mode', options: [['all', 'Lấy hết'], ['free', 'Hỏi tự do'], ['pick', 'Có nút sẵn']], value: 'all' },
        { type: 'btn', id: 'find', label: 'Tìm đơn quá hạn', main: true },
        { type: 'btn', id: 'odd', label: 'Hỏi câu lạ' },
      ],
      hello: 'An cần 12 đơn trong 5.000. Bấm “Tìm đơn quá hạn” xem An nhận được gì.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ all: 'Bảng chỉ có một nút: lấy hết về rồi tự tìm.', free: 'Khách viết câu gì cũng nhận. Tìm lại xem kho ra sao.', pick: 'Ba cách hỏi chuẩn bị sẵn, có mục lục đỡ phía sau. Tìm lại xem.' }[v]); }
        if (id === 'find') mode === 'all' ? all() : mode === 'free' ? scan() : pick();
        if (id === 'odd') mode === 'all' ? all(true) : mode === 'free' ? scan(true) : refuse();
      },
      tick(dt, t) { clerk.children[0].position.y = Math.abs(Math.sin(t * 2)) * .025; },
    };
  },
};
