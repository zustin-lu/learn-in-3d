// Xưởng làm tủ: chìa kho dán trên bản vẽ (mã nguồn), so với két phát chìa cho đúng xe (secrets manager).
export default {
  real: 'Xưởng làm tủ',
  map: [['Chìa dán trên bản vẽ chép cho cả xưởng', 'Mật khẩu viết trong mã nguồn'], ['Chồng bản cũ không ai vứt', 'Lịch sử git'], ['Két xem thẻ rồi mới phát chìa', 'Secrets manager + danh tính của máy'], ['Hai ổ cùng mở được trong lúc đổi', 'Xoay khóa có gối đầu (rotation)']],
  plain: 'Chìa kho dán ngay trên bản vẽ, mà bản vẽ thì thợ nào cũng có. Rơi một tờ là người lạ mở được kho. Nên cất chìa vào két, xe nào cần thì két phát, một lúc là chìa hết dùng.',
  kid: ['Lỡ rơi tờ giấy có chìa thì xóa hình chìa đi là xong ạ?',
    ['Chưa xong. Người nhặt vẫn cầm tờ cũ, nên phải thay ổ khóa mới ngay.', '“À, vậy chìa cũ thành miếng sắt vụn!”'],
    ['Chưa xong. Git còn giữ commit cũ, nên phải rotate secret rồi mới dọn.', '“Cô-mít là gì ạ?” Đúng hết, nhưng bé chỉ cần biết: tờ cũ còn đó thì phải thay ổ.'],
    ['Xong rồi. Xóa trên bản gốc thì mấy tờ đã chép ra cũng tự mất hình chìa.', '“Tờ trong túi con có tự mất đâu ạ?” Đúng chỗ người lớn hay nhầm: tờ đã chép đi rồi thì không xóa từ xa được.']],
  gaps: [
    ['Sao két biết xe nào được lấy chìa ạ?', 'Xe nào của hãng cũng có thẻ gắn sẵn. Két xem thẻ, đúng xe mới đưa, và ghi lại ai đã lấy.', 'Chọn “Chìa trong két”, bấm “Rơi một bản”, chờ xe hàng tới két.'],
    ['Thay ổ thì xe đang chạy có bị kẹt ngoài cửa không?', 'Có, nếu tháo ổ cũ trước. Nên gắn ổ mới bên cạnh, ổ nào cũng mở được. Đổi chìa hết rồi mới tháo ổ cũ.', 'Bấm “Thay ổ khóa” ở cả hai chế độ rồi so.'],
    ['Chìa mau hết hạn thì phiền quá, để làm gì ạ?', 'Lỡ ai nhặt được thì cũng chỉ dùng được một lúc. Còn xe thì tự đi xin chìa mới, không ai phải nhớ.'],
  ],
  when: ['Mật khẩu database, khóa API của đối tác, khóa ký vé', 'Nhiều người và nhiều máy cùng đọc được mã nguồn', 'Có người nghỉ việc, hoặc nghi khóa đã lộ'],
  cost: ['Két sập đúng lúc app khởi động thì app không lên được', 'Phải tập xoay khóa trước, đừng để ngày bị lộ mới làm lần đầu', 'Thêm một nơi phải phân quyền: dịch vụ nào lấy được khóa nào'],
  numbers: [['Khóa tạm AWS (AssumeRole), mặc định', '1 giờ'], ['Số khóa cùng sống lúc đổi', '2'], ['Khóa thả thử lên GitHub, bot dùng sau', 'dưới 5 phút']],
  say: 'Tôi không để khóa trong mã nguồn, vì git nhớ mãi và ai clone cũng có. Dịch vụ lấy khóa từ secrets manager bằng danh tính của máy, khóa sống ngắn. Xoay khóa thì cho hai khóa cùng chạy rồi mới bỏ khóa cũ. Đổi lại, két phải luôn sống, nên app giữ khóa trong bộ nhớ tới lúc gần hết hạn.',
  deep: [
    ['Khóa lỡ lên git rồi, làm gì trước?', 'Thu hồi và phát khóa mới trước tiên, dù có dịch vụ gãy vài phút, rồi xem nhật ký coi khóa cũ đã bị dùng làm gì. Dọn lịch sử git làm sau cùng, vì bản clone, bản fork và cache của CI vẫn còn. Xóa file rồi commit thêm thì commit cũ vẫn y nguyên.'],
    ['Xoay mật khẩu database mà không ngừng dịch vụ thì làm sao?', 'Dùng hai tài khoản cùng quyền: đổi mật khẩu cái đang rảnh, chuyển app sang, xem không còn kết nối nào bằng cái cũ rồi mới khóa. Hay sai ở chỗ thu cái cũ quá sớm, trong khi connection pool vẫn giữ nó.'],
    ['App lấy khóa từ két, vậy chìa mở két để ở đâu?', 'Đừng tạo thêm một khóa nữa để cất. Dùng danh tính nền tảng cấp cho máy: IAM role, service account của Kubernetes, OIDC của CI. Biến môi trường tạm được, nhưng dễ lọt ra bản báo lỗi và tiến trình con.'],
  ],
  quiz: [
    { q: 'Một khóa API lỡ đẩy lên kho mã công khai 10 phút trước. Việc đầu tiên?', a: ['Viết lại lịch sử git cho sạch khóa', 'Thu hồi khóa đó và phát khóa mới', 'Chuyển kho mã về chế độ riêng tư'], ok: 1, why: 'Phải coi như đã có người chép khóa. Dọn lịch sử hay đóng kho mã không lấy lại được bản đã chép, chỉ thu hồi mới làm khóa vô dụng.' },
    { q: '20 dịch vụ đang dùng chung một mật khẩu database, cần đổi mà không ngừng. Thứ tự nào đúng?', a: ['Thêm cái mới, chuyển dần, bỏ cái cũ', 'Bỏ cái cũ, thêm cái mới, chuyển dần', 'Chuyển dần sang cái mới, rồi mới thêm'], ok: 0, why: 'Phải có lúc cả hai cùng dùng được. Bỏ cái cũ trước thì dịch vụ chưa kịp chuyển sẽ gãy, còn chuyển trước khi thêm thì mật khẩu mới chưa mở được gì.' },
    { q: 'Dịch vụ chạy trên cloud cần chứng minh mình với két. Để thứ chứng minh đó ở đâu?', a: ['Trong file cấu hình, đổi sang base64', 'Trong ảnh container, chỉ đội mình tải', 'Không cất, dùng danh tính máy được cấp'], ok: 2, why: 'Nền tảng cấp danh tính ngắn hạn cho đúng máy, nên không có khóa dài hạn nào để lộ. Base64 đọc ngược lại được ngay, còn ảnh container thì ai tải được cũng mở ra xem được.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, LINE = '#dce8f0', INK = '#5f88b2';
    const LOW = k.stage.w < 600 ? -.95 : -.6; // nhãn nằm dưới chân: chữ trên điện thoại to hơn so với cảnh
    k.platform(10.9, 4, '#e6dcc2', Y).position.z = -.35;
    // Chìa: vòng ở trên, răng ở dưới. Vàng hợp ổ vàng, xanh hợp ổ xanh
    const key = (x, y, z, s = 1, c = C.yellow) => [[G.torus(.17, .055), c, x, y + .2 * s, z, { s }], [G.box(.09, .46, .08, .02), c, x, y - .19 * s, z, { s }], [G.box(.16, .08, .08, .02), c, x + .1 * s, y - .36 * s, z, { s }], [G.box(.12, .08, .08, .02), c, x + .08 * s, y - .22 * s, z, { s }]];
    // Bản vẽ: hình cái tủ bằng nét trắng, bên phải là chỗ dán chìa
    const plan = (w, h, y, on) => { const p = [[G.box(w, h, .04, .02), INK, 0, y, 0]], a = -w * .43, b = w * .13, t = h * .36; for (let i = 0; i < 4; i++) p.push([G.box(.014 * w + .01, t * 2, .012, .004), LINE, a + (b - a) * i / 3, y, .024]); for (let i = 0; i < 3; i++) p.push([G.box(b - a, .014 * w + .01, .012, .004), LINE, (a + b) / 2, y - t + t * i, .024]); if (on) p.push(...key(w * .31, y, .05, h * .78)); else p.push([G.box(w * .25, h * .34, .014, .004), LINE, w * .31, y, .024]); return p; };
    const easel = k.build([[G.box(2.5, 2.1, .1, .05), C.wood, 0, 1.65, -.06], [G.box(.1, 2.6, .1, .03), C.woodDark, -.9, 1.3, -.18, { rx: .1 }], [G.box(.1, 2.6, .1, .03), C.woodDark, .9, 1.3, -.18, { rx: .1 }]]);
    const page = k.build(plan(2.3, 1.9, 1.65, false)), bigKey = k.build(key(.72, 1.65, .09, 1.45)), hint = k.sign('hỏi\nkét', .54, .6, { bg: LINE }); page.add(bigKey, hint); hint.position.set(.713, 1.65, .05); easel.add(page); easel.position.set(-4.05, Y, -1.35); easel.rotation.y = .22;
    // Chồng bản cũ (lịch sử git)
    const old = k.build(() => { const p = []; for (let i = 0; i < 6; i++) p.push([G.box(1.05, .07, .78, .02), i % 2 ? INK : '#7fa3c6', (i % 3 - 1) * .04, .04 + i * .075, (i % 2) * .05, { ry: (i % 3 - 1) * .09 }]); return p; }), oldKey = k.build([[G.torus(.17, .055), C.yellow, .2, .51, 0, { rx: Math.PI / 2 }], [G.box(.46, .07, .09, .02), C.yellow, -.18, .51, 0], [G.box(.08, .07, .16, .02), C.yellow, -.34, .51, .09]]); old.add(oldKey); old.position.set(-4.6, Y, .8); old.rotation.y = .2;
    // Ba thợ, mỗi người một bản chép
    const WX = [-2.75, -1.85, -.95], WZ = .3, crew = k.crowd(3, [C.orange, C.sky, C.pink]), dirty = k.many(plan(.86, .64, 0, true), 3), clean = k.many(plan(.86, .64, 0, false), 3);
    WX.forEach((x, i) => crew.set(i, x, WZ, .1, 1, Y));
    const hand = n => WX.forEach((x, i) => { for (const m of [dirty, clean]) if (i === n) m.hide(i); else m.set(i, x + .03, Y + .42, WZ + .34, 1, .1); });
    const fall = k.group(k.build(plan(.86, .64, 0, true)), k.build(plan(.86, .64, 0, false)));
    // Két
    const safe = k.build([[G.box(1.35, 1.5, 1, .1), C.steel, 0, .8, 0], [G.box(1.1, 1.2, .08, .05), C.dark, 0, .82, .5], [G.torus(.24, .05), C.white, -.12, .82, .58], [G.box(.5, .06, .06, .02), C.white, -.12, .82, .58], [G.box(.06, .5, .06, .02), C.white, -.12, .82, .58], [G.box(.16, .3, .06, .02), C.yellow, .38, .82, .55], [G.box(.2, .1, .6, .03), C.dark, -.45, .05, 0], [G.box(.2, .1, .6, .03), C.dark, .45, .05, 0]]); safe.position.set(.95, Y, -1.45);
    const lamp = k.mesh(G.sph(.12, 12), C.mint, { emissive: C.mint, glow: .6 }); safe.add(lamp); lamp.position.set(0, 1.62, .2);
    // Kho đồ của khách: cửa cuốn, đồ bên trong, trụ gắn ổ khóa
    const HX = 3.75, HZ = -1.05, barn = k.build(() => { const p = [[G.box(2.9, .12, 1.7, .03), C.steel, 0, .06, 0], [G.box(2.9, 2.2, .12, .03), '#66756f', 0, 1.2, -.8], [G.box(.24, 2.2, 1.7, .04), C.white, -1.33, 1.2, 0], [G.box(.24, 2.2, 1.7, .04), C.white, 1.33, 1.2, 0], [G.box(3.2, .5, 1.95, .06), C.mint, 0, 2.5, 0], [G.box(2.4, .07, .9, .02), C.wood, 0, 1.18, -.3]]; [C.orange, C.pink, C.sky, C.yellow, C.wood, C.purple].forEach((c, i) => p.push([G.box(.56, .56, .56, .04), c, -.75 + (i % 3) * .75, i < 3 ? .41 : 1.5, -.25], [G.box(.12, .57, .57, .02), '#fff8e6', -.75 + (i % 3) * .75, i < 3 ? .41 : 1.5, -.25])); return p; });
    barn.position.set(HX, Y, HZ);
    const sign = k.sign('KHO', 1.3, .42, { bg: 'none', fg: '#ffffff' }); barn.add(sign); sign.position.set(0, 2.5, .99);
    const door = k.build(() => { const p = []; for (let i = 0; i < 8; i++) p.push([G.box(2.42, .25, .08, .03), i % 2 ? '#aebbb8' : '#c2ccc6', 0, -.13 - i * .262, 0]); return p; }); door.position.set(0, 2.24, .8); barn.add(door);
    const lock = c => k.build([[G.box(.52, .46, .22, .08), c, 0, .23, 0], [G.torus(.16, .05, Math.PI), C.dark, 0, .46, 0], [G.cyl(.06, .06, .04, 14), C.dark, 0, .27, .11, { rx: Math.PI / 2 }], [G.box(.05, .14, .04, .01), C.dark, 0, .17, .11]]);
    const post = k.build([[G.box(.62, 1.75, .16, .05), C.woodDark, 0, .88, 0], [G.box(.8, .1, .4, .03), C.dark, 0, .05, 0]]); post.position.set(HX - 1.78, Y, .1);
    const L1 = lock(C.yellow), L2 = lock(C.mint); post.add(L1, L2);
    // Xe hàng và kẻ gian
    const van = k.truck(C.sky), vk1 = k.build(key(.05, 1.62, 0, 1)), vk2 = k.build(key(.05, 1.62, 0, 1, C.mint)), load = k.crate(C.orange, .46); van.add(vk1, vk2, load); load.position.set(-.55, 1.12, 0);
    const thief = k.build([[G.lathe([[0, 0], [.27, 0], [.29, .05], [.2, .42], [.13, .66], [0, .7]]), '#4c5058', 0, 0, 0], [G.sph(.21), '#ffd2ab', 0, .87, 0], [G.dome(.235), '#2c3036', 0, .92, 0], [G.cyl(.216, .216, .1), '#2c3036', 0, .87, 0], [G.sph(.034, 8), '#ffffff', -.08, .875, .205], [G.sph(.034, 8), '#ffffff', .08, .875, .205]]), tk = k.build(key(.42, .66, .2, 1)), loot = k.crate(C.pink, .46); thief.add(tk, loot); loot.position.set(0, .22, .42);

    let mode = 'paper'; const V = { x: .75, z: .6 }, T = { x: -1.4, z: 1.75 }, AT = { x: 3.3, z: .62 };
    const shut = v => { door.scale.y = v; };
    const roll = up => k.tween(520, t => shut(up ? 1 - t * .9 : .1 + t * .9));
    const has = (p1, p2, t) => { vk1.visible = p1; vk2.visible = p2; tk.visible = t; };
    const kho = (t, tone) => k.stat('kho', t, tone);
    const light = c => { lamp.material.color.set(c); lamp.material.emissive.set(c); };
    const reset = () => {
      vl.show(true);
      const p = mode === 'paper';
      [van, thief, easel, safe, post, old, bigKey, vk1, vk2, L1].forEach(o => { o.scale.setScalar(1); }); vk1.position.set(0, 0, 0); vk2.position.set(0, 0, 0); old.position.x = -4.6; k.state(van, null); k.state(thief, null);
      van.position.set(V.x, Y, V.z); van.rotation.y = 0; thief.position.set(T.x, 0, T.z); thief.rotation.y = 0; safe.position.x = .95;
      has(p, false, false); load.visible = loot.visible = fall.visible = false; shut(1); light(C.mint); hand(-1);
      bigKey.visible = oldKey.visible = dirty.mesh.visible = p; hint.visible = clean.mesh.visible = !p; fall.children[0].visible = p; fall.children[1].visible = !p;
      L1.visible = true; L1.position.set(0, 1.02, .16); L1.rotation.z = 0; L2.visible = false; L2.position.set(0, .32, .16);
      k.stat('n', p ? '5 nơi' : '1 nơi', p ? 'bad' : 'good'); k.stat('ttl', p ? 'mãi mãi' : '1 giờ', p ? 'bad' : 'good'); kho('yên ổn', '');
    };
    const drift = () => { hand(1); fall.visible = true; fall.position.set(WX[1], Y + .7, WZ + .4); return k.tween(1100, t => { fall.position.set(WX[1] + (T.x - WX[1]) * t, Y + .7 + Math.sin(t * Math.PI) * 1.3 - t * .15, WZ + .4 + (T.z + .36 - WZ - .4) * t); fall.rotation.set(Math.sin(t * 9) * .4 * (1 - t), t * 6.28, Math.sin(t * 7) * .5 * (1 - t)); }); };
    const drive = (to, ms = 900) => k.move(van, to, ms);
    const fetch = async (o, wait = 200) => { light(C.yellow); await k.wait(wait); o.visible = true; o.position.set(.95 - van.position.x + .25, .1, -1.45 - van.position.z + .7); light(C.mint); await k.hop(o, { x: 0, y: 0, z: 0 }, .7, 620); };
    const goIn = async () => { await drive(AT, 850); await roll(true); load.visible = true; await k.pop(load); await roll(false); };

    const drop = () => k.run(async () => {
      reset(); k.note('Gió thổi một bản chép bay ra ngoài đường.'); await drift();
      if (mode === 'paper') {
        k.note('Trên giấy dán sẵn chìa kho. Kẻ gian nhặt được.', 'bad'); tk.visible = true; await k.pop(tk); await k.wait(350);
        k.note('Chủ xưởng vội xóa chìa trên bản gốc…'); await k.move(bigKey, { s: .01 }, 420); bigKey.visible = false; k.puff([-3.4, 1.9, -1], { n: 10 }); k.stat('n', '4 nơi', 'bad'); await k.wait(650);
        k.note('…nhưng tờ đã rơi và chồng bản cũ vẫn còn chìa.', 'bad'); await Promise.all([k.shake(old, 700, .05), k.shake(fall, 700, .05)]); fall.visible = false;
        vl.show(false); await k.move(thief, { x: 2.75, y: Y, z: .95, ry: -2.6 }, 850); await k.shake(L1, 260, .04); await roll(true); kho('bị mở', 'bad'); loot.visible = true; await k.pop(loot); thief.rotation.y = 0;
        k.note('Chìa cũ vẫn mở được kho. Lộ rồi thì phải thay ổ.', 'bad'); return;
      }
      k.note('Trên giấy chỉ ghi “hỏi két”, không có chìa nào.', 'good'); await k.wait(700); fall.visible = false;
      await k.move(van, { x: 2.3 }, 450); await k.move(thief, { x: .95, y: Y, z: -.35, ry: Math.PI }, 800); light(C.red); k.note('Két xem thẻ: không phải xe của hãng, không phát.', 'good'); await k.shake(safe, 550, .05);
      await k.move(thief, { x: T.x, y: 0, z: T.z, ry: 0 }, 550); light(C.mint);
      k.note('Xe hàng đưa đúng thẻ, két phát chìa dùng 1 giờ.'); await drive({ x: V.x }, 500); await fetch(vk1); await goIn(); kho('đúng xe vào', 'good');
      k.note('Hết giờ chìa tự hỏng, không ai phải nhớ thu lại.', 'good'); await k.move(vk1, { s: .01 }, 500); vk1.visible = false; vk1.scale.setScalar(1);
    });
    const dropLock = async () => { k.move(L1, { x: -.45, rz: 1.2 }, 450); await k.move(L1, { y: 0, z: .5 }, 450, k.ease.in); k.puff([HX - 2.2, .3, .6], { n: 8 }); await k.move(L1, { s: .01 }, 300); L1.visible = false; };
    const swap = () => k.run(async () => {
      reset();
      if (mode === 'paper') {
        k.note('Tháo ổ vàng ngay, lắp ổ xanh. Chìa đã lộ thành vô dụng.'); await dropLock(); L2.visible = true; L2.position.y = 1.02; await k.pop(L2); await k.wait(500);
        k.note('Nhưng xe hàng cũng đang cầm chìa vàng…'); await drive(AT, 900); k.state(van, 'hot'); kho('xe kẹt', 'bad'); await k.shake(van, 700, .06); k.state(van, null);
        k.note('Phải in lại cả 5 bản rồi phát từng người. Kho ngừng cả buổi.', 'bad'); return;
      }
      vk1.visible = true; k.note('Lắp ổ xanh bên cạnh. Lúc này chìa nào cũng mở được.'); L2.visible = true; await k.pop(L2); await goIn(); load.visible = false; kho('không ngừng', 'good');
      k.note('Két bắt đầu phát chìa xanh cho xe tới xin.'); await drive(V, 700); await k.move(vk1, { s: .01 }, 260); vk1.visible = false; vk1.scale.setScalar(1); await fetch(vk2);
      k.note('Không còn ai dùng chìa vàng nữa: tháo ổ cũ.'); await dropLock(); await goIn(); k.note('Đổi khóa xong mà cửa kho chưa ngừng phút nào.', 'good');
    });
    const P = () => mode === 'paper';
    k.explain(easel, 'Bản vẽ gốc', () => P() ? 'mã nguồn. Dán chìa ở đây thì ai chép bản vẽ cũng có chìa.' : 'mã nguồn. Chỉ ghi tên chìa cần xin, không ghi chìa.', { y: 2.85 });
    k.explain(old, 'Chồng bản cũ', () => P() ? 'lịch sử git. Xóa chìa ở bản mới, bản cũ vẫn còn.' : 'lịch sử git. Chưa từng dán chìa nên không có gì để lộ.', { y: .75 });
    const sl = k.explain(safe, 'Két chìa', () => P() ? 'chưa có, nên chìa nằm khắp nơi.' : 'xem thẻ từng máy, phát chìa ngắn hạn, ghi lại ai lấy.', { y: 1.95 });
    k.explain(barn, 'Kho của khách', 'database. Ổ khóa bên trái: chìa cùng màu mới mở được.', { y: 3 });
    const vl = k.explain(van, 'Xe hàng', () => P() ? 'dịch vụ cần vào kho. Cầm chìa chép từ bản vẽ, dùng mãi.' : 'dịch vụ cần vào kho. Tới két xin chìa bằng thẻ của máy.', { y: LOW, z: .45 });
    k.explain(thief, 'Kẻ gian', 'chỉ cần nhặt được một bản, không phải phá khóa nào.', { y: LOW, z: .2 });
    const setMode = m => { mode = m; k.state(safe, m === 'paper' ? 'ghost' : null); lamp.visible = m !== 'paper'; sl.text(m === 'paper' ? 'Chưa có két' : 'Két chìa'); k.run(async () => reset()); };
    setMode('paper');

    return {
      fit: { center: [0, 1.3, .1], box: [10.8, 3.1, 4.6], az: .1, pol: 1.08, tall: { center: [0, .95, .1], box: [10.6, 2.8, 3.8], az: .06, pol: 1.02 } },
      stats: [['n', 'Nơi có chìa'], ['ttl', 'Chìa dùng được'], ['kho', 'Kho']],
      controls: [
        { type: 'seg', id: 'mode', options: [['paper', 'Chìa trên bản vẽ'], ['safe', 'Chìa trong két']], value: 'paper' },
        { type: 'btn', id: 'drop', label: 'Rơi một bản', main: true },
        { type: 'btn', id: 'swap', label: 'Thay ổ khóa' },
      ],
      hello: 'Bản vẽ nào cũng dán chìa kho. Bấm “Rơi một bản” xem sao.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'paper' ? 'Thợ nào cũng có bản vẽ, nên thợ nào cũng có chìa.' : 'Chìa chỉ nằm trong két. Bấm “Rơi một bản” lần nữa.'); } if (id === 'drop') drop(); if (id === 'swap') swap(); },
      tick(dt, t) { thief.children[0].position.y = Math.abs(Math.sin(t * 2.4)) * .025; },
    };
  },
};
