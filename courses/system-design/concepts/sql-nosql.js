// Bảng kẻ ô (SQL) đứng cạnh các thùng tài liệu (NoSQL); mỗi nút chạy cùng một việc ở cả hai bên.
export default {
  real: 'Sổ và thùng giấy',
  map: [['Bảng kẻ ô có tiêu đề cột', 'SQL, schema cố định'], ['Dây nối hai bảng', 'Khóa ngoại và JOIN'], ['Thùng giấy, tờ nào cũng được', 'NoSQL (document)'], ['Thêm thùng ở phòng khác', 'Chia ra nhiều máy']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Sổ kẻ ô thì dòng nào cũng đủ cột, cộng tổng dễ ợt. Thùng giấy thì tờ nào ghi gì cũng được, đầy thì thêm thùng, nhưng muốn cộng tổng phải mở hết các thùng.',
  kid: ['Vậy cái nào xịn hơn ạ?',
    ['Tùy việc. Cần tính tiền cho đúng thì dùng sổ, ghi thật nhiều thì dùng thùng.', '“Giống giày với dép, đi đâu mang đó!”'],
    ['Tùy. SQL mạnh về ACID và JOIN, NoSQL thì schemaless và dễ scale hơn nhiều.', '“Xì-ki-ma là gì ạ?” Đúng, mà nghe xong Na vẫn không biết chọn. Nói việc nào hợp cái nào đi.'],
    ['Thùng giấy luôn xịn hơn, vì nó mới hơn nên làm gì cũng nhanh hơn cuốn sổ.', '“Vậy sao ngân hàng vẫn dùng sổ ạ?” Vì sổ giữ tiền chắc hơn. Mới hơn không có nghĩa là hợp hơn.']],
  gaps: [
    ['Tự dưng muốn ghi thêm cỡ ly thì sao?', 'Sổ phải kẻ thêm một cột cho mọi dòng. Thùng thì tờ mới cứ ghi thêm vào.', 'Bấm “Thêm cột size”.'],
    ['Muốn biết tháng này bán bao nhiêu thì sao?', 'Sổ cộng một cột là xong. Thùng thì phải mở hết ra rồi gộp lại.', 'Bấm “Báo cáo tổng”.'],
    ['Giấy nhiều gấp mười thì sao ạ?', 'Thùng thì mua thêm thùng. Sổ thì phải đổi cuốn to hơn, hoặc vất vả tách ra.', 'Bấm “Tải gấp 10”.'],
  ],
  when: ['SQL: tiền, đơn hàng, dữ liệu nhiều quan hệ', 'NoSQL: ghi cực nhiều, luôn truy cập theo khóa', 'NoSQL: mỗi bản ghi có hình dạng khác nhau'],
  cost: ['SQL: chia ra nhiều máy khó hơn', 'NoSQL: JOIN yếu, phải chép lặp dữ liệu', 'NoSQL: phải biết trước sẽ query kiểu gì'],
  numbers: [['Mặc định nên chọn', 'SQL'], ['SQL quen thuộc', 'PostgreSQL'], ['NoSQL quen thuộc', 'MongoDB']],
  say: 'Đơn hàng và thanh toán cần transaction và quan hệ rõ, nên tôi chọn PostgreSQL. Phần lịch sử xem hàng thì ghi rất nhiều và luôn đọc theo user, nên tôi để ở một kho key-value như DynamoDB.',
  deep: [
    ['NoSQL có mấy loại?', 'Key-value (Redis, DynamoDB), document (MongoDB), wide-column (Cassandra), graph (Neo4j). Chọn theo cách đọc dữ liệu, không theo trào lưu.'],
    ['SQL có scale được không?', 'Có: index, cache, replica rồi mới tới sharding. Đa số sản phẩm không bao giờ vượt quá một PostgreSQL được chỉnh tốt.'],
    ['NoSQL thiếu JOIN và transaction thì sao?', 'JOIN thì chép sẵn dữ liệu vào một tài liệu (denormalize), đổi lại sửa nhiều chỗ. Transaction thì MongoDB, DynamoDB vẫn có, nhưng giới hạn hoặc tốn hơn SQL.'],
  ],
  quiz: [
    { q: 'Hệ thống chuyển tiền giữa các tài khoản. Chọn gì làm nơi lưu chính?', a: ['Kho key-value không có transaction', 'Database quan hệ, có transaction', 'File JSON trên object storage'], ok: 1, why: 'Trừ bên này, cộng bên kia phải cùng thành công. Transaction của SQL sinh ra cho việc đó.' },
    { q: 'Thiết bị cảm biến ghi 300.000 lượt/giây, luôn đọc theo mã thiết bị và thời gian. Hướng nào hợp?', a: ['Wide-column như Cassandra', 'Một bảng SQL với mười JOIN', 'Bảng tính chia sẻ cho cả đội'], ok: 0, why: 'Ghi rất nhiều, cách đọc cố định theo khóa, không cần JOIN: đúng sở trường của wide-column.' },
    { q: 'Sản phẩm mới, chưa rõ sẽ query những gì. Khởi đầu an toàn?', a: ['Dùng bốn loại NoSQL cùng lúc cho chắc', 'Tự viết một database riêng cho vừa ý', 'PostgreSQL, có cột JSON khi cần linh hoạt'], ok: 2, why: 'SQL trả lời được câu hỏi chưa nghĩ ra, và cột JSON lo phần dữ liệu tự do.' },
  ],

  demo(k) {
    const { G, C } = k, ROW = 5, TX = -3.1, BZ = -1.3, CW = .92, X0 = TX - 1.5, YT = 2.62;
    k.platform(12.4, 5.4, '#e9d3ae', .14);
    // Bảng đơn hàng (đứng) và bảng khách (đứng thấp hơn phía trước)
    const cx = c => X0 + c * CW, ry = r => YT - .46 - r * .42;
    const panel = k.build([[G.box(4.9, 2.85, .12, .05), C.white, TX + .35, 1.68, BZ - .1], [G.box(4.98, .1, .5, .03), C.steel, TX + .35, .2, BZ - .1]]);
    const heads = ['mã', 'khách', 'món', 'size'].map((t, c) => { const s = k.sign(t, .84, .32, { bg: C.blue, fg: '#fff' }); s.position.set(cx(c), YT + .06, BZ + .02); return s; });
    const cells = k.many(G.box(.84, .33, .1, .03), ROW * 4), HUE = [C.orange, C.mint, C.orange, C.purple, C.mint];
    const cell = (r, c, s = 1) => cells.set(r * 4 + c, cx(c), ry(r), BZ + .02, s);
    for (let r = 0; r < ROW; r++) for (let c = 0; c < 4; c++) { cell(r, c, c < 3 ? 1 : 0); cells.color(r * 4 + c, c === 1 ? HUE[r] : c === 3 ? C.yellow : '#bcd6ee'); }
    const small = k.build([[G.box(1.5, 1.35, .12, .05), C.white, TX + 2.55, .92, .95], [G.box(1.56, .1, .45, .03), C.steel, TX + 2.55, .2, .95], [G.box(1.34, .26, .08, .03), C.blue, TX + 2.55, 1.42, 1], ...[C.orange, C.mint, C.purple].map((c, i) => [G.box(1.3, .24, .09, .03), c, TX + 2.55, 1.12 - i * .3, 1])]);
    const wires = [0, 1, 3].map((r, i) => { const m = k.pipe(k.path([[cx(1), ry(r), BZ + .1], [TX + 1.2, 1.9 - i * .3, 0], [TX + 1.95, 1.12 - i * .3, 1.02]], { tension: .5 }), { color: HUE[r], r: .035 }); m.visible = false; return m; });
    // Thùng tài liệu
    const CR = [[1.75, -1.55], [3.3, -1.55], [4.85, -1.55], [1.95, .85], [3.5, .85], [5.05, .85]], DOC = ['mã, trà đào', 'mã, matcha, đá', 'mã, trà đào', 'mã, topping', 'mã, ghi chú', 'mã, size L'], CC = [C.orange, C.mint, C.orange, C.purple, C.mint, C.yellow];
    const crates = CR.map(([x, z], i) => {
      const g = k.build([[G.box(1.05, .08, .85, .02), C.woodDark, 0, .04, 0], [G.box(1.05, .62, .08, .02), C.wood, 0, .35, .39], [G.box(1.05, .62, .08, .02), C.wood, 0, .35, -.39], [G.box(.08, .62, .85, .02), C.wood, .49, .35, 0], [G.box(.08, .62, .85, .02), C.wood, -.49, .35, 0], [G.box(.4, .1, .03, .01), '#fff6df', 0, .4, .44]]);
      const papers = k.build([-.2, -.04, .12, .24].map((z2, j) => [G.box(.74 - j * .06, .8 + ((i + j) % 3) * .1, .025, .008), j === 3 ? CC[i] : ['#ffffff', '#fff6df', '#f1eee4'][(i + j) % 3], (j - 1.5) * .05, .5, z2, { rz: ((i * 3 + j * 5) % 5 - 2) * .05 }]));
      g.add(papers); g.papers = papers; const s = k.sign('{ ' + DOC[i] + ' }', 1.3, .27, { bg: C.navy, fg: '#fff' }); g.add(s); s.position.set(0, .18, .47); g.position.set(x, .14, z); return g;
    });
    const sqlL = k.explain(panel, 'SQL', 'mọi dòng cùng số cột, nối bảng khác bằng khóa.', { x: TX + .35, y: 3.4, z: BZ }), noL = k.explain(crates[1], 'NoSQL', 'mỗi tài liệu tự mang đủ thứ nó cần, không ai giống ai.', { y: 1.7 });
    k.explain(small, 'Khách', 'bảng riêng. Đơn hàng chỉ giữ mã khách, không chép lại tên.', { x: TX + 2.55, y: 1.85, z: 1 });
    const extra = crates.slice(0, 3).map((_, i) => { const g = k.build([[G.box(1.05, .7, .85, .05), C.wood, 0, .35, 0], [G.box(.2, .72, .87, .02), '#fff6df', 0, .35, 0]]); g.position.set(CR[i][0], .85, CR[i][1]); g.visible = false; return g; });
    const scan = k.mesh(G.box(3, .4, .14, .04), '#fff', { emissive: C.yellow, glow: 1.4, opacity: .4 }); scan.visible = false;

    const reset = () => {
      for (let r = 0; r < ROW; r++) cell(r, 3, 0); heads[3].visible = scan.visible = false; wires.forEach(w => { w.visible = false; }); crates[5].visible = false; extra.forEach(g => { g.visible = false; });
      crates.forEach((g, i) => { g.position.set(CR[i][0], .14, CR[i][1]); g.papers.position.y = 0; }); panel.scale.setScalar(1); k.state(panel, null); k.stat('sql', '–'); k.stat('no', '–'); sqlL.cls(''); noL.cls('');
    };
    const field = () => k.run(async () => {
      reset(); k.note('Sếp muốn đơn mới có thêm “size”.'); await k.wait(700);
      k.note('SQL: thêm một cột cho cả bảng. NoSQL: chỉ tờ mới có size.');
      const g = crates[5]; g.visible = true; g.position.y = 2.6; const drop = k.move(g, { y: .14 }, 650, k.ease.bounce).then(() => { k.puff(g, { n: 12 }); k.stat('no', '1 tài liệu', 'good'); });
      heads[3].visible = true; heads[3].scale.setScalar(.01); await k.move(heads[3], { s: 1 }, 350, k.ease.back);
      for (let r = 0; r < ROW; r++) { await k.tween(260, t => cell(r, 3, Math.max(.01, t)), k.ease.back); k.stat('sql', 'sửa cả bảng', 'bad'); }
      await drop; k.note('SQL phải ALTER TABLE, cả bảng cùng có cột mới, dòng cũ để trống. NoSQL chỉ tài liệu mới có size.');
    });
    const report = () => k.run(async () => {
      reset(); k.note('Mỗi khách đã mua bao nhiêu?'); await k.wait(700); let n = 0;
      const no = (async () => { for (let i = 0; i < 5; i++) { await k.move(crates[i].papers, { y: .5 }, 260, k.ease.back); k.stat('no', `mở ${i + 1} thùng`, 'bad'); await k.move(crates[i].papers, { y: 0 }, 200); } })();
      for (const w of wires) { w.visible = true; k.stat('sql', '1 câu JOIN', 'good'); await k.wait(280); }
      scan.visible = true; await k.tween(900, t => { n = Math.min(ROW - 1, Math.floor(t * ROW)); scan.position.set(TX - .35 - .23, ry(n), BZ + .06); }, k.ease.lin); scan.visible = false; await no;
      k.note('SQL nối hai bảng trong một câu. NoSQL cũng gom được, nhưng phải mở mọi thùng rồi gộp lại.');
    });
    const grow = () => k.run(async () => {
      reset(); k.note('Dữ liệu và lượt ghi tăng 10 lần…'); await k.wait(600);
      const no = Promise.all(extra.map(async (g, i) => { await k.wait(i * 260); g.visible = true; g.position.y = 3; await k.move(g, { y: .86 }, 520, k.ease.bounce); k.puff([CR[i][0], 1, CR[i][1]], { n: 8 }); })).then(() => k.stat('no', 'thêm máy', 'good'));
      await k.move(panel, { s: 1.07 }, 900); k.state(panel, 'hot'); sqlL.cls('hot'); k.stat('sql', 'máy to hơn', 'bad'); await k.shake(panel, 700, .05); await no;
      k.note('NoSQL xếp thêm thùng là xong. SQL thường lên máy to hơn, chia nhỏ khó hơn.');
    });
    k.run(async () => reset());

    return {
      fit: { center: [.1, 1.6, -.2], box: [12, 3.7, 4.6], az: .16, pol: 1.12, tall: { box: [11.9, 3.6, 3.6], az: .06, pol: 1.08 } },
      stats: [['sql', 'SQL'], ['no', 'NoSQL']],
      controls: [{ type: 'btn', id: 'field', label: 'Thêm cột size', main: true }, { type: 'btn', id: 'report', label: 'Báo cáo tổng' }, { type: 'btn', id: 'grow', label: 'Tải gấp 10' }],
      hello: 'Cùng một việc, hai cách cất dữ liệu. Bấm từng nút và so hai bên.',
      on(id) { if (id === 'field') field(); if (id === 'report') report(); if (id === 'grow') grow(); },
    };
  },
};
