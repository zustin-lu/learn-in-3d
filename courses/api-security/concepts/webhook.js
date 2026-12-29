export default {
  real: 'Chuông báo tin',
  map: [['Cứ 5 giây chạy xe sang hỏi', 'Polling: GET lặp lại'], ['Dây chuông sang nhà đối tác', 'POST tới địa chỉ họ đăng ký (webhook)'], ['Con dấu kèm giờ trên tờ tin', 'HMAC-SHA256 trên thân + timestamp'], ['Sổ ghi số của từng tờ tin đã nhận', 'Chống trùng theo mã sự kiện (event id)']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Bé cứ năm phút lại chạy sang hỏi bạn có quà chưa, mệt lắm. Nên hai nhà mắc sợi dây có chuông. Có quà thì bạn giật chuông, kèm tờ giấy đóng dấu để bé biết đúng là bạn.',
  kid: ['Lỡ người khác giật chuông trêu bé thì sao ạ?',
    ['Tờ giấy phải có con dấu riêng của bạn. Không có dấu thì bé vứt đi.', '“Vậy người lạ giật chuông cũng kệ!”'],
    ['Phải kiểm chữ ký HMAC trong header của webhook rồi mới xử lý tin.', '“Hát-mắc là gì ạ?” Đúng, nhưng với bé thì chỉ cần nói tới con dấu.'],
    ['Dây chuông mắc kín trong tường nên người lạ không thể nào chạm tới.', '“Nhỡ có người biết chỗ thì sao ạ?” Đúng là sẽ có người biết. Giấu chỗ không đủ, phải nhìn con dấu.']],
  gaps: [
    ['Bé đang ngủ thì có mất tin không?', 'Không mất ngay. Không thấy bé đáp thì bạn chờ rồi giật lại, mỗi lần chờ lâu hơn. Im mấy ngày liền thì bạn mới thôi.', 'Chọn “Có chuông”, bấm “Bên kia ngủ”.'],
    ['Giật hai lần thì bé tưởng có hai món quà?', 'Mỗi tờ tin có số riêng. Số đó ghi vào sổ rồi thì bé chỉ đáp “biết rồi”, không ghi thêm.', 'Bấm “Bên kia ngủ”, nhìn ô “Đơn trong sổ” lúc chuông reo lần cuối.'],
    ['Ai đó nhặt tờ giấy cũ có dấu rồi gửi lại thì sao?', 'Trên giấy có ghi giờ, và giờ cũng nằm trong dấu. Quá năm phút thì bé không nhận.', 'Chọn “Chuông + dấu”, bấm “Tin giả”.'],
  ],
  when: ['Đối tác cần biết ngay khi có chuyện: đơn mới, đã trả tiền', 'Sự kiện thưa, đi hỏi thì đa số về tay không', 'Báo việc chạy lâu đã xong (đi cặp với 202)'],
  cost: ['Phải có hàng đợi gửi lại, nhật ký từng lần gửi, nút gửi lại tay', 'Bên nhận phải mở một địa chỉ công khai, kiểm dấu và chống trùng', 'Tin có thể tới trễ, tới hai lần, hoặc sai thứ tự'],
  numbers: [['Hỏi mỗi 5 giây, một ngày', '17.280 lượt'], ['Từ chối tin cũ hơn', '~5 phút'], ['Mức giao thường gặp', 'ít nhất 1 lần']],
  say: 'Thay vì để đối tác hỏi liên tục, tôi POST sang địa chỉ họ đăng ký khi có sự kiện. Thân được ký HMAC-SHA256 kèm thời gian. Không nhận được 2xx thì gửi lại, giãn dần. Vì giao ít nhất một lần nên họ phải chống trùng theo mã sự kiện, và vẫn cần API để đối soát.',
  deep: [
    ['Kiểm chữ ký hay sai ở chỗ nào?', 'Phải tính trên đúng các byte nhận được: đọc JSON ra rồi ghi lại là dễ lệch dấu. So sánh bằng hàm thời gian hằng, kiểm cả giờ đã ký. Bên gửi thì mỗi lần gửi lại phải ký lại với giờ mới, và lúc đổi khóa thì ký bằng cả hai khóa.'],
    ['Bên nhận nên xử lý ngay trong lúc nhận tin không?', 'Không. Kiểm dấu, ghi tin vào kho hoặc hàng đợi, trả 2xx trong vài giây, rồi làm sau. Trả 2xx trước khi ghi thì máy sập là mất tin. Làm xong mới trả thì dễ quá giờ, bên gửi lại tưởng hỏng và gửi thêm.'],
    ['Khách tự nhập địa chỉ nhận tin thì có gì nguy hiểm?', 'Máy chủ của mình thành người đi hộ, có thể bị dắt vào mạng nội bộ (SSRF). Chỉ cho HTTPS, kiểm IP sau khi phân giải tên rồi nối đúng IP đó, không theo chuyển hướng, và gửi từ một vùng mạng riêng không chạm được bên trong.'],
  ],
  quiz: [
    { q: 'Đối tác báo: mỗi đơn bị cộng tiền hai lần, dù mình chỉ có một sự kiện. Sửa gốc ở đâu?', a: ['Mình chỉ gửi đúng một lần, không gửi lại', 'Họ ghi mã sự kiện, trùng thì bỏ qua', 'Mình tăng giờ chờ để khỏi phải gửi lại'], ok: 1, why: 'Câu “đã nhận” có thể rớt nên gửi lại là bắt buộc, không gửi lại thì mất tin. Tăng giờ chờ chỉ bớt trùng. Phải ghi mã sự kiện, chung một transaction với việc cộng tiền, mới chặn được cộng hai lần.' },
    { q: 'Nhận tin “đã giao” trước tin “đang giao” của cùng một đơn. Xử lý sao cho chắc?', a: ['Dựa vào giờ máy mình nhận được tin', 'Bắt bên gửi chờ xong tin này mới gửi tin kia', 'Gọi API đọc trạng thái mới nhất của đơn'], ok: 2, why: 'Giờ nhận chính là thứ đang sai. Gửi lần lượt thì một tin kẹt là cả hàng kẹt theo. Coi tin là lời nhắc rồi đọc lại đơn (hoặc so số bản) thì thứ tự nào cũng đúng.' },
    { q: 'Đối tác hỏng máy hai ngày, 40.000 tin bị trả về. Nên làm gì?', a: ['Giãn dần, tạm ngưng, rồi cho gửi lại', 'Gửi lại mỗi giây cho tới khi được', 'Bỏ hết, họ tự lo khi máy sống lại'], ok: 0, why: 'Gửi dồn mỗi giây thì lúc họ vừa dậy là bị đánh gục tiếp. Bỏ hết là mất đơn. Giãn dần, báo cho họ, tạm ngưng, và giữ tin để gửi lại hoặc cho họ tự đọc bù qua API.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, RZ = 1.35, HOME = 3.5, STOP = -1.6;
    k.build([[G.box(11.4, Y, 5, .06), '#dbe3c6', 0, Y / 2, 0], [G.box(11.4, .03, 1.25, .01), '#a9b3ad', 0, Y + .015, RZ], ...Array.from({ length: 9 }, (_, i) => [G.box(.6, .02, .08, .005), '#f3efe4', -4.9 + i * 1.22, Y + .035, RZ])]);
    // Dãy tủ của Tủ Nhỏ, một ngăn để trống chờ đơn mới
    const parts = [[G.box(3.1, 2.5, .8, .06), C.blue, 0, 1.25, 0], [G.box(3.3, .14, 1, .04), C.navy, 0, 2.55, 0]], hue = [C.white, C.sky, C.white, C.mint, C.sky, C.white];
    for (let i = 0; i < 12; i++) { const x = -1.11 + i % 4 * .74, y = .5 + (i / 4 | 0) * .75; parts.push(i === 7 ? [G.box(.66, .66, .03, .01), C.dark, x, y, .4] : [G.box(.66, .66, .06, .04), hue[i % 6], x, y, .41], ...(i === 7 ? [] : [[G.sph(.04, 8), C.dark, x + .22, y, .46]])); }
    const box = k.build(parts); box.position.set(-3.75, Y, -.85);
    const name = k.sign('Tủ Nhỏ', 1.5, .42, { bg: C.yellow, fg: C.navy }); box.add(name); name.position.set(-.5, 2.82, .1);
    const door = k.build([[G.box(.66, .66, .06, .04), C.yellow, .33, 0, 0], [G.sph(.04, 8), C.dark, .55, 0, .05]]); box.add(door); door.position.set(.78, 1.25, .42);
    const CELL = [-2.64, Y + 1.0, -.35], pack = k.crate(C.wood, .46);
    // Nhà Giao Lẹ, xe và chỗ soi dấu
    const home = k.build([[G.box(2.6, 1.7, 1.5, .06), C.white, 0, .85, 0], [G.box(2.8, .16, 1.7, .05), C.orange, 0, 1.76, 0], [G.box(1.3, 1.1, .05, .02), '#8a7a6c', .45, .58, .75], ...[0, 1, 2, 3].map(i => [G.box(1.24, .03, .03, .01), '#b9a996', .45, .25 + i * .24, .78]), [G.box(.55, .5, .04, .02), '#ffe9a8', -.75, 1, .75, { f: 'glow' }]]); home.position.set(4.05, Y, -.85);
    const hn = k.sign('Giao Lẹ', 1.5, .42, { bg: C.orange, fg: '#fff' }); home.add(hn); hn.position.set(.3, 2.08, .5);
    const truck = k.truck(C.orange), man = k.person(C.orange, { hat: 'cap', hatColor: C.yellow }); man.position.set(2.15, Y, -.15);
    // Loa, dây và chuông
    const horn = k.build([[G.cyl(.05, .06, .8, 10), C.steel, 0, .1, 0], [G.cyl(.34, .08, .5, 20), C.yellow, .2, .55, 0, { rz: -Math.PI / 2 }], [G.box(.24, .24, .24, .04), C.navy, -.12, .55, 0]]); horn.position.set(-2.3, Y + 2.65, -.85);
    const pole = k.build([[G.cyl(.06, .08, 3, 10), C.woodDark, 0, 1.5, 0], [G.box(.7, .08, .08, .02), C.woodDark, 0, 2.85, 0]]); pole.position.set(.35, Y, -1.1);
    const bell = k.build([[G.lathe([[0, .42], [.1, .4], [.17, .28], [.2, .12], [.3, 0], [0, 0]]), C.yellow, 0, -.45, 0], [G.sph(.07, 10), C.woodDark, 0, -.47, 0], [G.cyl(.02, .02, .12, 6), C.steel, 0, 0, 0]]), arm = k.build([[G.box(.09, 2.75, .09, .02), C.steel, 0, 1.37, 0], [G.box(.5, .09, .09, .02), C.steel, -.2, 2.72, 0]]); arm.position.set(2.62, Y, -.85); bell.position.set(2.28, Y + 2.68, -.85);
    const way = k.path([[-1.85, Y + 3.2, -.85], [.35, Y + 2.98, -1.05], [2.28, Y + 2.75, -.85]]), wire = k.pipe(way, { color: C.navy, r: .025 });
    const lens = k.build([[G.torus(.3, .05), C.navy, 0, .3, 0], [G.cyl(.28, .28, .02, 24), C.sky, 0, .3, 0, { rx: Math.PI / 2, f: 'glass' }], [G.cyl(.05, .05, .5, 10), C.navy, 0, -.25, 0]]); man.add(lens); lens.position.set(-.5, .75, .15);
    // Tờ tin có con dấu, và kẻ lạ
    const msg = k.sign('Đơn 88', 1.15, .6, { bg: C.yellow, fg: C.navy }), seal = k.build([[G.cyl(.19, .21, .06, 12), C.mint, 0, 0, 0, { rx: Math.PI / 2 }], [G.cyl(.11, .11, .08, 5), '#eafff5', 0, 0, 0, { rx: Math.PI / 2 }]]); msg.add(seal); seal.position.set(.52, -.26, .03);
    const thief = k.person('#4c5257', { hat: 'cap', hatColor: '#2d3236' });
    const ask = k.label(truck, 'Có đơn chưa?', { y: 1.75 }).show(false), rep = k.label([-3.2, 1.75, -.3], '', { tone: 'navy' }).show(false), zzz = k.label([4.5, .75, 0], 'Đang ngủ', { tone: 'off' }).show(false), cut = k.label([.35, 3.75, -1], 'Rớt mạng', { tone: 'hot' }).show(false);

    let mode = 'ask', trip = 0, lag = 0, got = 0, fake = false; const pos = new THREE.Vector3();
    k.explain(box, 'Máy chủ của bạn', () => mode === 'ask' ? 'ngồi yên, ai hỏi thì mới trả lời.' : 'có đơn mới là tự báo sang cho đối tác.', { y: 3.1, x: -.6 });
    k.explain(home, 'Máy chủ đối tác', () => mode === 'ask' ? 'phải tự chạy sang hỏi mới biết có đơn.' : 'mở một địa chỉ để nhận tin, nghe chuông mới chạy.', { y: 2.4, x: .5 });
    const bl = k.explain(bell, 'Chuông', 'địa chỉ nhận tin của Giao Lẹ. Ai biết địa chỉ cũng gọi tới được.', { y: .3 });
    const ll = k.explain(man, 'Người soi dấu', 'tính lại con dấu bằng khóa hai bên cùng giữ, xem có khớp không.', { y: -.62 });
    k.tap(truck, () => k.note('Xe của Giao Lẹ: chuyến nào cũng tốn xăng, dù có đơn hay không.'));
    const stats = () => { k.stat('trip', trip, trip > 1 || fake ? 'bad' : trip ? 'good' : ''); k.stat('lag', lag ? lag.toLocaleString('vi') + ' giây' : 'chưa', lag > 1 ? 'bad' : lag ? 'good' : ''); k.stat('got', got, got ? (fake ? 'bad' : 'good') : ''); };
    const hide = () => { msg.visible = thief.visible = pack.visible = false; [ask, rep, zzz, cut].forEach(l => l.show(false)); };
    const reset = () => { trip = lag = got = 0; fake = false; hide(); k.state(home, null); door.rotation.y = 0; bell.rotation.z = 0; truck.position.set(HOME, Y, RZ); truck.rotation.y = Math.PI; msg.set('Đơn 88'); seal.visible = mode === 'seal'; stats(); };
    const order = async () => { pack.visible = true; pack.position.set(CELL[0], CELL[1], CELL[2]); k.pop(pack); k.puff(CELL, { color: C.yellow, n: 10 }); await k.move(door, { ry: -1.9 }, 350); };
    const drive = (x, ms, load) => { truck.rotation.y = x < truck.position.x ? Math.PI : 0; const a = truck.position.x; return k.tween(ms, t => { truck.position.x = a + (x - a) * t; if (load) pack.position.set(truck.position.x - .25, Y + 1.12, RZ); }); };
    const load = async () => { await k.hop(pack, { x: STOP - .25, y: Y + 1.12, z: RZ }, .8, 420); door.rotation.y = 0; };
    const ring = () => { k.puff(bell.position, { color: C.yellow, n: 8 }); return k.tween(520, t => { bell.rotation.z = Math.sin(t * 30) * .45 * (1 - t); }, k.ease.lin); };
    const fly = (a, b, ms) => { msg.visible = true; return k.tween(ms, t => { way.at(a + (b - a) * t, pos); msg.position.set(pos.x, pos.y - .37, pos.z + .36); }); };
    const down = () => k.move(msg, { x: 1.13, y: Y + 1.31, z: -.15 }, 380); // con dấu nằm đúng sau kính soi

    const polling = async () => {
      for (let i = 1; i <= 3; i++) {
        k.note(i < 3 ? (i > 1 ? '5 giây sau lại chạy sang hỏi, lại về không.' : 'Cứ 5 giây, Giao Lẹ chạy xe sang hỏi một chuyến.') : 'Đơn 88 nằm chờ, tới chuyến sau họ mới biết.', i > 1 ? 'bad' : '');
        await drive(STOP, 760); trip++; ask.show(true); if (i > 2) lag = 4; stats(); await k.wait(320); rep.text(i > 2 ? 'Có, đơn 88' : 'Chưa có').show(true); await k.wait(480); ask.show(false); rep.show(false);
        if (i > 2) { await load(); got = 1; stats(); await drive(HOME, 760, true); } else await Promise.all([drive(HOME, 760), i === 2 ? k.wait(260).then(order) : null]);
      }
      k.note('Ba chuyến trúng một. Cả ngày là 17.280 lượt hỏi, đa số về không.', 'bad');
    };
    const calling = async () => {
      k.note('Khách vừa gửi đồ, có đơn 88. Tủ Nhỏ tự báo ngay.'); await order(); k.shake(horn, 500, .04); await fly(0, .86, 1000); lag = .3; stats(); await ring();
      if (mode === 'seal') { await down(); k.note('Dấu khớp, giờ ghi còn mới: đúng là tin của Tủ Nhỏ.', 'good'); k.puff(msg.position, { color: C.mint, n: 10 }); await k.wait(700); }
      msg.visible = false; got = trip = 1; stats(); await drive(STOP, 800); await load(); await drive(HOME, 800, true);
      k.note(mode === 'seal' ? 'Một chuyến, trúng một đơn, và chắc chắn tin thật.' : 'Một chuyến trúng một đơn. Nhưng chuông này ai cũng giật được.', mode === 'seal' ? 'good' : '');
    };
    const forge = async () => {
      thief.visible = true; thief.position.set(-.45, Y, -.2); thief.rotation.y = .5; k.pop(thief); seal.visible = false; msg.set('Đơn 99', '#e9e3d4'); fake = mode !== 'seal';
      k.note('Kẻ lạ biết địa chỉ nhận tin, gửi bừa một đơn 99.', 'bad'); msg.visible = true; msg.position.set(.15, Y + 1, .1); await k.wait(500); way.at(.5, pos); await k.move(msg, { x: pos.x, y: pos.y - .37, z: pos.z + .36 }, 420); await fly(.5, .86, 450); await ring();
      if (mode === 'bell') {
        msg.visible = false; got = trip = 1; stats(); k.note('Giao Lẹ tin ngay, ghi vào sổ rồi cho xe chạy.', 'bad'); await drive(STOP, 900); ask.text('Lấy đơn 99').show(true); await k.wait(300); rep.text('Làm gì có!').show(true); await k.wait(900); ask.show(false).text('Có đơn chưa?'); rep.show(false); await drive(HOME, 700);
        k.note('Sổ có một đơn ma, xe chạy không công. Cần cách nhận ra tin thật.', 'bad'); return;
      }
      await down(); k.note('Không có dấu của Tủ Nhỏ: vứt, xe không chạy.', 'good'); await k.wait(700); k.puff(msg.position, { color: C.red, n: 12 }); msg.visible = false; await k.wait(500);
      msg.set('Đơn 88\nhôm qua', '#e9e3d4'); seal.visible = true; msg.position.set(.15, Y + 1, .1); msg.visible = true; k.note('Nó nhặt một tờ tin cũ, dấu thật hẳn hoi, đem gửi lại…', 'bad'); await k.wait(700); await down();
      k.note('Dấu đúng nhưng giờ ghi đã quá 5 phút: cũng vứt.', 'good'); await k.wait(700); k.puff(msg.position, { color: C.red, n: 12 }); msg.visible = false;
    };
    const asleep = async () => {
      k.state(home, 'dead'); zzz.show(true); k.note('Máy bên Giao Lẹ đang hỏng. Đúng lúc đó có đơn 88.'); await order();
      for (let i = 0; i < 2; i++) { await fly(0, .86, 700); k.note(i ? 'Vẫn im. Lần sau chờ lâu hơn: 1 phút, 5 phút, 30 phút…' : 'Không ai đáp. Tủ Nhỏ giữ tin lại, lát nữa gọi tiếp.', 'bad'); await k.shake(msg, 350); await fly(.86, 0, 450); msg.visible = false; await k.wait(i ? 900 : 350); }
      k.state(home, null); zzz.show(false); k.note('Họ sống lại, tin tới nơi, đơn 88 vào sổ.', 'good'); await fly(0, .86, 700); got = 1; stats(); k.stat('lag', '6 phút'); await ring(); msg.visible = false;
      cut.show(true); k.note('Nhưng câu “đã nhận” bị rớt, Tủ Nhỏ tưởng chưa tới nên báo lần nữa.'); await k.wait(1000); cut.show(false); await fly(0, .86, 700); await ring(); msg.visible = false;
      k.note('Số của tờ tin này có trong sổ rồi: chỉ đáp “đã nhận”, không ghi thêm.', 'good');
    };
    const start = f => k.run(async () => { reset(); await f(); });
    const setMode = m => { mode = m; const on = m !== 'ask'; for (const g of [horn, bell, arm, pole]) k.state(g, on ? null : 'ghost'); wire.visible = on; lens.visible = m === 'seal'; bl.text(on ? 'Chuông' : 'Chưa mắc chuông'); ll.show(m === 'seal'); k.run(async () => reset()); };
    setMode('ask');

    return {
      fit: { center: [.1, 1.55, 0], box: [11.3, 3.6, 4.2], az: .1, pol: 1.16, tall: { box: [11.3, 3.6, 3.4], az: .06, pol: 1.12 } },
      stats: [['trip', 'Chuyến xe'], ['lag', 'Biết tin sau'], ['got', 'Đơn trong sổ']],
      controls: [
        { type: 'seg', id: 'mode', options: [['ask', 'Cứ đi hỏi'], ['bell', 'Có chuông'], ['seal', 'Chuông + dấu']], value: 'ask' },
        { type: 'btn', id: 'new', label: 'Có đơn mới', main: true },
        { type: 'btn', id: 'fake', label: 'Tin giả' },
        { type: 'btn', id: 'zzz', label: 'Bên kia ngủ' },
      ],
      hello: 'Giao Lẹ muốn biết khi có đơn. Bấm “Có đơn mới” xem họ biết bằng cách nào.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note({ ask: 'Tủ Nhỏ ngồi yên, Giao Lẹ phải chạy sang hỏi.', bell: 'Có đơn là Tủ Nhỏ gọi sang. Thử cả “Tin giả” xem sao.', seal: 'Tin nào cũng đóng dấu kèm giờ. Bấm “Tin giả” lần nữa.' }[v]); return; }
        if (mode === 'ask' && id !== 'new') { k.note(id === 'fake' ? 'Chưa có chuông thì chưa ai giật bậy được. Chọn “Có chuông” trước đã.' : 'Tự đi hỏi thì ngủ dậy hỏi tiếp, không mất gì. Chọn “Có chuông” rồi thử lại.'); return; }
        start(id === 'new' ? (mode === 'ask' ? polling : calling) : id === 'fake' ? forge : asleep);
      },
    };
  },
};
