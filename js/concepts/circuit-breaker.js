export default {
  real: 'Cầu dao điện',
  map: [['Điện đang chạy', 'Closed: gọi bình thường'], ['Chập điện, cầu dao nhảy', 'Open: ngắt, trả lỗi ngay'], ['Gạt thử lại một lần', 'Half-open: thử vài lượt'], ['Đèn pin dự phòng', 'Fallback']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Trong nhà chập điện thì cầu dao tự nhảy, tắt điện để khỏi cháy nhà. Lát sau mình gạt thử, hết chập thì bật lại như thường.',
  kid: ['Khác gì với cúp máy khi chờ lâu ạ?',
    ['Cúp máy là sau khi đã chờ. Cầu dao thì biết bên kia hỏng nên khỏi gọi luôn.', '“Biết quán đóng cửa thì khỏi chạy ra!”'],
    ['Timeout áp cho từng request, còn breaker đếm lỗi rồi fail fast cho cả cụm.', '“Phây-phát là gì ạ?” Đúng, nhưng Na chưa phân biệt được. Thử kể: một cái phải chờ, một cái thì không.'],
    ['Giống hệt nhau, chỉ là hai cái tên khác nhau của cùng một việc mà thôi.', '“Vậy học một cái thôi ạ?” Khác nhau: cúp máy vẫn tốn công chờ mỗi lần, cầu dao thì không gọi nữa.']],
  gaps: [
    ['Sao biết lúc nào nối lại được?', 'Lát sau cho đi thử một hai lượt. Được thì nối, không được thì ngắt tiếp.', 'Bấm “Sửa xong” rồi chờ một chút.'],
    ['Đang ngắt mà có khách cần thì sao?', 'Trả lời tạm bằng thứ có sẵn, như danh sách món bán chạy hôm qua.', 'Chọn “Có cầu dao”, bấm “Dịch vụ hỏng”.'],
    ['Lỗi có một lần mà ngắt luôn ạ?', 'Không. Lỗi nhiều trong một lúc mới ngắt, không thì cứ chập chờn hoài.'],
  ],
  when: ['Gọi service hoặc bên thứ ba hay chập chờn', 'Có câu trả lời thay thế chấp nhận được', 'Muốn service hỏng có thời gian hồi phục'],
  cost: ['Phải chọn ngưỡng ngắt và thời gian chờ', 'Ngưỡng quá nhạy thì ngắt oan', 'Fallback cũng phải được viết và kiểm thử'],
  numbers: [['Ngưỡng ngắt hay dùng', '~50% lỗi'], ['Chờ trước khi thử lại', '~30 giây']],
  say: 'Tôi bọc lời gọi thanh toán bằng circuit breaker: lỗi vượt ngưỡng thì ngắt, trả fallback ngay, sau khoảng 30 giây cho vài lượt thử. Nhờ vậy service hỏng không kéo sập service của tôi.',
  deep: [
    ['Khác gì timeout và retry?', 'Timeout giới hạn một lần chờ, retry cứu lỗi thoáng qua. Circuit breaker nhớ rằng bên kia đang hỏng để khỏi gọi nữa. Thường dùng cả ba.'],
    ['Fallback có thể là gì?', 'Dữ liệu cache cũ, giá trị mặc định, đưa vào queue xử lý sau, hoặc báo rõ “tính năng này tạm nghỉ”.'],
    ['20 máy thì trạng thái cầu dao để ở đâu?', 'Thường mỗi máy tự giữ, đơn giản và đủ tốt. Dùng chung qua Redis thì đồng bộ hơn nhưng thêm một chỗ có thể hỏng.'],
  ],
  quiz: [
    { q: 'Cầu dao đang ở trạng thái ngắt (open). Một request mới tới thì sao?', a: ['Gọi service kia như bình thường', 'Trả câu dự phòng ngay, không gọi', 'Xếp hàng chờ service hồi phục'], ok: 1, why: 'Open nghĩa là đã ngắt. Trả lời ngay để không giữ thread và để bên kia được nghỉ.' },
    { q: 'Ở half-open, lượt gọi thử bị lỗi. Cầu dao làm gì?', a: ['Quay về open, chờ thêm', 'Chuyển sang closed luôn', 'Thử liên tục tới khi được'], ok: 0, why: 'Bên kia chưa khỏe. Ngắt tiếp thêm một khoảng rồi mới thử lại.' },
    { q: 'Service gợi ý sản phẩm hỏng. Fallback nào hợp lý nhất?', a: ['Báo lỗi 500 cho cả trang', 'Bắt khách chờ tới khi khỏe', 'Hiện danh sách bán chạy lưu sẵn'], ok: 2, why: 'Gợi ý chỉ là phần phụ. Khách vẫn mua được hàng, chỉ thấy danh sách kém hợp gu hơn một chút.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14;
    k.platform(12, 5, '#fff3d1', Y);
    const shop = k.shop(C.pink); shop.scale.setScalar(.78); shop.position.set(-4.3, Y, -.5); shop.rotation.y = .25;
    const pay = k.server({ h: 2, w: 1.2 }); pay.position.set(4.6, Y, -.6); pay.rotation.y = -.3;
    // Hộp cầu dao
    const box = k.build([[G.box(1.9, .14, 1, .04), C.steel, 0, .07, 0], [G.box(.3, .8, .3, .05), C.steel, 0, .5, -.1, { f: 'metal' }], [G.box(1.8, 2.3, .5, .1), C.gray, 0, 1.95, 0], [G.box(1.56, 2.06, .06, .05), C.white, 0, 1.95, .24], [G.box(.3, 1.2, .06, .04), C.dark, 0, 1.75, .28], [G.box(.16, .16, .7, .04), C.dark, -1, 1.9, 0], [G.box(.16, .16, .7, .04), C.dark, 1, 1.9, 0]]);
    box.position.set(0, Y, -.6);
    const lever = k.build([[G.cyl(.13, .13, .5, 16), C.steel, 0, 0, 0, { rz: Math.PI / 2, f: 'metal' }], [G.box(.12, .12, .72, .04), C.steel, 0, 0, .36, { f: 'metal' }], [G.box(.62, .22, .24, .08), C.red, 0, 0, .74]]); box.add(lever); lever.position.set(0, 1.75, .3);
    const lamp = k.mesh(G.sph(.15), C.mint, { emissive: C.mint, glow: .9 }); box.add(lamp); lamp.position.set(-.52, 2.72, .28);
    const word = k.sign('Đóng', .95, .34, { bg: 'none', fg: C.navy }); box.add(word); word.position.set(.2, 2.72, .29);
    // Dự phòng
    const fb = k.build([[G.box(1.7, .7, .8, .07), C.white, 0, .35, 0], [G.box(1.82, .08, .92, .03), C.wood, 0, .73, 0], [G.box(1.4, .3, .03, .01), C.sky, 0, .36, .41], [G.box(.7, .1, .5, .02), C.paper, -.3, .82, 0], [G.cyl(.12, .12, .3, 14), C.yellow, .5, .92, 0]]); fb.position.set(-.4, Y, 1.75);
    const p1 = k.path([[-3.2, 1.35, -.2], [-2.1, 1.15, -.4], [-.95, 2.02, -.6]]), p2 = k.path([[.95, 2.02, -.6], [2.4, 1.2, -.5], [4, 1.4, -.5]]);
    const pf = k.path([[-1, 1.9, -.4], [-1.1, 1.7, .9], [-.7, 1.1, 1.6]]), pb = k.path([[-.9, 1.1, 1.75], [-2.4, 1.2, 1.4], [-3.4, 1.2, .3]]);
    k.pipe(p1, { color: C.dark, r: .055 }); k.pipe(p2, { color: C.dark, r: .055 });

    let on = false, down = false, st = 'closed', fails = 0, hang = 0, next = 0, open = 0, probing = false, ep = 0, seen = 0, shopHot = false;
    const NAMES = { closed: ['Đóng', C.mint, .62], open: ['Ngắt', C.red, -.62], half: ['Nửa mở', C.yellow, 0] };
    const bl = k.explain(box, 'Cầu dao', () => !on ? 'chưa lắp, dây nối thẳng: bên kia hỏng thì mình chịu trận.' : st === 'open' ? 'đang ngắt: không gọi bên kia, trả lời dự phòng ngay.' : st === 'half' ? 'cho đúng một lượt đi thử xem bên kia khỏe chưa.' : 'đang đóng, điện chạy: gọi bình thường và đếm lỗi.', { y: 3.3 });
    k.explain(shop, 'Tiệm', 'mỗi đơn cần gọi dịch vụ thanh toán.', { y: 2.7 });
    const pl = k.explain(pay, 'Thanh toán', () => down ? 'đang hỏng: bắt chờ rất lâu rồi báo lỗi.' : 'dịch vụ bên ngoài, bình thường trả lời trong ~100 ms.', { y: 2.35, x: -.5 });
    const fl = k.explain(fb, 'Dự phòng', 'nhận đơn, hẹn thanh toán sau hoặc trả tiền mặt.', { y: 1.35 });
    const stats = () => { k.stat('st', on ? NAMES[st][0] : 'Không có', !on ? '' : st === 'closed' ? 'good' : st === 'open' ? 'bad' : 'warn'); k.stat('hang', hang, hang > 4 ? 'bad' : ''); };
    const set = s => { st = s; const [n, c, r] = NAMES[s]; word.set(n); lamp.material.color.set(c); lamp.material.emissive.set(c); k.move(lever, { rx: -r }, 260, k.ease.back, 0, true); if (s === 'open') { open = 4.5; k.puff([0, 2.2, 0], { color: [C.yellow, C.white], n: 16, up: 2.4 }); } if (s === 'half') probing = false; stats(); };
    const heat = () => { const h = hang > 5; if (h !== shopHot) { shopHot = h; k.state(shop, h ? 'hot' : null); } };
    const reset = () => { ep++; k.run(async () => {}); hang = fails = 0; probing = false; next = .2; seen = 0; heat(); k.stat('ms', '~100 ms', 'good'); set('closed'); };
    const back = async e => { await k.send(pf, { color: C.sky, speed: 7, size: .14 }); if (e === ep) k.send(pb, { color: C.sky, speed: 7, size: .14 }); };
    const req = async () => {
      const e = ep; await k.send(p1, { color: C.yellow, speed: 5.5 }); if (e !== ep) return;
      if (on && (st === 'open' || st === 'half' && probing)) { k.stat('ms', '~5 ms', 'good'); return back(e); }
      if (st === 'half') probing = true;
      hang++; stats(); heat(); await k.send(p2, { color: C.yellow, speed: 5.5 });
      const bad = down; await k.wait(bad ? 3000 : 120); hang--; stats(); heat();
      k.send(p2, { color: bad ? C.red : C.mint, speed: 7, rev: true }); k.send(p1, { color: bad ? C.red : C.mint, speed: 7, rev: true });
      if (!on || st !== 'open') k.stat('ms', bad ? '30 giây' : '~100 ms', bad ? 'bad' : 'good');
      if (!on) { if (bad && ++seen === 4) k.note('Đơn nào cũng chờ 30 giây rồi lỗi. Tiệm nghẽn theo.', 'bad'); return; }
      if (bad) { fails++; if (st === 'half') { k.note('Lượt thử vẫn lỗi: ngắt tiếp, lát nữa thử lại.', 'bad'); set('open'); } else if (st === 'closed' && fails >= 3) { k.note('Lỗi liên tiếp quá ngưỡng: cầu dao nhảy, trả lời dự phòng ngay.', 'good'); set('open'); } }
      else { fails = 0; if (st === 'half') { set('closed'); k.note('Lượt thử thành công: đóng cầu dao, chạy lại bình thường.', 'good'); } }
    };
    const setOn = v => { on = v; const g = v ? null : 'ghost'; k.state(box, g); k.state(lever, g); lamp.visible = word.visible = v; k.state(fb, g); fl.show(v); bl.text(v ? 'Cầu dao' : 'Chưa có cầu dao'); reset(); };
    const setDown = v => { down = v; k.state(pay, v ? 'dead' : null); pl.text(v ? 'Thanh toán hỏng' : 'Thanh toán').cls(v ? 'hot' : ''); if (v) k.puff([4.6, 2.3, -.6], { n: 14, color: ['#66756f', C.steel], g: -.5, up: .8, size: .17, life: 1.4, grow: true }); };
    setOn(false);

    return {
      fit: { center: [0, 1.6, 0], box: [11.6, 3.7, 4.4], az: .14, pol: 1.12, tall: { box: [11.4, 3.7, 3.8], az: .1, pol: 1.05 } },
      stats: [['st', 'Cầu dao'], ['hang', 'Đơn đang treo'], ['ms', 'Khách chờ']],
      controls: [
        { type: 'seg', id: 'on', options: [['no', 'Nối thẳng'], ['yes', 'Có cầu dao']], value: 'no' },
        { type: 'btn', id: 'down', label: 'Dịch vụ hỏng', main: true },
        { type: 'btn', id: 'up', label: 'Sửa xong' },
      ],
      hello: 'Tiệm gọi thanh toán bình thường. Bấm “Dịch vụ hỏng”.',
      on(id, v) {
        if (id === 'on') { setOn(v === 'yes'); k.note(v === 'yes' ? 'Có cầu dao đếm lỗi, và một cách trả lời dự phòng.' : 'Dây nối thẳng, không có gì che chắn.'); }
        if (id === 'down') { setDown(true); reset(); k.note('Thanh toán hỏng: nhận yêu cầu rồi im lặng rất lâu.'); }
        if (id === 'up') { setDown(false); k.note(on && st !== 'closed' ? 'Đã sửa. Cầu dao sẽ tự cho một lượt đi thử.' : 'Dịch vụ chạy lại bình thường.', 'good'); }
      },
      tick(dt, t) {
        next -= dt; if (next <= 0) { next = .55; req(); }
        if (on && st === 'open' && (open -= dt) <= 0) { set('half'); k.note('Hết giờ nghỉ: cho đúng một lượt đi thử.'); }
        if (shopHot) shop.position.x = -4.3 + Math.sin(t * 55) * .03;
      },
    };
  },
};
