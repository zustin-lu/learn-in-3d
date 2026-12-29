export default {
  real: 'Dãy tủ có đèn báo',
  map: [['Màu đèn trên nóc tủ', 'Status code: 2xx, 4xx, 5xx'], ['Đèn vàng: lỗi ở phiếu', '4xx: lỗi phía client'], ['Đèn đỏ: lỗi ở máy', '5xx: lỗi phía server'], ['Tờ giấy ghi rõ sai chỗ nào', 'problem+json: mã cho máy, lời cho người']],
  plain: 'Bé bấm mở tủ. Đèn xanh là xong. Đèn vàng là bé viết phiếu sai, sửa lại đi. Đèn đỏ là tủ hỏng, bé không có lỗi, lát nữa thử lại. Kèm theo là tờ giấy nói rõ sai chỗ nào.',
  kid: ['Sao không bật đèn xanh rồi viết “có lỗi” lên giấy ạ?',
    ['Vì app nhìn đèn trước. Thấy xanh là nó báo xong, chẳng đọc giấy nữa.', '“À, xanh mà hỏng là bị lừa!”'],
    ['Vì client dựa vào status code để retry, còn body chỉ là phần chi tiết.', '“Sờ-ta-tút gì ạ?” Đúng, nhưng bé chưa hiểu. Chỉ cần nói tới màu đèn.'],
    ['Vì giấy hay bị ướt rồi nhòe chữ, còn đèn thì sáng mãi nên dễ nhìn hơn.', '“Vậy giấy in rõ thì bật đèn nào cũng được ạ?” Không. Giấy rõ tới đâu, app vẫn nhìn đèn để biết xong hay chưa.']],
  gaps: [
    ['Đèn vàng vì thiếu ô, gửi lại y như cũ được không ạ?', 'Không. Phiếu còn sai thì gửi mười lần vẫn sai. Điền ô bị thiếu rồi mới gửi.', 'Chọn “Đúng màu”, “Thiếu ô”, bấm “Gửi phiếu”.'],
    ['Đèn đỏ mà bé bấm lại liên tục thì sao?', 'Tủ đang mệt lại càng mệt. Chờ một chút rồi thử, lần sau chờ lâu hơn lần trước.', 'Chọn “Đúng màu”, “Máy hỏng”, bấm “Gửi phiếu”.'],
    ['Tờ giấy có nên kể hết trong tủ hỏng gì không?', 'Không. Kẻ xấu đọc được sẽ biết chỗ yếu. Chỉ ghi một con số, thợ cầm số đó tra trong sổ của mình.'],
  ],
  when: ['Mọi API, ngay từ ngày đầu', 'App phải tự quyết: sửa phiếu, chờ hay thử lại', 'Có đối tác viết phần mềm gọi vào'],
  cost: ['Mã lỗi là lời hứa: đổi tên mã là gãy app cũ', 'Mọi dịch vụ và cổng phía trước phải trả cùng một dạng lỗi', 'Kể quá nhiều chi tiết là chỉ đường cho kẻ xấu'],
  numbers: [['Phiếu sai nội dung', '422'], ['Máy tạm nghỉ', '503'], ['Dạng tờ giấy lỗi', 'RFC 9457']],
  say: 'Mã trạng thái để máy quyết định: 2xx là xong, 4xx thì sửa phiếu, 429 và 503 thì chờ theo Retry-After rồi thử lại, POST phải kèm mã phiếu (Idempotency-Key). Thân lỗi dùng một dạng chung là problem+json: mã lỗi ổn định cho máy, lời dễ hiểu cho người, mã tra cứu cho đội trực. Đổi lại, mã lỗi thành lời hứa, không đổi tùy hứng được.',
  deep: [
    ['Sao không trả 200 rồi ghi lỗi trong thân cho gọn?', 'Vì thư viện HTTP, cổng, bộ nhớ đệm và biểu đồ giám sát đều nhìn mã trạng thái. Trả 200 thì cảnh báo im lặng, và câu báo lỗi có thể bị lưu đệm như kết quả thật. GraphQL là ngoại lệ quen thuộc: lỗi hay nằm trong errors dù HTTP 200, nên phải giám sát riêng.'],
    ['Lỗi nào client được tự thử lại?', '429, 502, 503, 504: chờ theo Retry-After, không có thì chờ thưa dần kèm chút ngẫu nhiên và có số lần tối đa. Hầu hết 4xx khác gửi lại y nguyên vẫn sai. Chỗ dễ sai: 500, 502, 504 không có nghĩa là chưa làm, nên POST chỉ tự thử lại khi có Idempotency-Key.'],
    ['400, 409, 422 rồi 403, 404: chọn thế nào?', '400 là phiếu không đọc nổi, 422 là đọc được mà nội dung sai, 409 là đụng với tình trạng hiện tại như hết ngăn. Đây là quy ước hay dùng, không phải luật cứng: gộp 400 với 422 cũng được, miễn nhất quán và có mã lỗi riêng. Tủ của người khác thì hay trả 404 thay cho 403, để không lộ là tủ đó có thật.'],
  ],
  quiz: [
    { q: 'Khách xin thuê ngăn nhưng dãy tủ đã kín. Nên trả gì?', a: ['200 kèm dòng chữ “hết ngăn”', '409 kèm mã lỗi lockers_full', '500 kèm lời xin lỗi khách'], ok: 1, why: 'Phiếu đúng nhưng đụng với tình trạng hiện tại, nên 409 là hợp, app đọc mã lỗi rồi mời chọn chỗ khác (có nơi dùng 422, miễn nhất quán). Trả 200 thì app tưởng xong. Trả 500 là nhận máy hỏng, app sẽ thử lại vô ích.' },
    { q: 'App gửi phiếu thuê, nhận 503 kèm Retry-After: 30. Làm gì tiếp?', a: ['Chờ 30 giây rồi gửi lại với cùng mã phiếu', 'Bảo khách kiểm lại phiếu rồi bấm gửi lần nữa', 'Gửi lại ngay năm lần liền để tranh được lượt'], ok: 0, why: '503 là lỗi ở máy, phiếu không sai nên khách chẳng có gì để sửa. Gửi dồn làm máy càng khó dậy. Mã phiếu để lỡ lần trước đã làm rồi thì không thuê hai ngăn.' },
    { q: 'Máy chủ hỏng khi ghi vào kho. Thân lỗi trả cho khách nên có gì?', a: ['Câu lệnh kho và dòng mã hỏng để khách báo lại', 'Đúng một chữ “Lỗi”, càng kín thì càng an toàn', 'Mã lỗi ổn định, lời dễ hiểu và một mã tra cứu'], ok: 2, why: 'Mã tra cứu giúp đội trực tìm đúng dòng nhật ký mà không lộ ruột. Câu lệnh kho là chỉ đường cho kẻ xấu. Chỉ một chữ “Lỗi” thì cả app lẫn đội hỗ trợ đều bó tay.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, CX = 3, DX = CX - 1.28;
    k.platform(11, 4.6, '#e9dcc0', Y);
    // Điện thoại lớn của khách, cả màn hình là một bảng chữ đổi màu
    const ph = k.build([[G.box(1.95, 3.25, .2, .18), C.dark, 0, 1.68, 0], [G.box(.5, .06, .02, .01), C.steel, 0, 3.17, .1]]); ph.position.set(-3.35, Y, -.6); ph.rotation.y = .2;
    const scr = k.sign('', 1.72, 2.86, { bg: C.white, size: .36 }); ph.add(scr); scr.position.set(0, 1.66, .115);
    // An và cái vali
    const an = k.person(C.pink, { hair: '#4b2f2a' }), bag = k.build([[G.box(.5, .42, .24, .06), C.orange, 0, .27, 0], [G.torus(.1, .025, Math.PI), C.woodDark, 0, .48, 0]]); bag.position.set(.44, 0, .1);
    const me = k.group(an, bag), HOME = [-4.75, 1.15];
    // Dãy tủ 3 x 2, ngăn 12 mở được
    const col = [-1.28, 0, 1.28], row = [.62, 1.66], parts = [[G.box(4.1, 2.35, 1, .08), C.white, 0, 1.17, 0], [G.box(1.1, .92, .04, .02), C.dark, col[0], row[0], .5]];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) if (r || c) parts.push([G.box(1.14, .94, .08, .04), C.sky, col[c], row[r], .5], [G.box(.07, .26, .06, .02), C.navy, col[c] + .4, row[r] - .05, .56]);
    parts.push([G.box(.3, .95, .5, .05), C.navy, -2.16, 1.6, .15], [G.box(.06, .5, .34, .02), '#1d2a26', -2.3, 1.6, .15]);
    const cab = k.build(parts); cab.position.set(CX, Y, -.7);
    const door = k.build([[G.box(1.14, .94, .08, .04), C.yellow, .57, 0, 0], [G.box(.07, .26, .06, .02), C.navy, .97, -.05, .06]]); cab.add(door); door.position.set(col[0] - .57, row[0], .53);
    const num = k.sign('12', .66, .5, { bg: 'none', fg: C.navy }); door.add(num); num.position.set(.42, .12, .045);
    const led = k.many(G.sph(.06, 10), 6, { glow: true }); cab.add(led.mesh);
    for (let i = 0; i < 6; i++) led.set(i, col[i % 3] + .4, row[i / 3 | 0] + .3, .58);
    // Ba đèn trên nóc
    const FAM = [['2xx\nxong', C.mint], ['4xx\ndo phiếu', C.yellow], ['5xx\ndo máy', C.red]], sig = k.build([[G.box(4.1, 1.2, .5, .1), C.dark, 0, .6, 0]]); sig.position.set(CX, Y + 2.37, -.62);
    const pane = FAM.map(([t], i) => { const s = k.sign(t, 1.24, 1, { bg: '#4b5b55', fg: '#a9b8b0' }); sig.add(s); s.position.set(col[i], .6, .26); return s; });
    const dome = FAM.map((_, i) => { const m = k.mesh(G.dome(.26), '#6c7a74'); sig.add(m); m.position.set(col[i], 1.2, 0); return m; });
    const light = n => FAM.forEach(([t, c], i) => { const on = i === n; pane[i].set(t, on ? c : '#4b5b55', on ? C.navy : '#a9b8b0'); dome[i].material.color.set(on ? c : '#6c7a74'); dome[i].material.emissive.set(on ? c : '#000'); });
    // Tờ trả lời: đèn, mã cho máy, lời cho người
    const pap = k.build([[G.box(2.3, 2.16, .06, .04), C.paper, 0, 0, 0]]), REST = [-.82, 1.72, .35];
    const head = k.sign('', 2.12, .54, {}), code = k.sign('', 2.12, .42, {}), body = k.sign('', 2.2, .98, { bg: 'none', fg: C.navy }); pap.add(head, code, body);
    head.position.set(0, .74, .04); code.position.set(0, .22, .04); body.position.set(0, -.52, .04);
    // Phiếu của khách
    const slip = k.sign('', 1.5, .8, { bg: C.white, fg: C.navy }), go = k.path([[-2.4, 1.9, .1], [CX - 2.3, 1.75, -.45]], { lift: 1.1 }), pos = new k.THREE.Vector3();

    const WHY = {
      miss: { n: 422, i: 1, code: 'phone_missing', say: 'Thiếu số\nđiện thoại', slip: 'Thuê ngăn\nSĐT: ……' },
      full: { n: 409, i: 1, code: 'lockers_full', say: 'Hết ngăn.\nGa 2 còn 4', slip: 'Thuê ngăn\nphiếu số 7' },
      down: { n: 503, i: 2, code: 'unavailable', say: 'Máy đang lỗi,\nkhông do bạn', slip: 'Thuê ngăn\nphiếu số 7' },
      many: { n: 429, i: 1, code: 'too_many', say: 'Quá lượt,\nchờ 3 giây', slip: 'Thuê ngăn\nphiếu số 7' },
    };
    let mode = 'off', why = 'miss';
    k.explain(ph, 'App của khách', () => mode === 'off' ? 'chỉ nhìn đèn. Đèn xanh là báo xong, không đọc giấy.' : 'nhìn đèn và mã lỗi để tự chọn việc làm tiếp.', { y: 3.45 });
    k.explain(sig, 'Đèn báo', () => mode === 'off' ? 'hỏng gì cũng bật xanh 200, nên đèn mất nghĩa.' : 'xanh là xong, vàng là phía khách cần làm khác đi, đỏ là lỗi ở máy.', { y: 1.6 });
    const pl = k.explain(pap, 'Tờ trả lời', () => mode === 'off' ? 'chỉ ghi “Có lỗi”, không ai biết lỗi gì.' : 'có mã lỗi cho máy đọc và một câu cho người đọc.', { y: 1.18 });
    k.explain(cab, 'Dãy tủ', 'nhận phiếu qua khe bên trái, làm xong thì trả lời.', { x: .6, y: .02, z: 1.5 });
    k.tap(door, () => k.note('Ngăn 12: chỉ mở khi việc thuê thật sự xong.')); k.tap(me, () => k.note('An: chỉ biết những gì app nói, không thấy được đèn.'));

    const stats = (l, c, a, t) => { k.stat('lamp', l, t); k.stat('code', c); k.stat('app', a, t); };
    const put = () => { me.position.set(HOME[0], Y, HOME[1]); me.rotation.y = .5; };
    const reset = () => {
      put(); light(-1); slip.visible = pap.visible = false; pl.show(false); door.rotation.y = 0; k.state(cab, null); cab.position.x = CX;
      scr.set('Thuê\nngăn 12', C.white, C.navy); for (let i = 0; i < 6; i++) led.color(i, why === 'full' ? C.orange : C.mint); stats('…', '…', '…', '');
    };
    const send = async (txt, ms = 850) => { pap.visible = false; pl.show(false); light(-1); slip.set(txt); slip.visible = true; await k.tween(ms, t => { go.at(t, pos); slip.position.copy(pos); }); slip.visible = false; await k.wait(260); };
    const reply = async (n, i, c, say) => {
      light(i); head.set(String(n), FAM[i][1], C.navy); code.set(c || 'không có mã', C.dark, c ? '#bfe6d4' : '#8d9c95'); body.set(say);
      k.puff([CX + col[i], Y + 3.75, -.6], { color: FAM[i][1], n: 8 }); pap.visible = true; pap.position.set(CX - 2.4, 1.8, -.3); pap.scale.setScalar(.2);
      await k.move(pap, { x: REST[0], y: REST[1], z: REST[2], s: 1 }, 620, k.ease.out); pl.show(true);
    };
    const walk = () => { me.rotation.y = Math.PI / 2; return k.move(me, { x: DX - .1, z: .75 }, 1350); };
    const done = async txt => {
      await reply(201, 0, 'created', 'Ngăn 12\nđã mở'); scr.set('Xong!\nNgăn 12\nđã mở', C.mint, C.white); stats('201', 'created', 'Báo xong', 'good');
      await Promise.all([k.move(door, { ry: -1.9 }, 600), walk()]); me.rotation.y = Math.PI; k.puff([DX, 1.1, .2], { color: C.mint, n: 12 }); k.note(txt, 'good');
    };
    const count = async (from, txt) => { for (let s = from; s; s--) { scr.set(`${txt}\n${s} giây`, C.yellow, C.navy); await k.wait(620); } };

    const play = () => k.run(async () => {
      const w = WHY[why]; reset();
      if (why === 'many') { k.note('An sốt ruột, bấm gửi liên tục.'); for (let i = 0; i < 9; i++) k.wait(i * 90).then(() => k.send(go, { color: C.white, speed: 5, size: .12 })); } else k.note({ miss: 'An gửi phiếu, quên điền số điện thoại.', full: 'An gửi phiếu, nhưng mọi ngăn đều đã có đồ.', down: 'An gửi phiếu đúng, nhưng máy trong tủ đang hỏng.' }[why]);
      scr.set('Đang\ngửi…', C.white, C.navy); await send(w.slip);
      const smoke = async () => { k.state(cab, 'hot'); k.puff([CX, 1.6, .1], { color: [C.steel, C.white], n: 14, g: -.6, up: .8, size: .16, life: 1.2, grow: true }); await k.shake(cab, 420, .06); k.state(cab, null); };
      if (why === 'down') await smoke();
      if (mode === 'off') {
        await reply(200, 0, '', 'Có lỗi'); scr.set('Xong!\nRa ngăn 12\nnhé', C.mint, C.white); stats('200', 'không có', 'Báo xong', 'bad'); k.note('Hỏng mà đèn vẫn xanh 200. App tưởng xong, mời An ra tủ.', 'bad');
        await k.wait(1100); await walk(); me.rotation.y = Math.PI; await k.shake(door, 650, .05); k.puff([DX, 1, .3], { color: C.red, n: 10 });
        k.note({ miss: 'Cửa không mở. Không ai biết là do thiếu số điện thoại.', full: 'Cửa không mở. Không ai bảo An là đã hết ngăn.', down: 'Cửa không mở. App cũng không biết để thử lại.', many: 'Cửa không mở. App không biết là cần chờ.' }[why], 'bad'); return;
      }
      await reply(w.n, w.i, w.code, w.say);
      if (why === 'miss') {
        stats(w.n, w.code, 'Nhờ sửa phiếu', 'warn'); scr.set('Điền giúp\nsố điện\nthoại', C.yellow, C.navy); k.note('Đèn vàng 422: lỗi ở phiếu. App chỉ đúng ô còn thiếu.'); await k.wait(1700);
        await k.hop(me, { y: Y }, .25, 350); scr.set('SĐT:\n0901…', C.white, C.navy); k.note('An điền xong rồi gửi lại.'); await k.wait(450); await send('Thuê ngăn\nSĐT: 0901…'); await done('Sửa đúng ô, gửi lại là xong. Không phải đoán.');
      } else if (why === 'full') {
        stats(w.n, w.code, 'Mời chỗ khác', 'warn'); k.note('Đèn vàng 409: hết ngăn. Gửi lại y nguyên cũng vô ích.'); scr.set('Hết ngăn\nrồi', C.yellow, C.navy); await k.wait(1800);
        scr.set('Ga 2\ncòn 4 ngăn\nTới đó?', C.sky, C.navy); await k.hop(me, { y: Y }, .25, 350); k.note('App đọc mã lockers_full nên mời An sang Ga 2.', 'good');
      } else if (why === 'many') {
        stats(w.n, w.code, 'Chờ 3 giây', 'warn'); k.note('Đèn vàng 429: quá lượt. App khóa nút, chờ đúng 3 giây.'); await count(3, 'Chờ'); scr.set('Đang\ngửi…', C.white, C.navy); await send(w.slip); await done('Hết giờ chờ, gửi một lần là được.');
      } else {
        stats(w.n, w.code, 'Tự thử lại', 'warn'); k.note('Đèn đỏ 503: lỗi ở máy. Chờ 1 giây rồi thử lại.'); await count(1, 'Thử lại sau'); await k.wait(300); await send(w.slip, 600); await smoke(); await reply(w.n, w.i, w.code, w.say);
        k.note('Vẫn đỏ. Lần này chờ lâu hơn: 2 giây.'); await count(2, 'Thử lại sau'); await send(w.slip, 600); await done('Máy khỏe lại. An không phải làm gì cả.');
      }
    });
    k.run(async () => reset());

    return {
      fit: { center: [0, 1.95, 0], box: [10.6, 3.9, 3.4], az: .1, pol: 1.2, tall: { box: [10.7, 3.9, 2.4], az: .06, pol: 1.2 } },
      stats: [['lamp', 'Đèn báo'], ['code', 'Mã cho máy'], ['app', 'App làm gì']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Luôn xanh'], ['on', 'Đúng màu']], value: 'off' },
        { type: 'btn', id: 'go', label: 'Gửi phiếu', main: true },
        { type: 'seg', id: 'why', label: 'Chuyện xảy ra', options: [['miss', 'Thiếu ô'], ['full', 'Hết tủ'], ['down', 'Máy hỏng'], ['many', 'Quá lượt']], value: 'miss' },
      ],
      hello: 'An quên một ô trên phiếu. Bấm “Gửi phiếu” xem đèn báo gì.',
      on(id, v) {
        if (id === 'go') return play();
        if (id === 'mode') mode = v; else why = v;
        k.run(async () => reset());
        k.note(id === 'mode' ? (v === 'on' ? 'Giờ mỗi loại chuyện một màu đèn. Gửi phiếu lại xem.' : 'Hỏng gì cũng bật đèn xanh. Gửi phiếu xem app hiểu ra sao.') : { miss: 'Phiếu bỏ trống số điện thoại.', full: 'Mọi ngăn đều đã có đồ (chấm cam).', down: 'Phiếu đúng, nhưng máy trong tủ hỏng.', many: 'An bấm gửi liên tục, quá số lượt cho phép.' }[v]);
      },
      tick(dt, t) { an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; },
    };
  },
};
