export default {
  real: 'Vé vào khu tủ',
  map: [['Vé vào cổng, sống vài phút', 'Access token'], ['Phiếu đổi vé cất trong túi kín', 'Refresh token (cookie HttpOnly, Keychain)'], ['Đổi vé xong nhận luôn phiếu mới', 'Refresh token rotation'], ['Phiếu cũ quay lại, khóa cả chùm', 'Reuse detection, thu hồi token family']],
  plain: 'Vé vào khu vui chơi chỉ dùng được mấy phút. Hết thì bé đưa phiếu đổi, nhận vé mới kèm phiếu mới. Phiếu cũ mà có người đưa lần nữa là có kẻ nhặt được, cô khóa hết.',
  kid: ['Sao cô không phát cho con cái vé dùng cả tháng cho tiện ạ?',
    ['Vì vé rơi thì ai nhặt cũng vào được. Vé mấy phút thì nhặt xong là sắp hết.', '“À, nhặt được cũng chẳng chơi được bao lâu!”'],
    ['Vì access token khó thu hồi nên cho sống ngắn, rồi xin lại bằng refresh token.', '“Phờ-rét gì ạ?” Đúng, nhưng toàn tên gọi. Chỉ cần nói tới tờ vé và tờ phiếu đổi.'],
    ['Vì vé sống ngắn thì không ai trộm được nữa, nên con khỏi cần giữ cẩn thận.', '“Vậy con vứt đâu cũng được ạ?” Vé ngắn vẫn trộm được. Chỉ là trộm xong không dùng được lâu.']],
  gaps: [
    ['Kẻ gian lấy được cả phiếu đổi thì sao ạ?', 'Mỗi phiếu chỉ đổi một lần. Phiếu đã dùng mà có người đưa lại thì quầy khóa cả chùm, ai cũng phải vào lại từ đầu.', 'Chọn “Vé ngắn, phiếu đổi”, bấm “Lộ phiếu đổi” hai lần, mỗi lần một người đổi trước.'],
    ['Sao không bắt kẻ gian thôi mà khóa luôn cả con?', 'Quầy chỉ thấy một phiếu được đưa hai lần, không biết ai thật ai giả. Khóa hết rồi, ai nhớ mật khẩu thì vào lại.'],
    ['Đang đổi mà rớt mạng thì con bị khóa oan ạ?', 'Quầy châm chước vài giây cho phiếu vừa đổi, phát lại phiếu khác. Quá mấy giây đó mới coi là có trộm.', 'Chọn “Vé ngắn, phiếu đổi”, bấm “Mạng rớt”.'],
  ],
  when: ['App điện thoại hay trang web cần giữ đăng nhập nhiều ngày', 'Vé tự kiểm được (JWT) nên khó thu hồi giữa chừng', 'Client công khai dùng OAuth: RFC 9700 đòi xoay vòng, hoặc gắn token với bên gửi'],
  cost: ['Phải lưu từng phiếu đổi (dạng băm) và biết nó thuộc chùm nào', 'Hai tab cùng đổi hoặc rớt mạng lúc đổi thì dễ khóa oan', 'Khóa chùm rồi, vé ngắn đã phát vẫn chạy tới lúc hết hạn'],
  numbers: [['Vé ngắn (access token), hay gặp', '5 tới 15 phút'], ['Phiếu đổi (refresh token), hay gặp', '7 tới 30 ngày'], ['Châm chước khi đổi trùng, ở Okta', '0 tới 60 giây']],
  say: 'Access token tự kiểm thì nhanh nhưng khó thu hồi, nên tôi cho sống 5 tới 15 phút. Refresh token nằm trong cookie HttpOnly, máy chủ chỉ lưu bản băm, mỗi lần đổi phát cái mới. Token cũ quay lại thì thu hồi cả chùm. Đổi lại phải lo hai tab cùng đổi và mất mạng đúng lúc đổi.',
  deep: [
    ['Làm sao biết refresh token đã bị đánh cắp?', 'Mỗi token dùng một lần và thuộc một chùm sinh ra từ một lần đăng nhập. Token đã dùng mà xuất hiện lại thì phải coi như có hai bên giữ nó, không biết bên nào thật nên thu hồi cả chùm. Nếu kẻ gian đổi trước mà chủ không mở app nữa thì chuông không kêu, vì vậy chùm vẫn cần hạn tuyệt đối.'],
    ['Hai tab cùng đổi, hoặc mất mạng đúng lúc đổi thì sao?', 'Phía client chỉ để một nơi đổi, ví dụ khóa bằng Web Locks, tab khác chờ rồi dùng chung kết quả. Phía máy chủ đánh dấu đã dùng bằng một lệnh nguyên tử, và châm chước vài giây: token vừa đổi quay lại thì cấp cái mới cùng chùm. Khoảng này càng dài thì kẻ gian càng dễ lọt.'],
    ['Trên trình duyệt thì cất refresh token ở đâu?', 'Cookie HttpOnly, Secure, SameSite, chỉ gửi tới đường đổi vé, hoặc giữ hẳn ở BFF. Đừng để trong localStorage: một lỗi XSS là bị chép mang đi. HttpOnly không làm XSS vô hại, nó vẫn mượn được phiên đang mở, nhưng không cầm token về nhà dùng dần được.'],
  ],
  quiz: [
    { q: 'Token R1 đã đổi lấy R2 từ hôm qua. Hôm nay lại có máy gửi R1 lên. Nên làm gì?', a: ['Từ chối R1, để R2 dùng tiếp', 'Thu hồi cả chùm, bắt vào lại', 'Phát R3 cho máy vừa gửi R1'], ok: 1, why: 'R1 đã đổi từ hôm qua, quá xa khoảng châm chước, nên phải coi như đã lộ. Chỉ từ chối R1 thì kẻ gian có thể chính là bên đang cầm R2. Phát R3 là trao thêm vé cho người lạ.' },
    { q: 'Khách mở ba tab, cả ba cùng hết vé, rồi hay bị đăng xuất oan. Sửa chỗ nào trước?', a: ['Tăng hạn vé lên một ngày', 'Tắt phần phát hiện dùng lại', 'Chỉ để một tab đi đổi vé'], ok: 2, why: 'Ba tab gửi cùng một token nên bị coi là dùng lại. Một tab đổi, các tab kia chờ kết quả. Tăng hạn chỉ làm lỗi hiếm hơn mà vé lộ sống lâu hơn. Tắt phát hiện là tháo chuông báo trộm.' },
    { q: 'Khách đăng xuất, refresh token đã bị xóa. Còn cái JWT 10 phút đang cầm thì sao?', a: ['Vẫn dùng được tới lúc hết hạn', 'Bị chặn ngay ở mọi dịch vụ', 'Chữ ký hỏng nên bị từ chối'], ok: 0, why: 'Dịch vụ tự kiểm chữ ký và hạn, không hỏi lại ai. Xóa refresh token không làm chữ ký hỏng và cũng không báo cho dịch vụ nào. Việc nhạy cảm thì phải tra thêm danh sách thu hồi hoặc trạng thái phiên.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, AZ = .16, GX = 3.1, BX = -2.95;
    k.platform(9.9, 5.3, '#ece2cb', Y);
    // Khu tủ phía sau cổng: 4 x 3 ngăn, bản lề ở mép trái
    const hall = k.build([[G.box(3.6, 2.12, .7, .06), C.steel, 0, 1.06, 0], [G.box(3.76, .14, .86, .04), C.navy, 0, 2.18, 0]]); hall.position.set(GX, Y, -2);
    const doors = k.many([[G.box(.78, .58, .06, .03), '#ffffff', .39, 0, 0], [G.box(.05, .16, .05, .02), C.dark, .68, 0, .05]], 12), D = i => [GX - 1.7 + (i % 4) * .86, Y + 1.72 - (i / 4 | 0) * .66, -1.62];
    const door = (i, a) => doors.set(i, ...D(i), 1, -a);
    for (let i = 0; i < 12; i++) doors.color(i, [C.white, C.sky, C.white, C.mint][(i + (i / 4 | 0)) % 4]);
    const clock = k.sign('Ngày 1', 1.7, .56, { bg: C.navy, fg: C.white }); clock.position.set(GX, Y + 2.56, -1.7); clock.rotation.y = AZ;
    // Cổng có thanh chắn sọc
    const gate = k.build([[G.box(.3, 1.15, .4, .06), C.navy, -1, .58, 0], [G.box(.3, 1.15, .4, .06), C.navy, 1, .58, 0], [G.box(.18, .1, .03, .01), C.yellow, -1, .9, .21, { f: 'glow' }], [G.box(.18, .1, .03, .01), C.yellow, 1, .9, .21, { f: 'glow' }]]); gate.position.set(GX, Y, .35);
    const arm = k.build(Array.from({ length: 6 }, (_, i) => [G.box(.31, .13, .1, .02), i % 2 ? C.white : C.orange, .3 + i * .31, 0, 0])); arm.position.set(GX - 1, Y + .82, .35);
    // Đồng hồ cát: tâm ở eo để lật được
    const ped = k.build([[G.cyl(.8, .9, .5, 36), C.white, 0, .25, 0], [G.cyl(.84, .84, .06, 36), C.wood, 0, .52, 0]]); ped.position.set(.1, Y, -1.2);
    const hg = k.build(() => { const p = [[G.cyl(.72, .72, .12, 36), C.wood, 0, 1.06, 0], [G.cyl(.72, .72, .12, 36), C.wood, 0, -1.06, 0], [G.lathe([[.6, -1], [.6, -.6], [.42, -.3], [.07, 0], [.42, .3], [.6, .6], [.6, 1]], 32), '#ffffff', 0, 0, 0, { f: 'glass' }]]; for (let i = 0; i < 3; i++) p.push([G.cyl(.045, .045, 2.1, 10), C.woodDark, Math.cos(i * 2.09 + .5) * .66, 0, Math.sin(i * 2.09 + .5) * .66]); return p; });
    hg.position.set(.1, Y + 1.68, -1.2);
    const top = k.build([[G.lathe([[0, 0], [.05, .02], [.38, .3], [.54, .6], [.54, .82], [0, .86]], 28), C.yellow]]), bot = k.build([[G.lathe([[.54, 0], [.54, .2], [.3, .46], [0, .72]], 28), C.yellow]]), thread = k.build([[G.cyl(.022, .022, .9, 6), C.yellow, 0, -.45, 0]]);
    hg.add(top, bot, thread); bot.position.y = -1;
    let level = 1; const sand = v => { level = v; top.scale.setScalar(Math.max(Math.cbrt(v), 1e-3)); bot.scale.set(.5 + .5 * Math.sqrt(1 - v), Math.max(1 - v, .02), .5 + .5 * Math.sqrt(1 - v)); thread.visible = v > 0 && v < 1; };
    const pour = (to, ms) => { let a; return k.tween(ms, t => { a ??= level; sand(a + (to - a) * t); }, k.ease.lin); };
    const flip = async () => { await k.move(hg, { rz: Math.PI }, 520); hg.rotation.z = 0; sand(1); };
    // Quầy đổi vé, trên sào treo chùm phiếu
    const booth = k.build(() => { const p = [[G.box(2.7, .85, .75, .06), C.white, 0, .43, .3], [G.box(2.9, .1, .9, .04), C.wood, 0, .9, .3], [G.box(2.3, .4, .03, .02), C.blue, 0, .42, .69]]; for (const x of [-1.3, 1.3]) p.push([G.cyl(.05, .05, 2.6, 10), C.woodDark, x, 1.3, -.4]); p.push([G.cyl(.05, .05, 2.8, 10), C.woodDark, 0, 2.5, -.4, { rz: Math.PI / 2 }]); for (const x of [-.85, 0, .85]) p.push([G.cyl(.015, .015, .16, 6), C.dark, x, 2.41, -.38]); return p; });
    booth.position.set(BX, Y, -1.7);
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.mint }); clerk.position.set(BX, Y + .42, -1.8);
    const tags = [0, 1, 2].map(i => { const s = k.sign('', .78, .74); s.position.set(BX + (i - 1) * .85, Y + 1.97, -2.06); return s; });
    const tag = (i, t, bg, fg) => { tags[i].visible = true; tags[i].set(`số ${i + 1}\n${t}`, bg, fg); };
    const lock = k.build([[G.box(.62, .5, .2, .08), C.red, 0, 0, 0], [G.torus(.19, .05, Math.PI), C.gray, 0, .24, 0, { f: 'metal' }], [G.cyl(.06, .06, .04, 14), C.white, 0, .03, .1, { rx: Math.PI / 2 }]]), lamp = k.mesh(G.sph(.15), C.red, { emissive: C.red, glow: 0 }); lamp.position.set(BX + 1.3, Y + 2.68, -2.1);
    for (const o of [lock, lamp, thread]) o.traverse(m => { m.castShadow = false; }); // bớt lượt vẽ bóng
    // Người
    const an = k.person(C.pink, { hair: '#4b2f2a' }), bag = k.build([[G.box(.3, .26, .14, .05), C.woodDark, 0, .38, .3], [G.box(.31, .1, .15, .03), C.wood, 0, .47, .3]]); an.add(bag);
    const bad = k.person(C.dark, { hat: 'cap', hatColor: C.dark }), mask = k.build([[G.cyl(.218, .218, .1, 20), '#20282a', 0, .88, 0], [G.sph(.034, 8), '#ffffff', -.075, .885, .205], [G.sph(.034, 8), '#ffffff', .075, .885, .205]]); bad.add(mask);
    const loot = k.crate(C.wood, .4);
    // Giấy tờ bám theo người cầm. who: người hoặc một điểm có position
    const card = (w, h, x, y) => { const s = k.sign('', w, h); s.rotation.y = AZ; return { s, x, y, who: null }; };
    const ve = card(.98, .52, .72, .95), p1 = card(.86, .4, -.62, .42), p2 = card(.86, .4, -.66, .72), copy = card(.86, .4, -.62, .42), DESK = { position: new THREE.Vector3(BX + .2, Y + .5, -.9) }, held = [ve, p1, p2, copy];
    const sit = h => { const p = h.who.position; h.s.position.set(p.x + h.x, p.y + h.y, p.z + .32); };
    const hold = (h, who, t, bg, fg) => { h.who = who; h.s.visible = !!who; if (who) { h.s.set(t, bg, fg); sit(h); } };
    const give = async (h, who, ms = 480, stop = 1) => { h.who = null; const a = h.s.position.clone(), b = new THREE.Vector3(who.position.x + h.x, who.position.y + h.y, who.position.z + .32); await k.tween(ms, t => { const q = t * stop; h.s.position.lerpVectors(a, b, q); h.s.position.y += Math.sin(q * Math.PI) * .6; }); if (stop === 1) h.who = who; };
    const walk = (o, x, z, ms = 480, ry = 0) => { let a; return k.tween(ms, t => { if (!a) { a = [o.position.x, o.position.z]; o.rotation.y = Math.atan2(x - a[0], z - a[1]); } o.position.set(a[0] + (x - a[0]) * t, Y + Math.abs(Math.sin(t * ms / 75)) * .07, a[1] + (z - a[1]) * t); if (t === 1) o.rotation.y = ry; }); };

    let mode = 'long', ins = 0, turn = 0, alarm = false;
    const cut = k.label([BX + .1, 1.75, .5], 'Rớt mạng', { tone: 'hot' }).show(false);
    k.explain(an, 'An', () => mode === 'long' ? 'cầm một vé duy nhất, dùng suốt 30 ngày.' : 'cầm vé vài phút, phiếu đổi thì cất trong túi kín.', { y: 1.3 });
    k.explain(bad, 'Kẻ gian', 'nhặt được giấy gì thì dùng giấy đó. Cổng không nhìn mặt.', { y: 1.3 });
    const hl = k.explain(hg, 'Vé sống 30 ngày', () => mode === 'long' ? 'cát chảy 30 ngày mới hết. Vé rơi thì kẻ gian có cả tháng.' : 'vài phút là cạn cát. Hết cát thì vé vô dụng.', { y: 1.35 });
    k.explain(gate, 'Cổng soát vé', 'chỉ xem vé còn hạn không, không gọi về hỏi ai.', { y: 1.35, x: 1 });
    const bl = k.explain(booth, 'Quầy đổi vé', () => mode === 'long' ? 'chưa có. Vé phát một lần rồi thôi.' : 'nhận phiếu đổi, phát vé mới và phiếu mới, ghi lại phiếu nào đã dùng.', { y: 2.9 });
    const stats = () => { k.stat('life', mode === 'long' ? '30 ngày' : '5 phút', mode === 'long' ? 'bad' : 'good'); k.stat('ins', ins + ' lần', ins > 1 ? 'bad' : ''); k.stat('fam', mode === 'long' ? 'chưa có' : alarm ? 'đã khóa' : 'đang dùng', alarm ? 'bad' : ''); };
    const reset = () => {
      const s = mode === 'short'; ins = 0; alarm = false; sand(1); hg.rotation.z = 0; arm.rotation.z = 0; lock.visible = loot.visible = false; cut.show(false);
      an.position.set(-3.3, Y, 1.55); bad.position.set(1.5, Y, 2.1); an.rotation.y = .25; bad.rotation.y = -.5; for (let i = 0; i < 12; i++) door(i, 0);
      clock.set(s ? '10:00' : 'Ngày 1'); hl.text(s ? 'Vé sống 5 phút' : 'Vé sống 30 ngày'); hold(ve, an, s ? 'Vé 5 phút' : 'Vé 30 ngày', C.yellow); hold(p1, s && an, 'Phiếu 1', C.sky); hold(p2); hold(copy); tags.forEach(t => { t.visible = false; }); if (s) tag(0, 'chờ đổi', C.sky); stats();
    };
    const bar = (a, ms = 170) => k.move(arm, { rz: a }, ms, k.ease.out);
    const swing = (i, a, b) => k.tween(200, t => door(i, a + (b - a) * t));
    const steal = async i => { // vào cổng, mở một ngăn, ôm đồ ra
      await walk(bad, GX, 1.15, 430, Math.PI); await bar(1.35); await walk(bad, D(i)[0] + .4, -.95, 380, Math.PI); await swing(i, 0, 1.9);
      loot.visible = true; loot.position.set(D(i)[0] + .4, Y + .9, -1.3); ins++; stats(); await k.hop(loot, { x: bad.position.x, y: Y + 1.12, z: -.95 }, .3, 200); k.move(loot, { x: GX, z: 1.15 }, 380); await walk(bad, GX, 1.15, 380); bar(0); await k.wait(120); loot.visible = false;
    };
    const drop = async () => { ve.who = null; const p = ve.s.position; await k.move(ve.s, { x: p.x + .9, y: Y + .3, z: 1.9 }, 520, k.ease.bounce); await walk(bad, p.x + .75, 1.75, 520, .2); await give(ve, bad, 220); };
    const lose = () => k.run(async () => {
      reset(); k.note('An làm rơi vé mà không hay.'); await drop();
      if (mode === 'long') {
        for (const [n, d] of [1, 12, 29].entries()) { clock.set('Ngày ' + d); k.note(n ? `Ngày ${d}: vé còn hạn, cổng lại mở.` : 'Ngày 1: cổng thấy vé đúng nên mở cho kẻ gian.', 'bad'); pour(1 - d / 30, 700); await steal([1, 6, 3][n]); }
        k.note('Vé còn sống là cổng còn mở. Kẻ gian có cả tháng.', 'bad');
      } else {
        clock.set('10:01'); k.note('Vé còn hạn nên kẻ gian vẫn lọt vào được một lần.', 'bad'); pour(.45, 1700); await steal(1);
        await pour(0, 500); clock.set('10:05'); ve.s.set('Hết hạn', C.gray, C.dark); k.note('Cạn cát. Vé thành tờ giấy vụn, cổng không mở nữa.', 'good'); await walk(bad, GX, .95, 260, Math.PI); await k.shake(bad, 420, .08); await k.wait(350);
        await swap(an, p1, 'An đưa phiếu đổi số 1, nhận vé mới và phiếu số 2.'); await k.wait(300); k.note('Kẻ gian chỉ có vài phút. An thì vẫn dùng bình thường.', 'good');
      }
    });
    const traded = () => { tag(0, 'đã đổi', C.gray, C.dark); tag(1, 'chờ đổi', C.sky); k.puff(tags[1], { n: 6, color: C.sky }); };
    const bring = async (who, h, x = BX) => { await walk(who, x, -.45, 520, Math.PI); await give(h, DESK, 260); h.s.visible = false; };
    // Mang phiếu tới quầy, đổi được thì cầm vé mới và phiếu mới
    const swap = async (who, h, text) => {
      k.note(text); await bring(who, h); traded();
      flip(); hold(ve, DESK, 'Vé 5 phút', C.yellow); give(ve, who, 420); hold(p2, DESK, 'Phiếu 2', C.sky); await give(p2, who, 420); await walk(who, ...(who === an ? [-3.3, 1.55] : [-.7, 1.6]), 420);
    };
    const siren = async who => { k.note('Phiếu 1 đã dùng rồi mà lại có người đưa. Báo động!', 'bad'); alarm = true; stats(); k.shake(who, 500, .07); tag(0, 'bị khóa', C.red, C.white); tag(1, 'bị khóa', C.red, C.white); if (p2.who) p2.s.set('Bị khóa', C.red, C.white); lock.visible = true; lock.position.set(BX + .85, Y + 1.86, -1.95); await k.pop(lock); await k.wait(700); };
    const leak = () => k.run(async () => {
      reset(); hold(ve); sand(0); const first = turn++ % 2; k.note('Vé của An vừa hết hạn. Kẻ gian đã chép được phiếu đổi số 1.');
      hold(copy, an, 'Phiếu 1', C.orange); await give(copy, bad, 700); await k.wait(250);
      if (!first) {
        await swap(an, p1, 'An đổi trước: phiếu 1 hết giá trị, An cầm phiếu 2.'); k.note('Kẻ gian mang bản chép phiếu 1 tới quầy.'); await bring(bad, copy); await siren(bad);
        k.note('Không rõ ai thật, khóa cả chùm. An đăng nhập lại, kẻ gian trắng tay.', 'good');
      } else {
        await swap(bad, copy, 'Lần này kẻ gian đổi trước, lấy được phiếu 2.'); k.note('An cầm phiếu 1 tới đổi, không biết là nó đã bị dùng.'); await bring(an, p1); await siren(an);
        k.note('Phiếu 2 của kẻ gian chết theo, vé nó cầm chỉ còn vài phút. An đăng nhập lại.', 'good');
      }
    });
    const net = () => k.run(async () => {
      reset(); hold(ve); sand(0); k.note('Vé hết hạn, An gửi phiếu 1 đi đổi.'); await give(p1, DESK, 700); p1.s.visible = false; traded();
      k.note('Quầy đổi xong rồi, nhưng phiếu 2 rớt giữa đường.', 'bad'); hold(p2, DESK, 'Phiếu 2', C.sky); await give(p2, an, 520, .5); cut.show(true); k.puff(p2.s, { color: [C.red, C.white], n: 12 }); p2.s.visible = false; await k.wait(900); cut.show(false);
      k.note('An chưa nhận được gì nên gửi lại phiếu 1.'); hold(p1, an, 'Phiếu 1', C.sky); await k.wait(300); await give(p1, DESK, 700); p1.s.visible = false;
      k.note('Phiếu 1 mới đổi 2 giây trước: quầy châm chước, phát phiếu 3.', 'good'); tag(1, 'bỏ', C.gray, C.dark); tag(2, 'chờ đổi', C.sky); k.puff(tags[2], { n: 6, color: C.sky }); flip(); hold(ve, DESK, 'Vé 5 phút', C.yellow); give(ve, an, 700); hold(p2, DESK, 'Phiếu 3', C.sky); await give(p2, an, 700); await k.wait(1100);
      k.note('Chỉ châm chước vài giây. Trễ hơn thì vẫn khóa cả chùm.');
    });
    const setMode = m => { mode = m; const g = m === 'long' ? 'ghost' : null; k.state(booth, g); k.state(clerk, g); lamp.visible = !g; bl.text(g ? 'Chưa có quầy đổi' : 'Quầy đổi vé'); k.run(async () => reset()); };
    const need = fn => mode === 'short' ? fn() : k.note('Vé 30 ngày thì chưa có phiếu đổi. Chọn “Vé ngắn, phiếu đổi” trước.');
    setMode('long');

    return {
      fit: { center: [0, 1.3, -.1], box: [9.5, 3.2, 4.2], az: AZ, pol: 1.08, tall: { box: [9.6, 3, 3.6], pol: 1 } },
      stats: [['life', 'Vé lộ sống được'], ['ins', 'Kẻ gian vào cổng'], ['fam', 'Chùm phiếu']],
      controls: [
        { type: 'seg', id: 'mode', options: [['long', 'Một vé 30 ngày'], ['short', 'Vé ngắn, phiếu đổi']], value: 'long' },
        { type: 'btn', id: 'lose', label: 'Rơi vé', main: true },
        { type: 'btn', id: 'leak', label: 'Lộ phiếu đổi' },
        { type: 'btn', id: 'net', label: 'Mạng rớt' },
      ],
      hello: 'An cầm vé dùng 30 ngày. Bấm “Rơi vé” xem kẻ gian vào được mấy lần.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'short' ? 'Vé chỉ sống 5 phút, kèm một phiếu đổi. Bấm “Rơi vé” lại xem.' : 'Một vé dùng suốt 30 ngày. Bấm “Rơi vé” xem.'); } if (id === 'lose') lose(); if (id === 'leak') need(leak); if (id === 'net') need(net); },
      tick(dt, t) { for (let i = 0; i < held.length; i++) if (held[i].who) sit(held[i]); an.children[0].position.y = Math.abs(Math.sin(t * 2.1)) * .025; lamp.material.emissiveIntensity = alarm ? .9 + Math.sin(t * 9) * .6 : 0; },
    };
  },
};
