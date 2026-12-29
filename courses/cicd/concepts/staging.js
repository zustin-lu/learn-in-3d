// Bản v42 giấu ba lỗi, mỗi lỗi chỉ lộ ra khi chỗ thử giống tiệm thật ở đúng điểm đó. Kéo cho tiệm thử giống dần mà xem.
export default {
  real: 'Khai trương thử',
  map: [['Nếm ở nhà', 'Chạy trên laptop'], ['Tiệm thử, chỉ người nhà vào', 'Staging'], ['Tiệm thật', 'Production'], ['Cùng hộp bánh, khác địa chỉ', 'Cùng artifact, khác cấu hình']],
  plain: 'Trước ngày mở cửa, mình dựng một cái tiệm y như thật rồi mời người nhà tới ăn. Có món nào mặn thì sửa luôn. Khách chưa vào nên chưa ai phải ăn dở.',
  kid: ['Nếm ở nhà ngon rồi thì mở cửa luôn chứ ạ?',
    ['Ở nhà có hai người ăn. Ra tiệm trăm người gọi một lúc, nhiều chuyện mới lộ ra.', '“À, ở nhà đâu có ai xếp hàng!”'],
    ['Local khác production về dữ liệu, config, số instance nên phải qua staging đã.', '“Lâu-cồ là ai ạ?” Đúng, mà Na chưa thấy khác chỗ nào. Kể cảnh trăm người gọi món đi.'],
    ['Vì đồ nấu ở nhà lúc nào cũng dở, phải bày ra tiệm thì nếm mới thấy ngon được.', '“Đồ mẹ nấu ngon mà!” Nếm ở nhà vẫn cần. Chỉ là nhà mình thiếu nhiều thứ tiệm thật có.']],
  gaps: [
    ['Tiệm thử làm na ná là được rồi chứ ạ?', 'Khác chỗ nào là lọt lỗi ở đúng chỗ đó. Càng giống thật thì càng bắt được nhiều.', 'Chọn “Có tiệm thử”, kéo “Giống tiệm thật”.'],
    ['Bê sổ khách thật sang tiệm thử cho giống nha?', 'Đừng bê nguyên. Xóa tên với số điện thoại trước đã, vì tiệm thử nhiều người ra vào.'],
    ['Qua tiệm thử rồi là chắc chắn không hỏng?', 'Chưa chắc. Khách thật hay làm chuyện mình không ngờ, nên mở cửa rồi vẫn phải ngó chừng.'],
  ],
  when: ['App gọi dịch vụ ngoài: ngân hàng, email, bản đồ', 'Đổi cấu hình hoặc database, test nhỏ không thấy được', 'Cần người khác xem trước khi khách thấy'],
  cost: ['Tốn thêm một dàn máy và người trông', 'Không chăm thì lệch dần, xanh mà không đáng tin', 'Nhiều đội chung một tiệm thử thì phải chờ nhau'],
  numbers: [['Code viết xong tới lúc ra bản', 'vài giờ, đừng để vài tuần'], ['Số bản build cho hai nơi', '1, dùng chung'], ['Thứ được phép khác nhau', 'cấu hình']],
  say: 'Tôi giữ staging giống production: cùng artifact, cùng loại database, cùng cách deploy, chỉ khác cấu hình. Dữ liệu đủ lớn nhưng đã xóa thông tin cá nhân. Thứ staging không giả lập được thì tôi bắt bằng canary.',
  deep: [
    ['Staging phải giống production ở những điểm nào?', 'Cùng loại, cùng phiên bản database (đừng SQLite ở đây, Postgres ở kia), cùng cách deploy, lượng dữ liệu gần thật. Twelve-factor gọi đây là dev/prod parity.'],
    ['Có staging rồi thì cần gì canary nữa?', 'Staging không có khách thật nên không có lưu lượng thật và những thói quen lạ. Canary bắt phần còn sót mà ít người phải chịu.'],
    ['Nhiều người cùng cần thử một lúc thì sao?', 'Dựng cho mỗi pull request một bản riêng, gộp xong thì xóa (preview environment). Muốn vậy thì hạ tầng phải viết thành file để dựng cho nhanh.'],
  ],
  quiz: [
    { q: 'Staging có 100 đơn, production có 2 triệu đơn. Trang lịch sử đơn ở staging chạy tốt, lên thật thì treo. Sửa staging sao đây?', a: ['Đổ dữ liệu cỡ thật, đã xóa tên và số điện thoại', 'Chép nguyên database của khách sang cho giống', 'Bỏ staging, vì nó không bắt được lỗi này'], ok: 0, why: 'Lỗi chỉ lộ khi dữ liệu đủ lớn. Nhưng chép nguyên thông tin khách sang chỗ nhiều người vào là tự làm lộ.' },
    { q: 'Staging dùng SQLite cho nhẹ, production dùng Postgres. Rủi ro lớn nhất?', a: ['Staging chạy chậm hơn nên test mất nhiều giờ', 'Câu lệnh chạy được ở staging lại lỗi ở production', 'Không có, vì cùng là SQL thì chạy như nhau'], ok: 1, why: 'Hai database hiểu một số câu lệnh khác nhau. Khác chỗ nào là lọt lỗi chỗ đó.' },
    { q: 'Bản v42 đã qua staging. Đưa thứ gì lên production?', a: ['Bản build lại từ cùng commit', 'Bản build lại ở chế độ production', 'Đúng artifact v42 đó, đổi cấu hình'], ok: 2, why: 'Build lại là ra thứ chưa ai thử. Giữ nguyên hộp, chỉ đổi cấu hình bên ngoài.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, SX = [-1.15, 3.55], PX = [-1.12, 0, 1.12], ZP = .4;
    k.platform(12, 6.4, '#ecdcc0', Y);
    const shops = [k.shop(C.sky, 'cake'), k.shop(C.pink, 'cake')]; shops.forEach((s, i) => { s.position.set(SX[i], Y, -1.8); s.scale.setScalar(.92); });
    const you = k.group(k.laptop(), k.person(C.mint)); you.children[1].position.set(-.72, 0, .1); you.children[1].rotation.y = 1.1; you.children[0].position.set(.2, .02, 0); you.position.set(-4.5, Y, -.3); you.rotation.y = .25;
    // Ba chỗ hay khác nhau: cổng ngân hàng, sổ đơn, số máy. Tiệm thật có đủ, tiệm thử thì tùy bạn dựng
    const bank = () => k.build([[G.box(.86, .1, .7, .03), C.steel, 0, .05, 0], [G.box(.7, .5, .5, .04), C.white, 0, .35, 0], [G.roof(.92, .28, .72), C.yellow, 0, .74, 0], ...[-.24, 0, .24].map(x => [G.cyl(.05, .05, .5, 10), C.gray, x, .35, .29])], 'stg-bank');
    const book = n => k.database({ r: .4, n }), rack = n => { const g = k.group(); for (let i = 0; i < n; i++) { const s = k.server({ h: .95, w: .5 }); s.scale.setScalar(.72); s.position.set((i - (n - 1) / 2) * .37, 0, (i % 2) * .12); g.add(s); } return g; };
    const at = (o, s, i) => { o.position.set(SX[s] + PX[i], Y, ZP); return o; };
    [bank(), book(3), rack(3)].forEach((o, i) => { at(o, 1, i); if (i === 1) o.scale.setScalar(.66); });
    const real = [bank(), book(3), rack(3)].map((o, i) => at(o, 0, i)), poor = [bank(), book(1), rack(1)].map((o, i) => at(o, 0, i)); real[1].scale.setScalar(.66); poor[1].scale.setScalar(.66); k.state(poor[0], 'ghost');
    const PART = ['Ngân hàng', 'Sổ đơn', 'Số máy'], WHY = ['gọi sai địa chỉ ngân hàng, không trả tiền được', 'sổ có hai triệu đơn, trang lịch sử treo cứng', 'khách sang máy khác thì giỏ hàng trống trơn'];
    [[real, 'có đủ như tiệm thật.'], [poor, 'sơ sài hơn tiệm thật, lỗi ở đây sẽ lọt.']].forEach(([l, t]) => l.forEach((o, i) => k.tap(o, () => k.note(`${PART[i]} ở tiệm thử: ${t}`, l === poor ? 'bad' : ''))));
    const parcel = k.build([[G.box(.62, .56, .6, .04), C.wood, 0, .28, 0], [G.box(.14, .57, .61, .02), C.paper, 0, .28, 0]]), num = k.sign('v42', .5, .26, { bg: C.white }); num.position.set(0, .3, .32); parcel.add(num);
    const bug = [0, 1, 2].map(() => k.build([[G.sph(.2, 16), C.red, 0, .2, 0, { sz: 1.25 }], [G.sph(.12, 12), C.dark, 0, .2, .27], ...[[-.1, .36, .06], [.1, .36, .06], [-.12, .34, -.12], [.12, .34, -.12]].map(p => [G.sph(.05, 8), C.dark, ...p]), ...[-.14, .02, .16].flatMap(z => [-1, 1].map(s => [G.box(.1, .04, .04, .01), C.dark, s * .2, .05, z]))], 'stg-bug'));
    const crowd = k.crowd(8), stand = i => [SX[1] - 1.35 + (i % 4) * .9, 2 + (i >> 2) * .62], face = c => { for (let i = 0; i < 8; i++) crowd.color(i, c || [C.yellow, C.pink, C.mint, C.sky, C.orange][i % 5]); };
    for (let i = 0; i < 8; i++) crowd.set(i, ...stand(i), Math.PI, .8, Y);
    const taster = k.person(C.navy, { hat: 'cap' });
    const youL = k.explain(you, 'Laptop', 'chạy tốt, nhưng không có ngân hàng, hai triệu đơn hay ba máy như thật.', { y: 1.75 });
    const shopL = [k.explain(shops[0], 'Tiệm thử', () => staged ? 'staging: khách không vào được, hỏng ở đây thì chưa ai thấy.' : 'chưa dựng. Khách đang là người thử đầu tiên.', { y: 2.75 }), k.explain(shops[1], 'Tiệm thật', 'production: khách đang mua bánh. Lỗi ở đây là lỗi trước mặt khách.', { y: 2.75 })];
    const tag = k.label(parcel, 'Bản v42', { y: .95, onTap: () => k.note('Bản v42: test xanh hết, nhưng bên trong còn ba lỗi chưa ai biết.') });

    let staged = false, like = 1;
    const reset = () => {
      k.state(shops[0], staged ? null : 'ghost'); k.state(shops[1], null); shops.forEach((s, i) => { s.position.x = SX[i]; }); shopL[0].text(staged ? 'Tiệm thử' : 'Chưa có tiệm thử').cls(staged ? '' : 'off'); shopL[1].text('Tiệm thật').cls('');
      real.forEach((o, i) => { o.visible = staged && i < like; poor[i].visible = staged && i >= like; }); bug.forEach(b => { b.visible = false; }); taster.visible = false; face(); parcel.position.set(-3.75, Y, 1.7); parcel.rotation.y = 0; tag.text('Bản v42').cls(''); num.set('v42', C.white); youL.text('Laptop');
      k.stat('like', staged ? like + '/3' : '0/3', staged && like > 2 ? 'good' : ''); k.stat('got', staged ? '0' : '–'); k.stat('hit', '–');
    };
    const pop = (i, s) => { const b = bug[i]; b.position.set(SX[s] + PX[i], Y + 1.02, ZP + .25); b.visible = true; k.pop(b, 0, 1.15); k.puff([SX[s] + PX[i], 1.6, ZP], { n: 8, color: s ? C.red : C.yellow }); };
    const release = () => k.run(async () => {
      reset(); const n = staged ? like : 0;
      k.note('Test xanh hết, chạy trên laptop cũng tốt. Ra bản thôi.'); youL.text('Chạy tốt mà'); await k.wait(700); youL.text('Laptop');
      if (staged) {
        await k.hop(parcel, { x: SX[0], z: 2.1 }, 1.3, 800); taster.position.set(SX[0] - 1.7, Y, 1.35); taster.visible = true; k.pop(taster); k.note('Đặt vào tiệm thử, người nhà đi thử từng chỗ.');
        for (let i = 0; i < 3; i++) { await k.move(taster, { x: SX[0] + PX[i] - .1, z: 1.4 }, 380); if (i < like) { pop(i, 0); k.stat('got', i + 1, 'good'); k.note(`Bắt được: ${WHY[i]}.`, 'good'); await k.wait(850); await k.move(bug[i], { s: 1e-3 }, 250); bug[i].visible = false; } else { k.note(`${PART[i]} ở đây khác tiệm thật nên không thấy gì lạ.`); await k.wait(650); } }
        k.move(taster, { x: SX[0] - 1.7 }, 400); if (n) { num.set('v43', C.white); tag.text(`Bản v43, sửa ${n} lỗi`).cls('good'); k.pop(parcel); k.note('Sửa xong là đóng hộp mới, v43, cho qua tiệm thử lần nữa.'); await k.wait(1000); }
      }
      await k.hop(parcel, { x: SX[1] - 2.2, z: 1.7 }, 1.3, 850); await k.wait(200);
      for (let i = n; i < 3; i++) { pop(i, 1); k.stat('hit', `${i - n + 1} lỗi`, 'bad'); k.state(shops[1], 'hot'); k.shake(shops[1], 350, .04); shopL[1].text('Khách gặp lỗi').cls('hot'); face(C.red); k.note(`Khách gặp: ${WHY[i]}.`, 'bad'); await k.wait(950); }
      if (n > 2) { k.state(shops[1], 'good'); shopL[1].text('Chạy ổn').cls('good'); k.stat('hit', '0 lỗi', 'good'); k.puff([SX[1], 3, -1], { n: 22, color: [C.mint, C.yellow, C.pink] }); k.note('Ba lỗi đều lộ ở tiệm thử, khách không thấy cái nào. Ra rồi vẫn nhớ canh số liệu.', 'good'); return; }
      k.note(!staged ? 'Khách thành người thử đầu tiên. Chọn “Có tiệm thử” rồi ra bản lại.' : n ? `Tiệm thử bắt được ${n}, lọt ${3 - n}. Lọt đúng ở những chỗ nó khác tiệm thật.` : 'Có tiệm thử mà khác thật hết thì cũng như không. Kéo “Giống tiệm thật” lên.', 'bad');
    });
    reset();

    return {
      fit: { center: [0, 1.15, .1], box: [11.5, 3, 5.8], az: .06, pol: 1.02, tall: { box: [11.6, 2.8, 5.4], az: 0, pol: .9 } },
      stats: [['like', 'Giống thật'], ['got', 'Bắt được trước'], ['hit', 'Khách gặp']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Thử ở đâu', options: [['no', 'Chỉ laptop'], ['yes', 'Có tiệm thử']], value: 'no' },
        { type: 'range', id: 'like', label: 'Giống tiệm thật', min: 0, max: 3, value: 1, format: v => v + '/3' },
        { type: 'btn', id: 'go', label: 'Ra bản v42', main: true },
      ],
      hello: 'Bản v42 còn ba lỗi chưa ai biết. Bấm “Ra bản v42” xem ai là người gặp trước.',
      on(id, v) { if (id === 'go') return release(); if (id === 'like') like = v; else staged = v === 'yes'; k.run(async () => reset()); k.note(!staged ? id === 'like' ? 'Chưa có tiệm thử để mà giống. Chọn “Có tiệm thử” trước.' : 'Thử trên laptop xong là đưa thẳng ra tiệm thật.' : ['Tiệm thử dựng cho có, chẳng giống thật chỗ nào.', 'Tiệm thử có cổng ngân hàng để thử tiền.', 'Thêm sổ đơn cỡ thật, tên khách đã xóa.', 'Đủ ngân hàng, sổ đơn và ba máy như tiệm thật.'][like]); },
    };
  },
};
