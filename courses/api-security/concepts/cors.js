export default {
  real: 'Người đưa thư khó tính',
  map: [['Người đưa thư', 'Trình duyệt của khách'], ['Tên trang ghi trên phiếu nhờ', 'Header Origin'], ['Danh sách trang quen ở quầy', 'Allowlist ở server, trả qua Allow-Origin'], ['Đi hỏi thử trước khi đưa phiếu lạ', 'Preflight (OPTIONS)']],
  plain: 'Bé nhờ chú đưa thư hỏi cô giữ tủ. Chú mang câu trả lời về, nhưng xem tên người nhờ trước. Người có tên trong danh sách của cô thì chú đưa. Người lạ thì chú giữ lại, không cho đọc.',
  kid: ['Sao chú không đuổi người lạ từ đầu, khỏi mất công đi ạ?',
    ['Vì chú chưa biết cô có quen người đó không. Phải tới nơi cô mới nói.', '“À, danh sách nằm ở chỗ cô!”'],
    ['Vì server mới khai origin nào hợp lệ qua header, nên phải gọi trước đã.', '“Ô-ri-gin là gì ạ?” Đúng, mà khó quá. Nói là: danh sách người quen nằm ở chỗ cô.'],
    ['Vì chú thương người lạ, nên đi giùm rồi cho họ đọc ké luôn một lần.', '“Cho đọc thì giữ thư làm gì ạ?” Chú vẫn đi giùm, nhưng thư về thì người lạ không được xem.']],
  gaps: [
    ['Vậy người lạ nhờ thì phiếu vẫn tới tay cô ạ?', 'Phiếu thường thì vẫn tới, cô làm xong rồi chú mới giữ câu trả lời. Nên giữ thư thôi chưa chặn được việc xấu.', 'Bấm “Hai trang cùng hỏi”, nhìn ô “Phiếu tới máy chủ”.'],
    ['Phiếu nào thì chú phải đi hỏi trước?', 'Phiếu khác thường, như đòi xóa đồ. Cô chưa gật thì phiếu đó nằm lại ở nhà, không đi đâu hết.', 'Bấm “Phiếu xóa”.'],
    ['Người lạ tự đi tới gặp cô thì sao ạ?', 'Thì chú đưa thư không hay biết gì. Cô phải tự xem thẻ của từng người rồi mới trả lời.', 'Bấm “Máy khác gọi”.'],
  ],
  when: ['Trang ở app. gọi API ở api.: khác tên miền con đã là khác origin', 'Đối tác viết trang web gọi thẳng API của mình từ trình duyệt', 'Trang báo lỗi CORS trong khi máy chủ ghi là đã trả 200'],
  cost: ['Danh sách trang quen phải đúng cho từng môi trường, sót một trang là trang đó hỏng', 'Phiếu khác thường tốn thêm một vòng hỏi thử, nên đặt Access-Control-Max-Age để trình duyệt nhớ', 'Chỉ trình duyệt làm theo, nên API vẫn phải tự đòi đăng nhập và kiểm quyền'],
  numbers: [['Một origin gồm', 'giao thức + tên miền + cổng'], ['Chrome nhớ kết quả hỏi thử', 'tối đa 2 giờ'], ['Dấu * khi có cookie', 'bị từ chối']],
  say: 'Trình duyệt không cho trang này đọc dữ liệu của origin khác. CORS là cách API nới luật đó: tôi so Origin với danh sách, khớp thì trả lại đúng origin ấy kèm Vary: Origin. Nó không chặn phiếu đơn giản hay máy chủ khác gọi vào, nên vẫn cần đăng nhập, phân quyền và chống CSRF.',
  deep: [
    ['Vì sao chép lại mọi Origin nguy hiểm hơn dấu *?', 'Trình duyệt không nhận * khi có credentials, nên * chỉ mở phần không cần đăng nhập. Chép lại origin của người hỏi kèm Allow-Credentials: true thì trang nào cũng đọc được dữ liệu riêng của người đang đăng nhập, miễn cookie có đi theo. Phải so nguyên chuỗi origin, đừng kiểm kiểu “có chứa tên mình”, và đừng cho phép null.'],
    ['Phiếu nào phải hỏi thử, và hay hỏng ở đâu?', 'Phiếu mà form thường không gửi được: PUT, PATCH, DELETE, header riêng như Authorization, hoặc Content-Type là application/json. Chỗ hay hỏng: chốt đăng nhập trả 401 cho OPTIONS, trong khi trình duyệt không gửi cookie hay Authorization ở bước này. Phải trả lời OPTIONS trước chốt đăng nhập.'],
    ['API trả lời khác nhau theo Origin mà nằm sau CDN thì hỏng kiểu gì?', 'Thiếu Vary: Origin thì CDN có thể nhớ câu trả lời dành cho trang A rồi đưa cho trang B, và B bị chặn oan. Lỗi lúc có lúc không nên rất khó tìm. Đặt Vary: Origin cho mọi câu trả lời của địa chỉ đó, kể cả khi phiếu không ghi Origin.'],
  ],
  quiz: [
    { q: 'Máy chủ ghi 200 cho mọi lần gọi, mà trang web của đối tác cứ báo lỗi CORS. Chuyện gì xảy ra?', a: ['Máy chủ từ chối trang đối tác', 'Trình duyệt giữ câu trả lời lại', 'Khách của họ hết phiên đăng nhập'], ok: 1, why: 'Phiếu đơn giản vẫn tới nơi và được làm xong. Câu trả lời không ghi origin của đối tác nên trình duyệt không đưa cho trang. Nếu máy chủ từ chối hay phiên hết hạn thì đã ghi 403 hoặc 401.' },
    { q: 'Có người dùng công cụ dòng lệnh đọc được dữ liệu riêng từ API. Làm gì?', a: ['Siết danh sách origin chặt hơn', 'Tắt CORS để nơi khác khỏi gọi', 'Đòi đăng nhập, kiểm quyền ở API'], ok: 2, why: 'CORS chỉ có trình duyệt làm theo. Công cụ dòng lệnh hay máy chủ khác không xem danh sách đó, nên siết hay tắt đều không đổi được gì. Chốt chặn phải nằm ở API.' },
    { q: 'Trang của bạn gọi API kèm cookie. API trả Allow-Origin là * và trình duyệt vẫn chặn. Sửa sao?', a: ['Trả đúng origin có trong danh sách', 'Chép lại mọi origin gửi tới cho xong', 'Chuyển cookie sang SameSite=Strict'], ok: 0, why: 'Đi kèm cookie thì phải nêu đích danh origin, thêm Allow-Credentials: true. Chép lại mọi origin cũng chạy, nhưng trang nào cũng đọc được đồ của khách. SameSite quyết định cookie có đi theo không, không cứu được dấu *.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, NAMES = ['Tủ Nhỏ', 'Trang lạ'], COL = [C.mint, C.purple], ROAD = .75;
    // Hai vùng: trong trình duyệt của An, và nhà của API. Con đường nối ở giữa
    k.build([[G.box(4.1, Y, 4.2, .06), '#dbe5e2', -2.05, Y / 2, 0], [G.box(2.7, Y, 4.2, .06), '#ecdcbc', 2.75, Y / 2, 0], [G.box(1.7, .06, 1.1, .02), '#b9bfb4', .7, .05, ROAD], ...[.25, .7, 1.15].map(x => [G.box(.3, .02, .07, .005), '#f3efe4', x, .09, ROAD])]);
    // Hai trang web đang mở
    const pages = [-3.05, -1.05].map((x, i) => {
      const f = k.build([[G.box(1.8, 1.6, .1, .06), C.dark, 0, 1.22, 0], [G.box(1.68, 1.12, .03, .02), '#fbf7ec', 0, 1.03, .05, { f: 'glow' }], [G.box(1.68, .34, .035, .02), COL[i], 0, 1.8, .05, { f: 'glow' }], ...[0, 1, 2].map(d => [G.sph(.035, 8), '#ffffff', -.76 + d * .1, 1.8, .075, { f: 'glow' }]), [G.box(.12, .5, .1, .02), C.steel, -.6, .24, -.02], [G.box(.12, .5, .1, .02), C.steel, .6, .24, -.02]]);
      const g = k.group(f), nm = k.sign(NAMES[i], 1.2, .34, { bg: 'none', fg: '#ffffff' }), scr = k.sign('', 1.5, .84, { bg: 'none' }); nm.position.set(.16, 1.8, .08); scr.position.set(0, 1.04, .08); g.add(nm, scr);
      g.position.set(x, Y, -1.05); return Object.assign(g, { scr });
    });
    // Chữ in trên sàn cho biết đang ở đâu, và thùng giữ thư
    [['Trình duyệt của An', 2.3, -2.85], ['API Tủ Nhỏ', 1.4, 2.75]].forEach(([t, w, x]) => { const s = k.sign(t, w, .4, { bg: 'none', fg: C.steel }); s.rotation.x = -Math.PI / 2; s.position.set(x, Y + .012, 1.82); });
    const bin = k.build([[G.box(.95, .52, .62, .05), C.steel, 0, .27, 0], [G.box(.7, .05, .12, .02), C.dark, 0, .54, 0], [G.box(.99, .1, .66, .03), C.dark, 0, .06, 0]]); bin.position.set(-.6, Y, 1.55);
    // Người đưa thư, hai tay cầm hai lá thư
    const post = k.group(k.person(C.blue, { hat: 'cap', hatColor: '#4f7ca3', hair: '#5a3a2a' }), k.build([[G.box(.34, .3, .16, .05), C.woodDark, .24, .36, .14], [G.box(.05, .62, .05, .01), C.woodDark, .05, .55, .16, { rz: .75 }]]));
    const mail = [0, 1].map(() => { const s = k.sign('', 1.36, .74, { bg: C.white }); s.visible = false; return s; });
    const HAND = [[-.92, 1.15, .3], [.92, 1.15, .3]], walk = (x, ms) => { const a = post.position.x; post.rotation.y = x > a ? .7 : -.7; return k.tween(ms, t => { post.position.x = a + (x - a) * t; post.position.y = Y + Math.abs(Math.sin(t * Math.PI * 5)) * .05; hold(); }).then(() => { post.rotation.y = 0; }); };
    const inHand = [false, false], hold = () => { for (let i = 0; i < 2; i++) if (inHand[i]) mail[i].position.set(post.position.x + HAND[i][0], post.position.y + HAND[i][1], ROAD + HAND[i][2]); };
    const take = async (i, from) => { mail[i].visible = true; mail[i].position.set(...from); await k.hop(mail[i], { x: post.position.x + HAND[i][0], y: Y + HAND[i][1], z: ROAD + HAND[i][2] }, .3, 420); inHand[i] = true; };
    const pageAt = i => ({ x: pages[i].position.x, y: Y + 1.09, z: -.9 });
    // Nhà của API: quầy, máy chủ, bảng trang quen. Và một máy chủ của người khác, đứng ngoài trình duyệt
    const desk = k.build([[G.box(1.7, .8, .6, .06), C.white, 0, .4, 0], [G.box(1.85, .09, .74, .03), C.wood, 0, .84, 0], [G.box(1.45, .36, .03, .02), C.mint, 0, .42, .31]]); desk.position.set(2.95, Y, .5);
    const clerk = k.person(C.mint, { hair: '#2b2233' }); clerk.position.set(2.95, Y + .3, -.05);
    const board = k.build([[G.box(1.75, 1.15, .1, .05), C.wood, 0, 1.75, 0], [G.cyl(.05, .05, 1.9, 10), C.woodDark, -.7, .9, -.07], [G.cyl(.05, .05, 1.9, 10), C.woodDark, .7, .9, -.07]]); board.position.set(3.15, Y, -1.35);
    const list = k.sign('', 1.58, .98, { bg: C.paper }); board.add(list); list.position.set(0, 1.75, .07);
    const rack = k.server({ h: 1.5, w: .8 }); rack.position.set(1.85, Y, -1.35);
    const other = k.group(k.server({ h: 1.1, w: .8, color: C.orange })); other.position.set(.65, 0, -1.35);
    const wire = k.path([[.95, .9, -.85], [2.1, 1, -.1], [2.6, 1.25, .2]]), stop = 1.6;

    let mode = 'none', hit = 0;
    // Màn hẹp: vật nào có chữ sẵn trên thân thì bỏ nhãn cho thoáng, bấm vào vẫn giải thích
    const wide = innerWidth > 600;
    k.explain(pages[0], 'Trang của mình', 'nằm ở app., còn API ở api. Khác địa chỉ nên vẫn phải xin phép.', { y: 2.2 }).show(wide);
    k.explain(pages[1], 'Trang lạ', 'An lỡ mở. Nó nhờ được trình duyệt gọi hộ, y như mọi trang khác.', { y: 2.2 }).show(wide);
    k.explain(post, 'Người đưa thư', 'chính là trình duyệt. Đi giùm mọi trang, rồi xem tên trên thư trước khi đưa.', { y: -.42, z: .1, x: wide ? 0 : -.5 });
    const ol = k.explain(other, 'Máy khác', 'không chạy trong trình duyệt nên không có ai giữ thư.', { y: 1.5, x: wide ? 0 : .15 });
    k.explain(board, 'Danh sách trang quen', () => ({ none: 'chưa ghi ai, nên trình duyệt không đưa thư cho trang nào khác.', list: 'chỉ ghi trang của mình. Trang khác vẫn hỏi được mà không đọc được.', any: 'ai hỏi cũng chép lại tên người đó, trang lạ cũng thành quen.' }[mode]), { y: 2.6 }).show(wide);
    k.explain(bin, 'Thùng giữ thư', 'thư trả lời mà trang không được phép đọc thì nằm lại đây.', { y: -.34, z: .3 }).show(wide);

    const ok = i => mode === 'any' || mode === 'list' && i === 0;
    const stats = (a = 'Chưa', b = 'Chưa') => { k.stat('hit', hit); k.stat('a', a, a === 'Được' ? 'good' : a === 'Không' ? 'bad' : ''); k.stat('b', b, b === 'Được' ? 'bad' : b === 'Không' ? 'good' : ''); };
    const face = (i, t, bad) => pages[i].scr.set(t, 'none', bad ? C.red : C.navy);
    const reset = t => { hit = 0; post.position.set(-2.05, Y, ROAD); post.rotation.y = 0; clerk.position.y = Y + .3; inHand[0] = inHand[1] = false; ol.cls(''); for (let i = 0; i < 2; i++) { mail[i].visible = false; mail[i].scale.setScalar(1); face(i, t || 'Tủ của An\ncó gì?'); } stats(); };
    const reply = i => `Cho đọc:\n${mode === 'none' ? '(trống)' : mode === 'list' ? 'Tủ Nhỏ' : NAMES[i]}`;
    const arrive = async (n, t) => { hit += n; k.stat('hit', hit); k.puff([2.2, 1.6, .6], { color: C.yellow, n: 8 }); k.hop(clerk, {}, .18, 360); await k.wait(t); };
    const ask = () => k.run(async () => {
      reset(); k.note('Hai trang cùng nhờ trình duyệt hỏi tủ của An.');
      for (const i of [0, 1]) mail[i].set(`${NAMES[i]}\nhỏi`, COL[i], '#ffffff'); await Promise.all([0, 1].map(i => take(i, Object.values(pageAt(i)))));
      await walk(stop, 1150); k.note('Cả hai phiếu đều tới nơi. Máy chủ làm xong hết.'); await arrive(2, 650);
      for (const i of [0, 1]) mail[i].set(reply(i), C.white, C.navy); k.note('Trả lời quay về, kèm tên trang được phép đọc.'); await walk(-2.05, 1300); const got = ['Chưa', 'Chưa'];
      for (const i of [0, 1]) {
        const y = ok(i); inHand[i] = false; k.note(y ? `Thư ghi “${NAMES[i]}” được đọc: đưa cho trang.` : mode === 'none' ? `Thư không ghi cho ai: ${NAMES[i]} không được đọc.` : 'Thư ghi “Tủ Nhỏ”, người nhờ là Trang lạ: giữ lại.', y ? (i ? 'bad' : 'good') : i ? 'good' : 'bad');
        if (y) await k.hop(mail[i], pageAt(i), .5, 620); else { await k.move(mail[i], { x: -.6, y: 1.2, z: 1.55 }, 420); await k.move(mail[i], { y: .6, s: .3 }, 260, k.ease.in); }
        mail[i].visible = false; face(i, y ? 'Tủ 12:\n3 món đồ' : 'Lỗi CORS\nbị giữ thư', !y); got[i] = y ? 'Được' : 'Không'; stats(...got); await k.wait(650);
      }
      k.note({ none: 'Trang của mình cũng bị chặn, dù máy chủ đã trả lời đủ.', list: 'Trang quen đọc được. Trang lạ thì không, nhưng phiếu của nó vẫn đã tới.', any: 'Mở cho mọi trang: Trang lạ đọc được đồ của An, miễn cookie có đi theo.' }[mode], mode === 'list' ? 'good' : 'bad');
    });
    const flight = () => k.run(async () => {
      reset('Phiếu\n“Xóa tủ 12”'); k.note('Phiếu xóa là phiếu khác thường. Trình duyệt để phiếu ở nhà, đi hỏi trước.');
      for (const i of [0, 1]) mail[i].set(`${NAMES[i]}\nxin xóa?`, C.paper, C.navy); await Promise.all([0, 1].map(i => take(i, Object.values(pageAt(i))))); await k.wait(300);
      await walk(stop, 1000); k.note('Quầy xem bảng trang quen rồi gật hoặc lắc cho từng trang.'); k.puff([2.2, 1.6, .6], { color: C.sky, n: 6 }); await k.wait(350); for (const i of [0, 1]) mail[i].set(`${NAMES[i]}:\n${ok(i) ? 'được' : 'không'}`, ok(i) ? C.yellow : C.gray, C.navy); await walk(-2.05, 1050);
      const go = [0, 1].filter(ok); for (const i of [0, 1]) { inHand[i] = false; if (!ok(i)) { mail[i].visible = false; face(i, 'Phiếu chưa\nđược đi', true); } }
      if (!go.length) { k.note('Quầy không gật: cả hai phiếu xóa đều chưa rời trình duyệt.', 'bad'); return; }
      k.note(go.length > 1 ? 'Quầy gật với mọi trang: phiếu xóa của Trang lạ cũng đi!' : 'Tủ Nhỏ được gật nên phiếu thật mới đi. Trang lạ thì không.', go.length > 1 ? 'bad' : 'good');
      for (const i of go) { mail[i].set(`${NAMES[i]}\nXóa tủ 12`, COL[i], '#ffffff'); take(i, Object.values(pageAt(i))); } await k.wait(480); go.forEach(i => face(i, 'Đã gửi')); await walk(stop, 1050); go.forEach(i => { inHand[i] = false; mail[i].visible = false; }); await arrive(go.length, 300);
      k.note(go.length > 1 ? 'Giờ chỉ còn quầy tự kiểm quyền là chặn được Trang lạ.' : 'Phiếu khác thường: chưa gật thì không tới máy chủ.', go.length > 1 ? 'bad' : 'good');
    });
    const direct = () => k.run(async () => {
      reset(); k.note('Máy của người khác gọi thẳng, không qua trình duyệt nào.'); ol.cls('yel'); for (let i = 0; i < 3; i++) { k.send(wire, { color: C.orange, speed: 3.2, size: .12 }); await k.wait(170); } await k.wait(650); await arrive(1, 400);
      k.note('Máy chủ trả lời, và không có ai ở giữa để giữ lại.'); for (let i = 0; i < 3; i++) { k.send(wire, { color: C.white, speed: 3.2, size: .12, rev: true }); await k.wait(170); } await k.wait(800); k.puff([.65, 1.4, -1.2], { color: C.orange, n: 12 }); ol.cls('');
      k.note('Danh sách trang quen vô dụng ở đây. Muốn chặn, quầy phải đòi thẻ.', 'bad');
    });
    const setMode = m => { mode = m; list.set({ none: 'Trang quen\n(chưa ghi ai)', list: 'Trang quen\nTủ Nhỏ', any: 'Trang quen\nai cũng được' }[m], m === 'any' ? C.red : m === 'list' ? C.paper : '#ddd8c8', m === 'any' ? '#ffffff' : C.navy); k.run(async () => reset()); };
    k.tap(pages[0].scr, ask); setMode('none');

    return {
      fit: { center: [0, 1.2, .1], box: [8.4, 2.7, 4.1], az: .06, pol: 1.08, tall: { box: [8.1, 2.7, 3.9], az: .02, pol: 1.05 } },
      stats: [['hit', 'Phiếu tới máy chủ'], ['a', 'Tủ Nhỏ đọc'], ['b', 'Trang lạ đọc']],
      controls: [
        { type: 'seg', id: 'mode', options: [['none', 'Chưa ghi ai'], ['list', 'Ghi trang quen'], ['any', 'Mở hết']], value: 'none' },
        { type: 'btn', id: 'ask', label: 'Hai trang cùng hỏi', main: true },
        { type: 'btn', id: 'pre', label: 'Phiếu xóa' },
        { type: 'btn', id: 'dir', label: 'Máy khác gọi' },
      ],
      hello: 'An đang mở hai trang. Bấm “Hai trang cùng hỏi” xem trang nào đọc được.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note({ none: 'Quầy chưa ghi tên trang nào.', list: 'Quầy ghi đúng một trang quen. Hỏi lại xem.', any: 'Lỗi hay gặp: bị chặn nên mở hết cho xong. Hỏi lại xem.' }[v]); } if (id === 'ask') ask(); if (id === 'pre') flight(); if (id === 'dir') direct(); },
      tick(dt, t) { clerk.children[0].position.y = Math.abs(Math.sin(t * 2)) * .025; },
    };
  },
};
