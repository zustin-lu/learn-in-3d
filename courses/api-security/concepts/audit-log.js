// Tủ 12 bị mở lúc 2 giờ sáng: không ghi gì, sổ bút chì tẩy được, và sổ chỉ viết thêm có bản cất nhà khác.
export default {
  real: 'Cuốn sổ trực tủ',
  map: [['Ai, làm gì, tủ nào, lúc nào, kết quả', 'Actor, action, target, time, outcome'], ['Sổ chỉ viết thêm, có số dòng', 'Append-only, nối hash từng dòng'], ['Cuốn chép cất ở nhà bên', 'Kho log riêng, khóa xóa (WORM)'], ['Giấy nháp của thợ máy', 'Log gỡ lỗi (debug log)']],
  plain: 'Tủ 12 bị mở lúc hai giờ sáng mà không ai nhớ. Nên có cuốn sổ: ai mở tủ nào, lúc mấy giờ, được hay không. Viết bằng mực, có số dòng, chép thêm một cuốn cất nhà bên. Ai tẩy là biết ngay.',
  kid: ['Lỡ người ta tẩy mất một dòng trong sổ thì sao ạ?',
    ['Dòng nào cũng có số. Thiếu một số là biết, rồi mở cuốn ở nhà bên ra xem.', '“Vậy là có hai cuốn, tẩy một cuốn cũng không giấu được!”'],
    ['Log append-only có hash nối nhau, thiếu một dòng là lệch, so với bản WORM.', '“Hát gì cơ ạ?” Đúng, nhưng chỉ cần nói tới số dòng và cuốn cất ở nhà bên.'],
    ['Không sao đâu. Người trực nhớ hết mà, cứ hỏi lại rồi viết bù dòng đó vào.', '“Hai giờ sáng thì ai thức mà nhớ ạ?” Vậy nên mới cần sổ. Trí nhớ không làm chứng được.']],
  gaps: [
    ['Ghi luôn mã mở tủ vào sổ cho đủ được không?', 'Không. Ai đọc sổ là mở được tủ. Chỉ ghi nhập đúng hay sai, không ghi mã đã nhập.'],
    ['Người giữ sổ mà là người xấu thì sao?', 'Người mở tủ thì không được giữ sổ. Cuốn thứ hai nằm nhà bên, người trong kho không với tới.', 'Chọn “Chỉ viết thêm”, bấm “Tẩy một dòng”.'],
    ['Ghi hết mọi thứ cho chắc được không ạ?', 'Nhiều quá thì không ai đọc. Chỉ ghi việc quan trọng: mở tủ, đổi quyền, xem đồ của người khác, và cả lần bị từ chối.'],
  ],
  when: ['Mở tủ hộ khách, đổi quyền, xuất dữ liệu, đăng nhập', 'Nhân viên hỗ trợ xem được dữ liệu của khách', 'Khách lớn hoặc kiểm toán hỏi ai đã làm gì'],
  cost: ['Tốn chỗ chứa nhiều tháng, có khi nhiều năm', 'Sổ là dữ liệu nhạy cảm mà lại không xóa được: ghi mã khách thay cho tên, giới hạn người đọc', 'Khi ghi sổ hỏng phải chọn: chặn việc lại hay cho qua'],
  numbers: [['PCI DSS bắt giữ ít nhất', '12 tháng'], ['Trong đó tra được ngay', '3 tháng'], ['Mỗi dòng theo PCI DSS (5 ô trên, thêm “từ đâu”)', '6 ô']],
  say: 'Audit log trả lời ai làm gì, với cái gì, lúc nào, từ đâu, kết quả ra sao. Tôi ghi ở máy chủ, chung transaction với thay đổi, rồi đẩy sang kho khác chỉ cho ghi thêm, nên chiếm được app cũng không tẩy được dòng đã đẩy. Không ghi mật khẩu hay token. Đổi lại tốn chỗ, và phải có người xem cảnh báo.',
  deep: [
    ['Khác gì log gỡ lỗi?', 'Log gỡ lỗi để sửa máy: được lấy mẫu, đổi định dạng, xóa sau vài tuần. Audit log để làm chứng: ghi đủ, khuôn cố định, giữ lâu, ít người được đọc. Dùng chung một ống thì có ngày bị cắt bớt cho rẻ và mất đúng dòng cần.'],
    ['Quản trị viên toàn quyền database thì sổ còn tin được không?', 'Không, nếu sổ nằm trong tầm tay họ. Đẩy sang tài khoản khác và khóa xóa có hạn, ví dụ S3 Object Lock chế độ compliance. Nối hash chỉ giúp phát hiện, mà người toàn quyền vẫn cắt được phần đuôi hoặc tính lại cả chuỗi, trừ khi mốc hash được gửi ra ngoài đều đặn.'],
    ['Ghi sổ bị lỗi thì có cho làm tiếp không?', 'Tùy việc. Mở tủ hộ khách hay đổi quyền thì nên dừng lại. Việc thường thì ghi vào bảng outbox chung transaction rồi đẩy đi sau. Hay sai ở chỗ commit xong mới gửi thẳng ra ngoài: app chết đúng lúc đó là mất dòng mà không ai biết.'],
  ],
  quiz: [
    { q: 'Khách kiện vì tủ bị mở lúc 2 giờ sáng. Dòng nào giúp được nhiều nhất?', a: ['02:00, nhân viên T07 mở tủ 12, được', '02:00, POST /mo-tu, mã 200, 35 ms', '02:00, có người mở tủ, mã đã nhập ‹mã›'], ok: 0, why: 'Dòng đầu có đủ người, việc, vật, giờ, kết quả. Dòng thứ hai là log gỡ lỗi, không biết ai và tủ nào. Dòng thứ ba thiếu người, lại làm lộ mã mở tủ.' },
    { q: 'Cả tổ hỗ trợ dùng chung tài khoản “hotro”. Sổ ghi đủ mọi lần mở tủ. Còn thiếu gì?', a: ['Thiếu số dòng, nên rất dễ bị tẩy mất', 'Thiếu giờ, vì nhiều người vào cùng lúc', 'Thiếu người thật, nên không hỏi được ai'], ok: 2, why: 'Sổ chỉ ghi được tài khoản. Dùng chung thì mọi dòng đều là “hotro”. Số dòng và giờ vẫn ghi bình thường, chúng không cho biết ai ngồi sau tài khoản.' },
    { q: 'Kẻ gian chiếm được máy chủ app và muốn xóa dấu vết. Cách nào giữ được sổ?', a: ['Để cùng database, đặt tên bảng khó đoán', 'Đẩy ngay sang kho khác, app chỉ ghi thêm', 'Cuối ngày chép sổ một lần sang ổ khác'], ok: 1, why: 'App không có quyền xóa ở kho kia nên dòng đã đẩy thì còn, dù kẻ gian vẫn viết thêm được dòng giả. Bảng khó đoán vẫn nằm trong tầm tay app, còn chép cuối ngày thì kẻ gian có cả ngày để tẩy trước.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, NIGHT = '#33415c';
    k.platform(8.05, 4, '#e6dcc2', Y).position.set(-1.1, 0, -.15); k.platform(1.95, 4, '#d5e2d6', Y).position.set(4.2, 0, -.15);
    // Dãy 12 tủ, tủ 12 ở góc dưới bên phải, cửa mở được
    const wall = k.build(() => { const p = [[G.box(2.3, 2.7, .9, .06), C.steel, 0, 1.35, 0], [G.box(2.45, .1, 1.05, .04), C.dark, 0, .05, 0]]; for (let i = 0; i < 12; i++) { const x = -.72 + (i % 3) * .72, y = 2.32 - (i / 3 | 0) * .64; p.push([G.box(.64, .56, .05, .03), i === 11 ? '#3b4745' : ['#dfe6dc', C.sky, '#f0dcc0'][(i + (i / 3 | 0)) % 3], x, y, .46]); if (i < 11) p.push([G.box(.05, .16, .05, .015), C.dark, x + .22, y, .5]); } return p; });
    wall.position.set(-3.85, Y, -.95);
    const door = k.build([[G.box(.66, .58, .07, .03), C.yellow, -.33, 0, 0], [G.box(.05, .16, .06, .015), C.dark, -.56, 0, .05]]), no = k.sign('12', .4, .4, { bg: 'none' }); door.add(no); no.position.set(-.27, 0, .042); wall.add(door); door.position.set(1.05, .4, .52);
    const cam = k.build([[G.box(.1, .3, .1, .02), C.dark, 0, .15, 0], [G.box(.3, .24, .5, .05), C.white, 0, .36, .1], [G.cyl(.1, .1, .12, 16), C.dark, 0, .36, .38, { rx: Math.PI / 2 }], [G.sph(.04, 8), C.red, .1, .43, .36, { f: 'glow' }]]); wall.add(cam); cam.position.set(.85, 2.68, .1); cam.rotation.set(0, .5, 0);
    const clock = k.sign('', 1.3, .52), moon = k.mesh(G.sph(.24, 20), '#f6ecc6', { emissive: '#f6ecc6', glow: .5 }); wall.add(clock, moon); clock.position.set(-.2, 3.05, .3); moon.position.set(-1.12, 3.05, .3);
    const box = k.crate(C.orange, .4);
    // Cuốn sổ lớn, tự kẻ chữ theo cột lên một tấm vải vẽ
    const BW = 4.7, book = k.build(() => { const p = [[G.box(5, 2.75, .14, .06), '#b46a52', 0, 1.78, 0], [G.box(BW + .06, 2.5, .05, .02), '#fbf4e2', 0, 1.74, .07], [G.box(.14, 1, .5, .04), C.woodDark, -1.9, .4, -.2], [G.box(.14, 1, .5, .04), C.woodDark, 1.9, .4, -.2]]; for (let i = 0; i < 9; i++) p.push([G.torus(.09, .025), C.dark, -2 + i * .5, 3.1, .04, { ry: Math.PI / 2 }]); return p; });
    book.position.set(.2, Y, -1); book.rotation.x = -.08;
    const page = k.sign('', BW, 2.4, { bg: 'none' }); book.add(page); page.position.set(0, 1.74, .105);
    const glass = k.mesh(G.box(BW + .1, 2.52, .05, .02), '#bfe0ea', { opacity: .2, rough: .1 }); book.add(glass); glass.position.set(0, 1.74, .17);
    const lamp = k.mesh(G.sph(.13, 14), C.mint, { emissive: C.mint, glow: .6 }); book.add(lamp); lamp.position.set(2.2, 3.3, 0);
    const pencil = k.build([[G.cyl(.09, .09, 1.7, 6), C.yellow, 0, .95, 0], [G.cone(.09, .24, 6), '#f1d9b5', 0, .0, 0, { rx: Math.PI }], [G.cyl(.095, .095, .16, 12), C.steel, 0, 1.86, 0], [G.cyl(.09, .09, .16, 12), C.pink, 0, 2, 0]]); book.add(pencil); pencil.position.set(2.62, .2, .35); pencil.rotation.z = -.12;
    // Nhà bên giữ cuốn chép, và giấy nháp của thợ
    const hut = k.build(() => [[G.box(1.55, 1.5, 1.3, .06), C.white, 0, .75, 0], [G.roof(2, .7, 1.75), C.blue, 0, 1.84, 0], [G.box(1.24, 1.02, .05, .03), '#b46a52', 0, .82, .65]]), copy = k.sign('', 1.12, .9, { bg: '#fbf4e2' }); hut.add(copy); copy.position.set(0, .82, .69); hut.position.set(4.2, Y, -1);
    const junk = k.build(() => { const p = []; for (let i = 0; i < 6; i++) p.push([G.box(.52, .02, .68, .008), i % 2 ? '#ffffff' : '#ece7d8', (i * 37 % 5 - 2) * .11, .02 + i * .03, (i * 23 % 5 - 2) * .08, { ry: i * 1.3 }]); p.push([G.box(.3, .02, .02, .005), C.steel, 0, .2, .05, { ry: .3 }], [G.box(.36, .02, .02, .005), C.steel, 0, .2, .15, { ry: .3 }]); return p; }); junk.position.set(2.35, Y, 1.25);
    // Ba nhân viên trực và An
    const HOME = [[-.65, 1.3], [.3, 1.3], [1.2, 1.3]], staff = [C.blue, C.mint, C.purple].map((c, i) => k.person(c, { hair: ['#2b2233', '#7a4a2f', '#5b5f66'][i] })), an = k.person(C.pink, { hair: '#4b2f2a' });
    // Ban đêm Tài chỉ là một cái bóng có dấu hỏi: người xem cũng không biết là ai
    const shade = k.build([[G.lathe([[0, 0], [.27, 0], [.29, .05], [.2, .42], [.13, .66], [0, .7]]), '#5a6680', 0, 0, 0], [G.sph(.235), '#5a6680', 0, .88, 0]]), what = k.sign('?', .4, .4, { bg: 'none', fg: '#fff' }), tai = k.group(staff[0], shade); shade.add(what); what.position.set(0, .9, -.25); what.rotation.y = Math.PI; staff[0] = tai;
    const hide = b => { tai.children[0].visible = !b; shade.visible = b; };
    const rub = k.build([[G.box(.3, .2, .16, .04), C.pink, 0, 0, 0], [G.box(.16, .21, .17, .03), C.white, .1, 0, 0]]);
    const says = [[-.65, 'Không phải tôi'], [1.2, 'Không nhớ']].map(([x, t]) => k.label([x, Y + 1.35, 1.3], t).show(false));

    let mode = 'none', rows = []; const OLD = [['21:10', 'An', 'mở tủ 5', 'được'], ['23:45', 'Bình', 'mở tủ 9', 'sai mã']], HIT = ['02:00', 'Tài', 'mở tủ 12', 'được'], TRY = ['02:05', 'Tài', 'tẩy sổ', 'bị chặn'], LATE = ['07:30', 'Chi', 'mở tủ 3', 'được'];
    const paint = (hot = -1, fade = -1, a = 1) => {
      const tex = page.material.map, cv = tex.image, c = cv.getContext('2d'), ink = mode === 'ink', X = [10, 85, 234, 356, 574], f = s => { c.font = `700 ${s}px "Be Vietnam Pro", system-ui, sans-serif`; };
      c.clearRect(0, 0, cv.width, cv.height); if (mode !== 'none') {
        c.textBaseline = 'middle'; c.textAlign = 'left'; f(25); c.fillStyle = '#a0764f'; ['Số', 'Giờ', 'Ai', 'Việc', 'Kết quả'].forEach((t, j) => { if (j || ink) c.fillText(t, X[j], 28); });
        for (let i = 0; i < 4; i++) { const y = 92 + i * 82, r = rows[i]; if (i === hot && r) { c.fillStyle = '#f7d98d'; c.beginPath(); c.roundRect(4, y - 37, cv.width - 8, 72, 14); c.fill(); } c.fillStyle = '#d9c9a4'; c.fillRect(8, y + 38, cv.width - 16, 3); if (!r) continue; c.globalAlpha = i === fade ? a : 1; f(43); [ink ? 40 + i : '', ...r].forEach((t, j) => { c.fillStyle = j === 4 && t !== 'được' ? '#b5402c' : j === 0 ? '#2f7d60' : ink ? '#2c3f37' : '#7e837b'; c.fillText(t, X[j], y); }); c.globalAlpha = 1; }
      } tex.needsUpdate = true;
    };
    const write = r => { rows.push(r); k.stat('n', mode === 'none' ? 'chưa có sổ' : rows.length); paint(); if (mode === 'ink') copy.set(`${rows.length} dòng\n40 tới ${39 + rows.length}`); };
    const time = (t, day) => { clock.set(t, day ? '#f7e3a6' : NIGHT, day ? C.navy : '#ffe9a8'); moon.material.color.set(day ? C.yellow : '#f6ecc6'); moon.material.emissive.set(day ? C.yellow : '#f6ecc6'); };
    const who = (t, tone) => k.stat('who', t, tone), light = c => { lamp.material.color.set(c); lamp.material.emissive.set(c); };
    const reset = () => {
      [wall, book, hut, junk, box, an, ...staff].forEach(o => o.scale.setScalar(1)); staff.forEach((s, i) => { s.position.set(HOME[i][0], Y, HOME[i][1]); s.rotation.y = 0; k.state(s, null); }); hide(false); an.position.set(-4.1, Y, 1.05); an.rotation.y = 1; an.visible = false; book.position.x = .2;
      door.rotation.y = 0; box.visible = rub.visible = false; says.forEach(l => l.show(false)); light(C.mint); rows = []; paint(); if (mode !== 'none') OLD.forEach(write); else k.stat('n', 'chưa có', 'warn');
      time('02:00'); who('chưa rõ'); k.stat('gone', '0');
    };
    const line = k.path([[-2.9, 2.9, -.3], [-.4, 2.3, -.7]], { lift: .8 }), over = k.path([[2.4, 2.3, -.7], [4.2, 1.1, -.2]], { lift: .9 });
    const log = async r => { if (mode === 'none') return; await k.send(line, { color: C.yellow, speed: 6, size: .15 }); write(r); if (mode === 'ink') await k.send(over, { color: C.mint, speed: 6, size: .15 }); };
    const back = () => k.move(tai, { x: HOME[0][0], z: HOME[0][1], ry: 0 }, 650);
    const morning = async () => { time('08:00', true); hide(false); an.visible = true; await k.pop(an); };

    const open = () => k.run(async () => {
      reset(); k.note('Hai giờ sáng, có người mở tủ 12 rồi lấy đồ đi.'); hide(true); await k.move(tai, { x: -2.1, z: .3, ry: -2.3 }, 800);
      await k.tween(380, t => { door.rotation.y = 1.9 * t; }); box.visible = true; box.position.set(-3.1, Y + .2, -.4); const w = log(HIT); await k.hop(box, { x: -2.1, y: Y + 1.15, z: .3 }, .5, 520); await w;
      await k.move(box, { s: .01 }, 260); box.visible = false; box.scale.setScalar(1); await back();
      k.note('Sáng ra An hỏi: “Ai mở tủ của tôi?”'); await morning(); await k.wait(800);
      if (mode === 'none') { says.forEach(l => l.show(true)); who('không biết', 'bad'); k.note('Không ai nhớ, và cũng không có gì để tra lại.', 'bad'); return; }
      who('Tài', 'good'); k.state(tai, 'hot'); if (rows.length < 4) write(LATE); paint(2);
      if (mode === 'ink') { k.note('Dòng 42: Tài mở tủ 12 lúc 02:00. Cuốn ở nhà bên cũng ghi vậy.', 'good'); return; }
      k.note('Sổ ghi rõ: Tài mở tủ 12 lúc 02:00. Biết ngay phải hỏi ai.', 'good'); await k.wait(2400); k.note('Nhưng viết bút chì thì tẩy được. Bấm “Tẩy một dòng”.');
    });
    const erase = () => k.run(async () => {
      reset(); if (mode === 'none') { k.note('Chưa có sổ thì kẻ xấu khỏi cần tẩy gì cả.', 'bad'); return; }
      write(HIT); door.rotation.y = 1.9; time('02:05'); hide(true); k.note('Tài quay lại, muốn tẩy dòng ghi tên mình.'); await k.move(tai, { x: -1.2, z: -.15, ry: Math.PI }, 800);
      const y0 = Y + 1.5; rub.visible = true; rub.position.set(-1.2, y0, -.7); const wipe = k.tween(950, t => { rub.position.x = -1.2 + Math.sin(t * 22) * .5; if (mode === 'pencil') paint(-1, 2, 1 - t); }, k.ease.lin);
      if (mode === 'pencil') {
        await wipe; rows.splice(2, 1); k.stat('n', rows.length); paint(); k.puff([-.8, 1.6, -.6], { color: C.pink, n: 10 }); k.stat('gone', '1', 'bad'); k.note('Tẩy cái là mất. Sổ không có số dòng nên không để lại dấu.', 'bad'); rub.visible = false; await back(); await k.wait(500);
        write(LATE); k.note('Sáng ra An hỏi: “Ai mở tủ của tôi?”'); await morning(); await k.wait(700); who('không biết', 'bad'); k.note('Sổ trông vẫn liền mạch. Không ai biết đã thiếu một dòng.', 'bad'); return;
      }
      light(C.red); await wipe; k.note('Sổ này chỉ cho viết thêm, không sửa, không xóa.', 'good'); await k.shake(tai, 500, .05); rub.visible = false; await log(TRY); paint(3); k.note('Lần tẩy hụt cũng thành dòng 43, và đèn báo đỏ lên.', 'good'); await back();
      await morning(); who('Tài', 'good'); k.state(tai, 'hot'); await k.wait(700); k.note('Có lấy hẳn cuốn này đi, cuốn ở nhà bên vẫn còn đủ dòng.', 'good'); await k.tween(420, t => hut.scale.setScalar(1 + Math.sin(t * Math.PI) * .09), k.ease.lin);
    });

    k.explain(wall, 'Dãy tủ', () => mode === 'none' ? 'có người mở tủ 12 mà không ai ghi lại.' : 'mỗi lần mở, máy tự ghi một dòng vào sổ, kể cả lần sai mã.', { y: 3.5 });
    const bl = k.explain(book, 'Sổ mở tủ', () => mode === 'none' ? 'chưa có. Chuyện gì xảy ra thì xảy ra.' : mode === 'pencil' ? 'ghi đủ, nhưng ai vào được app cũng tẩy được.' : 'ghi ai, việc gì, tủ nào, lúc nào, kết quả. Không ghi mã mở tủ.', { y: 3.3 });
    k.explain(hut, 'Nhà bên', () => mode === 'ink' ? 'tài khoản khác giữ. App gửi thêm được, không xóa được.' : 'chưa có cuốn chép nào ở đây.', { y: 2.35 });
    k.explain(junk, 'Giấy nháp', 'log gỡ lỗi của thợ, để sửa máy. Vài tuần là vứt, không làm chứng được.', { y: -.5, z: .4 });
    staff.forEach(s => k.tap(s, () => k.note('Nhân viên trực: ai cũng mở được tủ hộ khách, nên càng phải ghi lại.')));
    const setMode = m => { mode = m; k.state(book, m === 'none' ? 'ghost' : null); k.state(cam, m === 'none' ? 'ghost' : null); k.state(hut, m === 'ink' ? null : 'ghost'); copy.visible = glass.visible = lamp.visible = m === 'ink'; pencil.visible = m === 'pencil'; bl.text(m === 'none' ? 'Chưa có sổ' : 'Sổ mở tủ'); k.run(async () => reset()); };
    setMode('none');

    return {
      fit: { center: [.05, 1.65, .1], box: [10.1, 3.7, 3.8], az: .06, pol: 1.16, tall: { center: [0, 1.45, .1], box: [9.7, 3.5, 2.6], az: .03, pol: 1.14 } },
      stats: [['n', 'Dòng trong sổ'], ['who', 'Ai mở tủ 12'], ['gone', 'Dòng bị tẩy']],
      controls: [
        { type: 'seg', id: 'mode', options: [['none', 'Không ghi'], ['pencil', 'Sổ bút chì'], ['ink', 'Chỉ viết thêm']], value: 'none' },
        { type: 'btn', id: 'open', label: 'Mở tủ lúc 2 giờ', main: true },
        { type: 'btn', id: 'erase', label: 'Tẩy một dòng' },
      ],
      hello: 'Đêm nay tủ 12 của An có chuyện. Bấm “Mở tủ lúc 2 giờ”.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note({ none: 'Không ghi gì hết. Có chuyện thì chỉ biết hỏi nhau.', pencil: 'Có sổ rồi, nhưng viết bằng bút chì.', ink: 'Viết bằng mực, có số dòng, chép thêm một cuốn ở nhà bên.' }[v]); } if (id === 'open') open(); if (id === 'erase') erase(); },
      tick(dt, t) { cam.rotation.y = .5 + Math.sin(t * .8) * .35; },
    };
  },
};
