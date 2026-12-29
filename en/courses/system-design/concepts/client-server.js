export default {
  real: 'Quán trà',
  map: [['Khách đứng gọi món', 'Client (trình duyệt, app)'], ['Tờ order', 'Request'], ['Quầy pha', 'Server'], ['Ly trà đưa ra', 'Response']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Điện thoại của bé là người khách, nó chỉ biết gọi món. Ở xa có một cái quầy nhận phiếu, pha xong thì đưa lại. Không có quầy thì gọi mấy cũng không có trà.',
  kid: ['Sao điện thoại không tự làm luôn mà phải hỏi chỗ khác ạ?',
    ['Vì sổ đơn và giá tiền phải để chung một chỗ, ai cũng xem đúng một bản.', '“Để chung một chỗ thì không ai tự sửa được!”'],
    ['Vì client gửi request lên server, server xử lý rồi trả response về.', '“Ri-quét là gì ạ?” Câu này đúng, nhưng chỉ là tên gọi. Na chưa biết thêm được gì.'],
    ['Vì điện thoại quá yếu, không đủ sức tính nổi tiền của một ly trà đá.', '“Nhưng máy này chơi game được mà?” Điện thoại thừa sức tính. Cái cần là mọi người cùng xem một cuốn sổ.']],
  gaps: [
    ['Đông người gọi cùng lúc thì sao ạ?', 'Quầy làm được chừng ấy ly một lúc. Đông quá thì người sau phải chờ.', 'Bấm “3 khách cùng gọi”.'],
    ['Khách tự ghi giá một đồng lên phiếu được không?', 'Ghi thì được, nên quầy không tin. Quầy luôn tự tra giá trong sổ của mình.'],
    ['Khách ở xa thì có lâu hơn không?', 'Có. Phiếu phải đi tới quầy, trà phải đi ngược về, đường dài hơn thì lâu hơn.', 'Kéo “Khách ở” ra xa rồi bấm “Gọi món”.'],
  ],
  when: ['Nhiều người dùng chung một nguồn dữ liệu', 'Cần giữ luật và dữ liệu ở nơi khách không sửa được', 'Hầu hết web và app đều bắt đầu từ đây'],
  cost: ['Server chết là mọi khách đều không dùng được', 'Mỗi lần hỏi đều tốn thời gian đi về trên mạng', 'Khách càng đông, server càng phải mạnh'],
  numbers: [['Đi về trong cùng thành phố', '~5 ms'], ['Đi về nửa vòng trái đất', '~200 ms']],
  say: 'Client gửi request qua HTTPS tới server, server kiểm tra quyền, xử lý rồi trả JSON. Luật nghiệp vụ nằm ở server vì client thì ai cũng sửa được.',
  deep: [
    ['Gõ một địa chỉ web rồi Enter, chuyện gì xảy ra?', 'Hỏi DNS lấy IP, mở kết nối TCP, bắt tay TLS, gửi request HTTP, server xử lý và trả HTML, trình duyệt vẽ trang rồi tải tiếp CSS, JS, ảnh.'],
    ['Sao không kiểm tra dữ liệu ở client cho nhanh?', 'Kiểm ở client để báo lỗi sớm cho khách, nhưng server vẫn phải kiểm lại. Ai cũng gọi thẳng API được, không cần qua giao diện.'],
    ['Mã 4xx khác 5xx chỗ nào?', '4xx là yêu cầu của khách sai, ví dụ 401, 404, 429. 5xx là server hỏng. Chỉ nên tự thử lại với lỗi tạm thời như 502, 503, 504, và 429 sau khi chờ.'],
  ],
  quiz: [
    { q: 'Giá món nằm trong JS của trang web, server tin giá client gửi lên. Có sao không?', a: ['Không sao, JS chạy trong trình duyệt', 'Khách sửa giá thành 0 đồng được', 'Chỉ sai khi mạng của khách chậm'], ok: 1, why: 'Mọi thứ ở client đều sửa được. Client chỉ gửi mã món, server tự tra giá.' },
    { q: 'Server xử lý 10 ms, khách ở châu Âu vẫn thấy chậm ~250 ms. Vì sao?', a: ['Đường mạng đi về quá xa', 'Server cần thêm nhiều CPU', 'Trình duyệt của khách bị cũ'], ok: 0, why: 'Tín hiệu đi nửa vòng trái đất đã tốn khoảng 200 ms. Muốn nhanh phải đặt máy hoặc CDN gần khách.' },
    { q: 'API trả về mã 404. Client nên làm gì?', a: ['Gọi lại liên tục tới khi được', 'Chuyển sang server khác ngay', 'Báo không tìm thấy, đừng gọi lại'], ok: 2, why: '404 nghĩa là thứ đó không có. Gọi lại bao nhiêu lần cũng vậy, chỉ tốn tải cho server.' },
  ],

  demo(k) {
    const { G, C } = k, X = 2.5, DIST = [{ x: -.9, ms: 5, fly: 420, t: 'cùng phố' }, { x: -2.5, ms: 40, fly: 750, t: 'khác tỉnh' }, { x: -4.1, ms: 200, fly: 1300, t: 'bên kia trái đất' }];
    k.platform(11.4, 6.2, '#f3dfe6', .14);
    // Quầy trà mở phía trước
    const p = [[G.box(3.7, 2.7, .14, .04), C.white, X, 1.48, -1.75], [G.box(3.7, .1, 2.4, .04), '#ffd9e4', X, .18, -.6], [G.box(3.2, .86, .62, .05), C.pink, X, .57, .3], [G.box(3.4, .1, .84, .04), C.wood, X, 1.04, .3], [G.box(.12, 2.7, .12, .03), C.white, X - 1.72, 1.48, .5], [G.box(.12, 2.7, .12, .03), C.white, X + 1.72, 1.48, .5],
      [G.box(2.4, .08, .3, .02), C.wood, X + .3, 1.5, -1.52], [G.cyl(.24, .24, .62, 22), C.gray, X + 1.15, 1.4, .24, { f: 'metal' }], [G.dome(.24), C.gray, X + 1.15, 1.71, .24, { f: 'metal' }], [G.box(.07, .07, .2, .02), C.dark, X + 1.15, 1.26, .52], [G.cyl(.09, .09, .05, 14), C.dark, X + 1.15, 1.97, .24]];
    for (let i = 0; i < 11; i++) p.push([G.box(.35, .06, 1, .02), i % 2 ? '#ffffff' : C.pink, X - 1.75 + i * .35, 2.86, .62, { rx: .32 }]);
    for (let i = 0; i < 6; i++) p.push([G.cyl(.11, .08, .26, 16), ['#ffe1c2', '#cdeccb', '#ffd0dc'][i % 3], X - .7 + i * .38, 1.67, -1.5]);
    const stall = k.group(k.build(p)); stall.position.x = X; stall.children[0].position.x = -X;
    const menu = k.sign('Thực đơn\nTrà đào 30k', 1.4, .62, { bg: C.navy, fg: '#fff' }); menu.position.set(X + .2, 2.22, -1.66);
    const closed = k.sign('Nghỉ bán', 1.5, .5, { bg: C.red, fg: '#fff' }); closed.position.set(X, 1.75, .56);
    const maid = k.person(C.mint, { hat: 'cap', hatColor: C.pink }); maid.position.set(X, .5, -.62);
    const cust = [C.blue, C.yellow, C.purple].map((c, i) => { const m = k.person(c, { hair: ['#2b2233', '#6b3a2a', '#40322b'][i] }); m.rotation.y = 1.15; return m; });
    const spot = i => [DIST[d].x - (i === 1 ? .75 : 0), .14, .9 + (i - 1) * 1.25];
    const slips = cust.map(() => k.build(() => [[G.box(.46, .6, .03, .02), C.paper, 0, 0, 0], [G.box(.32, .05, .01, .004), C.navy, 0, .16, .02], [G.box(.24, .04, .01, .004), C.steel, -.04, .02, .02], [G.box(.28, .04, .01, .004), C.steel, -.02, -.1, .02]], 'slip'));
    const cups = cust.map(() => k.build(() => { const q = [[G.cyl(.17, .12, .4, 20), '#ffcf9a', 0, .2, 0], [G.cyl(.185, .185, .04, 20), '#ffffff', 0, .42, 0], [G.cyl(.022, .022, .34, 8), C.red, .04, .58, 0, { rz: -.14 }]]; for (let i = 0; i < 6; i++) q.push([G.sph(.035, 8), '#3b2320', Math.cos(i) * .12, .06 + (i % 2) * .06, Math.sin(i) * .12]); return q; }, 'cup'));
    let mode = 'off', d = 1, sent = 0, got = 0;
    k.explain(stall, 'Quầy pha (server)', () => mode === 'off' ? 'đang đóng cửa, không ai nhận order.' : 'nhận order, làm theo công thức, đưa món ra.', { y: 3.3 });
    k.explain(cust[0], 'Khách (client)', 'chỉ biết gọi món, không biết trong quầy làm gì.', { y: 1.5 });
    const says = (o, t) => k.tap(o, () => k.note(t));
    [cust[1], cust[2]].forEach(m => says(m, 'Khách (client): trình duyệt hoặc app trên máy người dùng.'));
    slips.forEach(s => says(s, 'Tờ order (request): khách muốn gì, viết theo mẫu mà quầy đọc được.')); cups.forEach(c => says(c, 'Ly trà (response): kết quả server trả về, ví dụ trang web.'));
    const place = () => cust.forEach((m, i) => m.position.set(...spot(i)));
    const reset = () => { place(); slips.forEach(s => { s.visible = false; }); cups.forEach(c => { c.visible = false; }); maid.rotation.z = 0; maid.position.x = X; };
    const show = () => { k.stat('sent', sent); k.stat('got', got, got && got === sent ? 'good' : sent && mode === 'off' ? 'bad' : ''); };
    const desk = i => ({ x: X - 1 + i * .55, y: 1.42, z: .3 });
    const order = async (i, turn) => {
      const s = slips[i], c = cups[i], m = cust[i]; s.visible = true; s.position.set(m.position.x + .2, 1.5, m.position.z); sent++; show();
      await k.hop(s, desk(i), .9, DIST[d].fly);
      if (mode === 'off') { await k.wait(1100); k.puff(s, { color: C.red, n: 10 }); await k.move(s, { y: .3, z: 1.2, rx: -1.2 }, 450, k.ease.in); return; }
      await turn; k.note('Server đọc request, xử lý, rồi chuẩn bị response.');
      await k.move(maid, { x: X - 1 + i * .55 }, 220); await k.tween(620, t => { maid.rotation.z = Math.sin(t * 26) * .13; }, k.ease.lin); maid.rotation.z = 0; s.visible = false;
      c.visible = true; c.position.set(X - 1 + i * .55, 1.09, .3); k.pop(c); k.puff([X - 1 + i * .55, 1.5, .3], { n: 6, color: C.mint, size: .06 });
      return async () => { await k.wait(180); await k.hop(c, { x: m.position.x + .3, y: .75, z: m.position.z + .2 }, 1, DIST[d].fly); got++; show(); k.puff([m.position.x, 1.3, m.position.z], { n: 8, color: [C.yellow, C.mint] }); };
    };
    const ask = n => k.run(async () => {
      reset(); sent = got = 0; show(); k.stat('ms', '…'); k.note(n > 1 ? 'Ba khách gọi cùng lúc, một quầy phải làm lần lượt.' : 'Khách gửi tờ order (request) tới quầy.');
      let turn = Promise.resolve(); const all = [];
      for (let i = 0; i < n; i++) { const j = n === 1 ? 1 : i, made = order(j, turn); turn = made; all.push(made.then(f => f && f())); }
      await Promise.all(all);
      if (mode === 'off') { k.stat('ms', 'timeout', 'bad'); k.note('Không có server: order nằm đó, không ai trả lời. Khách thấy trang trắng.', 'bad'); } else {
        const ms = DIST[d].ms + 20 * n; k.stat('ms', '~' + ms + ' ms', ms > 150 ? 'warn' : 'good');
        k.note(n > 1 ? 'Một quầy vẫn xong, nhưng khách sau phải chờ khách trước. Nhớ điều này.' : DIST[d].ms > 100 ? 'Pha chỉ 20 ms, còn ~200 ms là đi đường. Xa thì chậm.' : 'Gửi request, nhận response. Mọi trang web đều chạy như vậy.', 'good');
      }
    });
    const setMode = m => { mode = m; closed.visible = m === 'off'; maid.visible = m === 'on'; k.stage.shadowFrames = 2; };
    reset(); setMode('off');
    return {
      fit: { center: [-.1, 1.5, -.1], box: [11.6, 3.4, 5.4], az: -.24, pol: 1.08, tall: { az: -.2, pol: 1 } },
      stats: [['sent', 'Request gửi'], ['got', 'Response về'], ['ms', 'Thời gian chờ']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Chưa có server'], ['on', 'Có server']], value: 'off' },
        { type: 'btn', id: 'one', label: 'Gọi món', main: true },
        { type: 'btn', id: 'three', label: '3 khách cùng gọi' },
        { type: 'range', id: 'd', label: 'Khách ở', min: 0, max: 2, value: 1, format: v => DIST[v].t },
      ],
      hello: 'Bấm “Gọi món” khi quầy chưa có ai.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.run(async () => { reset(); sent = got = 0; show(); k.stat('ms', '–'); if (v === 'on') { k.pop(maid); k.note('Có người đứng quầy rồi. Gọi món lại xem.', 'good'); } else k.note('Quầy trống. Gọi món sẽ không ai trả lời.'); }); }
        if (id === 'one') ask(1); if (id === 'three') ask(3);
        if (id === 'd') { d = v; k.run(async () => { slips.concat(cups).forEach(o => { o.visible = false; }); cust.forEach((m, i) => k.move(m, { x: spot(i)[0] }, 500)); k.stat('ms', '~' + (DIST[v].ms + 20) + ' ms'); k.note(`Khách ở ${DIST[v].t}: chỉ riêng đi đường đã mất ~${DIST[v].ms} ms.`); }); }
      },
      tick(dt, t) { for (let i = 0; i < 3; i++) cust[i].children[0].position.y = Math.abs(Math.sin(t * 2 + i)) * .02; },
    };
  },
};
