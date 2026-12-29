export default {
  real: 'Tòa nhà sáu quầy',
  map: [['Sảnh chung ở tầng trệt', 'API gateway'], ['Soát vé, đếm lượt ở sảnh', 'Kiểm token, rate limit'], ['Chỉ khách lên đúng tầng', 'Định tuyến tới dịch vụ'], ['Quầy hỏi “tủ này của bạn à?”', 'Dịch vụ tự kiểm quyền trên dữ liệu']],
  // Dạy lại cho bé Na: lời kể mẫu, câu bé hỏi (đúng và dễ | đúng mà toàn tên gọi | sai), ba câu hỏi vặn [hỏi, đáp, xem ở mô hình]
  plain: 'Tòa nhà có sáu quầy, quầy nào cũng mở cửa ra phố, có cửa bác bảo vệ ngủ quên. Nên xây một cái sảnh chung: soát vé một chỗ, đếm lượt, rồi chỉ bé lên đúng tầng.',
  kid: ['Sảnh soát vé rồi, sao lên quầy còn bị hỏi nữa ạ?',
    ['Sảnh chỉ biết vé thật hay giả. Tủ nào của ai thì chỉ quầy mới có sổ.', '“Có vé cũng không được mở tủ của bạn khác!”'],
    ['Vì gateway lo authentication, còn authorization theo dữ liệu thì ở service.', '“Hai từ đó nghe y chang nhau!” Đúng, mà Na không phân biệt được. Nói về cái vé và cuốn sổ tủ đi.'],
    ['Vì quầy không tin cô ở sảnh, nên bắt bé đưa vé ra soát lại từ đầu.', '“Vậy có sảnh làm gì ạ?” Quầy hỏi chuyện khác: tủ bé đòi mở có phải của bé không.']],
  gaps: [
    ['Sảnh hỏng thì sao ạ?', 'Sáu quầy vẫn làm việc mà không ai vào được. Nên phải làm hai ba lối sảnh, hỏng một vẫn còn lối khác.', 'Chọn “Một sảnh”, bấm “Sảnh hỏng”.'],
    ['Quầy dọn lên tầng khác, bé có bị lạc không?', 'Không. Bé chỉ nói tên quầy, bảng ở sảnh sửa lại chỗ mới rồi chỉ đường.', 'Chọn “Một sảnh”, bấm “Dời quầy”.'],
    ['Có người trèo cửa sau vào thẳng quầy thì sao?', 'Phải xây kín cửa sau. Và quầy vẫn hỏi người đó là ai, có được làm việc này không.'],
  ],
  when: ['Nhiều dịch vụ, app và web chỉ nên biết một địa chỉ', 'Muốn soát vé, đếm lượt, ghi nhật ký cùng một kiểu', 'Hay tách, gộp, dời dịch vụ mà app cũ vẫn phải chạy'],
  cost: ['Lượt gọi nào cũng qua thêm một chặng', 'Sảnh hỏng là cả tòa kẹt, nên phải chạy nhiều bản', 'Nhét nghiệp vụ vào đây thì đội nào cũng phải chờ nhau'],
  numbers: [['Chậm thêm mỗi lượt (ước lượng)', '~1 tới 10 ms'], ['Số bản nên chạy', '≥ 2, hai zone'], ['Nơi viết luật soát vé', '6 còn 1']],
  say: 'Tôi đặt gateway làm cửa vào duy nhất: kiểm token, giới hạn lượt, ghi log, định tuyến, nên dời hay tách dịch vụ mà app không biết. Nó trả lời “bạn là ai”, còn “tủ này của bạn không” thì dịch vụ tự kiểm. Đổi lại thêm một chặng và một điểm chết: chạy nhiều bản, không nhồi nghiệp vụ, khóa lối đi vòng.',
  deep: [
    ['Có người bên trong gọi thẳng dịch vụ, bỏ qua gateway thì sao?', 'Khóa mạng để dịch vụ chỉ nhận từ gateway và dịch vụ quen, thêm mTLS (hai bên cùng trình chứng chỉ, chương 8) để biết ai đang gọi. Gateway phải xóa mọi header danh tính do khách tự gửi rồi mới gắn của mình. Dịch vụ quan trọng nên tự kiểm lại token.'],
    ['BFF khác gì API gateway?', 'Gateway lo việc chung cho mọi lượt gọi. BFF là lớp riêng cho từng loại màn hình (app, web), gộp nhiều lời gọi và cắt dữ liệu cho vừa, do đội làm màn hình đó giữ. BFF có thể đứng sau gateway, hoặc là luôn cổng riêng của màn hình đó. Với web, nó còn giữ token giùm để trình duyệt chỉ cầm cookie.'],
    ['Làm sao để gateway không thành nút thắt?', 'Giữ nó không trạng thái và chạy nhiều bản. Bộ đếm lượt để ở kho chung, và quyết trước: kho đếm chết thì cho qua hay chặn. Mỗi dịch vụ có hạn chờ và số kết nối riêng, để một quầy chậm không kéo cả tòa.'],
  ],
  quiz: [
    { q: 'Khách có token hợp lệ, gọi xem tủ 13 không phải của mình. Chặn ở đâu là đúng?', a: ['Ở dịch vụ tủ, nơi biết chủ của tủ', 'Ở gateway, vì lượt nào cũng đi qua', 'Ở app, ẩn những tủ không phải của họ'], ok: 0, why: 'Chỉ dịch vụ tủ có sổ ghi tủ nào của ai. Gateway biết token thật hay giả, không biết chủ tủ. Ẩn trên app thì người ta vẫn gọi thẳng API được.' },
    { q: 'Dịch vụ tin header X-User-Id do gateway gắn. Khách tự viết sẵn header đó thì sao?', a: ['Không sao, TLS đã che kín header rồi', 'Không sao, gateway ghi thêm một dòng nữa', 'Nguy hiểm, nếu gateway không xóa nó đi'], ok: 2, why: 'TLS chỉ che trên đường đi, không cấm khách tự viết. Ghi thêm dòng thứ hai thì dịch vụ có thể đọc nhầm dòng của khách. Phải xóa trước rồi mới gắn.' },
    { q: 'Dịch vụ Báo cáo treo 30 giây, kéo cả app chậm theo dù chỉ một màn hình dùng nó. Sửa gì ở gateway?', a: ['Tăng hạn chờ chung lên 60 giây', 'Cho nó hạn chờ và số kết nối riêng', 'Dời phần tính báo cáo vào gateway'], ok: 1, why: 'Lượt gọi treo chiếm hết kết nối của gateway nên dịch vụ khác cũng nghẹt. Tăng hạn chờ thì nghẹt lâu hơn, còn nhét nghiệp vụ vào thì gateway thành nút thắt.' },
  ],

  demo(k) {
    const { G, C } = k, Y = .14, FH = 1.45, W = 3.8, N = 6, S = .8, PRY = 5, BAD = 4;
    const NAME = ['Thuê tủ', 'Tính tiền', 'Nhắn tin', 'Khách', 'Hỗ trợ', 'Đối tác'], TINT = [C.yellow, C.mint, C.sky, C.pink, C.purple, C.orange];
    // Chỗ số s: chẵn bên trái, lẻ bên phải; 0-1 tầng trệt, 2-3 tầng hai, 4-5 tầng ba
    const side = s => s % 2 ? 1 : -1, CX = s => side(s) * 2.2, FY = s => Y + .12 + (s >> 1) * FH, foot = s => side(s) * [4.45, 5.05, 5.65][s >> 1];
    k.platform(11.8, 5.6, '#ece3cf', Y).position.z = .55;
    // Tòa nhà cắt đôi: sàn, tường sau, tường ngăn, mái
    k.build(() => { const p = [[G.box(7.7, 3 * FH + .1, .12, .03), '#e9e4d6', 0, Y + 1.5 * FH, -2], [G.box(7.95, .16, 2.3, .04), C.blue, 0, Y + 3 * FH + .14, -.95]]; for (let f = 0; f < 3; f++) p.push([G.box(7.7, .12, 2.1, .03), C.gray, 0, Y + .06 + f * FH, -.95]); for (const x of [-W, W]) p.push([G.box(.12, 3 * FH, 1.05, .03), C.white, x, Y + 1.5 * FH, -1.45], [G.box(.14, 3 * FH, .14, .03), C.white, x, Y + 1.5 * FH, .02]); return p; });
    // Sáu lối vào từ phố: cầu thang ngoài trời
    const stairs = k.build(() => { const p = []; for (let s = 0; s < 6; s++) { const n = [2, 7, 13][s >> 1], a = foot(s), b = side(s) * (W + .05), h = FY(s) - Y; for (let j = 0; j < n; j++) { const q = (j + .5) / n; p.push([G.box(Math.abs(a - b) / n + .05, .07, .66, .02), TINT[s], a + (b - a) * q, Y + h * (j + 1) / n - .03, -.42]); } } return p; });
    // Thang máy kính ở giữa, và gạch xây kín sáu cửa
    const lift = k.build(() => [[G.cyl(.52, .52, 3 * FH - .05, 28), '#dcecf2', 0, Y + 1.5 * FH + .08, -.7, { f: 'glass' }], ...[0, 1, 2].map(f => [G.torus(.53, .04), C.steel, 0, Y + .2 + f * FH, -.7, { rx: Math.PI / 2 }])]);
    const bricks = k.build(() => { const p = []; for (let s = 0; s < 6; s++) { p.push([G.box(.1, FH - .16, .84, .02), '#c98d6b', side(s) * W, FY(s) + FH / 2 - .06, -.46]); for (let j = 0; j < 4; j++) p.push([G.box(.115, .025, .84, .005), '#e7cdb8', side(s) * W, FY(s) + .2 + j * .26, -.46]); } return p; });
    // Sáu quầy: bàn, người trực, biển tên
    const desks = k.many([[G.box(1.25, .5, .4, .05), '#ffffff', 0, .25, 0], [G.box(1.35, .06, .5, .02), '#cfc7b4', 0, .52, 0], [G.box(.3, .22, .04, .02), C.navy, .35, .66, 0]], N), staff = k.crowd(N, TINT), signs = NAME.map((n, i) => k.sign(n, 1.9, .38, { bg: TINT[i], fg: C.navy })), where = [0, 1, 2, 3, 4, 5];
    const seat = (v, x, y, z = 0) => { desks.set(v, x, y, -1.15 + z); staff.set(v, x - .25, -1.5 + z, 0, S, y); signs[v].position.set(x, y + .06, .13 + z); };
    NAME.forEach((_, v) => desks.color(v, TINT[v]));
    // Bảo vệ ở từng cửa: sáu người sáu kiểu, một người ngủ
    const GX = s => side(s) * (W - .42), guards = k.crowd(N, [C.navy, C.wood, C.blue, C.steel, C.woodDark, C.navy]), ASK = ['Vé giấy?', 'Số điện thoại?', 'Mật khẩu?', '', 'Thẻ xanh?', 'Tên gì?'], NAP = 3;
    const doze = k.person(C.navy, { hat: 'cap', hatColor: C.steel }); doze.scale.setScalar(S); doze.position.set(GX(NAP) + .1, FY(NAP), .02);
    // Sảnh chung: cổng vòm, bàn, cô trực
    const hall = k.build([[G.box(.24, 1.5, .3, .05), C.navy, -.85, .75, 0], [G.box(.24, 1.5, .3, .05), C.navy, .85, .75, 0], [G.box(2.3, .56, .36, .07), C.navy, 0, 1.68, 0], [G.box(1.46, .03, 2.4, .01), C.yellow, 0, .015, -.45], [G.box(.56, .56, .36, .05), C.white, 1.3, .28, 1], [G.box(.66, .06, .46, .02), C.wood, 1.3, .59, 1]]); hall.position.set(0, Y, 1.35);
    const beam = k.sign('Sảnh chung', 2.1, .46, { bg: 'none', fg: '#fff' }); hall.add(beam); beam.position.set(0, 1.68, .2);
    const host = k.person(C.mint, { hat: 'cap', hatColor: C.navy }); host.position.set(1.3, Y, 1.98); host.scale.setScalar(.85);

    let mode = 'no', leak = 0, inn = 0, seen = 0, all = 5;
    // Khách: người thứ 5 không có vé, người thứ 6 có vé thật mà đòi mở tủ của người khác
    const ppl = k.crowd(N, [C.yellow, C.pink, C.sky, C.mint, C.steel, C.orange]), at = ppl.at, WANT = [1, 2, 5, 4, 3, 0], STREET = [2.05, -2.6, 3.45, -4.1, 4.9, -5.2], P = [0, 0, 0];
    const bub = Array.from({ length: N }, () => k.label([0, 0, 0], '').show(false)), tag = k.label([0, 0, 0], 'Không có vé', { tone: 'hot' });
    const tell = (i, t, tone = '') => { const a = at[i]; bub[i].target = [a[0], a[1] + 1.05, a[2]]; bub[i].text(t).cls(tone).show(true); };
    const walk = (i, x, y, z, v = 3.6) => { const [x0, y0, z0] = at[i], d = Math.hypot(x - x0, y - y0, z - z0), ry = Math.abs(x - x0) + Math.abs(z - z0) < .05 ? Math.PI : Math.atan2(x - x0, z - z0); return k.tween(Math.max(60, d / v * 1000), t => { ppl.set(i, x0 + (x - x0) * t, z0 + (z - z0) * t, ry, S, y0 + (y - y0) * t + Math.abs(Math.sin(t * d * 4)) * .04); if (i === BAD) { const q = tag.target, a = at[i]; q[0] = a[0]; q[1] = a[1] + 1.05; q[2] = a[2]; } }, k.ease.lin); };
    const stats = () => { k.stat('rule', mode === 'no' ? 6 : 1, mode === 'no' ? 'bad' : 'good'); k.stat('leak', leak, leak ? 'bad' : ''); k.stat('in', `${inn} / ${all}`); beam.set(mode === 'no' || !seen ? 'Sảnh chung' : `Đã soát ${seen}`); };
    const line = () => { for (let i = 0; i < N; i++) { bub[i].show(false); const x = mode === 'no' ? STREET[i] : -.3 - i * .78; ppl.set(i, x, mode === 'no' ? 2.75 : 2.7, mode === 'no' ? Math.PI : i ? 1.57 : Math.PI, S, Y); } const a = at[BAD]; tag.target[0] = a[0]; tag.target[1] = a[1] + 1.05; tag.target[2] = a[2]; tag.text('Không có vé').show(true); };
    const reset = () => { leak = inn = seen = 0; all = 5; k.state(hall, mode === 'no' ? 'ghost' : null); NAME.forEach((_, v) => seat(v, CX(where[v]), FY(where[v]))); nap.show(mode === 'no'); line(); stats(); };
    const nap = k.explain(doze, 'Ngủ quên', 'cửa này không ai soát, mà không ai biết để sửa.', { y: .62, x: 1.25, tone: 'hot' });
    const hl = k.explain(hall, 'Sảnh chung', () => mode === 'no' ? 'chưa có, nên cửa nào cũng phải tự soát.' : 'soát vé, đếm lượt, chỉ đúng tầng. Không biết tủ nào của ai.', { y: -.15, z: 1.05 });
    const ll = k.explain(lift, 'Thang máy', 'định tuyến: đọc tên quầy trên phiếu rồi đưa tới đúng chỗ.', { y: Y + 3 * FH + .3, z: -.7 });
    const sl = k.explain(stairs, 'Sáu lối vào', 'app phải nhớ sáu địa chỉ, mỗi cửa một kiểu soát vé.', { y: 1.7, x: -5.2, z: -.4 });
    k.tap(desks.mesh, () => k.note('Mỗi quầy là một dịch vụ, có kho riêng và tự giữ sổ quyền của mình.')); signs.forEach((s, i) => k.tap(s, () => k.note(`${NAME[i]}: một dịch vụ riêng, vẫn phải tự hỏi “việc này bạn được làm không?”.`)));
    const floor = s => ['trệt', 'hai', 'ba'][s >> 1];
    // Đi cửa riêng: s là cửa khách nhớ, có thể đã cũ
    const byDoor = async (i, s, delay) => {
      await k.wait(delay); await walk(i, foot(s) + side(s) * .15, Y, -.42); await walk(i, side(s) * (W + .15), FY(s), -.42);
      if (s === NAP) { if (i === BAD) { await walk(i, CX(s) + .1, FY(s), -.72); leak++; tag.text('Lọt vào rồi'); stats(); k.puff([CX(s), FY(s) + 1, -.4], { color: C.red, n: 10 }); k.note('Bác bảo vệ ngủ quên, người không vé vào thẳng.', 'bad'); return true; } }
      else { tell(i, ASK[s]); await k.wait(560); bub[i].show(false); }
      await walk(i, CX(s) + .1, FY(s), -.72); return false;
    };
    const byHall = async (i, v, delay) => {
      await k.wait(delay); await walk(i, 0, Y, 2.05, 4.6); await k.wait(170); seen++; stats();
      if (i === BAD) { tag.text('Mời về'); k.puff([0, 1.3, 1.9], { color: C.red, n: 10 }); k.note('Không có vé: dừng ở sảnh, không quầy nào bị làm phiền.', 'good'); await walk(i, 1.4, Y, 3.05); await walk(i, 5.1, Y, 2.7); return; }
      const s = where[v]; await walk(i, 0, Y, -.62, 4.6); await walk(i, 0, FY(s), -.62, 4); await walk(i, CX(s) + .1, FY(s), -.72, 4); inn++; stats();
    };
    const go = () => k.run(async () => {
      reset();
      if (mode === 'no') {
        k.note('Sáu quầy, sáu cửa, mỗi bác bảo vệ hỏi một kiểu.');
        await Promise.all(WANT.map((v, i) => byDoor(i, where[v], i === BAD ? 1500 : i * 260).then(bad => { if (!bad) { inn++; stats(); } })));
        await k.wait(900); k.note('Luật soát vé viết ở 6 nơi, chỉ cần một nơi quên là lọt.', 'bad'); return;
      }
      k.note('Vào một cửa: soát vé, đếm lượt, chỉ đúng tầng.');
      await Promise.all(WANT.map((v, i) => byHall(i, v, i * 720))); await k.wait(250);
      tell(PRY, 'Tủ này của bạn à?', 'hot'); k.note('Vé thật mà đòi tủ của người khác. Quầy phải tự chặn.'); await k.wait(2100); bub[PRY].show(false);
      k.note('Soát vé một chỗ, không ai lọt. Quyền mở tủ thì quầy vẫn tự kiểm.', 'good');
    });
    const shift = () => k.run(async () => {
      reset(); all = 1; for (let i = 1; i < N; i++) ppl.hide(i); tag.show(false); stats();
      const a = 2, b = 5, sa = where[a], sb = where[b]; k.note('Quầy Nhắn tin đổi chỗ với quầy Đối tác.');
      await k.tween(1300, t => { const m = Math.sin(t * Math.PI) * 1.5, x0 = CX(sa), y0 = FY(sa), dx = CX(sb) - x0, dy = FY(sb) - y0; seat(a, x0 + dx * t, y0 + dy * t, m); seat(b, x0 + dx * (1 - t), y0 + dy * (1 - t), m * .5); }); where[a] = sb; where[b] = sa;
      if (mode === 'no') { ppl.set(0, STREET[1], 2.75, Math.PI, S, Y); k.note('Khách vẫn nhớ cửa cũ của quầy Nhắn tin.'); await byDoor(0, sa, 200); tell(0, 'Ủa, nhầm quầy!', 'hot'); k.note('App ghi cứng địa chỉ cũ nên lạc. Phải sửa app rồi chờ mọi khách cập nhật.', 'bad'); return; }
      k.note(`Chỉ sửa bảng ở sảnh: Nhắn tin giờ ở tầng ${floor(sb)}.`); await k.wait(500); await byHall(0, a, 0); k.note('Khách vẫn vào cửa cũ, vẫn tới đúng quầy. Không hay gì cả.', 'good');
    });
    const broke = () => k.run(async () => {
      reset();
      if (mode === 'no') { k.puff([foot(0), 1, -.4], { color: C.red, n: 12 }); await walk(1, foot(0) - .15, Y, -.42); await walk(1, -W - .4, FY(0), -.42); tell(1, 'Cửa kẹt', 'hot'); k.note('Chưa có sảnh. Một cửa kẹt thì chỉ một quầy nghỉ, năm quầy kia vẫn đón.'); return; }
      k.state(hall, 'hot'); beam.set('Hỏng rồi'); k.puff([0, 1.8, 1.5], { color: [C.red, C.steel], n: 20 }); k.shake(hall, 600); k.note('Sảnh hỏng. Sáu quầy vẫn khỏe, mà không ai vào được.', 'bad');
      await walk(0, 0, Y, 2.3); tell(1, 'Kẹt hết!', 'hot'); k.stat('in', '0 / 5', 'bad'); await k.wait(2600); k.note('Nên phải chạy ít nhất hai sảnh ở hai nơi, hỏng một còn một.');
    });
    const setMode = m => { mode = m; const g = m === 'gw'; lift.visible = bricks.visible = host.visible = beam.visible = g; stairs.visible = doze.visible = !g; for (let s = 0; s < 6; s++) if (g || s === NAP) guards.hide(s); else guards.set(s, GX(s), .02, 0, S, FY(s)); hl.text('Chưa có sảnh').show(!g); ll.show(g); sl.show(!g); k.run(async () => reset()); };
    setMode('no');

    return {
      fit: { center: [0, 2.2, .3], box: [11.4, 4.9, 4.2], az: .08, pol: 1.32, tall: { box: [11.4, 4.8, 3], az: .03, pol: 1.3 } },
      stats: [['rule', 'Nơi soát vé'], ['leak', 'Lọt vào'], ['in', 'Tới đúng quầy']],
      controls: [
        { type: 'seg', id: 'mode', options: [['no', 'Sáu cửa'], ['gw', 'Một sảnh']], value: 'no' },
        { type: 'btn', id: 'go', label: 'Đón khách', main: true },
        { type: 'btn', id: 'shift', label: 'Dời quầy' },
        { type: 'btn', id: 'broke', label: 'Sảnh hỏng' },
      ],
      hello: 'Bấm “Đón khách” và để ý người không có vé.',
      on(id, v) { if (id === 'mode') { setMode(v); k.note(v === 'gw' ? 'Xây kín sáu cửa, mở một sảnh. Đón khách lại xem.' : 'Quầy nào cũng có cửa riêng. Đón khách thử xem.'); } if (id === 'go') go(); if (id === 'shift') shift(); if (id === 'broke') broke(); },
      tick(dt, t) { doze.rotation.z = -.2 + Math.sin(t * 1.5) * .05; },
    };
  },
};
