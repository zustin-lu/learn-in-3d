export default {
  real: 'Quầy thu ngân',
  map: [['Khách sốt ruột đưa phiếu lần nữa', 'Client gửi lại (retry)'], ['Mã in trên phiếu', 'Idempotency key'], ['Sổ của thu ngân', 'Bảng lưu key + kết quả'], ['Đưa lại hóa đơn cũ', 'Trả lại response cũ']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Bé đưa tiền mua kẹo, chờ lâu quá nên đưa phiếu lần nữa. Cô nhìn số trên phiếu: “Số này cô tính rồi”, rồi đưa lại hóa đơn cũ, không lấy tiền hai lần.',
  kid: ['Sao cô biết là phiếu cũ chứ không phải mua thêm ạ?',
    ['Vì phiếu đưa lại có đúng số cũ. Mua thêm thì phiếu phải có số mới.', '“Nhìn số là biết liền!”'],
    ['Vì request có cùng idempotency key nên trả lại response đã lưu trước.', '“Ai-đem gì ạ?” Đúng, nhưng dài quá. Chỉ cần nói tới con số in trên phiếu.'],
    ['Vì cô nhớ mặt từng người khách, ai vừa mua xong là cô nhận ra ngay.', '“Na mua thêm kẹo nữa thì cô không bán ạ?” Đó là lý do không dựa vào mặt. Phải dựa vào số trên phiếu.']],
  gaps: [
    ['Phiếu không có số thì sao ạ?', 'Cô tưởng là lần mua mới, thế là lấy tiền hai lần.', 'Chọn “Không có mã”, bấm “Trả tiền” liền mấy lần.'],
    ['Hai phiếu cùng số tới cùng một lúc thì sao?', 'Phiếu nào ghi được số vào sổ trước thì tính. Sổ không cho ghi trùng số.', 'Chọn “Có mã riêng”, bấm “Trả tiền” thật nhanh.'],
    ['Số đó ai viết ạ?', 'Máy của bé viết, ngay lúc bấm mua. Gửi lại thì giữ nguyên số đó.'],
  ],
  when: ['Thanh toán, đặt hàng, gửi tiền', 'Client có tự động gửi lại khi mạng lỗi', 'Đọc queue: một tin có thể tới hai lần'],
  cost: ['Phải lưu key và kết quả, thường giữ khoảng 24 giờ', 'Mỗi lần ghi tốn thêm một lần tra key', 'Ví ở cùng database: lưu key và trừ tiền chung transaction'],
  numbers: [['Thời gian giữ key', '~24 giờ'], ['Cỡ một key (UUID)', '16 byte'], ['Method HTTP cần kèm key', 'POST, PATCH']],
  say: 'Mạng có thể rớt sau khi đã trừ tiền, nên client gửi kèm một idempotency key. Ví nằm trong database của mình thì tôi lưu key bằng unique index, chung transaction với lệnh trừ tiền. Gặp key cũ thì trả lại kết quả cũ.',
  deep: [
    ['Ai sinh ra key?', 'Client sinh một lần cho mỗi thao tác, thường là UUID, và dùng lại đúng key đó khi gửi lại. Server sinh thì không nhận ra lần gửi lặp.'],
    ['Hai request cùng key tới cùng lúc thì sao?', 'Unique index chỉ cho một cái ghi được. Cái kia chờ rồi đọc kết quả, hoặc nhận 409 để thử lại sau.'],
    ['Tiền trừ ở cổng thanh toán bên ngoài thì sao?', 'Không gói chung transaction được. Ghi đơn “đang chờ” kèm key, gọi cổng với đúng key đó, rồi cập nhật kết quả. Timeout thì hỏi lại cổng trước khi kết luận.'],
  ],
  quiz: [
    { q: 'Lệnh nào gọi 5 lần vẫn cho kết quả như gọi 1 lần?', a: ['Đặt số dư bằng 100', 'Cộng thêm 100 vào số dư', 'Gửi một email báo tin'], ok: 0, why: 'Đặt giá trị cố định là idempotent, giống GET, PUT, DELETE. Cộng dồn và gửi email thì mỗi lần gọi lại thêm một lần tác dụng.' },
    { q: 'Client chờ quá 10 giây không thấy trả lời lệnh trừ tiền. Nên làm gì?', a: ['Tạo key mới rồi gửi lại', 'Gửi lại với đúng key cũ', 'Coi như lỗi và báo khách'], ok: 1, why: 'Không biết server đã trừ hay chưa. Key cũ giúp server nhận ra và không trừ lần hai.' },
    { q: 'Lưu key ở Redis, trừ tiền ở Postgres. Rủi ro là gì?', a: ['Redis không lưu được UUID', 'Postgres sẽ từ chối key lạ', 'Một bên xong, một bên hỏng'], ok: 2, why: 'Hai kho không chung transaction. Key lưu rồi mà trừ tiền hỏng thì lần sau bị bỏ qua oan, hoặc ngược lại trừ hai lần.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14;
    k.platform(11.4, 4.8, '#ffeccb', Y);
    // Điện thoại khổng lồ của khách
    const ph = k.build([[G.box(1.5, 2.7, .2, .16), C.dark, 0, 1.45, 0], [G.box(1.32, 2.44, .03, .08), C.white, 0, 1.45, .1, { f: 'glow' }], [G.box(1.0, .2, .02, .01), C.pink, 0, 2.35, .125, { f: 'glow' }]]);
    ph.position.set(-3.3, Y, -.5); ph.rotation.y = .3;
    const scr = k.sign('Trà đào\n50k', 1.15, .8, { bg: 'none', fg: C.navy }); ph.add(scr); scr.position.set(0, 1.72, .13);
    const btn = k.sign('Trả tiền', 1.08, .42, { bg: C.yellow, fg: C.navy }); ph.add(btn); btn.position.set(0, .72, .14);
    const me = k.person(C.pink, { hair: '#4b2f2a' }); me.position.set(-4.95, Y, .5); me.rotation.y = .9;
    // Quầy thu ngân và cuốn sổ mã
    const desk = k.build([[G.box(2.2, .9, .9, .08), C.white, 0, .45, 0], [G.box(2.4, .1, 1.05, .04), C.wood, 0, .93, 0], [G.box(.62, .34, .46, .05), C.dark, -.62, 1.14, -.05], [G.box(.5, .24, .02, .01), C.mint, -.62, 1.18, .19, { f: 'glow' }], [G.box(1.9, .5, .03, .02), C.blue, 0, .45, .46]]);
    desk.position.set(2.7, Y, .35);
    const cash = k.person(C.mint, { hat: 'cap', hatColor: C.blue }); cash.position.set(3.15, Y + .55, -.45);
    const board = k.build([[G.box(1.7, 1.35, .1, .05), C.wood, 0, 1.75, 0], [G.cyl(.05, .05, 2, 10), C.woodDark, -.7, 1, -.06], [G.cyl(.05, .05, 2, 10), C.woodDark, .7, 1, -.06]]);
    board.position.set(4.5, Y, -1.1); board.rotation.y = -.15;
    const page = k.sign('Sổ mã\ntrống', 1.5, 1.14, { bg: '#fff6df', fg: C.navy }); board.add(page); page.position.set(0, 1.75, .07);
    // Tiền: 6 đồng của khách, chuyển dần sang quầy
    const N = 6, coins = k.many(G.cyl(.27, .27, .11), N, { color: C.yellow });
    const L = [-1.75, 1.35], R = [1.15, 1.35], home = i => [L[0], Y + .06 + i * .125, L[1]];
    k.build([[G.cyl(.42, .46, .06), C.pink, L[0], Y + .03, L[1]], [G.cyl(.42, .46, .06), C.mint, R[0], Y + .03, R[1]]]);
    // Phiếu bay
    const req = k.sign('Trả 50k', .95, .5, { bg: C.yellow, fg: C.navy }), res = k.sign('Đã trừ', .8, .38, { bg: C.mint, fg: C.navy }); req.visible = res.visible = false;
    const out = k.path([[-2.3, 1.9, .2], [1.9, 1.7, .5]], { lift: 1.5 }), cut = k.label([-.2, 2.9, .3], 'Rớt mạng', { tone: 'hot' }).show(false);
    const pos = new THREE.Vector3();
    const fly = (o, from, to, ms) => { o.visible = true; return k.tween(ms, t => { out.at(from + (to - from) * t, pos); o.position.copy(pos); }, k.ease.io); };

    let mode = 'no', taken = 0, taps = 0;
    k.explain(ph, 'App của khách', 'mỗi lần bấm là một yêu cầu gửi lên máy chủ.', { y: 2.95 });
    k.explain(desk, 'Máy chủ', () => mode === 'no' ? 'nhận phiếu nào cũng trừ tiền phiếu đó.' : 'tra mã trong sổ trước, có rồi thì không trừ nữa.', { y: 2.15 });
    const bl = k.explain(board, 'Sổ mã', () => mode === 'no' ? 'chưa có, nên không nhận ra phiếu trùng.' : 'lưu mã phiếu kèm kết quả lần đầu.', { y: 2.6, x: -.25 });
    const stats = () => { k.stat('tap', taps); k.stat('cut', taken ? `${taken * 5}0k` : '0k', taken > 1 ? 'bad' : taken ? 'good' : ''); };
    const stack = () => { for (let i = 0; i < N; i++) if (i < N - taken) coins.set(i, ...home(i)); else coins.set(i, R[0], Y + .06 + (N - 1 - i) * .125, R[1]); };
    const reset = () => { taken = taps = 0; stack(); req.visible = res.visible = false; cut.show(false); scr.set('Trà đào\n50k'); page.set('Sổ mã\ntrống'); btn.scale.setScalar(1); stats(); };
    const charge = async () => { const i = N - 1 - taken, a = home(i), y = Y + .06 + taken * .125; await k.tween(620, t => coins.set(i, a[0] + (R[0] - a[0]) * t, a[1] + (y - a[1]) * t + Math.sin(t * Math.PI) * 1.1, a[2])); taken++; stats(); };
    const press = async code => { taps++; stats(); k.tween(260, t => btn.scale.setScalar(1 - Math.sin(t * Math.PI) * .18), k.ease.lin); scr.set('Đang trả…'); req.set(mode === 'no' ? 'Trả 50k' : 'Trả 50k\nmã ' + code); await fly(req, 0, 1, 850); req.visible = false; };
    const pay = () => k.run(async () => {
      reset();
      for (let i = 1; i <= 3; i++) {
        k.note(i === 1 ? 'Khách bấm “Trả tiền”, yêu cầu bay tới máy chủ.' : `Không thấy trả lời, khách bấm lần ${i}.`);
        await press('A1');
        if (mode === 'no') { k.note(i === 1 ? 'Máy chủ trừ tiền rồi báo lại.' : `Máy chủ tưởng đơn mới, trừ thêm lần ${i}!`, i > 1 ? 'bad' : ''); await charge(); }
        else if (i === 1) { page.set('Mã A1\nđã trừ 50k'); k.note('Mã A1 chưa có trong sổ: ghi mã và trừ tiền cùng lúc.'); await charge(); }
        else { k.note('Sổ đã có mã A1: không trừ, chỉ trả lại kết quả cũ.', 'good'); page.set('Mã A1\nđã trừ 50k', C.mint); k.puff([4.5, 2.2, -.8], { color: C.mint, n: 8 }); await k.wait(750); page.set('Mã A1\nđã trừ 50k'); }
        if (i < 3) { await fly(res, 1, .52, 480); res.visible = false; cut.show(true); k.puff(res.position, { color: [C.red, C.white], n: 12 }); await k.wait(620); cut.show(false); }
        else await fly(res, 1, 0, 800);
      }
      res.visible = false; scr.set('Đã trả\nxong');
      if (mode === 'no') k.note('Mua một ly, mất tiền ba lần.', 'bad'); else k.note('Bấm ba lần, vẫn chỉ trừ một lần.', 'good');
    });
    const other = () => k.run(async () => {
      reset(); scr.set('Trà sữa\n50k'); k.note('Đơn thứ hai là đơn khác nên app sinh mã khác.'); await press('B7');
      if (mode === 'key') page.set('Mã A1\nMã B7'); await charge(); await fly(res, 1, 0, 800); res.visible = false; scr.set('Đã trả\nxong');
      k.note(mode === 'key' ? 'Mã B7 chưa có trong sổ nên vẫn trừ bình thường.' : 'Mạng tốt thì không sao. Mạng rớt mới lộ lỗi.', mode === 'key' ? 'good' : '');
    });
    const setMode = m => { mode = m; const g = m === 'no' ? 'ghost' : null; k.state(board, g); page.visible = m !== 'no'; bl.text(m === 'no' ? 'Chưa có sổ mã' : 'Sổ mã'); k.run(async () => reset()); };
    k.tap(btn, pay); setMode('no');

    return {
      fit: { center: [0, 1.5, 0], box: [11, 3.4, 4.4], az: .16, pol: 1.15, tall: { box: [11.4, 3.2, 3.4], az: .1, pol: 1.1 } },
      stats: [['tap', 'Số lần bấm'], ['cut', 'Đã trừ']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Không có mã'], ['key', 'Có mã riêng']], value: 'no' },
        { type: 'btn', id: 'pay', label: 'Trả tiền', main: true },
        { type: 'btn', id: 'new', label: 'Mua đơn khác' },
      ],
      hello: 'Mạng đang chập chờn. Bấm “Trả tiền” xem bị trừ mấy lần.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'key' ? 'Mỗi đơn có một mã riêng. Trả tiền lại xem.' : 'Không có mã. Trả tiền xem bị trừ mấy lần.'); } if (id === 'pay') pay(); if (id === 'new') other(); },
      tick(dt, t) { me.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
