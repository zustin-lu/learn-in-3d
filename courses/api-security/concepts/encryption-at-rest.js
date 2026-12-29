// Trộm bê luôn ổ đĩa sao lưu. Hộp khóa thì chỉ thấy chữ rối; chìa con nằm trong phong bì, chìa mẹ ở nhà khác (KMS).
export default {
  real: 'Kho băng sao lưu',
  map: [['Hộp khóa, bên trong là chữ rối', 'Dữ liệu mã hóa bằng AES-256-GCM'], ['Chìa con, mỗi hộp một chìa', 'Khóa dữ liệu (data key)'], ['Chìa mẹ không bao giờ rời nhà', 'Khóa mẹ trong KMS'], ['Chìa con bỏ phong bì, dán cạnh hộp', 'Phong bì khóa (envelope encryption)']],
  plain: 'Trộm bê luôn thùng đồ đi thì khóa cửa nhà cũng vô ích. Nên hộp nào trong thùng cũng khóa lại, còn chìa thì để ở nhà khác. Trộm về mở ra chỉ thấy một mớ chữ rối.',
  kid: ['Khóa hết hộp rồi thì trộm chịu thua luôn phải không ạ?',
    ['Chưa đâu. Trộm lừa được người giữ quầy thì người ấy mở hộp giùm luôn.', '“Vậy phải canh cả người giữ quầy nữa!”'],
    ['Chưa đâu. App bị chiếm quyền thì KMS vẫn mở data key cho nó như thường.', '“Ca-em-ét là ai ạ?” Đúng, nhưng bé chỉ cần biết: người có quyền mở mà bị lừa thì khóa cũng thua.'],
    ['Đúng rồi. Hộp đã khóa kỹ thì kẻ trộm vào bằng lối nào cũng phải bó tay.', '“Nhưng cô ở quầy vẫn mở được mà?” Đúng chỗ đó: ai sai được người có chìa thì vẫn đọc được hết.']],
  gaps: [
    ['Sao không để chìa ngay cạnh hộp cho tiện ạ?', 'Trộm bê thùng đi là bê luôn cả chìa. Để nhà khác thì phải trộm được hai nhà mới đọc nổi.', 'Chọn “Hộp khóa”, bấm “Trộm bê ổ đĩa”.'],
    ['Có chìa mẹ rồi, cần gì chìa con nữa?', 'Chìa mẹ chỉ mở phong bì đựng chìa con, nên không phải rời nhà. Lộ một chìa con thì chỉ mất một hộp.', 'Chọn “Hộp khóa”, bấm “An xem đơn”, nhìn phong bì đi một vòng.'],
    ['Lỡ làm mất chìa mẹ thì sao?', 'Không ai mở được nữa, kể cả mình. Nên muốn hủy chìa mẹ thì phải chờ nhiều ngày, lỡ tay còn kịp dừng.'],
  ],
  when: ['Ổ đĩa, bản sao lưu, snapshot có thể rời khỏi nhà', 'Giữ giấy tờ, số điện thoại, dữ liệu sức khỏe', 'Cần xóa hẳn dữ liệu một khách ở mọi bản sao, bằng cách hủy khóa riêng của họ'],
  cost: ['Không cứu được khi app bị chiếm, vì app vẫn có quyền mở', 'Cột mã hóa ở tầng app thì khó tìm, khó sắp xếp, khó đánh index', 'Mất khóa mẹ là mất dữ liệu. KMS sập thì app kẹt theo, ngay khi hết khóa con đang giữ trong bộ nhớ'],
  numbers: [['Khóa dữ liệu AES-256', '32 byte'], ['AWS KMS mã hóa thẳng, tối đa', '4 KB'], ['AWS chờ trước khi hủy khóa mẹ', '7 tới 30 ngày']],
  say: 'Mã hóa khi nằm im chống mất ổ đĩa và bản sao lưu. Mỗi khối dữ liệu có khóa AES-256-GCM riêng, được khóa mẹ trong KMS khóa lại rồi cất cạnh dữ liệu. Ai truy vấn được database vẫn đọc được, nên cột nhạy cảm tôi mã hóa ở tầng app. App bị chiếm thì vẫn lộ, nên phải siết quyền và ghi lại mỗi lần gọi KMS.',
  deep: [
    ['Mã hóa cả ổ đĩa và mã hóa từng cột khác nhau chỗ nào?', 'Mã hóa ổ đĩa chỉ chống người cầm ổ: database đang chạy thì ai truy vấn được vẫn thấy chữ thật, bản dump cũng vậy. Mã hóa cột ở tầng app thì người quản trị database cũng không đọc được. Đổi lại phải tìm bằng HMAC có khóa riêng: chỉ khớp y nguyên, và lộ hai dòng nào giống nhau.'],
    ['Xoay khóa mẹ thì có phải mã hóa lại hết dữ liệu không?', 'Không, chỉ cần khóa lại các khóa con. AWS KMS tự xoay còn giữ cả bản khóa cũ để mở phong bì cũ. Nhưng nếu khóa con đã lộ thì xoay khóa mẹ không cứu được, phải mã hóa lại đúng phần dữ liệu đó.'],
    ['Dùng AES-GCM dễ sai ở đâu?', 'Dùng lại nonce với cùng một khóa: kẻ gian có thể dò ra nội dung gốc và giả được tin. Nonce 96 bit ngẫu nhiên thì một khóa không được mã hóa quá 2^32 lần (NIST SP 800-38D). Nên gắn mã khách và tên cột vào phần AAD (không giấu, nhưng sửa là lộ) để không ai tráo hai ô mã hóa cho nhau.'],
  ],
  quiz: [
    { q: 'Ổ đĩa của database đã mã hóa. Kẻ gian có tài khoản của app và truy vấn bảng khách. Họ thấy gì?', a: ['Chữ rối, vì dữ liệu trên đĩa đã mã hóa', 'Chữ thật, vì qua database là đã mở khóa', 'Báo lỗi, vì họ không cầm khóa mẹ'], ok: 1, why: 'Mã hóa ổ đĩa mở khóa ở dưới, ai truy vấn hợp lệ cũng thấy chữ thật. Chữ rối chỉ hiện với người bê ổ đĩa đi, và database tự gọi khóa nên không hỏi người truy vấn.' },
    { q: 'Bản sao lưu đã mã hóa, khóa nằm trong một file ở cùng thư mục. Thư mục bị chép mất thì sao?', a: ['Kẻ gian có cả khóa lẫn dữ liệu, mở ra được', 'Dữ liệu vẫn kín, vì AES-256 chưa ai phá nổi', 'Bản sao tự hỏng, vì đã rời khỏi máy cũ'], ok: 0, why: 'AES-256 mạnh tới đâu cũng vô ích khi chìa nằm cạnh ổ khóa. Bản sao cũng không tự hỏng, nó chỉ là file, chép đi đâu cũng đọc được.' },
    { q: 'Kho 50 TB mã hóa kiểu phong bì. Tới hạn thay khóa mẹ, chưa có gì bị lộ. Làm gì?', a: ['Mã hóa lại cả 50 TB bằng khóa mẹ mới', 'Ngừng dịch vụ, vì khóa mẹ là cố định', 'Dùng khóa mẹ mới khóa lại các khóa con'], ok: 2, why: 'Khóa mẹ chỉ khóa các khóa con, mỗi cái vài chục byte, nên nhẹ hơn mã hóa lại 50 TB rất nhiều và không phải ngừng. Chỉ khi khóa con bị lộ mới phải mã hóa lại dữ liệu.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, BX = [-1.12, 0, 1.12], REAL = ['An, tủ 12', 'Bình, tủ 7', 'Chi, tủ 31'], MESS = ['q9#Zx7&Lk', 'M2@v%w4!d', 'T8$hRc0^y'];
    const LOW = k.stage.w < 600 ? -.95 : -.6; // nhãn nằm dưới chân: chữ trên điện thoại to hơn so với cảnh
    k.platform(7.7, 3.2, '#e6dcc2', Y).position.set(-1.45, 0, -.75); k.platform(2.5, 3.2, '#d5e2d6', Y).position.set(4.25, 0, -.75);
    const key = (x, y, z, s = 1, c = C.yellow) => [[G.torus(.17, .055), c, x, y + .2 * s, z, { s }], [G.box(.09, .46, .08, .02), c, x, y - .19 * s, z, { s }], [G.box(.16, .08, .08, .02), c, x + .1 * s, y - .36 * s, z, { s }], [G.box(.12, .08, .08, .02), c, x + .08 * s, y - .22 * s, z, { s }]];
    // Ổ đĩa sao lưu: đế có đèn, ba hộp hồ sơ, nắp mở riêng
    k.build([[G.box(3.7, .03, 1.35, .01), '#cfc2a2', -3.2, Y + .015, -1.05]]);
    const disk = k.build(() => { const p = [[G.box(3.6, .3, 1.2, .07), C.dark, 0, .15, 0], [G.box(.1, .12, .5, .03), C.steel, -1.86, .2, 0], [G.box(.1, .12, .5, .03), C.steel, 1.86, .2, 0]]; BX.forEach((x, i) => { p.push([G.box(.98, .06, .86, .02), C.woodDark, x, .33, 0]); for (const z of [-.4, .4]) p.push([G.box(.98, .66, .06, .02), C.wood, x, .66, z]); for (const a of [-.46, .46]) p.push([G.box(.06, .66, .86, .02), C.wood, x + a, .66, 0]); p.push([G.box(.8, .1, .64, .02), C.paper, x, .75, 0], [G.sph(.04, 8), C.mint, x - .3, .15, .61, { f: 'glow' }], [G.box(.4, .04, .02, .008), C.steel, x + .1, .15, .605]); }); return p; });
    const lids = BX.map(x => { const l = k.build([[G.box(1.02, .13, .92, .04), C.woodDark, 0, .06, .45], [G.box(.16, .02, .94, .008), C.yellow, 0, .13, .45]], 'c12lid'); l.position.set(x, .99, -.45); disk.add(l); return l; });
    const pad = k.many([[G.box(.32, .28, .14, .05), C.mint, 0, 0, 0], [G.torus(.1, .032, Math.PI), C.dark, 0, .14, 0], [G.box(.05, .1, .03, .01), C.dark, 0, -.02, .07]], 3), envP = [[G.box(.56, .38, .05, .02), '#fffaf0', 0, 0, 0], [G.torus(.05, .018), C.yellow, -.13, 0, .035], [G.box(.2, .03, .03, .01), C.yellow, .03, 0, .035], [G.sph(.05, 10), C.red, .2, -.1, .025]], env = k.many(envP, 3); disk.add(pad.mesh, env.mesh);
    const letter = k.build(envP), child = k.build(key(0, 0, 0, .8));
    // Quầy app và người giữ quầy
    const desk = k.build([[G.box(1.9, .9, .8, .08), C.white, 0, .45, 0], [G.box(2.1, .1, .95, .04), C.wood, 0, .93, 0], [G.box(1.66, .5, .03, .02), C.mint, 0, .45, .41]]); desk.position.set(.85, Y, -.55);
    const plate = k.sign('QUẦY APP', 1.5, .42, { bg: 'none', fg: '#fff' }); desk.add(plate); plate.position.set(0, .45, .43);
    const clerk = k.person(C.mint, { hair: '#7a4a2f' }), CK = [.85, Y, -1.4]; clerk.position.set(...CK);
    const an = k.person(C.pink, { hair: '#4b2f2a' }); an.position.set(1.95, Y, .45); an.rotation.y = -.7;
    // Nhà giữ chìa
    const home = k.build(() => [[G.box(1.95, 1.75, 1.4, .06), C.white, 0, .9, 0], [G.roof(2.5, .85, 1.95), C.blue, 0, 2.18, 0], [G.box(1.3, 1.36, .06, .04), C.dark, 0, .84, .7], [G.box(1.45, .1, .16, .03), C.wood, 0, .12, .74]]), mom = k.build(key(0, 0, 0, 1.5, C.orange)); home.position.set(4.25, Y, -1.05); home.add(mom); mom.position.set(-.04, .86, .8);
    // Kẻ trộm và tờ giấy nó đọc được
    const thief = k.build([[G.lathe([[0, 0], [.27, 0], [.29, .05], [.2, .42], [.13, .66], [0, .7]]), '#4c5058', 0, 0, 0], [G.sph(.21), '#ffd2ab', 0, .87, 0], [G.dome(.235), '#2c3036', 0, .92, 0], [G.cyl(.216, .216, .1), '#2c3036', 0, .87, 0], [G.sph(.034, 8), '#ffffff', -.08, .875, .205], [G.sph(.034, 8), '#ffffff', .08, .875, .205]]);
    const page = k.sign('', 2.7, 1.6, { bg: C.paper });

    let mode = 'open', read = 0; const D = [-3.2, Y, -1.05], OUT = [-2.75, 0, 1.75], T0 = [-5, 0, 1.6];
    const locked = () => mode === 'lock', at = i => [disk.position.x + BX[i], disk.position.y + .62, disk.position.z + .5];
    const count = (n, bad) => { read = n; k.stat('read', n + ' / 3 hộp', bad ? 'bad' : n ? '' : 'good'); };
    const show = (lines, tone) => page.set([0, 1, 2].slice(0, Math.max(1, lines.length)).map(i => lines[i] || '').join('\n'), tone === 'bad' ? '#f6d9d2' : C.paper, tone === 'bad' ? '#8c2f1e' : C.navy);
    const hold = (x, y, z) => { page.visible = true; page.position.set(x, y, z); return k.pop(page); };
    const reset = () => {
      [disk, desk, home, thief, an, mom, page].forEach(o => o.scale.setScalar(1)); disk.position.set(...D); thief.position.set(...T0); thief.rotation.set(0, .5, 0); clerk.position.set(...CK); lids.forEach(l => { l.rotation.x = 0; });
      dl.show(true); al.show(true); page.visible = letter.visible = child.visible = false; k.state(clerk, null);
      BX.forEach((x, i) => { pad.set(i, x, 1.0, .5, locked() ? 1 : 0); env.set(i, x, .6, .47, locked() ? 1 : 0); });
      count(0); k.stat('disk', 'trong kho'); k.stat('mom', locked() ? 'nhà khác' : 'chưa có', locked() ? 'good' : 'warn');
    };
    const lift = (i, ms = 420) => k.tween(ms, t => { lids[i].rotation.x = -1.75 * t; });
    // Một vòng phong bì: hộp → quầy → nhà giữ chìa → chìa con về mở hộp
    const unwrap = async (i, ms = 620) => {
      const a = at(i); env.hide(i); letter.visible = true; letter.position.set(...a); await k.hop(letter, { x: .85, y: 1.45, z: -.2 }, .7, ms); await k.hop(letter, { x: 4.2, y: 1.1, z: -.05 }, .9, ms); letter.visible = false;
      await k.tween(420, t => mom.scale.setScalar(1 + Math.sin(t * Math.PI) * .22), k.ease.lin); child.visible = true; child.position.set(4.2, 1.1, -.05); await k.hop(child, { x: a[0], y: a[1] + .5, z: a[2] }, 1.6, ms * 1.35); child.visible = false; pad.hide(i); k.puff([a[0], a[1] + .4, a[2]], { color: C.mint, n: 8 });
    };

    const steal = () => k.run(async () => {
      reset(); k.note('Trộm khỏi cần mở gì ở đây, nó bê luôn cả ổ đĩa đi.'); await k.move(thief, { x: -3.2, y: Y, z: -.1, ry: Math.PI }, 750);
      dl.show(false); await k.move(disk, { y: 1.25 }, 380); thief.position.z = -.9; thief.rotation.y = 0; k.stat('disk', 'bị bê mất', 'bad');
      await Promise.all([k.move(disk, { x: OUT[0], z: OUT[2] }, 1050), k.move(thief, { x: OUT[0], y: 0, z: OUT[2] + .05 }, 1050)]);
      k.move(thief, { x: -5.1, z: 1.75, ry: .6 }, 420); await k.move(disk, { y: 0 }, 420, k.ease.bounce);
      k.note(locked() ? 'Nó cạy được nắp hộp…' : 'Về tới nhà, nó mở từng hộp ra.'); show([], ''); hold(OUT[0], 3, 1.1); const src = locked() ? MESS : REAL, got = [];
      for (let i = 0; i < 3; i++) { pad.hide(i); await lift(i, 330); got.push(src[i]); show(got, locked() ? '' : 'bad'); if (!locked()) count(i + 1, true); await k.wait(180); }
      if (!locked()) { k.note('Hộp thường: đọc được hết, khỏi cần mật khẩu nào.', 'bad'); return; }
      k.note('…nhưng bên trong chỉ toàn chữ rối.', 'good'); await k.wait(1100);
      k.note('Chìa con nằm trong phong bì, chỉ chìa mẹ mở được.'); await k.tween(900, t => BX.forEach((x, i) => env.set(i, x, .6, .47 + Math.sin(t * Math.PI) * .12, 1 + Math.sin(t * Math.PI) * .35)));
      k.note('Mà chìa mẹ ở nhà khác. Bê ổ đĩa về cũng như không.', 'good'); await k.tween(900, t => mom.scale.setScalar(1 + Math.abs(Math.sin(t * Math.PI * 2)) * .2), k.ease.lin);
    });
    const viaApp = () => k.run(async () => {
      reset(); al.show(false); k.note('Lần này trộm không bê gì. Nó lừa người giữ quầy app.'); await k.move(thief, { x: .5, y: Y, z: .45, ry: Math.PI - .15 }, 1100); k.state(clerk, 'hot'); await k.shake(clerk, 350, .04);
      if (locked()) { k.note('App xin mở phong bì. Nhà giữ chìa thấy đúng app nên mở.'); await unwrap(0, 480); } else k.note('App có quyền mở mọi hộp, nên mở giùm luôn.');
      show([], ''); hold(.9, 3.3, -.8); const got = [];
      for (let i = 0; i < 3; i++) { if (i && locked()) { env.hide(i); pad.hide(i); } await lift(i, 300); got.push(REAL[i]); show(got, 'bad'); count(i + 1, true); await k.wait(160); }
      k.note(locked() ? 'Có khóa vẫn lộ hết: app đọc được thì trộm cũng đọc được.' : 'App đọc được gì thì trộm đọc được nấy.', 'bad'); if (!locked()) return;
      await k.wait(2000); k.note('Khóa ổ đĩa không chặn lối này. Phải giữ chính cái app.', 'bad');
    });
    const own = () => k.run(async () => {
      reset(); k.note('An hỏi đơn của mình.'); await k.shake(an, 380, .05);
      if (locked()) { k.note('App gửi phong bì của hộp 1 sang nhà giữ chìa…'); await unwrap(0, 760); k.note('…nhận về chìa con, mở đúng hộp 1.'); }
      await lift(0); show([REAL[0]]); hold(.9, 3.3, -.8); if (!locked()) { k.note('Mở ra đọc ngay, vì hộp đâu có khóa. Ai bê được hộp cũng vậy.'); return; }
      await k.wait(900); k.note('Xong việc app bỏ chìa con đi. Chìa mẹ chưa hề rời nhà.', 'good');
    });

    const dl = k.explain(disk, 'Ổ đĩa sao lưu', () => locked() ? 'hộp nào cũng khóa, chìa con dán kèm trong phong bì kín.' : 'chỉ có nắp đậy, ai cầm được là đọc được.', { y: LOW, z: .8 });
    k.explain(desk, 'Quầy app', () => locked() ? 'được phép xin mở phong bì, nên bị chiếm là lộ.' : 'đọc hộp giùm khách, hộp nào cũng mở được.', {}).show(false); // mặt quầy đã có chữ
    k.explain(home, 'Nhà giữ chìa', () => locked() ? 'KMS. Chìa mẹ không đi đâu, chỉ mở phong bì và ghi lại ai xin.' : 'chưa dùng tới, vì chưa có hộp nào khóa.', { y: 2.75 });
    k.explain(thief, 'Kẻ trộm', 'có hai lối: bê cả ổ đĩa đi, hoặc lừa app đọc giùm.', { y: LOW, z: .2 });
    const al = k.explain(an, 'An', 'khách của hãng, chỉ xem đơn của mình qua app.', { y: LOW, z: .2 });
    const setMode = m => { mode = m; k.state(home, m === 'lock' ? null : 'ghost'); k.run(async () => reset()); };
    setMode('open');

    return {
      fit: { center: [.05, 1.35, .15], box: [11, 3.2, 4.3], az: .08, pol: 1.08, tall: { center: [.05, 1.05, .2], box: [10.9, 3, 3.8], az: .04, pol: 1.04 } },
      stats: [['read', 'Trộm đọc được'], ['disk', 'Ổ đĩa'], ['mom', 'Chìa mẹ']],
      controls: [
        { type: 'seg', id: 'mode', options: [['open', 'Hộp thường'], ['lock', 'Hộp khóa']], value: 'open' },
        { type: 'btn', id: 'steal', label: 'Trộm bê ổ đĩa', main: true },
        { type: 'btn', id: 'app', label: 'Trộm vào bằng app' },
        { type: 'btn', id: 'own', label: 'An xem đơn' },
      ],
      hello: 'Bản sao lưu nằm im trong góc kho. Bấm “Trộm bê ổ đĩa”.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'lock' ? 'Hộp nào cũng khóa, chìa mẹ để nhà khác. Trộm thử lại.' : 'Hộp chỉ đậy nắp. Ai bê được là đọc được.'); } if (id === 'steal') steal(); if (id === 'app') viaApp(); if (id === 'own') own(); },
      tick(dt, t) { clerk.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .025; },
    };
  },
};
