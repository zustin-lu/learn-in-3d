// Hai nhân viên cùng cầm bản chép của một tờ giá. Không số bản: người sau đè mất người trước. Có số bản: nộp bản cũ bị mời đọc lại.
export default {
  real: 'Tờ giá dán ở quầy',
  map: [['Số bản đóng trên tờ giá', 'ETag, thường là cột version'], ['“Tôi sửa trên bản 7”', 'Header If-Match: "7"'], ['Nộp bản cũ thì mời đọc lại', '412 Precondition Failed'], ['Người sau đè mất người trước', 'Lost update']],
  plain: 'Hai bạn cùng chép một tờ giấy về sửa. Bạn nộp sau đè mất chữ của bạn nộp trước. Nên trên tờ có đóng một con số. Nộp tờ mang số cũ thì cô bảo: con đọc tờ mới rồi sửa lại nhé.',
  kid: ['Sao không bắt bạn thứ hai chờ bạn đầu sửa xong ạ?',
    ['Vì lỡ bạn đầu cầm tờ giấy đi chơi thì cả lớp phải đứng chờ mãi.', '“Ừ nhỉ, bạn ấy mà ngủ quên thì chết!”'],
    ['Vì giữ lock lâu thì nghẽn, optimistic locking không giữ lock.', '“Ốp-ti gì ạ?” Đúng, nhưng toàn tên gọi. Kể chuyện một bạn cầm tờ giấy rồi đi chơi.'],
    ['Vì bạn nộp sau luôn sửa đúng hơn, cứ lấy tờ nộp sau là được rồi.', '“Vậy chữ của bạn đầu mất luôn ạ?” Nộp sau chỉ là tới sau, đâu phải đúng hơn.']],
  gaps: [
    ['Không đóng số thì ai bị thiệt ạ?', 'Bạn nộp trước. Chữ của bạn ấy biến mất mà không ai hay, kể cả bạn nộp sau.', 'Chọn “Không số bản”, bấm “Cùng sửa”, nhìn dòng “Nhỏ”.'],
    ['Hai bạn sửa hai dòng khác nhau, sao vẫn bị mời đọc lại?', 'Vì con số là của cả tờ, cô không biết ai sửa dòng nào. Muốn đỡ phiền thì tách mỗi dòng thành một tờ riêng.'],
    ['Con số đó còn giúp gì nữa không?', 'Có. Hỏi “số 7 còn mới không?”, còn mới thì dùng tiếp tờ đang cầm, khỏi chép lại.', 'Chọn “Có số bản”, bấm “Đọc lại tờ giá”.'],
  ],
  when: ['Nhiều người cùng sửa một thứ: bảng giá, hồ sơ, cấu hình', 'Mở ra sửa vài phút rồi mới bấm lưu', 'App hay đọc lại thứ ít đổi: gửi If-None-Match, chưa đổi thì trả 304'],
  cost: ['App phải giữ số bản và biết xử lý khi gặp 412', 'Tranh nhau nhiều thì bị từ chối hoài, phải thử lại mãi', 'Chỗ nào ghi cũng phải tăng số bản, sót một chỗ là hở'],
  numbers: [['Nộp bản cũ', '412'], ['Bắt buộc mà thiếu If-Match', '428'], ['Đọc lại mà chưa đổi', '304']],
  say: 'Hai người cùng đọc rồi cùng lưu thì người sau đè mất người trước mà không ai hay. Tôi trả ETag khi đọc, lúc lưu bắt gửi lại qua If-Match, lệch thì trả 412 để app đọc bản mới và ghép. Cách này không giữ khóa nên hợp khi ít tranh nhau. Tranh nhau nhiều thì tôi dùng câu lệnh cộng trừ có điều kiện hoặc khóa ngắn.',
  deep: [
    ['Trong database viết thế nào để không bị hở?', 'Gộp kiểm và ghi vào một câu UPDATE: tăng version, với điều kiện id và version đúng như lúc khách đọc. Không dòng nào đổi nghĩa là có người sửa trước (412) hoặc đã xóa (404). Đọc version lên rồi so trong mã thì vẫn hở giữa lúc so và lúc ghi.'],
    ['App nhận 412 rồi thì làm gì tiếp?', 'Đọc bản mới và so trước: có khi chính lần lưu vừa rồi đã vào mà rớt câu trả lời. Chưa vào thì ghép phần vừa sửa: khác trường thì tự ghép, trùng trường thì hỏi người dùng. Đừng lấy ETag mới rồi gửi lại y nguyên nội dung cũ, làm vậy là đè mất như khi chưa có ETag.'],
    ['ETag mạnh và ETag yếu khác nhau chỗ nào?', 'Mạnh là giống nhau từng byte. Yếu (có W/ ở đầu) chỉ nói nội dung tương đương. If-Match đòi kiểu mạnh nên ETag yếu luôn trượt. Dễ vấp khi nginx hay CDN nén câu trả lời rồi đổi ETag thành yếu: đọc thì ổn, lưu thì toàn 412. Cách chữa: để số bản cả trong thân trả lời, app lấy số đó đặt vào If-Match.'],
  ],
  quiz: [
    { q: 'Bình lưu số điện thoại mới của khách. Chi đang mở hồ sơ đó từ trước, lưu ghi chú, thế là số cũ quay lại. Chặn thế nào?', a: ['Bắt gửi kèm số bản khi lưu, lệch thì trả 412', 'Cho màn hình của Chi tự lưu mỗi 5 giây một lần', 'So giờ lưu, bản nào tới sau cùng thì giữ bản đó'], ok: 0, why: 'Chi lưu cả hồ sơ từ một bản cũ mà không ai biết. Tự lưu dày hơn chỉ đè mất nhanh hơn. Giữ bản tới sau cùng chính là chuyện vừa xảy ra.' },
    { q: 'Chỗ xử lý 412, đồng nghiệp viết: lấy ETag mới rồi gửi lại y nguyên nội dung cũ. Kết quả ra sao?', a: ['Vẫn nhận 412 mãi vì nội dung chưa đổi gì', 'Lưu được, và sửa đổi của cả hai đều còn', 'Lưu được, nhưng đè mất sửa đổi vừa rồi'], ok: 2, why: 'Máy chủ chỉ so số bản, không so nội dung. Số bản đã khớp nên cho lưu, còn nội dung vẫn chép từ bản cũ. Phải ghép sửa đổi của mình vào bản mới rồi mới gửi.' },
    { q: 'Giờ cao điểm, 500 người cùng trừ con số “ngăn còn trống” của một ga. Dùng số bản thì bị từ chối liên tục. Đổi sang gì?', a: ['Cho tự thử lại tới 50 lần rồi mới báo lỗi', 'Một câu lệnh trừ thẳng, kèm điều kiện còn ngăn', 'Tạm bỏ kiểm số bản trong giờ cao điểm thôi'], ok: 1, why: 'Trừ thẳng trong kho thì không cần đọc trước, nên không có bản cũ để lệch. Thử lại nhiều chỉ làm chỗ kẹt càng kẹt. Bỏ kiểm thì cho thuê quá số ngăn đang có.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, OLD = ['Nhỏ 10k', 'Lớn 20k'], BIN = 'Nhỏ 12k', CHI = 'Lớn 25k', MY = Y + 2;
    k.platform(10.3, 4.5, '#e8dfc6', Y);
    // Dãy tủ phía sau cho ra dáng một quầy Tủ Nhỏ
    k.build(() => { const p = [[G.box(9.2, 3.1, .7, .05), C.navy, 0, 1.6, 0], [G.box(9.4, .14, .85, .04), C.wood, 0, 3.2, 0]]; for (let i = 0; i < 16; i++) { const x = -3.99 + (i % 8) * 1.14, y = .88 + (i / 8 | 0) * 1.44; p.push([G.box(1.04, 1.34, .06, .03), i % 5 === 2 ? C.sky : '#cfd8cb', x, y, .36], [G.box(.07, .28, .06, .02), C.steel, x + .36, y, .41]); } return p; }).position.set(0, Y, -1.75);
    // Một tờ giá: giấy, hai dòng chữ, con dấu số bản
    const sheet = w => {
      const h = w * .92, g = k.build([[G.box(w, h, .05, .03), C.paper, 0, 0, 0], [G.box(w * .9, .03, .02, .008), '#cfc3a4', 0, h * .02, .03]]), L = [0, 1].map(i => { const s = k.sign('', w * .86, h * .27, { bg: 'none' }); g.add(s); s.position.set(0, h * (.18 - i * .3), .035); return s; });
      const no = k.sign('', w * .46, h * .2, { bg: C.blue, fg: '#fff' }); g.add(no); no.position.set(w * .3, h * .43, .05); g.L = L; g.no = no; g.v = 7; g.t = [...OLD];
      g.put = (i, t, bg = 'none', fg) => { g.t[i] = t; L[i].set(t, bg, fg); return g; }; g.stamp = (v, bg) => { g.v = v; no.set('bản ' + v, bg); return g; }; return g;
    };
    const board = k.build([[G.box(3.4, 3.4, .12, .06), C.woodDark, 0, 0, 0], [G.box(3.2, 3.2, .04, .03), C.dark, 0, 0, .06]]); board.position.set(0, Y + 2.2, -1.05);
    const main = sheet(2.85); main.position.set(0, MY, -.93); const head = k.sign('GIÁ THUÊ', 1.7, .4, { bg: 'none', fg: '#fff' }); head.position.set(-.6, Y + 3.6, -.95);
    // Con dấu đóng số bản
    const seal = k.build([[G.cyl(.3, .32, .2, 24), C.blue, 0, 0, 0, { rx: Math.PI / 2 }], [G.cyl(.09, .14, .4, 16), C.wood, 0, 0, .28, { rx: Math.PI / 2 }], [G.sph(.17), C.wood, 0, 0, .52]]), SEAL = [2.25, Y + 2.75, -.6];
    // Hai nhân viên, mỗi người một giá đỡ
    const X = 3.2, Z = .7, EY = Y + 1.32, mk = (dir, color, o, name) => {
      const p = k.person(color, o); p.position.set(dir * (X + 1.32), Y, Z - .1); p.rotation.y = -dir * .5; p.scale.setScalar(1.15);
      const e = k.build([[G.box(1.95, 1.8, .08, .04), C.wood, 0, 1.2, -.08, { rx: -.12 }], [G.box(1.95, .1, .24, .03), C.woodDark, 0, .4, .08], [G.box(.1, .42, .1, .02), C.woodDark, -.7, .2, .05], [G.box(.1, .42, .1, .02), C.woodDark, .7, .2, .05], [G.box(.1, 1.3, .1, .02), C.woodDark, 0, .55, -.45, { rx: .35 }]]); e.position.set(dir * X, Y, Z);
      const s = sheet(1.7); s.home = [dir * X, EY, Z + .06]; return { p, e, s, name, dir };
    };
    const binh = mk(-1, C.blue, { hat: 'cap', hatColor: C.yellow }, 'Bình'), chi = mk(1, C.orange, { hair: '#5a3a2a' }, 'Chi'), ask = k.sign('', .95, .44, { bg: C.sky }); ask.visible = false;

    let mode = 'no', lost = 0, again = 0;
    const cmp = k.label([0, Y + 4.4, -.9], '', { tone: 'hot' }).show(false);
    const bl = k.explain(board, 'Bảng chung (máy chủ)', () => mode === 'no' ? 'ai nộp gì cũng ghi đè, không hỏi tờ đó chép từ lúc nào.' : 'chỉ nhận tờ có đúng số bản đang dán.', { y: 1.85 });
    for (const w of [binh, chi]) k.explain(w.p, w.name, `chép tờ giá về, sửa một dòng, rồi nộp lại cả tờ.`, { y: 1.42 });
    const sl = k.explain(seal, 'Con dấu', 'mỗi lần lưu xong thì đóng số bản mới lên tờ giá.', { y: .82, x: .75 });
    k.tap(main, () => k.note(mode === 'no' ? 'Tờ giá này không có số bản, nên không ai biết mình đang cầm tờ cũ.' : `Tờ đang dán là bản ${main.v}.`));
    const stats = () => { k.stat('ver', mode === 'no' ? 'không số' : 'bản ' + main.v); k.stat('lost', lost, lost ? 'bad' : ''); k.stat('again', again, again ? 'warn' : ''); };
    const fly = (o, to, s, ms, lift = .7) => { const a = o.position.clone(), s0 = o.scale.x; return k.tween(ms, t => { o.position.set(a.x + (to[0] - a.x) * t, a.y + (to[1] - a.y) * t + Math.sin(t * Math.PI) * lift, a.z + (to[2] - a.z) * t); o.scale.setScalar(s0 + (s - s0) * t); }); };
    const FRONT = [0, MY - .62, -.35], SIDE = [-.45, MY + 1.13, -.6];
    // Chép bảng chung về giá đỡ của một người
    const copy = async (w, ms = 750) => { const s = w.s; s.position.set(0, MY, -.8); s.scale.setScalar(1.6); s.visible = true; [0, 1].forEach(i => s.put(i, main.t[i])); s.stamp(main.v); s.no.visible = mode !== 'no'; await fly(s, s.home, 1, ms); };
    const edit = async (w, i, t) => { k.shake(w.p, 500, .05); await k.wait(350); w.s.put(i, t, C.yellow); k.puff([w.s.home[0], EY + .1, Z + .3], { color: C.yellow, n: 6 }); };
    const save = async (w, i) => { // dán đè cả tờ lên bảng
      [0, 1].forEach(j => { const back = w.s.t[j] === OLD[j] && main.t[j] !== OLD[j]; main.put(j, w.s.t[j], back ? C.red : j === i ? C.mint : 'none', back || j === i ? '#fff' : undefined); }); w.s.visible = false;
      if (mode === 'no') return; await k.move(seal, { x: main.position.x + .86, y: MY + 1.13, z: -.72 }, 260, k.ease.in); main.stamp(main.v + 1, C.mint); stats(); k.puff([.86, MY + 1.1, -.7], { color: C.mint, n: 8 }); await k.move(seal, { x: SEAL[0], y: SEAL[1], z: SEAL[2] }, 320);
    };
    const reset = () => {
      lost = again = 0; OLD.forEach((t, i) => { main.put(i, t); for (const w of [binh, chi]) w.s.put(i, t); }); main.stamp(7, C.blue); main.no.visible = mode !== 'no';
      for (const w of [binh, chi]) { w.s.visible = false; w.s.stamp(7, C.blue); k.state(w.e, null); w.p.position.set(w.dir * (X + 1.32), Y, Z - .1); } seal.position.set(...SEAL); ask.visible = false; cmp.show(false); stats();
    };

    const both = () => k.run(async () => {
      const ver = mode === 'ver'; reset(); k.note(ver ? 'Bình và Chi chép tờ giá về. Cả hai tờ đều đóng “bản 7”.' : 'Bình và Chi cùng chép tờ giá về để sửa.'); await Promise.all([copy(binh), copy(chi)]);
      k.note('Bình đổi ngăn nhỏ thành 12k. Chi đổi ngăn lớn thành 25k.'); await Promise.all([edit(binh, 0, BIN), k.wait(300).then(() => edit(chi, 1, CHI))]); await k.wait(700);
      k.note(ver ? 'Bình nộp trước, tờ của Bình là bản 7, bảng cũng bản 7: nhận.' : 'Bình nộp trước, bảng ghi 12k.', ver ? 'good' : ''); await fly(binh.s, FRONT, 1.3, 700); if (ver) { cmp.text('bản 7 = bản 7').cls('good').show(true); await k.wait(350); } await save(binh, 0); await k.wait(350); cmp.show(false);
      k.note('Tới lượt Chi. Tờ của Chi vẫn ghi giá cũ của ngăn nhỏ.'); await fly(chi.s, FRONT, 1.3, 750);
      if (!ver) { await save(chi, 1); lost = 1; stats(); k.puff([0, Y + 2.4, -.6], { color: C.red, n: 14 }); k.note('Giá 12k của Bình biến mất. Không ai thấy báo lỗi.', 'bad'); await k.shake(binh.p, 700, .08); return; }
      cmp.text('412: bản 7 khác bản 8').cls('hot').show(true); again = 1; stats(); chi.s.no.set('bản 7', C.red); k.note('Tờ của Chi là bản 7 mà bảng đã sang bản 8: không nhận, mời đọc lại.', 'bad'); await k.shake(chi.s, 450, .08); await fly(chi.s, chi.s.home, 1, 600); await k.wait(450); cmp.show(false);
      chi.s.no.set('bản 7', C.blue); k.note('Chi đọc lại bản 8, thấy 12k của Bình, rồi sửa lại dòng của mình.'); await copy(chi, 650); await edit(chi, 1, CHI); await k.wait(350);
      await fly(chi.s, FRONT, 1.3, 650); cmp.text('bản 8 = bản 8').cls('good').show(true); await save(chi, 1); main.put(0, BIN, C.mint, '#fff'); k.note('Bản 9 có đủ 12k của Bình và 25k của Chi.', 'good'); await k.wait(900); cmp.show(false);
    });
    // Đọc lại: có số bản thì chỉ hỏi "còn mới không"
    const reread = () => k.run(async () => {
      reset(); await copy(chi, 600);
      if (mode === 'no') { k.note('Lát sau Chi muốn xem giá còn đúng không. Không có số thì phải chép lại cả tờ.'); await k.wait(700); await copy(chi, 1100); k.note('Chép lại nguyên tờ, mà không có chữ nào khác.', 'bad'); return; }
      const h = [chi.s.home[0] - .75, EY + 1.12, Z + .3]; k.note('Lát sau Chi chỉ hỏi: “Tôi có bản 7, còn mới không?”'); ask.set('bản 7?', C.yellow); ask.visible = true; ask.scale.setScalar(1); ask.position.set(...h); await fly(ask, SIDE, 1, 800);
      ask.set('304', C.mint, '#fff'); await k.wait(350); await fly(ask, h, 1, 800); k.note('304: chưa đổi gì, Chi dùng tiếp tờ đang cầm. Khỏi chép lại.', 'good');
    });
    const setMode = m => { mode = m; k.state(seal, m === 'no' ? 'ghost' : null); sl.text(m === 'no' ? 'Chưa đóng số' : 'Con dấu'); k.run(async () => reset()); };
    setMode('no');

    return {
      fit: { center: [0, 2.15, -.1], box: [10, 4.5, 3.4], az: .1, pol: 1.2, tall: { box: [9.8, 4.4, 2.4], az: .05, pol: 1.18 } },
      stats: [['ver', 'Bảng chung'], ['lost', 'Sửa bị mất'], ['again', 'Mời đọc lại']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Không số bản'], ['ver', 'Có số bản']], value: 'no' },
        { type: 'btn', id: 'both', label: 'Cùng sửa', main: true },
        { type: 'btn', id: 'read', label: 'Đọc lại tờ giá' },
      ],
      hello: 'Bình và Chi cùng sửa một tờ giá. Bấm “Cùng sửa” xem còn lại gì.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'ver' ? 'Tờ giá có đóng số bản, nộp lại phải đúng số. Cho hai người sửa lại xem.' : 'Tờ giá không có số. Ai nộp sau thì tờ đó thắng.'); } if (id === 'both') both(); if (id === 'read') reread(); },
      tick(dt, t) { binh.p.children[0].position.y = Math.abs(Math.sin(t * 2)) * .025; chi.p.children[0].position.y = Math.abs(Math.sin(t * 2 + 1)) * .025; },
    };
  },
};
