export default {
  real: 'Nhờ người mở tủ giùm',
  map: [['An nhờ, hãng Giao Lẹ làm giùm', 'Resource owner và client'], ['Quầy cấp phép, kho tủ', 'Authorization server, resource server'], ['Giấy: tủ 12, hôm nay, xé được', 'Access token có scope và hạn'], ['Mã đổi một lần, kèm nửa mảnh vé', 'Authorization code + PKCE']],
  plain: 'Bé nhờ chú giao hàng lấy đồ ở tủ 12. Đưa chìa nhà thì chú mở được hết mọi thứ. Nên bé ra quầy xin một tờ giấy: chỉ tủ 12, chỉ hôm nay, đổi ý thì xé.',
  kid: ['Sao không đưa luôn chìa cho chú ấy cho nhanh ạ?',
    ['Vì chìa mở được mọi tủ, mãi mãi. Tờ giấy chỉ mở một tủ, trong một ngày.', '“Vậy đưa giấy thôi, chìa con giữ!”'],
    ['Vì OAuth cấp access token có scope hẹp, có hạn, và không lộ mật khẩu.', '“Ô-ót gì ạ?” Đúng, nhưng dài quá. Chỉ cần so cái chìa với tờ giấy.'],
    ['Vì chú giao hàng là người xấu, nên mình đưa giấy để chú khỏi lấy trộm.', '“Chú tốt thì đưa chìa được ạ?” Vẫn không. Chú tốt cũng có ngày bị mất chìa, nên ai cũng chỉ nhận giấy.']],
  gaps: [
    ['Kẻ gian chộp được mã giữa đường thì sao ạ?', 'Đổi mã phải kèm nửa mảnh vé khớp với nửa quầy đang giữ. Kẻ gian không có nên về tay không.', 'Chọn “Giấy ủy quyền”, bấm “Kẻ gian ra tay”.'],
    ['Con đổi ý, không muốn chú mở nữa thì làm sao?', 'Ra quầy xé tờ giấy của chú. Chìa nhà và giấy của người khác vẫn dùng như thường.', 'Bấm “Thu hồi” ở cả hai chế độ rồi so.'],
    ['Quầy có đưa mật khẩu của con cho chú không ạ?', 'Không. Con chỉ nói mật khẩu với quầy. Chú chỉ nhận một cái mã, rồi đổi mã lấy giấy.'],
  ],
  when: ['App của hãng khác cần làm một việc thay cho khách', 'Nhiều app của mình dùng chung một nơi đăng nhập và một API', 'Khách cần xem và gỡ từng app đã cho phép'],
  cost: ['Luồng nhiều bước, sai một chỗ là hở: nên dùng sản phẩm có sẵn', 'Giấy đã lộ thì ai cầm cũng dùng được tới khi hết hạn, trừ khi gắn với bên gửi (DPoP, mTLS)', 'Giấy tự kiểm (JWT) thì xé xong vẫn chạy tới lúc hết hạn'],
  numbers: [['Mã ủy quyền sống, RFC 6749 khuyên', 'tối đa 10 phút'], ['Mỗi mã đổi được', '1 lần'], ['Kiểu băm của PKCE', 'S256']],
  say: 'Đưa mật khẩu cho app khác là đưa toàn quyền và không gỡ riêng được. Với OAuth, khách đồng ý ở máy chủ cấp phép, app nhận mã một lần rồi đổi lấy access token scope hẹp, hạn ngắn. PKCE làm mã bị chộp thành vô dụng. Đổi lại luồng nhiều bước, redirect_uri phải khớp chính xác.',
  deep: [
    ['PKCE chặn được gì và không chặn được gì?', 'App sinh code_verifier ngẫu nhiên, gửi trước bản băm SHA-256, lúc đổi mã mới đưa bản gốc. Ai chộp được mã mà thiếu bản gốc thì không đổi được. Nó không cứu khi chính app bị chiếm, hay khi access token đã lộ.'],
    ['Sao không trả thẳng access token về trình duyệt cho nhanh?', 'Đó là implicit, RFC 9700 khuyên bỏ. Token nằm trên thanh địa chỉ dễ lọt vào lịch sử, nhật ký và trang khác, lại không có bước nào kiểm bên nhận có đúng là bên đã xin. Mã thì dùng một lần và phải kèm verifier, còn token đi thẳng giữa app và máy chủ cấp phép.'],
    ['App có token hợp lệ, scope đúng. Mở tủ 12 được chưa?', 'Chưa. Scope chỉ nói app được làm loại việc gì, kho vẫn phải kiểm tủ 12 có phải của người đã ký giấy không. App chỉ được làm việc nào vừa có trong scope, vừa là quyền của khách. Muốn giấy ghi rõ “chỉ tủ 12” thì dùng authorization_details (RFC 9396). Cũng đừng lấy access token làm bằng chứng đăng nhập, việc đó là của OIDC.'],
  ],
  quiz: [
    { q: 'Giao Lẹ viết app điện thoại và gắn cứng client secret vào bản cài. Nên khuyên họ làm gì?', a: ['Làm rối mã nguồn để giấu secret', 'Đổi secret mỗi lần ra bản mới', 'Bỏ secret, dùng code flow + PKCE'], ok: 2, why: 'App nằm trong tay khách nên giấu gì cũng moi ra được, làm rối hay đổi đều chỉ chậm lại chút. Client công khai thì không có secret, PKCE lo việc chỉ bên đã xin mã mới đổi được mã.' },
    { q: 'Đối tác xin đăng ký redirect_uri kiểu “trang nào thuộc tên miền của tôi cũng được”. Rủi ro là gì?', a: ['Mã bị đưa tới một trang hở', 'Khách phải đăng nhập nhiều lần', 'Access token dài quá mức'], ok: 0, why: 'Chỉ cần một trang trong tên miền đó tự chuyển hướng bừa là mã chạy ra ngoài. Vì vậy redirect_uri phải so khớp chính xác. Số lần đăng nhập và độ dài token không liên quan.' },
    { q: 'Đối tác muốn khách gõ mật khẩu Tủ Nhỏ ngay trong app của họ “cho tiện”. Vì sao từ chối?', a: ['Khách gõ tay hay bị sai', 'Họ có toàn quyền, khó gỡ', 'App của họ sẽ chạy chậm'], ok: 1, why: 'Đó là password grant, RFC 9700 cấm dùng. Đối tác giữ mật khẩu là giữ mọi quyền, họ lộ thì mình mất theo, mà gỡ họ ra thì khách phải đổi mật khẩu. Gõ sai hay chạy chậm chỉ là chuyện nhỏ.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, AZ = .16, KX = 3.2, KZ = -1.75, QX = -.75;
    k.platform(10.2, 5.3, '#eadfd2', Y);
    // Kho: 12 ngăn có số, ngăn 12 tách riêng để gắn bảng số lớn
    const box = [[G.box(3.6, 2.5, .8, .06), C.blue, 0, 1.25, 0], [G.box(3.8, .16, 1.3, .05), C.navy, 0, 2.56, .1], [G.box(3.44, 2.34, .04, .02), C.dark, 0, 1.24, .4], [G.box(.1, 2.5, .34, .03), C.blue, -1.75, 1.25, .5], [G.box(.1, 2.5, .34, .03), C.blue, 1.75, 1.25, .5], [G.box(3.6, .1, .34, .03), C.blue, 0, .05, .5]];
    for (let i = 0; i < 11; i++) box.push([G.box(.3 + i * 7 % 3 * .1, .26 + i * 5 % 3 * .07, .14, .03), [C.orange, C.sky, C.pink, C.mint][i * 3 % 4], -1.29 + (i % 4) * .85, 1.87 - (i / 4 | 0) * .74, .5]);
    const store = k.build(box); store.position.set(KX, Y, KZ);
    const leaf = [[G.box(.78, .6, .06, .03), '#ffffff', .39, 0, 0], [G.box(.05, .16, .05, .02), C.dark, .68, 0, .05]], doors = k.many(leaf, 11), d12 = k.build([[G.box(.78, .6, .06, .03), C.yellow, .39, 0, 0]]);
    const D = i => [KX - 1.68 + (i % 4) * .85, Y + 2 - (i / 4 | 0) * .74, KZ + .66], n12 = k.sign('12', .6, .42, { bg: 'none' }); d12.position.set(...D(11)); d12.add(n12); n12.position.set(.37, 0, .04);
    const open = new Float32Array(12), door = (i, a) => { open[i] = a; if (i < 11) doors.set(i, ...D(i), 1, -a); else d12.rotation.y = -a; };
    const swing = (i, a, ms = 260, delay = 0) => { let b; return k.tween(ms, t => { b ??= open[i]; door(i, b + (a - b) * t); }, k.ease.out, delay); };
    const paint = () => { for (let i = 0; i < 11; i++) doors.color(i, C.white); };
    // Quầy cấp phép: chòi mái dốc, con dấu lớn trên bàn
    const booth = k.build(() => { const p = [[G.box(2.3, .85, .8, .06), C.white, 0, .43, .35], [G.box(2.5, .1, .95, .04), C.wood, 0, .9, .35], [G.box(2.3, 2, .12, .04), C.paper, 0, 1, -.65], [G.roof(2.7, .75, 1.9), C.mint, 0, 2.45, 0]]; for (const x of [-1.08, 1.08]) p.push([G.box(.12, 2.1, .12, .03), C.woodDark, x, 1.05, .6]); return p; }); booth.position.set(QX, Y, -1.65);
    const plate = k.sign('', 1.75, .42, { bg: C.navy, fg: C.white }); plate.position.set(QX + .1, Y + .44, -.86);
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.navy }); clerk.position.set(QX - .3, Y + .4, -1.85);
    const seal = k.build([[G.cyl(.2, .22, .12, 24), C.red, 0, .06, 0], [G.cyl(.05, .07, .3, 12), C.woodDark, 0, .26, 0], [G.sph(.12), C.woodDark, 0, .46, 0]]); seal.position.set(QX + .72, Y + .95, -1.2);
    // Người, xe, bụi cây
    const an = k.person(C.pink, { hair: '#4b2f2a' }), truck = k.truck(C.orange), ship = k.person(C.orange, { hat: 'cap', hatColor: C.yellow }); truck.position.set(.35, Y, 1.75); truck.rotation.y = .12; const logo = k.sign('Giao Lẹ', 1, .36, { bg: 'none', fg: C.white }); truck.add(logo); logo.position.set(-.25, .74, .41);
    const bad = k.person(C.dark, { hat: 'cap', hatColor: C.dark }); bad.add(k.build([[G.cyl(.218, .218, .1, 20), '#20282a', 0, .88, 0], [G.sph(.034, 8), '#ffffff', -.075, .885, .205], [G.sph(.034, 8), '#ffffff', .075, .885, .205]]));
    const tree = k.tree(1.75); tree.position.set(-3.7, Y, -1.5);
    const loot = k.crate(C.wood, .42);
    // Giấy tờ bám theo người cầm
    const chain = () => { const g = k.build(() => [[G.torus(.15, .05), C.yellow, 0, .28, 0], [G.cyl(.045, .045, .5, 12), C.yellow, 0, -.05, 0], [G.box(.18, .07, .06, .02), C.yellow, .09, -.24, 0], [G.box(.14, .07, .06, .02), C.yellow, .07, -.12, 0]], 'oauth-chia-nha'), t = k.sign('Mật khẩu', .82, .32, { bg: C.yellow }); g.add(t); t.position.set(0, .66, 0); return g; };
    const half = dir => { const s = new THREE.Shape(); s.moveTo(dir * .42, -.25); for (const [x, y] of [[0, -.25], [.08, -.15], [-.06, -.05], [.08, .05], [-.06, .15], [0, .25]]) s.lineTo(x, y); s.lineTo(dir * .42, .25); return k.mesh(new THREE.ExtrudeGeometry(s, { depth: .07, bevelEnabled: false }), C.purple); };
    const item = (s, x, y) => { s.rotation.y = AZ; return { s, x, y, who: null }; };
    const key = item(chain(), -.62, .7), key2 = item(chain(), -.62, .7), ha = item(half(-1), 0, 0), hb = item(half(1), .62, .55), code = item(k.sign('Mã X7', .84, .42, { bg: C.sky }), .72, 1.02), code2 = item(k.sign('Mã X7', .84, .42, { bg: C.orange }), .72, .9), paper = item(k.sign('', 1.3, .72), .92, 1.12);
    const held = [key, key2, ha, hb, code, code2, paper], spot = (x, y, z) => ({ position: new THREE.Vector3(x, y, z) }), DESK = spot(QX - .1, Y + .45, -1.05), SLOT = spot(QX + .1, Y + 1.32, -1);
    const sit = h => { const p = h.who.position; h.s.position.set(p.x + h.x, p.y + h.y, p.z + .32); };
    const hold = (h, who) => { h.who = who; h.s.visible = !!who; if (who) sit(h); };
    const give = async (h, who, ms = 520, x = h.x, y = h.y) => { h.who = null; const a = h.s.position.clone(), b = new THREE.Vector3(who.position.x + x, who.position.y + y, who.position.z + .32); await k.tween(ms, t => { h.s.position.lerpVectors(a, b, t); h.s.position.y += Math.sin(t * Math.PI) * .55; }); if (x === h.x) h.who = who; };
    const walk = (o, x, z, ms = 560, ry = 0) => { let a; return k.tween(ms, t => { if (!a) { a = [o.position.x, o.position.z]; o.rotation.y = Math.atan2(x - a[0], z - a[1]); } o.position.set(a[0] + (x - a[0]) * t, Y + Math.abs(Math.sin(t * ms / 75)) * .07, a[1] + (z - a[1]) * t); if (t === 1) o.rotation.y = ry; }); };

    let mode = 'pw';
    k.explain(an, 'An, chủ đồ', () => mode === 'pw' ? 'đưa chìa nhà cho Giao Lẹ rồi thì không lấy lại được.' : 'giữ chìa, chỉ nói mật khẩu với quầy, và là người bấm đồng ý.', { y: 1.35, x: .1 });
    k.explain(ship, 'Giao Lẹ', () => mode === 'pw' ? 'app của hãng khác, đang cầm chìa mở được mọi thứ của An.' : 'app của hãng khác, chỉ cầm tờ giấy ghi đúng việc được làm.', { y: 1.35 });
    const bl = k.explain(booth, 'Quầy cấp phép', () => mode === 'pw' ? 'chưa có, nên An phải đưa thẳng mật khẩu.' : 'hỏi An có đồng ý không, rồi mới phát mã và giấy ủy quyền.', { y: 3 });
    k.explain(store, 'Kho tủ', () => mode === 'pw' ? 'thấy đúng chìa là mở, không biết ai đang cầm.' : 'đọc giấy thấy đúng tủ, còn hạn, chưa bị xé thì mới mở.', { y: 2.95 });
    const badL = k.explain(bad, 'Kẻ gian', 'rình lúc chìa hoặc mã đi qua đi lại.', { y: 1.35 });
    const stats = (can, until, got) => { const s = (id, [v, t]) => k.stat(id, v, t); s('can', can); s('until', until); if (got) s('got', got); };
    const NONE = ['chưa có gì', ''], ALL = ['mọi tủ', 'bad'], ONE = ['tủ 12', 'good'], EVER = ['mãi mãi', 'bad'], DAY = ['hết hôm nay', 'good'], ZERO = ['0 tủ', ''];
    const reset = () => {
      paint(); for (let i = 0; i < 12; i++) door(i, 0); for (const h of held) hold(h); loot.visible = false; seal.position.y = Y + .95;
      an.position.set(-3.35, Y, 1.35); an.rotation.y = .3; ship.position.set(1.75, Y, 1.5); ship.rotation.y = -.2; bad.position.set(-3.9, Y, -2.15); bad.rotation.y = .3; badL.show(false); hold(key, an); paper.s.set('Chỉ tủ 12\nchỉ hôm nay', C.mint, C.white); paper.s.rotation.z = 0; plate.set('Xin phép ở đây');
      stats(NONE, ['chưa có', ''], ZERO);
    };
    const stamp = async () => { await k.move(seal, { y: Y + 1.4 }, 200); await k.move(seal, { y: Y + .95 }, 130, k.ease.in); k.puff(seal, { n: 7, color: C.red, up: .8 }); };
    const all = async () => { await Promise.all(Array.from({ length: 12 }, (_, i) => swing(i, 1.7, 260, i * 45))); };
    const fetch12 = async who => { await walk(who, D(11)[0] - .45, .2, 620, Math.PI); await swing(11, 1.8); loot.visible = true; loot.position.set(D(11)[0] + .4, D(11)[1] - .25, KZ + .55); await k.hop(loot, { x: D(11)[0] + .35, y: Y, z: .35 }, .5, 420); };
    const go = () => k.run(async () => {
      reset();
      if (mode === 'pw') {
        k.note('An đưa luôn mật khẩu cho Giao Lẹ cho nhanh.'); await k.wait(400); await give(key, ship, 900); stats(ALL, EVER); k.note('Giao Lẹ lấy đồ ở tủ 12. Có vẻ xong việc.'); await fetch12(ship); await k.wait(800);
        k.note('Nhưng chìa đó mở được mọi tủ của An, và không có ngày hết hạn.', 'bad'); await all(); return;
      }
      k.note('Giao Lẹ xé đôi một vé, giữ một nửa, gửi quầy nửa kia.'); ha.x = .62; ha.y = .55; hold(ha, ship); hold(hb, ship); await k.wait(350); await give(ha, SLOT, 650, 0, 0); await k.wait(200);
      k.note('An tự đăng nhập ở quầy và đồng ý: chỉ tủ 12, chỉ hôm nay.'); plate.set('Tủ 12, hôm nay?'); await walk(an, QX - 1.15, -.2, 700, Math.PI); await stamp(); plate.set('An đồng ý', C.mint); await k.wait(300);
      k.note('Quầy đưa mã dùng một lần, An chuyển cho Giao Lẹ.'); hold(code, DESK); await give(code, an, 380); walk(an, -2.6, 1.35, 600, .3); await give(code, ship, 650); await k.wait(150);
      k.note('Giao Lẹ gửi mã kèm nửa vé. Hai nửa khớp nhau.'); give(code, DESK, 650); await give(hb, SLOT, 650, 0, 0); code.s.visible = false; k.puff(ha.s, { n: 9, color: C.purple }); await k.wait(350);
      k.note('Quầy đóng dấu, phát giấy ủy quyền.', 'good'); await stamp(); hold(paper, DESK); await give(paper, ship, 600); stats(ONE, DAY); await fetch12(ship);
      k.note('Tủ khác không ghi trên giấy nên kho từ chối. Chìa vẫn ở tay An.', 'good'); doors.color(5, C.red); const [x, y, z] = D(5); await k.tween(520, t => doors.set(5, x + Math.sin(t * 40) * .04 * (1 - t), y, z), k.ease.lin);
    });
    const revoke = () => k.run(async () => {
      reset();
      if (mode === 'pw') {
        hold(key, ship); stats(ALL, EVER); k.note('An đổi ý. Nhưng chìa đã trao thì không có gì để xé.'); await k.wait(900); await fetch12(ship); k.note('Muốn chặn, An phải đổi mật khẩu, và mọi app khác cũng văng ra.', 'bad'); return;
      }
      hold(paper, ship); stats(ONE, DAY); k.note('An ra quầy, xin xé giấy của Giao Lẹ.'); await walk(an, QX - 1.15, -.2, 800, Math.PI); await stamp(); plate.set('Đã xé giấy', C.gray, C.dark);
      paper.s.set('Đã xé', C.gray, C.dark); paper.who = null; k.puff(paper.s, { n: 10, color: C.mint }); k.move(paper.s, { rz: .5 }, 400); await k.move(paper.s, { y: Y + .35 }, 520, k.ease.bounce); stats(['0 tủ', ''], ['đã xé', 'good']);
      await walk(ship, D(11)[0] - .45, .2, 620, Math.PI); await k.shake(d12, 480, .04); k.note('Giao Lẹ hết mở được. Mật khẩu và app khác không bị đụng tới.', 'good');
    });
    const thief = () => k.run(async () => {
      reset(); badL.show(true);
      if (mode === 'pw') {
        hold(key, ship); stats(ALL, EVER); k.note('Giao Lẹ bị hack. Chìa nhà của An nằm trong đó.', 'bad'); await walk(bad, -.95, 1.3, 900, 1.4); hold(key2, ship); await give(key2, bad, 520); await k.wait(300);
        await walk(bad, KX - .4, .1, 900, Math.PI); await all(); stats(ALL, EVER, ALL); k.note('Lộ ở Giao Lẹ mà mất sạch ở Tủ Nhỏ.', 'bad'); return;
      }
      hold(ha, SLOT); ha.who = null; ha.s.position.copy(SLOT.position); ha.s.position.z += .32; hold(hb, ship); an.position.set(QX - 1.15, Y, -.2); an.rotation.y = Math.PI; plate.set('An đồng ý', C.mint); k.note('An đã đồng ý. Mã đang trên đường tới Giao Lẹ.'); walk(bad, -2.3, 1.1, 900, 1.2); hold(code, DESK); await give(code, an, 600); await k.wait(300);
      walk(an, -3.35, 1.35, 700, .3); give(code, ship, 900); await k.wait(350); hold(code2, spot(code.s.position.x - code2.x, code.s.position.y - code2.y, code.s.position.z - .32)); k.note('Kẻ gian chép được mã giữa đường.', 'bad'); await give(code2, bad, 520); await k.wait(500);
      await walk(bad, QX - .3, -.15, 700, Math.PI); k.note('Quầy hỏi: nửa vé khớp với nửa này đâu?'); await give(code2, DESK, 320); await k.tween(620, t => { ha.s.position.y = SLOT.position.y + Math.abs(Math.sin(t * 9.42)) * .22; }, k.ease.lin); await k.shake(bad, 480, .07); code2.s.visible = false; stats(NONE, ['chưa có', ''], ['0 tủ', 'good']);
      k.note('Có mã mà thiếu nửa vé thì quầy không đổi. Mã thành đồ bỏ.', 'good'); await walk(bad, -2.55, -1.3, 700, .3);
    });
    const setMode = m => { mode = m; const g = m === 'pw' ? 'ghost' : null; for (const o of [booth, clerk, seal]) k.state(o, g); plate.visible = !g; bl.text(g ? 'Chưa có quầy cấp phép' : 'Quầy cấp phép'); k.run(async () => reset()); };
    setMode('pw');

    return {
      fit: { center: [0, 1.4, -.1], box: [9.8, 3.2, 4.2], az: AZ, pol: 1.08, tall: { box: [9.8, 3, 3.6], pol: 1 } },
      stats: [['can', 'Giao Lẹ mở được'], ['until', 'Dùng tới khi'], ['got', 'Kẻ gian mở được']],
      controls: [
        { type: 'seg', id: 'mode', options: [['pw', 'Đưa mật khẩu'], ['oauth', 'Giấy ủy quyền']], value: 'pw' },
        { type: 'btn', id: 'go', label: 'Nhờ mở tủ 12', main: true },
        { type: 'btn', id: 'revoke', label: 'Thu hồi' },
        { type: 'btn', id: 'thief', label: 'Kẻ gian ra tay' },
      ],
      hello: 'An bận, cần Giao Lẹ lấy đồ ở tủ 12. Bấm “Nhờ mở tủ 12” xem.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'pw' ? 'An đưa thẳng mật khẩu cho Giao Lẹ.' : 'Có quầy cấp phép đứng giữa. Bấm lại cả ba nút để so.'); } if (id === 'go') go(); if (id === 'revoke') revoke(); if (id === 'thief') thief(); },
      tick(dt, t) { for (let i = 0; i < held.length; i++) if (held[i].who) sit(held[i]); clerk.children[0].position.y = Math.abs(Math.sin(t * 1.9)) * .02; },
    };
  },
};
