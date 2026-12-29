export default {
  real: 'Bàn vẽ của Tủ Nhỏ',
  map: [['Vẽ khách, quầy, kho và từng mũi tên', 'Sơ đồ luồng dữ liệu (DFD)'], ['Vạch chỗ người lạ bước vào nhà mình', 'Ranh giới tin cậy (trust boundary)'], ['Sáu lá cờ hỏi “hỏng kiểu gì được?”', 'STRIDE'], ['Cờ nào cao hơn thì sửa trước', 'Rủi ro = dễ xảy ra × thiệt hại']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Trước khi mở tiệm, mình vẽ cái tiệm ra giấy. Rồi đi từng chỗ và hỏi: kẻ trộm làm gì được ở đây? Chỗ nào dễ bị mà mất nhiều thì khóa trước, vì mình chỉ có ít tiền.',
  kid: ['Sao không khóa hết mọi chỗ luôn ạ?',
    ['Vì tiền và ngày công có hạn, nên khóa chỗ hay bị trộm và mất nhiều trước.', '“Vậy tủ tiền trước, chậu cây sau!”'],
    ['Vì phải ưu tiên theo STRIDE, lấy likelihood nhân impact của từng rủi ro.', '“Sờ-trai là gì ạ?” Đúng, nhưng Na chưa hiểu. Nói về tiền có hạn và chỗ hay mất đồ thôi.'],
    ['Vì chỉ cần khóa chỗ nghe đáng sợ nhất, mấy chỗ khác trộm không để ý đâu.', '“Nhưng hôm trước trộm chui cửa sổ nhỏ mà?” Đúng vậy. Nghe ghê chưa chắc hay bị. Phải xem cả hai: có dễ bị không, và mất bao nhiêu.']],
  gaps: [
    ['Làm sao nghĩ ra hết các kiểu hỏng ạ?', 'Không ai nghĩ hết được. Nên cầm sẵn sáu câu hỏi, đi từng mũi tên mà hỏi, để khỏi quên kiểu nào.', 'Chọn “Vẽ ra, đặt cờ”, bấm “Đặt cờ tiếp”.'],
    ['Ai biết chỗ nào dễ bị hơn ạ?', 'Cả nhóm cùng đoán. Chỗ nào người lạ chạm tay vào được thì dễ hơn. Đoán hơi lệch vẫn hơn là không đoán.', 'Đặt đủ sáu cờ rồi nhìn xem cờ nào cao nhất, khối cam là số ngày phải bỏ ra.'],
    ['Vẽ một lần là xong hả?', 'Không. Mở thêm cửa hay thêm người giao đồ thì vẽ thêm phần đó, rồi hỏi lại sáu câu.'],
  ],
  when: ['Trước khi viết mã cho phần đụng tới tiền, quyền hoặc dữ liệu khách', 'Có mũi tên mới đi qua ranh giới: đối tác, webhook, tải tệp lên', 'Khách lớn kiểm tra an ninh và hỏi mình đã nghĩ tới rủi ro nào'],
  cost: ['Tốn một hai giờ của cả nhóm cho mỗi phần lớn', 'Điểm dễ xảy ra và thiệt hại đều là đoán, dễ sa vào cãi nhau vì con số', 'Hệ thống đổi mà không vẽ lại thì tờ giấy thành lời trấn an sai'],
  numbers: [['Câu hỏi khung', '4 câu'], ['Kiểu hỏng trong STRIDE', '6 kiểu'], ['Một buổi cho một tính năng (ước lượng)', '1 tới 2 giờ']],
  say: 'Tôi làm threat model lúc thiết kế: vẽ luồng dữ liệu, vạch ranh giới tin cậy, đi từng mũi tên hỏi theo STRIDE, rồi xếp hạng theo khả năng xảy ra nhân thiệt hại, cân với công sửa. Mỗi rủi ro có người lo, cách xử lý và bài kiểm. Đổi lại tốn giờ của cả nhóm và phải vẽ lại khi hệ thống đổi.',
  deep: [
    ['Điểm rủi ro toàn là đoán, vậy xếp hạng có ích gì?', 'Để so các rủi ro với nhau, không phải để đo tiền thật. Dùng 3 mức là đủ, và ghi lý do cạnh điểm. Chỗ dễ sai: việc hiếm mà mất sạch, như lộ cả kho, nhân ra điểm thấp nhưng vẫn phải bàn riêng.'],
    ['Tìm ra rủi ro rồi thì có những cách xử lý nào?', 'Bốn cách: làm cho khó xảy ra hoặc bớt đau, bỏ luôn tính năng gây ra nó, chuyển cho bên khác lo (cổng thanh toán, bảo hiểm), hoặc chấp nhận. Chấp nhận thì phải có người đủ quyền ký và ngày xem lại, không phải lặng lẽ bỏ qua.'],
    ['STRIDE hay bỏ sót chuyện gì?', 'Trò lạm dụng đúng luật, như giữ chỗ hết tủ rồi hủy, và chuyện riêng tư (có khung LINDDUN). STRIDE là danh sách nhắc, không chứng minh là đã đủ. Câu “làm đủ tốt chưa” phải trả lời bằng bài kiểm tự động và sự cố thật.'],
  ],
  quiz: [
    { q: 'Còn 3 ngày trước khi mở bán. Rủi ro A: dễ 3, hại 3, sửa 2 ngày. B: dễ 2, hại 2, sửa 1 ngày. C: dễ 1, hại 3, sửa 3 ngày, vừa lên báo. Làm gì?', a: ['Sửa C, vì ai cũng đang nói tới nó', 'Sửa A rồi B, vừa khít 3 ngày', 'Sửa B, rồi họp tiếp về A và C'], ok: 1, why: 'A được 9 điểm, B được 4, vừa đúng 3 ngày và bớt được 13. C chỉ có 3 điểm mà ăn hết thời gian, lên báo không làm nó dễ xảy ra hơn với mình. Chỉ sửa B là để ngỏ chỗ nguy nhất.' },
    { q: 'Khách thề không hề bấm mở tủ 12. Hãng tìm mãi không có gì để đối chiếu. Lỗ hổng cần vá là gì?', a: ['Chối bỏ: thiếu sổ ghi đáng tin', 'Giả danh: có kẻ dùng máy của khách', 'Lộ tin: số tủ đã bị người ngoài thấy'], ok: 0, why: 'Có thể có người giả danh hoặc số tủ bị lộ, nhưng chưa có bằng chứng thì chỉ là đoán. Vá trước chỗ không đối chiếu được: ghi ai, làm gì, lúc nào, và không sửa được sổ.' },
    { q: 'Nhóm sắp thêm nút “tải ảnh gói đồ lên”. Threat model làm từ năm ngoái. Nên làm gì?', a: ['Giữ nguyên, vì quầy và kho có đổi gì đâu', 'Chờ có người thử xâm nhập rồi vẽ lại hết', 'Vẽ thêm mũi tên đó rồi hỏi lại sáu câu'], ok: 2, why: 'Tệp của khách là một mũi tên mới đi qua ranh giới, nên có kiểu hỏng mới dù quầy và kho như cũ. Chờ thử xâm nhập thì mã đã viết xong, sửa đắt hơn. Chỉ cần vẽ thêm phần mới, không phải làm lại từ đầu.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .92, DAYS = 5, LONG = 1.9;
    // [chữ, tên, dễ, hại, ngày sửa, chỗ cắm, mũi tên, câu hỏi, cách sửa]
    const R = [
      ['S', 'Giả danh', 3, 2, 2, [-3.95, -1.85], 0, 'kẻ khác khai số điện thoại của An thì sao?', 'gửi mã về máy An để xác nhận'],
      ['T', 'Sửa trộm', 2, 2, 1, [-2.2, -.8], 0, 'đổi giá trên phiếu từ 50k thành 5k thì sao?', 'quầy tự tính giá, không tin giá trên phiếu'],
      ['R', 'Chối bỏ', 1, 1, 1, [2.85, -1.25], 1, 'An nói “tôi không mở tủ” thì lấy gì đối chiếu?', 'ghi sổ ai mở tủ nào, lúc nào'],
      ['I', 'Lộ tin', 2, 3, 1, [-3, 1.3], 3, 'trả lời kèm luôn số của khách khác thì sao?', 'chỉ trả đúng những ô app cần'],
      ['D', 'Làm nghẽn', 1, 2, 5, [.95, -1.95], 0, 'một đám đông máy cùng gửi triệu phiếu thì sao?', 'dựng tường chống nghẽn'],
      ['E', 'Leo quyền', 3, 3, 2, [1.7, 1.4], 2, 'khách thường gọi được lệnh “mở mọi tủ” thì sao?', 'quầy hỏi vai trước khi ra lệnh'],
    ], N = R.length, TOTAL = R.reduce((s, r) => s + r[2] * r[3], 0), HUE = [C.orange, C.yellow, C.sky, C.pink, C.purple, C.mint];
    // Cách chọn đỡ mất nhất trong 5 ngày: thử hết 64 tổ hợp
    let best = TOTAL; for (let m = 0; m < 1 << N; m++) { let d = 0, s = 0; R.forEach((r, i) => { if (m >> i & 1) d += r[4]; else s += r[2] * r[3]; }); if (d <= DAYS && s < best) best = s; }
    // Bàn vẽ và tờ bản vẽ
    const table = [[G.box(11.2, .22, 6, .06), C.wood, 0, .78, 0], [G.box(10.7, .7, 5.5, .05), C.woodDark, 0, .35, 0], [G.box(10.2, .03, 4.35, .01), '#4f7596', 0, .9, -.4]];
    for (let i = -4; i <= 4; i++) table.push([G.box(.018, .01, 4.35, .004), '#7698b5', i * 1.1, .917, -.4]); for (let i = -1; i <= 2; i++) table.push([G.box(10.2, .01, .018, .004), '#7698b5', 0, .917, i * 1.1 - .9]);
    for (const x of [-3.2, 0, 3.2]) table.push([G.box(2.8, .4, .06, .03), C.wood, x, .4, 2.76], [G.box(.6, .07, .08, .03), C.dark, x, .4, 2.81]);
    table.push([G.box(8.6, .1, .5, .03), C.woodDark, 0, .92, 2.28], [G.cyl(.05, .05, 1.3, 8), C.yellow, 4.75, .95, .6, { rx: Math.PI / 2, rz: .5 }], [G.cone(.05, .16, 8), C.white, 4.4, .95, 1.24, { rx: Math.PI / 2, rz: .5 }]);
    k.build(table);
    // Mô hình nhỏ: khách, quầy, kho, tủ
    const an = k.person(C.pink), ph = k.phone('#dff0f5'); an.scale.setScalar(.95); an.position.set(-4.55, Y, -.35); an.rotation.y = .7; ph.scale.setScalar(.7); ph.position.set(-4.35, Y, .5); ph.rotation.y = .35;
    const desk = k.build([[G.box(1.35, .5, .75, .06), C.white, 0, .25, 0], [G.box(1.5, .09, .9, .03), C.woodDark, 0, .54, 0], [G.box(.4, .26, .3, .04), C.dark, .35, .7, 0], [G.box(.07, 1.5, .07, .01), C.wood, -.72, .75, -.75], [G.box(.07, 1.5, .07, .01), C.wood, .72, .75, -.75], [G.box(1.7, .56, .08, .03), C.mint, 0, 1.55, -.75]]); desk.position.set(0, Y, .05);
    const plate = k.sign('Tủ Nhỏ', 1.6, .46, { bg: 'none', fg: '#ffffff' }); desk.add(plate); plate.position.set(0, 1.55, -.7);
    const clerk = k.person(C.yellow, { hat: 'cap', hatColor: C.blue }); clerk.scale.setScalar(.95); clerk.position.set(-.2, Y, -.36);
    const db = k.database({ r: .5 }); db.scale.setScalar(.72); db.position.set(4.1, Y, -1.45);
    const box = [[G.box(1.25, 1.05, .5, .05), C.steel, 0, .53, 0]]; for (let i = 0; i < 9; i++) box.push([G.box(.34, .27, .04, .02), [C.mint, C.yellow, C.sky, C.pink][i * 3 % 4], (i % 3 - 1) * .38, .22 + (i / 3 | 0) * .31, .25]);
    const locker = k.build(box); locker.position.set(4.1, Y, .95); locker.rotation.y = -.15;
    // Mũi tên vẽ tay và vạch ranh giới
    const A = [[-3.85, -.8, -1.15, -.8], [1, -.45, 3.35, -1.3], [1, .7, 3.25, 1.15], [-1.15, .95, -3.75, .95]], ink = [];
    for (const [a, b, c, d] of A) { const L = Math.hypot(c - a, d - b), ry = -Math.atan2(d - b, c - a), q = 1 - .15 / L; ink.push([G.box(L - .3, .03, .1, .01), '#ffffff', a + (c - a) * (.5 - .15 / L), Y + .02, b + (d - b) * (.5 - .15 / L), { ry }], [G.cone(.17, .36, 3), '#ffffff', a + (c - a) * q, Y + .02, b + (d - b) * q, { ry, rz: -Math.PI / 2, sx: .15 }]); }
    for (let i = 0; i < 9; i++) ink.push([G.box(.09, .03, .3, .01), C.yellow, -1.68, Y + .02, -2.35 + i * .48]);
    const map = k.build(ink), path = A.map(([a, b, c, d]) => k.path([[a, Y + .3, b], [c, Y + .3, d]], { lift: .5 }));
    // Hai người cùng nhóm đứng sau bàn, tiền của hãng, tường chống nghẽn, tờ báo
    const mate = [k.person(C.blue, { hair: '#5a3a2a' }), k.person(C.orange)]; mate.forEach((p, i) => { p.scale.setScalar(1.75); p.position.set(i ? 2.3 : -2.4, 0, -3.65); p.rotation.y = i ? -.35 : .35; });
    const coins = k.many(G.cyl(.17, .17, .075), TOTAL, { color: C.yellow }), spot = i => [-.1 + (i % 7) * .4 - 1.1, Y + .05 + (i / 7 | 0) * .085, 2.28];
    const wall = k.build(() => { const p = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) p.push([G.box(.2, .24, .48, .03), (r + c) % 2 ? C.orange : '#cf8a5c', 0, .13 + r * .26, -.75 + c * .5 + (r % 2) * .12 - .06]); return p; }); wall.position.set(-1.05, Y, 0);
    const news = k.sign('BÁO SÁNG\nWeb lớn bị\nđánh sập!', 1.75, 1.2, { bg: '#fffaf0' }); news.position.set(-3.6, 1.5, 2.1); news.rotation.set(-.75, 0, 0);
    // Sáu lá cờ: cột dài, chìm dưới mặt bàn, càng nguy càng nhô cao
    const flag = R.map((r, i) => { const g = k.build([[G.cyl(.04, .04, LONG, 8), '#ffffff', 0, LONG / 2, 0], [G.sph(.07, 8), '#ffffff', 0, LONG, 0], [G.box(.68, .46, .05, .02), HUE[i], .36, LONG - .27, 0]]), s = k.sign(r[0], .4, .4, { bg: 'none' }); g.add(s); s.position.set(.36, LONG - .27, .035); return g; });
    const ring = k.many(G.cyl(.3, .3, .05), N, { color: C.mint }), brick = k.many(G.box(.21, .2, .21, .03), R.reduce((s, r) => s + r[4], 0)), top = i => Y - LONG + .7 + R[i][2] * R[i][3] * .11;
    const lens = k.build([[G.torus(.42, .07), C.dark, 0, 0, 0], [G.cyl(.4, .4, .03), '#ffffff', 0, 0, 0, { rx: Math.PI / 2, f: 'glass' }], [G.cyl(.06, .08, .7, 10), C.red, .55, -.55, 0, { rz: .79 }]]); lens.rotation.x = -.7;

    let mode = 'gut', lost = 0, left = DAYS, set = [], fix = [];
    const fixed = i => mode === 'gut' ? i === 4 : fix[i], tr = n => n * 10 + ' triệu', full = () => set.filter(Boolean).length === N;
    const places = [k.explain(an, 'Khách', 'mọi thứ bên trái vạch vàng đều nằm trong tay người lạ.', { y: 1.1 }), k.explain(desk, 'Quầy', 'nhận phiếu, tính tiền, ra lệnh mở tủ. Mũi tên nào cũng qua đây.', { y: 1.9, z: -.7 }), k.explain(db, 'Kho', 'sổ đơn và số điện thoại khách.', { y: 1.35 }), k.explain(locker, 'Tủ', 'nhận lệnh là bật mở, không hỏi ai ra lệnh.', { y: 1.2 })];
    const gutL = [k.explain(wall, 'Tường chống nghẽn', 'tốn cả 5 ngày, vì sáng nay đọc báo thấy sợ.', { y: 1.15 }), k.explain(news, 'Báo sáng nay', 'chuyện vừa đọc thì thấy to, chưa chắc hay xảy ra với mình.', { y: .55 }).show(false)];
    k.explain([.1, .25, 2.95], 'Tiền của hãng', 'ví dụ mỗi đồng là 10 triệu. Có chuyện là rơi khỏi bàn.', { y: 0 });
    k.explain(map, 'Vạch vàng', 'ranh giới tin cậy: qua vạch này là lời người lạ bước vào nhà mình.').show(false);
    const lb = R.map((r, i) => { k.tap(flag[i], () => touch(i)); return k.label([r[5][0] + .3, 0, r[5][1]], r[1], { y: 0, onTap: () => touch(i) }).show(false); });
    const stats = (done) => { k.stat('left', left + '/' + DAYS); k.stat('lost', done || lost ? tr(lost) : 'chưa rõ', done ? (lost <= 10 ? 'good' : 'bad') : ''); k.stat('gut', tr(TOTAL - 2)); };
    // Đặt mọi thứ về đúng chỗ (bấm giữa chừng cũng không kẹt)
    const settle = () => {
      const gut = mode === 'gut'; lost = 0; left = gut ? 0 : DAYS - R.reduce((s, r, i) => s + (fix[i] ? r[4] : 0), 0);
      map.visible = !gut; wall.visible = !!fixed(4); news.visible = gut; lens.visible = !gut && !full(); gutL[0].show(gut); places.forEach(l => l.show(gut || !set.some(Boolean)));
      R.forEach((r, i) => {
        const f = flag[i], on = !!set[i]; f.visible = !gut; f.position.set(on ? r[5][0] : -4 + i * 1.12 + (i > 2 ? 2 : 0), on ? top(i) : Y - LONG + .8, on ? r[5][1] : 2.28);
        ring.set(i, r[5][0], Y + .03, r[5][1], on && fix[i] && !gut ? 1 : 0); tag(i); pay(i, on && !gut);
      });
      for (let i = 0; i < TOTAL; i++) coins.set(i, ...spot(i)); if (lens.position.y < 1) lens.position.set(-3.3, Y + .9, -.4); k.stage.shadowFrames = 2; stats();
    };
    // Mỗi khối cạnh chân cờ là một ngày công
    const pay = (i, on) => { const r = R[i], b = R.slice(0, i).reduce((s, q) => s + q[4], 0); for (let j = 0; j < r[4]; j++) brick.set(b + j, r[5][0] + .15 + (j - (r[4] - 1) / 2) * .26, Y + .12, r[5][1] + .42, on ? 1 : 0).color(b + j, fix[i] ? C.mint : C.orange); };
    const tag = (i, t, tone) => { const r = R[i]; lb[i].target[1] = mode === 'gut' ? Y + .9 : top(i) + LONG + .1; lb[i].k = ''; lb[i].text(t || (fix[i] ? `Vá: ${r[1]}` : `${r[1]} ${r[2] * r[3]}`)).cls(tone ?? (fix[i] ? 'good' : '')).show(t ? true : mode === 'map' && !!set[i]); };
    const plant = i => k.run(async () => {
      settle(); const r = R[i], f = flag[i]; set[i] = true; places.forEach(l => l.show(false));
      k.note(`${r[1]}: ${r[7]}`);
      lens.visible = true; k.move(lens, { x: r[5][0] - .75, y: Y + .75, z: r[5][1] + .5 }, 600); await k.hop(f, { x: r[5][0], y: Y - LONG + .7, z: r[5][1] }, 1.1, 750);
      k.puff([r[5][0], Y + .1, r[5][1]], { color: C.white, n: 7 }); await k.move(f, { y: top(i) }, 380, k.ease.back); tag(i); pay(i, true);
      await k.wait(2200); k.note(`Điểm ví dụ: dễ xảy ra ${r[2]} × thiệt hại ${r[3]} = ${r[2] * r[3]}. Sửa mất ${r[4]} ngày công.`);
      if (full()) { await k.wait(2200); settle(); k.note('Cờ cao là nguy hơn. Khối cam là ngày công. Bấm cờ để chọn sửa.'); }
    });
    const touch = i => {
      if (mode === 'gut') return; if (!set[i]) return plant(i);
      k.run(async () => {
        const r = R[i]; settle();
        if (!fix[i] && r[4] > left) return k.note(`${r[1]} cần ${r[4]} ngày, bạn chỉ còn ${left}. Bỏ bớt cờ khác đã.`, 'bad');
        fix[i] = !fix[i]; settle();
        if (fix[i]) { k.puff([r[5][0], Y + .2, r[5][1]], { color: C.mint, n: 10 }); k.note(`${r[1]}: ${r[8]}. Mất ${r[4]} ngày, còn ${left}.`, 'good'); } else k.note(`Thôi không sửa ${r[1].toLowerCase()}. Còn ${left} ngày.`);
      });
    };
    const year = () => k.run(async () => {
      settle(); lens.visible = false; places.forEach(l => l.show(false)); gutL[0].show(false); let n = TOTAL;
      k.note('Mở cửa một năm. Số vụ và số tiền chỉ là ví dụ.'); await k.wait(700);
      for (let i = 0; i < N; i++) {
        const r = R[i], ok = fixed(i), at = [r[5][0], Y + .5, r[5][1]];
        k.note(ok ? `${r[1]}: ${r[2]} lần, đều bị chặn.` : `${r[1]}: ${r[2]} lần, mỗi lần mất ${tr(r[3])}.`, ok ? 'good' : 'bad');
        const hits = []; for (let j = 0; j < r[2]; j++) hits.push(k.wait(j * 200).then(() => k.send(path[r[6]], { color: C.red, speed: 5.5, size: .17 })).then(() => {
          k.puff(at, { color: ok ? C.mint : C.red, n: 8 }); if (ok) return;
          for (let q = 0; q < r[3]; q++) { const c = --n, [x, y, z] = spot(c); lost++; k.tween(520, t => coins.set(c, x + t * .5, y + Math.sin(t * Math.PI) * .9 - t * .9, z + t * 1.3, 1 - t * .5)).then(() => coins.hide(c)); } stats();
        }));
        await Promise.all(hits); tag(i, ok ? `${r[1]}: chặn` : `${r[1]} −${r[2] * r[3] * 10}`, ok ? 'good' : 'hot'); await k.wait(330);
      }
      stats(true); const miss = N - set.filter(Boolean).length;
      if (mode === 'gut') k.note(`Mất ${tr(lost)}. Tường chỉ chặn một vụ, năm kiểu kia chẳng ai hỏi tới.`, 'bad');
      else if (miss) k.note(`Mất ${tr(lost)}. Còn ${miss} kiểu hỏng bạn chưa đặt cờ, nên không biết mà sửa.`, 'bad');
      else if (lost === best) k.note(`Mất ${tr(lost)} thay vì ${tr(TOTAL - 2)}. Với 5 ngày, không cách chọn nào tốt hơn.`, 'good');
      else k.note(`Mất ${tr(lost)}. Vẫn 5 ngày đó, có cách chỉ mất ${tr(best)}. Đổi cờ thử xem.`, lost > 14 ? 'bad' : '');
    });
    k.run(async () => settle());

    return {
      fit: { center: [0, .95, -.1], box: [11, 1.9, 6], az: .12, pol: .82, phone: { center: [0, .95, .35], box: [10.8, 1.5, 6.2], az: .05, pol: .55 }, tall: { box: [11, 1.7, 5.8], az: .06, pol: .54 } },
      stats: [['left', 'Ngày còn'], ['lost', 'Mất (số ví dụ)'], ['gut', 'Sửa cảm tính mất']],
      controls: [
        { type: 'seg', id: 'mode', options: [['gut', 'Sửa theo cảm tính'], ['map', 'Vẽ ra, đặt cờ']], value: 'gut' },
        { type: 'btn', id: 'year', label: 'Mở cửa một năm', main: true },
        { type: 'btn', id: 'next', label: 'Đặt cờ tiếp' },
      ],
      hello: 'Sáng đọc báo thấy sợ, dồn cả 5 ngày xây tường. Bấm “Mở cửa một năm”.',
      on(id, v) {
        if (id === 'year') return year();
        if (id === 'mode') { mode = v; k.run(async () => settle()); return k.note(v === 'map' ? 'Trải bản vẽ ra. Bấm “Đặt cờ tiếp” để đi từng mũi tên và hỏi.' : 'Không vẽ gì, sợ cái gì thì sửa cái đó.'); }
        if (mode === 'gut') return k.note('Kiểu cảm tính thì không đặt cờ. Chọn “Vẽ ra, đặt cờ” trước đã.');
        const i = R.findIndex((_, j) => !set[j]); if (i < 0) k.note('Đủ 6 cờ rồi. Bấm vào cờ trên bản vẽ để chọn sửa hoặc bỏ.'); else plant(i);
      },
      tick(dt, t) { lens.children[0].position.y = lens.children[1].position.y = Math.sin(t * 2) * .05; an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
