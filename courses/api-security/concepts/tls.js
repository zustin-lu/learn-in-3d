export default {
  real: 'Gửi thư qua trạm lạ',
  map: [['Con đường đi ngang trạm wifi lạ', 'Mạng giữa client và server'], ['Phong bì khóa kín', 'Mã hóa bằng khóa phiên (AES-GCM…)'], ['Giấy tờ của người nhận', 'Chứng chỉ (certificate)'], ['Con dấu của nơi cấp giấy', 'Chữ ký của CA']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Bé gửi thư cho bà, đường đi qua nhà người lạ. Viết bưu thiếp thì họ đọc hết, còn sửa được. Nên bé xem giấy tờ đúng là bà, rồi bỏ thư vào hộp khóa. Chỉ bà mở được.',
  kid: ['Khóa kỹ rồi, sao còn phải xem giấy tờ ạ?',
    ['Vì lỡ đưa hộp cho người giả làm bà thì họ mở được. Khóa kỹ mấy cũng thua.', '“Giống chó sói giả làm bà!”'],
    ['Vì phải kiểm certificate để xác thực server, chống bị nghe lén ở giữa đường.', '“Xơ-ti gì ạ?” Đúng, nhưng Na chỉ nhớ được người giả làm bà. Kể chuyện đó đi.'],
    ['Vì xem giấy tờ xong thì hộp khóa chắc hơn, người lạ khó cạy ra hơn nhiều.', '“Giấy mà làm hộp cứng hơn được ạ?” Không. Giấy tờ chỉ để biết mình đang đưa hộp cho ai.']],
  gaps: [
    ['Người lạ giữ luôn cái hộp thì sao ạ?', 'Họ không có chìa nên chỉ biết hộp gửi cho ai. Thư không tới thì bé gửi lại.', 'Chọn “Phong bì khóa”, bấm “Gửi thư”.'],
    ['Người lạ tự vẽ giấy tờ giả thì sao?', 'Giấy thật có con dấu của nơi cấp mà ai cũng tin. Giấy tự vẽ không có dấu đó nên lộ ngay.', 'Chọn “Phong bì khóa”, bấm “Trạm giả làm hãng”.'],
    ['Thư tới nhà bà rồi thì còn kín không?', 'Không. Bà mở ra là ai vào nhà bà cũng đọc được. Hộp khóa chỉ giữ kín lúc đi đường.'],
  ],
  when: ['Mọi API và trang web, kể cả trang chỉ để đọc', 'Dịch vụ gọi nhau, và lúc nối tới database', 'Webhook, app điện thoại, máy gắn trong tủ'],
  cost: ['Nối mới tốn thêm 1 vòng mạng (TLS 1.3)', 'Chứng chỉ có hạn, quên gia hạn là app nào cũng tắt', 'Chỉ kín trên đường, lộ ở hai đầu thì vẫn lộ'],
  numbers: [['Bắt tay TLS 1.3', '1 vòng mạng'], ['Chứng chỉ công khai từ 15/3/2026', '≤ 200 ngày'], ['Từ 15/3/2027, rồi 15/3/2029', '≤ 100, rồi 47 ngày']],
  say: 'TLS lo ba việc trên đường đi: người ngoài không đọc được, sửa là lộ, và chứng chỉ chứng minh đúng máy chủ. Tôi dùng TLS 1.3, bật HSTS, gia hạn chứng chỉ tự động. Nó không bảo vệ dữ liệu ở hai đầu nên vẫn phải kiểm quyền và mã hóa trong kho. Đổi lại: thêm một vòng mạng khi nối mới.',
  deep: [
    ['Có HTTPS rồi thì người đứng giữa còn biết gì?', 'Biết địa chỉ IP, giờ gọi, cỡ gói tin, và thường cả tên miền, vì nó lộ qua DNS và SNI (muốn che phải có cả DNS mã hóa lẫn ECH). Đường dẫn, header, body thì không. Nhưng URL vẫn nằm trong log của chính mình, nên đừng để token trên URL.'],
    ['Môi trường thử bị lỗi chứng chỉ nên có người tắt luôn việc kiểm chứng chỉ. Hại gì?', 'Kết nối vẫn mã hóa nhưng không biết đang nói với ai, nên người đứng giữa đưa chứng chỉ tự làm là đọc và sửa được hết. Nguy nhất là đoạn đó lọt lên bản thật. Cách đúng: thêm CA nội bộ vào danh sách tin cậy của môi trường thử.'],
    ['TLS dừng ở load balancer, phía trong chạy HTTP. Có được không?', 'Tùy bạn tin mạng bên trong tới đâu. Làm vậy thì dễ soi log và nhẹ máy, nhưng một máy trong nhà bị chiếm là nghe được hết. Có dữ liệu nhạy cảm hoặc nhiều đội chung mạng thì mã hóa tiếp tới dịch vụ, hoặc dùng mTLS.'],
  ],
  quiz: [
    { q: 'Khách dùng app ở quán cà phê, wifi do người lạ quản lý. App chạy HTTPS và kiểm chứng chỉ đúng cách. Người lạ làm được gì?', a: ['Đọc mã mở tủ trong nội dung', 'Cắt mạng để app không gọi được', 'Sửa số ví mà app không hay biết'], ok: 1, why: 'TLS không chống được việc chặn hay cắt mạng. Đọc nội dung thì cần khóa phiên mà người đó không có. Sửa một bit là bên nhận phát hiện và ngắt kết nối.' },
    { q: '7 giờ sáng, app của mọi khách báo không nối được. Máy chủ vẫn chạy, đêm qua không ai đụng gì. Xem gì trước?', a: ['Chứng chỉ có vừa hết hạn không', 'Bảng giá có ai vừa sửa không', 'Mật khẩu kho có vừa bị đổi không'], ok: 0, why: 'Chứng chỉ hết hạn thì app từ chối nối dù máy chủ vẫn khỏe, và nó tự tới hạn mà không cần ai đụng vào. Sai giá hay sai mật khẩu kho thì app vẫn nối được, chỉ nhận về lỗi.' },
    { q: 'Kẻ gian lấy được một bản chép của kho dữ liệu. API vẫn luôn chạy HTTPS thì đỡ được gì?', a: ['Dữ liệu trong bản chép vẫn bị khóa', 'Kẻ gian phải có chứng chỉ mới mở được', 'Không đỡ gì, HTTPS chỉ lo lúc đi đường'], ok: 2, why: 'TLS mở ra ngay khi tới máy chủ, vào kho là dữ liệu trần. Muốn đỡ thì mã hóa trong kho và cất chìa chỗ khác. Chứng chỉ chỉ chứng minh máy chủ là ai.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, RZ = 1.05, X0 = -3.45, XM = -.55, X1 = 3.75;
    k.platform(11.7, 4.4, '#dbe4d0', Y);
    // Đường từ nhà An, ngang trạm wifi, tới hãng
    const road = [[G.box(11.5, .04, 1.1, .02), '#b3b8ae', 0, Y + .01, RZ]]; for (let i = 0; i < 12; i++) road.push([G.box(.5, .02, .07, .01), '#f3efe4', -5.3 + i * .96, Y + .035, RZ]); k.build(road);
    for (const [x, z, s] of [[-2.55, -1.5, 1.15], [2.5, -1.6, 1], [-5.4, -1.6, .85]]) k.tree(s).position.set(x, Y, z);
    const an = k.person(C.pink, { hair: '#4b2f2a' }); an.position.set(-5.2, Y, .1); an.rotation.y = .8; an.scale.setScalar(1.12);
    // Trạm wifi quán cà phê và người lạ đứng quầy
    const cafe = [[G.box(3.5, 2.1, .14, .04), '#e9dcc4', 0, 1.05, -.75], [G.box(3.3, .82, .55, .06), C.wood, 0, .41, .15], [G.box(3.5, .09, .72, .03), C.woodDark, 0, .86, .15], [G.box(3.3, 1.24, .12, .05), C.dark, 0, 3.02, -.45], [G.cyl(.04, .04, .7, 8), C.steel, 1.9, 2.5, -.6], [G.sph(.075, 10), C.dark, 1.9, 2.95, -.6]];
    for (let i = 0; i < 9; i++) cafe.push([G.box(.39, .06, 1, .02), i % 2 ? '#f3efe4' : C.orange, -1.56 + i * .39, 2.2, -.2, { rx: .3 }]);
    for (const r of [.24, .42, .6]) cafe.push([G.torus(r, .04, Math.PI / 2), C.dark, 1.9, 2.95, -.6, { rz: Math.PI / 4 }]);
    const shop = k.build(cafe); shop.position.set(.1, Y, -.75);
    const board = k.sign('', 3.15, 1.12, { bg: 'none', fg: '#fff' }); shop.add(board); board.position.set(0, 3.02, -.38);
    const spy = k.person('#5d5a6b', { hat: 'cap', hatColor: C.dark, hair: C.dark }); spy.position.set(1.05, Y + .3, -1.1); spy.rotation.y = -.35;
    const lens = k.build([[G.torus(.34, .055), C.dark, 0, 0, 0], [G.cyl(.32, .32, .03), '#ffffff', 0, 0, 0, { rx: Math.PI / 2, f: 'glass' }], [G.cyl(.05, .06, .5, 10), C.woodDark, .4, -.4, 0, { rz: .78 }]]);
    // Hãng Tủ Nhỏ
    const hq = [[G.box(2.5, 2.15, 1.3, .06), C.white, 0, 1.08, 0], [G.box(2.7, .16, 1.5, .05), C.mint, 0, 2.2, 0], [G.box(2.1, .62, .12, .05), C.mint, 0, 2.6, .5]];
    for (let i = 0; i < 6; i++) hq.push([G.box(.68, .84, .07, .03), i === 4 ? C.yellow : '#a9cdbb', (i % 3 - 1) * .76, .56 + (i / 3 | 0) * .92, .67], [G.sph(.04, 8), C.navy, (i % 3 - 1) * .76 + .24, .56 + (i / 3 | 0) * .92, .72]);
    const home = k.build(hq); home.position.set(4.5, Y, -.9); home.rotation.y = -.12;
    const sg = k.sign('Tủ Nhỏ', 1.9, .52, { bg: 'none', fg: '#ffffff' }); home.add(sg); sg.position.set(0, 2.6, .57);
    // Người đưa tin đội tấm thư trên đầu
    const man = k.person(C.orange, { hat: 'cap', hatColor: C.yellow }), cargo = k.group();
    const card = k.sign('', 1.95, 1.08, { bg: '#fff6df', fg: C.navy }), env = k.build([[G.box(2.05, 1.2, .1, .05), '#efdcae', 0, 0, 0], [G.box(1.2, .035, .02, .01), C.woodDark, -.5, .27, .06, { rz: -.53 }], [G.box(1.2, .035, .02, .01), C.woodDark, .5, .27, .06, { rz: .53 }], [G.box(.42, .34, .16, .05), C.yellow, 0, -.02, .1], [G.torus(.13, .04, Math.PI), C.steel, 0, .14, .1, { f: 'metal' }], [G.cyl(.045, .045, .05, 12), C.dark, 0, -.02, .18, { rx: Math.PI / 2 }]]);
    const to = k.sign('Gửi: Tủ Nhỏ', 1.95, .4, { bg: 'none', fg: C.navy }); env.add(to); to.position.set(0, -.39, .065); cargo.add(card, env);
    // Giấy tờ của người nhận: bản thật có con dấu
    const id = k.build([[G.box(1.75, 1, .07, .05), C.white, 0, 0, 0], [G.box(1.75, .14, .08, .03), C.blue, 0, .43, .002]]), idt = k.sign('', 1.2, .74, { bg: 'none', fg: C.navy }), seal = k.build([[G.cyl(.23, .23, .06, 14), C.mint, 0, 0, 0, { rx: Math.PI / 2 }], [G.cyl(.15, .15, .07, 20), '#f3efe4', 0, 0, 0, { rx: Math.PI / 2 }], [G.box(.1, .3, .02, .01), C.mint, -.08, -.28, -.01, { rz: -.2 }], [G.box(.1, .3, .02, .01), C.mint, .08, -.28, -.01, { rz: .2 }]]);
    id.add(idt, seal); idt.position.set(-.24, -.06, .045); seal.position.set(.57, .02, .06);

    let mode = 'open', step = 0;
    const cl = k.explain(cargo, 'Bưu thiếp', () => mode === 'open' ? 'chữ phơi ra ngoài, ai cầm qua tay cũng đọc và sửa được.' : 'không có chìa thì không đọc được. Sửa dọc đường là bên nhận biết ngay, bỏ luôn.', { y: .66 });
    k.explain(shop, 'Trạm wifi lạ', 'khách dùng wifi này thì thư nào cũng qua tay chủ trạm.', { y: 3.9 });
    k.explain(home, 'Tủ Nhỏ (máy chủ)', () => mode === 'open' ? 'nhận sao làm vậy, không biết thư đã bị sửa.' : 'đưa giấy tờ có dấu của nơi cấp trước, rồi mới nhận thư.', { y: 3 });
    k.explain(an, 'An', 'vừa trả tủ, gửi mã 4821 và nhờ trả tiền cọc về ví của mình.', { y: 1.25 });
    k.tap(id, () => k.note('Giấy tờ (chứng chỉ): ghi tên miền, có chữ ký của nơi cấp. Thiếu là đồ giả.'));
    const at = x => { man.position.x = cargo.position.x = x; };
    const walk = async (x, ms) => { const a = man.position.x; man.rotation.y = Math.PI / 2; step = 1; await k.tween(ms, t => at(a + (x - a) * t)); step = 0; man.rotation.y = .3; };
    const note = (t, bad) => board.set(t, 'none', bad ? '#ffb7a6' : '#f3efe4');
    const letter = (who, bad) => card.set('Mã 4821\nTrả ví ' + who, bad ? C.red : '#fff6df', bad ? '#ffffff' : C.navy);
    const stat = (r, rt, g, gt) => { k.stat('read', r, rt); k.stat('got', g, gt); };
    const look = async () => { await k.move(lens, { x: XM + .35, y: Y + 2.1, z: RZ + .25 }, 450); await k.move(lens, { x: XM - .45 }, 500); k.move(lens, SPOT, 500); };
    const SPOT = { x: 1.85, y: Y + 1.3, z: -.45 };
    const reset = () => { step = 0; man.position.set(X0, Y, RZ); man.rotation.y = .3; cargo.position.set(X0, Y + 1.78, RZ); cargo.scale.setScalar(1); letter('An'); card.visible = true; env.visible = id.visible = false; lens.position.copy(SPOT); note('Wifi miễn phí'); cl.text(mode === 'open' ? 'Bưu thiếp' : 'Thư').show(true); stat('chưa gì', '', 'chưa có', ''); };
    const showId = async (from, real) => {
      id.visible = true; seal.visible = real; idt.set('Giấy tờ\nTủ Nhỏ', 'none', C.navy); idt.position.x = real ? -.24 : 0; id.position.set(...from); id.scale.setScalar(.4); cl.show(false);
      k.move(id, { s: 1.12 }, 500); await k.hop(id, { x: X0, y: Y + 3.06, z: RZ }, .7, 1000); await k.wait(500);
    };
    const seals = async () => { env.visible = true; card.visible = false; cl.text('Phong bì khóa').show(true); env.scale.setScalar(.7); await k.move(env, { s: 1 }, 380, k.ease.back); };
    const send = () => k.run(async () => {
      reset(); await k.wait(200);
      if (mode === 'seal') {
        k.note('Chưa gửi vội. App xin xem giấy tờ của hãng trước.'); await showId([4.4, Y + 2.7, .3], true);
        k.note('Đúng tên Tủ Nhỏ, có dấu của nơi cấp. Khóa thư lại rồi gửi.', 'good'); k.puff([X0, Y + 3.3, RZ - .5], { color: C.mint, n: 12 }); await k.wait(650); await seals(); id.visible = false; await k.wait(300);
      } else { k.note('An trả tủ, gửi bưu thiếp: mã 4821, nhờ trả tiền cọc về ví An.'); await k.wait(700); }
      await walk(XM, 1200); await look();
      if (mode === 'seal') {
        note('Gửi: Tủ Nhỏ\ncòn lại: ???'); stat('tên hãng', 'good', 'chưa có', ''); k.note('Người lạ chỉ thấy tên nơi nhận. Không có chìa nên chịu.', 'good'); await k.shake(cargo, 900, .07);
        await walk(X1, 1250); env.visible = false; card.visible = true; cl.show(false); k.puff([X1, Y + 2.1, RZ - .4], { color: C.mint, n: 14 }); stat('tên hãng', 'good', 'nguyên vẹn', 'good'); k.note('Tới nơi mới mở: không ai đọc, không ai sửa.', 'good'); return;
      }
      note('Chép được:\nmã 4821', true); stat('mã 4821', 'bad', 'chưa có', ''); k.note('Qua trạm lạ, người ta đọc được mã tủ của An.', 'bad'); await k.wait(1100);
      letter('lạ', true); k.puff([XM, Y + 2.1, RZ - .4], { color: C.red, n: 14 }); k.note('Rồi sửa luôn: “ví An” thành “ví lạ”.', 'bad'); await k.shake(cargo, 700, .05);
      await walk(X1, 1300); cl.show(false); stat('mã 4821', 'bad', 'thư bị sửa', 'bad'); k.note('Hãng không hay biết, trả tiền cọc vào ví người lạ.', 'bad');
    });
    const fake = () => k.run(async () => {
      reset(); note('Tủ Nhỏ đây!', true); k.puff([.1, Y + 3, -.9], { color: C.steel, n: 10 }); k.note('Trạm lạ treo biển “Tủ Nhỏ đây!”, chặn đường đón thư.'); await k.wait(1100);
      if (mode === 'open') {
        await walk(XM, 1200); await k.wait(200); cl.show(false); k.hop(cargo, { x: XM - .1, y: Y + 1.62, z: -.2 }, .3, 500); await k.wait(550); note('Lấy được\nmã 4821', true); stat('mã 4821', 'bad', 'mất thư', 'bad');
        k.note('Bưu thiếp không xem giấy tờ ai cả. An đưa mã cho trạm giả mà không biết.', 'bad'); return;
      }
      k.note('App đòi xem giấy tờ. Trạm giả đưa ra một tờ tự vẽ.'); await showId([.1, Y + 2.6, 0], false);
      idt.set('Không có\ndấu!', C.red, '#ffffff'); k.puff([X0, Y + 3.3, RZ - .5], { color: C.red, n: 12 }); k.shake(id, 600, .06); stat('không gì cả', 'good', 'chưa gửi', '');
      k.note('Giấy không có dấu của nơi cấp: app dừng, không gửi chữ nào.', 'good');
    });
    reset();

    return {
      fit: { center: [0, 1.72, 0], box: [11.5, 3.75, 4.2], az: .08, pol: 1.14, tall: { box: [11.4, 3.7, 3.6], az: .05, pol: 1.1 } },
      stats: [['read', 'Người lạ biết'], ['got', 'Hãng nhận']],
      controls: [
        { type: 'seg', id: 'mode', options: [['open', 'Bưu thiếp'], ['seal', 'Phong bì khóa']], value: 'open' },
        { type: 'btn', id: 'send', label: 'Gửi thư', main: true },
        { type: 'btn', id: 'fake', label: 'Trạm giả làm hãng' },
      ],
      hello: 'Thư của An phải đi ngang một trạm wifi lạ. Bấm “Gửi thư” xem ai đọc được.',
      on(id, v) { if (id === 'mode') { mode = v; k.run(async () => reset()); k.note(v === 'open' ? 'Bưu thiếp (HTTP): chữ phơi ra suốt dọc đường.' : 'HTTPS: xem giấy tờ người nhận, rồi khóa thư lại. Bấm “Gửi thư” xem.'); } if (id === 'send') send(); if (id === 'fake') fake(); },
      tick(dt, t) { man.children[0].position.y = step ? Math.abs(Math.sin(t * 11)) * .07 : 0; spy.children[0].position.y = Math.abs(Math.sin(t * 1.7)) * .025; an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
