export default {
  real: 'Dãy tủ có số',
  map: [['Vòng tay của người đã đăng nhập', 'Biết bạn là ai (authentication)'], ['Số tủ viết trên phiếu', 'ID trong đường dẫn hoặc thân yêu cầu'], ['Sổ ghi tủ nào của ai', 'Cột owner_id trong database'], ['Lần nào mở cũng tra sổ', 'Kiểm quyền từng đối tượng (chống BOLA)']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Bé gửi cặp ở tủ 12. Có bạn sửa số trên phiếu của mình thành 12 để lấy cặp của bé. Nên lần nào mở, cô cũng lật sổ xem tủ đó ghi tên ai. Không phải tên bạn thì cô không mở.',
  kid: ['Bạn ấy đeo vòng tay thật mà, sao cô không mở ạ?',
    ['Vòng tay chỉ nói bạn ấy là ai. Tủ này ghi tên bé, nên bạn ấy không mở được.', '“Đúng rồi, đồ của ai người nấy lấy!”'],
    ['Vì authentication thì đạt, nhưng authorization trên đúng object đó thì không.', '“Ót-then là ai ạ?” Đúng, nhưng Na chỉ cần nghe: biết tên bạn rồi vẫn phải xem tủ của ai.'],
    ['Vì vòng tay của bạn ấy là đồ giả, cô nhìn kỹ một chút là thấy khác màu.', '“Nhưng bạn ấy vào cửa đàng hoàng mà?” Vòng là vòng thật. Cái sai là số tủ, nên phải tra sổ.']],
  gaps: [
    ['Đặt số tủ thật dài, thật khó đoán thì hết lo chưa ạ?', 'Chưa. Đoán thì khó hơn, nhưng số vẫn lộ qua ảnh chụp hay tin nhắn. Không tra sổ thì ai có số cũng mở được.', 'Chọn “Xem vòng tay” và “Số khó đoán”, rồi bấm “Đổi số trên phiếu”.'],
    ['Sao cô bảo “không thấy tủ” mà không bảo “tủ của người khác”?', 'Nói vậy là mách cho bạn ấy biết tủ đó đang có đồ. Cứ nói không thấy thì chẳng dò được gì.', 'Chọn “Tra thêm sổ”, bấm “Đổi số trên phiếu”.'],
    ['Cô tra sổ một lần lúc vào cửa thôi được không?', 'Không. Phiếu sau có thể ghi số khác. Mỗi lần mở là một lần hỏi lại: tủ này của ai.'],
  ],
  when: ['Mọi API nhận ID từ ngoài vào: xem, sửa, xóa', 'Tệp tải về, hóa đơn, ảnh: cũng là đồ có chủ', 'ID nằm trong thân yêu cầu hoặc cả danh sách ID'],
  cost: ['Câu hỏi nào vào kho cũng thêm điều kiện chủ, cần index đúng cột', 'Rất dễ sót một chỗ, nên gom vào một lớp dùng chung', 'Phải viết test cho từng API: A gọi đồ của B thì bị từ chối'],
  numbers: [['Hạng trong OWASP API Top 10', 'Số 1 (2023)'], ['Trả lời khi không phải chủ', '404 hoặc 403'], ['Phần ngẫu nhiên của UUIDv4', '122 bit']],
  say: 'Đăng nhập chỉ cho biết ai đang gọi. Với mỗi ID từ ngoài vào, tôi lọc theo chủ ngay trong câu hỏi kho (id và owner_id), không ra dòng nào thì trả 404. Tôi gom việc này vào một lớp dùng chung, kèm test “A gọi đồ của B”. UUID chỉ làm khó đoán, không thay cho việc kiểm.',
  deep: [
    ['Trả 403 hay 404?', '404 giấu luôn chuyện món đồ có tồn tại, hợp khi riêng việc nó có thật đã là thông tin. 403 rõ hơn khi người gọi vốn biết nó có, ví dụ đồng nghiệp xem được mà không sửa được. Chọn 404 thì nội dung và thời gian trả lời phải giống lúc không có thật, nếu không vẫn dò ra.'],
    ['Đổi hết sang UUID thì đủ chưa?', 'Chưa. UUID lộ qua nhật ký, ảnh chụp, link chia sẻ, hoặc chính một API danh sách khác trả ra. Nó chỉ làm chậm việc dò hàng loạt. UUIDv7 còn chứa thời điểm tạo, càng không nên coi là bí mật.'],
    ['Đã kiểm chủ rồi mà vẫn hở thì thường ở đâu?', 'Ở đồ lồng nhau: kiểm chủ của đơn nhưng quên kiểm tệp đính kèm có thuộc đơn đó không. Hoặc kiểm ở một câu rồi sửa ở câu khác, giữa chừng tủ đổi chủ. Cách chắc là đưa điều kiện chủ vào chính lệnh UPDATE rồi xem sửa được mấy dòng.'],
  ],
  quiz: [
    { q: 'Khách đã đăng nhập, xem đơn 1042 của mình. Đổi thành 1043 thì thấy đơn người khác. Sửa ở đâu?', a: ['Bắt đăng nhập lại trước khi xem đơn', 'Lọc theo chủ đơn ngay ở câu hỏi kho', 'Giấu số đơn trên màn hình của app'], ok: 1, why: 'Đăng nhập đã đúng, cái thiếu là hỏi đơn này của ai. Đăng nhập lại thì vẫn là người đó. Giấu số trên màn hình thì khách vẫn sửa được yêu cầu gửi đi.' },
    { q: 'Team đổi ID sang UUID rồi bỏ việc kiểm chủ. Một link hóa đơn bị chuyển tiếp nhầm. Chuyện gì xảy ra?', a: ['Ai đăng nhập và có link đều xem được', 'Link hỏng vì UUID gắn với từng người', 'Chỉ chủ xem được vì UUID khó đoán'], ok: 0, why: 'Khó đoán không có nghĩa là được phép. UUID chỉ là một con số dài, không ghi chủ là ai và không gắn với tài khoản nào. Không ai kiểm thì có số là qua.' },
    { q: 'API mở nhiều tủ nhận danh sách 12, 13, 14. Người gọi chỉ là chủ tủ 12. Kiểm thế nào là đúng?', a: ['Kiểm tủ đầu tiên, đúng thì mở cả ba', 'Kiểm vai khách, đúng vai thì mở cả ba', 'Kiểm từng tủ, không mở tủ của người khác'], ok: 2, why: 'Mỗi ID là một món có chủ riêng, phải kiểm từng cái. Kiểm cái đầu thì hai cái sau lọt. Vai “khách” thì ai cũng có, không nói được tủ nào của ai.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, W = 1.24, H = 1.42, LX = .1, LZ = -1.3, F = LZ + .45;
    k.platform(11, 4.6, '#f6e2c4', Y);
    // Dãy tủ 2 hàng 4 cột, rỗng thật bên trong
    const at = i => [LX + (i % 4 + .5) * W, Y + .14 + (i < 4 ? 1.5 : .5) * H], shell = [[G.box(W * 4 + .16, H * 2 + .2, .08, .03), C.navy, LX + W * 2, Y + H + .12, LZ - .42], [G.box(W * 4 + .3, .14, 1.08, .04), C.mint, LX + W * 2, Y + H * 2 + .24, LZ]];
    for (let i = 0; i < 5; i++) shell.push([G.box(.09, H * 2 + .2, .9, .02), C.blue, LX + i * W, Y + H + .12, LZ]);
    for (let i = 0; i < 3; i++) shell.push([G.box(W * 4 + .1, .09, .9, .02), C.blue, LX + W * 2, Y + .14 + i * H, LZ]);
    const door = (c, x = 0, y = 0, z = 0) => [[G.box(W - .1, H - .1, .07, .04), c, x, y, z], [G.box(.07, .26, .06, .02), C.dark, x + W * .36, y - .24, z + .05]];
    for (let i = 0; i < 8; i++) if (i !== 1 && i !== 2) shell.push(...door(C.white, at(i)[0], at(i)[1], F));
    k.build(shell);
    const SEQ = [11, 12, 13, 14, 15, 16, 17, 18], RND = ['t4Wm', 'k7Qz', 'x9Fe', 'b2Ra', 'h5Tn', 'v8Lc', 'n3Yd', 'q6Pj'];
    const nums = SEQ.map((n, i) => { const s = k.sign(n, 1.06, .7, { bg: 'none' }); s.position.set(at(i)[0], at(i)[1] + .16, F + .045); return s; });
    // Cửa tủ An (vàng) và tủ Chi (hồng) có bản lề
    const hinged = (i, c) => { const g = k.build(door(c, W / 2 - .05)); g.position.set(at(i)[0] - W / 2 + .05, at(i)[1], F); g.add(nums[i]); nums[i].position.set(W / 2 - .05, .16, .045); return g; };
    const dA = hinged(1, C.yellow), dB = hinged(2, C.pink);
    const bag = k.build([[G.box(.56, .64, .34, .14), C.yellow, 0, .32, 0], [G.box(.4, .28, .12, .06), C.orange, 0, .22, .2], [G.torus(.12, .035), C.woodDark, 0, .68, 0]]);
    const bear = k.build([[G.sph(.27), C.woodDark, 0, .26, 0], [G.sph(.16), C.wood, 0, .26, .15], [G.sph(.22), C.woodDark, 0, .63, 0], [G.sph(.09), C.woodDark, -.16, .81, 0], [G.sph(.09), C.woodDark, .16, .81, 0], [G.sph(.09), C.wood, 0, .59, .17], [G.sph(.032, 8), C.dark, -.08, .69, .19], [G.sph(.032, 8), C.dark, .08, .69, .19], [G.sph(.1), C.woodDark, -.25, .32, .1], [G.sph(.1), C.woodDark, .25, .32, .1], [G.box(.2, .09, .06, .03), C.pink, 0, .45, .2]]);
    const inA = [at(1)[0], at(1)[1] - .56, LZ], inB = [at(2)[0], at(2)[1] - .56, LZ];
    // Quầy của máy chủ và cuốn sổ chủ tủ
    const desk = k.build([[G.box(1.5, .86, .8, .08), C.white, 0, .43, 0], [G.box(1.66, .1, .94, .04), C.wood, 0, .9, 0], [G.box(1.2, .4, .03, .02), C.mint, 0, .43, .41]]); desk.position.set(-1.25, Y, .3);
    const guard = k.person(C.mint, { hat: 'cap', hatColor: C.navy }); guard.position.set(-1.25, Y + .5, -.4);
    const book = k.build([[G.box(1.95, 1.72, .1, .05), C.wood, 0, 2.12, 0], [G.cyl(.05, .05, 2.4, 10), C.woodDark, -.8, 1.2, -.07], [G.cyl(.05, .05, 2.4, 10), C.woodDark, .8, 1.2, -.07]]); book.position.set(-3, Y, -1.5); book.rotation.y = .12;
    const page = k.sign('', 1.74, 1.5, { bg: '#fff6df' }); book.add(page); page.position.set(0, 2.12, .07);
    // An, phiếu và câu trả lời
    const an = k.person(C.yellow, { hair: '#4b2f2a' }); an.position.set(-4.65, Y, .5); an.rotation.y = .8;
    k.build([[G.torus(.27, .05), C.mint, -4.65, Y + .34, .5, { rx: Math.PI / 2 }]]);
    const slip = k.sign('', 1.5, 1.2, { bg: C.yellow }), res = k.sign('', 1.5, 1.05, { bg: C.white }), SL = [-3.45, .95, 1.5], DK = [-1.25, .98, 1.2];
    const eq = k.label(book, 'Chi khác An', { y: 3.5, tone: 'hot' }).show(false), stolen = k.label(bear, 'Đồ của Chi', { y: 1, tone: 'hot' }).show(false), wire = k.path([[-1.25, 1.5, .3], [at(2)[0], at(2)[1], F + .2]], { lift: .9 }), wireA = k.path([[-1.25, 1.5, .3], [at(1)[0], at(1)[1], F + .2]], { lift: .9 });

    let mode = 'no', id = 'seq', open = 0, wrong = 0, look = 0;
    const own = () => id === 'seq' ? 12 : 'k7Qz', his = () => id === 'seq' ? 13 : 'x9Fe';
    k.explain(an, 'An đã đăng nhập', 'vòng tay thật. Máy chủ biết chắc đây là An.', { y: 1.36, tone: 'good' });
    k.explain(desk, 'Máy chủ', () => mode === 'no' ? 'thấy vòng tay thật là mở, không hỏi tủ của ai.' : 'xem vòng tay, rồi tra sổ xem tủ này của ai.', { y: -.45, z: .9 });
    const bl = k.explain(book, 'Sổ chủ tủ', () => mode === 'no' ? 'có đó mà không ai mở ra xem.' : 'mỗi ngăn một chủ. Lần nào mở tủ cũng tra.', { y: 3.08 });
    k.explain(dA, 'Của An', () => `mã ${own()}. An thuê ngăn này nên mở được.`, { x: W / 2 - .45, y: 1.05, tone: 'yel' });
    k.explain(dB, 'Của Chi', () => `mã ${his()}. Chi cất con gấu bông trong này.`, { x: W / 2 + .5, y: 1.05 });
    const stats = () => { k.stat('open', open, open > wrong ? 'good' : ''); k.stat('look', look); k.stat('bad', wrong, wrong ? 'bad' : ''); };
    const list = (mark = '') => page.set([[own(), 'An'], [his(), 'Chi'], [id === 'seq' ? 14 : 'b2Ra', 'Bình']].map(r => (r[1] === mark ? '▸ ' : '') + r.join(': ')).join('\n'), mark ? C.yellow : '#fff6df');
    const put = (o, p, s = 1) => { o.position.set(...p); o.scale.setScalar(s); };
    const reset = () => {
      open = wrong = look = 0; dA.rotation.y = dB.rotation.y = guard.rotation.y = 0; put(bag, inA, .95); put(bear, inB, .95); put(slip, SL); put(res, DK); res.visible = false; slip.visible = true;
      slip.set('Mở tủ\n' + own()); list(); eq.show(false); stolen.show(false); nums.forEach((s, i) => s.set((id === 'seq' ? SEQ : RND)[i])); k.state(dB, null); stats();
    };
    const rewrite = async (n, bg) => { await k.tween(220, t => slip.scale.set(1 - t, 1, 1)); slip.set('Mở tủ\n' + n, bg); await k.tween(260, t => slip.scale.set(Math.max(t, .01), 1, 1)); await k.wait(350); };
    const go = async () => { slip.visible = true; put(slip, SL); await k.hop(slip, { x: DK[0], y: DK[1], z: DK[2] }, .7, 700); };
    const back = async t => { slip.visible = false; res.set(t); res.visible = true; put(res, DK); await k.hop(res, { x: SL[0], y: SL[1], z: SL[2] }, .7, 700); };
    const check = async (who, ok) => { look++; stats(); list(who); guard.rotation.y = -1.1; if (!ok) eq.show(true); await k.wait(1100); eq.show(false); guard.rotation.y = 0; list(); };
    const unlock = async (d, w) => { slip.visible = false; await k.send(w, { color: d === dB ? C.red : C.mint, speed: 9, size: .16 }); open++; await k.move(d, { ry: -1.85 }, 550, k.ease.back); };
    const mine = () => k.run(async () => {
      reset(); k.note('An gửi phiếu mở đúng tủ mình thuê.'); await go();
      if (mode === 'own') { k.note(`Sổ ghi tủ ${own()} của An. Khớp.`); await check('An', true); }
      await unlock(dA, wireA); stats(); k.note(mode === 'own' ? 'Đúng chủ nên mở. Khách thật không thấy phiền.' : 'Mở được. Nhưng chưa ai hỏi tủ này của ai.', mode === 'own' ? 'good' : '');
    });
    const swap = () => k.run(async () => {
      reset();
      if (id === 'rnd') { k.note('An đoán bừa một mã khác. Chẳng có tủ nào như vậy.'); await rewrite('a1Bc'); await go(); await back('404\nkhông thấy'); await k.wait(400); res.visible = false; slip.visible = true; put(slip, SL); }
      k.note(id === 'seq' ? 'An sửa số 12 thành 13 ngay trên phiếu của mình.' : 'Chi lỡ gửi ảnh chụp có mã tủ. An chép lại.'); await rewrite(his(), C.pink); await go();
      if (mode === 'own') {
        k.note(`Vòng tay là của An. Sổ ghi tủ ${his()} của Chi.`); await check('Chi', false); await back('404\nkhông thấy');
        k.note(id === 'seq' ? 'Không mở, cũng không mách tủ 13 có thật.' : 'Mã lộ rồi vẫn không mở: An không phải chủ.', 'good'); return;
      }
      k.note('Vòng tay thật, đúng là An. Máy chủ cho mở luôn.'); await k.wait(500); k.state(dB, 'hot'); await unlock(dB, wire); wrong++; stats(); stolen.show(true);
      await k.hop(bear, { x: -3.05, y: Y, z: 1.95 }, 1.6, 900); k.note(id === 'seq' ? 'An cầm gấu bông của Chi. Chỉ vì đổi một con số.' : 'Mã khó đoán chỉ làm chậm. Lộ mã là mất đồ.', 'bad');
    });
    const setup = () => { const g = mode === 'no' ? 'ghost' : null; k.state(book, g); page.visible = !g; bl.text(g ? 'Sổ không ai xem' : 'Sổ chủ tủ'); k.run(async () => reset()); };
    setup();

    return {
      fit: { center: [0, 1.5, 0], box: [10.5, 3.7, 3.6], az: .1, pol: 1.12, tall: { box: [10.6, 3.5, 2.6], az: .06, pol: 1.1 } },
      stats: [['open', 'Tủ đã mở'], ['look', 'Lần tra sổ'], ['bad', 'Mở tủ người khác']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Xem vòng tay'], ['own', 'Tra thêm sổ']], value: 'no' },
        { type: 'btn', id: 'swap', label: 'Đổi số trên phiếu', main: true },
        { type: 'btn', id: 'mine', label: 'Mở tủ mình' },
        { type: 'seg', id: 'id', label: 'Kiểu số tủ', options: [['seq', 'Số thứ tự'], ['rnd', 'Số khó đoán']], value: 'seq' },
      ],
      hello: 'An thuê tủ 12. Bấm “Đổi số trên phiếu” xem.',
      on(i, v) {
        if (i === 'mode') { mode = v; setup(); k.note(v === 'own' ? 'Giờ lần nào mở cũng tra sổ. Đổi số lại xem.' : 'Chỉ cần đăng nhập là mở. Đổi số trên phiếu xem.'); }
        if (i === 'id') { id = v; setup(); k.note(v === 'rnd' ? 'Số tủ giờ là mã ngẫu nhiên (vẽ rút gọn), đoán mò rất khó.' : 'Số tủ đánh theo thứ tự, ai cũng đoán được số bên cạnh.'); }
        if (i === 'swap') swap(); if (i === 'mine') mine();
      },
      tick(dt, t) { an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
