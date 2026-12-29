export default {
  real: 'Gian quà có nút giấu',
  map: [['Vòng tay tự đi theo An', 'Cookie phiên được gửi tự động'], ['Nút quà kéo theo phiếu chuyển tủ', 'Trang lạ gửi form sang API của mình'], ['Vòng tay ở yên khi nơi khác nhờ', 'SameSite=Lax hoặc Strict'], ['Mã riêng in trong mẫu phiếu', 'CSRF token']],
  plain: 'Bé đeo vòng tay khu vui chơi. Chú lạ mời bấm nút nhận quà, mà sau nút có dây kéo tờ phiếu đổi chủ tủ của bé. Cô thấy vòng tay nên tưởng bé nhờ. Giờ phiếu phải có thêm mã bí mật.',
  kid: ['Cô thấy đúng vòng tay của con thì sao lại sai ạ?',
    ['Vòng tay chỉ nói con là ai, không nói con có muốn đổi chủ tủ hay không.', '“Con chỉ muốn nhận quà thôi mà!”'],
    ['Cookie chỉ chứng minh danh tính, không chứng minh request do user chủ ý gửi.', '“Cúc-ki ăn được không ạ?” Đúng, mà toàn từ lạ. Nói vòng tay là đủ.'],
    ['Vì vòng tay đó là đồ giả, chú lạ làm một cái y hệt để đem lừa cô.', '“Vòng trên tay con là thật mà?” Đúng, vòng thật. Chú lạ không lấy được vòng, chỉ mượn tay con bấm.']],
  gaps: [
    ['Chú lạ có nhìn được trong tủ có gì không ạ?', 'Không, chú không đọc được câu trả lời. Nhưng phiếu tới nơi là tủ đổi chủ rồi, đọc hay không cũng muộn.', 'Chọn “Chưa chặn”, bấm “Nhận quà”.'],
    ['Sao chú lạ không chép luôn cái mã kia?', 'Mã chỉ in trên phiếu lấy từ quầy thật, mỗi lần vào một mã khác. Chú không xem được phiếu đó, mà đoán thì không trúng.', 'Chọn “Mã trong phiếu”, bấm “Nhận quà”.'],
    ['Vòng tay ở yên thì con tự đổi chủ tủ được không?', 'Được. Con bấm ở trang của hãng thì vòng tay vẫn đi theo. Nó chỉ ở yên khi nơi khác nhờ.', 'Chọn “Vòng tay ở yên”, bấm “An tự chuyển tủ”.'],
  ],
  when: ['Đăng nhập bằng cookie và có lệnh đổi dữ liệu: đổi email, chuyển quyền, trả tiền', 'Phải đặt SameSite=None vì trang được nhúng ở nơi khác', 'Có tên miền con do bên khác giữ: SameSite coi họ là người nhà'],
  cost: ['Mỗi form, mỗi lệnh gọi phải mang thêm mã. Trang nằm trong cache dễ kẹp mã cũ', 'Strict làm khách bấm link trong email tới thì thấy như chưa đăng nhập', 'Lệnh đổi dữ liệu không được dùng GET, vì Lax vẫn gửi cookie khi khách bấm link'],
  numbers: [['Lax vẫn gửi cookie khi', 'bấm link (GET)'], ['Phải kiểm mã ở', 'POST, PUT, PATCH, DELETE'], ['Thẻ Bearer ở Authorization', 'không tự đi theo']],
  say: 'Cookie tự đi kèm nên trang lạ khiến được trình duyệt của khách gửi lệnh thay họ. Tôi đặt SameSite=Lax, không đổi dữ liệu bằng GET, thêm CSRF token gắn với phiên và kiểm Origin hoặc Sec-Fetch-Site. Đổi lại mỗi form phải mang mã. XSS thì vượt hết các chốt này nên phải lo riêng.',
  deep: [
    ['Có SameSite=Lax rồi, còn cần CSRF token không?', 'Nên có, hoặc kiểm Sec-Fetch-Site kèm Origin, vì Lax chỉ là lớp phụ. SameSite tính theo site, nên tên miền con bị chiếm vẫn được coi là người nhà, và Lax vẫn gửi cookie khi khách bấm link GET. Cookie không ghi SameSite thì Chrome coi là Lax, Firefox và Safari thì không, nên phải ghi rõ.'],
    ['CORS chặt rồi thì hết CSRF chưa?', 'Chưa. CORS quyết định ai được đọc câu trả lời, còn phiếu kiểu form vẫn tới máy chủ và lệnh vẫn chạy. Bắt buộc một header riêng thì phiếu phải qua hỏi thử trước, nhưng máy chủ phải thật sự từ chối khi thiếu header đó.'],
    ['Không muốn lưu token ở máy chủ thì làm sao?', 'Ký HMAC trên mã phiên kèm một số ngẫu nhiên, đặt vào cookie và gửi lại trong form hoặc header, máy chủ kiểm chữ ký rồi so hai bên. Kiểu chép cookie sang form mà không ký thì ai ghi được cookie từ tên miền con là qua mặt được. Đăng nhập xong phải đổi token.'],
  ],
  quiz: [
    { q: 'Khách ghé một trang đố vui, lát sau email tài khoản Tủ Nhỏ bị đổi. Mật khẩu không lộ. Sửa chỗ nào trước?', a: ['Cookie phiên: đặt SameSite=Lax', 'CORS: siết danh sách trang quen', 'Mật khẩu: bắt đặt dài hơn trước'], ok: 0, why: 'Trang lạ mượn cookie đang có để gửi lệnh đổi email. Lax khiến cookie không đi theo phiếu POST từ trang khác. CORS chỉ quyết định ai đọc được câu trả lời, còn mật khẩu thì không hề được dùng tới.' },
    { q: 'API cho app điện thoại, thẻ để trong header Authorization, không dùng cookie. Có cần CSRF token không?', a: ['Có, vì API nào đổi dữ liệu cũng cần', 'Không, vì thẻ không tự đi theo phiếu', 'Không, vì phiếu của app khó giả được'], ok: 1, why: 'CSRF sống nhờ danh tính tự đi kèm. Header Authorization do mã của mình gắn vào nên trang lạ không mượn được. Riêng kiểu Basic thì trình duyệt tự gắn, vẫn dính CSRF. Còn phiếu của app thì ai cũng viết lại được, đó không phải lý do.' },
    { q: 'Nút “Hủy thuê” đang là một link GET, cookie phiên đã SameSite=Lax. Rủi ro gì?', a: ['Cookie bị lộ ngay trên địa chỉ trang', 'Không có gì, Lax đã chặn hết trang lạ', 'Link ở trang lạ vẫn hủy được tủ thuê'], ok: 2, why: 'Lax vẫn gửi cookie khi khách bấm link sang trang của mình, nên một cái link là đủ để hủy. Đổi dữ liệu thì dùng POST hoặc DELETE. Cookie không nằm trên địa chỉ nên không lộ kiểu đó.' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14;
    k.platform(8.7, 4.5, '#e9d8ba', Y);
    // Gian quà của trang lạ: mái sọc, vòng quay, nút to
    const parts = [[G.box(2.4, .85, .8, .05), C.purple, 0, .43, 0], [G.box(2.55, .09, .95, .03), C.white, 0, .89, 0], [G.box(2.4, 1.6, .07, .02), '#efe4f0', 0, 1.65, -.36], [G.cyl(.045, .045, 1.75, 10), C.white, -1.15, 1.75, .42], [G.cyl(.045, .045, 1.75, 10), C.white, 1.15, 1.75, .42]];
    for (let i = 0; i < 8; i++) parts.push([G.box(.33, .07, 1.05, .02), i % 2 ? '#ffffff' : C.purple, -1.155 + i * .33, 2.68, .08, { rx: .22 }]);
    const booth = k.group(k.build(parts)); booth.position.set(-2.95, Y, -.85);
    const wp = [[G.cyl(.56, .56, .06, 36), C.white, 0, 0, 0, { rx: Math.PI / 2 }], [G.torus(.56, .05), C.yellow, 0, 0, .02], [G.sph(.09, 12), C.yellow, 0, 0, .06]];
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; wp.push([G.cyl(.13, .13, .04, 18), [C.pink, C.sky, C.mint, C.orange][i % 4], Math.cos(a) * .36, Math.sin(a) * .36, .03, { rx: Math.PI / 2 }]); }
    const wheel = k.build(wp); booth.add(wheel); wheel.position.set(-.5, 1.72, -.26);
    const btn = k.build([[G.cyl(.32, .36, .1), C.dark, 0, .05, 0], [G.dome(.27), C.yellow, 0, .09, 0]]); booth.add(btn); btn.position.set(.62, .93, .05);
    const ad = k.sign('Bấm nhận quà!', 1.5, .4, { bg: C.yellow, fg: C.navy }); booth.add(ad); ad.position.set(-.32, .5, .42);
    // Máy giấu: sợi dây từ nút chạy ra sau lưng gian quà
    const box = k.build([[G.box(1, .95, .7, .06), C.dark, 0, .48, 0], [G.box(.76, .07, .3, .02), '#1f2926', 0, .95, .1], [G.sph(.05, 10), C.red, .34, .7, .36, { f: 'glow' }]]); box.position.set(-.95, Y, -1.4);
    const rope = k.path([[-2.33, 1.05, -1], [-1.8, 1.25, -1.1], [-1.5, .85, -1.25], [-1.25, .75, -1.3]]); k.pipe(rope, { color: C.red, r: .035 });
    // Trang thật của Tủ Nhỏ, trong điện thoại của An
    const ph = k.build([[G.box(1.15, 1.75, .14, .1), C.dark, 0, .9, 0], [G.box(1, 1.55, .03, .05), '#fbf7ec', 0, .9, .07, { f: 'glow' }], [G.box(1, .26, .035, .02), C.mint, 0, 1.54, .07, { f: 'glow' }]]); ph.position.set(-.2, Y, 1.25); ph.rotation.y = -.12; ph.scale.setScalar(1.12);
    const nm = k.sign('Tủ Nhỏ', .7, .22, { bg: 'none', fg: '#ffffff' }), paper = k.sign('', .98, .74, { bg: 'none', fg: C.navy }), send = k.sign('Chuyển', .66, .24, { bg: C.yellow, fg: C.navy }); ph.add(nm, paper, send); nm.position.set(0, 1.54, .095); paper.position.set(0, .98, .095); send.position.set(0, .4, .095);
    // An và vòng tay. Bản sao của vòng bay theo phiếu, như trình duyệt tự gắn cookie
    const an = k.person(C.pink, { hair: '#4b2f2a' }), ring = () => k.mesh(G.torus(.25, .055), C.mint, { emissive: C.mint, glow: .55 }), worn = ring(), copy = ring(); worn.rotation.x = Math.PI / 2; worn.position.y = .4; an.add(worn);
    const AT = [-1.55, 1.15], put = () => { an.position.set(AT[0], Y, AT[1]); an.rotation.y = .25; };
    // Quầy của hãng, dãy tủ, tủ 12 màu vàng
    const desk = k.build([[G.box(1.8, .85, .65, .06), C.white, 0, .43, 0], [G.box(1.95, .09, .8, .03), C.wood, 0, .89, 0]]); desk.position.set(1.55, Y, .95);
    const rule = k.sign('', 1.62, .46, { bg: C.mint, fg: '#ffffff' }); desk.add(rule); rule.position.set(0, .45, .34);
    const clerk = k.person(C.mint, { hat: 'cap', hatColor: C.blue }); clerk.position.set(1.55, Y + .3, .3);
    const bp = [[G.box(2.5, 2.1, .75, .06), C.blue, 0, 1.05, 0]], cell = i => [-.9 + (i % 4) * .6, 1.72 - (i / 4 | 0) * .66];
    for (let i = 0; i < 11; i++) { const [x, y] = cell(i); bp.push([G.box(.53, .58, .05, .03), C.sky, x, y, .38], [G.box(.05, .14, .05, .01), C.white, x + .17, y, .42]); }
    const [lx, ly] = cell(11); bp.push([G.box(.53, .58, .03, .02), '#33424f', lx, ly, .375], [G.box(.3, .28, .08, .02), C.wood, lx, ly - .12, .4]);
    const bank = k.group(k.build(bp)); bank.position.set(2.85, Y, -1.2);
    const door = k.build([[G.box(.53, .58, .05, .03), C.yellow, -.265, 0, 0], [G.box(.05, .14, .05, .01), C.white, -.44, 0, .04]]); bank.add(door); door.position.set(lx + .265, ly, .45);
    const tag = k.sign('', 1.75, .46, { bg: C.yellow, fg: C.navy }); bank.add(tag); tag.position.set(0, 2.36, .2);
    // Phiếu bay
    const form = k.sign('', 1.65, .95, { bg: C.paper, fg: C.navy }), res = k.sign('Đã chuyển\nxong', 1.3, .7, { bg: C.white, fg: C.navy });
    const P0 = [-.8, 1.85, -1.1], P1 = [-.2, 2.55, 1.35], END = [1.55, 1.8, 1.25], bad = k.path([P0, END], { lift: .75 }), good = k.path([P1, END], { lift: .5 }), back = k.path([END, [-2.9, 2, -.2]], { lift: .9 }), v = new THREE.Vector3();
    // Màn hẹp: vật nào có chữ sẵn hay quá rõ thì bỏ nhãn cho thoáng, bấm vào vẫn giải thích
    const wide = innerWidth > 600, stop = k.label([-.45, 2.95, .5], wide ? 'Trình duyệt giữ lại, không cho đọc' : 'Trình duyệt giữ lại', { tone: 'yel' }).show(false);

    let mode = 'none', withBand = false;
    k.explain(booth, 'Trang lạ', 'nhìn thì là trang quà. Có trang còn gửi phiếu ngay lúc mở, khỏi cần bấm.', { y: 2.95 });
    const hint = k.explain(box, 'Dây giấu sau nút', 'nút quà thật ra kéo ra một phiếu gửi sang Tủ Nhỏ.', { y: 1.12 });
    k.explain(an, 'An', () => mode === 'site' ? 'vòng tay chỉ đi theo khi An bấm ở trang của hãng.' : 'đang đăng nhập Tủ Nhỏ. Phiếu nào gửi tới hãng cũng tự kèm vòng tay.', { y: -.4, z: .1 }).show(wide);
    k.explain(ph, 'Trang thật', () => mode === 'code' ? 'mỗi phiếu in sẵn một mã riêng, trang lạ không đọc được.' : 'nơi An thật sự muốn bấm chuyển tủ.', { y: -.32, z: .1 }).show(wide);
    k.explain(desk, 'Máy chủ', () => mode === 'code' ? 'xem vòng tay, rồi so mã trên phiếu với mã đã in cho An.' : 'chỉ xem vòng tay. Thấy đúng vòng là làm theo.', { y: wide ? -.36 : -.6, z: .3 });
    k.explain(bank, 'Dãy tủ', 'tủ 12 đang có đồ của An. Đổi chủ là người khác mở được.', { y: 2.75 }).show(wide);
    const owner = (n, c, tone) => { tag.set('Tủ 12: ' + n, c || C.yellow, c ? '#ffffff' : C.navy); k.stat('own', n, tone); };
    const reset = () => { put(); form.visible = res.visible = copy.visible = withBand = false; for (const o of [form, res, worn, send]) o.scale.setScalar(1); clerk.position.y = Y + .3; stop.show(false); door.rotation.y = 0; btn.scale.y = 1; paper.set(mode === 'code' ? 'Tủ 12\ncho Bình\nmã K7F2' : 'Tủ 12\ncho Bình'); owner('An'); k.stat('band', 'Trên tay An'); k.stat('ans', 'Đang chờ'); };
    const follow = () => { if (withBand) copy.position.set(form.position.x - .88, form.position.y - .42, form.position.z + .04); };
    const fly = async (path, o, to, ms) => { o.visible = true; await k.tween(ms, t => { path.at(t * to, v); o.position.copy(v); if (o === form) follow(); }); };
    // Vòng tay bay từ tay An tới phiếu; giữ yên thì chỉ nhích rồi về
    const attach = async () => { const a = [an.position.x, Y + .4, an.position.z + .1], b = [form.position.x - .88, form.position.y - .42, form.position.z + .04]; copy.visible = true; await k.tween(620, t => { copy.position.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * .5, a[2] + (b[2] - a[2]) * t); copy.rotation.x = Math.PI / 2 * (1 - t); }); withBand = true; k.stat('band', 'Đi theo phiếu'); };
    const refuse = async text => { k.stat('ans', 'Trả lại', 'good'); form.set(text, C.gray, C.navy); k.puff(END, { color: C.gray, n: 10 }); await k.wait(700); withBand = false; copy.visible = false; await k.move(form, { x: .7, y: .5, z: 2.1, s: .4 }, 480, k.ease.in); form.visible = false; };
    const gift = () => k.run(async () => {
      reset(); k.note('An đang đăng nhập Tủ Nhỏ, ghé trang lạ và bấm “Nhận quà”.'); await k.hop(an, { x: -1.75, z: .4 }, .35, 450); k.tween(900, t => { wheel.rotation.z = -t * 9; }, k.ease.out); await k.tween(320, t => { btn.scale.y = 1 - Math.sin(t * Math.PI) * .5; }, k.ease.lin);
      await k.send(rope, { color: C.red, speed: 3.6, size: .1 }); form.set(mode === 'code' ? 'Chuyển tủ 12\ncho: Người lạ\nmã: (trống)' : 'Chuyển tủ 12\ncho: Người lạ'); form.position.set(P0[0], 1.1, P0[2]); form.visible = true; k.note('Sau nút có dây: một phiếu “Chuyển tủ 12” chui ra.'); await k.move(form, { y: P0[1] }, 420, k.ease.back); await k.wait(650);
      if (mode === 'site') { k.note('Phiếu do trang khác nhờ gửi, nên vòng tay ở yên trên tay An.', 'good'); k.stat('band', 'Ở yên', 'good'); await k.tween(620, t => worn.scale.setScalar(1 + Math.sin(t * Math.PI) * .55)); }
      else { k.note(mode === 'code' ? 'Vòng tay vẫn tự đi theo. Nhưng trang lạ không biết mã nên để trống.' : 'Trình duyệt tự gắn vòng tay của An vào phiếu.'); await attach(); await k.wait(350); }
      await fly(bad, form, 1, 1150); k.hop(clerk, {}, .15, 300);
      if (mode === 'site') { await refuse('Ai gửi đây?\nTrả lại'); k.note('Phiếu không có vòng tay: quầy không biết là ai nên không làm.', 'good'); return; }
      if (mode === 'code') { await refuse('Thiếu mã\nTrả lại'); k.note('Đúng vòng tay mà thiếu mã: quầy không làm. Tủ 12 vẫn của An.', 'good'); return; }
      k.note('Quầy thấy vòng tay thật nên tưởng An nhờ.'); await k.wait(600); form.visible = copy.visible = withBand = false; k.stat('ans', 'Làm theo', 'bad'); owner('Người lạ', C.red, 'bad'); k.puff([3.75, .9, -.5], { color: C.red, n: 12 }); await k.tween(480, t => { door.rotation.y = t * 1.9; }); k.note('Tủ 12 đổi chủ. An không hề hay biết.', 'bad'); await k.wait(900);
      await fly(back, res, .5, 750); stop.show(true); k.note('Trang lạ không đọc được trả lời. Nhưng lệnh thì đã làm xong rồi.', 'bad'); await k.wait(700); await k.move(res, { y: .3, s: .3 }, 420, k.ease.in); res.visible = false;
    });
    const own = () => k.run(async () => {
      reset(); k.note('An mở trang thật của hãng, tự chuyển tủ 12 cho Bình.'); await k.hop(an, { x: -1.2, z: 1.5 }, .5, 650); await k.tween(300, t => send.scale.setScalar(1 - Math.sin(t * Math.PI) * .2), k.ease.lin);
      form.set(mode === 'code' ? 'Chuyển tủ 12\ncho: Bình\nmã: K7F2' : 'Chuyển tủ 12\ncho: Bình'); form.position.set(...P1); form.visible = true; await k.wait(300); k.note(mode === 'code' ? 'Vòng tay đi theo, và mã đã in sẵn trong phiếu.' : 'Phiếu đi từ trang của hãng nên vòng tay đi theo.'); await attach(); await k.wait(300); await fly(good, form, 1, 950); await k.wait(350);
      form.visible = copy.visible = withBand = false; k.stat('ans', 'Làm theo', 'good'); owner('Bình', C.mint, 'good'); k.puff([3.75, .9, -.5], { color: C.mint, n: 12 });
      k.note(mode === 'none' ? 'Chạy tốt. Nhưng quầy không phân biệt được phiếu này với phiếu của trang lạ.' : 'An tự bấm thì vẫn chuyển được như thường.', mode === 'none' ? '' : 'good');
    });
    const setMode = m => { mode = m; rule.set(m === 'code' ? 'Xem vòng tay\nvà mã in sẵn' : 'Xem vòng tay', C.mint, '#ffffff'); k.run(async () => reset()); };
    k.tap(btn, gift); k.tap(ad, gift); k.tap(send, own); setMode('none');

    return {
      fit: { center: [-.05, 1.35, .1], box: [8.7, 3, 3.8], az: .08, pol: 1.12, tall: { box: [8.2, 2.9, 3.6], az: .02, pol: 1.08 } },
      stats: [['own', 'Chủ tủ 12'], ['band', 'Vòng tay'], ['ans', 'Quầy']],
      controls: [
        { type: 'seg', id: 'mode', options: [['none', 'Chưa chặn'], ['site', 'Vòng tay ở yên'], ['code', 'Mã trong phiếu']], value: 'none' },
        { type: 'btn', id: 'gift', label: 'Nhận quà', main: true },
        { type: 'btn', id: 'own', label: 'An tự chuyển tủ' },
      ],
      hello: 'An đang đăng nhập mà lỡ mở trang lạ. Bấm “Nhận quà” giùm An.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note({ none: 'Vòng tay đi theo mọi phiếu, ai nhờ cũng vậy.', site: 'SameSite: nơi khác nhờ thì vòng tay ở yên. Nhận quà lại xem.', code: 'Quầy đòi thêm mã in trong phiếu của mình. Nhận quà lại xem.' }[v]); } if (id === 'gift') gift(); if (id === 'own') own(); },
      tick(dt, t) { if (hint.on === (form.visible || res.visible)) hint.show(!hint.on); wheel.rotation.z -= dt * .25; an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .025; },
    };
  },
};
