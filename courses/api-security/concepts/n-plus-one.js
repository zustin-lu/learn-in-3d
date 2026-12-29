export default {
  real: 'Người giao đồ hỏi tên chủ tủ',
  map: [['Lấy danh sách 20 tủ', 'Câu đầu tiên (số 1)'], ['Chạy hỏi tên từng tủ', 'N câu: WHERE id = ?'], ['Gom 20 câu lên một xe', 'DataLoader: WHERE id IN (…)'], ['Quãng đường tới kho', 'Vòng đi về tới database']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Cô có 20 cái tủ chưa biết của ai. Chạy xuống kho hỏi từng cái là đi 20 chuyến, mỏi chân lắm. Nên cô ghi hết 20 câu lên giấy, đi một chuyến, rồi mang về đủ 20 cái tên.',
  kid: ['Hỏi một câu nhanh lắm mà, sao phải gom ạ?',
    ['Vì lâu là ở quãng đường. Hỏi 20 lần thì phải đi quãng đường đó 20 lần.', '“À, mỏi chân chứ đâu có mỏi miệng!”'],
    ['Vì mỗi query tốn một round trip, nên batch lại thì latency giảm hẳn đi.', '“Rao gì ạ?” Đúng, mà Na không hiểu từ nào. Nói về quãng đường tới kho đi.'],
    ['Vì hỏi nhiều quá thì chú coi kho bực mình, không thèm trả lời cô nữa.', '“Chú hiền mà!” Câu nào kho cũng trả lời. Chỉ là cô đi lại nhiều quá nên khách phải đợi.']],
  gaps: [
    ['Sao lúc cô làm thử thì thấy nhanh ạ?', 'Vì lúc thử chỉ có 5 cái tủ. Tủ nhiều lên bao nhiêu thì số chuyến nhiều lên bấy nhiêu.', 'Kéo “Số tủ” lên 30 rồi bấm “Đi lấy tên”.'],
    ['Gom thì phải đứng chờ đủ người hỏi ạ?', 'Chờ một chút xíu thôi, vừa đủ để mấy câu đang cần được ghi chung một tờ.', 'Chọn “Gom một xe”, bấm “Đi lấy tên”.'],
    ['Mang về 20 cái tên, lỡ dán nhầm tủ thì sao?', 'Tên nào cũng ghi kèm số tủ. Về tới nơi thì dán theo số, không dán theo thứ tự kho đưa.'],
  ],
  when: ['Trả danh sách mà dòng nào cũng cần dữ liệu kèm', 'ORM tự tải quan hệ khi mã chạm tới (lazy loading)', 'Resolver GraphQL hỏi kho cho từng phần tử'],
  cost: ['DataLoader đợi hết một nhịp rồi mới gửi, thêm chút trễ', 'Danh sách IN quá dài thì chậm hoặc vượt trần của kho, nên chia lô', 'Phải viết hàm gom và nhớ trả kết quả đúng thứ tự id'],
  numbers: [['20 tủ, hỏi từng cái', '21 chuyến'], ['20 tủ, gom lại', '2 chuyến'], ['Một câu nhỏ, kho cùng vùng (ước lượng)', '~1 tới 5 ms']],
  say: 'N+1 là một câu lấy danh sách rồi N câu lấy phần kèm theo. Câu nào cũng nhanh nên nhật ký câu chậm hay bỏ sót, tôi đếm số câu trong mỗi request và viết test canh số đó. Cách sửa là JOIN, hoặc gom id hỏi một lần bằng IN hay DataLoader. Đổi lại phải chia lô, và loader chỉ được sống trong một request.',
  deep: [
    ['DataLoader gom bằng cách nào?', 'Mỗi resolver gọi load(id) và nhận một promise. Hết nhịp hiện tại của event loop, nó gọi hàm gom một lần với mọi id. Chỗ dễ sai: hàm gom phải trả đúng số phần tử, đúng thứ tự id, id nào không có thì trả null.'],
    ['Sao không dùng một DataLoader chung cho cả server?', 'Nó nhớ kết quả theo id. Dùng chung thì người này có thể nhận dữ liệu đã tải theo quyền của người khác, và đọc phải bản cũ. Tạo loader mới cho từng request.'],
    ['Khi nào JOIN, khi nào IN?', 'Nhiều dòng trỏ về một chủ thì JOIN gọn. Một chủ có nhiều con mà JOIN thì dòng chủ lặp lại, LIMIT đếm trên dòng đã nhân lên nên phân trang sai. Lúc đó lấy trang chủ trước, rồi hỏi các con bằng IN.'],
  ],
  quiz: [
    { q: 'Màn hình danh sách tủ càng nhiều tủ càng chậm, nhưng nhật ký câu chậm trống trơn. Xem gì trước?', a: ['Số câu hỏi kho trong một request', 'Cấu hình máy đang chạy database', 'Thời gian chờ tối đa của mỗi câu'], ok: 0, why: 'Từng câu đều nhanh nên nhật ký không bắt được, phải đếm số câu. Máy mạnh hơn không bớt được chuyến đi về, còn hạ thời gian chờ chỉ làm lỗi sớm hơn.' },
    { q: 'Trang 20 khách, mỗi khách thuê nhiều tủ. Lấy sao cho đủ 20 khách mà ít chuyến?', a: ['JOIN khách với tủ rồi LIMIT 20', 'Lấy 20 khách, hỏi tủ bằng IN', 'Lấy 20 khách, hỏi tủ từng người'], ok: 1, why: 'JOIN thì khách có 3 tủ thành 3 dòng, LIMIT 20 có khi chỉ được vài khách. Hỏi từng người là 21 chuyến. Hai câu là đủ và đúng.' },
    { q: 'Hàm gom nhận id [7, 3, 9]. Kho trả về dòng 3 và 7, không có 9. Trả gì cho DataLoader?', a: ['[3, 7], đúng như kho đưa về', '[3, 7, null], thiếu thì bù cuối', '[7, 3, null], đúng chỗ từng id'], ok: 2, why: 'DataLoader ghép theo vị trí. Trả thiếu một chỗ thì nó báo lỗi cả lô. Bù null ở cuối thì đủ chỗ mà lệch: tủ 7 nhận tên của tủ 3, không ai báo gì.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, MAX = 30, MS = 5, L = -1.05, R = 2.55;
    k.platform(11.6, 5.7, '#efe5cd', Y).position.z = .45;
    // Dãy tủ 6 x 5 ngăn
    const DX = i => -5.02 + (i % 6) * .62, DY = i => Y + 2.77 - Math.floor(i / 6) * .56, DZ = -.86;
    const wall = k.build([[G.box(3.98, 3.05, .8, .06), C.blue, 0, 1.6, 0], [G.box(4.14, .14, .95, .04), C.navy, 0, 3.18, 0], [G.box(4.1, .16, .9, .04), C.dark, 0, .08, 0]]); wall.position.set(-3.47, Y, -1.32);
    const doors = k.many(G.box(.55, .49, .08, .03), MAX), slips = k.many([[G.box(.36, .32, .03, .01), '#ffffff', 0, 0, 0], [new THREE.TorusGeometry(.055, .02, 6, 14, 4.4), C.navy, 0, .045, .02, { rz: -1.2 }], [G.sph(.024, 8), C.navy, 0, -.09, .02]], MAX, { color: C.yellow });
    const tags = k.many([[G.box(.42, .3, .03, .02), '#ffffff', 0, 0, 0], [G.sph(.07, 10), C.navy, -.11, .03, .02, { sz: .4 }], [new THREE.BoxGeometry(.15, .035, .02), C.navy, .08, .05, .015], [new THREE.BoxGeometry(.15, .035, .02), C.navy, .08, -.04, .015]], MAX);
    const TINT = [C.pink, C.mint, C.sky, C.orange, C.purple];
    // Kho hồ sơ: tủ ngăn kéo, quầy, chú coi kho, bảng ghi câu đang hỏi
    const depot = k.build([[G.box(2.7, 2.5, .7, .06), C.woodDark, 0, 1.25, -.95], [G.box(2.7, .85, .55, .06), C.white, 0, .43, .35], [G.box(2.84, .1, .68, .03), C.wood, 0, .9, .35], [G.box(.1, .7, .1, .02), C.dark, -1, 2.8, -.95], [G.box(.1, .7, .1, .02), C.dark, 1, 2.8, -.95]]); depot.position.set(4.2, Y, -.95);
    const drawers = k.many([[G.box(.46, .4, .1, .03), C.wood, 0, 0, 0], [G.sph(.04, 8), C.yellow, 0, 0, .07]], 20), WX = i => 4.2 + (i % 5 - 2) * .51, WY = i => Y + 2.2 - Math.floor(i / 5) * .47, WZ = -1.53;
    const board = k.sign('', 2.75, .66, { bg: C.navy, fg: '#fff' }); board.position.set(4.2, Y + 3.05, -1.83);
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.navy }); clerk.position.set(4.2, Y + .42, -1.05);
    // Người giao đồ, tờ phiếu trên tay, và xe gom
    const me = k.person(C.orange, { hat: 'cap', hatColor: C.orange }), card = k.mesh(G.box(.4, .3, .05, .02), C.yellow); me.add(card); card.position.set(0, .55, .36);
    const cart = k.build(() => { const p = [[G.box(1.7, .1, .72, .03), C.wood, 0, .32, 0], [G.box(1.7, .2, .05, .02), C.woodDark, 0, .44, .34], [G.box(1.7, .2, .05, .02), C.woodDark, 0, .44, -.34], [G.box(.05, .75, .05, .02), C.dark, -.86, .72, .3], [G.box(.05, .75, .05, .02), C.dark, -.86, .72, -.3], [G.box(.07, .07, .7, .02), C.dark, -.86, 1.1, 0]]; for (const x of [-.6, .6]) for (const z of [-.3, .3]) p.push([G.cyl(.15, .15, .09, 18), C.dark, x, .15, z, { rx: Math.PI / 2 }]); return p; }, 'xe-gom');
    // Mỗi chuyến để lại một vệt trên sàn
    const lanes = k.many(G.box(R - L + .3, .024, .086, .01), MAX + 1, { shadow: false }), LZ = i => .3 + i * .086, a = new THREE.Color(C.yellow), b = new THREE.Color(C.red), mix = new THREE.Color(), dark = new THREE.Color('#c9b48c');

    let mode = 'one', n = 20, done = 0;
    const total = () => mode === 'one' ? n + 1 : 2;
    const paint = () => { for (let i = 0; i <= MAX; i++) lanes.set(i, (L + R) / 2, Y + .012, LZ(i), i < total() ? 1 : 0).color(i, mix.set(i >= done ? '#fffdf5' : C.mint).lerp(a, i < done && i > 1 ? 1 : 0).lerp(b, i < done && i > 1 ? Math.min(1, i / 18) : 0).lerp(dark, i % 2 ? .3 : 0)); k.stat('trip', `${done} / ${total()}`, done > 8 ? 'bad' : done === total() ? 'good' : ''); k.stat('ms', done * MS + ' ms', done > 8 ? 'bad' : done === total() ? 'good' : ''); k.stat('one', MS + ' ms'); };
    const onDoor = (h, i, s = 1) => h.set(i, DX(i), DY(i), DZ + .02, s);
    const inCart = (h, i) => h.set(i, cart.position.x - .62 + i * .042, cart.position.y + .52, cart.position.z, 1, Math.PI / 2);
    const drawer = (i, ms) => k.tween(ms, t => drawers.set(i, WX(i), WY(i), WZ + Math.sin(t * Math.PI) * .32), k.ease.lin);
    const reset = () => {
      done = 0; for (let i = 0; i < MAX; i++) { doors.set(i, DX(i), DY(i), DZ - .06).color(i, i < n ? C.white : '#5f7f9d'); slips.hide(i); tags.hide(i); tags.color(i, TINT[i % 5]); }
      for (let i = 0; i < 20; i++) drawers.set(i, WX(i), WY(i), WZ);
      cart.position.set(-3.2, Y, 1.35); me.position.set(L, Y, LZ(0)); me.rotation.y = .5; card.visible = false; board.set('Kho đang rảnh'); ml.show(true); paint();
    };
    const wl = k.explain(wall, 'Dãy tủ', () => `${n} tủ cần giao, mỗi tủ còn thiếu tên chủ.`, { y: 3.4 });
    k.explain(depot, 'Kho hồ sơ', 'chính là database. Trả lời nhanh, nhưng tới hỏi phải đi một quãng.', { y: 3.6, z: -.9 });
    const ml = k.explain(me, 'Người giao đồ', () => mode === 'one' ? 'là mã của bạn, đang hỏi kho trong một vòng lặp.' : 'là mã của bạn, gom đủ câu rồi mới đi.', { y: 1.3, x: 1 });
    const cl = k.explain(cart, 'Xe gom', () => mode === 'one' ? 'chưa dùng, nên câu nào cũng đi riêng một chuyến.' : 'chở mọi câu trong một chuyến, giống DataLoader.', { y: -.12, z: 1.6 });
    const dash = async (x, ms) => { const x0 = me.position.x; me.rotation.y = x > x0 ? 1.57 : -1.57; await k.tween(ms, t => { me.position.x = x0 + (x - x0) * t; me.position.y = Y + Math.abs(Math.sin(t * 9)) * .07; }, k.ease.lin); };
    const push = async (x, h) => { const x0 = cart.position.x; me.rotation.y = x > x0 ? 1.57 : -1.57; await k.tween(950, t => { cart.position.x = x0 + (x - x0) * t; me.position.x = cart.position.x - 1.2; me.position.y = Y + Math.abs(Math.sin(t * 12)) * .05; for (let i = 0; i < n; i++) inCart(h, i); }); };
    const go = () => k.run(async () => {
      reset(); ml.show(false); k.note(`Chuyến 1: xuống kho lấy danh sách ${n} tủ.`); board.set(`Cho xin ${n} tủ cần giao`);
      await dash(R, 600); await k.wait(200); card.visible = true; await dash(L, 600); card.visible = false; done = 1; paint();
      for (let i = 0; i < n; i++) k.tween(260, t => onDoor(slips, i, t), k.ease.back, i * 12);
      k.note('Có số tủ rồi, nhưng tủ nào cũng còn thiếu tên chủ.'); await k.wait(650);
      if (mode === 'one') {
        const ms = Math.min(620, Math.max(200, 5600 / n)) / 2;
        for (let i = 0; i < n; i++) {
          if (i === 0) k.note('Chạy đi hỏi từng tủ một. Giả sử mỗi chuyến chỉ mất 5 ms.'); if (i === n >> 1) k.note('Không câu nào chậm cả. Chậm là vì phải đi quá nhiều chuyến.', 'bad');
          me.position.z = LZ(i + 1); slips.hide(i); card.material.color.set(C.yellow); card.visible = true; board.set(`Tủ ${i + 1} của ai?`); await dash(R, ms);
          drawer(i % 20, 260); card.material.color.set(TINT[i % 5]); await dash(L, ms); done++; paint(); card.visible = false; k.tween(220, t => onDoor(tags, i, t), k.ease.back);
        }
        me.rotation.y = .5; ml.show(true); board.set(`${n + 1} câu hỏi`); k.puff([L, 1.2, me.position.z], { color: C.sky, n: 8, up: 1.8 });
        k.note(`${n + 1} chuyến, chờ ${done * MS} ms. Thêm tủ là thêm chuyến.`, 'bad');
      } else {
        k.note(`Khoan đi vội. Gom cả ${n} câu lên xe trước đã.`); cart.position.x = -2.2; me.position.set(-3.4, Y, 1.35); cl.show(false);
        await Promise.all(Array.from({ length: n }, (_, i) => k.tween(480, t => { const x = cart.position.x - .62 + i * .042; slips.set(i, DX(i) + (x - DX(i)) * t, DY(i) + (Y + .52 - DY(i)) * t + Math.sin(t * Math.PI) * .6, DZ + (1.35 - DZ) * t, 1, t * Math.PI / 2); }, k.ease.io, i * 16)));
        board.set(`${n} tủ này của ai?`); k.note(`Một chuyến, một câu: “${n} tủ này của ai?”`); await push(R - .2, slips);
        for (let i = 0; i < 20; i++) drawer(i, 520); await k.wait(300); for (let i = 0; i < n; i++) { slips.hide(i); inCart(tags, i); } await k.wait(260); await push(-2.2, tags); done = 2; paint();
        k.note('Về tới nơi, dán tên theo đúng số tủ.');
        await Promise.all(Array.from({ length: n }, (_, i) => { const p = tags.at[i]; return k.tween(480, t => tags.set(i, p[0] + (DX(i) - p[0]) * t, p[1] + (DY(i) - p[1]) * t + Math.sin(t * Math.PI) * .6, p[2] + (DZ + .02 - p[2]) * t, 1, (1 - t) * Math.PI / 2), k.ease.io, i * 16); }));
        me.rotation.y = .5; cl.show(true); board.set('2 câu hỏi'); k.note(`${n} tủ, 2 chuyến, chừng 10 ms. Thêm tủ vẫn 2 chuyến.`, 'good');
      }
    });
    const setMode = m => { mode = m; k.state(cart, m === 'one' ? 'ghost' : null); cl.show(true).text(m === 'one' ? 'Xe gom để không' : 'Xe gom'); wl.show(true); k.run(async () => reset()); };
    setMode('one');

    return {
      fit: { center: [0, 1.4, .4], box: [11.2, 3.9, 5], az: .1, pol: 1.04, tall: { box: [11.2, 3.8, 3.6], az: .05, pol: 1 } },
      stats: [['trip', 'Số chuyến'], ['one', 'Mỗi chuyến'], ['ms', 'Khách chờ']],
      controls: [
        { type: 'seg', id: 'mode', options: [['one', 'Hỏi từng tủ'], ['batch', 'Gom một xe']], value: 'one' },
        { type: 'btn', id: 'go', label: 'Đi lấy tên', main: true },
        { type: 'range', id: 'n', label: 'Số tủ', min: 5, max: MAX, step: 5, value: 20 },
      ],
      hello: 'Giả sử mỗi chuyến 5 ms. Bấm “Đi lấy tên” rồi nhìn vệt trên sàn.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'one' ? 'Mỗi tủ một chuyến riêng. Đi lấy tên thử xem.' : `Vẫn ${n} tủ đó, sàn chỉ còn 2 vệt. Đi lấy tên lại xem.`); }
        if (id === 'n') { n = v; k.run(async () => reset()); cl.show(true); k.note(mode === 'one' ? `${n} tủ: 1 chuyến lấy danh sách + ${n} chuyến hỏi tên = ${n + 1}.` : `${n} tủ vẫn chỉ 2 chuyến, chiếc xe đầy hơn thôi.`); }
        if (id === 'go') go();
      },
      tick(dt, t) { clerk.children[0].position.y = Math.abs(Math.sin(t * 2)) * .03; },
    };
  },
};
