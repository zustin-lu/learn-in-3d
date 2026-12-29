export default {
  real: 'Thư giới thiệu của bưu điện',
  map: [['Bưu điện quen mặt cả phố', 'Nơi xác nhận danh tính (IdP)'], ['Lá thư có đóng dấu', 'ID token (JWT có chữ ký)'], ['Thư ghi “gửi: Tủ Nhỏ”, còn hạn', 'aud và exp'], ['Số hẹn riêng của lần này', 'nonce, chống đem thư cũ ra dùng lại']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Ba tiệm giữ ba cuốn sổ mật khẩu, mất một cuốn là mệt. Giờ bưu điện nhìn mặt bé rồi viết thư có dấu, ghi gửi tiệm nào, dùng tới mấy giờ. Tiệm chỉ xem thư, khỏi giữ mật khẩu.',
  kid: ['Sao tiệm tin lá thư mà không hỏi mật khẩu nữa ạ?',
    ['Vì con dấu đó chỉ bưu điện có, trên thư ghi đúng tên tiệm và còn hạn.', '“À, giống cô giáo ký vào sổ liên lạc!”'],
    ['Vì ID token có chữ ký của identity provider, đúng aud và chưa quá exp.', '“Ai-đi tô-cần là ai ạ?” Đúng, nhưng Na chỉ cần nghe về con dấu và tên tiệm ghi trên thư.'],
    ['Vì ai cầm được thư thì chắc là người tốt, nên tiệm khỏi phải xem kỹ.', '“Kẻ trộm nhặt được thư thì sao ạ?” Tiệm vẫn phải xem dấu, tên tiệm, hạn và số hẹn của lần này.']],
  gaps: [
    ['Đưa lá thư viết cho tiệm khác thì sao ạ?', 'Dấu thật nhưng sai tên tiệm nên không nhận. Bỏ qua cái tên thì ai có thư của bé ở tiệm kia cũng giả làm bé được.', 'Chọn “Thư giới thiệu”, bấm “Đưa thư tiệm khác”.'],
    ['Bưu điện đóng cửa thì sao ạ?', 'Thì chưa ai vào thêm được tiệm nào. Người đang ở trong thì vẫn ở. Nên phải chọn bưu điện hiếm khi nghỉ.'],
    ['Bình nghỉ việc thì có phải đi báo từng tiệm không?', 'Không. Khóa tên ở bưu điện là hết thư mới. Tiệm nào lỡ cho Bình vào rồi thì phải chờ hết giờ, hoặc được bưu điện báo.', 'Bấm “Bình nghỉ việc” ở cả hai chế độ.'],
  ],
  when: ['Nhân viên dùng nhiều app, cần khóa ở một chỗ', 'Khách công ty đòi đăng nhập bằng tài khoản của họ', 'App mới, không muốn tự giữ mật khẩu và lớp khóa thứ hai'],
  cost: ['Nơi xác nhận sập hoặc khóa nhầm thì không ai đăng nhập được', 'Phải kiểm đủ chữ ký, iss, aud, exp, nonce. Sót một cái là hở', 'Khóa một nơi chưa tắt ngay phiên đang mở ở từng app'],
  numbers: [['Hạn của ID token, thường gặp', '~1 giờ'], ['Nhận ra một người bằng', 'iss + sub'], ['Du di lệch đồng hồ, thường gặp', '1 tới 5 phút']],
  say: 'Tôi dùng OIDC, luồng authorization code kèm PKCE, để IdP lo mật khẩu và MFA. App kiểm chữ ký, iss, aud, exp, nonce rồi tự phát phiên riêng, nhận người bằng iss + sub. Đổi lại phải phụ thuộc IdP, và khóa ở IdP chưa tắt phiên đang mở, nên cần phiên ngắn hoặc back-channel logout.',
  deep: [
    ['Sao không dùng email để nhận ra người dùng?', 'Email đổi được, và địa chỉ cũ có thể cấp lại cho người khác. Cặp iss + sub thì cố định. Tự gộp tài khoản theo email cũng nguy hiểm: IdP chưa xác minh email thì người lạ khai địa chỉ của bạn là vào được. Phải xem email_verified và bắt chủ cũ đăng nhập trước khi gộp.'],
    ['ID token khác access token chỗ nào?', 'ID token viết cho app, để biết ai vừa đăng nhập, nên aud là client_id của app. Access token viết cho API, để được gọi. Đem ID token đi gọi API là sai: API không phải người nhận, và trong đó không nói người này đã cho phép việc gì.'],
    ['Khóa nhân viên ở IdP rồi, sao họ vẫn vào được?', 'Vì app đã phát phiên riêng từ lần đăng nhập trước, sống theo hạn của app. Cách chữa: phiên ngắn rồi quay lại hỏi IdP, nhận back-channel logout, dùng SCIM để khóa luôn tài khoản bên app. Access token dạng JWT cũng còn dùng được tới khi hết hạn.'],
  ],
  quiz: [
    { q: 'Tủ Nhỏ nhận một ID token: chữ ký đúng của Google, còn hạn, nhưng aud là mã của một app khác. Làm gì?', a: ['Nhận, vì chữ ký đúng là của Google', 'Từ chối, vì thư viết cho app khác', 'Nhận, rồi nhắc app kia sửa lại aud'], ok: 1, why: 'Chữ ký chỉ nói Google đã viết thư này. Nhận thư của app khác thì chủ app đó đem token khách của họ sang đăng nhập bên bạn được. App kia cũng không sai: với họ, aud đó là đúng.' },
    { q: 'Khách đổi email bên Google. Lần sau đăng nhập thì thấy tài khoản trống trơn. Lỗi ở đâu?', a: ['App tìm khách theo email, không theo sub', 'Google cấp sub mới sau khi đổi email', 'ID token hết hạn nên app tạo khách mới'], ok: 0, why: 'sub giữ nguyên khi đổi email. App tra theo email nên không thấy người cũ, tưởng khách mới. Token hết hạn thì phải bị từ chối, không sinh ra tài khoản nào.' },
    { q: 'Công ty khóa tài khoản Bình ở IdP lúc 9:00. Lúc 9:20 Bình vẫn đang dùng app. Vì sao?', a: ['IdP cần một ngày mới khóa xong', 'Chữ ký trên thư cũ vẫn còn đúng', 'Phiên do app tự phát vẫn còn hạn'], ok: 2, why: 'Đăng nhập xong, app dùng phiên của chính nó và không hỏi lại IdP. Khóa ở IdP chặn ngay lần đăng nhập mới. Còn thư chỉ được xem một lần lúc đăng nhập, nên chữ ký không phải lý do.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, SX = [-1.3, 1.45, 4.2], SN = ['Tủ Nhỏ', 'Tiệm giặt', 'Căng tin'], PX = -4.25, Z = -1.05, FR = 1.35;
    k.platform(11.6, 4.5, '#f0e2cb', Y); k.build([[G.box(11.2, .03, 1.1, .01), '#e2cfae', 0, Y + .01, FR]]);
    // Ba tiệm: cùng khung nhà, khác món đồ trên mái
    const house = (c, top) => k.build([[G.box(2.3, 1.75, 1.3, .06), C.white, 0, .88, 0], [G.box(2.5, .16, 1.6, .05), c, 0, 1.8, .05], [G.box(1.05, .55, .5, .05), C.wood, -.52, .28, .82], [G.box(1.12, .07, .58, .02), C.woodDark, -.52, .58, .82], [G.box(.98, 1.5, .06, .03), c, .56, .78, .64], ...[0, 1, 2, 3, 4, 5, 6].map(i => [G.box(.33, .05, .5, .02), i % 2 ? '#ffffff' : c, -1 + i * .333, 1.62, .88, { rx: .42 }]), ...top]);
    const shops = [
      house(C.mint, [[G.box(1.3, .86, .5, .05), C.blue, 0, 2.3, 0], ...[0, 1, 2, 3, 4, 5].map(i => [G.box(.36, .34, .06, .02), i === 1 ? C.yellow : C.white, -.41 + (i % 3) * .41, i < 3 ? 2.5 : 2.11, .26])]),
      house(C.sky, [[G.box(.95, .95, .6, .08), C.white, 0, 2.34, 0], [G.torus(.28, .06), C.steel, 0, 2.28, .31], [G.cyl(.26, .26, .04), C.blue, 0, 2.28, .3, { rx: Math.PI / 2 }], [G.box(.7, .1, .03, .01), C.gray, 0, 2.7, .31]]),
      house(C.orange, [[G.lathe([[0, 0], [.26, 0], [.3, .08], [.58, .46], [.52, .46], [.26, .14], [0, .14]]), C.white, 0, 1.88, 0], [G.cyl(.5, .5, .05), C.yellow, 0, 2.27, 0], [G.torus(.26, .05), C.paper, .05, 2.32, .05, { rx: Math.PI / 2 }], [G.cyl(.028, .028, 1.1, 8), C.woodDark, .2, 2.6, 0, { rz: -.7 }], [G.cyl(.028, .028, 1.1, 8), C.woodDark, .3, 2.55, .1, { rz: -.82 }]])];
    shops.forEach((s, i) => s.position.set(SX[i], Y, Z));
    // Bưu điện: mái tím, đồng hồ, khe bỏ thư
    const post = k.build([[G.box(2.3, 2, 1.4, .06), C.white, 0, 1, 0], [G.roof(2.7, .75, 1.8), C.purple, 0, 2.38, 0], [G.cyl(.25, .25, .08), C.yellow, 0, 1.62, .7, { rx: Math.PI / 2 }], [G.cyl(.2, .2, .1), C.paper, 0, 1.62, .7, { rx: Math.PI / 2 }], [G.box(.035, .16, .03, .01), C.dark, 0, 1.68, .76], [G.box(.12, .035, .03, .01), C.dark, .05, 1.61, .76], [G.box(1.5, .62, .5, .05), C.purple, 0, .31, .92], [G.box(1.6, .08, .6, .02), C.paper, 0, .65, .92], [G.box(1.4, .68, .06, .03), C.navy, 0, .98, .69], [G.box(.12, 1.95, .12, .03), C.purple, -.98, 1, .74], [G.box(.12, 1.95, .12, .03), C.purple, .98, 1, .74]]); post.position.set(PX, Y, Z);
    const clerk = k.person(C.purple, { hat: 'cap', hatColor: C.navy }); clerk.scale.setScalar(.8); clerk.position.set(PX + .1, Y + .3, Z + .8);
    // Cửa sáng theo người vào, sổ mật khẩu, chìa, thư
    const doors = k.many(G.box(.82, 1.32, .05, .03), 3, { glow: true }), books = k.many([[G.box(.5, .62, .16, .03), C.orange, 0, .31, 0], [G.box(.44, .56, .02, .01), '#fff6df', 0, .31, .085], [G.torus(.075, .024), C.woodDark, 0, .42, .1], [G.box(.04, .2, .02, .006), C.woodDark, 0, .25, .1]], 3);
    const keys = k.many([[G.torus(.14, .05), C.yellow, 0, .2, 0], [G.box(.075, .36, .07, .02), C.yellow, 0, -.1, 0], [G.box(.14, .06, .06, .01), C.yellow, .07, -.24, 0], [G.box(.1, .06, .06, .01), C.yellow, .06, -.13, 0]], 5);
    const mail = k.many([[G.box(.56, .4, .05, .02), '#fff6df', 0, .2, 0], [G.cyl(.09, .09, .05, 16), C.purple, 0, .2, .03, { rx: Math.PI / 2 }]], 3);
    const letter = k.sign('', 2.5, 2.15, { bg: '#fffaf0' }), seal = k.build([[G.cyl(.2, .2, .06, 20), C.purple, 0, 0, 0, { rx: Math.PI / 2 }], [G.torus(.13, .025), '#cdc2e6', 0, 0, .04]]); letter.add(seal); seal.position.set(1.08, -.9, .03);
    const lock = k.build([[G.box(.8, .66, .26, .08), C.yellow, 0, .33, 0], [G.torus(.25, .07, Math.PI), C.steel, 0, .64, 0, { f: 'metal' }], [G.cyl(.08, .08, .05, 16), C.dark, 0, .36, .13, { rx: Math.PI / 2 }]]); lock.position.set(PX, Y + .75, Z + 1.15);
    const binh = k.person(C.yellow, { hair: '#4b2f2a' }), thief = k.person(C.dark, { hat: 'cap', hatColor: '#23211f' });
    const nb = k.label(binh, 'Bình', { y: 1.2, tone: 'yel' }), nt = k.label(thief, 'Kẻ gian', { y: 1.2, tone: 'hot' });

    let mode = 'own', into = 0, bad = 0;
    const OFF = '#7d6a55', bookAt = i => [SX[i] - .52, Y + .62, Z + .82];
    SN.forEach((n, i) => k.explain(shops[i], n, () => mode === 'own' ? 'giữ một cuốn sổ mật khẩu riêng. Lộ sổ là lộ khách.' : 'không giữ mật khẩu nào. Chỉ xem thư: dấu, tên tiệm, hạn, số hẹn.', { y: 3.05 }));
    const pl = k.explain(post, 'Bưu điện', () => mode === 'own' ? 'chưa ai nhờ tới. Tiệm nào cũng tự giữ mật khẩu.' : 'nơi duy nhất xem mặt. Viết thư riêng cho từng tiệm.', { y: 3.05 });
    const stats = () => { k.stat('keep', mode === 'own' ? 3 : 1, mode === 'own' ? 'bad' : 'good'); k.stat('in', into); k.stat('bad', bad, bad ? 'bad' : ''); };
    const lamp = (i, c) => doors.set(i, SX[i] + .56, Y + .78, Z + .69).color(i, c);
    const stand = (o, x) => { o.position.set(x, Y, FR); o.rotation.y = .3; };
    const walk = async (o, x, ms = 650) => { o.rotation.y = x > o.position.x ? 1.35 : -1.35; await k.move(o, { x }, ms); o.rotation.y = .3; };
    const toss = (m, i, a, b, ms = 450) => k.tween(ms, t => m.set(i, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * .6, a[2] + (b[2] - a[2]) * t));
    const hand = o => [o.position.x + .3, Y + 1, FR + .15];
    const show = (o, l, b) => { o.visible = b; l.show(b); };
    const reset = () => {
      into = bad = 0; for (let i = 0; i < 3; i++) { lamp(i, OFF); mode === 'own' ? books.set(i, ...bookAt(i)).color(i, '#ffffff') : books.hide(i); mail.hide(i); }
      for (let i = 0; i < 5; i++) keys.hide(i); letter.visible = lock.visible = false; stand(binh, -2.75); nb.text('Bình'); show(binh, nb, true); show(thief, nt, false); stats();
    };
    const enter = (i, c = C.mint) => { lamp(i, c); if (c === C.red) bad++; else into++; stats(); };
    // Phóng to lá thư ra trước tiệm rồi soát từng dòng; dòng sai thì dừng
    const inspect = async (to, no) => {
      const L = ['Dấu bưu điện', 'Gửi: ' + to, 'Hạn: 9 giờ 10', 'Số hẹn: ' + (no ? 12 : 47)], n = L.length, draw = (d, x) => letter.set(L.map((s, i) => (i < d ? '✓ ' : i === d && x ? '✗ ' : '') + s).join('\n'), x ? '#f6d5cc' : '#fffaf0');
      draw(0); letter.visible = true; letter.position.set(SX[0], 1.1, FR); letter.scale.setScalar(.2); await k.move(letter, { x: SX[0] + .1, y: 1.62, z: 1.5, s: 1 }, 380, k.ease.back);
      for (let i = 0; i < n; i++) { await k.wait(300); if (i === 1 && no) { draw(1, true); await k.shake(letter, 450, .09); return; } draw(i + 1); }
      await k.wait(350); await k.move(letter, { y: 1, z: 0, s: .2 }, 260); letter.visible = false;
    };
    const visit = () => k.run(async () => {
      reset();
      if (mode === 'own') {
        k.note('Ba tiệm hỏi ba mật khẩu. Bình lười nên dùng chung một cái.');
        for (let i = 0; i < 3; i++) { await walk(binh, SX[i] - .1, i ? 620 : 450); const b = bookAt(i); await toss(keys, i, hand(binh), [b[0] + .42, b[1] + .3, b[2] + .1], 380); enter(i); }
        await k.wait(350); show(binh, nb, false); books.color(1, C.red); stand(thief, SX[1] - .5); show(thief, nt, true); k.puff([SX[1] - .5, 1.1, 0], { color: C.red, n: 10 }); k.note('Tiệm giặt để lộ sổ. Kẻ gian nhặt được mật khẩu của Bình.', 'bad'); enter(1, C.red);
        await toss(keys, 3, [SX[1] - .1, Y + .9, 0], hand(thief), 600); await k.wait(500);
        for (const i of [0, 2]) { const d = SX[i] - thief.position.x; keys.set(3, 0, 0, 0, 0); await walk(thief, SX[i], Math.abs(d) * 170); enter(i, C.red); await k.wait(250); }
        k.note('Lộ một tiệm mà mất cả ba, vì ba nơi chung một mật khẩu.', 'bad'); return;
      }
      k.note('Tủ Nhỏ đưa số hẹn 47, nhờ Bình qua bưu điện.'); await walk(binh, SX[0] - .2, 420); nb.text('Bình, số 47'); await k.wait(450); await walk(binh, PX + 1, 650);
      k.note('Bưu điện hỏi mật khẩu, nhìn mặt, rồi viết thư cho Tủ Nhỏ.'); await toss(keys, 0, hand(binh), [PX - .45, Y + .98, Z + .95]); clerk.rotation.y = .5; await k.wait(500); await toss(mail, 0, [PX + .1, Y + .8, Z + .95], hand(binh), 350); mail.hide(0); nb.text('Bình');
      await walk(binh, SX[0] - 1.8, 520); k.note('Tủ Nhỏ soát bốn dòng, đúng hết mới cho vào.'); await inspect('Tủ Nhỏ'); mail.set(0, ...bookAt(0)); enter(0);
      k.note('Hai tiệm kia: bưu điện nhớ mặt rồi, viết thư khác ngay.'); await Promise.all([1, 2].map(i => toss(mail, i, [PX + .1, Y + .9, Z + 1], bookAt(i), 700 + i * 120).then(() => enter(i))));
      await k.wait(700); k.note('Một mật khẩu, một nơi giữ. Ba tiệm không có gì để lộ.', 'good');
    });
    const wrong = () => k.run(async () => {
      reset(); if (mode === 'own') return k.note('Chưa có thư nào cả. Chọn “Thư giới thiệu” trước đã.');
      show(binh, nb, false); mail.set(1, ...bookAt(1)); stand(thief, SX[1] + .4); show(thief, nt, true); k.note('Bình từng đưa thư cho tiệm giặt. Kẻ gian lấy lá thư đó.'); await k.wait(500);
      await toss(mail, 1, bookAt(1), hand(thief), 450); await k.wait(300); mail.hide(1); k.note('Đem sang Tủ Nhỏ, xưng là Bình.'); await walk(thief, SX[0] + 2.3, 600);
      await inspect('Tiệm giặt', true); k.note('Dấu thật, nhưng thư gửi tiệm giặt. Tủ Nhỏ không nhận.', 'good');
    });
    const quit = () => k.run(async () => {
      reset(); show(binh, nb, true);
      if (mode === 'own') {
        k.note('Bình nghỉ việc. Phải đi xóa tên ở từng tiệm.'); for (const i of [0, 1]) { await k.wait(550); books.hide(i); k.puff(bookAt(i), { n: 6 }); }
        await k.wait(500); await walk(binh, SX[2], 1300); enter(2, C.red); k.note('Quên xóa ở căng tin. Nghỉ rồi Bình vẫn vào được.', 'bad'); return;
      }
      stand(binh, SX[0] - .6); enter(0); k.note('Khóa tên Bình ở bưu điện. Một chỗ là xong.'); lock.visible = true; k.pop(lock); await k.wait(900);
      await walk(binh, PX + 1.3, 600); k.note('Bưu điện không viết thư nữa. Hết đường vào tiệm mới.', 'good'); await k.shake(lock, 500, .07); await k.wait(900);
      await walk(binh, SX[0] - .1, 650); lamp(0, C.yellow); k.note('Nhưng Tủ Nhỏ đã cho vào từ trước, cửa còn mở tới khi hết giờ.'); await k.wait(1900);
      lamp(0, OFF); into = 0; stats(); k.note('Hết giờ, hoặc bưu điện báo sang, thì cửa đó mới đóng.', 'good');
    });
    const setup = () => { const g = mode === 'own' ? 'ghost' : null; k.state(post, g); clerk.visible = !g; pl.text(g ? 'Chưa nhờ ai' : 'Bưu điện'); k.run(async () => reset()); };
    setup();

    return {
      fit: { center: [0, 1.45, 0], box: [11, 3.5, 3.6], az: 0, pol: 1.14, tall: { box: [11, 3.4, 2.6], az: 0, pol: 1.12 } },
      stats: [['keep', 'Nơi giữ mật khẩu'], ['in', 'Tiệm đã vào'], ['bad', 'Vào trái phép']],
      controls: [
        { type: 'seg', id: 'mode', options: [['own', 'Sổ riêng'], ['post', 'Thư giới thiệu']], value: 'own' },
        { type: 'btn', id: 'visit', label: 'Vào ba tiệm', main: true },
        { type: 'btn', id: 'wrong', label: 'Đưa thư tiệm khác' },
        { type: 'btn', id: 'quit', label: 'Bình nghỉ việc' },
      ],
      hello: 'Mỗi tiệm một sổ mật khẩu. Bấm “Vào ba tiệm” xem.',
      on(id, v) {
        if (id === 'mode') { mode = v; setup(); k.note(v === 'post' ? 'Giờ chỉ bưu điện giữ mật khẩu. Vào ba tiệm lại xem.' : 'Tiệm nào cũng tự giữ mật khẩu. Vào ba tiệm xem.'); }
        if (id === 'visit') visit(); if (id === 'wrong') wrong(); if (id === 'quit') quit();
      },
      tick(dt, t) { binh.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
