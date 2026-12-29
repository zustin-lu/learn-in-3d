// Cuốn sổ mật khẩu bị chép mất, và cái máy xay chỉ đi một chiều. Mọi con số tốc độ chỉ minh họa thứ tự độ lớn.
export default {
  real: 'Cuốn sổ ở quầy',
  map: [['Cuốn sổ bị chép mất', 'Bảng users trong database'], ['Máy xay chỉ đi một chiều', 'Hàm băm mật khẩu (Argon2id)'], ['Nhúm muối riêng từng người', 'Salt ngẫu nhiên, lưu cạnh hash'], ['Cố ý xay thật chậm', 'Tham số cost: RAM và số vòng']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Cô giữ sổ không ghi mật khẩu của bé. Cô bỏ nó vào máy xay, xay thành một cái dấu lạ rồi chỉ ghi cái dấu. Trộm lấy được sổ cũng không đọc ra. Lần sau bé nói lại, cô xay lại rồi so dấu.',
  kid: ['Trộm cũng có cái máy xay y như vậy thì sao ạ?',
    ['Thì trộm phải đoán cả mật khẩu rồi xay thử. Máy xay chậm nên lâu lắm.', '“Đoán tới già luôn!” Đúng vậy, miễn là mật khẩu đừng dễ quá.'],
    ['Thì họ brute force được, nhưng Argon2id có cost cao nên mỗi lần thử rất tốn.', '“A-gon là khí gì hả ạ?” Đúng, mà bé không theo kịp. Kể chuyện máy xay chậm là đủ.'],
    ['Không sao, máy xay của cô là đồ bí mật, trộm không thể có cái giống vậy.', '“Lỡ trộm biết thì sao ạ?” Ai cũng biết cách xay cả. An toàn nhờ xay chậm và mật khẩu khó đoán, không nhờ giấu cái máy.']],
  gaps: [
    ['Hai bạn đặt mật khẩu giống nhau thì sao?', 'Xay ra cùng một dấu, lộ một là lộ hai. Nên mỗi bạn được thêm một nhúm muối riêng trước khi xay.', 'Chọn “Xay nhanh” rồi nhìn dòng của An và của Bình.'],
    ['Xay chậm thì bé phải chờ lâu ạ?', 'Bé chỉ xay một lần, chưa hết một cái chớp mắt. Trộm phải xay hàng tỷ lần nên trộm mới khổ.', 'Chọn “Muối + xay chậm”, bấm “An đăng nhập”.'],
    ['Bé quên mật khẩu thì cô đọc lại cho bé nhé?', 'Cô chịu, vì cô cũng không biết. Cô chỉ cho bé đặt cái mới. Nơi nào đọc lại được là nơi đó giữ sai cách.'],
  ],
  when: ['App tự giữ mật khẩu của khách', 'Mã PIN, mã khôi phục (kèm giới hạn lần thử)', 'Bảng cũ còn MD5 hay SHA-256 trần, cần nâng cấp'],
  cost: ['Mỗi lần đăng nhập tốn CPU và RAM, dễ nghẽn khi bị gọi dồn', 'Máy đời mới nhanh hơn thì phải nâng mức xay theo', 'Mật khẩu quá dễ thì xay chậm cũng chỉ câu giờ'],
  numbers: [['Argon2id theo OWASP', '19 MiB, 2 vòng'], ['bcrypt chỉ nhận', '72 byte'], ['Dài tối thiểu khi không có lớp hai', '15 ký tự']],
  say: 'Tôi coi như kho sẽ có ngày lộ, nên không giữ mật khẩu mà giữ hash Argon2id, mỗi người một salt. Nó cố ý chậm và ngốn RAM để mỗi lần đoán đều đắt. Đổi lại đăng nhập tốn máy hơn, nên tôi giới hạn lượt thử và chặn mật khẩu đã lộ.',
  deep: [
    ['Sao không dùng SHA-256 cho gọn?', 'SHA-256 sinh ra để chạy thật nhanh, card đồ họa tính được hàng tỷ lần mỗi giây. Hàm cho mật khẩu phải chậm và ngốn RAM. Ngược lại, khóa API ngẫu nhiên đủ dài thì SHA-256 là được, vì không ai đoán nổi.'],
    ['Salt có cần giấu không? Pepper thì khác gì?', 'Salt nằm ngay cạnh hash, không cần giấu: nó làm hai mật khẩu giống nhau ra hai dấu khác nhau và làm bảng tính sẵn thành vô dụng. Pepper là khóa chung, cất ngoài database, nên chỉ lộ database thì chưa đoán được. Đổi lại, thay pepper rất phiền.'],
    ['Bảng cũ đang lưu MD5 thì chuyển thế nào?', 'Đừng đợi từng người đăng nhập. Băm chồng Argon2id lên giá trị MD5 cho cả bảng và đánh dấu kiểu cũ, rồi khi khách đăng nhập đúng thì băm lại thẳng từ mật khẩu. Nhớ xóa cột MD5, kể cả trong các bản sao lưu cũ.'],
  ],
  quiz: [
    { q: 'Đội bạn dùng bcrypt, khách hay đặt cả một câu dài có dấu. Phải để ý gì?', a: ['bcrypt chỉ tính 72 byte đầu tiên', 'bcrypt không tự tạo muối riêng', 'bcrypt không nhận chữ có dấu'], ok: 0, why: 'Chữ có dấu tốn 2 tới 3 byte nên câu dài chạm mốc 72 khá sớm, phần sau bị bỏ hoặc thư viện báo lỗi. Muối thì bcrypt tự tạo và ghi sẵn trong kết quả, còn chữ có dấu chỉ là byte nên vẫn nhận.' },
    { q: 'Bảng hash bị lộ. Ai cũng có muối riêng và Argon2id. Nên làm gì?', a: ['Không cần làm gì, vì hash không đọc ngược được', 'Báo khách, bắt đổi mật khẩu và hủy các phiên cũ', 'Thay hết muối trong bảng, giữ mật khẩu như cũ'], ok: 1, why: 'Xay chậm chỉ mua thêm thời gian, mật khẩu dễ vẫn sẽ bị đoán ra. Muốn thay muối thì phải có mật khẩu gốc để xay lại, mà mình không giữ.' },
    { q: 'Giờ cao điểm, trang đăng nhập làm CPU chạm trần vì Argon2id. Làm gì trước?', a: ['Chuyển sang SHA-256 kèm muối cho nhẹ máy', 'Nhớ tạm mật khẩu đúng trong Redis một giờ', 'Giới hạn lượt thử và số lượt băm cùng lúc'], ok: 2, why: 'Chặn lượt thử bừa ngay ở cửa và cho việc băm xếp hàng thì máy thở được mà mật khẩu vẫn an toàn. SHA-256 có muối vẫn quá nhanh, còn để mật khẩu trong Redis là dựng lại đúng cuốn sổ cũ.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, P = Math.PI, INK = '#4c4a5c';
    k.platform(11.5, 5.2, '#e2d6bf', Y);
    const WHO = [['An', C.pink], ['Bình', C.sky], ['Cúc', C.orange]];
    const BOOK = { plain: ['meocon', 'meocon', 'mưa rơi mái tôn'], fast: ['7f3a…c1', '7f3a…c1', 'e905…4d'], slow: ['k9 + 1d8e…', 'x4 + b07c…', 'm2 + 63fa…'] };
    // Máy xay: bỏ chữ vào phễu, ra dấu vân tay ở đế
    const mill = (c, x, z, s) => {
      const g = k.build([[G.box(1.3, .8, 1.05, .14), c, 0, .4, 0], [G.cyl(.36, .46, .16), C.steel, 0, .86, 0, { f: 'metal' }], [G.lathe([[.34, .92], [.52, 1.9], [.49, 1.9], [.31, .92]]), C.sky, 0, 0, 0, { f: 'glass' }], [G.torus(.51, .05), c, 0, 1.92, 0, { rx: P / 2 }],
        [G.cyl(.34, .34, .05, 32), C.paper, 0, .42, .52, { rx: P / 2 }], ...[.07, .14, .21].map(r => [G.torus(r, .02, P), INK, 0, .42, .56]), ...[-.21, -.14, -.07, .07, .14, .21].map(a => [G.box(.04, .15 - Math.abs(a) * .3, .03, .01), INK, a, .42 - (.15 - Math.abs(a) * .3) / 2, .56])]);
      const bits = k.build([[G.box(.5, .04, .1, .01), C.steel, 0, .02, 0], ...Array.from({ length: 9 }, (_, i) => [G.box(.13, .13, .13, .02), [C.yellow, C.pink, C.mint][i % 3], Math.cos(i * 2.1) * (.12 + i * .025), .1 + i * .07, Math.sin(i * 2.1) * (.12 + i * .025), { rx: i, rz: i * 2 }])]);
      g.add(bits); bits.position.y = .98; g.position.set(x, Y, z); g.scale.setScalar(s); return { g, bits, v: 0 };
    };
    const own = mill(C.mint, -3.35, -.35, 1.12), his = mill(INK, 3.1, 1.75, .8);
    const an = k.person(C.pink, { hair: '#4b2f2a' }); an.position.set(-5, Y, 1); an.rotation.y = .9; an.scale.setScalar(1.15);
    const thief = k.person(INK, { hat: 'cap', hatColor: INK }); thief.scale.setScalar(1.15);
    // Lọ muối
    const salt = k.build([[G.cyl(.24, .3, .62, 20), C.white, 0, .31, 0], [G.dome(.25), C.steel, 0, .62, 0], [G.box(.3, .2, .03, .01), C.sky, 0, .32, .28]]);
    // Cuốn sổ mở trên giá, ba dòng
    const book = k.build([[G.box(3.7, 2.45, .12, .06), C.woodDark, 0, 1.75, 0], [G.box(3.5, 2.27, .06, .03), C.paper, 0, 1.75, .06], [G.box(.12, 1.2, .12, .03), C.wood, -1.4, .6, -.1], [G.box(.12, 1.2, .12, .03), C.wood, 1.4, .6, -.1], [G.box(3.3, .14, .5, .04), C.wood, 0, .5, .12]]);
    book.position.set(-.3, Y, -1.35);
    const rows = WHO.map(([n, c], i) => { const y = 2.47 - i * .72, a = k.sign(n, .9, .6, { bg: c, size: .36 }), v = k.sign('', 2.35, .6, { size: .4 }); book.add(a, v); a.position.set(-1.2, y, .1); v.position.set(.5, y, .1); return v; });
    // Ba tủ của ba người
    const bank = k.build([[G.box(3, 2.1, .9, .06), C.white, 0, 1.05, 0], ...[0, 1, 2].flatMap(i => [[G.box(.82, 1.72, .04, .02), C.dark, -.94 + i * .94, 1.05, .45], [G.box(.42, .36, .2, .03), C.wood, -.94 + i * .94, .42, .5]])]);
    bank.position.set(3.95, Y, -1.45);
    const doors = WHO.map(([n, c], i) => { const d = k.build([[G.box(.84, 1.74, .07, .03), c, .42, .87, 0], [G.box(.06, .26, .1, .02), C.white, .72, .8, .05]]), s = k.sign(n, .7, .4, { bg: 'none', size: .34 }); d.add(s); s.position.set(.42, 1.42, .045); bank.add(d); d.position.set(-1.36 + i * .94, .18, .66); return d; });
    // Thứ bay đi bay lại
    const tag = k.sign('meocon', 1.25, .5, { bg: C.pink }), copy = k.sign('', 2.05, 1.2, { bg: C.paper }), guess = k.sign('', 1.5, .5, { bg: C.dark, fg: '#fff' });
    const N = 14, cards = k.many(G.box(.46, .3, .04, .01), N, { color: C.yellow }), feed = k.path([[5, .5, 2.1], [4.6, 2.5, 2], [3.1, 1.85, 1.75]], { tension: .5 });

    let mode = 'plain', opened = 0;
    const RATE = { plain: 'khỏi đoán', fast: 'hàng tỷ', slow: 'vài nghìn' }, GRIND = { plain: 'không xay', fast: 'gần như 0', slow: '~0,05 giây' };
    k.explain(own.g, 'Máy xay', () => mode === 'plain' ? 'đang bỏ không, mật khẩu vào sổ nguyên chữ.' : 'bỏ chữ vào thì ra dấu. Từ dấu không quay lại thành chữ được.', { y: 2.75 });
    k.explain(book, 'Cuốn sổ ở quầy', () => ({ plain: 'ghi nguyên mật khẩu. Ai lật sổ cũng đọc được.', fast: 'chỉ có dấu. Nhưng An và Bình trùng mật khẩu nên trùng dấu.', slow: 'muối ghi ngay cạnh dấu. Muối không cần giấu, chỉ cần mỗi người một khác.' })[mode], { y: 3.2 });
    k.explain(bank, 'Tủ của khách', () => mode === 'fast' ? 'Cúc đặt mật khẩu dài và lạ nên khó đoán hơn hẳn hai người kia.' : 'ai nói đúng mật khẩu thì tủ mở cho người đó.', { y: 2.35 });
    k.explain(thief, 'Kẻ gian', () => mode === 'plain' ? 'chỉ cần chép được sổ là xong việc.' : 'có sổ rồi vẫn phải đoán trọn mật khẩu rồi xay thử. Số lần mỗi giây là ước lượng.', { y: 1.5 });
    const sl = k.explain(salt, 'Muối', 'mỗi người một nhúm khác nhau, nên trùng mật khẩu vẫn ra dấu khác.', { y: 1.15 });

    const stats = () => { k.stat('grind', GRIND[mode]); k.stat('rate', RATE[mode], mode === 'slow' ? 'good' : 'bad'); k.stat('open', opened + '/3', opened ? 'bad' : ''); };
    const paint = () => rows.forEach((r, i) => r.set(BOOK[mode][i], mode === 'fast' && i < 2 ? C.yellow : C.white));
    const reset = () => {
      opened = 0; own.v = his.v = 0; own.bits.visible = his.bits.visible = false; tag.visible = copy.visible = guess.visible = false; for (let i = 0; i < N; i++) cards.hide(i);
      doors.forEach(d => { d.rotation.y = 0; k.state(d, null); }); thief.position.set(1.3, Y, 1.75); thief.rotation.y = -.3; salt.position.set(-4.75, Y, -1.2); salt.rotation.z = 0; paint(); stats();
    };
    const grind = (m, on) => { m.v = on ? (mode === 'slow' ? 3.2 : 24) : 0; m.bits.visible = on; };
    const swing = (i, bad) => { if (bad) { opened++; stats(); k.state(doors[i], 'hot'); rows[i].set(BOOK[mode][i], C.red, '#fff'); } return k.move(doors[i], { ry: -1.9 }, 520, k.ease.out); };

    const steal = () => k.run(async () => {
      reset(); k.note('Nửa đêm, kẻ gian chép trọn cuốn sổ.', 'bad');
      copy.set(BOOK[mode].map((v, i) => WHO[i][0] + ': ' + v).join('\n')); copy.visible = true; copy.position.set(-.3, 1.9, -1.1); copy.scale.setScalar(1.6);
      await Promise.all([k.move(copy, { s: 1 }, 900), k.hop(copy, { x: -.4, y: .88, z: 1.9 }, .7, 900)]); await k.wait(450);
      if (mode === 'plain') {
        k.note('Mật khẩu ghi nguyên chữ nên đọc là biết ngay.', 'bad'); await k.wait(700);
        for (let i = 0; i < 3; i++) { k.puff([3 + i * .94, 1.6, -.7], { color: C.red, n: 7 }); await swing(i, true); }
        k.note('Mất cả ba tủ. Nơi khác dùng chung mật khẩu cũng mất theo.', 'bad'); return;
      }
      guess.visible = true; guess.position.set(3.25, 2.05, 1.95); grind(his, true);
      if (mode === 'fast') {
        k.note('Dấu không đọc ngược được, nên kẻ gian đoán bừa rồi xay thử.');
        const W = ['hoa', 'biển xanh', 'cá vàng', 'trời ơi', 'bánh mì', 'mùa hè', 'con cá', 'xe đạp']; let last = -1;
        await k.tween(2600, t => { for (let i = 0; i < N; i++) { const p = (t * 7 + i / N) % 1; feed.at(p, tag.position); cards.set(i, tag.position.x, tag.position.y, tag.position.z, Math.min(1, (1 - p) * 6), p * 9); } const j = t * 34 | 0; if (j !== last) { last = j; guess.set(W[j % 8]); } }, k.ease.lin);
        for (let i = 0; i < N; i++) cards.hide(i); grind(his, false); guess.set('meocon', C.red, '#fff'); k.puff([3.1, 2, 1.75], { color: C.yellow, n: 12 });
        k.note('Xay nhanh thì thử cả tỷ lần mỗi giây. Trúng “meocon”!', 'bad'); await k.wait(900);
        k.note('Hai dấu giống hệt nhau: đoán trúng một, mở được hai tủ.', 'bad'); await swing(0, true); await swing(1, true); return;
      }
      k.note('Vẫn đoán được, nhưng mỗi lần xay đều lâu và ngốn máy.');
      for (const [i, w] of ['hoa', 'cá vàng'].entries()) {
        guess.set(w); await k.tween(420, t => { feed.at(t, tag.position); cards.set(0, tag.position.x, tag.position.y, tag.position.z, Math.min(1, (1 - t) * 6), t * 3); }); cards.hide(0);
        await k.wait(1000); guess.set('không khớp'); k.puff([3.1, 1.9, 1.75], { color: C.gray, n: 6, grow: true, g: -.4 }); await k.wait(450);
        if (!i) k.note('Muối mỗi người một khác, nên phải đoán lại riêng cho từng người.');
      }
      grind(his, false); k.note('Chậm hơn cỡ triệu lần: có thêm giờ báo khách đổi. Mật khẩu dễ thì vẫn lộ.', 'good');
    });

    const login = () => k.run(async () => {
      reset(); tag.set('meocon', C.pink); tag.visible = true; tag.position.set(-4.8, 1.7, 1.2); k.note('An gõ mật khẩu để mở tủ.'); await k.wait(400);
      const to = { x: .2, y: 2.62, z: -1 };
      if (mode === 'plain') { await k.hop(tag, to, .8, 1000); tag.visible = false; rows[0].set(BOOK.plain[0], C.mint, '#fff'); k.note('So thẳng với chữ trong sổ. Tiện cho An, và tiện cho cả kẻ gian.'); await swing(0); return; }
      if (mode === 'slow') { k.note('Lấy đúng nhúm muối của An, rắc vào cùng.'); k.hop(salt, { x: -3.95, y: 2.75, z: -.3 }, .4, 650); await k.tween(650, t => { salt.rotation.z = -2.1 * t; }); k.puff([-3.4, 2.7, -.3], { color: '#ffffff', n: 16, up: .3, spread: .4, size: .05 }); await k.wait(300); }
      await k.hop(tag, { x: -3.35, y: 2.3, z: -.3 }, .8, 750); tag.visible = false; grind(own, true); if (mode === 'slow') { k.move(salt, { x: -4.75, y: Y, z: -1.2, rz: 0 }, 700); k.note('Máy xay chậm một chút. An không nhận ra.'); }
      await k.wait(mode === 'slow' ? 1300 : 350); grind(own, false);
      tag.set(BOOK[mode][0], C.yellow); tag.visible = true; tag.position.set(-3.35, .7, .6); await k.hop(tag, to, .9, 950); tag.visible = false;
      rows[0].set(BOOK[mode][0], C.mint, '#fff'); k.puff([.2, 2.6, -1], { color: C.mint, n: 10 }); await swing(0); k.note('Hai dấu khớp nhau: đúng là An. Sổ không hề có mật khẩu.', 'good');
    });
    const setMode = m => { mode = m; k.state(own.g, m === 'plain' ? 'dim' : null); k.state(salt, m === 'slow' ? null : 'ghost'); his.g.visible = m !== 'plain'; sl.show(m === 'slow'); k.run(async () => reset()); };
    setMode('plain');

    return {
      fit: { center: [0, 1.45, 0], box: [11, 3.5, 4.4], az: .1, pol: 1.04, tall: { center: [0, 1.1, 0], box: [11, 3.7, 3.6], az: .06, pol: 1 } },
      stats: [['grind', 'Một lần xay'], ['rate', 'Đoán mỗi giây'], ['open', 'Tủ bị mở trộm']],
      controls: [
        { type: 'seg', id: 'mode', options: [['plain', 'Ghi nguyên chữ'], ['fast', 'Xay nhanh'], ['slow', 'Muối + xay chậm']], value: 'plain' },
        { type: 'btn', id: 'steal', label: 'Sổ bị chép mất', main: true },
        { type: 'btn', id: 'login', label: 'An đăng nhập' },
      ],
      hello: 'Sổ đang ghi nguyên mật khẩu. Bấm “Sổ bị chép mất” xem mất gì.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ plain: 'Ghi nguyên chữ: ai lật sổ cũng đọc được.', fast: 'Sổ chỉ còn dấu. Để ý An và Bình: hai dấu y hệt nhau.', slow: 'Thêm muối riêng và xay chậm. Số trên ô là ước lượng. Chép sổ lần nữa xem.' }[v]); }
        if (id === 'steal') steal(); if (id === 'login') login();
      },
      tick(dt, t) { own.bits.rotation.y += dt * own.v; his.bits.rotation.y += dt * his.v; an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
