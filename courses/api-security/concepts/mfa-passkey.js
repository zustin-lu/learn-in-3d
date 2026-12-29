export default {
  real: 'Cánh cửa có hai khóa',
  map: [['Khóa một: điều An nhớ', 'Mật khẩu'], ['Khóa hai: mã 6 số đổi mỗi 30 giây', 'TOTP (RFC 6238)'], ['Cánh cửa giả dựng bên đường', 'Trang giả để lừa (phishing)'], ['Chìa trong điện thoại, khớp một cửa', 'Passkey (WebAuthn), gắn với tên miền']],
  plain: 'Kẻ trộm biết mật khẩu của bé thì vẫn thiếu món thứ hai bé đang cầm. Nhưng cửa giả dụ bé đọc số ra là mất. Còn chìa nằm trong điện thoại chỉ khớp cửa thật, gặp cửa giả thì không xoay.',
  kid: ['Cửa giả vẽ giống y cửa thật, sao chìa lại biết ạ?',
    ['Chìa không nhìn hình vẽ. Nó chỉ khớp đúng ổ của cửa thật, cửa lạ thì đứng im.', '“Vậy con có bị lừa thì chìa cũng không bị lừa!”'],
    ['Passkey gắn với đúng tên miền, nên trang phishing không xin được chữ ký nào.', '“Phít-sinh là gì ạ?” Đúng, nhưng Na chỉ cần biết: chìa nào khớp ổ nấy.'],
    ['Vì điện thoại chụp hình cánh cửa rồi so từng nét, thấy khác là báo cho bé.', '“Kẻ gian vẽ giống hệt thì sao ạ?” Giống mấy cũng vẽ được. Vì vậy chìa không so hình, nó chỉ xem có đúng địa chỉ cửa không.']],
  gaps: [
    ['Mã đổi mỗi 30 giây rồi, sao kẻ gian vẫn vào được ạ?', 'Bé đọc mã cho cửa giả, kẻ gian chạy ngay sang cửa thật gõ lại khi mã còn đúng.', 'Chọn “Thêm mã 6 số”, bấm “Gặp trang giả”.'],
    ['Mất điện thoại là mất luôn chìa ạ?', 'Chìa thường được cất thêm một bản khóa kín để máy mới lấy lại. Chắc hơn nữa thì làm sẵn hai chìa ở hai chỗ.'],
    ['Kẻ trộm cầm được điện thoại của con thì sao ạ?', 'Điện thoại còn đòi vân tay, khuôn mặt hoặc số mở máy rồi mới chịu đưa chìa ra.', 'Chọn “Passkey”, bấm “Gặp trang giả” xem chìa đứng im trước cửa giả.'],
  ],
  when: ['Tài khoản quản trị và nhân viên: bắt buộc, không cho bỏ qua', 'Khách có tiền trong ví hoặc gửi đồ giá trị', 'Trước việc nhạy cảm: đổi email, rút tiền, thêm thiết bị'],
  cost: ['Phải có đường khôi phục, và đường đó hay là chỗ yếu nhất', 'Thêm một bước nên sẽ có khách bỏ dở lúc đăng nhập', 'Chạy song song passkey với cách cũ trong một thời gian dài'],
  numbers: [['Mã TOTP đổi mỗi', '30 giây'], ['Mã 6 số có', '1 triệu khả năng'], ['Với passkey, máy chủ chỉ giữ', 'khóa công khai']],
  say: 'Người ta dùng lại mật khẩu nên nó sớm muộn cũng lộ. TOTP chặn được mật khẩu lộ, nhưng trang giả vẫn xin được mã. Passkey ký theo tên miền nên trang giả không lấy được gì, máy chủ cũng chỉ giữ khóa công khai. Đổi lại phải làm đường khôi phục thật chặt, vì kẻ gian sẽ chuyển sang đó.',
  deep: [
    ['Vì sao TOTP bị trang giả lừa mà passkey thì không?', 'Mã TOTP là thứ người đọc ra được, trang giả đứng giữa chỉ việc chuyển tiếp khi mã còn hạn. Với passkey, trình duyệt tự gắn origin đang mở vào phần được ký và chỉ dùng khóa đúng RP ID. Ở trang giả không có khóa nào khớp nên chẳng có gì để chuyển tiếp.'],
    ['Máy chủ phải kiểm gì khi nhận một lần đăng nhập bằng passkey?', 'Kiểm challenge đúng cái vừa phát và chưa dùng, origin và RP ID khớp, có cờ user verification nếu xem passkey là đủ hai yếu tố, rồi mới kiểm chữ ký bằng khóa công khai đã lưu. Hay sót nhất là quên so origin, hoặc cho dùng lại challenge.'],
    ['Bật passkey rồi thì còn hở chỗ nào?', 'Ở đường lùi: trang giả dụ khách chọn cách đăng nhập cũ, hoặc kẻ gian chiếm SIM khi “quên mật khẩu” chỉ cần SMS. Khôi phục phải chặt ngang lúc đăng nhập, có báo tin cho chủ và hoãn việc nhạy cảm một thời gian. Ngoài ra, phiên bị trộm sau khi đăng nhập thì passkey không cứu được.'],
  ],
  quiz: [
    { q: 'Trang khác bị lộ kho mật khẩu, nhiều khách dùng lại đúng mật khẩu đó ở Tủ Nhỏ. Cách nào chặn được?', a: ['Bắt mọi người đổi mỗi tháng', 'Đòi thêm mã 6 số lúc đăng nhập', 'Ẩn email trên trang cá nhân'], ok: 1, why: 'Kẻ gian có mật khẩu mà thiếu mã nên kẹt lại. Đổi hằng tháng thì khách chỉ thêm số vào đuôi, mà trong tháng đó vẫn vào được. Ẩn email không ích gì vì danh sách lộ đã kèm email.' },
    { q: 'Nhân viên gõ mật khẩu và mã TOTP vào trang giả. Chuyện gì dễ xảy ra nhất?', a: ['Mã hết hạn trước khi kịp dùng', 'Máy chủ biết mã đến từ trang giả', 'Kẻ gian chuyển tiếp và vào được'], ok: 2, why: 'Trang giả gửi tiếp cho trang thật trong vài giây, mã còn hạn nên qua. Máy chủ chỉ thấy đúng mật khẩu, đúng mã, không biết ai gõ. Muốn chặn kiểu này phải dùng passkey hoặc khóa bảo mật.' },
    { q: 'Khách có passkey, nhưng “quên mật khẩu” chỉ cần mã gửi qua SMS. Kẻ gian sẽ đi lối nào?', a: ['Chiếm SIM rồi đi lối khôi phục', 'Moi khóa bí mật từ máy chủ', 'Dựng trang giả để xin passkey'], ok: 0, why: 'Cửa chính chắc thì họ đi cửa sau. Máy chủ chỉ có khóa công khai nên không moi được gì. Trang giả thì sai tên miền nên passkey không ký. Lối khôi phục phải chặt bằng lối đăng nhập.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, AZ = .2, RX = 2.2, FX = -2.3, DZ = -.55;
    k.platform(9.2, 5, '#e3e6d6', Y);
    // Mặt tiền giống hệt nhau. Cửa thật là cả căn nhà, cửa giả chỉ là tấm phông có cây chống
    const face = [[G.box(.9, 2.3, .2, .04), C.white, -1.1, 1.15, 0], [G.box(.9, 2.3, .2, .04), C.white, 1.1, 1.15, 0], [G.box(1.4, .36, .2, .04), C.white, 0, 2.12, 0], [G.box(3.4, .2, .5, .05), C.mint, 0, 2.38, .04], [G.box(.09, 1.96, .26, .02), C.navy, -.69, .98, 0], [G.box(.09, 1.96, .26, .02), C.navy, .69, .98, 0], [G.box(1.46, .09, .26, .02), C.navy, 0, 1.96, 0]];
    const house = [[G.box(.18, 2.3, 1.6, .04), C.white, -1.46, 1.15, -.86], [G.box(.18, 2.3, 1.6, .04), C.white, 1.46, 1.15, -.86], [G.box(3.4, .16, 2, .05), C.mint, 0, 2.4, -.8], [G.box(2.9, 2.2, .1, .03), C.navy, 0, 1.1, -1.6], [G.box(2.7, .06, 1.5, .02), C.wood, 0, .03, -.8]];
    for (let i = 0; i < 6; i++) house.push([G.box(.4, .52, .06, .03), i % 2 ? C.sky : C.yellow, -.44 + (i % 3) * .44, .5 + (i / 3 | 0) * .6, -1.52, { f: 'glow' }]);
    const props = [[G.box(1.34, 1.94, .04, .01), '#26332f', 0, .97, -.06], ...[-1.3, 1.44].flatMap(x => [[G.box(.1, 2.35, .1, .02), C.woodDark, x, .98, -.72, { rx: .6 }], [G.box(.12, .08, 1.5, .02), C.woodDark, x, .05, -.72], [G.box(.36, .2, .3, .08), C.wood, x, .18, -1.36]])];
    const leafGeo = () => [[G.box(1.26, 1.88, .09, .03), C.wood, .63, .96, 0], [G.box(.96, .62, .03, .02), C.woodDark, .63, 1.42, .05], [G.box(.96, .72, .03, .02), C.woodDark, .63, .55, .05], [G.sph(.055, 10), C.yellow, 1.12, .96, .1]];
    const mats = Object.fromEntries([['idle', C.blue], ['good', C.mint], ['bad', C.red]].map(([n, c]) => [n, new THREE.MeshStandardMaterial({ color: c, roughness: .45 })]));
    // Hai ổ khóa cạnh cửa: khóa một nhận mật khẩu, khóa hai nhận mã. Ổ passkey: cửa thật lỗ tròn, cửa giả lỗ tam giác
    const site = (x, ry, extra, title, tri) => {
      const g = k.build([...face, ...extra]), leaf = k.build(leafGeo, 'mfa-canh-cua'), name = k.sign(title, 1.7, .46, { bg: C.navy, fg: C.white }), c = tri ? C.orange : C.mint;
      const hole = k.build([[G.cyl(.34, .34, .1, 32), C.navy, 0, 0, 0, { rx: Math.PI / 2 }], [G.torus(.28, .045), c, 0, 0, .06, { f: 'glow' }], [G.cyl(.16, .16, .04, tri ? 3 : 28), c, 0, 0, .06, { rx: Math.PI / 2, f: 'glow' }]]);
      const locks = [0, 1].map(() => { const body = k.mesh(G.box(.5, .42, .18, .07)), bow = k.build([[G.torus(.15, .042, Math.PI), C.gray, 0, .2, 0, { f: 'metal' }]]), t = k.sign('', .42, .24, { bg: 'none', fg: C.white }), l = k.group(body, bow, t); l.traverse(m => { m.castShadow = false; }); t.position.set(0, -.01, .1); l.position.set(1.08, 0, .2); g.add(l); return { g: l, bow, t, body }; });
      g.add(leaf, name, hole); leaf.position.x = -.63; name.position.set(0, 2.72, .3); hole.position.set(1.08, 1.2, .16); g.position.set(x, Y, DZ); g.rotation.y = ry; return { g, leaf, hole, locks };
    };
    const real = site(RX, 0, house, 'Tủ Nhỏ'), sham = site(FX, -.22, props, 'Tủ Nhò', true), L = real.locks, leaf = real.leaf;
    const HOLE = [real, sham].map(q => { q.g.updateWorldMatrix(true, true); return q.hole.getWorldPosition(new THREE.Vector3()); });
    // Người
    const an = k.person(C.pink, { hair: '#4b2f2a' }), bad = k.person(C.dark, { hat: 'cap', hatColor: C.dark });
    bad.add(k.build([[G.cyl(.218, .218, .1, 20), '#20282a', 0, .88, 0], [G.sph(.034, 8), '#ffffff', -.075, .885, .205], [G.sph(.034, 8), '#ffffff', .075, .885, .205]]));
    const phone = k.build([[G.box(.62, 1.02, .08, .07), C.dark, 0, 0, 0], [G.box(.54, .9, .02, .04), C.white, 0, 0, .04, { f: 'glow' }]]), scr = k.sign('', .5, .6, { bg: 'none', fg: C.navy }), left = k.mesh(G.box(.42, .06, .02, .01), C.mint, { emissive: C.mint, glow: .4 }); phone.add(scr, left); scr.position.set(0, .06, .06); left.position.set(0, -.32, .06);
    const key = k.build([[G.torus(.2, .065), C.yellow, 0, .42, 0], [G.cyl(.06, .06, .7, 12), C.yellow, 0, -.08, 0], [G.cyl(.14, .14, .14, 20), C.yellow, 0, -.45, 0]]);
    // Giấy tờ bám theo người cầm
    const card = (w, h, x, y) => { const s = k.sign('', w, h); s.rotation.y = AZ; return { s, x, y, who: null }; };
    const pw = card(1, .42, -.72, .8), pw2 = card(1, .42, -.72, .95), code = card(1, .42, -.72, .45), hand = { s: phone, x: .62, y: .85, who: an }, held = [pw, pw2, code, hand]; phone.rotation.y = AZ;
    const sit = h => { const p = h.who.position; h.s.position.set(p.x + h.x, p.y + h.y, p.z + .3); };
    const hold = (h, who, t, bg) => { h.who = who; h.s.visible = !!who; if (who) { h.s.set(t, bg); sit(h); } };
    const give = async (h, who, ms = 500) => { h.who = null; const a = h.s.position.clone(), b = new THREE.Vector3(who.position.x + h.x, who.position.y + h.y, who.position.z + .3); await k.tween(ms, t => { h.s.position.lerpVectors(a, b, t); h.s.position.y += Math.sin(t * Math.PI) * .5; }); h.who = who; };
    const walk = (o, x, z, ms = 600, ry = 0) => { let a; return k.tween(ms, t => { if (!a) { a = [o.position.x, o.position.z]; o.rotation.y = Math.atan2(x - a[0], z - a[1]); } o.position.set(a[0] + (x - a[0]) * t, Y + Math.abs(Math.sin(t * ms / 75)) * .07, a[1] + (z - a[1]) * t); if (t === 1) o.rotation.y = ry; }); };

    let mode = 'pw', digits = '482 913', clock = 0, still = false; const res = {};
    k.explain(real.g, 'Cửa thật', () => mode === 'pw' ? 'gõ đúng mật khẩu là mở, ai gõ cũng vậy.' : mode === 'otp' ? 'đòi mật khẩu, rồi đòi thêm mã 6 số đang hiện trên điện thoại.' : 'chỉ nhận chìa đã đăng ký cho đúng cửa này.', { y: 3.2 });
    k.explain(sham.g, 'Cửa giả', 'tấm phông vẽ giống hệt, dựng lên để xin mật khẩu và mã.', { y: 3.2 });
    k.explain(an, 'An', 'nhìn hai cánh cửa thì không phân biệt được.', { y: 1.3 });
    k.explain(bad, 'Kẻ gian', 'nấp sau cửa giả, chờ người ta đọc bí mật ra.', { y: 1.3 });
    k.tap(phone, () => k.note('Điện thoại: ' + (mode === 'pw' ? 'mới dùng để lướt web, chưa giúp gì cho việc đăng nhập.' : mode === 'otp' ? 'tự tính ra mã mới mỗi 30 giây, không cần mạng.' : 'giữ chìa, chỉ đưa ra khi đúng địa chỉ cửa và đúng vân tay.')));
    const stats = () => { for (const s of ['leak', 'fake']) { const v = res[mode + s]; k.stat(s, v ? v === 'in' ? 'vào được' : 'bị chặn' : 'chưa thử', v ? v === 'in' ? 'bad' : 'good' : ''); } };
    const done = (s, v) => { res[mode + s] = v; stats(); };
    const setLock = (l, open, c) => { l.g.position.x = 1.08; l.bow.position.y = open ? .1 : 0; l.bow.rotation.y = open ? .7 : 0; l.body.material = mats[c || (open ? 'good' : 'idle')]; };
    const reset = () => {
      still = false; const two = mode === 'otp', pk = mode === 'key'; real.hole.visible = sham.hole.visible = pk; leaf.rotation.y = 0;
      for (const q of [real, sham]) q.locks.forEach((l, i) => { l.g.visible = !pk && (!i || two); l.g.position.y = two ? i ? .78 : 1.5 : 1.15; l.t.set(i ? '6 số' : '••••'); setLock(l, false); });
      an.position.set(-.55, Y, 1.75); bad.position.set(0, Y, -1.35); an.rotation.y = 0; bad.rotation.y = .4; hold(pw, !pk && an, 'Mật khẩu', C.yellow); hold(pw2); hold(code);
      key.visible = pk; key.rotation.set(0, 0, 0); keyHome(); left.visible = two; scr.set(two ? 'Mã\n' + digits.replace(' ', '\n') : pk ? 'Chìa\nTủ Nhỏ' : 'Tủ Nhỏ'); stats();
    };
    const keyHome = () => key.position.set(an.position.x + 1.35, Y + .88, an.position.z + .3);
    const walkIn = async () => { await k.move(leaf, { ry: -1.75 }, 420, k.ease.out); await walk(bad, RX, DZ - .75, 520, 0); };
    const nope = async l => { setLock(l, false, 'bad'); await k.shake(l.g, 480, .06); };
    const open1 = async () => { await give(pw2, { position: new THREE.Vector3(RX + 1.8, Y + .55, DZ + .2) }, 320); pw2.s.visible = false; setLock(L[0], true); await k.wait(260); };
    const leak = () => k.run(async () => {
      reset(); still = true; k.note('Một trang khác bị lộ kho, trong đó có mật khẩu An hay dùng.'); hold(pw2, { position: new THREE.Vector3(-3.6, 2, .9) }, 'Mật khẩu', C.orange); await k.wait(500); await give(pw2, bad, 800); await k.wait(300);
      await walk(bad, RX, .75, 900, Math.PI);
      if (mode === 'key') { await give(pw2, { position: new THREE.Vector3(RX + 1.8, Y + .4, DZ + .2) }, 320); k.shake(pw2.s, 500, .08); k.note('Cửa này không có chỗ gõ mật khẩu. Tờ giấy vô dụng.', 'good'); await k.wait(700); pw2.s.visible = false; done('leak', 'no'); await walk(bad, 3.9, 1.75, 500); k.note('Không còn mật khẩu thì không còn gì để lộ.', 'good'); return; }
      await open1();
      if (mode === 'pw') { k.note('Đúng mật khẩu là cửa mở. Cửa không biết đó là ai.', 'bad'); await walkIn(); done('leak', 'in'); k.note('Chỉ có một khóa: lộ mật khẩu là mất nhà.', 'bad'); return; }
      k.note('Khóa một mở. Khóa hai đòi mã 6 số đang nằm trong máy An.'); await k.wait(700); await nope(L[1]); done('leak', 'no'); k.note('Không có mã nên kẻ gian đứng ngoài, dù đúng mật khẩu.', 'good'); await walk(bad, 3.9, 1.75, 500);
    });
    const fake = () => k.run(async () => {
      reset(); still = true; k.note('An bấm nhầm đường dẫn, tới một cánh cửa giống hệt.');
      if (mode === 'key') k.tween(850, keyHome); await walk(an, FX - .35, 1, 850, Math.PI);
      if (mode === 'key') {
        // Chìa ngả đầu tròn vào ổ, xoay quanh trục của chính nó (ry)
        const at = (h, gap, ms) => k.move(key, { x: h.x, y: h.y + .32, z: h.z + .48 + gap, rx: .9 }, ms); k.note('An đưa chìa vào ổ của cửa giả.'); await at(HOLE[1], .12, 560);
        await k.tween(800, t => { key.rotation.y = Math.sin(t * 38) * .3 * (1 - t); }, k.ease.lin); k.note('Ổ lạ: chìa không xoay. Không có gì lọt sang tay kẻ gian.', 'good'); done('fake', 'no'); await k.wait(1000);
        k.note('Tới cửa thật thì chìa khớp ngay.'); walk(an, RX - .45, 1, 1000, Math.PI); await at(HOLE[0], 0, 1000);
        await k.tween(420, t => { key.rotation.y = 1.5 * t; }); k.puff(HOLE[0], { n: 8, color: C.mint }); await k.move(leaf, { ry: -1.75 }, 420, k.ease.out); k.note('An bị lừa, còn chìa thì không: nó chỉ khớp đúng tên cửa.', 'good'); return;
      }
      k.note(mode === 'pw' ? 'Cửa giả hỏi mật khẩu, An gõ vào.' : 'Cửa giả hỏi mật khẩu rồi hỏi luôn mã 6 số, An gõ cả hai.', 'bad'); await walk(bad, .05, -.1, 400, .2); hold(pw2, an, 'Mật khẩu', C.orange); if (mode === 'otp') { hold(code, an, 'Mã ' + digits, C.sky); give(code, bad, 950); } await give(pw2, bad, 850); await k.wait(350);
      k.note(mode === 'pw' ? 'Kẻ gian cầm mật khẩu sang cửa thật.' : 'Mã còn đúng thêm 20 giây. Kẻ gian chạy ngay sang cửa thật.'); await walk(bad, RX, .75, 800, Math.PI); await open1();
      if (mode === 'otp') { await give(code, { position: new THREE.Vector3(RX + 1.8, Y + .3, DZ + .2) }, 320); code.s.visible = false; setLock(L[1], true); await k.wait(260); }
      await walkIn(); done('fake', 'in'); k.note(mode === 'pw' ? 'Mật khẩu đọc ra được thì trang giả lấy được.' : 'Hai khóa đều mở. Mã đọc ra được thì trang giả cũng lấy được.', 'bad');
    });
    const setMode = m => { mode = m; k.run(async () => reset()); };
    setMode('pw');

    return {
      fit: { center: [0, 1.45, -.2], box: [8.6, 3.4, 4], az: AZ, pol: 1.13, tall: { box: [8.6, 3.2, 3.4], pol: 1.05 } },
      stats: [['leak', 'Lộ mật khẩu'], ['fake', 'Gặp trang giả']],
      controls: [
        { type: 'seg', id: 'mode', options: [['pw', 'Mật khẩu'], ['otp', 'Thêm mã 6 số'], ['key', 'Passkey']], value: 'pw' },
        { type: 'btn', id: 'leak', label: 'Lộ mật khẩu', main: true },
        { type: 'btn', id: 'fake', label: 'Gặp trang giả' },
      ],
      hello: 'Cửa đang có một khóa. Bấm “Lộ mật khẩu” xem chuyện gì xảy ra.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note({ pw: 'Một khóa: chỉ cần mật khẩu.', otp: 'Thêm khóa hai: mã 6 số trên điện thoại. Thử lại cả hai nút.', key: 'Bỏ mật khẩu, dùng chìa trong điện thoại. Thử lại cả hai nút.' }[v]); } if (id === 'leak') leak(); if (id === 'fake') fake(); },
      tick(dt, t) {
        for (let i = 0; i < held.length; i++) if (held[i].who) sit(held[i]);
        if (mode === 'otp' && !still) { clock += dt; if (clock > 6) { clock = 0; digits = String(100 + Math.random() * 900 | 0) + ' ' + String(100 + Math.random() * 900 | 0); scr.set('Mã\n' + digits.replace(' ', '\n')); } left.scale.x = 1 - clock / 6; }
      },
    };
  },
};
