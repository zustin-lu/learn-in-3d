// Dây treo trang công thức: mỗi lần sửa là một trang có ngày và tên. Không có Git thì chỉ còn một đống file “cuối”, “cuối thật”.
export default {
  real: 'Sổ công thức bút mực',
  map: [['Một trang công thức', 'Commit'], ['Ngày và tên ở góc trang', 'Ai sửa, sửa gì, lúc nào'], ['Lật lại trang hôm qua', 'Lấy lại commit cũ'], ['Cuốn sổ của tiệm', 'Kho code (repository)']],
  plain: 'Mỗi lần đổi công thức, chép sang một trang mới, ghi ngày và tên người đổi, không xé trang cũ. Hôm nay bánh hỏng thì lật lại trang hôm qua, làm y như vậy là ngon lại.',
  kid: ['Sao không nhớ trong đầu cho nhanh ạ?',
    ['Nhớ được một hai lần thôi. Đổi tới lần thứ mười thì không ai nhớ nổi nữa.', '“Na còn không nhớ hôm qua ăn gì!”'],
    ['Vì Git giữ từng commit nên cần rollback về bản nào thì lấy đúng bản đó.', '“Com-mít là con gì ạ?” Đúng, mà toàn tên gọi. Kể chuyện cuốn sổ có ghi ngày đi.'],
    ['Vì ghi vào sổ thì công thức tự sửa lỗi, lần sau bánh không hỏng nữa đâu.', '“Cuốn sổ biết nấu ăn ạ?” Không. Sổ không ngăn bánh hỏng, sổ giúp quay về lúc chưa hỏng.']],
  gaps: [
    ['Cất nhiều tờ, đặt tên là cuối, cuối thật, cũng là lưu rồi mà?', 'Có lưu, mà không biết tờ nào ngon, ai đổi, đổi gì. Lúc cần thì phải thử lại từng tờ.', 'Chọn “Không có Git”, bấm “Sửa hỏng”, rồi “Tìm bản cũ”.'],
    ['Trang hỏng có nên xé đi không?', 'Đừng xé. Giữ lại để biết vì sao hỏng. Chỉ viết thêm một trang mới, chép theo trang còn ngon.', 'Chọn “Có Git”, bấm “Sửa hỏng”, rồi “Tìm bản cũ”.'],
    ['Đổi mười thứ rồi mới ghi một trang được không?', 'Được, nhưng hỏng thì không biết tại thứ nào. Đổi một thứ, ghi một trang thì dễ tìm hơn.'],
  ],
  when: ['Mọi dự án, kể cả khi chỉ có một mình', 'Cần biết ai sửa dòng này và vì sao', 'Làm nền cho script, CI và mọi bước sau'],
  cost: ['Phải tập thói quen commit nhỏ, ghi rõ lý do', 'Lỡ commit mật khẩu thì phải đổi mật khẩu ngay', 'Chỉ giữ code, không giữ dữ liệu trong database'],
  numbers: [['Quay về hôm qua, có Git', '~20 phút'], ['Không có Git', '~2 ngày ngồi nhớ'], ['Mỗi commit', '1 việc nhỏ']],
  say: 'Mọi thay đổi của tôi đều đi qua Git, mỗi commit một việc và ghi rõ vì sao. Có sự cố thì tôi xem commit nào vừa vào, revert nó trước rồi mới tìm nguyên nhân.',
  deep: [
    ['Commit nhỏ tới đâu là vừa?', 'Một commit, một ý, đọc tiêu đề là hiểu. Nhỏ thì dễ đọc, dễ tìm chỗ hỏng, và revert không kéo theo việc khác.'],
    ['Ngoài code thì cất gì vào Git nữa?', 'Script deploy, file pipeline, file mô tả hạ tầng (Terraform), cả script đổi cấu trúc database. Nhờ vậy cả hệ thống có lịch sử, không riêng gì code.'],
    ['Nhánh chính hỏng thì sửa tiếp hay lùi lại?', 'Martin Fowler khuyên coi đó là việc gấp nhất, và thường thì revert commit gây lỗi trước. Nhánh chính chạy lại rồi hãy sửa cho kỹ.'],
  ],
  quiz: [
    { q: 'App trắng trang sau lần sửa sáng nay. Bạn có dùng Git. Làm gì trước?', a: ['Viết lại file hỏng theo trí nhớ', 'Xóa kho code rồi làm lại từ đầu', 'Lấy lại commit chạy tốt gần nhất'], ok: 2, why: 'Cứu khách trước. Commit hỏng vẫn còn trong lịch sử để xem lại sau.' },
    { q: 'Ba tháng nữa có người đọc lại. Lời ghi commit nào giúp họ nhất?', a: ['“Tăng giá bánh kem lên 39k theo bảng giá mới”', '“Cập nhật nhiều thứ, sửa vài chỗ lặt vặt”', '“Bản cuối, chạy được rồi, đừng đụng vào”'], ok: 0, why: 'Nói rõ sửa gì và vì sao. Ngày giờ và tên người sửa thì Git đã tự ghi.' },
    { q: 'An nói: “Làm một mình thì cần gì Git”. Bạn trả lời sao?', a: ['Đúng, Git chỉ để chia việc trong nhóm', 'Vẫn cần, tuần sau bạn cũng quên hôm nay sửa gì', 'Cần, vì có Git thì code không còn lỗi nữa'], ok: 1, why: 'Người hay cần bản cũ nhất chính là mình. Git không ngăn lỗi, nó giúp quay lại được.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = i => -3.45 + i * 1.38, PY = 2.1, PZ = -1.55;
    const P = [['T2', 'Bạn', 'làm trang thực đơn'], ['T3', 'An', 'thêm ảnh bánh'], ['T4', 'Bạn', 'thêm giỏ hàng'], ['Hôm qua', 'An', 'sửa lỗi chữ'], ['Hôm nay', 'Bạn', 'đổi giá bánh'], ['Mới', 'Bạn', 'quay về bản hôm qua']];
    const ZIP = [['cuoi.zip', 'mở ra, thiếu ảnh bánh.'], ['cuoi_v2.zip', 'không có giỏ hàng, chắc cũ lắm rồi.'], ['moi.zip', 'mở không lên. Của ai đây?'], ['cuoi_v2_that.zip', 'trắng trang.'], ['cuoi_OK.zip', 'không OK chút nào.']];
    k.platform(9.8, 5.8, '#e9d3ae', Y);
    // Dây treo và hai cột
    const line = k.build([[G.cyl(.09, .11, 3.1, 14), C.woodDark, -4.4, 1.55, 0], [G.cyl(.09, .11, 3.1, 14), C.woodDark, 4.4, 1.55, 0], [G.cyl(.03, .03, 8.8, 8), C.navy, 0, 2.95, 0, { rz: Math.PI / 2 }]]); line.position.set(0, Y, PZ);
    const lineL = k.explain(line, 'Lịch sử trong Git', 'mỗi trang là một commit: ai sửa, sửa gì, lúc nào. Bấm vào trang để đọc.', { y: 3.2, x: -3 });
    // Trang công thức: khung giấy + chữ lớn
    const sheet = (t, w = 1.26, h = 1.5) => { const b = k.build([[G.box(w, h, .06, .04), C.paper, 0, 0, 0], ...[-.28, -.44, -.6].map((y, i) => [G.box(w * (.7 - i * .1), .05, .02, .01), C.steel, -w * i * .05, y, .035])], `trang${w}${h}`), s = k.sign(t, w * .92, .82, { bg: 'none', size: .27 }); s.position.set(0, .3, .045); const g = k.group(b, s); g.body = b; g.say = s; return g; };
    const pages = P.map((p, i) => { const g = sheet(`${p[0]}\n${p[1]}`), peg = k.build([[G.box(.1, .26, .1, .03), C.yellow, 0, .8, .02]], 'kep'); g.add(peg); k.tap(g, () => k.note(`${p[0]}, ${p[1]}: ${p[2]}.${i === 4 && broken ? ' Từ trang này app trắng trang.' : ''}`)); return g; });
    const shelf = k.build([[G.box(8.2, .12, .9, .04), C.wood, 0, 1.3, 0], ...[-3.7, 0, 3.7].map(x => [G.box(.16, 1.26, .7, .03), C.woodDark, x, .64, 0])]); shelf.position.set(0, Y, PZ); k.tap(shelf, () => k.note('Kệ file: không ngày, không tên người sửa, không biết cái nào chạy được.'));
    const zips = ZIP.map(([n, t], i) => { const b = k.build([[G.box(1.4, .95, .2, .05), C.yellow, 0, .48, 0], [G.box(.5, .14, .2, .03), C.yellow, -.4, .98, 0], [G.box(.12, .95, .22, .01), C.woodDark, .5, .48, 0]], 'zip'), s = k.sign(n, 1.06, .34, { bg: '#fffdf7', size: .19 }); s.position.set(-.1, .5, .115); const g = k.group(b, s); g.body = b; g.position.set(-3.2 + i * 1.6, Y + 1.36, PZ + (i % 2 ? .12 : -.12)); g.rotation.set(-.08, [.2, -.15, .1, -.2, .18][i], [.05, -.04, .06, -.05, .03][i]); k.tap(g, () => k.note(`${n}: ${broken ? t : 'không ngày, không tên. Trong này có gì, chỉ có mở ra mới biết.'}`)); return g; });
    // Bản đang dùng trên giá, và chiếc bánh làm theo bản đó
    const easel = k.build([[G.box(.08, 1.5, .08, .02), C.woodDark, -.4, .72, -.1, { rz: .12 }], [G.box(.08, 1.5, .08, .02), C.woodDark, .4, .72, -.1, { rz: -.12 }], [G.box(1.3, .08, .26, .02), C.wood, 0, .42, .02]]); easel.position.set(-.7, Y, 1.1);
    const now = sheet('Bản\nhôm qua', 1.3, 1.4); now.position.set(-.7, Y + 1.17, 1.18);
    const stand = k.build([[G.cyl(.85, .95, .5, 32), C.white, 0, .25, 0], [G.cyl(.95, .95, .08, 32), C.wood, 0, .54, 0]]);
    const cake = k.cake(C.pink), CY = .58, app = k.group(stand, cake); app.position.set(2.3, Y, 1);
    const you = k.person(C.orange), copy = sheet('', 1.3, 1.4);
    k.explain(now, 'Bản đang dùng', () => broken ? 'đang ghi giá mới, và app hỏng từ lúc đó.' : 'app khách thấy được làm từ đúng trang này.', { y: -1.25, z: 1 });
    const appL = k.explain(app, 'App', 'làm theo bản đang dùng. Công thức sai thì bánh xẹp, app trắng trang.', { y: -.1, z: 1.25 });
    k.explain(you, 'Bạn', 'ai rồi cũng có lần sửa hỏng. Quan trọng là quay lại được.', { y: 1.4 });

    let git = false, broken = false, busy = false;
    const HOME = [-3.1, 1], set = (g, i) => { g.position.set(X(i), Y + PY, PZ); g.rotation.set(0, 0, 0); g.scale.setScalar(1); };
    const good = () => { k.state(cake, null); cake.scale.set(1.75, 1.75, 1.75); cake.position.y = CY; appL.text('App').cls(''); };
    const reset = () => { broken = busy = false; pages.forEach((p, i) => { set(p, i); p.visible = git && i < 4; k.state(p.body, null); }); zips.forEach(z => { z.visible = !git; k.state(z.body, null); }); line.visible = git; shelf.visible = !git; lineL.show(git); copy.visible = false; now.say.set('Bản\nhôm qua'); k.state(now.body, null); good(); you.position.set(HOME[0], Y, HOME[1]); you.rotation.y = .5; k.stat('back', '–'); k.stat('who', git ? 'Có' : 'Không', git ? 'good' : ''); k.stat('keep', git ? '4 bản' : '?'); };
    const walk = (x, z, ms) => { const a = you.position.x, b = you.position.z; you.rotation.y = Math.atan2(x - a, z - b); return k.tween(ms, t => you.position.set(a + (x - a) * t, Y + Math.abs(Math.sin(t * Math.PI * 3)) * .07, b + (z - b) * t)).then(() => { you.rotation.y = Math.PI; }); };
    // Tờ giấy bay từ chỗ này sang chỗ kia
    const fly = async (text, a, b, ms = 700) => { copy.say.set(text); copy.visible = true; copy.scale.setScalar(1); copy.position.set(...a); await k.hop(copy, { x: b[0], y: b[1], z: b[2] }, .5, ms); copy.visible = false; };
    const EASEL = [-.7, Y + 1.17, 1.3], hang = i => [X(i), Y + PY, PZ + .2];
    const spoil = () => k.run(async () => {
      reset(); busy = true; k.note('Hôm nay bạn đổi giá bánh, rồi lưu.'); await walk(-1.85, 1.2, 450); k.shake(now, 600, .04); await k.wait(500); now.say.set('Hôm nay\ngiá mới');
      if (git) { await fly('Hôm nay\nBạn', EASEL, hang(4)); pages[4].visible = true; k.pop(pages[4]); k.stat('keep', '5 bản'); await k.wait(400); } else { k.puff(EASEL, { n: 12, color: C.paper }); k.note('Lưu đè. Bản hôm qua biến mất từ giây phút này.'); await k.wait(1300); }
      broken = true; k.state(now.body, 'hot'); k.state(cake, 'dead'); k.puff([2.3, 1.6, 1], { n: 16, color: [C.red, C.gray] }); k.tween(400, t => { cake.scale.set(1.75 + .3 * t, 1.75 - 1.15 * t, 1.75 + .3 * t); }); appL.text('Trắng trang!').cls('hot'); if (!git) k.stat('keep', '0', 'bad'); await k.wait(600); busy = false;
      k.note(git ? 'App trắng trang. Nhưng mọi trang trước vẫn còn treo đó. Bấm “Tìm bản cũ”.' : 'App trắng trang, mà bản chạy ngon thì vừa bị đè mất. Bấm “Tìm bản cũ”.', 'bad');
    });
    const find = () => {
      if (!broken) return k.note(busy ? 'Khoan, đang lưu dở.' : 'App đang chạy ngon. Bấm “Sửa hỏng” trước đã.');
      k.run(async () => {
        if (!git) {
          zips.forEach(z => k.state(z.body, null)); k.stat('back', '…');
          for (let i = 0; i < 5; i++) { await walk(zips[i].position.x, -.35, i ? 380 : 600); k.shake(zips[i], 450, .06); k.note(`${ZIP[i][0]}: ${ZIP[i][1]}`); await k.wait(900); k.state(zips[i].body, 'dead'); }
          await walk(...HOME, 600); you.rotation.y = .5; k.stat('back', '~2 ngày', 'bad'); k.note('Không file nào là bản hôm qua. Đành ngồi nhớ mà viết lại, mất ~2 ngày.', 'bad'); return;
        }
        pages[5].visible = false; [3, 4].forEach(i => k.state(pages[i].body, null)); await walk(X(4), -.3, 700); k.state(pages[4].body, 'hot'); k.shake(pages[4], 400, .05); k.note('Trang cuối: “Hôm nay, Bạn: đổi giá bánh”. App hỏng từ đây.'); await k.wait(1700);
        await walk(X(3), -.3, 450); k.state(pages[3].body, 'good'); k.note('Lùi một trang: “Hôm qua, An: sửa lỗi chữ”. Bản này chạy tốt.'); await k.wait(1500);
        await fly('Hôm qua\nAn', hang(3), EASEL, 800); now.say.set('Bản\nhôm qua'); k.state(now.body, null); good(); k.pop(cake, 0, 1.75); k.puff([2.3, 1.9, 1], { n: 18, color: [C.mint, C.yellow, C.pink] }); appL.text('App chạy lại').cls('good'); broken = false; k.stat('back', '~20 phút', 'good');
        await fly('Mới\nBạn', EASEL, hang(5), 600); pages[5].visible = true; k.pop(pages[5]); k.stat('keep', '6 bản', 'good'); await walk(...HOME, 500); you.rotation.y = .5;
        k.note('Quay về cũng là một trang mới. Trang hỏng còn đó để xem lại vì sao.', 'good');
      });
    };
    reset();

    return {
      fit: { center: [0, 1.6, .25], box: [9.6, 3.6, 4.6], az: .08, pol: 1.12, tall: { center: [0, 1.5, .3], box: [9, 3.3, 4.2], az: 0, pol: 1.08 } },
      stats: [['back', 'Quay lại mất'], ['who', 'Biết ai sửa'], ['keep', 'Bản cũ còn']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Không có Git'], ['git', 'Có Git']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Sửa hỏng', main: true },
        { type: 'btn', id: 'find', label: 'Tìm bản cũ' },
      ],
      hello: 'App đang chạy ngon. Bấm “Sửa hỏng”, rồi thử “Tìm bản cũ”.',
      on(id, v) { if (id === 'mode') { git = v === 'git'; k.run(async () => reset()); k.note(git ? 'Mỗi lần sửa treo thêm một trang, có ngày, có tên.' : 'Lưu đè, thỉnh thoảng nén ra một file để dành.'); } if (id === 'go') spoil(); if (id === 'find') find(); },
    };
  },
};
