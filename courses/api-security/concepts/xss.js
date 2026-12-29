// Bảng lời nhắn trước tủ: rô-bốt của khách đọc bảng, thấy câu sai bảo nào cũng làm theo.
export default {
  real: 'Bảng lời nhắn',
  map: [['Lời nhắn ai cũng dán được', 'Dữ liệu người dùng nhập'], ['Rô-bốt đọc bảng cho khách khác', 'Trình duyệt của nạn nhân'], ['Bọc túi kính lúc treo lên', 'Mã hóa theo ngữ cảnh lúc hiện ra'], ['Chỉ làm theo giấy có dấu của hãng', 'CSP có nonce']],
  plain: 'Trước tủ có tấm bảng ai cũng dán giấy được. Bạn rô-bốt đọc bảng, thấy câu sai bảo nào cũng làm. Có người dán câu xấu, thế là rô-bốt mở tủ người khác. Nên mình bọc giấy lại: rô-bốt chỉ đọc, không làm theo.',
  kid: ['Sao mình không cấm dán câu xấu lên bảng ạ?',
    ['Câu xấu có cả trăm kiểu viết, dò không hết. Tờ nào cũng bọc thì khỏi phải dò.', '“Bọc hết là xong!” Đúng ý: đừng đoán câu nào xấu, cứ coi mọi tờ là chữ.'],
    ['Lọc input kiểu gì cũng sót, nên phải encode lúc render HTML rồi thêm CSP.', '“Xi-ét-pi là bạn nào ạ?” Đúng, nhưng toàn tên. Kể chuyện cái túi kính là đủ.'],
    ['Cấm được chứ. Cứ thấy chữ nào lạ là xé tờ đó đi, vậy thì bảng lúc nào cũng sạch.', '“Bạn viết lạ mà hiền thì sao ạ?” Xé nhầm người hiền, còn câu xấu viết kiểu khác vẫn lọt.']],
  gaps: [
    ['Rô-bốt của ai mà lại nghe lời người lạ ạ?', 'Của chính người đang xem bảng. Nó cầm chìa tủ của người đó, nên nghe lời ai là mở tủ cho người ấy.', 'Chọn “Để trần”, bấm “Rô-bốt đọc bảng”.'],
    ['Lỡ quên bọc một tờ thì sao?', 'Cần lớp thứ hai: rô-bốt chỉ làm theo giấy có dấu của hãng. Tờ quên bọc không có dấu nên bị bỏ qua.', 'So “Bọc túi kính” với “Thêm con dấu”, mỗi lần bấm “Quên bọc một tờ”.'],
    ['Sao dấu phải đổi mỗi lần mở bảng?', 'Dấu dùng mãi thì người ta nhìn rồi vẽ lại lên tờ giấy xấu. Đổi liên tục thì vẽ không kịp.', 'Chọn “Thêm con dấu”, bấm đọc hai lần và nhìn số trên dấu.'],
  ],
  when: ['Hiện ra thứ người khác viết: tên, lời nhắn, tên tệp', 'Cho khách viết chữ có định dạng, có đường dẫn', 'Trang nội bộ cho nhân viên xem dữ liệu của khách'],
  cost: ['Nonce đổi theo từng lần mở trang nên khó cache cả trang, trang tĩnh thì dùng hash', 'Mã chèn thẳng trong trang và thẻ đo lường bên thứ ba phải dọn lại', 'HTML của khách cần thư viện lọc, và phải cập nhật nó đều'],
  numbers: [['Nonce đổi', 'mỗi lần mở trang'], ['Nonce nên dài', '≥ 128 bit'], ['HttpOnly chỉ chặn', 'việc đọc cookie']],
  say: 'XSS là khi chữ của người khác được trình duyệt chạy như mã, với quyền của người đang xem. Tôi để framework mã hóa theo ngữ cảnh lúc hiện ra, HTML của khách thì lọc bằng thư viện, và thêm CSP có nonce làm lớp hai. Đổi lại phải dọn mã chèn thẳng trong trang và khó cache HTML.',
  deep: [
    ['React tự mã hóa rồi, còn hở chỗ nào?', 'Ở các lối đi vòng: dangerouslySetInnerHTML, ref ghi thẳng innerHTML, thư viện tự dựng DOM. Đường dẫn khách nhập phải tự kiểm scheme, chỉ cho http và https: React 19 mới chặn loại chạy mã, bản cũ thì không. Dữ liệu nhúng vào thẻ script lúc dựng trang ở máy chủ cũng cần mã hóa riêng.'],
    ['Sao không làm sạch ngay lúc lưu cho gọn?', 'Lúc lưu chưa biết chữ sẽ hiện ở đâu: thân HTML, thuộc tính, URL hay email, mỗi nơi cần một cách mã hóa. Nên giữ nguyên bản gốc và mã hóa lúc hiện ra. Soát đầu vào vẫn cần, nhưng nó lo việc khác.'],
    ['Cookie đã HttpOnly thì XSS còn đáng sợ không?', 'Còn. Đoạn mã lạ không đọc được cookie, nhưng nó gọi API từ chính trang đó nên cookie vẫn tự đi kèm, và nó đọc được cả CSRF token trong trang. HttpOnly chỉ ngăn mang phiên đi dùng ở máy khác.'],
  ],
  quiz: [
    { q: 'Khách đặt tên kèm ‹đoạn mã lạ›, và nó chạy trên trang của nhân viên. Sửa ở đâu trước?', a: ['Chỗ hiện tên: mã hóa theo ngữ cảnh', 'Form đăng ký: cấm mọi ký tự lạ', 'Cookie nhân viên: bật HttpOnly'], ok: 0, why: 'Lỗi nằm ở lúc hiện ra. Cấm ký tự lạ thì chặn nhầm tên thật mà dữ liệu cũ và nguồn khác vẫn lọt. HttpOnly nên có, nhưng đoạn mã lạ vẫn chạy và vẫn gọi API được.' },
    { q: 'Khách được viết mô tả có chữ đậm và đường dẫn. Cách nào chắc nhất?', a: ['Viết regex bỏ những thẻ nguy hiểm đã biết', 'Mã hóa hết, rồi giải mã lại khi hiện ra', 'Lọc bằng thư viện, chỉ giữ thẻ cho phép'], ok: 2, why: 'Thư viện lọc hiểu HTML gần như trình duyệt và chỉ giữ thứ trong danh sách. Regex bỏ theo danh sách cấm luôn sót. Mã hóa rồi giải mã thì quay về chỗ cũ, như chưa làm gì.' },
    { q: 'Đội đặt CSP nhưng dùng một nonce cố định cho mọi lần mở trang. Điều gì đúng?', a: ['Vẫn ổn, vì nonce đủ dài thì khó đoán', 'Ai xem mã nguồn trang cũng chép được', 'Trình duyệt sẽ chặn nonce bị dùng lại'], ok: 1, why: 'Nonce nằm ngay trong trang nên dài mấy cũng đọc được. Nó chỉ có ích khi mỗi lần trả trang là một số mới. Trình duyệt không nhớ nonce cũ nên không chặn giúp.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14;
    k.platform(10, 5.2, '#ecdcc0', Y);
    // Bảng lời nhắn: 4 chỗ dán, tờ đầu là giấy của hãng
    const SLOT = [[-1, 2.42], [1, 2.42], [-1, 1.3], [1, 1.3]];
    const board = k.build([[G.box(4.3, 2.5, .12, .06), C.woodDark, 0, 1.86, 0], [G.box(4.06, 2.26, .06, .03), '#dcb98a', 0, 1.86, .05], [G.box(4.7, .16, .5, .05), C.mint, 0, 3.2, .05], [G.box(.16, 1, .16, .04), C.woodDark, -1.85, .5, -.05], [G.box(.16, 1, .16, .04), C.woodDark, 1.85, .5, -.05]]);
    board.position.set(-2.35, Y, -1.05); board.rotation.y = .12;
    const paper = (i, text, bg, fg) => { const s = k.sign(text, 1.8, .96, { bg, fg }); board.add(s); s.position.set(SLOT[i][0], SLOT[i][1], .1); return s; };
    const firm = paper(0, 'Hãng dặn:\nchào khách', '#bfe0cf', C.navy); paper(1, 'Tủ sạch ghê!\nAn', '#f6e2a8', C.navy); paper(2, 'Chi ơi nhớ\nlấy mũ nhé', '#cfe2ec', C.navy);
    const odd = paper(3, '‹mẩu\nlệnh lạ›', C.purple, '#fff'), oddHome = odd.position.clone();
    const seal = k.sign('4K', .62, .46, { bg: C.yellow, fg: C.navy }); firm.add(seal); seal.position.set(-.8, .5, .16); seal.rotation.z = .14;
    const pouch = (...ids) => { const g = k.build(ids.flatMap(i => [[G.box(1.94, 1.08, .1, .05), '#d8f1f7', SLOT[i][0], SLOT[i][1], .16, { f: 'glass' }], [G.box(1.94, .06, .12, .02), '#ffffff', SLOT[i][0], SLOT[i][1] - .52, .16], [G.box(.06, 1.08, .12, .02), '#ffffff', SLOT[i][0] - .95, SLOT[i][1], .16], [G.box(.06, 1.08, .12, .02), '#ffffff', SLOT[i][0] + .95, SLOT[i][1], .16], [G.box(1.94, .14, .16, .04), C.steel, SLOT[i][0], SLOT[i][1] + .5, .16]])); board.add(g); return g; };
    const bags = pouch(1, 2), bag = pouch(3);
    // Rô-bốt đọc bảng, quàng khăn cùng màu áo Bình
    const bot = k.build([[G.cyl(.4, .46, .2), C.dark, 0, .1, 0], [G.box(.98, .86, .74, .2), C.white, 0, .68, 0], [G.torus(.3, .1), C.pink, 0, 1.16, 0, { rx: Math.PI / 2 }], [G.box(1.06, .74, .8, .2), C.sky, 0, 1.6, 0], [G.box(.84, .46, .05, .1), C.dark, 0, 1.6, .39], [G.cyl(.03, .03, .26, 8), C.steel, 0, 2.08, 0], [G.sph(.09), C.yellow, 0, 2.24, 0], [G.cap(.1, .36), C.sky, -.6, .72, .1, { rx: -.5 }], [G.cap(.1, .36), C.sky, .6, .72, .1, { rx: -.5 }]]);
    const eyes = k.many(G.sph(.1), 2, { glow: true }); bot.add(eyes.mesh); eyes.set(0, -.19, 1.62, .41).set(1, .19, 1.62, .41);
    const chest = k.sign('4K', .6, .4, { bg: C.yellow, fg: C.navy }); bot.add(chest); chest.position.set(0, .68, .39);
    const mouth = k.sign('', 2.5, .78, { bg: C.white, fg: C.navy }); mouth.position.set(1.15, 3.2, .1); mouth.visible = false;
    const ring = k.build([[G.box(2, .07, .06, .02), C.mint, 0, .53, 0], [G.box(2, .07, .06, .02), C.mint, 0, -.53, 0], [G.box(.07, 1.13, .06, .02), C.mint, -.98, 0, 0], [G.box(.07, 1.13, .06, .02), C.mint, .98, 0, 0]]); board.add(ring);
    // Người lạ, Bình và tủ số 12 của Bình
    const thief = k.person(C.purple, { hat: 'cap', hatColor: C.dark }); thief.position.set(-4.3, Y, 1.75); thief.rotation.y = .8;
    const binh = k.person(C.pink, { hair: '#5a3a2a' }); binh.position.set(3.2, Y, 1.75); binh.rotation.y = -.5;
    const cab = k.build(() => { const p = [[G.box(2.5, .12, .9, .04), C.steel, 0, .06, 0], [G.box(2.5, 2.5, .08, .03), '#5b6d67', 0, 1.34, -.4], [G.box(2.6, .14, 1, .05), C.mint, 0, 2.62, 0]]; for (const x of [-1.22, 0, 1.22]) p.push([G.box(.1, 2.5, .86, .03), C.white, x, 1.34, 0]); for (const y of [.14, 1.34]) p.push([G.box(2.5, .1, .86, .03), C.white, 0, y, 0]); for (const [x, y] of [[.61, 1.96], [-.61, .74], [.61, .74]]) p.push([G.box(1.1, 1.1, .08, .04), C.sky, x, y, .4], [G.box(.07, .3, .1, .03), C.steel, x + .38, y, .46]); return p; });
    cab.position.set(3.55, Y, -.95); cab.rotation.y = -.16;
    const door = k.build([[G.box(1.1, 1.1, .08, .04), C.pink, .55, 0, 0], [G.box(.07, .3, .1, .03), C.steel, .93, 0, .06]]); cab.add(door); door.position.set(-1.16, 1.96, .4);
    const num = k.sign('12', .56, .46, { bg: C.white, fg: C.navy }); door.add(num); num.position.set(.45, .08, .05);
    const box = k.crate(C.orange, .6);

    let mode = 'raw', ran = 0, seen = 0, code = '4K', turn = 0;
    const inCab = cab.localToWorld(new THREE.Vector3(-.61, 1.42, .05)), HOME = [.75, Y, .1, -.62];
    k.explain(board, 'Bảng lời nhắn', () => mode === 'raw' ? 'lệnh của hãng và lời khách dán chung một chỗ, trông y như nhau.' : 'lời của khách nằm trong túi kính, nên chỉ còn là chữ để đọc.', { y: 3.42 });
    const bl = k.explain(bot, 'Rô-bốt của Bình', () => mode === 'csp' ? 'là trình duyệt. Chỉ làm theo giấy có dấu khớp với dấu trên ngực.' : 'là trình duyệt. Đọc bảng giùm Bình, và cầm luôn chìa tủ của Bình.', { y: 2.42 });
    k.explain(thief, 'Người lạ', 'chỉ cần dán được một tờ giấy lên bảng, không đụng tới tủ.', { y: 1.4 });
    k.explain(binh, 'Bình', 'chỉ mở bảng ra xem, không bấm gì hết.', { y: 1.35 });
    k.explain(cab, 'Tủ của Bình', 'ngăn 12 mở được bằng chìa mà rô-bốt đang cầm.', { y: 2.75 });

    const stats = () => { k.stat('read', `${seen}/4`); k.stat('run', ran, ran ? 'bad' : ''); k.stat('box', ran ? 'Mất rồi' : 'Còn đủ', ran ? 'bad' : 'good'); };
    const look = c => { eyes.color(0, c); eyes.color(1, c); };
    const wrap = () => { bags.visible = bag.visible = mode !== 'raw'; seal.visible = chest.visible = mode === 'csp'; };
    const reset = () => {
      seen = ran = 0; wrap(); look(C.mint); mute(); ring.visible = false; odd.set('‹mẩu\nlệnh lạ›'); odd.position.copy(oddHome); odd.scale.setScalar(1); odd.visible = false; bag.visible = false;
      bot.position.set(HOME[0], HOME[1], HOME[2]); bot.rotation.y = HOME[3]; door.rotation.y = 0; box.position.copy(inCab); box.rotation.y = 0; binh.rotation.y = -.5; stats();
    };
    const mute = () => { mouth.visible = false; bl.show(true); }, speak = (t, bg) => { mouth.visible = true; bl.show(false); mouth.set(t, bg); };
    const aim = i => { ring.visible = true; ring.position.set(SLOT[i][0], SLOT[i][1], .22); seen++; stats(); };
    const read = forget => k.run(async () => {
      reset(); code = 'KMRTX'[turn % 5] + (2 + turn * 3 % 8); turn++; seal.set(code); chest.set(code);
      k.note('Người lạ dán thêm một tờ lên bảng.');
      const from = board.worldToLocal(new THREE.Vector3(-4, Y + 1.1, 2.1)); odd.visible = true;
      await k.tween(850, t => { odd.position.lerpVectors(from, oddHome, t); odd.position.y += Math.sin(t * Math.PI) * .5; odd.scale.setScalar(.45 + .55 * t); });
      const safe = mode !== 'raw' && !forget;
      if (safe) { bag.visible = true; bag.position.y = 1.4; await k.move(bag, { y: 0 }, 420, k.ease.out); k.note('Lúc treo lên, tờ nào của khách cũng vào túi kính.'); await k.wait(650); }
      else if (forget) { k.note('Có người làm vội, quên bọc đúng tờ này.', 'bad'); await k.wait(850); }
      aim(0); speak(mode === 'csp' ? `Dấu ${code} khớp\nChào khách!` : 'Tuân lệnh:\nChào khách!', '#bfe0cf'); k.note(mode === 'csp' ? 'Giấy của hãng có dấu đúng: rô-bốt làm theo.' : 'Giấy của hãng dặn gì, rô-bốt làm nấy.'); await k.hop(bot, {}, .22, 420); await k.wait(700);
      aim(1); speak('“Tủ sạch ghê!”'); k.note('Lời của An, của Chi: chỉ đọc to lên.'); await k.wait(620);
      aim(2); speak('“Nhớ lấy mũ nhé”'); await k.wait(620);
      aim(3);
      if (safe) { speak('“‹mẩu lệnh lạ›”'); k.note('Qua túi kính nó chỉ thấy chữ, nên cũng chỉ đọc to.', 'good'); await k.wait(1500); ring.visible = false; k.note(mode === 'csp' ? 'Không sao. Bấm “Quên bọc một tờ” xem lớp thứ hai.' : 'Bốn tờ đọc xong, tủ của Bình vẫn đóng.', 'good'); return; }
      if (mode === 'csp') { speak('Dấu đâu?\nKhông làm!', C.yellow); k.note(`Không có dấu ${code}: nó bỏ qua. Hãng có dặn thì nó báo về.`, 'good'); await k.shake(bot, 700, .07); await k.wait(900); ring.visible = false; k.note('Quên bọc mà vẫn không sao, nhờ có lớp thứ hai.', 'good'); return; }
      look(C.red); odd.set('‹mẩu\nlệnh lạ›', C.red, '#fff'); speak('Tuân lệnh!', C.red); k.note('Trông như lệnh, nên rô-bốt làm theo luôn!', 'bad'); await k.shake(bot, 650, .06); ring.visible = false;
      await k.wait(350); mute(); await k.move(bot, { x: 2, z: .5, ry: 2.2 }, 620);
      ran = 1; k.note('Nó cầm chìa của Bình, nên mở được tủ Bình.', 'bad'); await k.move(door, { ry: -2 }, 420); stats(); binh.rotation.y = 2.9;
      await k.hop(box, { x: -3.35, y: Y, z: 1.95 }, 2.1, 1150); k.puff([-3.35, .5, 1.95], { color: C.orange, n: 10 });
      k.note('Bình chỉ mở bảng ra xem, mà mất đồ.', 'bad');
    });
    const setMode = m => { mode = m; k.run(async () => reset()); };
    setMode('raw');

    return {
      fit: { center: [-.05, 1.65, .2], box: [9.7, 3.9, 4.2], az: .1, pol: 1.16, tall: { box: [9.7, 3.6, 3.6], az: .06, pol: 1.12 } },
      stats: [['read', 'Tờ đã đọc'], ['run', 'Lệnh lạ đã chạy'], ['box', 'Đồ của Bình']],
      controls: [
        { type: 'seg', id: 'mode', options: [['raw', 'Để trần'], ['wrap', 'Bọc túi kính'], ['csp', 'Thêm con dấu']], value: 'raw' },
        { type: 'btn', id: 'read', label: 'Rô-bốt đọc bảng', main: true },
        { type: 'btn', id: 'forget', label: 'Quên bọc một tờ' },
      ],
      hello: 'Có người sắp dán giấy lạ. Bấm “Rô-bốt đọc bảng”.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ raw: 'Để trần: rô-bốt không phân biệt được chữ với lệnh.', wrap: 'Lời của khách được bọc túi kính. Cho đọc lại xem.', csp: 'Bọc túi kính, và chỉ làm theo giấy có dấu của hãng.' }[v]); }
        if (id === 'read') read(false);
        if (id === 'forget') { if (mode === 'raw') k.note('Đang để trần hết, chưa có túi nào để mà quên.'); else read(true); }
      },
      tick(dt, t) { thief.children[0].position.y = Math.abs(Math.sin(t * 2)) * .03; },
    };
  },
};
