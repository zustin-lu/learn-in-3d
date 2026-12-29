export default {
  real: 'Khuôn đục lỗ ở cửa kho',
  map: [['Tấm khuôn đục đúng ba lỗ', 'Schema: có ô nào, kiểu gì'], ['Phiếu khớp khuôn mới đi tiếp', 'Dữ liệu hợp lệ mới tới phần xử lý'], ['Ô lạ thò ra ngoài khuôn', 'Mass assignment: chặn trường lạ'], ['Trả phiếu, chỉ đúng ô sai', '422 kèm danh sách lỗi từng ô']],
  plain: 'Trước cửa kho có tấm khuôn đục ba lỗ. Bé đặt phiếu vào sau khuôn. Lỗ nào trống, lỗ nào ghi bậy, hay có ô lạ thò ra ngoài là cô trả lại ngay, chỉ đúng chỗ sai. Khớp hết mới được vào sổ.',
  kid: ['App của bé nhắc điền đủ ô rồi, sao tới cửa còn soát nữa ạ?',
    ['Vì ai cũng tự viết phiếu khác được, đâu cần dùng app. Nên cửa phải tự soát.', '“À, app nhắc cho tiện thôi!”'],
    ['Vì request gọi thẳng endpoint được, nên phía server phải validate theo schema.', '“En-poi gì ạ?” Đúng, nhưng toàn chữ khó. Chỉ cần nói ai cũng tự viết phiếu được.'],
    ['Vì app hay quên lời dặn lắm. Cửa soát thêm một lần nữa cho chắc vậy thôi.', '“Vậy app nhớ giỏi thì bỏ cửa soát ạ?” Không. App giỏi mấy thì người lạ vẫn viết phiếu riêng, không đi qua app.']],
  gaps: [
    ['Có ô lạ thì kệ nó, cứ cho qua được không ạ?', 'Có ngày ô lạ đó ghi “tôi là quản lý” và sổ chép theo. Chỉ nhận đúng những ô mình đã đục lỗ.', 'Chọn “Cho qua hết”, “Thừa ô lạ”, bấm “Gửi phiếu”.'],
    ['Phiếu sai ba chỗ thì báo chỗ đầu tiên thôi ạ?', 'Báo hết một lượt. Báo từng chỗ thì khách phải đi tới đi lui ba lần.'],
    ['Khớp khuôn rồi là chắc chắn đúng ạ?', 'Chưa. Khuôn chỉ biết ô đủ và đúng kiểu. Ngăn còn trống không, có phải của bạn không thì bên trong phải hỏi tiếp.', 'Chọn “Có khuôn”, “Đủ ô”, bấm “Gửi phiếu”.'],
  ],
  when: ['Mọi phiếu từ ngoài vào, kể cả từ app của chính mình', 'Tin của đối tác, webhook và hàng đợi', 'Ngay ở cửa, trước khi chạm tới kho và tiền'],
  cost: ['Khuôn phải sửa cùng lúc với tài liệu và app', 'Khuôn chặt quá thì thêm một ô mới cũng gãy bên gọi', 'Không thay được luật nghiệp vụ và việc kiểm quyền'],
  numbers: [['Đọc được mà ô sai', '422'], ['Không đọc nổi phiếu', '400'], ['Phiếu quá to', '413']],
  say: 'Dữ liệu từ ngoài vào thì không tin được, nên tôi soát ngay ở cửa bằng một schema: đủ ô, đúng kiểu, có giới hạn độ dài. Chỉ chép những trường nằm trong danh sách cho phép, nên không ai tự phong vai được. Lỗi trả hết một lần, chỉ rõ từng ô. Luật nghiệp vụ và quyền vẫn kiểm riêng bên trong. Đổi lại, thêm ô là phải sửa khuôn.',
  deep: [
    ['Gặp trường lạ thì từ chối hay lặng lẽ bỏ qua?', 'Cả hai đều chặn được mass assignment, miễn đừng chép nguyên thân phiếu vào bản ghi. Từ chối thì bên gọi thấy ngay mình gõ nhầm tên ô, hợp với lệnh ghi. Bỏ qua thì dễ thêm ô mới hơn khi app mới gọi vào máy chủ cũ. Chọn một cách rồi ghi vào tài liệu.'],
    ['Soát ở cửa rồi thì bỏ ràng buộc trong kho được không?', 'Không. Hai phiếu hợp lệ tới cùng lúc vẫn giành nhau một ngăn, cần ràng buộc duy nhất, hoặc khóa dòng trong transaction, mới chặn được. Chỉ bọc trong transaction mà không khóa thì vẫn lọt. Dữ liệu còn vào kho bằng đường khác, như việc chạy nền và lần chuyển dữ liệu.'],
    ['Soát ở cửa có chống được SQL injection và XSS không?', 'Chỉ bớt được phần nào. Tên người thật có thể có dấu nháy, nên chặn theo ký tự vừa sót vừa oan. Thuốc đúng là câu lệnh tham số hóa lúc hỏi kho, và mã hóa theo ngữ cảnh lúc hiện ra.'],
  ],
  quiz: [
    { q: 'App đã chặn ô trống trước khi gửi. Máy chủ có cần soát lại không?', a: ['Không, soát hai lần chỉ tốn thời gian', 'Có, vì ai cũng gọi thẳng API được', 'Chỉ cần với khách còn dùng app cũ'], ok: 1, why: 'App nằm trong tay khách nên sửa được, và gọi API đâu cần app. Soát ở app để khách đỡ chờ, soát ở máy chủ mới là chốt thật. Vì vậy app mới hay cũ đều phải soát.' },
    { q: 'Phiếu đổi tên gửi kèm thêm ô vai trò: quản lý. Chặn cách nào chắc nhất?', a: ['Chỉ chép những ô được phép sửa vào sổ', 'Chép cả phiếu vào sổ rồi xóa ô vai trò', 'Giấu ô vai trò khỏi màn hình đổi tên'], ok: 0, why: 'Danh sách cho phép chặn luôn cả những ô bạn chưa nghĩ tới. Xóa từng ô xấu thì mai thêm cột mới là quên. Giấu trên màn hình không cản được người gọi thẳng API.' },
    { q: 'Phiếu sai cả số điện thoại lẫn số giờ. Trả lời thế nào cho phải?', a: ['422, chỉ báo ô sai đầu tiên gặp được', '500, kèm lời mời lát nữa thử lại', '422, kèm danh sách cả hai ô bị sai'], ok: 2, why: 'Báo hết một lần thì khách sửa một lần. Báo từng ô bắt khách đi thêm một vòng. 500 đổ lỗi cho máy, app sẽ thử lại y nguyên và vẫn sai.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X0 = -3.18, KX = 3.75, RY = [1.72, 1.12, .52], EY = 2.36;
    k.platform(11.6, 4.4, '#e3dcc8', Y);
    k.build([[G.box(6.6, .26, .8, .08), C.dark, -1.35, .27, 0], [G.box(6.4, .04, .5, .01), C.steel, -1.35, .4, 0], [G.box(6.64, .07, .07, .02), C.yellow, -1.35, .38, .4]]);
    const me = k.person(C.pink, { hair: '#4b2f2a' }); me.position.set(-5, Y, 1.05); me.rotation.y = .8; me.scale.setScalar(1.3);
    // Tờ phiếu: ba ô, thêm một ô lạ thò lên trên
    const card = k.group(k.build([[G.box(2.56, 1.92, .08, .06), C.paper, 0, 1.12, 0]])), extra = k.build([[G.box(2.56, .66, .08, .06), C.paper, 0, EY, 0]]); card.add(extra);
    const cell = (y, p) => { const s = k.sign('', 2.3, .5, { bg: '#fffaf0' }); p.add(s); s.position.set(0, y, .05); return s; };
    const rows = RY.map(y => cell(y, card)), odd = cell(EY, extra), stamp = k.sign('422', .95, .5, { bg: C.red, fg: C.white }); card.add(stamp); stamp.position.set(-1.42, 1.12, .64); stamp.rotation.z = .16;
    // Tấm khuôn đục ba lỗ, đứng ngay trước đường phiếu đi
    const bars = [2.1, 1.42, .82, .17].map((y, i) => [G.box(3.2, i % 3 ? .1 : .16, .1, .03), C.blue, 0, y, .17]), plate = k.build([...bars, [G.box(.36, 2.1, .1, .03), C.blue, -1.42, 1.13, .17], [G.box(.36, 2.1, .1, .03), C.blue, 1.42, 1.13, .17]]);
    plate.position.set(0, Y + .28, 0);
    k.build([-1.7, 1.7].flatMap(x => [[G.box(.28, 2.75, .28, .05), C.navy, x, Y + 1.37, .42], [G.sph(.17), C.yellow, x, Y + 2.86, .42]]));
    const lamp = k.many(G.sph(.12, 12), 3, { glow: true }), lit = (i, c) => lamp.set(i, 1.42, Y + .28 + RY[i], .27, mode === 'on' ? 1 : 0).color(i, c);
    // Kho: dãy tủ tám ngăn, trên nóc là cuốn sổ thuê
    const kho = k.build([[G.box(3.3, 1.36, .9, .06), C.white, 0, .68, 0], [G.box(3.1, 1.2, .04, .02), '#2b3a35', 0, .68, .45], [G.box(3.3, 2.06, .12, .05), C.wood, 0, 2.42, -.1], [G.box(3.1, 1.86, .04, .02), C.paper, 0, 2.42, -.03]]); kho.position.set(KX, Y, -.5);
    const doors = k.many([[G.box(.7, .54, .05, .02), C.sky, .35, 0, 0], [G.box(.05, .16, .06, .01), C.navy, .6, 0, .03]], 8), swing = a => { for (let i = 0; i < 8; i++) doors.set(i, KX - 1.5 + (i % 4) * .76, Y + .98 - (i >> 2) * .6, 0, 1, a); };
    const title = k.sign('Sổ thuê', 2.9, .42, { bg: C.navy, fg: C.white }), lines = [0, 1, 2].map(() => k.sign('', 2.9, .42)); kho.add(title, ...lines); title.position.set(0, 3.1, 0); lines.forEach((s, i) => s.position.set(0, 2.62 - i * .47, 0));

    const KIND = {
      ok: { row: ['SĐT: 0901…', 'Cỡ: nhỏ', 'Giờ: 2'], out: '0901…, nhỏ, 2 giờ', note: 'Phiếu đủ ba ô, đúng kiểu.' },
      miss: { row: ['SĐT: ……', 'Cỡ: nhỏ', 'Giờ: 2'], bad: 0, red: 'SĐT: trống', out: '(trống), nhỏ, 2 giờ', note: 'Phiếu bỏ trống số điện thoại.', hot: 'Gửi mã mở tủ cho ai?', end: 'Sổ có một dòng không biết của ai. Tới lúc gửi mã mới lộ ra.', back: 'Trả lại ngay ở cửa: ô “SĐT” còn trống.' },
      type: { row: ['SĐT: 0901…', 'Cỡ: nhỏ', 'Giờ: mai'], bad: 2, red: 'Giờ: “mai”?', out: '0901…, nhỏ, “mai” giờ', note: 'Ô số giờ lại ghi chữ “mai”.', hot: '5.000đ × “mai” = ?', end: 'Tính tiền gặp chữ “mai” là đứng. Cả sổ doanh thu cũng hỏng theo.', back: 'Trả lại ngay ở cửa: ô “Giờ” phải là một con số.' },
      odd: { row: ['SĐT: 0901…', 'Cỡ: nhỏ', 'Giờ: 2'], bad: 3, red: 'Vai: quản lý', out: '0901…, QUẢN LÝ', note: 'Ai đó tự viết thêm ô “Vai: quản lý”.', hot: 'Mở được mọi ngăn!', end: 'Sổ chép cả ô lạ. Người này tự phong quản lý và mở được mọi tủ.', back: 'Trả lại ngay ở cửa: khuôn không có lỗ cho ô “Vai”.' },
    };
    let mode = 'off', kind = 'miss', list = [], n = { in: 0, bad: 0, back: 0 };
    const cl = k.explain(card, 'Tờ phiếu', 'ai cũng tự viết được, nên ghi gì vào cũng có thể.', { y: 2.95 });
    const pl = k.explain(plate, 'Tấm khuôn', () => mode === 'off' ? 'chưa dùng, phiếu nào cũng đi thẳng vào kho.' : 'chỉ có ba lỗ. Ô nào trống, sai kiểu hay thừa là lòi ra.', { y: 2.75 });
    k.explain(kho, 'Kho và sổ thuê', 'ghi sao tin vậy. Dòng hỏng lọt vào là hỏng cả chuyện sau.', { y: 3.75 });
    const hot = k.label([KX, Y + 1.42, .3], '', { tone: 'hot' }).show(false);
    k.tap(me, () => k.note('Khách: thường dùng app, nhưng cũng có thể tự viết phiếu gửi thẳng.'));

    const stats = () => { k.stat('in', n.in); k.stat('bad', n.bad, n.bad ? 'bad' : ''); k.stat('back', n.back, n.back ? 'good' : ''); };
    const write = () => lines.forEach((s, i) => { const e = list[i]; s.set(e ? e[0] : i || list.length ? '' : 'chưa có dòng nào', e?.[1] ? C.red : 'none', e ? e[1] ? C.white : C.navy : '#8d9c95'); });
    const ready = () => {
      const f = KIND[kind]; card.visible = true; cl.show(true); card.position.set(X0, Y + .28, 0); card.scale.setScalar(1); card.rotation.z = 0; rows.forEach((s, i) => s.set(f.row[i])); extra.visible = kind === 'odd'; odd.set('Vai: quản lý'); stamp.visible = false;
      for (let i = 0; i < 3; i++) lit(i, '#dfe5dc'); hot.show(false); swing(0); k.state(kho, null); kho.position.x = KX; write(); stats();
    };
    const store = async f => {
      await k.hop(card, { x: KX, y: 1.9, z: .5 }, .8, 620); card.visible = false; cl.show(false);
      list = [[f.out, f.bad != null], ...list].slice(0, 3); n.in++; if (f.bad != null) n.bad++; write(); stats(); k.puff([KX, 2.6, 0], { color: f.bad != null ? C.red : C.mint, n: 12 });
    };
    const next = () => { card.position.set(X0, Y + .28, 0); card.visible = true; cl.show(true); return k.pop(card); }; // tờ kế tiếp, bấm gửi được ngay
    const send = () => k.run(async () => {
      const f = KIND[kind]; ready(); k.move(me, { rz: -.08 }, 200).then(() => k.move(me, { rz: 0 }, 300));
      if (mode === 'off') {
        k.note('Phiếu đi thẳng vào kho, không ai nhìn.'); await k.move(card, { x: 1.7 }, 1300); await store(f);
        if (f.bad == null) { k.note('May là phiếu này đúng. Thử một tờ hỏng xem sao.'); return next(); }
        k.note('Dòng hỏng đã nằm trong sổ.', 'bad'); await k.wait(900); hot.text(f.hot).show(true);
        if (kind === 'odd') await k.tween(700, t => swing(-1.9 * t)); else { k.state(kho, 'hot'); await k.shake(kho, 600, .05); k.state(kho, null); }
        k.note(f.end, 'bad'); return next();
      }
      k.note('Phiếu trượt vào sau tấm khuôn, soát từng ô.'); await k.move(card, { x: 0 }, 1000); await k.wait(150);
      for (let i = 0; i < 3; i++) { const no = i === f.bad; lit(i, no ? C.red : C.mint); if (no) { rows[i].set(f.red, C.red, C.white); await k.shake(rows[i], 380, .06); } else await k.wait(260); }
      if (f.bad === 3) { odd.set(f.red, C.red, C.white); await k.shake(extra, 480, .07); }
      if (f.bad == null) { k.note('Khớp cả ba lỗ, cho qua.', 'good'); await k.wait(400); await k.move(card, { x: 1.9 }, 600); await store(f); rows.forEach((s, i) => s.set(f.row[i])); k.note('Sổ chỉ nhận dòng sạch.', 'good'); return next(); }
      k.note(f.back, 'good'); stamp.visible = true; k.pop(stamp); await k.wait(1100); n.back++; stats();
      await k.move(card, { x: X0 }, 900); await k.hop(me, { y: Y }, .22, 320); k.note('Khách biết đúng ô cần sửa. Kho không hề hấn gì.', 'good');
    });
    const setMode = m => { mode = m; list = []; n = { in: 0, bad: 0, back: 0 }; k.state(plate, m === 'on' ? null : 'ghost'); pl.text(m === 'on' ? 'Tấm khuôn' : 'Cửa bỏ trống'); k.run(async () => ready()); };
    setMode('off');

    return {
      fit: { center: [.1, 1.95, 0], box: [11.2, 4, 3], az: .06, pol: 1.24, tall: { box: [11.3, 3.9, 2.2], az: .03, pol: 1.24 } },
      stats: [['in', 'Vào sổ'], ['bad', 'Dòng hỏng'], ['back', 'Trả ở cửa']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Cho qua hết'], ['on', 'Có khuôn']], value: 'off' },
        { type: 'btn', id: 'go', label: 'Gửi phiếu', main: true },
        { type: 'seg', id: 'kind', label: 'Tờ phiếu', options: [['miss', 'Thiếu ô'], ['type', 'Sai kiểu'], ['odd', 'Thừa ô lạ'], ['ok', 'Đủ ô']], value: 'miss' },
      ],
      hello: 'Phiếu bỏ trống số điện thoại. Bấm “Gửi phiếu” xem sổ ra sao.',
      on(id, v) {
        if (id === 'go') return send();
        if (id === 'mode') { setMode(v); k.note(v === 'on' ? 'Cửa kho có tấm khuôn ba lỗ. Gửi lại tờ phiếu hỏng xem.' : 'Không ai soát. Phiếu nào cũng vào thẳng sổ.'); return; }
        kind = v; k.run(async () => ready()); k.note(KIND[v].note);
      },
      tick(dt, t) { me.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
