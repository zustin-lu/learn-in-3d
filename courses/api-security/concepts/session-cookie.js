// Vòng tay ở công viên: hỏi mật khẩu một lần ở quầy, rồi cửa nào cũng chỉ dò mã trong sổ.
export default {
  real: 'Vòng tay công viên',
  map: [['Vòng tay in một mã khó đoán', 'Cookie chứa session ID'], ['Sổ “đang ở trong” ở quầy', 'Kho phiên (Redis, Postgres)'], ['Quầy gạch dòng trong sổ', 'Đăng xuất: xóa phiên ở server'], ['Che vòng lại, chỉ đi đường kín', 'HttpOnly và Secure']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Vào công viên, cô hỏi bé một lần rồi đeo cho bé cái vòng có mã lạ. Tới trò nào bé cũng chỉ giơ vòng, họ dò mã trong sổ là biết bé. Lúc về cô gạch mã đi, vòng thành đồ bỏ.',
  kid: ['Sao không viết luôn tên bé lên vòng cho nhanh ạ?',
    ['Vì ai cũng tự viết tên bé lên vòng được. Mã lạ thì không ai đoán ra.', '“Nên mã phải lạ thật là lạ!” Đúng, càng khó đoán càng tốt.'],
    ['Vì session ID phải đủ entropy, có vậy mới không ai đoán ra phiên của bé.', '“En-trô-pi là con gì ạ?” Đúng, nhưng toàn tên. Nói “mã rất khó đoán” là bé hiểu.'],
    ['Vì tên bé dài quá, viết lên vòng thì chật và mấy cô đọc không kịp đâu.', '“Vậy tên ngắn thì viết được ạ?” Tên ngắn càng dễ viết giả. Cốt ở chỗ khó đoán, không ở chỗ dài ngắn.']],
  gaps: [
    ['Người lạ có được mã trên vòng của bé thì sao?', 'Họ vào được như bé, vì cửa chỉ nhìn mã, không nhìn mặt. Nên phải che vòng, và lỡ lộ thì báo cô gạch mã.', 'Chọn “Vòng để lộ”, bấm “Kẻ gian nhìn trộm”.'],
    ['Về nhà rồi vòng còn dùng được không?', 'Không. Cô gạch mã khỏi sổ là cửa nào cũng lắc đầu, dù vòng vẫn còn trên tay.', 'Chọn “Vòng che kín”, bấm “Đăng xuất”.'],
    ['Bé về mà quên báo cô thì sao?', 'Thì mã vẫn nằm trong sổ. Nên mỗi dòng có giờ hết hạn, tới giờ là tự mất.'],
  ],
  when: ['Web có đăng nhập, khách dùng trình duyệt', 'Đăng xuất hay khóa tài khoản phải dứt ngay', 'Các cửa cùng hỏi được một kho phiên'],
  cost: ['Mỗi request thêm một lần tra kho phiên', 'Kho phiên sập thì coi như ai cũng bị đăng xuất', 'Trình duyệt tự gửi cookie nên phải lo thêm CSRF'],
  numbers: [['Độ khó đoán của mã phiên', '≥ 64 bit, nên 128'], ['Tiền tố cookie nên dùng', '__Host-'], ['Phát mã mới', 'sau đăng nhập']],
  say: 'Đăng nhập xong tôi phát một mã phiên mới, ngẫu nhiên, trong cookie HttpOnly, Secure, SameSite, còn dữ liệu và hạn của phiên nằm ở server. Nhờ vậy đăng xuất hay khóa là dứt ngay. Đổi lại request nào cũng tra kho phiên, nên kho đó phải nhanh và có bản dự phòng.',
  deep: [
    ['Có HttpOnly rồi thì XSS hết đáng lo?', 'Không. Đoạn mã lạ không đọc được cookie để mang đi, nhưng vẫn chạy ngay trong trang và gửi lệnh bằng chính phiên của nạn nhân. HttpOnly chỉ làm nhỏ thiệt hại, gốc vẫn là chặn XSS.'],
    ['Vì sao phải đổi mã phiên sau khi đăng nhập?', 'Giữ mã có từ trước thì kẻ gian có thể gài sẵn một mã họ biết rồi chờ nạn nhân đăng nhập (session fixation). Nên cấp mã mới khi đăng nhập và khi lên quyền, đồng thời hủy mã cũ ở server.'],
    ['Khách đổi mật khẩu thì các phiên cũ xử lý sao?', 'Hủy mọi phiên khác của người đó, nên kho phải tra được theo mã người dùng chứ không chỉ theo mã phiên. Nếu mỗi máy còn nhớ tạm phiên trong RAM thì việc hủy sẽ trễ đúng bằng hạn nhớ tạm đó.'],
  ],
  quiz: [
    { q: 'Khách mất điện thoại, muốn thoát tài khoản trên máy đó ngay. Làm gì?', a: ['Gửi lệnh xóa cookie xuống cái máy bị mất', 'Rút ngắn hạn của cookie cho mọi khách', 'Xóa phiên của máy đó trong kho phiên'], ok: 2, why: 'Cửa nào cũng tra kho, nên mất dòng là vòng hết tác dụng. Máy bị mất không gọi tới thì chẳng nhận được lệnh nào, còn rút hạn chung thì phiền mọi khách mà vẫn không dứt ngay.' },
    { q: 'Cookie phiên tên __Host-sid. Trang blog ở tên miền con bị chiếm. Blog làm gì được với cookie đó?', a: ['Blog không nhận được, cũng không ghi đè được', 'Blog đọc được, miễn là nó cũng chạy HTTPS', 'Blog không đọc được, nhưng ghi đè được mã'], ok: 0, why: '__Host- bắt buộc có Secure, Path=/ và không có Domain, nên cookie chỉ thuộc đúng một tên miền. Cookie thường thì tên miền con đặt được một cái trùng tên cho cả tên miền cha. Blog vẫn là cùng site, nên vẫn phải chống CSRF.' },
    { q: 'Thêm máy chủ thứ hai sau bộ chia tải, khách cứ bị bắt đăng nhập lại. Vì sao?', a: ['Bộ chia tải xóa mất cookie của khách', 'Phiên nằm trong RAM riêng từng máy', 'Mã phiên dài quá nên bị cắt giữa đường'], ok: 1, why: 'Máy kia không có dòng của khách trong sổ riêng của nó, nên coi như chưa vào. Đưa phiên ra kho chung là hết. Bộ chia tải không tự xóa cookie, và mã phiên vài chục ký tự thì không ai cắt.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, P = Math.PI, INK = '#4c4a5c', CODE = 'x7Qf…92', DOTS = '● ● ●';
    k.platform(11.5, 5.4, '#c9d9b4', Y);
    k.build([[G.box(10.6, .04, 1.15, .02), '#ead9b8', 0, Y + .01, 1.15]]); // lối đi
    // Quầy và cuốn sổ ai đang ở trong
    const booth = k.build([[G.box(2.5, .95, .8, .08), C.white, 0, .47, .1], [G.box(2.7, .1, .95, .04), C.wood, 0, .98, .1], [G.box(.12, 2.6, .12, .03), C.wood, -1.2, 1.3, -.35], [G.box(.12, 2.6, .12, .03), C.wood, 1.2, 1.3, -.35], ...Array.from({ length: 7 }, (_, i) => [G.box(.4, .07, 1.25, .02), i % 2 ? C.white : C.mint, -1.2 + i * .4, 2.68, .05, { rx: .2 }])]);
    booth.position.set(-4.15, Y, -1.2);
    const page = k.sign('', 2.2, 1.2, { bg: C.paper, size: .37 }); booth.add(page); page.position.set(0, 1.62, -.1);
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.yellow }); clerk.position.set(-5.2, Y, -.1); clerk.rotation.y = .5;
    // Bức tường ba cửa, đu quay phía sau
    const DX = [-1.05, 1.35, 3.75], NAME = ['Xem tủ', 'Mở tủ', 'Lịch sử'], COLOR = [C.sky, C.yellow, C.orange];
    const wall = k.build([[G.box(7.5, 2.5, .3, .08), C.white, 1.35, 1.25, 0], [G.box(7.7, .16, .5, .05), C.pink, 1.35, 2.56, 0], ...DX.flatMap(x => [[G.box(1.3, 1.62, .04, .02), C.dark, x, .82, .15], [G.box(.5, .44, .1, .03), C.wood, x, .3, .2], [G.cyl(.11, .11, .08, 18), C.dark, x + .92, 1.2, .18, { rx: P / 2 }]])]);
    wall.position.set(0, Y, -1.2);
    const doors = DX.map((x, i) => { const d = k.build([[G.box(1.26, 1.6, .09, .03), COLOR[i], .63, .8, 0], [G.sph(.06, 10), C.white, 1.08, .8, .07]]); d.position.set(x - .63, Y, -.99); return d; });
    const lamps = DX.map(x => { const l = k.mesh(G.sph(.15, 14), C.gray, { emissive: C.gray, glow: .3 }); l.castShadow = false; l.position.set(x + .92, Y + 1.2, -.98); return l; });
    DX.forEach((x, i) => { const s = k.sign(NAME[i], 1.5, .44, { bg: 'none', size: .32 }); s.position.set(x, Y + 2.05, -1.03); });
    const wheel = k.build([[G.torus(1.25, .05), C.pink, 0, 0, 0], [G.torus(.7, .03), C.white, 0, 0, 0], ...[0, 1, 2, 3].map(i => [G.box(2.5, .05, .05, .01), C.white, 0, 0, 0, { rz: i * P / 4 }]), ...Array.from({ length: 8 }, (_, i) => [G.sph(.17, 12), [C.yellow, C.sky, C.orange, C.mint][i % 4], Math.cos(i * P / 4) * 1.25, Math.sin(i * P / 4) * 1.25, .06])]);
    wheel.position.set(3.9, 2.75, -2.1);
    const t1 = k.tree(1.15); t1.position.set(-2.55, Y, -1.9); const t2 = k.tree(.9); t2.position.set(5.35, Y, .1);
    // Đường kín: chỉ có ở chế độ che kỹ
    const tube = k.build([[new THREE.CylinderGeometry(.74, .74, 9.4, 20, 1, true, 0, P), C.sky, -.1, Y, 1.15, { rz: P / 2, sx: 2.35, f: 'glass' }], ...Array.from({ length: 6 }, (_, i) => [G.torus(.74, .03, P), C.blue, -4.8 + i * 1.88, Y, 1.15, { ry: P / 2, sy: 2.35 }])]);
    // An đeo vòng, tay áo để che
    const an = k.person(C.pink, { hair: '#4b2f2a' }); an.scale.setScalar(1.25);
    const band = k.build([[G.torus(.235, .055), C.yellow, 0, .4, 0, { rx: P / 2 }], [G.box(.16, .12, .05, .02), C.white, 0, .4, .26]]); an.add(band);
    const sleeve = k.build([[G.lathe([[.26, .28], [.21, .52], [.19, .52], [.24, .28]]), C.blue]]); an.add(sleeve); sleeve.scale.setScalar(1.12); sleeve.position.y = -.05;
    const tag = k.sign(CODE, 1.15, .46, { bg: C.yellow, size: .26 }); 
    const thief = k.person(INK, { hat: 'cap', hatColor: INK }); thief.scale.setScalar(1.25);
    const loot = k.sign(CODE, 1.15, .46, { bg: C.red, fg: '#fff', size: .26 }), pass = k.sign('mật khẩu', 1.3, .46, { bg: C.pink, size: .25 }), ask = k.sign('Mật khẩu?', 1.35, .46, { bg: C.dark, fg: '#fff', size: .25 });
    // Con mắt: đoạn mã lạ lọt vào trang
    const eye = k.build([[G.cyl(.05, .08, .7, 10), C.purple, 0, .35, 0], [G.sph(.3), C.white, 0, .92, 0], [G.sph(.17, 14), C.purple, -.17, .95, .08], [G.sph(.09, 10), C.dark, -.28, .96, .12]]);

    let mode = 'no', pw = 0, row = false, bad = 0;
    k.explain(booth, 'Quầy và cuốn sổ', () => mode === 'no' ? 'chưa ghi ai đang ở trong, nên cửa nào cũng phải hỏi lại từ đầu.' : 'giữ mã nào là của ai. Gạch dòng nào thì vòng đó hết tác dụng.', { y: 3 });
    k.explain(wall, 'Ba cửa', () => mode === 'no' ? 'không biết bạn vừa vào cửa bên cạnh.' : 'chỉ nhìn mã trên vòng rồi dò sổ, không nhìn mặt.', { x: 1.35, y: 2.95 });
    k.explain(an, 'An', () => mode === 'no' ? 'phải nhớ và gõ mật khẩu ở từng cửa.' : mode === 'bare' ? 'đeo vòng lộ ra ngoài, ai nhìn cũng đọc được mã.' : 'vòng nằm trong tay áo, trình duyệt tự đưa cho đúng cửa.', { y: 0, z: 1.3 });
    const le = k.explain(eye, 'Đoạn mã lạ', () => mode === 'safe' ? 'vẫn ở trong trang được, nhưng không đọc được vòng (HttpOnly).' : 'đọc được mọi thứ để lộ trong trang, kể cả mã trên vòng.', { y: 0, z: 1.3 });
    const lt = k.explain(thief, 'Kẻ gian', 'chỉ cần có mã là cửa tưởng đó là An.', { y: 0, z: .55 });

    const stats = () => { k.stat('pw', pw, pw > 1 ? 'bad' : pw ? 'good' : ''); k.stat('row', row ? 'có An' : 'trống', row ? 'good' : ''); k.stat('bad', bad, bad ? 'bad' : ''); };
    const list = () => row ? CODE + '\nlà của An' : 'chưa ghi\ntên ai';
    const paint = () => { page.set(list(), row ? '#cfe6d2' : C.paper); stats(); };
    const lamp = (i, c) => { lamps[i].material.color.set(c); lamps[i].material.emissive.set(c); lamps[i].material.emissiveIntensity = c === C.gray ? .3 : .8; };
    const wear = on => { band.visible = tag.visible = on; sleeve.visible = on && mode === 'safe'; tube.visible = mode === 'safe'; tag.set(mode === 'safe' ? DOTS : CODE, mode === 'safe' ? C.sky : C.yellow); };
    const shut = () => DX.forEach((_, i) => { doors[i].rotation.y = 0; k.state(doors[i], null); lamp(i, C.gray); });
    const foes = (a, b) => { thief.visible = a; lt.show(a); eye.visible = b; le.show(b); };
    const reset = inside => {
      pw = bad = 0; row = inside; shut(); wear(inside); an.position.set(inside ? -2.2 : -4.1, Y, 1.15); an.rotation.y = .6; loot.visible = pass.visible = ask.visible = false; foes(false, false); thief.position.set(5.2, Y, 2.1); thief.rotation.y = -.7; if (inside) pw = 1; paint();
    };
    const pos = new THREE.Vector3(), wires = DX.map(x => k.path([[x + .92, 1.4, -.9], [-4.1, 2, -1]], { lift: 2.2 }));
    const walk = (o, x, ms = 600) => { const a = o.position.x; if (Math.abs(x - a) < .05) return k.wait(1); o.rotation.y = x > a ? 1.1 : -1.1; return k.move(o, { x }, ms).then(() => { o.rotation.y = P - .5; }); };
    const type = async () => { pw++; stats(); pass.visible = true; pos.copy(an.position); pass.position.set(pos.x, 1.9, 1.4); await k.hop(pass, { y: 1.45, z: -.5 }, .5, 420); pass.visible = false; };
    const look = async i => { k.send(wires[i], { color: C.yellow, speed: 11, size: .12 }); await k.wait(520); page.set(list(), row ? C.mint : '#f0c4bb', row ? '#fff' : C.navy); await k.wait(260); paint(); };
    const open = i => { lamp(i, C.mint); return k.move(doors[i], { ry: -1.95 }, 380, k.ease.out); };
    const enter = async () => { await walk(an, -3.5, 350); await type(); row = true; wear(true); paint(); k.puff([-3.5, 1.2, 1.2], { color: C.yellow, n: 10 }); };

    const tour = () => k.run(async () => {
      reset(false);
      if (mode !== 'no') { k.note('Quầy hỏi mật khẩu đúng một lần, rồi đeo cho An cái vòng.'); await enter(); await k.wait(650); }
      for (let i = 0; i < 3; i++) {
        await walk(an, DX[i] - .1, i ? 650 : 800);
        if (mode === 'no') { ask.visible = true; ask.position.set(DX[i], 1.25, -.75); k.note(['Cửa đầu hỏi mật khẩu.', 'Qua cửa sau lại hỏi, vì cửa này chưa từng gặp An.', 'Lại hỏi nữa. Mật khẩu cứ phải đem ra hoài.'][i], i ? 'bad' : ''); await k.wait(480); await type(); ask.visible = false; }
        else { if (!i) k.note('An giơ vòng, cửa đem mã đi dò trong sổ.'); await look(i); }
        await open(i); await k.wait(mode === 'no' ? 420 : 180);
      }
      k.note(mode === 'no' ? 'Ba cửa, ba lần gõ mật khẩu. Càng gõ nhiều càng dễ lộ.' : 'Ba cửa mà chỉ gõ mật khẩu một lần.', mode === 'no' ? 'bad' : 'good');
    });
    const leave = () => k.run(async () => {
      if (mode === 'no') { reset(false); k.note('Chưa phát vòng thì không có gì để đăng xuất.'); return; }
      reset(true); k.note('An bấm đăng xuất. Quầy gạch dòng của An trong sổ.'); await k.shake(clerk, 450, .05); row = false; paint(); k.puff([-4.1, 2, -.9], { color: C.red, n: 10 }); await k.wait(900);
      k.note('Vòng vẫn còn trên tay. Thử giơ ở cửa “Mở tủ” xem.'); await walk(an, DX[1] - .1, 1100); await look(1); lamp(1, C.red); k.shake(doors[1], 450, .04); await k.wait(350);
      k.note('Sổ không còn mã này: vòng thành đồ bỏ, ngay lập tức.', 'good');
    });
    const peek = () => k.run(async () => {
      if (mode === 'no') { reset(false); foes(true, false); k.note('Chưa có vòng để trộm, nhưng An gõ mật khẩu ngay trước mặt họ.', 'bad'); an.position.x = DX[2] - .1; an.rotation.y = P - .5; await type(); return; }
      reset(true); const safe = mode === 'safe'; an.position.x = -.2; an.rotation.y = .3; foes(true, true); eye.position.set(1.55, Y, 1.25); k.pop(eye);
      k.note('Một đoạn mã lạ lọt vào trang, nhìn thẳng vào vòng của An.', 'bad'); await k.wait(1300);
      if (safe) {
        k.note('HttpOnly: vòng nằm trong tay áo, mã trong trang không đọc được.', 'good'); await k.shake(eye, 700, .06); await k.wait(1100);
        k.note('Secure: vòng không ra đường trần, đứng rình cũng chẳng thấy gì.', 'good'); await k.shake(thief, 600, .05); await k.wait(300); return;
      }
      loot.visible = true; loot.position.set(-.2, 2, 1.3); k.note('Vòng để lộ nên đọc được mã. Đi đường trần cũng lộ y như vậy.', 'bad'); await k.hop(loot, { x: 5, y: 2, z: 2.1 }, .7, 1100); await k.wait(700);
      const a = loot.position; k.note('Kẻ gian giơ đúng mã đó ở cửa “Mở tủ”.', 'bad'); foes(true, false); thief.rotation.y = -1.1; const x0 = thief.position.x; await k.tween(1000, t => { thief.position.x = x0 + (2.1 - x0) * t; a.x = thief.position.x; a.y = 2; }); thief.rotation.y = P + .5;
      await look(1); k.state(doors[1], 'hot'); bad = 1; stats(); await open(1); k.puff([DX[1], 1, -.6], { color: C.red, n: 12 }); k.note('Cửa nhìn mã, không nhìn mặt. Sổ bảo “An”, thế là mở.', 'bad');
    });
    const setMode = m => { mode = m; k.run(async () => reset(false)); };
    setMode('no');

    return {
      fit: { center: [0, 1.55, 0], box: [11, 3.7, 4.4], az: .08, pol: 1.1, tall: { center: [0, 1.05, 0], box: [11, 4, 3.4], az: .04, pol: 1.05 } },
      stats: [['pw', 'Lần gõ mật khẩu'], ['row', 'Sổ ở quầy'], ['bad', 'Kẻ gian vào được']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Không có vòng'], ['bare', 'Vòng để lộ'], ['safe', 'Vòng che kín']], value: 'no' },
        { type: 'btn', id: 'tour', label: 'Đi qua ba cửa', main: true },
        { type: 'btn', id: 'peek', label: 'Kẻ gian nhìn trộm' },
        { type: 'btn', id: 'leave', label: 'Đăng xuất' },
      ],
      hello: 'An chưa có vòng tay. Bấm “Đi qua ba cửa” xem An phải làm gì.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ no: 'Không có vòng: cửa nào cũng coi An là người lạ.', bare: 'Có vòng rồi, nhưng mã phơi ra ngoài. Cho kẻ gian nhìn trộm thử.', safe: 'Vòng nằm trong tay áo, chỉ đi đường kín. Thử nhìn trộm lần nữa.' }[v]); }
        if (id === 'tour') tour(); if (id === 'peek') peek(); if (id === 'leave') leave();
      },
      tick(dt, t) { tag.position.set(an.position.x, 2, an.position.z + .1); wheel.rotation.z += dt * .16; an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
