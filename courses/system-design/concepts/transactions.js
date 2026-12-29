export default {
  real: 'Chuyển tiền giữa hai két',
  map: [['Trừ két A và cộng két B', 'Các lệnh trong một transaction'], ['Sổ ghi trước khi làm', 'Write-ahead log (WAL)'], ['Ký tên chốt sổ', 'COMMIT'], ['Trả tiền về két cũ', 'ROLLBACK']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Chuyển ba đồng từ két này sang két kia. Vừa lấy ra thì cúp điện, chưa kịp bỏ vào. May là mình có luật: chưa ký chốt sổ thì coi như chưa lấy, trả hết về chỗ cũ.',
  kid: ['Cúp điện giữa chừng thì mấy đồng đó đi đâu ạ?',
    ['Về lại két cũ. Chưa ký chốt sổ thì coi như chưa hề chuyển đồng nào.', '“Như chơi lại từ đầu ván!”'],
    ['Được rollback nhờ write-ahead log, đúng như tính atomicity trong ACID.', '“Rôn-bách là bánh gì ạ?” Đúng, nhưng Na không biết tiền ở đâu. Trả lời thẳng: tiền về két cũ.'],
    ['Mất luôn, đành chịu thôi, lần sau nhớ chờ có điện rồi hãy chuyển tiền.', '“Vậy ai đền ạ?” Mất tiền là khi làm rời từng bước. Gói chung một lần thì không mất đồng nào.']],
  gaps: [
    ['Làm từng bước riêng thì sao ạ?', 'Lấy ra rồi mà chưa kịp bỏ vào thì tiền biến mất khỏi cả hai két.', 'Chọn “Làm rời” và “Cúp điện”, bấm “Chuyển 3 đồng”.'],
    ['Ký tên xong rồi mới cúp điện thì sao?', 'Không mất. Việc đã ghi vào sổ từ trước, có điện lại thì làm nốt theo sổ.'],
    ['Hai người cùng lấy đồng cuối cùng thì sao?', 'Người tới trước khóa két lại. Người sau chờ, đếm lại rồi mới được lấy.'],
  ],
  when: ['Tiền, tồn kho, đặt chỗ', 'Nhiều bảng phải đổi cùng nhau', 'Không được phép để dữ liệu dở dang'],
  cost: ['Giữ khóa nên lệnh khác sửa cùng dòng phải chờ', 'Transaction dài dễ gây deadlock', 'Khó làm khi dữ liệu nằm ở nhiều database'],
  numbers: [['Một transaction nên dài', '< 100 ms'], ['Mức mặc định Postgres', 'Read Committed']],
  say: 'Trừ kho và tạo đơn phải nằm chung một transaction, nên hoặc xong cả hai, hoặc coi như chưa làm. Tôi giữ transaction ngắn và không gọi API bên ngoài trong đó.',
  deep: [
    ['ACID là gì, nói bằng lời thường?', 'A: làm hết hoặc không làm gì. C: luôn đúng luật dữ liệu. I: không giẫm chân nhau. D: đã commit thì mất điện vẫn còn.'],
    ['Các mức isolation khác nhau sao?', 'Read Committed: không đọc phải thứ chưa commit. Repeatable Read: đọc lại vẫn thấy như cũ. Serializable: kết quả như chạy lần lượt. Càng chặt càng phải chờ hoặc làm lại.'],
    ['Deadlock thì xử lý thế nào?', 'Hai bên giữ khóa chờ nhau. Database hủy một bên, app thử lại. Phòng bằng cách luôn khóa theo cùng một thứ tự.'],
  ],
  quiz: [
    { q: 'Trong transaction có một lệnh gọi API gửi email. Vì sao không nên?', a: ['Rollback không thu hồi được email', 'Database không gọi được API', 'Email sẽ bị thiếu nội dung'], ok: 0, why: 'Email đã đi thì không rút lại được, và chờ API làm transaction giữ khóa lâu. Hãy gửi sau khi commit.' },
    { q: 'Máy sập ngay sau khi database báo COMMIT thành công. Dữ liệu ra sao?', a: ['Mất, phải nhập lại', 'Còn, đọc lại từ log', 'Chỉ còn một nửa'], ok: 1, why: 'Đó là chữ D trong ACID: log đã nằm trên đĩa trước khi báo xong, khởi động lại sẽ dựng lại từ log.' },
    { q: 'Hai người cùng mua chiếc áo cuối cùng. Cách nào an toàn?', a: ['Đọc tồn kho rồi mới trừ sau', 'Kiểm tra tồn kho ở trình duyệt', 'UPDATE trừ 1 WHERE tồn kho > 0'], ok: 2, why: 'Kiểm và trừ trong một lệnh nên chỉ một người thắng. Đọc rồi mới ghi thì cả hai đều thấy còn 1.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, N = 10;
    k.platform(11.6, 4.8, '#ffeccb', Y);
    const safe = (x, c, n) => {
      const g = k.build([[G.box(2.1, 2.1, 1.5, .1), c, 0, 1.15, 0], [G.box(.3, .14, .3, .04), C.dark, -.8, .05, .4], [G.box(.3, .14, .3, .04), C.dark, .8, .05, .4], [G.box(1.76, 1.76, .1, .06), C.white, 0, 1.15, .74], [G.torus(.32, .05), C.steel, .1, 1.15, .86, { f: 'metal' }], [G.box(.72, .07, .07, .02), C.steel, .1, 1.15, .86, { f: 'metal' }], [G.box(.07, .72, .07, .02), C.steel, .1, 1.15, .86, { f: 'metal' }], [G.sph(.09, 12), C.dark, .1, 1.15, .9], [G.box(.12, .4, .12, .03), C.steel, -.72, 1.65, .82, { f: 'metal' }], [G.box(.12, .4, .12, .03), C.steel, -.72, .65, .82, { f: 'metal' }]]);
      g.position.set(x, Y, -.9); const s = k.sign(n, .8, .44, { bg: C.navy, fg: '#fff' }); g.add(s); s.position.set(-.3, 1.82, .81); return g;
    };
    const A = safe(-4.1, C.blue, 'Két A'), B = safe(4.1, C.purple, 'Két B');
    // Sổ ghi trước (WAL) giữa phòng, đèn trần
    const book = k.build([[G.box(2.5, 1.7, .12, .06), C.wood, 0, 1.75, 0], [G.cyl(.05, .06, 2, 10), C.woodDark, -1, 1, -.1], [G.cyl(.05, .06, 2, 10), C.woodDark, 1, 1, -.1]]); book.position.set(0, Y, -1.7);
    const page = k.sign('', 2.25, 1.46, { bg: '#fff6df', fg: C.navy, size: .28 }); book.add(page); page.position.set(0, 1.75, .08);
    const post = k.build([[G.cyl(.05, .07, 3.4, 12), C.steel, 0, 1.7, 0, { f: 'metal' }], [G.box(.9, .07, .07, .02), C.steel, .4, 3.36, 0, { f: 'metal' }], [G.cone(.32, .3), C.red, .8, 3.2, 0]]); post.position.set(1.65, Y, -1.5);
    const bulb = k.mesh(G.sph(.16), '#fff3b8', { emissive: '#ffdf6b', glow: 1.4 }); post.add(bulb); bulb.position.set(.8, 3.02, 0);
    const bolt = k.build([[G.box(.22, .95, .16, .02), C.yellow, .14, .42, 0, { rz: -.4, f: 'glow' }], [G.box(.62, .2, .16, .02), C.yellow, 0, 0, 0, { f: 'glow' }], [G.box(.22, .95, .16, .02), C.yellow, -.14, -.42, 0, { rz: -.4, f: 'glow' }]]); bolt.position.set(0, 2.3, .9); bolt.visible = false;
    const man = k.person(C.orange, { hat: 'cap', hatColor: C.yellow });
    const coins = k.many(G.cyl(.25, .25, .1), N, { color: C.yellow });
    const spotA = i => [-4.75 + (i % 3) * .62, Y + .05 + (i / 3 | 0) * .11, .75], spotB = i => [3.5 + (i % 3) * .62, Y + .05 + (i / 3 | 0) * .11, .75];
    k.explain(A, 'Két A', () => `đang có ${a} đồng.`, { y: 2.45 }); k.explain(B, 'Két B', () => `đang có ${b} đồng.`, { y: 2.45 });
    const wl = k.explain(book, 'Nhật ký', () => tx ? 'ghi ý định trước khi làm. Sập giữa chừng thì đọc lại để dọn.' : 'chưa có, sập là không biết đang làm tới đâu.', { y: 2.8 });
    k.tap(man, () => k.note('Nhân viên: lấy tiền ở két A mang sang két B, gồm hai bước.'));

    let tx = false, cut = true, a = 8, b = 2;
    const stats = held => { k.stat('a', a); k.stat('b', b); const s = a + b; k.stat('sum', held ? `${s} + ${held} trên tay` : `${s} / 10`, s === N ? 'good' : held ? 'warn' : 'bad'); };
    const light = v => { bulb.material.emissiveIntensity = v ? 1.4 : 0; bulb.material.color.set(v ? '#fff3b8' : '#66756f'); };
    const reset = () => { a = 8; b = 2; for (let i = 0; i < N; i++) coins.set(i, ...(i < 8 ? spotA(i) : spotB(i - 8))); man.position.set(-2.6, Y, 1.1); man.rotation.set(0, .3, 0); k.state(man, null); light(true); bolt.visible = false; page.set(tx ? 'Chưa có gì' : ''); stats(); };
    const T = [5, 6, 7], from = new Float32Array(9);
    // Đưa 3 đồng tới các vị trí to(i), theo nhân viên hoặc tự bay
    const shift = (to, ms, h) => { T.forEach((c, j) => { const q = coins.at[c]; from[j * 3] = q[0]; from[j * 3 + 1] = q[1]; from[j * 3 + 2] = q[2]; }); return k.tween(ms, t => T.forEach((c, j) => { const p = to(j); coins.set(c, from[j * 3] + (p[0] - from[j * 3]) * t, from[j * 3 + 1] + (p[1] - from[j * 3 + 1]) * t + Math.sin(t * Math.PI) * h, from[j * 3 + 2] + (p[2] - from[j * 3 + 2]) * t); })); };
    const hand = j => [man.position.x, Y + 1.24 + j * .11, man.position.z];
    const walk = (x, ms) => { man.rotation.y = x > man.position.x ? Math.PI / 2 : -Math.PI / 2; const x0 = man.position.x; return k.tween(ms, t => { man.position.x = x0 + (x - x0) * t; man.position.y = Y + Math.abs(Math.sin(t * ms / 110)) * .05; T.forEach((c, j) => { const p = hand(j); coins.set(c, p[0], p[1] + man.position.y - Y, p[2]); }); }, k.ease.lin); };
    const go = () => k.run(async () => {
      reset(); if (tx) { page.set('BEGIN\nA trừ 3, B cộng 3'); k.note('Ghi ý định vào nhật ký trước, rồi mới động vào tiền.'); await k.wait(900); }
      k.note('Bước 1: lấy 3 đồng khỏi két A.'); await shift(hand, 700, .5); a = 5; stats(3);
      if (cut) {
        await walk(0, 1000); bolt.visible = true; light(false); k.state(man, 'dead'); k.puff([0, 2, .9], { color: [C.yellow, C.white], n: 18, up: 2.5 }); k.note('Cúp điện! Bước 2 chưa kịp làm.', 'bad'); k.shake(post, 400, .08);
        await k.wait(260); bolt.visible = false; await k.wait(120); bolt.visible = true; await k.wait(160); bolt.visible = false; await k.wait(900);
        light(true);
        if (!tx) { T.forEach(c => coins.hide(c)); k.puff([0, 1.4, 1.1], { color: C.yellow, n: 12 }); k.state(man, null); man.rotation.y = 0; stats(); k.note('Có điện lại: A đã trừ, B chưa cộng. Mất 3 đồng, không ai biết.', 'bad'); return; }
        page.set('Chưa thấy COMMIT\nROLLBACK', C.pink); k.note('Có điện lại: đọc nhật ký, thấy chưa COMMIT nên hoàn tác.'); await k.wait(1000); k.state(man, null);
        await shift(j => spotA(T[j]), 900, 1.4); a = 8; stats(); page.set('Đã hoàn tác'); k.note('Như chưa từng chuyển. Tổng vẫn đủ 10 đồng.', 'good');
      } else {
        await walk(2.7, 1500); man.rotation.y = 0; k.note('Bước 2: cộng 3 đồng vào két B.'); await shift(j => spotB(2 + j), 700, .5); b = 5; stats();
        if (tx) { page.set('COMMIT', C.mint); k.note('COMMIT: chốt sổ. Từ đây mất điện cũng không mất tiền.', 'good'); } else k.note('Lần này may, điện không cúp giữa chừng.');
      }
    });
    const setTx = v => { tx = v; k.state(book, v ? null : 'ghost'); page.visible = v; wl.text(v ? 'Nhật ký' : 'Chưa có nhật ký'); k.run(async () => reset()); };
    setTx(false);

    return {
      fit: { center: [0, 1.7, 0], box: [11, 3.8, 4.2], az: .12, pol: 1.14, tall: { box: [11, 3.6, 3.4], az: .06, pol: 1.08 } },
      stats: [['a', 'Két A'], ['b', 'Két B'], ['sum', 'Tổng tiền']],
      controls: [
        { type: 'seg', id: 'tx', options: [['no', 'Làm rời'], ['yes', 'Transaction']], value: 'no' },
        { type: 'seg', id: 'cut', label: 'Điện', options: [['yes', 'Cúp điện'], ['no', 'Điện ổn']], value: 'yes' },
        { type: 'btn', id: 'go', label: 'Chuyển 3 đồng', main: true },
      ],
      hello: 'Bấm “Chuyển 3 đồng” và xem điện cúp giữa chừng.',
      on(id, v) { if (id === 'tx') { setTx(v === 'yes'); k.note(v === 'yes' ? 'Hai bước buộc làm một. Chuyển lại xem tổng tiền.' : 'Hai bước làm rời. Chuyển thử xem tổng tiền.'); } if (id === 'cut') { cut = v === 'yes'; k.run(async () => reset()); } if (id === 'go') go(); },
    };
  },
};
