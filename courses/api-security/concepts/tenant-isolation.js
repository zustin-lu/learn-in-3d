export default {
  real: 'Kho chung ba công ty',
  map: [['Màu công ty dán trên hộp', 'Cột tenant_id trên mọi bảng'], ['Vách tự khóa theo thẻ', 'Row-level security trong database'], ['Thẻ công ty gắn trên xe lấy hàng', 'Tenant lấy từ phiên đăng nhập'], ['Mỗi bên một phòng, hay một nhà', 'Schema riêng, hay database riêng']],
  plain: 'Ba nhà gửi đồ chung một kho. Chú lấy đồ quên nhìn màu, thế là hộp nhà này sang tay nhà kia. Giờ kho có vách, thẻ màu nào chỉ mở được vách màu đó. Chú có quên cũng không lấy nhầm được.',
  kid: ['Sao không dặn chú nhớ nhìn màu cho kỹ ạ?',
    ['Vì ai rồi cũng có lúc quên. Vách thì không quên, sai thẻ là không mở.', '“Vậy chú quên cũng không sao!”'],
    ['Vì row-level security lọc theo tenant ngay ở database, không nhờ vào query.', '“Râu gì ạ?” Đúng, nhưng Na chưa hiểu. Chỉ cần nói: vách tự khóa, thẻ nào mở vách đó.'],
    ['Vì chú này đãng trí quá. Đổi sang chú khác chăm hơn là hết nhầm ngay.', '“Chú mới mà cũng quên thì sao ạ?” Người nào cũng quên được. Phải để cái kho tự chặn.']],
  gaps: [
    ['Một chú lấy đồ cho cả ba nhà thì đeo thẻ nào ạ?', 'Mỗi chuyến đeo một thẻ, đúng nhà đang nhờ. Xong chuyến phải trả thẻ. Quên trả thì chuyến sau mở nhầm vách.', 'Chọn “Có vách”, bấm “Lấy đồ cho Sen”.'],
    ['Sao không xây cho mỗi nhà một kho riêng?', 'Được, và chắc hơn. Nhưng ba kho thì tốn tiền trông ba nơi, đổi cái kệ cũng phải đi ba chỗ.', 'Chọn “Nhà riêng” rồi nhìn hai ô số phía trên.'],
    ['Có vách rồi thì hết nhầm chưa ạ?', 'Chưa. Tờ chép sẵn để ngoài bàn thì không có vách nào che. Phải ghi tên nhà lên từng tờ.', 'Bấm “Báo cáo để sẵn”.'],
  ],
  when: ['Một phần mềm bán cho nhiều công ty, dữ liệu nằm chung', 'Khách lớn hỏi: bên khác bị lỗi thì đồ của tôi có lộ không?', 'Dữ liệu có nhiều lối đọc: API, báo cáo, việc chạy nền, trang quản trị'],
  cost: ['Chung bảng có vách: rẻ nhất, nhưng một bên chạy nặng là bên khác chậm theo', 'Schema riêng: đổi cấu trúc phải chạy cho từng công ty, vài nghìn bên là đuối', 'Database riêng: tách hẳn, nhưng tiền máy và công trông tăng theo số khách'],
  numbers: [['Quên đặt tenant thì phải ra', '0 dòng, hoặc báo lỗi'], ['Cột thường đứng đầu index', 'tenant_id'], ['Đổi bảng khi 100 khách có schema riêng', '100 lần']],
  say: 'Chung bảng thì chỉ một câu truy vấn quên điều kiện là lộ chéo. Tôi gắn tenant_id vào mọi bảng và bật row-level security, tenant lấy từ phiên và đặt trong từng transaction. Key cache, file, báo cáo cũng kèm tenant. Khách cần tách hẳn thì cho database riêng, chấp nhận tốn công vận hành.',
  deep: [
    ['Bật row-level security rồi mà app vẫn đọc được dòng của công ty khác, vì sao?', 'Thường vì app kết nối bằng vai chủ bảng hoặc superuser, hai vai này đi vòng qua luật. Cho app một vai riêng, không có BYPASSRLS. FORCE ROW LEVEL SECURITY buộc được chủ bảng, không buộc được superuser. View cũng dễ lọt vì mặc định dùng quyền của chủ view (đổi bằng security_invoker). Rồi viết test: đăng nhập công ty A, thử đọc và ghi dòng của B.'],
    ['Dùng connection pool thì đặt tenant ở đâu?', 'Đặt bằng SET LOCAL trong transaction, xong transaction là tự mất. Dùng SET thường thì giá trị dính lại trên kết nối, yêu cầu kế tiếp mượn trúng sẽ mang thẻ của công ty trước. Luật cũng phải viết sao cho quên đặt tenant thì ra 0 dòng hoặc báo lỗi, Postgres không tự lo việc đó.'],
    ['Khi nào tách hẳn database cho một công ty?', 'Khi hợp đồng đòi khóa mã hóa, vùng dữ liệu hay khôi phục riêng, hoặc họ chạy nặng tới mức làm chậm bên khác. Hay gặp nhất là trộn: đa số ở chung có vách, vài khách lớn ở riêng. Muốn vậy thì nên có sớm một bảng tra công ty nào nằm ở database nào.'],
  ],
  quiz: [
    { q: 'Công ty B mở báo cáo tháng lại thấy số của công ty A. Row-level security đã bật đúng. Nghi chỗ nào trước?', a: ['Index thiếu tenant_id đứng đầu', 'Key cache chỉ có tên báo cáo', 'Phiên đăng nhập của B đã cũ'], ok: 1, why: 'Vách chỉ canh trong database. Bản chép trong cache mang key chung thì ai hỏi cũng nhận cùng một bản. Thiếu index chỉ làm chậm, còn phiên cũ thì B bị mời đăng nhập lại.' },
    { q: 'API lọc dữ liệu theo mã công ty mà app gửi lên trong phiếu. Sửa thế nào?', a: ['Lấy mã công ty từ phiên đăng nhập', 'Đổi mã công ty sang UUID khó đoán', 'Kiểm mã công ty có đúng định dạng'], ok: 0, why: 'Ô trong phiếu thì khách đổi được. Mã khó đoán vẫn lộ qua link hay ảnh chụp, đúng định dạng cũng chưa chắc là của họ. Ai thuộc nhiều công ty thì cho chọn, rồi kiểm lại họ có ở đó không.' },
    { q: 'Có 3.000 công ty nhỏ và một ngân hàng đòi khôi phục riêng dữ liệu của họ trong 1 giờ. Chọn gì?', a: ['Cấp cho mỗi công ty một database', 'Để tất cả chung bảng và bật RLS', 'Đa số ở chung, ngân hàng ở riêng'], ok: 2, why: 'Khôi phục một khách trong bảng chung là phải nhặt từng dòng từ bản sao lưu, khó kịp 1 giờ. Còn 3.000 database thì sao lưu, nâng cấp, đổi bảng đều nhân 3.000, thường là quá tay với khách nhỏ.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, W = 2.2, Z = -1.35, NAME = ['Sen', 'Thông', 'Biển'], COL = [C.pink, C.mint, C.blue], N = 24;
    const GAP = { mix: 2.21, rls: 2.28, room: 2.28, house: 2.74 }, RUN = { mix: [1, 1], rls: [1, 1], room: [1, 3], house: [3, 3] };
    k.platform(8.6, 5.3, '#e6d5b4', Y);
    // Ba gian kho giống nhau. Vách kính, tường, mái chỉ hiện theo mức đang chọn
    const bays = NAME.map((n, b) => {
      const g = k.group(k.build([[G.box(W, .1, 2, .03), '#f3e7cd', 0, .05, 0], [G.box(W, 1.62, .08, .02), '#efe6d2', 0, .86, -.96], ...[.2, .9].map(y => [G.box(2.05, .07, .58, .02), C.wood, 0, y, -.52]), ...[-1.02, 1.02].map(x => [G.box(.07, 1.5, .58, .02), C.woodDark, x, .8, -.52])], 'c10-gian'));
      const bar = [G.box(W, .14, .16, .03), COL[b], 0, 1.58, .94], glass = k.build([bar, ...[-1.09, 1.09].flatMap(x => [[G.box(.05, 1.4, 1.95, .02), '#ffffff', x, .8, 0, { f: 'glass' }], [G.box(.08, .08, 1.98, .02), COL[b], x, 1.52, 0]])]);
      const wall = k.build([bar, ...[-1.07, 1.07].map(x => [G.box(.1, 1.5, 1.95, .02), C.paper, x, .82, 0])]);
      const roof = k.build([[G.roof(W + .3, .72, 1.25), COL[b], 0, 2.02, -.5], [G.box(W + .24, .12, 2.3, .03), C.steel, 0, .02, 0]]);
      // Cửa cuốn: gốc ở mép trên nên thu theo chiều dọc là cuốn lên
      const bars = [[G.box(2, .07, .06, .02), COL[b], 0, -.42, 0], [G.box(2, .07, .06, .02), COL[b], 0, -1.3, 0], [G.box(.46, .4, .12, .05), COL[b], 0, -.86, .03], [G.cyl(.075, .075, .04, 14), C.dark, 0, -.8, .1, { rx: Math.PI / 2 }], [G.box(.05, .15, .04, .01), C.dark, 0, -.9, .1]];
      for (let i = 0; i < 6; i++) bars.push([G.box(.055, 1.36, .05, .02), COL[b], -.95 + i * .38, -.7, 0]);
      const gate = k.build(bars), name = k.sign(n, 1.05, .36, { bg: COL[b], fg: C.navy });
      gate.position.set(0, 1.5, .94); name.position.set(0, 1.62, 1.05); g.add(glass, wall, roof, gate, name);
      g.position.set((b - 1) * GAP.mix, Y, Z); return Object.assign(g, { glass, wall, roof, gate, tag: name });
    });
    // 24 hộp, mỗi công ty 8 hộp. Kho chung thì xếp lẫn (nhân 7 cộng 3), có vách thì hộp nào về gian nấy
    const box = k.many([[G.box(.42, .44, .42, .04), '#ffffff', 0, .22, 0], [G.box(.1, .445, .43, .01), '#d6d6d6', 0, .22, 0]], N), own = i => i / 8 | 0;
    for (let i = 0; i < N; i++) box.color(i, COL[own(i)]);
    const slot = i => mode === 'mix' ? (i * 7 + 3) % N : i;
    const home = i => { const s = slot(i), b = s / 8 | 0; return [(b - 1) * GAP[mode] + (s % 4 - 1.5) * .485, Y + (s % 8 > 3 ? .94 : .24), Z - .5]; };
    const hopBox = (i, to, ms = 420, h = .5) => { const [x, y, z] = box.at[i]; return k.tween(ms, t => box.set(i, x + (to[0] - x) * t, y + (to[1] - y) * t + Math.sin(t * Math.PI) * h, z + (to[2] - z) * t)); };
    // Người lấy hàng và xe đẩy, thẻ công ty gắn trên xe
    const cart = k.build([[G.box(1.15, .09, .8, .04), C.steel, 0, .3, 0], [G.box(.06, .62, .7, .02), C.dark, .57, .6, 0], ...[-.42, .42].flatMap(x => [-.3, .3].map(z => [G.cyl(.12, .12, .08, 14), C.dark, x, .13, z, { rx: Math.PI / 2 }]))]);
    const man = k.person(C.orange, { hat: 'hard' }), card = k.sign('Thẻ Sen', .92, .32, { bg: C.pink, fg: C.navy }), car = k.group(cart, man, card);
    man.position.set(.92, 0, 0); man.rotation.y = -.55; card.position.set(-.05, .3, .43);
    const load = [], seat = j => [car.position.x - .3 + (j % 2) * .5, Y + .35 + (j / 2 | 0) * .45, car.position.z];
    const drive = (x, z, ms) => { const a = car.position.x, b = car.position.z; return k.tween(ms, t => { car.position.set(a + (x - a) * t, Y, b + (z - b) * t); load.forEach((i, j) => box.set(i, ...seat(j))); }); };
    // Ba công ty đứng chờ, chiếu nhận đồ của Sen, bàn để sẵn
    const P = [[-3.85, 1.75, .5], [1.2, 1.9, -.3], [3.85, 1.75, -.5]], who = P.map(([x, z, ry], b) => { const p = k.person(COL[b], { hair: ['#4b2f2a', '#2b2233', '#6b4a33'][b] }); p.position.set(x, Y, z); p.rotation.y = ry; return p; });
    const mat = k.build([[G.box(2.2, .05, .95, .02), C.pink, 0, .03, 0], [G.box(2, .055, .75, .02), '#f6e3e0', 0, .035, 0]]); mat.position.set(-2.4, Y, 1.75);
    const desk = k.build([[G.box(1.6, .1, .85, .04), C.wood, 0, .72, 0], ...[-.67, .67].flatMap(x => [-.3, .3].map(z => [G.box(.09, .7, .09, .02), C.woodDark, x, .35, z]))]); desk.position.set(2.5, Y, 1.75);
    const sheet = [0, 1].map(b => { const s = k.sign('Báo cáo\ntháng 5', 1.25, .8, { bg: COL[b], fg: C.navy }); s.visible = false; return s; });
    const onDesk = b => ({ x: 2.15 + b * 1.25, y: Y + 1.2, z: 1.8 }), inBay = b => [bays[b].position.x, 1.3, Z + 1.2];
    const cry = [1, 2].map(b => k.label(who[b], 'Ủa, hộp của tôi!', { y: 1.55, tone: 'hot' }).show(false));

    let mode = 'mix';
    const TEXT = { mix: 'hộp ba công ty nằm lẫn, đúng sai trông vào trí nhớ người lấy.', rls: 'vẫn chung một kho, nhưng vách tự đọc thẻ trên xe rồi mới mở.', room: 'chung một tòa nhà, mỗi công ty một phòng và một bộ kệ riêng.', house: 'mỗi công ty một kho. Chắc nhất và cũng tốn nhất.' };
    // Màn hẹp: bỏ bớt nhãn người cho thoáng, bấm vào vẫn giải thích
    const wide = innerWidth > 600, kl = k.explain(bays[1], 'Kho chung', () => TEXT[mode], { y: 2.25 });
    k.explain(car, 'Người lấy hàng', () => mode === 'mix' ? 'xe có thẻ Sen, nhưng kho không ai xem thẻ đó.' : 'thẻ do quầy gắn sau khi Sen đăng nhập, Sen không tự ghi được.', { y: 1.3, x: .95 }).show(wide);
    k.explain(who[0], 'Công ty Sen', 'chỉ được nhận hộp hồng. Nhận hộp màu khác là lộ đồ của bên kia.', { y: 1.4 }).show(wide);
    k.explain(desk, wide ? 'Bàn để sẵn (cache)' : 'Bàn để sẵn', 'bản chép để lấy cho nhanh. Vách trong kho không che tới đây.', { y: -.34, z: .3, x: wide ? 0 : .15 });
    const leak = (n, tone) => k.stat('leak', n, tone);
    const reset = () => {
      load.length = 0; car.position.set(-.75, Y, 1.6); cry.forEach(l => l.show(false)); leak('0', '');
      bays.forEach((g, b) => { g.gate.scale.y = 1; g.gate.position.x = 0; g.position.x = (b - 1) * GAP[mode]; }); who.forEach((p, b) => p.position.set(P[b][0], Y, P[b][1]));
      sheet.forEach(s => { s.visible = false; s.set('Báo cáo\ntháng 5'); }); for (let i = 0; i < N; i++) box.set(i, ...home(i));
    };
    const pick = async i => { load.push(i); const to = seat(load.length - 1); await hopBox(i, to); };
    const fetch = () => k.run(async () => {
      reset(); k.note('Sen nhờ lấy đồ. Người lấy hàng quên nhìn màu, gặp gì lấy nấy.');
      for (const b of [2, 1, 0]) {
        await drive(bays[b].position.x - .1, .3, b === 2 ? 900 : 620);
        if (mode === 'mix') { if (b) await pick(b === 2 ? 19 : 11); else { await pick(3); await pick(0); } continue; }
        if (b) { k.note(`Vẫn quên. Nhưng xe đeo thẻ Sen, cửa ${NAME[b]} không mở.`); await k.shake(bays[b].gate, 460, .07); continue; }
        k.note('Đúng thẻ: cửa Sen tự cuốn lên.', 'good'); await k.tween(420, t => { bays[0].gate.scale.y = 1 - t * .93; });
        for (let i = 0; i < 4; i++) pick(i); await k.wait(520); k.tween(420, t => { bays[0].gate.scale.y = .07 + t * .93; });
      }
      await drive(-2.2, .72, 620); const mine = load.splice(0);
      await Promise.all(mine.map((i, j) => hopBox(i, [-3.15 + j * .5, Y + .06, 1.75], 460 + j * 60)));
      if (mode !== 'mix') { k.puff([-2.4, .9, 1.75], { color: C.pink, n: 12 }); k.note({ rls: 'Quên lọc mà vẫn đúng đồ. Một kho, đổi kệ một lần.', room: 'Đúng đồ. Đổi lại, đổi kệ phải làm từng phòng: 3 lần.', house: 'Tách hẳn. Đổi lại phải nuôi 3 kho, đổi kệ 3 lần.' }[mode], 'good'); return; }
      leak('2 hộp', 'bad'); cry.forEach(l => l.show(true)); k.puff([-2.4, .9, 1.75], { color: C.red, n: 14 }); k.note('Quên một lần: Sen cầm luôn hộp của Thông và Biển.', 'bad');
      await Promise.all([1, 2].map(b => k.shake(who[b], 700, .07)));
    });
    const give = async (s, to, ms) => { s.visible = true; await k.hop(s, to, .7, ms); };
    const report = () => k.run(async () => {
      reset(); const [a, b] = sheet, T = { x: P[1][0] - .25, y: Y + .42, z: P[1][1] + .5 };
      k.note('Sen hỏi báo cáo tháng 5. Kho làm xong, chép sẵn một tờ để trên bàn.'); a.position.set(...inBay(0)); await give(a, onDesk(0), 1100); await k.wait(900);
      k.note('Thông cũng hỏi “báo cáo tháng 5”. Có sẵn trên bàn, đưa luôn.'); await k.wait(700); await give(a, T, 700);
      leak('1 tờ', 'bad'); k.puff([T.x, T.y, T.z], { color: C.red, n: 10 }); k.shake(who[1], 700, .06); k.note(mode === 'mix' ? 'Thông đang cầm số liệu của Sen!' : 'Thông cầm số liệu của Sen! Vách kho không che cái bàn này.', 'bad'); await k.wait(1700);
      k.note('Sửa: tờ nào để sẵn cũng ghi tên công ty.'); a.set('Sen\ntháng 5'); await give(a, onDesk(0), 520); b.set('Thông\ntháng 5'); b.position.set(...inBay(1)); await give(b, onDesk(1), 800); await k.wait(250); await give(b, T, 520);
      leak('0', 'good'); k.puff([T.x, T.y, T.z], { color: C.mint, n: 10 }); k.note('Hỏi “Thông, tháng 5” thì chỉ ra tờ của Thông.', 'good');
    });
    const setMode = m => {
      const from = bays.map(b => b.position.x); mode = m; const cut = m !== 'mix';
      bays.forEach(g => { g.gate.visible = g.tag.visible = cut; g.glass.visible = m === 'rls'; g.wall.visible = m === 'room' || m === 'house'; g.roof.visible = m === 'house'; });
      kl.text({ mix: 'Kho chung', rls: 'Kho chung, có vách', room: 'Ba phòng riêng', house: 'Ba nhà riêng' }[m]); k.stat('own', RUN[m][0] + ' kho', RUN[m][0] > 1 ? 'warn' : ''); k.stat('mig', RUN[m][1] + ' lần', RUN[m][1] > 1 ? 'warn' : '');
      return k.run(async () => { const at = box.at.map(p => [...p]); reset(); const to = bays.map(b => b.position.x), fin = box.at.map(p => [...p]); if (!at[0][3]) return; await k.tween(800, t => { bays.forEach((g, b) => { g.position.x = from[b] + (to[b] - from[b]) * t; }); for (let i = 0; i < N; i++) { const a = at[i], f = fin[i]; box.set(i, a[0] + (f[0] - a[0]) * t, a[1] + (f[1] - a[1]) * t + Math.sin(t * Math.PI) * .25, a[2] + (f[2] - a[2]) * t); } }); });
    };
    k.tap(cart, fetch); setMode('mix');

    return {
      fit: { center: [0, 1.05, .1], box: [8.6, 2.6, 4.8], az: .1, pol: 1.02, tall: { box: [8.3, 2.6, 4.4], az: .03, pol: 1 } },
      stats: [['leak', 'Giao lẫn'], ['own', 'Kho phải nuôi'], ['mig', 'Mỗi lần đổi kệ']],
      controls: [
        { type: 'seg', id: 'mode', options: [['mix', 'Kho chung'], ['rls', 'Có vách'], ['room', 'Phòng riêng'], ['house', 'Nhà riêng']], value: 'mix' },
        { type: 'btn', id: 'go', label: 'Lấy đồ cho Sen', main: true },
        { type: 'btn', id: 'rep', label: 'Báo cáo để sẵn' },
      ],
      hello: 'Ba công ty gửi chung một kho. Bấm “Lấy đồ cho Sen” xem giao ra gì.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note({ mix: 'Hộp để lẫn. Đúng hay sai trông vào trí nhớ người lấy.', rls: 'Hộp về đúng vách. Lấy lại xem quên thì sao.', room: 'Mỗi công ty một phòng, chung một tòa nhà.', house: 'Mỗi công ty một kho riêng.' }[v]); } if (id === 'go') fetch(); if (id === 'rep') report(); },
      tick(dt, t) { for (let b = 0; b < 3; b++) who[b].children[0].position.y = Math.abs(Math.sin(t * 2 + b)) * .025; },
    };
  },
};
