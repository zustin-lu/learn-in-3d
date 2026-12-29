export default {
  real: 'Cổng soát thẻ ở ga',
  map: [['Khay thẻ riêng của từng khách', 'Token bucket theo tài khoản, đối tác'], ['Thẻ tự đầy lại đều đều', 'Refill rate (lượt/giây)'], ['Khay chứa tối đa mấy thẻ', 'Burst: số lượt được dồn'], ['Hết thẻ, mời chờ vài giây', '429 + Retry-After']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Ở cổng, mỗi bạn có một khay thẻ riêng. Đi một lần mất một thẻ, lát sau thẻ tự mọc lại. Cái máy nghịch bấm hoài thì hết thẻ, phải đứng chờ. Các bạn khác vẫn còn thẻ nên vẫn đi được.',
  kid: ['Sao không đuổi cái máy nghịch đi luôn ạ?',
    ['Vì mới nhìn thì nó y như khách thật. Cứ đếm lượt, ai bấm quá tay thì chờ.', '“À, đếm là biết ai bấm hoài!”'],
    ['Vì phải rate limit theo API key trước, vượt quota thì trả 429 cho client.', '“Rết gì ạ?” Đúng, nhưng toàn tên gọi. Kể về cái khay thẻ đi.'],
    ['Vì máy nghịch bấm càng nhiều thì hãng càng đông khách, nên cứ để nó bấm.', '“Thế An đứng chờ hoài ạ?” Nó chiếm hết cổng mà chẳng gửi món nào. Khách thật mới là người bị đẩy ra.']],
  gaps: [
    ['Sao không để cả ga dùng chung một khay?', 'Vì cái máy xài hết thẻ của mọi người. Khách thật tới nơi thì khay đã rỗng, bị mời về oan.', 'Chọn “Theo IP”, bấm “Máy bấm tới”.'],
    ['Sao khay chứa nhiều thẻ, không phải một thẻ thôi?', 'Người thật hay bấm liền mấy cái rồi nghỉ. Có sẵn vài thẻ thì đi luôn, khỏi chờ từng cái.', 'Nhưng to quá cũng dở: chọn “Theo khách”, kéo “Cỡ khay” lên 10, bấm “Máy bấm tới”.'],
    ['Cái máy đổi tên để xin khay mới thì sao?', 'Thì đếm thêm ở chính ngăn tủ: ngăn nào bị bấm sai mã nhiều quá thì nghỉ một lát, ai bấm cũng vậy.'],
  ],
  when: ['API mở ra ngoài: app, web, đối tác', 'Chỗ dễ bị thử từng mã: mở tủ, đăng nhập, gửi tin nhắn', 'Việc nặng hoặc tốn tiền mỗi lần gọi'],
  cost: ['Đặt chặt quá thì chặn nhầm khách thật lúc đông', 'Nhiều máy chủ phải đếm chung, thường ở Redis, thêm chừng 1 ms (ước lượng)', 'Chỗ đếm hỏng thì phải chọn: cho qua hết hay chặn hết'],
  numbers: [['Mã trả về khi hết lượt', '429'], ['Lọt tối đa trong 60 giây (khay 5, hồi 1/giây)', '65 lượt'], ['Mã 4 số, cho thử 1 lượt/giây, cầm cự', '< 3 giờ']],
  say: 'Tôi đặt token bucket ở cổng API, mỗi tài khoản hay đối tác một khay, đếm chung trong Redis: cho dồn một ít, lâu dài giữ nhịp đều, hết thì trả 429 kèm Retry-After. IP chỉ là lớp ngoài vì nhiều người chung một IP. Chỗ nhập mã thì đếm thêm theo chính ngăn tủ. Đánh đổi: chặt quá là chặn nhầm khách thật.',
  deep: [
    ['Đếm theo khóa API, tài khoản hay IP?', 'Khóa API cho biết là đối tác nào, nhưng cộng chung mọi khóa của họ, kẻo xin thêm khóa là thêm lượt. Người đã đăng nhập thì đếm theo tài khoản. IP chỉ dùng khi chưa biết là ai và phải để rộng: cả ga hay cả một nhà mạng có thể chung một IP, còn kẻ xấu thì có hàng nghìn IP. IP đọc từ X-Forwarded-For chỉ tin được phần do proxy của mình ghi.'],
    ['Con bot đổi khóa, đổi IP liên tục thì sao?', 'Đếm theo cả thứ đang bị nhắm tới: ngăn 12 sai 5 lần thì phải nghỉ, dù ai gọi. Chỗ dễ sai: kẻ xấu cố tình bấm sai để khóa ngăn của người khác, nên chỉ nghỉ ngắn rồi tăng dần, và cho chủ ngăn một đường mở khác.'],
    ['Nhiều máy chủ cùng đếm thì sai ở đâu?', 'Đọc số thẻ rồi mới trừ là hai bước, hai máy đọc cùng lúc thì cùng cho qua. Phải gộp thành một bước trong Redis, thường bằng Lua script. Redis chết thì phần lớn API nên cho qua và đếm tạm trong từng máy, riêng chỗ nhập mã thì nên chặn, hoặc đếm tạm trong database.'],
  ],
  quiz: [
    { q: 'Giờ tan tầm, cả một chung cư báo app trả 429 dù mỗi người chỉ bấm một hai lần. Bạn đang đếm theo IP. Vì sao?', a: ['Cả tòa ra mạng bằng một IP nên chung khay', 'Khách bấm quá nhanh so với hạn mức đã đặt', 'Redis đếm chậm nên chặn nhầm vài lượt đầu'], ok: 0, why: 'Nhiều máy sau một bộ định tuyến thường chỉ có một IP công khai, nên xài chung một khay. Mỗi người mới bấm một hai lần nên không phải họ quá tay, còn Redis chậm thì làm trễ chứ không trừ thêm thẻ.' },
    { q: 'Khay chứa 5 thẻ, mỗi giây đầy thêm 1, đang đầy. Con bot gọi 10 lượt mỗi giây trong 10 giây. Lọt khoảng bao nhiêu?', a: ['Khoảng 10 lượt', 'Khoảng 50 lượt', 'Khoảng 15 lượt'], ok: 2, why: '5 thẻ có sẵn cộng 1 thẻ mỗi giây trong 10 giây. Đoán 10 là quên phần để dành, đoán 50 là tưởng khay đầy lại cả 5 thẻ mỗi giây.' },
    { q: 'Hàng nghìn app cùng nhận 429 kèm “Retry-After: 8”. App nên làm gì?', a: ['Gửi lại ngay, gửi tới khi nào được thì thôi', 'Chờ 8 giây cộng chút ngẫu nhiên rồi gửi lại', 'Chờ đúng 8 giây rồi tất cả cùng gửi lại'], ok: 1, why: 'Gửi lại ngay chỉ tốn thêm lượt bị chặn. Tất cả chờ đúng 8 giây thì lại ùa tới cùng một nhịp. Cộng chút ngẫu nhiên thì lượt gọi rải ra.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, GX = 1.35, SP = .335, CAP = 12, MAX = 10, BELT = Y + .72;
    k.platform(11.6, 5, '#e9e1cf', Y);
    // Đồ đứng yên gộp một lưới: vạch vàng, băng thẻ, nhà tủ, hành lý, bệ nút
    const x0 = GX - .45 - CAP * SP, AT = [[-4.4, 1.6], [-1.85, 1.6], [-4.1, -.45]], BOT = 2, WX = 4.05;
    k.build(() => {
      const p = [[G.box(11.2, .03, .3, .01), C.yellow, 0, Y + .01, 2.2], [G.box(GX - x0, .16, .62, .05), C.steel, (GX + x0) / 2 - .2, Y + .36, 0], [G.box(GX - x0 - .1, .04, .5, .01), C.dark, (GX + x0) / 2 - .2, Y + .45, 0], [G.box(3, 2.5, .7, .08), C.white, WX, Y + 1.25, -1.05], [G.box(3.1, .14, .8, .04), C.mint, WX, Y + 2.55, -1.05],
        [G.box(.42, .52, .26, .06), C.orange, -4.95, Y + .29, 1.62], [G.torus(.1, .02), C.dark, -4.95, Y + .58, 1.62], [G.box(.44, .44, .44, .05), C.wood, -1.28, Y + .22, 1.62], [G.cyl(.24, .3, .62), C.white, AT[BOT][0], Y + .31, AT[BOT][1]], [G.cyl(.2, .2, .12), C.red, AT[BOT][0], Y + .67, AT[BOT][1]]];
      for (let i = 0; i < 4; i++) p.push([G.box(.12, .32, .5, .03), C.dark, x0 + .3 + i * 1.2, Y + .16, 0]);
      return p;
    });
    const gate = k.build([[G.box(1.05, 1.5, .42, .1), C.blue, 0, .75, -.66], [G.box(1.05, .72, .42, .1), C.blue, 0, .36, .66], [G.box(.9, .06, .3, .02), C.white, 0, .74, .66], [G.box(.3, .3, .02, .01), C.mint, 0, 1.24, -.44, { f: 'glow' }], [G.box(.7, .16, .02, .01), C.white, 0, .42, .88]]);
    gate.position.set(GX, Y, 0);
    const spin = k.build([0, 1, 2].map(i => [G.cyl(.05, .05, .66, 10), C.yellow, 0, Math.cos(i * 2.094) * .33, Math.sin(i * 2.094) * .33, { rx: i * 2.094 }])); spin.position.set(GX, Y + .74, 0);
    // Dãy tủ: 12 ngăn
    const top = k.sign('TỦ NHỎ', 1.7, .42, { bg: C.mint, fg: '#fff' }); top.position.set(WX, Y + 2.86, -.9);
    const doors = k.many(() => [[G.box(.62, .68, .07, .04), '#ffffff', 0, 0, 0], [G.box(.07, .16, .05, .02), '#5b6964', .2, 0, .05]], 12, { name: 'c4locker' }), DX = i => 3.03 + (i % 4) * .68, DY = i => Y + .5 + (i / 4 | 0) * .76, hot = new Float32Array(12), HOME = [6, 9];
    const door = (i, open) => { if (open) doors.set(i, DX(i) - .28, DY(i), -.42, 1, -1.15).color(i, C.mint); else doors.set(i, DX(i), DY(i), -.68, 1, 0).color(i, C.sky); };
    // Kệ khay thẻ: mỗi hàng một khay
    const RX = -1.6, RZ = -1.6, ROW = [3.36, 2.69, 2.02], TX = i => RX - 1.13 + i * .37;
    const rack = k.build([[G.box(5, 2.16, .14, .08), C.wood, 0, 2.69, -.1], [G.box(.14, 1.8, .14, .04), C.woodDark, -2.1, .9, -.1], [G.box(.14, 1.8, .14, .04), C.woodDark, 2.1, .9, -.1]]); rack.position.set(RX, Y, RZ);
    const lanes = k.many(G.box(4.8, .58, .1, .06), 3, { color: '#57483a' }), used = [false, false, false];
    const names = ['An', 'Bình', 'Máy bấm'].map((n, i) => { const s = k.sign(n, 1.1, .46, { bg: 'none', fg: '#fdf3dc' }); s.position.set(RX - 1.84, Y + ROW[i], RZ + .09); return s; });
    const same = k.sign('An, Bình, máy bấm ra mạng cùng một IP', 4.5, .46, { bg: 'none' }); same.position.set(RX, Y + ROW[0], RZ + .06);
    const slots = k.many(() => [[G.cyl(.16, .16, .03, 20), '#3f342a', 0, 0, 0, { rx: Math.PI / 2 }]], 3 * MAX, { name: 'c4slot', shadow: false }), chips = k.many(() => [[G.cyl(.16, .16, .08, 20), C.yellow, 0, 0, 0, { rx: Math.PI / 2 }], [G.cyl(.1, .1, .1, 16), '#f7dc9a', 0, 0, 0, { rx: Math.PI / 2 }]], 3 * MAX, { name: 'c4chip' });
    // Khách và máy bấm
    const who = [k.person(C.pink, { hair: '#4b2f2a' }), k.person(C.sky)];
    who.forEach((p, i) => { p.position.set(AT[i][0], Y, AT[i][1]); p.rotation.y = .5; });
    const robo = k.build([[G.box(.95, .22, .7, .1), C.dark, 0, .13, 0], [G.box(.72, .72, .56, .12), C.purple, 0, .62, 0], [G.box(.82, .5, .6, .14), C.dark, 0, 1.28, 0], [G.box(.62, .22, .03, .02), '#1c2422', .04, 1.3, .3], [G.sph(.07, 10), C.red, -.12, 1.3, .32, { f: 'glow' }], [G.sph(.07, 10), C.red, .2, 1.3, .32, { f: 'glow' }], [G.cyl(.02, .02, .3, 8), C.steel, 0, 1.66, 0], [G.sph(.07, 10), C.red, 0, 1.84, 0, { f: 'glow' }]]);
    robo.position.set(-4.95, Y, -.55); robo.rotation.y = .25;
    const arm = k.build([[G.box(.75, .14, .14, .05), C.steel, -.36, .3, -.03], [G.cyl(.07, .09, .34, 12), C.steel, 0, .16, 0]]); arm.position.set(AT[2][0], Y + .92, AT[2][1]);

    let mode = 'off', size = 5, rate = 1, bot = 0, next = 0, gt = 0, turn = 0, inn = 0, pass = 0, no = 0, kick = 0, dn = 0;
    const N = 44, cards = k.many(new k.THREE.BoxGeometry(.25, .44, .06), N), P = Array.from({ length: N }, () => ({ st: 0, w: 0, x: 0, y: 0, z: 0, ax: 0, az: 0, t: 0, d: 0, late: false })), line = [], tok = [5, 5, 5], shown = [-1, -1, -1], wait = [-1, -1], cl = [C.pink, C.sky, C.red];
    const drop = ROW.map(y => k.path([[RX, Y + y, RZ + .2], [x0 + .1, BELT + .3, 0]], { lift: .3 }));
    const lb = [k.explain(who[0], 'An', 'khách thật, chỉ cần một lượt để mở ngăn đang gửi đồ.', { y: -.55 }), k.explain(who[1], 'Bình', 'khách thật, đang dùng chung Wi-Fi của ga với máy bấm.', { y: -.55 }), k.explain(robo, 'Máy bấm', 'con bot thử mã mở tủ, 7 lượt mỗi giây, không biết mệt.', { y: 2.1 })];
    const rl = k.explain(rack, 'Kệ khay thẻ', () => mode === 'off' ? 'chưa dùng, ai bấm bao nhiêu cũng được vào hàng.' : `mỗi khay ${size} thẻ, mỗi giây đầy thêm ${rate}. Đi một lượt mất một thẻ.`, { y: 3.95 });
    k.explain(gate, 'Cổng xoay', 'sức có hạn, mỗi giây chỉ cho qua 2 lượt.', { y: 1.7 }); k.tap(doors.mesh, () => k.note('Dãy tủ: ngăn nháy đỏ là vừa bị bấm sai mã.'));
    const lane = w => mode === 'ip' ? 1 : w;
    const stats = () => { k.stat('in', inn + '/2', inn === 2 ? 'good' : dn ? 'bad' : ''); k.stat('bot', pass, pass > 12 ? 'bad' : ''); k.stat('no', no); };
    const layout = () => {
      for (let r = 0; r < 3; r++) { const on = mode === 'key' || mode === 'ip' && r === 1; used[r] = names[r].visible = on; lanes.set(r, RX, Y + ROW[r], RZ + .02, on ? 1 : 0); tok[r] = Math.min(tok[r], size); shown[r] = -1; for (let i = 0; i < MAX; i++) { slots.set(r * MAX + i, TX(i), Y + ROW[r], RZ + .09, on && i < size ? 1 : 0); chips.hide(r * MAX + i); } }
      same.visible = mode === 'ip'; names[1].set(mode === 'ip' ? 'IP của ga' : 'Bình'); k.state(rack, mode === 'off' ? 'dim' : null); rl.text(mode === 'off' ? 'Chưa đếm lượt' : mode === 'ip' ? 'Cả ga chung một khay' : 'Mỗi khách một khay');
    };
    const reset = () => { bot = next = gt = inn = pass = no = kick = dn = 0; line.length = 0; tok.fill(size); shown.fill(-1); wait.fill(-1); P.forEach((p, i) => { p.st = 0; cards.hide(i); }); hot.fill(0); for (let i = 0; i < 12; i++) door(i); lb[0].text('An').cls(''); lb[1].text('Bình').cls(''); lb[2].text('Máy bấm').cls(''); who.forEach(p => k.state(p, null)); arm.position.y = Y + .92; stats(); };
    const send = w => { const p = P.find(p => !p.st); if (!p) return; p.st = 1; p.w = w; p.t = 0; p.late = false; p.ax = AT[w][0] + .2; p.az = AT[w][1]; cards.color(P.indexOf(p), cl[w]); };
    const fail = (w, t) => { dn++; wait[w] = -1; lb[w].text(t).cls('hot'); k.state(who[w], 'hot'); stats(); };
    // Thẻ tới đầu băng: soát khay trước, còn thẻ mới cho lên băng
    const arrive = (p, i) => {
      const w = p.w;
      if (mode !== 'off') {
        if (tok[lane(w)] < 1) { p.st = 4; p.t = 0; no++; cards.color(i, C.red); if (w === BOT) { kick = .6; if (lb[BOT].el.textContent !== '429') { lb[BOT].text('429').cls('hot'); k.note(`Máy bấm hết thẻ: 429, Retry-After ${Math.ceil(1 / rate)} giây.`); } } else { fail(w, '429 oan'); k.note('Máy bấm xài hết thẻ của cả ga, khách thật cũng bị 429.', 'bad'); } stats(); return; }
        tok[lane(w)]--; k.send(drop[lane(w)], { color: C.yellow, speed: 9, size: .12 });
      }
      if (line.length >= CAP) { if (w !== BOT) fail(w, 'Hết chỗ'); p.st = 0; cards.hide(i); return; }
      p.st = 2; p.x = x0; line.push(i);
      if (w !== BOT) { wait[w] = 0; const n = line.length - 1; k.note(n > 5 ? `${w ? 'Bình' : 'An'} phải đứng sau ${n} lượt của máy bấm.` : `${w ? 'Bình' : 'An'} còn thẻ nên được vào hàng ngay.`, n > 5 ? 'bad' : 'good'); }
    };
    const go = () => k.run(async () => {
      reset(); bot = 5.6; k.note('Máy bấm thử mã mở tủ, 7 lượt mỗi giây.');
      await k.wait(1700); send(0); await k.wait(1000); send(1); await k.wait(2900); await k.wait(1500);
      if (inn === 2) k.note(`Hai khách mở được tủ. Máy bấm chỉ lọt ${pass} lượt.`, 'good');
      else k.note(mode === 'off' ? 'Máy bấm chiếm hết cổng. Khách thật chờ không nổi, bỏ về.' : mode === 'ip' ? 'Đếm theo IP: một máy phá, cả ga bị chặn oan.' : 'Cho nhiều thẻ quá thì máy bấm vẫn chen hết cổng.', 'bad');
    });
    const setMode = m => { mode = m; layout(); k.run(async () => reset()); };
    setMode('off');

    return {
      fit: { center: [-.05, 1.8, 0], box: [11.2, 3.7, 4], az: .1, pol: 1.1, tall: { box: [11.1, 3.7, 3.4], az: .07, pol: 1.05 } },
      stats: [['in', 'Khách vào được'], ['bot', 'Máy bấm lọt'], ['no', 'Chặn (429)']],
      controls: [
        { type: 'seg', id: 'mode', label: 'Đếm theo gì', options: [['off', 'Chưa đếm'], ['ip', 'Theo IP'], ['key', 'Theo khách']], value: 'off' },
        { type: 'btn', id: 'go', label: 'Máy bấm tới', main: true },
        { type: 'range', id: 'size', label: 'Cỡ khay', min: 2, max: MAX, value: 5 },
        { type: 'range', id: 'rate', label: 'Đầy lại mỗi giây', min: 1, max: 6, value: 1 },
      ],
      hello: 'An và Bình sắp mở tủ. Bấm “Máy bấm tới” xem họ có vào được không.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'off' ? 'Không ai đếm. Ai bấm nhanh thì chiếm cổng.' : v === 'ip' ? 'Cả ga chung Wi-Fi nên chung một IP, tức là chung một khay.' : 'Mỗi khách một khay, đếm theo tài khoản hoặc đối tác. Thử lại xem.'); }
        if (id === 'go') go();
        if (id === 'size') { size = v; for (let i = 0; i < 3; i++) if (!bot) tok[i] = v; layout(); k.note(`Khay ${v} thẻ: được bấm dồn tối đa ${v} lượt một lúc.`); }
        if (id === 'rate') { rate = v; k.note(`Về lâu dài mỗi khay đi được tối đa ${v} lượt mỗi giây.`); }
      },
      tick(dt, t) {
        if (bot > 0) { bot -= dt; next -= dt; if (next <= 0) { next += .14; send(BOT); } arm.position.y = Y + .82 + Math.abs(Math.sin(t * 22)) * .16; }
        if (mode !== 'off') for (let r = 0; r < 3; r++) {
          if (!used[r]) continue;
          tok[r] = Math.min(size, tok[r] + dt * rate); if (tok[r] === shown[r]) continue; shown[r] = tok[r]; const f = Math.floor(tok[r]);
          for (let i = 0; i < size; i++) chips.set(r * MAX + i, TX(i), Y + ROW[r], RZ + .13, i < f ? 1 : i === f ? (tok[r] - f) * .8 : 0);
        }
        gt -= dt;
        if (gt <= 0 && line.length && P[line[0]].x > GX - .5) {
          const i = line.shift(), p = P[i]; gt = .5; turn = .3; p.st = 3; p.t = 0; p.ax = p.x; p.d = p.w === BOT ? (i * 5 + 1) % 12 : HOME[p.w]; if (p.w === BOT && (p.d === 6 || p.d === 9)) p.d++;
          if (p.w === BOT) { pass++; stats(); }
        }
        if (turn > 0) { turn -= dt; spin.rotation.x -= dt * 7; }
        for (let j = 0; j < 2; j++) if (wait[j] >= 0) { wait[j] += dt; if (wait[j] > 3) { for (let q = 0; q < line.length; q++) if (P[line[q]].w === j) { P[line[q]].late = true; cards.color(line[q], C.steel); } fail(j, 'Bỏ về'); } }
        if (kick > 0) { kick -= dt; if (kick <= 0) lb[BOT].text('Máy bấm').cls(''); }
        for (let i = 0; i < N; i++) {
          const p = P[i]; if (!p.st) continue; let s = 1; p.t += dt;
          if (p.st === 1) { const q = Math.min(1, p.t / .45); p.x = p.ax + (x0 - p.ax) * q; p.z = p.az * (1 - q); p.y = Y + .95 + (BELT - Y - .95) * q + Math.sin(q * 3.14) * .55; if (q === 1) { p.y = BELT; p.z = 0; arrive(p, i); if (!p.st) continue; } }
          else if (p.st === 2) { const e = GX - .45 - line.indexOf(i) * SP; p.x = Math.min(e, p.x + dt * 5); }
          else if (p.st === 3) {
            const q = Math.min(1, p.t / .6); p.x = p.ax + (DX(p.d) - p.ax) * q; p.z = -.5 * q; p.y = BELT + (DY(p.d) - BELT) * q + Math.sin(q * 3.14) * .3; s = 1 - q * .3;
            if (q === 1) { p.st = 0; cards.hide(i); if (p.w === BOT) { hot[p.d] = .35; doors.color(p.d, C.red); } else if (!p.late) { wait[p.w] = -1; inn++; door(p.d, true); lb[p.w].text(p.w ? 'Bình: xong' : 'An: xong').cls('good'); k.puff([DX(p.d), DY(p.d), -.3], { color: C.mint, n: 9 }); stats(); } continue; }
          } else { const q = Math.min(1, p.t / .55); p.x = x0 + (AT[p.w][0] - .1 - x0) * q; p.z = (AT[p.w][1] + .5) * q; p.y = BELT + Math.sin(q * 3.14) * .75 - q * .4; s = 1 - q * .6; if (q === 1) { p.st = 0; cards.hide(i); continue; } }
          cards.set(i, p.x, p.y, p.z, s, 0);
        }
        for (let i = 0; i < 12; i++) if (hot[i] > 0) { hot[i] -= dt; if (hot[i] <= 0) doors.color(i, C.sky); }
        k.live = bot > 0 || line.length > 0;
      },
    };
  },
};
