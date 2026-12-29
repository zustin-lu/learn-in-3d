export default {
  real: 'Quầy nhận phiếu',
  map: [['Tờ phiếu khách đưa', 'HTTP request'], ['Việc, địa chỉ, ghi chú, nội dung', 'Method, URL, headers, body'], ['Tờ trả lời, đầu tờ có con số', 'HTTP response + status code'], ['Bảng giá treo ở quầy', 'Luật và dữ liệu nằm ở server']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Bé muốn gửi đồ thì viết phiếu: nhờ việc gì, tủ nào, rồi đưa cho quầy. Quầy tự xem bảng giá của quầy, làm xong đưa lại tờ trả lời. Bé có ghi “giá 0 đồng” thì quầy cũng không nghe.',
  kid: ['Sao không để bé tự ghi giá cho nhanh ạ?',
    ['Vì phiếu ở trong tay bé, bé ghi mấy đồng cũng được. Quầy phải xem bảng của quầy.', '“À, không thì Na ghi 0 đồng liền!”'],
    ['Vì client không đáng tin, server phải validate request rồi tự tính lại giá tiền.', '“Cờ-lai-ần là ai ạ?” Đúng, nhưng Na không biết người đó. Nói về tờ phiếu trong tay bé thôi.'],
    ['Vì bé viết chữ xấu, quầy đọc nhầm số thì tính sai tiền của các bạn khác.', '“Vậy Na viết đẹp là được tự ghi giá ạ?” Không. Viết đẹp mấy thì giá vẫn phải lấy từ quầy.']],
  gaps: [
    ['Bé lén sửa giá trên phiếu thì sao?', 'Quầy mà tin tờ phiếu thì mất tiền. Quầy tự xem bảng giá của mình thì bé sửa cũng như không.', 'Chọn “Giá nằm trong app”, bấm “Sửa giá rồi gửi”.'],
    ['Chờ mãi không thấy quầy trả lời thì sao ạ?', 'Thì chưa biết gì cả: có thể phiếu chưa tới, cũng có thể làm xong rồi. Phải hỏi lại cho chắc.'],
    ['Quầy có nhớ lần trước bé hỏi gì không?', 'Không. Tờ phiếu nào cũng phải ghi đủ chuyện, kể cả bé là ai, như thể mới gặp lần đầu.'],
  ],
  when: ['App, web, đối tác nhờ máy chủ làm một việc', 'Cần câu trả lời ngay: xem tủ, thuê, mở tủ', 'Giá, quyền, số dư: luật không được để ở app'],
  cost: ['Mỗi lần gọi mất một vòng đi về, mạng chậm là chờ', 'Không thấy trả lời thì chưa biết đã làm hay chưa', 'Máy chủ không tự nhắn trước được, phải thêm webhook, SSE hay WebSocket'],
  numbers: [['Một vòng Việt Nam sang bờ tây Mỹ', '~200 ms'], ['Header tối đa, Node.js mặc định', '16 KB'], ['App chờ mặc định', 'OkHttp 10, iOS 60 giây']],
  say: 'Client gửi method, URL, header, body. Server xử lý rồi trả status kèm kết quả. HTTP không nhớ lần trước nên phiếu nào cũng phải đủ thông tin. App nằm trong tay khách nên giá và quyền tôi luôn tính lại ở server. Đổi lại, mỗi thao tác tốn một vòng mạng, và timeout không có nghĩa là chưa làm.',
  deep: [
    ['App đã kiểm form rồi, server có cần kiểm lại không?', 'Có. App kiểm để báo lỗi nhanh, server kiểm để an toàn, vì ai cũng gửi được request mà không qua app. App có ký hay làm rối mã thì vẫn chạy trên máy khách, nên không thay được chốt ở server.'],
    ['App hiện 20k, nhưng server vừa đổi giá thành 25k. Thu bao nhiêu?', 'Đừng lẳng lặng thu 25k. Cho app gửi kèm giá khách đã thấy, chỉ để so: lệch thì trả 409 kèm giá mới cho khách bấm lại. Hoặc server phát báo giá có mã và hạn dùng, app chỉ gửi lại mã đó.'],
    ['HTTP không nhớ gì (stateless) thì được lợi gì?', 'Request tới máy nào cũng xử lý được, nên thêm máy hay thay máy đều dễ. Đổi lại, danh tính phải gửi kèm mỗi lần, còn trạng thái phải nằm ở kho chung. Chỗ hay hỏng: giữ đơn dở dang trong RAM của một máy.'],
  ],
  quiz: [
    { q: 'App gửi: tủ 12, 3 ngày, giá 2k. Giá đúng là 60k. Máy chủ nên làm gì?', a: ['Tự tính giá từ bảng giá của mình', 'Dùng giá 2k vì app là bản chính hãng', 'Nhận nếu giá nằm trong khoảng cho phép'], ok: 0, why: 'Số trong phiếu do khách gửi nên sửa được, và phiếu không nhất thiết đi ra từ app chính hãng. Đặt khoảng cho phép thì khách cứ chọn mức thấp nhất.' },
    { q: 'Khách bấm thuê tủ, 10 giây không thấy trả lời. App kết luận được gì?', a: ['Máy chủ chưa nhận được phiếu', 'Máy chủ nhận rồi nhưng bị lỗi', 'Chưa biết, phải hỏi lại máy chủ'], ok: 2, why: 'Phiếu có thể rớt lúc đi, hoặc việc đã xong mà trả lời rớt lúc về. Tạo đơn mới bừa là có thể thuê hai lần, nên hỏi lại hoặc gửi lại với cùng mã phiếu.' },
    { q: 'Giờ giảm giá viết trong mã của app. Khách chỉnh đồng hồ điện thoại để được giảm. Sửa thế nào?', a: ['App hỏi giờ từ một nơi có giờ chuẩn', 'Máy chủ xem giờ của mình rồi tính giá', 'App khóa nút khi thấy đồng hồ bị lệch'], ok: 1, why: 'Luật phải nằm ở nơi khách không với tới. Hỏi giờ chuẩn hay khóa nút thì vẫn là mã chạy trên máy khách, sửa app hoặc gửi thẳng phiếu là qua.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .3, FX = -2.45, QX = 1.75, N = 10;
    // Hai bờ: trong tay khách và trong tay hãng, ở giữa là mạng
    k.platform(5.1, 4.5, '#f0d3cf', Y).position.x = -3.3; k.platform(5.7, 4.5, '#cfe3d6', Y).position.x = 2.95;
    const plate = (t, x) => { const s = k.sign(t, 2.5, .44, { bg: 'none', fg: C.navy }); s.position.set(x, Y + .012, 1.93); s.rotation.x = -Math.PI / 2; s.scale.y = 1.25; };
    plate('Trong tay khách', -3.3); plate('Trong tay hãng', 2.95);
    // Tờ phiếu khổng lồ kẹp trên giá, bốn ô
    const form = k.build([[G.box(2.95, 3.05, .12, .1), C.wood, 0, 1.86, 0], [G.box(2.72, 2.78, .03, .03), '#fbf6ea', 0, 1.8, .07], [G.box(.86, .2, .2, .06), C.steel, 0, 3.34, .06, { f: 'metal' }], [G.box(.1, 3, .1, .03), C.woodDark, -1.1, 1.5, -.3, { rx: .16 }], [G.box(.1, 3, .1, .03), C.woodDark, 1.1, 1.5, -.3, { rx: .16 }]]);
    form.position.set(FX, Y - .1, -.5); form.rotation.y = .1;
    const TINT = ['#f3d995', '#c6deea', '#e6e0cf', '#cbe5d5'], ROW = ['Việc: thuê ngăn', 'Địa chỉ: tủ 12', 'Ghi chú: app An', 'Nội dung: 20k'];
    const rows = ROW.map((t, i) => { const s = k.sign(t, 2.56, .58, { bg: TINT[i], fg: C.navy, size: .31 }); form.add(s); s.position.set(0, 2.83 - i * .67, .1); return s; });
    const pen = k.build([[G.cyl(.075, .075, 1.15, 8), C.yellow, 0, .78, 0], [G.cone(.075, .2, 8), '#f1d9b5', 0, .1, 0, { rx: Math.PI }], [G.cyl(.08, .08, .14, 8), C.pink, 0, 1.42, 0]]); form.add(pen);
    const an = k.person(C.pink, { hair: '#4b2f2a' }); an.position.set(-4.75, Y, .75); an.rotation.y = .75;
    // Bảng giá: đứng bên khách hay treo ở quầy là khác nhau hoàn toàn
    const HOME = { app: [-4.98, Y + 2.12, -1.3], quay: [QX, Y + 2.72, -1.05] };
    k.build([[G.box(.12, 2.1, .12, .03), C.woodDark, -4.98, Y + 1.05, -1.42], [G.box(.8, .1, .5, .04), C.woodDark, -4.98, Y + .05, -1.42], [G.box(.12, 3.3, .12, .03), C.steel, QX - 1.15, Y + 1.65, -1.2], [G.box(.12, 3.3, .12, .03), C.steel, QX + 1.15, Y + 1.65, -1.2], [G.box(2.5, .12, .16, .04), C.steel, QX, Y + 3.3, -1.2]]);
    const board = k.build([[G.box(1.42, 1.14, .1, .06), C.navy, 0, 0, 0]]), face = k.sign('', 1.3, 1.02, { bg: '#fff6df', fg: C.navy }); board.add(face); face.position.z = .06;
    // Quầy, người trực, ống đựng tiền
    const desk = k.build([[G.box(2.5, .95, .85, .08), C.white, 0, .475, 0], [G.box(2.7, .1, 1.05, .04), C.mint, 0, 1, 0]]); desk.position.set(QX, Y, .15);
    const none = k.sign('chưa có\nbảng giá', 1.5, .9, { bg: 'none', fg: C.steel }); none.position.set(...HOME.quay);
    const staff = k.person(C.blue, { hat: 'cap', hatColor: C.mint }); staff.position.set(QX - .1, Y + .42, -.62);
    const TX = QX + .95, TY = Y + 1.08, TZ = .15, coins = k.many(G.cyl(.21, .21, .1), N, { color: C.yellow });
    const tube = k.mesh(G.cyl(.27, .27, 1.3), C.blue, { opacity: .24, rough: .05 }), mark = k.sign('20k', .56, .3, { bg: C.navy, fg: '#ffffff' }); mark.position.set(TX + .5, TY + 1.12, TZ + .1); tube.position.set(TX, TY + .65, TZ);
    k.build([[G.torus(.27, .03), C.mint, TX, TY + 1.12, TZ, { rx: Math.PI / 2 }], [G.cyl(.32, .34, .08), C.steel, TX, TY + .02, TZ]]);
    // Dãy tủ, ngăn 12 ở giữa mở được
    const parts = [[G.box(2.36, 2.9, .7, .07), C.steel, 0, 1.45, 0], [G.box(.66, .84, .1, .02), C.dark, 0, 1.45, .305], [G.box(.42, .4, .03, .015), C.orange, 0, 1.25, .35]];
    for (let i = 0; i < 9; i++) if (i !== 4) { const x = (i % 3 - 1) * .75, y = .53 + (i / 3 | 0) * .92; parts.push([G.box(.68, .84, .07, .03), '#a9cdbb', x, y, .36], [G.box(.3, .04, .02, .008), C.steel, x, y + .26, .4], [G.sph(.04, 8), C.navy, x + .24, y, .41]); }
    const wall = k.build(parts); wall.position.set(4.55, Y, -.55); wall.rotation.y = -.22;
    const door = k.build([[G.box(.68, .84, .07, .03), C.yellow, .34, 0, 0], [G.sph(.045, 8), C.navy, .58, 0, .05]]), num = k.sign('12', .5, .42, { bg: 'none', fg: C.navy }); wall.add(door); door.position.set(-.34, 1.45, .37); door.add(num); num.position.set(.3, .1, .045);
    // Phiếu đi, trả lời về
    const slip = k.sign('', 1.5, .88, { bg: C.yellow, fg: C.navy }), rep = k.sign('', 1.5, .88, { bg: C.mint, fg: '#ffffff' });
    const go = k.path([[FX + .5, 2.2, .3], [QX - .62, 1.86, .75]], { lift: 1.7 }), back = k.path([[QX - .62, 1.86, .75], [-3.35, .82, 1.45]], { lift: 2.3 }), pos = new THREE.Vector3();
    const fly = (o, p, ms) => { o.visible = true; return k.tween(ms, t => { p.at(t, pos); o.position.copy(pos); }); };

    let mode = 'app', paid = 0;
    k.explain(form, 'Tờ phiếu', 'việc cần làm, địa chỉ, ghi chú, nội dung. Khách viết gì lên cũng được.', { y: 3.5 });
    k.explain(board, 'Bảng giá', () => mode === 'app' ? 'nằm trong app, tức là trong tay khách. Sửa lúc nào cũng được.' : 'treo ở quầy. Khách không với tới.', { y: .66 });
    k.explain(desk, 'Quầy (máy chủ)', () => mode === 'app' ? 'phiếu ghi giá nào thì thu giá đó.' : 'chỉ đọc việc và số tủ, còn giá thì tự tra bảng.', { y: .28, z: .5 });
    k.explain(wall, 'Tủ', 'thứ khách thật sự muốn. Quầy bảo mở thì ngăn 12 mới mở.', { y: 3 });
    k.explain(an, 'An', 'khách. Cầm điện thoại trong tay nên sửa được mọi thứ nằm trong đó.', { y: 1.2 });
    const stats = (p, bad) => { k.stat('p', p, bad ? 'bad' : ''); k.stat('real', '20k'); k.stat('got', paid ? paid * 2 + 'k' : '0k', paid === N ? 'good' : paid ? 'bad' : ''); };
    const price = (v, bad) => face.set('1 ngày\n' + v, bad ? C.red : '#fff6df', bad ? '#ffffff' : C.navy);
    const rest = () => { pen.position.set(1.62, .62, .3); pen.rotation.set(0, 0, -.12); };
    const reset = () => { paid = 0; rows[3].set(ROW[3], TINT[3]); price('20k'); rest(); k.state(board, null); board.position.set(...HOME[mode]); none.visible = mode === 'app'; for (let i = 0; i < N; i++) coins.hide(i); door.rotation.y = 0; slip.visible = rep.visible = false; stats('20k'); };
    const pay = async n => { await Promise.all(Array.from({ length: n }, (_, i) => k.tween(700, t => coins.set(i, -4.3 + (TX + 4.3) * t, 1.4 + (TY + .12 + i * .105 - 1.4) * t + Math.sin(t * Math.PI) * 1.9, 1.1 + (TZ - 1.1) * t), k.ease.io, i * 95).then(() => { paid = i + 1; }))); };
    const send = cheat => k.run(async () => {
      reset(); const v = cheat ? '2k' : '20k', n = mode === 'app' && cheat ? 1 : N;
      k.note(cheat ? mode === 'app' ? 'Bảng giá nằm trong điện thoại, nên An sửa 20k thành 2k.' : 'Bảng giá treo ở quầy rồi. An vẫn ghi bừa 2k lên phiếu.' : 'An viết phiếu: thuê ngăn 12, một ngày, 20k.');
      await k.wait(350); if (cheat && mode === 'app') { price('2k', true); k.puff(board.position, { color: C.red, n: 10 }); await k.wait(750); }
      await k.tween(850, t => { pen.position.set(-.9 + t * 1.7, .78 + Math.sin(t * 34) * .05, .16); pen.rotation.set(.35, 0, -.45); }, k.ease.lin);
      if (cheat) rows[3].set('Nội dung: 2k', C.red, '#ffffff'); stats(v, cheat); rest(); await k.wait(300);
      slip.set('Thuê tủ 12\n' + v, cheat ? C.red : C.yellow, cheat ? '#ffffff' : C.navy); k.note('App gửi tờ phiếu qua mạng tới quầy.'); await fly(slip, go, 1100); await k.wait(200);
      if (mode === 'app') k.note(cheat ? 'Quầy đọc giá trên phiếu và tin luôn.' : 'Quầy đọc phiếu, thấy 20k thì thu 20k.', cheat ? 'bad' : '');
      else { k.note('Quầy không đọc giá của khách, tự tra bảng: 20k.', 'good'); k.state(board, 'good'); k.puff([QX, Y + 2.7, -.8], { color: C.mint, n: 12 }); await k.wait(800); }
      await k.wait(300); await pay(n); stats(v, cheat); slip.visible = false;
      k.move(door, { ry: -1.9 }, 600); k.stage.shadowFrames = 2; rep.set('201 Đã thuê\nthu ' + n * 2 + 'k', C.mint, '#ffffff'); await fly(rep, back, 1200); k.state(board, null);
      if (n < N) k.note('Tủ mở, mà hãng chỉ thu được 2k thay vì 20k.', 'bad'); else k.note(cheat ? 'An ghi gì cũng vậy, hãng vẫn thu đúng 20k.' : 'Một phiếu đi, một câu trả lời về. Tủ 12 mở.', 'good');
    });
    const setMode = m => { const from = HOME[mode]; mode = m; k.run(async () => { reset(); board.position.set(...from); await k.hop(board, { x: HOME[m][0], y: HOME[m][1], z: HOME[m][2] }, 1, 800); }); };
    reset();

    return {
      fit: { center: [.02, 1.78, 0], box: [11.3, 3.7, 4.2], az: .1, pol: 1.14, tall: { box: [11.4, 3.6, 3.6], az: .06, pol: 1.1 } },
      stats: [['p', 'Giá trên phiếu'], ['real', 'Giá đúng'], ['got', 'Hãng thu']],
      controls: [
        { type: 'seg', id: 'mode', options: [['app', 'Giá nằm trong app'], ['quay', 'Giá nằm ở quầy']], value: 'app' },
        { type: 'btn', id: 'cheat', label: 'Sửa giá rồi gửi', main: true },
        { type: 'btn', id: 'fair', label: 'Gửi đúng giá' },
      ],
      hello: 'Giá nằm sẵn trong app. Bấm “Sửa giá rồi gửi” xem hãng thu bao nhiêu.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'app' ? 'Bảng giá nằm trong app, tức là trong tay khách.' : 'Dời bảng giá về quầy. Bấm “Sửa giá rồi gửi” lần nữa xem.'); } if (id === 'cheat') send(true); if (id === 'fair') send(false); },
      tick(dt, t) { an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; staff.children[0].position.y = Math.abs(Math.sin(t * 1.8 + 1)) * .02; },
    };
  },
};
