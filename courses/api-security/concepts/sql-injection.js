// Tờ lệnh cho thủ kho: chữ khách dán nối vào lệnh thì khách sửa được lệnh.
export default {
  real: 'Tờ lệnh cho thủ kho',
  map: [['Thủ kho đọc sao làm vậy', 'Database'], ['Dán nối chữ khách vào lệnh', 'Ghép chuỗi thành SQL'], ['Tờ in sẵn, có ô khung', 'Câu lệnh tham số hóa (prepared)'], ['Chùm chìa chỉ vừa đủ việc', 'Tài khoản kho quyền tối thiểu']],
  plain: 'Cô viết giấy nhờ chú giữ kho: “Mở tủ của…”, rồi bé điền tên. Có bạn điền thêm nửa câu, thế là chú mở hết mọi tủ. Nên cô in sẵn tờ giấy có ô vuông: trong ô viết gì cũng chỉ là tên.',
  kid: ['Sao chú giữ kho không biết nửa câu sau là của người khác ạ?',
    ['Vì hai phần dán liền, cùng một màu mực. Chú nhìn vào chỉ thấy một câu dài.', '“À, dán vào rồi thì đâu biết ai viết!” Đúng chỗ đau nhất đó.'],
    ['Vì query ghép chuỗi nên database không tách được đâu là SQL, đâu là dữ liệu.', '“Quơ-ri là gì ạ?” Đúng hết, nhưng Na không hiểu. Nói màu mực là Na thấy ngay.'],
    ['Vì chú đọc vội quá thôi. Dặn chú đọc chậm và kỹ hơn là chú sẽ nhận ra ngay.', '“Đọc chậm thì mực có đổi màu đâu ạ?” Chú không lười. Tờ giấy đã mất dấu vết rồi.']],
  gaps: [
    ['Viết cả câu dài vào ô có khung thì sao ạ?', 'Chú đi tìm người có cái tên dài y như vậy. Không ai tên thế, nên không mở tủ nào.', 'Chọn “Tờ in sẵn”, bấm “Gửi phiếu lạ”.'],
    ['Có tờ in sẵn rồi, sao còn bớt chìa của chú?', 'Lỡ sót một tờ còn dán tay, chú cũng chỉ mở được dãy tủ, không vào được phòng sổ.', 'So “Dán nối” với “Dán nối, ít chìa”.'],
    ['Khách muốn chọn xếp theo tên hay theo ngày thì sao?', 'Chỗ đó không làm ô trống được. Mình in sẵn vài kiểu, khách chỉ chọn một trong mấy kiểu ấy.'],
  ],
  when: ['Mọi câu lệnh có chữ từ ngoài vào, kể cả chữ lấy lại từ kho', 'Ô tìm kiếm, bộ lọc, sắp xếp, báo cáo tự chọn cột', 'Đoạn SQL viết tay nằm cạnh ORM'],
  cost: ['Tên cột, tên bảng, ASC/DESC không làm tham số được, phải so với danh sách cho phép', 'Kho dùng lại một cách tìm (plan) cho mọi giá trị, dữ liệu lệch nhiều thì có lúc chậm', 'Mỗi dịch vụ một tài khoản kho, migration một tài khoản riêng: thêm thứ phải giữ'],
  numbers: [['Làm tham số được', 'giá trị'], ['Phải có danh sách', 'tên cột, bảng'], ['Postgres xét plan chung', 'sau 5 lần chạy']],
  say: 'SQL injection là khi chữ của khách ghép vào câu lệnh rồi bị hiểu là lệnh. Tôi dùng câu lệnh tham số hóa: cấu trúc chốt trước, giá trị đi riêng. Tên cột và thứ tự sắp xếp thì chọn từ danh sách cho phép. Tài khoản kho chỉ có quyền tối thiểu, để lỡ sót một chỗ thì thiệt hại cũng nhỏ.',
  deep: [
    ['Dùng ORM rồi thì khỏi lo chứ?', 'Phần lớn là khỏi, vì ORM tự tham số hóa giá trị. Hở ở các hàm chạy SQL thô và ở tên cột lấy thẳng từ yêu cầu. Tôi cho lint bắt việc ghép chuỗi vào mấy hàm đó và soát kỹ khi review.'],
    ['Escape kỹ thì khác gì tham số hóa?', 'Escape vẫn là ghép chuỗi: phải đúng bảng mã, đúng ngữ cảnh, sót một chỗ là hở. Tham số hóa chốt cấu trúc trước nên giá trị không thành lệnh được. Lưu ý vài driver chỉ giả lập prepared statement ở phía app, tức là vẫn escape hộ: PDO nối MySQL mặc định như vậy.'],
    ['Chữ lấy từ chính kho của mình thì tin được không?', 'Không. Chữ lạ có thể được lưu đúng cách hôm nay, rồi tháng sau một báo cáo lấy ra ghép vào câu lệnh khác (second-order injection). Tham số hóa ở mọi câu, không phân biệt nguồn.'],
  ],
  quiz: [
    { q: 'API cho khách chọn cột để sắp xếp danh sách tủ. Làm sao cho an toàn?', a: ['Truyền tên cột vào làm một tham số', 'So với danh sách cột cho phép rồi ghép', 'Bỏ ký tự lạ trong tên cột rồi ghép'], ok: 1, why: 'Tham số chỉ thay được giá trị: truyền tên cột vào thì kho sắp theo một chữ cố định, tức là không sắp gì, có loại kho còn báo lỗi. Bỏ ký tự lạ vẫn cho khách chạm vào cột không nên thấy. Danh sách cho phép thì chỉ có đúng vài lựa chọn.' },
    { q: 'Báo cáo cũ còn ghép chuỗi nhiều chỗ, tuần sau mới sửa xong. Việc nào giảm thiệt hại ngay?', a: ['Giấu thông báo lỗi SQL khỏi màn hình', 'Chuyển kho sang một cổng kết nối khác', 'Cho nó tài khoản chỉ đọc vài bảng cần'], ok: 2, why: 'Quyền hẹp thì câu lệnh bị sửa cũng không chạm được bảng khác hay xóa được gì. Giấu lỗi là nên làm nhưng câu lệnh vẫn chạy. Đổi cổng không ảnh hưởng vì chính app đang gửi câu lệnh đó.' },
    { q: 'Có người đề nghị: bật tường lửa web (WAF) là đủ, khỏi sửa mã. Bạn trả lời sao?', a: ['WAF chỉ là lớp phụ, vẫn phải sửa mã', 'Đồng ý, WAF nhận ra mọi câu lệnh lạ', 'Đừng dùng WAF, nó không chặn được gì'], ok: 0, why: 'WAF đoán theo mẫu nên có thể bị vòng qua và chặn nhầm người thật. Nó đáng có để mua thời gian. Lỗi gốc là ghép chuỗi, chỉ hết khi câu lệnh được tham số hóa.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, NAMES = ['An', 'Bình', 'Chi', 'Dũng', 'Hà', 'Lan'];
    k.platform(10.4, 6, '#e3d8c6', Y);
    // Dãy tủ 6 ngăn, mỗi ngăn một chủ
    const CX = .75, CZ = -1.45, cell = i => [CX - 1.86 + (i % 3) * 1.24, Y + 1.94 - (i / 3 | 0) * 1.2];
    const cab = k.build(() => { const p = [[G.box(3.9, 2.56, .08, .03), '#5b6d67', 0, 1.36, -.4], [G.box(4, .14, 1, .05), C.blue, 0, 2.66, 0], [G.box(3.9, .14, .9, .04), C.steel, 0, .07, 0]]; for (const x of [-1.86, -.62, .62, 1.86]) p.push([G.box(.1, 2.5, .86, .03), C.white, x, 1.36, 0]); p.push([G.box(3.8, .1, .86, .03), C.white, 0, 1.34, 0]); [C.orange, C.mint, C.pink, C.yellow, C.purple, C.wood].forEach((c, i) => p.push([G.box(.58, .52, .5, .05), c, -1.24 + (i % 3) * 1.24, 1.66 - (i / 3 | 0) * 1.26, -.05])); return p; });
    cab.position.set(CX, Y, CZ);
    const doors = NAMES.map((n, i) => { const d = k.build([[G.box(1.12, 1.1, .08, .04), C.sky, .56, 0, 0], [G.box(.07, .28, .1, .03), C.steel, .98, 0, .06]], 'ngan-ten'), s = k.sign(n, .74, .44, { bg: C.white, fg: C.navy }); d.add(s); s.position.set(.47, .14, .05); const [x, y] = cell(i); d.position.set(x + .06, y, CZ + .44); return d; });
    // Phòng sổ: chỗ lệnh này không bao giờ cần vào
    const room = k.build([[G.box(1.7, 2.9, .1, .04), '#5b6d67', 0, 1.45, -.5], [G.box(.16, 2.9, 1.1, .04), C.white, -.82, 1.45, 0], [G.box(.16, 2.9, 1.1, .04), C.white, .82, 1.45, 0], [G.box(1.9, .2, 1.25, .06), C.purple, 0, 2.95, 0], [G.box(1.5, .1, .7, .03), C.wood, 0, 1.2, -.1], ...[[-.42, C.red], [-.2, C.yellow], [.02, C.mint], [.26, C.blue]].map(([x, c]) => [G.box(.18, .66, .46, .02), c, x, 1.58, -.1]), [G.box(.6, .5, .5, .04), C.wood, .2, .27, -.05]]);
    room.position.set(4.05, Y, -1.35);
    const vault = k.build([[G.box(1.46, 2.72, .1, .05), C.purple, -.73, 0, 0], [G.torus(.2, .05), C.yellow, -1.02, 0, .1], [G.cyl(.07, .07, .12, 12), C.yellow, -1.02, 0, .09, { rx: Math.PI / 2 }]]); room.add(vault); vault.position.set(.74, 1.46, .5);
    // Tờ lệnh khổ lớn trên giá gỗ
    const strip = k.build([[G.box(7.3, 1.12, .1, .05), C.wood, 0, .62, 0], [G.box(.14, .9, .5, .04), C.woodDark, -2.9, .4, -.25], [G.box(.14, .9, .5, .04), C.woodDark, 2.9, .4, -.25]]);
    strip.position.set(0, Y, 2.2); strip.rotation.x = -.22;
    const cmd = k.sign('Mở tủ của', 2.4, .86, { bg: C.paper, fg: C.navy, size: .4 }); strip.add(cmd); cmd.position.set(-2.38, .62, .06);
    const frame = k.build([[G.box(4.62, .1, .12, .03), C.mint, 0, .5, 0], [G.box(4.62, .1, .12, .03), C.mint, 0, -.5, 0], [G.box(.1, 1.1, .12, .03), C.mint, -2.27, 0, 0], [G.box(.1, 1.1, .12, .03), C.mint, 2.27, 0, 0]]); strip.add(frame); frame.position.set(1.25, .62, .08);
    const blank = k.sign('tên khách', 4.3, .86, { bg: '#f7f0de', fg: '#a99f8a', size: .34 }); strip.add(blank); blank.position.set(1.25, .62, .06);
    const long = k.sign('', 4.4, .86, { bg: C.orange }), short = k.sign('', 1.3, .86, { bg: C.orange }); strip.add(long, short);
    const tape = k.build([[G.box(.34, 1.02, .03, .01), '#dfe6c8', 0, 0, 0, { rz: .12 }]]); strip.add(tape); tape.position.set(-1.18, .62, .08);
    // Khách và thủ kho với chùm chìa
    const guest = k.person(C.orange, { hair: '#4b2f2a' }); guest.position.set(-4.5, Y, .75); guest.rotation.y = .7;
    const man = k.person(C.mint, { hat: 'cap', hatColor: C.navy });
    const key = c => k.build([[G.torus(.13, .045), c, 0, 0, 0], [G.box(.07, .4, .06, .02), c, 0, -.32, 0], [G.box(.14, .06, .06, .02), c, .08, -.42, 0], [G.box(.12, .06, .06, .02), c, .07, -.3, 0]]), kA = key(C.yellow), kB = key(C.purple); man.add(kA, kB); kA.position.set(.36, .62, .2); kB.position.set(.58, .62, .16); kB.rotation.z = .25;
    const talk = k.sign('', 2.3, .8, { bg: C.white, fg: C.navy });

    let mode = 'glue', open = 0, room1 = false; const HOME = [-2.1, Y, -.35];
    k.explain(cab, 'Dãy tủ', 'là một bảng trong kho. Một câu lệnh đúng chỉ mở ngăn của một người.', { y: 2.85 });
    k.explain(room, 'Phòng sổ khách', 'là bảng khác. Lệnh mở tủ không bao giờ cần vào đây.', { y: 3.2 });
    const ml = k.explain(man, 'Thủ kho', () => mode === 'few' ? 'là kho dữ liệu. Giờ chỉ cầm chìa dãy tủ.' : 'là kho dữ liệu. Tờ lệnh viết sao thì làm đúng vậy.', { y: 1.42 });
    k.explain(guest, 'Khách', 'được mời điền tên, nhưng điền gì là tùy họ.', { y: 1.4 });
    const sl = k.explain(strip, 'Tờ lệnh', () => mode === 'form' ? 'in sẵn, chữ khách chỉ nằm trong khung.' : 'chữ của khách được dán nối vào sau lệnh.', { y: -.1, z: 1.25 });

    const stats = () => { k.stat('open', `${open}/6`, open > 1 ? 'bad' : 'good'); k.stat('room', room1 ? 'Bị mở' : 'Vẫn khóa', room1 ? 'bad' : 'good'); };
    const say = (t, bg) => { talk.visible = !!t; ml.show(!t); if (t) talk.set(t, bg); };
    const put = (dx = 0) => { talk.position.set(man.position.x + dx, Y + 2.2, .5); };
    const reset = () => {
      open = 0; room1 = false; doors.forEach(d => { d.rotation.y = 0; }); vault.rotation.y = 0; vault.position.x = .74; man.position.set(...HOME); man.rotation.y = .25; kB.visible = mode !== 'few'; put(); say('');
      tape.visible = false; frame.visible = blank.visible = mode === 'form'; long.visible = short.visible = false; cmd.set('Mở tủ của'); sl.text(mode === 'form' ? 'Tờ lệnh in sẵn' : 'Tờ lệnh dán nối'); stats();
    };
    const walk = async (x, z, ms) => { man.rotation.y = Math.atan2(x - man.position.x, z - man.position.z); await k.move(man, { x, z }, ms); };
    const swing = async i => { await k.move(doors[i], { ry: -1.95 }, 300, k.ease.out); open++; stats(); };
    const send = odd => k.run(async () => {
      reset(); const o = odd ? long : short, txt = odd ? 'An ‹thêm điều kiện lạ›' : 'An', X = mode === 'form' ? 1.25 : odd ? 1.03 : -.52;
      if (mode === 'form') { k.note('Tờ in sẵn tới trước, việc cần làm đã rõ.'); say('Tìm một\ncái tên', '#bfe0cf'); await k.wait(1200); say(''); }
      k.note(odd ? 'Hỏi tên, mà khách điền thêm nửa câu.' : 'Khách điền đúng một cái tên.'); ml.show(false); o.set(txt); o.visible = true; o.position.set(odd ? -2.7 : -3.9, 2.6, -1.2); o.scale.setScalar(.3);
      await k.move(o, { s: .7 }, 420, k.ease.out); await k.wait(650);
      await Promise.all([k.hop(o, { x: X, y: .62, z: .065 }, .9, 800), k.move(o, { s: mode === 'form' ? .94 : 1 }, 800)]); blank.visible = false;
      if (mode === 'form') { k.puff([1.2, 1.1, 2.4], { color: C.mint, n: 8 }); k.note('Trong khung thì cả dòng chỉ là một cái tên.'); await k.wait(1100); }
      else { o.set(txt, C.paper, C.navy); tape.visible = true; k.puff([-1.2, 1.1, 2.4], { n: 10 }); k.note('Dán xong là cùng màu mực, hết biết chữ ai.', odd ? 'bad' : ''); await k.wait(1250); }
      if (!odd) { say('Mở tủ\ncủa An'); await walk(-.75, -.35, 600); put(-1.5); await swing(0); k.note(mode === 'form' ? 'Mở đúng một ngăn của An.' : 'Chạy đúng, nên lúc thử chẳng ai thấy lỗi.', mode === 'form' ? 'good' : ''); return; }
      if (mode === 'form') { say('Không ai tên\nnhư vậy cả', '#bfe0cf'); await k.shake(man, 600, .05); await k.wait(500); k.note('Không ai có tên dài đó, nên không ngăn nào mở.', 'good'); return; }
      say('Câu này bảo\nmở hết mà?', C.red); await k.wait(850); k.note('Thủ kho đọc cả dòng như một lệnh, nên mở hết!', 'bad');
      const go = walk(2.3, -.25, 1500), step = (async () => { for (const i of [0, 3, 1, 4, 2, 5]) await swing(i); })(), follow = k.tween(1500, () => put(), k.ease.lin); await Promise.all([go, step, follow]);
      await walk(3.55, -.05, 350); put();
      if (mode === 'few') { say('Không có\nchìa này', C.yellow); await k.shake(vault, 600, .05); k.note('Dãy tủ vẫn lộ, chỉ phòng sổ là còn khóa.'); return; }
      say('Có chìa,\nvào luôn!', C.red); await k.move(vault, { ry: 1.9 }, 600); room1 = true; stats(); k.note('Một ô điền tên mà lộ cả dãy tủ lẫn phòng sổ.', 'bad');
    });
    const setMode = m => { mode = m; k.run(async () => reset()); };
    setMode('glue');

    return {
      fit: { center: [.1, 1.45, .1], box: [10, 3.7, 4.6], az: .08, pol: 1.12, tall: { box: [10, 3.5, 4], az: .04, pol: 1.08 } },
      stats: [['open', 'Ngăn đã mở'], ['room', 'Phòng sổ khách']],
      controls: [
        { type: 'seg', id: 'mode', options: [['glue', 'Dán nối'], ['few', 'Dán nối, ít chìa'], ['form', 'Tờ in sẵn']], value: 'glue' },
        { type: 'btn', id: 'odd', label: 'Gửi phiếu lạ', main: true },
        { type: 'btn', id: 'ok', label: 'Gửi phiếu thường' },
      ],
      hello: 'Phiếu hỏi tên. Bấm “Gửi phiếu lạ” xem sao.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ glue: 'Chữ khách được dán nối vào sau lệnh.', few: 'Vẫn dán nối, nhưng bớt chìa của thủ kho.', form: 'Lệnh in sẵn, chữ khách chỉ nằm trong khung.' }[v]); }
        if (id === 'odd') send(true); if (id === 'ok') send(false);
      },
      tick(dt, t) { guest.children[0].position.y = Math.abs(Math.sin(t * 2)) * .03; },
    };
  },
};
