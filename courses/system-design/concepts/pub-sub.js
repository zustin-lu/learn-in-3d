// Gọi điện báo từng nhà, hay phát một lần trên đài cho ai dò đúng kênh thì nghe.
export default {
  real: 'Đài phát thanh',
  map: [['Phát thanh viên', 'Publisher'], ['Kênh sóng', 'Topic'], ['Nhà có radio', 'Subscriber'], ['Mua thêm radio', 'Thêm bên nhận, bên phát không đổi']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Cô phát loa “Có đơn mới!” đúng một lần. Kho nghe thì đi lấy hàng, giao hàng nghe thì chuẩn bị xe. Cô không cần biết những ai đang nghe.',
  kid: ['Sao cô không gọi điện cho từng người ạ?',
    ['Vì thêm một người là thêm một cuộc gọi, ai bận máy là cô phải đứng chờ.', '“Nói một lần cho cả xóm nghe luôn!”'],
    ['Vì publisher phải decouple với subscriber thì mới phát event rộng được.', '“Sấp-cờ-rai là bấm chuông hả ạ?” Đúng, nhưng Na chưa thấy vì sao gọi từng người lại dở.'],
    ['Vì gọi điện thoại thì tốn tiền, còn phát loa thì không mất đồng nào cả.', '“Vậy gọi miễn phí thì gọi từng người ạ?” Vẫn không nên. Cái dở là cô phải nhớ và chờ từng người.']],
  gaps: [
    ['Nhà bé tắt radio lúc cô phát thì sao?', 'Nghe trực tiếp thì lỡ luôn. Có nơi ghi âm lại, bật lên là nghe tiếp từ chỗ dừng.', 'Bấm “Email hỏng” rồi “Có đơn mới”.'],
    ['Thêm nhà nghe thì cô phải làm gì?', 'Không phải làm gì cả. Nhà đó tự mở radio đúng kênh.', 'Bấm “Thêm bên nhận”.'],
    ['Khác gì dây treo phiếu trong bếp ạ?', 'Phiếu thì một người lấy là hết. Loa thì nhà nào cũng nghe được cùng một tin.'],
  ],
  when: ['Một sự kiện mà nhiều dịch vụ cùng quan tâm', 'Hay có thêm bên nhận mới theo thời gian', 'Bên phát không cần biết ai đã xử lý xong'],
  cost: ['Khó lần theo một sự kiện đã đi qua những đâu', 'Mỗi bên xong một lúc: dữ liệu lệch nhau tạm thời', 'Đổi cấu trúc tin là đụng mọi bên nhận'],
  numbers: [['Phát 1 tin, 5 bên nhận', 'gửi 1 lần'], ['Công cụ quen thuộc', 'Kafka, SNS']],
  say: 'Khi có đơn mới, dịch vụ Đơn hàng chỉ phát sự kiện order.created. Email, Kho và Thống kê tự đăng ký nhận, nên thêm một bên mới tôi không phải sửa hay deploy lại dịch vụ Đơn hàng.',
  deep: [
    ['Khác message queue chỗ nào?', 'Queue: mỗi message chỉ một worker làm. Pub/Sub: mỗi bên đăng ký đều nhận một bản. Hay ghép cả hai: mỗi bên nhận có hàng đợi riêng.'],
    ['Bên nhận đang tắt thì mất tin không?', 'Tùy hệ thống. Kafka giữ log nên đọc lại được từ chỗ dừng. Redis Pub/Sub thì không giữ, ai vắng là lỡ.'],
    ['Vừa ghi database vừa phát sự kiện, sao cho khỏi lệch?', 'Dùng transactional outbox: ghi sự kiện vào một bảng trong cùng transaction, rồi một tiến trình khác đọc bảng đó và phát đi.'],
  ],
  quiz: [
    { q: 'Đội Tích điểm muốn biết mỗi khi có đơn mới. Với Pub/Sub, ai phải sửa code?', a: ['Chỉ đội Tích điểm, đăng ký thêm vào topic', 'Đội Đơn hàng, thêm một lời gọi sang bên kia', 'Cả hai đội, rồi deploy cùng một lúc'], ok: 0, why: 'Bên phát không biết và không cần biết có bao nhiêu người nghe.' },
    { q: 'Cần 10 worker chia nhau nén 1.000 video, mỗi video nén một lần. Dùng gì?', a: ['Pub/Sub, cả 10 worker cùng nhận mọi video', 'Gọi trực tiếp từng worker', 'Message queue, mỗi video cho một worker'], ok: 2, why: 'Chia việc thì dùng queue. Nếu 10 worker đăng ký riêng, mỗi video bị nén 10 lần.' },
    { q: 'Dịch vụ Email sập 10 phút. Hệ thống dùng Kafka thì sao?', a: ['Đặt hàng cũng sập theo cho tới khi Email sống', 'Đặt hàng vẫn chạy, Email sống lại rồi đọc tiếp', 'Đặt hàng vẫn chạy, email 10 phút đó mất hẳn'], ok: 1, why: 'Tin nằm trong log. Email quay lại đọc từ vị trí lần trước dừng.' },
  ],

  demo(k) {
    const { G, C } = k, SHOP = [-4.3, 0], TW = [-1.65, 0];
    const SUB = [['Email', 1.2, -2.3, C.sky], ['Kho hàng', 2.95, 0, C.orange], ['Thống kê', 1.2, 2.3, C.mint], ['Tích điểm', 4.7, -2.3, C.yellow], ['Chống gian lận', 4.7, 2.3, C.purple]];
    const TELL = ['gửi thư xác nhận cho khách.', 'trừ hàng và đóng gói.', 'cộng doanh thu hôm nay.', 'cộng điểm thưởng cho khách.', 'soi đơn lạ, chặn thẻ trộm.'];
    k.platform(13, 6.6, '#e9d3ae', .14);
    const shop = k.shop(C.pink); shop.scale.setScalar(.72); shop.position.set(SHOP[0], .14, SHOP[1]); shop.rotation.y = .55;
    // Tháp phát sóng
    const tp = [[G.cyl(.62, .74, .16, 32), C.steel, 0, .08, 0]]; for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) tp.push([G.cyl(.035, .05, 2.3, 8), C.red, x * .24, 1.25, z * .24, { rz: x * .13, rx: -z * .13 }]);
    for (let i = 0; i < 4; i++) { const w = .72 - i * .14; tp.push([G.box(w, .05, .05, .01), C.white, 0, .5 + i * .5, w / 2], [G.box(w, .05, .05, .01), C.white, 0, .5 + i * .5, -w / 2], [G.box(.05, .05, w, .01), C.white, w / 2, .5 + i * .5, 0], [G.box(.05, .05, w, .01), C.white, -w / 2, .5 + i * .5, 0]); } tp.push([G.cyl(.02, .03, .7, 8), C.white, 0, 2.7, 0], [G.sph(.1), C.red, 0, 3.08, 0, { f: 'glow' }]);
    const tower = k.build(tp); tower.position.set(TW[0], .14, TW[1]);
    // Bên nhận: mỗi bên một bệ, một radio, một món đặc trưng
    const icon = [
      [[G.box(.78, .52, .07, .03), '#ffffff', 0, .27, 0], [G.box(.52, .05, .03, .01), C.red, -.17, .38, .04, { rz: -.62 }], [G.box(.52, .05, .03, .01), C.red, .17, .38, .04, { rz: .62 }]],
      [[G.box(.6, .5, .5, .03), C.wood, -.08, .25, 0], [G.box(.12, .505, .51, .01), '#fff6df', -.08, .25, 0], [G.box(.36, .32, .34, .03), '#c98d55', .1, .67, .02]],
      [[G.box(.18, .28, .18, .02), C.red, -.28, .14, 0], [G.box(.18, .5, .18, .02), C.yellow, -.03, .25, 0], [G.box(.18, .78, .18, .02), C.mint, .22, .39, 0]],
      [[G.cyl(.32, .32, .1, 30), C.yellow, 0, .33, 0, { rx: Math.PI / 2 }], [G.cyl(.23, .23, .12, 30), '#ffe58a', 0, .33, 0, { rx: Math.PI / 2 }]],
      [[G.torus(.24, .055), C.navy, -.05, .48, 0], [G.cyl(.23, .23, .02, 24), '#bfe0ff', -.05, .48, 0, { rx: Math.PI / 2, f: 'glass' }], [G.cyl(.05, .05, .42, 10), C.navy, .2, .18, 0, { rz: .75 }]],
    ];
    const subs = SUB.map(([, x, z, c], i) => { const g = k.build([[G.cyl(.86, .92, .16, 36), c, 0, .08, 0], [G.box(.5, .3, .22, .04), C.white, .42, .31, .42], [G.cyl(.08, .08, .03, 16), C.dark, .32, .31, .54, { rx: Math.PI / 2 }], [G.box(.14, .1, .02, .01), C.yellow, .5, .33, .54], [G.cyl(.01, .01, .34, 6), C.steel, .62, .6, .4, { rz: -.3, f: 'metal' }]]); const p = k.build(icon[i]); p.scale.setScalar(1.15); p.position.set(-.12, .16, -.12); g.add(p); g.position.set(x, .14, z); return g; });
    const labs = subs.map((g, i) => k.explain(g, SUB[i][0], () => 'nghe tin đơn mới để ' + TELL[i], i === 2 || i === 4 ? { y: 0, z: 1.05 } : { y: 1.4 }));
    const wires = SUB.map(([, x, z], i) => k.path([[SHOP[0] + 1, .8, SHOP[1] + .3], [(SHOP[0] + x) / 2, i > 2 ? 1.9 : 1.2, z * .9], [x - .5, .75, z]], { tension: .5 })), cords = wires.map(p => k.pipe(p, { r: .035, color: C.blue }));
    const feed = k.path([[SHOP[0] + .9, 1, .3], [TW[0] - .4, 2.2, 0], [TW[0], 3.1, 0]], { tension: .5 }), feedPipe = k.pipe(feed, { r: .035, color: C.orange });
    const rings = [0, 1, 2].map(() => { const m = k.mesh(G.torus(1, .03), C.orange, { emissive: C.orange, glow: .5, opacity: .9 }); m.rotation.x = Math.PI / 2; m.visible = false; return m; });
    const shopL = k.explain(shop, 'Đơn hàng', () => pub ? 'chỉ phát một tin rồi làm việc khác.' : 'phải tự gọi lần lượt từng bên.', { x: -.45, y: 2.6 }), towL = k.explain(tower, 'Topic', 'kênh order.created. Ai đăng ký thì nhận một bản.', { y: 3.35 });

    let pub = false, n = 3, edits = 0;
    const base = () => {
      subs.forEach((g, i) => { g.visible = i < n; labs[i].show(i < n); labs[i].cls(''); k.state(g, null); g.position.y = .14; g.scale.setScalar(1); }); cords.forEach((c, i) => { c.visible = !pub && i < n; c.material.color.set(C.blue); }); rings.forEach(r => { r.visible = false; });
      tower.visible = feedPipe.visible = pub; towL.show(pub); shopL.cls(''); shop.position.x = SHOP[0]; k.stat('edit', edits, edits ? 'bad' : '');
    };
    const mode = v => k.run(async () => { pub = v; n = 3; edits = 0; base(); k.stat('sent', '–'); k.stat('ms', '–'); });
    const nod = async i => { labs[i].cls('good'); k.puff([SUB[i][1], .9, SUB[i][2]], { color: SUB[i][3], n: 8 }); await k.move(subs[i], { y: .5 }, 170, k.ease.out); await k.move(subs[i], { y: .14 }, 260, k.ease.bounce); };
    const wave = () => rings.forEach((r, j) => { r.position.set(TW[0], 3, 0); k.tween(1300, t => { r.visible = t < 1; const s = .2 + t * 7; r.scale.set(s, s, 1); r.position.y = 3 - t * 2.1; r.material.opacity = .85 * (1 - t); }, k.ease.out, j * 190); });
    const order = down => k.run(async () => {
      base(); k.stat('sent', 0); k.stat('ms', '0 ms'); if (down) { k.state(subs[0], 'dead'); labs[0].cls('off'); }
      if (!pub) {
        k.note(down ? 'Email đang hỏng, mà Đơn hàng gọi Email trước tiên…' : `Có đơn mới: gọi lần lượt ${n} bên, xong bên này mới tới bên kia.`);
        for (let i = 0; i < n; i++) {
          await k.send(wires[i], { speed: 7, color: C.orange, size: .17 }); k.stat('sent', i + 1, i > 1 ? 'bad' : '');
          if (down && !i) { cords[0].material.color.set(C.red); shopL.cls('hot'); await k.tween(2200, t => k.stat('ms', `${Math.round(t * 30)} giây`, 'bad'), k.ease.lin); await k.shake(shop, 600, .05); k.note('Đơn hàng treo theo, các bên sau không hay biết.', 'bad'); return; }
          nod(i); k.stat('ms', `~${(i + 1) * 80} ms`, 'bad'); await k.send(wires[i], { speed: 9, color: C.mint, size: .11, rev: true });
        }
        k.note(`Khách chờ cả ${n} cuộc gọi. Thêm bên là thêm chờ.`, 'bad'); return;
      }
      k.note('Có đơn mới: phát đúng một tin lên kênh.'); await k.send(feed, { speed: 5, color: C.orange, size: .18 }); k.stat('sent', 1, 'good'); k.stat('ms', '~5 ms', 'good'); k.puff([TW[0], 3.2, 0], { color: C.yellow, n: 10 }); wave(); await k.wait(520);
      await Promise.all(subs.slice(0, n).map((_, i) => down && !i ? null : k.wait(i > 2 ? 220 : 0).then(() => nod(i))));
      if (!down) { k.note(`${n} bên cùng nhận, chỉ từ một lần phát.`, 'good'); return; }
      k.note('Email hỏng, các bên khác vẫn nhận bình thường. Tin của Email nằm chờ.'); await k.wait(2000); k.state(subs[0], null); labs[0].cls(''); k.puff(subs[0], { n: 10 }); await k.wait(350); nod(0); k.note('Email sống lại, đọc tiếp từ chỗ dừng, không mất tin nào (nếu kênh có lưu, như Kafka).', 'good');
    });
    const add = () => k.run(async () => {
      if (n === 5) { n = 3; edits = 0; base(); k.note('Quay lại ba bên nhận ban đầu.'); return; }
      base(); const i = n++; subs[i].visible = true; k.pop(subs[i]);
      if (pub) { labs[i].show(true); k.note(`${SUB[i][0]} tự dò kênh. Đơn hàng không sửa dòng nào.`, 'good'); return; }
      k.note(`Muốn báo thêm ${SUB[i][0]}: phải mở code Đơn hàng ra sửa…`, 'bad'); await k.shake(shop, 700, .05); edits++; k.stat('edit', edits, 'bad'); labs[i].show(true); cords[i].visible = true; k.note(`Sửa và deploy lại Đơn hàng, chỉ vì ${SUB[i][0]} muốn nghe tin.`, 'bad');
    });
    mode(false);

    return {
      fit: { center: [.1, 1.55, 0], box: [12.6, 3.7, 6], az: .2, pol: 1.02, tall: { center: [.1, .1, .3], box: [12.4, 3.8, 5.6], az: .08, pol: .94 } },
      stats: [['sent', 'Số lần gửi'], ['ms', 'Đơn hàng chờ'], ['edit', 'Lần sửa code']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Gọi từng bên'], ['on', 'Phát một lần']], value: 'off' },
        { type: 'btn', id: 'order', label: 'Có đơn mới', main: true },
        { type: 'btn', id: 'add', label: 'Thêm bên nhận' },
        { type: 'btn', id: 'down', label: 'Email hỏng' },
      ],
      hello: 'Bấm “Có đơn mới”, đếm xem Đơn hàng phải gọi mấy lần.',
      on(id, v) { if (id === 'mode') { mode(v === 'on'); k.note(pub ? 'Phát lên kênh, ai cần thì tự dò nghe.' : 'Đơn hàng tự gọi cho từng bên.'); } if (id === 'order') order(false); if (id === 'down') order(true); if (id === 'add') add(); },
    };
  },
};
