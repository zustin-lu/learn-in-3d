// Observability: metrics báo có chuyện, trace chỉ đúng khâu, log nói vì sao. Người học đi tìm thủ phạm.
const NAME = ['Gateway', 'Đơn hàng', 'Thanh toán', 'Database'];
// span: [bắt đầu, dài] theo tỉ lệ; own: phần thời gian tự khâu đó tốn
const CASES = [
  { bad: 3, p95: '2.400 ms', err: '1%', heat: .72, span: [[0, 1], [.03, .94], [.07, .1], [.2, .74]], own: [.2, .74], log: 'WARN  chậm 1.780 ms\nSELECT * FROM don_hang\nWHERE khach_id = 42\nquét 9 triệu dòng', why: 'Query thiếu index. Thêm index cho khach_id là xong.' },
  { bad: 2, p95: '5.100 ms', err: '18%', heat: .95, span: [[0, 1], [.02, .96], [.06, .84], [.92, .05]], own: [.06, .84], log: 'ERROR timeout 5.000 ms\ngọi cổng thẻ ngân hàng\nkhông có câu trả lời\ntrace_id = a91f', why: 'Cổng thẻ bên ngoài treo. Cần timeout ngắn và circuit breaker.' },
  { bad: 1, p95: '1.900 ms', err: '42%', heat: .85, span: [[0, 1], [.03, .94], [.06, .08], [.16, .06]], own: [.24, .72], log: 'ERROR hết bộ nhớ, phải bật lại\nphiên bản v2.3\ndeploy 6 phút trước\ntrace_id = c07b', why: 'Bản v2.3 vừa deploy bị rò bộ nhớ. Quay về v2.2 trước, sửa sau.' },
];

