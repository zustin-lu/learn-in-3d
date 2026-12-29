const IPS = ['203.0.113.12', '203.0.113.47', '203.0.113.7', '203.0.113.88', '203.0.113.31'];
export default {
  real: 'Danh bạ',
  map: [['Tên quán dễ nhớ', 'Tên miền (tiemtramay.vn)'], ['Số nhà', 'Địa chỉ IP'], ['Quầy danh bạ', 'DNS server'], ['Tờ giấy ghi số nhà', 'Cache DNS, hạn dùng là TTL']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Bé nhớ “nhà bà ngoại” chứ đâu nhớ số nhà. Máy tính thì chỉ tìm được theo số. Nên có một cuốn danh bạ: bé nói tên, danh bạ chỉ số.',
  kid: ['Bà dọn nhà thì mình có phải nhớ lại từ đầu không ạ?',
    ['Không. Mình vẫn gọi tên cũ, chỉ cần sửa số mới trong cuốn danh bạ.', '“Vậy chỉ phải sửa một chỗ thôi!”'],
    ['Không. Chỉ cần cập nhật A record rồi chờ resolver hết TTL là xong.', '“Tê tê eo là ai ạ?” Đúng ý, nhưng nghe toàn tên. Thử thay bằng danh bạ và số nhà.'],
    ['Có. Dọn nhà thì phải đổi luôn cả tên, rồi đi báo lại cho từng người.', '“Thế danh bạ để làm gì ạ?” Cái tên không đổi, chỉ con số phía sau đổi.']],
  gaps: [
    ['Lần nào đi cũng phải hỏi danh bạ ạ?', 'Không. Hỏi một lần rồi ghi ra giấy, dùng lại tới khi tờ giấy hết hạn.', 'Chọn “Có DNS”, bấm “Vào web” hai lần.'],
    ['Bà dọn nhà mà tờ giấy vẫn ghi số cũ thì sao?', 'Thì đi nhầm tới nhà cũ một lúc, cho tới khi tờ giấy hết hạn và phải hỏi lại.', 'Bấm “Quán dọn nhà” rồi “Vào web”.'],
    ['Mất cuốn danh bạ thì sao ạ?', 'Không ai tìm ra đường, dù nhà vẫn còn đó. Nên danh bạ được chép ra để ở rất nhiều nơi.'],
  ],
  when: ['Mọi web có tên miền', 'Muốn đổi server mà khách không cần biết', 'Dẫn khách tới vùng gần nhất (GeoDNS)'],
  cost: ['Lần đầu tốn thêm ~20–100 ms để hỏi', 'Đổi IP thì phải chờ hết TTL mới lan hết', 'DNS chết thì server còn sống cũng như mất'],
  numbers: [['Hỏi lần đầu', '~20–100 ms'], ['Đã có trong cache', '~0 ms'], ['TTL hay đặt', '1 phút–1 ngày']],
  say: 'Tên miền trỏ vào IP của load balancer chứ không trỏ thẳng server. Một ngày trước khi chuyển hạ tầng, tôi hạ TTL xuống 60 giây để phần lớn khách sang máy mới trong vài phút.',
  deep: [
    ['DNS tìm ra IP qua những bước nào?', 'Máy bạn xem cache, rồi hỏi resolver của nhà mạng. Resolver hỏi lần lượt root, máy chủ .vn, rồi máy chủ quản lý tên miền, và nhớ lại kết quả.'],
    ['Dùng DNS để chia tải được không?', 'Được ở mức thô: trả nhiều IP hoặc IP theo vùng. Nhưng cache làm nó phản ứng chậm khi máy chết, nên vẫn cần load balancer.'],
    ['Bản ghi A khác CNAME thế nào?', 'A trỏ tên miền thẳng tới IP. CNAME trỏ tên này sang tên khác, hay dùng khi nối tên miền với CDN.'],
  ],
  quiz: [
    { q: 'Tối nay chuyển web sang server mới, TTL đang là 24 giờ. Nên làm gì từ hôm trước?', a: ['Hạ TTL xuống khoảng 1 phút', 'Tăng TTL lên thành 7 ngày', 'Xóa hẳn bản ghi DNS cũ đi'], ok: 0, why: 'TTL ngắn thì khách mau hỏi lại và nhận IP mới. Phải hạ trước ít nhất một vòng TTL cũ.' },
    { q: 'Vừa đổi IP xong, vài khách vẫn vào server cũ. Vì sao?', a: ['Load balancer bị cấu hình sai', 'Máy họ còn nhớ IP cũ trong cache', 'Tên miền của bạn bị hết hạn'], ok: 1, why: 'Trình duyệt, máy tính và nhà mạng đều nhớ IP tới khi hết TTL. Giữ server cũ chạy thêm một thời gian.' },
    { q: 'Tên miền nên trỏ vào đâu khi có 5 server?', a: ['Vào IP của server mạnh nhất', 'Vào IP của database chính', 'Vào địa chỉ của load balancer'], ok: 2, why: 'Khách chỉ biết một địa chỉ ổn định. Thêm bớt server phía sau không cần đụng tới DNS.' },
  ],

  demo(k) {
    const { G, C } = k, HX = i => -.3 + i * 1.32, HZ = -1.55, roofs = [C.sky, C.orange, C.pink, C.mint, C.purple];
    k.platform(12, 6.4, '#dbe7d2', .14);
    k.build([[G.box(11.6, .02, 1.1, .01), '#cfd3cb', 0, .15, .35], ...Array.from({ length: 10 }, (_, i) => [G.box(.55, .02, .07, .01), '#ffffff', -5.2 + i * 1.15, .163, .35])]);
    const houses = roofs.map((c, i) => { const g = k.build(() => [[G.box(1.1, 1.5, 1, .05), C.white, 0, .75, 0], [G.cone(.95, .7, 4), c, 0, 1.84, 0, { ry: Math.PI / 4 }], [G.box(.32, .62, .05, .02), C.woodDark, 0, .31, .5], [G.box(.24, .24, .05, .02), '#ffe9a8', -.34, .72, .5], [G.box(.24, .24, .05, .02), '#ffe9a8', .34, .72, .5]], 'dnsh' + i); g.position.set(HX(i), .14, HZ); const s = k.sign('…' + IPS[i].slice(6), 1.04, .34, { bg: C.navy, fg: '#fff' }); s.position.set(HX(i), 1.32, HZ + .52); return g; });
    [[-5.4, -2.5], [5.5, 1.9], [-3.5, 2.6]].forEach(([x, z]) => k.tree(.9).position.set(x, .14, z));
    // Quầy danh bạ
    const kiosk = k.build([[G.box(1.7, .9, .7, .05), C.blue, 0, .45, 0], [G.box(1.9, .09, .9, .04), C.white, 0, .94, 0], [G.box(.62, .06, .5, .02), C.paper, -.3, 1.08, 0, { rz: .22 }], [G.box(.62, .06, .5, .02), C.paper, .3, 1.08, 0, { rz: -.22 }], [G.box(.42, .01, .05, .004), C.navy, -.3, 1.12, -.1, { rz: .22 }], [G.box(.42, .01, .05, .004), C.navy, -.3, 1.12, .05, { rz: .22 }], [G.box(.42, .01, .05, .004), C.navy, .3, 1.12, -.1, { rz: -.22 }], [G.box(.42, .01, .05, .004), C.navy, .3, 1.12, .05, { rz: -.22 }], [G.box(.09, 2.3, .09, .02), C.white, -.85, 1.15, -.4], [G.box(.09, 2.3, .09, .02), C.white, .85, 1.15, -.4], [G.box(2.1, .12, 1.2, .05), C.yellow, 0, 2.32, -.1]]);
    const clerk = k.person(C.yellow, { hair: '#40322b' }); clerk.position.set(0, .05, -.68);
    const desk = k.group(kiosk, clerk); desk.position.set(-2.75, .14, -1.3);
    const shop = k.build(() => [[G.cyl(.3, .22, .6, 22), '#ffcf9a', 0, .3, 0], [G.cyl(.33, .33, .07, 22), '#ffffff', 0, .63, 0], [G.cyl(.04, .04, .5, 8), C.red, .07, .85, 0, { rz: -.16 }], [G.sph(.05, 8), '#3b2320', -.12, .12, .2], [G.sph(.05, 8), '#3b2320', .05, .1, .23], [G.sph(.05, 8), '#3b2320', .16, .17, .17]]);
    const me = k.person(C.red, { hair: '#6b3a2a' }), home = [-4.7, .14, 1.8];
    const card = k.sign(IPS[2], 1.35, .4, { bg: C.paper, fg: C.navy }); card.renderOrder = 5;
    let mode = 'off', target = 2, cached = -1, tries = 0;
    const kl = k.explain(desk, 'Danh bạ (DNS)', () => mode === 'off' ? 'chưa có, phải tự nhớ dãy số của từng nhà.' : 'tra tên miền ra số nhà. Kết quả được nhớ lại một thời gian.', { y: 2.75 });
    const ml = k.explain(me, 'Trình duyệt', () => cached >= 0 ? 'cầm tờ giấy ghi số nhà (cache), dùng tới khi hết hạn TTL.' : 'chỉ biết tên miền, cần số IP mới tới nơi được.', { y: 1.5 });
    houses.forEach((h, i) => k.tap(h, () => k.note(`Nhà ${IPS[i]}: một máy chủ. Nhìn số không biết là quán nào.`)));
    const step = (x, z, ms) => { const q = me.position; me.rotation.y = Math.atan2(x - q.x, z - q.z); return k.move(me, { x, z }, ms); };
    const show = () => { k.stat('n', tries, tries > 1 ? 'bad' : ''); k.stat('c', cached < 0 ? 'chưa có' : '.' + IPS[cached].split('.')[3], cached >= 0 ? (cached === target ? 'good' : 'bad') : ''); };
    const reset = () => { me.position.set(...home); me.rotation.y = .7; card.visible = cached >= 0; tries = 0; ml.text('Tới tiemtramay.vn').cls(''); houses.forEach(h => k.state(h, null)); shop.position.set(HX(target), 2.3, HZ); shop.visible = false; show(); };
    const knock = async i => {
      await step(HX(i), .55, 260 + Math.abs(HX(i) - me.position.x) * 190); me.rotation.y = Math.PI; await k.wait(180); tries++; show();
      if (i !== target) { k.state(houses[i], 'hot'); k.puff([HX(i), 1.3, HZ + .6], { n: 8, color: C.red }); await k.wait(480); k.state(houses[i], null); return false; }
      k.state(houses[i], 'good'); shop.visible = true; k.pop(shop); k.puff([HX(i), 2.2, HZ + .3], { n: 16, color: [C.yellow, C.pink, C.mint] }); me.rotation.y = 0; ml.text('Tới nơi rồi!').cls('good'); return true;
    };
    const askDesk = async () => { await step(-2.75, .5, 850); me.rotation.y = Math.PI; k.note('Hỏi danh bạ: tiemtramay.vn ở số mấy?'); await k.tween(650, t => { clerk.rotation.z = Math.sin(t * 20) * .08; }, k.ease.lin); clerk.rotation.z = 0; cached = target; card.set(IPS[target]); card.visible = true; k.puff([-2.75, 1.6, -.6], { n: 8, color: C.yellow }); show(); await k.wait(450); };
    const visit = () => k.run(async () => {
      reset();
      if (mode === 'off') {
        k.stat('ms', '–'); k.note('Không có danh bạ: chỉ biết tên quán, không biết số nhà.');
        for (const i of [0, 1, 3, 4]) await knock(i);
        ml.text('Chịu, không tìm ra').cls('hot'); return k.note('Máy tính chỉ đi được theo số. Không ai nhớ nổi 203.0.113.7.', 'bad');
      }
      if (cached >= 0) {
        k.stat('ms', '~0 ms', 'good'); k.note('Số nhà còn trong tay (cache), khỏi hỏi lại.');
        if (await knock(cached)) return k.note('Lần sau vào nhanh hơn vì đã nhớ địa chỉ. Nhớ bao lâu là do TTL.', 'good');
        k.note('Quán đã dọn đi, tờ giấy ghi số cũ. Phải chờ hết TTL rồi hỏi lại.', 'bad'); ml.text('Sai nhà rồi').cls('hot'); await k.wait(1500); cached = -1; card.visible = false; show(); ml.text('Hết TTL, hỏi lại').cls('');
      }
      k.stat('ms', '~50 ms', 'warn'); await askDesk(); await knock(target); k.note('Tên dễ nhớ cho người, số nhà cho máy. DNS nối hai thứ đó lại.', 'good');
    });
    const setMode = m => { mode = m; k.state(desk, m === 'off' ? 'ghost' : null); kl.text(m === 'off' ? 'Chưa có danh bạ' : 'Danh bạ (DNS)').cls(m === 'off' ? 'off' : 'yel'); cached = -1; k.run(async () => { reset(); k.stat('ms', '–'); }); };
    setMode('off');
    return {
      fit: { center: [0, 1.4, 0], box: [11.6, 3.5, 5.6], az: .16, pol: 1.02, tall: { az: .1, pol: .95 } },
      stats: [['n', 'Nhà đã gõ cửa'], ['ms', 'Thời gian tra'], ['c', 'Số trong cache']],
      controls: [
        { type: 'seg', id: 'mode', options: [['off', 'Không DNS'], ['on', 'Có DNS']], value: 'off' },
        { type: 'btn', id: 'go', label: 'Vào web', main: true },
        { type: 'btn', id: 'mv', label: 'Quán dọn nhà' },
      ],
      hello: 'Bạn chỉ biết tên quán. Bấm “Vào web” xem tìm được không.',
      on(id, v) {
        if (id === 'mode') { setMode(v); k.note(v === 'on' ? 'Có quầy danh bạ rồi. Vào web hai lần để thấy cache.' : 'Chỉ có tên, không có số nhà.'); }
        if (id === 'go') visit();
        if (id === 'mv') { target = target === 2 ? 4 : 2; k.run(async () => { reset(); shop.visible = true; shop.position.x = HX(target === 2 ? 4 : 2); await k.hop(shop, { x: HX(target) }, 1.5, 900); await k.wait(500); shop.visible = false; k.note(cached >= 0 ? 'Quán đổi server, IP mới. Trong tay bạn vẫn là số cũ, vào web thử xem.' : 'Quán đổi sang nhà khác. Danh bạ đã cập nhật số mới.', cached >= 0 ? 'bad' : ''); show(); }); }
      },
      tick(dt, t) { if (card.visible) card.position.set(me.position.x + .95, .95 + Math.sin(t * 3) * .03, me.position.z + .2); me.children[0].position.y = Math.abs(Math.sin(t * 2)) * .02; },
    };
  },
};
