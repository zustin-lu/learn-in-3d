// Tấm vé trong suốt có con dấu ở ga tàu: nơi soát vé tự xem dấu, không gọi về quầy.
export default {
  real: 'Vé có con dấu',
  map: [['Chữ ghi sẵn trên vé', 'Claims: sub, role, exp'], ['Con dấu ép theo từng chữ', 'Chữ ký số (signature)'], ['Mẫu dấu ở nơi soát vé', 'Khóa công khai của nơi phát'], ['Vé trong suốt', 'Payload base64url, ai cũng đọc được']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Vé của bé ghi sẵn tên và giờ hết hạn, có con dấu ép lên trên. Bác soát vé nhìn dấu là biết vé thật, khỏi gọi về quầy hỏi. Ai sửa một chữ thì con dấu không khớp nữa.',
  kid: ['Bé nhặt được vé của bạn thì có đi được không ạ?',
    ['Đi được, vì bác chỉ xem dấu, không xem mặt. Nên vé chỉ dùng vài phút.', '“Vậy bé phải giữ vé thật kỹ!” Đúng, và vé càng ngắn hạn càng đỡ lo.'],
    ['Được, JWT là bearer token nên ai cầm cũng dùng được cho tới khi hết exp.', '“Bia-rơ là bia hả ạ?” Đúng mà khó nghe. Nói “ai cầm vé thì người đó đi” là đủ.'],
    ['Không đi được, vì con dấu tự biết ai mới là chủ thật sự của tấm vé đó.', '“Con dấu có mắt hả ạ?” Không có. Dấu chỉ nói vé chưa bị sửa, không nói ai đang cầm vé.']],
  gaps: [
    ['Bé sửa chữ trên vé thì sao ạ?', 'Con dấu được ép theo đúng từng chữ. Chữ đổi mà dấu cũ thì không khớp, bác soát vé lắc đầu ngay.', 'Chọn “Vé có dấu”, bấm “Sửa vé”.'],
    ['Viết điều bí mật lên vé có được không?', 'Đừng. Vé trong suốt, ai cầm cũng đọc được. Con dấu chống sửa, không chống đọc.', 'Bấm “Đưa vé thật” rồi nhìn người đi ngang.'],
    ['Phát vé rồi mà đổi ý thì đòi lại sao ạ?', 'Khó lắm, vì nơi soát vé không gọi về quầy. Nên vé chỉ dùng được vài phút, hết giờ thì xin vé mới.', 'Bấm “Quầy đòi lại vé”.'],
  ],
  when: ['Nhiều dịch vụ cùng cần biết ai đang gọi', 'Access token ngắn hạn (OAuth), ID token của OIDC', 'Nơi phát vé và nơi soát vé khác nhau'],
  cost: ['Khó thu hồi: vé sống tới đúng giờ hết hạn', 'Vé to hơn mã phiên, và đi kèm từng request', 'Phải lo thay khóa ký và công bố khóa mới'],
  numbers: [['Vé thường cho sống', '5 tới 15 phút'], ['Ngoài chữ ký, còn phải kiểm', 'iss, aud, exp'], ['Chuẩn cần đọc', 'RFC 7519, 8725']],
  say: 'JWT mang sẵn danh tính và được ký, nên mỗi dịch vụ tự kiểm bằng khóa công khai, khỏi hỏi về một chỗ. Đổi lại vé đã phát thì khó thu hồi, nên tôi cho sống 5 tới 15 phút, kèm refresh token. Khi kiểm, tôi cố định thuật toán và soát iss, aud, exp.',
  deep: [
    ['Vì sao phải cố định thuật toán khi kiểm?', 'Ô alg nằm ngay trong vé, tức là do người đưa vé viết. Tin nó thì vé có thể tự khai là không cần ký, hoặc khiến mình dùng nhầm khóa công khai làm khóa bí mật. Nên chốt sẵn thuật toán, khác là từ chối. Nhiều nơi cùng kiểm thì đừng dùng khóa chung kiểu HS256, vì nơi nào kiểm được cũng tự ký được vé.'],
    ['Cần khóa một tài khoản ngay lập tức thì sao?', 'Chữ ký vẫn đúng nên phải có thêm chỗ để hỏi: danh sách chặn theo jti, hoặc số phiên bản của từng người dùng. Có hỏi là mất bớt cái lợi tự kiểm, nên thường chỉ hỏi ở cửa nhạy cảm, còn lại chấp nhận trễ vài phút.'],
    ['Trên web thì cất JWT ở localStorage hay cookie?', 'localStorage thì đoạn mã lạ trong trang đọc được rồi mang đi. Cookie HttpOnly thì không đọc được, nhưng tự đi kèm nên phải chặn CSRF. Tôi nghiêng về cookie, hoặc giữ token ở server phía sau (BFF). Bị XSS thì cách nào cũng thiệt hại.'],
  ],
  quiz: [
    { q: 'Nhân viên nghỉ việc lúc 9:00, JWT của họ hết hạn lúc 9:15. Trong 15 phút đó thì sao?', a: ['Vé vẫn qua cửa, nếu không có danh sách chặn', 'Vé hỏng ngay, vì tài khoản ở quầy đã khóa', 'Vé vẫn còn hạn, nhưng chữ ký sẽ bị báo sai'], ok: 0, why: 'Nơi soát vé chỉ xem chữ ký và giờ hết hạn, không gọi về quầy nên không biết tài khoản đã khóa. Chữ ký vẫn đúng vì vé không ai sửa. Muốn dứt ngay thì phải có danh sách chặn.' },
    { q: 'Token cấp cho dịch vụ báo cáo lại gọi được dịch vụ thanh toán. Thiếu bước kiểm nào?', a: ['Kiểm exp, xem vé còn hạn không', 'Kiểm aud, xem vé dành cho ai', 'Kiểm iat, xem vé phát lúc nào'], ok: 1, why: 'Vé thật, còn hạn, đúng nơi phát, nhưng ghi là dành cho nơi khác. Không xem aud thì vé của cửa này mở được cửa kia. exp và iat chỉ nói về thời gian.' },
    { q: 'Dịch vụ giao hàng cần số căn cước của khách. JWT đi ngang nhiều nơi. Làm sao?', a: ['Ghi thẳng vào vé, vì vé đã có chữ ký', 'Đổi sang base64 rồi hãy ghi vào vé', 'Vé chỉ ghi mã khách, bên kia tự tra'], ok: 2, why: 'Chữ ký chống sửa chứ không giấu nội dung, còn base64 thì ai cũng đổi ngược được. Vé hay nằm lại trong log và trình duyệt, nên chỉ ghi mã rồi tra ở nơi có kiểm quyền. Muốn giấu thật thì phải mã hóa vé (JWE).' },
  ],

  demo(k) {
    const { G, C, THREE } = k, Y = .14, P = Math.PI, SEAL = C.purple;
    k.platform(11.5, 5.2, '#d5d8d6', Y);
    k.build([[G.box(9.4, .04, 1.1, .02), '#ebe3cf', .6, Y + .01, .75], ...Array.from({ length: 12 }, (_, i) => [G.box(.5, .05, .12, .02), C.yellow, -5.1 + i * .93, Y + .01, 2.35])]); // sân ga
    // Quầy phát vé và máy ép dấu
    const booth = k.build([[G.box(2, 1, .9, .08), C.white, 0, .5, 0], [G.box(2.2, .1, 1.05, .04), C.wood, 0, 1.04, 0], [G.box(.1, 1.5, .1, .03), C.wood, -.95, 1.8, -.4], [G.box(.1, 1.5, .1, .03), C.wood, .95, 1.8, -.4], [G.box(2.3, .16, 1.3, .06), C.blue, 0, 2.6, 0],
      [G.box(.62, .1, .55, .03), C.dark, .5, 1.14, .1], [G.box(.1, .85, .1, .02), C.steel, .5, 1.5, -.12], [G.box(.12, .1, .4, .02), C.steel, .5, 1.88, .04], [G.box(1.6, .5, .04, .02), C.sky, 0, .5, .45]]);
    booth.position.set(-4.55, Y, -1.15);
    const press = k.build([[G.cyl(.05, .05, .34, 10), C.steel, 0, .2, 0], [G.cyl(.21, .21, .12, 20), SEAL, 0, 0, 0]]); booth.add(press); press.position.set(.5, 1.58, .14);
    const bs = k.sign('Quầy vé', 1.4, .42, { bg: 'none', size: .28 }); booth.add(bs); bs.position.set(0, .5, .48);
    const seller = k.person(C.mint, { hat: 'cap', hatColor: C.blue }); seller.position.set(-4.95, Y + .35, -1.85); seller.scale.setScalar(1.1);
    // Nơi soát vé: bác soát vé, kính lúp, mẫu dấu
    const guard = k.person(C.blue, { hat: 'cap', hatColor: C.navy }); guard.scale.setScalar(1.25); guard.position.set(3.3, Y, .2); guard.rotation.y = -.5;
    const desk = k.build([[G.box(1.35, .8, .5, .06), C.wood, 0, .4, 0], [G.box(1.45, .08, .6, .03), C.woodDark, 0, .82, 0], [G.box(1.15, .62, .04, .02), C.paper, 0, .42, .26], [G.cyl(.2, .2, .05, 24), SEAL, 0, .42, .29, { rx: P / 2 }], [G.torus(.12, .02), C.white, 0, .42, .32], [G.box(.11, .06, .04, .01), C.white, 0, .42, .31]]);
    desk.position.set(3.2, Y, 1.35);
    const lens = k.build([[G.torus(.42, .06), C.dark], [G.cyl(.4, .4, .02, 28), C.white, 0, 0, 0, { rx: P / 2, f: 'glass' }], [G.box(.1, .55, .1, .03), C.woodDark, .42, -.5, 0, { rz: .7 }]]);
    const lamp = k.mesh(G.sph(.17, 16), C.gray, { emissive: C.gray, glow: .3 }); lamp.castShadow = false; lamp.position.set(3.78, Y + 1, 1.4);
    // Hai cánh cửa và đồng hồ ga
    const bank = k.build([[G.box(2.55, 2.3, .9, .06), C.white, 0, 1.15, 0], [G.box(.84, 1.7, .04, .02), C.dark, -.75, 1, .45], [G.box(.4, .34, .16, .03), C.wood, -.75, .36, .5], [G.box(1.3, 1.95, .04, .02), C.dark, .45, 1.08, .45], ...[0, 1, 2, 3, 4, 5].map(i => [G.box(.32, .3, .16, .03), [C.wood, C.yellow, C.sky][i % 3], .1 + (i % 3) * .36, .3 + (i / 3 | 0) * .34, .5])]);
    bank.position.set(4.4, Y, -1.4);
    const door = (w, h, c, x, t) => { const d = k.build([[G.box(w, h, .07, .03), c, w / 2, h / 2, 0], [G.box(.06, .28, .1, .02), C.white, w - .13, h * .45, .05]]), s = k.sign(t, w * .95, .5, { bg: 'none', size: .24 }); d.add(s); s.position.set(w / 2, h - .42, .045); bank.add(d); d.position.set(x, .13, .5); return d; };
    const mine = door(.86, 1.74, C.pink, -1.18, 'Tủ\ncủa An'), vault = door(1.32, 1.98, C.orange, -.21, 'Kho của\nquản lý');
    const clock = k.build([[G.box(.12, .3, .12, .03), C.steel, 0, 2.4, 0], [G.cyl(.5, .5, .16, 36), C.navy, 0, 3, 0, { rx: P / 2 }], [G.cyl(.43, .43, .02, 36), C.paper, 0, 3, .09, { rx: P / 2 }], ...[0, 1, 2, 3].map(i => [G.box(.04, .1, .02, .005), C.navy, Math.sin(i * P / 2) * .36, 3 + Math.cos(i * P / 2) * .36, .105, { rz: i * P / 2 }]), [G.box(.05, .24, .02, .005), C.navy, -.09, 3.05, .11, { rz: P / 3 }]]); bank.add(clock);
    const hand = k.build([[G.box(.035, .36, .02, .005), C.red, 0, .16, 0]]); clock.add(hand); hand.position.set(0, 3, .13);
    // An cầm tấm vé trong suốt giơ lên cao
    const an = k.person(C.pink, { hair: '#4b2f2a' }); an.scale.setScalar(1.15);
    const ticket = k.build([[G.box(3.5, 2.15, .07, .05), C.sky, 0, 0, 0, { f: 'glass' }], [G.box(3.56, .07, .11, .03), C.blue, 0, 1.07, 0], [G.box(3.56, .07, .11, .03), C.blue, 0, -1.07, 0], [G.box(.07, 2.2, .11, .03), C.blue, -1.75, 0, 0], [G.box(.07, 2.2, .11, .03), C.blue, 1.75, 0, 0], [G.box(.09, .5, .09, .03), C.woodDark, -1.2, -1.3, 0]]);
    const SEE = 'rgba(255,252,240,.62)', line = (y, w, x) => { const s = k.sign('', w, .58, { bg: SEE, size: .37 }); ticket.add(s); s.position.set(x, y, .07); return s; };
    const lName = line(.66, 3.2, 0), lRole = line(0, 3.2, 0), lExp = line(-.66, 2.3, -.45);
    lName.set('Tên: An');
    const half = new THREE.CylinderGeometry(.42, .42, .1, 20, 1, false, 0, P), wax = (d) => { const g = k.build([[half, SEAL, 0, 0, 0, { rx: P / 2, rz: d > 0 ? 0 : P }], [G.box(.04, .84, .1, .01), SEAL, d * .02, 0, 0], [G.torus(.25, .03, P), C.white, 0, 0, .055, { rz: -d * P / 2 }], [G.box(.12, .12, .04, .01), C.white, d * .06, 0, .05]]); ticket.add(g); return g; }, wr = wax(1), wl = wax(-1);
    const pencil = k.build([[G.box(.13, .8, .13, .03), C.yellow, 0, .62, 0], [G.cone(.09, .22, 6), C.wood, 0, .12, 0, { rx: P }], [G.box(.14, .14, .14, .03), C.pink, 0, 1.06, 0]]); pencil.rotation.z = -.5;
    // Người đi ngang đọc được hết
    const passer = k.person(C.orange, { hair: '#6b4a3a' }); passer.scale.setScalar(1.1);
    const bubble = k.sign('“An, khách…”', 1.7, .5, { bg: C.dark, fg: '#fff', size: .26 });

    let mode = 'bare', broken = false, left = 15;
    k.explain(booth, 'Quầy phát vé', () => mode === 'seal' ? 'chỉ quầy có máy ép dấu này (khóa bí mật).' : 'đang phát vé trơn, không có gì chứng minh vé là thật.', { y: 2.85 });
    k.explain(ticket, 'Tấm vé', () => mode === 'seal' ? 'trong suốt nên ai cũng đọc được. Dấu chỉ chống sửa, không giấu chữ.' : 'ai cầm cũng đọc được, và sửa được mà không để lại vết.', { y: 1.2 });
    k.explain(guard, 'Bác soát vé', () => mode === 'seal' ? 'tự so dấu với mẫu trên bàn, không gọi về quầy.' : 'vé ghi gì thì tin nấy, vì không có dấu để so.', { y: 0, z: 2.35, x: -.1 });
    k.explain(desk, 'Mẫu dấu', 'là khóa công khai: dùng để xem dấu, không ép ra dấu mới được.', { y: 1 }).show(false);
    k.explain(bank, 'Tủ và kho', 'khách mở được tủ của mình, quản lý mở được cả kho.', { y: 3.6 });
    k.explain(passer, 'Người đi ngang', 'đọc được hết chữ trên vé. Vì vậy đừng ghi điều bí mật lên đó.', { y: 0, z: 1.05 });

    const stats = () => { k.stat('call', '0 lần', 'good'); k.stat('seal', mode === 'bare' ? 'không có' : broken ? 'không khớp' : 'còn nguyên', mode === 'bare' || broken ? 'bad' : 'good'); k.stat('left', left > 0 ? left + ' phút' : 'hết hạn', left > 0 ? '' : 'bad'); };
    const light = c => { lamp.material.color.set(c); lamp.material.emissive.set(c); lamp.material.emissiveIntensity = c === C.gray ? .3 : .85; };
    const crack = on => { broken = on; wr.position.set(1.42 + (on ? .1 : 0), -.72 - (on ? .1 : 0), .1); wl.position.set(1.42 - (on ? .06 : 0), -.72, .1); wr.rotation.z = on ? -.28 : 0; wl.rotation.z = on ? .14 : 0; k.state(wr, on ? 'hot' : null); k.state(wl, on ? 'hot' : null); stats(); };
    const place = x => { ticket.position.set(x, 2.55, .6); an.position.set(x - 1.2, Y, .75); };
    const role = (t, bg = SEE, fg = C.navy) => lRole.set('Vai: ' + t, bg, fg), exp = (t, bg = SEE, fg = C.navy) => lExp.set('Hết hạn: ' + t, bg, fg);
    const reset = () => {
      left = 15; place(-1.15); an.rotation.y = .5; crack(false); wr.visible = wl.visible = mode === 'seal'; role('khách'); exp('10:15'); hand.rotation.z = 0; light(C.gray); pencil.visible = bubble.visible = false; press.position.y = 1.58;
      for (const d of [mine, vault]) { d.rotation.y = 0; k.state(d, null); } passer.position.set(-4.1, Y, 2); passer.rotation.y = 1.9; lens.position.set(2.45, 1.2, .95); lens.scale.setScalar(1);
    };
    const go = async (ms = 1100) => { const a = ticket.position.x; await k.tween(ms, t => place(a + (.75 - a) * t)); };
    const scan = async () => { await k.move(lens, { x: 2.17, y: 1.83, z: 1.05, s: 1.35 }, 420); await k.move(lens, { x: 1.9, y: 2.55 }, 380); await k.move(lens, { x: 2.17, y: 1.83 }, 380); };
    const verdict = async (ok, d, bad) => { light(ok ? C.mint : C.red); k.move(lens, { x: 2.45, y: 1.2, z: .95, s: 1 }, 400); if (ok) { if (bad) k.state(d, 'hot'); k.puff([4.4 + (d === mine ? -.75 : .45), 1.3, -.6], { color: bad ? C.red : C.mint, n: 12 }); await k.move(d, { ry: -1.9 }, 520, k.ease.out); } else await k.shake(ticket, 520, .07); };
    const write = async (y, fn) => { pencil.visible = true; const x = ticket.position.x; pencil.position.set(x - .7, 2.45 + y, .8); await k.tween(950, t => { pencil.position.x = x - .7 + t * 1.9 + Math.sin(t * 40) * .06; if (t > .5) fn(); }, k.ease.lin); pencil.visible = false; };

    const forge = () => k.run(async () => {
      reset(); k.note('An cầm bút, sửa chữ “khách” thành “quản lý”.'); let done = false;
      await write(0, () => { if (!done) { done = true; role('quản lý', C.yellow); } });
      if (mode === 'seal') { crack(true); k.puff([.27, 1.85, .9], { color: [SEAL, C.white], n: 14 }); k.note('Dấu ép theo từng chữ. Chữ đổi thì dấu không còn khớp.'); await k.wait(1100); }
      await go(); await scan();
      if (mode === 'bare') { k.note('Bác soát vé chỉ biết đọc chữ trên vé…'); await k.wait(350); await verdict(true, vault, true); k.note('Vé ghi “quản lý” là tin. An mở được cả kho.', 'bad'); }
      else { await verdict(false); k.note('Dấu không khớp chữ: từ chối ngay, khỏi gọi về quầy hỏi.', 'good'); }
    });
    const real = () => k.run(async () => {
      reset(); if (mode === 'seal') { k.note('Quầy ép dấu lên vé, theo đúng từng chữ.'); await k.tween(520, t => { press.position.y = 1.58 - Math.sin(t * P) * .28; }); k.puff([.27, 1.85, .9], { color: SEAL, n: 10 }); await k.wait(400); }
      k.note('An đưa vé thật cho bác soát vé.'); await go(); await scan(); await verdict(true, mine);
      if (mode === 'bare') { k.note('Vé thật thì qua. Nhưng vé sửa cũng y hệt, không cách nào biết.', 'bad'); return; }
      k.note('Dấu khớp, còn hạn: mở tủ cho An, không cần gọi về quầy.', 'good'); await k.wait(1500);
      k.note('Dấu chống sửa chứ không giấu chữ: người đi ngang đọc được hết.'); await k.move(passer, { x: -1.9 }, 900); passer.rotation.y = 2.5; bubble.visible = true; bubble.position.set(-1.9, 1.62, 2.1); k.pop(bubble);
    });
    const recall = () => k.run(async () => {
      reset(); k.note('10:00, quầy khóa tài khoản của An. Nhưng vé đã nằm trong tay An.'); await k.shake(seller, 700, .06); await k.wait(700);
      if (mode === 'bare') { k.note('Vé không dấu thì An tự sửa luôn giờ hết hạn.', 'bad'); let d = false; await write(-.66, () => { if (!d) { d = true; exp('23:59', C.yellow); } }); await go(); await scan(); await verdict(true, mine, true); k.note('Muốn dùng tới bao giờ cũng được. Quầy chịu thua.', 'bad'); return; }
      await go(900); await scan(); await verdict(true, mine, true); k.note('Dấu vẫn đúng, vẫn còn hạn: bác soát vé không hay biết gì.', 'bad'); await k.wait(1500);
      await k.tween(1500, t => { hand.rotation.z = -t * P / 2; const l = Math.ceil(15 * (1 - t)); if (l !== left) { left = l; stats(); } mine.rotation.y = -1.9 * Math.max(0, 1 - t * 2.5); }, k.ease.lin); k.state(mine, null);
      exp('10:15', C.red, '#fff'); await verdict(false); k.note('Tới 10:15 vé mới tự hết. Vì vậy chỉ cho vé sống vài phút.', 'good');
    });
    const setMode = m => { mode = m; k.state(press, m === 'seal' ? null : 'ghost'); k.state(desk, m === 'seal' ? null : 'dim'); k.run(async () => reset()); };
    setMode('bare');

    return {
      fit: { center: [0, 1.7, 0], box: [11, 3.9, 4.2], az: .08, pol: 1.13, tall: { center: [0, 1.15, 0], box: [11, 4.1, 3.4], az: .04, pol: 1.08 } },
      stats: [['call', 'Gọi về quầy'], ['seal', 'Con dấu'], ['left', 'Vé còn']],
      controls: [
        { type: 'seg', id: 'mode', options: [['bare', 'Vé không dấu'], ['seal', 'Vé có dấu']], value: 'bare' },
        { type: 'btn', id: 'forge', label: 'Sửa vé', main: true },
        { type: 'btn', id: 'real', label: 'Đưa vé thật' },
        { type: 'btn', id: 'recall', label: 'Quầy đòi lại vé' },
      ],
      hello: 'An muốn vào kho của quản lý. Bấm “Sửa vé” xem có lọt không.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'seal' ? 'Vé có con dấu ép theo từng chữ. Sửa vé lần nữa xem.' : 'Vé trơn, không có gì để biết thật hay giả.'); }
        if (id === 'forge') forge(); if (id === 'real') real(); if (id === 'recall') recall();
      },
      tick(dt, t) { an.children[0].position.y = Math.abs(Math.sin(t * 2.2)) * .03; passer.children[0].position.y = Math.abs(Math.sin(t * 1.7 + 1)) * .03; },
    };
  },
};
