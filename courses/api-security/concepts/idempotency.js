// Thuê tủ trong thang máy: mất sóng, bấm lại, mỗi lần bấm khóa thêm một ngăn. Có mã trên phiếu thì cuộn sổ nhận ra.
export default {
  real: 'Thuê tủ trong thang máy',
  map: [['Bấm lại vì không thấy trả lời', 'Client gửi lại (retry)'], ['Mã in sẵn trên phiếu', 'Header Idempotency-Key'], ['Cuộn sổ ghi mã và kết quả', 'Bảng key + response đã lưu'], ['Đọc lại dòng cũ trong cuộn sổ', 'Trả lại response lần đầu']],
  plain: 'Bé nhờ chú giữ một ngăn tủ. Thang máy ồn quá, bé không nghe chú đáp nên nhờ lại. Phiếu của bé có số 7. Chú dò sổ: số 7 giữ ngăn rồi. Chú đọc lại câu cũ, không khóa thêm ngăn nào.',
  kid: ['Lỡ con muốn thuê thêm một ngăn thật thì sao ạ?',
    ['Con lấy phiếu mới có số mới. Chú thấy số lạ thì giữ thêm một ngăn.', '“À, số mới là muốn thêm!”'],
    ['Client tạo một idempotency key mới nên server coi là request khác.', '“Cờ-lai-ần là ai ạ?” Đúng, nhưng toàn tên gọi. Nói tới tờ phiếu có số mới là đủ.'],
    ['Con đưa lại phiếu cũ thêm mấy lần, chú thấy nhiều thì giữ thêm.', '“Vậy lúc ồn quá con đưa ba lần thì sao ạ?” Chú lại khóa ba ngăn. Phiếu cũ là việc cũ, muốn thêm phải có số mới.']],
  gaps: [
    ['Chú giữ ngăn rồi, sao bé lại không biết?', 'Câu đáp bị rớt giữa đường. Im lặng có thể là chưa làm, cũng có thể là làm xong rồi.', 'Chọn “Phiếu trơn”, bấm “Thuê ngăn”, nhìn câu trả lời rơi xuống.'],
    ['Chú khóa ngăn xong mà chưa kịp ghi sổ thì sao?', 'Lần sau chú lại khóa thêm. Nên khóa ngăn và ghi sổ phải là một việc: được cả hai, hoặc coi như chưa làm gì.'],
    ['Chú phải giữ cuốn sổ đó mãi ạ?', 'Không, chừng một ngày là đủ. Sổ dài mãi thì dò lâu, mà hiếm ai gửi lại phiếu hôm qua.', 'Chọn “Phiếu có mã”, bấm “Thuê ngăn”, nhìn dòng A7 trên cuộn sổ.'],
  ],
  when: ['Thuê ngăn, trả tiền, giữ chỗ: làm hai lần là có hại', 'App chạy trên mạng di động, tự gửi lại khi rớt sóng', 'Nhận webhook hay tin từ hàng đợi, vốn có thể tới hai lần'],
  cost: ['Phải lưu key kèm kết quả, thường 24 giờ, quá hạn thì key cũ bị coi là mới', 'Mỗi lệnh tốn thêm một lượt ghi và một ràng buộc duy nhất', 'App phải nhớ key cho tới khi biết chắc kết quả, kể cả lúc bị tắt'],
  numbers: [['Giữ key thường', '24 giờ'], ['Method nên kèm key', 'POST, PATCH'], ['Header này đã là RFC?', 'chưa, còn bản thảo']],
  say: 'Rớt sóng thì app không biết lệnh chạy chưa, nên gửi lại phải an toàn. App sinh một Idempotency-Key cho mỗi lần thuê và giữ nguyên khi gửi lại. Máy chủ lưu key và kết quả chung transaction với lệnh giữ ngăn, gặp key cũ thì trả lại kết quả đó. Đổi lại phải lưu key một thời gian và xử lý hai phiếu tới cùng lúc.',
  deep: [
    ['Hai phiếu cùng key tới cách nhau vài mili giây thì sao?', 'Ghi key trước, có ràng buộc duy nhất và trạng thái “đang làm” có hạn, kẻo máy chủ chết giữa chừng là key kẹt mãi. Phiếu nào ghi được thì chạy. Phiếu kia nhận 409 để thử lại sau, hoặc chờ rồi đọc kết quả. Tra “có chưa” rồi mới ghi là hở, vì cả hai cùng thấy chưa có.'],
    ['Cùng key nhưng nội dung phiếu khác thì trả gì?', 'Đừng trả kết quả cũ, khách sẽ tưởng phiếu mới đã chạy. Lưu thêm dấu băm của nội dung, lệch thì báo 422 như bản thảo IETF gợi ý. Key cũng phải gắn với từng khách, không thì gửi trùng key là nhận kết quả của người khác.'],
    ['Lần đầu bị lỗi thì có lưu kết quả đó không?', 'Tùy việc đã làm tới đâu. Đã hoàn tác sạch thì bỏ key để lần sau chạy lại. Đã gọi cổng thanh toán mà chưa rõ kết quả thì giữ key ở trạng thái chờ và hỏi lại cổng bằng chính mã đó. Có nơi lưu cả lỗi, như Stripe API v1 trả lại đúng lỗi 500 cũ: chắc không chạy hai lần, nhưng khách phải tự tra xem việc đã xong chưa.'],
  ],
  quiz: [
    { q: 'An bấm thuê, app bị tắt khi chưa có trả lời. Vài phút sau mở lại, app nên làm gì?', a: ['Gửi lại với đúng mã cũ đã lưu', 'Sinh mã mới rồi gửi lại cho chắc ăn', 'Bỏ qua, coi như lần thuê đó đã hỏng'], ok: 0, why: 'Không ai biết lần trước xong chưa. Mã cũ giúp máy chủ nhận ra và trả lại kết quả. Mã mới có thể khóa thêm một ngăn. Coi như hỏng thì An có thể mất tiền mà không biết.' },
    { q: 'Để app khỏi gửi mã, máy chủ tự ghép “số điện thoại + số tủ” làm mã, giữ 24 giờ. Hỏng ở đâu?', a: ['Hai khách khác nhau rất dễ bị trùng mã', 'Chiều thuê lại đúng tủ đó thì bị bỏ qua', 'Mã dài quá nên tra trong kho sẽ chậm'], ok: 1, why: 'Thuê lại buổi chiều là một lần mới, nhưng ghép ra vẫn mã cũ nên máy chủ tưởng gửi lặp. Mã phải theo từng lần thuê, không theo nội dung. Hai khách khác số điện thoại nên không trùng, còn vài chục ký tự thì tra vẫn nhanh.' },
    { q: 'Lệnh nào lỡ chạy hai lần thì có hại, nên phải kèm mã?', a: ['PUT đặt giờ trả tủ 12 thành 18 giờ', 'DELETE hủy lượt thuê mang số 305', 'POST gia hạn tủ 12 thêm một giờ'], ok: 2, why: 'Gia hạn hai lần là thành hai giờ và trừ tiền hai lần. Đặt thành 18 giờ thì mấy lần cũng ra 18 giờ. Hủy lượt 305 lần thứ hai có thể nhận 404, nhưng vẫn chỉ đúng lượt đó bị hủy.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, N = 8;
    k.platform(11, 4.6, '#e8dfc6', Y);
    // Thang máy: giếng thang đứng yên, buồng thang chở An chạy lên
    const LX = -3.75, LZ = -.55, shaft = k.build([[G.box(2.7, 4.5, .14, .04), '#b9c4b8', 0, 2.25, -.85], [G.box(.2, 4.5, 1.7, .04), C.navy, -1.35, 2.25, 0], [G.box(.2, 4.5, 1.7, .04), C.navy, 1.35, 2.25, 0], [G.box(2.95, .22, 1.85, .05), C.navy, 0, 4.55, 0], [G.cyl(.03, .03, 4.4, 8), C.dark, 0, 2.2, -.7], [G.box(2.5, .1, .1, .02), C.yellow, 0, 2.3, -.74]]);
    shaft.position.set(LX, Y, LZ);
    const cab = k.build([[G.box(2.4, .12, 1.4, .04), C.steel, 0, .06, 0], [G.box(2.4, .12, 1.4, .04), C.steel, 0, 2.12, 0], [G.box(2.4, 2, .08, .02), '#f0e2c4', 0, 1.1, -.64]]);
    const an = k.person(C.pink, { hair: '#4b2f2a' }); an.position.set(-.62, .12, .1); an.rotation.y = .35; an.scale.setScalar(1.1);
    const phone = k.build([[G.box(1.1, 1.62, .1, .1), C.dark, 0, .81, 0], [G.box(.98, 1.46, .02, .05), C.white, 0, .81, .05, { f: 'glow' }]]); phone.position.set(.52, .22, .3); phone.rotation.y = .06;
    const scr = k.sign('', .94, .62, { bg: 'none' }), btn = k.sign('Thuê ngăn', .9, .4, { bg: C.yellow }); phone.add(scr, btn); scr.position.set(0, 1.12, .07); btn.position.set(0, .42, .075);
    cab.add(an, phone); cab.position.set(LX, Y, LZ);
    // Cột sóng trên nóc
    const bars = k.many(G.box(.16, .5, .16, .04), 3); const wave = on => { for (let i = 0; i < 3; i++) bars.set(i, LX - .25 + i * .25, Y + 4.82 + i * .06, LZ, .6 + i * .2).color(i, on ? C.mint : C.red); };
    // Quầy nhận phiếu và cuộn sổ mã
    const KX = -.72, KZ = .1, desk = k.build([[G.box(1.25, 1.05, .85, .07), C.blue, 0, .53, 0], [G.box(1.4, .1, 1, .04), C.wood, 0, 1.1, 0], [G.box(.72, .08, .1, .02), C.dark, 0, .78, .42], [G.box(.5, .14, .06, .02), C.white, 0, .5, .43]]); desk.position.set(KX, Y, KZ);
    const roll = k.build([[G.box(1.7, .08, .5, .03), C.woodDark, 0, 1.18, -.1], [G.cyl(.05, .05, 1.75, 10), C.woodDark, -.82, 2.05, -.1], [G.cyl(.05, .05, 1.75, 10), C.woodDark, .82, 2.05, -.1], [G.cyl(.17, .17, 1.5, 20), C.paper, 0, 2.9, -.1, { rz: Math.PI / 2 }], [G.cyl(.06, .06, 1.84, 12), C.red, 0, 2.9, -.1, { rz: Math.PI / 2 }], [G.box(1.44, 1.5, .03, .01), C.paper, 0, 2.1, .06]]); roll.position.set(KX, Y, KZ - .1);
    const lines = [0, 1].map(i => { const s = k.sign('', 1.4, .62, { bg: 'none' }); roll.add(s); s.position.set(0, 2.42 - i * .68, .09); return s; });
    // Dãy tủ: 8 ngăn, 2 ngăn người khác đã thuê
    const W = 1.08, H = 1.42, DX = .72, DZ = -.35, lx = i => DX + (i % 4) * W, ly = i => Y + .28 + (i < 4 ? 1 : 0) * H;
    k.build(() => { const p = [[G.box(4 * W + .22, 2 * H + .2, .12, .04), C.navy, 0, H + .1, -.45], [G.box(4 * W + .3, .16, 1.1, .04), C.navy, 0, 2 * H + .22, 0], [G.box(4 * W + .3, .2, 1.1, .04), C.navy, 0, .08, 0], [G.box(4 * W, .08, .9, .02), C.navy, 0, H + .14, 0]]; for (let i = 0; i < 5; i++) p.push([G.box(.09, 2 * H, .95, .02), C.navy, (i - 2) * W, H + .14, 0]); return p; }).position.set(DX + 2 * W, Y, DZ - .5);
    const doors = k.many(() => [[G.box(W - .1, H - .1, .07, .03), '#ffffff', W / 2, H / 2, 0], [G.box(.07, .3, .08, .02), C.steel, W - .2, H / 2, .05], [G.box(.46, .035, .02, .008), '#b8bfb4', W / 2, H - .22, .04]], N, { name: 'tu-canh' });
    const locks = k.many(() => [[G.box(.34, .28, .14, .04), '#ffffff', 0, 0, 0], [G.torus(.11, .032, Math.PI), '#d8d8d0', 0, .13, 0]], N, { name: 'tu-khoa' });
    const tags = [0, 1, 2, 3].map(() => { const s = k.sign('An', .62, .36, { bg: C.white }); s.visible = false; return s; });
    const other = [0, 7], plan = [1, 2, 3, 5], door = (i, o) => doors.set(i, lx(i) + .02, ly(i), DZ + .02, 1, -1.15 * o), lock = (i, s, c) => locks.set(i, lx(i) + W / 2, ly(i) + .42, DZ + .13, s).color(i, c);
    // Phiếu, câu trả lời, đồng xu
    const slip = k.sign('', 1.3, .62, { bg: C.yellow }), ans = k.sign('', 1.2, .46, { bg: C.mint, fg: '#fff' }), coin = k.coin(.24), v = new THREE.Vector3(); slip.position.z = ans.position.z = 1;
    const fly = (o, a, b, ms, e) => { o.visible = true; const y0 = cab.position.y + 1.2; return k.tween(ms, t => { const q = a + (b - a) * t; o.position.set(LX + .9 + (KX - LX - .9) * q, y0 + (1.55 - y0) * q + Math.sin(q * Math.PI) * .7, .75); }, e); };

    let mode = 'no', own = 0, taps = 0, paid = 0;
    const lost = k.label([LX, 5.75, LZ], 'Mất sóng', { tone: 'hot' }).show(false), purse = k.explain([LX, -.1, 1.15], 'Ví của An', () => `còn ${100 - paid * 20}k. An chỉ cần một ngăn, giá 20k.`, { y: 0 }); k.tap(an, () => k.note('An chỉ cần một ngăn. Bấm lại là vì không thấy trả lời.'));
    k.explain(desk, 'Máy chủ', () => mode === 'no' ? 'nhận tờ phiếu nào cũng khóa thêm một ngăn.' : 'dò mã trong cuộn sổ trước, có rồi thì chỉ đọc lại.', { y: -.25, z: 1.05 });
    const rl = k.explain(roll, 'Cuộn sổ mã', () => mode === 'no' ? 'chưa có, nên không biết phiếu nào là gửi lại.' : 'ghi mã phiếu kèm kết quả lần đầu, giữ khoảng 24 giờ.', { y: 3.2 });
    k.explain([DX + 2 * W, 3.55, DZ], 'Dãy tủ', 'ngăn khóa rồi thì người khác không thuê được nữa.', { y: 0 });
    const stats = () => { k.stat('tap', taps); k.stat('box', own, own > 1 && mode === 'no' ? 'bad' : own ? 'good' : ''); k.stat('cut', `${paid * 20}k`, paid > 1 && mode === 'no' ? 'bad' : paid ? 'good' : ''); purse.text(`Ví An ${100 - paid * 20}k`); purse.cls(paid > 1 && mode === 'no' ? 'hot' : ''); };
    const note = i => lines[i].set(`${['A7', 'B2'][i]}: ngăn ${plan[i] + 1}`, 'none');
    const settle = () => { paid = own; // dựng lại đúng theo số ngăn đang có, dù lần chạy trước bị ngắt giữa chừng
      for (let i = 0; i < N; i++) { const o = other.includes(i), m = plan.indexOf(i), mine = m >= 0 && m < own; door(i, o || mine ? 0 : 1); doors.color(i, o ? '#aab3aa' : mine ? C.pink : '#f3efe4'); lock(i, o || mine ? 1 : 0, o ? '#8d978f' : C.yellow); }
      tags.forEach((s, m) => { s.visible = m < own; s.position.set(lx(plan[m]) + W / 2, ly(plan[m]) + .84, DZ + .09); }); lines.forEach((l, i) => mode === 'key' && i < own ? note(i) : l.set('', 'none'));
      slip.visible = ans.visible = coin.visible = false; ans.rotation.z = 0; lost.show(false); wave(true); btn.scale.setScalar(1); stats();
    };
    const reset = () => { own = taps = paid = 0; cab.position.y = Y; scr.set('Tủ nhỏ\n20k'); settle(); };
    const press = async (code, sp) => { taps++; stats(); scr.set('Đang gửi…'); k.tween(240, t => btn.scale.setScalar(1 - Math.sin(t * Math.PI) * .2), k.ease.lin); slip.set(mode === 'no' ? 'Thuê 1 ngăn' : `Thuê 1 ngăn\nmã ${code}`); await fly(slip, 0, 1, 800 * sp); slip.visible = false; };
    const take = async sp => {
      const m = own++, i = plan[m], c = [LX + 1.2, cab.position.y + .6]; coin.visible = true; doors.color(i, C.pink);
      k.tween(520 * sp, t => coin.position.set(c[0] + (KX - c[0]) * t, c[1] + (Y + 1.2 - c[1]) * t + Math.sin(t * Math.PI) * .6, 1)).then(() => { coin.visible = false; });
      await k.tween(420 * sp, t => door(i, 1 - t), k.ease.in); paid++; stats(); k.puff([lx(i) + W / 2, ly(i) + .5, DZ + .3], { color: C.yellow, n: 8 }); tags[m].visible = true; await k.tween(260 * sp, t => lock(i, t, C.yellow), k.ease.back);
    };
    const drop = async () => { const a = ans.position.clone(); lost.show(true); k.puff(a, { color: [C.red, C.white], n: 10 }); await k.tween(520, t => { ans.position.set(a.x + t * .25, a.y + (Y + .1 - a.y) * t * t, a.z + .3 * t); ans.rotation.z = -t * 1.2; }, k.ease.lin); ans.visible = false; ans.rotation.z = 0; };

    const rent = () => k.run(async () => {
      reset(); wave(false); lost.show(true);
      for (let i = 0; i < 3; i++) {
        const sp = [1, .8, .7][i]; k.move(cab, { y: Y + (i + 1) * .6 }, 2300 * sp, k.ease.lin);
        k.note(i ? `Vẫn im lặng. An bấm lần ${i + 1}, vẫn chỉ muốn một ngăn.` : 'Trong thang máy sóng chập chờn. An bấm “Thuê ngăn”.'); await press('A7', sp);
        if (mode === 'no') { k.note(i ? `Quầy tưởng đơn mới, khóa thêm ngăn thứ ${i + 1}!` : 'Quầy khóa một ngăn, trừ 20k, rồi báo lại.', i ? 'bad' : ''); await take(sp); }
        else if (!i) { k.note('Mã A7 chưa có trong sổ: khóa ngăn và ghi sổ cùng lúc.'); note(0); await take(sp); }
        else { k.note('Sổ có mã A7 rồi: đọc lại kết quả cũ, không khóa thêm.', 'good'); lines[0].set('A7: ngăn 2', C.mint, '#fff'); k.puff([KX, 2.6, .5], { color: C.mint, n: 8 }); await k.wait(650); note(0); }
        ans.set(mode === 'no' ? `Ngăn ${plan[i] + 1} của An` : 'Ngăn 2 của An'); if (i < 2) { await fly(ans, 1, .22, 480 * sp); await drop(); }
      }
      wave(true); lost.show(false); await fly(ans, 1, 0, 700); ans.visible = false; scr.set(mode === 'no' ? 'Có ngăn 4' : 'Có ngăn 2');
      if (mode === 'no') { k.note('An cần một ngăn, mà ba ngăn bị khóa và mất 60k.', 'bad'); k.shake(cab, 500, .04); } else { k.note('Ba lần gửi, một ngăn, một lần trừ tiền.', 'good'); k.hop(an, { y: .12 }, .3, 420); }
    });
    const more = () => k.run(async () => {
      if (mode === 'no' || own !== 1) reset(); else settle(); const i = own; k.note(mode === 'no' ? 'Sóng tốt, An thuê một ngăn.' : i ? 'Lần này An muốn thêm thật, app in phiếu mới có mã B2.' : 'Sóng tốt. Phiếu đầu tiên có mã A7.');
      await press(i ? 'B2' : 'A7', 1); if (mode === 'key') note(i); await take(1); ans.set(`Ngăn ${plan[i] + 1} của An`); await fly(ans, 1, 0, 800); ans.visible = false; scr.set(`Có ngăn ${plan[i] + 1}`);
      k.note(mode === 'no' ? 'Sóng tốt thì không sao. Mất sóng mới lộ ra lỗi.' : i ? 'Mã B2 chưa có trong sổ nên quầy khóa thêm một ngăn thật.' : 'Bấm “Thuê thêm ngăn” lần nữa để thấy phiếu có mã mới.', mode === 'no' ? '' : 'good');
    });
    const setMode = m => { mode = m; k.state(roll, m === 'no' ? 'ghost' : null); lines.forEach(l => { l.visible = m !== 'no'; }); rl.text(m === 'no' ? 'Chưa có sổ mã' : 'Cuộn sổ mã'); k.run(async () => reset()); };
    k.tap(btn, rent); setMode('no');

    return {
      fit: { center: [-.1, 2.45, 0], box: [10.6, 5.2, 3.4], az: .12, pol: 1.2, tall: { box: [10.3, 5, 2.6], az: .08, pol: 1.18 } },
      stats: [['tap', 'Lần bấm'], ['box', 'Ngăn bị khóa'], ['cut', 'Đã trừ']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Phiếu trơn'], ['key', 'Phiếu có mã']], value: 'no' },
        { type: 'btn', id: 'rent', label: 'Thuê ngăn', main: true },
        { type: 'btn', id: 'more', label: 'Thuê thêm ngăn' },
      ],
      hello: 'An đang trong thang máy, sóng chập chờn. Bấm “Thuê ngăn” xem.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'key' ? 'Phiếu in sẵn mã, gửi lại vẫn mã đó. Thuê lại xem.' : 'Phiếu không có mã. Thuê thử xem mấy ngăn bị khóa.'); } if (id === 'rent') rent(); if (id === 'more') more(); },
      tick(dt, t) { an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .025; },
    };
  },
};