export default {
  real: 'Phòng điều khiển',
  map: [['Đồng hồ và đèn báo', 'Metrics: có chuyện không?'], ['Camera theo từng chặng', 'Traces: kẹt ở khâu nào?'], ['Sổ nhật ký của máy', 'Logs: vì sao hỏng?'], ['Chuông gọi người trực', 'Alert theo SLO']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Nhà máy có đồng hồ đo, camera theo từng chặng và cuốn nhật ký. Đèn đỏ sáng thì xem camera để biết kẹt ở đâu, rồi mở nhật ký xem vì sao.',
  kid: ['Một cái thôi không được sao mà cần tới ba thứ ạ?',
    ['Vì mỗi cái trả lời một câu: có hỏng không, hỏng ở đâu, và vì sao hỏng.', '“Như bác sĩ: đo sốt, khám, rồi hỏi chuyện!”'],
    ['Vì metrics, traces và logs là ba trụ cột bắt buộc của observability.', '“Trụ cột nhà ạ?” Đúng tên, nhưng Na chưa biết mỗi cái để làm gì. Nói mỗi cái trả lời câu nào đi.'],
    ['Vì ba cái giống hệt nhau, để dư ra phòng khi có một cái bị mất trộm.', '“Vậy mua ba cái đồng hồ là được ạ?” Không. Ba thứ khác nhau, mỗi thứ trả lời một câu.']],
  gaps: [
    ['Đèn đỏ sáng thì xem cái gì trước?', 'Xem đồng hồ biết có chuyện, rồi camera tìm khâu bị kẹt, cuối cùng mới đọc nhật ký.', 'Bấm “Gây sự cố”, rồi lần lượt “Metrics”, “Trace”, “Log”.'],
    ['Trung bình vẫn ổn mà khách kêu chậm là sao?', 'Chín người nhanh che mất một người rất chậm. Phải nhìn riêng nhóm chậm nhất.'],
    ['Cho chuông kêu mỗi khi có chuyện nhỏ được không?', 'Không. Kêu hoài thì không ai để ý nữa. Chỉ kêu khi khách bị ảnh hưởng.'],
  ],
  when: ['Mọi hệ thống chạy thật đều cần', 'Một request đi qua nhiều dịch vụ', 'Muốn biết trước khi khách phàn nàn'],
  cost: ['Lưu log tốn tiền, phải lấy mẫu và có hạn xóa', 'Báo động nhiều quá thì không ai nghe nữa', 'Phải gắn trace_id xuyên suốt mọi dịch vụ'],
  numbers: [['99,9% một tháng', 'hỏng ~43 phút'], ['99,99% một tháng', 'hỏng ~4 phút'], ['Trace giữ lại', '~1–10%']],
  say: 'Tôi theo dõi bốn tín hiệu vàng: độ trễ p95, lưu lượng, tỉ lệ lỗi, độ bão hòa. Alert theo SLO, rồi lần theo trace_id tới đúng khâu và đọc log ở đó.',
  deep: [
    ['Vì sao nhìn p95, p99 mà không nhìn trung bình?', 'p95 là mức mà 95% lượt nhanh hơn. 94 người chờ 50 ms, 6 người chờ 5 giây: trung bình chỉ khoảng 350 ms, nhìn tưởng ổn, còn p95 là 5 giây.'],
    ['SLI, SLO, SLA khác nhau sao?', 'SLI là số đo được. SLO là mục tiêu nội bộ, ví dụ 99,9%. SLA là cam kết với khách, vỡ thì phải đền, nên đặt lỏng hơn SLO.'],
    ['Nên báo động theo gì?', 'Theo thứ khách cảm thấy: lỗi, chậm. CPU cao mà khách vẫn ổn thì xem trong giờ làm, đừng gọi người dậy lúc 3 giờ sáng.'],
  ],
  quiz: [
    { q: 'Nhóm 5% chậm nhất (p95) tăng từ 200 ms lên 3 giây. Request đi qua 6 dịch vụ. Xem gì tiếp?', a: ['Trace của vài request chậm', 'Đọc log của cả 6 dịch vụ', 'Khởi động lại tất cả'], ok: 0, why: 'Trace chỉ thẳng khâu nào chiếm thời gian. Sau đó mới đọc log của đúng khâu đó.' },
    { q: 'Độ trễ trung bình 80 ms mà khách vẫn kêu chậm. Vì sao?', a: ['Khách quen kêu ca, số đẹp là ổn rồi', 'Trung bình che mất nhóm chậm nhất', 'Metrics hỏng, cần đo lại từ đầu'], ok: 1, why: 'Xem p95 và p99. Khách mua nhiều thường có nhiều dữ liệu nên hay rơi vào nhóm chậm.' },
    { q: 'Mỗi đêm có 40 báo động, phần lớn tự hết. Nên làm gì?', a: ['Tắt hết báo động ban đêm cho dễ ngủ', 'Chỉ báo khi sắp vỡ SLO và cần người xử lý', 'Thêm người trực để đọc hết báo động'], ok: 1, why: 'Báo động phải đáng để thức dậy. Quá nhiều báo giả thì báo thật cũng bị bỏ qua.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, X = [-3.4, -1.1, 1.2, 3.5], PX = [-3.75, 0, 3.75];
    k.platform(11.6, 6.4, '#f1e2c8', .14);
    // Ba màn hình tường
    k.build(PX.flatMap(x => [[G.box(3.5, 2.3, .14, .08), C.wood, x, 2.75, -2.1], [G.box(3.3, 2.1, .04, .05), C.navy, x, 2.75, -2.02], [G.box(.14, 1.6, .14, .04), C.steel, x - 1.2, .85, -2.15], [G.box(.14, 1.6, .14, .04), C.steel, x + 1.2, .85, -2.15]]));
    const hit = PX.map(x => { const g = k.group(); g.position.set(x, 3.95, -2); return g; });
    // Màn hình: bình thường thì giải thích, đang có sự cố thì mở đúng công cụ đó
    ['Metrics', 'Trace', 'Log'].forEach((n, i) => k.label(hit[i], n, { y: .08, onTap: () => cur ? [metrics, trace, log][i]() : k.note(`${n}: ${['nhìn một cái biết có chuyện hay không, nhưng chưa biết ở đâu.', 'theo một request qua từng khâu, thanh dài là chỗ tốn thời gian.', 'từng dòng ghi chép của máy, cho biết vì sao hỏng.'][i]}`) }));
    // Metrics: đồng hồ kim
    const dial = k.build([[G.torus(.8, .1, Math.PI * .5), C.mint, 0, 0, 0, { rz: Math.PI / 2, f: 'glow' }], [G.torus(.8, .1, Math.PI * .22), C.yellow, 0, 0, 0, { rz: Math.PI * .28, f: 'glow' }], [G.torus(.8, .1, Math.PI * .28), C.red, 0, 0, 0, { f: 'glow' }], [G.cyl(.1, .1, .1), '#ffffff', 0, 0, .06, { rx: Math.PI / 2 }]]);
    dial.position.set(PX[0], 2.45, -1.96);
    const needle = k.mesh(G.box(.06, .72, .04, .02), '#ffffff', { emissive: '#ffffff', glow: .7 }), piv = k.group(needle); needle.position.y = .34; piv.position.set(PX[0], 2.45, -1.88);
    const mS = k.sign('', 2.6, .42, { bg: 'none', fg: '#fff' }); mS.position.set(PX[0], 2.02, -1.96);
    // Trace: bốn thanh
    const names = NAME.map((n, i) => { const s = k.sign(n, 1, .34, { bg: 'none', fg: '#fff', size: .2 }); s.position.set(PX[1] - 1.14, 3.42 - i * .44, -1.96); return s; });
    const bars = NAME.map((n, i) => k.mesh(G.box(1, .24, .1, .05), i ? C.sky : '#ffffff', { emissive: i ? C.sky : '#ffffff', glow: .35 })), own = k.mesh(G.box(1, .26, .14, .05), C.red, { emissive: C.red, glow: .8 });
    const bar = (m, i, [s, d], z = -1.94) => { m.scale.x = Math.max(d * 2, .01); m.position.set(PX[1] - .62 + (s + d / 2) * 2.1, 3.42 - i * .44, z); };
    const paper = k.sign('', 3, 1.8, { bg: '#fff6df', size: .2 }); paper.position.set(PX[2], 2.72, -1.95);
    // Bốn máy và khách
    const ms = X.map((x, i) => { const g = i < 3 ? k.server({ h: 1.2, w: .95 }) : k.database({ r: .6, n: 2 }); g.position.set(x, Y, .5); return g; });
    const guests = k.crowd(5), gx = i => -5.15 + (i % 2) * .62, gz = i => 1.1 + i * .36; for (let i = 0; i < 5; i++) guests.set(i, gx(i), gz(i), 1.1, .9, Y);
    const pipes = [[[-4.6, .7, 1.6], [X[0] - .3, .8, 1]], [[X[0], .8, 1], [X[1], .8, 1]], [[X[1], .8, 1], [X[2], .8, 1]], [[X[2], .8, 1], [X[3], .8, 1]]].map(p => k.path(p, { lift: .3 }));
    pipes.forEach(p => k.pipe(p, { color: C.steel, r: .035 })); const flow = pipes.map(p => k.stream(p, { rate: 2.4, speed: 3.4, color: C.mint, size: .1 }));
    const you = k.person(C.yellow, { hat: 'hard' }); you.position.set(4.5, Y, 1.75); you.rotation.y = -2.5; const say = k.label(you, 'Bạn trực ca', { y: -.1, z: 1.1 }), mood = k.label([-4.3, 1.75, 1.5], '', { tone: 'hot' }).show(false);

    let n = -1, cur = null, wrong = 0, lamp = 0;
    const tag = ms.map((m, i) => { const f = () => accuse(i); k.tap(m, f); return k.label(m, NAME[i], i % 2 ? { y: 1.6, onTap: f } : { y: -.1, z: 1.4, onTap: f }); });
    const ABOUT = ['nhận request đầu tiên, gắn trace_id cho mỗi cái.', 'tạo đơn, rồi gọi thanh toán và database.', 'nói chuyện với cổng thẻ của ngân hàng.', 'nơi lưu đơn hàng.'];
    const face = c => { for (let i = 0; i < 5; i++) guests.color(i, c || [C.yellow, C.pink, C.mint, C.sky, C.orange][i]); };
    const clear = () => { bars.concat(own, names).forEach(b => { b.visible = false; }); paper.visible = mS.visible = false; lamp = .12; ms.forEach((m, i) => { k.state(m, null); tag[i].text(NAME[i]).cls(''); }); say.text('Bạn trực ca').cls(''); };
    const calm = () => { cur = null; clear(); face(); mood.show(false); flow.forEach(f => { f.color = C.mint; f.speed = 3.4; }); k.stat('p95', '180 ms', 'good'); k.stat('err', '0,1%', 'good'); k.stat('miss', 0); };
    const need = () => { if (cur) return true; k.note('Hệ thống đang ổn. Bấm “Gây sự cố” trước đã.'); return false; };
    const start = () => k.run(async () => {
      n = (n + 1) % CASES.length; cur = CASES[n]; wrong = 0; clear(); flow.forEach(f => { f.color = C.orange; f.speed = 1.3; }); face(C.red); mood.text('App chậm quá!').cls('hot').show(true);
      k.stat('p95', '?', 'bad'); k.stat('err', '?', 'bad'); k.stat('miss', 0); say.text('Hỏng ở đâu?').cls('yel'); k.note('Khách kêu chậm. Nhìn ngoài thì bốn máy y hệt nhau. Bấm vào máy bạn nghi, hoặc mở đồ nghề.', 'bad');
    });
    const metrics = () => need() && k.run(async () => { lamp = cur.heat; mS.set(`p95 ${cur.p95}`); mS.visible = true; k.stat('p95', cur.p95, 'bad'); k.stat('err', cur.err, 'bad'); k.note('Metrics: đúng là có chuyện, và nặng cỡ nào. Nhưng chưa biết ở máy nào.'); });
    const trace = () => need() && k.run(async () => {
      names.forEach(s => { s.visible = true; }); own.visible = false; k.note('Trace: theo một request đi qua từng khâu.'); const c = cur;
      await Promise.all(bars.map((b, i) => k.tween(700, t => { b.visible = true; bar(b, i, [c.span[i][0], c.span[i][1] * t]); }, k.ease.out, i * 260))); await k.wait(250);
      own.visible = true; await k.tween(400, t => bar(own, c.bad, [c.own[0], c.own[1] * t], -1.92)); k.note(`Phần đỏ là chỗ tốn thời gian nhất, nằm ở ${NAME[c.bad]}. Bấm vào máy đó.`);
    });
    const log = () => need() && k.run(async () => { paper.set(cur.log); paper.visible = true; k.pop(paper); k.note('Log ghi rõ chuyện gì đã xảy ra. Nhưng phải biết đọc log của máy nào.'); });
    const accuse = i => {
      if (!cur) { k.note(`${NAME[i]}: ${ABOUT[i]}`); return; }
      const c = cur;
      k.run(async () => {
        if (i !== c.bad) { wrong++; k.stat('miss', wrong, 'bad'); tag[i].text('Không phải').cls('off'); k.shake(ms[i], 400, .05); k.note(wrong > 1 ? 'Đoán mò tốn thời gian. Mở Trace để biết khâu nào chậm.' : `${NAME[i]} vẫn khỏe. Thử xem Metrics rồi Trace.`, 'bad'); return; }
        k.state(ms[i], 'hot'); tag[i].text('Thủ phạm!').cls('hot'); paper.set(c.log); paper.visible = true; k.puff([X[i], 1.8, .6], { color: [C.red, C.orange], n: 16 }); await k.wait(1100);
        k.state(ms[i], 'good'); tag[i].text('Đã sửa').cls('good'); face(); mood.text('Mượt lại rồi').cls('good'); lamp = .14; mS.set('p95 180 ms'); flow.forEach(f => { f.color = C.mint; f.speed = 3.4; }); k.stat('p95', '180 ms', 'good'); k.stat('err', '0,1%', 'good'); say.text('Tìm ra rồi').cls('good'); k.note(c.why, 'good'); cur = null;
      });
    };
    calm();

    return {
      fit: { center: [0, 2, -.1], box: [11.4, 4.2, 5], az: .12, pol: 1.14, tall: { box: [11.4, 4.2, 4.4], az: 0, pol: 1.1 } },
      stats: [['p95', 'Độ trễ p95'], ['err', 'Tỉ lệ lỗi'], ['miss', 'Đoán sai']],
      controls: [
        { type: 'btn', id: 'go', label: 'Gây sự cố', main: true },
        { type: 'btn', id: 'metrics', label: 'Metrics' },
        { type: 'btn', id: 'trace', label: 'Trace' },
        { type: 'btn', id: 'log', label: 'Log' },
      ],
      hello: 'Bấm “Gây sự cố”, rồi thử đoán máy nào hỏng.',
      on(id) { ({ go: start, metrics, trace, log })[id](); },
      tick(dt, t) { const a = Math.PI / 2 - lamp * Math.PI + Math.sin(t * 9) * (lamp > .5 ? .03 : .01); piv.rotation.z += (a - piv.rotation.z) * Math.min(1, dt * 5); },
    };
  },
};
